'use strict';

/**
 * @file Front end for CampusTask: lists, creates, completes and deletes tasks
 * through the REST API. All user text is inserted with textContent, never
 * innerHTML, so task titles cannot inject HTML (cross-site scripting).
 */

/** Base path of the tasks API (same origin as this page). */
const API = '/api/tasks';

const form = document.getElementById('task-form');
const list = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');
const filter = document.getElementById('filter');
const formMessage = document.getElementById('form-message');

/**
 * @returns {string} Today's date in YYYY-MM-DD format (UTC).
 */
function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Shows a short message under the form.
 *
 * @param {string} text - Message to display.
 * @param {boolean} isError - True to style the message as an error.
 */
function showMessage(text, isError) {
  formMessage.textContent = text;
  formMessage.className = isError ? 'message error' : 'message';
}

/**
 * Calls the API and converts failures into readable errors.
 *
 * @param {string} url - Request URL.
 * @param {RequestInit} [options] - fetch options (method, headers, body).
 * @returns {Promise<object|null>} Parsed JSON body, or null for 204 No Content.
 * @throws {Error} With the server's message when the response is not OK.
 */
async function request(url, options) {
  const res = await fetch(url, options);
  if (res.status === 204) return null;
  const body = await res.json();
  if (!res.ok) {
    const detail = body.details ? body.details.join('. ') : body.error;
    throw new Error(detail || 'Something went wrong');
  }
  return body;
}

/**
 * Builds the list item for one task, including its action buttons.
 *
 * @param {{id: string, title: string, course: string, dueDate: string,
 *   priority: string, status: string, description?: string}} task - Task from the API.
 * @returns {HTMLLIElement} The element to insert into the list.
 */
function buildTaskItem(task) {
  const overdue = task.status !== 'done' && task.dueDate < todayIso();

  const li = document.createElement('li');
  li.className = `task ${task.priority}${task.status === 'done' ? ' done' : ''}`;

  const info = document.createElement('div');
  const title = document.createElement('div');
  title.className = 'task-title';
  title.textContent = task.title;

  const meta = document.createElement('div');
  meta.className = 'task-meta';
  meta.textContent = `${task.course} | Due ${task.dueDate} | ${task.priority} priority | ${task.status}`;
  if (overdue) {
    const flag = document.createElement('span');
    flag.className = 'badge-overdue';
    flag.textContent = ' | Overdue';
    meta.appendChild(flag);
  }
  info.append(title, meta);

  if (task.description) {
    const notes = document.createElement('div');
    notes.className = 'task-meta';
    notes.textContent = task.description;
    info.appendChild(notes);
  }

  const actions = document.createElement('div');
  actions.className = 'task-actions';

  const toggle = document.createElement('button');
  toggle.className = 'link';
  toggle.type = 'button';
  toggle.textContent = task.status === 'done' ? 'Reopen' : 'Mark done';
  toggle.addEventListener('click', async () => {
    await request(`${API}/${task.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        status: task.status === 'done' ? 'todo' : 'done',
      }),
    });
    loadTasks();
  });

  const remove = document.createElement('button');
  remove.className = 'link danger';
  remove.type = 'button';
  remove.textContent = 'Delete';
  remove.addEventListener('click', async () => {
    if (!window.confirm('Delete this task?')) return;
    await request(`${API}/${task.id}`, { method: 'DELETE' });
    loadTasks();
  });

  actions.append(toggle, remove);
  li.append(info, actions);
  return li;
}

/** Loads tasks for the selected filter and re-renders the list. */
async function loadTasks() {
  const value = filter.value;
  let query = '';
  if (value === 'overdue') query = '?overdue=true';
  else if (value) query = `?status=${encodeURIComponent(value)}`;

  try {
    const body = await request(`${API}${query}`);
    list.replaceChildren(...body.data.map(buildTaskItem));
    emptyState.hidden = body.data.length > 0;
  } catch (err) {
    showMessage(err.message, true);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const payload = {
    title: document.getElementById('title').value,
    dueDate: document.getElementById('dueDate').value,
    priority: document.getElementById('priority').value,
  };
  const course = document.getElementById('course').value.trim();
  const description = document.getElementById('description').value.trim();
  if (course) payload.course = course;
  if (description) payload.description = description;

  try {
    await request(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    form.reset();
    showMessage('Task added.', false);
    loadTasks();
  } catch (err) {
    showMessage(err.message, true);
  }
});

filter.addEventListener('change', loadTasks);
loadTasks();
