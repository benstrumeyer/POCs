import express from "express";
import productRoutes from "./routes/products";

const app = express();
const PORT = process.env.PORT || 3004;

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/products", productRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`  GET /api/products/offset?page=1&limit=20&sort=price:asc,name:desc&minPrice=10&maxPrice=50&category=electronics`);
  console.log(`  GET /api/products/cursor?cursor=xxx&limit=20&sort=price:asc&category=electronics`);
});
