# Redis Caching Layer

**Tier:** Mid-Level (Project 16)

A news article API backed by Postgres with a Redis caching layer. Cache-aside for individual articles (check cache -> miss -> DB -> populate), write-through for updates, TTL-based expiration (5min lists, 1hr articles). Cache invalidation on writes. `/cache/stats` showing hit/miss ratios. Cache warming script for top 100 articles.

## Concepts

- Redis GET/SET/DEL, TTL, key naming conventions (`article:{id}`, `list:articles:page:{n}`)
- Cache-aside vs write-through vs write-behind strategies
- Cache invalidation: single key, pattern-based, tag-based
- Cache stampede prevention (mutex/lock on miss)
- Measuring hit ratio and knowing when caching helps vs hurts
