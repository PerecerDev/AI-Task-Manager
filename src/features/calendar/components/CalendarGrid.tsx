import { format, isPast, isToday } from 'date-fns';
import { cn } from '@/shared/utils';
import type { Task, TaskPriority } from '@/shared/types';

const priorityBorder: Record<TaskPriority, string> = {
  none: 'border-l-muted-foreground/40',
  low: 'border-l-priority-low',
  medium: 'border-l-priority-medium',
  high: 'border-l-priority-high',
  urgent: 'border-l-priority-urgent',
};

interface CalendarTaskPillProps {
  task: Task;
  projectColor?: string;
  showProjectDot?: boolean;
  onClick?: (task: Task) => void;
}

export function CalendarTaskPill({
  task,
  projectColor,
  showProjectDot = false,
  onClick,
}: CalendarTaskPillProps) {
  const isDone = task.status === 'done';
  const isOverdue =
    task.dueDate && !isDone && isPast(new Date(task.dueDate)) && !isToday(new Date(task.dueDate));

  return (
    <button
      type="button"
      onClick={() => onClick?.(task)}
      className={cn(
        'flex w-full items-center gap-1.5 rounded border-l-2 bg-surface px-1.5 py-0.5 text-left text-xs',
        'transition-colors hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring',
        priorityBorder[task.priority],
        isDone && 'opacity-60',
        isOverdue && 'bg-destructive/5',
      )}
      title={task.title}
    >
      {showProjectDot && projectColor && (
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: projectColor }}
          aria-hidden="true"
        />
      )}
      <span className={cn('truncate', isDone && 'line-through')}>{task.title}</span>
    </button>
  );
}

interface CalendarDayCellProps {
  day: { date: Date; dateKey: string; isCurrentMonth: boolean; isToday: boolean };
  tasks: Task[];
  maxVisible?: number;
  projectColor?: string;
  showProjectDot?: boolean;
  getProjectColor?: (projectId: string) => string | undefined;
  onTaskClick?: (task: Task) => void;
}

export function CalendarDayCell({
  day,
  tasks,
  maxVisible = 3,
  projectColor,
  showProjectDot = false,
  getProjectColor,
  onTaskClick,
}: CalendarDayCellProps) {
  const visible = tasks.slice(0, maxVisible);
  const overflow = tasks.length - visible.length;

  return (
    <div
      className={cn(
        'min-h-[100px] border-b border-r border-border p-1.5',
        !day.isCurrentMonth && 'bg-muted/20',
        day.isToday && 'bg-accent/5',
      )}
    >
      <div className="mb-1 flex items-center justify-between">
        <span
          className={cn(
            'flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium',
            day.isToday && 'bg-accent text-accent-foreground',
            !day.isCurrentMonth && 'text-muted-foreground',
          )}
        >
          {format(day.date, 'd')}
        </span>
        {tasks.length > 0 && (
          <span className="text-[10px] text-muted-foreground">{tasks.length}</span>
        )}
      </div>

      <div className="space-y-0.5">
        {visible.map((task) => (
          <CalendarTaskPill
            key={task.id}
            task={task}
            projectColor={projectColor ?? getProjectColor?.(task.projectId)}
            showProjectDot={showProjectDot}
            onClick={onTaskClick}
          />
        ))}
        {overflow > 0 && <p className="px-1 text-[10px] text-muted-foreground">+{overflow} more</p>}
      </div>
    </div>
  );
}
