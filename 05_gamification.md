# PROMPT 05 — Gamification & Education System
**Task για LLM:** Υλοποίησε ή σχεδίασε το gamification και educational σύστημα.

## Alignment με το Challenge Brief
- Gamification δεν είναι αυτοσκοπός: λειτουργεί ως κινητήρας οικονομικής μάθησης.
- Κάθε mechanic (coins, XP, badges, streaks, missions) πρέπει να ενισχύει:
  - Κατανόηση βασικών οικονομικών εννοιών
  - Καλύτερες συνήθειες spending/saving
  - Ενεργή συμμετοχή σε εκπαιδευτικές ροές
- Τα extra competitive/social loops διατηρούνται ως retention διαφοροποίηση.

---

## Coins System (Virtual Currency)

### Πώς κερδίζονται Coins:
| Ενέργεια | Coins |
|---|---|
| Ολοκλήρωση Mission | 10–50 |
| Quiz correct answer | 5 |
| Daily login | 2 |
| Saving goal milestone (25%) | 25 |
| Saving goal completed | 100 |
| Streak bonus (7 days) | 50 |
| Friend challenge win | 30 |
| First time in category | 10 |
| Monthly savings bonus (2%) | Calculated |
| Chore completed | 10–30 |

### Πώς ξοδεύονται Coins:
- Unlock card designs (50–200 coins)
- Redeem for Junior Deals / εκπτώσεις (100–500 coins)
- Unlock Academy characters (30 coins)
- Donate coins to charity equivalent

### Coins ≠ Euros. Ποτέ δεν μετατρέπονται σε πραγματικά χρήματα.

---

## XP & Leveling System

### XP Sources (ίδιες ενέργειες με Coins, διαφορετική κλίμακα):
```
Mission completed:       +100 XP
Quiz 100% score:         +50 XP
Daily login streak:      +10 XP/day
Savings milestone:       +75 XP
Friend challenge:        +40 XP
```

### Level Thresholds:
```
Level 1 — "Αρχάριος":        0–200 XP
Level 2 — "Coin Collector":  201–500 XP
Level 3 — "Smart Spender":   501–1000 XP
Level 4 — "Goal Setter":     1001–2000 XP
Level 5 — "Budget Pro":      2001–4000 XP
Level 6 — "Savings Master":  4001–7000 XP
Level 7 — "Financial Wizard":7001–11000 XP
Level 8 — "NBG Ambassador":  11001+ XP
```

Level up → confetti animation + push notification στον γονέα
```
"🎉 Ο Νίκος ανέβηκε Level 4 στο Next Jr.! Μαθαίνει πολύ καλά!"
```

---

## Badge System (4 Tiers)

### Tier 1 — Bronze (Εύκολα):
- "First Steps": Πρώτη σύνδεση
- "Coin Starter": Κέρδισε 10 coins
- "Saver Rookie": Πρώτος αποταμιευτικός στόχος
- "Mission Start": Ολοκλήρωσε 1 mission

### Tier 2 — Silver (Μέτρια):
- "Streak Master": 7 μέρες streak
- "Goal Setter": 3 ενεργοί στόχοι
- "Quiz Ace": 5 perfect quiz scores
- "Budget Buddy": Εντός ορίου 2 εβδομάδες

### Tier 3 — Gold (Δύσκολα):
- "Budgeting Master": 3 μήνες εντός budget
- "Investment Apprentice": Χρήση Invest Sim 10 φορές (Navigator)
- "Financial Wizard": Level 7
- "Squad Leader": Δημιούργησε 3 Squad Goals

### Tier 4 — NBG Special (Rare):
- "NBG Ambassador": Level 8
  → Real-world reward: δωρεάν physical card upgrade
- "Generous Heart": Give bucket >15% για 3 μήνες
  → NBG doubles the donation amount (up to €10)
- "Grad Ready": Navigator που φτάνει 18 με Health Score >80
  → "Graduation bonus" στο Next by NBG

---

## Streak System

