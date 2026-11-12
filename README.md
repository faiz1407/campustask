# CampusTask

A student assignment and deadline tracker. Students record tasks with a course, due date and priority, see what is due next, and spot what is overdue.

This repository contains the **Week 1 deliverable** for the Junior Software Developer internship: the project planning and requirements analysis document, plus a working starter scaffold that implements the first user stories and proves the planned architecture.

## Project status

| Area | Status |
| --- | --- |
| Planning and requirements document | Complete (`docs/`) |
| Task API (create, list, update, delete, filter, overdue) | Implemented with in-memory storage |
| Simple web interface | Implemented |
| Automated tests | 11 passing |
| Authentication, database, courses, reminders | Planned (see roadmap) |

## Features in this scaffold

- Create tasks with title, course, due date, priority and notes
- List tasks sorted by due date or priority
- Filter by status, priority, course, or overdue
- Mark tasks done, reopen, and delete
- Server-side validation with clear error messages
- Responsive page that works on phones and desktops

## Tech stack

- Node.js 18 or later, Express 4
- Plain HTML, CSS and JavaScript front end
- Jest and Supertest for tests
- GitHub Actions for continuous integration

## Getting started

```bash
# 1. Clone the repository
git clone <repository-url>
cd campustask/backend

# 2. Install dependencies
npm install

# 3. Run the tests
npm test

# 4. Start the server
npm start
```

Open http://localhost:3000 in your browser. The API is served from the same address under `/api`.

To use another port, set the `PORT` environment variable, for example `PORT=4000 npm start`.

## API reference

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/tasks` | List tasks. Query: `status`, `priority`, `course`, `overdue=true`, `sort=dueDate\|priority` |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update fields of a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Example request:

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"DBMS assignment 2","course":"DBMS","dueDate":"2026-12-05","priority":"high"}'
```

Task fields: `title` (3 to 120 characters, required), `dueDate` (`YYYY-MM-DD`, required), `description`, `course`, `priority` (`low`, `medium`, `high`), `status` (`todo`, `in-progress`, `done`).

## Project structure

```
campustask/
├── backend/
│   ├── src/
│   │   ├── app.js              Express app and middleware
│   │   ├── server.js           Entry point
│   │   ├── validators.js       Input validation
│   │   ├── routes/tasks.js     Task endpoints
│   │   └── store/taskStore.js  In-memory data store
│   └── tests/tasks.test.js     API tests
├── frontend/                   Simple web interface
├── docs/                       Requirements document and diagrams
└── .github/workflows/ci.yml    Runs tests on every push
```

## Documentation

The full planning document is in `docs/`. It covers the project overview, objectives, stakeholders, functional and non-functional requirements, user stories, use cases, scope, technical approach, timeline, risk analysis and a traceability matrix.

## Roadmap

1. Design: wireframes, database schema, API contract
2. Backend: PostgreSQL storage, courses
3. Frontend: dashboard summary, improved layout
4. Accounts: registration, login, access control
5. Reminders: scheduler and email
6. Testing, deployment and documentation for version 1.0

## Contributing and workflow

- Work on a branch named `feature/short-description` and open a pull request
- Use commit prefixes such as `feat:`, `fix:`, `docs:`, `test:`
- All tests must pass before merging

## Author

Faizan Parihar

## License

MIT, see [LICENSE](LICENSE).
