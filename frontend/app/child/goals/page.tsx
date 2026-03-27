"use client";

import React, { useState, useEffect } from "react";
import {
  Plus, Users, Heart, Trophy, Flame, Target,
  Gamepad2, Bike, Plane, Globe, Star, Gift,
  X, ShoppingBag, Music, BookOpen, Zap, Camera,
} from "lucide-react";

// ─── Icon registry ────────────────────────────────────────────────────────────

const ICONS: Record<string, React.ElementType> = {
  gamepad: Gamepad2, bike: Bike, plane: Plane, star: Star,
  gift: Gift, trophy: Trophy, heart: Heart, bag: ShoppingBag,
  music: Music, book: BookOpen, zap: Zap, camera: Camera,
  globe: Globe, target: Target,
};

const ICON_LIST = [
  { id: "gamepad", Icon: Gamepad2, label: "Gaming" },
  { id: "bike",    Icon: Bike,     label: "Άθλημα" },
  { id: "plane",   Icon: Plane,    label: "Ταξίδι" },
  { id: "star",    Icon: Star,     label: "Αστέρι" },
  { id: "gift",    Icon: Gift,     label: "Δώρο" },
  { id: "trophy",  Icon: Trophy,   label: "Βραβείο" },
  { id: "bag",     Icon: ShoppingBag, label: "Shopping" },
  { id: "music",   Icon: Music,    label: "Μουσική" },
  { id: "book",    Icon: BookOpen, label: "Σπουδές" },
  { id: "zap",     Icon: Zap,      label: "Tech" },
  { id: "camera",  Icon: Camera,   label: "Φωτογραφία" },
  { id: "globe",   Icon: Globe,    label: "Κόσμος" },
];

const COLOR_OPTIONS = [
  "#818CF8", "#06D6A0", "#00DEFA", "#F59E0B",
  "#FF6B6B", "#A78BFA", "#10B981", "#F472B6",
];

// ─── Types ────────────────────────────────────────────────────────────────────

interface Goal {
  id: number;
  iconId: string;
  title: string;
  target: number;
  saved: number;
  deadline: string;
  color: string;
  completed?: boolean;
}

// ─── localStorage helpers ─────────────────────────────────────────────────────

const LS_GOALS = "nextjr_goals_v2";

const DEFAULT_GOALS: Goal[] = [
  { id: 1, iconId: "gamepad", title: "PlayStation 5",     target: 250, saved: 87.5, deadline: "Ιούν 2026", color: "#818CF8" },
  { id: 2, iconId: "bike",    title: "Ποδήλατο",          target: 180, saved: 180,  deadline: "Μαρ 2026",  color: "#06D6A0", completed: true },
  { id: 3, iconId: "plane",   title: "Εκδρομή καλοκαίρι", target: 150, saved: 30,   deadline: "Αυγ 2026",  color: "#00DEFA" },
];

function loadGoals(): Goal[] {
  try {
    const raw = localStorage.getItem(LS_GOALS);
    if (raw) return JSON.parse(raw) as Goal[];
  } catch (_) {}
  return DEFAULT_GOALS;
}

function saveGoals(goals: Goal[]) {
  try { localStorage.setItem(LS_GOALS, JSON.stringify(goals)); } catch (_) {}
}

const MONTHS = ["Ιαν", "Φεβ", "Μαρ", "Απρ", "Μαΐ", "Ιούν", "Ιούλ", "Αυγ", "Σεπ", "Οκτ", "Νοε", "Δεκ"];
const CURRENT_YEAR = 2026;
const YEARS = [CURRENT_YEAR, CURRENT_YEAR + 1, CURRENT_YEAR + 2];

// ─── Add Goal Modal ────────────────────────────────────────────────────────────

