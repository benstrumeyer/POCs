# Repository Pattern and Service Layer

**Tier:** Junior (Project 11)

An e-commerce inventory API with clean layered architecture: routes -> controllers -> services -> repositories. Repository interfaces (`IProductRepository` with `findById`, `findMany`, `create`, `update`) implemented with Prisma. Services contain business logic ("cannot reduce stock below zero"). Controllers handle HTTP only. Tests swap Prisma repo for in-memory implementation.

## Concepts

- Repository pattern: abstracting data access behind an interface
- Service layer: business logic separate from HTTP and DB
- Dependency injection (manual constructor injection, no framework)
- Interface-driven design for testability
- Separation of concerns: controller never imports Prisma
