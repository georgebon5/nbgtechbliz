# DEV2 Task Queue (Frontend, UI, UX)

> **HACKATHON MODE** — React/Next.js web app (same repo as backend). No Flutter.
> Focus: working screens that look good for the demo judges.

Χρήση prompt:

```text
I am Dev2. Complete task DEV2-T1 from DEV2_TASKS.md.
Keep scope strict to this task.
After finish: provide commit message and next task suggestion.
```

---

## Wave 1 — Foundation

### DEV2-T1: App skeleton + routing + theme
- **Stack**: Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Scope**:
  - Install: `tailwindcss`, `shadcn/ui`, `lucide-react`, `recharts`
  - Global theme: primary `#1E3A8A` (NBG navy), accent `#F59E0B` (gold), font Nunito
  - `/` → login page (role selector: Parent / Explorer / Navigator)
  - `/child` → child shell with bottom nav (Home, Goals, Academy, Card, Stats)
  - `/parent` → parent shell with bottom nav (Overview, Send, Requests, Settings)
  - Navigation works between all routes (mock auth, no real login yet)
- **References**: [01_vision_and_design.md](01_vision_and_design.md), [02_child_ux.md](02_child_ux.md), [03_parent_ux.md](03_parent_ux.md)
- **Done when**: app opens, role selector routes correctly, all shells navigable.

### DEV2-T2: Child home dashboard
- **Scope**:
  - Hero card showing total balance + card number (masked)
  - 4 buckets (Spend / Save / Give / Invest) with amounts + progress bars
  - XP bar + level badge + streak counter
  - Recent transactions list (from `GET /api/transactions/:childId` or mock)
  - Active mission card at bottom
- **References**: [02_child_ux.md](02_child_ux.md), [04_financial_features.md](04_financial_features.md)
- **Done when**: dashboard shows all elements, looks polished, data comes from API or mock.

---

## Wave 2 — Core Screens

### DEV2-T3: Parent dashboard
- **Scope**:
  - Family overview: list of children with balance + last activity
  - Per-child detail: 4-bucket breakdown, spending today, card status
  - Freeze/unfreeze card toggle (calls `POST /api/card/:childId/freeze`)
  - Send money form → `POST /api/allowance/distribute`
  - Pending requests list with approve button (calls `POST /api/requests/:id/approve`)
- **References**: [03_parent_ux.md](03_parent_ux.md)
- **Done when**: parent can see children, send money, and approve requests.

### DEV2-T4: Academy screen (Financial Journey Map)
- **Scope**:
  - Island/chapter map showing 6 islands (locked/unlocked states)
  - First island unlocked with 3 missions visible
  - Click mission → simple lesson card with text + 1 quiz question
  - Complete → XP awarded animation (confetti or scale animation)
- **References**: [02_child_ux.md](02_child_ux.md), [05_gamification.md](05_gamification.md)
- **Done when**: can navigate map, complete a lesson, see XP awarded.

---

## Wave 3 — Demo Polish

### DEV2-T5: Card screen + Stats screen
- **Card screen**:
  - Virtual card design (gradient, masked number, child name)
  - Freeze toggle button
  - Spending limit display + edit
- **Stats screen**:
  - Donut chart of spend by category (using `recharts`)
  - Weekly bar chart of spending
  - Financial health score (mock number)
- **References**: [02_child_ux.md](02_child_ux.md), [04_financial_features.md](04_financial_features.md)
- **Done when**: both screens render with chart data, card freeze works visually.

### DEV2-T6: Pitch demo flow polish
- **Scope**:
  - Clean login → child dashboard → academy → card → parent view flow
  - No dead ends (all buttons either work or show a "coming soon" toast)
  - Loading skeletons on data fetch
  - Mobile-responsive (looks good on 375px width for phone demo)
  - Add 3 Greek mascot avatars (Solon, Artemis, Haris) as placeholder images
- **References**: [01_vision_and_design.md](01_vision_and_design.md)
- **Done when**: uninterrupted 3-minute demo flow possible for judges.

---

## Handoff Note Format

```text
DEV2 completed: DEV2-Tx
Branch: dev2/DEV2-Tx-<slug>
Commit: <message>
Ready for merge: yes/no
Blocking issues: none / <issue>
```
