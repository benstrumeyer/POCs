# File Ingest + Processing Pipeline

**Category:** Async workflows, streaming, backpressure

Upload → virus scan stub → metadata extraction → transformations. Chunking, resumable uploads. Job orchestration and backpressure.

## What "done" looks like

- Design doc: goals, non-goals, API, data model, failure modes, rollout plan
- Auth, DB schema, background jobs, retries, observability, deployment
- Resumable uploads via tus protocol or chunked multipart
- Processing pipeline: scan → extract metadata → transform (resize, transcode, etc.)
- Backpressure: reject or queue new uploads when pipeline is saturated
- Job orchestration: pipeline steps as discrete jobs with dependency ordering
- Failure handling: retry individual steps, not the whole pipeline
- Presigned URLs for direct-to-S3 upload (bypass server for large files)

## Data model questions to answer

- How do you model an upload? (id, status, chunks received, total chunks, owner, created_at)
- How do you model the processing pipeline? (steps as rows? JSON array? State machine?)
- How do you track which chunks have been received for a resumable upload?
- How do you model the relationship between the original file and its processed outputs? (thumbnails, transcodes)
- Where does file metadata live? Same table as the file record? Separate?

## API design questions to answer

- How does resumable upload work? What endpoints do you need? (init, upload chunk, complete, abort)
- How do you report processing progress? Polling? SSE? Webhook?
- What does the "get file" endpoint return? Metadata? Presigned download URL? Stream?
- How do you handle partial pipeline failure? (scan passed but transform failed — is the file available?)
