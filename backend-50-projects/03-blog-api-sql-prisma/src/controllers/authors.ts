import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { ApiResponse } from "../types";

const prisma = new PrismaClient();

/**
 * GET /api/authors
 * Returns all authors with their post count via Prisma _count.
 */
export async function getAuthors(_req: Request, res: Response) {
  try {
    const authors = await prisma.author.findMany({
      include: {
        _count: { select: { posts: true } },
      },
      orderBy: { name: "asc" },
    });

    const response: ApiResponse<typeof authors> = {
      data: authors,
      error: null,
      meta: { count: authors.length },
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
 * GET /api/authors/:id
 * Returns a single author with all their posts.
 */
export async function getAuthorById(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      const response: ApiResponse<null> = {
        data: null,
        error: "Invalid author ID",
      };
      return res.status(400).json(response);
    }

    const author = await prisma.author.findUnique({
      where: { id },
      include: {
        posts: {
          include: {
            tags: { include: { tag: true } },
          },
          orderBy: { createdAt: "desc" },
        },
        _count: { select: { posts: true } },
      },
    });

    if (!author) {
      const response: ApiResponse<null> = {
        data: null,
        error: "Author not found",
      };
      return res.status(404).json(response);
    }

    // Flatten tag junction in each post
    const shaped = {
      ...author,
      posts: author.posts.map((p) => ({
        ...p,
        tags: p.tags.map((pt) => pt.tag),
      })),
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
