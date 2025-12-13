import React, { useState, useEffect, useCallback } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import { FiGitCommit, FiCopy, FiTerminal } from "react-icons/fi";

const Commits = () => {
  const [repositories, setRepositories] = useState([]);
  const [selectedRepo, setSelectedRepo] = useState(null);
  const [commits, setCommits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPushInstructions, setShowPushInstructions] = useState(false);

  const loadCommits = useCallback(async (repoId) => {
    try {
      setLoading(true);
      const response = await api.get(`/repositories/${repoId}/commits`);
      setCommits(response.data.commits || []);
      setLoading(false);
    } catch (error) {
      console.error("Error loading commits:", error);
      setCommits([]);
      setLoading(false);
    }
  }, []);

  const loadRepositories = useCallback(async () => {
    try {
      const response = await api.get("/repositories");
      setRepositories(response.data.repositories || response.data);
      if (response.data.repositories?.length > 0 || response.data.length > 0) {
        const firstRepo = response.data.repositories?.[0] || response.data[0];
        setSelectedRepo(firstRepo);
        loadCommits(firstRepo._id);
      }
      setLoading(false);
    } catch (error) {
      console.error("Error loading repositories:", error);
      setLoading(false);
    }
  }, [loadCommits]);

  useEffect(() => {
    loadRepositories();
  }, [loadRepositories]);

  const handleRepoChange = (e) => {
    const repo = repositories.find((r) => r._id === e.target.value);
    setSelectedRepo(repo);
    if (repo) {
      loadCommits(repo._id);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("📋 Copied to clipboard!");
  };

  const getCloneUrl = () => {
    if (selectedRepo?.cloneUrl) return selectedRepo.cloneUrl;
    const user = JSON.parse(localStorage.getItem("user"));
    return `http://localhost:3000/${user?.username}/${selectedRepo?.name}.git`;
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            <FiGitCommit style={{ marginRight: "10px" }} />
            Commits
          </h1>
          <button
            className="btn btn-primary"
            onClick={() => setShowPushInstructions(!showPushInstructions)}
          >
            <FiTerminal style={{ marginRight: "5px" }} />
            {showPushInstructions ? "Hide" : "Show"} Push Instructions
          </button>
        </div>

        <div className="card" style={{ marginBottom: "20px" }}>
          <label style={{ marginRight: "10px", fontWeight: "bold" }}>
            Repository:
          </label>
          <select
            value={selectedRepo?._id || ""}
            onChange={handleRepoChange}
            style={{
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #444",
              background: "#2d2d2d",
              color: "#fff",
            }}
          >
            {repositories.map((repo) => (
              <option key={repo._id} value={repo._id}>
                {repo.name}
              </option>
            ))}
          </select>
        </div>

        {showPushInstructions && selectedRepo && (
          <div
            className="card"
            style={{
              marginBottom: "20px",
              background: "#1e1e1e",
              border: "1px solid #333",
            }}
          >
            <h3 style={{ marginBottom: "15px", color: "#4CAF50" }}>
              📦 Git Push Instructions
            </h3>

            <div style={{ marginBottom: "20px" }}>
              <h4
                style={{
                  color: "#888",
                  fontSize: "14px",
                  marginBottom: "10px",
                }}
              >
                Clone URL:
              </h4>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: "#0d1117",
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #30363d",
                }}
              >
                <code style={{ flex: 1, color: "#58a6ff" }}>
                  {getCloneUrl()}
                </code>
                <FiCopy
                  style={{
                    cursor: "pointer",
                    marginLeft: "10px",
                    color: "#888",
                  }}
                  onClick={() => copyToClipboard(getCloneUrl())}
                  title="Copy to clipboard"
                />
              </div>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <h4
                style={{
                  color: "#888",
                  fontSize: "14px",
                  marginBottom: "10px",
                }}
              >
                Create a new repository on command line:
              </h4>
              <div
                style={{
                  background: "#0d1117",
                  padding: "15px",
                  borderRadius: "6px",
                  border: "1px solid #30363d",
                  fontFamily: "monospace",
                  fontSize: "13px",
                  position: "relative",
                }}
              >
                <FiCopy
                  style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    cursor: "pointer",
                    color: "#888",
                  }}
                  onClick={() =>
                    copyToClipboard(`echo "# ${selectedRepo.name}" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M master
git remote add origin ${getCloneUrl()}
git push -u origin master`)
                  }
                  title="Copy to clipboard"
                />
                <div style={{ color: "#7ee787" }}>
                  echo "# {selectedRepo.name}" {">"}
                  {">"} README.md
                </div>
                <div style={{ color: "#7ee787" }}>git init</div>
                <div style={{ color: "#7ee787" }}>git add README.md</div>
                <div style={{ color: "#7ee787" }}>
                  git commit -m "first commit"
                </div>
                <div style={{ color: "#7ee787" }}>git branch -M master</div>
                <div style={{ color: "#7ee787" }}>
                  git remote add origin {getCloneUrl()}
                </div>
                <div style={{ color: "#7ee787" }}>
                  git push -u origin master
                </div>
              </div>
            </div>

            <div>
              <h4
                style={{
                  color: "#888",
                  fontSize: "14px",
                  marginBottom: "10px",
                }}
              >
                Push an existing repository:
              </h4>
              <div
                style={{
                  background: "#0d1117",
                  padding: "15px",
                  borderRadius: "6px",
                  border: "1px solid #30363d",
                  fontFamily: "monospace",
                  fontSize: "13px",
                  position: "relative",
                }}
              >
                <FiCopy
                  style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    cursor: "pointer",
                    color: "#888",
                  }}
                  onClick={() =>
                    copyToClipboard(`git remote add origin ${getCloneUrl()}
git branch -M master
git push -u origin master`)
                  }
                  title="Copy to clipboard"
                />
                <div style={{ color: "#7ee787" }}>
                  git remote add origin {getCloneUrl()}
                </div>
                <div style={{ color: "#7ee787" }}>git branch -M master</div>
                <div style={{ color: "#7ee787" }}>
                  git push -u origin master
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="card">
          <h3
            style={{
              marginBottom: "15px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <FiGitCommit style={{ marginRight: "10px" }} />
            Commit History
            {commits.length > 0 && (
              <span
                style={{
                  marginLeft: "10px",
                  fontSize: "14px",
                  color: "#888",
                  fontWeight: "normal",
                }}
              >
                ({commits.length} {commits.length === 1 ? "commit" : "commits"})
              </span>
            )}
          </h3>

          {loading ? (
            <p style={{ color: "#888", textAlign: "center", padding: "20px" }}>
              Loading commits...
            </p>
          ) : commits.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "40px 20px",
                color: "#888",
              }}
            >
              <FiGitCommit
                size={48}
                style={{ marginBottom: "15px", opacity: 0.3 }}
              />
              <p>No commits yet in this repository.</p>
              <p style={{ fontSize: "14px", marginTop: "10px" }}>
                Push your first commit using the instructions above!
              </p>
            </div>
          ) : (
            <div>
              {commits.map((commit, index) => (
                <div
                  key={index}
                  style={{
                    padding: "15px",
                    borderBottom:
                      index < commits.length - 1 ? "1px solid #30363d" : "none",
                    marginBottom: "0",
                    transition: "background 0.2s",
                    borderRadius: "6px",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#161b22")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "start",
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          marginBottom: "8px",
                        }}
                      >
                        <FiGitCommit
                          size={16}
                          style={{ marginRight: "8px", color: "#58a6ff" }}
                        />
                        <strong style={{ color: "#c9d1d9" }}>
                          {commit.message ||
                            commit.commit?.message ||
                            "No commit message"}
                        </strong>
                      </div>
                      <p
                        style={{
                          color: "#8b949e",
                          fontSize: "12px",
                          margin: "0",
                          paddingLeft: "24px",
                        }}
                      >
                        <span style={{ color: "#58a6ff" }}>
                          {commit.author?.name ||
                            commit.commit?.author?.name ||
                            "Unknown"}
                        </span>
                        {" committed "}
                        {new Date(
                          commit.created || commit.commit?.author?.date
                        ).toLocaleString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                    <div
                      style={{
                        color: "#58a6ff",
                        fontFamily: "monospace",
                        fontSize: "12px",
                        background: "#0d1117",
                        padding: "4px 8px",
                        borderRadius: "6px",
                        border: "1px solid #30363d",
                        cursor: "pointer",
                      }}
                      onClick={() =>
                        copyToClipboard(
                          commit.sha?.substring(0, 7) ||
                            commit.id?.substring(0, 7)
                        )
                      }
                      title="Click to copy full SHA"
                    >
                      {commit.sha?.substring(0, 7) ||
                        commit.id?.substring(0, 7)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Commits;
