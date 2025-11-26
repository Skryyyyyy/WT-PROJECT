import React from "react";
import { motion } from "framer-motion";
import { FiSearch, FiBell, FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../context/userStore";
import "./Topbar.css";

const Topbar = ({ title, actions }) => {
  const navigate = useNavigate();
  const { logout } = useUserStore();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <h2 className="topbar-title">{title}</h2>
      </div>

      <div className="topbar-center">
        <div className="search-bar">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search repositories, workflows..."
            className="search-input"
          />
          <kbd className="search-shortcut">Ctrl K</kbd>
        </div>
      </div>

      <div className="topbar-right">
        {actions && actions}

        <motion.button
          className="topbar-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FiBell size={18} />
          <span className="notification-badge">3</span>
        </motion.button>

        <motion.button
          className="topbar-btn logout-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogout}
        >
          <FiLogOut size={18} />
        </motion.button>
      </div>
    </header>
  );
};

export default Topbar;
