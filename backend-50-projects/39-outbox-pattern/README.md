# Outbox Pattern for Reliable Event Publishing

**Tier:** Senior (Project 39)

An order service where placing an order must save to DB AND publish `OrderPlaced` to Redis Pub/Sub. Demonstrate the **dual-write problem**: DB succeeds but publish fails (or vice versa) = inconsistency. Fix: **transactional outbox** — in the same DB transaction, write order AND outbox record. Separate poller reads unpublished outbox records, publishes, marks published. Consumer-side dedup. Outbox cleanup.

## Concepts

- Dual-write problem: DB + message broker can't be atomically consistent
- Transactional outbox: events in a DB table, same transaction as business data
- Outbox poller: separate process, at-least-once delivery
- Consumer-side deduplication (idempotent event processing)
- Outbox table design: `id`, `aggregateType`, `aggregateId`, `eventType`, `payload`, `publishedAt`
