import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { repositoryService } from "../services";
import { FiCopy, FiCheckCircle } from "react-icons/fi";
import "./Repositories.css";

const Repositories = () => {
  const navigate = useNavigate();
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showGitCommands, setShowGitCommands] = useState(false);
  const [newRepoData, setNewRepoData] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    visibility: "private",
    autoInit: true,
  });

  useEffect(() => {
    loadRepositories();
  }, []);

  const loadRepositories = async () => {
    try {
      const data = await repositoryService.getAll();
      setRepositories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error loading repositories:", error);
      setRepositories([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSync = async () => {
    try {
      setLoading(true);
      const response = await repositoryService.sync();
      alert(`✅ Synced ${response.count || 0} repositories from Gitea!`);
      await loadRepositories();
    } catch (error) {
      console.error("Error syncing repositories:", error);
      alert("Failed to sync repositories from Gitea");
    } finally {
      setLoading(false);
    }
  };

  const handleRepoClick = (repoId) => {
    navigate(`/repositories/${repoId}`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Transform formData to match backend expectations
      const repoData = {
        name: formData.name,
        description: formData.description,
        isPrivate: formData.visibility === "private",
        autoInit: formData.autoInit,
      };

      const response = await repositoryService.create(repoData);
      const newRepo = response.data || response;

      setShowModal(false);

      // Show GitHub-style Git push instructions
      const user = JSON.parse(localStorage.getItem("user"));
      const cloneUrl =
        newRepo?.cloneUrl ||
        `http://localhost:3000/${user?.username}/${formData.name}.git`;

      setNewRepoData({
        name: formData.name,
        cloneUrl: cloneUrl,
        giteaUrl: `http://localhost:3000/${user?.username}/${formData.name}`,
      });

      setFormData({
        name: "",
        description: "",
        visibility: "private",
        autoInit: true,
      });

      setShowGitCommands(true);
      loadRepositories();
    } catch (error) {
      console.error("Error creating repository:", error);
      const errorMsg =
        error.response?.data?.error ||
        "Failed to create repository. Please try again.";
      alert(errorMsg);
    }
  };

  const copyToClipboard = (text, e) => {
    navigator.clipboard.writeText(text);
    if (e && e.target) {
      const btn = e.target.closest("button");
      if (btn) {
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<span style="color: #4CAF50;">✓ Copied!</span>';
        setTimeout(() => {
          btn.innerHTML = originalHTML;
        }, 2000);
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this repository?")) {
      try {
        await repositoryService.delete(id);
        loadRepositories();
      } catch (error) {
        console.error("Error deleting repository:", error);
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
          <h1 className="page-title">Repositories</h1>
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              className="btn btn-secondary"
              onClick={handleSync}
              title="Sync repositories from Gitea"
            >
              🔄 Sync from Gitea
            </button>
            <button
              className="btn btn-primary"
              onClick={() => setShowModal(true)}
            >
              + Add Repository
            </button>
          </div>
        </div>

        <div className="repositories-grid">
          {!Array.isArray(repositories) || repositories.length === 0 ? (
            <div className="empty-state">
              <p>No repositories yet. Add your first repository!</p>
            </div>
          ) : (
            repositories.map((repo) => (
              <div
                key={repo._id}
                className="repo-card"
                onClick={() => handleRepoClick(repo._id)}
                style={{ cursor: "pointer" }}
              >
                <div className="repo-header">
                  <h3>{repo.name}</h3>
                  <span className={`badge ${repo.visibility}`}>
                    {repo.visibility || "private"}
                  </span>
                  <button
                    className="btn-delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(repo._id);
                    }}
                  >
                    ×
                  </button>
                </div>
                {repo.cloneUrl && (
                  <div className="repo-clone">
                    <code>{repo.cloneUrl}</code>
                  </div>
                )}
                {repo.description && (
                  <p className="repo-description">{repo.description}</p>
                )}
                <div className="repo-footer">
                  <span className="repo-date">
                    Added {new Date(repo.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Add Repository</h2>
                <button
                  className="modal-close"
                  onClick={() => setShowModal(false)}
                >
                  ×
                </button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Repository Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="my-awesome-project"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Description (Optional)</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="A brief description of your repository"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Visibility</label>
                  <select
                    className="form-control"
                    value={formData.visibility}
                    onChange={(e) =>
                      setFormData({ ...formData, visibility: e.target.value })
                    }
                  >
                    <option value="private">Private</option>
                    <option value="public">Public</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.autoInit}
                      onChange={(e) =>
                        setFormData({ ...formData, autoInit: e.target.checked })
                      }
                    />
                    Initialize with README
                  </label>
                </div>
                <div className="modal-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Add Repository
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showGitCommands && newRepoData && (
          <div
            className="modal-overlay"
            onClick={() => setShowGitCommands(false)}
          >
            <div
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
              style={{ maxWidth: "700px", maxHeight: "90vh", overflow: "auto" }}
            >
              <div className="modal-header">
                <h2
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <FiCheckCircle style={{ color: "#4CAF50" }} />
                  Repository Created Successfully!
                </h2>
                <button
                  className="modal-close"
                  onClick={() => setShowGitCommands(false)}
                >
                  ×
                </button>
              </div>

              <div style={{ padding: "20px" }}>
                <div style={{ marginBottom: "25px", textAlign: "center" }}>
                  <p
                    style={{
                      color: "#4CAF50",
                      fontSize: "16px",
                      marginBottom: "10px",
                    }}
                  >
                    ✅ {newRepoData.name} has been created!
                  </p>
                  <a
                    href={newRepoData.giteaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ display: "inline-block" }}
                  >
                    📦 View in Gitea
                  </a>
                </div>

                <div style={{ marginBottom: "25px" }}>
                  <h4
                    style={{
                      color: "#888",
                      fontSize: "14px",
                      marginBottom: "10px",
                    }}
                  >
                    Quick setup — if you've done this kind of thing before
                  </h4>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      background: "#0d1117",
                      padding: "12px",
                      borderRadius: "6px",
                      border: "1px solid #30363d",
                    }}
                  >
                    <code
                      style={{
                        flex: 1,
                        color: "#58a6ff",
                        wordBreak: "break-all",
                      }}
                    >
                      {newRepoData.cloneUrl}
                    </code>
                    <button
                      style={{
                        background: "transparent",
                        border: "1px solid #30363d",
                        color: "#58a6ff",
                        padding: "6px 12px",
                        borderRadius: "6px",
                        cursor: "pointer",
                        marginLeft: "10px",
                        whiteSpace: "nowrap",
                      }}
                      onClick={(e) => copyToClipboard(newRepoData.cloneUrl, e)}
                    >
                      <FiCopy style={{ marginRight: "5px" }} />
                      Copy
                    </button>
                  </div>
                </div>

                <div style={{ marginBottom: "25px" }}>
                  <h4
                    style={{
                      color: "#888",
                      fontSize: "14px",
                      marginBottom: "10px",
                    }}
                  >
                    …or create a new repository on the command line
                  </h4>
                  <div
                    style={{
                      background: "#0d1117",
                      padding: "15px",
                      borderRadius: "6px",
                      border: "1px solid #30363d",
                      position: "relative",
                    }}
                  >
                    <button
                      style={{
                        position: "absolute",
                        top: "10px",
                        right: "10px",
                        background: "transparent",
                        border: "1px solid #30363d",
                        color: "#58a6ff",
                        padding: "6px 12px",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                      onClick={(e) =>
                        copyToClipboard(
                          `echo "# ${newRepoData.name}" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M master
git remote add origin ${newRepoData.cloneUrl}
git push -u origin master`,
                          e
                        )
                      }
                    >
                      <FiCopy style={{ marginRight: "5px" }} />
                      Copy
                    </button>
                    <pre
                      style={{
                        fontFamily: "monospace",
                        fontSize: "13px",
                        margin: 0,
                        color: "#7ee787",
                      }}
                    >
                      {`echo "# ${newRepoData.name}" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M master
git remote add origin ${newRepoData.cloneUrl}
git push -u origin master`}
                    </pre>
                  </div>
                </div>

                <div style={{ marginBottom: "25px" }}>
                  <h4
                    style={{
                      color: "#888",
                      fontSize: "14px",
                      marginBottom: "10px",
                    }}
                  >
                    …or push an existing repository from the command line
                  </h4>
                  <div
                    style={{
                      background: "#0d1117",
                      padding: "15px",
                      borderRadius: "6px",
                      border: "1px solid #30363d",
                      position: "relative",
                    }}
                  >
                    <button
                      style={{
                        position: "absolute",
                        top: "10px",
                        right: "10px",
                        background: "transparent",
                        border: "1px solid #30363d",
                        color: "#58a6ff",
                        padding: "6px 12px",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                      onClick={(e) =>
                        copyToClipboard(
                          `git remote add origin ${newRepoData.cloneUrl}
git branch -M master
git push -u origin master`,
                          e
                        )
                      }
                    >
                      <FiCopy style={{ marginRight: "5px" }} />
                      Copy
                    </button>
                    <pre
                      style={{
                        fontFamily: "monospace",
                        fontSize: "13px",
                        margin: 0,
                        color: "#7ee787",
                      }}
                    >
                      {`git remote add origin ${newRepoData.cloneUrl}
git branch -M master
git push -u origin master`}
                    </pre>
                  </div>
                </div>

                <div style={{ textAlign: "center", marginTop: "20px" }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => setShowGitCommands(false)}
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Repositories;
