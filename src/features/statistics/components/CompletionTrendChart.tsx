import type { CompletionTrendPoint } from '../types/statistics.types';

interface CompletionTrendChartProps {
  data: CompletionTrendPoint[];
}

const WIDTH = 480;
const HEIGHT = 160;
const PADDING = { top: 8, right: 8, bottom: 24, left: 8 };
const CHART_WIDTH = WIDTH - PADDING.left - PADDING.right;
const CHART_HEIGHT = HEIGHT - PADDING.top - PADDING.bottom;

export function CompletionTrendChart({ data }: CompletionTrendChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
        No trend data
      </div>
    );
  }

  const maxValue = Math.max(1, ...data.flatMap((d) => [d.completed, d.created]));
  const xStep = data.length > 1 ? CHART_WIDTH / (data.length - 1) : 0;

  const toY = (value: number) => PADDING.top + CHART_HEIGHT - (value / maxValue) * CHART_HEIGHT;
  const toX = (index: number) => PADDING.left + index * xStep;

  const completedPath = data
    .map((point, i) => `${i === 0 ? 'M' : 'L'} ${String(toX(i))} ${String(toY(point.completed))}`)
    .join(' ');

  const createdPath = data
    .map((point, i) => `${i === 0 ? 'M' : 'L'} ${String(toX(i))} ${String(toY(point.created))}`)
    .join(' ');

  const labelIndices = [0, Math.floor(data.length / 2), data.length - 1];

  return (
    <div>
      <svg
        width="100%"
        viewBox={`0 0 ${String(WIDTH)} ${String(HEIGHT)}`}
        role="img"
        aria-label="14-day task completion and creation trend"
        className="overflow-visible"
      >
        {[0, 0.5, 1].map((fraction) => {
          const y = PADDING.top + CHART_HEIGHT * (1 - fraction);
          return (
            <line
              key={fraction}
              x1={PADDING.left}
              y1={y}
              x2={WIDTH - PADDING.right}
              y2={y}
              className="stroke-border"
              strokeWidth={1}
              strokeDasharray="4 4"
            />
          );
        })}

        <path d={createdPath} fill="none" className="stroke-muted-foreground/50" strokeWidth={2} />
        <path d={completedPath} fill="none" className="stroke-success" strokeWidth={2} />

        {data.map((point, i) => (
          <g key={point.date}>
            <circle cx={toX(i)} cy={toY(point.completed)} r={3} className="fill-success" />
            <circle
              cx={toX(i)}
              cy={toY(point.created)}
              r={3}
              className="fill-muted-foreground/50"
            />
          </g>
        ))}

        {labelIndices.map((i) => (
          <text
            key={data[i].date}
            x={toX(i)}
            y={HEIGHT - 4}
            textAnchor={i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle'}
            className="fill-muted-foreground text-[10px]"
          >
            {data[i].label}
          </text>
        ))}
      </svg>

      <div className="mt-2 flex items-center justify-center gap-6 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 rounded bg-success" aria-hidden="true" />
          Completed
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 rounded bg-muted-foreground/50" aria-hidden="true" />
          Created
        </span>
      </div>
    </div>
  );
}
