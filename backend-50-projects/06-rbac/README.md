# Role-Based Access Control (RBAC)

**Tier:** Junior (Project 6)

A CMS API (articles, comments) with RBAC. Roles: reader, author, editor, admin — each with specific permissions. Author can create/edit own articles, editor can edit any article, admin can manage users. Authorization middleware checking `req.user.role` against required permissions. Resource-level ownership checks.

## Concepts

- RBAC model: users, roles, permissions
- Authorization middleware pattern: `authorize('article:edit')`
- Ownership checks vs role checks (and combining both)
- Forbidden (403) vs Unauthorized (401) distinction
- Permission lookup performance (caching role-permission maps)
