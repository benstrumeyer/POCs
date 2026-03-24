# Pub/Sub Messaging and Event Bus

**Tier:** Mid-Level (Project 24)

An e-commerce order system where placing an order triggers: send confirmation email, update inventory, notify warehouse, update analytics. Build an in-process event bus (EventEmitter) first, then refactor to Redis Pub/Sub with separate subscriber processes. Subscribers are independent (email failure doesn't block inventory). Dead letter handler for failed events.

## Concepts

- Pub/sub pattern: decouple producers from consumers
- EventEmitter for in-process events (sync vs async listeners)
- Redis Pub/Sub for cross-process events
- Fan-out: one event, multiple independent consumers
- At-least-once delivery and why idempotent consumers matter
