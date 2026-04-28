import { useQuery } from '@tanstack/react-query';
import { labelService } from '../services/labelService';

export const labelKeys = {
  all: ['labels'] as const,
  byProject: (projectId: string) => [...labelKeys.all, 'project', projectId] as const,
};

export function useProjectLabels(projectId: string) {
  return useQuery({
    queryKey: labelKeys.byProject(projectId),
    queryFn: () => labelService.getByProject(projectId),
    enabled: !!projectId,
  });
}
