# PROMPT 06 — Social Features & Give System
**Task για LLM:** Υλοποίησε τα social και φιλανθρωπικά features.

## Alignment με το Challenge Brief
- Τα social/give features πρέπει να υποστηρίζουν υπεύθυνη οικονομική συμπεριφορά και αξίες.
- Υποχρεωτική αρχή: social εμπειρία για ανήλικους = privacy-first + parent-aware.
- Το Give πρέπει να παρουσιάζεται ως χρηματοοικονομική και κοινωνική εκπαίδευση.
- Όλα τα extra features (chat, squad, grad mode) παραμένουν ως differentiators, με safety constraints.

---

## Feature 1: Squad Goals (Κοινωνική Αποταμίευση)

### Concept:
Ομαδικός αποταμιευτικός στόχος. Π.χ. "Αγοράζουμε Xbox μαζί" — 3 φίλοι συνεισφέρουν.

### Create Squad Goal Flow:
```
[Παιδί Α]:
1. Tap "+ Squad Goal"
2. Τίτλος: "Xbox Controller"
3. Total target: €60
4. Deadline: 3 μήνες
5. Invite friends: QR code / @handle / deep link
6. Share contributions: Equal (€20 each) ή Custom

[Παιδί Β/Γ]:
1. Λαμβάνει invitation link/notification
2. Tap "Συμμετοχή"
3. Επιβεβαίωση γονέα (notification: "Ο Νίκος σε προσκαλεί σε κοινό στόχο")
4. Ορίζει ποσό συνεισφοράς
```

### Squad Goal Card UI:
```
┌──────────────────────────────────────┐
│ 🎮 Xbox Controller                  │
│ Στόχος: €60  |  Deadline: 15 Μαΐου  │
│ ████████░░░░░░  €38 / €60 (63%)     │
│                                      │
│ 👦 Νίκος:   €15 ████░░              │
│ 👧 Μαρία:   €13 ████░░              │
│ 🧒 Κώστας:  €10 ███░░░              │
│                                      │
│ [💬 Group Chat]  [💸 Συνεισφέρω]    │
└──────────────────────────────────────┘
```

### Group Chat (Safe):
- Text-only (no images, no links)
- Max 100 characters per message
- Profanity filter (Greek + English)
- Report button για κάθε μήνυμα
- Γονέας μπορεί να δει το chat history
- Auto-moderation: block αν 3 reports

### Real-time Updates:
- WebSocket connection
- Notification όταν φίλος συνεισφέρει
- Milestone animations για ολόκληρη την ομάδα (όχι μόνο έναν)

---

## Feature 2: Give Bucket (Φιλανθρωπία)

### Concept (inspired by BusyKid + NBG CSR):
Μέρος του χαρτζιλικιού πηγαίνει σε φιλανθρωπικό σκοπό. Η Εθνική κάνει **matching** (doubles) μέχρι €5/μήνα.

### Curated Greek NGO List:
```
🌍 Περιβάλλον:
  - Αρκτούρος (αρκούδες)
  - WWF Ελλάδας
  - Greenpeace Ελλάδα

👶 Παιδιά:
  - Το Χαμόγελο του Παιδιού
  - SOS Χωριά Παιδιών

🐾 Ζώα:
  - ΠΑΝΖΩ
  - Φιλόζωος Εταιρεία Αθηνών

🏥 Υγεία:
  - Παιδιά & Ελπίδα (παιδοογκολογία)
  - Γιατροί Χωρίς Σύνορα

📚 Εκπαίδευση:
  - ΕΛΙΖΑ (υποτροφίες)
  - ActionAid Ελλάδα
```

### NBG Matching Mechanism:
```
Παιδί δωρίζει: €2.00 από Give bucket
NBG προσθέτει: €2.00 (matching 1:1)
Οργανισμός λαμβάνει: €4.00
Cap: €5/μήνα matching ανά παιδί
```

### Give Flow:
```
1. Tap Give bucket → "Επίλεξε οργανισμό"
2. Scroll curated list (με φωτογραφία + 1 γραμμή description)
3. Ποσό: [€ ___] (max = Give bucket balance)
4. Preview: "Δωρίζεις €2 → Με NBG matching → Οργανισμός λαμβάνει €4!"
5. Confirm → animation: coins πετούν προς logo οργανισμού
6. Impact update: "Με τη δωρεά σου, ο Αρκτούρος μπορεί να ταΐσει 2 αρκούδες"
```

### Give Badge (NBG Special):
- "Generous Heart": Give >15% total budget για 3 μήνες
- Trigger: NBG doubles donation για τον επόμενο μήνα (up to €10 instead of €5)
- Γονέας λαμβάνει notification: "🌟 Ο Νίκος δώρισε €10 αυτόν τον μήνα — η Εθνική πρόσθεσε άλλα €10!"

---

## Feature 3: Friend System (@handles)

### @Handle Rules:
- Μοναδικό, lowercase, 3-15 χαρακτήρες
- Επιτρεπτά: letters, numbers, underscore
- Παράδειγμα: @nikos_saver, @maria2011

### Find Friends:
- Search by @handle (όχι real name — privacy)
- QR code scan
- Invitation link (expires 48h)
- Friend request → γονέας εγκρίνει (για Explorer <12)

### Friend Privacy Rules:
- Ποτέ real name ορατό σε φίλους
- Balance ποτέ ορατό (μόνο "συνεισφέρω στον κοινό στόχο")
- Friendship deletable ανά πάσα στιγμή (γονέας ή παιδί)

---

## Feature 4: "Grad Mode" (Κρίσιμο Retention Feature)

### Trigger:
Όταν Navigator χρήστης γίνεται 18 (birthday detected).

### Flow:
```
Push notification: "🎓 Χρόνια Πολλά! Είσαι 18 — Ώρα για το επόμενο βήμα!"

In-app screen:
  "Συγχαρητήρια! Μαζέψατε:"
  - Badges earned: 12
  - Total saved: €340
  - Missions completed: 47
  - Financial Health Score: 78/100

  "Αναβάθμισε στο Next by NBG"
  [Μεταφορά λογαριασμού]  [Αργότερα]
```

### Τι μεταφέρεται στο Next by NBG:
- Transaction history
- Savings goals history (για reference)
- Financial Health Score (μόνο για display — δεν είναι credit score)
- Graduation Bonus: €10 credited στον νέο λογαριασμό

---
**→ Επόμενο:** `07_database_schema.md`
