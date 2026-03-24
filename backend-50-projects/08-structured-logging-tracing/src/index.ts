import express from "express";
import rootLogger from "./lib/logger";
import { requestIdMiddleware } from "./middleware/requestId";
import { requestLoggerMiddleware } from "./middleware/requestLogger";
import ordersRouter from "./routes/orders";

const app = express();
const PORT = process.env.PORT || 3000;

// Body parsing
app.use(express.json());

// Request ID must come first — it sets up AsyncLocalStorage context
app.use(requestIdMiddleware);

// Request logging (runs inside the AsyncLocalStorage context)
app.use(requestLoggerMiddleware);

// Routes
app.use("/api/orders", ordersRouter);

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Global error handler
app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    rootLogger.error(
      {
        event: "unhandled_error",
        error: err.message,
        stack: err.stack,
      },
      `Unhandled error: ${err.message}`
    );
    res.status(500).json({ error: "Internal server error" });
  }
);

app.listen(PORT, () => {
  rootLogger.info(
    { event: "server_started", port: PORT },
    `Order processing API listening on port ${PORT}`
  );
});

export default app;
