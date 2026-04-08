import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button, Spinner, EmptyState } from '@/shared/components/ui';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useProjects, useCreateProject } from '@/features/projects/hooks/useProjects';
import { useAllTasks } from '@/features/tasks/hooks/useTasks';
import { ProjectCard } from '@/features/projects/components/ProjectCard';

export function ProjectsPage() {
  const { user } = useAuth();
  const { data: projects, isLoading } = useProjects();
  const { data: tasks } = useAllTasks();
  const createProject = useCreateProject();
  const [isCreating, setIsCreating] = useState(false);
  const [newName, setNewName] = useState('');

  const handleCreate = async () => {
    if (!newName.trim() || !user) return;
    await createProject.mutateAsync({
      dto: { name: newName.trim() },
      ownerId: user.id,
    });
    setNewName('');
    setIsCreating(false);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Projects</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {projects?.length ?? 0} {projects?.length === 1 ? 'project' : 'projects'}
          </p>
        </div>
        <Button
          onClick={() => {
            setIsCreating(true);
          }}
        >
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>

      {isCreating && (
        <div className="mb-6 flex gap-2 rounded-lg border border-border bg-surface p-4">
          <input
            type="text"
            value={newName}
            onChange={(e) => {
              setNewName(e.target.value);
            }}
            placeholder="Project name"
            className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter') void handleCreate();
              if (e.key === 'Escape') setIsCreating(false);
            }}
          />
          <Button onClick={() => void handleCreate()} isLoading={createProject.isPending}>
            Create
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setIsCreating(false);
            }}
          >
            Cancel
          </Button>
        </div>
      )}

      {projects && projects.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const projectTasks = tasks?.filter((t) => t.projectId === project.id) ?? [];
            return (
              <ProjectCard
                key={project.id}
                project={project}
                taskCount={projectTasks.length}
                completedCount={projectTasks.filter((t) => t.status === 'done').length}
              />
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="No projects yet"
          description="Create your first project to start organizing your work."
          action={{
            label: 'Create Project',
            onClick: () => {
              setIsCreating(true);
            },
          }}
        />
      )}
    </div>
  );
}
