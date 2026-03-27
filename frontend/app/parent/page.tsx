"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Snowflake, Send, ChevronRight, TrendingUp, Flame, AlertTriangle, Star, Zap, AlertCircle, ShoppingBag } from "lucide-react";
import { MOCK_CHILDREN, MOCK_ALERTS, type Child, type CardStatus } from "@/lib/mock-data";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const MOOD_CONFIG = {
  green:  { dot: "bg-[#06D6A0]", text: "text-[#06D6A0]",  label: "Εντός ορίων" },
  yellow: { dot: "bg-[#F59E0B]", text: "text-[#F59E0B]",  label: "Κοντά στο όριο" },
  red:    { dot: "bg-[#FF6B6B]", text: "text-[#FF6B6B]",  label: "Υπέρβαση" },
};

function totalBalance(children: Child[]) {
  return children.reduce((sum, c) => sum + c.balance, 0);
}

// ─── Child Detail Drawer ───────────────────────────────────────────────────────

function ChildDetailDrawer({
  child,
  onClose,
  onFreezeToggle,
}: {
  child: Child;
  onClose: () => void;
  onFreezeToggle: (id: string, status: CardStatus) => void;
}) {
  const frozen = child.cardStatus === "frozen";
  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end" onClick={onClose}>
      <div
        className="bg-[#141828] rounded-t-3xl border-t border-border p-5 max-h-[85vh] overflow-y-auto animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle */}
        <div className="w-10 h-1 bg-border rounded-full mx-auto mb-5" />

        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#003841] to-[#00DEFA] flex items-center justify-center text-white font-extrabold text-lg">
            {child.avatar}
          </div>
          <div>
            <p className="font-extrabold text-white text-lg">{child.name}</p>
            <p className="text-xs text-muted-foreground capitalize">{child.role} · {child.age} χρονών</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-xl font-extrabold text-white">€{child.balance.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">υπόλοιπο</p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { label: "Σήμερα", value: `€${child.spendingToday.toFixed(2)}`, sub: `/ €${child.spendingLimit}` },
            { label: "Missions", value: child.missionsCompleted.toString(), sub: "εβδ." },
            { label: "Streak", value: `${child.streakDays}`, sub: "μέρες" },
          ].map((s) => (
            <div key={s.label} className="bg-muted rounded-2xl p-3 text-center">
              <p className="text-lg font-extrabold text-white">{s.value}<span className="text-xs text-muted-foreground font-normal ml-0.5">{s.sub}</span></p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* 4 Buckets */}
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Κατανομή</p>
        <div className="space-y-2 mb-5">
          {child.buckets.map((b) => (
            <div key={b.id} className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full shrink-0 mt-0.5" style={{ backgroundColor: b.color }} />
              <div className="flex-1">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white font-semibold">{b.label}</span>
                  <span className="text-muted-foreground">€{b.amount.toFixed(2)} · {b.pct}%</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${b.pct}%`, backgroundColor: b.color }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Transactions */}
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Πρόσφατες κινήσεις</p>
        <div className="bg-muted rounded-2xl overflow-hidden mb-5">
          {child.recentTransactions.map((tx, i) => (
            <div key={tx.id} className={`flex items-center gap-3 px-4 py-3 ${i < child.recentTransactions.length - 1 ? "border-b border-border" : ""}`}>
              <div className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center shrink-0">
                <ShoppingBag className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate" style={{ color: "#162020" }}>{tx.merchant}</p>
                <p className="text-[10px] text-muted-foreground">{tx.time}</p>
              </div>
              <p className={`text-sm font-extrabold ${tx.amount > 0 ? "text-[#06D6A0]" : "text-white"}`}>
                {tx.amount > 0 ? "+" : ""}€{Math.abs(tx.amount).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onFreezeToggle(child.id, frozen ? "active" : "frozen")}
            className={`flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm transition-all ${
              frozen
                ? "bg-[#06D6A0]/20 text-[#06D6A0] border border-[#06D6A0]/40"
                : "bg-[#00DEFA]/10 text-[#00DEFA] border border-[#00DEFA]/30 hover:bg-[#00DEFA]/20"
            }`}
          >
            <Snowflake className="w-4 h-4" />
            {frozen ? "Απόψυξη" : "Πάγωμα κάρτας"}
          </button>
          <Link href="/parent/send">
            <button type="button" className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#003841] text-white font-bold text-sm hover:bg-[#1e4fc4] transition-colors">
              <Send className="w-4 h-4" />
              Αποστολή €
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

// ─── Child Card ───────────────────────────────────────────────────────────────

function ChildCard({ child, onSelect }: { child: Child; onSelect: () => void }) {
  const mood = MOOD_CONFIG[child.mood];
  const frozen = child.cardStatus === "frozen";
  const spendPct = Math.min((child.spendingToday / child.spendingLimit) * 100, 100);

  return (
    <div
      className="bg-card rounded-2xl border border-border p-5 cursor-pointer hover:border-[#003841]/50 transition-all active:scale-[0.98]"
      onClick={onSelect}
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#003841] to-[#00DEFA] flex items-center justify-center text-white font-extrabold">
            {child.avatar}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="font-extrabold text-white">{child.name}</p>
              {frozen && (
                <span className="text-[9px] bg-[#00DEFA]/20 text-[#00DEFA] px-1.5 py-0.5 rounded-full font-bold flex items-center gap-0.5">
                  <Snowflake className="w-2.5 h-2.5" /> Παγωμένη
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground capitalize">{child.role} · {child.lastActivity}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xl font-extrabold text-white">€{child.balance.toFixed(2)}</p>
        </div>
      </div>

      {/* Spending today bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-muted-foreground">Σήμερα</span>
          <span className={`font-bold ${mood.text}`}>€{child.spendingToday} / €{child.spendingLimit}</span>
        </div>
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${spendPct}%`, backgroundColor: child.mood === "green" ? "#06D6A0" : child.mood === "yellow" ? "#F59E0B" : "#FF6B6B" }}
          />
        </div>
      </div>

      {/* Bottom row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className={`w-2 h-2 rounded-full ${mood.dot}`} />
          <span className={`text-xs font-semibold ${mood.text}`}>{mood.label}</span>
        </div>
        <div className="flex items-center gap-3 text-muted-foreground">
          <div className="flex items-center gap-1 text-xs">
            <Flame className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>{child.streakDays}</span>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <TrendingUp className="w-3.5 h-3.5 text-[#06D6A0]" />
            <span>{child.missionsCompleted} missions</span>
          </div>
          <ChevronRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}

// ─── Alerts Feed ─────────────────────────────────────────────────────────────

const ALERT_ICON: Record<string, { Icon: React.ElementType; color: string }> = {
  limit_exceeded: { Icon: AlertTriangle, color: "#FF6B6B" },
  unusual:        { Icon: AlertCircle,  color: "#F59E0B" },
  milestone:      { Icon: Star,         color: "#06D6A0" },
  mission:        { Icon: Zap,          color: "#00DEFA" },
};

function AlertsFeed() {
  return (
    <div>
      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Smart Alerts</p>
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        {MOCK_ALERTS.map((alert, i) => {
          const cfg = ALERT_ICON[alert.type] ?? { Icon: AlertCircle, color: "#5A7A7A" };
          return (
            <div key={alert.id} className={`flex items-start gap-3 px-4 py-3 ${i < MOCK_ALERTS.length - 1 ? "border-b border-border" : ""}`}>
              <cfg.Icon className="w-4 h-4 mt-0.5 shrink-0" style={{ color: cfg.color }} />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white font-semibold leading-snug">{alert.message}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{alert.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Weekly Report ────────────────────────────────────────────────────────────

function WeeklyReport() {
  return (
    <div className="bg-card rounded-2xl border border-[#003841]/40 p-4">
      <div className="flex justify-between items-center mb-3">
        <p className="text-xs font-bold text-[#00DEFA] uppercase tracking-wider">Εβδομαδιαία Έκθεση</p>
        <p className="text-[10px] text-muted-foreground">21–27 Μαρ</p>
      </div>
      {MOCK_CHILDREN.map((c) => (
        <div key={c.id} className="flex items-center gap-2 py-2 border-t border-border first:border-t-0">
          <span className="font-bold text-sm text-white w-14">{c.name}</span>
          <div className="flex gap-3 text-xs text-muted-foreground flex-wrap">
            <span className="text-[#FF6B6B]">Δαπάνες €{c.spendingToday}</span>
            <span className="text-[#06D6A0]">Αποτ. €{c.buckets[1].amount.toFixed(0)}</span>
            <span className="text-[#F59E0B]">{c.missionsCompleted} missions</span>
          </div>
        </div>
      ))}
      <button type="button" className="mt-3 w-full text-xs text-[#00DEFA] font-semibold py-2 rounded-xl bg-[#00DEFA]/10 hover:bg-[#00DEFA]/20 transition-colors">
        Αναλυτική έκθεση →
      </button>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ParentOverview() {
  const [children, setChildren] = useState(MOCK_CHILDREN);
  const [selectedChild, setSelectedChild] = useState<Child | null>(null);

  async function handleFreezeToggle(id: string, newStatus: CardStatus) {
    // Optimistic update
    setChildren((prev) =>
      prev.map((c) => (c.id === id ? { ...c, cardStatus: newStatus } : c))
    );
    if (selectedChild?.id === id) {
      setSelectedChild((prev) => prev ? { ...prev, cardStatus: newStatus } : null);
    }
    // Sync to API
    try {
      await fetch(`/api/card/${id}/freeze`, { method: "POST" });
    } catch (_) {}
  }

  const total = totalBalance(children);

  return (
    <div className="py-4 space-y-5 animate-fade-in">
      {/* Family Balance */}
      <div className="rounded-2xl bg-gradient-to-br from-[#003841] to-[#002E39] p-6 shadow-xl shadow-[#003841]/30">
        <p className="text-sm text-white/60 font-semibold">Οικογενειακό υπόλοιπο</p>
        <p className="text-4xl font-extrabold text-white mt-1">
          €{total.toFixed(2).replace(".", ",")}
        </p>
        <p className="text-xs text-white/40 mt-2">{children.length} παιδιά</p>
      </div>

      {/* Children Cards */}
      <div>
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Τα παιδιά μου</p>
        <div className="space-y-3">
          {children.map((child) => (
            <ChildCard
              key={child.id}
              child={child}
              onSelect={() => setSelectedChild(child)}
            />
          ))}
        </div>
      </div>

      <AlertsFeed />
      <WeeklyReport />

      {/* Child Detail Drawer */}
      {selectedChild && (
        <ChildDetailDrawer
          child={selectedChild}
          onClose={() => setSelectedChild(null)}
          onFreezeToggle={handleFreezeToggle}
        />
      )}
    </div>
  );
}
