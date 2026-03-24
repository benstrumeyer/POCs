import express from "express";
import tasksRouter from "./routes/tasks";

const app = express();

app.use(express.json());
app.use("/api/tasks", tasksRouter);

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

export default app;
