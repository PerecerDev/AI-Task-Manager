# AI Task Manager Documentation

## What is AI Task Manager?

**Read [`CONSTITUTION.md`](./CONSTITUTION.md) first.** SSOT for product identity, philosophy, decision framework, and boundaries.

## Document Index

| Document                                                   | Purpose                                         |
| ---------------------------------------------------------- | ----------------------------------------------- |
| [`CONSTITUTION.md`](./CONSTITUTION.md)                     | Mission, vision, philosophy, decision framework |
| [`PRODUCT_REQUIREMENTS.md`](./PRODUCT_REQUIREMENTS.md)     | Features, modules, flows, MVP boundaries        |
| [`PRODUCT_WORKFLOW.md`](./PRODUCT_WORKFLOW.md)             | Idea-to-feature lifecycle and approvals         |
| [`TECH_ARCHITECTURE.md`](./TECH_ARCHITECTURE.md)           | Stack, architecture, data flow, performance     |
| [`DEVELOPMENT_WORKFLOW.md`](./DEVELOPMENT_WORKFLOW.md)     | Coding standards, testing, PRs, DoD             |
| [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md)           | Folder layout, naming, imports                  |
| [`DATA_MODEL.md`](./DATA_MODEL.md)                         | Entities, types, DTOs, mocks                    |
| [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md)                   | Visual system, components, anti-patterns        |
| [`DESIGN_WORKFLOW.md`](./DESIGN_WORKFLOW.md)               | Design process and handoff                      |
| [`BRAND_GUIDELINES.md`](./BRAND_GUIDELINES.md)             | Voice, terminology, UX writing                  |
| [`AGENT_OPERATING_SYSTEM.md`](./AGENT_OPERATING_SYSTEM.md) | Agent rules and behavior                        |

If documents conflict, **`CONSTITUTION.md` takes precedence**.

## Agent Network

| Resource                                                                                          | Purpose                         |
| ------------------------------------------------------------------------------------------------- | ------------------------------- |
| [`../CLAUDE.md`](../CLAUDE.md)                                                                    | Project Manager orchestration   |
| [`.claude/design-team/DESIGN-TEAM.md`](../.claude/design-team/DESIGN-TEAM.md)                     | Design pipeline (10 steps)      |
| [`.claude/engineering-team/ENGINEERING-TEAM.md`](../.claude/engineering-team/ENGINEERING-TEAM.md) | Engineering pipeline (14 steps) |
| [`.claude/agents/`](../.claude/agents/)                                                           | Agent role definitions          |
| [`.claude/plans/`](../.claude/plans/)                                                             | Approved feature plans          |
| [`.claude/decisions/`](../.claude/decisions/)                                                     | Architecture decision records   |

## Legacy Note

This project was adapted from the Cardilan agent network. Cardilan-specific documents (`CARDILAN_CONSTITUTION.md`, `DATABASE_SCHEMA.md`, etc.) are superseded by the files above.

Do not duplicate SSOT content elsewhere — link to these documents.
