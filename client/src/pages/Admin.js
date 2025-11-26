import React, { useState, useEffect } from "react";
import {
  FiUsers,
  FiGitBranch,
  FiZap,
  FiTrash2,
  FiEdit,
  FiToggleLeft,
  FiToggleRight,
} from "react-icons/fi";
import Navbar from "../components/Navbar";
import "./Admin.css";

const Admin = () => {
  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [repositories, setRepositories] = useState([]);
  const [workflows, setWorkflows] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    // Mock data - replace with actual API calls
    setUsers([
      {
        _id: "1",
        username: "admin",
        email: "admin@example.com",
        role: "admin",
        active: true,
        createdAt: new Date(),
      },
      {
        _id: "2",
        username: "user1",
        email: "user1@example.com",
        role: "user",
        active: true,
        createdAt: new Date(),
      },
    ]);

    setRepositories([
      {
        _id: "1",
        name: "project-alpha",
        owner: "admin",
        active: true,
        webhooks: 2,
      },
      {
        _id: "2",
        name: "project-beta",
        owner: "user1",
        active: true,
        webhooks: 1,
      },
    ]);

    setWorkflows([
      {
        _id: "1",
        name: "CI/CD Pipeline",
        repository: "project-alpha",
        enabled: true,
        runs: 45,
      },
      {
        _id: "2",
        name: "Slack Notifications",
        repository: "project-beta",
        enabled: true,
        runs: 120,
      },
    ]);
  };

  const deleteUser = (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((u) => u._id !== userId));
    }
  };

  const toggleUserStatus = (userId) => {
    setUsers(
      users.map((u) => (u._id === userId ? { ...u, active: !u.active } : u))
    );
  };

  const deleteRepository = (repoId) => {
    if (window.confirm("Are you sure you want to delete this repository?")) {
      setRepositories(repositories.filter((r) => r._id !== repoId));
    }
  };

  const deleteWorkflow = (workflowId) => {
    if (window.confirm("Are you sure you want to delete this workflow?")) {
      setWorkflows(workflows.filter((w) => w._id !== workflowId));
    }
  };

  const toggleWorkflow = (workflowId) => {
    setWorkflows(
      workflows.map((w) =>
        w._id === workflowId ? { ...w, enabled: !w.enabled } : w
      )
    );
  };

  return (
    <>
      <Navbar />
      <div className="admin-container">
        <div className="admin-header">
          <h1>Admin Panel</h1>
          <p>Manage users, repositories, and workflows</p>
        </div>

        <div className="admin-tabs">
          <button
            className={activeTab === "users" ? "active" : ""}
            onClick={() => setActiveTab("users")}
          >
            <FiUsers /> Users ({users.length})
          </button>
          <button
            className={activeTab === "repositories" ? "active" : ""}
            onClick={() => setActiveTab("repositories")}
          >
            <FiGitBranch /> Repositories ({repositories.length})
          </button>
          <button
            className={activeTab === "workflows" ? "active" : ""}
            onClick={() => setActiveTab("workflows")}
          >
            <FiZap /> Workflows ({workflows.length})
          </button>
        </div>

        <div className="admin-content">
          {activeTab === "users" && (
            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td>{user.username}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`role-badge ${user.role}`}>
                          {user.role}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`status-badge ${
                            user.active ? "active" : "inactive"
                          }`}
                        >
                          {user.active ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                      <td className="action-buttons">
                        <button
                          onClick={() => toggleUserStatus(user._id)}
                          title={user.active ? "Disable" : "Enable"}
                        >
                          {user.active ? <FiToggleRight /> : <FiToggleLeft />}
                        </button>
                        <button
                          onClick={() => deleteUser(user._id)}
                          className="danger"
                          title="Delete"
                        >
                          <FiTrash2 />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "repositories" && (
            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Owner</th>
                    <th>Status</th>
                    <th>Webhooks</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {repositories.map((repo) => (
                    <tr key={repo._id}>
                      <td>{repo.name}</td>
                      <td>{repo.owner}</td>
                      <td>
                        <span
                          className={`status-badge ${
                            repo.active ? "active" : "inactive"
                          }`}
                        >
                          {repo.active ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td>{repo.webhooks}</td>
                      <td className="action-buttons">
                        <button title="Edit">
                          <FiEdit />
                        </button>
                        <button
                          onClick={() => deleteRepository(repo._id)}
                          className="danger"
                          title="Delete"
                        >
                          <FiTrash2 />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "workflows" && (
            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Repository</th>
                    <th>Status</th>
                    <th>Runs</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {workflows.map((workflow) => (
                    <tr key={workflow._id}>
                      <td>{workflow.name}</td>
                      <td>{workflow.repository}</td>
                      <td>
                        <span
                          className={`status-badge ${
                            workflow.enabled ? "active" : "inactive"
                          }`}
                        >
                          {workflow.enabled ? "Enabled" : "Disabled"}
                        </span>
                      </td>
                      <td>{workflow.runs}</td>
                      <td className="action-buttons">
                        <button
                          onClick={() => toggleWorkflow(workflow._id)}
                          title={workflow.enabled ? "Disable" : "Enable"}
                        >
                          {workflow.enabled ? (
                            <FiToggleRight />
                          ) : (
                            <FiToggleLeft />
                          )}
                        </button>
                        <button
                          onClick={() => deleteWorkflow(workflow._id)}
                          className="danger"
                          title="Delete"
                        >
                          <FiTrash2 />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Admin;
