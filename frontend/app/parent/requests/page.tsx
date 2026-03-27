"use client";

import React, { useState } from "react";
import { Check, X, Clock, AlertTriangle, Star, Zap, AlertCircle } from "lucide-react";
import { MOCK_REQUESTS, MOCK_ALERTS, type MoneyRequest, type RequestStatus } from "@/lib/mock-data";

// ─── Request Card ─────────────────────────────────────────────────────────────

function RequestCard({
  req,
  onRespond,
}: {
  req: MoneyRequest;
  onRespond: (id: string, action: "approved" | "rejected") => void;
}) {
  const isPending = req.status === "pending";

  return (
    <div
      className={`bg-card rounded-2xl border p-5 transition-all ${
        isPending ? "border-[#F59E0B]/40" : req.status === "approved" ? "border-[#06D6A0]/30 opacity-70" : "border-border opacity-50"
      }`}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#003841] to-[#00DEFA] flex items-center justify-center text-white font-extrabold flex-shrink-0">
          {req.childAvatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="font-extrabold text-white">{req.childName}</p>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" /> {req.requestedAt}
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">
            &ldquo;{req.reason}&rdquo;
          </p>
        </div>
        <p className="text-2xl font-extrabold text-white flex-shrink-0">€{req.amount}</p>
      </div>

      {/* Context */}
      <div className="bg-muted rounded-xl px-3 py-2 mb-4">
        <p className="text-xs text-muted-foreground">
          Τελευταίο αίτημα:{" "}
          <span className="text-white font-semibold">€{req.lastRequestAmount}</span>
          {" "}πριν{" "}
          <span className="text-white font-semibold">{req.lastRequestDaysAgo} μέρες</span>
        </p>
      </div>

      {/* Actions */}
      {isPending ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onRespond(req.id, "rejected")}
            className="flex items-center justify-center gap-2 py-3 rounded-xl border border-[#FF6B6B]/40 text-[#FF6B6B] font-bold text-sm hover:bg-[#FF6B6B]/10 transition-colors"
          >
            <X className="w-4 h-4" /> Απόρριψη
          </button>
          <button
            type="button"
            onClick={() => onRespond(req.id, "approved")}
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#06D6A0] text-white font-bold text-sm hover:bg-[#06D6A0]/90 transition-colors"
          >
            <Check className="w-4 h-4" /> Έγκριση
          </button>
        </div>
      ) : (
        <div className={`text-center py-2 rounded-xl text-sm font-bold ${
          req.status === "approved" ? "bg-[#06D6A0]/10 text-[#06D6A0]" : "bg-[#FF6B6B]/10 text-[#FF6B6B]"
        }`}>
          {req.status === "approved" ? "Εγκρίθηκε — €" + req.amount + " στάλθηκαν" : "Απορρίφθηκε"}
        </div>
      )}
    </div>
  );
}

// ─── Alerts Feed ─────────────────────────────────────────────────────────────

const ALERT_CFG: Record<string, { Icon: React.ElementType; color: string; border: string }> = {
  limit_exceeded: { Icon: AlertTriangle, color: "#FF6B6B", border: "border-l-[#FF6B6B]" },
  unusual:        { Icon: AlertCircle,  color: "#F59E0B", border: "border-l-[#F59E0B]" },
  milestone:      { Icon: Star,         color: "#06D6A0", border: "border-l-[#06D6A0]" },
  mission:        { Icon: Zap,          color: "#00DEFA", border: "border-l-[#00DEFA]" },
};

function AlertsFeed() {
  return (
    <div>
      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Smart Alerts</p>
      <div className="space-y-2">
        {MOCK_ALERTS.map((alert) => {
          const cfg = ALERT_CFG[alert.type] ?? { Icon: AlertCircle, color: "#5A7A7A", border: "border-l-border" };
          return (
            <div
              key={alert.id}
              className={`bg-card rounded-2xl border border-border border-l-4 ${cfg.border} px-4 py-3 flex items-start gap-3`}
            >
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

// ─── Weekly Report Card ───────────────────────────────────────────────────────

function WeeklyReport() {
  const rows = [
    { name: "Νίκος",  spent: 23, saved: 8,  missions: 3 },
    { name: "Μαρία",  spent: 15, saved: 12, missions: 5 },
  ];

  return (
    <div className="bg-card rounded-2xl border border-[#003841]/40 p-5">
      <div className="flex justify-between items-center mb-4">
        <p className="text-xs font-bold text-[#00DEFA] uppercase tracking-wider">Εβδομαδιαία Έκθεση</p>
        <p className="text-[10px] text-muted-foreground">21–27 Μαρ 2025</p>
      </div>
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.name} className="bg-muted rounded-xl p-3">
            <p className="text-sm font-extrabold text-white mb-2">{r.name}</p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-base font-extrabold text-[#FF6B6B]">€{r.spent}</p>
                <p className="text-[10px] text-muted-foreground">Ξόδεψε</p>
              </div>
              <div>
                <p className="text-base font-extrabold text-[#06D6A0]">€{r.saved}</p>
                <p className="text-[10px] text-muted-foreground">Αποτ/σε</p>
              </div>
              <div>
                <p className="text-base font-extrabold text-[#F59E0B]">{r.missions}</p>
                <p className="text-[10px] text-muted-foreground">Missions</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="mt-4 w-full text-xs text-[#00DEFA] font-semibold py-2.5 rounded-xl bg-[#00DEFA]/10 hover:bg-[#00DEFA]/20 transition-colors"
      >
        Αναλυτική έκθεση (PDF) →
      </button>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function RequestsPage() {
  const [requests, setRequests] = useState<MoneyRequest[]>(MOCK_REQUESTS);

  function handleRespond(id: string, action: RequestStatus) {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: action } : r))
    );
  }

  const pending  = requests.filter((r) => r.status === "pending");
  const resolved = requests.filter((r) => r.status !== "pending");

  return (
    <div className="py-4 space-y-5 animate-fade-in">
      <div>
        <h2 className="text-2xl font-extrabold text-white">Αιτήματα</h2>
        <p className="text-sm text-muted-foreground">Εγκρίσεις & ειδοποιήσεις</p>
      </div>

      {/* Pending */}
      {pending.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider">
            Εκκρεμή ({pending.length})
          </p>
          {pending.map((req) => (
            <RequestCard key={req.id} req={req} onRespond={handleRespond} />
          ))}
        </div>
      )}

      <AlertsFeed />
      <WeeklyReport />

      {/* Resolved */}
      {resolved.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Ιστορικό</p>
          {resolved.map((req) => (
            <RequestCard key={req.id} req={req} onRespond={handleRespond} />
          ))}
        </div>
      )}
    </div>
  );
}
