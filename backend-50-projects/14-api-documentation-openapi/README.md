# API Documentation with OpenAPI

**Tier:** Junior (Project 14)

A recipe management API documented with OpenAPI 3.0 using `zod-to-openapi` to generate the spec from TypeScript types (single source of truth). Swagger UI at `/docs`. Document: path params, query params, request bodies, response schemas (success + each error type), auth requirements, example values. Generate a TypeScript client SDK from the spec.

## Concepts

- OpenAPI 3.0 specification structure (paths, schemas, components)
- Code-first API documentation (generate spec from code)
- Schema reuse with `$ref` and components
- Documenting authentication schemes in OpenAPI
- Client SDK generation from specs
