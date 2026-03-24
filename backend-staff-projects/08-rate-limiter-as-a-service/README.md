# Rate Limiter as a Service

**Category:** Distributed systems, API design, Redis

Token bucket and leaky bucket implementations. Redis-based distributed counters. Per-route and per-tenant policies.

## What "done" looks like

- Design doc: goals, non-goals, API, data model, failure modes, rollout plan
- Auth, DB schema, background jobs, retries, observability, deployment
- Two algorithms implemented: token bucket (bursty) and sliding window (smooth)
- Policy management API: create/update rate limit policies per tenant, per route
- Check endpoint: "can this request proceed?" — must be <1ms p99
- Redis-based: works across multiple app instances
- Graceful degradation: if Redis is down, fail open (allow) not closed (deny)
- Dashboard: current usage vs limits per tenant

## Data model questions to answer

- How do you model a rate limit policy? (tenant_id, route_pattern, algorithm, limit, window_ms)
- How do you model hierarchical limits? (global → tenant → route → user)
- What's stored in Redis vs Postgres? (counters in Redis, policy config in Postgres?)
- How do you handle policy changes? Immediate effect or next window?

## API design questions to answer

- What does the "check" endpoint look like? What does the caller send?
- What headers do you return? (X-RateLimit-Limit, -Remaining, -Reset, Retry-After)
- How does the policy management API work? CRUD on policies?
- How do you expose usage analytics? Per-tenant? Per-route? Time-series?
