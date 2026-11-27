# CampusTask coding style guide

This guide keeps the code consistent and readable. **Tools decide formatting; people discuss design.** Whatever can be checked automatically is enforced by Prettier, ESLint or CI, so reviewers can focus on logic. The longer explanation with examples is in `docs/Week4_Task_Coding_Style_Guidelines_Inline_Documentation.docx`.

## 1. Principles

1. **Readability first.** Code is read far more often than it is written.
2. **Consistency over personal preference.**
3. **Simple beats clever.**
4. **Automate.** Format on save, check locally, check again in CI.
5. **Explain why.** Code shows what happens; comments explain why.

## 2. Tools

| Purpose | Tool | Command |
| --- | --- | --- |
| Editor settings | EditorConfig (`.editorconfig`) | automatic |
| Formatting | Prettier (`.prettierrc`) | `npm run format`, `npm run format:check` |
| Bug and style rules | ESLint (`backend/eslint.config.js`) | `npm run lint` |
| Doc comment rules | eslint-plugin-jsdoc | part of `npm run lint` |
| API documentation | JSDoc | `npm run docs:api` (output in `docs/api/`) |
| Everything at once | npm script | `npm run check` |

Run commands inside the `backend` folder. In VS Code install the recommended extensions; format on save is configured in `.vscode/settings.json`.

## 3. Files and folders

- One responsibility per file; the file name matches its main export (`taskService.js` exports `TaskService`).
- Layers: `routes` (HTTP) call `services` (business rules) call `store` or `repositories` (storage). Never skip a layer.
- Order inside a file: `'use strict'`, file header comment, imports (Node, packages, local), constants, helpers, main code, `module.exports`.
- Keep files short (about 200 lines). Tests are named `<module>.test.js` in `backend/tests`.

## 4. Naming

| Element | Convention | Example |
| --- | --- | --- |
| Variables, functions | camelCase; functions start with a verb | `dueDate`, `createTask` |
| Booleans | prefix `is`, `has`, `can`, `should` | `isOverdue` |
| Classes | PascalCase | `TaskService` |
| Constants | UPPER_SNAKE_CASE | `PRIORITY_RANK` |
| Back-end files | camelCase | `taskService.js` |
| Database tables and columns | snake_case, plural tables | `tasks`, `due_date` |
| API paths | lower case plural nouns | `/api/tasks/:id` |
| JSON fields | camelCase | `dueDate` |
| Environment variables | UPPER_SNAKE_CASE | `DATABASE_URL` |
| Git branches | `type/short-description` | `feature/course-module` |
| Test names | a sentence describing behaviour | `never reports a completed task as overdue` |

Names describe purpose, not type. No single-letter names except short loop counters (`i`) and `err`. Use one word per concept everywhere.

## 5. Formatting (enforced by Prettier)

2 spaces, no tabs; maximum line length 100; single quotes in JavaScript; semicolons; trailing commas where valid in ES5; LF line endings; braces on the same line; one blank line between functions; no trailing whitespace; one newline at the end of a file.

## 6. Code rules

- `const` by default, `let` when reassigned, never `var`; always `===`.
- Functions about 30 lines or fewer, at most 4 parameters, nesting at most 3 levels, complexity at most 12 (ESLint warns).
- Prefer early returns over deep nesting; no magic numbers or strings (use named constants such as `LIMITS.TITLE_MAX`).
- `async`/`await`; never ignore a promise; throw the typed errors from `src/errors.js`.
- Validate all input on the server; parameterised SQL only; read `process.env` only in `config.js`.
- No leftover `console.log`; no commented-out code.

## 7. Comments and inline documentation

**The code says what; the comment says why.**

- Every file starts with a `@file` comment.
- Every exported function, class and method has a JSDoc comment: one-sentence summary, `@param` with description, `@returns` with description, `@throws`, and an `@example` when usage is not obvious. ESLint warns when they are missing.
- Use `@typedef` for shapes that are passed around (for example `Task`).
- Use `//` comments only for a business rule, a non-obvious reason, a workaround, a warning, or a short summary of a complex block.
- `TODO`, `FIXME` and `HACK` need a reason and, when possible, a work package: `// TODO(WP3.5): replace with cursor pagination`.
- When you change code, change its comment in the same commit.

```js
/**
 * One-sentence summary in the present tense.
 *
 * Optional paragraph with the reason or rule being implemented.
 *
 * @param {string} id - What the parameter is.
 * @param {object} [options] - Optional parameters are in square brackets.
 * @returns {Task} What is returned.
 * @throws {NotFoundError} When the task does not exist.
 * @example
 * service.get('123');
 */
```

## 8. Other file types

- **SQL:** upper-case keywords, snake_case names, one column per line, named constraints, a comment above each table.
- **HTML:** semantic elements; every input has a visible `<label>`; double quotes.
- **CSS:** one rule per line; lower-case class names with hyphens; colours and spacing through variables.
- **JSON and YAML:** two spaces; JSON keys in camelCase.
- **Markdown:** headings in sentence case; fenced code blocks with a language.

## 9. Git and review

- Branch from `main`; commit messages in the imperative with a prefix (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`); pull requests under about 400 changed lines; CI must be green before merging.
- Reviewers check: requirement met, layers respected, names clear, input validated, errors handled, tests present, public functions documented, docs updated. Style questions a tool can answer are not discussed in reviews: run the formatter.

## 10. Exceptions and changes

Break a rule only with a good reason and explain it in a comment (`// eslint-disable-next-line ... -- reason`). To change this guide, open an issue with the proposal and the reason, then update this file and the tool configuration in one pull request.
