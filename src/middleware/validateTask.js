const priorities = new Set(["low", "medium", "high"]);
const statuses = new Set(["todo", "in_progress", "completed"]);
const taskFields = new Set(["title", "description", "priority", "assignee", "status"]);
const textLimits = { title: 120, description: 1000, assignee: 80 };

export function validateTask({ partial = false } = {}) {
  return (req, res, next) => {
    const body = req.body ?? {};
    const errors = [];
    const required = partial ? [] : ["title", "description", "priority", "assignee"];

    if (typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({
        error: "Validation failed.",
        details: ["Request body must be a JSON object."],
      });
    }

    for (const field of Object.keys(body)) {
      if (!taskFields.has(field)) errors.push(`${field} is not a writable task field.`);
    }

    for (const field of required) {
      if (typeof body[field] !== "string" || !body[field].trim()) {
        errors.push(`${field} is required and must be a non-empty string.`);
      }
    }

    for (const field of ["title", "description", "assignee"]) {
      if (field in body && (typeof body[field] !== "string" || !body[field].trim())) {
        errors.push(`${field} must be a non-empty string.`);
      }
      if (typeof body[field] === "string" && body[field].trim().length > textLimits[field]) {
        errors.push(`${field} must be at most ${textLimits[field]} characters.`);
      }
    }

    if ("priority" in body && !priorities.has(body.priority)) {
      errors.push("priority must be one of: low, medium, high.");
    }

    if ("status" in body && !statuses.has(body.status)) {
      errors.push("status must be one of: todo, in_progress, completed.");
    }

    if (partial && Object.keys(body).length === 0) {
      errors.push("At least one task field must be provided.");
    }

    if (errors.length) {
      return res.status(400).json({ error: "Validation failed.", details: errors });
    }

    next();
  };
}

export function validateTaskListQuery(req, res, next) {
  const errors = [];
  const { status, priority, assignee, sort, page, limit } = req.query;

  if (status !== undefined && !statuses.has(status)) {
    errors.push("status must be one of: todo, in_progress, completed.");
  }
  if (priority !== undefined && !priorities.has(priority)) {
    errors.push("priority must be one of: low, medium, high.");
  }
  if (assignee !== undefined && (typeof assignee !== "string" || !assignee.trim())) {
    errors.push("assignee must be a non-empty string.");
  }
  if (sort !== undefined && !["priority", "createdAt", "title"].includes(sort)) {
    errors.push("sort must be one of: priority, createdAt, title.");
  }

  for (const [name, value, max] of [["page", page, Number.MAX_SAFE_INTEGER], ["limit", limit, 100]]) {
    if (value === undefined) continue;
    const parsed = typeof value === "string" ? Number(value) : NaN;
    if (!Number.isSafeInteger(parsed) || parsed < 1 || parsed > max) {
      errors.push(`${name} must be an integer between 1 and ${max}.`);
    }
  }

  if (errors.length) {
    return res.status(400).json({ error: "Validation failed.", details: errors });
  }
  next();
}
