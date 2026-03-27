# PROMPT 08 — API Endpoints Specification
**Task για LLM:** Υλοποίησε τα REST API endpoints βάσει αυτού του spec.
**Stack:** Node.js + TypeScript + Express (ή FastAPI/Python). JWT Auth. PostgreSQL.

## Alignment με το Challenge Brief
- Τα APIs πρέπει να καλύπτουν end-to-end το core value proposition:
  - Learn APIs (Academy/Missions)
  - Money Management APIs (account, limits, analytics)
  - Card + parental control APIs
  - Safety/privacy/compliance APIs
- Όλα τα έξτρα APIs (social, give, advanced gamification) παραμένουν στο scope ως επιπλέον πλεονέκτημα.

---

## Base URL
```
Production:  https://api.nextjr.nbg.gr/v1
Development: http://localhost:3000/v1
```

## Auth Headers (όλα τα protected endpoints)
```
Authorization: Bearer <jwt_token>
X-Child-ID: <child_id>   (optional, για parent που κάνει actions ως child)
```

---

## Auth Endpoints

```
POST /auth/login
  Body: { email, password }
  Response: { access_token, refresh_token, user: { id, role, display_name } }

POST /auth/refresh
  Body: { refresh_token }
  Response: { access_token }

POST /auth/logout
  Response: { success: true }

POST /auth/nbg-sso
  Body: { nbg_auth_code }      # OAuth 2.0 code από NBG i-bank
  Response: { access_token, refresh_token, user }

POST /auth/biometric
  Body: { device_id, biometric_signature }
  Response: { access_token }
```

---

## Family Management

```
POST /family/link/create
  Role: parent
  Body: {}
  Response: { link_code: "483921", expires_at }

POST /family/link/join
  Role: child (or parent για παιδί)
  Body: { link_code, child_id }
  Response: { family_link_id, status: "pending" }

POST /family/link/approve
  Role: parent
  Body: { family_link_id, age_group: "explorer"|"navigator" }
  Response: { status: "active" }

GET /family/children
  Role: parent
  Response: [{ child_id, display_name, handle, balance, last_activity, health_score }]

GET /family/children/:child_id
  Role: parent
  Response: { full child profile + account details }
```

---

## Account & Transactions

```
GET /account
  Role: child
  Response: {
    total_balance, bucket_spend, bucket_save, bucket_give, bucket_invest,
    card_status, health_score, roundup_enabled
  }

GET /account/transactions
  Role: child | parent
  Query: ?page=1&limit=20&category=food&from=2024-01-01&to=2024-03-31
  Response: { transactions: [...], total, page }

GET /account/transactions/:id
  Response: { transaction detail + flag status }

PATCH /account/transactions/:id/flag
  Role: parent
  Body: { message: "Ας μιλήσουμε γι αυτό..." }
  Response: { flagged: true }

GET /account/analytics
  Role: child | parent
  Query: ?period=week|month|year
  Response: {
    by_category: [{ category, amount, percentage }],
    trend: [{ date, amount }],
    spending_story: "Αυτή την εβδομάδα...",
    vs_previous: { change_pct, change_eur }
  }
```

---

## Financial Controls (Parent)

```
POST /allowance/send
  Role: parent
  Body: { child_id, amount, message }
  Response: { transaction_id, new_balance }

POST /allowance/schedule
  Role: parent
  Body: { child_id, amount, frequency, start_date, bonus_rule? }
  Response: { schedule_id }

PATCH /allowance/schedule/:id
  Role: parent
  Body: { amount?, frequency?, is_active? }

GET /limits/:child_id
  Role: parent
  Response: [{ limit_type, category, amount, time_start, time_end }]

POST /limits/:child_id
  Role: parent
  Body: { limit_type, category?, amount, time_start?, time_end? }

DELETE /limits/:child_id/:limit_id
  Role: parent

PATCH /card/:child_id/status
  Role: parent | child
  Body: { status: "frozen"|"active" }
  Response: { card_status }

POST /card/:child_id/merchant-block
  Role: parent
  Body: { mcc_code, action: "block"|"limit", limit_amount? }
```

---

## Money Requests

