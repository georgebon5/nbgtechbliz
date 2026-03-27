"use client";

import React, { useState } from "react";
import { Lock, Star, Zap, CheckCircle2, X, ChevronRight, Trophy, PiggyBank, BarChart2, ShoppingCart, Heart, TrendingUp, BookOpen, Target, HelpCircle, Crown, GraduationCap } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

type MissionType = "story" | "quiz" | "action" | "boss_quiz";

interface Mission {
  id: string;
  title: string;
  type: MissionType;
  duration: string;
  xp: number;
  coins: number;
  completed: boolean;
  content: string;
  quiz?: { question: string; options: string[]; correct: number };
}

interface Island {
  id: number;
  name: string;
  Icon: React.ElementType;
  color: string;
  bgGradient: string;
  locked: boolean;
  missions: Mission[];
  unlockRequirement?: string;
}

const ISLANDS: Island[] = [
  {
    id: 1,
    name: "Αποταμίευση",
    Icon: PiggyBank,
    color: "#06D6A0",
    bgGradient: "from-emerald-500/20 to-teal-600/10",
    locked: false,
    missions: [
      {
        id: "1_1",
        title: "Τι είναι η αποταμίευση;",
        type: "story",
        duration: "2 λεπτά",
        xp: 100,
        coins: 20,
        completed: true,
        content:
          "Η αποταμίευση σημαίνει να κρατάς ένα μέρος των χρημάτων σου για το μέλλον αντί να τα ξοδεύεις όλα τώρα. Σκέψου ότι κάθε €1 που αποταμιεύεις σήμερα, μπορεί να γίνει κάτι μεγάλο αύριο!",
        quiz: {
          question: "Ποιος είναι ο καλύτερος λόγος για να αποταμιεύεις;",
          options: [
            "Για να μην ξοδεύεις ποτέ",
            "Για να έχεις χρήματα για σημαντικά πράγματα στο μέλλον",
            "Για να εντυπωσιάσεις τους φίλους σου",
            "Δεν υπάρχει λόγος",
          ],
          correct: 1,
        },
      },
      {
        id: "1_2",
        title: "Ο Σόλων και το πρώτο κουμπαρά",
        type: "story",
        duration: "3 λεπτά",
        xp: 100,
        coins: 20,
        completed: false,
        content:
          "Ο Σόλων ήταν ένας σοφός Αθηναίος που είπε: «Γνῶθι σαυτόν» — Γνώρισε τον εαυτό σου. Στα οικονομικά αυτό σημαίνει: μάθε τι πραγματικά χρειάζεσαι και τι απλά θέλεις. Ο Σόλων έβαζε κάθε εβδομάδα λίγα νομίσματα σε ένα κουμπαρά. Σύντομα είχε αρκετά για ένα μεγάλο ταξίδι!",
        quiz: {
          question: "Τι σημαίνει «Γνῶθι σαυτόν» στα οικονομικά;",
          options: [
            "Να ξέρεις πόσα χρήματα έχεις",
            "Να γνωρίζεις τη διαφορά ανάμεσα σε ανάγκες και επιθυμίες",
            "Να μελετάς ιστορία",
            "Να σπας τον κουμπαρά σου",
          ],
          correct: 1,
        },
      },
      {
        id: "1_3",
        title: "Quiz: Αποταμίευση",
        type: "quiz",
        duration: "5 λεπτά",
        xp: 150,
        coins: 30,
        completed: false,
        content:
          "Είσαι έτοιμος να δοκιμάσεις τις γνώσεις σου για την αποταμίευση; Απάντησε σωστά και κέρδισε XP!",
        quiz: {
          question: "Αν κερδίζεις €20 την εβδομάδα και αποταμιεύεις το 20%, πόσα αποταμιεύεις;",
          options: ["€2", "€4", "€5", "€10"],
          correct: 1,
        },
      },
      {
        id: "1_4",
        title: "Πράξη: Βάλε €2 στο Save bucket",
        type: "action",
        duration: "1 λεπτό",
        xp: 75,
        coins: 25,
        completed: false,
        content:
          "Ώρα για πράξη! Πήγαινε στην Αρχική σελίδα και μέταφερε €2 στο bucket 'Αποταμιεύω'. Αυτή είναι η πρώτη σου πραγματική αποταμίευση!",
        quiz: {
          question: "Γιατί είναι σημαντικό να βάζεις χρήματα στο Save bucket τακτικά;",
          options: [
            "Για να φαίνεται γεμάτο",
            "Για να χτίζεις συνήθεια αποταμίευσης",
            "Δεν είναι σημαντικό",
            "Για να τα ξοδέψεις μετά",
          ],
          correct: 1,
        },
      },
      {
        id: "1_5",
        title: "Boss Quiz: Ξεκλείδωσε το νησί 2!",
        type: "boss_quiz",
        duration: "8 λεπτά",
        xp: 200,
        coins: 50,
        completed: false,
        content:
          "Το τελικό τεστ! Χρειάζεσαι 8/10 σωστές απαντήσεις για να ξεκλειδώσεις το νησί του Προϋπολογισμού. Έχεις μάθει πολλά — είσαι έτοιμος!",
        quiz: {
          question: "Ποια είναι η καλύτερη στρατηγική για αποταμίευση;",
          options: [
            "Αποταμιεύω ό,τι περισσεύει στο τέλος του μήνα",
            "Αποταμιεύω πρώτα, μετά ξοδεύω τα υπόλοιπα",
            "Δεν αποταμιεύω ποτέ",
            "Αποταμιεύω μόνο όταν έχω πολλά χρήματα",
          ],
          correct: 1,
        },
      },
    ],
  },
  {
    id: 2,
    name: "Προϋπολογισμός",
    Icon: BarChart2,
    color: "#818CF8",
    bgGradient: "from-violet-500/20 to-purple-600/10",
    locked: true,
    unlockRequirement: "Ολοκλήρωσε το νησί 1",
    missions: [],
  },
  {
    id: 3,
    name: "Έξυπνες Αγορές",
    Icon: ShoppingCart,
    color: "#F59E0B",
    bgGradient: "from-amber-500/20 to-orange-600/10",
    locked: true,
    unlockRequirement: "Ολοκλήρωσε το νησί 2",
    missions: [],
  },
  {
    id: 4,
    name: "Δωρεά & Κοινωνία",
    Icon: Heart,
    color: "#34D399",
    bgGradient: "from-green-500/20 to-emerald-600/10",
    locked: true,
    unlockRequirement: "Ολοκλήρωσε το νησί 2",
    missions: [],
  },
  {
    id: 5,
    name: "Επένδυση",
    Icon: TrendingUp,
    color: "#00B4D8",
    bgGradient: "from-sky-500/20 to-blue-600/10",
    locked: true,
    unlockRequirement: "Level 5+",
    missions: [],
  },
  {
    id: 6,
    name: "Expert",
    Icon: Trophy,
    color: "#F59E0B",
    bgGradient: "from-yellow-500/20 to-amber-600/10",
    locked: true,
    unlockRequirement: "Ολοκλήρωσε νησιά 3, 4 & 5",
    missions: [],
  },
];

