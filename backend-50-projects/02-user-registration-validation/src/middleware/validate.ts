import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";
import { ApiResponse, FieldError, ValidationError } from "../types";

interface ValidationSchemas {
  body?: ZodSchema;
  params?: ZodSchema;
  query?: ZodSchema;
}

/**
 * Validation middleware that validates body, params, and query separately.
 * Collects field-level errors from all three sources and returns them
 * in a single 400 response.
 */
export function validate(schemas: ValidationSchemas) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const allFieldErrors: FieldError[] = [];

    // Validate params
    if (schemas.params) {
      const result = schemas.params.safeParse(req.params);
      if (!result.success) {
        allFieldErrors.push(...zodToFieldErrors(result.error, "params"));
      } else {
        req.params = result.data;
      }
    }

    // Validate query
    if (schemas.query) {
      const result = schemas.query.safeParse(req.query);
      if (!result.success) {
        allFieldErrors.push(...zodToFieldErrors(result.error, "query"));
      } else {
        // Merge parsed (coerced/defaulted) values back onto req.query
        (req as any).validatedQuery = result.data;
      }
    }

    // Validate body
    if (schemas.body) {
      const result = schemas.body.safeParse(req.body);
      if (!result.success) {
        allFieldErrors.push(...zodToFieldErrors(result.error, "body"));
      } else {
        req.body = result.data;
      }
    }

    // If any validation errors, return them all at once
    if (allFieldErrors.length > 0) {
      const err = new ValidationError("Validation failed", allFieldErrors);
      const response: ApiResponse = {
        data: null,
        error: {
          code: err.code,
          message: err.message,
          fields: err.fields,
        },
        meta: null,
      };
      res.status(400).json(response);
      return;
    }

    next();
  };
}

/**
 * Convert ZodError issues into our FieldError format.
 */
function zodToFieldErrors(error: ZodError, source: string): FieldError[] {
  return error.issues.map((issue) => {
    const path = issue.path.length > 0 ? issue.path.join(".") : source;
    return {
      field: path,
      message: issue.message,
    };
  });
}
