'use strict';

/**
 * Jest configuration for the CampusTask quality gate.
 *
 * Coverage thresholds are part of the definition of done: a pull request that
 * lowers coverage below these values fails CI even when every test passes.
 */

module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.js'],
  collectCoverageFrom: ['src/**/*.js', '!src/server.js'],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'text-summary', 'lcov', 'json-summary'],
  coverageThreshold: {
    global: {
      statements: 90,
      branches: 85,
      functions: 88,
      lines: 90,
    },
  },
};
