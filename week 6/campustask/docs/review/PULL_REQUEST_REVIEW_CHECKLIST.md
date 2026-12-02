# Pull Request Review Checklist

Use this checklist in every PR description or review comment.

## Author pre-submit

- [ ] Branch name follows `feature/*`, `fix/*`, `docs/*`, or `test/*`.
- [ ] `npm run check` passes locally.
- [ ] New/changed behavior has tests at the right level.
- [ ] Docs updated: README, OpenAPI, JSDoc, QA docs, or report as needed.
- [ ] No secrets, debug logs, or unrelated file changes.
- [ ] PR description explains why, what changed, and how it was tested.

## Reviewer

- [ ] I understand the problem and the proposed solution.
- [ ] Code is correct for normal, boundary and error cases.
- [ ] Tests cover the change and would fail before the fix.
- [ ] Naming, structure and style follow the project conventions.
- [ ] Error handling is safe and consistent.
- [ ] No security, performance or maintainability red flags.
- [ ] CI is green and conversations are resolved.

## High-risk changes (require extra care)

- [ ] Validation rules / data constraints
- [ ] Error response format
- [ ] API contract or OpenAPI spec
- [ ] CI workflow or dependency updates
- [ ] Authentication/authorization (future)
- [ ] Persistence/schema migration (future)