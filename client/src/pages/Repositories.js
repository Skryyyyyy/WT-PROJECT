import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { repositoryService } from "../services";
import "./Repositories.css";

const Repositories = () => {
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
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
      setFormData({
        name: "",
        description: "",
        visibility: "private",
        autoInit: true,
      });
      loadRepositories();

      // Show clone URL after creation
      if (newRepo?.cloneUrl) {
        alert(`Repository created!\n\nClone URL:\n${newRepo.cloneUrl}`);
      }
    } catch (error) {
      console.error("Error creating repository:", error);
      const errorMsg =
        error.response?.data?.error ||
        "Failed to create repository. Please try again.";
      alert(errorMsg);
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
          <button
            className="btn btn-primary"
            onClick={() => setShowModal(true)}
          >
            + Add Repository
          </button>
        </div>

        <div className="repositories-grid">
          {!Array.isArray(repositories) || repositories.length === 0 ? (
            <div className="empty-state">
              <p>No repositories yet. Add your first repository!</p>
            </div>
          ) : (
            repositories.map((repo) => (
              <div key={repo._id} className="repo-card">
                <div className="repo-header">
                  <h3>{repo.name}</h3>
                  <span className={`badge ${repo.visibility}`}>
                    {repo.visibility || "private"}
                  </span>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(repo._id)}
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
      </div>
    </>
  );
};

export default Repositories;
