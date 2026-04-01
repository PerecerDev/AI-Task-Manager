# AI Task Manager — Development Workflow

Version: 2.0  
Status: Active

---

# Purpose

Defines how software is developed: lifecycle, standards, testing, PRs, and definition of done.

---

# Development Lifecycle

```
Request → BA Analysis → Plan Approval → Design Pipeline → Engineering Pipeline → QA → Delivery
```

No implementation without an approved plan in `.claude/plans/`.

---

# Implementation Order (Within a Feature)

1. Types and data model alignment (`DATA_MODEL.md`)
2. Service/mock API layer
3. TanStack Query hooks
4. Shared UI primitives (if new)
5. Feature components (all states)
6. Route integration
7. Tests (unit + component + critical integration)
8. Accessibility and responsive pass
9. Performance check
10. Documentation updates if patterns changed

---

# Coding Standards

## TypeScript

- `strict: true`
- Prefer `interface` for object shapes; `type` for unions/intersections
- No `any`; use `unknown` + narrowing
- Explicit return types on public APIs

## React

- Function components only
- One primary component per file
- Extract hooks when logic exceeds ~15 lines or is reused
- Keys on lists; no index keys for dynamic reorderable lists

## Styling

- Tailwind utility classes; extract patterns to components when repeated 3+ times
- Design tokens via Tailwind config (colors, spacing, typography)
- Dark mode: `class` strategy on `html` or root

## Forms

- React Hook Form + Zod resolver
- Accessible labels, errors linked with `aria-describedby`
- Disable submit during pending mutation

---

# Git Workflow

- Trunk-based: short-lived feature branches
- Conventional commits encouraged: `feat:`, `fix:`, `refactor:`, `test:`, `docs:`
- PR required for merge; CI must pass

---

# PR Standards

Every PR includes:

- Summary of change and link to plan
- Screenshots/video for UI changes (light + dark if applicable)
- Test coverage for new behavior
- No eslint/prettier violations
- Self-review checklist (a11y, responsive, states)

---

# Testing Philosophy

- Test behavior, not implementation details
- Prioritize: user flows, edge cases, regressions
- Mock services in tests, not fetch globally
- Coverage target: meaningful coverage on features, not 100% vanity

---

# Pre-Commit (Husky + lint-staged)

- ESLint on staged TS/TSX
- Prettier format
- Typecheck on CI (optional locally)

---

# AI-Assisted Development

- PM orchestrates via agent network (see `CLAUDE.md`)
- Agents read SSOT docs before acting
- Task reports in `.claude/reports/` for session memory
- Human approval for architecture, scope, and schema changes

---

# Definition of Done

A feature is done when:

- [ ] Acceptance criteria from plan met
- [ ] All UI states implemented (loading, empty, error, success)
- [ ] Responsive on mobile, tablet, desktop
- [ ] WCAG 2.1 AA checks passed (Design + a11y review)
- [ ] Tests written and passing
- [ ] No new lint/type errors
- [ ] Design Guardian + Engineering Guardian approved
- [ ] QA sign-off

---

# Local Development (When Code Exists)

```bash
npm install
npm run dev      # Vite dev server
npm run test     # Vitest
npm run lint
npm run build
```

Deploy preview via Vercel on PR.
