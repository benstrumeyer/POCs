import { Router } from "express";
import { getProductsOffset, getProductsCursor } from "../controllers/products";

const router = Router();

router.get("/offset", getProductsOffset);
router.get("/cursor", getProductsCursor);

export default router;
