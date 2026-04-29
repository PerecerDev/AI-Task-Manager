import { delay } from '@/shared/lib';
import { applyTaskMove } from '../utils/taskOrder';
import type { Task, CreateTaskDto, UpdateTaskDto, TaskStatus } from '@/shared/types';

const STORAGE_KEY = 'atm_tasks';

function loadTasks(): Task[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  return JSON.parse(raw) as Task[];
}

function saveTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export interface TaskFilters {
  status?: TaskStatus;
  priority?: Task['priority'];
  assigneeId?: string;
  labelId?: string;
  search?: string;
}

export const taskService = {
  async getByProject(projectId: string, filters?: TaskFilters): Promise<Task[]> {
    await delay();
    let tasks = loadTasks()
      .filter((t) => t.projectId === projectId)
      .sort((a, b) => a.order - b.order);

    if (filters?.status) tasks = tasks.filter((t) => t.status === filters.status);
    if (filters?.priority) tasks = tasks.filter((t) => t.priority === filters.priority);
    if (filters?.assigneeId) tasks = tasks.filter((t) => t.assigneeId === filters.assigneeId);
    if (filters?.labelId) {
      const labelId = filters.labelId;
      tasks = tasks.filter((t) => t.labelIds.includes(labelId));
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      tasks = tasks.filter(
        (t) => t.title.toLowerCase().includes(q) || t.description?.toLowerCase().includes(q),
      );
    }

    return tasks;
  },

  async getAll(): Promise<Task[]> {
    await delay();
    return loadTasks();
  },

  async getById(id: string): Promise<Task | null> {
    await delay();
    return loadTasks().find((t) => t.id === id) ?? null;
  },

  async create(dto: CreateTaskDto): Promise<Task> {
    await delay();
    const tasks = loadTasks();
    const projectTasks = tasks.filter((t) => t.projectId === dto.projectId);
    const now = new Date().toISOString();
    const task: Task = {
      id: `task-${crypto.randomUUID()}`,
      projectId: dto.projectId,
      title: dto.title,
      description: dto.description,
      status: dto.status ?? 'todo',
      priority: dto.priority ?? 'none',
      labelIds: dto.labelIds ?? [],
      assigneeId: dto.assigneeId,
      dueDate: dto.dueDate,
      order: dto.order ?? projectTasks.length,
      createdAt: now,
      updatedAt: now,
    };
    tasks.push(task);
    saveTasks(tasks);
    return task;
  },

  async update(id: string, dto: UpdateTaskDto): Promise<Task> {
    await delay();
    const tasks = loadTasks();
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) throw new Error('Task not found');

    const updated: Task = {
      ...tasks[index],
      ...dto,
      updatedAt: new Date().toISOString(),
    };
    tasks[index] = updated;
    saveTasks(tasks);
    return updated;
  },

  async delete(id: string): Promise<void> {
    await delay();
    saveTasks(loadTasks().filter((t) => t.id !== id));
  },

  async moveTask(taskId: string, toStatus: TaskStatus, toIndex: number): Promise<Task> {
    await delay(150);
    const tasks = loadTasks();
    const moved = tasks.find((t) => t.id === taskId);
    if (!moved) throw new Error('Task not found');

    const updated = applyTaskMove(tasks, taskId, toStatus, toIndex);
    saveTasks(updated);

    const result = updated.find((t) => t.id === taskId);
    if (!result) throw new Error('Task not found after move');
    return result;
  },

  async getStats(projectId?: string) {
    await delay(100);
    const tasks = projectId ? loadTasks().filter((t) => t.projectId === projectId) : loadTasks();

    return {
      total: tasks.length,
      done: tasks.filter((t) => t.status === 'done').length,
      inProgress: tasks.filter((t) => t.status === 'in_progress').length,
      overdue: tasks.filter(
        (t) => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'done',
      ).length,
    };
  },
};
