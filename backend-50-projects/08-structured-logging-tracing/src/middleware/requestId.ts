import { Request, Response, NextFunction } from "express";
import { v4 as uuidv4 } from "uuid";
import { asyncLocalStorage } from "../lib/context";
import { RequestContext } from "../types";

/**
 * Middleware that generates a unique requestId (UUID) for each incoming request,
 * stores it in AsyncLocalStorage so all downstream code (including loggers)
 * can access it without explicit parameter passing, and sets it as a
 * response header for client-side correlation.
 */
export function requestIdMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const requestId =
    (req.headers["x-request-id"] as string) || uuidv4();

  res.setHeader("x-request-id", requestId);

  const context: RequestContext = { requestId };

  asyncLocalStorage.run(context, () => {
    next();
  });
}
