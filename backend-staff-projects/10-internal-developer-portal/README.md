# "Infra-Lite" Internal Developer Portal API

**Category:** API design, data modeling, staff+ force multiplier

Service catalog CRUD. Ownership, on-call links, runbooks. Scorecards: SLO presence, alerts, dashboards.

## What "done" looks like

- Design doc: goals, non-goals, API, data model, failure modes, rollout plan
- Auth, DB schema, background jobs, retries, observability, deployment
- Service catalog: register services with metadata (team, language, repo, tier)
- Ownership model: teams own services, people belong to teams, on-call rotations linked
- Runbook linking: each service can have runbook URLs attached
- Scorecards: automated checks (has SLO? has alerts? has dashboard? has runbook?)
- Dependency graph: services declare what they depend on
- Search and filter across the catalog

## Data model questions to answer

- How do you model a service? (name, description, repo_url, tier, language, team_id)
- How do you model team ownership? (team has many members, service has one owning team — or many?)
- How do you model the dependency graph? (service_a depends_on service_b — separate junction table?)
- How do you model scorecards? (per-service, per-check, score, last_evaluated_at)
- How do you model runbooks and on-call links? (URLs? Structured references?)

## API design questions to answer

- What does service registration look like? What's required vs optional?
- How do you query the dependency graph? "What depends on service X?" and "What does service X depend on?"
- How do you expose scorecards? Per-service detail? Aggregate dashboard? Leaderboard?
- How does the search/filter work across services? (by team, tier, language, score)
