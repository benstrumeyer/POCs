import { Request } from "express";

// -- Roles --
export type Role = "reader" | "author" | "editor" | "admin";

// -- Permissions --
export type Permission =
  | "article:read"
  | "article:create"
  | "article:editOwn"
  | "article:editAny"
  | "article:deleteOwn"
  | "article:deleteAny"
  | "article:publishAny"
  | "comment:read"
  | "comment:create"
  | "comment:deleteOwn"
  | "comment:deleteAny"
  | "user:manage";

// -- JWT payload --
export interface JwtPayload {
  userId: number;
  email: string;
  role: Role;
}

// -- Authenticated request --
export interface AuthRequest extends Request {
  user?: {
    userId: number;
    email: string;
    role: Role;
  };
}

// -- API envelope --
export interface ApiResponse<T = unknown> {
  data: T | null;
  error: string | null;
  meta?: Record<string, unknown>;
}

// -- Helper to build envelope --
export function ok<T>(data: T, meta?: Record<string, unknown>): ApiResponse<T> {
  return { data, error: null, ...(meta ? { meta } : {}) };
}

export function fail(error: string, meta?: Record<string, unknown>): ApiResponse<null> {
  return { data: null, error, ...(meta ? { meta } : {}) };
}
