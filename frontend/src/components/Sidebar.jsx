import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiHome,
  FiFolder,
  FiZap,
  FiActivity,
  FiSettings,
  FiUsers,
  FiBook,
} from "react-icons/fi";
import { useUserStore } from "../context/userStore";
import "./Sidebar.css";

const Sidebar = () => {
  const location = useLocation();
  const { user } = useUserStore();

  const menuItems = [
    { path: "/dashboard", icon: <FiHome />, label: "Dashboard" },
    { path: "/repositories", icon: <FiFolder />, label: "Repositories" },
    { path: "/workflows", icon: <FiZap />, label: "Workflows" },
    { path: "/runs", icon: <FiActivity />, label: "Run History" },
    { path: "/documentation", icon: <FiBook />, label: "Documentation" },
    { path: "/settings", icon: <FiSettings />, label: "Settings" },
  ];

  if (user?.role === "admin") {
    menuItems.push({ path: "/admin", icon: <FiUsers />, label: "Admin" });
  }

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <motion.div
          className="brand-icon"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          ⚡
        </motion.div>
        <h1>GitFlow</h1>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${isActive(item.path) ? "active" : ""}`}
          >
            <motion.div whileHover={{ x: 4 }} className="nav-item-content">
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {isActive(item.path) && (
                <motion.div
                  className="active-indicator"
                  layoutId="activeIndicator"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </motion.div>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">
            {user?.username?.charAt(0).toUpperCase()}
          </div>
          <div className="user-details">
            <div className="user-name">{user?.username}</div>
            <div className="user-role">{user?.role}</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
