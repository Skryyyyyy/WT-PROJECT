import React, { useState, useEffect } from "react";
import { FiSearch, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Navbar from "../components/Navbar";
import { logService } from "../services";
import "./Logs.css";

const Logs = () => {
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRepo, setFilterRepo] = useState("all");
  const [filterWorkflow, setFilterWorkflow] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterTimeRange, setFilterTimeRange] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [repositories, setRepositories] = useState([]);
  const [workflows, setWorkflows] = useState([]);
  const logsPerPage = 20;

  useEffect(() => {
    loadLogs();
  }, []);

  useEffect(() => {
    applyFilters();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    logs,
    searchTerm,
    filterRepo,
    filterWorkflow,
    filterStatus,
    filterTimeRange,
  ]);

  const loadLogs = async () => {
    try {
      const data = await logService.getAll();
      setLogs(data);

      const uniqueRepos = [
        ...new Set(data.map((log) => log.repository).filter(Boolean)),
      ];
      const uniqueWorkflows = [
        ...new Set(data.map((log) => log.workflow).filter(Boolean)),
      ];
      setRepositories(uniqueRepos);
      setWorkflows(uniqueWorkflows);
    } catch (error) {
      console.error("Error loading logs:", error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...logs];

    if (searchTerm) {
      filtered = filtered.filter(
        (log) =>
          log.message?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          log.repository?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          log.workflow?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterRepo !== "all") {
      filtered = filtered.filter((log) => log.repository === filterRepo);
    }

    if (filterWorkflow !== "all") {
      filtered = filtered.filter((log) => log.workflow === filterWorkflow);
    }

    if (filterStatus !== "all") {
      filtered = filtered.filter((log) => log.level === filterStatus);
    }

    if (filterTimeRange !== "all") {
      const now = new Date();
      filtered = filtered.filter((log) => {
        const logDate = new Date(log.timestamp);
        const hoursDiff = (now - logDate) / (1000 * 60 * 60);

        switch (filterTimeRange) {
          case "1h":
            return hoursDiff <= 1;
          case "24h":
            return hoursDiff <= 24;
          case "7d":
            return hoursDiff <= 168;
          case "30d":
            return hoursDiff <= 720;
          default:
            return true;
        }
      });
    }

    setFilteredLogs(filtered);
    setCurrentPage(1);
  };

  const getLogLevelClass = (level) => {
    switch (level?.toLowerCase()) {
      case "error":
        return "log-error";
      case "warning":
        return "log-warning";
      case "success":
        return "log-success";
      default:
        return "log-info";
    }
  };

  const indexOfLastLog = currentPage * logsPerPage;
  const indexOfFirstLog = indexOfLastLog - logsPerPage;
  const currentLogs = filteredLogs.slice(indexOfFirstLog, indexOfLastLog);
  const totalPages = Math.ceil(filteredLogs.length / logsPerPage);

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
      <div className="logs-container">
        <div className="logs-header">
          <h1>Logs & History</h1>
          <div className="logs-stats">
            <div className="stat-item">
              <span className="stat-value">{filteredLogs.length}</span>
              <span className="stat-label">Total Logs</span>
            </div>
          </div>
        </div>

        <div className="logs-filters">
          <div className="search-box">
            <FiSearch />
            <input
              type="text"
              placeholder="Search logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={filterRepo}
            onChange={(e) => setFilterRepo(e.target.value)}
          >
            <option value="all">All Repositories</option>
            {repositories.map((repo) => (
              <option key={repo} value={repo}>
                {repo}
              </option>
            ))}
          </select>

          <select
            value={filterWorkflow}
            onChange={(e) => setFilterWorkflow(e.target.value)}
          >
            <option value="all">All Workflows</option>
            {workflows.map((workflow) => (
              <option key={workflow} value={workflow}>
                {workflow}
              </option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="info">Info</option>
            <option value="success">Success</option>
            <option value="warning">Warning</option>
            <option value="error">Error</option>
          </select>

          <select
            value={filterTimeRange}
            onChange={(e) => setFilterTimeRange(e.target.value)}
          >
            <option value="all">All Time</option>
            <option value="1h">Last Hour</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
        </div>

        <div className="logs-table">
          {currentLogs.length === 0 ? (
            <div className="no-logs">No logs found matching your filters.</div>
          ) : (
            <>
              <table>
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>Level</th>
                    <th>Repository</th>
                    <th>Workflow</th>
                    <th>Message</th>
                  </tr>
                </thead>
                <tbody>
                  {currentLogs.map((log) => (
                    <tr key={log._id} className={getLogLevelClass(log.level)}>
                      <td className="log-timestamp">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td>
                        <span
                          className={`log-badge ${getLogLevelClass(log.level)}`}
                        >
                          {log.level || "info"}
                        </span>
                      </td>
                      <td>{log.repository || "-"}</td>
                      <td>{log.workflow || "-"}</td>
                      <td className="log-message">{log.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(prev - 1, 1))
                    }
                    disabled={currentPage === 1}
                  >
                    <FiChevronLeft /> Previous
                  </button>
                  <span className="page-info">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                  >
                    Next <FiChevronRight />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Logs;
