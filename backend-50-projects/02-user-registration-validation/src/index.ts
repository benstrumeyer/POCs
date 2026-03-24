import express from "express";
import userRoutes from "./routes/users";
import { ApiResponse } from "./types";

const app = express();
const PORT = process.env.PORT || 3000;

// ── Global Middleware ────────────────────────────────────────────────
app.use(express.json());

// ── Routes ───────────────────────────────────────────────────────────
app.use("/api/users", userRoutes);

// ── Health Check ─────────────────────────────────────────────────────
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// ── 404 Catch-All ────────────────────────────────────────────────────
app.use((_req, res) => {
  const response: ApiResponse = {
    data: null,
    error: { code: "NOT_FOUND", message: "Route not found" },
    meta: null,
  };
  res.status(404).json(response);
});

// ── Start ────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;
