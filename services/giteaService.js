const axios = require("axios");

// Gitea API Base URL
const GITEA_URL = process.env.GITEA_URL || "http://localhost:3001";
const GITEA_TOKEN = process.env.GITEA_API_TOKEN;

// Create axios instance with default config
const giteaAPI = axios.create({
  baseURL: `${GITEA_URL}/api/v1`,
  headers: {
    Authorization: `token ${GITEA_TOKEN}`,
    "Content-Type": "application/json",
  },
});

/**
 * Get current authenticated user
 */
async function getCurrentUser() {
  try {
    const response = await giteaAPI.get("/user");
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
}

/**
 * Get all repositories for authenticated user
 */
async function getRepositories(username) {
  try {
    const endpoint = username ? `/users/${username}/repos` : "/user/repos";
    const response = await giteaAPI.get(endpoint, {
      params: {
        page: 1,
        limit: 50,
      },
    });
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
}

/**
 * Get repository details
 */
async function getRepository(owner, repo) {
  try {
    const response = await giteaAPI.get(`/repos/${owner}/${repo}`);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
}

/**
 * Create a new repository
 */
async function createRepository(data) {
  try {
    const payload = {
      name: data.name,
      description: data.description || "",
      private: data.private || false,
      auto_init: data.autoInit || true,
      default_branch: data.defaultBranch || "main",
      license: data.license || "",
      readme: data.readme || "Default",
    };

    const response = await giteaAPI.post("/user/repos", payload);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
}

/**
 * Delete a repository
 */
async function deleteRepository(owner, repo) {
  try {
    await giteaAPI.delete(`/repos/${owner}/${repo}`);
    return {
      success: true,
      message: "Repository deleted successfully",
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
}

/**
 * Get repository commits
 */
async function getCommits(owner, repo, branch = "main", page = 1, limit = 30) {
  try {
    const response = await giteaAPI.get(`/repos/${owner}/${repo}/commits`, {
      params: {
        sha: branch,
        page: page,
        limit: limit,
      },
    });
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
}

/**
 * Get repository branches
 */
async function getBranches(owner, repo) {
  try {
    const response = await giteaAPI.get(`/repos/${owner}/${repo}/branches`);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
}

/**
 * Get repository contents (files/folders)
 */
async function getContents(owner, repo, path = "") {
  try {
    const response = await giteaAPI.get(
      `/repos/${owner}/${repo}/contents/${path}`
    );
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
}

/**
 * Create webhook for repository
 */
async function createWebhook(owner, repo, webhookUrl) {
  try {
    const payload = {
      type: "gitea",
      config: {
        url: webhookUrl,
        content_type: "json",
        secret: process.env.GITEA_WEBHOOK_SECRET || "",
      },
      events: [
        "push",
        "create",
        "delete",
        "pull_request",
        "issues",
        "issue_comment",
        "release",
      ],
      active: true,
    };

    const response = await giteaAPI.post(
      `/repos/${owner}/${repo}/hooks`,
      payload
    );
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
}

/**
 * Delete webhook
 */
async function deleteWebhook(owner, repo, webhookId) {
  try {
    await giteaAPI.delete(`/repos/${owner}/${repo}/hooks/${webhookId}`);
    return {
      success: true,
      message: "Webhook deleted successfully",
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
}

/**
 * Get repository webhooks
 */
async function getWebhooks(owner, repo) {
  try {
    const response = await giteaAPI.get(`/repos/${owner}/${repo}/hooks`);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
}

/**
 * Get repository statistics
 */
async function getRepoStats(owner, repo) {
  try {
    const [repoInfo, commits, branches] = await Promise.all([
      getRepository(owner, repo),
      getCommits(owner, repo, "main", 1, 1),
      getBranches(owner, repo),
    ]);

    return {
      success: true,
      data: {
        repo: repoInfo.data,
        totalCommits: commits.data?.length || 0,
        totalBranches: branches.data?.length || 0,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
}

/**
 * Search repositories
 */
async function searchRepositories(query, limit = 10) {
  try {
    const response = await giteaAPI.get("/repos/search", {
      params: {
        q: query,
        limit: limit,
      },
    });
    return {
      success: true,
      data: response.data.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
}

/**
 * Test Gitea connection
 */
async function testConnection() {
  try {
    const response = await giteaAPI.get("/version");
    return {
      success: true,
      data: {
        version: response.data.version,
        url: GITEA_URL,
        connected: true,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      connected: false,
    };
  }
}

module.exports = {
  getCurrentUser,
  getRepositories,
  getRepository,
  createRepository,
  deleteRepository,
  getCommits,
  getBranches,
  getContents,
  createWebhook,
  deleteWebhook,
  getWebhooks,
  getRepoStats,
  searchRepositories,
  testConnection,
};
