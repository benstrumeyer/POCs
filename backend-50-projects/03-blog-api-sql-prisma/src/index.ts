import express from "express";
import postRoutes from "./routes/posts";
import authorRoutes from "./routes/authors";

const app = express();
const PORT = process.env.PORT || 3003;

app.use(express.json());

// Routes
app.use("/api/posts", postRoutes);
app.use("/api/authors", authorRoutes);

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Blog API running on http://localhost:${PORT}`);
});

export default app;
