'use strict';

/**
 * Boundary-value and equivalence-partition tests for input validation.
 *
 * These are unit tests: no HTTP, no service and no storage is involved.
 * Each limit is tested just below, at, and just above the allowed value,
 * because off-by-one errors are the most common defect in validation code.
 */

const { validateTask, isValidDate, LIMITS, PRIORITIES, STATUSES } = require('../../src/validators');

const base = { title: 'Valid title', dueDate: '2030-06-15' };
const repeat = (character, count) => character.repeat(count);

describe('title length boundaries', () => {
  it('accepts exactly the minimum length', () => {
    const { errors, value } = validateTask({ ...base, title: 'abc' });
    expect(errors).toEqual([]);
    expect(value.title).toBe('abc');
  });

  it('rejects one character below the minimum', () => {
    const { errors } = validateTask({ ...base, title: 'ab' });
    expect(errors).toHaveLength(1);
    expect(errors[0]).toMatch(/title/);
  });

  it('accepts exactly the maximum length', () => {
    const title = repeat('a', LIMITS.TITLE_MAX);
    const { errors, value } = validateTask({ ...base, title });
    expect(errors).toEqual([]);
    expect(value.title).toHaveLength(LIMITS.TITLE_MAX);
  });

  it('rejects one character above the maximum', () => {
    const { errors } = validateTask({
      ...base,
      title: repeat('a', LIMITS.TITLE_MAX + 1),
    });
    expect(errors).toHaveLength(1);
  });

  it('trims surrounding whitespace before checking the length', () => {
    const { value } = validateTask({ ...base, title: '  DBMS quiz  ' });
    expect(value.title).toBe('DBMS quiz');
  });
});

describe('optional text field boundaries', () => {
  it('accepts a description at the maximum length', () => {
    const { errors } = validateTask({
      ...base,
      description: repeat('x', LIMITS.DESCRIPTION_MAX),
    });
    expect(errors).toEqual([]);
  });

  it('rejects a description one character too long', () => {
    const { errors } = validateTask({
      ...base,
      description: repeat('x', LIMITS.DESCRIPTION_MAX + 1),
    });
    expect(errors).toHaveLength(1);
  });

  it('accepts a course name at the maximum length', () => {
    const { errors } = validateTask({ ...base, course: repeat('C', LIMITS.COURSE_MAX) });
    expect(errors).toEqual([]);
  });

  it('rejects an empty course name', () => {
    const { errors } = validateTask({ ...base, course: '   ' });
    expect(errors).toHaveLength(1);
  });
});

describe('calendar date partitions', () => {
  it('accepts a real leap day', () => {
    expect(isValidDate('2028-02-29')).toBe(true);
  });

  it('rejects a leap day in a non-leap year', () => {
    expect(isValidDate('2027-02-29')).toBe(false);
  });

  it('rejects an impossible day in any month', () => {
    expect(isValidDate('2030-02-31')).toBe(false);
    expect(isValidDate('2030-04-31')).toBe(false);
  });

  it('rejects wrong formats and wrong types', () => {
    expect(isValidDate('2030-1-5')).toBe(false);
    expect(isValidDate('15-06-2030')).toBe(false);
    expect(isValidDate(20300615)).toBe(false);
    expect(isValidDate(null)).toBe(false);
  });
});

describe('enumerations and partial updates', () => {
  it('accepts every documented priority and status', () => {
    PRIORITIES.forEach((priority) => {
      expect(validateTask({ ...base, priority }).errors).toEqual([]);
    });
    STATUSES.forEach((status) => {
      expect(validateTask({ ...base, status }).errors).toEqual([]);
    });
  });

  it('rejects values outside the documented enumerations', () => {
    expect(validateTask({ ...base, priority: 'urgent' }).errors).toHaveLength(1);
    expect(validateTask({ ...base, status: 'finished' }).errors).toHaveLength(1);
  });

  it('requires at least one field in a partial update', () => {
    const { errors } = validateTask({}, true);
    expect(errors[0]).toMatch(/at least one field/);
  });

  it('keeps a partial update with one valid field', () => {
    const { errors, value } = validateTask({ status: 'done' }, true);
    expect(errors).toEqual([]);
    expect(value).toEqual({ status: 'done' });
  });
});
