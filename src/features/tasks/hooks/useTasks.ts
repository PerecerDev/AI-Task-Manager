import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { CreateTaskDto, Task, TaskStatus, UpdateTaskDto } from '@/shared/types';
import { statisticsKeys } from '@/features/statistics/hooks/useStatistics';
import { taskService, type TaskFilters } from '../services/taskService';
import { applyTaskMove } from '../utils/taskOrder';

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
      void queryClient.invalidateQueries({ queryKey: statisticsKeys.all });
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
      void queryClient.invalidateQueries({ queryKey: statisticsKeys.all });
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
      void queryClient.invalidateQueries({ queryKey: statisticsKeys.all });
    },
  });
}

export function useMoveTask(projectId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      taskId,
      toStatus,
      toIndex,
    }: {
      taskId: string;
      toStatus: TaskStatus;
      toIndex: number;
    }) => taskService.moveTask(taskId, toStatus, toIndex),
    onMutate: async ({ taskId, toStatus, toIndex }) => {
      await queryClient.cancelQueries({ queryKey: taskKeys.list(projectId) });

      const previous = queryClient.getQueryData<Task[]>(taskKeys.list(projectId));

      if (previous) {
        queryClient.setQueryData(
          taskKeys.list(projectId),
          applyTaskMove(previous, taskId, toStatus, toIndex),
        );
      }

      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(taskKeys.list(projectId), context.previous);
      }
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: taskKeys.lists() });
      void queryClient.invalidateQueries({ queryKey: taskKeys.stats() });
      void queryClient.invalidateQueries({ queryKey: taskKeys.stats(projectId) });
      void queryClient.invalidateQueries({ queryKey: statisticsKeys.all });
    },
  });
}
