import type { TaskPriority, TaskStatus } from '@/shared/types';

export const STATUS_CHART_COLORS: Record<TaskStatus, string> = {
  backlog: '#9CA3AF',
  todo: '#0EA5E9',
  in_progress: '#EAB308',
  in_review: '#3B82F6',
  done: '#22C55E',
  cancelled: '#EF4444',
};

export const PRIORITY_CHART_COLORS: Record<TaskPriority, string> = {
  none: '#9CA3AF',
  low: '#0EA5E9',
  medium: '#EAB308',
  high: '#F97316',
  urgent: '#EF4444',
};
