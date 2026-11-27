# Week 5: Testing Strategy and Quality Assurance Plan

This folder contains the Week 5 deliverable for the Junior Software Developer internship.

## What is here

| Item | Path |
| --- | --- |
| Full report (Word) | [`Week5_Task_Testing_Strategy_Quality_Assurance_Plan.docx`](Week5_Task_Testing_Strategy_Quality_Assurance_Plan.docx) |
| Complete codebase | [`campustask/`](campustask/) |
| Testing strategy and QA plan | [`campustask/docs/qa/TEST_STRATEGY.md`](campustask/docs/qa/TEST_STRATEGY.md) |
| Test case catalogue | [`campustask/docs/qa/TEST_CASES.md`](campustask/docs/qa/TEST_CASES.md) |
| Requirements traceability | [`campustask/docs/qa/TRACEABILITY.md`](campustask/docs/qa/TRACEABILITY.md) |
| Defect log and feedback loop | [`campustask/docs/qa/DEFECT_LOG.md`](campustask/docs/qa/DEFECT_LOG.md) |
| Execution log and coverage | [`campustask/docs/qa/TEST_EXECUTION_LOG.md`](campustask/docs/qa/TEST_EXECUTION_LOG.md) |
| Gherkin acceptance features | [`campustask/docs/qa/features/tasks.feature`](campustask/docs/qa/features/tasks.feature) |
| CI workflow | [`campustask/.github/workflows/ci.yml`](campustask/.github/workflows/ci.yml) and the repository root workflow |

## Verify the code

```bash
cd campustask/backend
npm ci
npm run check
npm run test:unit
npm run test:integration
npm run test:system
npm run test:acceptance
npm run docs:api
```

Expected result: ESLint and Prettier report no issues, all 69 tests pass in 8 suites, coverage is above the configured thresholds (97.56% statements, 92.72% branches, 100% functions, 98.65% lines), and JSDoc writes the HTML documentation to `docs/api/`.
