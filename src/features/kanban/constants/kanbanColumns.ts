import type { TaskStatus } from '@/shared/types';

/** Kanban board columns — excludes cancelled status */
export const KANBAN_STATUSES: TaskStatus[] = [
  'backlog',
  'todo',
  'in_progress',
  'in_review',
  'done',
];

export const KANBAN_COLUMN_LABELS: Record<TaskStatus, string> = {
  backlog: 'Backlog',
  todo: 'To Do',
  in_progress: 'In Progress',
  in_review: 'In Review',
  done: 'Done',
  cancelled: 'Cancelled',
};

export const KANBAN_COLUMN_COLORS: Record<TaskStatus, string> = {
  backlog: 'border-t-muted-foreground/40',
  todo: 'border-t-priority-low',
  in_progress: 'border-t-priority-medium',
  in_review: 'border-t-accent',
  done: 'border-t-success',
  cancelled: 'border-t-destructive',
};
