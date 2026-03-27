# DEV1 Task Queue (Backend, API, Data)

> **HACKATHON MODE** — Next.js API routes + in-memory mock data. No PostgreSQL, no full JWT.
> Focus: working endpoints that DEV2 can call from the frontend.

Χρήση prompt:

```text
I am Dev1. Complete task DEV1-T1 from DEV1_TASKS.md.
Keep scope strict to this task.
After finish: provide commit message and next task suggestion.
```

---

## Wave 1 — Foundation

### DEV1-T1: Project setup + mock auth
- **Stack**: Next.js 14 (App Router), TypeScript
- **Scope**:
  - `npx create-next-app@latest nextjr --typescript --app`
  - `/api/auth/login` — accepts `{ email, password, role }`, returns `{ token, user }` (mock, no real DB)
  - `/api/auth/me` — returns current mock user from token
  - Simple middleware that reads `Authorization: Bearer <token>` header
  - Mock users file: 1 parent + 2 children hardcoded in `lib/mockData.ts`
- **References**: [09_security_and_gdpr.md](09_security_and_gdpr.md), [08_api_endpoints.md](08_api_endpoints.md)
- **Done when**: `POST /api/auth/login` returns user object, `GET /api/auth/me` returns it back.

### DEV1-T2: Accounts + 4-bucket endpoint
- **Scope**:
  - `GET /api/accounts/:childId` — returns `{ spend, save, give, invest }` balances (mock)
  - `GET /api/transactions/:childId` — returns last 10 mock transactions
  - `POST /api/allowance/distribute` — splits amount by allocation percentages
  - All data from `lib/mockData.ts`
- **References**: [04_financial_features.md](04_financial_features.md), [08_api_endpoints.md](08_api_endpoints.md)
- **Done when**: balances + transactions return correct mock data.

---

## Wave 2 — Core Features

### DEV1-T3: Spending limits + card controls
- **Scope**:
  - `GET /api/card/:childId` — returns card status (active/frozen), limits
  - `POST /api/card/:childId/freeze` — toggles freeze flag in mock state
  - `POST /api/limits` — sets daily/weekly spending limit (in-memory)
  - Return `LIMIT_EXCEEDED` error when mock transaction exceeds limit
- **References**: [04_financial_features.md](04_financial_features.md)
- **Done when**: freeze toggle works, limit rejection returns correct error code.

### DEV1-T4: Gamification engine
- **Scope**:
  - `GET /api/gamification/:childId` — returns `{ xp, level, coins, badges[], streak }`
  - `POST /api/gamification/award` — adds XP/coins to a child (mock)
  - Level thresholds from [05_gamification.md](05_gamification.md) hardcoded in logic
- **References**: [05_gamification.md](05_gamification.md)
- **Done when**: awarding XP changes level correctly.

---

## Wave 3 — Demo Polish

### DEV1-T5: Money requests + notifications mock
- **Scope**:
  - `POST /api/requests` — child sends money request to parent
  - `GET /api/requests/:parentId` — parent sees pending requests
  - `POST /api/requests/:id/approve` — approves and adds to child balance
  - `GET /api/notifications/:userId` — returns mock notifications list
- **References**: [08_api_endpoints.md](08_api_endpoints.md), [03_parent_ux.md](03_parent_ux.md)
- **Done when**: full request → approval flow works end-to-end with mock data.

---

## Handoff Note Format

```text
DEV1 completed: DEV1-Tx
Branch: dev1/DEV1-Tx-<slug>
Commit: <message>
Ready for merge: yes/no
Blocking issues: none / <issue>
```
