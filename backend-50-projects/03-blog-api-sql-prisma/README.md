# Blog API with SQL and Prisma

**Tier:** Junior (Project 3)

A blog API with Prisma + SQLite. Model posts, authors, and tags (1:N for author-posts, N:N for post-tags). Write migrations to create and evolve the schema (add a `publishedAt` nullable column in a second migration). Endpoints: posts with author included, posts by tag, author with post count.

## Concepts

- Prisma schema definition, `prisma migrate dev`, `prisma generate`
- SQL relationships: 1:N (author has many posts), N:N (posts-tags junction table)
- Eager loading with Prisma `include` and `select`
- Database migrations as version-controlled schema changes
- Seeding data with `prisma db seed`
