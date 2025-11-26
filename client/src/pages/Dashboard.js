import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { workflowService, repositoryService } from "../services";
import "./Dashboard.css";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalWorkflows: 0,
    activeWorkflows: 0,
    totalRepositories: 0,
    recentExecutions: 0,
  });
  const [recentWorkflows, setRecentWorkflows] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [workflows, repositories] = await Promise.all([
        workflowService.getAll(),
        repositoryService.getAll(),
      ]);

      setStats({
        totalWorkflows: workflows.length,
        activeWorkflows: workflows.filter((w) => w.active).length,
        totalRepositories: repositories.length,
        recentExecutions: 0,
      });

      setRecentWorkflows(workflows.slice(0, 5));
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setLoading(false);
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
          <h1 className="page-title">Welcome back, {user.username}!</h1>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <div className="stat-value">{stats.totalWorkflows}</div>
              <div className="stat-label">Total Workflows</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <div className="stat-value">{stats.activeWorkflows}</div>
              <div className="stat-label">Active Workflows</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-content">
              <div className="stat-value">{stats.totalRepositories}</div>
              <div className="stat-label">Repositories</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⚡</div>
            <div className="stat-content">
              <div className="stat-value">{stats.recentExecutions}</div>
              <div className="stat-label">Recent Executions</div>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="card">
            <div className="card-header">
              <h2>Recent Workflows</h2>
            </div>
            <div className="workflows-list">
              {recentWorkflows.length === 0 ? (
                <p className="empty-state">
                  No workflows yet. Create your first workflow!
                </p>
              ) : (
                recentWorkflows.map((workflow) => (
                  <div key={workflow._id} className="workflow-item">
                    <div className="workflow-info">
                      <h3>{workflow.name}</h3>
                      <p>{workflow.description}</p>
                    </div>
                    <div className="workflow-status">
                      <span
                        className={`status-badge ${
                          workflow.active ? "active" : "inactive"
                        }`}
                      >
                        {workflow.active ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2>Quick Actions</h2>
            </div>
            <div className="quick-actions">
              <a href="/workflow-builder" className="action-card">
                <div className="action-icon">🔧</div>
                <div className="action-content">
                  <h3>Create Workflow</h3>
                  <p>Build a new automation workflow</p>
                </div>
              </a>
              <a href="/repositories" className="action-card">
                <div className="action-icon">📁</div>
                <div className="action-content">
                  <h3>Add Repository</h3>
                  <p>Connect a new repository</p>
                </div>
              </a>
              <a href="/documentation" className="action-card">
                <div className="action-icon">📚</div>
                <div className="action-content">
                  <h3>View Docs</h3>
                  <p>Learn how to use the platform</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
