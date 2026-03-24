# Polymorphic Data Modeling — When One Table Isn't Enough

**Category:** Data modeling (focused practice)

Build a content management system where content is polymorphic (articles, videos, podcasts, events) and model it four different ways to feel the trade-offs.

## The domain

A CMS with multiple content types. Each type shares some fields (title, author, created_at, status) but has type-specific fields:
- **Article:** body (text), word_count, reading_time
- **Video:** url, duration_seconds, thumbnail_url, transcript
- **Podcast:** audio_url, duration_seconds, show_notes, episode_number
- **Event:** start_date, end_date, location, max_attendees, registration_count

All content types can have: tags (N:N), comments (1:N), and reactions (1:N).

## The four approaches

### Approach 1: Single Table Inheritance (STI)
One `content` table with a `type` column. All type-specific fields are nullable columns. Simple queries, but lots of NULLs and no DB-level constraints on type-specific fields.

### Approach 2: Class Table Inheritance (CTI)
Base `content` table with shared fields. Separate `articles`, `videos`, `podcasts`, `events` tables with FKs to `content`. Type-specific constraints work, but every query needs a JOIN.

### Approach 3: Concrete Table Inheritance
Separate tables for each type, each with all fields (shared + specific). No JOINs, but "get all content" requires UNION ALL. Tags/comments need polymorphic FKs.

### Approach 4: JSONB hybrid
Base `content` table with shared fields + a `metadata JSONB` column for type-specific fields. Flexible, but no DB-level type safety on metadata fields. Can you index JSONB fields?

## For each approach, implement

- The schema
- Seed 100 items of each type
- Query: "get all content, sorted by created_at, with tags" (the feed query)
- Query: "get all videos longer than 10 minutes" (type-specific filter)
- Query: "get content count by type" (aggregation)
- Query: "full-text search across all content types"
- Adding a new content type: how much changes?

## Write down after

- Which approach made the feed query easiest?
- Which approach made type-specific queries easiest?
- Which approach made adding a new type easiest?
- Which would you choose for a real CMS? Why?
