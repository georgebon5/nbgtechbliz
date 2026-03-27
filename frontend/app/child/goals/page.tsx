"use client";

import React, { useState } from "react";
import { Plus, Users, Heart, Trophy, Flame, Target, Gamepad2, Bike, Plane, Globe, Star, Gift } from "lucide-react";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_GOALS = [
  { id: 1, Icon: Gamepad2, title: "PlayStation 5",      target: 250, saved: 87.5, deadline: "Ιούν 2026", color: "#818CF8" },
  { id: 2, Icon: Bike,     title: "Ποδήλατο",           target: 180, saved: 180,  deadline: "Μαρ 2026",  color: "#06D6A0", completed: true },
  { id: 3, Icon: Plane,    title: "Εκδρομή καλοκαίρι",  target: 150, saved: 30,   deadline: "Αυγ 2026",  color: "#00DEFA" },
];

const MOCK_SQUAD = [
  {
    id: 1, Icon: Star, title: "Lunapark με παρέα",
    target: 60, saved: 42,
    members: ["Νίκος", "Γιώτα", "Πέτρος"],
    myContrib: 14,
  },
];

const MOCK_GIVE = {
  balance: 5.0,
  nbgMatch: 5.0,
  ngoList: [
    { id: 1, Icon: Globe, name: "UNICEF Greece",           impact: "1€ = εμβόλιο για 1 παιδί" },
    { id: 2, Icon: Star,  name: "Αρκτούρος",               impact: "2€ = τροφή αρκούδας για 1 μέρα" },
    { id: 3, Icon: Heart, name: "Το Χαμόγελο του Παιδιού", impact: "3€ = γεύμα για 2 παιδιά" },
  ],
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function GoalCard({ goal }: { goal: (typeof MOCK_GOALS)[0] & { completed?: boolean } }) {
  const pct = Math.min((goal.saved / goal.target) * 100, 100);
  const done = goal.saved >= goal.target;

  return (
    <div className={`bg-card rounded-2xl p-4 border flex flex-col gap-3 ${done ? "border-emerald-500/40" : "border-border"}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${goal.color}22`, border: `1px solid ${goal.color}44` }}>
            <goal.Icon className="w-5 h-5" style={{ color: goal.color }} />
          </div>
          <div>
            <p className="text-sm font-extrabold text-white">{goal.title}</p>
            <p className="text-xs text-muted-foreground">Έως {goal.deadline}</p>
          </div>
        </div>
        {done && (
          <span className="text-xs font-bold bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full flex items-center gap-1">
            <Trophy className="w-3 h-3" /> Επιτεύχθηκε!
          </span>
        )}
      </div>
      <div>
        <div className="flex justify-between mb-1.5">
          <span className="text-xs text-muted-foreground">€{goal.saved.toFixed(0)} / €{goal.target}</span>
          <span className="text-xs font-bold" style={{ color: goal.color }}>{Math.round(pct)}%</span>
        </div>
        <div className="h-2.5 bg-muted rounded-full overflow-hidden">
          <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, backgroundColor: goal.color }} />
        </div>
      </div>
      {!done && (
        <p className="text-xs text-muted-foreground">
          Απομένουν <span className="text-white font-bold">€{(goal.target - goal.saved).toFixed(0)}</span>
        </p>
      )}
    </div>
  );
}

function SquadGoalCard({ squad }: { squad: (typeof MOCK_SQUAD)[0] }) {
  const pct = Math.min((squad.saved / squad.target) * 100, 100);
  return (
    <div className="bg-card rounded-2xl p-4 border border-[#F59E0B]/30 flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl bg-[#F59E0B]/20 border border-[#F59E0B]/30 flex items-center justify-center">
          <squad.Icon className="w-5 h-5 text-[#F59E0B]" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-extrabold text-white">{squad.title}</p>
          <div className="flex items-center gap-1 mt-0.5">
            <Users className="w-3 h-3 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">{squad.members.join(", ")}</p>
          </div>
        </div>
        <span className="text-xs font-bold text-[#F59E0B] bg-[#F59E0B]/10 px-2 py-0.5 rounded-full">Squad</span>
      </div>
      <div>
        <div className="flex justify-between mb-1.5">
          <span className="text-xs text-muted-foreground">€{squad.saved} / €{squad.target}</span>
          <span className="text-xs font-bold text-[#F59E0B]">{Math.round(pct)}%</span>
        </div>
        <div className="h-2.5 bg-muted rounded-full overflow-hidden">
          <div className="h-full rounded-full bg-[#F59E0B] transition-all duration-700" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        Η συνεισφορά σου: <span className="text-white font-bold">€{squad.myContrib}</span>
      </p>
    </div>
  );
}

