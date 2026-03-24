# CRDTs and Multi-Region Conflict Resolution

**Tier:** Staff/Principal (Project 50)

A collaborative to-do list that works offline and syncs across multiple simulated "regions" (separate Node.js processes with artificial network delay). Implement three CRDTs from scratch: **G-Counter** (grow-only counter for "tasks completed" per region, merge by max), **LWW-Register** (last-writer-wins for task title using hybrid logical clocks), **OR-Set** (observed-remove set for the task list: concurrent add + remove resolve correctly). Two regions edit offline, sync, converge to same state. Compare with naive last-write-wins to show data loss.

## Concepts

- CRDTs: data structures that merge deterministically without coordination
- G-Counter: per-replica counting with merge-by-max
- LWW-Register: conflict resolution via timestamps (and why clocks are hard)
- OR-Set: add/remove conflicts resolved via unique tags per addition
- Eventual consistency via mathematical properties (commutativity, associativity, idempotency)
- Multi-region: why strong consistency is impractical across regions
