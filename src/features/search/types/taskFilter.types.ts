import type { TaskPriority, TaskStatus } from '@/shared/types';

export interface ProjectTaskFilters {
  search: string;
  status: TaskStatus | null;
  priority: TaskPriority | null;
  labelId: string | null;
}

export const DEFAULT_PROJECT_TASK_FILTERS: ProjectTaskFilters = {
  search: '',
  status: null,
  priority: null,
  labelId: null,
};

export function countActiveFilters(filters: ProjectTaskFilters): number {
  let count = 0;
  if (filters.search.trim()) count += 1;
  if (filters.status) count += 1;
  if (filters.priority) count += 1;
  if (filters.labelId) count += 1;
  return count;
}

export function hasActiveFilters(filters: ProjectTaskFilters): boolean {
  return countActiveFilters(filters) > 0;
}
