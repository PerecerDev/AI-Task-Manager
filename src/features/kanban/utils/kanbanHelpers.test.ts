import { describe, it, expect } from 'vitest';
import type { Task } from '@/shared/types';
import { groupTasksByStatus } from './kanbanHelpers';

const makeTask = (overrides: Partial<Task> & Pick<Task, 'id' | 'status' | 'order'>): Task => ({
  projectId: 'proj-1',
  title: `Task ${overrides.id}`,
  priority: 'none',
  labelIds: [],
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
  ...overrides,
});

describe('groupTasksByStatus', () => {
  it('groups tasks by status in column order', () => {
    const tasks = [
      makeTask({ id: '1', status: 'todo', order: 0 }),
      makeTask({ id: '2', status: 'done', order: 0 }),
      makeTask({ id: '3', status: 'todo', order: 1 }),
    ];

    const columns = groupTasksByStatus(tasks);
    const todoColumn = columns.find((c) => c.status === 'todo');

    expect(todoColumn?.tasks).toHaveLength(2);
    expect(todoColumn?.tasks[0].id).toBe('1');
    expect(todoColumn?.tasks[1].id).toBe('3');
  });

  it('returns empty columns for statuses with no tasks', () => {
    const columns = groupTasksByStatus([]);
    expect(columns.every((c) => c.tasks.length === 0)).toBe(true);
  });
});
