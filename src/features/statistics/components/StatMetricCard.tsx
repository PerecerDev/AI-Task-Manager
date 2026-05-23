import type { LucideIcon } from 'lucide-react';

interface StatMetricCardProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
  variant?: 'default' | 'warning' | 'success';
  suffix?: string;
}

const variantStyles = {
  default: 'text-accent bg-accent/10',
  warning: 'text-destructive bg-destructive/10',
  success: 'text-success bg-success/10',
};

export function StatMetricCard({
  label,
  value,
  icon: Icon,
  variant = 'default',
  suffix,
}: StatMetricCardProps) {
  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div className={`rounded-md p-2 ${variantStyles[variant]}`}>
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>
      <p className="mt-2 text-3xl font-semibold">
        {value}
        {suffix && <span className="text-lg text-muted-foreground">{suffix}</span>}
      </p>
    </div>
  );
}
