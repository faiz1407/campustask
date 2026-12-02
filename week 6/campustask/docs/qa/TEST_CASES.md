# CampusTask — Test Case Catalogue

**Version:** 1.0 · **Date:** 27 November 2026 · **Status:** Executed, all passing

Each case can be run from `backend/` with the phase command shown in `TEST_STRATEGY.md`. Automated cases are linked to the file that implements them.

## Unit tests (TC-U)

| ID | Scenario | Steps / input | Expected result | Automated in |
| --- | --- | --- | --- | --- |
| TC-U-01 | Minimum title length | Submit `title: 'abc'` | Accepted, title trimmed and stored | `tests/unit/validators.boundary.test.js` |
| TC-U-02 | Title below minimum | Submit `title: 'ab'` | 400-style validation error naming `title` | same |
| TC-U-03 | Maximum title length | Submit 120 characters | Accepted | same |
| TC-U-04 | Title above maximum | Submit 121 characters | Validation error | same |
| TC-U-05 | Whitespace trimming | Submit `'  DBMS quiz  '` | Stored as `'DBMS quiz'` | same |
| TC-U-06 | Description boundary | Submit 1000 then 1001 characters | First accepted, second rejected | same |
| TC-U-07 | Course boundary | Submit 60 then 61 characters | First accepted, second rejected | same |
| TC-U-08 | Leap day | Validate `2028-02-29` | Accepted | same |
| TC-U-09 | Non-leap February 29 | Validate `2027-02-29` | Rejected | same |
| TC-U-10 | Impossible dates | Validate `2030-02-31`, `2030-04-31` | Rejected | same |
| TC-U-11 | Date format | Validate `2030-1-5`, `15-06-2030`, number, null | Rejected | same |
| TC-U-12 | Enumerations | Try all priorities and statuses, then `urgent` / `finished` | Documented values accepted, others rejected | same |
| TC-U-13 | Empty partial update | `validateTask({}, true)` | Error: at least one field required | same |
| TC-U-14 | Sorting and overdue rules | Inject a fake store with mixed tasks | Correct order; done tasks never overdue | `tests/taskService.test.js` |
| TC-U-15 | Configuration | Set invalid `PORT` / `NODE_ENV` | Fails fast with a readable message | `tests/config.test.js` |

## Integration tests (TC-I)

| ID | Scenario | Steps / input | Expected result | Automated in |
| --- | --- | --- | --- | --- |
| TC-I-01 | Create then read | POST task, GET by returned id | Same field values in both responses | `tests/integration/taskApi.integration.test.js` |
| TC-I-02 | Update propagates | POST, PATCH status, GET with filter | Updated task appears under new status | same |
| TC-I-03 | Delete propagates | POST, DELETE, GET by id | 204 then 404 | same |
| TC-I-04 | Combined filters | GET with status + priority + course | Only the matching task returned | same |
| TC-I-05 | Sort by priority | GET `sort=priority` | high before low, ties by due date | same |
| TC-I-06 | Unknown sort | GET `sort=unknown` | 200 with default due-date order | same |
| TC-I-07 | Missing resource | PATCH unknown id | 404 JSON error | same |
| TC-I-08 | Multiple invalid fields | POST short title, bad date, bad priority | 400 with three details | same |
| TC-I-09 | Unknown route | GET `/api/unknown` | 404 `Route not found` | same |
| TC-I-10 | Malformed JSON | POST invalid JSON body | 400 JSON error, no stack trace | same |

## System tests (TC-S)

| ID | Scenario | Steps / input | Expected result | Automated in |
| --- | --- | --- | --- | --- |
| TC-S-01 | Health | GET `/api/health` | 200, ok status, ISO timestamp | `tests/system/endToEnd.system.test.js` |
| TC-S-02 | Web delivery | GET `/` | 200 HTML containing CampusTask | same |
| TC-S-03 | Full journey | Create → list → complete → filter → delete | Each step visible to the next | same |
| TC-S-04 | Overdue separation | Add late open, late done, future task | Only late open task in overdue filter | same |
| TC-S-05 | Response contract | POST and inspect all fields | UUID id, all documented fields, timestamps | same |
| TC-S-06 | Volume smoke | Create 60 tasks, time the list request | 60 returned in under 1 second | same |

## Acceptance tests (TC-A)

| ID | User story | Given / When / Then | Expected result | Automated in |
| --- | --- | --- | --- | --- |
| TC-A-01 | US-01 Add a task | Given title and due date; When added; Then defaults applied | 201, todo/medium/General | `tests/acceptance/acceptance.test.js` |
| TC-A-02 | US-02 Complete a task | Given an open task; When completed; Then absent from open list | 200, status done | same |
| TC-A-03 | US-03 Review due work | Given two tasks; When dashboard opens; Then sorted by due date | Sooner task first | same |
| TC-A-04 | US-04 Spot overdue | Given late open and late done; When overdue filter used; Then only open one shown | One task returned | same |
| TC-A-05 | US-05 Invalid input | Given a short title; When submitted; Then readable error | 400 with title detail | same |

## Manual exploratory checklist (TC-M)

| ID | Check | Expected result | Result |
| --- | --- | --- | --- |
| TC-M-01 | Open the page in Chrome and Edge | Layout and buttons render | To run at release |
| TC-M-02 | Resize to 375 px width | No horizontal scroll, controls usable | To run at release |
| TC-M-03 | Submit an empty form in the browser | Inline error shown, no crash | To run at release |
| TC-M-04 | Reload after adding a task | UI still usable (in-memory data resets by design) | Known behaviour |
| TC-M-05 | Keyboard-only navigation through the form | All controls reachable | To run at release |
