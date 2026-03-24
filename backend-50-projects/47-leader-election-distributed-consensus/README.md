# Leader Election and Distributed Consensus

**Tier:** Staff/Principal (Project 47)

A cluster of 3 Node.js processes electing a leader via Redis. Lease-based leadership (Redis key with TTL, must renew before expiry). Leader heartbeat (followers check liveness). Automatic failover (lease expires -> follower acquires). Fencing tokens (epoch number so stale leaders can't act). Also implement the Bully election algorithm (highest ID becomes leader).

## Concepts

- Leader election: why only one process should perform certain work
- Lease-based leadership with TTL and renewal
- Fencing tokens: preventing split-brain (two processes think they're leader)
- Distributed consensus: safety (at most one leader) and liveness (eventually one)
- CAP theorem applied: leader election during network partition
