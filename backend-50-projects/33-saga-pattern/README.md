# Saga Pattern (Orchestration and Choreography)

**Tier:** Senior (Project 33)

An order fulfillment flow spanning three services (all in one repo, separate processes): OrderService, PaymentService, InventoryService. Implement the same flow two ways: (1) **choreography** — each service emits events, next reacts; (2) **orchestration** — SagaOrchestrator coordinates steps. Compensating transactions: payment succeeds but inventory fails -> auto-refund. Log saga state machine transitions.

## Concepts

- Saga pattern for distributed transactions across services
- Choreography: decentralized, each service knows its role (simple but hard to trace)
- Orchestration: central coordinator (visible but single point)
- Compensating transactions: undo completed steps when a later step fails
- Saga state machine: pending -> payment_completed -> inventory_reserved -> fulfilled
