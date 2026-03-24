# 50 Backend Projects: Junior to Staff/Principal

Node.js + TypeScript. Ordered by real-world frequency. Each project is standalone.

---

## TIER 1: JUNIOR (Projects 1-15) — Daily-Use Patterns

---

### 1. Bookstore REST API

**Build:** A bookstore API with Express + TypeScript using in-memory storage. Full CRUD for books (title, author, genre, price, ISBN). Filtering by author, genre, and price range via query params. Consistent JSON envelope `{ data, error, meta }` and proper HTTP status codes (200, 201, 204, 400, 404).

**Concepts:**
- HTTP methods and REST resource design (nouns not verbs, plural resources)
- Status codes and when to use each (2xx, 4xx, 5xx)
- Query parameter parsing for filtering and sorting
- Express router organization and controller pattern
- TypeScript interfaces for request/response shapes

**Why it matters:** Every backend developer writes REST APIs daily; correct status codes and consistent response shapes prevent entire categories of frontend bugs.

---

### 2. User Registration with Input Validation

**Build:** A user registration and profile API where every input is validated with Zod. Schemas for registration (email format, password strength, username length), profile updates (`.partial()`), and query params. Field-level validation errors. Custom Zod refinement (e.g., "password cannot contain username").

**Concepts:**
- Zod schema definition, parsing, and error formatting
- Schema composition: `.extend()`, `.pick()`, `.partial()`, `.refine()`
- Validation middleware pattern (validate body, params, query separately)
- Error handling middleware with typed error classes
- Difference between validation errors (400) and server errors (500)

**Why it matters:** Unvalidated input is the root cause of most security vulnerabilities and data corruption; Zod is the de facto standard in TypeScript backends.

---

### 3. Blog API with SQL and Prisma

**Build:** A blog API with Prisma + SQLite. Model posts, authors, and tags (1:N for author-posts, N:N for post-tags). Write migrations to create and evolve the schema (add a `publishedAt` nullable column in a second migration). Endpoints: posts with author included, posts by tag, author with post count.

**Concepts:**
- Prisma schema definition, `prisma migrate dev`, `prisma generate`
- SQL relationships: 1:N (author has many posts), N:N (posts-tags junction table)
- Eager loading with Prisma `include` and `select`
- Database migrations as version-controlled schema changes
- Seeding data with `prisma db seed`

**Why it matters:** Relational data modeling and migrations are the foundation of every production backend; getting joins and relationships right prevents months of technical debt.

---

### 4. Pagination, Sorting, and Filtering Service

**Build:** A product catalog API (1000+ seeded products). Both offset-based pagination (`?page=3&limit=20`) and cursor-based pagination (`?cursor=abc123&limit=20`). Multi-field sorting (`?sort=price:asc,name:desc`) and composable filtering (`?minPrice=10&maxPrice=50&category=electronics`). Pagination metadata (total count, next cursor, has more).

**Concepts:**
- Offset vs cursor pagination trade-offs (offset: random access but drift; cursor: stable but forward-only)
- Building dynamic Prisma `where` and `orderBy` from query params
- Pagination metadata design (`{ items, total, nextCursor, hasMore }`)
- N+1 awareness: counting without fetching all rows
- Index design for sort/filter columns

**Why it matters:** Almost every list endpoint needs pagination; cursor-based is essential for feeds and infinite scroll, offset for page-number UIs.

---

### 5. Authentication System with JWT

**Build:** Auth API with register, login, logout, refresh, and "me" endpoints. bcrypt password hashing (cost factor 12). Short-lived access tokens (15min JWT) and long-lived refresh tokens (stored in DB). Refresh endpoint with token rotation. Auth middleware extracting and verifying JWT from Authorization header. Token revocation on logout.

**Concepts:**
- Password hashing with bcrypt (salts, cost factor, timing-safe comparison)
- JWT structure (header, payload, signature), signing, and verification
- Access token vs refresh token flow and why both exist
- Auth middleware pattern: extract token -> verify -> attach `req.user`
- Token revocation strategies (DB allowlist for refresh tokens)

**Why it matters:** Authentication is in every production app; misunderstanding JWT refresh flows or bcrypt rounds leads to security incidents.

---

### 6. Role-Based Access Control (RBAC)

**Build:** A CMS API (articles, comments) with RBAC. Roles: reader, author, editor, admin — each with specific permissions. Author can create/edit own articles, editor can edit any article, admin can manage users. Authorization middleware checking `req.user.role` against required permissions. Resource-level ownership checks.

**Concepts:**
- RBAC model: users, roles, permissions
- Authorization middleware pattern: `authorize('article:edit')`
- Ownership checks vs role checks (and combining both)
- Forbidden (403) vs Unauthorized (401) distinction
- Permission lookup performance (caching role-permission maps)

**Why it matters:** Every multi-user app needs authorization; getting RBAC wrong means users see or modify data they shouldn't — a compliance and legal liability.

---

### 7. Environment Config and Secrets Management

**Build:** A multi-environment config system for a payments API stub. Load from env vars with dotenv, validate all config at startup with Zod (fail fast if `DATABASE_URL` is missing). Support `.env.development`, `.env.test`, `.env.production`. Export a typed, frozen config object. `/health` endpoint that reports config status without leaking secrets.

