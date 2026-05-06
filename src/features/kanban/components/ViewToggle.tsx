import { LayoutList, Columns3, CalendarDays } from 'lucide-react';
import { cn } from '@/shared/utils';
import { useProjectViewStore, type ProjectViewMode } from '../stores/viewStore';

const views: {
  mode: ProjectViewMode;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { mode: 'list', label: 'List', icon: LayoutList },
  { mode: 'board', label: 'Board', icon: Columns3 },
  { mode: 'calendar', label: 'Calendar', icon: CalendarDays },
];

export function ViewToggle() {
  const { viewMode, setViewMode } = useProjectViewStore();

  return (
    <div
      className="inline-flex rounded-lg border border-border bg-muted p-0.5"
      role="group"
      aria-label="Task view mode"
    >
      {views.map(({ mode, label, icon: Icon }) => (
        <button
          key={mode}
          type="button"
          onClick={() => {
            setViewMode(mode);
          }}
          aria-pressed={viewMode === mode}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors sm:px-3',
            viewMode === mode
              ? 'bg-surface text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  );
}
