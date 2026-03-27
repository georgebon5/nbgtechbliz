"use client";

import { useState } from "react";
import { Flame, Star, Zap, ChevronRight, RotateCcw } from "lucide-react";
import Link from "next/link";

// ─── Mock Data ──────────────────────────────────────────────────────────────

const MOCK_ACCOUNT = {
  totalBalance: 124.5,
  cardMasked: "•••• •••• •••• 4217",
  healthScore: 72,
  xp: 340,
  xpNextLevel: 500,
  level: 4,
  levelName: "Αποταμιευτής",
  streak: 5,
  coins: 280,
  buckets: [
    { id: "spend", emoji: "💸", label: "Ξοδεύω",      amount: 77.19, pct: 62, color: "#F59E0B" },
    { id: "save",  emoji: "🏦", label: "Αποταμιεύω",  amount: 38.60, pct: 31, color: "#06D6A0" },
    { id: "give",  emoji: "🌱", label: "Προσφέρω",    amount:  8.71, pct:  7, color: "#818CF8" },
    { id: "invest",emoji: "📈", label: "Επενδύω",     amount:  0.00, pct:  0, color: "#00B4D8", navOnly: true },
  ],
};

const MOCK_TRANSACTIONS = [
  { id: 1, emoji: "🍕", merchant: "Domino's Pizza",    amount: -4.5,  time: "Σήμερα 14:32",    category: "Φαγητό" },
  { id: 2, emoji: "🎮", merchant: "PlayStation Store", amount: -9.99, time: "Σήμερα 10:15",    category: "Gaming" },
  { id: 3, emoji: "🚌", merchant: "ΟΑΣΑ",              amount: -1.5,  time: "Χθες 08:20",      category: "Μεταφορές" },
  { id: 4, emoji: "🏦", merchant: "Χαρτζιλίκι",       amount: +15.0, time: "Παρ 18:00",       category: "Είσοδος" },
  { id: 5, emoji: "🛍️", merchant: "Zara",              amount: -12.0, time: "Πέμ 15:45",       category: "Shopping" },
];

const MOCK_MISSION = {
  title: "Ο Σόλων και η Αποταμίευση",
  xpReward: 50,
  coinReward: 30,
  progress: 2,
  total: 5,
  expiresIn: "3 ώρες",
  character: "🦉",
};

// ─── Sub-components ──────────────────────────────────────────────────────────

function HeroCard() {
  const [flipped, setFlipped] = useState(false);
  const { totalBalance, cardMasked, coins, level, levelName } = MOCK_ACCOUNT;

  return (
    <div
      className="relative h-44 cursor-pointer"
      style={{ perspective: "1000px" }}
      onClick={() => setFlipped((f) => !f)}
    >
      <div
        className="relative w-full h-full transition-transform duration-500"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#1E3A8A] via-[#1e4fc4] to-[#0891b2] p-6 flex flex-col justify-between shadow-xl shadow-[#1E3A8A]/50"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-white/60 font-semibold uppercase tracking-wider">Συνολικό υπόλοιπο</p>
              <p className="text-4xl font-extrabold text-white mt-1">€{totalBalance.toFixed(2).replace(".", ",")}</p>
            </div>
            <span className="text-2xl">💳</span>
          </div>
          <div className="flex justify-between items-end">
            <p className="text-sm text-white/50 font-mono tracking-widest">{cardMasked}</p>
            <div className="flex items-center gap-1 text-[#F59E0B]">
              <Star className="w-3.5 h-3.5 fill-[#F59E0B]" />
              <span className="text-xs font-bold">{coins} coins</span>
            </div>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#d97706] p-6 flex flex-col justify-between shadow-xl"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-white" />
            <span className="text-white font-bold text-sm">Level {level} — {levelName}</span>
          </div>
          <div>
            <div className="flex justify-between text-white/70 text-xs mb-1">
              <span>{MOCK_ACCOUNT.xp} XP</span>
              <span>{MOCK_ACCOUNT.xpNextLevel} XP</span>
            </div>
            <div className="h-2.5 bg-white/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all"
                style={{ width: `${(MOCK_ACCOUNT.xp / MOCK_ACCOUNT.xpNextLevel) * 100}%` }}
              />
            </div>
            <p className="text-white/60 text-xs mt-2 text-center">Πάτα για να γυρίσεις</p>
          </div>
        </div>
      </div>

      {/* Flip hint */}
      <div className="absolute -bottom-2 right-3 flex items-center gap-1 text-muted-foreground text-[10px]">
        <RotateCcw className="w-3 h-3" />
        <span>tap</span>
      </div>
    </div>
  );
}

