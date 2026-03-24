import { Prisma } from "@prisma/client";
import {
  OffsetPaginationParams,
  CursorPaginationParams,
  SortField,
  ProductFilter,
} from "../types";

const ALLOWED_SORT_FIELDS = new Set([
  "name",
  "price",
  "category",
  "createdAt",
  "inStock",
]);

const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

export function parseOffsetParams(query: Record<string, any>): OffsetPaginationParams {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(MAX_LIMIT, Math.max(1, parseInt(query.limit, 10) || DEFAULT_LIMIT));
  return { page, limit };
}

export function parseCursorParams(query: Record<string, any>): CursorPaginationParams {
  const limit = Math.min(MAX_LIMIT, Math.max(1, parseInt(query.limit, 10) || DEFAULT_LIMIT));
  const cursor = query.cursor && typeof query.cursor === "string" ? query.cursor : undefined;
  return { cursor, limit };
}

export function parseSortParams(query: Record<string, any>): SortField[] {
  const sortParam = query.sort;
  if (!sortParam || typeof sortParam !== "string") {
    return [{ field: "createdAt", direction: "desc" }];
  }

  const fields: SortField[] = [];

  for (const part of sortParam.split(",")) {
    const [field, dir] = part.trim().split(":");
    if (ALLOWED_SORT_FIELDS.has(field)) {
      const direction = dir === "asc" || dir === "desc" ? dir : "asc";
      fields.push({ field, direction });
    }
  }

  return fields.length > 0 ? fields : [{ field: "createdAt", direction: "desc" }];
}

export function parseFilterParams(query: Record<string, any>): ProductFilter {
  const filter: ProductFilter = {};

  if (query.minPrice !== undefined) {
    const val = parseFloat(query.minPrice);
    if (!isNaN(val)) filter.minPrice = val;
  }

  if (query.maxPrice !== undefined) {
    const val = parseFloat(query.maxPrice);
    if (!isNaN(val)) filter.maxPrice = val;
  }

  if (query.category && typeof query.category === "string") {
    filter.category = query.category;
  }

  if (query.inStock !== undefined) {
    filter.inStock = query.inStock === "true";
  }

  if (query.search && typeof query.search === "string") {
    filter.search = query.search;
  }

  return filter;
}

export function buildWhereClause(filter: ProductFilter): Prisma.ProductWhereInput {
  const where: Prisma.ProductWhereInput = {};
  const andConditions: Prisma.ProductWhereInput[] = [];

  if (filter.minPrice !== undefined) {
    andConditions.push({ price: { gte: filter.minPrice } });
  }

  if (filter.maxPrice !== undefined) {
    andConditions.push({ price: { lte: filter.maxPrice } });
  }

  if (filter.category) {
    where.category = filter.category;
  }

  if (filter.inStock !== undefined) {
    where.inStock = filter.inStock;
  }

  if (filter.search) {
    andConditions.push({
      OR: [
        { name: { contains: filter.search } },
        { description: { contains: filter.search } },
      ],
    });
  }

  if (andConditions.length > 0) {
    where.AND = andConditions;
  }

  return where;
}

export function buildOrderByClause(
  sortFields: SortField[]
): Prisma.ProductOrderByWithRelationInput[] {
  return sortFields.map((sf) => ({
    [sf.field]: sf.direction,
  }));
}

export function encodeCursor(id: string): string {
  return Buffer.from(id).toString("base64url");
}

export function decodeCursor(cursor: string): string {
  return Buffer.from(cursor, "base64url").toString("utf-8");
}
