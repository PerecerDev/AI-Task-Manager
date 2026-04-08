import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { CreateTaskDto, UpdateTaskDto } from '@/shared/types';
import { taskService, type TaskFilters } from '../services/taskService';

export const taskKeys = {
  all: ['tasks'] as const,
  lists: () => [...taskKeys.all, 'list'] as const,
  list: (projectId: string, filters?: TaskFilters) =>
    [...taskKeys.lists(), projectId, filters] as const,
  allTasks: () => [...taskKeys.all, 'all'] as const,
  details: () => [...taskKeys.all, 'detail'] as const,
  detail: (id: string) => [...taskKeys.details(), id] as const,
  stats: (projectId?: string) => [...taskKeys.all, 'stats', projectId] as const,
};

export function useTasks(projectId: string, filters?: TaskFilters) {
  return useQuery({
    queryKey: taskKeys.list(projectId, filters),
    queryFn: () => taskService.getByProject(projectId, filters),
    enabled: !!projectId,
  });
}

export function useAllTasks() {
  return useQuery({
    queryKey: taskKeys.allTasks(),
    queryFn: () => taskService.getAll(),
  });
}

export function useTaskStats(projectId?: string) {
  return useQuery({
    queryKey: taskKeys.stats(projectId),
    queryFn: () => taskService.getStats(projectId),
  });
}

export function useCreateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: CreateTaskDto) => taskService.create(dto),
    onSuccess: (data) => {
      void queryClient.invalidateQueries({ queryKey: taskKeys.lists() });
      void queryClient.invalidateQueries({ queryKey: taskKeys.stats() });
      void queryClient.invalidateQueries({ queryKey: taskKeys.stats(data.projectId) });
    },
  });
}

export function useUpdateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateTaskDto }) => taskService.update(id, dto),
    onSuccess: (data) => {
      void queryClient.invalidateQueries({ queryKey: taskKeys.lists() });
      queryClient.setQueryData(taskKeys.detail(data.id), data);
      void queryClient.invalidateQueries({ queryKey: taskKeys.stats() });
    },
  });
}

export function useDeleteTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => taskService.delete(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: taskKeys.lists() });
      void queryClient.invalidateQueries({ queryKey: taskKeys.stats() });
    },
  });
}
