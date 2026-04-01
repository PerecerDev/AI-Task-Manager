# Agent task reports

Session memory for AI Task Manager agents. One file per agent per task: `<agent-name>-task-report.json`.

## Report schema

```json
{
  "agent": "business-analyst",
  "task_id": "unique-slug-for-this-task",
  "completed_at": "ISO-8601 datetime",
  "status": "completed | blocked",
  "fact_case": {
    "context": "Why this task was requested",
    "findings": ["Key observations"],
    "assumptions": ["Assumptions made"],
    "constraints": ["Non-negotiable boundaries"]
  },
  "summary": "Short resume of what was done",
  "deliverables": ["Artifacts produced"],
  "decisions": ["Decisions taken or recommended"],
  "blockers": ["Open blockers, if any"],
  "review": null,
  "persisted_data": {
    "values": {}
  }
}
```

- `persisted_data.values` is free-form; carry forward anything later tasks must not lose (IDs, routes, acceptance criteria, open questions, etc.). Never store raw secrets or PII.
- For Senior ↔ Frontend Developer pair, the **Senior** owns the pair report and records review in `review`.
