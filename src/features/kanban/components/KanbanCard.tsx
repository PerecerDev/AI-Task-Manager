import { format, isPast, isToday } from 'date-fns';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import { cn } from '@/shared/utils';
import type { Task, TaskPriority } from '@/shared/types';

const priorityConfig: Record<TaskPriority, { label: string; className: string }> = {
  none: { label: 'None', className: 'text-priority-none' },
  low: { label: 'Low', className: 'text-priority-low' },
  medium: { label: 'Medium', className: 'text-priority-medium' },
  high: { label: 'High', className: 'text-priority-high' },
  urgent: { label: 'Urgent', className: 'text-priority-urgent' },
};

interface KanbanCardContentProps {
  task: Task;
  isDragging?: boolean;
  dragHandleProps?: React.HTMLAttributes<HTMLButtonElement>;
}

export function KanbanCardContent({ task, isDragging, dragHandleProps }: KanbanCardContentProps) {
  const isOverdue =
    task.dueDate &&
    task.status !== 'done' &&
    isPast(new Date(task.dueDate)) &&
    !isToday(new Date(task.dueDate));

  const priority = priorityConfig[task.priority];

  return (
    <article
      className={cn(
        'rounded-lg border border-border bg-surface p-3 shadow-sm',
        isDragging && 'shadow-lg ring-2 ring-accent/30',
      )}
      aria-label={`Task: ${task.title}`}
    >
      <div className="flex items-start gap-2">
        {dragHandleProps ? (
          <button
            type="button"
            className="mt-0.5 shrink-0 cursor-grab touch-none text-muted-foreground hover:text-foreground active:cursor-grabbing"
            aria-label={`Drag task ${task.title}`}
            {...dragHandleProps}
          >
            <GripVertical className="h-4 w-4" />
          </button>
        ) : (
          <GripVertical
            className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
        )}

        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium leading-snug text-foreground">{task.title}</p>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            {task.priority !== 'none' && (
              <span className={cn('text-xs font-medium', priority.className)}>
                {priority.label}
              </span>
            )}
            {task.dueDate && (
              <time
                dateTime={task.dueDate}
                className={cn(
                  'text-xs',
                  isOverdue ? 'font-medium text-destructive' : 'text-muted-foreground',
                )}
              >
                {format(new Date(task.dueDate), 'MMM d')}
              </time>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

interface KanbanCardProps {
  task: Task;
}

export function KanbanCard({ task }: KanbanCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: { type: 'task', task },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className={cn(isDragging && 'opacity-40')}>
      <KanbanCardContent
        task={task}
        isDragging={isDragging}
        dragHandleProps={{ ...attributes, ...listeners }}
      />
    </div>
  );
}
