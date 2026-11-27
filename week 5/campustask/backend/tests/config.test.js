'use strict';

const { loadConfig } = require('../src/config');

describe('loadConfig', () => {
  it('uses safe defaults for local development', () => {
    expect(loadConfig({})).toEqual({
      nodeEnv: 'development',
      isProduction: false,
      port: 3000,
      storage: 'memory',
      databaseUrl: null,
    });
  });

  it('reads values from the environment', () => {
    const config = loadConfig({ NODE_ENV: 'production', PORT: '8080' });
    expect(config.isProduction).toBe(true);
    expect(config.port).toBe(8080);
  });

  it('rejects an invalid port', () => {
    expect(() => loadConfig({ PORT: 'abc' })).toThrow(/PORT/);
    expect(() => loadConfig({ PORT: '70000' })).toThrow(/PORT/);
  });

  it('rejects an unknown storage type', () => {
    expect(() => loadConfig({ STORAGE: 'mongo' })).toThrow(/STORAGE/);
  });

  it('requires DATABASE_URL when PostgreSQL storage is selected', () => {
    expect(() => loadConfig({ STORAGE: 'postgres' })).toThrow(/DATABASE_URL/);
    expect(
      loadConfig({ STORAGE: 'postgres', DATABASE_URL: 'postgres://u:p@h/db' }).databaseUrl
    ).toBe('postgres://u:p@h/db');
  });
});
