'use strict';

/**
 * @file In-memory task store.
 *
 * Week 1 scope: a simple store that lets the API be demonstrated and tested
 * without a database. The same method names (create, findAll, findById,
 * update, remove) will be kept when this is replaced by a PostgreSQL
 * repository, so services and routes do not need to change.
 */

const { randomUUID } = require('crypto');

/**
 * A task as stored and returned by the API.
 *
 * @typedef {object} Task
 * @property {string} id - Unique identifier (UUID).
 * @property {string} title - Short title, 3 to 120 characters.
 * @property {string} description - Optional notes, may be empty.
 * @property {string} course - Course name, "General" by default.
 * @property {string} dueDate - Due date in YYYY-MM-DD format.
 * @property {'low'|'medium'|'high'} priority - Urgency of the task.
 * @property {'todo'|'in-progress'|'done'} status - Progress of the task.
 * @property {string} createdAt - ISO 8601 timestamp.
 * @property {string} updatedAt - ISO 8601 timestamp.
 */

/** Stores tasks in a Map keyed by id. */
class TaskStore {
  constructor() {
    /** @type {Map<string, Task>} */
    this.tasks = new Map();
  }

  /**
   * Creates a task and applies defaults for optional fields.
   *
   * @param {object} data - Validated task data (title and dueDate are required).
   * @returns {Task} The stored task.
   */
  create(data) {
    const now = new Date().toISOString();
    const task = {
      id: randomUUID(),
      title: data.title,
      description: data.description || '',
      course: data.course || 'General',
      dueDate: data.dueDate,
      priority: data.priority || 'medium',
      status: data.status || 'todo',
      createdAt: now,
      updatedAt: now,
    };
    this.tasks.set(task.id, task);
    return task;
  }

  /** @returns {Task[]} All stored tasks in insertion order. */
  findAll() {
    return Array.from(this.tasks.values());
  }

  /**
   * @param {string} id - Task identifier.
   * @returns {Task|null} The task, or null when it does not exist.
   */
  findById(id) {
    return this.tasks.get(id) || null;
  }

  /**
   * Applies changes to a task. The id can never be changed.
   *
   * @param {string} id - Task identifier.
   * @param {Partial<Task>} changes - Fields to overwrite.
   * @returns {Task|null} The updated task, or null when it does not exist.
   */
  update(id, changes) {
    const existing = this.tasks.get(id);
    if (!existing) return null;
    const updated = { ...existing, ...changes, id, updatedAt: new Date().toISOString() };
    this.tasks.set(id, updated);
    return updated;
  }

  /**
   * @param {string} id - Task identifier.
   * @returns {boolean} True when a task was removed.
   */
  remove(id) {
    return this.tasks.delete(id);
  }

  /** Removes every task. Intended for tests. */
  clear() {
    this.tasks.clear();
  }
}

module.exports = new TaskStore();
module.exports.TaskStore = TaskStore;
