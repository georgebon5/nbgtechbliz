"use client";

import { useState } from "react";
import { Bell, Shield, CreditCard, ChevronRight, Check } from "lucide-react";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const CHILDREN = [
  { id: "child-1", name: "Νίκος",  age: 10, avatar: "Ν", dailyLimit: 10,  weeklyLimit: 30,  allowance: 20,  payday: "Παρασκευή" },
  { id: "child-2", name: "Μαρία", age: 15, avatar: "Μ", dailyLimit: 30,  weeklyLimit: 100, allowance: 50,  payday: "Παρασκευή" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function ChildLimitsCard({ child }: { child: (typeof CHILDREN)[0] }) {
  const [daily,   setDaily]   = useState(child.dailyLimit);
  const [weekly,  setWeekly]  = useState(child.weeklyLimit);
  const [saved,   setSaved]   = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="bg-card rounded-2xl p-4 border border-border flex flex-col gap-4">
      {/* Child header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#00B4D8] flex items-center justify-center text-white font-extrabold text-sm shrink-0">
          {child.avatar}
        </div>
        <div>
          <p className="text-sm font-extrabold text-white">{child.name}</p>
          <p className="text-xs text-muted-foreground">{child.age} ετών</p>
        </div>
      </div>

      {/* Limits */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-xs text-muted-foreground font-semibold">Ημερήσιο Όριο (€)</label>
          <input
            type="number"
            value={daily}
            onChange={(e) => setDaily(Number(e.target.value))}
            className="bg-muted text-white font-bold rounded-xl px-3 py-2 text-sm border border-border outline-none focus:border-[#F59E0B] w-full"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs text-muted-foreground font-semibold">Εβδομαδιαίο Όριο (€)</label>
          <input
            type="number"
            value={weekly}
            onChange={(e) => setWeekly(Number(e.target.value))}
            className="bg-muted text-white font-bold rounded-xl px-3 py-2 text-sm border border-border outline-none focus:border-[#F59E0B] w-full"
          />
        </div>
      </div>

      {/* Allowance info */}
      <div className="flex items-center justify-between bg-muted rounded-xl px-3 py-2">
        <span className="text-xs text-muted-foreground">Χαρτζιλίκι</span>
        <span className="text-xs font-bold text-white">€{child.allowance} / {child.payday}</span>
      </div>

      <button
        type="button"
        onClick={handleSave}
        className={`w-full py-2.5 rounded-xl text-sm font-extrabold transition-all flex items-center justify-center gap-2 ${
          saved
            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
            : "bg-[#1E3A8A] text-white hover:bg-[#1d4ed8]"
        }`}
      >
        {saved ? <><Check className="w-4 h-4" /> Αποθηκεύτηκε!</> : "Αποθήκευση"}
      </button>
    </div>
  );
}

function ToggleRow({ label, sublabel, defaultOn = false }: { label: string; sublabel: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      type="button"
      onClick={() => setOn((v) => !v)}
      className="w-full flex items-center justify-between py-3 border-b border-border last:border-0"
    >
      <div className="text-left">
        <p className="text-sm font-bold text-white">{label}</p>
        <p className="text-xs text-muted-foreground">{sublabel}</p>
      </div>
      <div className={`w-11 h-6 rounded-full transition-colors shrink-0 relative ${on ? "bg-[#1E3A8A]" : "bg-muted"}`}>
        <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${on ? "left-5" : "left-0.5"}`} />
      </div>
    </button>
  );
}

function SectionCard({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 text-[#F59E0B]" />
        <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">{title}</h3>
      </div>
      {children}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SettingsPage() {
  return (
    <div className="py-4 flex flex-col gap-7 animate-fade-in">
      <div>
        <h2 className="text-2xl font-extrabold text-white mb-0.5">Ρυθμίσεις ⚙️</h2>
        <p className="text-muted-foreground text-sm">Όρια, ειδοποιήσεις & ασφάλεια</p>
      </div>

      {/* Spending limits per child */}
      <SectionCard title="Όρια Δαπανών" icon={CreditCard}>
        {CHILDREN.map((c) => <ChildLimitsCard key={c.id} child={c} />)}
      </SectionCard>

      {/* Notifications */}
      <SectionCard title="Ειδοποιήσεις" icon={Bell}>
        <div className="bg-card rounded-2xl px-4 border border-border">
          <ToggleRow label="Αιτήματα χρημάτων"    sublabel="Όταν ένα παιδί ζητά χρήματα"          defaultOn={true} />
          <ToggleRow label="Μεγάλες Αγορές"         sublabel="Συναλλαγές άνω των €10"               defaultOn={true} />
          <ToggleRow label="Level Up παιδιού"        sublabel="Όταν ανεβαίνει επίπεδο"              defaultOn={true} />
          <ToggleRow label="Εβδομαδιαία Αναφορά"    sublabel="Κάθε Κυριακή στις 18:00"              defaultOn={false} />
          <ToggleRow label="Ειδοποιήσεις Δωρεάς"   sublabel="Όταν γίνεται δωρεά από Give bucket"   defaultOn={true} />
        </div>
      </SectionCard>

      {/* Security */}
      <SectionCard title="Ασφάλεια" icon={Shield}>
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          {[
            { label: "Αλλαγή PIN",           sub: "4ψήφιο PIN για γρήγορη πρόσβαση" },
            { label: "Biometric Login",       sub: "Face ID / Touch ID" },
            { label: "Teach Mode",            sub: "Εξηγεί κάθε ενέργεια στο παιδί" },
            { label: "Αναφορά Προβλήματος",   sub: "Επικοινωνία με NBG support" },
          ].map(({ label, sub }) => (
            <button
              key={label}
              type="button"
              className="w-full flex items-center justify-between px-4 py-3.5 border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
            >
              <div className="text-left">
                <p className="text-sm font-bold text-white">{label}</p>
                <p className="text-xs text-muted-foreground">{sub}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          ))}
        </div>
      </SectionCard>

      {/* App version */}
      <p className="text-center text-xs text-muted-foreground pb-2">
        Next Jr. by NBG · v1.0.0-hackathon
      </p>
    </div>
  );
}
