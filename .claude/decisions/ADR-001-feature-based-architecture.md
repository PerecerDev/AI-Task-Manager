# ADR-001: Feature-Based Architecture

**Status:** Accepted  
**Date:** 2026-07-03

## Context

AI Task Manager requires a scalable frontend architecture suitable for a portfolio-grade SaaS application with multiple domain modules.

## Decision

Adopt **feature-based architecture** with colocated components, hooks, services, and types per domain module under `src/features/`.

Cross-cutting concerns live in `src/shared/` (design system, utilities, domain types). App bootstrap lives in `src/app/`.

## Consequences

- Features are self-contained and can evolve independently
- Clear import boundaries prevent circular dependencies
- Public APIs exported via feature `index.ts` files
- Mock services mirror future API interfaces for easy backend swap
