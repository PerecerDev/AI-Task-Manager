# AI Task Manager — Product Requirements

Version: 2.0  
Status: Active

---

# Purpose

Defines **what** AI Task Manager builds: features, modules, flows, boundaries, and success criteria.

For **why** and **how to decide**, see `CONSTITUTION.md`. For **how to build**, see `TECH_ARCHITECTURE.md`.

---

# Product Summary

AI Task Manager is a web productivity application for managing projects, tasks, and workflows with a modern SaaS UX. It serves as a **professional portfolio project** demonstrating advanced frontend engineering.

---

# User Types

| User                   | Description                                                            |
| ---------------------- | ---------------------------------------------------------------------- |
| **Authenticated user** | Manages projects, tasks, labels, and preferences (mock auth initially) |
| **Guest (future)**     | Optional read-only or trial flows — post-MVP                           |

---

# Planned Modules (Architecture Scope)

These modules define the **target architecture**. They are **not** all implemented in phase 1. Each feature requires an approved plan before implementation.

| Module                  | Description                                        | Priority |
| ----------------------- | -------------------------------------------------- | -------- |
| **Auth**                | Login/logout (mock initially), session persistence | P0       |
| **Dashboard**           | Overview, recent activity, quick actions           | P0       |
| **Projects**            | CRUD projects, project settings                    | P0       |
| **Tasks**               | CRUD tasks, descriptions, due dates                | P0       |
| **Kanban**              | Board view, drag-and-drop columns                  | P1       |
| **Calendar**            | Task dates on calendar view                        | P1       |
| **Labels & Tags**       | Color labels, filtering                            | P1       |
| **Priorities & Status** | Task priority and workflow states                  | P0       |
| **Users**               | Assignees, avatars (mock data)                     | P1       |
| **Statistics**          | Charts, completion metrics                         | P2       |
| **Search**              | Global and scoped search                           | P1       |
| **Filters**             | Multi-criteria task filtering                      | P1       |
| **Command Palette**     | Keyboard-driven navigation and actions             | P1       |
| **Settings**            | Profile, theme, preferences                        | P1       |
| **Notifications**       | In-app notification center                         | P2       |
| **Dark Mode**           | System + manual theme toggle                       | P0       |
| **AI Assist**           | Natural-language task ops, suggestions (evolving)  | P2       |

---

# Core User Flows

## Flow 1 — Sign in (mock)

1. User lands on login page
2. Enters credentials (mock validation)
3. Redirected to dashboard
4. Session persisted in client storage

## Flow 2 — Manage tasks

1. User selects project
2. Views task list or kanban
3. Creates/edits/completes tasks
4. Applies labels, priority, status, due date
5. Changes reflect in UI with optimistic or cached updates

## Flow 3 — Navigate quickly

1. User opens command palette (keyboard shortcut)
2. Searches projects, tasks, or actions
3. Jumps to destination or executes action

## Flow 4 — Customize experience

1. User opens settings
2. Toggles dark/light theme
3. Preferences persist locally

---

# Functional Requirements (Cross-Cutting)

- **Responsive:** Mobile-first layouts; usable on phone, tablet, desktop
- **Accessible:** WCAG 2.1 AA; keyboard navigable; screen reader friendly
- **States:** Every view handles loading, empty, error, and success
- **Performance:** Code splitting by route/feature; lazy load heavy views
- **Type-safe:** Domain types aligned with `DATA_MODEL.md`

---

# Explicitly In Scope

- Frontend SPA with mock API / services layer
- Feature-based architecture
- Reusable component library (design system)
- Unit and integration tests for critical paths
- CI via GitHub Actions; deploy via Vercel
- AI agent workflow for development (this repository's agent network)

---

# Explicitly Out of Scope (Unless Approved)

- Real backend, database, or auth provider
- Multi-tenant billing or payments
- Real-time collaboration (WebSockets)
- Mobile native apps
- Email/push notifications infrastructure
- Import/export from Jira/Asana (future consideration)

---

# MVP Definition (First Delivery Slice)

When implementation begins, the first approved slice is expected to include:

1. App shell (layout, routing, theme)
2. Mock auth + protected routes
3. Dashboard (basic)
4. Projects list + detail
5. Tasks list + create/edit/complete
6. Priorities, statuses, labels (basic)
7. Dark mode
8. Foundational design system components

Kanban, calendar, command palette, stats, and AI features follow in subsequent planned slices.

---

# Success Metrics (Product)

- Task create-to-complete flow in ≤ 3 clicks from dashboard
- Lighthouse accessibility score ≥ 90 on key pages
- No critical UX blockers on mobile viewport
- Portfolio reviewer can navigate codebase and tests without confusion
