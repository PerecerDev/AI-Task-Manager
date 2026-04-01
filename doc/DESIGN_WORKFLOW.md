# AI Task Manager — Design Workflow

Version: 2.0  
Status: Active

---

# Purpose

Defines the design process, validation steps, decision rules, and design lifecycle.

Implements design pipeline in `.claude/design-team/DESIGN-TEAM.md`.

---

# Design Process

```
Research → Product scope → UX flows → Friction review → Cognitive review
  → Visual design → A11y review → Mobile review → Design system alignment → Guardian
```

Each step produces a structured deliverable: **Análisis, Problemas, Recomendaciones, Riesgos, Veredicto**.

---

# Phase Deliverables

| Phase     | Owner                       | Output                                |
| --------- | --------------------------- | ------------------------------------- |
| Research  | UX Researcher               | Personas, journeys, problem statement |
| Scope     | Product Designer            | Feature scope, simplified flows       |
| UX        | UX Designer                 | IA, wireframes, all states            |
| Friction  | Friction Hunter             | Blockers, unnecessary steps           |
| Cognitive | Cognitive Psychology Expert | Load reduction recommendations        |
| Visual    | UI Designer                 | Hi-fi specs, tokens usage             |
| A11y      | Accessibility Specialist    | WCAG audit, fixes                     |
| Mobile    | Mobile First Designer       | Touch, responsive approval            |
| System    | Design System Architect     | Component specs, tokens               |
| Final     | Design Guardian             | Approve / reject                      |

---

# UX Validation Rules

1. Every screen has wireframes for: default, loading, empty, error
2. Primary action obvious within 3 seconds (squint test)
3. Maximum 7±2 primary nav items
4. Destructive actions require confirmation
5. Command palette documented for power users

---

# Decision Rules

When two designs are valid, prefer:

1. Fewer clicks
2. Fewer concepts to learn
3. Existing design system component
4. Keyboard-accessible variant

Escalate to Design Guardian on unresolved trade-offs.

---

# Handoff to Engineering

UI Designer + Design System Architect provide:

- Component breakdown aligned with `PROJECT_STRUCTURE.md`
- Spacing, typography, color token references
- Interaction notes (hover, focus, disabled)
- Responsive breakpoints behavior

Senior Frontend Developer confirms feasibility before implementation starts.

---

# Design Quality Checklist

- [ ] Aligns with `CONSTITUTION.md` and `PRODUCT_REQUIREMENTS.md`
- [ ] All states specified
- [ ] Mobile First Designer approved
- [ ] Accessibility Specialist approved
- [ ] No Friction Hunter bloqueos graves
- [ ] Design Guardian APROBADO

---

# Definition of Done (Design)

Design phase complete when Design Guardian issues **APROBADO** or **APROBADO CON CAMBIOS** with all changes applied.
