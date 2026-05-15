import { Outlet } from 'react-router-dom';
import { CommandPaletteProvider } from '@/features/command-palette';
import { TaskDetailPanel } from '@/features/tasks/components/TaskDetailPanel';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function AppLayout() {
  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      <CommandPaletteProvider />
      <TaskDetailPanel />
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="scrollbar-thin flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
