# PROMPT 03 — Parent UX Specification
**Task για LLM:** Σχεδίασε / υλοποίησε / describe τις οθόνες της γονικής εμπειρίας.
**Βασική αρχή:** Το Parent UI μοιάζει **ακριβώς με το Next by NBG** — minimal, clean, familiar. Zero learning curve.

## Alignment με το Challenge Brief
- Ο γονέας λειτουργεί ως safety/governance layer για χρήστες 8-17.
- Το Parent UX πρέπει να καλύπτει υποχρεωτικά:
  - Γονική επίβλεψη χρεωστικής κάρτας
  - Εγκρίσεις και όρια δαπανών
  - Καθοδήγηση χρηματοοικονομικής εκπαίδευσης παιδιού
  - Προστασία δεδομένων ανηλίκων
- Τα επιπλέον smart/social features παραμένουν ως προαιρετικά boosters.

---

## Onboarding (Μόνο 3 βήματα)
```
[1] Σύνδεση i-bank NBG (SSO / OAuth 2.0)
      → "Χρησιμοποίησε τα στοιχεία του i-bank σου"
[2] Πρόσθεσε παιδί (QR code ή 6-digit code)
      → Επιλογή ηλικιακής ομάδας: Explorer / Navigator
[3] Ρύθμισε χαρτζιλίκι
      → Ποσό + συχνότητα (εβδομαδιαία/μηνιαία/Παρασκευή)
```

---

## Bottom Navigation (4 tabs)
```
👨‍👩‍👧 Οικογένεια  |  💸 Αποστολή  |  🔔 Ειδοποιήσεις  |  ⚙️ Ρυθμίσεις
```

---

## Screen 1: Family Overview

### Header
- "Γεια, [Γονέας]!" + avatar
- Σύνολο υπολοίπων όλων των παιδιών

### Children Cards (scrollable horizontal)
Κάθε card:
```
┌─────────────────────────────┐
│ 👦 Νίκος (Explorer)         │
│ Υπόλοιπο: €45.20            │
│ Τελευταία κίνηση: 2ώ πριν  │
│ 🟢 Εντός ορίων              │
│ [Διαχείριση] [Αποστολή]     │
└─────────────────────────────┘
```
- Mood indicator: 🟢 Εντός ορίων | 🟡 Κοντά στο όριο | 🔴 Υπέρβαση

### Tap σε παιδί → Child Detail Screen
- Full activity feed
- Spending breakdown (pie chart)
- Mission progress
- Κουμπί: ❄️ Πάγωμα Κάρτας (instant)

---

## Screen 2: Αποστολή Χρημάτων

### Instant Transfer
```
Σε ποιον: [Νίκος ▼]
Ποσό:     [€ ___]
Μήνυμα:   "Για..." (optional)
          [Αποστολή Τώρα]
```

### Αυτόματο Χαρτζιλίκι (Scheduled)
- Ποσό: €___ / [Εβδομαδιαία | Μηνιαία | Κάθε Παρασκευή]
- Ενεργό/Ανενεργό toggle
- "Bonus Rule": "Αν πάρει άριστα, πρόσθεσε €5 extra" (optional)

### Chore Rewards
- List of active chores per παιδί
- Κάθε chore: [Τίτλος] [Αμοιβή €] [Status: Pending/Done/Approved]
- Tap "Done" → confirm → αυτόματη μεταφορά
- "+ Νέο Chore" button:
  - Τίτλος, Αμοιβή, Επανάληψη (μία φορά / εβδομαδιαία)
  - Quick add: "Καθαριότητα δωματίου €2" / "Πλυντήριο €3" / "Μαγείρεμα €5"

---

## Screen 3: Ειδοποιήσεις & Εγκρίσεις

### Pending Requests (top — urgent)
Κάθε request card:
```
┌─────────────────────────────────────┐
│ 💸 Νίκος ζητά €12                  │
│ "Για σινεμά με φίλους"             │
│ [Context]: Τελ. αίτημα: €10 (14 μέρες πριν) │
│         [✅ Έγκριση]  [❌ Απόρριψη] │
│    + Voice message back (optional)  │
└─────────────────────────────────────┘
```

### Smart Alerts Feed
- ΔΕΝ εμφανίζεται κάθε συναλλαγή — μόνο:
  - Υπέρβαση ορίου (π.χ. "Νίκος ξόδεψε €8 σε gaming — όριο €10/μήνα")
  - Ασυνήθιστη συναλλαγή (unusual merchant/amount)
  - Milestone achievements παιδιού ("🎉 Νίκος έφτασε 50% στον στόχο του!")

### Weekly Family Report (κάθε Κυριακή)
- Auto-generated summary card:
  ```
  Εβδομάδα 24-30 Μαρτίου
  Νίκος: Ξόδεψε €23 | Αποτάμιευσε €8 | 3 Missions ✅
  Μαρία: Ξόδεψε €15 | Αποτάμιευσε €12 | 5 Missions ✅
  ```
- "Δες αναλυτική έκθεση" → PDF export

---

## Screen 4: Ρυθμίσεις (ανά παιδί)

### Spending Controls
```
Ημερήσιο Όριο:        [€ ___]
Ανά Συναλλαγή Όριο:   [€ ___]
Κατηγορίες:
  🎮 Gaming:     [€10/μήνα ▼]
  🍕 Φαγητό:    [Χωρίς όριο ▼]
  🛍️ Shopping:  [€20/μήνα ▼]

Ώρες χρήσης: [9:00] έως [21:00]
```

### Merchant Controls
```
🔴 Auto-blocked (non-configurable):
  Αλκοόλ | Τυχερά Παιχνίδια | Adult Content

🟡 Parent-configurable:
  Gaming Sites: [Blocked / Limited / Allowed]
  Online Shopping: [Blocked / Limited / Allowed]
```

### "Teach Mode"
- Toggle: ON/OFF
- Όταν ON: ο γονέας μπορεί να επισημάνει (flag) συναλλαγή
- Flagged συναλλαγή εμφανίζεται στο παιδί με μήνυμα:
  "Ο γονέας σου θέλει να μιλήσετε για αυτή την αγορά 💬"

### Independence Level (Navigator only)
```
Τρέχον Level: 3/4
● Εγκρίνω κάθε αγορά
● Εγκρίνω μόνο >€10   ← τρέχον
○ Ελεύθερο spending εντός ορίου
○ Σχεδόν πλήρης αυτονομία (16-17)
```

---
**→ Επόμενο:** `04_financial_features.md`
