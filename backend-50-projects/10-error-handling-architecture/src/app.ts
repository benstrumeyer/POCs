import express from "express";
import reservationRoutes from "./routes/reservations";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(express.json());

// Routes
app.use("/api/reservations", reservationRoutes);

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// 404 catch-all for unmatched routes
app.use((_req, res) => {
  res.status(404).json({
    data: null,
    error: {
      code: "ROUTE_NOT_FOUND",
      message: "The requested endpoint does not exist",
    },
    meta: { timestamp: new Date().toISOString() },
  });
});

// Global error handler — must be registered last
app.use(errorHandler);

export default app;
