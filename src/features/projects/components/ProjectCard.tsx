import { Link } from 'react-router-dom';
import { cn } from '@/shared/utils';
import type { Project } from '@/shared/types';

interface ProjectCardProps {
  project: Project;
  taskCount?: number;
  completedCount?: number;
}

export function ProjectCard({ project, taskCount = 0, completedCount = 0 }: ProjectCardProps) {
  const progress = taskCount > 0 ? Math.round((completedCount / taskCount) * 100) : 0;

  return (
    <Link
      to={`/projects/${project.id}`}
      className={cn(
        'group block rounded-lg border border-border bg-surface p-4 transition-all',
        'hover:border-accent/30 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className="mt-0.5 h-3 w-3 shrink-0 rounded-full"
          style={{ backgroundColor: project.color ?? '#3B82F6' }}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-medium text-foreground group-hover:text-accent">
            {project.name}
          </h3>
          {project.description && (
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
          )}
          <div className="mt-3 flex items-center gap-3">
            <span className="text-xs text-muted-foreground">
              {taskCount} {taskCount === 1 ? 'task' : 'tasks'}
            </span>
            {taskCount > 0 && (
              <div className="flex flex-1 items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-accent transition-all"
                    style={{ width: `${String(progress)}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{progress}%</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
