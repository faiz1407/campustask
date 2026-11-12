'use strict';

const express = require('express');
const store = require('../store/taskStore');
const { validateTask } = require('../validators');

const router = express.Router();

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

// GET /api/tasks?status=todo&priority=high&course=DBMS&overdue=true&sort=dueDate
router.get('/', (req, res) => {
  const { status, priority, course, overdue, sort } = req.query;
  let tasks = store.findAll();

  if (status) tasks = tasks.filter((t) => t.status === status);
  if (priority) tasks = tasks.filter((t) => t.priority === priority);
  if (course) tasks = tasks.filter((t) => t.course.toLowerCase() === String(course).toLowerCase());
  if (overdue === 'true') {
    tasks = tasks.filter((t) => t.status !== 'done' && t.dueDate < todayIso());
  }

  if (sort === 'priority') {
    tasks.sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] || a.dueDate.localeCompare(b.dueDate));
  } else {
    tasks.sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }

  res.json({ count: tasks.length, data: tasks });
});

// GET /api/tasks/:id
router.get('/:id', (req, res) => {
  const task = store.findById(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  return res.json({ data: task });
});

// POST /api/tasks
router.post('/', (req, res) => {
  const { errors, value } = validateTask(req.body, false);
  if (errors.length) return res.status(400).json({ error: 'Validation failed', details: errors });
  const task = store.create(value);
  return res.status(201).json({ data: task });
});

// PATCH /api/tasks/:id
router.patch('/:id', (req, res) => {
  if (!store.findById(req.params.id)) return res.status(404).json({ error: 'Task not found' });
  const { errors, value } = validateTask(req.body, true);
  if (errors.length) return res.status(400).json({ error: 'Validation failed', details: errors });
  const task = store.update(req.params.id, value);
  return res.json({ data: task });
});

// DELETE /api/tasks/:id
router.delete('/:id', (req, res) => {
  const removed = store.remove(req.params.id);
  if (!removed) return res.status(404).json({ error: 'Task not found' });
  return res.status(204).send();
});

module.exports = router;
