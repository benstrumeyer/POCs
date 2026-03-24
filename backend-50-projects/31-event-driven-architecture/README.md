# Event-Driven Architecture with Domain Events

**Tier:** Senior (Project 31)

Refactor a monolithic order processing system into event-driven. Define typed domain events (`OrderPlaced`, `PaymentReceived`, `OrderShipped`). Local event dispatcher collects events during a request, dispatches after transaction commits. Event handlers as separate modules. Event store table persisting all events for debugging and replay.

## Concepts

- Domain events: past-tense, immutable facts about what happened
- Collect-and-dispatch: events fire only after transaction commit
- Event handler isolation: one handler failure doesn't affect others
- Event store for auditability and debugging
- Decoupling: new features subscribe to events without modifying producers
