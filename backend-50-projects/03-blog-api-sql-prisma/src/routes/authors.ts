import { Router } from "express";
import { getAuthors, getAuthorById } from "../controllers/authors";

const router = Router();

// GET /api/authors      — list all authors with post count
// GET /api/authors/:id  — single author with their posts
router.get("/", getAuthors);
router.get("/:id", getAuthorById);

export default router;
