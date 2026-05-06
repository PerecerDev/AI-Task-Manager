import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ProjectViewMode = 'list' | 'board' | 'calendar';

interface ProjectViewState {
  viewMode: ProjectViewMode;
  setViewMode: (mode: ProjectViewMode) => void;
}

export const useProjectViewStore = create<ProjectViewState>()(
  persist(
    (set) => ({
      viewMode: 'board',
      setViewMode: (viewMode) => {
        set({ viewMode });
      },
    }),
    { name: 'atm_project_view' },
  ),
);
