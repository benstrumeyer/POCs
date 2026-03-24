import { Router, Request, Response } from "express";
import { config } from "../config";
import type { HealthResponse } from "../types";

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  const response: HealthResponse = {
    status: "ok",
    environment: config.NODE_ENV,
    uptime: process.uptime(),
    config: {
      port: config.PORT,
      logLevel: config.LOG_LEVEL,
      hasDatabase: Boolean(config.DATABASE_URL),
      hasPaymentApi:
        Boolean(config.PAYMENT_API_KEY) && Boolean(config.PAYMENT_API_URL),
    },
  };

  res.json(response);
});

export default router;
