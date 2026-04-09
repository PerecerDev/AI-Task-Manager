import { Monitor, Moon, Sun } from 'lucide-react';
import { cn } from '@/shared/utils';
import { useThemeStore, type Theme } from '@/shared/stores';

const themeOptions: {
  value: Theme;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
];

export function SettingsPage() {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <p className="mt-1 text-sm text-muted-foreground">Manage your preferences</p>

      <section className="mt-8">
        <h2 className="text-lg font-medium">Appearance</h2>
        <p className="mt-1 text-sm text-muted-foreground">Choose how AI Task Manager looks</p>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {themeOptions.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setTheme(value);
              }}
              className={cn(
                'flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors',
                theme === value
                  ? 'border-accent bg-accent/5 text-accent'
                  : 'border-border bg-surface hover:border-accent/30',
              )}
              aria-pressed={theme === value}
            >
              <Icon className="h-5 w-5" />
              <span className="text-sm font-medium">{label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-lg border border-border bg-surface p-4">
        <h2 className="text-sm font-medium">About</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          AI Task Manager v0.1.0 — Portfolio project demonstrating advanced React and TypeScript
          engineering.
        </p>
      </section>
    </div>
  );
}
