import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { cn } from '@/shared/utils';
import type { Task, TaskStatus } from '@/shared/types';
import { KANBAN_COLUMN_COLORS, KANBAN_COLUMN_LABELS } from '../constants/kanbanColumns';
import { KanbanCard } from './KanbanCard';

interface KanbanColumnProps {
  status: TaskStatus;
  tasks: Task[];
  onTaskClick?: (task: Task) => void;
}

export function KanbanColumn({ status, tasks, onTaskClick }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: `column-${status}`,
    data: { type: 'column', status },
  });

  const taskIds = tasks.map((t) => t.id);

  return (
    <section
      aria-label={`${KANBAN_COLUMN_LABELS[status]} column`}
      className={cn(
        'flex w-72 shrink-0 flex-col rounded-lg border border-border bg-muted/30',
        'border-t-4',
        KANBAN_COLUMN_COLORS[status],
        isOver && 'ring-2 ring-accent/40',
      )}
    >
      <header className="flex items-center justify-between px-3 py-2.5">
        <h3 className="text-sm font-medium text-foreground">{KANBAN_COLUMN_LABELS[status]}</h3>
        <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
          {tasks.length}
        </span>
      </header>

      <div
        ref={setNodeRef}
        className="scrollbar-thin flex min-h-[120px] flex-1 flex-col gap-2 overflow-y-auto px-2 pb-3"
      >
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <KanbanCard key={task.id} task={task} onTaskClick={onTaskClick} />
          ))}
        </SortableContext>

        {tasks.length === 0 && (
          <p className="py-6 text-center text-xs text-muted-foreground">Drop tasks here</p>
        )}
      </div>
    </section>
  );
}
