# Schema Evolution Playground — Migrations That Don't Break Production

**Category:** Data modeling, delivery & operations

Practice the expand/contract pattern for safe database migrations. Start with a schema, then evolve it through 6 breaking changes without downtime.

## The scenario

You have a live `users` table and a running API. Simulate zero-downtime deploys by running old and new code against the same DB simultaneously.

## The 6 migrations

### Migration 1: Rename a column
`name` → `first_name` + `last_name`. Expand: add new columns, backfill, dual-write. Contract: drop old column. Prove old code still works during the transition.

### Migration 2: Change a column type
`age INT` → `date_of_birth DATE`. Can't just ALTER — need expand/contract. What about existing queries that filter by age?

### Migration 3: Add a NOT NULL column
Add `tenant_id NOT NULL` to an existing table with 1M rows. You can't just `ALTER TABLE ADD COLUMN ... NOT NULL` — it locks the table. What's the safe sequence?

### Migration 4: Split a table
`users` has address fields inline. Extract to a separate `addresses` table (1:N — users can have multiple addresses). How do you migrate without breaking reads?

### Migration 5: Merge two tables
`user_settings` and `user_preferences` should be one table. How do you merge without losing data or breaking either API?

### Migration 6: Change a relationship
`orders` has `user_id` (1:N). Now orders can have multiple users (group orders — N:N). Add the junction table. Migrate existing data. Keep the old FK working during transition.

## For each migration, document

- The "before" schema
- The expand phase (additive, backward-compatible)
- The backfill job
- The code change (dual-read or dual-write)
- The contract phase (remove old column/table)
- What would have broken if you just did it in one step
