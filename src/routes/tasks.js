import { Router } from "express";
import { validateTask, validateTaskListQuery } from "../middleware/validateTask.js";

const priorityRank = { low: 1, medium: 2, high: 3 };

export function createTaskRouter(store) {
  const router = Router();

  router.get("/search", (req, res) => {
    const keyword = typeof req.query.keyword === "string" ? req.query.keyword.trim().toLowerCase() : "";
    if (!keyword || keyword.length > 100) {
      return res.status(400).json({
        error: "Validation failed.",
        details: ["keyword must contain 1 to 100 characters."],
      });
    }
    const tasks = store.list().filter((task) =>
      `${task.title} ${task.description} ${task.assignee}`.toLowerCase().includes(keyword),
    );
    res.json({ data: tasks, count: tasks.length });
  });

  router.get("/assignee/:assignee", (req, res) => {
    const assignee = req.params.assignee.toLowerCase();
    const tasks = store.list().filter((task) => task.assignee.toLowerCase() === assignee);
    res.json({ data: tasks, count: tasks.length });
  });

  router.get("/", validateTaskListQuery, (req, res) => {
    let tasks = store.list();
    for (const field of ["status", "priority"]) {
      if (req.query[field]) {
        tasks = tasks.filter((task) => task[field] === req.query[field]);
      }
    }
    if (req.query.assignee) {
      tasks = tasks.filter(
        (task) => task.assignee.toLowerCase() === String(req.query.assignee).toLowerCase(),
      );
    }

    const sort = req.query.sort;
    if (sort === "priority") tasks.sort((a, b) => priorityRank[b.priority] - priorityRank[a.priority]);
    if (sort === "createdAt") tasks.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (sort === "title") tasks.sort((a, b) => a.title.localeCompare(b.title));

    const total = tasks.length;
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || total || 1));
    if (req.query.page || req.query.limit) {
      tasks = tasks.slice((page - 1) * limit, page * limit);
    }
    res.json({ data: tasks, count: tasks.length, total, page, limit });
  });

  router.get("/:id", (req, res) => {
    const task = store.get(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found." });
    res.json({ data: task });
  });

  router.post("/", validateTask(), (req, res) => {
    const task = store.create(req.body);
    res.status(201).json({ data: task });
  });

  router.patch("/:id", validateTask({ partial: true }), (req, res) => {
    const task = store.update(req.params.id, req.body);
    if (!task) return res.status(404).json({ error: "Task not found." });
    res.json({ data: task });
  });

  router.put("/:id", validateTask(), (req, res) => {
    const task = store.replace(req.params.id, req.body);
    if (!task) return res.status(404).json({ error: "Task not found." });
    res.json({ data: task });
  });

  router.delete("/:id", (req, res) => {
    if (!store.delete(req.params.id)) {
      return res.status(404).json({ error: "Task not found." });
    }
    res.status(204).end();
  });

  return router;
}
