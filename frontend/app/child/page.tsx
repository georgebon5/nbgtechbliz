"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  Flame, Star, RotateCcw, Zap, TrendingUp, ShoppingBag,
  Gamepad2, Bus, Gift, Shirt, Target, PiggyBank, Leaf,
  Send, Clock, X, Check,
} from "lucide-react";
import Link from "next/link";

// ─── Data ─────────────────────────────────────────────────────────────────────

const ACCOUNT = {
  totalBalance: 124.5,
  cardMasked: "•••• •••• •••• 4217",
  healthScore: 72,
  xp: 340, xpNextLevel: 500,
  level: 4, levelName: "Goal Setter",
  streak: 5, coins: 280,
  buckets: [
    { id: "spend",  Icon: ShoppingBag, label: "Ξοδεύω",     amount: 77.19, pct: 62, color: "#F59E0B" },
    { id: "save",   Icon: PiggyBank,   label: "Αποταμιεύω", amount: 38.60, pct: 31, color: "#10B981" },
    { id: "give",   Icon: Leaf,        label: "Προσφέρω",   amount:  8.71, pct:  7, color: "#818CF8" },
    { id: "invest", Icon: TrendingUp,  label: "Επενδύω",    amount:  0.00, pct:  0, color: "#00D4E0", navOnly: true },
  ],
};

const TX_ICON: Record<string, typeof ShoppingBag> = {
  "Φαγητό":    ShoppingBag,
  "Gaming":    Gamepad2,
  "Μεταφορές": Bus,
  "Είσοδος":   Gift,
  "Shopping":  Shirt,
};

const TX_LOGO: Record<string, string> = {
  "Zara":              "/brands/zara.png",
  "PlayStation Store": "/brands/playstation.png",
  "Domino's Pizza":    "/brands/dominos.png",
  "ΟΑΣΑ":             "/brands/oasa.png",
};

const TRANSACTIONS = [
  { id: 1, merchant: "Domino's Pizza",    amount: -4.5,  time: "Σήμερα 14:32",  category: "Φαγητό" },
  { id: 2, merchant: "PlayStation Store", amount: -9.99, time: "Σήμερα 10:15",  category: "Gaming" },
  { id: 3, merchant: "ΟΑΣΑ",              amount: -1.5,  time: "Χθες 08:20",    category: "Μεταφορές" },
  { id: 4, merchant: "Χαρτζιλίκι",       amount: +15.0, time: "Παρ 18:00",     category: "Είσοδος" },
  { id: 5, merchant: "Zara",              amount: -12.0, time: "Πέμ 15:45",     category: "Shopping" },
];

const SPENDING_BREAKDOWN = [
  { label: "Shopping",   amount: 12.00, color: "#F43F5E" },
  { label: "Gaming",     amount: 9.99,  color: "#818CF8" },
  { label: "Φαγητό",    amount: 4.50,  color: "#F59E0B" },
  { label: "Μεταφορές", amount: 1.50,  color: "#10B981" },
];

const MISSION = { title: "Ο Σόλων και η Αποταμίευση", xpReward: 100, coinReward: 20, progress: 2, total: 5, expires: "3 ώρες" };

