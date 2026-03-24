# Git Workflows and CI Pipeline

**Tier:** Junior (Project 15)

Take any previous project and add: ESLint (flat config) + Prettier with TypeScript rules, Husky pre-commit hooks (lint + type-check), GitHub Actions CI (lint, type-check, unit tests, integration tests with DB service container, build). Conventional commits with format validation.

## Concepts

- ESLint + Prettier configuration for TypeScript
- Git hooks with Husky and lint-staged
- Conventional commits (`feat:`, `fix:`, `chore:`)
- GitHub Actions workflow YAML (jobs, steps, services, caching)
- CI pipeline design: fail fast (lint before tests), parallelize independent jobs
