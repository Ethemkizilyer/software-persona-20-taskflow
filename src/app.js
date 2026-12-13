import { readFileSync } from "node:fs";
import express from "express";
import swaggerUi from "swagger-ui-express";
import { createTaskStore } from "./data/taskStore.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { createTaskRouter } from "./routes/tasks.js";

const openApiDocument = JSON.parse(
  readFileSync(new URL("../docs/openapi.json", import.meta.url), "utf8"),
);

export function createApp({
  store = createTaskStore(),
  log = console.log,
  errorLog = console.error,
} = {}) {
  const app = express();

  app.use(requestLogger(log));
  app.use(express.json({ limit: "100kb" }));
  app.get("/health", (_req, res) => res.json({ status: "ok", service: "TaskFlow API" }));
  app.get("/openapi.json", (_req, res) => res.json(openApiDocument));
  app.use(
    "/docs",
    swaggerUi.serve,
    swaggerUi.setup(openApiDocument, {
      customSiteTitle: "TaskFlow API - Swagger UI",
      explorer: true,
    }),
  );
  app.use("/tasks", createTaskRouter(store));
  app.get("/reports/summary", (_req, res) => {
    const tasks = store.list();
    res.json({
      total: tasks.length,
      completed: tasks.filter((task) => task.status === "completed").length,
      pending: tasks.filter((task) => task.status !== "completed").length,
    });
  });
  app.get("/reports/completed", (_req, res) => {
    const tasks = store.list().filter((task) => task.status === "completed");
    res.json({ data: tasks, count: tasks.length });
  });
  app.get("/reports/pending", (_req, res) => {
    const tasks = store.list().filter((task) => task.status !== "completed");
    res.json({ data: tasks, count: tasks.length });
  });

  app.use((_req, res) => res.status(404).json({ error: "Route not found." }));
  app.use((error, _req, res, _next) => {
    if (error instanceof SyntaxError && "body" in error) {
      return res.status(400).json({ error: "Request body must contain valid JSON." });
    }
    errorLog(error);
    res.status(500).json({ error: "Internal server error." });
  });

  return app;
}
