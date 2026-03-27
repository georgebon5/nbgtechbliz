"use client";

import { useState } from "react";
import { Flame, Star, ChevronRight, RotateCcw, Zap, TrendingUp, ShoppingBag, Gamepad2, Bus, Gift, Shirt, Target, BookOpen, Snowflake, PiggyBank, Leaf, Send, Clock } from "lucide-react";
import Link from "next/link";

const ACCOUNT = {
  totalBalance: 124.5,
  cardMasked: "•••• •••• •••• 4217",
  healthScore: 72,
  xp: 340, xpNextLevel: 500,
  level: 4, levelName: "Goal Setter",
  streak: 5, coins: 280,
  buckets: [
    { id: "spend",  Icon: ShoppingBag, label: "Ξοδεύω",     amount: 77.19, pct: 62, color: "#F5C842",  glow: "rgba(245,200,66,0.15)" },
    { id: "save",   Icon: PiggyBank,   label: "Αποταμιεύω", amount: 38.60, pct: 31, color: "#10B981",  glow: "rgba(16,185,129,0.15)" },
    { id: "give",   Icon: Leaf,        label: "Προσφέρω",   amount:  8.71, pct:  7, color: "#818CF8",  glow: "rgba(129,140,248,0.15)" },
    { id: "invest", Icon: TrendingUp,  label: "Επενδύω",    amount:  0.00, pct:  0, color: "#00B4D8",  glow: "rgba(0,180,216,0.15)", navOnly: true },
  ],
};

const TX_ICON: Record<string, typeof ShoppingBag> = {
  "Φαγητό":    ShoppingBag,
  "Gaming":    Gamepad2,
  "Μεταφορές": Bus,
  "Είσοδος":   Gift,
  "Shopping":  Shirt,
};

const TRANSACTIONS = [
  { id: 1, merchant: "Domino's Pizza",    amount: -4.5,  time: "Σήμερα 14:32",  category: "Φαγητό" },
  { id: 2, merchant: "PlayStation Store", amount: -9.99, time: "Σήμερα 10:15",  category: "Gaming" },
  { id: 3, merchant: "ΟΑΣΑ",              amount: -1.5,  time: "Χθες 08:20",    category: "Μεταφορές" },
  { id: 4, merchant: "Χαρτζιλίκι",       amount: +15.0, time: "Παρ 18:00",     category: "Είσοδος" },
  { id: 5, merchant: "Zara",              amount: -12.0, time: "Πέμ 15:45",     category: "Shopping" },
];

const MISSION = { title: "Ο Σόλων και η Αποταμίευση", xpReward: 100, coinReward: 20, progress: 2, total: 5, expires: "3 ώρες" };

function HeroCard() {
  const [flipped, setFlipped] = useState(false);
  const xpPct = Math.round((ACCOUNT.xp / ACCOUNT.xpNextLevel) * 100);

  return (
    <div className="relative animate-float" style={{ perspective: "1200px" }}
      onClick={() => setFlipped(f => !f)}>
      {/* Glow halo behind card */}
      <div className="absolute -inset-3 rounded-3xl opacity-60 blur-2xl pointer-events-none"
        style={{ background: "linear-gradient(135deg, rgba(0,48,135,0.5) 0%, rgba(0,180,216,0.3) 100%)" }} />

      <div className="relative cursor-pointer h-52 transition-transform duration-700"
        style={{ transformStyle: "preserve-3d", transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}>

        {/* FRONT */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl"
          style={{
            backfaceVisibility: "hidden",
            background: "linear-gradient(135deg, #003087 0%, #1E4FC2 45%, #0077A8 75%, #00B4D8 100%)",
          }}>
          {/* Shimmer sweep */}
          <div className="shimmer-overlay" />
          {/* Subtle circles */}
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full opacity-10"
            style={{ background: "radial-gradient(circle, white 0%, transparent 70%)" }} />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full opacity-8"
            style={{ background: "radial-gradient(circle, white 0%, transparent 70%)" }} />

          <div className="relative z-10 h-full flex flex-col justify-between p-6">
            {/* Top row */}
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] text-white/60 font-bold uppercase tracking-widest">Συνολικό υπόλοιπο</p>
                <p className="text-4xl font-black text-white mt-1">€{ACCOUNT.totalBalance.toFixed(2).replace(".", ",")}</p>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-white/50 font-bold">NEXT JR.</div>
                <div className="text-white/70 italic font-bold text-sm mt-0.5">VISA</div>
              </div>
            </div>
            {/* Chip */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-6 rounded-md grid grid-cols-2 gap-0.5 p-0.5"
                style={{ background: "linear-gradient(135deg, #F5C842, #d97706)" }}>
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="rounded-sm opacity-60" style={{ background: "rgba(0,0,0,0.3)" }} />
                ))}
              </div>
            </div>
            {/* Bottom row */}
            <div className="flex items-end justify-between">
              <p className="text-white/50 font-mono text-sm tracking-widest">{ACCOUNT.cardMasked}</p>
              <div className="flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 fill-[#F5C842] text-[#F5C842]" />
                <span className="text-[#F5C842] text-xs font-bold">{ACCOUNT.coins} coins</span>
              </div>
            </div>
          </div>
        </div>

        {/* BACK */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl p-6 flex flex-col justify-between"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: "linear-gradient(135deg, #F5C842 0%, #d97706 100%)",
          }}>
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-white" />
            <span className="text-white font-black">Level {ACCOUNT.level} — {ACCOUNT.levelName}</span>
          </div>
          <div>
            <div className="flex justify-between text-white/70 text-xs font-semibold mb-2">
              <span>{ACCOUNT.xp} XP</span><span>{ACCOUNT.xpNextLevel} XP</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full shadow-sm" style={{ width: `${xpPct}%` }} />
            </div>
            <p className="text-white/60 text-xs mt-3 text-center font-semibold">Tap για να γυρίσεις</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 text-[#5C6B8A] text-[10px] mt-2 justify-end pr-1">
        <RotateCcw className="w-3 h-3" /><span>tap</span>
      </div>
    </div>
  );
}

