import { Sparkles, Loader2 } from 'lucide-react';
import { cn } from '@/shared/utils';
import { Button } from '@/shared/components/ui';

interface AiActionButtonProps {
  label: string;
  description: string;
  onClick: () => void;
  isLoading?: boolean;
  disabled?: boolean;
}

export function AiActionButton({
  label,
  description,
  onClick,
  isLoading = false,
  disabled = false,
}: AiActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || isLoading}
      className={cn(
        'flex w-full items-start gap-3 rounded-lg border border-border bg-surface p-3 text-left',
        'transition-colors hover:border-accent/30 hover:bg-surface-elevated',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        'disabled:pointer-events-none disabled:opacity-50',
      )}
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent">
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Sparkles className="h-4 w-4" aria-hidden="true" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
      </div>
    </button>
  );
}

interface AiInsightCardProps {
  title: string;
  children: React.ReactNode;
  action?: { label: string; onClick: () => void; isLoading?: boolean };
}

export function AiInsightCard({ title, children, action }: AiInsightCardProps) {
  return (
    <div className="rounded-lg border border-accent/20 bg-accent/5 p-4">
      <h4 className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
        <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
        {title}
      </h4>
      <div className="text-sm text-muted-foreground">{children}</div>
      {action && (
        <Button size="sm" className="mt-3" onClick={action.onClick} isLoading={action.isLoading}>
          {action.label}
        </Button>
      )}
    </div>
  );
}
