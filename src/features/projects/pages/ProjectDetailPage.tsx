import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Plus, Sparkles } from 'lucide-react';
import { Button, Spinner, EmptyState, Badge } from '@/shared/components/ui';
import { useProject } from '@/features/projects/hooks/useProjects';
import { useUpdateTask } from '@/features/tasks/hooks/useTasks';
import { TaskList } from '@/features/tasks/components/TaskCard';
import { useTaskPanelStore } from '@/features/tasks/stores/taskPanelStore';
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
  const updateTask = useUpdateTask();
  const { viewMode } = useProjectViewStore();
  const { isOpen: isAiOpen, open: openAi, close: closeAi } = useAiPanelStore();
  const { openCreate, openEdit } = useTaskPanelStore();

  const handleToggleComplete = (task: { id: string; status: string }) => {
    void updateTask.mutateAsync({
      id: task.id,
      dto: { status: task.status === 'done' ? 'todo' : 'done' },
    });
  };

  const handleTaskClick = (task: { id: string; projectId: string }) => {
    openEdit(task.id, task.projectId);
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
              openCreate(projectId);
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

      {isBoardView ? (
        <KanbanBoard projectId={projectId} tasks={tasks} onTaskClick={handleTaskClick} />
      ) : isCalendarView ? (
        <CalendarView
          tasks={tasks.filter((t) => t.status !== 'cancelled')}
          projectColor={project.color}
          onTaskClick={handleTaskClick}
        />
      ) : (
        <TaskList
          tasks={tasks}
          onToggleComplete={handleToggleComplete}
          onTaskClick={handleTaskClick}
          emptyMessage={emptyMessage}
        />
      )}
      <AiAssistantPanel project={project} tasks={allTasks} isOpen={isAiOpen} onClose={closeAi} />
    </div>
  );
}
