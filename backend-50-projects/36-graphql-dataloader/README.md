# GraphQL API with DataLoader

**Tier:** Senior (Project 36)

A social media API with Apollo Server + TypeScript. Users, posts, comments. Demonstrate the N+1 problem: fetching users' posts, then each post's comments = O(n*m) queries. Solve with DataLoader (batch + cache per request). Mutations with input validation, custom scalars (DateTime, URL), field-level auth (`email` only visible to the user themselves).

## Concepts

- GraphQL schema design: types, queries, mutations, resolvers
- N+1 problem in GraphQL (every field resolver can trigger a query)
- DataLoader: batching and per-request caching
- Field-level authorization in resolvers
- GraphQL vs REST trade-offs (when each is appropriate)
