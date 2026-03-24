# MongoDB Document Modeling

**Tier:** Junior (Project 12)

A survey/questionnaire API using MongoDB (Mongoose + TypeScript). Surveys with embedded question subdocuments (multiple choice, text, rating types). Responses as separate documents referencing surveys. Endpoints: create surveys, submit responses, get aggregated results (average rating, choice distribution).

## Concepts

- MongoDB document modeling: embedding vs referencing
- Mongoose schema definition with TypeScript
- Subdocuments and arrays in MongoDB
- MongoDB aggregation pipeline (`$group`, `$avg`, `$unwind`)
- When NoSQL makes sense vs when SQL is better
