import { describe, it, expect } from 'vitest';
import type { Project, Task } from '@/shared/types';
import { computeStatistics } from './computeStatistics';

const makeTask = (overrides: Partial<Task> & Pick<Task, 'id'>): Task => ({
  projectId: 'proj-1',
  title: 'Task',
  status: 'todo',
  priority: 'medium',
  labelIds: [],
  order: 0,
  createdAt: '2026-03-01T10:00:00.000Z',
  updatedAt: '2026-03-01T10:00:00.000Z',
  ...overrides,
});

const projects: Project[] = [
  {
    id: 'proj-1',
    name: 'Alpha',
    color: '#3B82F6',
    ownerId: 'user-1',
    memberIds: ['user-1'],
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'proj-2',
    name: 'Beta',
    color: '#10B981',
    ownerId: 'user-1',
    memberIds: ['user-1'],
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
];

describe('computeStatistics', () => {
  it('computes overview metrics', () => {
    const tasks = [
      makeTask({ id: '1', status: 'done' }),
      makeTask({ id: '2', status: 'in_progress' }),
      makeTask({ id: '3', status: 'todo', dueDate: '2020-01-01' }),
      makeTask({ id: '4', status: 'cancelled' }),
    ];

    const result = computeStatistics(tasks, projects);

    expect(result.overview.total).toBe(4);
    expect(result.overview.done).toBe(1);
    expect(result.overview.inProgress).toBe(1);
    expect(result.overview.overdue).toBe(1);
    expect(result.overview.completionRate).toBe(25);
  });

  it('filters by project when projectId is provided', () => {
    const tasks = [
      makeTask({ id: '1', projectId: 'proj-1', status: 'done' }),
      makeTask({ id: '2', projectId: 'proj-2', status: 'todo' }),
    ];

    const result = computeStatistics(tasks, projects, 'proj-1');

    expect(result.overview.total).toBe(1);
    expect(result.overview.done).toBe(1);
    expect(result.projectCompletion).toHaveLength(1);
    expect(result.projectCompletion[0].name).toBe('Alpha');
  });

  it('builds status breakdown excluding zero counts', () => {
    const tasks = [
      makeTask({ id: '1', status: 'done' }),
      makeTask({ id: '2', status: 'done' }),
      makeTask({ id: '3', status: 'todo' }),
    ];

    const result = computeStatistics(tasks, projects);

    expect(result.statusBreakdown).toHaveLength(2);
    expect(result.statusBreakdown.find((s) => s.status === 'done')?.count).toBe(2);
    expect(result.statusBreakdown.find((s) => s.status === 'todo')?.count).toBe(1);
  });

  it('returns 14-day completion trend', () => {
    const result = computeStatistics([makeTask({ id: '1', status: 'done' })], projects);

    expect(result.completionTrend).toHaveLength(14);
    const firstPoint = result.completionTrend[0];
    expect(firstPoint.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(firstPoint.label.length).toBeGreaterThan(0);
    expect(typeof firstPoint.completed).toBe('number');
    expect(typeof firstPoint.created).toBe('number');
  });
});
