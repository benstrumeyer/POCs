import { Router } from "express";
import {
  listArticles,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle,
} from "../controllers/articles.controller";
import { authenticate } from "../middleware/auth";
import { authorize } from "../middleware/authorize";

const router = Router();

// Public — anyone can read published articles
// (auth is optional for listing; the controller checks role for seeing unpublished)
router.get("/", optionalAuth, listArticles as any);
router.get("/:id", optionalAuth, getArticle as any);

// Authenticated + authorized
router.post("/", authenticate, authorize("article:create"), createArticle as any);

// Update: controller handles the editOwn vs editAny distinction internally
// We require at least article:editOwn so readers are rejected at the middleware level
router.put("/:id", authenticate, authorize("article:editOwn"), updateArticle as any);

// Delete: same pattern — controller handles own vs any
router.delete("/:id", authenticate, authorize("article:deleteOwn"), deleteArticle as any);

export default router;

/**
 * Optional auth: populates req.user if token is present, but does not reject
 * unauthenticated requests. Used for public endpoints that behave differently
 * when a user is logged in (e.g., showing unpublished articles to editors).
 */
function optionalAuth(req: any, _res: any, next: any): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return next();
  }

  // Reuse the authenticate middleware but swallow errors
  authenticate(req, { status: () => ({ json: () => {} }) } as any, () => {});
  // If authenticate populated req.user, great; if not, we still continue
  next();
}