**Concepts:**
- Environment variable loading and `.env` files per environment
- Config validation at startup (fail fast, not at first request)
- Typed config with Zod `z.object` + `parse(process.env)`
- Secret hygiene: never log secrets, never return them in API responses
- The 12-factor app config principle

**Why it matters:** Misconfigured environments are the #1 cause of production incidents at startups; validating config at boot prevents silent failures at 2 AM.

---

### 8. Structured Logging and Request Tracing

**Build:** An order processing API using Pino for structured JSON logging. Unique `requestId` (UUID) per request via middleware, propagated through all logs using `AsyncLocalStorage`. Log request start/end (method, path, status, duration), business events (order created, payment processed), and errors with stack traces. Write a log query script that filters by requestId, level, or time range.

**Concepts:**
- Structured logging vs `console.log` (JSON logs, machine-parseable)
- Pino logger setup with child loggers and serializers
- Request ID correlation with `AsyncLocalStorage`
- Log levels (trace, debug, info, warn, error, fatal) and when to use each
- Request duration timing middleware

**Why it matters:** When production breaks at 3 AM, structured logs with request IDs are the difference between a 5-minute fix and a 5-hour investigation.

---

### 9. Testing a REST API (Unit + Integration)

**Build:** A task management API, then a comprehensive test suite with Vitest. Unit tests for pure business logic (task state machine: todo -> in_progress -> done, no skipping). Integration tests with Supertest against a real test database. Mock external services (email notifications) with `vi.mock()`. Cover happy paths and error paths.

**Concepts:**
- Vitest setup for TypeScript, test scripts, watch mode
- Unit tests for business logic (no HTTP, no DB)
- Integration tests with Supertest (real HTTP, real DB)
- Test database setup/teardown (Prisma migrate on test DB, transaction rollback)
- Mocking external dependencies with `vi.mock` and `vi.fn`

**Why it matters:** Untested code is unshippable; knowing when to unit test vs integration test prevents both brittle suites and false confidence.

---

### 10. Error Handling Architecture

**Build:** A reservation system where many things go wrong (double booking, expired slots, user not found, payment failed). Typed error hierarchy: `AppError` base class -> `NotFoundError`, `ConflictError`, `ValidationError`, `ExternalServiceError`. Global error handler middleware that formats errors consistently, logs at the right level (4xx = warn, 5xx = error), never leaks stack traces in production. Async error wrapping for rejected promises.

**Concepts:**
- Custom error classes extending `Error` with typed properties
- Global Express error handling middleware (`(err, req, res, next)`)
- Operational errors (expected, handled) vs programmer errors (bugs, crash)
- Async/await error propagation without `try/catch` everywhere
- Error response format: `{ error: { code, message, details } }`

**Why it matters:** APIs without structured error handling return cryptic 500s to users and unstructured noise to logs, making debugging impossible.

---

### 11. Repository Pattern and Service Layer

**Build:** An e-commerce inventory API with clean layered architecture: routes -> controllers -> services -> repositories. Repository interfaces (`IProductRepository` with `findById`, `findMany`, `create`, `update`) implemented with Prisma. Services contain business logic ("cannot reduce stock below zero"). Controllers handle HTTP only. Tests swap Prisma repo for in-memory implementation.

**Concepts:**
- Repository pattern: abstracting data access behind an interface
- Service layer: business logic separate from HTTP and DB
- Dependency injection (manual constructor injection, no framework)
- Interface-driven design for testability
- Separation of concerns: controller never imports Prisma

**Why it matters:** Without layered architecture, business logic gets smeared across controllers and ORM calls, making the codebase untestable after 6 months.

---

### 12. MongoDB Document Modeling

**Build:** A survey/questionnaire API using MongoDB (Mongoose + TypeScript). Surveys with embedded question subdocuments (multiple choice, text, rating types). Responses as separate documents referencing surveys. Endpoints: create surveys, submit responses, get aggregated results (average rating, choice distribution).

**Concepts:**
- MongoDB document modeling: embedding vs referencing
- Mongoose schema definition with TypeScript
- Subdocuments and arrays in MongoDB
- MongoDB aggregation pipeline (`$group`, `$avg`, `$unwind`)
- When NoSQL makes sense vs when SQL is better

**Why it matters:** Many production systems use MongoDB for flexible-schema data; knowing when to embed vs reference prevents unbounded document growth or excessive queries.

---

### 13. Middleware Deep Dive

**Build:** An API gateway demonstrating the full middleware lifecycle. Implement: request ID injection, request logging, body parsing with size limits, CORS, authentication, authorization, rate counting (in-memory), response time header injection, error handling. Each middleware logs entry/exit to visualize execution order. One custom middleware that compresses responses over 1KB.

**Concepts:**
- Express middleware execution order and the `next()` chain
- Request-phase vs response-phase middleware (code before vs after `next()`)
- Middleware factories: functions that return middleware (`authorize('admin')`)
- Composition and ordering pitfalls (auth before handlers, error handler last)
- Third-party middleware integration (cors, helmet, compression)

**Why it matters:** Middleware is the backbone of every Express/Koa/Fastify app; misunderstanding execution order causes auth bypasses and silent error swallowing.

---

### 14. API Documentation with OpenAPI

