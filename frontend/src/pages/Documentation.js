import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { FiBook, FiCode, FiGitBranch, FiSettings, FiZap } from "react-icons/fi";

const Documentation = () => {
  const [activeSection, setActiveSection] = useState("getting-started");

  const sections = {
    "getting-started": {
      title: "Getting Started",
      icon: <FiBook />,
      content: (
        <>
          <h2>Welcome to GitFlow Automator</h2>
          <p>
            GitFlow Automator is a powerful automation platform that integrates
            with Gitea to automate your development workflows.
          </p>

          <h3>Quick Start</h3>
          <ol>
            <li>Create a repository in the Repositories section</li>
            <li>Push your code using the provided Git commands</li>
            <li>
              Build automation workflows using the visual workflow builder
            </li>
            <li>Monitor executions in the History section</li>
          </ol>

          <h3>Key Features</h3>
          <ul>
            <li>Visual workflow builder with drag-and-drop interface</li>
            <li>Integration with Gitea for repository management</li>
            <li>Email and Discord notifications</li>
            <li>Webhook triggers for automated workflows</li>
            <li>Comprehensive execution history and logs</li>
          </ul>
        </>
      ),
    },
    repositories: {
      title: "Repository Management",
      icon: <FiGitBranch />,
      content: (
        <>
          <h2>Managing Repositories</h2>
          <p>
            GitFlow Automator integrates seamlessly with Gitea to manage your
            Git repositories.
          </p>

          <h3>Creating a Repository</h3>
          <ol>
            <li>Click "+ Add Repository" in the Repositories page</li>
            <li>Fill in the repository name and description</li>
            <li>Choose visibility (Public or Private)</li>
            <li>Click "Add Repository"</li>
            <li>Use the provided Git commands to push your code</li>
          </ol>

          <h3>Syncing Repositories</h3>
          <p>
            Click the "🔄 Sync from Gitea" button to import repositories from
            your Gitea instance into GitFlow Automator.
          </p>

          <h3>Viewing Repository Details</h3>
          <p>Click on any repository to view:</p>
          <ul>
            <li>File browser and code viewer</li>
            <li>Commit history</li>
            <li>Branch management</li>
            <li>Git push instructions</li>
          </ul>
        </>
      ),
    },
    workflows: {
      title: "Workflow Automation",
      icon: <FiZap />,
      content: (
        <>
          <h2>Building Workflows</h2>
          <p>
            Create powerful automation workflows using our visual workflow
            builder.
          </p>

          <h3>Available Node Types</h3>
          <ul>
            <li>
              <strong>Webhook:</strong> Trigger workflows via HTTP webhooks
            </li>
            <li>
              <strong>Email:</strong> Send email notifications
            </li>
            <li>
              <strong>Discord:</strong> Send Discord messages
            </li>
            <li>
              <strong>GitHub/GitLab:</strong> Integrate with Git platforms
            </li>
            <li>
              <strong>Condition:</strong> Add conditional logic
            </li>
            <li>
              <strong>HTTP:</strong> Make HTTP requests
            </li>
            <li>
              <strong>Script:</strong> Run custom JavaScript code
            </li>
          </ul>

          <h3>Creating a Workflow</h3>
          <ol>
            <li>Go to the Workflow Builder page</li>
            <li>Drag nodes from the sidebar to the canvas</li>
            <li>Connect nodes by dragging from output to input</li>
            <li>Configure each node by clicking on it</li>
            <li>Save your workflow</li>
          </ol>

          <h3>Executing Workflows</h3>
          <p>Workflows can be executed:</p>
          <ul>
            <li>Manually from the Workflows page</li>
            <li>Automatically via webhook triggers</li>
            <li>On repository events (push, commit, etc.)</li>
          </ul>
        </>
      ),
    },
    api: {
      title: "API Reference",
      icon: <FiCode />,
      content: (
        <>
          <h2>API Documentation</h2>
          <p>
            GitFlow Automator provides a RESTful API for programmatic access.
          </p>

          <h3>Authentication</h3>
          <pre
            style={{
              background: "#161b22",
              padding: "15px",
              borderRadius: "6px",
              overflow: "auto",
            }}
          >
            {`Authorization: Bearer YOUR_JWT_TOKEN`}
          </pre>

          <h3>Common Endpoints</h3>

          <h4>GET /api/repositories</h4>
          <p>Get all repositories for the authenticated user</p>

          <h4>POST /api/workflows</h4>
          <p>Create a new workflow</p>
          <pre
            style={{
              background: "#161b22",
              padding: "15px",
              borderRadius: "6px",
              overflow: "auto",
            }}
          >
            {`{
  "name": "My Workflow",
  "description": "Workflow description",
  "nodes": [...],
  "connections": [...]
}`}
          </pre>

          <h4>GET /api/workflows/:id</h4>
          <p>Get a specific workflow by ID</p>

          <h4>POST /api/workflows/:id/execute</h4>
          <p>Execute a workflow manually</p>

          <h4>GET /api/executions</h4>
          <p>Get execution history</p>

          <h4>GET /api/logs</h4>
          <p>Get system logs</p>
        </>
      ),
    },
    settings: {
      title: "Configuration",
      icon: <FiSettings />,
      content: (
        <>
          <h2>System Configuration</h2>

          <h3>Environment Variables</h3>
          <p>Configure the following in your .env file:</p>

          <pre
            style={{
              background: "#161b22",
              padding: "15px",
              borderRadius: "6px",
              overflow: "auto",
            }}
          >
            {`# MongoDB
MONGODB_URI=mongodb://localhost:27017/gitflowhub

# Gitea
GITEA_URL=http://localhost:3000
GITEA_TOKEN=your_gitea_token

# JWT Secret
JWT_SECRET=your_jwt_secret

# Email Configuration
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587

# Discord Webhook
DISCORD_WEBHOOK_URL=your_discord_webhook_url`}
          </pre>

          <h3>Gitea Integration</h3>
          <p>
            Ensure your Gitea instance is running on port 3000 and you have a
            valid access token configured.
          </p>

          <h3>Email Setup</h3>
          <p>For Gmail, you'll need to generate an App Password:</p>
          <ol>
            <li>Enable 2-Factor Authentication on your Google account</li>
            <li>Go to Google Account → Security → App Passwords</li>
            <li>Generate a new app password</li>
            <li>Use this password in your .env file</li>
          </ol>
        </>
      ),
    },
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            <FiBook style={{ marginRight: "10px" }} />
            Documentation
          </h1>
        </div>

        <div style={{ display: "flex", gap: "20px" }}>
          {/* Sidebar */}
          <div style={{ width: "250px", flexShrink: 0 }}>
            <div className="card" style={{ padding: "15px" }}>
              {Object.entries(sections).map(([key, section]) => (
                <button
                  key={key}
                  onClick={() => setActiveSection(key)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "12px",
                    background:
                      activeSection === key ? "#1f6feb22" : "transparent",
                    border:
                      activeSection === key
                        ? "1px solid #1f6feb"
                        : "1px solid transparent",
                    borderRadius: "6px",
                    color: activeSection === key ? "#58a6ff" : "#c9d1d9",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "5px",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    if (activeSection !== key) {
                      e.currentTarget.style.background = "#161b22";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeSection !== key) {
                      e.currentTarget.style.background = "transparent";
                    }
                  }}
                >
                  {section.icon}
                  {section.title}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div style={{ flex: 1 }}>
            <div className="card" style={{ padding: "30px" }}>
              <div style={{ maxWidth: "800px" }}>
                {sections[activeSection].content}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .container h2 {
          font-size: 28px;
          margin: 30px 0 15px 0;
          color: #c9d1d9;
        }
        .container h3 {
          font-size: 20px;
          margin: 25px 0 10px 0;
          color: #c9d1d9;
        }
        .container h4 {
          font-size: 16px;
          margin: 20px 0 10px 0;
          color: #58a6ff;
        }
        .container p {
          line-height: 1.7;
          margin: 10px 0;
          color: #8b949e;
        }
        .container ul, .container ol {
          margin: 10px 0;
          padding-left: 25px;
          color: #8b949e;
        }
        .container li {
          margin: 8px 0;
          line-height: 1.6;
        }
        .container pre {
          font-family: monospace;
          font-size: 13px;
          color: #c9d1d9;
          line-height: 1.5;
        }
        .container code {
          background: #161b22;
          padding: 2px 6px;
          border-radius: 3px;
          font-size: 13px;
        }
      `}</style>
    </>
  );
};

export default Documentation;
