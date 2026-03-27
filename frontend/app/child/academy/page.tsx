"use client";

import React, { useState, useRef } from "react";
import {
  Lock, Star, Zap, CheckCircle2, X, ChevronRight, Trophy,
  PiggyBank, BarChart2, ShoppingCart, Heart, TrendingUp,
  BookOpen, Target, HelpCircle, Crown, AlertCircle, Lightbulb,
  RefreshCw,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type MissionType = "story" | "quiz" | "action" | "boss_quiz";

interface Question {
  type: "choice" | "fill";   // fill uses {blank} in question string
  question: string;
  options: string[];          // 4 options; for fill these are the word tiles
  correct: number;            // index into options
  hint: string;
}

interface Mission {
  id: string;
  title: string;
  type: MissionType;
  duration: string;
  xp: number;
  coins: number;
  completed: boolean;
  lesson: string;             // multi-paragraph, split on \n\n
  questions: Question[];
}

interface Island {
  id: number;
  name: string;
  Icon: React.ElementType;
  color: string;
  locked: boolean;
  missions: Mission[];
  unlockRequirement?: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const ISLANDS: Island[] = [
  {
    id: 1,
    name: "Αποταμίευση",
    Icon: PiggyBank,
    color: "#06D6A0",
    locked: false,
    missions: [
      {
        id: "1_1",
        title: "Τι είναι η αποταμίευση;",
        type: "story",
        duration: "3 λεπτά",
        xp: 100, coins: 20,
        completed: true,
        lesson: "Η αποταμίευση σημαίνει να κρατάς ένα μέρος των χρημάτων σου για το μέλλον αντί να τα ξοδεύεις όλα τώρα.\n\nΣκέψου το σαν να μαζεύεις νερό σε ένα βαρέλι — κάθε σταγόνα μετράει! Ακόμα και €1 την εβδομάδα, μετά από 1 χρόνο γίνεται €52.\n\nΗ αποταμίευση σε βοηθά να αγοράσεις αυτό που θέλεις και να είσαι έτοιμος για αναπάντεχα έξοδα.",
        questions: [
          {
            type: "choice",
            question: "Τι σημαίνει αποταμίευση;",
            options: ["Να ξοδεύεις όλα τα χρήματά σου", "Να κρατάς ένα μέρος για αργότερα", "Να δανείζεις χρήματα σε φίλους", "Να αγοράζεις ό,τι θέλεις"],
            correct: 1,
            hint: "Σκέψου: τι κάνεις με τα χρήματα που ΔΕΝ ξοδεύεις τώρα;",
          },
          {
            type: "fill",
            question: "Αποταμιεύω {blank}, μετά ξοδεύω τα υπόλοιπα.",
            options: ["πρώτα", "αφού", "αντί να", "ποτέ"],
            correct: 0,
            hint: "Η χρυσή αρχή: Save bucket ΠΡΩΤΑ, ξοδεύω ΜΕΤΑ!",
          },
          {
            type: "choice",
            question: "Αν βάζεις €1 κάθε εβδομάδα, σε 1 χρόνο (52 εβδ.) έχεις;",
            options: ["€12", "€52", "€100", "€365"],
            correct: 1,
            hint: "52 εβδομάδες × €1 = ? Πολλαπλασίασε!",
          },
        ],
      },
      {
        id: "1_2",
        title: "Ο Σόλων και ο κουμπαράς",
        type: "story",
        duration: "3 λεπτά",
        xp: 100, coins: 20,
        completed: false,
        lesson: "Ο Σόλων ήταν ένας σοφός Αθηναίος που έλεγε «Γνῶθι σαυτόν» — Γνώρισε τον εαυτό σου.\n\nΣτα οικονομικά αυτό σημαίνει: μάθε τι πραγματικά χρειάζεσαι (ανάγκη) και τι απλά θέλεις (επιθυμία).\n\nΟ Σόλων έβαζε κάθε εβδομάδα λίγα νομίσματα σε ένα κουμπαρά. Σύντομα είχε αρκετά για ένα μεγάλο ταξίδι! Ακόμα και μικρά ποσά κάνουν τη διαφορά αν είσαι συνεπής.",
        questions: [
          {
            type: "choice",
            question: "Ποια είναι η διαφορά ανάγκης και επιθυμίας;",
            options: ["Είναι το ίδιο πράγμα", "Η ανάγκη είναι απαραίτητη, η επιθυμία όχι", "Η επιθυμία είναι πιο σημαντική", "Δεν έχει καμία σημασία"],
            correct: 1,
            hint: "Χωρίς φαγητό δεν επιβιώνεις — χωρίς gaming console μπορείς. Ποιο είναι ανάγκη;",
          },
          {
            type: "fill",
            question: "Η τακτική αποταμίευση, ακόμα και {blank} ποσά, κάνει τη διαφορά.",
            options: ["μικρά", "τεράστια", "ακριβά", "μηδενικά"],
            correct: 0,
            hint: "Ο Σόλων έβαζε ΛΙΓΑ νομίσματα — όχι μεγάλα ποσά κάθε φορά!",
          },
        ],
      },
      {
        id: "1_3",
        title: "Quiz: Αποταμίευση",
        type: "quiz",
        duration: "5 λεπτά",
        xp: 150, coins: 30,
        completed: false,
        lesson: "Ώρα να δοκιμάσεις τις γνώσεις σου!\n\nΑπάντησε σωστά σε όλες τις ερωτήσεις για να κερδίσεις XP και coins. Θυμήσου: χρειάζεσαι τέλεια βαθμολογία!\n\nΑν απαντήσεις λάθος, η ερώτηση επιστρέφει στο τέλος — δεν τελειώνει μέχρι να τα ξέρεις όλα.",
        questions: [
          {
            type: "choice",
            question: "Ποια είναι η καλύτερη στρατηγική αποταμίευσης;",
            options: ["Αποταμιεύω ό,τι περισσεύει στο τέλος", "Αποταμιεύω πρώτα, ξοδεύω τα υπόλοιπα", "Δεν αποταμιεύω ποτέ", "Αποταμιεύω μόνο τα Χριστούγεννα"],
            correct: 1,
            hint: "Αν περιμένεις να 'περισσέψουν' χρήματα, συνήθως δεν περισσεύουν!",
          },
          {
            type: "fill",
            question: "Αν βάλεις €5 κάθε εβδομάδα για 1 χρόνο, θα έχεις {blank}.",
            options: ["€260", "€50", "€100", "€500"],
            correct: 0,
            hint: "52 εβδομάδες × €5 = ? Πολλαπλασίασε!",
          },
          {
            type: "choice",
            question: "Ποιο από τα παρακάτω είναι παράδειγμα ΑΝΑΓΚΗΣ;",
            options: ["Gaming console", "Φαγητό", "Επώνυμα ρούχα", "Συναυλία"],
            correct: 1,
            hint: "Ανάγκη = δεν μπορείς να ζήσεις χωρίς αυτό!",
          },
        ],
      },
      {
        id: "1_4",
        title: "Πράξη: Βάλε €2 στο Save bucket",
        type: "action",
        duration: "2 λεπτά",
        xp: 75, coins: 25,
        completed: false,
        lesson: "Ώρα για πράξη! Πήγαινε στην Αρχική σελίδα και μέταφερε €2 στο Save bucket.\n\nΑυτή είναι η πρώτη σου πραγματική αποταμίευση — ένα μικρό βήμα που γίνεται μεγάλη συνήθεια με τον καιρό.\n\nΑπάντησε στην παρακάτω ερώτηση για να ολοκληρώσεις!",
        questions: [
          {
            type: "choice",
            question: "Γιατί είναι σημαντικό να βάζεις χρήματα στο Save bucket τακτικά;",
            options: ["Για να φαίνεται γεμάτο", "Για να χτίζεις συνήθεια αποταμίευσης", "Δεν είναι σημαντικό", "Για να τα ξοδέψεις μετά"],
            correct: 1,
            hint: "Η επανάληψη δημιουργεί συνήθεια και συνήθεια δημιουργεί πλούτο!",
          },
        ],
      },
      {
        id: "1_5",
        title: "Boss Quiz: Ξεκλείδωσε το Νησί 2!",
        type: "boss_quiz",
        duration: "8 λεπτά",
        xp: 200, coins: 50,
        completed: false,
        lesson: "Το τελικό τεστ! Αν απαντήσεις σωστά σε όλα, ξεκλειδώνεις το Νησί 2 — Προϋπολογισμός!\n\nΈχεις 4 ερωτήσεις — χρειάζεσαι τέλεια βαθμολογία. Χρησιμοποίησε όλες τις γνώσεις που απέκτησες.\n\nΚαλή επιτυχία!",
        questions: [
          {
            type: "choice",
            question: "Τι είναι το Save bucket;",
            options: ["Μέρος για online αγορές", "Κουβάς αποταμίευσης για στόχους", "Λογαριασμός για δωρεές", "Λίστα αγορών"],
            correct: 1,
            hint: "Το Save bucket = μελλοντικοί στόχοι, όχι άμεσες αγορές!",
          },
          {
            type: "fill",
            question: "Ξοδεύω λιγότερο από όσα {blank}.",
            options: ["κερδίζω", "χρωστάω", "δανείζομαι", "χαρίζω"],
            correct: 0,
            hint: "Ο χρυσός κανόνας: ποτέ μην ξοδεύεις περισσότερο από ό,τι κερδίζεις!",
          },
          {
            type: "choice",
            question: "Ποιο από τα παρακάτω είναι παράδειγμα ΕΠΙΘΥΜΙΑΣ;",
            options: ["Φαγητό", "Νερό", "Gaming console", "Σπίτι"],
            correct: 2,
            hint: "Επιθυμία = θέλεις να το έχεις αλλά δεν είναι απαραίτητο για επιβίωση.",
          },
          {
            type: "fill",
            question: "Ο Σόλων έλεγε «Γνῶθι {blank}».",
            options: ["σαυτόν", "τον κόσμο", "τα χρήματα", "τους φίλους"],
            correct: 0,
            hint: "Μία από τις πιο διάσημες αρχαίες ελληνικές ρήσεις!",
          },
        ],
      },
    ],
  },
  { id: 2, name: "Προϋπολογισμός", Icon: BarChart2,    color: "#818CF8", locked: true, unlockRequirement: "Ολοκλήρωσε το νησί 1", missions: [] },
  { id: 3, name: "Έξυπνες Αγορές", Icon: ShoppingCart,  color: "#F59E0B", locked: true, unlockRequirement: "Ολοκλήρωσε το νησί 2", missions: [] },
  { id: 4, name: "Δωρεά & Κοινωνία",Icon: Heart,         color: "#34D399", locked: true, unlockRequirement: "Ολοκλήρωσε το νησί 2", missions: [] },
  { id: 5, name: "Επένδυση",         Icon: TrendingUp,   color: "#00DEFA", locked: true, unlockRequirement: "Level 5+",              missions: [] },
  { id: 6, name: "Expert",           Icon: Trophy,       color: "#F59E0B", locked: true, unlockRequirement: "Ολοκλήρωσε νησιά 3–5",  missions: [] },
];

const TYPE_CFG: Record<MissionType, { Icon: React.ElementType; label: string; color: string }> = {
  story:     { Icon: BookOpen,   label: "Ιστορία",   color: "#818CF8" },
  quiz:      { Icon: HelpCircle, label: "Quiz",      color: "#F59E0B" },
  action:    { Icon: Target,     label: "Πράξη",     color: "#06D6A0" },
  boss_quiz: { Icon: Crown,      label: "Boss Quiz", color: "#F59E0B" },
};

// ─── ProgressDots ─────────────────────────────────────────────────────────────

function ProgressDots({ total, correct }: { total: number; correct: number }) {
  return (
    <div className="flex items-center gap-1.5 justify-center py-1">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`h-2 rounded-full transition-all duration-500 ${
            i < correct ? "w-6 bg-emerald-400" : "w-2 bg-white/20"
          }`}
        />
      ))}
    </div>
  );
}

