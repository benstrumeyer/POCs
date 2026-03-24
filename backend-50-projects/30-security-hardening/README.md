# Security Hardening

**Tier:** Mid-Level (Project 30)

A deliberately vulnerable notes app, then systematically fix it. Fix: SQL injection (parameterized queries), XSS (sanitize HTML with DOMPurify, set Content-Type), CSRF (double-submit cookie), insecure headers. Add: helmet.js, proper CORS (specific origins, not `*`), Content-Security-Policy, brute-force protection on login (lockout after 5 failures), secure cookie flags (`httpOnly`, `secure`, `sameSite`).

## Concepts

- SQL injection via raw queries and parameterized query prevention
- XSS: stored, reflected, DOM-based; output encoding
- CSRF: why it exists, double-submit cookie, SameSite cookies
- Security headers: helmet.js, CSP, HSTS, X-Frame-Options
- CORS: what it protects against and correct configuration
