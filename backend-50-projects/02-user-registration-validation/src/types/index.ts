// ── Response Envelope ────────────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  data: T | null;
  error: ApiErrorBody | null;
  meta: Record<string, unknown> | null;
}

export interface ApiErrorBody {
  code: string;
  message: string;
  fields?: FieldError[];
}

export interface FieldError {
  field: string;
  message: string;
}

// ── Domain Types ─────────────────────────────────────────────────────
export interface User {
  id: string;
  email: string;
  username: string;
  password: string; // hashed in a real app
  displayName?: string;
  bio?: string;
  createdAt: string;
  updatedAt: string;
}

// What we return publicly (no password)
export type PublicUser = Omit<User, "password">;

// ── Error Classes ────────────────────────────────────────────────────
export class AppError extends Error {
  constructor(
    public statusCode: number,
    public code: string,
    message: string,
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class ValidationError extends AppError {
  constructor(
    message: string,
    public fields: FieldError[] = [],
  ) {
    super(400, "VALIDATION_ERROR", message);
    this.name = "ValidationError";
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = "Resource not found") {
    super(404, "NOT_FOUND", message);
    this.name = "NotFoundError";
  }
}
