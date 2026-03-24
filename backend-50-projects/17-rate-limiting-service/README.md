# Rate Limiting Service

**Tier:** Mid-Level (Project 17)

An API implementing three rate limiting algorithms: fixed window (counter per minute), sliding window log (precise but memory-heavy), token bucket (smooth, allows bursts). All stored in Redis for multi-instance support. Different limits per tier (anonymous: 10/min, authenticated: 100/min, premium: 1000/min). Standard headers (`X-RateLimit-Limit`, `-Remaining`, `-Reset`). Bypass key for internal services.

## Concepts

- Fixed window, sliding window, and token bucket algorithms (implement each from scratch)
- Redis atomic operations (MULTI/EXEC, Lua scripts) for race-free counting
- Rate limit headers and 429 status code
- Per-user, per-IP, per-endpoint rate limiting
- Distributed rate limiting (multiple app instances, one Redis)
