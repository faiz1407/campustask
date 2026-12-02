# CampusTask implementation roadmap

Planned schedule for version 1.0: 10 weeks starting Monday 16 November 2026, about 190 hours in total. The full explanation (phases, module breakdown, practices, risks) is in `docs/Week3_Task_Implementation_Roadmap_Code_Structure.docx`. The same work packages are available as a spreadsheet in `docs/backlog.csv`.

## Milestones

| ID | Milestone | Date | Exit criteria |
| --- | --- | --- | --- |
| M1 | Requirements baseline | 20 Nov 2026 | Requirements, scope, risks and schedule approved; repository with CI |
| M2 | Design approved | 4 Dec 2026 | Wireframes, data model, API contract and code structure agreed |
| M3 | MVP complete | 25 Dec 2026 | Tasks, courses, dashboard and front end work end to end on PostgreSQL; tests pass in CI |
| M4 | Accounts and reminders | 8 Jan 2027 | Registration, login and email reminders pass acceptance tests |
| M5 | Testing complete | 15 Jan 2027 | At least 70 percent coverage; performance and usability targets met or documented |
| M6 | Release v1.0 | 22 Jan 2027 | Deployed, documented, tagged v1.0.0 |

## Work packages

| ID | Phase | Work package | Weeks | Hours | Depends on | Status |
| --- | --- | --- | --- | --- | --- | --- |
| WP1.1 | 1 Planning | Requirements baseline | W1 | 14 | - | Done |
| WP1.2 | 1 Planning | Repository scaffold and CI | W1 | 6 | WP1.1 | Done |
| WP2.1 | 2 Design | Wireframes for core screens | W2 | 8 | WP1.1 | Drafted |
| WP2.2 | 2 Design | Database schema and API contract | W2-W3 | 9 | WP1.1 | Drafted |
| WP2.3 | 2 Design | Architecture and code structure plan | W2-W3 | 8 | WP2.2 | Drafted |
| WP3.1 | 3 Backend | PostgreSQL setup and migrations | W3 | 8 | WP2.2 | Planned |
| WP3.2 | 3 Backend | Task repository on PostgreSQL | W3-W4 | 10 | WP3.1 | Planned |
| WP3.3 | 3 Backend | Courses module | W4 | 8 | WP3.2 | Planned |
| WP3.4 | 3 Backend | Dashboard summary endpoint | W4-W5 | 6 | WP3.2 | Planned |
| WP3.5 | 3 Backend | Logging, pagination, hardening | W5-W6 | 8 | WP3.2 | Planned |
| WP4.1 | 4 Frontend | Front-end module structure | W4 | 8 | WP2.1 | Planned |
| WP4.2 | 4 Frontend | Task list and filters | W5 | 10 | WP4.1, WP3.2 | Planned |
| WP4.3 | 4 Frontend | Task form and validation | W5-W6 | 8 | WP4.1 | Planned |
| WP4.4 | 4 Frontend | Dashboard UI and responsive layout | W6 | 8 | WP4.2, WP3.4 | Planned |
| WP4.5 | 4 Frontend | Accessibility pass | W6 | 6 | WP4.4 | Planned |
| WP5.1 | 5 Auth and reminders | Authentication back end | W7-W8 | 9 | WP3.2 | Planned |
| WP5.2 | 5 Auth and reminders | Authentication UI | W8 | 4 | WP5.1, WP4.3 | Planned |
| WP5.3 | 5 Auth and reminders | Reminder service and scheduler | W8 | 8 | WP5.1 | Planned |
| WP5.4 | 5 Auth and reminders | Email adapter and reminder UI | W8 | 4 | WP5.3 | Planned |
| WP6.1 | 6 Testing | Test expansion to 70 percent coverage | W7 | 8 | WP3.2 | Planned |
| WP6.2 | 6 Testing | Security tests | W9 | 5 | WP5.1 | Planned |
| WP6.3 | 6 Testing | Load test and tuning | W9 | 4 | WP3.5 | Planned |
| WP6.4 | 6 Testing | Pilot usability test and fixes | W9 | 8 | WP5.2, WP4.5 | Planned |
| WP7.1 | 7 Deployment | Deployment pipeline | W9-W10 | 6 | WP5.4 | Planned |
| WP7.2 | 7 Deployment | Documentation and user guide | W10 | 6 | WP6.4 | Planned |
| WP7.3 | 7 Deployment | Final review and release v1.0.0 | W10 | 3 | WP7.1, WP7.2, WP6.4 | Planned |

## Weekly plan

| Week | Starts | Planned hours | Work packages |
| --- | --- | --- | --- |
| W1 | 16 Nov | 20 | WP1.1 (14 h), WP1.2 (6 h) |
| W2 | 23 Nov | 18 | WP2.1 (8 h), WP2.2 (5 h), WP2.3 (5 h) |
| W3 | 30 Nov | 19 | WP2.2 (4 h), WP2.3 (3 h), WP3.1 (8 h), WP3.2 (4 h) |
| W4 | 7 Dec | 24 | WP3.2 (6 h), WP3.3 (8 h), WP3.4 (2 h), WP4.1 (8 h) |
| W5 | 14 Dec | 24 | WP3.4 (4 h), WP3.5 (6 h), WP4.2 (10 h), WP4.3 (4 h) |
| W6 | 21 Dec | 20 | WP3.5 (2 h), WP4.3 (4 h), WP4.4 (8 h), WP4.5 (6 h) |
| W7 | 28 Dec | 14 | WP5.1 (6 h), WP6.1 (8 h) |
| W8 | 4 Jan | 19 | WP5.1 (3 h), WP5.2 (4 h), WP5.3 (8 h), WP5.4 (4 h) |
| W9 | 11 Jan | 20 | WP6.2 (5 h), WP6.3 (4 h), WP6.4 (8 h), WP7.1 (3 h) |
| W10 | 18 Jan | 12 | WP7.1 (3 h), WP7.2 (6 h), WP7.3 (3 h) |

Capacity assumption: 15 to 20 hours per week as a baseline, with peaks of up to 24 hours in weeks 4 and 5 (no holidays) offset by lighter weeks 7 and 10.

## Critical path

WP1.1, WP2.2, WP3.1, WP3.2, WP5.1, WP5.3, WP5.4, WP7.1, WP7.3. A delay in any of these delays the release. WP6.4 (pilot test) is near-critical; other packages have slack.

## Tracking

Work packages are tracked as GitHub issues on a project board with the columns Backlog, Ready, In progress, In review and Done. Update `docs/backlog.csv` status at each milestone.
