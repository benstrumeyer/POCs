import { Request, Response } from "express";
import * as taskService from "../services/taskService";
import { InvalidTransitionError } from "../services/taskService";

export function listTasks(_req: Request, res: Response): void {
  const tasks = taskService.listTasks();
  res.json(tasks);
}

export function getTask(req: Request, res: Response): void {
  const task = taskService.getTask(req.params.id);
  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.json(task);
}

export function createTask(req: Request, res: Response): void {
  try {
    const task = taskService.createTask(req.body);
    res.status(201).json(task);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateTask(req: Request, res: Response): Promise<void> {
  try {
    const task = await taskService.updateTask(req.params.id, req.body);
    res.json(task);
  } catch (err: any) {
    if (err instanceof InvalidTransitionError) {
      res.status(400).json({ error: err.message });
      return;
    }
    if (err.message === "Task not found") {
      res.status(404).json({ error: err.message });
      return;
    }
    res.status(400).json({ error: err.message });
  }
}

export function deleteTask(req: Request, res: Response): void {
  try {
    taskService.deleteTask(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    if (err.message === "Task not found") {
      res.status(404).json({ error: err.message });
      return;
    }
    res.status(400).json({ error: err.message });
  }
}
