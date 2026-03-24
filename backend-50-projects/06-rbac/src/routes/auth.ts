import { Router } from "express";
import { register, login, getProfile } from "../controllers/auth.controller";
import { authenticate } from "../middleware/auth";

const router = Router();

// Public
router.post("/register", register);
router.post("/login", login);

// Authenticated
router.get("/profile", authenticate, getProfile as any);

export default router;
