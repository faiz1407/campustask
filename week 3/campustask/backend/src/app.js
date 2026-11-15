'use strict';

const path = require('path');
const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/tasks');
const { AppError } = require('./errors');

const app = express();

app.use(cors());
app.use(express.json({ limit: '100kb' }));

// Serve the simple front-end from the same origin
app.use(express.static(path.join(__dirname, '..', '..', 'frontend')));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'campustask-api', time: new Date().toISOString() });
});

app.use('/api/tasks', taskRoutes);

// Unknown API routes
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Central error handling: known application errors, malformed JSON, and the rest
app.use((err, req, res, next) => {
  if (err instanceof AppError) {
    const body = { error: err.message };
    if (err.details) body.details = err.details;
    return res.status(err.status).json(body);
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body is not valid JSON' });
  }
  console.error(err);
  return res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
