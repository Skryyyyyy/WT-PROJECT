import React, { useState, useCallback, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  MarkerType,
} from "reactflow";
import "reactflow/dist/style.css";
import {
  FiPlay,
  FiSave,
  FiSettings,
  FiZap,
  FiTrash2,
  FiCopy,
  FiChevronDown,
  FiGitBranch,
  FiClock,
  FiFilter,
  FiCode,
  FiMail,
  FiDatabase,
  FiRotateCcw,
  FiRotateCw,
  FiPlus,
} from "react-icons/fi";
import { SiDiscord, SiSlack } from "react-icons/si";
import { workflowService } from "../services";
import CustomNode from "../components/CustomNode";
import "./WorkflowBuilder.css";

const nodeTypeComponents = {
  custom: CustomNode,
};

const nodeTypes = [
  {
    type: "webhook",
    label: "Webhook",
    sublabel: "Trigger on HTTP request",
    icon: FiZap,
    color: "#FFB74D",
    category: "TRIGGERS",
  },
  {
    type: "schedule",
    label: "Schedule",
    sublabel: "Runs on schedule",
    icon: FiClock,
    color: "#FFA726",
    category: "TRIGGERS",
  },
  {
    type: "gitpush",
    label: "Git Push",
    sublabel: "On repository push",
    icon: FiGitBranch,
    color: "#FF9800",
    category: "TRIGGERS",
  },
  {
    type: "discord",
    label: "Discord",
    sublabel: "Send Discord message",
    icon: SiDiscord,
    color: "#5C6BC0",
    category: "MESSAGING",
  },
  {
    type: "slack",
    label: "Slack",
    sublabel: "Post to Slack channel",
    icon: SiSlack,
    color: "#42A5F5",
    category: "MESSAGING",
  },
  {
    type: "email",
    label: "Email",
    sublabel: "Send email notification",
    icon: FiMail,
    color: "#5C6BC0",
    category: "MESSAGING",
  },
  {
    type: "condition",
    label: "IF Condition",
    sublabel: "Branch based on logic",
    icon: FiFilter,
    color: "#3949AB",
    category: "LOGIC",
  },
  {
    type: "code",
    label: "Code",
    sublabel: "Execute custom code",
    icon: FiCode,
    color: "#3949AB",
    category: "LOGIC",
  },
  {
    type: "delay",
    label: "Delay",
    sublabel: "Wait for duration",
    icon: FiClock,
    color: "#90A4AE",
    category: "UTILITIES",
  },
  {
    type: "log",
    label: "Log",
    sublabel: "Write to logs",
    icon: FiDatabase,
    color: "#90A4AE",
    category: "UTILITIES",
  },
];

const categories = ["TRIGGERS", "MESSAGING", "LOGIC", "UTILITIES"];

