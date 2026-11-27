'use strict';

/**
 * @file Business rules for tasks.
 *
 * The service sits between the HTTP routes and the data store. Routes only
 * deal with requests and responses; the store only deals with persistence;
 * everything in between (validation, filtering, sorting, overdue rules) lives
 * here, so it can be unit-tested without HTTP and stays unchanged when the
 * in-memory store is replaced by PostgreSQL.
 */

const defaultStore = require('../store/taskStore');
const { validateTask } = require('../validators');
const { ValidationError, NotFoundError } = require('../errors');

/** Sort rank of each priority; lower numbers come first. */
const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };

/**
 * Sort strategies selectable with the `sort` query parameter.
 * To add a new sort order, add a comparator here; nothing else changes.
 *
 * @type {Record<string, function(object, object): number>}
 */
const SORT_STRATEGIES = {
  dueDate: (a, b) => a.dueDate.localeCompare(b.dueDate),
  // Most urgent first; ties are broken by the earlier due date.
  priority: (a, b) =>
    PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] || a.dueDate.localeCompare(b.dueDate),
};

/**
 * @returns {string} Today's date in YYYY-MM-DD format (UTC).
 */
function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

/** Business logic for creating, reading, updating and deleting tasks. */
class TaskService {
  /**
   * @param {object} [store] - Storage implementation. Any object with the
   *   methods findAll, findById, create, update and remove works, which
   *   allows tests to inject a fresh store.
   */
  constructor(store = defaultStore) {
    this.store = store;
  }

  /**
   * Lists tasks, optionally filtered and sorted.
   *
   * @param {object} [filters] - Query options.
   * @param {string} [filters.status] - Keep only tasks with this status.
   * @param {string} [filters.priority] - Keep only tasks with this priority.
   * @param {string} [filters.course] - Keep only tasks of this course (case-insensitive).
   * @param {string|boolean} [filters.overdue] - When true, keep only open tasks past their due date.
   * @param {string} [filters.sort='dueDate'] - Sort strategy: "dueDate" or "priority".
   * @returns {object[]} Matching tasks.
   */
  list(filters = {}) {
    const { status, priority, course, overdue, sort } = filters;
    let tasks = this.store.findAll();

    if (status) tasks = tasks.filter((task) => task.status === status);
    if (priority) tasks = tasks.filter((task) => task.priority === priority);
    if (course) {
      tasks = tasks.filter((task) => task.course.toLowerCase() === String(course).toLowerCase());
    }
    if (overdue === 'true' || overdue === true) {
      // A completed task is never overdue, whatever its due date.
      const today = todayIso();
      tasks = tasks.filter((task) => task.status !== 'done' && task.dueDate < today);
    }

    const compare = SORT_STRATEGIES[sort] || SORT_STRATEGIES.dueDate;
    return tasks.sort(compare);
  }

  /**
   * @param {string} id - Task identifier.
   * @returns {object} The task.
   * @throws {NotFoundError} When the task does not exist.
   */
  get(id) {
    const task = this.store.findById(id);
    if (!task) throw new NotFoundError('Task not found');
    return task;
  }

  /**
   * Validates and creates a task.
   *
   * @param {object} payload - Raw request body.
   * @returns {object} The created task.
   * @throws {ValidationError} When the payload is invalid.
   */
  create(payload) {
    const { errors, value } = validateTask(payload, false);
    if (errors.length) throw new ValidationError(errors);
    return this.store.create(value);
  }

  /**
   * Validates and applies a partial update.
   *
   * @param {string} id - Task identifier.
   * @param {object} payload - Raw request body with the fields to change.
   * @returns {object} The updated task.
   * @throws {NotFoundError} When the task does not exist.
   * @throws {ValidationError} When the payload is invalid.
   */
  update(id, payload) {
    this.get(id); // Throws NotFoundError first, so a missing task is reported as 404.
    const { errors, value } = validateTask(payload, true);
    if (errors.length) throw new ValidationError(errors);
    return this.store.update(id, value);
  }

  /**
   * @param {string} id - Task identifier.
   * @throws {NotFoundError} When the task does not exist.
   */
  remove(id) {
    if (!this.store.remove(id)) throw new NotFoundError('Task not found');
  }
}

module.exports = new TaskService();
module.exports.TaskService = TaskService;
