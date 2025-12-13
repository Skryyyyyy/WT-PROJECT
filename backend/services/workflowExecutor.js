const WorkflowRun = require("../models/WorkflowRun");
const Log = require("../models/Log");
const { exec } = require("child_process");
const util = require("util");
const execPromise = util.promisify(exec);
const nodemailer = require("nodemailer");
const axios = require("axios");

// Execute workflow
async function executeWorkflow(workflow, workflowRun, triggerData) {
  try {
    console.log(`🚀 Executing workflow: ${workflow.workflowName}`);

    const nodes = workflow.nodes;
    const connections = workflow.connections;

    // Build execution order
    const executionOrder = buildExecutionOrder(nodes, connections);

    let previousOutput = triggerData;

    for (const nodeId of executionOrder) {
      const node = nodes.find((n) => n.id === nodeId);

      if (!node) continue;

      console.log(`📍 Executing node: ${node.data.label}`);

      try {
        const result = await executeNode(
          node,
          previousOutput,
          workflowRun.executionId
        );

        // Save log
        await saveLog(workflowRun.executionId, workflow._id, node, result);

        // Update workflow run logs
        workflowRun.logs.push({
          stepName: node.data.label,
          nodeId: node.id,
          output: result.output || "",
          error: result.error || "",
          status: result.status,
        });

        await workflowRun.save();

        // If node failed and it's critical, stop execution
        if (result.status === "failed" && node.type !== "ifNode") {
          throw new Error(`Node ${node.data.label} failed: ${result.error}`);
        }

        previousOutput = result.output || previousOutput;
      } catch (error) {
        console.error(`❌ Node execution failed:`, error);

        await saveLog(workflowRun.executionId, workflow._id, node, {
          status: "failed",
          error: error.message,
        });

        workflowRun.status = "failed";
        workflowRun.endTime = Date.now();
        await workflowRun.save();

        return;
      }
    }

    // Mark as success
    workflowRun.status = "success";
    workflowRun.endTime = Date.now();
    await workflowRun.save();

    console.log(`✅ Workflow completed successfully`);
  } catch (error) {
    console.error("Workflow execution error:", error);
    workflowRun.status = "failed";
    workflowRun.endTime = Date.now();
    await workflowRun.save();
  }
}

// Execute individual node
async function executeNode(node, inputData, executionId) {
  const nodeType = node.type;
  const config = node.data.config || {};

  switch (nodeType) {
    case "githubTrigger":
      return { status: "success", output: JSON.stringify(inputData) };

    case "runCommand":
      return await executeCommand(config.command || 'echo "No command"');

    case "runTests":
      return await executeCommand(config.testCommand || "npm test");

    case "sendEmail":
      return await sendEmail(config, inputData);

    case "sendDiscord":
      return await sendDiscordMessage(config, inputData);

    case "saveToMongo":
      return await saveToDatabase(config, inputData, executionId);

    case "ifNode":
      return await evaluateCondition(config, inputData);

    case "delayNode":
      return await delay(config.delayMs || 1000);

    default:
      return { status: "success", output: "Node executed" };
  }
}

// Execute shell command
async function executeCommand(command) {
  try {
    const { stdout, stderr } = await execPromise(command);
    return {
      status: "success",
      output: stdout || "Command executed successfully",
      error: stderr || "",
    };
  } catch (error) {
    return {
      status: "failed",
      output: "",
      error: error.message,
    };
  }
}

// Send email notification
async function sendEmail(config, data) {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: config.to || process.env.EMAIL_USER,
      subject: config.subject || "Workflow Notification",
      text: config.message || JSON.stringify(data),
    });

    return { status: "success", output: "Email sent successfully" };
  } catch (error) {
    return { status: "failed", error: error.message };
  }
}

// Send Discord message
async function sendDiscordMessage(config, data) {
  try {
    const webhookUrl = config.webhookUrl || process.env.DISCORD_WEBHOOK_URL;

    if (!webhookUrl) {
      throw new Error("Discord webhook URL not configured");
    }

    await axios.post(webhookUrl, {
      content: config.message || JSON.stringify(data, null, 2),
    });

    return { status: "success", output: "Discord message sent" };
  } catch (error) {
    return { status: "failed", error: error.message };
  }
}

// Save to MongoDB
async function saveToDatabase(config, data, executionId) {
  try {
    const log = new Log({
      executionId,
      workflowId: config.workflowId || "manual",
      stepName: "Data Save",
      nodeId: "saveNode",
      output: JSON.stringify(data),
      status: "success",
    });

    await log.save();

    return { status: "success", output: "Data saved to MongoDB" };
  } catch (error) {
    return { status: "failed", error: error.message };
  }
}

// Evaluate IF condition
async function evaluateCondition(config, data) {
  try {
    const condition = config.condition || "true";
    // Simple evaluation - in production, use a safer method
    const result = eval(condition);

    return {
      status: "success",
      output: result ? "true" : "false",
    };
  } catch (error) {
    return { status: "failed", error: error.message };
  }
}

// Delay execution
async function delay(ms) {
  await new Promise((resolve) => setTimeout(resolve, ms));
  return { status: "success", output: `Delayed ${ms}ms` };
}

// Build execution order from nodes and connections
function buildExecutionOrder(nodes, connections) {
  const order = [];
  const visited = new Set();

  // Find start node (trigger)
  const startNodes = nodes.filter(
    (n) =>
      n.type === "githubTrigger" || !connections.find((c) => c.target === n.id)
  );

  function visit(nodeId) {
    if (visited.has(nodeId)) return;
    visited.add(nodeId);
    order.push(nodeId);

    // Find connected nodes
    const nextConnections = connections.filter((c) => c.source === nodeId);
    nextConnections.forEach((conn) => visit(conn.target));
  }

  startNodes.forEach((node) => visit(node.id));

  return order;
}

// Save log to database
async function saveLog(executionId, workflowId, node, result) {
  try {
    const log = new Log({
      executionId,
      workflowId,
      stepName: node.data.label,
      nodeId: node.id,
      output: result.output || "",
      error: result.error || "",
      status: result.status || "success",
    });

    await log.save();
  } catch (error) {
    console.error("Error saving log:", error);
  }
}

module.exports = { executeWorkflow };
