import { randomUUID } from "node:crypto";

const seedTasks = [
  {
    id: "task-001",
    title: "API gereksinimlerini netlestir",
    description: "Gorev modulu endpoint ve alan listesini tamamla.",
    assignee: "Musa",
    status: "in_progress",
    priority: "high",
    createdAt: "2026-12-01T09:00:00.000Z",
  },
  {
    id: "task-002",
    title: "Postman koleksiyonunu hazirla",
    description: "CRUD isteklerini ve beklenen yanitlari kaydet.",
    assignee: "Ayse",
    status: "todo",
    priority: "medium",
    createdAt: "2026-12-02T10:30:00.000Z",
  },
  {
    id: "task-003",
    title: "README kurulum adimlarini yaz",
    description: "Gelistirici icin calistirma notlarini tamamla.",
    assignee: "Musa",
    status: "completed",
    priority: "low",
    createdAt: "2026-12-03T14:15:00.000Z",
  },
];

export function createTaskStore(initialTasks = seedTasks) {
  const tasks = new Map(initialTasks.map((task) => [task.id, structuredClone(task)]));

  return {
    list() {
      return [...tasks.values()].map((task) => structuredClone(task));
    },
    get(id) {
      const task = tasks.get(id);
      return task ? structuredClone(task) : null;
    },
    create(input) {
      const task = {
        id: randomUUID(),
        title: input.title.trim(),
        description: input.description.trim(),
        assignee: input.assignee.trim(),
        status: input.status ?? "todo",
        priority: input.priority,
        createdAt: new Date().toISOString(),
      };
      tasks.set(task.id, task);
      return structuredClone(task);
    },
    update(id, input) {
      const current = tasks.get(id);
      if (!current) return null;

      const updated = { ...current };
      for (const field of ["title", "description", "assignee"]) {
        if (field in input) updated[field] = input[field].trim();
      }
      for (const field of ["status", "priority"]) {
        if (field in input) updated[field] = input[field];
      }
      tasks.set(id, updated);
      return structuredClone(updated);
    },
    replace(id, input) {
      const current = tasks.get(id);
      if (!current) return null;

      const replacement = {
        id: current.id,
        title: input.title.trim(),
        description: input.description.trim(),
        assignee: input.assignee.trim(),
        status: input.status ?? "todo",
        priority: input.priority,
        createdAt: current.createdAt,
      };
      tasks.set(id, replacement);
      return structuredClone(replacement);
    },
    delete(id) {
      return tasks.delete(id);
    },
  };
}
