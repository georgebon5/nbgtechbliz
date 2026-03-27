# PROMPT 10 — Sprint Plan (Dev Task Cards)
**Task για LLM:** Χρησιμοποίησε αυτές τις task cards για να παράγεις κώδικα ή να οδηγήσεις developers.
**Κάθε task = 1 LLM session.** Δώσε στο LLM τη task card + το αντίστοιχο spec file.

## Alignment με το Challenge Brief
- Το plan πρέπει να καταλήγει σε Working MVP για ηλικίες 8-17.
- Core non-negotiables: educational value, money management, guardian-controlled card, ασφαλής πλατφόρμα.
- Όλα τα extra features του roadmap παραμένουν ως differentiators.

## Extra Stream: Pitch & Business Deliverables (τρέχει παράλληλα)
```
TASK B-1: Working MVP Demo Script
  Input:  02_child_ux.md + 03_parent_ux.md + 04_financial_features.md
  Output: End-to-end demo flow (3-5 λεπτά) για παρουσίαση κριτών

TASK B-2: Economic Model
  Input:  YouthApp_Enhanced_Plan.md
  Output: Revenue/cost assumptions, 3 scenarios, break-even estimate

TASK B-3: Market Competitors Analysis
  Input:  YouthApp_Enhanced_Plan.md
  Output: Πίνακας ανταγωνιστών και positioning για Ελλάδα

TASK B-4: SWOT Analysis
  Input:  YouthApp_Enhanced_Plan.md + όλα τα specs
  Output: SWOT matrix + 5 στρατηγικές κινήσεις

TASK B-5: Final Pitch Deck Assembly
  Input:  B-1..B-4 outputs
  Output: Deck-ready narrative για: MVP, Features, Economic Model, Competitors, SWOT
```

---

## Πώς να χρησιμοποιήσεις αυτές τις cards με LLM:
```
Template:
"Είμαι developer. Υλοποίησε το παρακάτω task:
[Επικόλλησε task card]
Reference files: [επικόλλησε σχετικό spec]
Stack: Node.js/TypeScript + PostgreSQL + Flutter"
```

---

## SPRINT 0 — Design Foundation (1 εβδομάδα)

```
TASK S0-1: Design System Setup
  Input:  01_vision_and_design.md
  Output: Figma component library + design tokens JSON
  Steps:
    1. Δημιούργησε color tokens (parent/explorer/navigator themes)
    2. Typography scale (Nunito, 6 sizes)
    3. Spacing system (4px base)
    4. Component library: Button, Card, Input, Badge, ProgressBar
    5. Export tokens → tokens.json για Flutter
  Done when: Flutter app import tokens χωρίς errors

TASK S0-2: Database Setup
  Input:  07_database_schema.md
  Output: PostgreSQL migrations + seed data
  Steps:
    1. Docker-compose με PostgreSQL + Redis
    2. Migration files για κάθε table (07_database_schema.md)
    3. Seed: 1 parent + 2 children (1 explorer, 1 navigator) + sample transactions
    4. Indexes + constraints validation
  Done when: `SELECT COUNT(*) FROM transactions` returns seed data

TASK S0-3: GDPR Legal Review
  Input:  09_security_and_gdpr.md
  Output: Legal sign-off document + Privacy Policy draft (Greek)
  Note:   Αυτό γίνεται ΠΑΡΑΛΛΗΛΑ — δεν block κώδικα
```

---

## SPRINT 1 — Auth & Core Structure (2 εβδομάδες)

```
TASK S1-1: JWT Authentication System
  Input:  08_api_endpoints.md (Auth section) + 09_security_and_gdpr.md
  Output: /auth/* endpoints working
  Steps:
    1. POST /auth/login (email + password, returns JWT pair)
    2. POST /auth/refresh (rotation)
    3. POST /auth/logout (blacklist token in Redis)
    4. Middleware: verifyToken, requireRole(parent|explorer|navigator)
    5. Rate limiting middleware (Redis-based)
  Test: curl -X POST /auth/login με valid/invalid credentials

TASK S1-2: NBG SSO Integration
  Input:  08_api_endpoints.md (POST /auth/nbg-sso)
  Output: OAuth 2.0 flow με NBG mock server
  Steps:
    1. Setup OAuth 2.0 client (client_id, redirect_uri)
    2. POST /auth/nbg-sso → exchange code για NBG token → create/link user
    3. Mock NBG server για development (JSON server ή Mockoon)
  Done when: Full OAuth flow works end-to-end με mock

TASK S1-3: Family Link System
  Input:  08_api_endpoints.md (Family Management) + 07_database_schema.md
  Output: /family/* endpoints + parental consent flow
  Steps:
    1. POST /family/link/create → generate 6-digit code (Redis TTL: 15min)
    2. POST /family/link/join → validate code → create family_link (pending)
    3. POST /family/link/approve → GDPR consent check → activate
    4. GET /family/children → list με balance summary
  Critical: GDPR consent_given MUST be true before child can use app

TASK S1-4: Flutter App Skeleton
  Input:  01_vision_and_design.md + 02_child_ux.md + 03_parent_ux.md
  Output: Flutter app με navigation structure + themes
  Steps:
    1. Flutter project setup (Riverpod, GoRouter, dio)
    2. 3 themes: ParentTheme, ExplorerTheme, NavigatorTheme
    3. Bottom nav: Child (5 tabs) + Parent (4 tabs)
    4. Auth flow screens (login, NBG SSO, onboarding 3 steps)
    5. Placeholder screens για κάθε tab
  Done when: App launches, can switch between parent/child views
```

