# File Upload and Streaming

**Tier:** Mid-Level (Project 21)

A document management API with S3-compatible storage (MinIO locally). Single upload (multer), multipart for large files (>100MB chunked), presigned URLs for direct-to-S3 client uploads (bypassing server). File type validation (magic bytes, not just extension). Streaming downloads (pipe S3 stream to response without buffering).

## Concepts

- Multer file upload handling with size and type limits
- S3 SDK: `putObject`, `getObject`, `getSignedUrl`
- Presigned URLs for direct client-to-S3 upload (reduces server load)
- Node.js streams for memory-efficient file handling
- Multipart upload for large files (chunk, upload parts, complete)
