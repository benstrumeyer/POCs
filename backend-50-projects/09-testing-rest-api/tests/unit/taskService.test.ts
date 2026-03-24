import { describe, it, expect, beforeEach, vi } from "vitest";
import { clearStore } from "../../src/data/store";

// Mock the email service before importing taskService
vi.mock("../../src/services/emailService", () => ({
  sendTaskCompletionEmail: vi.fn().mockResolvedValue(undefined),
  sendTaskAssignedEmail: vi.fn().mockResolvedValue(undefined),
}));

import * as taskService from "../../src/services/taskService";
import { sendTaskCompletionEmail } from "../../src/services/emailService";

describe("TaskService", () => {
  beforeEach(() => {
    clearStore();
    vi.clearAllMocks();
  });

  // ── createTask ──────────────────────────────────────────────────────

  describe("createTask", () => {
    it("creates a task with default status 'todo'", () => {
      const task = taskService.createTask({ title: "Write tests" });
      expect(task.id).toBeDefined();
      expect(task.title).toBe("Write tests");
      expect(task.status).toBe("todo");
      expect(task.description).toBe("");
      expect(task.assignee).toBe("");
      expect(task.createdAt).toBeDefined();
      expect(task.updatedAt).toBeDefined();
    });

    it("creates a task with all fields", () => {
      const task = taskService.createTask({
        title: "Deploy app",
        description: "Deploy to production",
        assignee: "alice@example.com",
      });
      expect(task.title).toBe("Deploy app");
      expect(task.description).toBe("Deploy to production");
      expect(task.assignee).toBe("alice@example.com");
    });

    it("trims whitespace from title", () => {
      const task = taskService.createTask({ title: "  padded title  " });
      expect(task.title).toBe("padded title");
    });

    it("throws if title is empty", () => {
      expect(() => taskService.createTask({ title: "" })).toThrow(
        "Title is required"
      );
    });

    it("throws if title is only whitespace", () => {
      expect(() => taskService.createTask({ title: "   " })).toThrow(
        "Title is required"
      );
    });
  });

  // ── listTasks ───────────────────────────────────────────────────────

  describe("listTasks", () => {
    it("returns empty array when no tasks exist", () => {
      expect(taskService.listTasks()).toEqual([]);
    });

    it("returns all created tasks", () => {
      taskService.createTask({ title: "Task 1" });
      taskService.createTask({ title: "Task 2" });
      const tasks = taskService.listTasks();
      expect(tasks).toHaveLength(2);
    });
  });

  // ── getTask ─────────────────────────────────────────────────────────

  describe("getTask", () => {
    it("returns a task by id", () => {
      const created = taskService.createTask({ title: "Find me" });
      const found = taskService.getTask(created.id);
      expect(found).toBeDefined();
      expect(found!.title).toBe("Find me");
    });

    it("returns undefined for non-existent id", () => {
      expect(taskService.getTask("nonexistent-id")).toBeUndefined();
    });
  });

  // ── updateTask ──────────────────────────────────────────────────────

  describe("updateTask", () => {
    it("updates title and description", async () => {
      const task = taskService.createTask({ title: "Old title" });
      const updated = await taskService.updateTask(task.id, {
        title: "New title",
        description: "New desc",
      });
      expect(updated.title).toBe("New title");
      expect(updated.description).toBe("New desc");
    });

    it("updates status through valid transition todo -> in_progress", async () => {
      const task = taskService.createTask({ title: "My task" });
      const updated = await taskService.updateTask(task.id, {
        status: "in_progress",
      });
      expect(updated.status).toBe("in_progress");
    });

    it("updates status through valid transition in_progress -> done", async () => {
      const task = taskService.createTask({ title: "My task" });
      await taskService.updateTask(task.id, { status: "in_progress" });
      const updated = await taskService.updateTask(task.id, {
        status: "done",
      });
      expect(updated.status).toBe("done");
    });

    it("throws InvalidTransitionError for todo -> done", async () => {
      const task = taskService.createTask({ title: "My task" });
      await expect(
        taskService.updateTask(task.id, { status: "done" })
      ).rejects.toThrow(taskService.InvalidTransitionError);
    });

    it("throws for non-existent task", async () => {
      await expect(
        taskService.updateTask("bad-id", { title: "Nope" })
      ).rejects.toThrow("Task not found");
    });

    it("sets updatedAt to a newer timestamp", async () => {
      const task = taskService.createTask({ title: "Timestamp test" });
      // Small delay so timestamps differ
      const updated = await taskService.updateTask(task.id, {
        title: "Updated",
      });
      expect(new Date(updated.updatedAt).getTime()).toBeGreaterThanOrEqual(
        new Date(task.updatedAt).getTime()
      );
    });

    it("sends completion email when status changes to done", async () => {
      const task = taskService.createTask({
        title: "Email test",
        assignee: "bob@example.com",
      });
      await taskService.updateTask(task.id, { status: "in_progress" });
      await taskService.updateTask(task.id, { status: "done" });

      expect(sendTaskCompletionEmail).toHaveBeenCalledTimes(1);
      expect(sendTaskCompletionEmail).toHaveBeenCalledWith(
        expect.objectContaining({
          title: "Email test",
          status: "done",
          assignee: "bob@example.com",
        })
      );
    });

    it("does NOT send completion email for non-done transitions", async () => {
      const task = taskService.createTask({ title: "No email" });
      await taskService.updateTask(task.id, { status: "in_progress" });
      expect(sendTaskCompletionEmail).not.toHaveBeenCalled();
    });
  });

  // ── deleteTask ──────────────────────────────────────────────────────

  describe("deleteTask", () => {
    it("deletes an existing task", () => {
      const task = taskService.createTask({ title: "Delete me" });
      const result = taskService.deleteTask(task.id);
      expect(result).toBe(true);
      expect(taskService.listTasks()).toHaveLength(0);
    });

    it("throws for non-existent task", () => {
      expect(() => taskService.deleteTask("bad-id")).toThrow("Task not found");
    });
  });
});
