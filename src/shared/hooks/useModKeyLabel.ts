import { useSyncExternalStore } from 'react';

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener('storage', callback);
  };
}

function getIsMac(): boolean {
  return /Mac|iPhone|iPad|iPod/.test(navigator.userAgent);
}

/** Platform-aware modifier key label for shortcuts */
export function useModKeyLabel(): string {
  return useSyncExternalStore(subscribe, getIsMac, () => true) ? '⌘' : 'Ctrl';
}
