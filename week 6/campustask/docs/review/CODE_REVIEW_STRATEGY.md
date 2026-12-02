# CampusTask — Code Review Strategy

**Version:** 1.0 · **Date:** 2 December 2026 · **Owner:** Faizan Parihar

## 1. Goal

Code review is a quality control and knowledge-sharing activity. Its purpose is to catch defects, improve design, maintain consistency, and spread understanding of the codebase before changes reach main.

## 2. Review principles

- **Review the change, not the person.** Comments describe code and impact.
- **Small reviews are better.** Prefer focused PRs under ~400 lines of meaningful change.
- **Automate the boring parts.** Formatting, lint, tests and coverage run in CI before human review.
- **Every comment needs intent.** Label feedback as blocker, suggestion, question, or nit.
- **No silent approvals for risky changes.** Validation, auth, error handling, CI and data model changes require careful review.

## 3. Review workflow

| Stage | Actor | Action | Exit |
| --- | --- | --- | --- |
| 1. Author prepares PR | Developer | Runs `npm run check`, writes clear description, links issue/story, adds screenshots/logs where relevant | PR template complete |
| 2. Automated gate | GitHub Actions | Lint, format, unit/integration/system/acceptance, coverage, JSDoc | All checks green |
| 3. Peer review | Reviewer | Checks correctness, design, tests, security, readability, docs | Comments resolved or accepted |
| 4. Rework | Developer | Addresses feedback, adds regression tests, replies to each comment | Re-review requested |
| 5. Approval | Reviewer | Confirms checks and conversations resolved | Approved |
| 6. Merge | Maintainer/author | Squash or merge per policy; delete branch | Main remains green |

## 4. Review checklist

### Correctness
- Does the code do what the PR says?
- Are edge cases, null/empty inputs and error paths handled?
- Are status codes and response shapes correct?

### Tests
- Is there a failing-before/passing-after test for the change?
- Are tests at the right level (unit vs integration vs system)?
- Do tests avoid brittle timing and hidden external dependencies?

### Design and maintainability
- Does the change respect module boundaries?
- Is duplication justified or removable?
- Are names clear and consistent with the style guide?

### Security and reliability
- Is input validated? Are errors safe and non-leaky?
- Are secrets, tokens or personal data absent from code/logs?
- Are dependency and config changes reviewed?

### Documentation
- Are README/OpenAPI/JSDoc/QA docs updated?
- Is the PR description sufficient for a future maintainer?

## 5. Roles and responsibilities

| Role | Responsibilities | Can approve? |
| --- | --- | --- |
| Author | Implements change, tests, documents, responds to feedback | No (own PR) |
| Peer reviewer | Reviews correctness, tests, readability, maintainability | Yes |
| QA reviewer | Checks test coverage, acceptance criteria, regression risk | Yes for QA aspects |
| Maintainer | Final merge, release discipline, resolves policy conflicts | Yes |
| Product owner (optional) | Confirms acceptance criteria for user-facing behavior | Sign-off, not code approval |

For a solo internship project, roles may be simulated: the author writes the PR as if for review, runs the checklist, and records self-review evidence.

## 6. Feedback handling

- **Blocker:** must be fixed before merge.
- **Suggestion:** should be considered; author explains if not adopted.
- **Question:** author clarifies code or docs.
- **Nit:** minor style/readability; can be batched.

Feedback SLA (team setting): initial review within 1 business day; author response within 1 business day. In this internship simulation, self-review is completed before pushing to main.

## 7. Metrics

| Metric | Target | Use |
| --- | --- | --- |
| PR size | < 400 LOC preferred | Keeps reviews effective |
| Time to first review | < 1 business day | Avoids stale branches |
| Review iterations | 1–2 typical | Signals clarity and test quality |
| Escaped defects | Trend down | Measures review effectiveness |
| CI pass rate before review | High | Shows author discipline |