import { Request, Response, NextFunction } from "express";
import pino from "pino";
import { AppError, ValidationError, ExternalServiceError } from "../errors";
import { ApiResponse } from "../types";

const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  transport:
    process.env.NODE_ENV === "development"
      ? { target: "pino/file", options: { destination: 1 } }
      : undefined,
});

const isProduction = (): boolean => process.env.NODE_ENV === "production";

/**
 * Global error handler middleware.
 * - Formats all errors into a consistent { data, error, meta } envelope
 * - Logs 4xx at warn level, 5xx at error level
 * - Never leaks stack traces in production
 */
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  let statusCode = 500;
  let code = "INTERNAL_SERVER_ERROR";
  let message = "An unexpected error occurred";
  let details: Record<string, unknown> | undefined;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    code = err.code;
    message = err.message;

    if (err instanceof ValidationError && err.fieldErrors.length > 0) {
      details = { fields: err.fieldErrors };
    }

    if (err instanceof ExternalServiceError) {
      details = { service: err.serviceName };
    }
  }

  // Build log payload — always include stack for logging, never send it to client
  const logPayload: Record<string, unknown> = {
    statusCode,
    code,
    message: err.message,
    method: req.method,
    path: req.originalUrl,
  };

  if (!isProduction()) {
    logPayload.stack = err.stack;
  }

  // Log at the appropriate level
  if (statusCode >= 500) {
    logger.error(logPayload, "Server error");
  } else {
    logger.warn(logPayload, "Client error");
  }

  const response: ApiResponse<null> = {
    data: null,
    error: {
      code,
      message,
      ...(details ? { details } : {}),
    },
    meta: {
      timestamp: new Date().toISOString(),
    },
  };

  // In production, use a generic message for unexpected (non-operational) errors
  if (isProduction() && !(err instanceof AppError && err.isOperational)) {
    response.error = {
      code: "INTERNAL_SERVER_ERROR",
      message: "An unexpected error occurred",
    };
  }

  res.status(statusCode).json(response);
};
