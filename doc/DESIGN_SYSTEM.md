# AI Task Manager — Design System

Version: 2.0  
Status: Active

---

# Purpose

Visual and UX source of truth: layout, typography, color, components, patterns, and anti-patterns.

Design references: **Linear**, **Notion**, **Vercel Dashboard**, **GitHub**, **Raycast** — clean, spacious, professional SaaS.

---

# Design Principles

1. **Clarity over decoration** — every pixel serves scanning and action
2. **Density with breathing room** — information-rich but not cramped
3. **Consistency** — same patterns for lists, forms, modals, empty states
4. **Keyboard-first power** — mouse optional for common actions
5. **Accessible by default** — contrast, focus, motion preferences

---

# Layout

- **App shell:** Sidebar (collapsible) + main content + optional detail panel
- **Max content width:** Contextual; lists full-width, forms max ~640px
- **Spacing scale:** 4px base (Tailwind default)
- **Grid:** 12-column on desktop; stack on mobile

---

# Typography

| Role           | Style                               |
| -------------- | ----------------------------------- |
| Font family    | Inter, system-ui, sans-serif        |
| Page title     | text-2xl / font-semibold            |
| Section title  | text-lg / font-medium               |
| Body           | text-sm / text-base                 |
| Meta / caption | text-xs, muted color                |
| Monospace      | Code, IDs, shortcuts — ui-monospace |

---

# Color System

Semantic tokens (light / dark):

| Token          | Usage                  |
| -------------- | ---------------------- |
| `background`   | Page background        |
| `surface`      | Cards, panels          |
| `border`       | Dividers, inputs       |
| `text-primary` | Headings, body         |
| `text-muted`   | Secondary text         |
| `accent`       | Primary actions, links |
| `destructive`  | Delete, errors         |
| `success`      | Completed states       |

Priority colors: none (neutral), low, medium, high, urgent — distinct but not garish.

Status colors: aligned with kanban columns; sufficient non-color cues (icons, labels).

**Contrast:** WCAG AA minimum 4.5:1 for body text.

---

# Components (Design System)

## Primitives

Button, IconButton, Input, Textarea, Select, Checkbox, Switch, Badge, Avatar, Tooltip, Dropdown, Modal, Sheet, Toast, Skeleton, Spinner, EmptyState, ErrorState

## Patterns

- **Task row:** checkbox, title, labels, priority, due date, assignee
- **Project card:** color dot, name, task count, progress
- **Command palette:** centered overlay, fuzzy search, keyboard nav
- **Filter bar:** chips + clear all

## Motion

- Subtle transitions (150–200ms)
- Respect `prefers-reduced-motion`
- No gratuitous animation on data-heavy lists

---

# Forms

- Labels always visible (no placeholder-only labels)
- Inline validation on blur/submit
- Error messages specific and actionable
- Primary action right-aligned in dialogs

---

# Dashboard UX

- At-a-glance: today's tasks, overdue, recent projects
- Quick add task from any screen
- Empty states guide first action

---

# Dark Mode

- Class-based toggle + system preference
- Surfaces elevate via border/background shift, not only inverted colors
- Test all components in both themes

---

# Responsive Rules

- Mobile: bottom nav or hamburger; single column
- Tablet: collapsible sidebar
- Desktop: full sidebar + multi-column kanban

Touch targets ≥ 44×44px on mobile.

---

# Anti-Patterns

- Gradients and glassmorphism for decoration
- More than one primary button per view
- Hidden actions with no keyboard path
- Infinite scroll without loading indicator
- Custom scrollbars that break accessibility
- Icon-only buttons without aria-label

---

# Review Checklist

- [ ] Works in light and dark
- [ ] Keyboard navigable
- [ ] Focus visible
- [ ] Empty and error states designed
- [ ] Mobile layout verified
- [ ] Uses design tokens, not hardcoded hex in features
