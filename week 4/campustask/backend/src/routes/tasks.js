'use strict';

/**
 * @file HTTP routes for /api/tasks.
 *
 * Routes stay thin: they translate HTTP into service calls and back. Errors
 * thrown by the service are handled by the error middleware in app.js.
 */

const express = require('express');
const taskService = require('../services/taskService');

const router = express.Router();

/** GET /api/tasks?status=todo&priority=high&course=DBMS&overdue=true&sort=dueDate */
router.get('/', (req, res) => {
  const tasks = taskService.list(req.query);
  res.json({ count: tasks.length, data: tasks });
});

/** GET /api/tasks/:id */
router.get('/:id', (req, res) => {
  res.json({ data: taskService.get(req.params.id) });
});

/** POST /api/tasks */
router.post('/', (req, res) => {
  res.status(201).json({ data: taskService.create(req.body) });
});

/** PATCH /api/tasks/:id */
router.patch('/:id', (req, res) => {
  res.json({ data: taskService.update(req.params.id, req.body) });
});

/** DELETE /api/tasks/:id */
router.delete('/:id', (req, res) => {
  taskService.remove(req.params.id);
  res.status(204).send();
});

module.exports = router;
