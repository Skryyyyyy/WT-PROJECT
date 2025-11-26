import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import {
  FiFolder,
  FiFile,
  FiGitCommit,
  FiGitBranch,
  FiSettings,
  FiCopy,
  FiDownload,
} from "react-icons/fi";
import Navbar from "../components/Navbar";
import { repositoryService } from "../services";
import "./RepositoryDetail.css";

const RepositoryDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [repository, setRepository] = useState(null);
  const [currentTab, setCurrentTab] = useState("code");
  const [fileTree, setFileTree] = useState([]);
  const [currentPath, setCurrentPath] = useState("");
  const [fileContent, setFileContent] = useState("");
  const [commits, setCommits] = useState([]);
  const [branches, setBranches] = useState([]);
  const [currentBranch, setCurrentBranch] = useState("main");
  const [loading, setLoading] = useState(true);

  const loadRepository = useCallback(async () => {
    try {
      const data = await repositoryService.getById(id);
      setRepository(data);
      await loadFileTree(data);
      await loadCommits(data);
      await loadBranches(data);
    } catch (error) {
      console.error("Error loading repository:", error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadRepository();
  }, [loadRepository]);

  const loadFileTree = async (repo) => {
    // Mock file tree - integrate with Gitea API
    setFileTree([
      { name: "README.md", type: "file", size: "1.2 KB" },
      {
        name: "src",
        type: "folder",
        children: [
          { name: "index.js", type: "file", size: "3.4 KB" },
          { name: "app.js", type: "file", size: "2.1 KB" },
        ],
      },
      { name: "package.json", type: "file", size: "567 B" },
      { name: ".gitignore", type: "file", size: "124 B" },
    ]);
  };

  const loadCommits = async (repo) => {
    // Mock commits - integrate with Gitea API
    setCommits([
      {
        sha: "a1b2c3d",
        message: "Initial commit",
        author: "John Doe",
        date: "2025-11-26T10:00:00Z",
      },
      {
        sha: "e4f5g6h",
        message: "Add features",
        author: "Jane Smith",
        date: "2025-11-25T15:30:00Z",
      },
    ]);
  };

  const loadBranches = async (repo) => {
    setBranches(["main", "develop", "feature/new-ui"]);
  };

  const loadFile = async (path) => {
    setCurrentPath(path);
    // Mock file content - integrate with Gitea API
    setFileContent(
      `// ${path}\nconst app = require('express')();\n\napp.get('/', (req, res) => {\n  res.send('Hello World!');\n});\n\nmodule.exports = app;`
    );
  };

  const getLanguage = (filename) => {
    const ext = filename.split(".").pop();
    const langMap = {
      js: "javascript",
      jsx: "jsx",
      ts: "typescript",
      tsx: "tsx",
      py: "python",
      java: "java",
      json: "json",
      md: "markdown",
      css: "css",
      html: "html",
    };
    return langMap[ext] || "text";
  };

  const copyCloneUrl = () => {
    if (repository?.cloneUrl) {
      navigator.clipboard.writeText(repository.cloneUrl);
    }
  };

  const renderFileTree = (items, level = 0) => {
    return items.map((item, index) => (
      <div key={index} style={{ marginLeft: `${level * 20}px` }}>
        <div
          className="file-item"
          onClick={() => item.type === "file" && loadFile(item.name)}
        >
          {item.type === "folder" ? <FiFolder /> : <FiFile />}
          <span>{item.name}</span>
          {item.size && <span className="file-size">{item.size}</span>}
        </div>
        {item.children && renderFileTree(item.children, level + 1)}
      </div>
    ));
  };

  if (loading || !repository) {
    return <div className="loading">Loading repository...</div>;
  }

  return (
    <div className="repository-detail">
      <Navbar />

      <div className="repo-header">
        <div className="repo-info">
          <h1>{repository.fullName}</h1>
          <p>{repository.description}</p>
        </div>

        <div className="repo-actions">
          <div className="clone-section">
            <input
              type="text"
              value={repository.cloneUrl || ""}
              readOnly
              className="clone-url"
            />
            <button onClick={copyCloneUrl} className="btn-icon">
              <FiCopy />
            </button>
          </div>
          <button className="btn btn-primary">
            <FiDownload /> Clone
          </button>
          <button
            onClick={() => navigate(`/repositories/${id}/settings`)}
            className="btn"
          >
            <FiSettings /> Settings
          </button>
        </div>
      </div>

      <div className="repo-tabs">
        <button
          className={currentTab === "code" ? "active" : ""}
          onClick={() => setCurrentTab("code")}
        >
          <FiFile /> Code
        </button>
        <button
          className={currentTab === "commits" ? "active" : ""}
          onClick={() => setCurrentTab("commits")}
        >
          <FiGitCommit /> Commits ({commits.length})
        </button>
        <button
          className={currentTab === "branches" ? "active" : ""}
          onClick={() => setCurrentTab("branches")}
        >
          <FiGitBranch /> Branches ({branches.length})
        </button>
      </div>

      <div className="repo-content">
        {currentTab === "code" && (
          <div className="code-view">
            <div className="file-tree-panel">
              <div className="branch-selector">
                <FiGitBranch />
                <select
                  value={currentBranch}
                  onChange={(e) => setCurrentBranch(e.target.value)}
                >
                  {branches.map((branch) => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </select>
              </div>
              <div className="file-tree">{renderFileTree(fileTree)}</div>
            </div>

            <div className="file-viewer">
              {currentPath ? (
                <>
                  <div className="file-header">
                    <span>{currentPath}</span>
                  </div>
                  <SyntaxHighlighter
                    language={getLanguage(currentPath)}
                    style={vscDarkPlus}
                    showLineNumbers
                  >
                    {fileContent}
                  </SyntaxHighlighter>
                </>
              ) : (
                <div className="no-file-selected">
                  Select a file to view its contents
                </div>
              )}
            </div>
          </div>
        )}

        {currentTab === "commits" && (
          <div className="commits-list">
            {commits.map((commit) => (
              <div key={commit.sha} className="commit-item">
                <div className="commit-icon">
                  <FiGitCommit />
                </div>
                <div className="commit-details">
                  <div className="commit-message">{commit.message}</div>
                  <div className="commit-meta">
                    {commit.author} committed on{" "}
                    {new Date(commit.date).toLocaleDateString()}
                  </div>
                </div>
                <div className="commit-sha">{commit.sha}</div>
              </div>
            ))}
          </div>
        )}

        {currentTab === "branches" && (
          <div className="branches-list">
            {branches.map((branch) => (
              <div key={branch} className="branch-item">
                <FiGitBranch />
                <span>{branch}</span>
                {branch === currentBranch && (
                  <span className="default-badge">Default</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RepositoryDetail;
