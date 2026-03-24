# Multi-Tenant Feature Flag Service

**Category:** Multi-tenancy, API design, caching

Flag evaluation SDK (simple). Targeting rules, percentage rollouts. Config caching and consistency tradeoffs.

## What "done" looks like

- Design doc: goals, non-goals, API, data model, failure modes, rollout plan
- Auth, DB schema, background jobs, retries, observability, deployment
- Management API: create/update/archive flags with targeting rules
- Evaluation endpoint: given user context, return all flag values
- Tenant isolation: each tenant sees only their flags
- Percentage rollout: deterministic by user ID hash (same user = same result)
- Caching: flag configs cached locally, invalidated via SSE/polling
- Audit log: who changed what flag, when, and what the before/after was

## Data model questions to answer

- How do you model a flag? (key, type, default_value, tenant_id, status)
- How do you model targeting rules? (JSON blob? Separate rules table? Rule DSL?)
- How do you model percentage rollouts? (percentage field on the flag? Separate?)
- How do you model flag dependencies? (flag B only active if flag A is on)
- What's the audit log schema? (who, what, when, before, after)

## API design questions to answer

- What does flag creation look like? What's the minimal payload?
- How does the evaluation endpoint work? Single flag or bulk? What context does the client send?
- How do you expose flag history/audit? Per-flag? Per-tenant? Pagination?
- How does the SDK get flag updates? Polling interval? SSE stream? Webhook?
