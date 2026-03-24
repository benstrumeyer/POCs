// ── Book model ──

export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  price: number;
  isbn: string;
}

// Fields the client sends when creating / fully updating a book.
// The server generates the `id`.
export type BookInput = Omit<Book, "id">;

// ── Query parameters for GET /api/books ──

export interface BookQueryParams {
  author?: string;
  genre?: string;
  minPrice?: string; // query params arrive as strings
  maxPrice?: string;
  sort?: string; // e.g. "price:asc" or "title:desc"
}

// ── Standard JSON envelope ──

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  meta: Record<string, unknown> | null;
}
