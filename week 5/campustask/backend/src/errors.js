'use strict';

/**
 * @file Application error types.
 *
 * Services throw these errors; the error-handling middleware in app.js turns
 * them into consistent JSON responses. Routes never build error responses
 * by hand.
 */

/** Base class for errors that carry an HTTP status code. */
class AppError extends Error {
  /**
   * @param {string} message - Human-readable message sent to the client.
   * @param {number} [status=500] - HTTP status code.
   * @param {string[]} [details] - Optional list of detailed messages.
   */
  constructor(message, status = 500, details = undefined) {
    super(message);
    this.name = this.constructor.name;
    this.status = status;
    this.details = details;
  }
}

/** Thrown when request data fails validation (HTTP 400). */
class ValidationError extends AppError {
  /** @param {string[]} details - One message per invalid field. */
  constructor(details) {
    super('Validation failed', 400, details);
  }
}

/** Thrown when a requested resource does not exist (HTTP 404). */
class NotFoundError extends AppError {
  /** @param {string} [message='Not found'] - Message sent to the client. */
  constructor(message = 'Not found') {
    super(message, 404);
  }
}

module.exports = { AppError, ValidationError, NotFoundError };
