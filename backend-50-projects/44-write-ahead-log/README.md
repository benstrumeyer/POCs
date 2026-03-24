# Write-Ahead Log (Build a Durable Store)

**Tier:** Staff/Principal (Project 44)

A key-value store that survives crashes using a write-ahead log. Every mutation (set, delete) appended to an append-only log file before modifying the in-memory hash map. On startup, replay the WAL to reconstruct state. Log compaction (periodically snapshot current state, truncate WAL). Benchmark: fsync-per-write vs fsync-per-100-writes throughput.

## Concepts

- Write-ahead logging: core durability mechanism of every database
- Append-only file I/O for crash safety (partial writes are detectable)
- State reconstruction from log replay
- Log compaction and snapshotting to bound log size
- fsync trade-offs: durability vs throughput (the fundamental storage trade-off)
