import { z } from "zod";
import { envSchema } from "../config/schema";

export type EnvConfig = z.infer<typeof envSchema>;

export type SafeConfig = {
  port: number;
  logLevel: string;
  hasDatabase: boolean;
  hasPaymentApi: boolean;
};

export type HealthResponse = {
  status: "ok" | "degraded" | "error";
  environment: string;
  uptime: number;
  config: SafeConfig;
};

export type PaymentIntent = {
  id: string;
  amount: number;
  currency: string;
  status: "pending" | "succeeded" | "failed";
  createdAt: string;
};
