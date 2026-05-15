import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, AlertTriangle, FolderKanban } from 'lucide-react';
import { Spinner, EmptyState } from '@/shared/components/ui';
import { useProjects } from '@/features/projects/hooks/useProjects';
import { useAllTasks, useTaskStats, useUpdateTask } from '@/features/tasks/hooks/useTasks';
import { TaskList } from '@/features/tasks/components/TaskCard';
import { useTaskPanelStore } from '@/features/tasks/stores/taskPanelStore';
import { ProjectCard } from '@/features/projects/components/ProjectCard';
import { MOCK_ACTIVITY } from '@/shared/mocks';
import { formatDistanceToNow } from 'date-fns';

function StatCard({
  label,
  value,
  icon: Icon,
  variant = 'default',
}: {
  label: string;
  value: number;
  icon: React.ComponentType<{ className?: string }>;
  variant?: 'default' | 'warning' | 'success';
}) {
  const colors = {
    default: 'text-accent bg-accent/10',
    warning: 'text-destructive bg-destructive/10',
    success: 'text-success bg-success/10',
  };

  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div className={`rounded-md p-2 ${colors[variant]}`}>
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <p className="mt-2 text-3xl font-semibold">{value}</p>
    </div>
  );
}

export function DashboardPage() {
  const { data: projects, isLoading: projectsLoading } = useProjects();
  const { data: tasks, isLoading: tasksLoading } = useAllTasks();
  const { data: stats } = useTaskStats();
  const updateTask = useUpdateTask();
  const { openEdit } = useTaskPanelStore();

  const isLoading = projectsLoading || tasksLoading;

  const handleToggleComplete = (task: { id: string; status: string }) => {
    void updateTask.mutateAsync({
      id: task.id,
      dto: { status: task.status === 'done' ? 'todo' : 'done' },
    });
  };

  const recentTasks =
    tasks?.filter((t) => t.status !== 'done' && t.status !== 'cancelled').slice(0, 5) ?? [];

  const projectStats = projects?.map((project) => {
    const projectTasks = tasks?.filter((t) => t.projectId === project.id) ?? [];
    return {
      project,
      taskCount: projectTasks.length,
      completedCount: projectTasks.filter((t) => t.status === 'done').length,
    };
  });

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">Overview of your projects and tasks</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total Tasks" value={stats?.total ?? 0} icon={CheckCircle2} />
        <StatCard label="In Progress" value={stats?.inProgress ?? 0} icon={Clock} />
        <StatCard
          label="Overdue"
          value={stats?.overdue ?? 0}
          icon={AlertTriangle}
          variant="warning"
        />
        <StatCard
          label="Completed"
          value={stats?.done ?? 0}
          icon={CheckCircle2}
          variant="success"
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Active tasks */}
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-medium">Active Tasks</h2>
          </div>
          {recentTasks.length > 0 ? (
            <TaskList
              tasks={recentTasks}
              onToggleComplete={handleToggleComplete}
              onTaskClick={(task) => {
                openEdit(task.id, task.projectId);
              }}
            />
          ) : (
            <EmptyState
              title="All caught up!"
              description="No active tasks. Create one in a project to get started."
              action={{
                label: 'View Projects',
                onClick: () => {
                  window.location.assign('/projects');
                },
              }}
            />
          )}
        </div>

        {/* Recent activity */}
        <div>
          <h2 className="mb-4 text-lg font-medium">Recent Activity</h2>
          <div className="space-y-3">
            {MOCK_ACTIVITY.slice(0, 5).map((item) => (
              <div key={item.id} className="rounded-lg border border-border bg-surface p-3">
                <p className="text-sm text-foreground">{item.description}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Projects */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-medium">Projects</h2>
          <Link to="/projects" className="text-sm text-accent hover:underline">
            View all
          </Link>
        </div>
        {projectStats && projectStats.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projectStats.map(({ project, taskCount, completedCount }) => (
              <ProjectCard
                key={project.id}
                project={project}
                taskCount={taskCount}
                completedCount={completedCount}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<FolderKanban className="h-6 w-6" />}
            title="No projects yet"
            description="Create your first project to start organizing tasks."
          />
        )}
      </div>
    </div>
  );
}
