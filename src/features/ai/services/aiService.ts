import { delay, MOCK_API_DELAY_MS } from '@/shared/lib';
import type { Task, TaskPriority } from '@/shared/types';
import type {
  AiGenerateDescriptionRequest,
  AiGenerateDescriptionResponse,
  AiGenerateSubtasksRequest,
  AiGenerateSubtasksResponse,
  AiProgressAnalysisRequest,
  AiProgressAnalysisResponse,
  AiProjectSummaryRequest,
  AiProjectSummaryResponse,
  AiSuggestPriorityRequest,
  AiSuggestPriorityResponse,
} from '../types/ai.types';

/** Simulated AI latency — longer than regular API calls */
const AI_DELAY_MS = MOCK_API_DELAY_MS * 3;

function subtaskTemplates(title: string): string[] {
  const lower = title.toLowerCase();
  if (lower.includes('wireframe') || lower.includes('design')) {
    return ['Research competitor layouts', 'Sketch mobile breakpoints', 'Review with stakeholders'];
  }
  if (lower.includes('auth') || lower.includes('login')) {
    return [
      'Design login form UI',
      'Implement validation logic',
      'Add session persistence',
      'Write auth flow tests',
    ];
  }
  if (lower.includes('api') || lower.includes('integrat')) {
    return [
      'Define endpoint contracts',
      'Implement error handling',
      'Add integration tests',
      'Document API usage',
    ];
  }
  if (lower.includes('nav') || lower.includes('responsive')) {
    return [
      'Audit current breakpoints',
      'Build mobile menu',
      'Test keyboard navigation',
      'Verify touch targets',
    ];
  }
  return [
    `Research requirements for "${title}"`,
    `Draft initial implementation plan`,
    `Review and refine approach`,
    `Complete and verify "${title}"`,
  ];
}

function inferPriority(task: AiSuggestPriorityRequest): TaskPriority {
  const text = `${task.taskTitle} ${task.taskDescription ?? ''}`.toLowerCase();
  if (text.includes('urgent') || text.includes('critical') || text.includes('blocker'))
    return 'urgent';
  if (text.includes('important') || text.includes('high') || text.includes('security'))
    return 'high';
  if (task.dueDate) {
    const daysUntil = (new Date(task.dueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24);
    if (daysUntil < 3) return 'urgent';
    if (daysUntil < 7) return 'high';
    if (daysUntil < 14) return 'medium';
  }
  if (text.includes('nice') || text.includes('optional') || text.includes('later')) return 'low';
  return 'medium';
}

function computeCompletionRate(tasks: Task[]): number {
  if (tasks.length === 0) return 0;
  return Math.round((tasks.filter((t) => t.status === 'done').length / tasks.length) * 100);
}

function overdueTasks(tasks: Task[]): Task[] {
  const now = new Date();
  return tasks.filter(
    (t) =>
      t.dueDate && new Date(t.dueDate) < now && t.status !== 'done' && t.status !== 'cancelled',
  );
}

/**
 * Mock AI service — implements the same contract planned for real LLM integration.
 * Swap this provider without changing UI hooks.
 */
export const aiService = {
  async generateSubtasks(req: AiGenerateSubtasksRequest): Promise<AiGenerateSubtasksResponse> {
    await delay(AI_DELAY_MS);
    const titles = subtaskTemplates(req.taskTitle);
    return {
      subtasks: titles.map((title) => ({ title })),
      reasoning: `Broke down "${req.taskTitle}" into ${String(titles.length)} actionable steps based on typical workflow patterns.`,
    };
  },

  async suggestPriority(req: AiSuggestPriorityRequest): Promise<AiSuggestPriorityResponse> {
    await delay(AI_DELAY_MS);
    const priority = inferPriority(req);
    const reasons: Record<TaskPriority, string> = {
      urgent: 'Due date is imminent or task contains urgency indicators.',
      high: 'Important deliverable with near-term deadline or high impact.',
      medium: 'Standard priority — active work item without immediate deadline pressure.',
      low: 'Nice-to-have or deferrable work based on task context.',
      none: 'No priority signals detected — consider setting one manually.',
    };
    return { priority, reasoning: reasons[priority] };
  },

  async summarizeProject(req: AiProjectSummaryRequest): Promise<AiProjectSummaryResponse> {
    await delay(AI_DELAY_MS);
    const done = req.tasks.filter((t) => t.status === 'done').length;
    const inProgress = req.tasks.filter((t) => t.status === 'in_progress').length;
    const overdue = overdueTasks(req.tasks);

    return {
      summary: `${req.projectName} has ${String(req.tasks.length)} tasks: ${String(done)} completed, ${String(inProgress)} in progress${overdue.length > 0 ? `, and ${String(overdue.length)} overdue` : ''}.`,
      highlights: [
        done > 0 ? `${String(done)} tasks completed successfully` : 'Project kickoff phase',
        inProgress > 0
          ? `${String(inProgress)} tasks actively being worked on`
          : 'Ready to start new work',
        req.projectDescription
          ? `Goal: ${req.projectDescription.slice(0, 80)}...`
          : 'No project description set',
      ].filter(Boolean),
      risks:
        overdue.length > 0
          ? [
              `${String(overdue.length)} overdue tasks need attention`,
              'Consider reprioritizing blocked items',
            ]
          : ['No critical risks detected at this time'],
    };
  },

  async analyzeProgress(req: AiProgressAnalysisRequest): Promise<AiProgressAnalysisResponse> {
    await delay(AI_DELAY_MS);
    const rate = computeCompletionRate(req.tasks);
    const overdue = overdueTasks(req.tasks);
    const blocked = req.tasks.filter((t) => t.status === 'backlog').length;

    const recommendations: string[] = [];
    if (rate < 30)
      recommendations.push('Focus on completing in-progress tasks before starting new ones');
    if (overdue.length > 0)
      recommendations.push(`Address ${String(overdue.length)} overdue tasks immediately`);
    if (blocked > 3)
      recommendations.push('Review backlog items — some may be ready to move to To Do');
    if (rate > 70) recommendations.push('Strong progress — consider planning next sprint goals');
    if (recommendations.length === 0)
      recommendations.push('Maintain current pace and review priorities weekly');

    return {
      completionRate: rate,
      analysis: `Project is ${String(rate)}% complete. ${overdue.length > 0 ? `${String(overdue.length)} tasks are past due.` : 'All scheduled tasks are on track.'}`,
      recommendations,
    };
  },

  async generateDescription(
    req: AiGenerateDescriptionRequest,
  ): Promise<AiGenerateDescriptionResponse> {
    await delay(AI_DELAY_MS);
    return {
      description: `Implement "${req.taskTitle}" as part of the ${req.projectName} project. Define acceptance criteria, identify dependencies, and ensure the deliverable aligns with project goals. Document any blockers and communicate progress to the team.`,
    };
  },
};
