import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { TaskPriority, TaskStatus } from '@/shared/types';
import { FILTER_PARAM_KEYS } from '../constants/filterOptions';
import { type ProjectTaskFilters } from '../types/taskFilter.types';

const VALID_STATUSES = new Set<TaskStatus>([
  'backlog',
  'todo',
  'in_progress',
  'in_review',
  'done',
  'cancelled',
]);

const VALID_PRIORITIES = new Set<TaskPriority>(['none', 'low', 'medium', 'high', 'urgent']);

function parseFilters(params: URLSearchParams): ProjectTaskFilters {
  const status = params.get(FILTER_PARAM_KEYS.status);
  const priority = params.get(FILTER_PARAM_KEYS.priority);

  return {
    search: params.get(FILTER_PARAM_KEYS.search) ?? '',
    status: status && VALID_STATUSES.has(status as TaskStatus) ? (status as TaskStatus) : null,
    priority:
      priority && VALID_PRIORITIES.has(priority as TaskPriority)
        ? (priority as TaskPriority)
        : null,
    labelId: params.get(FILTER_PARAM_KEYS.labelId) ?? null,
  };
}

function filtersToParams(filters: ProjectTaskFilters): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.search.trim()) params.set(FILTER_PARAM_KEYS.search, filters.search.trim());
  if (filters.status) params.set(FILTER_PARAM_KEYS.status, filters.status);
  if (filters.priority) params.set(FILTER_PARAM_KEYS.priority, filters.priority);
  if (filters.labelId) params.set(FILTER_PARAM_KEYS.labelId, filters.labelId);

  return params;
}

export function useProjectTaskFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);

  const setFilters = useCallback(
    (next: ProjectTaskFilters | ((prev: ProjectTaskFilters) => ProjectTaskFilters)) => {
      const resolved = typeof next === 'function' ? next(parseFilters(searchParams)) : next;
      setSearchParams(filtersToParams(resolved), { replace: true });
    },
    [searchParams, setSearchParams],
  );

  const updateFilter = useCallback(
    <K extends keyof ProjectTaskFilters>(key: K, value: ProjectTaskFilters[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    [setFilters],
  );

  const clearFilters = useCallback(() => {
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  const toggleFilter = useCallback(
    <K extends 'status' | 'priority' | 'labelId'>(
      key: K,
      value: NonNullable<ProjectTaskFilters[K]>,
    ) => {
      setFilters((prev) => ({
        ...prev,
        [key]: prev[key] === value ? null : value,
      }));
    },
    [setFilters],
  );

  return { filters, setFilters, updateFilter, clearFilters, toggleFilter };
}
