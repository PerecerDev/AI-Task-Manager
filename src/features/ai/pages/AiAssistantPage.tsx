import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { Spinner, EmptyState } from '@/shared/components/ui';
import { useProjects } from '@/features/projects/hooks/useProjects';
import { useAllTasks } from '@/features/tasks/hooks/useTasks';
import { AiActionButton, AiInsightCard } from '../components/AiActionButton';
import { useProjectSummary, useProgressAnalysis } from '../hooks/useAiActions';

export function AiAssistantPage() {
  const navigate = useNavigate();
  const { data: projects, isLoading } = useProjects();
  const { data: tasks } = useAllTasks();
  const projectSummary = useProjectSummary();
  const progressAnalysis = useProgressAnalysis();

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const allTasks = tasks ?? [];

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
                    isLoading={projectSummary.isPending}
                    onClick={() => {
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
                    isLoading={progressAnalysis.isPending}
                    onClick={() => {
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
              </section>
            );
          })}

          {(projectSummary.data || progressAnalysis.data) && (
            <div className="space-y-3">
              {projectSummary.data && (
                <AiInsightCard title="Latest Summary">
                  <p>{projectSummary.data.summary}</p>
                </AiInsightCard>
              )}
              {progressAnalysis.data && (
                <AiInsightCard title="Latest Analysis">
                  <p>{progressAnalysis.data.analysis}</p>
                </AiInsightCard>
              )}
            </div>
          )}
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
