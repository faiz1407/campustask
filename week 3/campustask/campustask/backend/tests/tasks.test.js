'use strict';

const request = require('supertest');
const app = require('../src/app');
const store = require('../src/store/taskStore');

const validTask = {
  title: 'DBMS assignment 2',
  description: 'Normalisation questions 1 to 5',
  course: 'DBMS',
  dueDate: '2030-01-15',
  priority: 'high',
};

beforeEach(() => store.clear());

describe('GET /api/health', () => {
  it('reports that the service is running', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('POST /api/tasks', () => {
  it('creates a task with defaults applied (US-01)', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Read chapter 4', dueDate: '2030-02-01' });
    expect(res.status).toBe(201);
    expect(res.body.data).toMatchObject({ status: 'todo', priority: 'medium', course: 'General' });
    expect(res.body.data.id).toBeDefined();
  });

  it('rejects a task with a short title', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ ...validTask, title: 'ab' });
    expect(res.status).toBe(400);
    expect(res.body.details[0]).toMatch(/title/);
  });

  it('rejects an impossible calendar date', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ ...validTask, dueDate: '2030-02-31' });
    expect(res.status).toBe(400);
  });

  it('rejects invalid JSON', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .set('Content-Type', 'application/json')
      .send('{bad json');
    expect(res.status).toBe(400);
  });
});

describe('GET /api/tasks', () => {
  beforeEach(() => {
    store.create({ ...validTask, title: 'Late task', dueDate: '2020-01-01' });
    store.create({ ...validTask, title: 'Future task', dueDate: '2031-01-01', priority: 'low' });
    store.create({ ...validTask, title: 'Done task', dueDate: '2020-02-02', status: 'done' });
  });

  it('returns tasks sorted by due date (US-03)', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.body.count).toBe(3);
    const dates = res.body.data.map((t) => t.dueDate);
    expect(dates).toEqual([...dates].sort());
  });

  it('filters overdue tasks and ignores completed ones (US-04)', async () => {
    const res = await request(app).get('/api/tasks?overdue=true');
    expect(res.body.data.map((t) => t.title)).toEqual(['Late task']);
  });

  it('filters by priority', async () => {
    const res = await request(app).get('/api/tasks?priority=low');
    expect(res.body.count).toBe(1);
    expect(res.body.data[0].title).toBe('Future task');
  });
});

describe('PATCH and DELETE /api/tasks/:id', () => {
  it('updates the status of a task (US-02)', async () => {
    const created = store.create(validTask);
    const res = await request(app).patch(`/api/tasks/${created.id}`).send({ status: 'done' });
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('done');
  });

  it('returns 404 for an unknown task', async () => {
    const res = await request(app).patch('/api/tasks/not-real').send({ status: 'done' });
    expect(res.status).toBe(404);
  });

  it('deletes a task', async () => {
    const created = store.create(validTask);
    const res = await request(app).delete(`/api/tasks/${created.id}`);
    expect(res.status).toBe(204);
    expect(store.findById(created.id)).toBeNull();
  });
});
