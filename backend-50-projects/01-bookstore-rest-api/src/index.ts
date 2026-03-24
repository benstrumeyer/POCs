import express from "express";
import booksRouter from "./routes/books";

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──
app.use(express.json());

// ── Routes ──
app.use("/api/books", booksRouter);

// ── 404 catch-all ──
app.use((_req, res) => {
  res.status(404).json({
    data: null,
    error: "Route not found",
    meta: null,
  });
});

// ── Start ──
app.listen(PORT, () => {
  console.log(`Bookstore API running on http://localhost:${PORT}`);
});
