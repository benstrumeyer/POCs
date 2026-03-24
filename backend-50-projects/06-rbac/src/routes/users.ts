import { Router } from "express";
import {
  listUsers,
  getUser,
  updateUserRole,
  deleteUser,
} from "../controllers/users.controller";
import { authenticate } from "../middleware/auth";
import { authorize } from "../middleware/authorize";

const router = Router();

// All user-management routes require admin (user:manage)
router.use(authenticate, authorize("user:manage"));

router.get("/", listUsers as any);
router.get("/:id", getUser as any);
router.put("/:id/role", updateUserRole as any);
router.delete("/:id", deleteUser as any);

export default router;
