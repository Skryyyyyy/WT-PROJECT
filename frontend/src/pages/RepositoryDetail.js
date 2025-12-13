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
  const [showGitInstructions, setShowGitInstructions] = useState(false);

  const loadFileTree = async (repo, path = "") => {
    try {
      const response = await repositoryService.getContents(repo._id, path);
      if (response.success && Array.isArray(response.data)) {
        const files = response.data.map((item) => ({
          name: item.name,
          type: item.type === "dir" ? "folder" : "file",
          size: item.size ? `${(item.size / 1024).toFixed(2)} KB` : "-",
          path: item.path,
          download_url: item.download_url,
        }));
        setFileTree(files);
      }
    } catch (error) {
      console.error("Error loading file tree:", error);
      setFileTree([]);
    }
  };

  const loadCommits = async (repo) => {
    try {
      const response = await repositoryService.getCommits(repo._id);
      if (response.success && Array.isArray(response.data)) {
        setCommits(
          response.data.map((commit) => ({
            sha: commit.sha?.substring(0, 7) || "unknown",
            message: commit.commit?.message || "No message",
            author:
              commit.commit?.author?.name || commit.author?.login || "Unknown",
            date: commit.commit?.author?.date || commit.created,
          }))
        );
      } else {
        setCommits([]);
      }
    } catch (error) {
      console.error("Error loading commits:", error);
      setCommits([]);
    }
  };

  const loadBranches = async (repo) => {
    try {
      const response = await repositoryService.getBranches(repo._id);
      if (response.success && Array.isArray(response.data)) {
        const branchNames = response.data.map((b) => b.name);
        setBranches(branchNames);
        if (branchNames.length > 0) {
          setCurrentBranch(branchNames[0]);
        }
      }
    } catch (error) {
      console.error("Error loading branches:", error);
      setBranches(["master"]);
    }
  };

  const loadRepository = useCallback(async () => {
    try {
      const data = await repositoryService.getById(id);
      setRepository(data);
      await Promise.all([
        loadFileTree(data),
        loadCommits(data),
        loadBranches(data),
      ]);
    } catch (error) {
      console.error("Error loading repository:", error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadRepository();
  }, [loadRepository]);

  const loadFile = async (path, downloadUrl) => {
    setCurrentPath(path);
    try {
      if (downloadUrl) {
        // Fetch file content from Gitea
        const response = await fetch(downloadUrl);
        const content = await response.text();
        setFileContent(content);
      } else {
        setFileContent(`// Unable to load content for ${path}`);
      }
    } catch (error) {
      console.error("Error loading file:", error);
      setFileContent(`// Error loading ${path}: ${error.message}`);
    }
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
      alert("📋 Clone URL copied to clipboard!");
    }
  };

  const copyGitCommands = (commands) => {
    navigator.clipboard.writeText(commands);
    alert("📋 Commands copied to clipboard!");
  };

  const renderFileTree = (items, level = 0) => {
    return items.map((item, index) => (
      <div
        key={index}
        className="file-item"
        style={{ paddingLeft: `${level * 20}px` }}
      >
        <div
          className="file-info"
          onClick={() => {
            if (item.type === "file") {
              loadFile(item.path, item.download_url);
            } else {
              // For folders, load contents of that folder
              loadFileTree({ _id: repository._id }, item.path);
            }
          }}
          style={{ cursor: "pointer" }}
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
            {/* Git Push Instructions Toggle Button */}
            <div
              style={{
                marginBottom: "15px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <button
                onClick={() => setShowGitInstructions(!showGitInstructions)}
                className="btn btn-secondary"
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <FiGitCommit />
                {showGitInstructions ? "Hide" : "Show"} Git Push Instructions
              </button>
            </div>

            {/* Git Push Instructions Section */}
            {showGitInstructions && (
              <div
                className="git-instructions-panel"
                style={{ marginBottom: "20px" }}
              >
                <div className="git-setup-header">
                  <h3>
                    Quick setup — if you've done this kind of thing before
                  </h3>
                </div>

                <div className="git-url-box">
                  <input
                    type="text"
                    value={repository?.cloneUrl || ""}
                    readOnly
                    className="git-url-input"
                  />
                  <button onClick={copyCloneUrl} className="git-copy-btn">
                    <FiCopy /> Copy
                  </button>
                </div>

                <div className="git-instructions">
                  <h4>…or create a new repository on the command line</h4>
                  <div className="git-code-box">
                    <button
                      onClick={() =>
                        copyGitCommands(`echo "# ${
                          repository?.name
                        }" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M master
git remote add origin ${repository?.cloneUrl || ""}
git push -u origin master`)
                      }
                      className="copy-code-btn"
                      title="Copy commands"
                    >
                      <FiCopy />
                    </button>
                    <pre>{`echo "# ${repository?.name}" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M master
git remote add origin ${repository?.cloneUrl || ""}
git push -u origin master`}</pre>
                  </div>

                  <h4>…or push an existing repository from the command line</h4>
                  <div className="git-code-box">
                    <button
                      onClick={() =>
                        copyGitCommands(`git remote add origin ${
                          repository?.cloneUrl || ""
                        }
git branch -M master
git push -u origin master`)
                      }
                      className="copy-code-btn"
                      title="Copy commands"
                    >
                      <FiCopy />
                    </button>
                    <pre>{`git remote add origin ${repository?.cloneUrl || ""}
git branch -M master
git push -u origin master`}</pre>
                  </div>

                  <h4>…or import code from another repository</h4>
                  <p className="git-import-text">
                    You can initialize this repository with code from a
                    Subversion, Mercurial, or TFS project.
                  </p>
                </div>
              </div>
            )}

            {/* File Browser and Viewer - Show when there are commits */}
            {commits.length > 0 ? (
              <>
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
                      <div
                        className="clone-url-section"
                        style={{ marginBottom: "20px" }}
                      >
                        <h4>Clone this repository</h4>
                        <div
                          style={{
                            display: "flex",
                            gap: "10px",
                            marginTop: "10px",
                          }}
                        >
                          <input
                            type="text"
                            value={repository?.cloneUrl || ""}
                            readOnly
                            className="clone-input"
                            style={{ flex: 1 }}
                          />
                          <button onClick={copyCloneUrl} className="copy-btn">
                            <FiCopy /> Copy
                          </button>
                        </div>
                      </div>
                      <hr
                        style={{
                          border: "1px solid #30363d",
                          margin: "20px 0",
                        }}
                      />
                      <p style={{ color: "#8b949e" }}>
                        Select a file to view its contents
                      </p>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="no-file-selected">
                <div
                  style={{
                    textAlign: "center",
                    color: "#8b949e",
                    padding: "40px",
                  }}
                >
                  <FiFolder
                    size={64}
                    style={{ opacity: 0.3, marginBottom: "20px" }}
                  />
                  <p>This repository is empty.</p>
                  <p style={{ fontSize: "14px", marginTop: "10px" }}>
                    Click "Show Git Push Instructions" above to get started!
                  </p>
                </div>
              </div>
            )}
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