// ─── Mission type config ───────────────────────────────────────────────────────

const TYPE_CFG: Record<MissionType, { Icon: React.ElementType; label: string; color: string }> = {
  story:     { Icon: BookOpen,     label: "Ιστορία",  color: "#818CF8" },
  quiz:      { Icon: HelpCircle,   label: "Quiz",     color: "#F59E0B" },
  action:    { Icon: Target,       label: "Πράξη",    color: "#06D6A0" },
  boss_quiz: { Icon: Crown,        label: "Boss Quiz", color: "#F59E0B" },
};

// ─── Components ───────────────────────────────────────────────────────────────

function XPPopup({ xp, coins, onDone }: { xp: number; coins: number; onDone: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 animate-fade-in">
      <div className="flex flex-col items-center gap-4 animate-scale-in">
        <div className="w-20 h-20 rounded-full bg-[#F59E0B]/20 border border-[#F59E0B]/40 flex items-center justify-center">
          <Trophy className="w-10 h-10 text-[#F59E0B]" />
        </div>
        <div className="bg-card rounded-2xl p-6 text-center shadow-2xl border border-border max-w-xs w-full">
          <h3 className="text-2xl font-extrabold text-white mb-1">Mission Complete!</h3>
          <p className="text-muted-foreground text-sm mb-5">Συγχαρητήρια! Κέρδισες:</p>
          <div className="flex justify-center gap-6 mb-6">
            <div className="flex flex-col items-center gap-1">
              <div className="w-12 h-12 rounded-full bg-[#818CF8]/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-[#818CF8]" />
              </div>
              <span className="text-2xl font-extrabold text-white">+{xp}</span>
              <span className="text-xs text-muted-foreground">XP</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="w-12 h-12 rounded-full bg-[#F59E0B]/20 flex items-center justify-center">
                <Star className="w-6 h-6 text-[#F59E0B]" />
              </div>
              <span className="text-2xl font-extrabold text-white">+{coins}</span>
              <span className="text-xs text-muted-foreground">Coins</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onDone}
            className="w-full bg-[#F59E0B] text-[#1E3A8A] font-extrabold py-3 rounded-xl text-sm"
          >
            Συνέχεια
          </button>
        </div>
      </div>
    </div>
  );
}

