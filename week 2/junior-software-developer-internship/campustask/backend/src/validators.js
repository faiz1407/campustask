'use strict';

const PRIORITIES = ['low', 'medium', 'high'];
const STATUSES = ['todo', 'in-progress', 'done'];
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isValidDate(value) {
  if (typeof value !== 'string' || !DATE_PATTERN.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value);
}

/**
 * Validates a task payload.
 * @param {object} body    request body
 * @param {boolean} partial true for PATCH requests (all fields optional)
 * @returns {{ errors: string[], value: object }}
 */
function validateTask(body, partial = false) {
  const errors = [];
  const value = {};
  const data = body && typeof body === 'object' ? body : {};

  if (!partial || data.title !== undefined) {
    if (
      typeof data.title !== 'string' ||
      data.title.trim().length < 3 ||
      data.title.trim().length > 120
    ) {
      errors.push('title is required and must be between 3 and 120 characters');
    } else {
      value.title = data.title.trim();
    }
  }

  if (!partial || data.dueDate !== undefined) {
    if (!isValidDate(data.dueDate)) {
      errors.push('dueDate is required and must be a real date in YYYY-MM-DD format');
    } else {
      value.dueDate = data.dueDate;
    }
  }

  if (data.description !== undefined) {
    if (typeof data.description !== 'string' || data.description.length > 1000) {
      errors.push('description must be a string of at most 1000 characters');
    } else {
      value.description = data.description.trim();
    }
  }

  if (data.course !== undefined) {
    if (
      typeof data.course !== 'string' ||
      data.course.trim().length === 0 ||
      data.course.length > 60
    ) {
      errors.push('course must be a non-empty string of at most 60 characters');
    } else {
      value.course = data.course.trim();
    }
  }

  if (data.priority !== undefined) {
    if (!PRIORITIES.includes(data.priority)) {
      errors.push(`priority must be one of: ${PRIORITIES.join(', ')}`);
    } else {
      value.priority = data.priority;
    }
  }

  if (data.status !== undefined) {
    if (!STATUSES.includes(data.status)) {
      errors.push(`status must be one of: ${STATUSES.join(', ')}`);
    } else {
      value.status = data.status;
    }
  }

  if (partial && Object.keys(data).length === 0) {
    errors.push('request body must contain at least one field to update');
  }

  return { errors, value };
}

module.exports = { validateTask, isValidDate, PRIORITIES, STATUSES };
