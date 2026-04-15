import type { Task, TaskStatus } from '@/shared/types';

/**
 * Compute the full task array after moving a task to a new column/position.
 * Recalculates `order` within affected columns.
 */
export function applyTaskMove(
  allTasks: Task[],
  taskId: string,
  toStatus: TaskStatus,
  toIndex: number,
): Task[] {
  const movedTask = allTasks.find((t) => t.id === taskId);
  if (!movedTask) return allTasks;

  const projectId = movedTask.projectId;
  const fromStatus = movedTask.status;
  const now = new Date().toISOString();

  const withoutMoved = allTasks.filter((t) => t.id !== taskId);

  const buildColumn = (status: TaskStatus, extra?: Task): Task[] => {
    const items = withoutMoved
      .filter((t) => t.projectId === projectId && t.status === status)
      .sort((a, b) => a.order - b.order);

    if (extra && status === toStatus) {
      items.splice(toIndex, 0, extra);
    }

    return items.map((t, i) => ({ ...t, order: i }));
  };

  const updatedMoved: Task = { ...movedTask, status: toStatus, updatedAt: now };

  const statusesToRebuild = fromStatus === toStatus ? [toStatus] : [fromStatus, toStatus];

  const rebuiltProjectTasks = new Map<string, Task>();

  for (const status of statusesToRebuild) {
    const column = status === toStatus ? buildColumn(status, updatedMoved) : buildColumn(status);

    for (const t of column) {
      rebuiltProjectTasks.set(t.id, t);
    }
  }

  return allTasks.map((t) => {
    if (t.projectId !== projectId) return t;
    if (t.id === taskId) return { ...updatedMoved, order: toIndex };
    const rebuilt = rebuiltProjectTasks.get(t.id);
    return rebuilt ?? t;
  });
}
