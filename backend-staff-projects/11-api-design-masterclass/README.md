# API Design Masterclass — One Resource, Five Ways

**Category:** API design (focused practice)

Take a single domain (e.g., "project management with tasks") and build the API five different ways to internalize the trade-offs. This is pure API design practice — the goal is to feel the pain of each choice.

## The five iterations

### Iteration 1: Naive CRUD
Straight `/tasks` CRUD. No pagination, no filtering, no error contracts. Ship it, then list everything that's wrong.

### Iteration 2: Proper REST
Add: pagination (offset + cursor), filtering, sorting, partial responses (`?fields=id,title`), proper status codes, consistent error envelope `{ error: { code, message, details } }`, HATEOAS links.

### Iteration 3: Bulk & batch operations
Add: `POST /tasks/bulk` (create many), `PATCH /tasks/bulk` (update many), `DELETE /tasks/bulk` (delete many). Design partial success semantics — what happens when 3 of 5 succeed? What does the response look like?

### Iteration 4: Idempotency & concurrency
Add: `Idempotency-Key` header on mutations, `ETag`/`If-Match` for optimistic concurrency on updates, `If-None-Match` for conditional GETs (caching). Experience how these interact with bulk endpoints.

### Iteration 5: Versioning & deprecation
Add: `/v2/tasks` that renames a field and adds a new required field. Keep v1 working. Add `Sunset` header. Design the response transformer that maps internal model → v1 shape and internal model → v2 shape.

## What to write down after each iteration

- What broke when you added the next feature?
- What would you do differently if starting over?
- What's the "right" default you'd use on every future API?

## Data model stays simple on purpose

- tasks: id, title, description, status, priority, assignee_id, project_id, created_at, updated_at
- projects: id, name, owner_id
- users: id, name, email

The complexity is in the API layer, not the data layer. That's the point.