---

## SPRINT 2 — Financial Core (2 εβδομάδες)

```
TASK S2-1: Account & Transaction Service
  Input:  07_database_schema.md + 08_api_endpoints.md (Account section)
  Output: GET /account, GET /account/transactions, POST /allowance/send
  Steps:
    1. Account service: get balance, bucket breakdown
    2. Transaction service: create, list με filters, pagination
    3. 4-bucket distribution logic (alloc percentages)
    4. Merchant categorization via MCC codes lookup table
  Test: Send €10 allowance → verify bucket distribution (60/30/10)

TASK S2-2: Round-Up System
  Input:  04_financial_features.md (Feature 2)
  Output: Round-up calculation + auto-transfer on purchase
  Steps:
    1. calculate_roundup(amount) function
    2. Hook into purchase transaction: if roundup_enabled, create roundup transaction
    3. Update destination bucket
    4. Notification: "💰 €0.60 πήγαν στο Save bucket από round-up"
  Test: Purchase €3.40 → Save bucket +€0.60

TASK S2-3: Spending Limits Engine
  Input:  04_financial_features.md (Feature 7) + 07_database_schema.md
  Output: Limits check middleware + /limits endpoints
  Steps:
    1. GET/POST/DELETE /limits/:child_id
    2. Middleware: checkSpendingLimits(transaction) → allow/deny
    3. Time-based limits (π.χ. μόνο 9πμ-21μμ)
    4. Category limits (monthly rolling window)
    5. MCC auto-block list (non-configurable)
  Test: Set gaming limit €10/month → try purchase €11 → DENIED

TASK S2-4: Card Controls + Money Requests
  Input:  03_parent_ux.md + 04_financial_features.md + 08_api_endpoints.md
  Output: Card freeze, merchant lock, money request flow
  Steps:
    1. PATCH /card/:child_id/status (freeze/unfreeze)
    2. POST /card/:child_id/merchant-block
    3. POST /requests/money (child sends request)
    4. PATCH /requests/:id/respond (parent approves/rejects)
    5. Push notification on request + response

TASK S2-5: Child Dashboard UI (Flutter)
  Input:  02_child_ux.md
  Output: Home tab UI (functional με real API)
  Steps:
    1. Hero card component (flip animation)
    2. Quick Actions row
    3. Transaction feed με emoji categories
    4. Money Mood widget (calls /account/analytics)
    5. "Mission of the Day" placeholder (real content Sprint 3)
```

---

## SPRINT 3 — Gamification & Academy (2 εβδομάδες)

```
TASK S3-1: Gamification Engine
  Input:  05_gamification.md + 07_database_schema.md
  Output: XP/coins/level/streak system
  Steps:
    1. award_xp(child_id, amount, reason) function
    2. award_coins(child_id, amount, reason) function
    3. Level calculation: check thresholds, trigger level-up
    4. Streak tracking: daily cron job checks last_active
    5. Badge unlock checks after every XP award

TASK S3-2: Mission System
  Input:  05_gamification.md (Financial Journey Map) + 07_database_schema.md
  Output: /academy/* endpoints + mission completion logic
  Steps:
    1. Seed database με missions (all 6 islands)
    2. GET /academy/map → island status per user
    3. POST /academy/mission/:id/complete → award XP/coins, unlock next
    4. Boss quiz: score ≥ 80% to unlock next island
    5. Friend challenge flow

TASK S3-3: Financial Journey Map UI (Flutter)
  Input:  02_child_ux.md (Screen 3: Academy) + 05_gamification.md
  Output: Animated island map + mission list
  Steps:
    1. Custom painter για island map (paths + nodes)
    2. Locked/unlocked visual states
    3. Character animations (Σόλων/Αρτέμης/Χάρης)
    4. Mission completion celebration (confetti)
    5. Streak counter με fire animation

TASK S3-4: Parent Dashboard UI (Flutter)
  Input:  03_parent_ux.md
  Output: Family overview + child detail + controls UI
  Steps:
    1. Family overview με children cards
    2. Child detail screen (transactions + analytics)
    3. Allowance setup + chore rewards UI
    4. Spending limits configuration UI
    5. Request approval UI
```

