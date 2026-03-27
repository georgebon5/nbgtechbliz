"use client";

import React, { useState } from "react";
import { Snowflake, Eye, EyeOff, Pencil, Check, X, ShieldCheck, Zap, ShoppingBag } from "lucide-react";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_CARD = {
  number: "4217 8834 5521 4217",
  numberMasked: "•••• •••• •••• 4217",
  holder: "ΑΛΕΞΗΣ ΠΑΠΑΔΟΠΟΥΛΟΣ",
  expiry: "12/27",
  cvv: "•••",
  cvvReal: "382",
  frozen: false,
  spendingLimit: 50,
  spentToday: 14.5,
  network: "Visa",
};

const RECENT = [
  { merchant: "Domino's Pizza",    amount: -4.5,  date: "Σήμερα 14:32" },
  { merchant: "PlayStation Store", amount: -9.99, date: "Σήμερα 10:15" },
  { merchant: "ΟΑΣΑ",              amount: -1.5,  date: "Χθες 08:20" },
  { merchant: "Zara",              amount: -12.0, date: "Πέμ 15:45" },
];

// ─── Components ───────────────────────────────────────────────────────────────

function VirtualCard({ frozen, showFull }: { frozen: boolean; showFull: boolean }) {
  return (
    <div
      className={`relative rounded-3xl p-6 overflow-hidden transition-all duration-500 min-h-[200px] ${
        frozen
          ? "bg-gradient-to-br from-slate-600 to-slate-800"
          : "bg-gradient-to-br from-[#1E3A8A] via-[#1d4ed8] to-[#1E3A8A]"
      }`}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-[-40px] right-[-40px] w-48 h-48 rounded-full bg-white" />
        <div className="absolute bottom-[-60px] left-[-20px] w-56 h-56 rounded-full bg-white" />
      </div>

      {/* Frozen overlay */}
      {frozen && (
        <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center rounded-3xl z-10">
          <div className="flex flex-col items-center gap-2">
            <Snowflake className="w-10 h-10 text-sky-300 animate-pulse" />
            <span className="text-sky-300 font-extrabold text-lg">Κάρτα Παγωμένη</span>
          </div>
        </div>
      )}

      {/* Card content */}
      <div className="relative z-0 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <span className="text-white/70 text-xs font-bold tracking-widest uppercase">Next Jr.</span>
          <span className="text-white font-extrabold text-base italic">{MOCK_CARD.network}</span>
        </div>

        {/* Chip */}
        <div className="w-10 h-7 rounded-md bg-[#F59E0B]/80 flex items-center justify-center">
          <div className="w-6 h-4 rounded-sm border border-[#F59E0B]/50 grid grid-cols-2 gap-px p-px">
            <div className="bg-[#F59E0B]/40 rounded-sm" />
            <div className="bg-[#F59E0B]/40 rounded-sm" />
            <div className="bg-[#F59E0B]/40 rounded-sm" />
            <div className="bg-[#F59E0B]/40 rounded-sm" />
          </div>
        </div>

        <p className="text-white font-mono text-lg tracking-widest">
          {showFull ? MOCK_CARD.number : MOCK_CARD.numberMasked}
        </p>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-white/50 text-[10px] uppercase tracking-wider mb-0.5">Κάτοχος</p>
            <p className="text-white font-bold text-sm">{MOCK_CARD.holder}</p>
          </div>
          <div className="text-right">
            <p className="text-white/50 text-[10px] uppercase tracking-wider mb-0.5">Λήξη</p>
            <p className="text-white font-bold text-sm">{MOCK_CARD.expiry}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LimitEditor({
  limit,
  spent,
  onSave,
}: {
  limit: number;
  spent: number;
  onSave: (v: number) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(String(limit));
  const pct = Math.min((spent / limit) * 100, 100);

  function handleSave() {
    const n = parseFloat(value);
    if (!isNaN(n) && n > 0) onSave(n);
    setEditing(false);
  }

  return (
    <div className="bg-card rounded-2xl p-4 border border-border flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-white">Ημερήσιο Όριο</span>
        {editing ? (
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Αποθήκευση" onClick={handleSave} className="text-emerald-400 hover:text-emerald-300">
              <Check className="w-4 h-4" />
            </button>
            <button type="button" aria-label="Ακύρωση" onClick={() => setEditing(false)} className="text-red-400 hover:text-red-300">
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button type="button" aria-label="Επεξεργασία ορίου" onClick={() => setEditing(true)} className="text-muted-foreground hover:text-white">
            <Pencil className="w-4 h-4" />
          </button>
        )}
      </div>

      {editing ? (
        <div className="flex items-center gap-2">
          <span className="text-white font-bold">€</span>
          <input
            type="number"
            aria-label="Ημερήσιο όριο σε ευρώ"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="bg-muted text-white font-bold rounded-lg px-3 py-2 text-sm w-full border border-border outline-none focus:border-[#F59E0B]"
            autoFocus
          />
        </div>
      ) : (
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-extrabold text-white">€{spent.toFixed(2)}</span>
          <span className="text-muted-foreground text-sm font-semibold">/ €{limit}</span>
        </div>
      )}

      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${pct > 80 ? "bg-red-500" : "bg-[#F59E0B]"}`}
          style={{ width: `${pct}%` } as React.CSSProperties}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        Απομένουν <span className="text-white font-bold">€{Math.max(limit - spent, 0).toFixed(2)}</span> για σήμερα
      </p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CardPage() {
  const [frozen, setFrozen] = useState(MOCK_CARD.frozen);
  const [showFull, setShowFull] = useState(false);
  const [limit, setLimit] = useState(MOCK_CARD.spendingLimit);

  return (
    <div className="py-4 flex flex-col gap-5 animate-fade-in">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-white mb-0.5">Κάρτα</h2>
        <p className="text-muted-foreground text-sm">Virtual κάρτα & ρυθμίσεις</p>
      </div>

      {/* Virtual Card */}
      <VirtualCard frozen={frozen} showFull={showFull} />

      {/* Actions row */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setShowFull((v) => !v)}
          className="flex items-center justify-center gap-2 bg-card border border-border rounded-2xl py-3 text-sm font-bold text-white hover:bg-card/80 transition-colors"
        >
          {showFull ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          {showFull ? "Απόκρυψη" : "Εμφάνιση"}
        </button>
        <button
          type="button"
          onClick={() => setFrozen((v) => !v)}
          className={`flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-bold transition-all ${
            frozen
              ? "bg-sky-500/20 border border-sky-500 text-sky-400"
              : "bg-card border border-border text-white hover:bg-card/80"
          }`}
        >
          <Snowflake className="w-4 h-4" />
          {frozen ? "Ξεπάγωμα" : "Πάγωμα"}
        </button>
      </div>

      {/* CVV info */}
      {showFull && (
        <div className="bg-card rounded-2xl p-4 border border-border flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">CVV</p>
            <p className="text-white font-bold font-mono">{MOCK_CARD.cvvReal}</p>
          </div>
        </div>
      )}

      {/* Spending limit */}
      <LimitEditor limit={limit} spent={MOCK_CARD.spentToday} onSave={setLimit} />

      {/* Status */}
      <div className="bg-card rounded-2xl p-4 border border-border flex items-center gap-3">
        <div className={`w-3 h-3 rounded-full shrink-0 ${frozen ? "bg-sky-400" : "bg-emerald-400"} animate-pulse`} />
        <div>
          <p className="text-sm font-bold text-white">{frozen ? "Κάρτα παγωμένη" : "Κάρτα ενεργή"}</p>
          <p className="text-xs text-muted-foreground">
            {frozen ? "Δεν γίνονται συναλλαγές" : "Έτοιμη για αγορές"}
          </p>
        </div>
        <Zap className={`w-4 h-4 ml-auto ${frozen ? "text-slate-500" : "text-emerald-400"}`} />
      </div>

      {/* Recent transactions */}
      <div>
        <h3 className="text-sm font-bold text-muted-foreground mb-3 uppercase tracking-wider">Πρόσφατες Συναλλαγές</h3>
        <div className="flex flex-col gap-2">
          {RECENT.map((t, i) => (
            <div key={i} className="flex items-center gap-3 bg-card rounded-xl px-4 py-3 border border-border">
              <div className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center shrink-0">
                <ShoppingBag className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">{t.merchant}</p>
                <p className="text-xs text-muted-foreground">{t.date}</p>
              </div>
              <span className="text-sm font-extrabold text-red-400">{t.amount.toFixed(2)}€</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