function StatsPills() {
  const pills = [
    { icon: <Flame className="w-4 h-4" />, val: `${ACCOUNT.streak}`, label: "Streak", color: "#F5C842" },
    { icon: <TrendingUp className="w-4 h-4" />, val: `Lvl ${ACCOUNT.level}`, label: ACCOUNT.levelName, color: "#00B4D8" },
    { icon: <Star className="w-4 h-4 fill-current" />, val: `${ACCOUNT.coins}`, label: "Coins", color: "#818CF8" },
  ];
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
      {pills.map((p, i) => (
        <div key={i} className="flex items-center gap-2 px-4 py-2.5 rounded-2xl flex-shrink-0 animate-fade-up"
          style={{
            background: `${p.color}14`,
            border: `1px solid ${p.color}30`,
            animationDelay: `${i * 0.06}s`,
          }}>
          <span style={{ color: p.color }}>{p.icon}</span>
          <div>
            <p className="text-white font-black text-sm leading-none">{p.val}</p>
            <p className="text-[10px] font-semibold mt-0.5" style={{ color: p.color + "AA" }}>{p.label}</p>
          </div>
        </div>
      ))}
      {/* Health score pill */}
      <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl flex-shrink-0 animate-fade-up"
        style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)", animationDelay: "0.18s" }}>
        <div className="w-8 h-8 flex items-center justify-center relative">
          <svg viewBox="0 0 36 36" className="w-8 h-8 -rotate-90">
            <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(16,185,129,0.2)" strokeWidth="3" />
            <circle cx="18" cy="18" r="15" fill="none" stroke="#10B981" strokeWidth="3"
              strokeDasharray={`${(ACCOUNT.healthScore / 100) * 94} 94`} strokeLinecap="round" />
          </svg>
          <span className="absolute text-[9px] font-black text-white">{ACCOUNT.healthScore}</span>
        </div>
        <div>
          <p className="text-white font-black text-sm leading-none">Health</p>
          <p className="text-[10px] font-semibold mt-0.5" style={{ color: "#10B981AA" }}>Score</p>
        </div>
      </div>
    </div>
  );
}

