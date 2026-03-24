# Testing a REST API (Unit + Integration)

**Tier:** Junior (Project 9)

A task management API, then a comprehensive test suite with Vitest. Unit tests for pure business logic (task state machine: todo -> in_progress -> done, no skipping). Integration tests with Supertest against a real test database. Mock external services (email notifications) with `vi.mock()`. Cover happy paths and error paths.

## Concepts

- Vitest setup for TypeScript, test scripts, watch mode
- Unit tests for business logic (no HTTP, no DB)
- Integration tests with Supertest (real HTTP, real DB)
- Test database setup/teardown (Prisma migrate on test DB, transaction rollback)
- Mocking external dependencies with `vi.mock` and `vi.fn`
