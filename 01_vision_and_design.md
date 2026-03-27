# PROMPT 01 — Vision & Design System
**Task για LLM:** Χρησιμοποίησε αυτό το έγγραφο ως το βασικό reference για κάθε design απόφαση στο project.

---

## Τι χτίζουμε
**"Next Jr. by NBG"** — Η πρώτη youth banking εφαρμογή της Εθνικής Τράπεζας.
Ένα app για παιδιά 8–17 που μαθαίνουν να διαχειρίζονται χρήματα μέσα από gamification, missions, και real tools.

## Alignment με το Challenge Brief
- Πρόβλημα που λύνουμε: χαμηλή χρηματοοικονομική/επενδυτική παιδεία νέων στην Ελλάδα.
- Κοινό προϊόντος: 8–17 (Explorer + Navigator).
- Υποχρεωτικά στοιχεία που πρέπει να υποστηρίζονται στο design:
  - Εκπαιδευτικό περιεχόμενο
  - Διαχείριση χρημάτων και budget
  - Χρεωστική κάρτα με γονικό έλεγχο
  - Ασφάλεια/ιδιωτικότητα για ανήλικους
- Όλα τα extra features του εγγράφου παραμένουν ως differentiators και δεν αντικαθιστούν τα βασικά.

## Για ποιον
| Χρήστης | Ηλικία | Στόχος |
|---|---|---|
| Child Explorer | 8–12 | Πρώτη επαφή με χρήμα, gamified |
| Child Navigator | 13–17 | Αυτονομία, investing sim, analytics |
| Parent | 18+ | Εποπτεία, έλεγχος, οικογενειακή διαχείριση |

## 5 Πυλώνες
1. **Stress-free** (σαν το Next by NBG)
2. **Smart** (AI-powered suggestions)
3. **Social** (Squad Goals, friend challenges)
4. **Educational** (Missions, Academy)
5. **Safe** (GDPR, parental controls)

## Design System

### Χρώματα
```
Parent View:
  Primary:   #003087  (NBG Blue)
  Secondary: #00B4D8  (Electric Teal)
  Background:#F8F9FA
  Text:      #1A1A2E

Child Explorer View (8-12):
  Primary:   #003087
  Accent 1:  #FFD60A  (Playful Yellow)
  Accent 2:  #FF6B6B  (Coral)
  Accent 3:  #06D6A0  (Mint Green)

Child Navigator View (13-17):
  Same as Parent + one accent: #00B4D8
```

### Typography
- Font: **Nunito** (rounded, friendly, readable)
- Headings: Bold, 24–32px
- Body: Regular, 16px
- Numbers/Balance: ExtraBold, 36–48px

### UI Patterns
- **Card-based layout** (όπως Next by NBG)
- Κάθε section = swipeable card
- Bold balance numbers πάντα ορατά
- **Dark Mode:** υποχρεωτικό

### Animations (Ποιότητα Next by NBG)
- Card flip για balance reveal
- Confetti για milestones
- Particle effects για coin rewards
- Shared element transitions μεταξύ screens
- Haptic feedback για freeze, approvals, payments

## Βασική Αρχή
> Ο **γονέας** βλέπει Next by NBG (familiar, zero learning curve).
> Το **παιδί** βλέπει Next Jr. (fun, same architecture, different skin).

## Mascot Characters (Unique Greek Identity)
| Χαρακτήρας | Θέμα | Εμφανίζεται σε |
|---|---|---|
| Σόλων ο Σοφός | Αποταμίευση | Savings missions |
| Αρτέμης η Επιχειρηματίας | Επένδυση | Invest Sim |
| Χάρης ο Κυνηγός Deals | Έξυπνες αγορές | Offers section |

---
**→ Επόμενο:** `02_child_ux.md`
