import { v4 as uuidv4 } from "uuid";
import {
  Task,
  TaskStatus,
  CreateTaskInput,
  UpdateTaskInput,
  VALID_TRANSITIONS,
} from "../types";
import * as store from "../data/store";
import { sendTaskCompletionEmail } from "./emailService";

// ── State machine ────────────────────────────────────────────────────

export class InvalidTransitionError extends Error {
  constructor(from: TaskStatus, to: TaskStatus) {
    super(`Invalid status transition: ${from} -> ${to}`);
    this.name = "InvalidTransitionError";
  }
}

/**
 * Pure function: returns true if transitioning from `from` to `to` is allowed.
 */
export function isValidTransition(from: TaskStatus, to: TaskStatus): boolean {
  return VALID_TRANSITIONS[from].includes(to);
}

/**
 * Pure function: validates and returns the new status, or throws.
 */
export function validateTransition(from: TaskStatus, to: TaskStatus): TaskStatus {
  if (!isValidTransition(from, to)) {
    throw new InvalidTransitionError(from, to);
  }
  return to;
}

// ── CRUD + business logic ────────────────────────────────────────────

export function createTask(input: CreateTaskInput): Task {
  if (!input.title || input.title.trim().length === 0) {
    throw new Error("Title is required");
  }

  const now = new Date().toISOString();
  const task: Task = {
    id: uuidv4(),
    title: input.title.trim(),
    description: input.description?.trim() ?? "",
    status: "todo",
    assignee: input.assignee?.trim() ?? "",
    createdAt: now,
    updatedAt: now,
  };

  return store.addTask(task);
}

export function listTasks(): Task[] {
  return store.getAllTasks();
}

export function getTask(id: string): Task | undefined {
  return store.getTaskById(id);
}

export async function updateTask(
  id: string,
  input: UpdateTaskInput
): Promise<Task> {
  const existing = store.getTaskById(id);
  if (!existing) {
    throw new Error("Task not found");
  }

  // If a status change is requested, validate the transition
  if (input.status && input.status !== existing.status) {
    validateTransition(existing.status, input.status);
  }

  const updates: Partial<Task> = {
    updatedAt: new Date().toISOString(),
  };

  if (input.title !== undefined) updates.title = input.title.trim();
  if (input.description !== undefined) updates.description = input.description.trim();
  if (input.assignee !== undefined) updates.assignee = input.assignee.trim();
  if (input.status !== undefined) updates.status = input.status;

  const updated = store.updateTask(id, updates);
  if (!updated) {
    throw new Error("Task not found");
  }

  // Fire-and-forget email on task completion
  if (input.status === "done") {
    await sendTaskCompletionEmail(updated);
  }

  return updated;
}

export function deleteTask(id: string): boolean {
  const existing = store.getTaskById(id);
  if (!existing) {
    throw new Error("Task not found");
  }
  return store.deleteTask(id);
}
