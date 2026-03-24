import dotenv from "dotenv";
dotenv.config();

import express from "express";
import authRoutes from "./routes/auth";
import articleRoutes from "./routes/articles";
import commentRoutes from "./routes/comments";
import userRoutes from "./routes/users";
import { fail } from "./types";

const app = express();
const PORT = parseInt(process.env.PORT || "3006", 10);

// Body parsing
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/articles", articleRoutes);
app.use("/articles/:articleId/comments", commentRoutes);
app.use("/users", userRoutes);

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 404
app.use((_req, res) => {
  res.status(404).json(fail("Route not found."));
});

// Global error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error("Unhandled error:", err);
  res.status(500).json(fail("Internal server error."));
});

app.listen(PORT, () => {
  console.log(`RBAC CMS API running on http://localhost:${PORT}`);
  console.log("");
  console.log("Routes:");
  console.log("  POST   /auth/register");
  console.log("  POST   /auth/login");
  console.log("  GET    /auth/profile");
  console.log("  GET    /articles");
  console.log("  GET    /articles/:id");
  console.log("  POST   /articles");
  console.log("  PUT    /articles/:id");
  console.log("  DELETE /articles/:id");
  console.log("  GET    /articles/:articleId/comments");
  console.log("  POST   /articles/:articleId/comments");
  console.log("  DELETE /articles/:articleId/comments/:id");
  console.log("  GET    /users          (admin)");
  console.log("  GET    /users/:id      (admin)");
  console.log("  PUT    /users/:id/role (admin)");
  console.log("  DELETE /users/:id      (admin)");
});

export default app;
