import { Book } from "../types";

// In-memory book collection, pre-loaded with seed data.
export const books: Book[] = [
  {
    id: "a1b2c3d4-0001-4000-8000-000000000001",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Classic",
    price: 10.99,
    isbn: "978-0-7432-7356-5",
  },
  {
    id: "a1b2c3d4-0002-4000-8000-000000000002",
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    price: 8.99,
    isbn: "978-0-452-28423-4",
  },
  {
    id: "a1b2c3d4-0003-4000-8000-000000000003",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Classic",
    price: 12.5,
    isbn: "978-0-06-112008-4",
  },
  {
    id: "a1b2c3d4-0004-4000-8000-000000000004",
    title: "Dune",
    author: "Frank Herbert",
    genre: "Science Fiction",
    price: 15.0,
    isbn: "978-0-441-17271-9",
  },
  {
    id: "a1b2c3d4-0005-4000-8000-000000000005",
    title: "Neuromancer",
    author: "William Gibson",
    genre: "Science Fiction",
    price: 11.25,
    isbn: "978-0-441-56956-4",
  },
  {
    id: "a1b2c3d4-0006-4000-8000-000000000006",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Classic",
    price: 7.99,
    isbn: "978-0-14-143951-8",
  },
];
