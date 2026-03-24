# Data Modeling Gym — 10 Schemas, 10 Trade-offs

**Category:** Data modeling (focused practice)

Build 10 small schemas (Prisma + Postgres), each designed to teach one specific modeling trade-off. No API layer — just the schema, seed data, and queries that prove you got it right (or wrong).

## The 10 exercises

### 1. One-to-many vs embedding
Model a blog with posts and comments. First with separate tables (normalized). Then try a JSONB `comments` array on posts. Write queries for both. When does each win?

### 2. Many-to-many with extra data
Users can "star" repositories (like GitHub). The star has a `starred_at` timestamp. Model the junction table. Now add "star categories" (like folders). How does the schema change?

### 3. Self-referential relationships
Model a comment thread with nested replies (Reddit-style). Adjacency list vs materialized path vs nested sets. Write "get full thread" and "get ancestors" queries for each.

### 4. Polymorphic associations
A `comments` table that can belong to posts, images, or videos. Three approaches: (a) separate FK columns, (b) `commentable_type` + `commentable_id`, (c) separate junction tables. Which has FK constraints? Which doesn't?

### 5. Soft deletes and their consequences
Add `deleted_at` to users. What happens to their posts? Their comments on other posts? Unique constraints on email — does the soft-deleted user block re-registration?

### 6. Enum vs lookup table
Model order status. As a Postgres ENUM? As a `statuses` lookup table? As a CHECK constraint? Add a new status to each — which requires a migration?

### 7. Temporal data (history tracking)
Model a product whose price changes over time. You need "current price" and "price at time of order." SCD Type 2 (effective_from/to) vs event log vs snapshot table.

### 8. Multi-tenancy at the data layer
Same `projects` table, three tenants. Row-level (`tenant_id` column + RLS), schema-level (one schema per tenant), database-level. Write the queries and show isolation.

### 9. Aggregate tables and materialized views
An analytics table with 10M click events. Write "clicks per page per day" as: (a) raw query, (b) materialized view, (c) pre-aggregated summary table. Benchmark each.

### 10. Modeling money
A wallet with deposits and withdrawals. Use `DECIMAL(19,4)` not `FLOAT`. Model the balance as derived (SUM of transactions) vs stored (updated on every transaction). Show the race condition in the stored approach.

## For each exercise, write down

- The schema (Prisma or raw SQL)
- Seed data (at least 20 rows)
- 3 queries that exercise the model
- The trade-off: when would you choose the other approach?