function AddGoalModal({
  onClose,
  onAdd,
}: {
  onClose: () => void;
  onAdd: (goal: Omit<Goal, "id" | "saved">) => void;
}) {
  const [title, setTitle]     = useState("");
  const [target, setTarget]   = useState("");
  const [monthIdx, setMonth]  = useState(5); // June
  const [year, setYear]       = useState(CURRENT_YEAR);
  const [iconId, setIconId]   = useState("star");
  const [color, setColor]     = useState(COLOR_OPTIONS[0]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !target || Number(target) <= 0) return;
    onAdd({
      title: title.trim(),
      target: Number(target),
      deadline: `${MONTHS[monthIdx]} ${year}`,
      iconId,
      color,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/50 backdrop-blur-sm"
      onClick={onClose}>
      <div
        className="rounded-t-3xl p-5 max-h-[92vh] overflow-y-auto animate-slide-up"
        style={{ background: "#F0FAFA", borderTop: "1px solid rgba(0,46,57,0.12)" }}
        onClick={e => e.stopPropagation()}
      >
        {/* Handle */}
        <div className="w-10 h-1 rounded-full mx-auto mb-4" style={{ background: "rgba(0,46,57,0.15)" }} />

        <div className="flex items-center justify-between mb-5">
          <p className="text-lg font-extrabold text-[#002E39]">Νέος Στόχος</p>
          <button type="button" onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: "rgba(0,46,57,0.08)" }}>
            <X className="w-4 h-4 text-[#5A7A7A]" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Title */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#5A7A7A] uppercase tracking-wider">Τίτλος στόχου</label>
            <input
              type="text"
              placeholder="π.χ. PlayStation 5"
              value={title}
              onChange={e => setTitle(e.target.value)}
              maxLength={40}
              className="w-full px-4 py-3 rounded-2xl border font-semibold text-sm text-[#002E39] outline-none focus:border-[#006D77] transition-colors"
              style={{ background: "white", borderColor: "rgba(0,46,57,0.15)" }}
            />
          </div>

          {/* Target amount */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#5A7A7A] uppercase tracking-wider">Ποσό στόχου (€)</label>
            <div className="flex items-center gap-2 px-4 py-3 rounded-2xl border"
              style={{ background: "white", borderColor: "rgba(0,46,57,0.15)" }}>
              <span className="text-[#002E39] font-extrabold text-base">€</span>
              <input
                type="number"
                min="1"
                max="10000"
                step="0.5"
                placeholder="0"
                value={target}
                onChange={e => setTarget(e.target.value)}
                className="flex-1 bg-transparent font-bold text-sm text-[#002E39] outline-none"
              />
            </div>
          </div>

          {/* Deadline */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#5A7A7A] uppercase tracking-wider">Προθεσμία</label>
            <div className="flex gap-2">
              <select
                value={monthIdx}
                onChange={e => setMonth(Number(e.target.value))}
                className="flex-1 px-3 py-2.5 rounded-2xl border font-semibold text-sm text-[#002E39] outline-none"
                style={{ background: "white", borderColor: "rgba(0,46,57,0.15)" }}
              >
                {MONTHS.map((m, i) => <option key={i} value={i}>{m}</option>)}
              </select>
              <select
                value={year}
                onChange={e => setYear(Number(e.target.value))}
                className="px-3 py-2.5 rounded-2xl border font-semibold text-sm text-[#002E39] outline-none"
                style={{ background: "white", borderColor: "rgba(0,46,57,0.15)" }}
              >
                {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
          </div>

          {/* Icon picker */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-[#5A7A7A] uppercase tracking-wider">Εικονίδιο</label>
            <div className="grid grid-cols-6 gap-2">
              {ICON_LIST.map(({ id, Icon }) => (
                <button
                  key={id} type="button"
                  onClick={() => setIconId(id)}
                  className="aspect-square rounded-xl flex items-center justify-center transition-all"
                  style={{
                    background: iconId === id ? `${color}25` : "rgba(0,46,57,0.06)",
                    border: iconId === id ? `2px solid ${color}` : "2px solid transparent",
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: iconId === id ? color : "#5A7A7A" }} />
                </button>
              ))}
            </div>
          </div>

          {/* Color picker */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-[#5A7A7A] uppercase tracking-wider">Χρώμα</label>
            <div className="flex gap-2 flex-wrap">
              {COLOR_OPTIONS.map(c => (
                <button
                  key={c} type="button"
                  onClick={() => setColor(c)}
                  className="w-9 h-9 rounded-full transition-transform active:scale-90"
                  style={{
                    background: c,
                    border: color === c ? `3px solid white` : "3px solid transparent",
                    outline: color === c ? `2px solid ${c}` : "none",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Preview */}
          {title && Number(target) > 0 && (
            <div className="rounded-2xl p-3 border flex items-center gap-3"
              style={{ background: `${color}12`, borderColor: `${color}30` }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: `${color}22`, border: `1px solid ${color}44` }}>
                {React.createElement(ICONS[iconId] ?? Star, { className: "w-5 h-5", style: { color } })}
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#002E39]">{title}</p>
                <p className="text-xs text-[#5A7A7A]">€{Number(target).toFixed(2)} · Έως {MONTHS[monthIdx]} {year}</p>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={!title.trim() || !target || Number(target) <= 0}
            className="w-full py-3.5 rounded-2xl font-extrabold text-sm text-white transition-all active:scale-95 disabled:opacity-40"
            style={{ background: "#002E39" }}
          >
            Αποθήκευση Στόχου
          </button>
        </form>
      </div>
    </div>
  );
}

// ─── Goal Card ────────────────────────────────────────────────────────────────

function GoalCard({ goal }: { goal: Goal }) {
  const pct  = Math.min((goal.saved / goal.target) * 100, 100);
  const done = goal.saved >= goal.target;
  const Icon = ICONS[goal.iconId] ?? Star;

  const [showPlan, setShowPlan]   = useState(false);
  const [plan, setPlan]           = useState("");
  const [planLoading, setPlanLoading] = useState(false);

  async function fetchPlan() {
    if (plan) { setShowPlan(v => !v); return; }
    setShowPlan(true);
    setPlanLoading(true);
    try {
      const res = await fetch("/api/goal-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: goal.title,
          target: goal.target,
          saved: goal.saved,
          deadline: goal.deadline,
        }),
      });
      const data = await res.json();
      setPlan(data.plan ?? "");
    } catch (_) {
      setPlan("Αποταμίευσε λίγο κάθε εβδομάδα και θα φτάσεις τον στόχο σου! 💪");
    } finally {
      setPlanLoading(false);
    }
  }

  return (
    <div className={`bg-white rounded-2xl p-4 border flex flex-col gap-3`}
      style={{ borderColor: done ? "rgba(6,214,160,0.4)" : "rgba(0,46,57,0.1)" }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: `${goal.color}20`, border: `1px solid ${goal.color}40` }}>
            <Icon className="w-5 h-5" style={{ color: goal.color }} />
          </div>
          <div>
            <p className="text-sm font-extrabold text-[#002E39]">{goal.title}</p>
            <p className="text-xs text-[#5A7A7A]">Έως {goal.deadline}</p>
          </div>
        </div>
        {done ? (
          <span className="text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1"
            style={{ background: "rgba(6,214,160,0.15)", color: "#059669" }}>
            <Trophy className="w-3 h-3" /> Επιτεύχθηκε!
          </span>
        ) : (
          <button
            type="button"
            onClick={fetchPlan}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95"
            style={{
              background: showPlan ? `${goal.color}15` : "rgba(0,46,57,0.06)",
              color: showPlan ? goal.color : "#5A7A7A",
              border: `1px solid ${showPlan ? goal.color + "40" : "transparent"}`,
            }}
          >
            <span>✨</span> AI Πλάνο
          </button>
        )}
      </div>

      <div>
        <div className="flex justify-between mb-1.5">
          <span className="text-xs text-[#5A7A7A]">€{goal.saved.toFixed(0)} / €{goal.target}</span>
          <span className="text-xs font-bold" style={{ color: goal.color }}>{Math.round(pct)}%</span>
        </div>
        <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(0,46,57,0.08)" }}>
          <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: goal.color }} />
        </div>
      </div>

      {!done && (
        <p className="text-xs text-[#5A7A7A]">
          Απομένουν <span className="font-bold text-[#002E39]">€{(goal.target - goal.saved).toFixed(0)}</span>
        </p>
      )}

      {/* AI Plan panel */}
      {showPlan && !done && (
        <div className="rounded-xl p-3 flex gap-2.5"
          style={{ background: `${goal.color}0D`, border: `1px solid ${goal.color}25` }}>
          {planLoading ? (
            <div className="flex items-center gap-2 w-full">
              <div className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin flex-shrink-0"
                style={{ borderColor: goal.color, borderTopColor: "transparent" }} />
              <span className="text-xs text-[#5A7A7A]">Η Σόφια σκέφτεται...</span>
            </div>
          ) : (
            <>
              <span className="text-base flex-shrink-0 mt-0.5">🤖</span>
              <p className="text-xs text-[#002E39] leading-relaxed font-medium">{plan}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Squad Goal Card ──────────────────────────────────────────────────────────

const MOCK_SQUAD = [
  { id: 1, Icon: Star, title: "Lunapark με παρέα", target: 60, saved: 42,
    members: ["Νίκος", "Γιώτα", "Πέτρος"], myContrib: 14 },
];

function SquadGoalCard({ squad }: { squad: (typeof MOCK_SQUAD)[0] }) {
  const pct = Math.min((squad.saved / squad.target) * 100, 100);
  return (
    <div className="bg-white rounded-2xl p-4 border flex flex-col gap-3"
      style={{ borderColor: "rgba(245,158,11,0.3)" }}>
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)" }}>
          <squad.Icon className="w-5 h-5 text-[#F59E0B]" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-extrabold text-[#002E39]">{squad.title}</p>
          <div className="flex items-center gap-1 mt-0.5">
            <Users className="w-3 h-3 text-[#5A7A7A]" />
            <p className="text-xs text-[#5A7A7A]">{squad.members.join(", ")}</p>
          </div>
        </div>
        <span className="text-xs font-bold px-2 py-0.5 rounded-full"
          style={{ background: "rgba(245,158,11,0.15)", color: "#F59E0B" }}>Squad</span>
      </div>
      <div>
        <div className="flex justify-between mb-1.5">
          <span className="text-xs text-[#5A7A7A]">€{squad.saved} / €{squad.target}</span>
          <span className="text-xs font-bold text-[#F59E0B]">{Math.round(pct)}%</span>
        </div>
        <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(0,46,57,0.08)" }}>
          <div className="h-full rounded-full bg-[#F59E0B] transition-all duration-700" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <p className="text-xs text-[#5A7A7A]">
        Η συνεισφορά σου: <span className="font-bold text-[#002E39]">€{squad.myContrib}</span>
      </p>
    </div>
  );
}

// ─── Give Section ─────────────────────────────────────────────────────────────

const MOCK_GIVE = {
  balance: 5.0, nbgMatch: 5.0,
  ngoList: [
    { id: 1, Icon: Globe, name: "UNICEF Greece",           impact: "1€ = εμβόλιο για 1 παιδί" },
    { id: 2, Icon: Star,  name: "Αρκτούρος",               impact: "2€ = τροφή αρκούδας για 1 μέρα" },
    { id: 3, Icon: Heart, name: "Το Χαμόγελο του Παιδιού", impact: "3€ = γεύμα για 2 παιδιά" },
  ],
};

function GiveSection() {
  const [selected, setSelected] = useState<number | null>(null);
  const [donated, setDonated]   = useState(false);

  if (donated) {
    return (
      <div className="bg-white rounded-2xl p-6 border flex flex-col items-center gap-3 text-center"
        style={{ borderColor: "rgba(129,140,248,0.4)" }}>
        <Heart className="w-12 h-12 text-[#818CF8]" />
        <p className="text-[#002E39] font-extrabold text-lg">Η δωρεά έγινε!</p>
        <p className="text-[#5A7A7A] text-sm">
          Δώρισες <span className="text-[#002E39] font-bold">€{MOCK_GIVE.balance.toFixed(2)}</span> και η NBG πρόσθεσε άλλα{" "}
          <span className="text-emerald-500 font-bold">€{MOCK_GIVE.nbgMatch.toFixed(2)}</span>!
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="bg-white rounded-2xl p-4 border flex items-center gap-4"
        style={{ borderColor: "rgba(129,140,248,0.3)" }}>
        <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: "rgba(129,140,248,0.15)" }}>
          <Heart className="w-6 h-6 text-[#818CF8]" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-extrabold text-[#002E39]">Give Bucket</p>
          <p className="text-2xl font-extrabold text-[#818CF8]">€{MOCK_GIVE.balance.toFixed(2)}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-[#5A7A7A]">NBG ταίριαξε</p>
          <p className="text-sm font-extrabold text-emerald-500">+€{MOCK_GIVE.nbgMatch.toFixed(2)}</p>
        </div>
      </div>

      <p className="text-xs text-[#5A7A7A] px-1">Διάλεξε οργανισμό:</p>
      {MOCK_GIVE.ngoList.map((ngo) => (
        <button key={ngo.id} type="button" onClick={() => setSelected(ngo.id)}
          className="w-full text-left bg-white rounded-2xl p-4 border transition-all"
          style={{
            borderColor: selected === ngo.id ? "#818CF8" : "rgba(0,46,57,0.1)",
            background: selected === ngo.id ? "rgba(129,140,248,0.08)" : "white",
          }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: "rgba(129,140,248,0.15)", border: "1px solid rgba(129,140,248,0.3)" }}>
              <ngo.Icon className="w-5 h-5 text-[#818CF8]" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#002E39]">{ngo.name}</p>
              <p className="text-xs text-[#5A7A7A]">{ngo.impact}</p>
            </div>
            {selected === ngo.id && <span className="ml-auto text-xs font-bold text-[#818CF8]">✓</span>}
          </div>
        </button>
      ))}

      {selected && (
        <button type="button" onClick={() => setDonated(true)}
          className="w-full py-3 rounded-2xl font-extrabold text-sm text-white transition-all active:scale-95"
          style={{ background: "#818CF8" }}>
          Δώρισε €{MOCK_GIVE.balance.toFixed(2)} — NBG θα διπλασιάσει!
        </button>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

type Tab = "goals" | "squad" | "give";

export default function GoalsPage() {
  const [tab, setTab]         = useState<Tab>("goals");
  const [goals, setGoals]     = useState<Goal[]>([]);
  const [showModal, setModal] = useState(false);

  // Load from localStorage on mount
  useEffect(() => { setGoals(loadGoals()); }, []);

  function handleAddGoal(data: Omit<Goal, "id" | "saved">) {
    const newGoal: Goal = {
      ...data,
      id: Date.now(),
      saved: 0,
    };
    const updated = [...goals, newGoal];
    setGoals(updated);
    saveGoals(updated);
  }

  const tabs: { id: Tab; label: string; TabIcon: React.ElementType }[] = [
    { id: "goals", label: "Στόχοι", TabIcon: Target },
    { id: "squad", label: "Squad",  TabIcon: Users },
    { id: "give",  label: "Δωρεά",  TabIcon: Heart },
  ];

  return (
    <div className="py-4 flex flex-col gap-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-[#002E39] mb-0.5">Στόχοι</h2>
          <p className="text-[#5A7A7A] text-sm">Αποταμίευση, Squad & Δωρεά</p>
        </div>
        <button
          type="button"
          onClick={() => setModal(true)}
          className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-90"
          style={{ background: "#002E39" }}
        >
          <Plus className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Tabs — friendlier style: white active pill on light card bg */}
      <div className="flex gap-1.5 rounded-2xl p-1.5 border"
        style={{ background: "rgba(0,46,57,0.05)", borderColor: "rgba(0,46,57,0.1)" }}>
        {tabs.map(t => (
          <button
            key={t.id} type="button"
            onClick={() => setTab(t.id)}
            className="flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
            style={tab === t.id
              ? { background: "white", color: "#002E39", boxShadow: "0 1px 8px rgba(0,46,57,0.12)" }
              : { background: "transparent", color: "#5A7A7A" }}
          >
            <t.TabIcon className="w-3.5 h-3.5" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Goals tab */}
      {tab === "goals" && (
        <div className="flex flex-col gap-3">
          {/* Streak banner — black text */}
          <div className="rounded-2xl px-4 py-3 flex items-center gap-3 border"
            style={{ background: "rgba(245,158,11,0.10)", borderColor: "rgba(245,158,11,0.25)" }}>
            <Flame className="w-5 h-5 text-[#F59E0B] shrink-0" />
            <p className="text-xs font-semibold text-[#162020]">
              5 μέρες streak — Κέρδισες{" "}
              <span className="text-[#F59E0B] font-extrabold">+10 coins</span>{" "}
              <span className="text-[#162020]">στο Save bucket</span>
            </p>
          </div>

          {goals.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 border text-center flex flex-col items-center gap-3"
              style={{ borderColor: "rgba(0,46,57,0.1)" }}>
              <Target className="w-10 h-10 text-[#5A7A7A]" />
              <p className="text-[#002E39] font-extrabold">Δεν έχεις στόχους ακόμα</p>
              <p className="text-[#5A7A7A] text-sm">Πάτα + για να προσθέσεις τον πρώτο σου στόχο!</p>
            </div>
          ) : (
            goals.map(g => <GoalCard key={g.id} goal={g} />)
          )}
        </div>
      )}

      {/* Squad tab */}
      {tab === "squad" && (
        <div className="flex flex-col gap-3">
          {MOCK_SQUAD.map(s => <SquadGoalCard key={s.id} squad={s} />)}
          <button type="button"
            className="w-full py-3 rounded-2xl border border-dashed text-sm font-bold transition-all flex items-center justify-center gap-2"
            style={{ borderColor: "rgba(0,46,57,0.2)", color: "#5A7A7A" }}>
            <Plus className="w-4 h-4" /> Νέο Squad Goal
          </button>
        </div>
      )}

      {/* Give tab */}
      {tab === "give" && <GiveSection />}

      {/* Add goal modal */}
      {showModal && (
        <AddGoalModal onClose={() => setModal(false)} onAdd={handleAddGoal} />
      )}
    </div>
  );
}
