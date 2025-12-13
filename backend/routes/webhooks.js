const express = require("express");
const router = express.Router();
const Workflow = require("../models/Workflow");
const WorkflowRun = require("../models/WorkflowRun");
const Repository = require("../models/Repository");
const Log = require("../models/Log");
const { executeWorkflow } = require("../services/workflowExecutor");

// Gitea webhook handler
router.post("/gitea/:repoId", async (req, res) => {
  try {
    const { repoId } = req.params;
    const event = req.headers["x-gitea-event"];
    const payload = req.body;

    // Log webhook
    await Log.create({
      level: "info",
      message: `Gitea webhook: ${event}`,
      metadata: { repoId, event },
    });

    // Find matching workflows
    const workflows = await Workflow.find({
      repositoryId: repoId,
      isActive: true,
      "trigger.type": event === "push" ? "push" : event,
    });

    // Execute workflows
    for (const workflow of workflows) {
      await executeWorkflow(workflow, null, { event, payload });
    }

    res.json({ success: true, triggered: workflows.length });
  } catch (error) {
    console.error("Gitea webhook error:", error);
    res.status(500).json({ error: error.message });
  }
});

// GitHub Webhook Handler
router.post("/github/:webhookUrl", async (req, res) => {
  try {
    const { webhookUrl } = req.params;
    const payload = req.body;

    // Find workflow by webhook URL
    const workflow = await Workflow.findOne({ webhookUrl });

    if (!workflow) {
      return res.status(404).json({ error: "Workflow not found" });
    }

    // Create execution ID
    const executionId = `exec_${Date.now()}_${Math.random()
      .toString(36)
      .substr(2, 9)}`;

    // Extract GitHub data
    const commitId = payload.head_commit?.id || "";
    const branch = payload.ref?.split("/").pop() || "main";
    const repository = payload.repository?.full_name || "";

    // Create workflow run
    const workflowRun = new WorkflowRun({
      workflowId: workflow._id,
      executionId,
      status: "running",
      commitId,
      branch,
      repository,
      triggerData: payload,
    });

    await workflowRun.save();

    // Execute workflow asynchronously
    executeWorkflow(workflow, workflowRun, payload).catch((err) => {
      console.error("Workflow execution error:", err);
    });

    res.status(200).json({
      message: "Webhook received, workflow execution started",
      executionId,
    });
  } catch (error) {
    console.error("Webhook error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Gitea Webhook Handler
router.post("/gitea", async (req, res) => {
  try {
    const payload = req.body;
    const event = req.headers["x-gitea-event"] || req.headers["x-github-event"];

    console.log(`Received Gitea webhook: ${event}`);

    // Extract repository information
    const repository = payload.repository?.full_name || "";
    const pusher = payload.pusher?.login || payload.sender?.login || "";

    // Find matching workflows
    const workflows = await Workflow.find({
      isActive: true,
      "nodes.type": {
        $in: ["githubTrigger", "gitTrigger", "pushTrigger", "commitTrigger"],
      },
    });

    // Execute matching workflows
    for (const workflow of workflows) {
      // Check if workflow should be triggered
      const triggerNode = workflow.nodes.find(
        (n) =>
          n.type === "githubTrigger" ||
          n.type === "gitTrigger" ||
          n.type === "pushTrigger" ||
          n.type === "commitTrigger"
      );

      if (!triggerNode) continue;

      // Match event type
      const eventType = event.toLowerCase();
      if (
        triggerNode.config?.events &&
        !triggerNode.config.events.includes(eventType)
      ) {
        continue;
      }

      // Create execution
      const executionId = `exec_${Date.now()}_${Math.random()
        .toString(36)
        .substr(2, 9)}`;

      const workflowRun = new WorkflowRun({
        workflow: workflow._id,
        user: workflow.user,
        status: "running",
        startTime: new Date(),
        trigger: `gitea_${eventType}`,
        logs: [
          {
            nodeId: triggerNode.id,
            message: `Triggered by Gitea ${event} event from ${repository}`,
            timestamp: new Date(),
            status: "success",
          },
        ],
      });

      await workflowRun.save();

      // Execute workflow asynchronously
      executeWorkflow(workflow, workflowRun, {
        ...payload,
        event,
        repository,
        pusher,
        source: "gitea",
      }).catch((err) => {
        console.error("Gitea workflow execution error:", err);
      });
    }

    res.status(200).json({
      message: "Gitea webhook received",
      event,
      repository,
    });
  } catch (error) {
    console.error("Gitea webhook error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Manual workflow trigger
router.post("/trigger/:workflowId", async (req, res) => {
  try {
    const workflow = await Workflow.findById(req.params.workflowId);

    if (!workflow) {
      return res.status(404).json({ error: "Workflow not found" });
    }

    const executionId = `exec_${Date.now()}_${Math.random()
      .toString(36)
      .substr(2, 9)}`;

    const workflowRun = new WorkflowRun({
      workflowId: workflow._id,
      executionId,
      status: "running",
      triggerData: req.body || {},
    });

    await workflowRun.save();

    executeWorkflow(workflow, workflowRun, req.body).catch((err) => {
      console.error("Workflow execution error:", err);
    });

    res.status(200).json({
      message: "Workflow execution started",
      executionId,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
