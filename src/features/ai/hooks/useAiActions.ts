import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { aiService } from '../services/aiService';
import { subtaskService } from '../services/subtaskService';
import type {
  AiGenerateDescriptionRequest,
  AiGenerateSubtasksRequest,
  AiProgressAnalysisRequest,
  AiProjectSummaryRequest,
  AiSuggestPriorityRequest,
} from '../types/ai.types';

export const aiKeys = {
  all: ['ai'] as const,
};

export function useGenerateSubtasks() {
  return useMutation({
    mutationFn: (req: AiGenerateSubtasksRequest) => aiService.generateSubtasks(req),
  });
}

export function useSuggestPriority() {
  return useMutation({
    mutationFn: (req: AiSuggestPriorityRequest) => aiService.suggestPriority(req),
  });
}

export function useProjectSummary() {
  return useMutation({
    mutationFn: (req: AiProjectSummaryRequest) => aiService.summarizeProject(req),
  });
}

export function useProgressAnalysis() {
  return useMutation({
    mutationFn: (req: AiProgressAnalysisRequest) => aiService.analyzeProgress(req),
  });
}

export function useGenerateDescription() {
  return useMutation({
    mutationFn: (req: AiGenerateDescriptionRequest) => aiService.generateDescription(req),
  });
}

export const subtaskKeys = {
  all: ['subtasks'] as const,
  byTask: (taskId: string) => [...subtaskKeys.all, taskId] as const,
};

export function useSubtasks(taskId: string) {
  return useQuery({
    queryKey: subtaskKeys.byTask(taskId),
    queryFn: () => subtaskService.getByTask(taskId),
    enabled: !!taskId,
  });
}

export function useCreateSubtasks(taskId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (titles: string[]) => subtaskService.createMany(taskId, titles),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: subtaskKeys.byTask(taskId) });
    },
  });
}

export function useToggleSubtask(taskId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => subtaskService.toggle(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: subtaskKeys.byTask(taskId) });
    },
  });
}
