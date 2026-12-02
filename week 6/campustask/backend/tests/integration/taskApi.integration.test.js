'use strict';

/**
 * Integration tests for the HTTP route, service and store working together.
 *
 * Unlike the unit tests, these exercise real layers through Supertest. They
 * check that data and errors survive the boundaries between layers, which is
 * exactly where a unit test cannot see a defect.
 */

const request = require('supertest');
const app = require('../../src/app');
const store = require('../../src/store/taskStore');

const assignment = {
  title: 'DBMS assignment 2',
  course: 'DBMS',
  dueDate: '2030-03-10',
  priority: 'high',
};

beforeEach(() => store.clear());

describe('route to service to store integration', () => {
  it('persists a created task so that a later request can read it', async () => {
    const created = await request(app).post('/api/tasks').send(assignment);
    expect(created.status).toBe(201);

    const listed = await request(app).get(`/api/tasks/${created.body.data.id}`);
    expect(listed.status).toBe(200);
    expect(listed.body.data).toMatchObject(assignment);
  });

  it('applies an update made through one request to a later list request', async () => {
    const created = await request(app).post('/api/tasks').send(assignment);
    const id = created.body.data.id;

    const patched = await request(app).patch(`/api/tasks/${id}`).send({ status: 'done' });
    expect(patched.body.data.status).toBe('done');

    const listed = await request(app).get('/api/tasks?status=done');
    expect(listed.body.data.map((task) => task.id)).toContain(id);
  });

  it('removes a task from storage after a DELETE request', async () => {
    const created = await request(app).post('/api/tasks').send(assignment);
    const id = created.body.data.id;

    await request(app).delete(`/api/tasks/${id}`).expect(204);
    await request(app).get(`/api/tasks/${id}`).expect(404);
  });
});

describe('combined query behaviour', () => {
  beforeEach(async () => {
    await request(app)
      .post('/api/tasks')
      .send({ ...assignment, title: 'DBMS quiz' });
    await request(app)
      .post('/api/tasks')
      .send({ ...assignment, title: 'Networks lab', course: 'CN', priority: 'low' });
  });

  it('applies status, priority and course filters together', async () => {
    const res = await request(app).get('/api/tasks?status=todo&priority=high&course=DBMS');
    expect(res.body.count).toBe(1);
    expect(res.body.data[0].title).toBe('DBMS quiz');
  });

  it('orders tasks by priority before due date', async () => {
    const res = await request(app).get('/api/tasks?sort=priority');
    expect(res.body.data.map((task) => task.priority)).toEqual(['high', 'low']);
  });

  it('treats an unknown sort value as the default due-date order', async () => {
    const res = await request(app).get('/api/tasks?sort=unknown');
    expect(res.status).toBe(200);
    expect(res.body.count).toBe(2);
  });
});

describe('error propagation across layers', () => {
  it('turns a service NotFoundError into a 404 JSON response', async () => {
    const res = await request(app).patch('/api/tasks/does-not-exist').send({ status: 'done' });
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'Task not found' });
  });

  it('turns several validation failures into one 400 response with details', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'x', dueDate: '2030-02-31', priority: 'urgent' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Validation failed');
    expect(res.body.details).toHaveLength(3);
  });

  it('returns a consistent 404 for an unknown API route', async () => {
    const res = await request(app).get('/api/unknown');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'Route not found' });
  });

  it('handles malformed JSON in the middleware before it reaches a route', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .set('Content-Type', 'application/json')
      .send('{"title":');
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/valid JSON/);
  });
});
