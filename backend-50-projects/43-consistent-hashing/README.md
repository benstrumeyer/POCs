# Consistent Hashing (Build a Distributed Cache)

**Tier:** Staff/Principal (Project 43)

A distributed key-value cache from scratch (no Redis). Consistent hashing with virtual nodes: given N cache servers, route keys via hash ring. Node addition (only remaps K/N keys), node removal with redistribution, 150 virtual nodes per physical for uniform distribution, replication (store on primary + 2 successors). Test: even distribution and minimal remapping on changes. Compare with naive modulo hashing.

## Concepts

- Consistent hashing: hash ring, key -> clockwise nearest node
- Virtual nodes for uniform distribution (solving hotspots)
- Replication via successor nodes
- Why modulo hashing fails (adding a node remaps ~100% of keys vs ~1/N)
- Real-world: Redis Cluster, DynamoDB, Cassandra all use this
