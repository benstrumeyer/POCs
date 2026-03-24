import { Router } from "express";
import { getPosts, getPostById, createPost } from "../controllers/posts";

const router = Router();

// GET /api/posts        — list all posts (optional ?tag=X filter)
// GET /api/posts/:id    — single post by ID
// POST /api/posts       — create a new post
router.get("/", getPosts);
router.get("/:id", getPostById);
router.post("/", createPost);

export default router;
