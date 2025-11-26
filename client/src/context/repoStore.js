import { create } from "zustand";

export const useRepoStore = create((set, get) => ({
  repositories: [],
  currentRepo: null,
  loading: false,
  error: null,

  setRepositories: (repos) => set({ repositories: repos }),

  addRepository: (repo) =>
    set((state) => ({
      repositories: [...state.repositories, repo],
    })),

  updateRepository: (id, updates) =>
    set((state) => ({
      repositories: state.repositories.map((repo) =>
        repo._id === id ? { ...repo, ...updates } : repo
      ),
    })),

  deleteRepository: (id) =>
    set((state) => ({
      repositories: state.repositories.filter((repo) => repo._id !== id),
    })),

  setCurrentRepo: (repo) => set({ currentRepo: repo }),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),

  getRepoById: (id) => {
    const { repositories } = get();
    return repositories.find((repo) => repo._id === id);
  },
}));
