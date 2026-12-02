# CampusTask

A student assignment and deadline tracker. Students record tasks with a course, due date and priority, see what is due next, and spot what is overdue.

This folder contains the **Week 6 deliverable** for the Junior Software Developer internship: the final integration plan, code review strategy and the fully integrated CampusTask codebase. It consolidates the planning, architecture, roadmap, coding-style and testing work from Weeks 1 to 5.

## Project status

| Area | Status |
| --- | --- |
| Planning and requirements document (Week 1) | Complete (`docs/`) |
| System architecture design and UI mockups (Week 2) | Complete (`docs/`) |
| Implementation roadmap and code structure plan (Week 3) | Complete (`docs/`, `docs/ROADMAP.md`) |
| Coding style guide and inline documentation (Week 4) | Complete (`docs/STYLE_GUIDE.md`, JSDoc in all modules) |
| Testing strategy and QA plan (Week 5) | Complete (`docs/qa/`) |
| Final integration and code review strategy (Week 6) | Complete (`docs/integration/`, `docs/review/`) |
| Task API (create, list, update, delete, filter, overdue) | Implemented with in-memory storage, in a layered structure |
| Simple web interface | Implemented |
| Automated tests | 69 passing in 8 suites: unit, integration, system and acceptance |
| Coverage | 97.56% statements, 92.72% branches, 100% functions, 98.65% lines |
| Lint and formatting | ESLint and Prettier configured, zero issues |
| Database schema and OpenAPI specification | Written (`backend/db/schema.sql`, `docs/openapi.yaml`) |
| Authentication, PostgreSQL storage, courses, reminders | Planned (see roadmap) |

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
- Jest and Supertest for automated tests
- Gherkin for readable acceptance specifications
- GitHub Actions for continuous integration and the quality gate

## Getting started

```bash
# 1. Clone the repository
git clone https://github.com/faiz1407/campustask.git
cd "campustask/week 6/campustask/backend"

# 2. Install dependencies from the lock file
npm ci

# 3. Run the complete quality gate (lint + format + tests + coverage thresholds)
npm run check

# 4. Run a single test level
npm run test:unit
npm run test:integration
npm run test:system
npm run test:acceptance

# 5. Generate the API documentation from the JSDoc comments
npm run docs:api

# 6. Start the server
npm start
```

Open http://localhost:3000 in your browser. The API is served from the same address under `/api`.

Configuration is read from environment variables (see `backend/.env.example`). To use another port, set `PORT`, for example `PORT=4000 npm start`.

## Quality gate and test levels

| Command | What it checks | Result |
| --- | --- | --- |
| `npm run lint` | ESLint over source, tests and Jest config | Zero issues |
| `npm run format:check` | Prettier formatting | Zero issues |
| `npm run test:unit` | Validation boundaries, service rules, configuration | 37 tests pass |
| `npm run test:integration` | Route → service → store, error mapping, combined filters | 10 tests pass |
| `npm run test:system` | Whole application over HTTP, journeys, contract, smoke | 6 tests pass |
| `npm run test:acceptance` | Five Given/When/Then user-story scenarios | 5 tests pass |
| `npm run test:coverage` | All 69 tests plus coverage thresholds | All thresholds pass |
| `npm run check` | Lint, format and coverage gate together | Pass |
| `npm run docs:api` | JSDoc HTML output in `docs/api/` | Generated |

The generated `docs/api/` and `coverage/` folders are intentionally ignored by Git because they can be rebuilt from source at any time.

## Final integration and review documentation

| Document | Purpose |
| --- | --- |
| `docs/integration/INTEGRATION_PLAN.md` | Module inventory, interfaces, I1–I6 sequence, merge strategy and rollback |
| `docs/integration/RELEASE_READINESS.md` | Final pass/fail checklist with evidence |
| `docs/review/CODE_REVIEW_STRATEGY.md` | Review protocol, scheduling, criteria, principles and metrics |
| `docs/review/PULL_REQUEST_REVIEW_CHECKLIST.md` | Uniform author and reviewer checks |
| `docs/review/TEAM_ROLES_RACI.md` | Explicit responsibilities even for a solo project |
| `docs/review/SELF_REVIEW_LOG.md` | Recorded self-review evidence and feedback handled |
| `CODEOWNERS` | Designated reviewer for high-risk files |
| `.github/pull_request_template.md` | Consistent PR description and evidence |
| `docs/qa/` | Week 5 testing strategy, cases, traceability, defect and execution logs |
| `docs/openapi.yaml` | Single source of truth for the API contract |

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