const WorkflowBuilder = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [workflowName, setWorkflowName] = useState("Untitled Workflow");
  const [selectedNode, setSelectedNode] = useState(null);
  const [nodeConfig, setNodeConfig] = useState({});
  const [saving, setSaving] = useState(false);
  const [running, setRunning] = useState(false);
  const [executionStatus, setExecutionStatus] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [collapsedCategories, setCollapsedCategories] = useState([]);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const loadWorkflow = useCallback(async () => {
    if (!id || id === "new") {
      const webhookNode = nodeTypes.find((n) => n.type === "webhook");
      setNodes([
        {
          id: "webhook-1",
          type: "custom",
          position: { x: 300, y: 150 },
          data: {
            label: webhookNode.label,
            sublabel: webhookNode.sublabel,
            type: "webhook",
            status: "idle",
            icon: webhookNode.icon,
            color: webhookNode.color,
          },
        },
      ]);
      return;
    }

    try {
      const workflow = await workflowService.getById(id);
      setWorkflowName(workflow.name);
      setNodes(workflow.nodes || []);
      setEdges(workflow.edges || []);
    } catch (error) {
      console.error("Error loading workflow:", error);
    }
  }, [id, setNodes, setEdges]);

  useEffect(() => {
    loadWorkflow();
  }, [loadWorkflow]);

  const onConnect = useCallback(
    (params) =>
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            type: "smoothstep",
            animated: true,
            style: { stroke: "#2d71ff", strokeWidth: 2.5 },
            markerEnd: { type: MarkerType.ArrowClosed, color: "#2d71ff" },
          },
          eds
        )
      ),
    [setEdges]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = event.target.getBoundingClientRect();
      const type = event.dataTransfer.getData("application/reactflow");
      const nodeType = nodeTypes.find((n) => n.type === type);

      if (!nodeType) return;

      const position = {
        x: event.clientX - reactFlowBounds.left - 140,
        y: event.clientY - reactFlowBounds.top - 50,
      };

      const newNode = {
        id: `${type}-${Date.now()}`,
        type: "custom",
        position,
        data: {
          label: nodeType.label,
          sublabel: nodeType.sublabel,
          type: type,
          status: "idle",
          icon: nodeType.icon,
          color: nodeType.color,
        },
      };
      setHasUnsavedChanges(true);

      setNodes((nds) => nds.concat(newNode));
    },
    [setNodes]
  );

  const onNodeClick = (event, node) => {
    setSelectedNode(node);
    setNodeConfig(node.data.config || {});
  };

  const handleConfigChange = (key, value) => {
    setNodeConfig((prev) => ({ ...prev, [key]: value }));
  };

  const applyNodeConfig = () => {
    if (!selectedNode) return;

    setNodes((nds) =>
      nds.map((node) =>
        node.id === selectedNode.id
          ? { ...node, data: { ...node.data, config: nodeConfig } }
          : node
      )
    );
    setSelectedNode(null);
  };

  const deleteNode = () => {
    if (!selectedNode) return;
    setNodes((nds) => nds.filter((n) => n.id !== selectedNode.id));
    setEdges((eds) =>
      eds.filter(
        (e) => e.source !== selectedNode.id && e.target !== selectedNode.id
      )
    );
    setSelectedNode(null);
  };

  const testNode = async () => {
    if (!selectedNode) return;

    setTesting(true);
    setTestResult(null);

    const nodeType = selectedNode.data.type;
    const config = nodeConfig;

    try {
      let result;

      switch (nodeType) {
        case "webhook":
          result = {
            success: true,
            message: "Webhook endpoint is ready",
            url: config.url || "https://example.com/webhook",
          };
          break;

        case "discord":
          if (!config.webhookUrl) {
            throw new Error("Discord webhook URL is required");
          }
          const discordResponse = await fetch(config.webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              content: config.message || "Test message from FlowBuilder",
            }),
          });
          if (!discordResponse.ok) throw new Error("Discord webhook failed");
          result = {
            success: true,
            message: "Discord message sent successfully",
          };
          break;

        case "slack":
          if (!config.webhookUrl) {
            throw new Error("Slack webhook URL is required");
          }
          const slackResponse = await fetch(config.webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              text: config.message || "Test message from FlowBuilder",
            }),
          });
          if (!slackResponse.ok) throw new Error("Slack webhook failed");
          result = {
            success: true,
            message: "Slack message sent successfully",
          };
          break;

        case "email":
          if (!config.to) {
            throw new Error("Email recipient is required");
          }
          result = {
            success: true,
            message: `Test email queued to ${config.to}`,
          };
          break;

        default:
          result = {
            success: true,
            message: `${nodeType} node configuration is valid`,
          };
      }

      setTestResult(result);
      setTimeout(() => setTestResult(null), 5000);
    } catch (error) {
      setTestResult({ success: false, message: error.message });
      setTimeout(() => setTestResult(null), 5000);
    } finally {
      setTesting(false);
    }
  };

  const duplicateNode = () => {
    if (!selectedNode) return;
    const newNode = {
      ...selectedNode,
      id: `${selectedNode.data.type}-${Date.now()}`,
      position: {
        x: selectedNode.position.x + 50,
        y: selectedNode.position.y + 50,
      },
    };
    setNodes((nds) => nds.concat(newNode));
    setHasUnsavedChanges(true);
  };

  const toggleCategory = (category) => {
    setCollapsedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const undo = () => {
    if (historyIndex > 0) {
      const prevState = history[historyIndex - 1];
      setNodes(prevState.nodes);
      setEdges(prevState.edges);
      setHistoryIndex(historyIndex - 1);
      setHasUnsavedChanges(true);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      const nextState = history[historyIndex + 1];
      setNodes(nextState.nodes);
      setEdges(nextState.edges);
      setHistoryIndex(historyIndex + 1);
      setHasUnsavedChanges(true);
    }
  };

  useEffect(() => {
    if (nodes.length > 0 || edges.length > 0) {
      const newState = { nodes, edges };
      setHistory((prev) => [...prev.slice(0, historyIndex + 1), newState]);
      setHistoryIndex((prev) => prev + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes.length, edges.length]);

  const filteredNodeTypes = nodeTypes.filter(
    (node) =>
      node.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      node.sublabel.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const runWorkflow = async () => {
    try {
      setRunning(true);
      setExecutionStatus("Running workflow...");

      // Simulate workflow execution
      await new Promise((resolve) => setTimeout(resolve, 2000));

      setExecutionStatus("✔ Workflow executed successfully");
      setTimeout(() => setExecutionStatus(null), 3000);
    } catch (error) {
      setExecutionStatus("❌ Execution failed");
      setTimeout(() => setExecutionStatus(null), 3000);
    } finally {
      setRunning(false);
    }
  };

  const saveWorkflow = async () => {
    try {
      setSaving(true);

      const workflowData = {
        name: workflowName,
        nodes: nodes.map((n) => ({
          id: n.id,
          type: n.data.type,
          position: n.position,
          data: n.data,
        })),
        edges: edges,
        isActive: true,
      };

      if (id && id !== "new") {
        await workflowService.update(id, workflowData);
      } else {
        await workflowService.create(workflowData);
      }

      setHasUnsavedChanges(false);
      navigate("/workflows");
    } catch (error) {
      console.error("Error saving workflow:", error);
      alert("Failed to save workflow");
    } finally {
      setSaving(false);
    }
  };

  const renderNodeConfig = () => {
    if (!selectedNode) return null;

    const nodeType = selectedNode.data.type;

    return (
      <div className="node-config-panel">
        <div className="config-header">
          <h3>
            <FiZap /> Node Configuration
          </h3>
          <button onClick={() => setSelectedNode(null)} className="close-btn">
            ×
          </button>
        </div>

        <div className="config-body">
          <div className="config-field">
            <label>Node Name</label>
            <input
              type="text"
              value={selectedNode.data.label}
              readOnly
              className="node-name-display"
            />
          </div>

          {nodeType === "trigger" && (
            <>
              <div className="config-field">
                <label>Trigger Type</label>
                <select
                  value={nodeConfig.triggerType || "push"}
                  onChange={(e) =>
                    handleConfigChange("triggerType", e.target.value)
                  }
                >
                  <option value="push">On Push</option>
                  <option value="commit">On Commit</option>
                  <option value="pull_request">On Pull Request</option>
                  <option value="manual">Manual</option>
                </select>
              </div>
            </>
          )}

          {nodeType === "discord" && (
            <>
              <div className="config-field">
                <label>Webhook URL</label>
                <input
                  type="url"
                  placeholder="https://discord.com/api/webhooks/..."
                  value={nodeConfig.webhookUrl || ""}
                  onChange={(e) =>
                    handleConfigChange("webhookUrl", e.target.value)
                  }
                />
              </div>
              <div className="config-field">
                <label>Message</label>
                <textarea
                  placeholder="{{repository}} - New push by {{author}}"
                  value={nodeConfig.message || ""}
                  onChange={(e) =>
                    handleConfigChange("message", e.target.value)
                  }
                />
              </div>
            </>
          )}

          {nodeType === "slack" && (
            <>
              <div className="config-field">
                <label>Webhook URL</label>
                <input
                  type="url"
                  placeholder="https://hooks.slack.com/services/..."
                  value={nodeConfig.webhookUrl || ""}
                  onChange={(e) =>
                    handleConfigChange("webhookUrl", e.target.value)
                  }
                />
              </div>
              <div className="config-field">
                <label>Channel</label>
                <input
                  type="text"
                  placeholder="#general"
                  value={nodeConfig.channel || ""}
                  onChange={(e) =>
                    handleConfigChange("channel", e.target.value)
                  }
                />
              </div>
              <div className="config-field">
                <label>Message</label>
                <textarea
                  placeholder="Build completed for {{repository}}"
                  value={nodeConfig.message || ""}
                  onChange={(e) =>
                    handleConfigChange("message", e.target.value)
                  }
                />
              </div>
            </>
          )}

          {nodeType === "email" && (
            <>
              <div className="config-field">
                <label>To Email</label>
                <input
                  type="email"
                  placeholder="user@example.com"
                  value={nodeConfig.to || ""}
                  onChange={(e) => handleConfigChange("to", e.target.value)}
                />
              </div>
              <div className="config-field">
                <label>Subject</label>
                <input
                  type="text"
                  placeholder="Build Status: {{status}}"
                  value={nodeConfig.subject || ""}
                  onChange={(e) =>
                    handleConfigChange("subject", e.target.value)
                  }
                />
              </div>
              <div className="config-field">
                <label>Body</label>
                <textarea
                  placeholder="Repository: {{repository}}\nStatus: {{status}}"
                  value={nodeConfig.body || ""}
                  onChange={(e) => handleConfigChange("body", e.target.value)}
                />
              </div>
            </>
          )}

          {nodeType === "webhook" && (
            <>
              <div className="config-field">
                <label>URL</label>
                <input
                  type="url"
                  placeholder="https://api.example.com/webhook"
                  value={nodeConfig.url || ""}
                  onChange={(e) => handleConfigChange("url", e.target.value)}
                />
              </div>
              <div className="config-field">
                <label>Method</label>
                <select
                  value={nodeConfig.method || "POST"}
                  onChange={(e) => handleConfigChange("method", e.target.value)}
                >
                  <option value="GET">GET</option>
                  <option value="POST">POST</option>
                  <option value="PUT">PUT</option>
                  <option value="PATCH">PATCH</option>
                </select>
              </div>
            </>
          )}

          {nodeType === "delay" && (
            <div className="config-field">
              <label>Duration (seconds)</label>
              <input
                type="number"
                placeholder="5"
                value={nodeConfig.duration || ""}
                onChange={(e) => handleConfigChange("duration", e.target.value)}
              />
            </div>
          )}

          {nodeType === "log" && (
            <div className="config-field">
              <label>Log Message</label>
              <textarea
                placeholder="Workflow step completed"
                value={nodeConfig.message || ""}
                onChange={(e) => handleConfigChange("message", e.target.value)}
              />
            </div>
          )}
        </div>

        <div className="config-actions">
          <button onClick={deleteNode} className="btn btn-danger">
            <FiTrash2 /> Delete
          </button>
          <button onClick={duplicateNode} className="btn">
            <FiCopy /> Duplicate
          </button>
          <button
            onClick={testNode}
            className="btn btn-test"
            disabled={testing}
          >
            <FiPlay /> {testing ? "Testing..." : "Test"}
          </button>
          <button onClick={applyNodeConfig} className="btn btn-primary">
            Apply Changes
          </button>
        </div>

        {testResult && (
          <div
            className={`test-result ${
              testResult.success ? "success" : "error"
            }`}
          >
            <div className="test-result-icon">
              {testResult.success ? "✓" : "✗"}
            </div>
            <div className="test-result-message">{testResult.message}</div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="workflow-builder">
      <div className="workflow-topbar">
        <div className="topbar-left">
          <div className="logo">
            <FiZap size={22} style={{ color: "#ff6b35" }} />
            FlowBuilder
          </div>
          <div className="breadcrumbs">
            <span>Workflows</span>
            <span className="separator">/</span>
            <span>Automation</span>
            <span className="separator">/</span>
            <span className="current">{workflowName}</span>
          </div>
        </div>

        <div className="topbar-center">
          <div className="save-status">
            {hasUnsavedChanges ? (
              <span className="unsaved">● Unsaved changes</span>
            ) : (
              <span className="saved">✓ Saved</span>
            )}
          </div>
          <button
            onClick={undo}
            className="btn btn-icon"
            disabled={historyIndex <= 0}
            title="Undo"
          >
            <FiRotateCcw />
          </button>
          <button
            onClick={redo}
            className="btn btn-icon"
            disabled={historyIndex >= history.length - 1}
            title="Redo"
          >
            <FiRotateCw />
          </button>
          <button
            onClick={runWorkflow}
            className="btn btn-run"
            disabled={running}
          >
            <FiPlay /> {running ? "Running..." : "Run"}
          </button>
          <button
            onClick={saveWorkflow}
            className="btn btn-save"
            disabled={saving}
          >
            <FiSave /> {saving ? "Saving..." : "Save"}
          </button>
        </div>

        <div className="topbar-right">
          <button className="btn-icon">
            <FiSettings />
          </button>
          <div className="user-avatar">U</div>
        </div>
      </div>

      {executionStatus && (
        <div className="execution-status">{executionStatus}</div>
      )}

      <div className="workflow-content">
        <div className="node-palette">
          <div className="search-container">
            <FiZap size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search nodes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          {categories.map((category) => {
            const categoryNodes = filteredNodeTypes.filter(
              (n) => n.category === category
            );
            if (categoryNodes.length === 0) return null;
            const isCollapsed = collapsedCategories.includes(category);

            return (
              <div key={category} className="node-category">
                <h4
                  onClick={() => toggleCategory(category)}
                  className="category-header"
                >
                  <FiChevronDown
                    size={14}
                    style={{
                      transform: isCollapsed
                        ? "rotate(-90deg)"
                        : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  />
                  {category}
                </h4>
                {!isCollapsed &&
                  categoryNodes.map((nodeType) => {
                    const IconComponent = nodeType.icon;
                    return (
                      <div
                        key={nodeType.type}
                        className="node-palette-item"
                        draggable
                        onDragStart={(e) =>
                          e.dataTransfer.setData(
                            "application/reactflow",
                            nodeType.type
                          )
                        }
                        title={nodeType.sublabel}
                      >
                        <div
                          className="node-icon"
                          style={{ color: nodeType.color }}
                        >
                          <IconComponent size={18} />
                        </div>
                        <div className="node-info">
                          <span className="node-label">{nodeType.label}</span>
                          <span className="node-sublabel">
                            {nodeType.sublabel}
                          </span>
                        </div>
                      </div>
                    );
                  })}
              </div>
            );
          })}
        </div>

        <div className="flow-canvas">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodeClick={onNodeClick}
            nodeTypes={nodeTypeComponents}
            fitView
            snapToGrid
            snapGrid={[15, 15]}
          >
            <Background gap={25} size={1} color="#1e232a" />
            <Controls />
            <MiniMap
              nodeColor={(node) => {
                const nodeType = nodeTypes.find(
                  (n) => n.type === node.data.type
                );
                return nodeType?.color || "#64748b";
              }}
              maskColor="rgba(45, 113, 255, 0.2)"
            />
          </ReactFlow>
          {nodes.length === 0 && (
            <div className="empty-canvas">
              <FiPlus size={48} />
              <h2>Add Your First Node</h2>
              <p>Drag a node from the left sidebar to get started</p>
            </div>
          )}
        </div>

        {renderNodeConfig()}
      </div>
    </div>
  );
};

export default WorkflowBuilder;
