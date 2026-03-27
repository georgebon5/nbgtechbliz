# PROMPT 02 — Child UX Specification
**Task για LLM:** Σχεδίασε / υλοποίησε / describe τις οθόνες της παιδικής εμπειρίας βάσει αυτού του spec.
**Reference:** Διάβασε πρώτα το `01_vision_and_design.md` για χρώματα και typography.

## Alignment με το Challenge Brief
- Η Child εμπειρία πρέπει να χτίζει χρηματοοικονομική παιδεία από νωρίς (8-17).
- Κάθε screen πρέπει να συνδέεται με έναν από τους πυλώνες:
  - Learn (εκπαιδευτικό περιεχόμενο)
  - Manage (budget/goals/έλεγχος εξόδων)
  - Card (υπεύθυνη χρήση κάρτας υπό έλεγχο)
  - Safety (age-appropriate UI και ασφαλείς interactions)
- Τα extra gamification/social στοιχεία παραμένουν ενεργά ως engagement layer.

---

## Bottom Navigation (5 tabs)
```
🏠 Home  |  🎯 Goals  |  📚 Academy  |  💳 Card  |  📊 Stats
```

---

## Screen 1: Home Dashboard

### Hero Section (top 35% της οθόνης)
- Animated card component (flip animation on tap)
  - **Front:** Balance σε € (bold, large) + "= X coins" δίπλα
  - **Back:** Coins balance + level badge
- Κάτω από card: progress bar του Financial Health Score (0–100)

### Quick Actions Row (4 κουμπιά)
```
[💸 Ζήτα]  [🎯 Στόχοι]  [📚 Μάθε]  [❄️ Πάγωμα]
```

### "Mission of the Day" Card
- Τίτλος mission + XP reward badge
- Progress bar (αν είναι in-progress)
- Countdown: "Λήγει σε 3 ώρες"
- CTA Button: "Ξεκίνα" / "Συνέχισε"

### Money Mood Widget
- Μικρό χαρούμενο/ουδέτερο/λυπημένο character
- "Αυτή την εβδομάδα ξόδεψες €18 — ωραία!"
- Tap → πηγαίνει στο Stats tab

### Activity Feed (scrollable)
Κάθε row:
```
[Emoji κατηγορίας]  Merchant Name        -€4.50
                    Σήμερα 14:32         🍕 Φαγητό
```
Κατηγορίες + emojis:
- 🍕 Φαγητό | 🎮 Gaming | 🚌 Μεταφορές | 📚 Εκπαίδευση
- 🛍️ Shopping | 🎬 Ψυχαγωγία | 🏥 Υγεία | ❓ Άλλο

---

## Screen 2: Goals (Στόχοι)

### 4-Bucket Overview (top)
```
[💸 Ξοδεύω]  [🏦 Αποταμιεύω]  [🌱 Προσφέρω]  [📈 Επενδύω*]
  €45.20         €23.00           €5.00          *13-17 only
```

### Savings Goals List
Κάθε goal card:
- Φωτογραφία (user-uploaded ή stock)
- Τίτλος (π.χ. "Νέο Ποδήλατο")
- Progress bar: 45% filled
- "Χρειάζεσαι ακόμα €27 — φτάνεις σε 5 εβδομάδες αν αποταμιεύεις €5/εβδ."
- Milestones: ✅25% 🔓50% 🔒75% 🔒100%

### Add New Goal Button
- Tap → modal: τίτλος, ποσό, deadline, φωτογραφία, round-up toggle

### Squad Goals Section
- "Κοινοί Στόχοι με Φίλους"
- Cards με avatars των μελών + shared progress bar

---

## Screen 3: Academy (Μάθε)

### Financial Journey Map
- Οπτικό island/path map (σαν game map)
- Islands: Αποταμίευση → Προϋπολογισμός → Επένδυση → Δωρεά → Expert
- Current position marker (animated)
- Locked islands: grayscale με lock icon
- Tap σε island → list of missions

### Active Mission Card
- Character illustration (Σόλων/Αρτέμης/Χάρης)
- Episode title + progress (3/5 missions complete)
- Streak counter: "🔥 5 μέρες σερί!"

### Missions List (σε επιλεγμένο island)
Κάθε mission row:
- Icon + τίτλος
- XP reward + coins reward
- Status: Completed ✅ / Active ▶️ / Locked 🔒
- Duration: "~3 λεπτά"

---

## Screen 4: Card

### Card Display
- Full-width animated card (customizable design)
- Tap: flip animation → αριθμός κάρτας (masked)
- "Προσθήκη στο Apple/Google Wallet" button

### Quick Controls
```
[❄️ Πάγωμα Κάρτας]    [📍 Έλεγχος Τοποθεσίας]
[💸 Ζήτα Χρήματα]     [🛒 Κατηγορίες Αγορών]
```

### Request Money Flow
1. Tap "Ζήτα Χρήματα"
2. Ποσό + αιτιολόγηση (text ή voice message ή emoji)
3. Send → γονέας λαμβάνει notification

---

## Screen 5: Stats (Αναλυτικά)

### "Spending Story" Card (top)
- Weekly narrative: "Αυτή την εβδομάδα ξόδεψες τα περισσότερα σε φαγητό (€12). Δοκίμασε να μαγειρέψεις μία φορά!"

### Pie / Donut Chart
- Animated, color-coded per category
- Tap σε slice → drill-down

### Month Comparison Bar Chart
- Current vs previous month per category

### Financial Health Score Card
- Score: 72/100 "Καλός αποταμιευτής!"
- Breakdown: Saving %, Mission completion, Responsible spending

---

## Age Differences: Explorer vs Navigator

| Element | Explorer (8-12) | Navigator (13-17) |
|---|---|---|
| Language | Απλό + emojis | Financial terms |
| Balance display | Κυρίως coins | Κυρίως € |
| 4th bucket | Hidden | "📈 Invest Sim" visible |
| Stats | Simple pie chart | Full analytics + trends |
| Academy | Story characters | Real-world case studies |
| Savings interest | Coins bonus | Real % interest |

---
**→ Επόμενο:** `03_parent_ux.md`
