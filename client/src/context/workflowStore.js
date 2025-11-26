import { create } from "zustand";

export const useWorkflowStore = create((set, get) => ({
  workflows: [],
  currentWorkflow: null,
  runs: [],
  loading: false,
  error: null,

  setWorkflows: (workflows) => set({ workflows }),

  addWorkflow: (workflow) =>
    set((state) => ({
      workflows: [...state.workflows, workflow],
    })),

  updateWorkflow: (id, updates) =>
    set((state) => ({
      workflows: state.workflows.map((wf) =>
        wf._id === id ? { ...wf, ...updates } : wf
      ),
      currentWorkflow:
        state.currentWorkflow?._id === id
          ? { ...state.currentWorkflow, ...updates }
          : state.currentWorkflow,
    })),

  deleteWorkflow: (id) =>
    set((state) => ({
      workflows: state.workflows.filter((wf) => wf._id !== id),
    })),

  setCurrentWorkflow: (workflow) => set({ currentWorkflow: workflow }),

  setRuns: (runs) => set({ runs }),

  addRun: (run) =>
    set((state) => ({
      runs: [run, ...state.runs],
    })),

  updateRun: (id, updates) =>
    set((state) => ({
      runs: state.runs.map((run) =>
        run._id === id ? { ...run, ...updates } : run
      ),
    })),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),

  getWorkflowById: (id) => {
    const { workflows } = get();
    return workflows.find((wf) => wf._id === id);
  },
}));
