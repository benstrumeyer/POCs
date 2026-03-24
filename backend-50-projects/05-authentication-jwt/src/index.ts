import dotenv from "dotenv";
dotenv.config();

import express from "express";
import authRoutes from "./routes/auth";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/auth", authRoutes);

// Health check
app.get("/health", (_req, res) => {
  res.json({ data: { status: "ok" }, error: null, meta: null });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;
