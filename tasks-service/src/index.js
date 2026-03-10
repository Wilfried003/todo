const express = require('express');
const cors = require('cors');
const { v4: uuid } = require('uuid');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// In-memory store for demo (replace with DB later)
let tasks = [];

// list tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// create task
app.post('/tasks', (req, res) => {
  const { title, description, state } = req.body;
  const task = { id: uuid(), title, description: description || '', state: state || 'todo' };
  tasks.push(task);
  res.status(201).json(task);
});

// update task
app.patch('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, state } = req.body;
  let updated;
  tasks = tasks.map(t => {
    if (t.id === id) {
      updated = { ...t, title: title ?? t.title, description: description ?? t.description, state: state ?? t.state };
      return updated;
    }
    return t;
  });
  if (updated) return res.json(updated);
  res.status(404).json({ error: 'Not found' });
});

// delete task
app.delete('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const before = tasks.length;
  tasks = tasks.filter(t => t.id !== id);
  if (tasks.length < before) return res.status(204).end();
  res.status(404).json({ error: 'Not found' });
});

app.listen(port, () => {
  console.log(`tasks service listening at http://localhost:${port}`);
});
