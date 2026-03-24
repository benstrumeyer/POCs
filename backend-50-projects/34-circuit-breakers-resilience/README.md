# Circuit Breakers and Resilience Patterns

**Tier:** Senior (Project 34)

An API aggregator calling three unreliable external APIs (simulated with configurable failure rates). Implement: **circuit breaker** (closed -> open after 5 failures in 10s -> half-open after 30s), **bulkhead** (limit concurrent calls per API to 10, reject excess with 503), **timeout** (abort after 3s), **retry** with backoff (safe operations only). `/resilience/status` showing each circuit's state. Fallback strategies.

## Concepts

- Circuit breaker states: closed, open, half-open; threshold config
- Bulkhead: isolate failures so one bad dependency doesn't exhaust all connections
- Timeout: never wait forever for an external call
- Combining patterns: timeout -> retry -> circuit breaker (order matters)
- Fallback: cached response, default value, graceful degradation
