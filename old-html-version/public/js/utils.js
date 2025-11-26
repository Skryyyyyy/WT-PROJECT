// API Base URL
const API_URL = "http://localhost:3000/api";

// ===========================
// ICON HELPER
// ===========================
function icon(name, className = "") {
  return `<svg class="icon ${className}"><use href="/icons.svg#icon-${name}"></use></svg>`;
}

// ===========================
// TOAST NOTIFICATION SYSTEM
// ===========================
const Toast = {
  container: null,

  init() {
    if (!this.container) {
      this.container = document.createElement("div");
      this.container.className = "toast-container";
      document.body.appendChild(this.container);
    }
  },

  show(message, type = "info", title = "", duration = 4000) {
    this.init();

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;

    const iconName =
      {
        success: "check",
        error: "alert",
        warning: "alert",
        info: "alert",
      }[type] || "alert";

    const defaultTitles = {
      success: "Success",
      error: "Error",
      warning: "Warning",
      info: "Info",
    };

    const toastTitle = title || defaultTitles[type];

    toast.innerHTML = `
      <div class="toast-icon">
        ${icon(iconName)}
      </div>
      <div class="toast-content">
        <div class="toast-title">${toastTitle}</div>
        <div class="toast-message">${message}</div>
      </div>
      <button class="toast-close" onclick="Toast.remove(this.parentElement)">
        ${icon("x")}
      </button>
    `;

    this.container.appendChild(toast);

    if (duration > 0) {
      setTimeout(() => this.remove(toast), duration);
    }

    return toast;
  },

  success(message, title = "") {
    return this.show(message, "success", title);
  },

  error(message, title = "") {
    return this.show(message, "error", title);
  },

  warning(message, title = "") {
    return this.show(message, "warning", title);
  },

  info(message, title = "") {
    return this.show(message, "info", title);
  },

  remove(toast) {
    toast.classList.add("removing");
    setTimeout(() => {
      if (toast.parentElement) {
        toast.parentElement.removeChild(toast);
      }
    }, 300);
  },
};

// ===========================
// SKELETON LOADER HELPERS
// ===========================
function createSkeletonStatCard() {
  return `
    <div class="skeleton-stat-card">
      <div class="skeleton skeleton-icon"></div>
      <div class="skeleton-stat-content">
        <div class="skeleton skeleton-text small" style="width: 60%;"></div>
        <div class="skeleton skeleton-text large" style="width: 40%;"></div>
      </div>
    </div>
  `;
}

function createSkeletonCard() {
  return `
    <div class="skeleton-card">
      <div class="skeleton skeleton-text large" style="width: 30%; margin-bottom: 16px;"></div>
      <div class="skeleton skeleton-text" style="width: 100%;"></div>
      <div class="skeleton skeleton-text" style="width: 80%;"></div>
      <div class="skeleton skeleton-text" style="width: 90%;"></div>
    </div>
  `;
}

function createSkeletonTableRow(columns = 4) {
  const skeletons = Array(columns)
    .fill()
    .map(() => '<div class="skeleton skeleton-text"></div>')
    .join("");
  return `<div class="skeleton-table-row">${skeletons}</div>`;
}

function showLoadingState(containerId, type = "card", count = 1) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let html = "";
  for (let i = 0; i < count; i++) {
    if (type === "stat-card") {
      html += createSkeletonStatCard();
    } else if (type === "table-row") {
      html += createSkeletonTableRow();
    } else {
      html += createSkeletonCard();
    }
  }
  container.innerHTML = html;
}

// ===========================
// EMPTY STATE HELPERS
// ===========================
function showEmptyState(containerId, options = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const {
    icon: iconName = "package",
    title = "No items found",
    description = "Get started by creating your first item.",
    actionText = "",
    actionHandler = null,
  } = options;

  const actionHtml = actionText
    ? `
    <button class="btn btn-primary empty-state-action" onclick="${actionHandler}">
      ${icon("plus")} ${actionText}
    </button>
  `
    : "";

  container.innerHTML = `
    <div class="empty-state">
      <div class="empty-state-icon">
        ${icon(iconName, "icon-xl")}
      </div>
      <div class="empty-state-title">${title}</div>
      <div class="empty-state-description">${description}</div>
      ${actionHtml}
    </div>
  `;
}

// Get token from localStorage
function getToken() {
  return localStorage.getItem("token");
}

// Set token in localStorage
function setToken(token) {
  localStorage.setItem("token", token);
}

// Remove token
function removeToken() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

// Get user from localStorage
function getUser() {
  const userStr = localStorage.getItem("user");
  return userStr ? JSON.parse(userStr) : null;
}

// Set user in localStorage
function setUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

// Check if user is authenticated
function isAuthenticated() {
  return !!getToken();
}

// Redirect to login if not authenticated
function requireAuth() {
  if (!isAuthenticated()) {
    window.location.href = "/login";
    return false;
  }
  return true;
}

// API Request wrapper
async function apiRequest(endpoint, options = {}) {
  const token = getToken();

  const config = {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      if (response.status === 401) {
        removeToken();
        window.location.href = "/login";
      }
      throw new Error(data.error || "Request failed");
    }

    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
}

// Show toast notification
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 16px 24px;
    background: ${
      type === "success" ? "#27AE60" : type === "error" ? "#EB5757" : "#1A73E8"
    };
    color: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 10000;
    animation: slideIn 0.3s ease;
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "slideOut 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Format date
function formatDate(date) {
  return new Date(date).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Format duration
function formatDuration(start, end) {
  const duration = new Date(end) - new Date(start);
  const seconds = Math.floor(duration / 1000);
  const minutes = Math.floor(seconds / 60);

  if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`;
  }
  return `${seconds}s`;
}

// Logout
function logout() {
  removeToken();
  window.location.href = "/login";
}

// Generate unique ID
function generateId() {
  return `node_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Add CSS animations
const style = document.createElement("style");
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
