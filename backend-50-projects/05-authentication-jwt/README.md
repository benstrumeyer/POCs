# Authentication System with JWT

**Tier:** Junior (Project 5)

Auth API with register, login, logout, refresh, and "me" endpoints. bcrypt password hashing (cost factor 12). Short-lived access tokens (15min JWT) and long-lived refresh tokens (stored in DB). Refresh endpoint with token rotation. Auth middleware extracting and verifying JWT from Authorization header. Token revocation on logout.

## Concepts

- Password hashing with bcrypt (salts, cost factor, timing-safe comparison)
- JWT structure (header, payload, signature), signing, and verification
- Access token vs refresh token flow and why both exist
- Auth middleware pattern: extract token -> verify -> attach `req.user`
- Token revocation strategies (DB allowlist for refresh tokens)
