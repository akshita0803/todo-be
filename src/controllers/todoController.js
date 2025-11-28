const service = require("../services/todoService");

async function listTodos(req, res) {
  try {
    const todos = await service.getTodos();
    res.json(todos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to list todos" });
  }
}

async function getTodo(req, res) {
  try {
    const id = req.params.id;
    const todo = await service.getTodoById(id);
    if (!todo) return res.status(404).json({ message: "Todo not found" });
    res.json(todo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to get todo" });
  }
}

async function createTodo(req, res) {
  try {
    const body = req.body;
    if (!body || !body.title)
      return res.status(400).json({ message: "Missing title" });
    const todo = await service.createTodo({
      title: String(body.title),
      description: body.description,
    });
    res.status(201).json(todo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create todo" });
  }
}

async function updateTodo(req, res) {
  try {
    const id = req.params.id;
    const body = req.body;
    const updated = await service.updateTodo(id, body);
    if (!updated)
      return res.status(404).json({ message: "Todo not found or invalid id" });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update todo" });
  }
}

async function removeTodo(req, res) {
  try {
    const id = req.params.id;
    const ok = await service.deleteTodo(id);
    if (!ok)
      return res.status(404).json({ message: "Todo not found or invalid id" });
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete todo" });
  }
}

module.exports = {
  listTodos,
  getTodo,
  createTodo,
  updateTodo,
  removeTodo,
};
