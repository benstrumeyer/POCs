# Webhook System

**Tier:** Mid-Level (Project 22)

A payment webhook system (both sides). **Sender:** on payment status change, dispatch webhook with HMAC-SHA256 signature, retry with exponential backoff (3 attempts), log all delivery attempts, allow manual re-delivery. **Receiver:** verify HMAC signature, process idempotently (eventId dedup), return 200 quickly and offload processing to a queue.

## Concepts

- Webhook design: event types, payload structure, HMAC signature generation/verification
- Retry with exponential backoff and jitter
- Idempotency: same event twice must be safe
- Webhook delivery logging and observability
- Security: signature verification prevents spoofed events
