# Notifications Platform

**Category:** Event-driven architecture, API design, multi-channel

Email/SMS/push abstraction. Preferences and quiet hours. Templates and rendering. Retry policies per channel.

## What "done" looks like

- Design doc: goals, non-goals, API, data model, failure modes, rollout plan
- Auth, DB schema, background jobs, retries, observability, deployment
- Channel abstraction: email, SMS, push — same API, different delivery backends
- User preferences: opt-in/out per channel, per notification type
- Quiet hours: suppress non-urgent notifications during configured windows
- Template system: Mustache/Handlebars-style with preview endpoint
- Per-channel retry policies (email: 3 retries over 1hr, SMS: 1 retry, push: fire-and-forget)
- Delivery status tracking: sent, delivered, bounced, failed

## Data model questions to answer

- How do you model notification types vs channels? (matrix: "order_shipped" × "email" + "push")
- How do you model user preferences? Per-type? Per-channel? Per-type-per-channel?
- How do you model templates? Versioned? Per-locale? How do you handle template variables?
- How do you model delivery attempts and status? Per-channel or unified?
- How do you model quiet hours across timezones?

## API design questions to answer

- What does "send notification" look like? Do callers specify channels or just the event type?
- How do you expose the preference management API? Who can modify preferences?
- What does the template management API look like? How do you preview a rendered template?
- How do you expose delivery status? Webhook callback? Polling? Both?
