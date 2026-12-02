'use strict';

/**
 * Executable acceptance scenarios for the four Week 1 user stories.
 *
 * Each test is written in Given / When / Then form so that a product owner can
 * read it. The matching Gherkin source is in docs/qa/features/tasks.feature;
 * this JavaScript version runs in CI without needing a Cucumber runner.
 */

const request = require('supertest');
const app = require('../../src/app');

const assignment = {
  title: 'Database normalization exercise',
  course: 'DBMS',
  dueDate: '2030-09-12',
  priority: 'high',
};

async function addTask(payload = assignment) {
  return request(app).post('/api/tasks').send(payload);
}

async function allTasks() {
  return request(app).get('/api/tasks');
}

afterEach(async () => {
  const tasks = await allTasks();
  await Promise.all(tasks.body.data.map((task) => request(app).delete(`/api/tasks/${task.id}`)));
});

describe('Feature: manage my study tasks', () => {
  describe('Scenario US-01: add a task', () => {
    it('Given a student with a title and a due date, When they add the task, Then it is stored with safe defaults', async () => {
      // Given
      const payload = { title: 'Read chapter 4', dueDate: '2030-10-01' };
      // When
      const created = await addTask(payload);
      // Then
      expect(created.status).toBe(201);
      expect(created.body.data).toMatchObject({
        status: 'todo',
        priority: 'medium',
        course: 'General',
      });
      expect((await allTasks()).body.count).toBe(1);
    });
  });

  describe('Scenario US-02: mark a task as done', () => {
    it('Given an open task, When the student completes it, Then it no longer appears among open tasks', async () => {
      // Given
      const created = await addTask();
      const id = created.body.data.id;
      // When
      const updated = await request(app).patch(`/api/tasks/${id}`).send({ status: 'done' });
      // Then
      expect(updated.status).toBe(200);
      expect(updated.body.data.status).toBe('done');
      const open = await request(app).get('/api/tasks?status=todo');
      expect(open.body.data.some((task) => task.id === id)).toBe(false);
    });
  });

  describe('Scenario US-03: review what is due next', () => {
    it('Given several tasks, When the student opens the dashboard, Then tasks are ordered by due date', async () => {
      // Given
      await addTask({ ...assignment, title: 'Later task', dueDate: '2030-12-01' });
      await addTask({ ...assignment, title: 'Sooner task', dueDate: '2030-09-01' });
      // When
      const dashboard = await request(app).get('/api/tasks?sort=dueDate');
      // Then
      expect(dashboard.body.data.map((task) => task.title)).toEqual(['Sooner task', 'Later task']);
    });
  });

  describe('Scenario US-04: spot overdue work', () => {
    it('Given one late open task and one late finished task, When the student filters overdue, Then only the open one is shown', async () => {
      // Given
      await addTask({ ...assignment, title: 'Late open task', dueDate: '2020-01-01' });
      await addTask({
        ...assignment,
        title: 'Late finished task',
        dueDate: '2020-02-01',
        status: 'done',
      });
      // When
      const overdue = await request(app).get('/api/tasks?overdue=true');
      // Then
      expect(overdue.body.data.map((task) => task.title)).toEqual(['Late open task']);
    });
  });

  describe('Scenario US-05: invalid input is rejected politely', () => {
    it('Given a title that is too short, When the student submits it, Then a readable validation error is returned', async () => {
      // Given / When
      const res = await addTask({ title: 'ab', dueDate: '2030-10-01' });
      // Then
      expect(res.status).toBe(400);
      expect(res.body.error).toBe('Validation failed');
      expect(res.body.details[0]).toMatch(/title/);
    });
  });
});
