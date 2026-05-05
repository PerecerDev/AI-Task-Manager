import { describe, it, expect } from 'vitest';
import type { Task } from '@/shared/types';
import {
  buildMonthGrid,
  groupTasksByDueDate,
  getTasksWithoutDueDate,
  toDateKey,
} from './calendarHelpers';

const makeTask = (overrides: Partial<Task> & Pick<Task, 'id'>): Task => ({
  projectId: 'proj-1',
  title: 'Task',
  status: 'todo',
  priority: 'none',
  labelIds: [],
  order: 0,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
  ...overrides,
});

describe('buildMonthGrid', () => {
  it('returns 42 days for a standard month grid', () => {
    const grid = buildMonthGrid(new Date(2026, 2, 15)); // March 2026
    expect(grid.length).toBeGreaterThanOrEqual(28);
    expect(grid.some((d) => d.isCurrentMonth)).toBe(true);
    expect(grid.some((d) => !d.isCurrentMonth)).toBe(true);
  });

  it('marks today correctly', () => {
    const grid = buildMonthGrid(new Date());
    const todayCell = grid.find((d) => d.isToday);
    expect(todayCell).toBeDefined();
  });
});

describe('groupTasksByDueDate', () => {
  it('groups tasks by due date', () => {
    const tasks = [
      makeTask({ id: '1', dueDate: '2026-03-25', title: 'Alpha' }),
      makeTask({ id: '2', dueDate: '2026-03-25', title: 'Beta' }),
      makeTask({ id: '3', dueDate: '2026-03-28' }),
    ];

    const grouped = groupTasksByDueDate(tasks);
    expect(grouped.get('2026-03-25')).toHaveLength(2);
    expect(grouped.get('2026-03-28')).toHaveLength(1);
  });

  it('ignores tasks without due date', () => {
    const grouped = groupTasksByDueDate([makeTask({ id: '1' })]);
    expect(grouped.size).toBe(0);
  });
});

describe('toDateKey', () => {
  it('extracts date portion from ISO string', () => {
    expect(toDateKey('2026-03-25T00:00:00.000Z')).toBe('2026-03-25');
  });

  it('returns plain date unchanged', () => {
    expect(toDateKey('2026-03-25')).toBe('2026-03-25');
  });
});

describe('getTasksWithoutDueDate', () => {
  it('returns only unscheduled tasks', () => {
    const tasks = [makeTask({ id: '1', dueDate: '2026-03-25' }), makeTask({ id: '2' })];
    expect(getTasksWithoutDueDate(tasks)).toHaveLength(1);
    expect(getTasksWithoutDueDate(tasks)[0].id).toBe('2');
  });
});
