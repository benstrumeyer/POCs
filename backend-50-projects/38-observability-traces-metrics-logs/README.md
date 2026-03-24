# Observability (Traces, Metrics, Logs)

**Tier:** Senior (Project 38)

Instrument an order processing API with all three pillars. **Traces:** OpenTelemetry SDK generating distributed traces across HTTP handlers, DB calls, Redis calls; export to Jaeger. **Metrics:** Prometheus metrics at `/metrics` (request count by method/status, duration histogram, active connections gauge, `orders_placed_total`). **Logs:** Pino logs correlated with trace IDs. docker-compose running app + Jaeger + Prometheus + Grafana with pre-configured dashboard.

## Concepts

- OpenTelemetry: spans, traces, context propagation, auto-instrumentation
- Prometheus metrics types: counter, gauge, histogram, summary
- Structured logs correlated with trace IDs
- Grafana: visualize RED metrics (Rate, Errors, Duration)
- Observability triangle: logs (what happened), metrics (health), traces (request flow)
