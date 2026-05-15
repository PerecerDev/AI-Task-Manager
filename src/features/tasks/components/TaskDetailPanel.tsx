import { useEffect, useMemo } from 'react';
import { X, Trash2 } from 'lucide-react';
import { cn } from '@/shared/utils';
import { Button, Spinner } from '@/shared/components/ui';
import { MOCK_USERS } from '@/shared/mocks';
import { useProject } from '@/features/projects/hooks/useProjects';
import { useProjectLabels } from '@/features/labels';
import { useCreateTask, useUpdateTask, useDeleteTask } from '../hooks/useTasks';
import { useTaskPanelStore } from '../stores/taskPanelStore';
import { TaskForm, emptyTaskFormValues, taskToFormValues, type TaskFormValues } from './TaskForm';
import { taskService } from '../services/taskService';
import { useQuery } from '@tanstack/react-query';
import { taskKeys } from '../hooks/useTasks';

function formValuesToDto(values: TaskFormValues) {
  return {
    title: values.title.trim(),
    description: values.description.trim() || undefined,
    status: values.status,
    priority: values.priority,
    dueDate: values.dueDate || undefined,
    assigneeId: values.assigneeId || undefined,
    labelIds: values.labelIds,
  };
}

export function TaskDetailPanel() {
  const { isOpen, mode, projectId, taskId, close } = useTaskPanelStore();
  const { data: project } = useProject(projectId ?? '');
  const { data: labels = [] } = useProjectLabels(projectId ?? '');
  const { data: task, isLoading: taskLoading } = useQuery({
    queryKey: taskKeys.detail(taskId ?? ''),
    queryFn: () => {
      if (!taskId) throw new Error('Task ID is required');
      return taskService.getById(taskId);
    },
    enabled: isOpen && mode === 'edit' && !!taskId,
  });

  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const assignees = useMemo(() => {
    if (!project) return [];
    return MOCK_USERS.filter((u) => project.memberIds.includes(u.id)).map((u) => ({
      id: u.id,
      name: u.name,
    }));
  }, [project]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, close]);

  if (!isOpen || !projectId) return null;

  const handleCreate = async (values: TaskFormValues) => {
    await createTask.mutateAsync({
      projectId,
      ...formValuesToDto(values),
    });
    close();
  };

  const handleUpdate = async (values: TaskFormValues) => {
    if (!taskId) return;
    await updateTask.mutateAsync({
      id: taskId,
      dto: formValuesToDto(values),
    });
    close();
  };

  const handleDelete = async () => {
    if (!taskId) return;
    await deleteTask.mutateAsync(taskId);
    close();
  };

  const isEdit = mode === 'edit';
  const isPending = createTask.isPending || updateTask.isPending || deleteTask.isPending;

  return (
    <>
      <div
        className="fixed inset-0 z-40 animate-fade-in bg-black/40"
        aria-hidden="true"
        onClick={close}
      />

      <aside
        className={cn(
          'fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-surface shadow-lg',
          'animate-slide-in',
        )}
        aria-label={isEdit ? 'Edit task' : 'Create task'}
        role="dialog"
        aria-modal="true"
      >
        <header className="flex items-center justify-between border-b border-border px-4 py-3">
          <div>
            <h2 className="text-sm font-semibold">{isEdit ? 'Edit Task' : 'New Task'}</h2>
            {project && <p className="text-xs text-muted-foreground">{project.name}</p>}
          </div>
          <Button variant="ghost" size="icon" onClick={close} aria-label="Close task panel">
            <X className="h-4 w-4" />
          </Button>
        </header>

        <div className="scrollbar-thin flex-1 overflow-y-auto p-4">
          {isEdit && taskLoading ? (
            <div className="flex justify-center py-12">
              <Spinner />
            </div>
          ) : isEdit && !task ? (
            <p className="py-8 text-center text-sm text-muted-foreground">Task not found.</p>
          ) : (
            <TaskForm
              key={isEdit ? task?.id : 'create'}
              initialValues={isEdit && task ? taskToFormValues(task) : emptyTaskFormValues}
              labels={labels}
              assignees={assignees}
              onSubmit={isEdit ? handleUpdate : handleCreate}
              onCancel={close}
              submitLabel={isEdit ? 'Save changes' : 'Create task'}
              isSubmitting={isPending}
            />
          )}
        </div>

        {isEdit && task && (
          <footer className="border-t border-border px-4 py-3">
            <Button
              variant="destructive"
              size="sm"
              onClick={() => void handleDelete()}
              isLoading={deleteTask.isPending}
            >
              <Trash2 className="h-4 w-4" />
              Delete task
            </Button>
          </footer>
        )}
      </aside>
    </>
  );
}