## Architecture

CampusTask is a layered monolith. A request flows downwards through the layers and each layer only calls the one below it:

```
Browser  ->  Routes  ->  Middleware  ->  Services  ->  Repositories (store)  ->  Database
```

- **Routes** translate HTTP to service calls and contain no business logic.
- **Services** hold the business rules (validation, defaults, sorting, overdue logic) and are unit-tested without HTTP.
- **Store / repositories** are the only code that touches storage. The in-memory store and the planned PostgreSQL repository share the same method names, so swapping them does not change services or routes.
- **Errors** are thrown as application errors and converted into consistent JSON by one middleware.

The full design is in the Week 2 architecture document in `docs/`.

## Project structure

```
campustask/
├── backend/
│   ├── src/                      Express app, routes, services, store, validators
│   ├── db/schema.sql             Planned PostgreSQL schema
│   ├── tests/                    Unit, integration, system and acceptance suites
│   ├── jest.config.js            Coverage thresholds
│   ├── eslint.config.js          Lint rules, including JSDoc checks
│   └── jsdoc.conf.json           JSDoc input and output configuration
├── frontend/                     Simple web interface
├── docs/
│   ├── Week1..Week6 reports      Weekly deliverables
│   ├── integration/              Final integration plan and release checklist
│   ├── review/                   Review strategy, checklists, RACI and log
│   ├── qa/                       Week 5 testing strategy and QA artefacts
│   ├── STYLE_GUIDE.md            Short, actionable rules for the team
│   ├── ROADMAP.md                Milestones, work packages, weekly plan
│   ├── openapi.yaml              API specification (OpenAPI 3.0)
│   └── diagrams/                 Diagrams and UI mockups as PNG
├── .github/workflows/ci.yml      Runs lint, format, tests, coverage and JSDoc build
├── CODEOWNERS                    Designated reviewers for high-risk files
├── CONTRIBUTING.md               Workflow, conventions, definition of done
└── .editorconfig
```

## Documentation

The latest report is `Week6_Task_Final_Integration_Code_Review_Strategy.docx`. It covers the final integration plan, module inventory, merge strategies, review protocol and scheduling, quality checklists, roles and responsibilities, feedback management, post-integration QA, documentation for future iteration and a mapping to every item in the Week 6 brief.

Earlier reports cover planning and requirements (Week 1), architecture and mockups (Week 2), the implementation roadmap and code structure (Week 3), coding style and inline documentation (Week 4), and testing strategy and QA (Week 5).

## Roadmap

The schedule runs for 10 weeks from 16 November 2026 (about 190 hours). Details, work packages and the weekly plan are in [docs/ROADMAP.md](docs/ROADMAP.md).

1. Planning and design (weeks 1 to 3)
2. Backend: PostgreSQL storage, courses, dashboard (weeks 3 to 6)
3. Frontend: modular interface, accessibility (weeks 4 to 7)
4. Accounts and reminders (weeks 7 to 8)
5. Testing: unit and integration, then system and automation, then acceptance (weeks 7 to 9)
6. Deployment and release v1.0.0 (weeks 9 to 10)

## Contributing and workflow

See [CONTRIBUTING.md](CONTRIBUTING.md) and `docs/review/`. In short: work on a branch named `feature/short-description`, use commit prefixes such as `feat:`, `fix:`, `docs:`, `test:`, complete the PR template, and make sure `npm run check` passes before opening a pull request. Coverage thresholds are part of the definition of done.

## Author

Faizan Parihar

## License

MIT, see [LICENSE](LICENSE).
