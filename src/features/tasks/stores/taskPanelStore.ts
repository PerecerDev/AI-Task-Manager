import { create } from 'zustand';

type TaskPanelMode = 'create' | 'edit';

interface TaskPanelState {
  isOpen: boolean;
  mode: TaskPanelMode;
  projectId: string | null;
  taskId: string | null;
  openCreate: (projectId: string) => void;
  openEdit: (taskId: string, projectId: string) => void;
  close: () => void;
}

export const useTaskPanelStore = create<TaskPanelState>((set) => ({
  isOpen: false,
  mode: 'create',
  projectId: null,
  taskId: null,
  openCreate: (projectId) => {
    set({ isOpen: true, mode: 'create', projectId, taskId: null });
  },
  openEdit: (taskId, projectId) => {
    set({ isOpen: true, mode: 'edit', projectId, taskId });
  },
  close: () => {
    set({ isOpen: false, projectId: null, taskId: null });
  },
}));
