import { useMemo } from 'react';
import type { Task } from '@/shared/types';
import {
  buildMonthGrid,
  groupTasksByDueDate,
  getTasksWithoutDueDate,
  WEEKDAY_LABELS,
  MAX_VISIBLE_TASKS_PER_DAY,
} from '../utils/calendarHelpers';
import { useCalendarNavigation } from '../hooks/useCalendarNavigation';
import { CalendarHeader } from './CalendarHeader';
import { CalendarDayCell } from './CalendarGrid';

interface CalendarViewProps {
  tasks: Task[];
  projectColor?: string;
  showProjectDot?: boolean;
  projectColors?: Record<string, string>;
  onTaskClick?: (task: Task) => void;
  showUnscheduled?: boolean;
}

export function CalendarView({
  tasks,
  projectColor,
  showProjectDot = false,
  projectColors,
  onTaskClick,
  showUnscheduled = true,
}: CalendarViewProps) {
  const { currentDate, goToPreviousMonth, goToNextMonth, goToToday } = useCalendarNavigation();

  const monthGrid = useMemo(() => buildMonthGrid(currentDate), [currentDate]);
  const tasksByDate = useMemo(() => groupTasksByDueDate(tasks), [tasks]);
  const unscheduled = useMemo(() => getTasksWithoutDueDate(tasks), [tasks]);

  const getProjectColor = (projectId: string) => projectColors?.[projectId];

  return (
    <div>
      <CalendarHeader
        currentDate={currentDate}
        onPrevious={goToPreviousMonth}
        onNext={goToNextMonth}
        onToday={goToToday}
      />

      <div
        className="overflow-hidden rounded-lg border border-border"
        role="grid"
        aria-label={`Calendar for ${currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}`}
      >
        {/* Weekday headers */}
        <div className="grid grid-cols-7 border-b border-border bg-muted/30" role="row">
          {WEEKDAY_LABELS.map((label) => (
            <div
              key={label}
              className="px-2 py-2 text-center text-xs font-medium text-muted-foreground"
              role="columnheader"
            >
              {label}
            </div>
          ))}
        </div>

        {/* Day cells */}
        <div className="grid grid-cols-7" role="rowgroup">
          {monthGrid.map((day) => (
            <CalendarDayCell
              key={day.dateKey}
              day={day}
              tasks={tasksByDate.get(day.dateKey) ?? []}
              maxVisible={MAX_VISIBLE_TASKS_PER_DAY}
              projectColor={projectColor}
              showProjectDot={showProjectDot}
              getProjectColor={getProjectColor}
              onTaskClick={onTaskClick}
            />
          ))}
        </div>
      </div>

      {showUnscheduled && unscheduled.length > 0 && (
        <section className="mt-6" aria-label="Unscheduled tasks">
          <h3 className="mb-2 text-sm font-medium text-muted-foreground">
            Unscheduled ({unscheduled.length})
          </h3>
          <ul className="space-y-1">
            {unscheduled.map((task) => (
              <li key={task.id}>
                <button
                  type="button"
                  onClick={() => onTaskClick?.(task)}
                  className="w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted"
                >
                  {task.title}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
