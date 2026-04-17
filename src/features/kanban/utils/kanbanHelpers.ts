import type { Task, TaskStatus } from '@/shared/types';
import { KANBAN_STATUSES } from '../constants/kanbanColumns';

/** Group tasks into kanban columns sorted by order within each column */
export function groupTasksByStatus(
  tasks: Task[],
  statuses: TaskStatus[] = KANBAN_STATUSES,
): { status: TaskStatus; tasks: Task[] }[] {
  return statuses.map((status) => ({
    status,
    tasks: tasks.filter((t) => t.status === status).sort((a, b) => a.order - b.order),
  }));
}
