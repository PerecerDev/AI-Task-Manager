import { CommandPalette } from './CommandPalette';
import { useCommandPaletteShortcut } from '../hooks/useCommandPaletteShortcut';

/** Wires keyboard shortcut and renders the palette overlay */
export function CommandPaletteProvider() {
  useCommandPaletteShortcut();
  return <CommandPalette />;
}
