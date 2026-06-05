import type { ProjectCompletionItem } from '../types/statistics.types';

interface ProjectCompletionChartProps {
  data: ProjectCompletionItem[];
}

export function ProjectCompletionChart({ data }: ProjectCompletionChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-32 items-center justify-center text-sm text-muted-foreground">
        No project data
      </div>
    );
  }

  return (
    <div className="space-y-4" role="img" aria-label="Project completion rates">
      {data.map((item) => (
        <div key={item.projectId}>
          <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
            <span className="flex min-w-0 items-center gap-2">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              <span className="truncate">{item.name}</span>
            </span>
            <span className="shrink-0 tabular-nums text-muted-foreground">
              {item.done}/{item.total} ({item.completionRate}%)
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${String(item.completionRate)}%`, backgroundColor: item.color }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
