import { delay } from '@/shared/lib';
import type { Label } from '@/shared/types';

const STORAGE_KEY = 'atm_labels';

function loadLabels(): Label[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  return JSON.parse(raw) as Label[];
}

export const labelService = {
  async getByProject(projectId: string): Promise<Label[]> {
    await delay(100);
    return loadLabels().filter((l) => l.projectId === projectId);
  },

  async getAll(): Promise<Label[]> {
    await delay(100);
    return loadLabels();
  },
};
