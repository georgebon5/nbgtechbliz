import { NextResponse } from "next/server"

// Static mission data from 05_gamification.md
// In production this would come from a DB; for hackathon it's hardcoded
const MISSIONS = [
  // Island 1 — Αποταμίευση (always unlocked)
  {
    id: "1_1", islandId: 1, islandName: "Αποταμίευση", order: 1,
    title: "Τι είναι η αποταμίευση;",
    type: "video", durationMinutes: 2, character: "solon",
    xpReward: 100, coinsReward: 20, unlocked: true,
    description: "Μάθε τι σημαίνει να αποταμιεύεις και γιατί είναι σημαντικό.",
  },
  {
    id: "1_2", islandId: 1, islandName: "Αποταμίευση", order: 2,
    title: "Ο Σόλων και το πρώτο κουμπαρά",
    type: "story", durationMinutes: 3, character: "solon",
    xpReward: 100, coinsReward: 20, unlocked: true,
    description: "Ακολούθησε τον Σόλωνα στην πρώτη του αποταμιευτική περιπέτεια.",
  },
  {
    id: "1_3", islandId: 1, islandName: "Αποταμίευση", order: 3,
    title: "Quiz: Αποταμίευση",
    type: "quiz", durationMinutes: 5, character: "solon",
    xpReward: 150, coinsReward: 30, unlocked: true,
    description: "5 ερωτήσεις για να δοκιμάσεις τις γνώσεις σου.",
    questions: [
      {
        q: "Τι είναι η αποταμίευση;",
        options: ["Ξοδεύω όλα μου τα χρήματα", "Κρατώ ένα μέρος των χρημάτων μου για αργότερα", "Δανείζομαι χρήματα", "Αγοράζω πράγματα που δεν χρειάζομαι"],
        answer: 1,
      },
      {
        q: "Πόσο καλό είναι να αποταμιεύεις κάθε μήνα;",
        options: ["0%", "5%", "Τουλάχιστον 10-20%", "100%"],
        answer: 2,
      },
      {
        q: "Που πρέπει να κρατάς τις αποταμιεύσεις σου;",
        options: ["Κάτω από το στρώμα", "Σε λογαριασμό αποταμίευσης", "Να τις ξοδεύεις αμέσως", "Να τις δίνεις σε φίλους"],
        answer: 1,
      },
      {
        q: "Ποιος είναι ο σκοπός του αποταμιευτικού στόχου;",
        options: ["Να αγοράσεις κάτι μεγάλο αργότερα", "Να χάσεις χρήματα", "Να πληρώσεις φόρους", "Δεν έχει σκοπό"],
        answer: 0,
      },
      {
        q: "Τι γίνεται αν ξοδεύεις περισσότερα από όσα κερδίζεις;",
        options: ["Τίποτα", "Γίνεσαι πλούσιος", "Δημιουργείς χρέος", "Κερδίζεις βραβείο"],
        answer: 2,
      },
    ],
  },
  {
    id: "1_4", islandId: 1, islandName: "Αποταμίευση", order: 4,
    title: "Πράξη: Βάλε €2 στο Save bucket",
    type: "action", durationMinutes: 1, character: "solon",
    xpReward: 75, coinsReward: 25, unlocked: true,
    description: "Μετακίνησε €2 από το Spend στο Save bucket σου.",
  },
  {
    id: "1_5", islandId: 1, islandName: "Αποταμίευση", order: 5,
    title: "Boss Quiz: Αποταμίευση Master",
    type: "boss_quiz", durationMinutes: 10, character: "solon",
    xpReward: 300, coinsReward: 50, unlocked: true,
    passMark: 8, totalQuestions: 10,
    description: "Χρειάζεσαι 8/10 για να ξεκλειδώσεις το Νησί 2!",
  },

  // Island 2 — Προϋπολογισμός (locked until Island 1 done)
  {
    id: "2_1", islandId: 2, islandName: "Προϋπολογισμός", order: 1,
    title: "Needs vs Wants",
    type: "video", durationMinutes: 3, character: "artemis",
    xpReward: 100, coinsReward: 20, unlocked: false,
    description: "Μάθε τη διαφορά ανάμεσα σε αυτά που χρειαζόμαστε και αυτά που θέλουμε.",
  },
  {
    id: "2_2", islandId: 2, islandName: "Προϋπολογισμός", order: 2,
    title: "Ο κανόνας 50/30/20",
    type: "story", durationMinutes: 4, character: "artemis",
    xpReward: 100, coinsReward: 20, unlocked: false,
    description: "Η Άρτεμις εξηγεί πώς να μοιράζεις τα χρήματά σου.",
  },

  // Island 3 — Έξυπνες Αγορές (locked)
  {
    id: "3_1", islandId: 3, islandName: "Έξυπνες Αγορές", order: 1,
    title: "Σύγκριση τιμών",
    type: "video", durationMinutes: 2, character: "haris",
    xpReward: 100, coinsReward: 20, unlocked: false,
    description: "Πώς να βρεις την καλύτερη τιμή πριν αγοράσεις.",
  },

  // Island 4 — Δωρεά (locked)
  {
    id: "4_1", islandId: 4, islandName: "Δωρεά & Κοινωνική Υπευθυνότητα", order: 1,
    title: "Γιατί δίνουμε;",
    type: "story", durationMinutes: 3, character: "artemis",
    xpReward: 100, coinsReward: 20, unlocked: false,
    description: "Ανακάλυψε γιατί το να βοηθάς άλλους κάνει καλό και σε σένα.",
  },

  // Island 5 — Επένδυση (Navigator only, locked)
  {
    id: "5_1", islandId: 5, islandName: "Επένδυση", order: 1,
    title: "Τι είναι μετοχή;",
    type: "video", durationMinutes: 4, character: "haris",
    xpReward: 150, coinsReward: 30, unlocked: false,
    navigatorOnly: true,
    description: "Εισαγωγή στον κόσμο των επενδύσεων.",
  },
]

export async function GET() {
  return NextResponse.json(MISSIONS, { status: 200 })
}
