import type { Task } from '@/shared/types';
import type { ProjectTaskFilters } from '../types/taskFilter.types';

/** Apply project task filters — mirrors taskService logic for API parity */
export function applyTaskFilters(tasks: Task[], filters: ProjectTaskFilters): Task[] {
  let result = [...tasks];

  const q = filters.search.trim().toLowerCase();
  if (q) {
    result = result.filter(
      (t) => t.title.toLowerCase().includes(q) || t.description?.toLowerCase().includes(q),
    );
  }

  if (filters.status) {
    result = result.filter((t) => t.status === filters.status);
  }

  if (filters.priority) {
    result = result.filter((t) => t.priority === filters.priority);
  }

  if (filters.labelId) {
    const labelId = filters.labelId;
    result = result.filter((t) => t.labelIds.includes(labelId));
  }

  return result;
}
