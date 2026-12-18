---
trigger: always_on
---

# PulseBoard Engineering Standards

- Framework: Next.js App Router + TypeScript strict mode (`no any`).
- Validate every API request body with Zod (`src/lib/contracts.ts`).
- Enforce `x-user-id` authentication and ownerId checks on mutations (prevent IDOR).
- Run `npm run typecheck && npm test` before committing or deploying.
