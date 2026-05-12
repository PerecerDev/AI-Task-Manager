import { delay } from '@/shared/lib';
import type { Subtask } from '@/shared/types';

const STORAGE_KEY = 'atm_subtasks';

function loadSubtasks(): Subtask[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  return JSON.parse(raw) as Subtask[];
}

function saveSubtasks(subtasks: Subtask[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(subtasks));
}

export const subtaskService = {
  async getByTask(taskId: string): Promise<Subtask[]> {
    await delay(100);
    return loadSubtasks()
      .filter((s) => s.taskId === taskId)
      .sort((a, b) => a.order - b.order);
  },

  async createMany(taskId: string, titles: string[]): Promise<Subtask[]> {
    await delay(150);
    const existing = loadSubtasks();
    const taskSubtasks = existing.filter((s) => s.taskId === taskId);
    const now = new Date().toISOString();

    const created: Subtask[] = titles.map((title, i) => ({
      id: `subtask-${crypto.randomUUID()}`,
      taskId,
      title,
      completed: false,
      order: taskSubtasks.length + i,
      createdAt: now,
    }));

    saveSubtasks([...existing, ...created]);
    return created;
  },

  async toggle(id: string): Promise<Subtask> {
    await delay(100);
    const subtasks = loadSubtasks();
    const index = subtasks.findIndex((s) => s.id === id);
    if (index === -1) throw new Error('Subtask not found');

    const updated = { ...subtasks[index], completed: !subtasks[index].completed };
    subtasks[index] = updated;
    saveSubtasks(subtasks);
    return updated;
  },

  async delete(id: string): Promise<void> {
    await delay(100);
    saveSubtasks(loadSubtasks().filter((s) => s.id !== id));
  },
};
