# Payments-ish Ledger Service (No Real Money)

**Category:** Data modeling, consistency, auditability

Double-entry ledger tables. Idempotent "post transaction" endpoint. Dispute/reversal flows. Strong auditability with append-only logs.

## What "done" looks like

- Design doc: goals, non-goals, API, data model, failure modes, rollout plan
- Auth, DB schema, background jobs, retries, observability, deployment
- Double-entry bookkeeping: every transaction is two rows (debit + credit) that sum to zero
- Idempotent transaction posting (same idempotency key = same ledger entries)
- Dispute flow: freeze funds, investigate, resolve (refund or release)
- Append-only audit log — no UPDATEs or DELETEs on ledger tables
- Balance queries that are fast despite append-only design (materialized balance view)

## Data model questions to answer

- What's the schema for a ledger entry? (account_id, amount, direction, transaction_id, created_at — what else?)
- How do you model accounts? (user wallet, merchant settlement, platform fees, escrow)
- How do you ensure debit + credit always balance? (DB constraint? Transaction? Both?)
- How do you model disputes? State machine? Separate table? What states exist?
- How do you compute current balance efficiently without scanning all entries? (Materialized view? Cached balance with version?)

## API design questions to answer

- What does "post transaction" look like? What's the minimum payload?
- How do you expose balance? Point-in-time balance vs current balance?
- What does the dispute API look like? Who can initiate? What transitions are allowed?
- How do you expose transaction history? Pagination strategy for append-only data?
