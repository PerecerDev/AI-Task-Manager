# AI Task Manager — Constitution

## Single Source of Truth (SSOT)

Version: 2.0  
Status: Active  
Project: AI Task Manager

---

# Purpose

This document defines what AI Task Manager is, what it is not, and how decisions must be made across the project.

All agents, contributors, and documentation must treat this file as the primary source of truth.

If any task, proposal, feature, design, or technical decision conflicts with this document, **this document takes precedence**.

---

# Document Hierarchy

| Document                          | Role                                                                                          |
| --------------------------------- | --------------------------------------------------------------------------------------------- |
| **`CONSTITUTION.md`** (this file) | Product identity, philosophy, decision framework, and non-negotiable boundaries               |
| **`PRODUCT_REQUIREMENTS.md`**     | Features, scope, modules, flows, and functional requirements                                  |
| **`PRODUCT_WORKFLOW.md`**         | Idea-to-feature lifecycle, evaluation criteria, scope control, and approval rules             |
| **`TECH_ARCHITECTURE.md`**        | Stack, frontend architecture, API layer, state, security, and performance principles          |
| **`DEVELOPMENT_WORKFLOW.md`**     | Development lifecycle, coding standards, testing philosophy, PR standards, definition of done |
| **`PROJECT_STRUCTURE.md`**        | Repository layout, feature organization, naming conventions, and import rules                 |
| **`DATA_MODEL.md`**               | Domain entities, types, DTOs, relationships, and mock-data conventions                        |
| **`DESIGN_SYSTEM.md`**            | Visual and UX principles, layout, typography, color, components, and anti-patterns            |
| **`DESIGN_WORKFLOW.md`**          | Design process, UX validation, decision rules, and design lifecycle                           |
| **`BRAND_GUIDELINES.md`**         | Product voice, messaging, UX writing, and communication principles                            |
| **`AGENT_OPERATING_SYSTEM.md`**   | How AI agents contribute — rules, responsibilities, and behavior standards                    |

Use all documents together. For **what the product is** and **how to decide**, follow this constitution. For **what to build**, follow `PRODUCT_REQUIREMENTS.md`. For **how to build it**, follow `TECH_ARCHITECTURE.md`, `DEVELOPMENT_WORKFLOW.md`, and `PROJECT_STRUCTURE.md`.

---

# Mission

Build a professional-grade AI Task Manager web application that demonstrates advanced frontend engineering — clean architecture, modern UX, accessibility, performance, and maintainability.

---

# Vision

Become a portfolio reference project: a SaaS-quality productivity app that feels as polished as Linear, Notion, or the Vercel Dashboard — not a demo, but a real product experience.

---

# Core Belief

Great frontend work is invisible: fast, accessible, predictable, and pleasant to use every day.

Complexity belongs in architecture and abstractions — never in the user's workflow.

---

# What AI Task Manager Is

AI Task Manager is a **modern web productivity application** for managing projects, tasks, and workflows.

It is:

- A **React + TypeScript** SPA built with professional engineering practices
- A **portfolio showcase** for frontend expertise (architecture, UX, testing, performance)
- A **SaaS-quality interface** with dashboard, kanban, calendar, filters, command palette, and dark mode (evolving incrementally)
- An app designed to integrate **AI-assisted workflows** (agents, MCP, copilots) as a differentiator

The primary value proposition is **clarity and speed** in task management — with engineering quality as a first-class goal.

---

# What AI Task Manager Is Not

AI Task Manager is not:

- A no-code website builder
- A backend-first or full-stack demo (backend is mock/API-ready initially)
- A rush MVP with shortcuts that compromise code quality
- A visual-only prototype without tests, types, or architecture
- A clone of Jira complexity — power without bloat
- A "pretty UI" without accessibility, responsive design, or performance discipline

---

# Target User

**Primary:** Knowledge workers and developers who manage personal or team tasks and expect modern SaaS UX.

**Secondary (portfolio audience):** Hiring managers and senior engineers evaluating frontend craft — architecture, component design, testing, and polish.

Design and engineering decisions should serve **real daily use**, not gimmicks.

---

# Product Philosophy

## 1. Quality over speed of delivery

Prefer fewer features done well over many features done poorly.

## 2. Simplicity in the interface

Reduce steps, cognitive load, and visual noise. Inspired by Linear and Raycast — not enterprise clutter.

## 3. Architecture that scales

Feature-based structure, clear boundaries, reusable primitives. The codebase should remain pleasant to extend after dozens of features.

## 4. Type safety and testability

TypeScript strict mode, explicit contracts, tests for behavior that matters.

## 5. Accessibility by default

WCAG 2.1 AA is not optional. Keyboard navigation, focus management, and semantic HTML are part of "done."

## 6. Performance as UX

Perceived speed (skeleton states, optimistic updates, code splitting) is part of the product experience.

## 7. AI as augmentation

AI features assist planning, prioritization, and natural-language task operations — they do not replace clear UI or add opaque magic.

---

# Decision Framework

Before approving any feature, design, or implementation, answer:

1. Does it align with the mission and vision?
2. Does it improve task management clarity or speed?
3. Does it increase unnecessary complexity for users or maintainers?
4. Is it consistent with the tech stack and architecture?
5. Can it be built with reusable patterns already in the codebase?
6. Does it meet accessibility and responsive requirements?
7. Is it testable and type-safe?
8. Would this impress a senior frontend reviewer — for the right reasons?

**Reject** proposals that add scope without user value, duplicate existing patterns, or sacrifice quality for speed.

---

# Allowed vs Forbidden

## Allowed

- Feature-based folders and colocated code
- Mock auth and mock API layer until real backend is introduced
- Zustand for global UI state; TanStack Query for server/async state
- Command palette, keyboard shortcuts, dark mode
- Incremental delivery of modules (dashboard → tasks → kanban → calendar → …)
- AI integrations that respect user control and transparency

## Forbidden

- Implementing features outside approved plans
- Global state for data that belongs in TanStack Query
- Inline styles or one-off components when design-system primitives exist
- `any` in TypeScript without documented exception
- Shipping UI without loading, empty, and error states
- Skipping accessibility or mobile layout "for later"
- Backend/database work unless explicitly scoped and approved

---

# Non-Negotiable Engineering Standards

- React 18+ with TypeScript (strict)
- Vite, React Router, TanStack Query, Zustand, Tailwind CSS
- React Hook Form + Zod for forms
- Vitest + React Testing Library for tests
- ESLint, Prettier, Husky, lint-staged
- Deployment target: Vercel
- Clean Code, SOLID (where applicable to components/modules), DRY, KISS, composition over inheritance

---

# Authority

| Domain                              | Authority                                |
| ----------------------------------- | ---------------------------------------- |
| Product scope                       | Technical Product Owner + human client   |
| Design approval                     | Design Guardian (final gate)             |
| Engineering approval                | Engineering Guardian (final gate)        |
| Architecture                        | Software Architect (within constitution) |
| Critical scope/architecture changes | Human client explicit approval           |

---

# Success Criteria

The project succeeds when:

- The app feels like a real SaaS product (UX, polish, consistency)
- The codebase demonstrates scalable frontend architecture
- Tests, types, and documentation support confident change
- A senior engineer reviewing the repo recognizes professional discipline
- Features deliver value without architectural debt that blocks future work
