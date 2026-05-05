import {
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
} from 'date-fns';
import type { Task } from '@/shared/types';

export interface CalendarDay {
  date: Date;
  dateKey: string;
  isCurrentMonth: boolean;
  isToday: boolean;
}

/** Build a 6-week month grid starting Monday */
export function buildMonthGrid(referenceDate: Date): CalendarDay[] {
  const monthStart = startOfMonth(referenceDate);
  const monthEnd = endOfMonth(referenceDate);
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  return eachDayOfInterval({ start: gridStart, end: gridEnd }).map((date) => ({
    date,
    dateKey: format(date, 'yyyy-MM-dd'),
    isCurrentMonth: isSameMonth(date, referenceDate),
    isToday: isToday(date),
  }));
}

/** Normalize due date to yyyy-MM-dd key */
export function toDateKey(dueDate: string): string {
  return dueDate.split('T')[0];
}

/** Group tasks by due date key */
export function groupTasksByDueDate(tasks: Task[]): Map<string, Task[]> {
  const map = new Map<string, Task[]>();

  for (const task of tasks) {
    if (!task.dueDate) continue;
    const key = toDateKey(task.dueDate);
    const list = map.get(key) ?? [];
    list.push(task);
    map.set(key, list);
  }

  for (const [key, list] of map) {
    map.set(
      key,
      list.sort((a, b) => a.title.localeCompare(b.title)),
    );
  }

  return map;
}

export function getTasksWithoutDueDate(tasks: Task[]): Task[] {
  return tasks.filter((t) => !t.dueDate);
}

export const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

export const MAX_VISIBLE_TASKS_PER_DAY = 3;
