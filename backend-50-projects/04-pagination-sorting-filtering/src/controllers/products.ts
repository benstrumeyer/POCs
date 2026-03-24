import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import {
  parseOffsetParams,
  parseCursorParams,
  parseSortParams,
  parseFilterParams,
  buildWhereClause,
  buildOrderByClause,
  encodeCursor,
  decodeCursor,
} from "../utils/pagination";
import { OffsetPaginatedResponse, CursorPaginatedResponse } from "../types";

const prisma = new PrismaClient();

export async function getProductsOffset(req: Request, res: Response) {
  try {
    const pagination = parseOffsetParams(req.query as Record<string, any>);
    const sortFields = parseSortParams(req.query as Record<string, any>);
    const filter = parseFilterParams(req.query as Record<string, any>);

    const where = buildWhereClause(filter);
    const orderBy = buildOrderByClause(sortFields);
    const skip = (pagination.page - 1) * pagination.limit;

    const [data, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip,
        take: pagination.limit,
      }),
      prisma.product.count({ where }),
    ]);

    const totalPages = Math.ceil(total / pagination.limit);

    const response: OffsetPaginatedResponse<typeof data[0]> = {
      data,
      meta: {
        page: pagination.page,
        limit: pagination.limit,
        total,
        totalPages,
        hasMore: pagination.page < totalPages,
      },
    };

    res.json(response);
  } catch (error) {
    console.error("Error fetching products (offset):", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function getProductsCursor(req: Request, res: Response) {
  try {
    const pagination = parseCursorParams(req.query as Record<string, any>);
    const sortFields = parseSortParams(req.query as Record<string, any>);
    const filter = parseFilterParams(req.query as Record<string, any>);

    const where = buildWhereClause(filter);
    const orderBy = buildOrderByClause(sortFields);

    // For cursor-based pagination, fetch one extra to determine hasMore
    const take = pagination.limit + 1;

    const cursorClause = pagination.cursor
      ? { cursor: { id: decodeCursor(pagination.cursor) }, skip: 1 }
      : {};

    const data = await prisma.product.findMany({
      where,
      orderBy,
      take,
      ...cursorClause,
    });

    const hasMore = data.length > pagination.limit;
    const results = hasMore ? data.slice(0, pagination.limit) : data;
    const lastItem = results[results.length - 1];
    const nextCursor = hasMore && lastItem ? encodeCursor(lastItem.id) : null;

    const response: CursorPaginatedResponse<typeof results[0]> = {
      data: results,
      meta: {
        limit: pagination.limit,
        nextCursor,
        hasMore,
      },
    };

    res.json(response);
  } catch (error) {
    console.error("Error fetching products (cursor):", error);
    res.status(500).json({ error: "Internal server error" });
  }
}
