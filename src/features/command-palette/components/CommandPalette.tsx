import { Command } from 'cmdk';
import { Search } from 'lucide-react';
import { cn } from '@/shared/utils';
import { useCommandPaletteStore } from '../stores/commandPaletteStore';
import { useCommandItems } from '../hooks/useCommandItems';
import {
  COMMAND_GROUP_LABELS,
  COMMAND_GROUP_ORDER,
  type CommandItemGroup,
} from '../types/commandItem.types';

function groupItems(items: ReturnType<typeof useCommandItems>) {
  const grouped = new Map<CommandItemGroup, ReturnType<typeof useCommandItems>>();

  for (const item of items) {
    const list = grouped.get(item.group) ?? [];
    list.push(item);
    grouped.set(item.group, list);
  }

  return COMMAND_GROUP_ORDER.filter((g) => grouped.has(g)).map((group) => ({
    group,
    items: grouped.get(group) ?? [],
  }));
}

export function CommandPalette() {
  const { isOpen, close, open } = useCommandPaletteStore();
  const items = useCommandItems();
  const groups = groupItems(items);

  return (
    <Command.Dialog
      open={isOpen}
      onOpenChange={(openState) => {
        if (openState) open();
        else close();
      }}
      label="Command palette"
      className="fixed inset-0 z-[100]"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 animate-fade-in bg-black/50"
        aria-hidden="true"
        onClick={close}
      />

      {/* Dialog panel */}
      <div className="fixed left-1/2 top-[20%] z-[101] w-full max-w-lg -translate-x-1/2 animate-slide-in px-4">
        <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-lg">
          <div className="flex items-center gap-2 border-b border-border px-3">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <Command.Input
              placeholder="Search projects, tasks, or actions..."
              className="flex h-12 w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
            />
            <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 text-xs text-muted-foreground sm:inline">
              ESC
            </kbd>
          </div>

          <Command.List className="scrollbar-thin max-h-80 overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
              No results found.
            </Command.Empty>

            {groups.map(({ group, items: groupItems }) => (
              <Command.Group
                key={group}
                heading={COMMAND_GROUP_LABELS[group]}
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground"
              >
                {groupItems.map((item) => (
                  <Command.Item
                    key={item.id}
                    value={`${item.label} ${(item.keywords ?? []).join(' ')}`}
                    onSelect={item.onSelect}
                    className={cn(
                      'flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm',
                      'aria-selected:bg-accent/10 aria-selected:text-accent',
                      'data-[selected=true]:bg-accent/10 data-[selected=true]:text-accent',
                    )}
                  >
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center text-muted-foreground">
                      {item.icon}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            ))}
          </Command.List>

          <div className="flex items-center justify-between border-t border-border px-3 py-2 text-xs text-muted-foreground">
            <span>Navigate with ↑↓</span>
            <span>Select with Enter</span>
          </div>
        </div>
      </div>
    </Command.Dialog>
  );
}
