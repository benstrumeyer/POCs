# Docker and Container Orchestration

**Tier:** Mid-Level (Project 26)

Containerize a Node.js API with a multi-stage Dockerfile (stage 1: install deps + build TypeScript; stage 2: copy only compiled JS + production deps -> slim image). `docker-compose.yml` running API, Postgres, Redis, Meilisearch with networking, health checks, volumes, env vars. `.dockerignore`. Layer caching optimization (copy `package.json` before source).

## Concepts

- Multi-stage Docker builds for minimal production images
- Docker Compose for multi-service local development
- Layer caching optimization (dependency install before code copy)
- Health check configuration for containers
- Volume mounts, networking, environment variable management
