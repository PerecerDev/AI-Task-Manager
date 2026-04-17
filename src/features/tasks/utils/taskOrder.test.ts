import { describe, it, expect } from 'vitest';
import type { Task } from '@/shared/types';
import { applyTaskMove } from './taskOrder';

const makeTask = (overrides: Partial<Task> & Pick<Task, 'id' | 'status' | 'order'>): Task => ({
  projectId: 'proj-1',
  title: `Task ${overrides.id}`,
  priority: 'none',
  labelIds: [],
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
  ...overrides,
});

describe('applyTaskMove', () => {
  it('moves task to a different column and updates status', () => {
    const tasks = [
      makeTask({ id: 'a', status: 'todo', order: 0 }),
      makeTask({ id: 'b', status: 'todo', order: 1 }),
      makeTask({ id: 'c', status: 'in_progress', order: 0 }),
    ];

    const result = applyTaskMove(tasks, 'a', 'in_progress', 1);

    expect(result.find((t) => t.id === 'a')?.status).toBe('in_progress');
    expect(result.find((t) => t.id === 'a')?.order).toBe(1);
    expect(result.find((t) => t.id === 'b')?.order).toBe(0);
  });

  it('reorders within the same column', () => {
    const tasks = [
      makeTask({ id: 'a', status: 'todo', order: 0 }),
      makeTask({ id: 'b', status: 'todo', order: 1 }),
      makeTask({ id: 'c', status: 'todo', order: 2 }),
    ];

    const result = applyTaskMove(tasks, 'a', 'todo', 2);

    expect(result.find((t) => t.id === 'a')?.order).toBe(2);
    expect(result.find((t) => t.id === 'b')?.order).toBe(0);
    expect(result.find((t) => t.id === 'c')?.order).toBe(1);
  });
});
