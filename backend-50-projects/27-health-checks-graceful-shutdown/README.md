# Health Checks and Graceful Shutdown

**Tier:** Mid-Level (Project 27)

An API with `/health/live` (process running), `/health/ready` (all deps reachable: DB, Redis), `/health/startup` (migration + cache warm complete). Graceful shutdown: on SIGTERM stop accepting connections, wait for in-flight requests (30s timeout), close DB pool, close Redis, flush logs, exit. Test by sending SIGTERM during active requests.

## Concepts

- Liveness vs readiness vs startup probes (Kubernetes concepts)
- Dependency health checking (DB ping, Redis ping)
- Graceful shutdown sequence: stop listening -> drain -> close pools -> exit
- Signal handling in Node.js (`process.on('SIGTERM', ...)`)
- Connection draining and timeout enforcement
