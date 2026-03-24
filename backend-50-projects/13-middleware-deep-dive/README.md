# Middleware Deep Dive

**Tier:** Junior (Project 13)

An API gateway demonstrating the full middleware lifecycle. Implement: request ID injection, request logging, body parsing with size limits, CORS, authentication, authorization, rate counting (in-memory), response time header injection, error handling. Each middleware logs entry/exit to visualize execution order. One custom middleware that compresses responses over 1KB.

## Concepts

- Express middleware execution order and the `next()` chain
- Request-phase vs response-phase middleware (code before vs after `next()`)
- Middleware factories: functions that return middleware (`authorize('admin')`)
- Composition and ordering pitfalls (auth before handlers, error handler last)
- Third-party middleware integration (cors, helmet, compression)
