# CampusTask — Requirements-to-tests traceability

| Requirement | Source | Acceptance condition | Test cases | Automated evidence |
| --- | --- | --- | --- | --- |
| US-01 Add a task | Week 1 user stories | Student creates a task with title and due date; defaults applied | TC-U-01..05, TC-I-01, TC-A-01 | `tests/tasks.test.js`, `tests/acceptance/acceptance.test.js` |
| US-02 Mark a task done | Week 1 user stories | Status changes to done and appears in done filter | TC-I-02, TC-S-03, TC-A-02 | `tests/integration/taskApi.integration.test.js`, `tests/system/endToEnd.system.test.js` |
| US-03 Review what is due | Week 1 user stories | Tasks sorted by due date or priority | TC-U-14, TC-I-05, TC-I-06, TC-A-03 | `tests/taskService.test.js`, `tests/acceptance/acceptance.test.js` |
| US-04 Spot overdue work | Week 1 user stories | Open tasks past due date shown; completed tasks excluded | TC-U-14, TC-S-04, TC-A-04 | `tests/taskService.test.js`, `tests/system/endToEnd.system.test.js` |
| US-05 Valid input only | Week 1 non-functional requirements | Invalid fields rejected with readable messages | TC-U-02, TC-U-06..13, TC-I-08, TC-I-10, TC-A-05 | `tests/unit/validators.boundary.test.js`, `tests/acceptance/acceptance.test.js` |
| API contract | `docs/openapi.yaml` | Documented fields, status codes and error shapes | TC-I-07, TC-I-09, TC-S-01, TC-S-02, TC-S-05 | `tests/integration/taskApi.integration.test.js`, `tests/system/endToEnd.system.test.js` |
| Performance | Week 1 non-functional requirements | Dashboard request stays interactive with typical data | TC-S-06 | `tests/system/endToEnd.system.test.js` |
| Configuration safety | Week 4 style guide | Invalid environment configuration fails fast | TC-U-15 | `tests/config.test.js` |

Every requirement has at least one automated test and a named owner. A change to a requirement must update this table in the same pull request.