// ─── MissionModal ─────────────────────────────────────────────────────────────

function MissionModal({
  mission,
  onClose,
  onComplete,
}: {
  mission: Mission;
  onClose: () => void;
  onComplete: (m: Mission, perfect: boolean) => void;
}) {
  type Phase = "lesson" | "quiz" | "result_perfect" | "result_retry";
  const [phase, setPhase] = useState<Phase>("lesson");
  const [queue, setQueue] = useState<Question[]>(() => [...mission.questions]);
  const [correctCount, setCorrectCount] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // useRef so handleNext closure always reads fresh value
  const hasMistakesRef = useRef(false);
  const [hasMistakesUI, setHasMistakesUI] = useState(false);

  const totalQ = mission.questions.length;
  const currentQ = queue[0] ?? null;
  const isCorrect = submitted && currentQ !== null && selected === currentQ.correct;
  const cfg = TYPE_CFG[mission.type];

  // ── Handlers ──────────────────────────────────────────────────────────────

  function handleSubmit() {
    if (selected === null || !currentQ) return;
    setSubmitted(true);
    if (selected !== currentQ.correct) {
      hasMistakesRef.current = true;
      setHasMistakesUI(true);
    }
  }

  function handleNext() {
    if (!currentQ || selected === null) return;

    if (selected === currentQ.correct) {
      const newQueue = queue.slice(1);
      const newCorrect = correctCount + 1;
      setCorrectCount(newCorrect);

      if (newQueue.length === 0) {
        const perfect = !hasMistakesRef.current;
        onComplete(mission, perfect);
        setPhase(perfect ? "result_perfect" : "result_retry");
      } else {
        setQueue(newQueue);
        setSelected(null);
        setSubmitted(false);
      }
    } else {
      // Wrong: push to end of queue
      setQueue([...queue.slice(1), currentQ]);
      setSelected(null);
      setSubmitted(false);
    }
  }

  function retryFromStart() {
    hasMistakesRef.current = false;
    setHasMistakesUI(false);
    setQueue([...mission.questions]);
    setCorrectCount(0);
    setSelected(null);
    setSubmitted(false);
    setPhase("lesson");
  }

  // ── Fill question helpers ──────────────────────────────────────────────────

  function renderFill(q: Question) {
    const parts = q.question.split("{blank}");
    const selectedWord = selected !== null ? q.options[selected] : null;

    let blankCls = "border-border text-foreground/30";
    if (selectedWord && !submitted)  blankCls = "border-[#00DEFA] bg-[#00DEFA]/10 text-[#00DEFA]";
    if (submitted && isCorrect)       blankCls = "border-emerald-400 bg-emerald-500/15 text-emerald-400";
    if (submitted && !isCorrect)      blankCls = "border-red-400 bg-red-500/15 text-red-400";

    return (
      <div className="flex flex-col gap-4">
        <div className="bg-card rounded-2xl p-6 border border-border text-center">
          <p className="text-foreground font-bold text-base leading-relaxed">
            {parts[0]}
            <span className={`inline-block mx-1 px-3 py-0.5 rounded-lg border-b-2 min-w-[80px] text-center transition-all ${blankCls}`}>
              {selectedWord ?? "______"}
            </span>
            {parts[1]}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {q.options.map((word, idx) => {
            let cls = "border-border bg-card/60 text-foreground";
            if (!submitted && selected === idx) cls = "border-[#00DEFA] bg-[#00DEFA]/20 text-foreground";
            if (submitted && idx === q.correct)  cls = "border-emerald-500 bg-emerald-500/20 text-emerald-400";
            if (submitted && selected === idx && idx !== q.correct) cls = "border-red-400 bg-red-500/20 text-red-400";
            return (
              <button key={idx} type="button" disabled={submitted}
                onClick={() => !submitted && setSelected(idx)}
                className={`py-3.5 px-3 rounded-xl border font-bold text-sm transition-all ${cls}`}>
                {word}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  function renderChoice(q: Question) {
    return (
      <div className="flex flex-col gap-2.5">
        {q.options.map((opt, idx) => {
          let cls = "border-border bg-card text-foreground hover:border-primary/60";
          if (!submitted && selected === idx) cls = "border-primary bg-primary/10 text-foreground";
          if (submitted && idx === q.correct)  cls = "border-emerald-500 bg-emerald-500/20 text-emerald-400";
          if (submitted && selected === idx && idx !== q.correct) cls = "border-red-400 bg-red-500/20 text-red-400";
          return (
            <button key={idx} type="button" disabled={submitted}
              onClick={() => !submitted && setSelected(idx)}
              className={`w-full rounded-xl px-4 py-3.5 text-sm font-semibold text-left border transition-all ${cls}`}>
              <span className="mr-2 font-black text-xs text-muted-foreground">
                {String.fromCharCode(65 + idx)}.
              </span>
              {opt}
            </button>
          );
        })}
      </div>
    );
  }

  function renderFeedback(q: Question) {
    if (!submitted) return null;
    if (isCorrect) {
      return (
        <div className="bg-emerald-500/10 border border-emerald-500/40 rounded-2xl p-4 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <div>
            <p className="text-sm font-extrabold text-emerald-400">Σωστά! Μπράβο!</p>
            <p className="text-xs text-emerald-400/60 mt-0.5">
              {queue.length <= 1 ? "Τελευταία ερώτηση!" : `${queue.length - 1} ακόμα`}
            </p>
          </div>
        </div>
      );
    }
    return (
      <div className="bg-red-500/10 border border-red-500/40 rounded-2xl p-4 flex flex-col gap-2.5">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          <p className="text-sm font-extrabold text-red-400">Λάθος! Δοκίμασε ξανά.</p>
        </div>
        {q.hint && (
          <div className="flex items-start gap-2">
            <Lightbulb className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
            <p className="text-xs text-[#F59E0B]/90 leading-relaxed">{q.hint}</p>
          </div>
        )}
        <p className="text-[10px] text-muted-foreground">Η ερώτηση επιστρέφει στο τέλος της ουράς.</p>
      </div>
    );
  }

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-background animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-6 pb-4 border-b border-border shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: `${cfg.color}22`, border: `1px solid ${cfg.color}44` }}>
            <cfg.Icon className="w-4 h-4" style={{ color: cfg.color }} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">{cfg.label}</p>
            <p className="text-sm font-extrabold text-foreground truncate">{mission.title}</p>
          </div>
        </div>
        <button type="button" aria-label="Κλείσιμο" onClick={onClose}
          className="text-muted-foreground hover:text-foreground transition-colors ml-3 shrink-0">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* ── LESSON PHASE ─────────────────────────────────────────────────── */}
      {phase === "lesson" && (
        <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-5">
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{ background: `${cfg.color}22`, border: `1px solid ${cfg.color}44` }}>
              <cfg.Icon className="w-8 h-8" style={{ color: cfg.color }} />
            </div>
          </div>

          <div className="bg-card rounded-2xl p-5 border border-border">
            {mission.lesson.split("\n\n").map((para, i) => (
              <p key={i} className={`text-foreground/80 leading-relaxed text-sm ${i > 0 ? "mt-3 pt-3 border-t border-border" : ""}`}>
                {para}
              </p>
            ))}
          </div>

          {/* Reward preview */}
          <div className="rounded-2xl p-4 border" style={{ background: "rgba(245,200,66,0.04)", borderColor: "rgba(245,200,66,0.2)" }}>
            <div className="flex items-center gap-1.5 mb-3">
              <Trophy className="w-3.5 h-3.5 text-[#F59E0B]" />
              <p className="text-[10px] text-[#F59E0B]/70 font-bold uppercase tracking-wider">
                Βραβεία — μόνο με τέλεια βαθμολογία
              </p>
            </div>
            <div className="flex gap-3">
              <div className="flex items-center gap-2 bg-[#818CF8]/10 rounded-xl px-3 py-2">
                <Zap className="w-4 h-4 text-[#818CF8]" />
                <span className="text-sm font-extrabold text-foreground">+{mission.xp} XP</span>
              </div>
              <div className="flex items-center gap-2 bg-[#F59E0B]/10 rounded-xl px-3 py-2">
                <Star className="w-4 h-4 text-[#F59E0B] fill-current" />
                <span className="text-sm font-extrabold text-foreground">+{mission.coins} coins</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">{totalQ} ερωτήσεις · Χωρίς λάθη!</p>
          </div>

          <button type="button" onClick={() => setPhase("quiz")}
            className="w-full bg-primary text-primary-foreground font-extrabold py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-all">
            Ξεκίνα το Quiz <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ── QUIZ PHASE ───────────────────────────────────────────────────── */}
      {phase === "quiz" && currentQ && (
        <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-4">
          {/* Progress */}
          <div>
            <ProgressDots total={totalQ} correct={correctCount} />
            <p className="text-center text-[10px] text-muted-foreground mt-1">
              {correctCount}/{totalQ} ολοκληρωμένες
              {hasMistakesUI && <span className="text-[#F59E0B] ml-2">· Πρόσεχε, κερδίζεις rewards μόνο χωρίς λάθη!</span>}
            </p>
          </div>

          {/* Question label */}
          <div className="bg-card rounded-2xl p-4 border border-border">
            <p className="text-[10px] text-[#F59E0B] font-bold uppercase tracking-wider mb-2">
              {currentQ.type === "fill" ? "Συμπλήρωσε το κενό" : "Επίλεξε τη σωστή απάντηση"}
            </p>
            {currentQ.type === "choice" && (
              <p className="text-foreground font-bold text-base leading-snug">{currentQ.question}</p>
            )}
          </div>

          {/* Answer area */}
          {currentQ.type === "choice" ? renderChoice(currentQ) : renderFill(currentQ)}

          {/* Feedback */}
          {renderFeedback(currentQ)}

          {/* Action button */}
          {!submitted ? (
            <button type="button" disabled={selected === null} onClick={handleSubmit}
              className="w-full py-4 rounded-xl font-extrabold text-sm bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
              Υποβολή
            </button>
          ) : (
            <button type="button" onClick={handleNext}
              className={`w-full py-4 rounded-xl font-extrabold text-sm transition-all ${
                isCorrect
                  ? "bg-emerald-500 text-white hover:bg-emerald-600"
                  : "bg-[#F59E0B] text-[#003841] hover:bg-[#d97706]"
              }`}>
              {isCorrect
                ? (queue.length <= 1 ? "Ολοκλήρωση!" : "Επόμενο →")
                : "Κατάλαβα, συνέχεια →"
              }
            </button>
          )}
        </div>
      )}

      {/* ── PERFECT RESULT ───────────────────────────────────────────────── */}
      {phase === "result_perfect" && (
        <div className="flex-1 flex flex-col items-center justify-center px-5 py-10 gap-6">
          <div className="w-24 h-24 rounded-full flex items-center justify-center animate-bounce"
            style={{ background: "rgba(245,200,66,0.2)", border: "2px solid rgba(245,200,66,0.5)" }}>
            <Trophy className="w-12 h-12 text-[#F59E0B]" />
          </div>
          <div className="text-center">
            <p className="text-3xl font-black text-foreground">Τέλεια!</p>
            <p className="text-muted-foreground mt-1 text-sm">Απάντησες όλα σωστά από την πρώτη φορά!</p>
          </div>
          <div className="flex gap-4">
            <div className="flex flex-col items-center gap-2 bg-[#818CF8]/10 rounded-2xl px-6 py-4 border border-[#818CF8]/30">
              <Zap className="w-6 h-6 text-[#818CF8]" />
              <span className="text-2xl font-extrabold text-foreground">+{mission.xp}</span>
              <span className="text-xs text-muted-foreground">XP</span>
            </div>
            <div className="flex flex-col items-center gap-2 bg-[#F59E0B]/10 rounded-2xl px-6 py-4 border border-[#F59E0B]/30">
              <Star className="w-6 h-6 text-[#F59E0B] fill-current" />
              <span className="text-2xl font-extrabold text-foreground">+{mission.coins}</span>
              <span className="text-xs text-muted-foreground">Coins</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            Τα coins σου μπορείς να τα εξαργυρώσεις για κουπόνια στη σελίδα Rewards!
          </p>
          <button type="button" onClick={onClose}
            className="w-full max-w-xs py-4 rounded-xl font-extrabold text-sm"
            style={{ background: "linear-gradient(135deg, #F5C842, #d97706)", color: "#003841" }}>
            Συνέχεια
          </button>
        </div>
      )}

      {/* ── RETRY RESULT ─────────────────────────────────────────────────── */}
      {phase === "result_retry" && (
        <div className="flex-1 flex flex-col items-center justify-center px-5 py-10 gap-6">
          <div className="w-24 h-24 rounded-full bg-muted border-2 border-border flex items-center justify-center">
            <RefreshCw className="w-12 h-12 text-[#5C6B8A]" />
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-foreground">Καλή προσπάθεια!</p>
            <p className="text-muted-foreground mt-2 text-sm max-w-[260px] mx-auto">
              Ολοκλήρωσες το μάθημα, αλλά έκανες κάποια λάθη. Χρειάζεσαι τέλεια βαθμολογία για XP & coins.
            </p>
          </div>
          {/* Locked rewards */}
          <div className="flex gap-4 opacity-35">
            <div className="flex flex-col items-center gap-2 bg-card rounded-2xl px-6 py-4 border border-border">
              <Lock className="w-6 h-6 text-muted-foreground" />
              <span className="text-2xl font-extrabold text-foreground">+{mission.xp}</span>
              <span className="text-xs text-muted-foreground">XP</span>
            </div>
            <div className="flex flex-col items-center gap-2 bg-card rounded-2xl px-6 py-4 border border-border">
              <Lock className="w-6 h-6 text-muted-foreground" />
              <span className="text-2xl font-extrabold text-foreground">+{mission.coins}</span>
              <span className="text-xs text-muted-foreground">Coins</span>
            </div>
          </div>
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <button type="button" onClick={retryFromStart}
              className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-extrabold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-all">
              <RefreshCw className="w-4 h-4" /> Δοκίμασε ξανά
            </button>
            <button type="button" onClick={onClose}
              className="w-full py-3 rounded-xl border border-border text-muted-foreground font-bold text-sm hover:text-foreground transition-colors">
              Κλείσιμο
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── MissionRow ───────────────────────────────────────────────────────────────

function MissionRow({ mission, onClick }: { mission: Mission; onClick: () => void }) {
  const cfg = TYPE_CFG[mission.type];
  return (
    <button type="button" onClick={onClick}
      className="w-full flex items-center gap-3 bg-card/60 rounded-xl px-4 py-3 border border-border text-left hover:bg-card transition-colors">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
        mission.completed ? "bg-emerald-500/20" : "bg-muted"
      }`}>
        {mission.completed
          ? <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          : <cfg.Icon className="w-5 h-5" style={{ color: cfg.color }} />
        }
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-bold truncate ${mission.completed ? "text-muted-foreground line-through" : "text-foreground"}`}>
          {mission.title}
        </p>
        <p className="text-xs text-muted-foreground">
          {mission.duration} · +{mission.xp} XP · +{mission.coins} coins · {mission.questions.length} ερωτήσεις
        </p>
      </div>
      <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
    </button>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AcademyPage() {
  const [islands, setIslands] = useState(ISLANDS);
  const [selectedIsland, setSelectedIsland] = useState<Island | null>(null);
  const [activeMission, setActiveMission] = useState<Mission | null>(null);

  const island1 = islands[0];
  const completedCount = island1.missions.filter((m) => m.completed).length;
  const totalCount = island1.missions.length;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  function handleComplete(mission: Mission, perfect: boolean) {
    setActiveMission(null);
    // Mark completed regardless of score
    const updater = (m: Mission) => m.id === mission.id ? { ...m, completed: true } : m;
    setIslands((prev) => prev.map((isl) => ({ ...isl, missions: isl.missions.map(updater) })));
    setSelectedIsland((prev) => prev ? { ...prev, missions: prev.missions.map(updater) } : null);
    // If perfect, we could update coin balance here — using mock for now
    void perfect; // perfect flag used inside MissionModal for result screen
  }

  return (
    <div className="py-4 flex flex-col gap-5 animate-fade-up">
      <div>
        <h2 className="text-2xl font-black text-foreground mb-0.5">Academy</h2>
        <p className="text-sm font-semibold" style={{ color: "#5A7A7A" }}>Financial Journey Map</p>
      </div>

      {/* Video placeholder */}
      <div className="video-slot">
        <div className="video-play">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
        </div>
        <p className="relative z-10 text-sm font-bold text-foreground/70 text-center px-4">Βίντεο: Εισαγωγή στην Αποταμίευση</p>
        <p className="relative z-10 text-xs font-semibold" style={{ color: "#00DEFA" }}>2 λεπτά · +100 XP</p>
      </div>

      {/* Island 1 progress */}
      <div className="rounded-2xl p-4 flex items-center gap-4"
        style={{ background: "var(--card)", border: "1px solid rgba(245,200,66,0.35)", boxShadow: "0 4px 20px rgba(245,200,66,0.1)" }}>
        <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
          style={{ background: "linear-gradient(135deg, #002E39 0%, #005F6B 100%)", border: "1px solid rgba(0,180,216,0.2)" }}>
          <Trophy className="w-6 h-6" style={{ color: "#F5C842" }} />
        </div>
        <div className="flex-1">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-bold text-foreground">Πρόοδος Νησιού 1</span>
            <span className="text-sm font-black" style={{ color: "#F5C842" }}>{completedCount}/{totalCount}</span>
          </div>
          <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
            <div className="h-full rounded-full transition-all duration-700"
              style={{ width: `${progressPct}%`, background: "linear-gradient(90deg, #F5C842, #10B981)" }} />
          </div>
        </div>
      </div>

      {/* Island map */}
      <div className="flex flex-col gap-3">
        {islands.map((island) => (
          <button key={island.id} type="button"
            onClick={() => !island.locked && setSelectedIsland(island)}
            disabled={island.locked}
            className="press w-full rounded-2xl p-4 text-left transition-all duration-200"
            style={island.locked
              ? { background: "rgba(0,46,57,0.05)", border: "1px solid rgba(0,46,57,0.1)", opacity: 0.45, cursor: "not-allowed" }
              : { background: `linear-gradient(135deg, ${island.color}10 0%, ${island.color}1A 100%)`, border: `1px solid ${island.color}30`, boxShadow: `0 4px 20px ${island.color}18` }
            }
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                style={island.locked
                  ? { background: "var(--muted)" }
                  : { background: `${island.color}22`, border: `1px solid ${island.color}44` }
                }>
                {island.locked
                  ? <Lock className="w-5 h-5 text-muted-foreground" />
                  : <island.Icon className="w-6 h-6" style={{ color: island.color }} />
                }
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-muted-foreground">Νησί {island.id}</span>
                  {!island.locked && (
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">
                      Ξεκλείδωτο
                    </span>
                  )}
                </div>
                <p className="text-base font-extrabold text-foreground">{island.name}</p>
                {island.locked && island.unlockRequirement && (
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                    <Lock className="w-2.5 h-2.5" /> {island.unlockRequirement}
                  </p>
                )}
                {!island.locked && (
                  <div className="flex items-center gap-1 mt-1">
                    {island.missions.map((m) => (
                      <div key={m.id} className={`w-2 h-2 rounded-full ${m.completed ? "bg-emerald-400" : "bg-muted"}`} />
                    ))}
                  </div>
                )}
              </div>
              {!island.locked && <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />}
            </div>
          </button>
        ))}
      </div>

      {/* Island missions panel */}
      {selectedIsland && !activeMission && (
        <div className="fixed inset-0 z-30 flex flex-col bg-background animate-fade-in">
          <div className="flex items-center justify-between px-5 pt-6 pb-4 border-b border-border">
            <div>
              <span className="text-xs text-muted-foreground font-semibold">Νησί {selectedIsland.id}</span>
              <h3 className="text-xl font-extrabold text-foreground flex items-center gap-2">
                <selectedIsland.Icon className="w-5 h-5" style={{ color: selectedIsland.color }} />
                {selectedIsland.name}
              </h3>
            </div>
            <button type="button" aria-label="Κλείσιμο" onClick={() => setSelectedIsland(null)}
              className="text-muted-foreground hover:text-foreground transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-3">
            <div className="flex items-center gap-2 mb-1">
              <Star className="w-4 h-4 text-[#F59E0B]" />
              <span className="text-sm text-muted-foreground font-semibold">
                {selectedIsland.missions.filter((m) => m.completed).length}/{selectedIsland.missions.length} missions ολοκληρωμένα
              </span>
            </div>
            {selectedIsland.missions.map((mission) => (
              <MissionRow key={mission.id} mission={mission} onClick={() => setActiveMission(mission)} />
            ))}
          </div>
        </div>
      )}

      {/* Mission modal */}
      {activeMission && (
        <MissionModal
          mission={activeMission}
          onClose={() => setActiveMission(null)}
          onComplete={handleComplete}
        />
      )}
    </div>
  );
}
