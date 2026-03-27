# 📚 Next Jr. by NBG — Modular Prompt Index
### Πώς να χρησιμοποιήσεις αυτά τα αρχεία με LLMs

---

## Γενική Αρχή
Κάθε αρχείο είναι **αυτόνομο** και μπορεί να δοθεί σε ένα LLM ξεχωριστά.
Μην δώσεις όλα μαζί — επέλεξε μόνο αυτό που χρειάζεσαι κάθε φορά.

---

## Challenge Alignment (Non-Negotiable)

Αυτό το repository υπηρετεί τον διαγωνιστικό στόχο:
- Πρόβλημα: χαμηλή χρηματοοικονομική/επενδυτική παιδεία νέων στην Ελλάδα.
- Κοινό: παιδιά και έφηβοι 8-17.
- Υποχρεωτικά product pillars:
    - Εκπαιδευτικό περιεχόμενο (μαθήματα + παιχνίδια)
    - Διαχείριση χρημάτων (budgeting, goals, παρακολούθηση)
    - Χρεωστική κάρτα με γονικό έλεγχο
    - Ασφαλής πλατφόρμα για ανήλικους

Σημαντικό: Τα extra features (gamification, social, offers, invest sim, κ.λπ.)
παραμένουν ενεργά ως differentiators και **δεν αφαιρούνται**.

---

## Τα 10 Αρχεία

| # | Αρχείο | Τι περιέχει | Πότε το χρησιμοποιείς |
|---|---|---|---|
| 01 | `01_vision_and_design.md` | Brand, χρώματα, typography, mascots | Κάθε design decision — reference πάντα |
| 02 | `02_child_ux.md` | Όλες οι οθόνες του παιδιού | UI/UX development για child view |
| 03 | `03_parent_ux.md` | Όλες οι οθόνες του γονέα | UI/UX development για parent view |
| 04 | `04_financial_features.md` | 4 buckets, round-up, chores, card | Backend financial logic |
| 05 | `05_gamification.md` | Coins, XP, missions, Academy map | Gamification backend + UI |
| 06 | `06_social_and_give.md` | Squad Goals, Give, Grad Mode | Social features backend |
| 07 | `07_database_schema.md` | PostgreSQL tables + Redis keys | Database setup + queries |
| 08 | `08_api_endpoints.md` | Όλα τα REST endpoints | API development + testing |
| 09 | `09_security_and_gdpr.md` | Auth, GDPR, safety rules | Security implementation |
| 10 | `10_sprint_plan.md` | Task cards για κάθε sprint | Οδηγός ανάπτυξης |

---

## Recommended LLM Workflows

### 🎨 "Θέλω να φτιάξω το UI της αρχικής οθόνης"
```
Δώσε στο LLM: 01_vision_and_design.md + 02_child_ux.md (Screen 1)
Prompt: "Φτιάξε Flutter widget για το Child Home Dashboard..."
```

### 🗄️ "Θέλω να φτιάξω τη βάση δεδομένων"
```
Δώσε στο LLM: 07_database_schema.md
Prompt: "Δημιούργησε PostgreSQL migrations για όλα τα tables..."
```

### 🔌 "Θέλω να φτιάξω ένα endpoint"
```
Δώσε στο LLM: 08_api_endpoints.md + σχετικό section του 07_database_schema.md
Prompt: "Υλοποίησε το POST /allowance/send endpoint..."
```

### 🎮 "Θέλω να φτιάξω το mission system"
```
Δώσε στο LLM: 05_gamification.md + 07_database_schema.md (missions table)
Prompt: "Φτιάξε τη logic για mission completion και XP awards..."
```

### 🔒 "Θέλω να ελέγξω αν είμαι GDPR compliant"
```
Δώσε στο LLM: 09_security_and_gdpr.md + τον κώδικά σου
Prompt: "Audit αυτόν τον κώδικα για GDPR compliance βάσει των παρακάτω rules..."
```

### 🚀 "Ποια task να αναθέσω σε developer σήμερα;"
```
Δώσε στο LLM: 10_sprint_plan.md
Prompt: "Βρίσκομαι στο Sprint 2. Δώσε μου τις tasks με priority order..."
```

### 📊 "Θέλω πλήρη διαγωνιστική παρουσίαση"
```
Δώσε στο LLM: YouthApp_Enhanced_Plan.md + 10_sprint_plan.md
Prompt: "Παράγαγε deck-ready υλικό για: Working MVP, Feature Presentation,
Economic Model, Market Competitors, SWOT analysis, με έμφαση στην ελληνική αγορά."
```

---

## Σχέση μεταξύ αρχείων (dependency map)

```
01_vision_and_design
    ├── 02_child_ux      (design reference)
    └── 03_parent_ux     (design reference)

07_database_schema
    ├── 04_financial_features  (accounts, transactions, limits, chores)
    ├── 05_gamification        (gamification_profiles, badges, missions)
    └── 06_social_and_give     (squad_goals, donations)

08_api_endpoints
    ├── 04_financial_features  (financial endpoints)
    ├── 05_gamification        (academy endpoints)
    └── 06_social_and_give     (squad + give endpoints)

09_security_and_gdpr
    └── Applies to ALL other files (cross-cutting concern)

10_sprint_plan
    └── References ALL files via task → spec mapping table
```

---

## Σημαντικές Αρχές (Reminder σε κάθε LLM session)

Πρόσθεσε αυτό στην αρχή κάθε prompt:

```
Context: Χτίζω το "Next Jr. by NBG" — youth banking app για παιδιά 8-17.
Stack: Flutter (mobile) + Node.js/TypeScript (backend) + PostgreSQL + Redis
Auth: JWT + refresh token rotation
CRITICAL: Η εφαρμογή αφορά ανήλικους — GDPR Article 8 compliance required
Design: Aligned με Next by NBG (NBG Blue #003087 + Teal #00B4D8)
```

---

## Timeline Overview

```
Sprint 0:  1 εβδομάδα  — Design + DB setup
Sprint 1:  2 εβδομάδες — Auth + app skeleton
Sprint 2:  2 εβδομάδες — Financial core
Sprint 3:  2 εβδομάδες — Gamification + Academy
Sprint 4:  1.5 εβδομάδες — Social + Give
Sprint 5:  1.5 εβδομάδες — Polish + Security
──────────────────────────────────────────
TOTAL:    ~10 εβδομάδες (2.5 μήνες)
```

---

## Presentation Deliverables Checklist

Για να καλυφθεί πλήρως η απαίτηση του challenge, το τελικό pitch πρέπει να περιέχει:
- Working MVP (τι λειτουργεί end-to-end)
- Presentation of the features (ανά Child/Parent)
- Economic model (revenues, costs, unit economics assumptions)
- Market competitors (comparative table)
- SWOT analysis (με actionable συμπεράσματα)

---

## Parallel Dev Setup (2 Υπολογιστές / 2 Developers)

Για ταυτόχρονη ανάπτυξη χωρίς συγκρούσεις:
- Δες workflow: [PARALLEL_DEV_WORKFLOW.md](PARALLEL_DEV_WORKFLOW.md)
- Δες queue του Dev1: [DEV1_TASKS.md](DEV1_TASKS.md)
- Δες queue του Dev2: [DEV2_TASKS.md](DEV2_TASKS.md)

Χρήση στην πράξη:
- "I am Dev1, complete task DEV1-T1"
- "I am Dev2, complete task DEV2-T1"

Κάθε task είναι φτιαγμένο για ανεξάρτητο branch, ώστε να δουλεύετε παράλληλα και να κάνετε merge/pull/push χωρίς να σταματάει ο άλλος.
