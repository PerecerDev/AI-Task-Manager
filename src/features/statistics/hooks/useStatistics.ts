import { useQuery } from '@tanstack/react-query';
import { statisticsService } from '../services/statisticsService';

export const statisticsKeys = {
  all: ['statistics'] as const,
  overview: (projectId?: string) => [...statisticsKeys.all, projectId ?? 'all'] as const,
};

export function useStatistics(projectId?: string) {
  return useQuery({
    queryKey: statisticsKeys.overview(projectId),
    queryFn: () => statisticsService.getStatistics(projectId),
  });
}
