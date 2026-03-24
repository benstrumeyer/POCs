import { Router } from "express";
import {
  listComments,
  createComment,
  deleteComment,
} from "../controllers/comments.controller";
import { authenticate } from "../middleware/auth";
import { authorize } from "../middleware/authorize";

const router = Router({ mergeParams: true });

// Public — anyone can read comments on an article
router.get("/", listComments as any);

// Authenticated + authorized
router.post("/", authenticate, authorize("comment:create"), createComment as any);

// Delete: controller handles own vs any
router.delete("/:id", authenticate, authorize("comment:deleteOwn"), deleteComment as any);

export default router;
