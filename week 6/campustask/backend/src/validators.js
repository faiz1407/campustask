'use strict';

/**
 * @file Input validation for task payloads.
 *
 * Validation lives in one module so that every layer (routes, services, tests)
 * applies exactly the same rules. The limits below mirror the CHECK constraints
 * in db/schema.sql; change both together.
 */

/** Allowed task priorities. */
const PRIORITIES = ['low', 'medium', 'high'];

/** Allowed task statuses. */
const STATUSES = ['todo', 'in-progress', 'done'];

/** Length limits for text fields (characters). */
const LIMITS = Object.freeze({
  TITLE_MIN: 3,
  TITLE_MAX: 120,
  DESCRIPTION_MAX: 1000,
  COURSE_MAX: 60,
});

/** Shape of a calendar date as sent by clients: YYYY-MM-DD. */
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Checks that a value is a real calendar date in YYYY-MM-DD format.
 *
 * The round trip through Date catches impossible dates such as 2030-02-31,
 * which match the pattern but would silently roll over to 2030-03-03.
 *
 * @param {unknown} value - Value to check.
 * @returns {boolean} True when the value is a valid date string.
 * @example
 * isValidDate('2030-01-15'); // true
 * isValidDate('2030-02-31'); // false
 */
function isValidDate(value) {
  if (typeof value !== 'string' || !DATE_PATTERN.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value);
}

/**
 * Result of checking one field: either a cleaned value or an error message.
 *
 * @typedef {{value: unknown}|{error: string}} FieldResult
 */

/**
 * @param {unknown} raw - Title as sent by the client.
 * @returns {FieldResult} Trimmed title, or an error message.
 */
function checkTitle(raw) {
  const title = typeof raw === 'string' ? raw.trim() : '';
  if (title.length < LIMITS.TITLE_MIN || title.length > LIMITS.TITLE_MAX) {
    return {
      error: `title is required and must be between ${LIMITS.TITLE_MIN} and ${LIMITS.TITLE_MAX} characters`,
    };
  }
  return { value: title };
}

/**
 * @param {unknown} raw - Due date as sent by the client.
 * @returns {FieldResult} The date string, or an error message.
 */
function checkDueDate(raw) {
  if (!isValidDate(raw)) {
    return { error: 'dueDate is required and must be a real date in YYYY-MM-DD format' };
  }
  return { value: raw };
}

/**
 * @param {unknown} raw - Description as sent by the client.
 * @returns {FieldResult} Trimmed description, or an error message.
 */
function checkDescription(raw) {
  if (typeof raw !== 'string' || raw.length > LIMITS.DESCRIPTION_MAX) {
    return {
      error: `description must be a string of at most ${LIMITS.DESCRIPTION_MAX} characters`,
    };
  }
  return { value: raw.trim() };
}

/**
 * @param {unknown} raw - Course name as sent by the client.
 * @returns {FieldResult} Trimmed course name, or an error message.
 */
function checkCourse(raw) {
  const course = typeof raw === 'string' ? raw.trim() : '';
  if (course.length === 0 || course.length > LIMITS.COURSE_MAX) {
    return {
      error: `course must be a non-empty string of at most ${LIMITS.COURSE_MAX} characters`,
    };
  }
  return { value: course };
}

/**
 * Builds a checker for fields that must be one of a fixed list of values.
 *
 * @param {string} fieldName - Field name used in the error message.
 * @param {string[]} allowed - Accepted values.
 * @returns {function(unknown): FieldResult} The checker function.
 */
function oneOf(fieldName, allowed) {
  return (raw) =>
    allowed.includes(raw)
      ? { value: raw }
      : { error: `${fieldName} must be one of: ${allowed.join(', ')}` };
}

/**
 * Checker for each task field. The order here is the order of error messages.
 *
 * @type {Record<string, function(unknown): FieldResult>}
 */
const FIELD_CHECKS = {
  title: checkTitle,
  dueDate: checkDueDate,
  description: checkDescription,
  course: checkCourse,
  priority: oneOf('priority', PRIORITIES),
  status: oneOf('status', STATUSES),
};

/** Fields that must be present when creating a task. */
const REQUIRED_FIELDS = ['title', 'dueDate'];

/**
 * Validates a task payload.
 *
 * When `partial` is true (PATCH requests) every field is optional, but at
 * least one field must be present.
 *
 * @param {object} body - Request body to validate.
 * @param {boolean} [partial=false] - True for partial updates.
 * @returns {{errors: string[], value: object}} Readable error messages and the
 *   cleaned values (trimmed strings, only the fields that were valid).
 * @example
 * const { errors, value } = validateTask({ title: ' Read ch. 4 ', dueDate: '2030-02-01' });
 * // errors: [], value: { title: 'Read ch. 4', dueDate: '2030-02-01' }
 */
function validateTask(body, partial = false) {
  const data = body && typeof body === 'object' ? body : {};
  const errors = [];
  const value = {};

  Object.entries(FIELD_CHECKS).forEach(([field, check]) => {
    const isProvided = data[field] !== undefined;
    const isRequired = !partial && REQUIRED_FIELDS.includes(field);
    if (!isProvided && !isRequired) return;

    const result = check(data[field]);
    if ('error' in result) errors.push(result.error);
    else value[field] = result.value;
  });

  if (partial && Object.keys(data).length === 0) {
    errors.push('request body must contain at least one field to update');
  }

  return { errors, value };
}

module.exports = { validateTask, isValidDate, PRIORITIES, STATUSES, LIMITS };