function HealthBar() {
  const { healthScore } = MOCK_ACCOUNT;
  const color = healthScore >= 70 ? "#06D6A0" : healthScore >= 40 ? "#F59E0B" : "#FF6B6B";
  return (
    <div className="bg-card rounded-2xl p-4 border border-border">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Financial Health</span>
        <span className="text-sm font-extrabold" style={{ color }}>{healthScore}/100</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${healthScore}%`, backgroundColor: color }}
        />
      </div>
      <p className="text-xs text-muted-foreground mt-1.5">Καλός αποταμιευτής! 🌟</p>
    </div>
  );
}

function XPStreakBar() {
  const { xp, xpNextLevel, level, streak, coins } = MOCK_ACCOUNT;
  const xpPct = Math.round((xp / xpNextLevel) * 100);
  return (
    <div className="bg-card rounded-2xl p-4 border border-border flex items-center gap-4">
      {/* XP */}
      <div className="flex-1">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-bold text-muted-foreground">Level {level}</span>
          <span className="text-xs text-muted-foreground">{xp}/{xpNextLevel} XP</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-[#1E3A8A] rounded-full"
            style={{ width: `${xpPct}%` }}
          />
        </div>
      </div>
      {/* Streak */}
      <div className="flex flex-col items-center gap-0.5 border-l border-border pl-4">
        <div className="flex items-center gap-1">
          <Flame className="w-4 h-4 text-[#F59E0B]" />
          <span className="text-lg font-extrabold text-white">{streak}</span>
        </div>
        <span className="text-[10px] text-muted-foreground">ημέρες</span>
      </div>
      {/* Coins */}
      <div className="flex flex-col items-center gap-0.5 border-l border-border pl-4">
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
          <span className="text-lg font-extrabold text-white">{coins}</span>
        </div>
        <span className="text-[10px] text-muted-foreground">coins</span>
      </div>
    </div>
  );
}

function BucketsGrid() {
  const { buckets } = MOCK_ACCOUNT;
  return (
    <div>
      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Οι κουβάδες μου</p>
      <div className="grid grid-cols-2 gap-3">
        {buckets.map((b) => (
          <div
            key={b.id}
            className="bg-card rounded-2xl p-4 border border-border"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xl">{b.emoji}</span>
              {b.navOnly && (
                <span className="text-[9px] bg-[#00B4D8]/20 text-[#00B4D8] px-1.5 py-0.5 rounded-full font-bold">13+</span>
              )}
            </div>
            <p className="text-lg font-extrabold text-white">€{b.amount.toFixed(2).replace(".", ",")}</p>
            <p className="text-[11px] text-muted-foreground mb-2">{b.label}</p>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{ width: `${b.pct}%`, backgroundColor: b.color }}
              />
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">{b.pct}%</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function MissionCard() {
  const { title, xpReward, coinReward, progress, total, expiresIn, character } = MOCK_MISSION;
  const pct = Math.round((progress / total) * 100);
  return (
    <Link href="/child/academy">
      <div className="bg-card rounded-2xl p-4 border border-[#F59E0B]/30 hover:border-[#F59E0B]/60 transition-colors">
        <div className="flex items-start gap-3">
          <span className="text-3xl">{character}</span>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-0.5">
              <p className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider">Mission της ημέρας</p>
              <span className="text-[10px] text-muted-foreground">⏱ {expiresIn}</span>
            </div>
            <p className="text-sm font-bold text-white truncate">{title}</p>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xs text-[#06D6A0] font-semibold">+{xpReward} XP</span>
              <span className="text-xs text-[#F59E0B] font-semibold">+{coinReward} 🪙</span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
        </div>
        <div className="mt-3">
          <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
            <span>{progress}/{total} ολοκληρωμένα</span>
            <span>{pct}%</span>
          </div>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-[#F59E0B] rounded-full" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </Link>
  );
}

function QuickActions() {
  const actions = [
    { emoji: "💸", label: "Ζήτα",    href: "/child/card" },
    { emoji: "🎯", label: "Στόχοι",  href: "/child/goals" },
    { emoji: "📚", label: "Μάθε",    href: "/child/academy" },
    { emoji: "❄️", label: "Πάγωμα", href: "/child/card" },
  ];
  return (
    <div className="grid grid-cols-4 gap-2">
      {actions.map((a) => (
        <Link key={a.label} href={a.href}>
          <div className="flex flex-col items-center gap-1.5 bg-card border border-border rounded-2xl py-3 hover:border-[#1E3A8A]/60 transition-colors">
            <span className="text-2xl">{a.emoji}</span>
            <span className="text-[10px] font-bold text-muted-foreground">{a.label}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

function TransactionList() {
  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Τελευταίες κινήσεις</p>
        <Link href="/child/stats" className="text-xs text-[#00B4D8] font-semibold">Όλες →</Link>
      </div>
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        {MOCK_TRANSACTIONS.map((tx, i) => (
          <div
            key={tx.id}
            className={`flex items-center gap-3 px-4 py-3 ${
              i < MOCK_TRANSACTIONS.length - 1 ? "border-b border-border" : ""
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-xl flex-shrink-0">
              {tx.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{tx.merchant}</p>
              <p className="text-[11px] text-muted-foreground">{tx.time} · {tx.category}</p>
            </div>
            <p
              className={`text-sm font-extrabold flex-shrink-0 ${
                tx.amount > 0 ? "text-[#06D6A0]" : "text-white"
              }`}
            >
              {tx.amount > 0 ? "+" : ""}€{Math.abs(tx.amount).toFixed(2).replace(".", ",")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ChildHome() {
  return (
    <div className="py-4 space-y-5 animate-fade-in">
      <HeroCard />
      <XPStreakBar />
      <HealthBar />
      <QuickActions />
      <BucketsGrid />
      <MissionCard />
      <TransactionList />
    </div>
  );
}
