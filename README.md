# PulseBoard — QuantaScale Antigravity Demo SaaS

Official demo repository for the **QuantaScale Google Antigravity Free Course** (Episodes 05 & 08).

## What This Demonstrates
- `.agents/rules/pulseboard.md` — Always-on Antigravity engineering guardrails
- `src/lib/contracts.ts` — Shared Zod contracts preventing frontend/backend schema drift
- `src/app/api/feedback/*` — Validated CRUD, duplicate-vote guard (`409`), and IDOR ownership check (`403`)
- `tests/feedback.api.test.ts` — Automated Vitest integration test suite

## Run Locally
```bash
npm install
npm run typecheck
npm test
npm run dev
```
