'use strict';

const { TaskService } = require('../src/services/taskService');
const { TaskStore } = require('../src/store/taskStore');
const { ValidationError, NotFoundError } = require('../src/errors');

function makeService() {
  return new TaskService(new TaskStore());
}

const base = { title: 'Operating Systems record', dueDate: '2030-03-10' };

describe('TaskService (no HTTP involved)', () => {
  it('creates a task and applies defaults', () => {
    const service = makeService();
    const task = service.create(base);
    expect(task).toMatchObject({ status: 'todo', priority: 'medium', course: 'General' });
  });

  it('throws ValidationError with details for bad input', () => {
    const service = makeService();
    expect(() => service.create({ title: 'x', dueDate: 'tomorrow' })).toThrow(ValidationError);
    try {
      service.create({ title: 'x', dueDate: 'tomorrow' });
    } catch (err) {
      expect(err.status).toBe(400);
      expect(err.details).toHaveLength(2);
    }
  });

  it('throws NotFoundError for unknown ids', () => {
    const service = makeService();
    expect(() => service.get('missing')).toThrow(NotFoundError);
    expect(() => service.update('missing', { status: 'done' })).toThrow(NotFoundError);
    expect(() => service.remove('missing')).toThrow(NotFoundError);
  });

  it('sorts by priority and then by due date', () => {
    const service = makeService();
    service.create({ ...base, title: 'Low early', priority: 'low', dueDate: '2030-01-01' });
    service.create({ ...base, title: 'High late', priority: 'high', dueDate: '2030-05-01' });
    service.create({ ...base, title: 'High early', priority: 'high', dueDate: '2030-02-01' });
    const titles = service.list({ sort: 'priority' }).map((t) => t.title);
    expect(titles).toEqual(['High early', 'High late', 'Low early']);
  });

  it('never reports a completed task as overdue', () => {
    const service = makeService();
    service.create({ ...base, title: 'Old and done', dueDate: '2020-01-01', status: 'done' });
    service.create({ ...base, title: 'Old and open', dueDate: '2020-01-01' });
    expect(service.list({ overdue: 'true' }).map((t) => t.title)).toEqual(['Old and open']);
  });
});
