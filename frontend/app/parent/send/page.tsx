"use client";

import { useState } from "react";
import { Send, Plus, Check, Clock, CheckCheck } from "lucide-react";
import { MOCK_CHILDREN, MOCK_CHORES, type Chore } from "@/lib/mock-data";

const QUICK_CHORES = [
  { title: "Καθαριότητα δωματίου", reward: 2 },
  { title: "Τρέξε πλυντήριο",     reward: 3 },
  { title: "Μαγείρεψε γεύμα",     reward: 5 },
];

// ─── Instant Transfer Form ────────────────────────────────────────────────────

function InstantTransfer() {
  const [childId, setChildId] = useState(MOCK_CHILDREN[0].id);
  const [amount, setAmount]   = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent]       = useState(false);

  function handleSend() {
    if (!amount || parseFloat(amount) <= 0) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setAmount("");
      setMessage("");
    }, 2000);
  }

  return (
    <div className="bg-card rounded-2xl border border-border p-5 space-y-4">
      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Άμεση Αποστολή</p>

      {/* Child selector */}
      <div className="space-y-1.5">
        <label className="text-xs text-muted-foreground font-semibold">Σε ποιον</label>
        <div className="grid grid-cols-2 gap-2">
          {MOCK_CHILDREN.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setChildId(c.id)}
              className={`flex items-center gap-2 p-3 rounded-xl border transition-all ${
                childId === c.id
                  ? "border-[#1E3A8A] bg-[#1E3A8A]/20 text-white"
                  : "border-border bg-muted text-muted-foreground hover:border-border/80"
              }`}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1E3A8A] to-[#00B4D8] flex items-center justify-center text-white text-xs font-extrabold">
                {c.avatar}
              </div>
              <div className="text-left min-w-0">
                <p className="text-sm font-bold truncate">{c.name}</p>
                <p className="text-[10px] opacity-60">€{c.balance.toFixed(2)}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Amount */}
      <div className="space-y-1.5">
        <label className="text-xs text-muted-foreground font-semibold">Ποσό</label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold text-lg">€</span>
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0,00"
            className="w-full bg-muted border border-border rounded-xl pl-9 pr-4 py-3.5 text-white font-extrabold text-xl focus:outline-none focus:border-[#1E3A8A] transition-colors placeholder:text-muted-foreground"
          />
        </div>
        {/* Quick amounts */}
        <div className="flex gap-2 flex-wrap">
          {[5, 10, 15, 20].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setAmount(String(v))}
              className="text-xs px-3 py-1.5 rounded-lg bg-muted border border-border text-muted-foreground hover:text-white hover:border-[#1E3A8A] transition-colors font-semibold"
            >
              €{v}
            </button>
          ))}
        </div>
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <label className="text-xs text-muted-foreground font-semibold">Μήνυμα (προαιρετικό)</label>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder='π.χ. "Για τα σχολικά σου"'
          className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#1E3A8A] transition-colors placeholder:text-muted-foreground/60"
        />
      </div>

      <button
        type="button"
        onClick={handleSend}
        disabled={!amount || parseFloat(amount) <= 0}
        className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-extrabold text-sm transition-all ${
          sent
            ? "bg-[#06D6A0] text-white"
            : "bg-[#1E3A8A] text-white hover:bg-[#1e4fc4] disabled:opacity-40 disabled:cursor-not-allowed"
        }`}
      >
        {sent ? (
          <><CheckCheck className="w-4 h-4" /> Στάλθηκε!</>
        ) : (
          <><Send className="w-4 h-4" /> Αποστολή Τώρα</>
        )}
      </button>
    </div>
  );
}

// ─── Scheduled Allowance ──────────────────────────────────────────────────────

function ScheduledAllowance() {
  const [active, setActive] = useState(true);
  const [freq, setFreq]     = useState<"weekly" | "monthly" | "friday">("friday");
  const [amount, setAmount] = useState("15");

  const freqLabels = {
    weekly:  "Εβδομαδιαία",
    monthly: "Μηνιαία",
    friday:  "Κάθε Παρασκευή",
  };

  return (
    <div className="bg-card rounded-2xl border border-border p-5 space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Αυτόματο Χαρτζιλίκι</p>
        {/* Toggle */}
        <button
          type="button"
          title={active ? "Απενεργοποίηση χαρτζιλικιού" : "Ενεργοποίηση χαρτζιλικιού"}
          onClick={() => setActive((a) => !a)}
          className={`relative w-11 h-6 rounded-full transition-colors ${active ? "bg-[#1E3A8A]" : "bg-muted"}`}
        >
          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${active ? "left-6" : "left-1"}`} />
        </button>
      </div>

      <div className={`space-y-3 transition-opacity ${active ? "opacity-100" : "opacity-40 pointer-events-none"}`}>
        {/* Amount */}
        <div className="flex items-center gap-3">
          <span className="text-muted-foreground text-sm font-semibold w-12">Ποσό</span>
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">€</span>
            <input
              type="number"
              title="Ποσό χαρτζιλικιού"
              placeholder="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-muted border border-border rounded-xl pl-8 pr-3 py-2.5 text-white font-bold focus:outline-none focus:border-[#1E3A8A] transition-colors"
            />
          </div>
        </div>

        {/* Frequency */}
        <div className="space-y-1.5">
          <p className="text-xs text-muted-foreground font-semibold">Συχνότητα</p>
          <div className="flex gap-2">
            {(["friday", "weekly", "monthly"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFreq(f)}
                className={`flex-1 text-xs py-2 rounded-xl border font-semibold transition-all ${
                  freq === f
                    ? "border-[#1E3A8A] bg-[#1E3A8A]/20 text-white"
                    : "border-border text-muted-foreground hover:text-white"
                }`}
              >
                {freqLabels[f]}
              </button>
            ))}
          </div>
        </div>

        {active && (
          <p className="text-xs text-[#06D6A0] font-semibold bg-[#06D6A0]/10 rounded-xl px-3 py-2">
            ✅ €{amount} {freqLabels[freq].toLowerCase()} — επόμενη αποστολή: Παρ 28 Μαρ
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Chores Section ───────────────────────────────────────────────────────────

function ChoresSection() {
  const [chores, setChores] = useState<Chore[]>(MOCK_CHORES);
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newReward, setNewReward] = useState("2");
  const [newChildId, setNewChildId] = useState(MOCK_CHILDREN[0].id);

  const STATUS_CFG = {
    pending:  { label: "Εκκρεμεί",    icon: <Clock className="w-3.5 h-3.5" />,     color: "text-[#F59E0B]" },
    completed:{ label: "Ολοκληρώθηκε",icon: <Check className="w-3.5 h-3.5" />,     color: "text-[#00B4D8]" },
    approved: { label: "Εγκρίθηκε",   icon: <CheckCheck className="w-3.5 h-3.5" />,color: "text-[#06D6A0]" },
  };

  function approveChore(id: string) {
    setChores((prev) => prev.map((c) => c.id === id ? { ...c, status: "approved" } : c));
  }

  function addChore() {
    if (!newTitle) return;
    const child = MOCK_CHILDREN.find((c) => c.id === newChildId)!;
    setChores((prev) => [
      ...prev,
      {
        id: `chore_${Date.now()}`,
        childId: newChildId,
        childName: child.name,
        title: newTitle,
        rewardEur: parseFloat(newReward),
        rewardCoins: Math.round(parseFloat(newReward) * 20),
        status: "pending",
        dueDate: "Αύριο",
      },
    ]);
    setNewTitle("");
    setShowAdd(false);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Chores</p>
        <button
          type="button"
          onClick={() => setShowAdd((s) => !s)}
          className="flex items-center gap-1 text-xs text-[#00B4D8] font-bold hover:text-white transition-colors"
        >
          <Plus className="w-3.5 h-3.5" /> Νέο
        </button>
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="bg-card rounded-2xl border border-[#1E3A8A]/40 p-4 space-y-3 animate-fade-in">
          <p className="text-xs font-bold text-[#00B4D8]">Γρήγορη προσθήκη</p>
          <div className="flex gap-2 flex-wrap">
            {QUICK_CHORES.map((q) => (
              <button
                key={q.title}
                type="button"
                onClick={() => { setNewTitle(q.title); setNewReward(String(q.reward)); }}
                className={`text-xs px-3 py-1.5 rounded-lg border font-semibold transition-all ${
                  newTitle === q.title
                    ? "border-[#1E3A8A] bg-[#1E3A8A]/20 text-white"
                    : "border-border text-muted-foreground hover:text-white"
                }`}
              >
                {q.title} · €{q.reward}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Ή γράψε δικό σου τίτλο..."
            className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#1E3A8A] placeholder:text-muted-foreground/60"
          />
          <div className="grid grid-cols-2 gap-2">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold text-sm">€</span>
              <input
                type="number"
                title="Αμοιβή chore σε ευρώ"
                placeholder="0"
                value={newReward}
                onChange={(e) => setNewReward(e.target.value)}
                className="w-full bg-muted border border-border rounded-xl pl-7 pr-3 py-2.5 text-white font-bold focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>
            <select
              title="Επιλογή παιδιού"
              value={newChildId}
              onChange={(e) => setNewChildId(e.target.value)}
              className="bg-muted border border-border rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#1E3A8A]"
            >
              {MOCK_CHILDREN.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={addChore}
            disabled={!newTitle}
            className="w-full py-2.5 rounded-xl bg-[#1E3A8A] text-white font-bold text-sm hover:bg-[#1e4fc4] disabled:opacity-40 transition-colors"
          >
            Προσθήκη Chore
          </button>
        </div>
      )}

      {/* Chores list */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        {chores.map((chore, i) => {
          const cfg = STATUS_CFG[chore.status];
          return (
            <div
              key={chore.id}
              className={`flex items-center gap-3 px-4 py-3.5 ${i < chores.length - 1 ? "border-b border-border" : ""}`}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-bold text-white">{chore.title}</p>
                  <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded-full">{chore.childName}</span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className={`flex items-center gap-1 text-[11px] font-semibold ${cfg.color}`}>
                    {cfg.icon}{cfg.label}
                  </span>
                  <span className="text-[10px] text-muted-foreground">· {chore.dueDate}</span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm font-extrabold text-[#06D6A0]">€{chore.rewardEur}</p>
                {chore.status === "completed" ? (
                  <button
                    type="button"
                    onClick={() => approveChore(chore.id)}
                    className="mt-1 text-[10px] bg-[#06D6A0]/20 text-[#06D6A0] px-2 py-1 rounded-lg font-bold hover:bg-[#06D6A0]/30 transition-colors"
                  >
                    Έγκριση ✓
                  </button>
                ) : chore.status === "approved" ? (
                  <span className="text-[10px] text-muted-foreground">Πληρώθηκε</span>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function SendPage() {
  return (
    <div className="py-4 space-y-5 animate-fade-in">
      <div>
        <h2 className="text-2xl font-extrabold text-white">Αποστολή 💸</h2>
        <p className="text-sm text-muted-foreground">Χαρτζιλίκι, transfers & chores</p>
      </div>
      <InstantTransfer />
      <ScheduledAllowance />
      <ChoresSection />
    </div>
  );
}
