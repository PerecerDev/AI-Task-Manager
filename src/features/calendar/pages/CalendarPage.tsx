import { useMemo } from 'react';
import { Spinner } from '@/shared/components/ui';
import { useAllTasks } from '@/features/tasks/hooks/useTasks';
import { useTaskPanelStore } from '@/features/tasks/stores/taskPanelStore';
import { useProjects } from '@/features/projects/hooks/useProjects';
import { CalendarView } from '../components/CalendarView';

export function CalendarPage() {
  const { openEdit } = useTaskPanelStore();
  const { data: tasks, isLoading: tasksLoading } = useAllTasks();
  const { data: projects, isLoading: projectsLoading } = useProjects();

  const projectColors = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of projects ?? []) {
      map[p.id] = p.color ?? '#3B82F6';
    }
    return map;
  }, [projects]);

  const scheduledTasks = useMemo(
    () => (tasks ?? []).filter((t) => t.dueDate && t.status !== 'cancelled'),
    [tasks],
  );

  if (tasksLoading || projectsLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Calendar</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          All scheduled tasks across your projects
        </p>
      </div>

      <CalendarView
        tasks={scheduledTasks}
        showProjectDot
        projectColors={projectColors}
        showUnscheduled={false}
        onTaskClick={(task) => {
          openEdit(task.id, task.projectId);
        }}
      />
    </div>
  );
}
