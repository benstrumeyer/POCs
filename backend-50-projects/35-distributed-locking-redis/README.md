# Distributed Locking with Redis

**Tier:** Senior (Project 35)

A scheduled report generator where multiple instances run simultaneously but only one should generate each report. Redis lock: acquire (SET NX EX), release (Lua script checking owner before delete), auto-expiry (prevent deadlock if holder crashes), lock extension (for long operations). Redlock across multiple Redis instances. Test: 5 concurrent instances, verify mutual exclusion.

## Concepts

- Distributed locking: why in-memory mutexes don't work across processes
- Redis SET NX EX for atomic lock acquisition
- Lock ownership and safe release (Lua: check value then delete)
- Expiry trade-offs: too short = concurrent access, too long = blocked on crash
- Redlock algorithm for fault-tolerant locking
