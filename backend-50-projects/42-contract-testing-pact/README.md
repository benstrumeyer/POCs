# Contract Testing with Pact

**Tier:** Senior (Project 42)

A consumer (frontend BFF) and provider (user service API) with Pact contract testing. Consumer defines: "GET /users/123 returns `{ id, name, email }`." Generate pact file from consumer tests. Provider verifies it satisfies all contracts. Provider states ("user 123 exists" -> seed data). Breaking change scenario: provider removes `email`, contract catches it. Pact Broker for sharing.

## Concepts

- Consumer-driven contract testing
- Pact workflow: consumer generates pact, provider verifies
- Provider states for preconditions
- Contract vs integration vs E2E testing (when each fits)
- Preventing breaking changes across service boundaries
