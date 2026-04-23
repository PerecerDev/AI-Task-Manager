import { Search } from 'lucide-react';
import { cn } from '@/shared/utils';
import { useModKeyLabel } from '@/shared/hooks/useModKeyLabel';
import { useCommandPaletteStore } from '../stores/commandPaletteStore';

interface CommandPaletteTriggerProps {
  className?: string;
}

export function CommandPaletteTrigger({ className }: CommandPaletteTriggerProps) {
  const open = useCommandPaletteStore((s) => s.open);
  const modKey = useModKeyLabel();

  return (
    <button
      type="button"
      onClick={open}
      className={cn(
        'inline-flex items-center gap-2 rounded-md border border-border bg-muted/50 px-3 py-1.5',
        'text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
      aria-label="Open command palette"
    >
      <Search className="h-4 w-4" />
      <span className="hidden sm:inline">Search...</span>
      <kbd className="hidden rounded border border-border bg-surface px-1.5 py-0.5 text-xs sm:inline">
        {modKey}K
      </kbd>
    </button>
  );
}