**Build:** A recipe management API documented with OpenAPI 3.0 using `zod-to-openapi` to generate the spec from TypeScript types (single source of truth). Swagger UI at `/docs`. Document: path params, query params, request bodies, response schemas (success + each error type), auth requirements, example values. Generate a TypeScript client SDK from the spec.

**Concepts:**
- OpenAPI 3.0 specification structure (paths, schemas, components)
- Code-first API documentation (generate spec from code)
- Schema reuse with `$ref` and components
- Documenting authentication schemes in OpenAPI
- Client SDK generation from specs

**Why it matters:** Undocumented APIs create support burden; generated docs from code eliminate the drift that makes hand-written docs useless within weeks.

---

### 15. Git Workflows and CI Pipeline

**Build:** Take any previous project and add: ESLint (flat config) + Prettier with TypeScript rules, Husky pre-commit hooks (lint + type-check), GitHub Actions CI (lint, type-check, unit tests, integration tests with DB service container, build). Conventional commits with format validation.

**Concepts:**
- ESLint + Prettier configuration for TypeScript
- Git hooks with Husky and lint-staged
- Conventional commits (`feat:`, `fix:`, `chore:`)
- GitHub Actions workflow YAML (jobs, steps, services, caching)
- CI pipeline design: fail fast (lint before tests), parallelize independent jobs

**Why it matters:** CI that catches bugs before merge is the single highest-leverage investment a team can make.

---

## TIER 2: MID-LEVEL (Projects 16-30) — Weekly-Use Patterns

---

### 16. Redis Caching Layer

**Build:** A news article API backed by Postgres with a Redis caching layer. Cache-aside for individual articles (check cache -> miss -> DB -> populate), write-through for updates, TTL-based expiration (5min lists, 1hr articles). Cache invalidation on writes. `/cache/stats` showing hit/miss ratios. Cache warming script for top 100 articles.

**Concepts:**
- Redis GET/SET/DEL, TTL, key naming conventions (`article:{id}`, `list:articles:page:{n}`)
- Cache-aside vs write-through vs write-behind strategies
- Cache invalidation: single key, pattern-based, tag-based
- Cache stampede prevention (mutex/lock on miss)
- Measuring hit ratio and knowing when caching helps vs hurts

**Why it matters:** Redis caching is the first tool teams reach for when DB load becomes a problem; incorrect invalidation causes stale data bugs that are notoriously hard to reproduce.

---

### 17. Rate Limiting Service

**Build:** An API implementing three rate limiting algorithms: fixed window (counter per minute), sliding window log (precise but memory-heavy), token bucket (smooth, allows bursts). All stored in Redis for multi-instance support. Different limits per tier (anonymous: 10/min, authenticated: 100/min, premium: 1000/min). Standard headers (`X-RateLimit-Limit`, `-Remaining`, `-Reset`). Bypass key for internal services.

**Concepts:**
- Fixed window, sliding window, and token bucket algorithms (implement each from scratch)
- Redis atomic operations (MULTI/EXEC, Lua scripts) for race-free counting
- Rate limit headers and 429 status code
- Per-user, per-IP, per-endpoint rate limiting
- Distributed rate limiting (multiple app instances, one Redis)

**Why it matters:** Without rate limiting, a single abusive client can take down your entire API; distributed rate limiting is required the moment you run more than one instance.

---

### 18. Background Job Queue

**Build:** An email notification system with BullMQ + Redis. Welcome email on signup, delayed follow-up (24h), retries with exponential backoff for transient failures, priorities (password reset = high, marketing = low), dead letter queue for permanently failed jobs. Admin endpoint: queue depth, failed jobs, processing rate.

**Concepts:**
- BullMQ queue/worker/job lifecycle
- Job options: delay, attempts, backoff (exponential), priority
- Dead letter queues and manual retry of failed jobs
- Worker concurrency and connection pooling
- Separating API process from worker process (different entry points)

**Why it matters:** Any operation taking >200ms (emails, PDFs, image processing) must go to a background queue; without this, API response times degrade and timeout under load.

---

### 19. Database Transactions and Locking

**Build:** A movie ticket booking API where two users try to book the last seat simultaneously. Booking flow in a Prisma transaction (check availability + create booking atomically). Optimistic locking with version column (detect concurrent profile edits). Pessimistic locking with `SELECT FOR UPDATE`. Test script: 10 concurrent booking requests for the last seat — verify only one succeeds.

**Concepts:**
- ACID transactions and why they exist
- Prisma interactive transactions (`prisma.$transaction(async (tx) => { ... })`)
- Optimistic locking: version column, retry on conflict
- Pessimistic locking: `SELECT FOR UPDATE`, lock duration, deadlock risk
- Race condition testing with concurrent requests

**Why it matters:** Double-booking and double-charging are the most expensive bugs in production; transactions and locking are the only correct solution.

---

### 20. WebSockets and Server-Sent Events

**Build:** A live auction system. WebSockets (Socket.IO) for bidding — bidirectional: clients send bids, server broadcasts new highest bid. SSE for a public auction feed — unidirectional server push. Rooms (one per auction), JWT auth in WebSocket handshake, automatic reconnection with state sync (client receives missed bids on reconnect).

