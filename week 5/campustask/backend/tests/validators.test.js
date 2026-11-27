'use strict';

const { validateTask, isValidDate, LIMITS } = require('../src/validators');

describe('isValidDate', () => {
  it('accepts a real calendar date', () => {
    expect(isValidDate('2030-01-15')).toBe(true);
  });

  it('rejects impossible dates that match the pattern', () => {
    expect(isValidDate('2030-02-31')).toBe(false);
  });

  it('rejects other formats and types', () => {
    expect(isValidDate('15-01-2030')).toBe(false);
    expect(isValidDate(20300115)).toBe(false);
    expect(isValidDate(undefined)).toBe(false);
  });
});

describe('validateTask', () => {
  const valid = { title: 'Read chapter 4', dueDate: '2030-02-01' };

  it('returns trimmed values and no errors for a valid task', () => {
    const { errors, value } = validateTask({ ...valid, title: '  Read chapter 4  ' });
    expect(errors).toEqual([]);
    expect(value.title).toBe('Read chapter 4');
  });

  it('accepts titles exactly at the length limits', () => {
    expect(validateTask({ ...valid, title: 'a'.repeat(LIMITS.TITLE_MIN) }).errors).toEqual([]);
    expect(validateTask({ ...valid, title: 'a'.repeat(LIMITS.TITLE_MAX) }).errors).toEqual([]);
  });

  it('rejects titles just outside the length limits', () => {
    expect(validateTask({ ...valid, title: 'a'.repeat(LIMITS.TITLE_MIN - 1) }).errors).toHaveLength(
      1
    );
    expect(validateTask({ ...valid, title: 'a'.repeat(LIMITS.TITLE_MAX + 1) }).errors).toHaveLength(
      1
    );
  });

  it('reports every invalid field, in a stable order', () => {
    const { errors } = validateTask({ title: 'x', dueDate: 'soon', priority: 'urgent' });
    expect(errors.map((message) => message.split(' ')[0])).toEqual([
      'title',
      'dueDate',
      'priority',
    ]);
  });

  it('requires title and dueDate when creating', () => {
    expect(validateTask({}).errors).toHaveLength(2);
  });

  it('allows partial updates but not an empty one', () => {
    expect(validateTask({ status: 'done' }, true).errors).toEqual([]);
    expect(validateTask({}, true).errors).toEqual([
      'request body must contain at least one field to update',
    ]);
  });

  it('ignores a body that is not an object', () => {
    expect(validateTask(null).errors).toHaveLength(2);
  });
});
