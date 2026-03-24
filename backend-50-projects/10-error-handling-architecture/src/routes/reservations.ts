import { Router } from "express";
import { asyncHandler } from "../middleware/asyncHandler";
import * as controller from "../controllers/reservations";

const router = Router();

router.post("/", asyncHandler(controller.create));
router.get("/", asyncHandler(controller.list));
router.get("/:id", asyncHandler(controller.getById));
router.delete("/:id", asyncHandler(controller.remove));

export default router;
