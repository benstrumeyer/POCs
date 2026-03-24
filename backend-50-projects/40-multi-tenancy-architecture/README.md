# Multi-Tenancy Architecture

**Tier:** Senior (Project 40)

A SaaS project management API with three multi-tenancy strategies (all behind feature flags to compare). **Strategy 1:** shared schema + `tenantId` column + automatic filtering. **Strategy 2:** separate Postgres schemas per tenant. **Strategy 3:** separate databases per tenant. Tenant resolution from subdomain or JWT claim. Tenant-aware scoping middleware. Connection routing. Tenant provisioning endpoint.

## Concepts

- Multi-tenancy models and trade-offs (cost, isolation, complexity, migration)
- Tenant resolution (subdomain, header, JWT claim, API key)
- Row-level security via middleware (automatic `WHERE tenantId = ?`)
- Connection routing: picking the right DB/schema per tenant
- Tenant provisioning: creating schemas, running migrations, seeding
