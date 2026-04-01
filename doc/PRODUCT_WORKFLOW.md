# AI Task Manager — Product Workflow

Version: 2.0  
Status: Active

---

# Purpose

Defines how ideas become features: lifecycle, evaluation, scope control, and approval rules.

---

# Idea-to-Feature Lifecycle

```
1. Intake (client request)
2. Business Analysis (BA)
3. Scoping (Technical Product Owner)
4. Technical Plan (Software Architect)
5. Client plan approval ← GATE
6. Design pipeline (10 steps)
7. Design Guardian approval ← GATE
8. Engineering pipeline (14 steps)
9. Engineering Guardian + QA ← GATE
10. Delivery to client
```

---

# Evaluation Criteria

Before adding a feature, score against:

| Criterion       | Question                                                  |
| --------------- | --------------------------------------------------------- |
| User value      | Does it help manage tasks faster or clearer?              |
| Portfolio value | Does it demonstrate frontend craft?                       |
| Complexity cost | Is the maintenance cost justified?                        |
| Consistency     | Does it fit existing patterns and design language?        |
| Scope           | Can it ship in the current slice without blocking others? |

Reject features that fail user value or add disproportionate complexity.

---

# Feature Types

| Type               | Example             | Approval                 |
| ------------------ | ------------------- | ------------------------ |
| **Core**           | Task CRUD, projects | TPO + plan               |
| **Enhancement**    | Command palette     | Plan + design review     |
| **Infrastructure** | CI, testing setup   | Architect + DevOps       |
| **Experimental**   | AI task parsing     | Explicit client approval |

---

# Scope Control

- One approved plan per feature slice
- No "while we're here" additions without BA re-analysis
- Defer P2 items unless client reprioritizes
- Refactors: via Refactoring Specialist or Staff Engineer recommendation, not drive-by

---

# Approval Rules

| Decision                | Who approves                            |
| ----------------------- | --------------------------------------- |
| New feature in scope    | Client + TPO                            |
| Design deliverable      | Design Guardian                         |
| Architecture change     | Software Architect + client if critical |
| Engineering deliverable | Engineering Guardian                    |
| Release                 | PM + QA                                 |

---

# Anti-Feature Rules

Do not add:

- Settings screens with no user need
- Dashboard widgets without data value
- Custom drag-and-drop library when established pattern exists
- Duplicate navigation patterns
- AI features that hide actions from the user

---

# Definition of Done (Product)

Feature is product-complete when:

- Solves the user story in the plan
- Documented in changelog or release notes if user-facing
- No open P0/P1 bugs
- Aligns with `PRODUCT_REQUIREMENTS.md` boundaries
