# Feature Flags and A/B Testing

**Tier:** Senior (Project 41)

A feature flag service with management API and evaluation SDK. Flag types: **boolean** (on/off), **percentage rollout** (enable for 30% deterministically by userId hash), **user targeting** (specific userIds/emails), **JSON variants** (A/B test payloads). Real-time flag updates via SSE. Flag dependencies (B only active if A active). Audit log of changes. Middleware injecting flags into `req.flags`.

## Concepts

- Feature flag evaluation: rules engine with targeting, percentage, defaults
- Deterministic hashing for consistent rollout (same user = same variant)
- Real-time flag propagation without redeployment
- Gradual rollout: 1% -> 10% -> 50% -> 100% with monitoring
- Flag lifecycle: temporary (release toggle) vs permanent (ops toggle)
