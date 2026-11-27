const { tasks, getNextId } = require("../data");

function listTasks(req, res) {
  let result = [...tasks];

  if (req.query.completed !== undefined) {
    const value = req.query.completed.toLowerCase();
    if (!["true", "false"].includes(value)) {
      return res.status(400).json({ success: false, message: "completed must be true or false" });
    }
    result = result.filter(task => task.completed === (value === "true"));
  }

  if (req.query.q) {
    const term = req.query.q.toLowerCase();
    result = result.filter(task =>
      task.title.toLowerCase().includes(term) ||
      task.description.toLowerCase().includes(term)
    );
  }

  const sortBy = req.query.sortBy || "id";
  if (!["id", "title"].includes(sortBy)) {
    return res.status(400).json({ success: false, message: "sortBy must be id or title" });
  }
  result.sort((a, b) => {
    const comparison = typeof a[sortBy] === "string"
      ? a[sortBy].localeCompare(b[sortBy])
      : a[sortBy] - b[sortBy];
    return req.query.order === "desc" ? -comparison : comparison;
  });

  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
  const total = result.length;
  const start = (page - 1) * limit;
  const paginated = result.slice(start, start + limit);

  return res.status(200).json({
    success: true,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    data: paginated
  });
}

function getTask(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ success: false, message: "Task id must be a positive integer" });
  }
  const task = tasks.find(item => item.id === id);
  if (!task) return res.status(404).json({ success: false, message: "Task not found" });
  return res.status(200).json({ success: true, data: task });
}

function validateTask(body, partial = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return "Request body must be a JSON object";
  if (!partial || body.title !== undefined) {
    if (typeof body.title !== "string" || !body.title.trim()) return "title is required and must be a non-empty string";
  }
  if (!partial || body.description !== undefined) {
    if (typeof body.description !== "string" || !body.description.trim()) return "description is required and must be a non-empty string";
  }
  if (body.completed !== undefined && typeof body.completed !== "boolean") return "completed must be a boolean";
  return null;
}

function createTask(req, res) {
  const error = validateTask(req.body);
  if (error) return res.status(400).json({ success: false, message: error });

  const task = {
    id: getNextId(),
    title: req.body.title.trim(),
    description: req.body.description.trim(),
    completed: req.body.completed ?? false
  };
  tasks.push(task);
  return res.status(201).json({ success: true, message: "Task created", data: task });
}

function updateTask(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ success: false, message: "Task id must be a positive integer" });
  }
  const task = tasks.find(item => item.id === id);
  if (!task) return res.status(404).json({ success: false, message: "Task not found" });

  const error = validateTask(req.body, true);
  if (error) return res.status(400).json({ success: false, message: error });
  if (req.body.title !== undefined) task.title = req.body.title.trim();
  if (req.body.description !== undefined) task.description = req.body.description.trim();
  if (req.body.completed !== undefined) task.completed = req.body.completed;

  return res.status(200).json({ success: true, message: "Task updated", data: task });
}

function deleteTask(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ success: false, message: "Task id must be a positive integer" });
  }
  const index = tasks.findIndex(item => item.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: "Task not found" });
  const deleted = tasks.splice(index, 1)[0];
  return res.status(200).json({ success: true, message: "Task deleted", data: deleted });
}

module.exports = { listTasks, getTask, createTask, updateTask, deleteTask };
