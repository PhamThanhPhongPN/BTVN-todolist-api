const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

let tasks = [
  { id: 1, title: "Học NodeJS", completed: false },
  { id: 2, title: "Học ExpressJS", completed: true }
];

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.get("/api/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ message: "Không tìm thấy task" });
  }

  res.json(task);
});

app.post("/api/tasks", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Thiếu title" });
  }

  const newTask = {
    id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
    title,
    completed: false
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

app.listen(port, () => {
  console.log(`Server đang chạy tại http://localhost:${port}`);
});
