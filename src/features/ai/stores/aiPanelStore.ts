import { create } from 'zustand';

interface AiPanelState {
  isOpen: boolean;
  projectId: string | null;
  selectedTaskId: string | null;
  open: (projectId: string, taskId?: string) => void;
  close: () => void;
  setSelectedTask: (taskId: string | null) => void;
}

export const useAiPanelStore = create<AiPanelState>((set) => ({
  isOpen: false,
  projectId: null,
  selectedTaskId: null,
  open: (projectId, taskId) => {
    set({ isOpen: true, projectId, selectedTaskId: taskId ?? null });
  },
  close: () => {
    set({ isOpen: false, projectId: null, selectedTaskId: null });
  },
  setSelectedTask: (taskId) => {
    set({ selectedTaskId: taskId });
  },
}));
