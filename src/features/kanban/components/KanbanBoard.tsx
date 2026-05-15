import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import type { Task, TaskStatus } from '@/shared/types';
import { useMoveTask } from '@/features/tasks/hooks/useTasks';
import { KANBAN_STATUSES } from '../constants/kanbanColumns';
import { groupTasksByStatus } from '../utils/kanbanHelpers';
import { KanbanColumn } from './KanbanColumn';
import { KanbanCardContent } from './KanbanCard';

type ColumnItems = Record<TaskStatus, string[]>;

function buildColumnItems(tasks: Task[]): ColumnItems {
  const result = Object.fromEntries(KANBAN_STATUSES.map((s) => [s, [] as string[]])) as ColumnItems;
  for (const col of groupTasksByStatus(tasks)) {
    result[col.status] = col.tasks.map((t) => t.id);
  }
  return result;
}

function findContainer(items: ColumnItems, id: string): TaskStatus | null {
  if (id.startsWith('column-')) {
    return id.replace('column-', '') as TaskStatus;
  }
  for (const status of KANBAN_STATUSES) {
    if (items[status].includes(id)) return status;
  }
  return null;
}

interface KanbanBoardProps {
  projectId: string;
  tasks: Task[];
  onTaskClick?: (task: Task) => void;
}

export function KanbanBoard({ projectId, tasks, onTaskClick }: KanbanBoardProps) {
  const moveTask = useMoveTask(projectId);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [columnItems, setColumnItems] = useState<ColumnItems>(() => buildColumnItems(tasks));

  const taskMap = useMemo(() => new Map(tasks.map((t) => [t.id, t])), [tasks]);

  useEffect(() => {
    setColumnItems(buildColumnItems(tasks));
  }, [tasks]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const activeTask = activeId ? taskMap.get(activeId) : null;

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  }, []);

  const handleDragOver = useCallback(
    (event: DragOverEvent) => {
      const { active, over } = event;
      if (!over) return;

      const activeTaskId = active.id as string;
      const overId = over.id as string;

      const activeContainer = findContainer(columnItems, activeTaskId);
      const overContainer = findContainer(columnItems, overId);

      if (!activeContainer || !overContainer || activeContainer === overContainer) return;

      setColumnItems((prev) => {
        const activeItems = [...prev[activeContainer]];
        const overItems = [...prev[overContainer]];

        const activeIndex = activeItems.indexOf(activeTaskId);
        if (activeIndex === -1) return prev;

        activeItems.splice(activeIndex, 1);

        let overIndex: number;
        if (overId.startsWith('column-')) {
          overIndex = overItems.length;
        } else {
          overIndex = overItems.indexOf(overId);
          if (overIndex === -1) overIndex = overItems.length;
        }

        overItems.splice(overIndex, 0, activeTaskId);

        return {
          ...prev,
          [activeContainer]: activeItems,
          [overContainer]: overItems,
        };
      });
    },
    [columnItems],
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      setActiveId(null);

      if (!over) {
        setColumnItems(buildColumnItems(tasks));
        return;
      }

      const activeTaskId = active.id as string;
      const overId = over.id as string;

      const activeContainer = findContainer(columnItems, activeTaskId);
      const overContainer = findContainer(columnItems, overId);

      if (!activeContainer || !overContainer) return;

      const items = [...columnItems[overContainer]];
      const oldIndex = items.indexOf(activeTaskId);
      let newIndex = oldIndex;

      if (overId.startsWith('column-')) {
        newIndex = items.length - 1;
      } else if (activeContainer === overContainer) {
        newIndex = items.indexOf(overId);
      } else {
        newIndex = items.indexOf(activeTaskId);
      }

      if (oldIndex === -1 || newIndex === -1) return;

      if (activeContainer === overContainer && oldIndex !== newIndex) {
        items.splice(oldIndex, 1);
        items.splice(newIndex, 0, activeTaskId);
        setColumnItems((prev) => ({ ...prev, [overContainer]: items }));
      }

      const task = taskMap.get(activeTaskId);
      if (!task) return;

      if (task.status !== overContainer || task.order !== newIndex) {
        moveTask.mutate({ taskId: activeTaskId, toStatus: overContainer, toIndex: newIndex });
      }
    },
    [columnItems, moveTask, taskMap, tasks],
  );

  const handleDragCancel = useCallback(() => {
    setActiveId(null);
    setColumnItems(buildColumnItems(tasks));
  }, [tasks]);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="scrollbar-thin flex gap-4 overflow-x-auto pb-4" role="list">
        {KANBAN_STATUSES.map((status) => {
          const ids = columnItems[status];
          const columnTasks = ids
            .map((id) => taskMap.get(id))
            .filter((t): t is Task => t !== undefined);

          return (
            <KanbanColumn
              key={status}
              status={status}
              tasks={columnTasks}
              onTaskClick={onTaskClick}
            />
          );
        })}
      </div>

      <DragOverlay dropAnimation={{ duration: 200, easing: 'ease' }}>
        {activeTask ? <KanbanCardContent task={activeTask} isDragging /> : null}
      </DragOverlay>
    </DndContext>
  );
}
