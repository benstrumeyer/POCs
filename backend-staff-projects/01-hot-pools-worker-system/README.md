# Hot Pools — Production-Grade Worker Pool

**Category:** Async workflows, reliability engineering

A service that runs jobs with priority queues and concurrency limits. Retries with exponential backoff and a dead letter queue. Per-tenant limits and quotas. Worker autoscaling simulation. API + dashboard (UI optional).

## What "done" looks like

- Design doc: goals, non-goals, API, data model, failure modes, rollout plan
- Auth, DB schema, background jobs, retries, observability, deployment
- Idempotent job submission (same idempotency key = same result)
- Per-tenant concurrency and rate quotas
- DLQ with manual retry/inspect endpoints
- Metrics: queue depth, processing latency, failure rate per tenant
- Load test showing behavior under backpressure

## Data model questions to answer

- How do you model job state transitions? (pending → running → completed/failed/dead)
- What's the schema for the DLQ? How do you link a dead job back to its original?
- How do you prevent two workers from picking up the same job? (row-level locking? advisory locks? optimistic concurrency?)
- How do you model per-tenant quotas? Separate table? Column on tenant? Redis counter?

## API design questions to answer

- What does the "submit job" endpoint look like? What's required vs optional?
- How do you expose job status? Polling endpoint? Webhook callback? SSE?
- What does the bulk submission endpoint look like? Partial success semantics?
- How do you design the admin/inspect endpoints for the DLQ?
