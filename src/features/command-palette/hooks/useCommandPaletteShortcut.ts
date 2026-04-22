import { useEffect } from 'react';
import { useCommandPaletteStore } from '../stores/commandPaletteStore';

/** Register global Cmd+K / Ctrl+K shortcut to open command palette */
export function useCommandPaletteShortcut(): void {
  const toggle = useCommandPaletteStore((s) => s.toggle);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggle();
      }
    };

    document.addEventListener('keydown', handler);
    return () => {
      document.removeEventListener('keydown', handler);
    };
  }, [toggle]);
}
