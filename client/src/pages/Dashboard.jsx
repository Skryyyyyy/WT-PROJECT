import React, { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { FiGitBranch, FiZap, FiActivity, FiClock } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import StatCard from "../../components/StatCard";
import RepoCard from "../../components/RepoCard";
import { useRepoStore } from "../../context/repoStore";
import { useWorkflowStore } from "../../context/workflowStore";
import { repositoryService, workflowService } from "../../services";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const { repositories, setRepositories } = useRepoStore();
  const { workflows, setWorkflows } = useWorkflowStore();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalRepos: 0,
    activeWorkflows: 0,
    totalRuns: 0,
    avgDuration: 0,
  });

  const loadDashboardData = useCallback(async () => {
    try {
      const [reposData, workflowsData] = await Promise.all([
        repositoryService.getAll(),
        workflowService.getAll(),
      ]);

      setRepositories(reposData);
      setWorkflows(workflowsData);

      setStats({
        totalRepos: reposData.length,
        activeWorkflows: workflowsData.filter((w) => w.enabled).length,
        totalRuns: workflowsData.reduce((sum, w) => sum + w.totalRuns, 0),
        avgDuration: 0,
      });
    } catch (error) {
      console.error("Error loading dashboard:", error);
    } finally {
      setLoading(false);
    }
  }, [setRepositories, setWorkflows]);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const recentRepos = repositories.slice(0, 4);
  const recentWorkflows = workflows.slice(0, 3);

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <div className="main-content">
          <Topbar title="Dashboard" />
          <div className="loading-state">
            <motion.div
              className="spinner"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              ⚡
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="main-content">
        <Topbar
          title="Dashboard"
          actions={
            <button
              className="btn-primary"
              onClick={() => navigate("/repositories/create")}
            >
              + New Repository
            </button>
          }
        />

        <div className="dashboard-container">
          {/* Stats Grid */}
          <div className="stats-grid">
            <StatCard
              icon={<FiGitBranch />}
              label="Total Repositories"
              value={stats.totalRepos}
              change="+2 this week"
              trend="up"
              color="#58a6ff"
            />
            <StatCard
              icon={<FiZap />}
              label="Active Workflows"
              value={stats.activeWorkflows}
              change="3 running"
              trend="up"
              color="#3fb950"
            />
            <StatCard
              icon={<FiActivity />}
              label="Total Runs"
              value={stats.totalRuns}
              change="+12 today"
              trend="up"
              color="#d29922"
            />
            <StatCard
              icon={<FiClock />}
              label="Avg Duration"
              value={`${stats.avgDuration}s`}
              change="-5s"
              trend="down"
              color="#a371f7"
            />
          </div>

          {/* Content Grid */}
          <div className="dashboard-grid">
            {/* Recent Repositories */}
            <div className="dashboard-section">
              <div className="section-header">
                <h3>Recent Repositories</h3>
                <button
                  className="btn-link"
                  onClick={() => navigate("/repositories")}
                >
                  View all →
                </button>
              </div>
              <div className="repos-grid">
                {recentRepos.length === 0 ? (
                  <div className="empty-state">
                    <p>No repositories yet</p>
                    <button
                      className="btn-secondary"
                      onClick={() => navigate("/repositories/create")}
                    >
                      Create your first repository
                    </button>
                  </div>
                ) : (
                  recentRepos.map((repo) => (
                    <RepoCard
                      key={repo._id}
                      repo={repo}
                      onClick={() => navigate(`/repositories/${repo._id}`)}
                    />
                  ))
                )}
              </div>
            </div>

            {/* Recent Workflows */}
            <div className="dashboard-section">
              <div className="section-header">
                <h3>Active Workflows</h3>
                <button
                  className="btn-link"
                  onClick={() => navigate("/workflows")}
                >
                  View all →
                </button>
              </div>
              <div className="workflows-list">
                {recentWorkflows.length === 0 ? (
                  <div className="empty-state">
                    <p>No workflows yet</p>
                    <button
                      className="btn-secondary"
                      onClick={() => navigate("/workflows/create")}
                    >
                      Create your first workflow
                    </button>
                  </div>
                ) : (
                  recentWorkflows.map((workflow) => (
                    <motion.div
                      key={workflow._id}
                      className="workflow-item"
                      whileHover={{ x: 4 }}
                    >
                      <div className="workflow-info">
                        <h4>{workflow.name}</h4>
                        <p>{workflow.description}</p>
                        <div className="workflow-meta">
                          <span className="trigger-badge">
                            {workflow.trigger.type}
                          </span>
                          <span>{workflow.totalRuns} runs</span>
                        </div>
                      </div>
                      <div
                        className={`status-badge ${
                          workflow.lastRunStatus || "idle"
                        }`}
                      >
                        {workflow.lastRunStatus || "idle"}
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h3>Quick Actions</h3>
            <div className="actions-grid">
              <motion.div
                className="action-card"
                whileHover={{ scale: 1.02 }}
                onClick={() => navigate("/repositories/create")}
              >
                <div className="action-icon">📦</div>
                <h4>New Repository</h4>
                <p>Create a new Git repository</p>
              </motion.div>
              <motion.div
                className="action-card"
                whileHover={{ scale: 1.02 }}
                onClick={() => navigate("/workflows/create")}
              >
                <div className="action-icon">⚡</div>
                <h4>New Workflow</h4>
                <p>Build an automation workflow</p>
              </motion.div>
              <motion.div
                className="action-card"
                whileHover={{ scale: 1.02 }}
                onClick={() => navigate("/documentation")}
              >
                <div className="action-icon">📚</div>
                <h4>Documentation</h4>
                <p>Learn how to use GitFlow</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
