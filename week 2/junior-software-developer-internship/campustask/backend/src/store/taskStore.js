'use strict';

const { randomUUID } = require('crypto');

/**
 * In-memory task store.
 *
 * Week 1 scope: a simple store that lets the API be demonstrated and tested
 * without a database. The same method names (create, findAll, findById,
 * update, remove) will be kept when this is replaced by a database layer,
 * so the routes do not need to change.
 */
class TaskStore {
  constructor() {
    this.tasks = new Map();
  }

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

  findAll() {
    return Array.from(this.tasks.values());
  }

  findById(id) {
    return this.tasks.get(id) || null;
  }

  update(id, changes) {
    const existing = this.tasks.get(id);
    if (!existing) return null;
    const updated = { ...existing, ...changes, id, updatedAt: new Date().toISOString() };
    this.tasks.set(id, updated);
    return updated;
  }

  remove(id) {
    return this.tasks.delete(id);
  }

  clear() {
    this.tasks.clear();
  }
}

module.exports = new TaskStore();
module.exports.TaskStore = TaskStore;
