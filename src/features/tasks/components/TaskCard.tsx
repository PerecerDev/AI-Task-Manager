import { format, isPast, isToday } from 'date-fns';
import { CheckCircle2, Circle } from 'lucide-react';
import { cn } from '@/shared/utils';
import { Badge } from '@/shared/components/ui';
import type { Task, TaskPriority } from '@/shared/types';
import { TASK_PRIORITY_LABELS, TASK_STATUS_LABELS } from '../constants/taskOptions';

const priorityColors: Record<TaskPriority, string> = {
  none: 'text-priority-none',
  low: 'text-priority-low',
  medium: 'text-priority-medium',
  high: 'text-priority-high',
  urgent: 'text-priority-urgent',
};

interface TaskCardProps {
  task: Task;
  onToggleComplete?: (task: Task) => void;
  onClick?: (task: Task) => void;
}

export function TaskCard({ task, onToggleComplete, onClick }: TaskCardProps) {
  const isDone = task.status === 'done';
  const isOverdue =
    task.dueDate && !isDone && isPast(new Date(task.dueDate)) && !isToday(new Date(task.dueDate));

  return (
    <div className="group flex items-start gap-3 rounded-lg border border-border bg-surface p-3 transition-colors hover:border-accent/30 hover:bg-surface-elevated">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleComplete?.(task);
        }}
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

      <button
        type="button"
        onClick={() => onClick?.(task)}
        className="min-w-0 flex-1 text-left"
        aria-label={`Edit task: ${task.title}`}
      >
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
            <span className={cn('shrink-0 text-xs font-medium', priorityColors[task.priority])}>
              {TASK_PRIORITY_LABELS[task.priority]}
            </span>
          )}
        </div>

        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <Badge variant="outline">{TASK_STATUS_LABELS[task.status]}</Badge>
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
      </button>
    </div>
  );
}

interface TaskListProps {
  tasks: Task[];
  onToggleComplete?: (task: Task) => void;
  onTaskClick?: (task: Task) => void;
  emptyMessage?: string;
}

export function TaskList({
  tasks,
  onToggleComplete,
  onTaskClick,
  emptyMessage = 'No tasks yet',
}: TaskListProps) {
  if (tasks.length === 0) {
    return <p className="py-8 text-center text-sm text-muted-foreground">{emptyMessage}</p>;
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onClick={onTaskClick}
        />
      ))}
    </div>
  );
}
