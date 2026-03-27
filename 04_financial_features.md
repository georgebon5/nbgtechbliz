# PROMPT 04 — Financial Features Specification
**Task για LLM:** Υλοποίησε ή περιέγραψε τις οικονομικές λειτουργίες βάσει αυτού του spec.

## Alignment με το Challenge Brief
- Το financial layer πρέπει να διδάσκει υπεύθυνη διαχείριση χρημάτων σε κοινό 8-17.
- Υποχρεωτικά outcomes:
  - Προσωπικός προϋπολογισμός και παρακολούθηση
  - Πρακτική εμπειρία χρήσης κάρτας με guardian controls
  - Σταδιακή οικονομική αυτονομία με ασφάλεια
- Όλα τα extra mechanics (round-up, chores, payday rituals, handles) παραμένουν και λειτουργούν ενισχυτικά.

---

## Feature 1: 4-Bucket Money Model

Κάθε παιδί έχει 4 virtual "κουβάδες" — ΟΧΙ 4 ξεχωριστοί λογαριασμοί. Ένας λογαριασμός, 4 κατηγορίες.

```
Total Balance: €73.20
  ├── 💸 Spend (Ξοδεύω):      €45.20  [62%]
  ├── 🏦 Save (Αποταμιεύω):   €23.00  [31%]
  ├── 🌱 Give (Προσφέρω):      €5.00  [ 7%]
  └── 📈 Invest (Επενδύω):     €0.00  [ 0%]  ← Navigator (13-17) only
```

### Κανόνες:
- Γονέας ορίζει ποσοστά κατανομής (π.χ. 60% Spend, 30% Save, 10% Give)
- Άθροισμα = 100% πάντα
- Κάθε είσοδος χρημάτων (χαρτζιλίκι, chore reward) κατανέμεται αυτόματα
- Παιδί ΔΕΝ μπορεί να αλλάξει κατανομή μόνο του (μόνο γονέας)
- "Give" bucket: minimum 5% recommended (γονέας μπορεί να βάλει 0%)

### Database fields:
```
bucket_spend_balance: decimal
bucket_save_balance: decimal
bucket_give_balance: decimal
bucket_invest_balance: decimal  (null για Explorer)
bucket_allocation_spend: int (percentage)
bucket_allocation_save: int
bucket_allocation_give: int
bucket_allocation_invest: int
```

---

## Feature 2: Round-Up Savings

**Λογική:** Κάθε αγορά στρογγυλοποιείται στο επόμενο ευρώ. Η διαφορά πηγαίνει στο bucket που επιλέγει ο χρήστης.

```
Αγορά: €3.40
Round-up: €0.60
Destination: [Save bucket ▼]  (ή Give ή Invest)
```

### Υλοποίηση:
```python
def calculate_roundup(amount: float) -> float:
    import math
    return math.ceil(amount) - amount

# Παράδειγμα: €3.40 → ceil = 4.00 → roundup = 0.60
# Αν amount = €3.00 → ceil = 3.00 → roundup = 0.00 (no round-up)
```

### Settings:
- Toggle: ON/OFF (παιδί μπορεί να αλλάξει, γονέας μπορεί να lock)
- Destination bucket: Spend/Save/Give/Invest
- Min round-up threshold: €0.05 (αγνοεί αγορές που είναι ήδη στρογγυλές)

---

## Feature 3: Chore Rewards System

### Flow:
```
Γονέας → Δημιουργεί Chore → Παιδί βλέπει Chore → Ολοκληρώνει →
Γονέας επιβεβαιώνει → Αυτόματη μεταφορά χρημάτων
```

### Chore Object:
```json
{
  "id": "chore_123",
  "title": "Καθάρισε το δωμάτιό σου",
  "reward_amount": 2.00,
  "reward_currency": "EUR",
  "bonus_coins": 50,
  "frequency": "weekly",  // once | daily | weekly | monthly
  "status": "pending",    // pending | completed | approved | rejected
  "assigned_to": "child_id",
  "due_date": "2024-03-28"
}
```

### Pre-loaded Chore Library (ανά ηλικία):
```
8-10 χρόνων:
  - "Τακτοποίηση δωματίου" — €1-2
  - "Βάλε το τραπέζι" — €0.50
  - "Ποτίσε τα φυτά" — €1

11-13 χρόνων:
  - "Τρέξε πλυντήριο" — €2-3
  - "Σκούπισε σπίτι" — €3
  - "Βγάλε σκυλί βόλτα" — €2

14-17 χρόνων:
  - "Μαγείρεψε γεύμα" — €5
  - "Ψώνια από σούπερ μάρκετ" — €3-5
  - "Βοήθησε στο μπαλκόνι/κήπο" — €5-10
```

---

## Feature 4: Payday System

**Concept (από BusyKid):** Χαρτζιλίκι πάντα την **Παρασκευή** (default). Δημιουργεί ritual + expectation.

### Flow:
1. Γονέας ρυθμίζει: €X κάθε [Παρασκευή | Εβδομαδιαία | Μηνιαία]
2. Κάθε Παρασκευή 18:00 → push notification στο παιδί:
   ```
   🎉 "Ήρθε το χαρτζιλίκι σου! €15 μπήκαν στον λογαριασμό"
   ```
3. App εμφανίζει mini celebration animation
4. Χρήματα κατανέμονται αυτόματα στα 4 buckets

### Bonus Rule:
```json
{
  "condition": "school_grade_A",  // parent manually triggers
  "bonus_amount": 5.00,
  "message": "Μπράβο για τον βαθμό σου! Εδώ €5 bonus 🌟"
}
```

---

## Feature 5: Savings Interest / NBG Bonus

**Για Explorer:** Bonus coins κάθε μήνα (2% του Save balance σε coins)
**Για Navigator:** Real savings interest (NBG rate) στο Save bucket

```
Παράδειγμα Explorer:
  Save balance: €20.00
  Monthly coins bonus: 20 * 2 = 40 coins (2% as coins)
  Notification: "🏦 Η αποταμίευσή σου σου έδωσε 40 coins αυτόν τον μήνα!"

Παράδειγμα Navigator:
  Save balance: €100.00
  Annual rate: 2.5% (NBG rate)
  Monthly credit: €0.21 στο Save bucket
```

---

## Feature 6: @Handle & QR Payments

Κάθε παιδί έχει unique @handle (π.χ. @nikos123).

### Receive Money via QR:
- Tap "Λήψη" → QR code με encoded payment request
- Παππούς/Θεία scan → αποστολή χρημάτων χωρίς IBAN
- Γονέας λαμβάνει notification για εισερχόμενα

### Security:
- QR expires σε 24 ώρες
- Max amount per QR: €50 (configurable by parent)
- Απαιτείται γονική έγκριση για ποσά >€20

---

## Feature 7: Card Controls

### Card States:
```
ACTIVE    → Κανονική χρήση
FROZEN    → Instant freeze (γονέας ή παιδί)
BLOCKED   → Μόνιμο block (γονέας, π.χ. σε τιμωρία)
```

### Merchant Locking:
```
Auto-blocked (non-configurable — για ανήλικους):
  MCC 5813 (Bars)
  MCC 7993 (Gambling)
  MCC 5912 (Pharmacies with alcohol)
  MCC 7999 (Adult entertainment)

Parent-configurable:
  MCC 5945 (Game stores): ALLOW | LIMIT €X/μήνα | BLOCK
  MCC 5411 (Supermarkets): ALLOW | LIMIT | BLOCK
  MCC 5734 (Computer stores): ALLOW | LIMIT | BLOCK
```

---
**→ Επόμενο:** `05_gamification.md`
