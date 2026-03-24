# URL Shortener, But With Real Constraints

**Category:** API design, caching, data modeling

Not a toy shortener. Custom domains, analytics, abuse prevention. Rate limiting and bot filtering. Hot key mitigation with cache + sharding strategy.

## What "done" looks like

- Design doc: goals, non-goals, API, data model, failure modes, rollout plan
- Auth, DB schema, background jobs, retries, observability, deployment
- Custom domain mapping (tenant → domain → short codes)
- Click analytics pipeline (don't block the redirect on analytics writes)
- Abuse prevention: blocklist, rate limiting per IP and per API key
- Hot key mitigation: what happens when one short URL gets 10M clicks/hour?
- Cache invalidation when a URL is updated or deactivated

## Data model questions to answer

- How do you generate short codes? Sequential? Random? Base62? What about collisions?
- How do you model the relationship between tenants, domains, and short URLs?
- Where do click events go? Same DB? Separate analytics store? Event stream?
- How do you model URL expiration? Soft delete or hard delete? What happens to the short code after?

## API design questions to answer

- What's the create endpoint? What validation do you do on the target URL?
- How does the redirect work? 301 vs 302 — what's the caching implication of each?
- How do you expose analytics? Real-time vs batched? What granularity?
- How does custom domain setup work from an API perspective?
