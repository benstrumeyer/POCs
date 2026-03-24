# Environment Config and Secrets Management

**Tier:** Junior (Project 7)

A multi-environment config system for a payments API stub. Load from env vars with dotenv, validate all config at startup with Zod (fail fast if `DATABASE_URL` is missing). Support `.env.development`, `.env.test`, `.env.production`. Export a typed, frozen config object. `/health` endpoint that reports config status without leaking secrets.

## Concepts

- Environment variable loading and `.env` files per environment
- Config validation at startup (fail fast, not at first request)
- Typed config with Zod `z.object` + `parse(process.env)`
- Secret hygiene: never log secrets, never return them in API responses
- The 12-factor app config principle
