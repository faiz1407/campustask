# Contributing to CampusTask

These rules keep the code consistent and easy to maintain. They apply to every change, including those made by the project owner.

## Workflow

1. Pick a work package or issue from `docs/ROADMAP.md` or the project board.
2. Create a branch from `main` named `feature/short-description`, `fix/short-description` or `docs/short-description`.
3. Make small, focused commits using the prefixes below.
4. Run the checks locally (see below), then push and open a pull request.
5. The CI workflow must pass before the pull request is merged.
6. Delete the branch after merging.

## Commit messages

Use the imperative mood and one of these prefixes:

- `feat:` a new feature, for example `feat: add overdue filter`
- `fix:` a bug fix
- `docs:` documentation only
- `test:` adding or changing tests
- `refactor:` code change that does not alter behaviour
- `chore:` tooling, configuration, dependencies

## Checks before every push

Run these inside the `backend` folder:

```bash
npm run check           # lint + format check + tests in one command

# or one at a time:
npm run lint            # ESLint (including JSDoc rules)
npm run format:check    # Prettier (use npm run format to fix)
npm test                # Jest tests
npm run docs:api        # build the API documentation from JSDoc comments

The full coding conventions are in docs/STYLE_GUIDE.md.
```

## Code guidelines

- Keep the layers separate: routes call services, services call repositories. Routes never touch storage and repositories never contain business rules.
- Validate all input on the server. Use parameterised queries for SQL.
- Throw the application errors from `src/errors.js` and let the error middleware build the response.
- Read configuration only through `src/config.js`; never use `process.env` elsewhere and never commit secrets.
- Prefer small functions with one purpose, descriptive names and no magic values.
- Public functions need JSDoc comments; comments explain why, not what (see the style guide).
- Every new feature needs tests and, where it changes the API, an update to `docs/openapi.yaml`.

## Definition of done

- Acceptance criteria are met and demonstrated.
- Tests are written and passing, and coverage does not fall.
- Lint and format checks pass.
- Input validation and error handling are implemented.
- Documentation (README, OpenAPI file, roadmap) is updated.
