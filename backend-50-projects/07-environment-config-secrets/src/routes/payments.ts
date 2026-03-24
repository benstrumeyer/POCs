import { Router } from "express";
import {
  createPaymentIntent,
  getPaymentIntent,
  listPaymentIntents,
  confirmPaymentIntent,
} from "../controllers/payments";

const router = Router();

router.post("/intents", createPaymentIntent);
router.get("/intents", listPaymentIntents);
router.get("/intents/:id", getPaymentIntent);
router.post("/intents/:id/confirm", confirmPaymentIntent);

export default router;
