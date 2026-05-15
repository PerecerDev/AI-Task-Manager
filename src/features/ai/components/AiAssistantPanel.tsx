import { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import { cn } from '@/shared/utils';
import { Button } from '@/shared/components/ui';
import type { Project, Task } from '@/shared/types';
import {
  useGenerateSubtasks,
  useSuggestPriority,
  useProjectSummary,
  useProgressAnalysis,
  useGenerateDescription,
  useSubtasks,
  useCreateSubtasks,
  useToggleSubtask,
} from '../hooks/useAiActions';
import { useUpdateTask } from '@/features/tasks/hooks/useTasks';
import { AiActionButton, AiInsightCard } from './AiActionButton';
import { SubtaskList } from './SubtaskList';

interface AiAssistantPanelProps {
  project: Project;
  tasks: Task[];
  isOpen: boolean;
  onClose: () => void;
  selectedTaskId?: string | null;
}

export function AiAssistantPanel({
  project,
  tasks,
  isOpen,
  onClose,
  selectedTaskId: initialTaskId,
}: AiAssistantPanelProps) {
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(initialTaskId ?? null);

  const selectedTask = tasks.find((t) => t.id === selectedTaskId) ?? null;

  const generateSubtasks = useGenerateSubtasks();
  const suggestPriority = useSuggestPriority();
  const projectSummary = useProjectSummary();
  const progressAnalysis = useProgressAnalysis();
  const generateDescription = useGenerateDescription();
  const updateTask = useUpdateTask();

  const { data: subtasks } = useSubtasks(selectedTaskId ?? '');
  const createSubtasks = useCreateSubtasks(selectedTaskId ?? '');
  const toggleSubtask = useToggleSubtask(selectedTaskId ?? '');

  if (!isOpen) return null;

  const handleGenerateSubtasks = () => {
    if (!selectedTask) return;
    void generateSubtasks.mutateAsync({
      taskId: selectedTask.id,
      taskTitle: selectedTask.title,
      taskDescription: selectedTask.description,
      projectName: project.name,
    });
  };

  const handleApplySubtasks = () => {
    if (!generateSubtasks.data || !selectedTaskId) return;
    void createSubtasks.mutateAsync(generateSubtasks.data.subtasks.map((s) => s.title));
  };

  const handleSuggestPriority = () => {
    if (!selectedTask) return;
    void suggestPriority.mutateAsync({
      taskTitle: selectedTask.title,
      taskDescription: selectedTask.description,
      dueDate: selectedTask.dueDate,
      projectName: project.name,
    });
  };

  const handleApplyPriority = () => {
    if (!suggestPriority.data || !selectedTask) return;
    void updateTask.mutateAsync({
      id: selectedTask.id,
      dto: { priority: suggestPriority.data.priority },
    });
  };

  const handleGenerateDescription = () => {
    if (!selectedTask) return;
    void generateDescription.mutateAsync({
      taskTitle: selectedTask.title,
      projectName: project.name,
    });
  };

  const handleApplyDescription = () => {
    if (!generateDescription.data || !selectedTask) return;
    void updateTask.mutateAsync({
      id: selectedTask.id,
      dto: { description: generateDescription.data.description },
    });
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 animate-fade-in bg-black/40 lg:hidden"
        aria-hidden="true"
        onClick={onClose}
      />

      <aside
        className={cn(
          'fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-surface shadow-lg',
          'animate-slide-in',
        )}
        aria-label="AI Assistant panel"
      >
        <header className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold">AI Assistant</h2>
              <p className="text-xs text-muted-foreground">{project.name}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close AI assistant">
            <X className="h-4 w-4" />
          </Button>
        </header>

        <div className="scrollbar-thin flex-1 overflow-y-auto p-4">
          {/* Task selector */}
          <div className="mb-4">
            <label
              htmlFor="ai-task-select"
              className="mb-1.5 block text-xs font-medium text-muted-foreground"
            >
              Context task (optional)
            </label>
            <select
              id="ai-task-select"
              value={selectedTaskId ?? ''}
              onChange={(e) => {
                setSelectedTaskId(e.target.value || null);
              }}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">Project-level actions only</option>
              {tasks.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          </div>

          {/* Project-level actions */}
          <section className="mb-6">
            <h3 className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Project
            </h3>
            <div className="space-y-2">
              <AiActionButton
                label="Summarize project"
                description="Get an AI overview of status and highlights"
                isLoading={projectSummary.isPending}
                onClick={() => {
                  void projectSummary.mutateAsync({
                    projectId: project.id,
                    projectName: project.name,
                    projectDescription: project.description,
                    tasks,
                  });
                }}
              />
              <AiActionButton
                label="Analyze progress"
                description="Completion rate, risks, and recommendations"
                isLoading={progressAnalysis.isPending}
                onClick={() => {
                  void progressAnalysis.mutateAsync({
                    projectId: project.id,
                    projectName: project.name,
                    tasks,
                  });
                }}
              />
            </div>
          </section>

          {/* Task-level actions */}
          {selectedTask && (
            <section className="mb-6">
              <h3 className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Task: {selectedTask.title}
              </h3>
              <div className="space-y-2">
                <AiActionButton
                  label="Generate subtasks"
                  description="Break down into actionable steps"
                  isLoading={generateSubtasks.isPending}
                  onClick={handleGenerateSubtasks}
                />
                <AiActionButton
                  label="Suggest priority"
                  description="AI-recommended priority level"
                  isLoading={suggestPriority.isPending}
                  onClick={handleSuggestPriority}
                />
                <AiActionButton
                  label="Generate description"
                  description="Write a detailed task description"
                  isLoading={generateDescription.isPending}
                  onClick={handleGenerateDescription}
                />
              </div>

              {subtasks && subtasks.length > 0 && (
                <SubtaskList
                  subtasks={subtasks}
                  onToggle={(id) => {
                    void toggleSubtask.mutateAsync(id);
                  }}
                />
              )}
            </section>
          )}

          {/* Results */}
          <section className="space-y-3">
            {projectSummary.data && (
              <AiInsightCard title="Project Summary">
                <p>{projectSummary.data.summary}</p>
                <ul className="mt-2 list-inside list-disc space-y-1">
                  {projectSummary.data.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                {projectSummary.data.risks.length > 0 && (
                  <>
                    <p className="mt-2 font-medium text-foreground">Risks</p>
                    <ul className="list-inside list-disc space-y-1">
                      {projectSummary.data.risks.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </>
                )}
              </AiInsightCard>
            )}

            {progressAnalysis.data && (
              <AiInsightCard title="Progress Analysis">
                <p className="mb-2">
                  <span className="font-medium text-foreground">
                    {progressAnalysis.data.completionRate}% complete
                  </span>
                  {' — '}
                  {progressAnalysis.data.analysis}
                </p>
                <p className="font-medium text-foreground">Recommendations</p>
                <ul className="mt-1 list-inside list-disc space-y-1">
                  {progressAnalysis.data.recommendations.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </AiInsightCard>
            )}

            {generateSubtasks.data && (
              <AiInsightCard
                title="Suggested Subtasks"
                action={{
                  label: 'Apply subtasks',
                  onClick: handleApplySubtasks,
                  isLoading: createSubtasks.isPending,
                }}
              >
                <p className="mb-2">{generateSubtasks.data.reasoning}</p>
                <ol className="list-inside list-decimal space-y-1">
                  {generateSubtasks.data.subtasks.map((s) => (
                    <li key={s.title}>{s.title}</li>
                  ))}
                </ol>
              </AiInsightCard>
            )}

            {suggestPriority.data && (
              <AiInsightCard
                title="Priority Suggestion"
                action={{
                  label: `Apply ${suggestPriority.data.priority} priority`,
                  onClick: handleApplyPriority,
                  isLoading: updateTask.isPending,
                }}
              >
                <p>
                  Recommended:{' '}
                  <span className="font-medium capitalize text-foreground">
                    {suggestPriority.data.priority}
                  </span>
                </p>
                <p className="mt-1">{suggestPriority.data.reasoning}</p>
              </AiInsightCard>
            )}

            {generateDescription.data && (
              <AiInsightCard
                title="Generated Description"
                action={{
                  label: 'Apply to task',
                  onClick: handleApplyDescription,
                  isLoading: updateTask.isPending,
                }}
              >
                <p>{generateDescription.data.description}</p>
              </AiInsightCard>
            )}
          </section>
        </div>

        <footer className="border-t border-border px-4 py-2">
          <p className="text-center text-[10px] text-muted-foreground">
            Mock AI — architecture ready for LLM integration
          </p>
        </footer>
      </aside>
    </>
  );
}
