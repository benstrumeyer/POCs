# Idempotency and Retry Patterns

**Tier:** Mid-Level (Project 23)

A payment API where clients include an `Idempotency-Key` header. First request: process payment, store result keyed by idempotency key (Redis, 24h TTL). Duplicate requests: return stored result without re-processing. Handle race condition (two identical requests arrive simultaneously) with Redis lock. Retry-aware HTTP client with backoff + jitter — retries 5xx/network errors, never retries 4xx.

## Concepts

- Idempotency key pattern: key -> lock -> process -> store -> return
- Concurrent duplicate handling with distributed locks
- Exponential backoff with full jitter: `random(0, min(cap, base * 2^attempt))`
- Safe-to-retry vs unsafe-to-retry operations
- Client-side retry logic (axios interceptor)
