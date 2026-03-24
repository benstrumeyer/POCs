# gRPC Service Communication

**Tier:** Senior (Project 37)

Two services communicating via gRPC: UserService and NotificationService. `.proto` files with message types and service RPCs. Implement: unary RPC (get user by ID), server streaming (notification feed), client streaming (batch user imports). Generate TypeScript types from protos. Deadline propagation, gRPC error codes (NOT_FOUND, INVALID_ARGUMENT), metadata. Compare latency vs REST equivalent.

## Concepts

- Protocol Buffers: schema definition, code generation, binary serialization
- gRPC patterns: unary, server streaming, client streaming, bidirectional
- gRPC vs REST: when binary protocol and streaming justify the complexity
- Deadline propagation and cancellation
- Error handling in gRPC (status codes, error details)
