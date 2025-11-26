import React, { useState } from "react";
import { FiPlus, FiTrash2, FiPlay, FiEdit } from "react-icons/fi";
import { SiDiscord, SiSlack } from "react-icons/si";
import Navbar from "../components/Navbar";
import "./Integrations.css";

const Integrations = () => {
  const [integrations, setIntegrations] = useState([
    {
      id: "1",
      type: "discord",
      name: "Main Discord Server",
      webhookUrl: "https://discord.com/api/webhooks/...",
      active: true,
    },
    {
      id: "2",
      type: "slack",
      name: "Team Slack",
      webhookUrl: "https://hooks.slack.com/services/...",
      active: true,
    },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [editingIntegration, setEditingIntegration] = useState(null);
  const [formData, setFormData] = useState({
    type: "discord",
    name: "",
    webhookUrl: "",
  });
  const [testResult, setTestResult] = useState(null);
  const [testing, setTesting] = useState(false);

  const handleAdd = () => {
    setEditingIntegration(null);
    setFormData({ type: "discord", name: "", webhookUrl: "" });
    setShowModal(true);
  };

  const handleEdit = (integration) => {
    setEditingIntegration(integration);
    setFormData({
      type: integration.type,
      name: integration.name,
      webhookUrl: integration.webhookUrl,
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (editingIntegration) {
      setIntegrations(
        integrations.map((i) =>
          i.id === editingIntegration.id ? { ...i, ...formData } : i
        )
      );
    } else {
      const newIntegration = {
        id: Date.now().toString(),
        ...formData,
        active: true,
      };
      setIntegrations([...integrations, newIntegration]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this integration?")) {
      setIntegrations(integrations.filter((i) => i.id !== id));
    }
  };

  const handleTest = async (integration) => {
    setTesting(true);
    setTestResult(null);

    try {
      const response = await fetch(integration.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          integration.type === "discord"
            ? { content: "🔔 Test message from FlowBuilder" }
            : { text: "🔔 Test message from FlowBuilder" }
        ),
      });

      if (response.ok) {
        setTestResult({
          success: true,
          message: "Test message sent successfully!",
        });
      } else {
        setTestResult({
          success: false,
          message: "Failed to send test message",
        });
      }
    } catch (error) {
      setTestResult({ success: false, message: error.message });
    } finally {
      setTesting(false);
      setTimeout(() => setTestResult(null), 3000);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case "discord":
        return <SiDiscord />;
      case "slack":
        return <SiSlack />;
      default:
        return null;
    }
  };

  return (
    <>
      <Navbar />
      <div className="integrations-container">
        <div className="integrations-header">
          <div>
            <h1>Integrations</h1>
            <p>Manage your Discord, Slack, and Email integrations</p>
          </div>
          <button className="btn-primary" onClick={handleAdd}>
            <FiPlus /> Add Integration
          </button>
        </div>

        {testResult && (
          <div
            className={`test-alert ${testResult.success ? "success" : "error"}`}
          >
            {testResult.message}
          </div>
        )}

        <div className="integrations-grid">
          {integrations.map((integration) => (
            <div key={integration.id} className="integration-card">
              <div
                className="integration-icon"
                style={{
                  background:
                    integration.type === "discord"
                      ? "rgba(88, 101, 242, 0.1)"
                      : "rgba(74, 21, 75, 0.1)",
                  color: integration.type === "discord" ? "#5865F2" : "#4A154B",
                }}
              >
                {getIcon(integration.type)}
              </div>
              <div className="integration-details">
                <h3>{integration.name}</h3>
                <p className="integration-type">
                  {integration.type.charAt(0).toUpperCase() +
                    integration.type.slice(1)}
                </p>
                <p className="integration-url">
                  {integration.webhookUrl.substring(0, 40)}...
                </p>
              </div>
              <div className="integration-actions">
                <button
                  onClick={() => handleTest(integration)}
                  disabled={testing}
                  title="Test Connection"
                >
                  <FiPlay />
                </button>
                <button onClick={() => handleEdit(integration)} title="Edit">
                  <FiEdit />
                </button>
                <button
                  onClick={() => handleDelete(integration.id)}
                  className="danger"
                  title="Delete"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}

          {integrations.length === 0 && (
            <div className="empty-state">
              <p>No integrations configured yet.</p>
              <p>Click "Add Integration" to get started.</p>
            </div>
          )}
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>
                {editingIntegration ? "Edit Integration" : "Add Integration"}
              </h2>

              <div className="form-group">
                <label>Type</label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                >
                  <option value="discord">Discord</option>
                  <option value="slack">Slack</option>
                </select>
              </div>

              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  placeholder="e.g., Main Discord Server"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label>Webhook URL</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={formData.webhookUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, webhookUrl: e.target.value })
                  }
                />
              </div>

              <div className="modal-actions">
                <button
                  className="btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button className="btn-primary" onClick={handleSave}>
                  {editingIntegration ? "Save Changes" : "Add Integration"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Integrations;