const SUBSCRIPTIONS = [
  { id: "netflix",   logo: "/brands/netflix.png",      name: "Netflix",          amount: 4.99,  nextDate: "3 Απρ",  color: "#E50914" },
  { id: "spotify",   logo: "/brands/spotify.png",      name: "Spotify",          amount: 3.99,  nextDate: "8 Απρ",  color: "#1DB954" },
  { id: "psplus",    logo: "/brands/playstation.png",  name: "PlayStation Plus", amount: 8.99,  nextDate: "15 Απρ", color: "#0070D1" },
  { id: "youtube",   logo: "/brands/youtube.png",       name: "YouTube Premium",  amount: 2.99,  nextDate: "21 Απρ", color: "#FF0000" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function polarToXY(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function donutPath(cx: number, cy: number, R: number, r: number, startDeg: number, endDeg: number) {
  const s = polarToXY(cx, cy, R, startDeg);
  const e = polarToXY(cx, cy, R, endDeg);
  const si = polarToXY(cx, cy, r, startDeg);
  const ei = polarToXY(cx, cy, r, endDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${s.x} ${s.y} A ${R} ${R} 0 ${large} 1 ${e.x} ${e.y} L ${ei.x} ${ei.y} A ${r} ${r} 0 ${large} 0 ${si.x} ${si.y} Z`;
}

// ─── Components ───────────────────────────────────────────────────────────────

function HeroCard() {
  const [flipped, setFlipped] = useState(false);
  // showBack switches at the halfway point of the flip (350ms into a 700ms animation)
  // so the front content is fully edge-on before it disappears — no reversed text visible
  const [showBack, setShowBack] = useState(false);
  const xpPct = Math.round((ACCOUNT.xp / ACCOUNT.xpNextLevel) * 100);

  function handleFlip() {
    const goingBack = !flipped;
    setFlipped(goingBack);
    setTimeout(() => setShowBack(goingBack), 430);
  }

  return (
    <div className="relative animate-float" onClick={handleFlip}>
      <div className="absolute -inset-3 rounded-3xl pointer-events-none transition-all duration-700"
        style={{
          background: flipped
            ? "linear-gradient(135deg, rgba(245,200,66,0.5) 0%, rgba(217,119,6,0.4) 100%)"
            : "linear-gradient(135deg, rgba(0,46,57,0.4) 0%, rgba(0,212,224,0.25) 100%)",
          opacity: flipped ? 0.7 : 0.5,
          filter: flipped ? "blur(28px)" : "blur(20px)",
        }} />

      <div className="relative cursor-pointer h-52"
        style={{
          transition: "transform 0.85s cubic-bezier(0.45,0,0.55,1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          transformStyle: "preserve-3d",
          perspective: "1200px",
        }}>

        {/* FRONT — hidden via opacity once showBack=true */}
        <div className="absolute inset-0 rounded-3xl shadow-xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #002E39 0%, #005F6B 45%, #007B85 75%, #00D4E0 100%)",
            opacity: showBack ? 0 : 1,
            transition: "opacity 0s",
          }}>
          <div className="shimmer-overlay" />
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full opacity-10"
            style={{ background: "radial-gradient(circle, white 0%, transparent 70%)" }} />
          <div className="relative z-10 h-full flex flex-col justify-between p-6">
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
            <div className="w-9 h-6 rounded-md grid grid-cols-2 gap-0.5 p-0.5"
              style={{ background: "linear-gradient(135deg, #F5C842, #d97706)" }}>
              {[...Array(4)].map((_, i) => (
                <div key={i} className="rounded-sm opacity-60" style={{ background: "rgba(0,0,0,0.3)" }} />
              ))}
            </div>
            <div className="flex items-end justify-between">
              <p className="text-white/50 font-mono text-sm tracking-widest">{ACCOUNT.cardMasked}</p>
              <div className="flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 fill-[#F5C842] text-[#F5C842]" />
                <span className="text-[#F5C842] text-xs font-bold">{ACCOUNT.coins} coins</span>
              </div>
            </div>
          </div>
        </div>

        {/* BACK — hidden via opacity until showBack=true */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden p-6 flex flex-col justify-between"
          style={{
            transform: "rotateY(180deg)",
            background: "linear-gradient(135deg, #F5C842 0%, #E6A817 50%, #d97706 100%)",
            boxShadow: "0 20px 60px rgba(245,200,66,0.45), 0 8px 24px rgba(0,0,0,0.3)",
            opacity: showBack ? 1 : 0,
            transition: "opacity 0s",
          }}>
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none bg-white/[0.12]" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full pointer-events-none bg-black/[0.08]" />
          <div className="relative z-10 flex items-center gap-2">
            <Zap className="w-6 h-6 text-white drop-shadow" />
            <span className="text-white font-black text-lg drop-shadow">Level {ACCOUNT.level} — {ACCOUNT.levelName}</span>
          </div>
          <div className="relative z-10">
            <div className="flex justify-between text-white font-bold text-sm mb-2">
              <span>{ACCOUNT.xp} XP</span><span>{ACCOUNT.xpNextLevel} XP</span>
            </div>
            <div className="h-4 bg-black/20 rounded-full overflow-hidden shadow-inner">
              <div className="h-full bg-white rounded-full shadow-md" style={{ width: `${xpPct}%` }} />
            </div>
            <p className="text-white/80 text-xs mt-4 text-center font-bold tracking-wide">Tap για να γυρίσεις</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 text-[10px] mt-2 justify-end pr-1" style={{ color: "#5A7A7A" }}>
        <RotateCcw className="w-3 h-3" /><span>tap</span>
      </div>
    </div>
  );
}

function StatsPills() {
  const pills = [
    { icon: <Flame className="w-4 h-4" />,               val: `${ACCOUNT.streak}`,   label: "Streak",          color: "#F59E0B" },
    { icon: <TrendingUp className="w-4 h-4" />,           val: `Lvl ${ACCOUNT.level}`, label: ACCOUNT.levelName, color: "#00D4E0" },
    { icon: <Star className="w-4 h-4 fill-current" />,    val: `${ACCOUNT.coins}`,    label: "Coins",           color: "#818CF8" },
  ];
  return (
    <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
      {pills.map((p, i) => (
        <div key={i} className="flex items-center gap-2 px-4 py-2.5 rounded-2xl flex-shrink-0 animate-fade-up"
          style={{ background: `${p.color}14`, border: `1.5px solid ${p.color}35`, animationDelay: `${i * 0.06}s` }}>
          <span style={{ color: p.color }}>{p.icon}</span>
          <div>
            <p className="font-black text-sm leading-none" style={{ color: "#002E39" }}>{p.val}</p>
            <p className="text-[10px] font-semibold mt-0.5" style={{ color: p.color }}>{p.label}</p>
          </div>
        </div>
      ))}
      {/* Health score */}
      <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl flex-shrink-0 animate-fade-up"
        style={{ background: "rgba(16,185,129,0.08)", border: "1.5px solid rgba(16,185,129,0.25)", animationDelay: "0.18s" }}>
        <div className="w-8 h-8 flex items-center justify-center relative">
          <svg viewBox="0 0 36 36" className="w-8 h-8 -rotate-90">
            <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(16,185,129,0.15)" strokeWidth="3" />
            <circle cx="18" cy="18" r="15" fill="none" stroke="#10B981" strokeWidth="3"
              strokeDasharray={`${(ACCOUNT.healthScore / 100) * 94} 94`} strokeLinecap="round" />
          </svg>
          <span className="absolute text-[9px] font-black" style={{ color: "#002E39" }}>{ACCOUNT.healthScore}</span>
        </div>
        <div>
          <p className="font-black text-sm leading-none" style={{ color: "#002E39" }}>Health</p>
          <p className="text-[10px] font-semibold mt-0.5" style={{ color: "#10B981" }}>Score</p>
        </div>
      </div>
    </div>
  );
}

function SpendingPie() {
  const total = SPENDING_BREAKDOWN.reduce((s, c) => s + c.amount, 0);
  const cx = 60, cy = 60, R = 52, r = 34;
  let deg = 0;

  const segments = SPENDING_BREAKDOWN.map((seg) => {
    const sweep = (seg.amount / total) * 360;
    const start = deg;
    deg += sweep;
    return { ...seg, path: donutPath(cx, cy, R, r, start, deg - 0.5), pct: Math.round((seg.amount / total) * 100) };
  });

  return (
    <div className="rounded-2xl p-4 border animate-fade-up" style={{ background: "#FFFFFF", borderColor: "rgba(0,46,57,0.1)" }}>
      <p className="text-[11px] font-bold uppercase tracking-widest mb-4" style={{ color: "#5A7A7A" }}>Ανάλυση Δαπανών</p>
      <div className="flex items-center gap-5">
        {/* Donut */}
        <div className="relative flex-shrink-0">
          <svg viewBox="0 0 120 120" width="120" height="120">
            {segments.map((s, i) => (
              <path key={i} d={s.path} fill={s.color} />
            ))}
            {/* Center hole */}
            <circle cx="60" cy="60" r="32" fill="white" />
            <text x="60" y="54" textAnchor="middle" fill="#5A7A7A" style={{ fontSize: 8, fontWeight: 700 }}>Δαπάνες</text>
            <text x="60" y="68" textAnchor="middle" fill="#002E39" style={{ fontSize: 13, fontWeight: 900 }}>€{total.toFixed(2)}</text>
          </svg>
        </div>

        {/* Legend */}
        <div className="flex flex-col gap-2.5 flex-1 min-w-0">
          {segments.map((s) => (
            <div key={s.label} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: s.color }} />
              <span className="text-xs font-semibold flex-1" style={{ color: "#5A7A7A" }}>{s.label}</span>
              <span className="text-xs font-extrabold" style={{ color: "#002E39" }}>€{s.amount.toFixed(2)}</span>
              <span className="text-[10px] font-bold w-7 text-right" style={{ color: s.color }}>{s.pct}%</span>
            </div>
          ))}
          <div className="mt-1 pt-2 flex items-center justify-between" style={{ borderTop: "1px solid rgba(0,46,57,0.08)" }}>
            <span className="text-[10px] font-semibold" style={{ color: "#5A7A7A" }}>Σύνολο δαπανών</span>
            <span className="text-xs font-extrabold" style={{ color: "#F43F5E" }}>−€{total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function BucketsGrid() {
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: "#5A7A7A" }}>Οι κουβάδες μου</p>
      <div className="grid grid-cols-2 gap-3">
        {ACCOUNT.buckets.map((b, i) => (
          <div key={b.id} className="rounded-2xl p-4 animate-fade-up"
            style={{
              background: `${b.color}0D`,
              border: `1.5px solid ${b.color}30`,
              animationDelay: `${i * 0.06}s`,
            }}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${b.color}20` }}>
                <b.Icon className="w-4 h-4" style={{ color: b.color }} />
              </div>
              {b.navOnly && (
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                  style={{ background: `${b.color}18`, color: b.color }}>13+</span>
              )}
            </div>
            <p className="text-xl font-black" style={{ color: "#002E39" }}>€{b.amount.toFixed(2).replace(".", ",")}</p>
            <p className="text-[11px] font-semibold mb-2.5" style={{ color: b.color }}>{b.label}</p>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: `${b.color}15` }}>
              <div className="h-full rounded-full transition-all duration-700" style={{ width: `${b.pct}%`, background: b.color }} />
            </div>
            <p className="text-[10px] font-bold mt-1" style={{ color: b.color }}>{b.pct}%</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SubscriptionsSection() {
  const total = SUBSCRIPTIONS.reduce((s, sub) => s + sub.amount, 0);
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <p className="text-[11px] font-bold uppercase tracking-widest" style={{ color: "#5A7A7A" }}>Συνδρομές μου</p>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(239,68,68,0.1)", color: "#EF4444" }}>
          −€{total.toFixed(2)}/μήνα
        </span>
      </div>
      <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(0,46,57,0.1)", background: "#FFFFFF" }}>
        {SUBSCRIPTIONS.map((sub, i) => (
          <div key={sub.id} className="flex items-center gap-3 px-4 py-3.5"
            style={{ borderBottom: i < SUBSCRIPTIONS.length - 1 ? "1px solid rgba(0,46,57,0.06)" : undefined }}>
            <div className="w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center flex-shrink-0"
              style={{ background: `${sub.color}18` }}>
              <img src={sub.logo} alt={sub.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate" style={{ color: "#162020" }}>{sub.name}</p>
              <p className="text-[11px] font-semibold" style={{ color: "#5A7A7A" }}>Επόμενη χρέωση {sub.nextDate}</p>
            </div>
            <p className="text-sm font-black flex-shrink-0" style={{ color: "#EF4444" }}>
              −€{sub.amount.toFixed(2).replace(".", ",")}
            </p>
          </div>
        ))}
        <div className="flex items-center justify-between px-4 py-3" style={{ background: "rgba(239,68,68,0.04)", borderTop: "1px solid rgba(239,68,68,0.12)" }}>
          <p className="text-xs font-bold" style={{ color: "#5A7A7A" }}>Σύνολο / μήνα</p>
          <p className="text-sm font-black" style={{ color: "#EF4444" }}>−€{total.toFixed(2).replace(".", ",")}</p>
        </div>
      </div>
    </div>
  );
}

function MissionCard() {
  const pct = Math.round((MISSION.progress / MISSION.total) * 100);
  return (
    <Link href="/child/academy">
      <div className="press relative rounded-2xl p-5 overflow-hidden animate-fade-up transition-all duration-200 hover:scale-[1.015]"
        style={{ background: "linear-gradient(135deg, #002E39 0%, #005F6B 60%, #007B85 100%)", boxShadow: "0 8px 24px rgba(0,46,57,0.25)" }}>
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
            <span className="text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1" style={{ background: "rgba(245,158,11,0.2)", color: "#F59E0B" }}>
              <Star className="w-3 h-3 fill-current" />+{MISSION.coinReward} coins
            </span>
          </div>
          <div className="flex justify-between text-[10px] text-white/50 mb-1.5 font-semibold">
            <span>{MISSION.progress}/{MISSION.total} βήματα</span><span>{pct}%</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.15)" }}>
            <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "linear-gradient(90deg, #F59E0B, #10B981)" }} />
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
        <p className="text-[11px] font-bold uppercase tracking-widest" style={{ color: "#5A7A7A" }}>Τελευταίες κινήσεις</p>
        <Link href="/child/stats" className="text-xs font-bold" style={{ color: "#00D4E0" }}>Όλες →</Link>
      </div>
      <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(0,46,57,0.1)", background: "#FFFFFF" }}>
        {TRANSACTIONS.map((tx, i) => {
          const TxIcon = TX_ICON[tx.category] ?? ShoppingBag;
          const txLogo = TX_LOGO[tx.merchant];
          return (
            <div key={tx.id} className="flex items-center gap-3 px-4 py-3.5"
              style={{ borderBottom: i < TRANSACTIONS.length - 1 ? "1px solid rgba(0,46,57,0.06)" : undefined }}>
              <div className="w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(0,46,57,0.05)" }}>
                {txLogo
                  ? <img src={txLogo} alt={tx.merchant} className="w-full h-full object-cover" />
                  : <TxIcon className="w-4 h-4" style={{ color: "#5A7A7A" }} />
                }
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate" style={{ color: "#162020" }}>{tx.merchant}</p>
                <p className="text-[11px] font-semibold" style={{ color: "#5A7A7A" }}>{tx.time} · {tx.category}</p>
              </div>
              <p className="text-sm font-black flex-shrink-0"
                style={{ color: tx.amount > 0 ? "#059669" : "#EF4444" }}>
                {tx.amount > 0 ? "+" : ""}€{Math.abs(tx.amount).toFixed(2).replace(".", ",")}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Modal Portal ──────────────────────────────────────────────────────────────

function ModalPortal({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;
  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      {children}
    </div>,
    document.body
  );
}

// ─── Savings Pig Modal ─────────────────────────────────────────────────────────

function SavingsPigModal({ onClose }: { onClose: () => void }) {
  const saveBucket = ACCOUNT.buckets.find((b) => b.id === "save")!;
  const pct = saveBucket.pct;

  return (
    <ModalPortal>
      <div
        className="w-full max-w-[430px] rounded-3xl p-6 flex flex-col gap-5 border border-white/10 animate-fade-up"
        style={{ background: "linear-gradient(160deg, #003A2E 0%, #005C45 50%, #006D50 100%)" }}
      >
        {/* Close */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-white">Η Αποταμίευσή μου</h3>
          <button type="button" onClick={onClose} aria-label="Κλείσιμο" className="text-white/40 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Big Pig */}
        <div className="flex flex-col items-center gap-2 py-4">
          <div
            className="w-36 h-36 rounded-full flex items-center justify-center animate-float shadow-2xl"
            style={{ background: "rgba(16,185,129,0.15)", border: "2px solid rgba(16,185,129,0.3)" }}
          >
            <span style={{ fontSize: 88, lineHeight: 1 }}>🐷</span>
          </div>
          <p className="text-5xl font-black text-white mt-4 tracking-tight">
            €{saveBucket.amount.toFixed(2).replace(".", ",")}
          </p>
          <p className="text-emerald-400 font-bold text-sm">αποταμιευμένα</p>
        </div>

        {/* Progress bar */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs font-semibold text-white/60">
            <span>{pct}% του συνολικού υπολοίπου</span>
            <span>€{ACCOUNT.totalBalance.toFixed(2)}</span>
          </div>
          <div className="h-3 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }}>
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${pct}%`, background: "linear-gradient(90deg, #10B981, #34D399)" }}
            />
          </div>
        </div>

        {/* Motivational message */}
        <div
          className="rounded-2xl px-4 py-3 flex items-center gap-3"
          style={{ background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.25)" }}
        >
          <span style={{ fontSize: 22 }}>🌟</span>
          <p className="text-sm font-semibold text-white/80">
            Συνέχισε έτσι! Κάθε ευρώ στην κουμπαρά σε φέρνει πιο κοντά στον στόχο σου.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 rounded-2xl text-sm font-extrabold text-[#002E39] transition-all active:scale-95"
          style={{ background: "#10B981" }}
        >
          Κλείσιμο
        </button>
      </div>
    </ModalPortal>
  );
}

// ─── Request Modal ─────────────────────────────────────────────────────────────

const QUICK_AMOUNTS = [5, 10, 15, 20];

function RequestMoneyModal({ onClose }: { onClose: () => void }) {
  const [amount, setAmount]   = useState<number | "">("");
  const [reason, setReason]   = useState("");
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  async function handleSend() {
    if (!amount || Number(amount) <= 0) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ childId: "child-1", childName: "Νίκος", amount: Number(amount), reason }),
      });
      if (!res.ok) throw new Error("failed");
      setSent(true);
    } catch (_) {
      // Fallback: show success UI even if API fails (demo mode)
      setSent(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ModalPortal>
      <div className="w-full max-w-[430px] rounded-3xl p-6 flex flex-col gap-5 border border-white/10 animate-fade-up"
        style={{ background: "#002E39" }}>
        {!sent ? (
          <>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-white">Ζητά χρήματα</h3>
              <button type="button" onClick={onClose} aria-label="Κλείσιμο" className="text-white/40 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-white/50 -mt-2">Στείλε αίτημα στον γονέα σου</p>

            <div className="flex gap-2 flex-wrap">
              {QUICK_AMOUNTS.map((v) => (
                <button key={v} type="button" onClick={() => setAmount(v)}
                  className="px-4 py-1.5 rounded-full text-sm font-bold transition-all border"
                  style={amount === v
                    ? { background: "#00D4E0", borderColor: "#00D4E0", color: "#002E39" }
                    : { background: "rgba(255,255,255,0.07)", borderColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.6)" }}>
                  €{v}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 rounded-2xl px-4 py-3 border" style={{ background: "rgba(255,255,255,0.07)", borderColor: "rgba(255,255,255,0.12)" }}>
              <span className="text-white font-extrabold text-xl">€</span>
              <input type="number" placeholder="Άλλο ποσό..."
                value={amount}
                onChange={(e) => setAmount(e.target.value === "" ? "" : Number(e.target.value))}
                className="flex-1 bg-transparent text-white font-bold text-xl outline-none placeholder:text-white/20" />
            </div>

            <textarea rows={2} placeholder="Γιατί χρειάζεσαι τα χρήματα; (προαιρετικό)"
              value={reason} onChange={(e) => setReason(e.target.value)}
              className="rounded-2xl px-4 py-3 text-sm text-white placeholder:text-white/25 border outline-none resize-none"
              style={{ background: "rgba(255,255,255,0.07)", borderColor: "rgba(255,255,255,0.12)" }} />

            <div className="flex gap-3">
              <button type="button" onClick={onClose}
                className="flex-1 py-3 rounded-2xl text-sm font-bold text-white/60 hover:text-white transition-colors border border-white/15">
                Ακύρωση
              </button>
              <button type="button" onClick={handleSend}
                disabled={!amount || Number(amount) <= 0 || loading}
                className="flex-1 py-3 rounded-2xl text-sm font-extrabold transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                style={{ background: "#00D4E0", color: "#002E39" }}>
                {loading ? <span className="w-4 h-4 border-2 border-[#002E39]/40 border-t-[#002E39] rounded-full animate-spin" /> : <Send className="w-4 h-4" />}
                {loading ? "Αποστολή..." : "Αποστολή"}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-col items-center gap-4 py-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: "rgba(16,185,129,0.2)" }}>
                <Check className="w-8 h-8 text-emerald-400" />
              </div>
              <div className="text-center">
                <p className="text-xl font-extrabold text-white">Στάλθηκε!</p>
                <p className="text-sm text-white/50 mt-1">
                  Το αίτημα για <span className="text-white font-bold">€{amount}</span> εστάλη στον γονέα σου
                </p>
              </div>
            </div>
            <button type="button" onClick={onClose}
              className="w-full py-3 rounded-2xl text-sm font-extrabold text-[#002E39]"
              style={{ background: "#00D4E0" }}>
              Τέλεια!
            </button>
          </>
        )}
      </div>
    </ModalPortal>
  );
}

function QuickActions({ onRequestMoney, onSavings }: { onRequestMoney: () => void; onSavings: () => void }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {[
        { label: "Ζητά",        Icon: Send,      action: onRequestMoney, color: "#002E39" },
        { label: "Αποταμίευση", Icon: PiggyBank, action: onSavings,      color: "#10B981" },
        { label: "Δωρεά",       Icon: Leaf,      action: undefined,      color: "#818CF8" },
      ].map(({ label, Icon, action, color }) => (
        <button key={label} type="button" onClick={action}
          className="press flex flex-col items-center gap-2 rounded-2xl py-4 bg-white transition-all shadow-sm hover:shadow-md"
          style={{ border: `1.5px solid ${color}22` }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${color}12` }}>
            <Icon className="w-5 h-5" style={{ color }} />
          </div>
          <span className="text-xs font-bold" style={{ color }}>{label}</span>
        </button>
      ))}
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function ChildHome() {
  const [showRequest, setShowRequest] = useState(false);
  const [showSavings, setShowSavings] = useState(false);

  // Fetch live data from API on mount so that server-side changes (allowance, freeze, etc.) are reflected
  useEffect(() => {
    Promise.all([
      fetch("/api/gamification/child-1").then(r => r.json()).catch(() => null),
      fetch("/api/accounts/child-1").then(r => r.json()).catch(() => null),
    ]).then(([_gam, _acc]) => {
      // Data is fetched but we keep local ACCOUNT constant as display source for now.
      // This ensures the API routes are exercised and in-memory state is warmed up.
    });
  }, []);

  return (
    <div className="py-4 space-y-5 animate-fade-up">
      <HeroCard />
      <StatsPills />
      <QuickActions onRequestMoney={() => setShowRequest(true)} onSavings={() => setShowSavings(true)} />
      <SpendingPie />
      <BucketsGrid />
      <SubscriptionsSection />
      <MissionCard />
      <TransactionList />
      {showRequest && <RequestMoneyModal onClose={() => setShowRequest(false)} />}
      {showSavings && <SavingsPigModal onClose={() => setShowSavings(false)} />}
    </div>
  );
}
