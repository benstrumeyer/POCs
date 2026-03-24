import { Request, Response } from "express";
import { config } from "../config";
import type { PaymentIntent } from "../types";
import crypto from "crypto";

// In-memory store for stub purposes
const paymentIntents: Map<string, PaymentIntent> = new Map();

export function createPaymentIntent(req: Request, res: Response): void {
  const { amount, currency } = req.body as {
    amount?: number;
    currency?: string;
  };

  if (!amount || !currency) {
    res.status(400).json({ error: "amount and currency are required" });
    return;
  }

  const intent: PaymentIntent = {
    id: `pi_${crypto.randomUUID().replace(/-/g, "").slice(0, 24)}`,
    amount,
    currency,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  paymentIntents.set(intent.id, intent);

  if (config.LOG_LEVEL === "debug") {
    console.log(
      `[payments] Created intent ${intent.id} via ${config.PAYMENT_API_URL}`
    );
  }

  res.status(201).json(intent);
}

export function getPaymentIntent(req: Request, res: Response): void {
  const { id } = req.params;
  const intent = paymentIntents.get(id);

  if (!intent) {
    res.status(404).json({ error: "Payment intent not found" });
    return;
  }

  res.json(intent);
}

export function listPaymentIntents(_req: Request, res: Response): void {
  const intents = Array.from(paymentIntents.values());
  res.json({ data: intents, count: intents.length });
}

export function confirmPaymentIntent(req: Request, res: Response): void {
  const { id } = req.params;
  const intent = paymentIntents.get(id);

  if (!intent) {
    res.status(404).json({ error: "Payment intent not found" });
    return;
  }

  // Stub: randomly succeed or fail based on amount
  const updated: PaymentIntent = {
    ...intent,
    status: intent.amount > 999999 ? "failed" : "succeeded",
  };

  paymentIntents.set(id, updated);

  if (config.LOG_LEVEL === "debug") {
    console.log(
      `[payments] Confirmed intent ${id} -> ${updated.status} (api: ${config.PAYMENT_API_URL})`
    );
  }

  res.json(updated);
}
