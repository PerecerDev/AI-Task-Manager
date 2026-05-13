import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Plus, Sparkles } from 'lucide-react';
import { Button, Spinner, EmptyState, Badge } from '@/shared/components/ui';
import { useProject } from '@/features/projects/hooks/useProjects';
import { useCreateTask, useUpdateTask } from '@/features/tasks/hooks/useTasks';
import { TaskList } from '@/features/tasks/components/TaskCard';
import { KanbanBoard, ViewToggle, useProjectViewStore } from '@/features/kanban';
import { TaskFilterBar, useFilteredProjectTasks } from '@/features/search';
import { CalendarView } from '@/features/calendar';
import { AiAssistantPanel, useAiPanelStore } from '@/features/ai';

export function ProjectDetailPage() {
  const { projectId = '' } = useParams<{ projectId: string }>();
  const { data: project, isLoading: projectLoading } = useProject(projectId);
  const {
    filters,
    updateFilter,
    toggleFilter,
    clearFilters,
    tasks,
    allTasks,
    totalCount,
    filteredCount,
    isLoading: tasksLoading,
  } = useFilteredProjectTasks(projectId);
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const { viewMode } = useProjectViewStore();
  const { isOpen: isAiOpen, open: openAi, close: closeAi } = useAiPanelStore();
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  const handleCreateTask = async () => {
    if (!newTitle.trim()) return;
    await createTask.mutateAsync({
      projectId,
      title: newTitle.trim(),
    });
    setNewTitle('');
    setIsCreating(false);
  };

  const handleToggleComplete = (task: { id: string; status: string }) => {
    void updateTask.mutateAsync({
      id: task.id,
      dto: { status: task.status === 'done' ? 'todo' : 'done' },
    });
  };

  if (projectLoading || tasksLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="p-6">
        <EmptyState
          title="Project not found"
          description="This project may have been deleted."
          action={{
            label: 'Back to Projects',
            onClick: () => {
              window.location.assign('/projects');
            },
          }}
        />
      </div>
    );
  }

  const doneCount = allTasks.filter((t) => t.status === 'done').length;
  const isBoardView = viewMode === 'board';
  const isCalendarView = viewMode === 'calendar';
  const isWideView = isBoardView || isCalendarView;
  const emptyMessage =
    filteredCount === 0 && totalCount > 0
      ? 'No tasks match your filters. Try adjusting or clearing filters.'
      : 'No tasks in this project. Add one to get started.';

  return (
    <div className={isWideView ? 'p-6' : 'mx-auto max-w-4xl p-6'}>
      <Link
        to="/projects"
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Projects
      </Link>

      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div
            className="mt-1 h-4 w-4 shrink-0 rounded-full"
            style={{ backgroundColor: project.color ?? '#3B82F6' }}
          />
          <div>
            <h1 className="text-2xl font-semibold">{project.name}</h1>
            {project.description && (
              <p className="mt-1 text-sm text-muted-foreground">{project.description}</p>
            )}
            <div className="mt-2 flex gap-2">
              <Badge variant="outline">{totalCount} tasks</Badge>
              <Badge variant="success">{doneCount} completed</Badge>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            onClick={() => {
              openAi(projectId);
            }}
          >
            <Sparkles className="h-4 w-4" />
            AI
          </Button>
          <ViewToggle />
          <Button
            onClick={() => {
              setIsCreating(true);
            }}
          >
            <Plus className="h-4 w-4" />
            Add Task
          </Button>
        </div>
      </div>

      <TaskFilterBar
        projectId={projectId}
        filters={filters}
        updateFilter={updateFilter}
        toggleFilter={toggleFilter}
        clearFilters={clearFilters}
        filteredCount={filteredCount}
        totalCount={totalCount}
        className="mb-4"
      />

      {isCreating && (
        <div className="mb-4 flex gap-2 rounded-lg border border-border bg-surface p-4">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => {
              setNewTitle(e.target.value);
            }}
            placeholder="Task title"
            className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter') void handleCreateTask();
              if (e.key === 'Escape') setIsCreating(false);
            }}
          />
          <Button onClick={() => void handleCreateTask()} isLoading={createTask.isPending}>
            Add
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setIsCreating(false);
            }}
          >
            Cancel
          </Button>
        </div>
      )}

      {isBoardView ? (
        <KanbanBoard projectId={projectId} tasks={tasks} />
      ) : isCalendarView ? (
        <CalendarView
          tasks={tasks.filter((t) => t.status !== 'cancelled')}
          projectColor={project.color}
        />
      ) : (
        <TaskList
          tasks={tasks}
          onToggleComplete={handleToggleComplete}
          emptyMessage={emptyMessage}
        />
      )}
      <AiAssistantPanel project={project} tasks={allTasks} isOpen={isAiOpen} onClose={closeAi} />
    </div>
  );
}
