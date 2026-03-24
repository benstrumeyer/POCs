# Chaos Engineering

**Tier:** Staff/Principal (Project 48)

A chaos engineering framework for a 3-service system communicating via HTTP and Redis. Fault injection via admin API: random latency (1-5s on 10% of requests), random 500s (5% of requests), dependency failure (Redis calls fail), network partition simulation (block traffic between services). Run a game day: enable each fault, observe graceful degradation vs cascade. Generate health report.

## Concepts

- Chaos engineering principles: inject failures to find weaknesses
- Fault injection patterns: latency, errors, dependency failure, partition
- Game day process: hypothesis -> inject -> observe -> analyze -> fix
- Measuring blast radius: which downstream systems affected
- Verifying resilience patterns actually work under failure
