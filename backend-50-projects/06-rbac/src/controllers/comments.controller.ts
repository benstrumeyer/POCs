import { Response } from "express";
import { PrismaClient } from "@prisma/client";
import { AuthRequest, ok, fail } from "../types";
import { roleHasPermission } from "../config/permissions";

const prisma = new PrismaClient();

/** GET /articles/:articleId/comments */
export async function listComments(req: AuthRequest, res: Response): Promise<void> {
  try {
    const articleId = parseInt(req.params.articleId);

    const article = await prisma.article.findUnique({ where: { id: articleId } });
    if (!article) {
      res.status(404).json(fail("Article not found."));
      return;
    }

    const comments = await prisma.comment.findMany({
      where: { articleId },
      include: { author: { select: { id: true, name: true } } },
      orderBy: { createdAt: "desc" },
    });

    res.json(ok(comments, { articleId, count: comments.length }));
  } catch {
    res.status(500).json(fail("Failed to list comments."));
  }
}

/** POST /articles/:articleId/comments — requires comment:create */
export async function createComment(req: AuthRequest, res: Response): Promise<void> {
  try {
    const articleId = parseInt(req.params.articleId);
    const { content } = req.body;

    if (!content) {
      res.status(400).json(fail("content is required."));
      return;
    }

    const article = await prisma.article.findUnique({ where: { id: articleId } });
    if (!article || !article.published) {
      res.status(404).json(fail("Article not found or not published."));
      return;
    }

    const comment = await prisma.comment.create({
      data: {
        content,
        articleId,
        authorId: req.user!.userId,
      },
      include: { author: { select: { id: true, name: true } } },
    });

    res.status(201).json(ok(comment));
  } catch {
    res.status(500).json(fail("Failed to create comment."));
  }
}

/** DELETE /articles/:articleId/comments/:id — ownership check */
export async function deleteComment(req: AuthRequest, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id);
    const comment = await prisma.comment.findUnique({ where: { id } });

    if (!comment) {
      res.status(404).json(fail("Comment not found."));
      return;
    }

    const isOwner = req.user!.userId === comment.authorId;
    const canDeleteAny = roleHasPermission(req.user!.role, "comment:deleteAny");
    const canDeleteOwn = roleHasPermission(req.user!.role, "comment:deleteOwn");

    if (!canDeleteAny && !(canDeleteOwn && isOwner)) {
      res.status(403).json(fail("You can only delete your own comments."));
      return;
    }

    await prisma.comment.delete({ where: { id } });

    res.json(ok({ deleted: true, id }));
  } catch {
    res.status(500).json(fail("Failed to delete comment."));
  }
}