function MissionModal({
  mission,
  onClose,
  onComplete,
}: {
  mission: Mission;
  onClose: () => void;
  onComplete: (m: Mission) => void;
}) {
  const [phase, setPhase] = useState<"lesson" | "quiz" | "result">("lesson");
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);

  const isCorrect = selected === mission.quiz?.correct;
  const cfg = TYPE_CFG[mission.type];

  function handleAnswer(idx: number) {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
  }

  function handleFinish() {
    onComplete(mission);
  }

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-[#0B1A3E] animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-6 pb-4 border-b border-border">
        <div>
          <span className="text-xs text-muted-foreground font-semibold flex items-center gap-1">
            <cfg.Icon className="w-3.5 h-3.5" style={{ color: cfg.color }} />
            {cfg.label}
          </span>
          <h3 className="text-base font-extrabold text-white">{mission.title}</h3>
        </div>
        <button type="button" aria-label="Κλείσιμο" onClick={onClose} className="text-muted-foreground hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-5">
        {/* Character icon + content */}
        {phase === "lesson" && (
          <>
            <div className="flex justify-center">
              <div className="w-20 h-20 rounded-full bg-card border border-border flex items-center justify-center"
                style={{ backgroundColor: `${cfg.color}15`, borderColor: `${cfg.color}30` }}>
                <cfg.Icon className="w-9 h-9" style={{ color: cfg.color }} />
              </div>
            </div>
            <div className="bg-card rounded-2xl p-5 border border-border">
              <p className="text-white/90 leading-relaxed text-sm">{mission.content}</p>
            </div>
            <div className="flex items-center gap-3 bg-card rounded-xl px-4 py-3 border border-border">
              <Zap className="w-4 h-4 text-[#818CF8]" />
              <span className="text-xs text-muted-foreground">Ανταμοιβή:</span>
              <span className="text-sm font-bold text-white">+{mission.xp} XP</span>
              <span className="text-sm font-bold text-[#F59E0B]">+{mission.coins} coins</span>
            </div>
            <button
              type="button"
              onClick={() => setPhase("quiz")}
              className="w-full bg-[#1E3A8A] text-white font-extrabold py-4 rounded-xl flex items-center justify-center gap-2"
            >
              Συνέχεια στο Quiz <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Quiz phase */}
        {phase === "quiz" && mission.quiz && (
          <>
            <div className="bg-card rounded-2xl p-5 border border-border">
              <p className="text-xs text-[#F59E0B] font-bold mb-2">ΕΡΩΤΗΣΗ</p>
              <p className="text-white font-bold text-base leading-snug">{mission.quiz.question}</p>
            </div>
            <div className="flex flex-col gap-3">
              {mission.quiz.options.map((opt, idx) => {
                let style = "bg-card border border-border text-white";
                if (answered) {
                  if (idx === mission.quiz!.correct) style = "bg-emerald-500/20 border border-emerald-500 text-white";
                  else if (idx === selected) style = "bg-red-500/20 border border-red-500 text-white";
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAnswer(idx)}
                    className={`w-full rounded-xl px-4 py-4 text-sm font-semibold text-left transition-all ${style}`}
                  >
                    <span className="mr-2 font-bold text-muted-foreground">{String.fromCharCode(65 + idx)}.</span>
                    {opt}
                  </button>
                );
              })}
            </div>
            {answered && (
              <div className={`rounded-xl px-4 py-3 border ${isCorrect ? "bg-emerald-500/10 border-emerald-500" : "bg-red-500/10 border-red-500"}`}>
                <p className={`text-sm font-bold ${isCorrect ? "text-emerald-400" : "text-red-400"}`}>
                  {isCorrect ? "Σωστά! Μπράβο!" : "Λάθος. Η σωστή απάντηση είναι η " + String.fromCharCode(65 + mission.quiz!.correct) + "."}
                </p>
              </div>
            )}
            {answered && (
              <button
                type="button"
                onClick={handleFinish}
                className="w-full bg-[#F59E0B] text-[#1E3A8A] font-extrabold py-4 rounded-xl"
              >
                Ολοκλήρωσε Mission
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function MissionRow({ mission, onClick }: { mission: Mission; onClick: () => void }) {
  const cfg = TYPE_CFG[mission.type];

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center gap-3 bg-card/60 rounded-xl px-4 py-3 border border-border text-left hover:bg-card transition-colors"
    >
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
          mission.completed ? "bg-emerald-500/20" : "bg-[#1E3A8A]"
        }`}
      >
        {mission.completed
          ? <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          : <cfg.Icon className="w-5 h-5" style={{ color: cfg.color }} />
        }
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-bold truncate ${mission.completed ? "text-muted-foreground line-through" : "text-white"}`}>
          {mission.title}
        </p>
        <p className="text-xs text-muted-foreground">{mission.duration} · +{mission.xp} XP · +{mission.coins} coins</p>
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
  const [reward, setReward] = useState<{ xp: number; coins: number } | null>(null);

  const totalMissions = ISLANDS[0].missions.length;
  const completedMissions = islands[0].missions.filter((m) => m.completed).length;
  const progressPct = Math.round((completedMissions / totalMissions) * 100);

  function handleComplete(mission: Mission) {
    setActiveMission(null);
    setReward({ xp: mission.xp, coins: mission.coins });
    setIslands((prev) =>
      prev.map((isl) => ({
        ...isl,
        missions: isl.missions.map((m) =>
          m.id === mission.id ? { ...m, completed: true } : m
        ),
      }))
    );
    if (selectedIsland) {
      setSelectedIsland((prev) =>
        prev
          ? {
              ...prev,
              missions: prev.missions.map((m) =>
                m.id === mission.id ? { ...m, completed: true } : m
              ),
            }
          : null
      );
    }
  }

  return (
    <div className="py-4 flex flex-col gap-5 animate-fade-up">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-white mb-0.5">Academy</h2>
        <p className="text-sm font-semibold" style={{ color: "#5C6B8A" }}>Financial Journey Map</p>
      </div>

      {/* Video placeholder — swap src with real video when ready */}
      <div className="video-slot">
        <div className="video-play">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
        </div>
        <p className="relative z-10 text-sm font-bold text-white/80 text-center px-4">
          Βίντεο: Εισαγωγή στην Αποταμίευση
        </p>
        <p className="relative z-10 text-xs font-semibold" style={{ color: "#00B4D8" }}>2 λεπτά · +100 XP</p>
      </div>

      {/* Overall progress */}
      <div className="rounded-2xl p-4 flex items-center gap-4"
        style={{ background: "#0F1629", border: "1px solid rgba(245,200,66,0.2)", boxShadow: "0 4px 20px rgba(245,200,66,0.08)" }}>
        <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
          style={{ background: "linear-gradient(135deg, #003087, #1E4FC2)" }}>
          <Trophy className="w-6 h-6" style={{ color: "#F5C842" }} />
        </div>
        <div className="flex-1">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-bold text-white">Πρόοδος Νησιού 1</span>
            <span className="text-sm font-black" style={{ color: "#F5C842" }}>{completedMissions}/{totalMissions}</span>
          </div>
          <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
            <div className="h-full rounded-full transition-all duration-700"
              style={{ width: `${progressPct}%`, background: "linear-gradient(90deg, #F5C842, #10B981)" }} />
          </div>
        </div>
      </div>

      {/* Island Map */}
      <div className="flex flex-col gap-3">
        {islands.map((island) => (
          <button
            type="button"
            key={island.id}
            onClick={() => !island.locked && setSelectedIsland(island)}
            disabled={island.locked}
            className="press w-full rounded-2xl p-4 text-left transition-all duration-200"
            style={island.locked
              ? { background: "rgba(15,22,41,0.4)", border: "1px solid rgba(255,255,255,0.05)", opacity: 0.45, cursor: "not-allowed" }
              : { background: `linear-gradient(135deg, ${island.color}10 0%, ${island.color}1A 100%)`, border: `1px solid ${island.color}30`, boxShadow: `0 4px 20px ${island.color}18` }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                style={island.locked
                  ? { background: "#1E3A8A" }
                  : { background: `${island.color}22`, border: `1px solid ${island.color}44` }
                }
              >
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
                <p className="text-base font-extrabold text-white">{island.name}</p>
                {island.locked && island.unlockRequirement && (
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Lock className="w-2.5 h-2.5" /> {island.unlockRequirement}
                  </p>
                )}
                {!island.locked && (
                  <div className="flex items-center gap-1 mt-1">
                    {island.missions.map((m) => (
                      <div
                        key={m.id}
                        className={`w-2 h-2 rounded-full ${m.completed ? "bg-emerald-400" : "bg-muted"}`}
                      />
                    ))}
                  </div>
                )}
              </div>
              {!island.locked && (
                <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Island missions panel */}
      {selectedIsland && !activeMission && (
        <div className="fixed inset-0 z-30 flex flex-col bg-[#0B1A3E] animate-fade-in">
          <div className="flex items-center justify-between px-5 pt-6 pb-4 border-b border-border">
            <div>
              <span className="text-xs text-muted-foreground font-semibold">Νησί {selectedIsland.id}</span>
              <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                <selectedIsland.Icon className="w-5 h-5" style={{ color: selectedIsland.color }} />
                {selectedIsland.name}
              </h3>
            </div>
            <button type="button" aria-label="Κλείσιμο" onClick={() => setSelectedIsland(null)} className="text-muted-foreground hover:text-white">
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
              <MissionRow
                key={mission.id}
                mission={mission}
                onClick={() => setActiveMission(mission)}
              />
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

      {/* XP reward popup */}
      {reward && (
        <XPPopup
          xp={reward.xp}
          coins={reward.coins}
          onDone={() => setReward(null)}
        />
      )}
    </div>
  );
}
