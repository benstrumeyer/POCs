import { Request, Response, NextFunction } from "express";
import { getLogger } from "../lib/logger";

/**
 * Middleware that logs request start (method, path) and request end
 * (method, path, statusCode, duration in ms).
 */
export function requestLoggerMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const logger = getLogger("http");
  const start = Date.now();

  logger.info(
    {
      event: "request_start",
      method: req.method,
      path: req.originalUrl,
      userAgent: req.headers["user-agent"],
    },
    `Incoming ${req.method} ${req.originalUrl}`
  );

  // Hook into response finish to log completion
  res.on("finish", () => {
    const duration = Date.now() - start;
    const logData = {
      event: "request_end",
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: duration,
    };

    if (res.statusCode >= 500) {
      logger.error(logData, `${req.method} ${req.originalUrl} ${res.statusCode} (${duration}ms)`);
    } else if (res.statusCode >= 400) {
      logger.warn(logData, `${req.method} ${req.originalUrl} ${res.statusCode} (${duration}ms)`);
    } else {
      logger.info(logData, `${req.method} ${req.originalUrl} ${res.statusCode} (${duration}ms)`);
    }
  });

  next();
}
