# CampusTask — Final Integration Plan

**Version:** 1.0 · **Date:** 2 December 2026 · **Owner:** Faizan Parihar

## 1. Purpose

This plan describes how the CampusTask modules developed across Weeks 1–5 are integrated into one working system. It defines the integration order, interfaces, environment, verification steps, rollback rules and documentation required before release.

## 2. Module inventory

| Module | Location | Responsibility | Depends on | Integration risk |
| --- | --- | --- | --- | --- |
| Frontend UI | `frontend/` | Task form, list, filters, status actions | API contract | Medium — field or status mismatch |
| Routes / controllers | `backend/src/routes/` | HTTP mapping, request/response shape | Service, errors | Low |
| Validation | `backend/src/validators.js` | Input rules and cleaned values | None | Medium — rule drift from spec |
| Service layer | `backend/src/services/taskService.js` | Business rules, sorting, overdue logic | Validators, store, errors | Medium |
| Store / repository | `backend/src/store/taskStore.js` | Persistence abstraction | None | Low now; high when DB added |
| Error handling | `backend/src/errors.js`, `app.js` | Consistent JSON errors | All layers | Medium |
| Configuration | `backend/src/config.js` | Environment and startup checks | Env vars | Low |
| QA suite | `backend/tests/` | Unit/integration/system/acceptance | All modules | Low |
| CI workflow | `.github/workflows/ci.yml` | Automated quality gate | Tests, lint, docs | Low |

## 3. Integration strategy

CampusTask uses **incremental bottom-up integration** with a thin top-down smoke pass:

1. **Unit-stable components first:** validators, errors, config, store.
2. **Service integration:** service + store + validators.
3. **API integration:** routes + service + middleware + error handler.
4. **System integration:** frontend + API + static delivery.
5. **QA/CI integration:** full regression, coverage gate, JSDoc, GitHub Actions.

This order minimizes debugging scope: when a higher-level test fails, lower layers have already been verified.

## 4. Integration sequence

| Step | Integrate | Verification | Exit criterion | Rollback |
| --- | --- | --- | --- | --- |
| I1 | Validators + constants | `npm run test:unit` | All boundary and rule cases pass | Revert rule change; keep old contract |
| I2 | Service + in-memory store | Unit and integration tests | CRUD, sorting, overdue, 404/400 rules pass | Restore previous service/store commit |
| I3 | Routes + Express app | Supertest integration tests | Correct status codes and JSON shape | Disable route; keep service isolated |
| I4 | Frontend + API | System smoke tests and manual browser check | Create/list/complete/delete works in browser | Serve API-only; hide UI change behind branch |
| I5 | CI + docs | `npm run check`, `npm run docs:api` | Lint, format, coverage, docs all green | Fix pipeline before merge; no direct push to main |
| I6 | Release candidate | Acceptance + execution log | All US-01–US-05 accepted, no blocker/critical defect | Roll back to last green tag/commit |

## 5. Interface control

| Interface | Source of truth | Compatibility rule |
| --- | --- | --- |
| Task JSON shape | `docs/openapi.yaml`, `taskStore.js` typedef | Additive changes only in minor release; breaking changes require versioning |
| Validation rules | `validators.js`, `schema.sql` constraints | Code, schema and docs updated in same PR |
| Error responses | `errors.js`, `app.js` | Always `{ error, details? }`; no stack traces |
| Frontend API calls | `frontend/app.js` | Use documented endpoints only; no hidden coupling |
| CI contract | `package.json` scripts | Script names stable; CI calls scripts, not ad-hoc commands |

## 6. Environment and configuration

- Development: Node.js 18+, `npm ci`, local `.env` based on `.env.example`.
- CI: Node.js 20, clean Ubuntu runner, `npm ci` from lock file.
- No production credentials in tests. Test data is synthetic and reset before each case.
- Ports and env values validated by `config.js`; invalid config fails fast.

## 7. Conflict-minimization strategies

- **Small PRs:** one concern per pull request.
- **Stable interfaces:** routes call services; services do not know HTTP; store does not know Express.
- **Feature branches:** `feature/*`, `fix/*`, `docs/*`, `test/*`.
- **Rebase/update often:** merge main into feature branch before final review.
- **Contract tests:** system and integration tests catch API drift immediately.
- **Code owners/review checklist:** risky areas (validation, errors, CI) get focused review.
- **Single source of truth:** OpenAPI, validators and schema change together.

## 8. Rollback and recovery

- Every merge must be green in CI; failed gate blocks merge.
- If a post-merge defect is found, revert the merge commit or apply a hotfix branch with regression test.
- Database migration changes (future) must include rollback scripts; current in-memory release has no persistent migration risk.
- Release candidate is tagged only after acceptance sign-off.

## 9. Documentation deliverables

- Integration plan (this document).
- Code review strategy and checklist (`docs/review/`).
- Test execution log and traceability (`docs/qa/`).
- OpenAPI spec and JSDoc API output.
- README runbook and CI workflow.