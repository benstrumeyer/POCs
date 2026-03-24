# API Versioning and Breaking Changes

**Tier:** Mid-Level (Project 28)

An API for a mobile app with three versions (v1, v2, v3). URL-based versioning (`/api/v1/users`). v2 renames a field (`name` -> `firstName`/`lastName`), v3 removes a deprecated endpoint. Version-specific response transformers. `Sunset` header on deprecated versions. One shared internal service layer.

## Concepts

- Versioning strategies: URL path, header, query param (trade-offs)
- Response transformers: single internal model -> multiple API shapes
- Deprecation workflow: sunset header, warning logs, usage monitoring
- Shared business logic across versions (no duplication)
- Backward compatibility contracts
