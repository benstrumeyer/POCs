import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { ApiResponse, CreatePostBody } from "../types";

const prisma = new PrismaClient();

/**
 * GET /api/posts
 * Supports optional ?tag=X query param to filter by tag name.
 */
export async function getPosts(req: Request, res: Response) {
  try {
    const tagFilter = req.query.tag as string | undefined;

    const where = tagFilter
      ? { tags: { some: { tag: { name: tagFilter } } } }
      : {};

    const posts = await prisma.post.findMany({
      where,
      include: {
        author: true,
        tags: { include: { tag: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    // Flatten tag junction into simple tag objects
    const shaped = posts.map((p) => ({
      ...p,
      tags: p.tags.map((pt) => pt.tag),
    }));

    const response: ApiResponse<typeof shaped> = {
      data: shaped,
      error: null,
      meta: { count: shaped.length, ...(tagFilter && { tag: tagFilter }) },
    };

    res.json(response);
  } catch (err) {
    const response: ApiResponse<null> = {
      data: null,
      error: err instanceof Error ? err.message : "Unknown error",
    };
    res.status(500).json(response);
  }
}

/**
 * GET /api/posts/:id
 */
export async function getPostById(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      const response: ApiResponse<null> = {
        data: null,
        error: "Invalid post ID",
      };
      return res.status(400).json(response);
    }

    const post = await prisma.post.findUnique({
      where: { id },
      include: {
        author: true,
        tags: { include: { tag: true } },
      },
    });

    if (!post) {
      const response: ApiResponse<null> = {
        data: null,
        error: "Post not found",
      };
      return res.status(404).json(response);
    }

    const shaped = {
      ...post,
      tags: post.tags.map((pt) => pt.tag),
    };

    const response: ApiResponse<typeof shaped> = {
      data: shaped,
      error: null,
    };

    res.json(response);
  } catch (err) {
    const response: ApiResponse<null> = {
      data: null,
      error: err instanceof Error ? err.message : "Unknown error",
    };
    res.status(500).json(response);
  }
}

/**
 * POST /api/posts
 */
export async function createPost(req: Request, res: Response) {
  try {
    const { title, content, published, authorId, tagIds }: CreatePostBody =
      req.body;

    if (!title || !content || !authorId) {
      const response: ApiResponse<null> = {
        data: null,
        error: "title, content, and authorId are required",
      };
      return res.status(400).json(response);
    }

    const post = await prisma.post.create({
      data: {
        title,
        content,
        published: published ?? false,
        authorId,
        tags: tagIds
          ? { create: tagIds.map((tagId) => ({ tagId })) }
          : undefined,
      },
      include: {
        author: true,
        tags: { include: { tag: true } },
      },
    });

    const shaped = {
      ...post,
      tags: post.tags.map((pt) => pt.tag),
    };

    const response: ApiResponse<typeof shaped> = {
      data: shaped,
      error: null,
    };

    res.status(201).json(response);
  } catch (err) {
    const response: ApiResponse<null> = {
      data: null,
      error: err instanceof Error ? err.message : "Unknown error",
    };
    res.status(500).json(response);
  }
}