```
POST /requests/money
  Role: child
  Body: { amount, message, voice_url? }
  Response: { request_id, status: "pending" }

GET /requests/pending
  Role: parent
  Response: [{ request_id, child, amount, message, created_at, last_request_context }]

PATCH /requests/:id/respond
  Role: parent
  Body: { action: "approve"|"reject", message? }
  Response: { status, transaction_id? }

GET /requests/history
  Role: child | parent
  Query: ?limit=20
  Response: [{ request + response }]
```

---

## Gamification

```
GET /gamification/profile
  Role: child
  Response: { coins, xp, level, streak_current, streak_max, next_level_xp }

GET /gamification/badges
  Role: child
  Response: { earned: [...], in_progress: [...], locked: [...] }

POST /gamification/streak/freeze
  Role: child
  Response: { streak_maintained: true, freezes_remaining: 0 }

GET /gamification/leaderboard
  Role: child
  Response: { friends_ranking: [{ handle, level, xp }], position: 3 }
```

---

## Missions & Academy

```
GET /academy/map
  Role: child
  Response: { islands: [{ id, title, status, missions_total, missions_completed }] }

GET /academy/island/:island_id/missions
  Role: child
  Response: [{ mission + user_status }]

POST /academy/mission/:id/start
  Role: child
  Response: { mission_url, content_type }

POST /academy/mission/:id/complete
  Role: child
  Body: { score?, action_proof? }
  Response: { xp_earned, coins_earned, badges_unlocked: [...], next_mission_unlocked }

POST /academy/challenge/send
  Role: child
  Body: { friend_handle, mission_id }
  Response: { challenge_id }

POST /academy/challenge/:id/accept
  Role: child
  Response: { mission_content }

POST /academy/challenge/:id/submit
  Role: child
  Body: { score }
  Response: { result: "win"|"lose", coins_earned }
```

---

## Squad Goals

```
GET /squad-goals
  Role: child
  Response: [{ squad_goal + member list + messages_count }]

POST /squad-goals
  Role: child
  Body: { title, target_amount, deadline, invite_handles: [] }
  Response: { squad_goal_id, invite_link }

POST /squad-goals/join/:invite_code
  Role: child
  Response: { squad_goal_id, requires_parent_approval: true }

POST /squad-goals/:id/contribute
  Role: child
  Body: { amount }
  Response: { new_total, milestone_reached? }

GET /squad-goals/:id/messages
  Response: [{ sender_handle, content, created_at }]

POST /squad-goals/:id/messages
  Role: child
  Body: { content }      # max 100 chars, profanity-filtered
  Response: { message_id }
```

---

## Give (Donations)

```
GET /give/ngos
  Response: [{ id, name, category, description, logo_url, impact_text }]

POST /give/donate
  Role: child
  Body: { ngo_id, amount }
  Response: {
    amount_child, amount_nbg_match, total,
    impact_message: "Ταΐζεις 2 αρκούδες!",
    coins_earned: 20
  }

GET /give/history
  Role: child | parent
  Response: [{ donation + ngo info }]
```

---

## Notifications

```
GET /notifications
  Query: ?unread_only=true&limit=20
  Response: [{ id, type, title, body, data, read, created_at }]

PATCH /notifications/:id/read
  Response: { read: true }

POST /notifications/settings
  Body: { quiet_hours_start: "22:00", quiet_hours_end: "08:00", weekly_report: true }
```

---

## Error Response Format (consistent)
```json
{
  "error": {
    "code": "INSUFFICIENT_FUNDS",
    "message": "Δεν υπάρχει αρκετό υπόλοιπο στο Spend bucket",
    "details": { "required": 15.00, "available": 8.50 }
  }
}
```

## Standard Error Codes
```
AUTH_REQUIRED          401
FORBIDDEN              403
NOT_FOUND              404
VALIDATION_ERROR       422
INSUFFICIENT_FUNDS     422
LIMIT_EXCEEDED         422
PARENTAL_APPROVAL      403  (parent approval needed)
RATE_LIMITED           429
INTERNAL_ERROR         500
```

---
**→ Επόμενο:** `09_security_and_gdpr.md`
