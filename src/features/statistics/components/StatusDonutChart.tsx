import type { StatusBreakdownItem } from '../types/statistics.types';

interface StatusDonutChartProps {
  data: StatusBreakdownItem[];
  total: number;
}

const SIZE = 160;
const STROKE = 24;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function StatusDonutChart({ data, total }: StatusDonutChartProps) {
  if (total === 0) {
    return (
      <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
        No task data
      </div>
    );
  }

  let offset = 0;

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
      <div className="relative shrink-0">
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${String(SIZE)} ${String(SIZE)}`}
          role="img"
          aria-label={`Task status breakdown: ${String(total)} total tasks`}
        >
          <g transform={`rotate(-90 ${String(SIZE / 2)} ${String(SIZE / 2)})`}>
            {data.map((item) => {
              const fraction = item.count / total;
              const dash = fraction * CIRCUMFERENCE;
              const segment = (
                <circle
                  key={item.status}
                  cx={SIZE / 2}
                  cy={SIZE / 2}
                  r={RADIUS}
                  fill="none"
                  stroke={item.color}
                  strokeWidth={STROKE}
                  strokeDasharray={`${String(dash)} ${String(CIRCUMFERENCE - dash)}`}
                  strokeDashoffset={-offset}
                />
              );
              offset += dash;
              return segment;
            })}
          </g>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold">{total}</span>
          <span className="text-xs text-muted-foreground">tasks</span>
        </div>
      </div>

      <ul className="flex flex-1 flex-col gap-2" aria-label="Status legend">
        {data.map((item) => (
          <li key={item.status} className="flex items-center justify-between gap-4 text-sm">
            <span className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              {item.label}
            </span>
            <span className="tabular-nums text-muted-foreground">
              {item.count} ({Math.round((item.count / total) * 100)}%)
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
