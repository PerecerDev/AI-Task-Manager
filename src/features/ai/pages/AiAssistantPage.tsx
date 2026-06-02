import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { Spinner, EmptyState } from '@/shared/components/ui';
import { useProjects } from '@/features/projects/hooks/useProjects';
import { useAllTasks } from '@/features/tasks/hooks/useTasks';
import { AiActionButton } from '../components/AiActionButton';
import { AiResultDisplay } from '../components/AiResultDisplay';
import { useProjectSummary, useProgressAnalysis } from '../hooks/useAiActions';
import type { AiActionType } from '../types/ai.types';

interface ActiveContext {
  projectId: string;
  action: Extract<AiActionType, 'project_summary' | 'progress_analysis'>;
}

export function AiAssistantPage() {
  const navigate = useNavigate();
  const { data: projects, isLoading } = useProjects();
  const { data: tasks } = useAllTasks();
  const projectSummary = useProjectSummary();
  const progressAnalysis = useProgressAnalysis();
  const [activeContext, setActiveContext] = useState<ActiveContext | null>(null);

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const allTasks = tasks ?? [];

  const isActionLoading =
    activeContext !== null &&
    ((activeContext.action === 'project_summary' && projectSummary.isPending) ||
      (activeContext.action === 'progress_analysis' && progressAnalysis.isPending));

  return (
    <div className="mx-auto max-w-3xl p-6">
      <div className="mb-8 flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold">AI Assistant</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Intelligent insights for your projects and tasks
          </p>
        </div>
      </div>

      {projects && projects.length > 0 ? (
        <div className="space-y-6">
          {projects.map((project) => {
            const projectTasks = allTasks.filter((t) => t.projectId === project.id);
            const isActiveProject = activeContext?.projectId === project.id;

            return (
              <section key={project.id} className="rounded-lg border border-border bg-surface p-4">
                <div className="mb-3 flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: project.color ?? '#3B82F6' }}
                  />
                  <h2 className="font-medium">{project.name}</h2>
                  <span className="text-xs text-muted-foreground">{projectTasks.length} tasks</span>
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  <AiActionButton
                    label="Summarize"
                    description="Project overview"
                    isLoading={
                      isActiveProject &&
                      activeContext.action === 'project_summary' &&
                      projectSummary.isPending
                    }
                    onClick={() => {
                      setActiveContext({ projectId: project.id, action: 'project_summary' });
                      void projectSummary.mutateAsync({
                        projectId: project.id,
                        projectName: project.name,
                        projectDescription: project.description,
                        tasks: projectTasks,
                      });
                    }}
                  />
                  <AiActionButton
                    label="Analyze progress"
                    description="Completion & recommendations"
                    isLoading={
                      isActiveProject &&
                      activeContext.action === 'progress_analysis' &&
                      progressAnalysis.isPending
                    }
                    onClick={() => {
                      setActiveContext({ projectId: project.id, action: 'progress_analysis' });
                      void progressAnalysis.mutateAsync({
                        projectId: project.id,
                        projectName: project.name,
                        tasks: projectTasks,
                      });
                    }}
                  />
                  <AiActionButton
                    label="Open project"
                    description="Manage tasks with AI panel"
                    onClick={() => {
                      void navigate(`/projects/${project.id}`);
                    }}
                  />
                </div>

                {activeContext?.projectId === project.id && (
                  <div className="mt-4 border-t border-border pt-4" aria-live="polite">
                    <AiResultDisplay
                      action={activeContext.action}
                      isLoading={isActionLoading}
                      projectSummaryData={projectSummary.data}
                      progressAnalysisData={progressAnalysis.data}
                    />
                  </div>
                )}
              </section>
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="No projects yet"
          description="Create a project to start using AI-assisted workflows."
          action={{
            label: 'Go to Projects',
            onClick: () => {
              void navigate('/projects');
            },
          }}
        />
      )}
    </div>
  );
}
