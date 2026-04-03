export type TaskStatus = 'backlog' | 'todo' | 'in_progress' | 'in_review' | 'done' | 'cancelled';

export type TaskPriority = 'none' | 'low' | 'medium' | 'high' | 'urgent';

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  color?: string;
  ownerId: string;
  memberIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  labelIds: string[];
  assigneeId?: string;
  dueDate?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Label {
  id: string;
  projectId: string;
  name: string;
  color: string;
}

export interface Subtask {
  id: string;
  taskId: string;
  title: string;
  completed: boolean;
  order: number;
  createdAt: string;
}

export interface Comment {
  id: string;
  taskId: string;
  authorId: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityItem {
  id: string;
  projectId: string;
  taskId?: string;
  userId: string;
  type: 'task_created' | 'task_updated' | 'task_completed' | 'comment_added' | 'project_created';
  description: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'task_assigned' | 'task_due' | 'comment' | 'system';
  title: string;
  read: boolean;
  createdAt: string;
  metadata?: Record<string, unknown>;
}

export interface KanbanColumn {
  status: TaskStatus;
  tasks: Task[];
}

export interface CalendarEvent {
  taskId: string;
  title: string;
  dueDate: string;
  projectId: string;
  priority: TaskPriority;
}

export type CreateTaskDto = Pick<Task, 'projectId' | 'title'> &
  Partial<
    Pick<
      Task,
      'description' | 'status' | 'priority' | 'labelIds' | 'assigneeId' | 'dueDate' | 'order'
    >
  >;

export type UpdateTaskDto = Partial<Omit<Task, 'id' | 'projectId' | 'createdAt' | 'updatedAt'>>;

export type CreateProjectDto = Pick<Project, 'name'> &
  Partial<Pick<Project, 'description' | 'color'>>;

export type UpdateProjectDto = Partial<Omit<Project, 'id' | 'ownerId' | 'createdAt'>>;
