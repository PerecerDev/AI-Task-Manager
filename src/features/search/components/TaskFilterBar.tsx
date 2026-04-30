import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/shared/utils';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { Input } from '@/shared/components/ui';
import { useProjectLabels } from '@/features/labels/hooks/useLabels';
import { PRIORITY_FILTER_OPTIONS, STATUS_FILTER_OPTIONS } from '../constants/filterOptions';
import {
  countActiveFilters,
  hasActiveFilters,
  type ProjectTaskFilters,
} from '../types/taskFilter.types';
import { FilterChip } from './FilterChip';

interface TaskFilterBarProps {
  projectId: string;
  filters: ProjectTaskFilters;
  updateFilter: <K extends keyof ProjectTaskFilters>(key: K, value: ProjectTaskFilters[K]) => void;
  toggleFilter: <K extends 'status' | 'priority' | 'labelId'>(
    key: K,
    value: NonNullable<ProjectTaskFilters[K]>,
  ) => void;
  clearFilters: () => void;
  filteredCount: number;
  totalCount: number;
  className?: string;
}

export function TaskFilterBar({
  projectId,
  filters,
  updateFilter,
  toggleFilter,
  clearFilters,
  filteredCount,
  totalCount,
  className,
}: TaskFilterBarProps) {
  const { data: labels } = useProjectLabels(projectId);
  const [searchInput, setSearchInput] = useState(filters.search);
  const debouncedSearch = useDebounce(searchInput, 300);

  useEffect(() => {
    setSearchInput(filters.search);
  }, [filters.search]);

  useEffect(() => {
    if (debouncedSearch !== filters.search) {
      updateFilter('search', debouncedSearch);
    }
  }, [debouncedSearch, filters.search, updateFilter]);

  const activeCount = countActiveFilters(filters);

  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[200px] flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
            }}
            placeholder="Search tasks..."
            className="pl-9"
            aria-label="Search tasks"
          />
        </div>

        {hasActiveFilters(filters) && (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
            Clear all
          </button>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">Status</span>
          {STATUS_FILTER_OPTIONS.map(({ value, label }) => (
            <FilterChip
              key={value}
              label={label}
              active={filters.status === value}
              onClick={() => {
                toggleFilter('status', value);
              }}
              onRemove={
                filters.status === value
                  ? () => {
                      updateFilter('status', null);
                    }
                  : undefined
              }
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">Priority</span>
          {PRIORITY_FILTER_OPTIONS.map(({ value, label }) => (
            <FilterChip
              key={value}
              label={label}
              active={filters.priority === value}
              onClick={() => {
                toggleFilter('priority', value);
              }}
              onRemove={
                filters.priority === value
                  ? () => {
                      updateFilter('priority', null);
                    }
                  : undefined
              }
            />
          ))}
        </div>

        {labels && labels.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">Labels</span>
            {labels.map((label) => (
              <FilterChip
                key={label.id}
                label={label.name}
                color={label.color}
                active={filters.labelId === label.id}
                onClick={() => {
                  toggleFilter('labelId', label.id);
                }}
                onRemove={
                  filters.labelId === label.id
                    ? () => {
                        updateFilter('labelId', null);
                      }
                    : undefined
                }
              />
            ))}
          </div>
        )}
      </div>

      <p className="text-xs text-muted-foreground" aria-live="polite">
        {activeCount > 0 ? (
          <>
            Showing {filteredCount} of {totalCount} tasks
            {' · '}
            {activeCount} {activeCount === 1 ? 'filter' : 'filters'} active
          </>
        ) : (
          <>
            {totalCount} {totalCount === 1 ? 'task' : 'tasks'}
          </>
        )}
      </p>
    </div>
  );
}