function BucketsGrid() {
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: "#5C6B8A" }}>Οι κουβάδες μου</p>
      <div className="grid grid-cols-2 gap-3">
        {ACCOUNT.buckets.map((b, i) => (
          <div key={b.id} className="rounded-2xl p-4 animate-fade-up"
            style={{
              background: `linear-gradient(135deg, ${b.color}0A 0%, ${b.color}18 100%)`,
              border: `1px solid ${b.color}25`,
              boxShadow: `0 4px 20px ${b.glow}`,
              animationDelay: `${i * 0.06}s`,
            }}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${b.color}22` }}>
                <b.Icon className="w-4 h-4" style={{ color: b.color }} />
              </div>
              {b.navOnly && (
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                  style={{ background: `${b.color}20`, color: b.color }}>13+</span>
              )}
            </div>
            <p className="text-xl font-black text-white">€{b.amount.toFixed(2).replace(".", ",")}</p>
            <p className="text-[11px] font-semibold mb-2.5" style={{ color: b.color + "99" }}>{b.label}</p>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
              <div className="h-full rounded-full transition-all duration-700" style={{ width: `${b.pct}%`, background: b.color }} />
            </div>
            <p className="text-[10px] font-bold mt-1" style={{ color: b.color + "88" }}>{b.pct}%</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuickActions() {
  const actions = [
    { Icon: Send,      label: "Ζήτα",   href: "/child/card",    color: "#F5C842" },
    { Icon: Target,    label: "Στόχοι", href: "/child/goals",   color: "#818CF8" },
    { Icon: BookOpen,  label: "Μάθε",   href: "/child/academy", color: "#10B981" },
    { Icon: Snowflake, label: "Πάγωμα", href: "/child/card",    color: "#00B4D8" },
  ];
  return (
    <div className="grid grid-cols-4 gap-2.5">
      {actions.map((a, i) => (
        <Link key={a.label} href={a.href}>
          <div className="press flex flex-col items-center gap-2 py-3.5 rounded-2xl animate-fade-up transition-all duration-200 hover:scale-[1.04]"
            style={{
              background: `${a.color}0D`,
              border: `1px solid ${a.color}22`,
              animationDelay: `${i * 0.05}s`,
            }}>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${a.color}20` }}>
              <a.Icon className="w-4 h-4" style={{ color: a.color }} />
            </div>
            <span className="text-[10px] font-bold" style={{ color: a.color + "CC" }}>{a.label}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

function MissionCard() {
  const pct = Math.round((MISSION.progress / MISSION.total) * 100);
  return (
    <Link href="/child/academy">
      <div className="press relative rounded-2xl p-5 overflow-hidden animate-fade-up transition-all duration-200 hover:scale-[1.015]"
        style={{ background: "linear-gradient(135deg, #003087 0%, #1E4FC2 60%, #0077A8 100%)", boxShadow: "0 8px 30px rgba(0,48,135,0.4)" }}>
        <div className="shimmer-overlay" />
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <p className="text-[11px] font-bold text-white/60 uppercase tracking-widest flex items-center gap-1">
                <Target className="w-3 h-3" /> Αποστολή Ημέρας
              </p>
              <p className="text-base font-black text-white mt-1">{MISSION.title}</p>
            </div>
            <span className="text-[10px] text-white/50 font-semibold flex-shrink-0 mt-0.5 flex items-center gap-0.5">
              <Clock className="w-3 h-3" /> {MISSION.expires}
            </span>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(16,185,129,0.2)", color: "#10B981" }}>+{MISSION.xpReward} XP</span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1" style={{ background: "rgba(245,200,66,0.2)", color: "#F5C842" }}>
              <Star className="w-3 h-3 fill-current" />+{MISSION.coinReward} coins
            </span>
          </div>
          <div className="flex justify-between text-[10px] text-white/50 mb-1.5 font-semibold">
            <span>{MISSION.progress}/{MISSION.total} βήματα</span><span>{pct}%</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.15)" }}>
            <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "linear-gradient(90deg, #F5C842, #10B981)" }} />
          </div>
        </div>
      </div>
    </Link>
  );
}

function TransactionList() {
  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <p className="text-[11px] font-bold uppercase tracking-widest" style={{ color: "#5C6B8A" }}>Τελευταίες κινήσεις</p>
        <Link href="/child/stats" className="text-xs font-bold" style={{ color: "#00B4D8" }}>Όλες →</Link>
      </div>
      <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)", background: "#0F1629" }}>
        {TRANSACTIONS.map((tx, i) => {
          const TxIcon = TX_ICON[tx.category] ?? ShoppingBag;
          return (
            <div key={tx.id} className="flex items-center gap-3 px-4 py-3.5"
              style={{ borderBottom: i < TRANSACTIONS.length - 1 ? "1px solid rgba(255,255,255,0.05)" : undefined }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(255,255,255,0.05)" }}>
                <TxIcon className="w-4 h-4" style={{ color: "#5C6B8A" }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">{tx.merchant}</p>
                <p className="text-[11px] font-semibold" style={{ color: "#5C6B8A" }}>{tx.time} · {tx.category}</p>
              </div>
              <p className="text-sm font-black flex-shrink-0" style={{ color: tx.amount > 0 ? "#10B981" : "#EEF2FF" }}>
                {tx.amount > 0 ? "+" : ""}€{Math.abs(tx.amount).toFixed(2).replace(".", ",")}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function ChildHome() {
  return (
    <div className="py-4 space-y-5 animate-fade-up">
      <HeroCard />
      <StatsPills />
      <QuickActions />
      <BucketsGrid />
      <MissionCard />
      <TransactionList />
    </div>
  );
}