**Concepts:**
- WebSocket lifecycle: connection, message, disconnect, reconnection
- Socket.IO rooms and namespaces
- Server-Sent Events as simpler alternative for one-way streaming
- Authentication in WebSocket handshake (middleware)
- When to use WebSocket vs SSE vs polling (decision framework)

**Why it matters:** Real-time features are expected in modern apps; choosing WebSocket vs SSE incorrectly wastes bandwidth or adds unnecessary complexity.

---

### 21. File Upload and Streaming

**Build:** A document management API with S3-compatible storage (MinIO locally). Single upload (multer), multipart for large files (>100MB chunked), presigned URLs for direct-to-S3 client uploads (bypassing server). File type validation (magic bytes, not just extension). Streaming downloads (pipe S3 stream to response without buffering).

**Concepts:**
- Multer file upload handling with size and type limits
- S3 SDK: `putObject`, `getObject`, `getSignedUrl`
- Presigned URLs for direct client-to-S3 upload (reduces server load)
- Node.js streams for memory-efficient file handling
- Multipart upload for large files (chunk, upload parts, complete)

**Why it matters:** Naive upload implementations buffer entire files in memory and crash under load; presigned URLs and streaming are essential for user-generated content.

---

### 22. Webhook System

**Build:** A payment webhook system (both sides). **Sender:** on payment status change, dispatch webhook with HMAC-SHA256 signature, retry with exponential backoff (3 attempts), log all delivery attempts, allow manual re-delivery. **Receiver:** verify HMAC signature, process idempotently (eventId dedup), return 200 quickly and offload processing to a queue.

**Concepts:**
- Webhook design: event types, payload structure, HMAC signature generation/verification
- Retry with exponential backoff and jitter
- Idempotency: same event twice must be safe
- Webhook delivery logging and observability
- Security: signature verification prevents spoofed events

**Why it matters:** Webhooks are the standard integration pattern for payments/CI/third-party APIs; missing signature verification is a critical vulnerability, missing idempotency causes duplicate charges.

---

### 23. Idempotency and Retry Patterns

**Build:** A payment API where clients include an `Idempotency-Key` header. First request: process payment, store result keyed by idempotency key (Redis, 24h TTL). Duplicate requests: return stored result without re-processing. Handle race condition (two identical requests arrive simultaneously) with Redis lock. Retry-aware HTTP client with backoff + jitter — retries 5xx/network errors, never retries 4xx.

**Concepts:**
- Idempotency key pattern: key -> lock -> process -> store -> return
- Concurrent duplicate handling with distributed locks
- Exponential backoff with full jitter: `random(0, min(cap, base * 2^attempt))`
- Safe-to-retry vs unsafe-to-retry operations
- Client-side retry logic (axios interceptor)

**Why it matters:** Networks are unreliable; without idempotency keys, a client retrying a timed-out payment causes a double charge.

---

### 24. Pub/Sub Messaging and Event Bus

