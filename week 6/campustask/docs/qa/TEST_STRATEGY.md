# CampusTask — Testing Strategy and Quality Assurance Plan

**Version:** 1.0 · **Date:** 27 November 2026 · **Owner:** Faizan Parihar (Junior Software Developer Intern)

## 1. Purpose and quality goal

This plan defines how CampusTask is tested before a release. Its goal is to give the team repeatable evidence that the product is functional, reliable and safe to change. Testing is not a final phase: it starts with reviewing the Week 1 requirements and continues through development, integration and release.

Quality goals for version 0.1:

| Goal | Measure | Target |
| --- | --- | --- |
| Functional correctness | Acceptance scenarios passing | 100% of US-01 to US-05 |
| Code coverage | Jest coverage thresholds in `backend/jest.config.js` | ≥90% statements/lines, ≥85% branches |
| Regression safety | `npm run check` on every push | Zero failures |
| Usability | Manual web smoke checklist | No blocker or critical defect open |
| Performance | 60-task dashboard request | Under 1 second locally |

## 2. Testing lifecycle (STLC)

| Phase | Activities | Exit criterion |
| --- | --- | --- |
| 1. Requirement analysis | Read user stories, acceptance criteria and OpenAPI spec; list testable conditions | Every story has at least one test condition |
| 2. Test planning | Choose levels, tools, environment, coverage thresholds and schedule | This document approved |
| 3. Test design | Write cases with boundary values, partitions and Given/When/Then steps | Test case catalogue complete |
| 4. Environment setup | Install dependencies, seed and reset test data, configure CI | `npm ci` and `npm run check` work from a clean clone |
| 5. Execution | Run unit, integration, system and acceptance suites; record results | All planned cases executed |
| 6. Defect management | Log, triage, fix, re-test and close defects | No open blocker or critical defect |
| 7. Closure | Review coverage, metrics and retrospective actions | Release/QA sign-off recorded |

The lifecycle follows a V-model: each development stage has a matching test stage (requirements → acceptance, design → system, components → integration, code → unit).

## 3. Test levels

| Level | Scope | Technique | Tool / command | Owner | Entry → Exit |
| --- | --- | --- | --- | --- | --- |
| Unit | `validators.js`, `taskService.js`, `config.js`, boundary rules | Equivalence partitioning, boundary-value analysis, state checks | Jest · `npm run test:unit` | Developer | Code compiles → all unit cases pass, coverage gate green |
| Integration | Route → service → store; error mapping; combined filters | Interface and error-propagation tests | Jest + Supertest · `npm run test:integration` | Developer | Units pass → data and errors cross every layer correctly |
| System | Whole app over HTTP: health, static UI, journeys, response contract, volume smoke | End-to-end scenarios, black-box contract checks | Jest + Supertest · `npm run test:system` | QA / developer | Integration passes → journeys work on the built app |
| Acceptance | US-01 to US-05 from a student's point of view | BDD, Given/When/Then, executable specifications | Jest · `npm run test:acceptance`; Gherkin in `docs/qa/features/` | Product owner + QA | System passes → product owner accepts scenarios |

Regression suite: `tests/tasks.test.js` (11 API cases) is run with every change and complements the level-specific suites.

## 4. Test design techniques

- **Equivalence partitioning:** valid/invalid title, date, priority and status classes.
- **Boundary-value analysis:** title 2/3/120/121 characters, description 1000/1001 characters, course 60/61 characters, leap and impossible dates.
- **Decision tables:** combinations of status, priority, course and overdue filters.
- **State transition:** `todo` → `in-progress` → `done` and reopening a task.
- **Error guessing:** malformed JSON, unknown IDs, unknown routes, empty PATCH body.
- **Negative testing:** every validation rule is tested with an invalid value, not only the happy path.

## 5. Methodologies

- **TDD (red–green–refactor):** for new business rules. Write a failing Jest case, implement the smallest change, then refactor while the suite stays green. `validators.boundary.test.js` follows this cycle for the length and date limits.
- **BDD:** product owner and developer agree on Gherkin scenarios before coding; `docs/qa/features/tasks.feature` is the readable specification and `tests/acceptance/acceptance.test.js` is its executable twin in CI.
- **ATDD:** acceptance criteria are written as tests before implementation, so "done" means the scenario passes.
- **Manual exploratory testing:** a short checklist for browser behaviour, responsiveness and visual layout that automation does not cover.

## 6. Tools

| Tool | Use | Why |
| --- | --- | --- |
| Jest | Unit, system and acceptance runner; coverage | Fast, built-in assertions and mocking |
| Supertest | HTTP-level integration and system tests | Exercises Express without managing a live port |
| JUnit 5 | Reference framework for the Java UI automation example | Industry standard for JVM teams |
| Selenium WebDriver | Browser automation for the web interface | Real-browser verification across browsers |
| Cucumber / Gherkin | Business-readable acceptance specifications | Shared language between technical and non-technical roles |
| GitHub Actions | Continuous integration and quality gate | Blocks a merge when tests or coverage fail |
| Manual checklist | Exploratory UI and accessibility checks | Catches issues automation misses |

Example Selenium + JUnit 5 test (planned when the UI automation project is added):

```java
@Test
void studentCanAddAndCompleteTask() {
    driver.get("http://localhost:3000/");
    driver.findElement(By.id("title")).sendKeys("DBMS assignment");
    driver.findElement(By.id("dueDate")).sendKeys("2030-12-05");
    driver.findElement(By.id("add-task")).click();
    assertTrue(driver.findElement(By.cssSelector(".task-card")).isDisplayed());
}
```

## 7. Environment and test data

- Runtime: Node.js 20 in CI, Node.js 18+ locally. Install with `npm ci` from `backend/package-lock.json`.
- Test data: the in-memory store is cleared before each test (`store.clear()`) or through public DELETE endpoints in black-box suites. No manual database setup is needed.
- Dates in the future (2030–2035) keep tests stable; overdue tests use fixed past dates such as `2020-01-01`.
- No production data, credentials or external services are used.

## 8. Defect management

Severity describes technical impact; priority describes business urgency.

| Severity | Example | Response |
| --- | --- | --- |
| Blocker | API crashes, data loss | Fix immediately; stop release |
| Critical | Validation bypass, wrong overdue result | Fix before release |
| Major | Wrong status code, incorrect sort order | Fix in current iteration |
| Minor | Misleading error text | Fix when time permits |
| Trivial | Cosmetic issue | Backlog |

Lifecycle: **New → Triaged → Assigned → Fixed → Verified → Closed** (or *Reopened* if verification fails). Every defect carries steps to reproduce, expected/actual result, environment, severity, priority and evidence. See `DEFECT_LOG.md` and `BUG_REPORT_TEMPLATE.md`.

## 9. Metrics and exit criteria

Collected from `coverage/coverage-summary.json` and CI logs: statements, branches, functions and lines covered; pass rate; number of open defects by severity; mean time to verify a fix.

Release exit criteria: all 69 tests pass, coverage thresholds met, zero blocker/critical defects, manual smoke checklist complete, and acceptance scenarios accepted by the product owner.

## 10. Roles and schedule

| Role | Responsibility |
| --- | --- |
| Developer | Unit and integration tests, fixes, coverage |
| QA / tester | System tests, defect triage, execution log, exploratory checks |
| Product owner | Acceptance criteria and sign-off |
| CI pipeline | Runs the gate on every push and pull request |

Testing is scheduled across Weeks 7 to 9 of the roadmap: Week 7 unit and integration, Week 8 system and automation, Week 9 acceptance, regression and release sign-off.
