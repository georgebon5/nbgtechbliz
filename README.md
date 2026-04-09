# Next Jr. by NBG

Το Next Jr. είναι ένα youth banking MVP για παιδιά και εφήβους 8-17, με βασικό άξονα τη χρηματοοικονομική εκπαίδευση, το parental control, το gamification και την ασφαλή χρήση από ανηλίκους. Το repo αυτό δεν είναι ένα “ένα app και τέλος”. Στην πράξη περιέχει δύο διαφορετικές εκδοχές του project, μαζί με τον φάκελο τεκμηρίωσης που εξηγεί το product, τα flows και το implementation direction.

Αν θέλεις να δεις αμέσως κάτι που μοιάζει με κανονική εφαρμογή, άνοιξε το `frontend/`. Αν θέλεις κάτι πιο καθαρό για API testing και mock backend flows, κοίτα το `nextjr/`.

Live demo:

- Frontend app: `https://frontend-sand-pi-23.vercel.app/`

## Τι υπάρχει μέσα στο repo

```text
.
├── frontend/          # Rich UI demo app (Next 14 / React 18)
├── nextjr/            # Lean MVP/API prototype (Next 16 / React 19)
├── instructions/      # Product, UX, API, security and sprint docs
└── nextjr_premium.html
```

### `frontend/`

Εδώ βρίσκεται το πιο ώριμο visual demo της εφαρμογής.

Βασικές σελίδες:

- `/`: επιλογή ρόλου παιδί/γονέας
- `/child`: child dashboard
- `/child/academy`: academy view
- `/child/card`: child card view
- `/child/goals`: goals screen
- `/child/rewards`: rewards screen
- `/child/stats`: stats screen
- `/parent`: parent dashboard
- `/parent/requests`: money requests
- `/parent/send`: send money flow
- `/parent/settings`: parent settings
- `/demo`: demo landing με QR prompt

Υπάρχουν επίσης extra endpoints όπως:

- `/api/chat`
- `/api/goal-plan`

### `nextjr/`

Το `nextjr/` είναι πιο μινιμαλιστικό και πιο “καθαρό” σαν prototype. Είναι χρήσιμο όταν θέλεις να δοκιμάσεις γρήγορα mock APIs ή να δουλέψεις σε backend-first λογική χωρίς όλο το visual βάρος του `frontend/`.

Βασικά στοιχεία:

- `/`: landing/API quick-check page
- `/api/*`: mock backend endpoints για accounts, auth, transactions, requests, limits, card, notifications και gamification

Στην παρούσα φάση δεν έχει το πλήρες UI shell που υπάρχει στο `frontend/`.

### `instructions/`

Ο φάκελος `instructions/` είναι ουσιαστικά ο οδηγός του project. Εκεί είναι το design direction, τα UX flows, τα API specs, τα security constraints και το sprint planning.

Κρίσιμα αρχεία:

- `00_INDEX.md`: entry point για όλα τα specs
- `01_vision_and_design.md`: visual identity και design direction
- `02_child_ux.md`: child flows και screens
- `03_parent_ux.md`: parent flows και screens
- `04_financial_features.md`: buckets, allowance, chores, card behavior
- `05_gamification.md`: XP, badges, missions, academy
- `08_api_endpoints.md`: REST contract
- `09_security_and_gdpr.md`: compliance και safety constraints
- `10_sprint_plan.md`: sprint breakdown
- `PARALLEL_DEV_WORKFLOW.md`: οδηγός συνεργασίας Dev1 / Dev2

## Πού βρίσκεται σήμερα το project

Στην τωρινή του κατάσταση, το project έχει αρκετό υλικό για demo και ανάπτυξη πάνω σε mock data, αλλά όχι ακόμη production υποδομή.

- Υπάρχουν mock API routes για auth, accounts, transactions, card controls, requests, notifications, allowance και gamification.
- Το `frontend/` είναι το πιο δυνατό σημείο για παρουσίαση.
- Το `nextjr/` λειτουργεί περισσότερο σαν API sandbox.
- Δεν υπάρχει ακόμα πραγματική βάση δεδομένων ή production-grade auth.
- Υπάρχει duplication ανάμεσα στα δύο apps, ειδικά σε API routes και mock data.

