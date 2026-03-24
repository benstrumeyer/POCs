import { Task } from "../types";

/**
 * In-memory store for tasks.
 * Exported as a mutable array so it can be cleared between tests.
 */
let tasks: Task[] = [];

export function getAllTasks(): Task[] {
  return [...tasks];
}

export function getTaskById(id: string): Task | undefined {
  return tasks.find((t) => t.id === id);
}

export function addTask(task: Task): Task {
  tasks.push(task);
  return task;
}

export function updateTask(id: string, updates: Partial<Task>): Task | undefined {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return undefined;
  tasks[index] = { ...tasks[index], ...updates };
  return tasks[index];
}

export function deleteTask(id: string): boolean {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}

export function clearStore(): void {
  tasks = [];
}
