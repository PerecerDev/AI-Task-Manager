import { X } from 'lucide-react';
import { cn } from '@/shared/utils';

interface FilterChipProps {
  label: string;
  active?: boolean;
  onClick: () => void;
  color?: string;
  onRemove?: () => void;
}

export function FilterChip({ label, active = false, onClick, color, onRemove }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        active
          ? 'border-accent bg-accent/10 text-accent'
          : 'border-border bg-surface text-muted-foreground hover:border-accent/30 hover:text-foreground',
      )}
    >
      {color && (
        <span
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        />
      )}
      {label}
      {active && onRemove && (
        <span
          role="button"
          tabIndex={0}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.stopPropagation();
              e.preventDefault();
              onRemove();
            }
          }}
          className="rounded-sm hover:bg-accent/20"
          aria-label={`Remove ${label} filter`}
        >
          <X className="h-3 w-3" />
        </span>
      )}
    </button>
  );
}
