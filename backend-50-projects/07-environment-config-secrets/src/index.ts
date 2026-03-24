import express from "express";
import { config } from "./config";
import healthRouter from "./routes/health";
import paymentsRouter from "./routes/payments";

const app = express();

// Parse JSON bodies
app.use(express.json());

// CORS — use config values
app.use((_req, res, next) => {
  const origins = config.CORS_ORIGINS;
  res.setHeader("Access-Control-Allow-Origin", origins);
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
});

// Routes
app.use("/api/health", healthRouter);
app.use("/api/payments", paymentsRouter);

// Start server
app.listen(config.PORT, () => {
  console.log(
    `[server] Running in ${config.NODE_ENV} mode on port ${config.PORT}`
  );
});

export default app;
