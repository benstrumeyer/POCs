# Event Sourcing with Snapshots and Projections

**Tier:** Staff/Principal (Project 45)

A banking account service using event sourcing. Store events (`AccountOpened`, `MoneyDeposited`, `MoneyWithdrawn`, `AccountFrozen`) instead of current balance. Reconstruct state by replaying events. Snapshots every 100 events. Projections: "current balances" and "transaction history" read tables. Temporal queries: "what was the balance at timestamp X?"

## Concepts

- Event sourcing: store events, derive state (opposite of CRUD)
- Event stream per aggregate (one per account)
- Snapshots for performance (skip replaying millions of events)
- Projections: building read models from event streams
- Temporal queries and natural audit capability
- Trade-offs: complexity, eventual consistency, storage growth
