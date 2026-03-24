# Stream Processing (Kafka-Style Consumer Groups)

**Tier:** Staff/Principal (Project 46)

A simplified Kafka-like stream processing system. Topics storing ordered messages in partitions (files on disk). Producers publishing to partitions (round-robin or key-based routing). Consumer groups where each partition assigned to exactly one consumer. Consumer offsets (track read position). Rebalancing on consumer join/leave. Process clickstream events into real-time aggregates (clicks per page per minute).

## Concepts

- Partitioned log: ordered, append-only, partitioned for parallelism
- Consumer groups: each message processed by exactly one consumer per group
- Partition assignment and rebalancing on membership changes
- Consumer offsets and at-least-once processing
- Exactly-once: why it's hard (idempotent processing as pragmatic alternative)
