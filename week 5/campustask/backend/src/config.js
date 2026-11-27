'use strict';

const STORAGE_TYPES = ['memory', 'postgres'];

/**
 * Reads and validates configuration from environment variables.
 *
 * Configuration is read in one place, once, at start-up. The rest of the
 * application receives plain values and never touches process.env, which
 * keeps the code portable between local development, CI and production
 * (twelve-factor "config in the environment").
 *
 * @param {object} [env] - Environment variables (defaults to process.env).
 * @returns {{nodeEnv: string, isProduction: boolean, port: number,
 *   storage: 'memory'|'postgres', databaseUrl: string|null}} Validated settings.
 * @throws {Error} When PORT, STORAGE or DATABASE_URL is invalid.
 */
function loadConfig(env = process.env) {
  const nodeEnv = env.NODE_ENV || 'development';

  const port = Number(env.PORT || 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535');
  }

  const storage = env.STORAGE || 'memory';
  if (!STORAGE_TYPES.includes(storage)) {
    throw new Error(`STORAGE must be one of: ${STORAGE_TYPES.join(', ')}`);
  }

  const databaseUrl = env.DATABASE_URL || null;
  if (storage === 'postgres' && !databaseUrl) {
    throw new Error('DATABASE_URL is required when STORAGE=postgres');
  }

  return { nodeEnv, isProduction: nodeEnv === 'production', port, storage, databaseUrl };
}

module.exports = { loadConfig, STORAGE_TYPES };
