import { Response } from "express";
import { PrismaClient } from "@prisma/client";
import { AuthRequest, ok, fail } from "../types";
import { roleHasPermission } from "../config/permissions";

const prisma = new PrismaClient();

/** GET /articles — list published articles (all roles) or all articles (editor+) */
export async function listArticles(req: AuthRequest, res: Response): Promise<void> {
  try {
    const page = Math.max(1, parseInt(req.query.page as string) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit as string) || 10));
    const skip = (page - 1) * limit;

    // Editors and admins can see unpublished articles
    const canSeeAll =
      req.user && roleHasPermission(req.user.role, "article:editAny");

    const where = canSeeAll ? {} : { published: true };

    const [articles, total] = await Promise.all([
      prisma.article.findMany({
        where,
        include: { author: { select: { id: true, name: true } } },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.article.count({ where }),
    ]);

    res.json(ok(articles, { page, limit, total, totalPages: Math.ceil(total / limit) }));
  } catch {
    res.status(500).json(fail("Failed to list articles."));
  }
}

/** GET /articles/:id */
export async function getArticle(req: AuthRequest, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id);
    const article = await prisma.article.findUnique({
      where: { id },
      include: {
        author: { select: { id: true, name: true } },
        comments: {
          include: { author: { select: { id: true, name: true } } },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!article) {
      res.status(404).json(fail("Article not found."));
      return;
    }

    // Unpublished articles: only visible to the author, editors, admins
    if (!article.published) {
      const isOwner = req.user && req.user.userId === article.authorId;
      const canSeeAll =
        req.user && roleHasPermission(req.user.role, "article:editAny");

      if (!isOwner && !canSeeAll) {
        res.status(404).json(fail("Article not found."));
        return;
      }
    }

    res.json(ok(article));
  } catch {
    res.status(500).json(fail("Failed to fetch article."));
  }
}

/** POST /articles — requires article:create */
export async function createArticle(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { title, content, published } = req.body;

    if (!title || !content) {
      res.status(400).json(fail("title and content are required."));
      return;
    }

    const article = await prisma.article.create({
      data: {
        title,
        content,
        published: published ?? false,
        authorId: req.user!.userId,
      },
      include: { author: { select: { id: true, name: true } } },
    });

    res.status(201).json(ok(article));
  } catch {
    res.status(500).json(fail("Failed to create article."));
  }
}

/** PUT /articles/:id — ownership check: author can edit own, editor can edit any */
export async function updateArticle(req: AuthRequest, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id);
    const article = await prisma.article.findUnique({ where: { id } });

    if (!article) {
      res.status(404).json(fail("Article not found."));
      return;
    }

    // Ownership check
    const isOwner = req.user!.userId === article.authorId;
    const canEditAny = roleHasPermission(req.user!.role, "article:editAny");
    const canEditOwn = roleHasPermission(req.user!.role, "article:editOwn");

    if (!canEditAny && !(canEditOwn && isOwner)) {
      res.status(403).json(fail("You can only edit your own articles."));
      return;
    }

    // Only editors+ can change the published flag
    const { title, content, published } = req.body;
    const data: Record<string, unknown> = {};
    if (title !== undefined) data.title = title;
    if (content !== undefined) data.content = content;
    if (published !== undefined) {
      if (!roleHasPermission(req.user!.role, "article:publishAny") && !isOwner) {
        res.status(403).json(fail("You do not have permission to publish articles."));
        return;
      }
      data.published = published;
    }

    const updated = await prisma.article.update({
      where: { id },
      data,
      include: { author: { select: { id: true, name: true } } },
    });

    res.json(ok(updated));
  } catch {
    res.status(500).json(fail("Failed to update article."));
  }
}

/** DELETE /articles/:id — ownership check similar to edit */
export async function deleteArticle(req: AuthRequest, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id);
    const article = await prisma.article.findUnique({ where: { id } });

    if (!article) {
      res.status(404).json(fail("Article not found."));
      return;
    }

    const isOwner = req.user!.userId === article.authorId;
    const canDeleteAny = roleHasPermission(req.user!.role, "article:deleteAny");
    const canDeleteOwn = roleHasPermission(req.user!.role, "article:deleteOwn");

    if (!canDeleteAny && !(canDeleteOwn && isOwner)) {
      res.status(403).json(fail("You can only delete your own articles."));
      return;
    }

    await prisma.article.delete({ where: { id } });

    res.json(ok({ deleted: true, id }));
  } catch {
    res.status(500).json(fail("Failed to delete article."));
  }
}
