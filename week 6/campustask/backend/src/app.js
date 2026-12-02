'use strict';

/**
 * @file Express application: middleware, routes and error handling.
 *
 * The app is created and exported without starting a server, so tests can
 * call it directly (see tests/tasks.test.js). server.js starts it.
 */

const path = require('path');
const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/tasks');
const { AppError } = require('./errors');

const app = express();

app.use(cors());
app.use(express.json({ limit: '100kb' }));

// Serve the simple front end from the same origin as the API.
app.use(express.static(path.join(__dirname, '..', '..', 'frontend')));

/** GET /api/health: used by monitors and deployment checks. */
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'campustask-api', time: new Date().toISOString() });
});

app.use('/api/tasks', taskRoutes);

// Any other /api path is unknown.
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

/**
 * Central error handler: application errors, malformed JSON, and the rest.
 *
 * Express recognises error handlers by their four parameters, so `next` must
 * stay in the signature even though it is not used.
 *
 * @param {Error} err - The error thrown by a route or middleware.
 * @param {object} req - Express request.
 * @param {object} res - Express response.
 * @param {Function} next - Next middleware (unused).
 */
app.use((err, req, res, next) => {
  if (err instanceof AppError) {
    const body = { error: err.message };
    if (err.details) body.details = err.details;
    return res.status(err.status).json(body);
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body is not valid JSON' });
  }
  console.error(err); // Details go to the log only, never to the client.
  return res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
