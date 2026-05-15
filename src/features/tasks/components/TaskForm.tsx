import { useEffect, useState } from 'react';
import type { Label as LabelEntity, Task, TaskPriority, TaskStatus } from '@/shared/types';
import { Button, Input, Label, Select, Textarea } from '@/shared/components/ui';
import { TASK_PRIORITY_OPTIONS, TASK_STATUS_OPTIONS } from '../constants/taskOptions';

export interface TaskFormValues {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  assigneeId: string;
  labelIds: string[];
}

export function taskToFormValues(task: Task): TaskFormValues {
  return {
    title: task.title,
    description: task.description ?? '',
    status: task.status,
    priority: task.priority,
    dueDate: task.dueDate?.split('T')[0] ?? '',
    assigneeId: task.assigneeId ?? '',
    labelIds: [...task.labelIds],
  };
}

export const emptyTaskFormValues: TaskFormValues = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'none',
  dueDate: '',
  assigneeId: '',
  labelIds: [],
};

interface AssigneeOption {
  id: string;
  name: string;
}

interface TaskFormProps {
  initialValues: TaskFormValues;
  labels: LabelEntity[];
  assignees: AssigneeOption[];
  onSubmit: (values: TaskFormValues) => void | Promise<void>;
  onCancel: () => void;
  submitLabel: string;
  isSubmitting?: boolean;
}

export function TaskForm({
  initialValues,
  labels,
  assignees,
  onSubmit,
  onCancel,
  submitLabel,
  isSubmitting = false,
}: TaskFormProps) {
  const [values, setValues] = useState<TaskFormValues>(initialValues);

  useEffect(() => {
    setValues(initialValues);
  }, [initialValues]);

  const update = <K extends keyof TaskFormValues>(key: K, value: TaskFormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const toggleLabel = (labelId: string) => {
    setValues((prev) => ({
      ...prev,
      labelIds: prev.labelIds.includes(labelId)
        ? prev.labelIds.filter((id) => id !== labelId)
        : [...prev.labelIds, labelId],
    }));
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!values.title.trim()) return;
    void onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="task-title" required>
          Title
        </Label>
        <Input
          id="task-title"
          value={values.title}
          onChange={(e) => {
            update('title', e.target.value);
          }}
          placeholder="What needs to be done?"
          autoFocus
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="task-description">Description</Label>
        <Textarea
          id="task-description"
          value={values.description}
          onChange={(e) => {
            update('description', e.target.value);
          }}
          placeholder="Add details, context, or acceptance criteria..."
          rows={4}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="task-status">Status</Label>
          <Select
            id="task-status"
            value={values.status}
            onChange={(e) => {
              update('status', e.target.value as TaskStatus);
            }}
          >
            {TASK_STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="task-priority">Priority</Label>
          <Select
            id="task-priority"
            value={values.priority}
            onChange={(e) => {
              update('priority', e.target.value as TaskPriority);
            }}
          >
            {TASK_PRIORITY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="task-due-date">Due date</Label>
          <Input
            id="task-due-date"
            type="date"
            value={values.dueDate}
            onChange={(e) => {
              update('dueDate', e.target.value);
            }}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="task-assignee">Assignee</Label>
          <Select
            id="task-assignee"
            value={values.assigneeId}
            onChange={(e) => {
              update('assigneeId', e.target.value);
            }}
          >
            <option value="">Unassigned</option>
            {assignees.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {labels.length > 0 && (
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-foreground">Labels</legend>
          <div className="flex flex-wrap gap-2">
            {labels.map((label) => {
              const isSelected = values.labelIds.includes(label.id);
              return (
                <button
                  key={label.id}
                  type="button"
                  onClick={() => {
                    toggleLabel(label.id);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-border bg-surface text-muted-foreground hover:border-accent/40'
                  }`}
                  aria-pressed={isSelected}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: label.color }}
                    aria-hidden="true"
                  />
                  {label.name}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <div className="flex gap-2 pt-2">
        <Button type="submit" isLoading={isSubmitting} disabled={!values.title.trim()}>
          {submitLabel}
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