function GiveSection() {
  const [selected, setSelected] = useState<number | null>(null);
  const [donated, setDonated] = useState(false);

  if (donated) {
    return (
      <div className="bg-[#818CF8]/10 border border-[#818CF8]/40 rounded-2xl p-6 flex flex-col items-center gap-3 text-center">
        <Heart className="w-12 h-12 text-[#818CF8]" />
        <p className="text-white font-extrabold text-lg">Η δωρεά έγινε!</p>
        <p className="text-muted-foreground text-sm">
          Δώρισες <span className="text-white font-bold">€{MOCK_GIVE.balance.toFixed(2)}</span> και η NBG πρόσθεσε άλλα{" "}
          <span className="text-emerald-400 font-bold">€{MOCK_GIVE.nbgMatch.toFixed(2)}</span>!
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="bg-card rounded-2xl p-4 border border-[#818CF8]/30 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-[#818CF8]/20 flex items-center justify-center shrink-0">
          <Heart className="w-6 h-6 text-[#818CF8]" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-extrabold text-white">Give Bucket</p>
          <p className="text-2xl font-extrabold text-[#818CF8]">€{MOCK_GIVE.balance.toFixed(2)}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-muted-foreground">NBG ταίριαξε</p>
          <p className="text-sm font-extrabold text-emerald-400">+€{MOCK_GIVE.nbgMatch.toFixed(2)}</p>
        </div>
      </div>
      <p className="text-xs text-muted-foreground px-1">Διάλεξε οργανισμό:</p>
      {MOCK_GIVE.ngoList.map((ngo) => (
        <button
          key={ngo.id} type="button"
          onClick={() => setSelected(ngo.id)}
          className={`w-full text-left bg-card rounded-2xl p-4 border transition-all ${
            selected === ngo.id ? "border-[#818CF8] bg-[#818CF8]/10" : "border-border hover:border-[#818CF8]/50"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#818CF8]/20 border border-[#818CF8]/30 flex items-center justify-center shrink-0">
              <ngo.Icon className="w-5 h-5 text-[#818CF8]" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">{ngo.name}</p>
              <p className="text-xs text-muted-foreground">{ngo.impact}</p>
            </div>
            {selected === ngo.id && <span className="ml-auto text-xs font-bold text-[#818CF8]">✓</span>}
          </div>
        </button>
      ))}
      {selected && (
        <button
          type="button"
          onClick={() => setDonated(true)}
          className="w-full py-3 rounded-2xl bg-[#818CF8] text-white font-extrabold text-sm hover:bg-[#6d58f0] transition-colors"
        >
          Δωρισέ €{MOCK_GIVE.balance.toFixed(2)} — NBG θα διπλασιάσει!
        </button>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

type Tab = "goals" | "squad" | "give";

export default function GoalsPage() {
  const [tab, setTab] = useState<Tab>("goals");

  const tabs: { id: Tab; label: string; TabIcon: React.ElementType }[] = [
    { id: "goals", label: "Στόχοι", TabIcon: Target },
    { id: "squad", label: "Squad",  TabIcon: Users },
    { id: "give",  label: "Δωρεά",  TabIcon: Heart },
  ];

  return (
    <div className="py-4 flex flex-col gap-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-white mb-0.5">Στόχοι</h2>
          <p className="text-muted-foreground text-sm">Αποταμίευση, Squad & Δωρεά</p>
        </div>
        <button type="button" className="w-9 h-9 rounded-full bg-[#F59E0B] flex items-center justify-center hover:bg-[#e08e0a] transition-colors">
          <Plus className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 bg-card rounded-2xl p-1 border border-border">
        {tabs.map((t) => (
          <button
            key={t.id} type="button"
            onClick={() => setTab(t.id)}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              tab === t.id ? "bg-[#003841] text-white shadow" : "text-muted-foreground hover:text-white"
            }`}
          >
            <t.TabIcon className="w-3.5 h-3.5" />
            {t.label}
          </button>
        ))}
      </div>

      {tab === "goals" && (
        <div className="flex flex-col gap-3">
          <div className="bg-[#F59E0B]/10 border border-[#F59E0B]/30 rounded-2xl px-4 py-3 flex items-center gap-3">
            <Flame className="w-5 h-5 text-[#F59E0B] shrink-0" />
            <p className="text-xs text-white font-semibold">
              5 μέρες streak — Κέρδισες <span className="text-[#F59E0B] font-extrabold">+10 coins</span> στο Save bucket
            </p>
          </div>
          {MOCK_GOALS.map((g) => <GoalCard key={g.id} goal={g} />)}
        </div>
      )}

      {tab === "squad" && (
        <div className="flex flex-col gap-3">
          {MOCK_SQUAD.map((s) => <SquadGoalCard key={s.id} squad={s} />)}
          <button type="button" className="w-full py-3 rounded-2xl border border-dashed border-border text-muted-foreground text-sm font-bold hover:border-[#F59E0B]/50 hover:text-white transition-all flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" /> Νέο Squad Goal
          </button>
        </div>
      )}

      {tab === "give" && <GiveSection />}
    </div>
  );
}
