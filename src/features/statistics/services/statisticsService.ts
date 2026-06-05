import { delay } from '@/shared/lib';
import { projectService } from '@/features/projects/services/projectService';
import { taskService } from '@/features/tasks/services/taskService';
import { computeStatistics } from '../utils/computeStatistics';
import type { StatisticsData } from '../types/statistics.types';

export const statisticsService = {
  async getStatistics(projectId?: string): Promise<StatisticsData> {
    await delay(100);
    const [tasks, projects] = await Promise.all([taskService.getAll(), projectService.getAll()]);
    return computeStatistics(tasks, projects, projectId);
  },
};
