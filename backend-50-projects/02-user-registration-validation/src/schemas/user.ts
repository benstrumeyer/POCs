import { z } from "zod";

// ── Registration Schema ──────────────────────────────────────────────
export const registrationSchema = z
  .object({
    email: z
      .string({ required_error: "Email is required" })
      .trim()
      .email("Must be a valid email address")
      .max(255, "Email must be at most 255 characters"),

    username: z
      .string({ required_error: "Username is required" })
      .trim()
      .min(3, "Username must be at least 3 characters")
      .max(30, "Username must be at most 30 characters")
      .regex(
        /^[a-zA-Z0-9_-]+$/,
        "Username can only contain letters, numbers, underscores, and hyphens",
      ),

    password: z
      .string({ required_error: "Password is required" })
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),

    displayName: z
      .string()
      .trim()
      .min(1, "Display name cannot be empty")
      .max(100, "Display name must be at most 100 characters")
      .optional(),

    bio: z
      .string()
      .trim()
      .max(500, "Bio must be at most 500 characters")
      .optional(),
  })
  .strict()
  .refine(
    (data) => !data.password.toLowerCase().includes(data.username.toLowerCase()),
    {
      message: "Password cannot contain your username",
      path: ["password"],
    },
  );

export type RegistrationInput = z.infer<typeof registrationSchema>;

// ── Update Profile Schema (.partial()) ───────────────────────────────
// Everything from registration minus password, and all fields optional.
const updatableFields = z.object({
  email: z
    .string()
    .trim()
    .email("Must be a valid email address")
    .max(255, "Email must be at most 255 characters"),

  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters")
    .max(30, "Username must be at most 30 characters")
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      "Username can only contain letters, numbers, underscores, and hyphens",
    ),

  displayName: z
    .string()
    .trim()
    .min(1, "Display name cannot be empty")
    .max(100, "Display name must be at most 100 characters"),

  bio: z
    .string()
    .trim()
    .max(500, "Bio must be at most 500 characters"),
});

export const updateProfileSchema = updatableFields.partial().strict().refine(
  (data) => Object.keys(data).length > 0,
  { message: "At least one field must be provided for update" },
);

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

// ── ID Param Schema ──────────────────────────────────────────────────
export const idParamSchema = z.object({
  id: z.string().uuid("Invalid user ID format"),
});

// ── Query Schema for listing users ───────────────────────────────────
export const listUsersQuerySchema = z.object({
  page: z.coerce
    .number()
    .int("Page must be an integer")
    .min(1, "Page must be at least 1")
    .default(1),

  limit: z.coerce
    .number()
    .int("Limit must be an integer")
    .min(1, "Limit must be at least 1")
    .max(100, "Limit must be at most 100")
    .default(20),

  search: z
    .string()
    .trim()
    .max(100, "Search query must be at most 100 characters")
    .optional(),

  sortBy: z
    .enum(["username", "email", "createdAt"], {
      errorMap: () => ({ message: "sortBy must be one of: username, email, createdAt" }),
    })
    .default("createdAt"),

  order: z
    .enum(["asc", "desc"], {
      errorMap: () => ({ message: "order must be 'asc' or 'desc'" }),
    })
    .default("desc"),
});

export type ListUsersQuery = z.infer<typeof listUsersQuerySchema>;
