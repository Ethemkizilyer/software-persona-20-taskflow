const priorities = new Set(["low", "medium", "high"]);
const statuses = new Set(["todo", "in_progress", "completed"]);

export function validateTask({ partial = false } = {}) {
  return (req, res, next) => {
    const body = req.body ?? {};
    const errors = [];
    const required = partial ? [] : ["title", "description", "priority", "assignee"];

    for (const field of required) {
      if (typeof body[field] !== "string" || !body[field].trim()) {
        errors.push(`${field} is required and must be a non-empty string.`);
      }
    }

    for (const field of ["title", "description", "assignee"]) {
      if (field in body && (typeof body[field] !== "string" || !body[field].trim())) {
        errors.push(`${field} must be a non-empty string.`);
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
