import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { workflowService } from "../services";

const Workflows = () => {
  const [workflows, setWorkflows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWorkflows();
  }, []);

  const loadWorkflows = async () => {
    try {
      const data = await workflowService.getAll();
      setWorkflows(data);
    } catch (error) {
      console.error("Error loading workflows:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleExecute = async (id) => {
    try {
      await workflowService.execute(id);
      alert("Workflow executed successfully!");
    } catch (error) {
      console.error("Error executing workflow:", error);
      alert("Failed to execute workflow");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this workflow?")) {
      try {
        await workflowService.delete(id);
        loadWorkflows();
      } catch (error) {
        console.error("Error deleting workflow:", error);
      }
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Workflows</h1>
          <a href="/workflow-builder" className="btn btn-primary">
            + Create Workflow
          </a>
        </div>

        <div className="repositories-grid">
          {workflows.length === 0 ? (
            <div className="empty-state">
              <p>No workflows yet. Create your first workflow!</p>
            </div>
          ) : (
            workflows.map((workflow) => (
              <div key={workflow._id} className="repo-card">
                <div className="repo-header">
                  <h3>{workflow.name}</h3>
                  <span
                    className={`status-badge ${
                      workflow.active ? "active" : "inactive"
                    }`}
                  >
                    {workflow.active ? "Active" : "Inactive"}
                  </span>
                </div>
                <p className="repo-description">{workflow.description}</p>
                <div className="modal-actions">
                  <button
                    className="btn btn-primary"
                    onClick={() => handleExecute(workflow._id)}
                  >
                    Execute
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(workflow._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default Workflows;
