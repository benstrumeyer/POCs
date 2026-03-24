# Background Job Queue

**Tier:** Mid-Level (Project 18)

An email notification system with BullMQ + Redis. Welcome email on signup, delayed follow-up (24h), retries with exponential backoff for transient failures, priorities (password reset = high, marketing = low), dead letter queue for permanently failed jobs. Admin endpoint: queue depth, failed jobs, processing rate.

## Concepts

- BullMQ queue/worker/job lifecycle
- Job options: delay, attempts, backoff (exponential), priority
- Dead letter queues and manual retry of failed jobs
- Worker concurrency and connection pooling
- Separating API process from worker process (different entry points)
