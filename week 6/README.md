# Week 6: Final Integration & Code Review Strategy

This folder contains the Week 6 deliverable for the Junior Software Developer internship.

## What is here

| Item | Path |
| --- | --- |
| Full report (Word) | [`Week6_Task_Final_Integration_Code_Review_Strategy.docx`](Week6_Task_Final_Integration_Code_Review_Strategy.docx) |
| Complete codebase | [`campustask/`](campustask/) |
| Final integration plan | [`campustask/docs/integration/INTEGRATION_PLAN.md`](campustask/docs/integration/INTEGRATION_PLAN.md) |
| Release readiness checklist | [`campustask/docs/integration/RELEASE_READINESS.md`](campustask/docs/integration/RELEASE_READINESS.md) |
| Code review strategy | [`campustask/docs/review/CODE_REVIEW_STRATEGY.md`](campustask/docs/review/CODE_REVIEW_STRATEGY.md) |
| PR review checklist | [`campustask/docs/review/PULL_REQUEST_REVIEW_CHECKLIST.md`](campustask/docs/review/PULL_REQUEST_REVIEW_CHECKLIST.md) |
| Team roles / RACI | [`campustask/docs/review/TEAM_ROLES_RACI.md`](campustask/docs/review/TEAM_ROLES_RACI.md) |
| QA artefacts | [`campustask/docs/qa/`](campustask/docs/qa/) |

## Verify

```bash
cd campustask/backend
npm ci
npm run check
npm run docs:api
```

Expected result: lint and format clean, all automated tests pass with coverage thresholds met, and JSDoc builds successfully.