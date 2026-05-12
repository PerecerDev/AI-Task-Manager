import { CheckCircle2, Circle } from 'lucide-react';
import { cn } from '@/shared/utils';
import type { Subtask } from '@/shared/types';

interface SubtaskListProps {
  subtasks: Subtask[];
  onToggle: (id: string) => void;
}

export function SubtaskList({ subtasks, onToggle }: SubtaskListProps) {
  if (subtasks.length === 0) return null;

  const completed = subtasks.filter((s) => s.completed).length;

  return (
    <div className="mt-2">
      <p className="mb-2 text-xs text-muted-foreground">
        Subtasks ({completed}/{subtasks.length})
      </p>
      <ul className="space-y-1">
        {subtasks.map((subtask) => (
          <li key={subtask.id}>
            <button
              type="button"
              onClick={() => {
                onToggle(subtask.id);
              }}
              className="flex w-full items-center gap-2 rounded-md px-2 py-1 text-left text-sm hover:bg-muted"
            >
              {subtask.completed ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
              ) : (
                <Circle className="h-4 w-4 shrink-0 text-muted-foreground" />
              )}
              <span className={cn(subtask.completed && 'text-muted-foreground line-through')}>
                {subtask.title}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
