# CQRS (Command Query Responsibility Segregation)

**Tier:** Senior (Project 32)

An analytics dashboard backend. Writes (page views, clicks, signups) go to a normalized write model (Postgres). Reads (dashboard queries: "signups per day last 30 days") read from denormalized read model (materialized aggregate tables). Commands validate and write. Queries read pre-computed tables. A projector listens to domain events and updates the read model async.

## Concepts

- CQRS: separate models optimized for writes (normalized) and reads (denormalized)
- Command handlers: validate, execute business logic, emit events
- Query handlers: read from optimized projections, no business logic
- Projections: event handlers building read-optimized views
- Eventual consistency between write and read models
