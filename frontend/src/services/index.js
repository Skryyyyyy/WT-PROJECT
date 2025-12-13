import api from "./api";

export const authService = {
  login: async (username, password) => {
    const response = await api.post("/api/auth/login", { username, password });
    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
    }
    return response.data;
  },

  register: async (userData) => {
    const response = await api.post("/api/auth/register", userData);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  getCurrentUser: () => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem("token");
  },
};

export const repositoryService = {
  getAll: async () => {
    const response = await api.get("/api/repositories");
    return response.data.repositories || response.data;
  },

  sync: async () => {
    const response = await api.post("/api/repositories/sync");
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/api/repositories/${id}`);
    return response.data.data || response.data;
  },

  create: async (repoData) => {
    const response = await api.post("/api/repositories", repoData);
    return response.data;
  },

  update: async (id, repoData) => {
    const response = await api.put(`/api/repositories/${id}`, repoData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/api/repositories/${id}`);
    return response.data;
  },

  getCommits: async (id) => {
    const response = await api.get(`/api/repositories/${id}/commits`);
    return response.data;
  },

  getContents: async (id, path = "") => {
    const response = await api.get(`/api/repositories/${id}/contents`, {
      params: { path },
    });
    return response.data;
  },

  getBranches: async (id) => {
    const response = await api.get(`/api/repositories/${id}/branches`);
    return response.data;
  },
};

export const workflowService = {
  getAll: async () => {
    const response = await api.get("/api/workflows");
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/api/workflows/${id}`);
    return response.data;
  },

  create: async (workflowData) => {
    const response = await api.post("/api/workflows", workflowData);
    return response.data;
  },

  update: async (id, workflowData) => {
    const response = await api.put(`/api/workflows/${id}`, workflowData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/api/workflows/${id}`);
    return response.data;
  },

  execute: async (id) => {
    const response = await api.post(`/api/workflows/${id}/execute`);
    return response.data;
  },
};

export const logService = {
  getAll: async () => {
    const response = await api.get("/api/logs");
    return response.data;
  },

  getByWorkflow: async (workflowId) => {
    const response = await api.get(`/api/logs/workflow/${workflowId}`);
    return response.data;
  },
};
