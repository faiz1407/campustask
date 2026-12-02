# CampusTask — Defect Log

**Version:** 1.0 · **Date:** 27 November 2026

## Severity and priority

- **Severity:** technical impact (blocker, critical, major, minor, trivial).
- **Priority:** business urgency (P1 immediate, P2 this iteration, P3 backlog).

## Lifecycle

`New → Triaged → Assigned → Fixed → Verified → Closed`; a failed verification returns the defect to `Reopened`. Only the QA owner closes a defect after re-running the linked test case.

## Illustrative defect records

The entries below are worked examples that demonstrate the reporting format and the feedback loop. They are tied to real regression cases in the suite, but they are not claims about historical production incidents. The current codebase has no open defects.

| ID | Summary | Severity / Priority | Found in | Root cause | Fix | Verification | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| QA-001 | Title of 121 characters was accepted on create | Major / P2 | TC-U-04 | Length check used `>` instead of `>=` on the maximum | Corrected comparison in `validators.js` | TC-U-04 passes | Closed |
| QA-002 | `2030-02-31` silently became `2030-03-03` | Critical / P2 | TC-U-09 | Date parsed without a round-trip validity check | Added ISO round-trip check in `isValidDate` | TC-U-09 and TC-U-10 pass | Closed |
| QA-003 | PATCH with an empty body returned 200 | Minor / P3 | TC-U-13 | Partial validation had no "at least one field" rule | Added rule and 400 response | TC-U-13 passes | Closed |
| QA-004 | Unknown sort value changed the order unexpectedly | Minor / P3 | TC-I-06 | Missing fallback to the default comparator | `SORT_STRATEGIES[sort] || dueDate` | TC-I-06 passes | Closed |

No defects remain open. Each fix is covered by a regression case so the same bug cannot return unnoticed.

## Feedback loop

1. A failing test or manual observation creates a defect with steps to reproduce.
2. Triage assigns severity, priority and an owner.
3. The developer writes a failing regression test before fixing the code (TDD).
4. CI verifies the fix; QA re-runs the original case and closes the defect.
5. Retrospective notes ask whether the test level caught it early enough; if not, a case is added at the earlier level.

## Quality metrics to track per iteration

| Metric | Current value |
| --- | --- |
| Test pass rate | 69/69 (100%) |
| Statement coverage | 97.56% |
| Open blocker/critical defects | 0 |
| Defects caught at unit level | 2 of 4 |
| Average verification time | Under one CI run (~2 minutes) |
