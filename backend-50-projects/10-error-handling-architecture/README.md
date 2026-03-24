# Error Handling Architecture

**Tier:** Junior (Project 10)

A reservation system where many things go wrong (double booking, expired slots, user not found, payment failed). Typed error hierarchy: `AppError` base class -> `NotFoundError`, `ConflictError`, `ValidationError`, `ExternalServiceError`. Global error handler middleware that formats errors consistently, logs at the right level (4xx = warn, 5xx = error), never leaks stack traces in production. Async error wrapping for rejected promises.

## Concepts

- Custom error classes extending `Error` with typed properties
- Global Express error handling middleware (`(err, req, res, next)`)
- Operational errors (expected, handled) vs programmer errors (bugs, crash)
- Async/await error propagation without `try/catch` everywhere
- Error response format: `{ error: { code, message, details } }`
