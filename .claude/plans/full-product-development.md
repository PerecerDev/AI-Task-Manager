# AI Task Manager — Full Product Development Plan

**Status:** Approved (client execution mode)  
**Date:** 2026-07-03  
**Objective:** Portfolio-grade SaaS product for Frontend Software Engineer (React/TypeScript)

---

## Phase 0 — Foundation

- [x] SSOT documentation (pre-existing)
- [ ] Git init + branch strategy
- [ ] Project setup (Vite, TS strict, tooling)
- [ ] Feature-based architecture scaffold
- [ ] CI/CD pipeline

## Phase 1 — Design System & Shell

- [ ] Design tokens (Tailwind CSS variables)
- [ ] Core UI primitives (Button, Input, Modal, etc.)
- [ ] App shell (sidebar, header, responsive)
- [ ] Dark mode (Zustand + system preference)
- [ ] React Router + lazy routes

## Phase 2 — Core Domain (P0)

- [ ] Domain types + Zod schemas
- [ ] Mock services + localStorage persistence
- [ ] Auth (mock login/logout)
- [ ] Dashboard
- [ ] Projects CRUD
- [ ] Tasks CRUD (list view)
- [ ] Priorities & status

## Phase 3 — Enhanced UX (P1)

- [ ] Kanban board + drag-and-drop
- [ ] Labels & tags
- [ ] Filters & search
- [ ] Command palette
- [ ] Calendar view
- [ ] Settings

## Phase 4 — Advanced (P2)

- [ ] Statistics
- [ ] Notifications
- [ ] Activity feed
- [ ] Comments
- [ ] Subtasks
- [ ] AI assistant features

## Branch Strategy

Each phase uses feature branches merged to main after review + tests.

---

## Non-Negotiables

- Conventional Commits
- No development on main
- WCAG 2.1 AA
- TanStack Query for async data
- Zustand for UI-only global state
- Mock API layer with real API interface
