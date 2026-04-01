# AI Task Manager — Project Structure

Version: 2.0  
Status: Active

---

# Purpose

Defines repository layout, feature organization, naming conventions, and where code belongs.

---

# Core Principles

## Feature-Based Organization

Code is organized by **business domain** (tasks, projects, auth), not by technical layer at the top level.

## Co-Locate Related Code

Keep components, hooks, services, types, and tests close to the feature that owns them.

## Shared vs Feature-Specific

| Location                 | Belongs here                                    |
| ------------------------ | ----------------------------------------------- |
| `src/features/<name>/`   | Domain-specific UI and logic                    |
| `src/shared/components/` | Design system primitives (Button, Input, Modal) |
| `src/shared/hooks/`      | Generic hooks (useMediaQuery, useDebounce)      |
| `src/shared/lib/`        | Query client, API client, constants             |
| `src/app/`               | Router, providers, root layout                  |

## Clear Boundaries

Features must not import from sibling features' internals. Cross-feature needs go through `shared/` or public feature APIs (`features/tasks/index.ts`).

---

# Root Structure (Target)

```
ai-task-manager/
├── .claude/                 # Agent network, plans, reports
├── .github/workflows/       # CI
├── doc/                     # SSOT documentation
├── public/
├── src/
│   ├── app/
│   ├── features/
│   ├── shared/
│   ├── assets/
│   └── styles/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── eslint.config.js
└── README.md
```

---

# Feature Module Structure

```
src/features/tasks/
├── components/
│   ├── TaskList.tsx
│   ├── TaskCard.tsx
│   └── TaskForm.tsx
├── hooks/
│   └── useTaskFilters.ts
├── services/
│   └── taskService.ts
├── types/
│   └── task.types.ts
├── utils/
│   └── taskHelpers.ts
├── __tests__/
│   └── TaskList.test.tsx
└── index.ts               # Public exports only
```

---

# Naming Conventions

| Artifact   | Convention              | Example               |
| ---------- | ----------------------- | --------------------- |
| Components | PascalCase              | `TaskCard.tsx`        |
| Hooks      | camelCase, `use` prefix | `useTasks.ts`         |
| Services   | camelCase + Service     | `taskService.ts`      |
| Types file | kebab or dot types      | `task.types.ts`       |
| Utils      | camelCase               | `formatDueDate.ts`    |
| Tests      | same name + `.test.tsx` | `TaskCard.test.tsx`   |
| Routes     | kebab-case paths        | `/projects/:id/tasks` |

---

# Import Rules

1. Use path aliases (`@/features/...`, `@/shared/...`) — configure in `vite.config.ts` and `tsconfig`
2. Prefer named exports
3. Feature `index.ts` exports only public API
4. No deep imports into another feature's `components/` folder
5. Shared components must not import from features

---

# Where New Code Belongs

| Need                     | Location                                         |
| ------------------------ | ------------------------------------------------ |
| New task UI              | `features/tasks/components/`                     |
| Task API call            | `features/tasks/services/`                       |
| Reusable button variant  | `shared/components/ui/`                          |
| App-wide theme provider  | `app/providers/`                                 |
| Route definition         | `app/router/`                                    |
| Zod schema for task form | colocate in feature or `features/tasks/schemas/` |
| Mock data                | `features/<f>/mocks/` or `shared/mocks/`         |

---

# Design System Location

```
src/shared/components/ui/
├── Button/
├── Input/
├── Modal/
├── Dropdown/
└── ...
```

Each primitive: component + variants + optional test + export from barrel.

---

# State Location

| State type     | Location                                |
| -------------- | --------------------------------------- |
| Server data    | TanStack Query in hooks                 |
| Theme, sidebar | Zustand store in `shared/stores/`       |
| Form           | React Hook Form local to form component |

---

# Documentation in Code

- JSDoc for non-obvious public APIs only
- ADRs in `.claude/decisions/` for significant architecture choices
- No duplicate SSOT — link to `doc/` files in README and CLAUDE.md
