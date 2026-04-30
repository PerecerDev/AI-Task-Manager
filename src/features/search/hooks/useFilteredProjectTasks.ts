import { useMemo } from 'react';
import { useTasks } from '@/features/tasks/hooks/useTasks';
import { applyTaskFilters } from '../utils/applyTaskFilters';
import { useProjectTaskFilters } from './useProjectTaskFilters';

export function useFilteredProjectTasks(projectId: string) {
  const { filters, updateFilter, clearFilters, toggleFilter } = useProjectTaskFilters();
  const { data: allTasks, isLoading, isError } = useTasks(projectId);

  const filteredTasks = useMemo(
    () => applyTaskFilters(allTasks ?? [], filters),
    [allTasks, filters],
  );

  return {
    filters,
    updateFilter,
    clearFilters,
    toggleFilter,
    tasks: filteredTasks,
    allTasks: allTasks ?? [],
    totalCount: allTasks?.length ?? 0,
    filteredCount: filteredTasks.length,
    isLoading,
    isError,
  };
}
