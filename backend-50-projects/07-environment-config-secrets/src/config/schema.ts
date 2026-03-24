import { z } from "zod";

export const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  DATABASE_URL: z.string().url({ message: "DATABASE_URL must be a valid URL" }),
  PAYMENT_API_KEY: z
    .string()
    .min(1, { message: "PAYMENT_API_KEY is required" }),
  PAYMENT_API_URL: z
    .string()
    .url({ message: "PAYMENT_API_URL must be a valid URL" }),
  LOG_LEVEL: z
    .enum(["debug", "info", "warn", "error"])
    .default("info"),
  CORS_ORIGINS: z
    .string()
    .min(1, { message: "CORS_ORIGINS is required" })
    .default("*"),
});
