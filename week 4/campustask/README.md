# CampusTask

A student assignment and deadline tracker. Students record tasks with a course, due date and priority, see what is due next, and spot what is overdue.

This folder contains the **Week 4 deliverable** for the Junior Software Developer internship: the coding style guide, the inline-documentation strategy, and the documented CampusTask codebase that applies both. It builds on the planning, architecture and roadmap work from Weeks 1 to 3.

## Project status

| Area | Status |
| --- | --- |
| Planning and requirements document (Week 1) | Complete (`docs/`) |
| System architecture design and UI mockups (Week 2) | Complete (`docs/`) |
| Implementation roadmap and code structure plan (Week 3) | Complete (`docs/`, `docs/ROADMAP.md`) |
| Task API (create, list, update, delete, filter, overdue) | Implemented with in-memory storage, in a layered structure |
| Simple web interface | Implemented |
| Automated tests | 31 passing |
| Lint and formatting | ESLint and Prettier configured, zero issues |
| Coding style guide and inline documentation (Week 4) | Complete (`docs/STYLE_GUIDE.md`, JSDoc in all modules) |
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
- Jest and Supertest for tests
- GitHub Actions for continuous integration

## Getting started

```bash
# 1. Clone the repository
git clone https://github.com/faiz1407/campustask.git
cd "campustask/week 4/campustask/backend"

# 2. Install dependencies
npm install

# 3. Run the complete quality gate (lint + format check + 31 tests)
npm run check

# 4. Generate the API documentation from the JSDoc comments
npm run docs:api

# 5. Start the server
npm start
```

Open http://localhost:3000 in your browser. The API is served from the same address under `/api`.

Configuration is read from environment variables (see `backend/.env.example`). To use another port, set `PORT`, for example `PORT=4000 npm start`.

## Quality gate

Run these commands inside `week 4/campustask/backend`:

```bash
npm run lint          # ESLint, including the JSDoc rules
npm run format:check  # Prettier, no files may need reformatting
npm test              # 31 Jest/Supertest tests
npm run check         # all three, the command CI runs
npm run docs:api      # JSDoc HTML output in docs/api/
```

The generated `docs/api/` folder is intentionally ignored by Git because it can be rebuilt from the source comments at any time.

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

The full design (component, deployment, data flow and sequence diagrams, UI mockups, security and scalability analysis) is in the architecture document in `docs/`.

## Project structure

```
campustask/
├── backend/
│   ├── src/
│   │   ├── app.js                    Express app, middleware, error handling
│   │   ├── server.js                 Entry point
│   │   ├── config.js                 Environment configuration and validation
│   │   ├── errors.js                 AppError, ValidationError, NotFoundError
│   │   ├── validators.js             Input validation
│   │   ├── routes/tasks.js           Thin HTTP layer
│   │   ├── services/taskService.js   Business rules
│   │   └── store/taskStore.js        In-memory data store
│   ├── db/schema.sql                 Planned PostgreSQL schema
│   ├── tests/                        API, service, configuration and validator tests
│   ├── eslint.config.js              Lint rules, including JSDoc checks
│   └── jsdoc.conf.json               JSDoc input and output configuration
├── frontend/                         Simple web interface
├── docs/
│   ├── Week1_Task_Project_Planning_Requirements_Analysis.docx
│   ├── Week2_Task_System_Architecture_Design_Mockup.docx
│   ├── Week3_Task_Implementation_Roadmap_Code_Structure.docx
│   ├── Week4_Task_Coding_Style_Guidelines_Inline_Documentation.docx
│   ├── STYLE_GUIDE.md                Short, actionable rules for the team
│   ├── ROADMAP.md                    Milestones, work packages, weekly plan
│   ├── backlog.csv                   Work packages for a spreadsheet or issue import
│   ├── openapi.yaml                  API specification (OpenAPI 3.0)
│   └── diagrams/                     All diagrams and UI mockups as PNG
├── .github/workflows/ci.yml          Runs lint, format check, tests and JSDoc build
├── CONTRIBUTING.md                   Workflow, conventions, definition of done
└── .editorconfig
```

## Documentation

The `docs/` folder contains the four weekly reports.

**Week 4, coding style guidelines and inline documentation:** covers naming conventions, formatting rules, code design limits, commenting strategy, JSDoc, Javadoc and Python docstrings, tools and automation, worked examples from this codebase, and how consistency supports code review and teamwork. The rules are summarised in `docs/STYLE_GUIDE.md`, and the full report is `docs/Week4_Task_Coding_Style_Guidelines_Inline_Documentation.docx`.

**Week 3, implementation roadmap and code structure:** covers the phased roadmap with a Gantt chart, 26 work packages with hours and dependencies, the critical path, the target code structure with module responsibilities, design patterns and coding practices with justification, technology choices, testing and deployment plan, roadblocks with mitigations, and maintainability and extensibility. The plan is also kept as code in `docs/ROADMAP.md` and `docs/backlog.csv`.

**Week 2, system architecture and mockups:** covers the system context, component and deployment views, module descriptions, data model, data flow and sequence diagrams, API design, UI mockups, external integrations, scalability, security and maintainability, and a record of technology decisions.

**Week 1, planning and requirements:** covers the project overview, objectives, stakeholders, functional and non-functional requirements, user stories, use cases, scope, technical approach, timeline, risk analysis and a traceability matrix.

The API is described in `docs/openapi.yaml`; paste it into any OpenAPI viewer such as the Swagger Editor to browse it.

## Roadmap

The schedule runs for 10 weeks from 16 November 2026 (about 190 hours). Details, work packages and the weekly plan are in [docs/ROADMAP.md](docs/ROADMAP.md).

1. Planning and design (weeks 1 to 3)
2. Backend: PostgreSQL storage, courses, dashboard (weeks 3 to 6)
3. Frontend: modular interface, accessibility (weeks 4 to 7)
4. Accounts and reminders (weeks 7 to 8)
5. Testing (weeks 7 to 9)
6. Deployment and release v1.0.0 (weeks 9 to 10)

## Contributing and workflow

See [CONTRIBUTING.md](CONTRIBUTING.md). In short: work on a branch named `feature/short-description`, use commit prefixes such as `feat:`, `fix:`, `docs:`, `test:`, and make sure `npm run lint`, `npm run format:check` and `npm test` pass before opening a pull request.

## Author

Faizan Parihar

## License

MIT, see [LICENSE](LICENSE).
