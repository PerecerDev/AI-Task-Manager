import { describe, it, expect } from 'vitest';
import type { Task } from '@/shared/types';
import { applyTaskFilters } from './applyTaskFilters';
import { DEFAULT_PROJECT_TASK_FILTERS } from '../types/taskFilter.types';

const makeTask = (overrides: Partial<Task> & Pick<Task, 'id'>): Task => ({
  projectId: 'proj-1',
  title: 'Default task',
  status: 'todo',
  priority: 'medium',
  labelIds: [],
  order: 0,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
  ...overrides,
});

describe('applyTaskFilters', () => {
  const tasks = [
    makeTask({
      id: '1',
      title: 'Fix login bug',
      status: 'todo',
      priority: 'high',
      labelIds: ['l1'],
    }),
    makeTask({
      id: '2',
      title: 'Design dashboard',
      status: 'done',
      priority: 'low',
      labelIds: ['l2'],
    }),
    makeTask({
      id: '3',
      title: 'API integration',
      description: 'Connect payment gateway',
      status: 'in_progress',
      priority: 'urgent',
    }),
  ];

  it('returns all tasks when filters are empty', () => {
    expect(applyTaskFilters(tasks, DEFAULT_PROJECT_TASK_FILTERS)).toHaveLength(3);
  });

  it('filters by search query on title', () => {
    const result = applyTaskFilters(tasks, { ...DEFAULT_PROJECT_TASK_FILTERS, search: 'login' });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('filters by search query on description', () => {
    const result = applyTaskFilters(tasks, { ...DEFAULT_PROJECT_TASK_FILTERS, search: 'payment' });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('3');
  });

  it('filters by status', () => {
    const result = applyTaskFilters(tasks, { ...DEFAULT_PROJECT_TASK_FILTERS, status: 'done' });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('2');
  });

  it('filters by priority', () => {
    const result = applyTaskFilters(tasks, { ...DEFAULT_PROJECT_TASK_FILTERS, priority: 'urgent' });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('3');
  });

  it('filters by label', () => {
    const result = applyTaskFilters(tasks, { ...DEFAULT_PROJECT_TASK_FILTERS, labelId: 'l1' });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('combines multiple filters', () => {
    const result = applyTaskFilters(tasks, {
      ...DEFAULT_PROJECT_TASK_FILTERS,
      status: 'todo',
      priority: 'high',
    });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });
});
