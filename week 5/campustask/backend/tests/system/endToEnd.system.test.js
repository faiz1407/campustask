'use strict';

/**
 * System tests: complete user journeys against the running application.
 *
 * These tests use only public HTTP endpoints. They do not import services or
 * the store, so they verify the deployed system from the outside, including
 * static front-end delivery and response contracts.
 */

const request = require('supertest');
const app = require('../../src/app');

const sample = (title, dueDate, priority = 'medium') => ({
  title,
  course: 'DBMS',
  dueDate,
  priority,
});

// Clean up through public endpoints only, so the suite stays black-box.
afterEach(async () => {
  const tasks = await request(app).get('/api/tasks');
  await Promise.all(tasks.body.data.map((task) => request(app).delete(`/api/tasks/${task.id}`)));
});

describe('system availability and delivery', () => {
  it('reports a healthy service with a timestamp', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.service).toBe('campustask-api');
    expect(Number.isNaN(Date.parse(res.body.time))).toBe(false);
  });

  it('serves the web interface from the same origin as the API', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.text).toMatch(/CampusTask/);
  });
});

describe('end-to-end user journey', () => {
  it('creates, reviews, completes and removes a task through HTTP only', async () => {
    const created = await request(app)
      .post('/api/tasks')
      .send(sample('Prepare DBMS presentation', '2030-05-20', 'high'));
    expect(created.status).toBe(201);
    const id = created.body.data.id;

    const upcoming = await request(app).get('/api/tasks?sort=dueDate');
    expect(upcoming.body.data.some((task) => task.id === id)).toBe(true);

    const completed = await request(app).patch(`/api/tasks/${id}`).send({ status: 'done' });
    expect(completed.body.data.status).toBe('done');

    const doneList = await request(app).get('/api/tasks?status=done');
    expect(doneList.body.data.map((task) => task.id)).toContain(id);

    await request(app).delete(`/api/tasks/${id}`).expect(204);
    const finalList = await request(app).get('/api/tasks');
    expect(finalList.body.data.some((task) => task.id === id)).toBe(false);
  });

  it('keeps overdue and future work apart in the dashboard view', async () => {
    await request(app).post('/api/tasks').send(sample('Old assignment', '2020-01-01'));
    await request(app).post('/api/tasks').send(sample('Future assignment', '2035-01-01'));
    await request(app)
      .post('/api/tasks')
      .send({ ...sample('Old but finished', '2020-02-01'), status: 'done' });

    const overdue = await request(app).get('/api/tasks?overdue=true');
    expect(overdue.body.data.map((task) => task.title)).toEqual(['Old assignment']);
  });
});

describe('response contract and volume smoke test', () => {
  it('returns the documented response shape for a task', async () => {
    const res = await request(app).post('/api/tasks').send(sample('Contract check', '2030-07-01'));
    const task = res.body.data;
    expect(task).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        title: 'Contract check',
        description: expect.any(String),
        course: expect.any(String),
        dueDate: '2030-07-01',
        priority: expect.any(String),
        status: expect.any(String),
        createdAt: expect.any(String),
        updatedAt: expect.any(String),
      })
    );
    expect(task.id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  });

  it('lists sixty tasks quickly enough for an interactive dashboard', async () => {
    const createPromises = Array.from({ length: 60 }, (_, index) =>
      request(app)
        .post('/api/tasks')
        .send(sample(`Task ${index}`, '2030-08-01'))
    );
    await Promise.all(createPromises);

    const started = Date.now();
    const res = await request(app).get('/api/tasks');
    const elapsed = Date.now() - started;

    expect(res.body.count).toBe(60);
    expect(elapsed).toBeLessThan(1000);
  });
});
