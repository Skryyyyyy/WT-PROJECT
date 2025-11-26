import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const isActive = (path) => (location.pathname === path ? "active" : "");

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/dashboard">
            <span className="brand-icon">⚡</span>
            GitFlow Automator
          </Link>
        </div>

        <div className="navbar-menu">
          <Link
            to="/dashboard"
            className={`nav-link ${isActive("/dashboard")}`}
          >
            Dashboard
          </Link>
          <Link
            to="/repositories"
            className={`nav-link ${isActive("/repositories")}`}
          >
            Repositories
          </Link>
          <Link
            to="/workflows"
            className={`nav-link ${isActive("/workflows")}`}
          >
            Workflows
          </Link>
          <Link to="/commits" className={`nav-link ${isActive("/commits")}`}>
            Commits
          </Link>
          <Link to="/logs" className={`nav-link ${isActive("/logs")}`}>
            Logs
          </Link>
          <Link to="/history" className={`nav-link ${isActive("/history")}`}>
            History
          </Link>
          <Link
            to="/documentation"
            className={`nav-link ${isActive("/documentation")}`}
          >
            Docs
          </Link>
        </div>

        <div className="navbar-actions">
          <Link to="/settings" className="nav-link">
            Settings
          </Link>
          {user.role === "admin" && (
            <Link to="/admin" className="nav-link">
              Admin
            </Link>
          )}
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
