# Database Transactions and Locking

**Tier:** Mid-Level (Project 19)

A movie ticket booking API where two users try to book the last seat simultaneously. Booking flow in a Prisma transaction (check availability + create booking atomically). Optimistic locking with version column (detect concurrent profile edits). Pessimistic locking with `SELECT FOR UPDATE`. Test script: 10 concurrent booking requests for the last seat — verify only one succeeds.

## Concepts

- ACID transactions and why they exist
- Prisma interactive transactions (`prisma.$transaction(async (tx) => { ... })`)
- Optimistic locking: version column, retry on conflict
- Pessimistic locking: `SELECT FOR UPDATE`, lock duration, deadlock risk
- Race condition testing with concurrent requests
