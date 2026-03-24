import { describe, it, expect } from "vitest";
import {
  isValidTransition,
  validateTransition,
  InvalidTransitionError,
} from "../../src/services/taskService";
import { TaskStatus } from "../../src/types";

describe("Task State Machine", () => {
  // ── Valid transitions ───────────────────────────────────────────────

  describe("valid transitions", () => {
    it("allows todo -> in_progress", () => {
      expect(isValidTransition("todo", "in_progress")).toBe(true);
    });

    it("allows in_progress -> done", () => {
      expect(isValidTransition("in_progress", "done")).toBe(true);
    });

    it("validateTransition returns the target status on valid transition", () => {
      expect(validateTransition("todo", "in_progress")).toBe("in_progress");
      expect(validateTransition("in_progress", "done")).toBe("done");
    });
  });

  // ── Invalid transitions ─────────────────────────────────────────────

  describe("invalid transitions", () => {
    it("rejects todo -> done (skipping in_progress)", () => {
      expect(isValidTransition("todo", "done")).toBe(false);
    });

    it("rejects done -> todo (backwards)", () => {
      expect(isValidTransition("done", "todo")).toBe(false);
    });

    it("rejects done -> in_progress (backwards)", () => {
      expect(isValidTransition("done", "in_progress")).toBe(false);
    });

    it("rejects in_progress -> todo (backwards)", () => {
      expect(isValidTransition("in_progress", "todo")).toBe(false);
    });
  });

  // ── validateTransition throws on invalid ────────────────────────────

  describe("validateTransition throws on invalid transitions", () => {
    const invalidCases: [TaskStatus, TaskStatus][] = [
      ["todo", "done"],
      ["done", "todo"],
      ["done", "in_progress"],
      ["in_progress", "todo"],
    ];

    it.each(invalidCases)(
      "throws InvalidTransitionError for %s -> %s",
      (from, to) => {
        expect(() => validateTransition(from, to)).toThrow(
          InvalidTransitionError
        );
        expect(() => validateTransition(from, to)).toThrow(
          `Invalid status transition: ${from} -> ${to}`
        );
      }
    );
  });

  // ── Same-status "transitions" ───────────────────────────────────────

  describe("same-status is not in the allowed list", () => {
    const statuses: TaskStatus[] = ["todo", "in_progress", "done"];

    it.each(statuses)("rejects %s -> %s (no-op not in allowed list)", (s) => {
      expect(isValidTransition(s, s)).toBe(false);
    });
  });
});
