import { describe, it, expect, beforeEach, vi } from "vitest";
import request from "supertest";
import { clearStore } from "../../src/data/store";

// Mock email service for integration tests too
vi.mock("../../src/services/emailService", () => ({
  sendTaskCompletionEmail: vi.fn().mockResolvedValue(undefined),
  sendTaskAssignedEmail: vi.fn().mockResolvedValue(undefined),
}));

import app from "../../src/app";

describe("Tasks API - Integration Tests", () => {
  beforeEach(() => {
    clearStore();
    vi.clearAllMocks();
  });

  // ── POST /api/tasks ─────────────────────────────────────────────────

  describe("POST /api/tasks", () => {
    it("creates a task and returns 201", async () => {
      const res = await request(app)
        .post("/api/tasks")
        .send({ title: "Integration task", description: "Test it" })
        .expect(201);

      expect(res.body.id).toBeDefined();
      expect(res.body.title).toBe("Integration task");
      expect(res.body.description).toBe("Test it");
      expect(res.body.status).toBe("todo");
    });

    it("creates a task with minimal fields", async () => {
      const res = await request(app)
        .post("/api/tasks")
        .send({ title: "Minimal" })
        .expect(201);

      expect(res.body.title).toBe("Minimal");
      expect(res.body.description).toBe("");
      expect(res.body.assignee).toBe("");
    });

    it("returns 400 when title is missing", async () => {
      const res = await request(app)
        .post("/api/tasks")
        .send({ description: "No title" })
        .expect(400);

      expect(res.body.error).toBe("Title is required");
    });

    it("returns 400 when title is empty string", async () => {
      const res = await request(app)
        .post("/api/tasks")
        .send({ title: "" })
        .expect(400);

      expect(res.body.error).toBe("Title is required");
    });
  });

  // ── GET /api/tasks ──────────────────────────────────────────────────

  describe("GET /api/tasks", () => {
    it("returns empty array initially", async () => {
      const res = await request(app).get("/api/tasks").expect(200);
      expect(res.body).toEqual([]);
    });

    it("returns all tasks", async () => {
      await request(app).post("/api/tasks").send({ title: "Task A" });
      await request(app).post("/api/tasks").send({ title: "Task B" });

      const res = await request(app).get("/api/tasks").expect(200);
      expect(res.body).toHaveLength(2);
    });
  });

  // ── GET /api/tasks/:id ──────────────────────────────────────────────

  describe("GET /api/tasks/:id", () => {
    it("returns a single task by id", async () => {
      const created = await request(app)
        .post("/api/tasks")
        .send({ title: "Find me" });

      const res = await request(app)
        .get(`/api/tasks/${created.body.id}`)
        .expect(200);

      expect(res.body.title).toBe("Find me");
    });

    it("returns 404 for non-existent task", async () => {
      const res = await request(app)
        .get("/api/tasks/nonexistent-id")
        .expect(404);

      expect(res.body.error).toBe("Task not found");
    });
  });

  // ── PATCH /api/tasks/:id ────────────────────────────────────────────

  describe("PATCH /api/tasks/:id", () => {
    it("updates task fields", async () => {
      const created = await request(app)
        .post("/api/tasks")
        .send({ title: "Original" });

      const res = await request(app)
        .patch(`/api/tasks/${created.body.id}`)
        .send({ title: "Updated", description: "New description" })
        .expect(200);

      expect(res.body.title).toBe("Updated");
      expect(res.body.description).toBe("New description");
    });

    it("transitions status todo -> in_progress", async () => {
      const created = await request(app)
        .post("/api/tasks")
        .send({ title: "Flow test" });

      const res = await request(app)
        .patch(`/api/tasks/${created.body.id}`)
        .send({ status: "in_progress" })
        .expect(200);

      expect(res.body.status).toBe("in_progress");
    });

    it("transitions status in_progress -> done", async () => {
      const created = await request(app)
        .post("/api/tasks")
        .send({ title: "Complete me" });

      await request(app)
        .patch(`/api/tasks/${created.body.id}`)
        .send({ status: "in_progress" });

      const res = await request(app)
        .patch(`/api/tasks/${created.body.id}`)
        .send({ status: "done" })
        .expect(200);

      expect(res.body.status).toBe("done");
    });

    it("returns 400 for invalid transition todo -> done", async () => {
      const created = await request(app)
        .post("/api/tasks")
        .send({ title: "Skip test" });

      const res = await request(app)
        .patch(`/api/tasks/${created.body.id}`)
        .send({ status: "done" })
        .expect(400);

      expect(res.body.error).toContain("Invalid status transition");
    });

    it("returns 400 for invalid backward transition done -> todo", async () => {
      const created = await request(app)
        .post("/api/tasks")
        .send({ title: "Backward test" });

      // Move through the full flow
      await request(app)
        .patch(`/api/tasks/${created.body.id}`)
        .send({ status: "in_progress" });
      await request(app)
        .patch(`/api/tasks/${created.body.id}`)
        .send({ status: "done" });

      const res = await request(app)
        .patch(`/api/tasks/${created.body.id}`)
        .send({ status: "todo" })
        .expect(400);

      expect(res.body.error).toContain("Invalid status transition");
    });

    it("returns 404 for non-existent task", async () => {
      const res = await request(app)
        .patch("/api/tasks/nonexistent-id")
        .send({ title: "Nope" })
        .expect(404);

      expect(res.body.error).toBe("Task not found");
    });
  });

  // ── DELETE /api/tasks/:id ───────────────────────────────────────────

  describe("DELETE /api/tasks/:id", () => {
    it("deletes a task and returns 204", async () => {
      const created = await request(app)
        .post("/api/tasks")
        .send({ title: "Delete me" });

      await request(app)
        .delete(`/api/tasks/${created.body.id}`)
        .expect(204);

      // Confirm it's gone
      await request(app)
        .get(`/api/tasks/${created.body.id}`)
        .expect(404);
    });

    it("returns 404 when deleting non-existent task", async () => {
      const res = await request(app)
        .delete("/api/tasks/nonexistent-id")
        .expect(404);

      expect(res.body.error).toBe("Task not found");
    });
  });

  // ── Full lifecycle ──────────────────────────────────────────────────

  describe("full task lifecycle", () => {
    it("creates, updates, transitions through states, and deletes", async () => {
      // Create
      const createRes = await request(app)
        .post("/api/tasks")
        .send({
          title: "Lifecycle task",
          description: "Full flow",
          assignee: "dev@example.com",
        })
        .expect(201);

      const taskId = createRes.body.id;

      // Update title
      await request(app)
        .patch(`/api/tasks/${taskId}`)
        .send({ title: "Lifecycle task (renamed)" })
        .expect(200);

      // todo -> in_progress
      await request(app)
        .patch(`/api/tasks/${taskId}`)
        .send({ status: "in_progress" })
        .expect(200);

      // in_progress -> done
      await request(app)
        .patch(`/api/tasks/${taskId}`)
        .send({ status: "done" })
        .expect(200);

      // Verify final state
      const getRes = await request(app)
        .get(`/api/tasks/${taskId}`)
        .expect(200);

      expect(getRes.body.title).toBe("Lifecycle task (renamed)");
      expect(getRes.body.status).toBe("done");

      // Delete
      await request(app).delete(`/api/tasks/${taskId}`).expect(204);

      // Confirm deleted
      await request(app).get(`/api/tasks/${taskId}`).expect(404);
    });
  });

  // ── Health check ────────────────────────────────────────────────────

  describe("GET /health", () => {
    it("returns ok", async () => {
      const res = await request(app).get("/health").expect(200);
      expect(res.body.status).toBe("ok");
    });
  });
});
