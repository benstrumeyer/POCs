# Pagination, Sorting, and Filtering Service

**Tier:** Junior (Project 4)

A product catalog API (1000+ seeded products). Both offset-based pagination (`?page=3&limit=20`) and cursor-based pagination (`?cursor=abc123&limit=20`). Multi-field sorting (`?sort=price:asc,name:desc`) and composable filtering (`?minPrice=10&maxPrice=50&category=electronics`). Pagination metadata (total count, next cursor, has more).

## Concepts

- Offset vs cursor pagination trade-offs (offset: random access but drift; cursor: stable but forward-only)
- Building dynamic Prisma `where` and `orderBy` from query params
- Pagination metadata design (`{ items, total, nextCursor, hasMore }`)
- N+1 awareness: counting without fetching all rows
- Index design for sort/filter columns
