# Soft Deletes and Audit Trails

**Tier:** Mid-Level (Project 29)

A compliance-focused HR records API — no data ever physically deleted. Soft deletes with `deletedAt` column, Prisma middleware that auto-filters deleted records, `?includeDeleted=true` for admin. Audit trail: every mutation writes to `audit_log` table (userId, action, entityType, entityId, before JSON, after JSON, timestamp). Endpoint to view audit history of any record.

## Concepts

- Soft delete pattern: `deletedAt` column, global filter, restore
- Prisma middleware for automatic filtering
- Audit logging: before/after snapshots of every mutation
- JSONB columns for flexible state storage
- GDPR right to erasure vs audit trail retention tension
