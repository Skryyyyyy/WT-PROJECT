import React from "react";
import { motion } from "framer-motion";
import "./StatCard.css";

const StatCard = ({ icon, label, value, change, trend, color = "#58a6ff" }) => {
  const trendColor =
    trend === "up" ? "#3fb950" : trend === "down" ? "#f85149" : "#8b949e";

  return (
    <motion.div
      className="stat-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4, boxShadow: "0 8px 24px rgba(0,0,0,0.4)" }}
    >
      <div className="stat-icon" style={{ background: `${color}20`, color }}>
        {icon}
      </div>
      <div className="stat-content">
        <motion.div
          className="stat-value"
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          {value}
        </motion.div>
        <div className="stat-label">{label}</div>
        {change && (
          <div className="stat-change" style={{ color: trendColor }}>
            {trend === "up" && "↑"}
            {trend === "down" && "↓"}
            {change}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default StatCard;
