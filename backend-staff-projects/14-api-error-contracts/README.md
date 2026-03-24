# API Error Contracts — Designing Errors That Don't Suck

**Category:** API design (focused practice)

Build an order management API where the primary focus is the error contract — not the happy path. Most APIs get errors wrong. This project forces you to get them right.

## What to build

A simple order API (create order, pay, ship, cancel, refund). The domain is intentionally simple so you can focus entirely on error design.

## The error scenarios to handle

### Client errors (4xx)
- Validation errors: missing fields, wrong types, out-of-range values
- Business rule violations: can't ship unpaid order, can't cancel shipped order
- Not found: order doesn't exist
- Conflict: order already in target state, idempotency key collision
- Authorization: user doesn't own this order
- Rate limited: too many requests

### Server errors (5xx)
- Dependency failure: payment provider down
- Timeout: payment provider slow
- Internal bug: unexpected null, unhandled state

## Design decisions to make

- Error response shape: `{ error: { type, title, status, detail, instance, errors[] } }` (RFC 7807?)
- Error codes: machine-readable strings (`ORDER_ALREADY_SHIPPED`) vs numeric codes vs URIs
- Validation errors: flat list vs nested by field? How do you express "field X is invalid because Y"?
- Retry guidance: which errors include `Retry-After`? Which should never be retried?
- Error documentation: how do you document every possible error per endpoint?
- Localization: error messages for humans vs codes for machines — who decides the message?

## What "done" looks like

- Every endpoint documents every possible error code and when it occurs
- Error responses are consistent across all endpoints
- Client can programmatically distinguish every error type without parsing message strings
- Error hierarchy in code: typed error classes that map to HTTP status + error code
- Integration tests for every error scenario (not just happy paths)
