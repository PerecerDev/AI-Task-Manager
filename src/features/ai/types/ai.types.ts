import type { Task, TaskPriority } from '@/shared/types';

export interface AiMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface AiGenerateSubtasksRequest {
  taskId: string;
  taskTitle: string;
  taskDescription?: string;
  projectName: string;
}

export interface AiGenerateSubtasksResponse {
  subtasks: { title: string }[];
  reasoning: string;
}

export interface AiSuggestPriorityRequest {
  taskTitle: string;
  taskDescription?: string;
  dueDate?: string;
  projectName?: string;
}

export interface AiSuggestPriorityResponse {
  priority: TaskPriority;
  reasoning: string;
}

export interface AiProjectSummaryRequest {
  projectId: string;
  projectName: string;
  projectDescription?: string;
  tasks: Task[];
}

export interface AiProjectSummaryResponse {
  summary: string;
  highlights: string[];
  risks: string[];
}

export interface AiProgressAnalysisRequest {
  projectId: string;
  projectName: string;
  tasks: Task[];
}

export interface AiProgressAnalysisResponse {
  completionRate: number;
  analysis: string;
  recommendations: string[];
}

export interface AiGenerateDescriptionRequest {
  taskTitle: string;
  projectName: string;
}

export interface AiGenerateDescriptionResponse {
  description: string;
}

export type AiActionType =
  | 'generate_subtasks'
  | 'suggest_priority'
  | 'project_summary'
  | 'progress_analysis'
  | 'generate_description';

export interface AiActionResult {
  action: AiActionType;
  data: unknown;
  generatedAt: string;
}
