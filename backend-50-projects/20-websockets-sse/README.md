# WebSockets and Server-Sent Events

**Tier:** Mid-Level (Project 20)

A live auction system. WebSockets (Socket.IO) for bidding — bidirectional: clients send bids, server broadcasts new highest bid. SSE for a public auction feed — unidirectional server push. Rooms (one per auction), JWT auth in WebSocket handshake, automatic reconnection with state sync (client receives missed bids on reconnect).

## Concepts

- WebSocket lifecycle: connection, message, disconnect, reconnection
- Socket.IO rooms and namespaces
- Server-Sent Events as simpler alternative for one-way streaming
- Authentication in WebSocket handshake (middleware)
- When to use WebSocket vs SSE vs polling (decision framework)
