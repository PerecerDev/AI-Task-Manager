import type { Project, Task, TaskPriority, TaskStatus } from '@/shared/types';
import { TASK_PRIORITY_LABELS, TASK_STATUS_LABELS } from '@/features/tasks/constants/taskOptions';
import { PRIORITY_CHART_COLORS, STATUS_CHART_COLORS } from '../constants/chartColors';
import type {
  CompletionTrendPoint,
  PriorityBreakdownItem,
  ProjectCompletionItem,
  StatisticsData,
  StatusBreakdownItem,
} from '../types/statistics.types';

const ALL_STATUSES: TaskStatus[] = [
  'backlog',
  'todo',
  'in_progress',
  'in_review',
  'done',
  'cancelled',
];

const ALL_PRIORITIES: TaskPriority[] = ['none', 'low', 'medium', 'high', 'urgent'];

const TREND_DAYS = 14;

export function computeStatistics(
  tasks: Task[],
  projects: Project[],
  projectId?: string,
): StatisticsData {
  const filtered = projectId ? tasks.filter((t) => t.projectId === projectId) : tasks;
  const done = filtered.filter((t) => t.status === 'done').length;
  const total = filtered.length;
  const inProgress = filtered.filter((t) => t.status === 'in_progress').length;
  const now = new Date();
  const overdue = filtered.filter(
    (t) =>
      t.dueDate && new Date(t.dueDate) < now && t.status !== 'done' && t.status !== 'cancelled',
  ).length;
  const completionRate = total > 0 ? Math.round((done / total) * 100) : 0;

  const statusBreakdown = buildStatusBreakdown(filtered);
  const priorityBreakdown = buildPriorityBreakdown(filtered);
  const projectCompletion = buildProjectCompletion(filtered, projects, projectId);
  const completionTrend = buildCompletionTrend(filtered, TREND_DAYS);

  return {
    overview: { total, done, inProgress, overdue, completionRate },
    statusBreakdown,
    priorityBreakdown,
    projectCompletion,
    completionTrend,
  };
}

function buildStatusBreakdown(tasks: Task[]): StatusBreakdownItem[] {
  return ALL_STATUSES.map((status) => ({
    status,
    label: TASK_STATUS_LABELS[status],
    count: tasks.filter((t) => t.status === status).length,
    color: STATUS_CHART_COLORS[status],
  })).filter((item) => item.count > 0);
}

function buildPriorityBreakdown(tasks: Task[]): PriorityBreakdownItem[] {
  return ALL_PRIORITIES.map((priority) => ({
    priority,
    label: TASK_PRIORITY_LABELS[priority],
    count: tasks.filter((t) => t.priority === priority).length,
    color: PRIORITY_CHART_COLORS[priority],
  })).filter((item) => item.count > 0);
}

function buildProjectCompletion(
  tasks: Task[],
  projects: Project[],
  projectId?: string,
): ProjectCompletionItem[] {
  const relevantProjects = projectId ? projects.filter((p) => p.id === projectId) : projects;

  return relevantProjects
    .map((project) => {
      const projectTasks = tasks.filter((t) => t.projectId === project.id);
      const projectDone = projectTasks.filter((t) => t.status === 'done').length;
      const projectTotal = projectTasks.length;

      return {
        projectId: project.id,
        name: project.name,
        color: project.color ?? '#3B82F6',
        total: projectTotal,
        done: projectDone,
        completionRate: projectTotal > 0 ? Math.round((projectDone / projectTotal) * 100) : 0,
      };
    })
    .filter((item) => item.total > 0)
    .sort((a, b) => b.completionRate - a.completionRate);
}

function buildCompletionTrend(tasks: Task[], days: number): CompletionTrendPoint[] {
  const points: CompletionTrendPoint[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    const nextDate = new Date(date);
    nextDate.setDate(nextDate.getDate() + 1);

    const completed = tasks.filter((t) => {
      if (t.status !== 'done') return false;
      const updated = new Date(t.updatedAt);
      return updated >= date && updated < nextDate;
    }).length;

    const created = tasks.filter((t) => {
      const createdAt = new Date(t.createdAt);
      return createdAt >= date && createdAt < nextDate;
    }).length;

    points.push({
      date: dateStr,
      label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      completed,
      created,
    });
  }

  return points;
}