## Tech Stack

### `frontend/`

- Next.js 14
- React 18
- Tailwind CSS 3
- Framer Motion
- Recharts
- Shadcn-style UI components
- Anthropic SDK

### `nextjr/`

- Next.js 16
- React 19
- Tailwind CSS 4
- TypeScript
- Minimal dependency surface

## Quick Start

Δεν υπάρχει κοινό `package.json` στο root. Κάθε app τρέχει ξεχωριστά, οπότε κάνεις install και run μέσα στον αντίστοιχο φάκελο.

### Run `frontend`

```bash
cd frontend
npm install
npm run dev
```

Άνοιξε το `http://localhost:3000`.

Η live deployed έκδοση του `frontend/` είναι διαθέσιμη στο `https://frontend-sand-pi-23.vercel.app/`.

### Run `nextjr`

```bash
cd nextjr
npm install
npm run dev
```

Άνοιξε το `http://localhost:3000`.

Επειδή και τα δύο apps χρησιμοποιούν από default την ίδια πόρτα, στην πράξη τρέχεις μόνο το ένα κάθε φορά ή αλλάζεις port χειροκίνητα.

## Demo Credentials

Τα mock credentials που εμφανίζονται και στον κώδικα είναι:

- `parent@demo.com` / `demo`
- `nikos@demo.com` / `demo`
- `maria@demo.com` / `demo`

## API Overview

Και τα δύο apps εκθέτουν κυρίως mock routes, με responses από in-memory fixtures. Αυτό είναι αρκετό για UI integration, demo flows και contract testing, αλλά όχι για production χρήση.

Κύριες κατηγορίες endpoints:

- `auth`: login, me
- `accounts`: balances ανά child
- `transactions`: κινήσεις ανά child
- `card`: card info, charge, freeze
- `requests`: λίστα requests, approve, reject
- `allowance`: distribute
- `gamification`: progress, missions, award
- `notifications`: alerts/feed
- `users`, `limits`

## Πότε να χρησιμοποιήσεις τι

Αν ο στόχος είναι:

- UI demo / παρουσίαση hackathon: ξεκίνα από το `frontend/`
- API validation / mock backend testing: ξεκίνα από το `nextjr/`
- feature planning / product alignment: διάβασε πρώτα το `instructions/00_INDEX.md`

## Parallel Development

Το repo περιέχει και workflow για δύο developers που δουλεύουν παράλληλα:

- Dev1: API routes
- Dev2: UI/pages

Δες:

- `instructions/PARALLEL_DEV_WORKFLOW.md`
- `instructions/DEV1_TASKS.md`
- `instructions/DEV2_TASKS.md`

Το συγκεκριμένο workflow περιγράφει κυρίως το `nextjr/`, αλλά στην πράξη το πιο πλούσιο UI υπάρχει σήμερα στο `frontend/`.

## Known Gaps And Notes

- Δεν υπάρχει database integration.
- Δεν υπάρχει production-grade authentication ή authorization.
- Δεν υπάρχει payment processor / banking integration.
- Υπάρχει duplication σε mock data και API routes ανάμεσα σε `frontend/` και `nextjr/`.
- Υπάρχουν naming inconsistencies όπως `mock-data.ts` και `mockData.ts` στο `frontend/lib/`.

## Suggested Reading Order

1. `instructions/00_INDEX.md`
2. `README.md`
3. `frontend/README.md` ή `nextjr/README.md` ανάλογα με το app που θα πειράξεις
4. `instructions/08_api_endpoints.md` και `instructions/09_security_and_gdpr.md` πριν από backend/security work

## Γιατί υπάρχει αυτό το repo

Το project είναι φτιαγμένο σε challenge / hackathon context για youth financial literacy στην ελληνική αγορά, με στόχο ένα ασφαλές και ελκυστικό banking experience για ανηλίκους και τους γονείς τους. Το σημαντικό εδώ είναι ότι δεν περιγράφει απλώς μια ιδέα, αλλά ένα working prototype με ξεκάθαρα product specs, demo flows και επαρκή βάση για να συνεχιστεί η ανάπτυξη.