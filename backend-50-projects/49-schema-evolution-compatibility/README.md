# Schema Evolution and Compatibility

**Tier:** Staff/Principal (Project 49)

An event schema registry service. Event schemas in JSON Schema. Compatibility checkers: **backward** (new reads old: adding optional fields OK, removing not), **forward** (old reads new: removing fields OK, adding required not), **full** (both). Schema registration API rejects incompatible versions. Demo: publish v1 events, evolve to v2 (add optional field, v1 consumers still work), attempt incompatible change (rename required field) — registry rejects it.

## Concepts

- Schema evolution: backward, forward, and full compatibility rules
- Why breaking changes silently break downstream consumers
- JSON Schema validation and compatibility checking algorithms
- Schema registry as infrastructure (like Confluent Schema Registry)
- Versioning strategies for events
