# Incident Simulator + Postmortem Generator

**Category:** Reliability engineering, observability, chaos testing

Generate controlled failures (timeouts, dependency down). Capture traces and metrics. Produce a postmortem template from telemetry.

## What "done" looks like

- Design doc: goals, non-goals, API, data model, failure modes, rollout plan
- Auth, DB schema, background jobs, retries, observability, deployment
- Fault injection API: inject latency, errors, dependency failures into a target service
- Scenario system: pre-built scenarios ("database slow", "Redis down", "upstream 503s")
- Telemetry capture: collect metrics, traces, and logs during the incident window
- Postmortem generator: given start/end time, produce a structured report (timeline, impact, traces, metrics charts)
- Game day runner: execute a scenario, observe, stop, generate report

## Data model questions to answer

- How do you model a fault injection rule? (target, fault_type, parameters, duration, active)
- How do you model a scenario? (name, description, list of fault rules, expected behavior)
- How do you model a game day? (scenario_id, started_at, ended_at, status, findings)
- How do you model the postmortem? (game_day_id, timeline events, impact summary, action items)
- Where does telemetry data live? (Prometheus/Jaeger or do you store snapshots?)

## API design questions to answer

- How do you start/stop fault injection? Toggle endpoint? Time-bounded?
- How does the scenario API work? CRUD + "run scenario" action?
- What does the postmortem generation endpoint look like? What inputs does it need?
- How do you expose the telemetry captured during a game day?
