import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  CalendarDays,
  BarChart3,
  Sparkles,
  Settings,
  Moon,
  Sun,
  LogOut,
  Plus,
  CheckSquare,
} from 'lucide-react';
import { useProjects } from '@/features/projects/hooks/useProjects';
import { useAllTasks } from '@/features/tasks/hooks/useTasks';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useThemeStore, getEffectiveTheme } from '@/shared/stores';
import { useCommandPaletteStore } from '../stores/commandPaletteStore';
import type { CommandItem } from '../types/commandItem.types';

export function useCommandItems(): CommandItem[] {
  const navigate = useNavigate();
  const { data: projects } = useProjects();
  const { data: tasks } = useAllTasks();
  const { logout } = useAuth();
  const { theme, setTheme } = useThemeStore();
  const close = useCommandPaletteStore((s) => s.close);

  return useMemo(() => {
    const run = (action: () => void) => () => {
      close();
      action();
    };

    const items: CommandItem[] = [
      {
        id: 'nav-dashboard',
        label: 'Dashboard',
        group: 'navigation',
        keywords: ['home', 'overview'],
        icon: <LayoutDashboard className="h-4 w-4" />,
        onSelect: run(() => {
          void navigate('/dashboard');
        }),
      },
      {
        id: 'nav-projects',
        label: 'Projects',
        group: 'navigation',
        keywords: ['work', 'board'],
        icon: <FolderKanban className="h-4 w-4" />,
        onSelect: run(() => {
          void navigate('/projects');
        }),
      },
      {
        id: 'nav-calendar',
        label: 'Calendar',
        group: 'navigation',
        keywords: ['schedule', 'dates', 'due'],
        icon: <CalendarDays className="h-4 w-4" />,
        onSelect: run(() => {
          void navigate('/calendar');
        }),
      },
      {
        id: 'nav-statistics',
        label: 'Statistics',
        group: 'navigation',
        keywords: ['metrics', 'charts', 'analytics', 'completion'],
        icon: <BarChart3 className="h-4 w-4" />,
        onSelect: run(() => {
          void navigate('/statistics');
        }),
      },
      {
        id: 'nav-assistant',
        label: 'AI Assistant',
        group: 'navigation',
        keywords: ['ai', 'help', 'subtasks', 'summary'],
        icon: <Sparkles className="h-4 w-4" />,
        onSelect: run(() => {
          void navigate('/assistant');
        }),
      },
      {
        id: 'nav-settings',
        label: 'Settings',
        group: 'navigation',
        keywords: ['preferences', 'theme', 'config'],
        icon: <Settings className="h-4 w-4" />,
        onSelect: run(() => {
          void navigate('/settings');
        }),
      },
    ];

    for (const project of projects ?? []) {
      items.push({
        id: `project-${project.id}`,
        label: project.name,
        group: 'projects',
        keywords: [project.description ?? '', 'project'].filter(Boolean),
        icon: (
          <span
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ backgroundColor: project.color ?? '#3B82F6' }}
          />
        ),
        onSelect: run(() => {
          void navigate(`/projects/${project.id}`);
        }),
      });
    }

    for (const task of tasks ?? []) {
      const project = projects?.find((p) => p.id === task.projectId);
      items.push({
        id: `task-${task.id}`,
        label: task.title,
        group: 'tasks',
        keywords: [task.description ?? '', project?.name ?? '', 'task'].filter(Boolean),
        icon: <CheckSquare className="h-4 w-4" />,
        onSelect: run(() => {
          void navigate(`/projects/${task.projectId}`);
        }),
      });
    }

    const effectiveTheme = getEffectiveTheme(theme);

    items.push(
      {
        id: 'action-new-project',
        label: 'Create new project',
        group: 'actions',
        keywords: ['add', 'project', 'new'],
        icon: <Plus className="h-4 w-4" />,
        onSelect: run(() => {
          void navigate('/projects');
        }),
      },
      {
        id: 'action-toggle-theme',
        label: effectiveTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
        group: 'actions',
        keywords: ['theme', 'dark', 'light', 'appearance'],
        icon:
          effectiveTheme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        onSelect: run(() => {
          setTheme(effectiveTheme === 'dark' ? 'light' : 'dark');
        }),
      },
      {
        id: 'action-sign-out',
        label: 'Sign out',
        group: 'actions',
        keywords: ['logout', 'exit'],
        icon: <LogOut className="h-4 w-4" />,
        onSelect: run(() => {
          logout();
          void navigate('/login');
        }),
      },
    );

    return items;
  }, [projects, tasks, theme, close, navigate, logout, setTheme]);
}
