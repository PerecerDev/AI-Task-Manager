# ADR-002: AI Service Layer with Provider Abstraction

**Status:** Accepted  
**Date:** 2026-07-03

## Context

AI Task Manager requires AI-assisted workflows (subtask generation, priority suggestions, summaries) as a product differentiator, with a path to real LLM integration.

## Decision

Implement an **`aiService`** with typed request/response DTOs in `features/ai/`. The current **mock provider** uses rule-based logic with simulated latency. UI hooks consume the service interface only — never call LLMs directly.

Subtasks persist via **`subtaskService`** (localStorage) separate from main tasks.

## Consequences

- Swapping mock → Claude/OpenAI requires changing `aiService` implementation only
- All AI actions are testable without network calls
- Panel UI (`AiAssistantPanel`) works at project and global levels
- Future: add `AiProvider` interface and environment-based provider selection
