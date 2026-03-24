# Search Service for Notes/Docs

**Category:** Data modeling, read-heavy systems, indexing

Ingestion and indexing pipeline. Query API with ranking knobs. Backfill and reindex strategy.

## What "done" looks like

- Design doc: goals, non-goals, API, data model, failure modes, rollout plan
- Auth, DB schema, background jobs, retries, observability, deployment
- Ingestion pipeline: new/updated docs pushed into search index async
- Query API: full-text search with filters, facets, highlighting, pagination
- Ranking knobs: boost by recency, relevance, custom score
- Backfill job: reindex all documents from primary DB into search engine
- Zero-downtime reindex: build new index, swap alias, delete old

## Data model questions to answer

- What's the primary DB schema for documents? (id, title, body, tags, author, created_at, updated_at)
- What does the search index document look like? Same shape or denormalized differently?
- How do you handle the consistency gap between DB and search index?
- How do you model search filters? (tags, date ranges, authors — all indexable fields?)
- What metadata do you store about index state? (last indexed version, index health)

## API design questions to answer

- What does the search endpoint look like? `GET /search?q=...&tags=...&sort=...`?
- How do you paginate search results? Offset or cursor? (search engines have opinions here)
- What does the response shape look like? (hits, total, facets, highlights, took_ms)
- How do you expose the reindex/backfill operation? Admin endpoint? Background job trigger?
