# CampusTask

A student assignment and deadline tracker. Students record tasks with a course, due date and priority, see what is due next, and spot what is overdue.

This repository contains the six weekly deliverables for the Junior Software Developer internship. The latest deliverable, **Week 6**, consolidates the earlier work into a final integration plan and code review strategy, with an integrated CampusTask codebase, 69 automated tests, coverage thresholds in CI and release-readiness evidence.

## Weekly deliverables

| Week | Deliverable | Location |
| --- | --- | --- |
| 1 | Project planning and requirements analysis | [`week 1/junior-software-developer-internship/campustask/`](week%201/junior-software-developer-internship/campustask/) |
| 2 | System architecture design and UI mockups | [`week 2/junior-software-developer-internship/campustask/`](week%202/junior-software-developer-internship/campustask/) |
| 3 | Implementation roadmap and code structure | [`week 3/campustask/`](week%203/campustask/) |
| 4 | Coding style guidelines and inline documentation | [`week 4/campustask/`](week%204/campustask/) |
| 5 | Testing strategy and quality assurance plan | [`week 5/campustask/`](week%205/campustask/) |
| 6 | Final integration and code review strategy | [`week 6/campustask/`](week%206/campustask/) |

## Project status

| Area | Status |
| --- | --- |
| Planning and requirements document (Week 1) | Complete |
| System architecture design and UI mockups (Week 2) | Complete |
| Implementation roadmap and code structure (Week 3) | Complete |
| Coding style guide and inline documentation (Week 4) | Complete (`week 4/campustask/`) |
| Testing strategy and QA plan (Week 5) | Complete (`week 5/campustask/`) |
| Final integration and code review strategy (Week 6) | Complete (`week 6/campustask/`) |
| Task API (create, list, update, delete, filter, overdue) | Implemented with in-memory storage, in a layered structure |
| Simple web interface | Implemented |
| Automated tests | 69 passing in 8 suites (unit, integration, system, acceptance) |
| Coverage | 97.56% statements, 92.72% branches, 100% functions, 98.65% lines |
| Lint and formatting | ESLint and Prettier configured, zero issues |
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
git clone https://github.com/faiz1407/campustask.git
cd "campustask/week 6/campustask/backend"

# 2. Install dependencies from the lock file
npm ci

# 3. Run the complete quality gate (lint + format + tests + coverage thresholds)
npm run check

# 4. Generate the API documentation
npm run docs:api

# 5. Start the server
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
├── week 1/                     Planning and requirements deliverable
├── week 2/                     Architecture and mockup deliverable
├── week 3/                     Roadmap and code structure deliverable
├── week 4/
│   └── campustask/             Week 4 codebase and report
├── week 5/
│   └── campustask/             Week 5 codebase and testing/QA report
├── week 6/
│   └── campustask/             Latest codebase and Week 6 report
│       ├── backend/
│       │   ├── src/            Express app, routes, services, store, validators
│       │   ├── tests/          Unit, integration, system and acceptance suites
│       │   ├── jest.config.js  Coverage thresholds
│       │   ├── eslint.config.js
│       │   └── jsdoc.conf.json
│       ├── frontend/           Simple web interface
│       ├── CODEOWNERS          Designated reviewers for high-risk files
│       └── docs/               Integration/review plans, six weekly reports and diagrams
└── .github/workflows/ci.yml    Runs the codebases and quality gates on every push
```

## Documentation

The latest report is `week 6/campustask/docs/Week6_Task_Final_Integration_Code_Review_Strategy.docx`. It covers the final integration plan, module inventory, merge strategies, review protocol and scheduling, quality checklists, roles, feedback management, post-integration QA and documentation for future iteration. The accompanying plans and artefacts are in `week 6/campustask/docs/integration/` and `week 6/campustask/docs/review/`.

Earlier reports cover planning and requirements (Week 1), architecture and mockups (Week 2), the implementation roadmap and code structure (Week 3), coding style and inline documentation (Week 4), and testing strategy and QA (Week 5).

The latest CI run for the Week 6 quality gate passed all four jobs (`test`, `week4`, `week5`, `week6`): https://github.com/faiz1407/campustask/actions/runs/46830239902.

## Roadmap

1. Design: wireframes, database schema, API contract
2. Backend: PostgreSQL storage, courses
3. Frontend: dashboard summary, improved layout
4. Accounts: registration, login, access control
5. Testing: unit, integration, system and acceptance (Week 5 plan and execution log)
6. Final integration, code review and release readiness (Week 6 plan), then deployment for version 1.0

## Contributing and workflow

- Work on a branch named `feature/short-description` and open a pull request
- Use commit prefixes such as `feat:`, `fix:`, `docs:`, `test:`
- All tests must pass before merging
- Complete the PR template and review checklist; high-risk files require CODEOWNERS review

## Author

Faizan Parihar

## License

MIT, see [LICENSE](LICENSE).
