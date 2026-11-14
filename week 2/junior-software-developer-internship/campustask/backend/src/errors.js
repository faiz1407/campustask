'use strict';

/**
 * Application errors carry an HTTP status so the error-handling
 * middleware can turn them into consistent JSON responses.
 */
class AppError extends Error {
  constructor(message, status = 500, details = undefined) {
    super(message);
    this.name = this.constructor.name;
    this.status = status;
    this.details = details;
  }
}

class ValidationError extends AppError {
  constructor(details) {
    super('Validation failed', 400, details);
  }
}

class NotFoundError extends AppError {
  constructor(message = 'Not found') {
    super(message, 404);
  }
}

module.exports = { AppError, ValidationError, NotFoundError };
