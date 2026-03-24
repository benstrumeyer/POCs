import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { books } from "../data/store";
import { ApiResponse, Book, BookInput, BookQueryParams } from "../types";

// ── Helpers ──

function envelope<T>(
  data: T | null,
  error: string | null = null,
  meta: Record<string, unknown> | null = null
): ApiResponse<T> {
  return { data, error, meta };
}

function validateBookInput(body: Record<string, unknown>): string | null {
  const required: (keyof BookInput)[] = [
    "title",
    "author",
    "genre",
    "price",
    "isbn",
  ];
  for (const field of required) {
    if (body[field] === undefined || body[field] === null || body[field] === "") {
      return `Missing required field: ${field}`;
    }
  }

  if (typeof body.title !== "string") return "title must be a string";
  if (typeof body.author !== "string") return "author must be a string";
  if (typeof body.genre !== "string") return "genre must be a string";
  if (typeof body.isbn !== "string") return "isbn must be a string";
  if (typeof body.price !== "number" || body.price < 0)
    return "price must be a non-negative number";

  return null; // valid
}

// ── GET /api/books ──

export function getAllBooks(req: Request, res: Response): void {
  const { author, genre, minPrice, maxPrice, sort } =
    req.query as unknown as BookQueryParams;

  let result = [...books];

  // ── Filtering ──
  if (author) {
    const lowerAuthor = author.toLowerCase();
    result = result.filter((b) => b.author.toLowerCase().includes(lowerAuthor));
  }
  if (genre) {
    const lowerGenre = genre.toLowerCase();
    result = result.filter((b) => b.genre.toLowerCase().includes(lowerGenre));
  }
  if (minPrice !== undefined) {
    const min = parseFloat(minPrice);
    if (isNaN(min)) {
      res.status(400).json(envelope(null, "minPrice must be a number"));
      return;
    }
    result = result.filter((b) => b.price >= min);
  }
  if (maxPrice !== undefined) {
    const max = parseFloat(maxPrice);
    if (isNaN(max)) {
      res.status(400).json(envelope(null, "maxPrice must be a number"));
      return;
    }
    result = result.filter((b) => b.price <= max);
  }

  // ── Sorting ──
  if (sort) {
    const [field, direction] = sort.split(":");
    const validFields: (keyof Book)[] = ["title", "author", "genre", "price"];
    if (!validFields.includes(field as keyof Book)) {
      res
        .status(400)
        .json(envelope(null, `Invalid sort field: ${field}. Use one of: ${validFields.join(", ")}`));
      return;
    }
    const dir = direction === "desc" ? -1 : 1;
    result.sort((a, b) => {
      const aVal = a[field as keyof Book];
      const bVal = b[field as keyof Book];
      if (typeof aVal === "string" && typeof bVal === "string") {
        return aVal.localeCompare(bVal) * dir;
      }
      return ((aVal as number) - (bVal as number)) * dir;
    });
  }

  res.status(200).json(envelope(result, null, { total: result.length }));
}

// ── GET /api/books/:id ──

export function getBookById(req: Request, res: Response): void {
  const book = books.find((b) => b.id === req.params.id);
  if (!book) {
    res.status(404).json(envelope(null, "Book not found"));
    return;
  }
  res.status(200).json(envelope(book));
}

// ── POST /api/books ──

export function createBook(req: Request, res: Response): void {
  const validationError = validateBookInput(req.body);
  if (validationError) {
    res.status(400).json(envelope(null, validationError));
    return;
  }

  const newBook: Book = {
    id: uuidv4(),
    title: req.body.title,
    author: req.body.author,
    genre: req.body.genre,
    price: req.body.price,
    isbn: req.body.isbn,
  };

  books.push(newBook);
  res.status(201).json(envelope(newBook));
}

// ── PUT /api/books/:id ──

export function updateBook(req: Request, res: Response): void {
  const index = books.findIndex((b) => b.id === req.params.id);
  if (index === -1) {
    res.status(404).json(envelope(null, "Book not found"));
    return;
  }

  const validationError = validateBookInput(req.body);
  if (validationError) {
    res.status(400).json(envelope(null, validationError));
    return;
  }

  const updatedBook: Book = {
    id: books[index].id, // preserve original id
    title: req.body.title,
    author: req.body.author,
    genre: req.body.genre,
    price: req.body.price,
    isbn: req.body.isbn,
  };

  books[index] = updatedBook;
  res.status(200).json(envelope(updatedBook));
}

// ── DELETE /api/books/:id ──

export function deleteBook(req: Request, res: Response): void {
  const index = books.findIndex((b) => b.id === req.params.id);
  if (index === -1) {
    res.status(404).json(envelope(null, "Book not found"));
    return;
  }

  books.splice(index, 1);
  res.status(204).send();
}
