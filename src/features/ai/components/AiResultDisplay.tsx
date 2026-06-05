import { Loader2 } from 'lucide-react';
import type {
  AiActionType,
  AiGenerateDescriptionResponse,
  AiGenerateSubtasksResponse,
  AiProgressAnalysisResponse,
  AiProjectSummaryResponse,
  AiSuggestPriorityResponse,
} from '../types/ai.types';
import { AiInsightCard } from './AiActionButton';

interface AiResultDisplayProps {
  action: AiActionType;
  isLoading: boolean;
  projectSummaryData?: AiProjectSummaryResponse;
  progressAnalysisData?: AiProgressAnalysisResponse;
  generateSubtasksData?: AiGenerateSubtasksResponse;
  suggestPriorityData?: AiSuggestPriorityResponse;
  generateDescriptionData?: AiGenerateDescriptionResponse;
  onApplySubtasks?: () => void;
  onApplyPriority?: () => void;
  onApplyDescription?: () => void;
  createSubtasksPending?: boolean;
  updateTaskPending?: boolean;
}

const loadingLabels: Record<AiActionType, string> = {
  project_summary: 'Summarizing project…',
  progress_analysis: 'Analyzing progress…',
  generate_subtasks: 'Generating subtasks…',
  suggest_priority: 'Suggesting priority…',
  generate_description: 'Writing description…',
};

export function AiResultDisplay({
  action,
  isLoading,
  projectSummaryData,
  progressAnalysisData,
  generateSubtasksData,
  suggestPriorityData,
  generateDescriptionData,
  onApplySubtasks,
  onApplyPriority,
  onApplyDescription,
  createSubtasksPending,
  updateTaskPending,
}: AiResultDisplayProps) {
  if (isLoading) {
    return (
      <div
        className="flex items-center gap-2 rounded-lg border border-accent/20 bg-accent/5 px-4 py-3 text-sm text-muted-foreground"
        role="status"
        aria-live="polite"
      >
        <Loader2 className="h-4 w-4 shrink-0 animate-spin text-accent" aria-hidden="true" />
        {loadingLabels[action]}
      </div>
    );
  }

  if (action === 'project_summary' && projectSummaryData) {
    return (
      <AiInsightCard title="Project Summary">
        <p>{projectSummaryData.summary}</p>
        <ul className="mt-2 list-inside list-disc space-y-1">
          {projectSummaryData.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        {projectSummaryData.risks.length > 0 && (
          <>
            <p className="mt-2 font-medium text-foreground">Risks</p>
            <ul className="list-inside list-disc space-y-1">
              {projectSummaryData.risks.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </>
        )}
      </AiInsightCard>
    );
  }

  if (action === 'progress_analysis' && progressAnalysisData) {
    return (
      <AiInsightCard title="Progress Analysis">
        <p className="mb-2">
          <span className="font-medium text-foreground">
            {progressAnalysisData.completionRate}% complete
          </span>
          {' — '}
          {progressAnalysisData.analysis}
        </p>
        <p className="font-medium text-foreground">Recommendations</p>
        <ul className="mt-1 list-inside list-disc space-y-1">
          {progressAnalysisData.recommendations.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </AiInsightCard>
    );
  }

  if (action === 'generate_subtasks' && generateSubtasksData) {
    return (
      <AiInsightCard
        title="Suggested Subtasks"
        action={
          onApplySubtasks
            ? {
                label: 'Apply subtasks',
                onClick: onApplySubtasks,
                isLoading: createSubtasksPending,
              }
            : undefined
        }
      >
        <p className="mb-2">{generateSubtasksData.reasoning}</p>
        <ol className="list-inside list-decimal space-y-1">
          {generateSubtasksData.subtasks.map((s) => (
            <li key={s.title}>{s.title}</li>
          ))}
        </ol>
      </AiInsightCard>
    );
  }

  if (action === 'suggest_priority' && suggestPriorityData) {
    return (
      <AiInsightCard
        title="Priority Suggestion"
        action={
          onApplyPriority
            ? {
                label: `Apply ${suggestPriorityData.priority} priority`,
                onClick: onApplyPriority,
                isLoading: updateTaskPending,
              }
            : undefined
        }
      >
        <p>
          Recommended:{' '}
          <span className="font-medium capitalize text-foreground">
            {suggestPriorityData.priority}
          </span>
        </p>
        <p className="mt-1">{suggestPriorityData.reasoning}</p>
      </AiInsightCard>
    );
  }

  if (action === 'generate_description' && generateDescriptionData) {
    return (
      <AiInsightCard
        title="Generated Description"
        action={
          onApplyDescription
            ? {
                label: 'Apply to task',
                onClick: onApplyDescription,
                isLoading: updateTaskPending,
              }
            : undefined
        }
      >
        <p>{generateDescriptionData.description}</p>
      </AiInsightCard>
    );
  }

  return null;
}
