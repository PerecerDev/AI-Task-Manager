# AI Task Manager — Data Model

Version: 2.0  
Status: Active

---

# Purpose

Defines domain entities, TypeScript types, DTOs, relationships, and mock-data conventions.

This replaces a traditional database schema document: the app is **frontend-first** with mock persistence until a real API is approved.

Precedence: `CONSTITUTION.md` > `PRODUCT_REQUIREMENTS.md` > this document.

---

# Conventions

- All IDs: `string` (UUID format in mocks)
- Timestamps: ISO 8601 strings (`createdAt`, `updatedAt`)
- Enums: string unions in TypeScript, not numeric enums
- API DTOs mirror domain types unless mapping is required
- Single source of types per entity in feature or `shared/types/domain/`

---

# Core Entities

## User

```typescript
interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  createdAt: string;
}
```

## Project

```typescript
interface Project {
  id: string;
  name: string;
  description?: string;
  color?: string;
  ownerId: string;
  memberIds: string[];
  createdAt: string;
  updatedAt: string;
}
```

## Task

```typescript
type TaskStatus = 'backlog' | 'todo' | 'in_progress' | 'in_review' | 'done' | 'cancelled';
type TaskPriority = 'none' | 'low' | 'medium' | 'high' | 'urgent';

interface Task {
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
```

## Label

```typescript
interface Label {
  id: string;
  projectId: string;
  name: string;
  color: string;
}
```

## Notification (future)

```typescript
interface Notification {
  id: string;
  userId: string;
  type: 'task_assigned' | 'task_due' | 'comment' | 'system';
  title: string;
  read: boolean;
  createdAt: string;
  metadata?: Record<string, unknown>;
}
```

---

# Relationships

```
User 1 ── * Project (owner)
User * ── * Project (members)
Project 1 ── * Task
Project 1 ── * Label
Task * ── * Label (via labelIds)
Task * ── 0..1 User (assignee)
```

---

# Kanban View Model

Board columns map to `TaskStatus` values. Tasks grouped by status; `order` field for sort within column.

```typescript
interface KanbanColumn {
  status: TaskStatus;
  tasks: Task[];
}
```

---

# Calendar View Model

```typescript
interface CalendarEvent {
  taskId: string;
  title: string;
  dueDate: string;
  projectId: string;
  priority: TaskPriority;
}
```

---

# API DTO Conventions (Future)

| Operation   | Request                                     | Response |
| ----------- | ------------------------------------------- | -------- |
| List tasks  | `GET /projects/:id/tasks?status=&priority=` | `Task[]` |
| Create task | `CreateTaskDto`                             | `Task`   |
| Update task | `Partial<UpdateTaskDto>`                    | `Task`   |

Mock services implement the same method signatures as future HTTP clients.

---

# Mock Persistence

- Initial: in-memory + `localStorage` for demo persistence
- Keys namespaced: `atm_<entity>_<id>`
- Seed data in `shared/mocks/seed.ts`
- Reset utility for development

---

# Indexing / Query Patterns (Logical)

When querying mock collections:

- Tasks by `projectId`
- Tasks by `status`, `priority`, `assigneeId`, `labelIds`
- Full-text search on `title`, `description` (client-side initially)

---

# Validation (Zod)

Colocate schemas with features:

- `createTaskSchema`, `updateTaskSchema`
- Shared primitives in `shared/lib/validation/`

Schemas must stay aligned with types (use `z.infer` or satisfy checks).

---

# Migration Path

When backend is approved:

1. Replace mock service implementations
2. Keep types and DTOs stable
3. Add mapping layer only if API shape differs
4. Document breaking changes in ADR
