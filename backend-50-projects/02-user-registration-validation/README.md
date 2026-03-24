# User Registration with Input Validation

**Tier:** Junior (Project 2)

A user registration and profile API where every input is validated with Zod. Schemas for registration (email format, password strength, username length), profile updates (`.partial()`), and query params. Field-level validation errors. Custom Zod refinement (e.g., "password cannot contain username").

## Concepts

- Zod schema definition, parsing, and error formatting
- Schema composition: `.extend()`, `.pick()`, `.partial()`, `.refine()`
- Validation middleware pattern (validate body, params, query separately)
- Error handling middleware with typed error classes
- Difference between validation errors (400) and server errors (500)
