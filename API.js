const express = require("express");
const app = express();
const port = 3000;

// Middleware untuk membaca JSON dari body request
app.use(express.json());

// Data disimpan sementara di array
let tasks = [];
let nextId = 1;

// === Route: Membuat tugas baru (POST /tasks) ===
app.post("/tasks", (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const newTask = {
    id: nextId++,
    title,
    description: description || "",
    completed: false,
  };

  tasks.push(newTask);
  res.status(201).json({
    message: "Task created successfully",
    task: newTask,
  });
});

// === Route: Melihat semua tugas (GET /tasks) ===
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// === Route: Melihat tugas berdasarkan ID (GET /tasks/:id) ===
app.get("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
});

// === Route: Mengupdate tugas berdasarkan ID (PUT /tasks/:id) ===
app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title, description, completed } = req.body;

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (completed !== undefined) task.completed = completed;

  res.json({
    message: "Task updated successfully",
    task,
  });
});

// === Route: Menghapus tugas berdasarkan ID (DELETE /tasks/:id) ===
app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  const deletedTask = tasks.splice(index, 1);
  res.json({
    message: "Task deleted successfully",
    task: deletedTask[0],
  });
});

// Jalankan server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
