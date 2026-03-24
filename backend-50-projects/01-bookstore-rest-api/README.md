# Bookstore REST API

**Tier:** Junior (Project 1)

A bookstore API with Express + TypeScript using in-memory storage. Full CRUD for books (title, author, genre, price, ISBN). Filtering by author, genre, and price range via query params. Consistent JSON envelope `{ data, error, meta }` and proper HTTP status codes (200, 201, 204, 400, 404).

## Concepts

- HTTP methods and REST resource design (nouns not verbs, plural resources)
- Status codes and when to use each (2xx, 4xx, 5xx)
- Query parameter parsing for filtering and sorting
- Express router organization and controller pattern
- TypeScript interfaces for request/response shapes
