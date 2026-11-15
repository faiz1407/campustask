'use strict';

const defaultStore = require('../store/taskStore');
const { validateTask } = require('../validators');
const { ValidationError, NotFoundError } = require('../errors');

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Business rules for tasks.
 *
 * The service sits between the HTTP routes and the data store. Routes only
 * deal with requests and responses; the store only deals with persistence;
 * everything in between (validation, filtering, sorting, overdue rules)
 * lives here, so it can be unit-tested without HTTP and kept unchanged
 * when the in-memory store is replaced by PostgreSQL.
 */
class TaskService {
  constructor(store = defaultStore) {
    this.store = store;
  }

  list(filters = {}) {
    const { status, priority, course, overdue, sort } = filters;
    let tasks = this.store.findAll();

    if (status) tasks = tasks.filter((t) => t.status === status);
    if (priority) tasks = tasks.filter((t) => t.priority === priority);
    if (course) {
      tasks = tasks.filter((t) => t.course.toLowerCase() === String(course).toLowerCase());
    }
    if (overdue === 'true' || overdue === true) {
      const today = todayIso();
      tasks = tasks.filter((t) => t.status !== 'done' && t.dueDate < today);
    }

    if (sort === 'priority') {
      tasks.sort(
        (a, b) =>
          PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] ||
          a.dueDate.localeCompare(b.dueDate)
      );
    } else {
      tasks.sort((a, b) => a.dueDate.localeCompare(b.dueDate));
    }
    return tasks;
  }

  get(id) {
    const task = this.store.findById(id);
    if (!task) throw new NotFoundError('Task not found');
    return task;
  }

  create(payload) {
    const { errors, value } = validateTask(payload, false);
    if (errors.length) throw new ValidationError(errors);
    return this.store.create(value);
  }

  update(id, payload) {
    this.get(id); // throws NotFoundError when the task does not exist
    const { errors, value } = validateTask(payload, true);
    if (errors.length) throw new ValidationError(errors);
    return this.store.update(id, value);
  }

  remove(id) {
    if (!this.store.remove(id)) throw new NotFoundError('Task not found');
  }
}

module.exports = new TaskService();
module.exports.TaskService = TaskService;
