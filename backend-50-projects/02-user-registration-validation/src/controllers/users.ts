import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { store } from "../data/store";
import {
  ApiResponse,
  PublicUser,
  User,
  NotFoundError,
  ValidationError,
} from "../types";
import { RegistrationInput, UpdateProfileInput, ListUsersQuery } from "../schemas/user";

// ── Helpers ──────────────────────────────────────────────────────────
function toPublicUser(user: User): PublicUser {
  const { password, ...publicUser } = user;
  return publicUser;
}

function sendSuccess<T>(
  res: Response,
  data: T,
  meta: Record<string, unknown> | null = null,
  status = 200,
): void {
  const response: ApiResponse<T> = { data, error: null, meta };
  res.status(status).json(response);
}

function sendError(res: Response, err: unknown): void {
  if (err instanceof ValidationError) {
    const response: ApiResponse = {
      data: null,
      error: { code: err.code, message: err.message, fields: err.fields },
      meta: null,
    };
    res.status(err.statusCode).json(response);
    return;
  }

  if (err instanceof NotFoundError) {
    const response: ApiResponse = {
      data: null,
      error: { code: err.code, message: err.message },
      meta: null,
    };
    res.status(err.statusCode).json(response);
    return;
  }

  // Unexpected error
  const response: ApiResponse = {
    data: null,
    error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred" },
    meta: null,
  };
  res.status(500).json(response);
}

// ── POST /api/users/register ─────────────────────────────────────────
export function registerUser(req: Request, res: Response): void {
  try {
    const input: RegistrationInput = req.body;

    // Check uniqueness
    if (store.getUserByEmail(input.email)) {
      throw new ValidationError("Validation failed", [
        { field: "email", message: "Email is already registered" },
      ]);
    }

    if (store.getUserByUsername(input.username)) {
      throw new ValidationError("Validation failed", [
        { field: "username", message: "Username is already taken" },
      ]);
    }

    const now = new Date().toISOString();
    const user: User = {
      id: uuidv4(),
      email: input.email,
      username: input.username,
      password: input.password, // would hash in production
      displayName: input.displayName,
      bio: input.bio,
      createdAt: now,
      updatedAt: now,
    };

    store.createUser(user);
    sendSuccess(res, toPublicUser(user), null, 201);
  } catch (err) {
    sendError(res, err);
  }
}

// ── GET /api/users/:id ───────────────────────────────────────────────
export function getUserById(req: Request, res: Response): void {
  try {
    const { id } = req.params;
    const user = store.getUserById(id);

    if (!user) {
      throw new NotFoundError(`User with id '${id}' not found`);
    }

    sendSuccess(res, toPublicUser(user));
  } catch (err) {
    sendError(res, err);
  }
}

// ── PUT /api/users/:id ──────────────────────────────────────────────
export function updateUser(req: Request, res: Response): void {
  try {
    const { id } = req.params;
    const input: UpdateProfileInput = req.body;

    const existing = store.getUserById(id);
    if (!existing) {
      throw new NotFoundError(`User with id '${id}' not found`);
    }

    // Check email uniqueness if changing
    if (input.email && input.email !== existing.email) {
      const taken = store.getUserByEmail(input.email);
      if (taken) {
        throw new ValidationError("Validation failed", [
          { field: "email", message: "Email is already registered" },
        ]);
      }
    }

    // Check username uniqueness if changing
    if (input.username && input.username !== existing.username) {
      const taken = store.getUserByUsername(input.username);
      if (taken) {
        throw new ValidationError("Validation failed", [
          { field: "username", message: "Username is already taken" },
        ]);
      }
    }

    const updated = store.updateUser(id, input);
    sendSuccess(res, toPublicUser(updated!));
  } catch (err) {
    sendError(res, err);
  }
}

// ── GET /api/users ───────────────────────────────────────────────────
export function listUsers(req: Request, res: Response): void {
  try {
    const query: ListUsersQuery = (req as any).validatedQuery;

    let users = store.getAllUsers();

    // Search filter
    if (query.search) {
      const term = query.search.toLowerCase();
      users = users.filter(
        (u) =>
          u.username.toLowerCase().includes(term) ||
          u.email.toLowerCase().includes(term) ||
          (u.displayName && u.displayName.toLowerCase().includes(term)),
      );
    }

    // Sort
    users.sort((a, b) => {
      const fieldA = a[query.sortBy] ?? "";
      const fieldB = b[query.sortBy] ?? "";
      const cmp = fieldA < fieldB ? -1 : fieldA > fieldB ? 1 : 0;
      return query.order === "asc" ? cmp : -cmp;
    });

    // Pagination
    const total = users.length;
    const totalPages = Math.ceil(total / query.limit) || 1;
    const start = (query.page - 1) * query.limit;
    const paginated = users.slice(start, start + query.limit);

    sendSuccess(
      res,
      paginated.map(toPublicUser),
      {
        page: query.page,
        limit: query.limit,
        total,
        totalPages,
      },
    );
  } catch (err) {
    sendError(res, err);
  }
}
