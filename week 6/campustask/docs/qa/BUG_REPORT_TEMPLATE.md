# Bug report template

Copy this block into an issue when a defect is found.

```markdown
Title: [QA-000] Short description of the defect

Severity: Blocker | Critical | Major | Minor | Trivial
Priority: P1 | P2 | P3
Level found: Unit | Integration | System | Acceptance | Manual
Environment: OS, browser, Node version, commit hash
Linked test case: TC-XXX

Steps to reproduce:
1. Start the app with `npm start` in backend/
2. Open http://localhost:3000
3. ...

Expected result:
What the product owner / specification says should happen.

Actual result:
What happened instead, including status code or screenshot.

Evidence:
Response body, console output, log excerpt or screenshot.

Suggested fix / owner:
Optional, added during triage.

Status: New → Triaged → Assigned → Fixed → Verified → Closed
```

A good report is reproducible by someone who did not see the failure. Include exact input values, not "some task".