```
Ημερήσια login ή Mission attempt:
1 day:   🔥 Streak starts
3 days:  🔥🔥 "3 μέρες σερί!"
7 days:  🔥🔥🔥 +50 coins bonus
14 days: 💎 +100 coins + Silver badge progress
30 days: 🏆 +250 coins + Gold badge progress
```

Αν χαθεί streak:
- Notification: "Μην χάσεις το streak σου! Έχεις 2 ώρες ακόμα"
- "Streak Freeze" item: 1 φορά/μήνα, δωρεάν

---

## Financial Journey Map (Academy)

### Structure:
```
ISLAND 1: Αποταμίευση (unlock: default)
  Mission 1.1: "Τι είναι η αποταμίευση;" (video 2min)
  Mission 1.2: "Ο Σόλων και το πρώτο κουμπαρά" (story)
  Mission 1.3: Quiz: Αποταμίευση (5 ερωτήσεις)
  Mission 1.4: Real action: "Βάλε €2 στο Save bucket"
  Mission 1.5: Boss Quiz: 8/10 για unlock Island 2

ISLAND 2: Προϋπολογισμός (unlock: Island 1 complete)
  Missions: Needs vs Wants | 50/30/20 rule | Monthly budget

ISLAND 3: Έξυπνες Αγορές (unlock: Island 2)
  Missions: Σύγκριση τιμών | Αποφυγή impulse buying | Deals

ISLAND 4: Δωρεά & Κοινωνική Υπευθυνότητα (unlock: Island 2)
  Missions: Γιατί δίνουμε | Επιλογή ΜΚΟ | Impact tracking

ISLAND 5: Επένδυση (unlock: Level 5, Navigator only)
  Missions: Τι είναι μετοχή | NBG Invest Sim | Risk vs Reward

ISLAND 6: Expert (unlock: Island 3+4+5)
  Missions: Ελληνική οικονομία | Τραπεζικό σύστημα | Φόροι basics
```

### Mission Structure (κάθε mission):
```json
{
  "id": "mission_1_1",
  "title": "Τι είναι η αποταμίευση;",
  "type": "video",           // video | story | quiz | action | boss_quiz
  "duration_minutes": 2,
  "character": "solon",      // solon | artemis | haris
  "xp_reward": 100,
  "coins_reward": 20,
  "badge_progress": ["saver_rookie"],
  "prerequisite": null,
  "content_url": "cdn://missions/1_1_video.mp4"
}
```

---

## Friend Challenge System

### Flow:
```
[Παιδί Α] → Tap "Challenge a Friend" →
Επιλέγει Quiz topic + Φίλο →
[Παιδί Β] λαμβάνει notification →
Και οι δύο κάνουν το ίδιο Quiz →
Αποτελέσματα: Winner +30 coins | Loser +10 coins (για συμμετοχή)
```

### Leaderboard (εβδομαδιαίο):
- Top 3 στο παιδί's friend circle
- Ανανεώνεται κάθε Δευτέρα
- Prizes: bonus coins για #1, #2, #3

---

## Financial Health Score (0–100)

```
Scoring breakdown:
  Savings Rate (35%):     Save bucket / total income this month
  Mission Activity (25%): Missions completed this month
  Budget Adherence (25%): Days within spending limits / total days
  Streak (15%):           Current streak / 30 days

Score Ranges:
  80-100: "Εξαιρετικός! 🌟"
  60-79:  "Καλός αποταμιευτής 👍"
  40-59:  "Μπορείς καλύτερα 💪"
  0-39:   "Ας δουλέψουμε μαζί 🤝"
```

---

## NBG Invest Simulator (Navigator 13-17 only)

### Rules:
- Virtual portfolio με **real market data** (delayed 15min)
- Ξεκινά με 1000 virtual coins (≠ euros)
- Μπορεί να αγοράσει: NBG stock, top Greek companies, major ETFs
- Leaderboard: Monthly top performers
- Prizes: Real coins για top 3

### Educational overlay:
- Κάθε stock έχει "Why invest here?" explanation (1 paragraph)
- Price movement → notification με explanation: "Η ΔΕΗ έπεσε 3% γιατί..."
- Monthly portfolio review με Αρτέμης character

---
**→ Επόμενο:** `06_social_and_give.md`