**Build:** An e-commerce order system where placing an order triggers: send confirmation email, update inventory, notify warehouse, update analytics. Build an in-process event bus (EventEmitter) first, then refactor to Redis Pub/Sub with separate subscriber processes. Subscribers are independent (email failure doesn't block inventory). Dead letter handler for failed events.

**Concepts:**
- Pub/sub pattern: decouple producers from consumers
- EventEmitter for in-process events (sync vs async listeners)
- Redis Pub/Sub for cross-process events
- Fan-out: one event, multiple independent consumers
- At-least-once delivery and why idempotent consumers matter

**Why it matters:** Tightly coupled side effects create cascading failures; pub/sub lets new features subscribe to existing events without modifying producers.

---

### 25. Full-Text Search Integration

**Build:** A recipe search API backed by Postgres (storage) + Meilisearch (search). Sync data to Meilisearch on create/update. Full-text search with typo tolerance ("spagetti" -> "spaghetti"), faceted search (cuisine, cooking time, dietary tags), highlighting (matched terms in `<mark>`), search-as-you-type suggestions. Queue failed syncs for retry.

**Concepts:**
- Search engine as a read-optimized secondary store (not source of truth)
- Data synchronization between primary DB and search engine
- Full-text search: tokenization, typo tolerance, relevance scoring
- Faceted search and filtering
- Eventual consistency between DB and search index

**Why it matters:** Users expect instant, typo-tolerant search; SQL `LIKE '%query%'` can't provide this, so every product with a search bar needs a search engine.

---

### 26. Docker and Container Orchestration

**Build:** Containerize a Node.js API with a multi-stage Dockerfile (stage 1: install deps + build TypeScript; stage 2: copy only compiled JS + production deps -> slim image). `docker-compose.yml` running API, Postgres, Redis, Meilisearch with networking, health checks, volumes, env vars. `.dockerignore`. Layer caching optimization (copy `package.json` before source).

**Concepts:**
- Multi-stage Docker builds for minimal production images
- Docker Compose for multi-service local development
- Layer caching optimization (dependency install before code copy)
- Health check configuration for containers
- Volume mounts, networking, environment variable management

**Why it matters:** Every production Node.js app runs in containers; a bad Dockerfile means 2GB images, 5-minute builds, and cache-busting on every change.

---

### 27. Health Checks and Graceful Shutdown

**Build:** An API with `/health/live` (process running), `/health/ready` (all deps reachable: DB, Redis), `/health/startup` (migration + cache warm complete). Graceful shutdown: on SIGTERM stop accepting connections, wait for in-flight requests (30s timeout), close DB pool, close Redis, flush logs, exit. Test by sending SIGTERM during active requests.

**Concepts:**
- Liveness vs readiness vs startup probes (Kubernetes concepts)
- Dependency health checking (DB ping, Redis ping)
- Graceful shutdown sequence: stop listening -> drain -> close pools -> exit
- Signal handling in Node.js (`process.on('SIGTERM', ...)`)
- Connection draining and timeout enforcement

**Why it matters:** Without graceful shutdown, every deployment kills in-flight requests; without readiness probes, load balancers route to instances that can't serve.

---

### 28. API Versioning and Breaking Changes

**Build:** An API for a mobile app with three versions (v1, v2, v3). URL-based versioning (`/api/v1/users`). v2 renames a field (`name` -> `firstName`/`lastName`), v3 removes a deprecated endpoint. Version-specific response transformers. `Sunset` header on deprecated versions. One shared internal service layer.

**Concepts:**
- Versioning strategies: URL path, header, query param (trade-offs)
- Response transformers: single internal model -> multiple API shapes
- Deprecation workflow: sunset header, warning logs, usage monitoring
- Shared business logic across versions (no duplication)
- Backward compatibility contracts

**Why it matters:** Once an API has external consumers, breaking changes cause outages; versioning must be decided early because retrofitting is painful.

---

### 29. Soft Deletes and Audit Trails

**Build:** A compliance-focused HR records API — no data ever physically deleted. Soft deletes with `deletedAt` column, Prisma middleware that auto-filters deleted records, `?includeDeleted=true` for admin. Audit trail: every mutation writes to `audit_log` table (userId, action, entityType, entityId, before JSON, after JSON, timestamp). Endpoint to view audit history of any record.

**Concepts:**
- Soft delete pattern: `deletedAt` column, global filter, restore
- Prisma middleware for automatic filtering
- Audit logging: before/after snapshots of every mutation
- JSONB columns for flexible state storage
- GDPR right to erasure vs audit trail retention tension

**Why it matters:** Regulated industries require audit trails for compliance; soft deletes prevent accidental data loss and enable "undo" workflows.

---

### 30. Security Hardening

**Build:** A deliberately vulnerable notes app, then systematically fix it. Fix: SQL injection (parameterized queries), XSS (sanitize HTML with DOMPurify, set Content-Type), CSRF (double-submit cookie), insecure headers. Add: helmet.js, proper CORS (specific origins, not `*`), Content-Security-Policy, brute-force protection on login (lockout after 5 failures), secure cookie flags (`httpOnly`, `secure`, `sameSite`).

**Concepts:**
- SQL injection via raw queries and parameterized query prevention
- XSS: stored, reflected, DOM-based; output encoding
- CSRF: why it exists, double-submit cookie, SameSite cookies
- Security headers: helmet.js, CSP, HSTS, X-Frame-Options
- CORS: what it protects against and correct configuration

**Why it matters:** SQL injection and XSS are still in the OWASP Top 10; a single incident can end a startup.

---

## TIER 3: SENIOR (Projects 31-42) — Architecture Patterns

---

### 31. Event-Driven Architecture with Domain Events

**Build:** Refactor a monolithic order processing system into event-driven. Define typed domain events (`OrderPlaced`, `PaymentReceived`, `OrderShipped`). Local event dispatcher collects events during a request, dispatches after transaction commits. Event handlers as separate modules. Event store table persisting all events for debugging and replay.

**Concepts:**
- Domain events: past-tense, immutable facts about what happened
- Collect-and-dispatch: events fire only after transaction commit
- Event handler isolation: one handler failure doesn't affect others
- Event store for auditability and debugging
- Decoupling: new features subscribe to events without modifying producers

**Why it matters:** Event-driven architecture keeps a growing codebase from becoming tangled cross-cutting calls; it's the prerequisite for CQRS, saga, and outbox patterns.

---

### 32. CQRS (Command Query Responsibility Segregation)

**Build:** An analytics dashboard backend. Writes (page views, clicks, signups) go to a normalized write model (Postgres). Reads (dashboard queries: "signups per day last 30 days") read from denormalized read model (materialized aggregate tables). Commands validate and write. Queries read pre-computed tables. A projector listens to domain events and updates the read model async.

**Concepts:**
- CQRS: separate models optimized for writes (normalized) and reads (denormalized)
- Command handlers: validate, execute business logic, emit events
- Query handlers: read from optimized projections, no business logic
- Projections: event handlers building read-optimized views
- Eventual consistency between write and read models

**Why it matters:** When read and write patterns diverge (dashboards, reporting, feeds), a single model for both becomes unmaintainable; CQRS lets each evolve independently.

---

### 33. Saga Pattern (Orchestration and Choreography)

**Build:** An order fulfillment flow spanning three services (all in one repo, separate processes): OrderService, PaymentService, InventoryService. Implement the same flow two ways: (1) **choreography** — each service emits events, next reacts; (2) **orchestration** — SagaOrchestrator coordinates steps. Compensating transactions: payment succeeds but inventory fails -> auto-refund. Log saga state machine transitions.

**Concepts:**
- Saga pattern for distributed transactions across services
- Choreography: decentralized, each service knows its role (simple but hard to trace)
- Orchestration: central coordinator (visible but single point)
- Compensating transactions: undo completed steps when a later step fails
- Saga state machine: pending -> payment_completed -> inventory_reserved -> fulfilled

**Why it matters:** Distributed transactions (2PC) don't scale; sagas maintain consistency across services, and getting compensation wrong means money lost.

---

### 34. Circuit Breakers and Resilience Patterns

**Build:** An API aggregator calling three unreliable external APIs (simulated with configurable failure rates). Implement: **circuit breaker** (closed -> open after 5 failures in 10s -> half-open after 30s), **bulkhead** (limit concurrent calls per API to 10, reject excess with 503), **timeout** (abort after 3s), **retry** with backoff (safe operations only). `/resilience/status` showing each circuit's state. Fallback strategies.

**Concepts:**
- Circuit breaker states: closed, open, half-open; threshold config
- Bulkhead: isolate failures so one bad dependency doesn't exhaust all connections
- Timeout: never wait forever for an external call
- Combining patterns: timeout -> retry -> circuit breaker (order matters)
- Fallback: cached response, default value, graceful degradation

**Why it matters:** When an external dependency goes down, your entire service goes down unless you have circuit breakers; cascading failure is behind most high-profile outages.

---

### 35. Distributed Locking with Redis

**Build:** A scheduled report generator where multiple instances run simultaneously but only one should generate each report. Redis lock: acquire (SET NX EX), release (Lua script checking owner before delete), auto-expiry (prevent deadlock if holder crashes), lock extension (for long operations). Redlock across multiple Redis instances. Test: 5 concurrent instances, verify mutual exclusion.

**Concepts:**
- Distributed locking: why in-memory mutexes don't work across processes
- Redis SET NX EX for atomic lock acquisition
- Lock ownership and safe release (Lua: check value then delete)
- Expiry trade-offs: too short = concurrent access, too long = blocked on crash
- Redlock algorithm for fault-tolerant locking

**Why it matters:** Shared resources across instances (report gen, cron, cache warming) need distributed locking; wrong implementation causes duplicate work or data corruption.

---

### 36. GraphQL API with DataLoader

**Build:** A social media API with Apollo Server + TypeScript. Users, posts, comments. Demonstrate the N+1 problem: fetching users' posts, then each post's comments = O(n*m) queries. Solve with DataLoader (batch + cache per request). Mutations with input validation, custom scalars (DateTime, URL), field-level auth (`email` only visible to the user themselves).

**Concepts:**
- GraphQL schema design: types, queries, mutations, resolvers
- N+1 problem in GraphQL (every field resolver can trigger a query)
- DataLoader: batching and per-request caching
- Field-level authorization in resolvers
- GraphQL vs REST trade-offs (when each is appropriate)

**Why it matters:** GraphQL is standard at companies with complex client needs; the N+1 problem is GraphQL's biggest footgun, DataLoader is the universal fix.

---

### 37. gRPC Service Communication

**Build:** Two services communicating via gRPC: UserService and NotificationService. `.proto` files with message types and service RPCs. Implement: unary RPC (get user by ID), server streaming (notification feed), client streaming (batch user imports). Generate TypeScript types from protos. Deadline propagation, gRPC error codes (NOT_FOUND, INVALID_ARGUMENT), metadata. Compare latency vs REST equivalent.

**Concepts:**
- Protocol Buffers: schema definition, code generation, binary serialization
- gRPC patterns: unary, server streaming, client streaming, bidirectional
- gRPC vs REST: when binary protocol and streaming justify the complexity
- Deadline propagation and cancellation
- Error handling in gRPC (status codes, error details)

**Why it matters:** gRPC is the standard for service-to-service communication in microservices; type-safe contracts and streaming make REST inadequate for high-throughput internal traffic.

---

### 38. Observability (Traces, Metrics, Logs)

**Build:** Instrument an order processing API with all three pillars. **Traces:** OpenTelemetry SDK generating distributed traces across HTTP handlers, DB calls, Redis calls; export to Jaeger. **Metrics:** Prometheus metrics at `/metrics` (request count by method/status, duration histogram, active connections gauge, `orders_placed_total`). **Logs:** Pino logs correlated with trace IDs. docker-compose running app + Jaeger + Prometheus + Grafana with pre-configured dashboard.

**Concepts:**
- OpenTelemetry: spans, traces, context propagation, auto-instrumentation
- Prometheus metrics types: counter, gauge, histogram, summary
- Structured logs correlated with trace IDs
- Grafana: visualize RED metrics (Rate, Errors, Duration)
- Observability triangle: logs (what happened), metrics (health), traces (request flow)

**Why it matters:** You can't improve what you can't measure; observability is how senior engineers diagnose production issues in minutes and detect problems before users report them.

---

### 39. Outbox Pattern for Reliable Event Publishing

**Build:** An order service where placing an order must save to DB AND publish `OrderPlaced` to Redis Pub/Sub. Demonstrate the **dual-write problem**: DB succeeds but publish fails (or vice versa) = inconsistency. Fix: **transactional outbox** — in the same DB transaction, write order AND outbox record. Separate poller reads unpublished outbox records, publishes, marks published. Consumer-side dedup. Outbox cleanup.

**Concepts:**
- Dual-write problem: DB + message broker can't be atomically consistent
- Transactional outbox: events in a DB table, same transaction as business data
- Outbox poller: separate process, at-least-once delivery
- Consumer-side deduplication (idempotent event processing)
- Outbox table design: `id`, `aggregateType`, `aggregateId`, `eventType`, `payload`, `publishedAt`

**Why it matters:** The dual-write problem is the most common source of data inconsistency in distributed systems; the outbox pattern is the proven solution.

---

### 40. Multi-Tenancy Architecture

**Build:** A SaaS project management API with three multi-tenancy strategies (all behind feature flags to compare). **Strategy 1:** shared schema + `tenantId` column + automatic filtering. **Strategy 2:** separate Postgres schemas per tenant. **Strategy 3:** separate databases per tenant. Tenant resolution from subdomain or JWT claim. Tenant-aware scoping middleware. Connection routing. Tenant provisioning endpoint.

**Concepts:**
- Multi-tenancy models and trade-offs (cost, isolation, complexity, migration)
- Tenant resolution (subdomain, header, JWT claim, API key)
- Row-level security via middleware (automatic `WHERE tenantId = ?`)
- Connection routing: picking the right DB/schema per tenant
- Tenant provisioning: creating schemas, running migrations, seeding

**Why it matters:** Every SaaS product is multi-tenant; choosing the wrong model early means costly migration later or unnecessary infrastructure costs.

---

### 41. Feature Flags and A/B Testing

**Build:** A feature flag service with management API and evaluation SDK. Flag types: **boolean** (on/off), **percentage rollout** (enable for 30% deterministically by userId hash), **user targeting** (specific userIds/emails), **JSON variants** (A/B test payloads). Real-time flag updates via SSE. Flag dependencies (B only active if A active). Audit log of changes. Middleware injecting flags into `req.flags`.

**Concepts:**
- Feature flag evaluation: rules engine with targeting, percentage, defaults
- Deterministic hashing for consistent rollout (same user = same variant)
- Real-time flag propagation without redeployment
- Gradual rollout: 1% -> 10% -> 50% -> 100% with monitoring
- Flag lifecycle: temporary (release toggle) vs permanent (ops toggle)

**Why it matters:** Feature flags decouple deployment from release; every company with 10+ engineers has them because they eliminate big-bang releases.

---

### 42. Contract Testing with Pact

**Build:** A consumer (frontend BFF) and provider (user service API) with Pact contract testing. Consumer defines: "GET /users/123 returns `{ id, name, email }`." Generate pact file from consumer tests. Provider verifies it satisfies all contracts. Provider states ("user 123 exists" -> seed data). Breaking change scenario: provider removes `email`, contract catches it. Pact Broker for sharing.

**Concepts:**
- Consumer-driven contract testing
- Pact workflow: consumer generates pact, provider verifies
- Provider states for preconditions
- Contract vs integration vs E2E testing (when each fits)
- Preventing breaking changes across service boundaries

**Why it matters:** In microservices, integration tests are slow and flaky; contracts catch interface mismatches independently before deploy.

---

## TIER 4: STAFF/PRINCIPAL (Projects 43-50) — Systems Internals

---

### 43. Consistent Hashing (Build a Distributed Cache)

**Build:** A distributed key-value cache from scratch (no Redis). Consistent hashing with virtual nodes: given N cache servers, route keys via hash ring. Node addition (only remaps K/N keys), node removal with redistribution, 150 virtual nodes per physical for uniform distribution, replication (store on primary + 2 successors). Test: even distribution and minimal remapping on changes. Compare with naive modulo hashing.

**Concepts:**
- Consistent hashing: hash ring, key -> clockwise nearest node
- Virtual nodes for uniform distribution (solving hotspots)
- Replication via successor nodes
- Why modulo hashing fails (adding a node remaps ~100% of keys vs ~1/N)
- Real-world: Redis Cluster, DynamoDB, Cassandra all use this

**Why it matters:** Consistent hashing is the foundation of every distributed data system; understanding it from scratch is the difference between "I use Redis Cluster" and "I can debug why keys remapped after a node failure."

---

### 44. Write-Ahead Log (Build a Durable Store)

**Build:** A key-value store that survives crashes using a write-ahead log. Every mutation (set, delete) appended to an append-only log file before modifying the in-memory hash map. On startup, replay the WAL to reconstruct state. Log compaction (periodically snapshot current state, truncate WAL). Benchmark: fsync-per-write vs fsync-per-100-writes throughput.

**Concepts:**
- Write-ahead logging: core durability mechanism of every database
- Append-only file I/O for crash safety (partial writes are detectable)
- State reconstruction from log replay
- Log compaction and snapshotting to bound log size
- fsync trade-offs: durability vs throughput (the fundamental storage trade-off)

**Why it matters:** Every database, message broker, and distributed system uses a WAL; understanding it explains why Postgres, Kafka, and etcd work the way they do.

---

### 45. Event Sourcing with Snapshots and Projections

**Build:** A banking account service using event sourcing. Store events (`AccountOpened`, `MoneyDeposited`, `MoneyWithdrawn`, `AccountFrozen`) instead of current balance. Reconstruct state by replaying events. Snapshots every 100 events. Projections: "current balances" and "transaction history" read tables. Temporal queries: "what was the balance at timestamp X?"

**Concepts:**
- Event sourcing: store events, derive state (opposite of CRUD)
- Event stream per aggregate (one per account)
- Snapshots for performance (skip replaying millions of events)
- Projections: building read models from event streams
- Temporal queries and natural audit capability
- Trade-offs: complexity, eventual consistency, storage growth

**Why it matters:** Event sourcing is the gold standard where auditability and temporal queries are critical (finance, healthcare, logistics); staff engineers must decide when the complexity is justified.

---

### 46. Stream Processing (Kafka-Style Consumer Groups)

**Build:** A simplified Kafka-like stream processing system. Topics storing ordered messages in partitions (files on disk). Producers publishing to partitions (round-robin or key-based routing). Consumer groups where each partition assigned to exactly one consumer. Consumer offsets (track read position). Rebalancing on consumer join/leave. Process clickstream events into real-time aggregates (clicks per page per minute).

**Concepts:**
- Partitioned log: ordered, append-only, partitioned for parallelism
- Consumer groups: each message processed by exactly one consumer per group
- Partition assignment and rebalancing on membership changes
- Consumer offsets and at-least-once processing
- Exactly-once: why it's hard (idempotent processing as pragmatic alternative)

**Why it matters:** Kafka is the backbone of data infrastructure at every large company; understanding partitions, consumer groups, and offsets from the inside enables debugging "why are messages out of order" or "why did we lose events."

---

### 47. Leader Election and Distributed Consensus

**Build:** A cluster of 3 Node.js processes electing a leader via Redis. Lease-based leadership (Redis key with TTL, must renew before expiry). Leader heartbeat (followers check liveness). Automatic failover (lease expires -> follower acquires). Fencing tokens (epoch number so stale leaders can't act). Also implement the Bully election algorithm (highest ID becomes leader).

**Concepts:**
- Leader election: why only one process should perform certain work
- Lease-based leadership with TTL and renewal
- Fencing tokens: preventing split-brain (two processes think they're leader)
- Distributed consensus: safety (at most one leader) and liveness (eventually one)
- CAP theorem applied: leader election during network partition

**Why it matters:** Leader election is required for singleton work (cron, cache warming, migrations) in multi-instance deployments; incorrect implementation causes split-brain data corruption.

---

### 48. Chaos Engineering

**Build:** A chaos engineering framework for a 3-service system communicating via HTTP and Redis. Fault injection via admin API: random latency (1-5s on 10% of requests), random 500s (5% of requests), dependency failure (Redis calls fail), network partition simulation (block traffic between services). Run a game day: enable each fault, observe graceful degradation vs cascade. Generate health report.

**Concepts:**
- Chaos engineering principles: inject failures to find weaknesses
- Fault injection patterns: latency, errors, dependency failure, partition
- Game day process: hypothesis -> inject -> observe -> analyze -> fix
- Measuring blast radius: which downstream systems affected
- Verifying resilience patterns actually work under failure

**Why it matters:** Resilience patterns are worthless if never tested; chaos engineering is how Netflix, Amazon, and Google verify systems survive the failures they were designed for.

---

### 49. Schema Evolution and Compatibility

**Build:** An event schema registry service. Event schemas in JSON Schema. Compatibility checkers: **backward** (new reads old: adding optional fields OK, removing not), **forward** (old reads new: removing fields OK, adding required not), **full** (both). Schema registration API rejects incompatible versions. Demo: publish v1 events, evolve to v2 (add optional field, v1 consumers still work), attempt incompatible change (rename required field) — registry rejects it.

**Concepts:**
- Schema evolution: backward, forward, and full compatibility rules
- Why breaking changes silently break downstream consumers
- JSON Schema validation and compatibility checking algorithms
- Schema registry as infrastructure (like Confluent Schema Registry)
- Versioning strategies for events

**Why it matters:** In event-driven systems, a breaking schema change by one team silently breaks every downstream consumer; a registry with compatibility enforcement is the only prevention at scale.

---

### 50. CRDTs and Multi-Region Conflict Resolution

**Build:** A collaborative to-do list that works offline and syncs across multiple simulated "regions" (separate Node.js processes with artificial network delay). Implement three CRDTs from scratch: **G-Counter** (grow-only counter for "tasks completed" per region, merge by max), **LWW-Register** (last-writer-wins for task title using hybrid logical clocks), **OR-Set** (observed-remove set for the task list: concurrent add + remove resolve correctly). Two regions edit offline, sync, converge to same state. Compare with naive last-write-wins to show data loss.

**Concepts:**
- CRDTs: data structures that merge deterministically without coordination
- G-Counter: per-replica counting with merge-by-max
- LWW-Register: conflict resolution via timestamps (and why clocks are hard)
- OR-Set: add/remove conflicts resolved via unique tags per addition
- Eventual consistency via mathematical properties (commutativity, associativity, idempotency)
- Multi-region: why strong consistency is impractical across regions

**Why it matters:** Multi-region and offline-capable systems can't use locks for every write; CRDTs are how Google Docs, Figma, and distributed databases achieve availability without sacrificing convergence — understanding them is the hallmark of a principal engineer.