---

## SPRINT 4 — Social & Give Features (1.5 εβδομάδες)

```
TASK S4-1: Squad Goals Backend
  Input:  06_social_and_give.md + 07_database_schema.md + 08_api_endpoints.md
  Output: /squad-goals/* endpoints + WebSocket real-time
  Steps:
    1. CRUD για squad goals
    2. WebSocket: broadcast contribution updates σε members
    3. Moderated chat (profanity filter)
    4. Parent approval flow για squad join

TASK S4-2: Give (Donations) System
  Input:  06_social_and_give.md
  Output: /give/* endpoints + NGO database + NBG matching
  Steps:
    1. Seed NGO database (12 Greek NGOs)
    2. POST /give/donate: deduct from Give bucket, calculate NBG match
    3. Impact message generation per NGO
    4. Monthly NBG matching cap check (€5/month/child)
    5. "Generous Heart" badge trigger

TASK S4-3: Squad Goals + Give UI (Flutter)
  Input:  02_child_ux.md + 06_social_and_give.md
  Output: Goals tab με squad goals + Give bucket UI
  Steps:
    1. 4-Bucket overview component
    2. Savings goal cards με photos + smart progress text
    3. Squad goal card με member avatars
    4. Group chat UI (safe, 100 chars max)
    5. NGO selection + donation flow + impact animation
```

---

## SPRINT 5 — Polish, Notifications & Security (1.5 εβδομάδες)

```
TASK S5-1: Push Notifications
  Input:  03_parent_ux.md (Smart Alerts) + 09_security_and_gdpr.md
  Output: Firebase FCM integration + smart alert logic
  Steps:
    1. FCM setup iOS + Android
    2. Notification types: allowance, request, milestone, alert, streak
    3. Smart aggregation: max 1 transaction alert / 30 min (non-urgent)
    4. Quiet hours enforcement
    5. Weekly Family Report generation (Sunday 9:00)

TASK S5-2: Analytics & Spending Story
  Input:  02_child_ux.md (Screen 5) + 04_financial_features.md
  Output: /account/analytics + Stats tab UI
  Steps:
    1. Category aggregation query (current + previous period)
    2. "Spending Story" text generation (template-based, Greek)
    3. Financial Health Score calculation (daily cron)
    4. Animated donut chart + bar chart (fl_chart Flutter library)

TASK S5-3: Invest Simulator (Navigator only)
  Input:  05_gamification.md (NBG Invest Simulator section)
  Output: Virtual portfolio με live data
  Steps:
    1. Connect to free stock API (Alpha Vantage / Yahoo Finance)
    2. Virtual portfolio CRUD
    3. Leaderboard calculation (monthly)
    4. Educational overlay per stock

TASK S5-4: Security Hardening
  Input:  09_security_and_gdpr.md
  Output: Security checklist completed
  Steps:
    1. Certificate pinning (Flutter)
    2. Jailbreak/root detection
    3. Screenshot prevention on sensitive screens
    4. Security headers middleware
    5. Penetration test: run OWASP ZAP scan
    6. Fix all HIGH/CRITICAL findings

TASK S5-5: Grad Mode
  Input:  06_social_and_give.md (Feature 4)
  Output: Birthday detection + graduation flow
  Steps:
    1. Daily cron: check users turning 18 today
    2. Trigger graduation notification
    3. Graduation screen UI (badges summary + bonus)
    4. Account transfer initiation to Next by NBG
```

---

## Quick Reference: Task → Spec File

| Task | Κύριο Spec | Secondary Spec |
|---|---|---|
| S0-1 | 01_vision_and_design | — |
| S0-2 | 07_database_schema | — |
| S1-1 | 08_api_endpoints | 09_security_and_gdpr |
| S1-2 | 08_api_endpoints | — |
| S1-3 | 08_api_endpoints | 07_database_schema |
| S1-4 | 01_vision_and_design | 02_child_ux, 03_parent_ux |
| S2-1 | 07_database_schema | 08_api_endpoints |
| S2-2 | 04_financial_features | — |
| S2-3 | 04_financial_features | 07_database_schema |
| S2-4 | 03_parent_ux | 04_financial_features |
| S2-5 | 02_child_ux | — |
| S3-1 | 05_gamification | 07_database_schema |
| S3-2 | 05_gamification | 07_database_schema |
| S3-3 | 02_child_ux | 05_gamification |
| S3-4 | 03_parent_ux | — |
| S4-1 | 06_social_and_give | 07_database_schema |
| S4-2 | 06_social_and_give | — |
| S4-3 | 02_child_ux | 06_social_and_give |
| S5-1 | 03_parent_ux | 09_security_and_gdpr |
| S5-2 | 02_child_ux | 04_financial_features |
| S5-3 | 05_gamification | — |
| S5-4 | 09_security_and_gdpr | — |
| S5-5 | 06_social_and_give | — |
