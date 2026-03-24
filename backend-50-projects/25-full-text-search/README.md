# Full-Text Search Integration

**Tier:** Mid-Level (Project 25)

A recipe search API backed by Postgres (storage) + Meilisearch (search). Sync data to Meilisearch on create/update. Full-text search with typo tolerance ("spagetti" -> "spaghetti"), faceted search (cuisine, cooking time, dietary tags), highlighting (matched terms in `<mark>`), search-as-you-type suggestions. Queue failed syncs for retry.

## Concepts

- Search engine as a read-optimized secondary store (not source of truth)
- Data synchronization between primary DB and search engine
- Full-text search: tokenization, typo tolerance, relevance scoring
- Faceted search and filtering
- Eventual consistency between DB and search index
