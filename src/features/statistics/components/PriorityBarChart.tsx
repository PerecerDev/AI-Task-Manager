import type { PriorityBreakdownItem } from '../types/statistics.types';

interface PriorityBarChartProps {
  data: PriorityBreakdownItem[];
}

export function PriorityBarChart({ data }: PriorityBarChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-32 items-center justify-center text-sm text-muted-foreground">
        No priority data
      </div>
    );
  }

  const max = Math.max(...data.map((d) => d.count));

  return (
    <div className="space-y-3" role="img" aria-label="Tasks by priority">
      {data.map((item) => {
        const width = max > 0 ? (item.count / max) * 100 : 0;

        return (
          <div key={item.priority}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span>{item.label}</span>
              <span className="tabular-nums text-muted-foreground">{item.count}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${String(width)}%`, backgroundColor: item.color }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
