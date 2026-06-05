import type { TaskPriority, TaskStatus } from '@/shared/types';

export interface StatisticsOverview {
  total: number;
  done: number;
  inProgress: number;
  overdue: number;
  completionRate: number;
}

export interface StatusBreakdownItem {
  status: TaskStatus;
  label: string;
  count: number;
  color: string;
}

export interface PriorityBreakdownItem {
  priority: TaskPriority;
  label: string;
  count: number;
  color: string;
}

export interface ProjectCompletionItem {
  projectId: string;
  name: string;
  color: string;
  total: number;
  done: number;
  completionRate: number;
}

export interface CompletionTrendPoint {
  date: string;
  label: string;
  completed: number;
  created: number;
}

export interface StatisticsData {
  overview: StatisticsOverview;
  statusBreakdown: StatusBreakdownItem[];
  priorityBreakdown: PriorityBreakdownItem[];
  projectCompletion: ProjectCompletionItem[];
  completionTrend: CompletionTrendPoint[];
}
