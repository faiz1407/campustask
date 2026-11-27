# Week 4: Coding Style Guidelines and Inline Documentation

This folder contains the Week 4 deliverable for the Junior Software Developer internship.

## What is here

| Item | Path |
| --- | --- |
| Full report (Word) | [`Week4_Task_Coding_Style_Guidelines_Inline_Documentation.docx`](Week4_Task_Coding_Style_Guidelines_Inline_Documentation.docx) |
| Complete codebase | [`campustask/`](campustask/) |
| Short style guide | [`campustask/docs/STYLE_GUIDE.md`](campustask/docs/STYLE_GUIDE.md) |
| Generated API documentation source | JSDoc comments in `campustask/backend/src/` |
| CI workflow | [`campustask/.github/workflows/ci.yml`](campustask/.github/workflows/ci.yml) and the repository root workflow |

## Verify the code

```bash
cd campustask/backend
npm install
npm run check
npm run docs:api
```

Expected result: ESLint and Prettier report no issues, all 31 tests pass, and JSDoc writes the HTML documentation to `docs/api/`.
