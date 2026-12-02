# CampusTask — Test Execution Log

**Run date:** 27 November 2026 · **Environment:** Windows, Node.js 20 LTS, clean `npm ci` install · **Commit:** Week 5 QA layer

## Gate result

| Command | Result |
| --- | --- |
| `npm run lint` | Pass, zero errors |
| `npm run format:check` | Pass, all files formatted |
| `npm run check` | Pass |

## Test suites

| Level | Command | Suites | Tests | Result |
| --- | --- | --- | --- | --- |
| Unit | `npm run test:unit` | 4 | 37 | Pass |
| Integration | `npm run test:integration` | 1 | 10 | Pass |
| System | `npm run test:system` | 1 | 6 | Pass |
| Acceptance | `npm run test:acceptance` | 1 | 5 | Pass |
| Full regression | `npm run test:coverage` | 8 | 69 | Pass |

The full regression run includes the 11 original API endpoint tests in `tests/tasks.test.js`, which span integration and system behaviour.

## Coverage (`npm run test:coverage`)

| Metric | Result | Threshold | Status |
| --- | --- | --- | --- |
| Statements | 97.56% (160/164) | 90% | Pass |
| Branches | 92.72% (102/110) | 85% | Pass |
| Functions | 100% (41/41) | 88% | Pass |
| Lines | 98.65% (147/149) | 90% | Pass |

Uncovered lines are the generic 500-error branch in `src/app.js` and defensive defaults that cannot occur through the public API. They are documented rather than chased with artificial tests.

## Defect status

No open blocker or critical defects. `DEFECT_LOG.md` illustrates the reporting format with worked examples and records the feedback loop used when a defect is found.

## Sign-off

Quality gate passed on 27 November 2026. Local commands are recorded above; the corresponding CI run with all three jobs passing (`test`, `week4`, `week5`) is https://github.com/faiz1407/campustask/actions/runs/46018710111.
