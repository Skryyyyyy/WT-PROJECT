import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import {
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiAlertCircle,
} from "react-icons/fi";

const History = () => {
  const [executions, setExecutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, success, failed

  useEffect(() => {
    loadExecutions();
  }, []);

  const loadExecutions = async () => {
    try {
      setLoading(true);
      const response = await api.get("/executions");
      setExecutions(response.data || []);
    } catch (error) {
      console.error("Error loading executions:", error);
      setExecutions([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "success":
        return <FiCheckCircle style={{ color: "#4CAF50" }} />;
      case "failed":
        return <FiXCircle style={{ color: "#f44336" }} />;
      default:
        return <FiAlertCircle style={{ color: "#ff9800" }} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "success":
        return "#4CAF50";
      case "failed":
        return "#f44336";
      default:
        return "#ff9800";
    }
  };

  const filteredExecutions = executions.filter((exec) => {
    if (filter === "all") return true;
    return exec.status === filter;
  });

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            <FiClock style={{ marginRight: "10px" }} />
            Execution History
          </h1>
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              className={`btn ${
                filter === "all" ? "btn-primary" : "btn-secondary"
              }`}
              onClick={() => setFilter("all")}
            >
              All
            </button>
            <button
              className={`btn ${
                filter === "success" ? "btn-primary" : "btn-secondary"
              }`}
              onClick={() => setFilter("success")}
            >
              Success
            </button>
            <button
              className={`btn ${
                filter === "failed" ? "btn-primary" : "btn-secondary"
              }`}
              onClick={() => setFilter("failed")}
            >
              Failed
            </button>
          </div>
        </div>

        <div className="card">
          {loading ? (
            <div
              style={{ textAlign: "center", padding: "40px", color: "#888" }}
            >
              <p>Loading execution history...</p>
            </div>
          ) : filteredExecutions.length === 0 ? (
            <div
              style={{ textAlign: "center", padding: "40px", color: "#888" }}
            >
              <FiClock
                size={48}
                style={{ opacity: 0.3, marginBottom: "15px" }}
              />
              <p>No execution history found.</p>
              <p style={{ fontSize: "14px", marginTop: "10px" }}>
                Workflow executions will appear here.
              </p>
            </div>
          ) : (
            <div>
              {filteredExecutions.map((execution, index) => (
                <div
                  key={execution._id || index}
                  style={{
                    padding: "15px",
                    borderBottom:
                      index < filteredExecutions.length - 1
                        ? "1px solid #30363d"
                        : "none",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "15px",
                      flex: 1,
                    }}
                  >
                    {getStatusIcon(execution.status)}
                    <div>
                      <div style={{ fontWeight: "600", marginBottom: "5px" }}>
                        {execution.workflowName || "Workflow"}
                      </div>
                      <div style={{ fontSize: "13px", color: "#8b949e" }}>
                        {execution.trigger || "Manual trigger"} •{" "}
                        {new Date(
                          execution.startedAt || execution.createdAt
                        ).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "15px",
                    }}
                  >
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "13px", color: "#8b949e" }}>
                        Duration
                      </div>
                      <div style={{ fontFamily: "monospace" }}>
                        {execution.duration || "< 1s"}
                      </div>
                    </div>
                    <span
                      style={{
                        padding: "4px 12px",
                        borderRadius: "12px",
                        fontSize: "12px",
                        fontWeight: "600",
                        background: `${getStatusColor(execution.status)}22`,
                        color: getStatusColor(execution.status),
                        border: `1px solid ${getStatusColor(execution.status)}`,
                      }}
                    >
                      {execution.status}
                    </span>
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

export default History;
