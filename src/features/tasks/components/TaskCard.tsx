import { format, isPast, isToday } from 'date-fns';
import { CheckCircle2, Circle } from 'lucide-react';
import { cn } from '@/shared/utils';
import { Badge } from '@/shared/components/ui';
import type { Task, TaskPriority } from '@/shared/types';

const priorityConfig: Record<TaskPriority, { label: string; className: string }> = {
  none: { label: 'None', className: 'text-priority-none' },
  low: { label: 'Low', className: 'text-priority-low' },
  medium: { label: 'Medium', className: 'text-priority-medium' },
  high: { label: 'High', className: 'text-priority-high' },
  urgent: { label: 'Urgent', className: 'text-priority-urgent' },
};

const statusLabels: Record<Task['status'], string> = {
  backlog: 'Backlog',
  todo: 'To Do',
  in_progress: 'In Progress',
  in_review: 'In Review',
  done: 'Done',
  cancelled: 'Cancelled',
};

interface TaskCardProps {
  task: Task;
  onToggleComplete?: (task: Task) => void;
}

export function TaskCard({ task, onToggleComplete }: TaskCardProps) {
  const isDone = task.status === 'done';
  const isOverdue =
    task.dueDate && !isDone && isPast(new Date(task.dueDate)) && !isToday(new Date(task.dueDate));
  const priority = priorityConfig[task.priority];

  return (
    <div className="group flex items-start gap-3 rounded-lg border border-border bg-surface p-3 transition-colors hover:border-accent/30 hover:bg-surface-elevated">
      <button
        type="button"
        onClick={() => onToggleComplete?.(task)}
        className="mt-0.5 shrink-0 text-muted-foreground transition-colors hover:text-accent"
        aria-label={
          isDone ? `Mark "${task.title}" as incomplete` : `Mark "${task.title}" as complete`
        }
      >
        {isDone ? (
          <CheckCircle2 className="h-5 w-5 text-success" />
        ) : (
          <Circle className="h-5 w-5" />
        )}
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p
            className={cn(
              'text-sm font-medium text-foreground',
              isDone && 'text-muted-foreground line-through',
            )}
          >
            {task.title}
          </p>
          {task.priority !== 'none' && (
            <span className={cn('shrink-0 text-xs font-medium', priority.className)}>
              {priority.label}
            </span>
          )}
        </div>

        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <Badge variant="outline">{statusLabels[task.status]}</Badge>
          {task.dueDate && (
            <span
              className={cn(
                'text-xs',
                isOverdue ? 'font-medium text-destructive' : 'text-muted-foreground',
              )}
            >
              {format(new Date(task.dueDate), 'MMM d')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

interface TaskListProps {
  tasks: Task[];
  onToggleComplete?: (task: Task) => void;
  emptyMessage?: string;
}

export function TaskList({
  tasks,
  onToggleComplete,
  emptyMessage = 'No tasks yet',
}: TaskListProps) {
  if (tasks.length === 0) {
    return <p className="py-8 text-center text-sm text-muted-foreground">{emptyMessage}</p>;
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onToggleComplete={onToggleComplete} />
      ))}
    </div>
  );
}
