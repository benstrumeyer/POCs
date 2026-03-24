# Structured Logging and Request Tracing

**Tier:** Junior (Project 8)

An order processing API using Pino for structured JSON logging. Unique `requestId` (UUID) per request via middleware, propagated through all logs using `AsyncLocalStorage`. Log request start/end (method, path, status, duration), business events (order created, payment processed), and errors with stack traces. Write a log query script that filters by requestId, level, or time range.

## Concepts

- Structured logging vs `console.log` (JSON logs, machine-parseable)
- Pino logger setup with child loggers and serializers
- Request ID correlation with `AsyncLocalStorage`
- Log levels (trace, debug, info, warn, error, fatal) and when to use each
- Request duration timing middleware
