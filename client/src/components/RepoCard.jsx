import React from "react";
import { motion } from "framer-motion";
import { FiLock, FiGlobe, FiGitBranch, FiStar } from "react-icons/fi";
import "./RepoCard.css";

const RepoCard = ({ repo, onClick }) => {
  const {
    name,
    description,
    visibility,
    defaultBranch,
    language,
    stars,
    updatedAt,
  } = repo;

  const getLanguageColor = (lang) => {
    const colors = {
      JavaScript: "#f1e05a",
      TypeScript: "#2b7489",
      Python: "#3572A5",
      Java: "#b07219",
      Go: "#00ADD8",
      Rust: "#dea584",
      Ruby: "#701516",
    };
    return colors[lang] || "#8b949e";
  };

  return (
    <motion.div
      className="repo-card"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02, borderColor: "#58a6ff" }}
      onClick={onClick}
    >
      <div className="repo-header">
        <h3 className="repo-name">{name}</h3>
        <span className={`repo-visibility ${visibility}`}>
          {visibility === "private" ? (
            <FiLock size={14} />
          ) : (
            <FiGlobe size={14} />
          )}
          {visibility}
        </span>
      </div>

      {description && <p className="repo-description">{description}</p>}

      <div className="repo-meta">
        {language && (
          <div className="repo-language">
            <span
              className="language-dot"
              style={{ backgroundColor: getLanguageColor(language) }}
            />
            {language}
          </div>
        )}

        {stars > 0 && (
          <div className="repo-stars">
            <FiStar size={14} />
            {stars}
          </div>
        )}

        <div className="repo-branch">
          <FiGitBranch size={14} />
          {defaultBranch}
        </div>

        <div className="repo-updated">
          Updated {new Date(updatedAt).toLocaleDateString()}
        </div>
      </div>
    </motion.div>
  );
};

export default RepoCard;
