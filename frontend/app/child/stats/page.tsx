"use client";

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const DONUT_DATA = [
  { name: "Φαγητό",       value: 38, color: "#F59E0B" },
  { name: "Gaming",       value: 22, color: "#818CF8" },
  { name: "Μεταφορές",   value: 12, color: "#06D6A0" },
  { name: "Shopping",    value: 18, color: "#00B4D8" },
  { name: "Άλλα",         value: 10, color: "#F87171" },
];

const BAR_DATA = [
  { day: "Δευ", amount: 4.5 },
  { day: "Τρι", amount: 12.0 },
  { day: "Τετ", amount: 3.0 },
  { day: "Πέμ", amount: 18.5 },
  { day: "Παρ", amount: 9.99 },
  { day: "Σαβ", amount: 6.0 },
  { day: "Κυρ", amount: 0 },
];

const HEALTH_SCORE = 72;

const BUCKETS = [
  { label: "Ξοδεύω",      pct: 62, color: "#F59E0B" },
  { label: "Αποταμιεύω", pct: 31, color: "#06D6A0" },
  { label: "Προσφέρω",   pct:  7, color: "#818CF8" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function HealthScore({ score }: { score: number }) {
  const color =
    score >= 80 ? "#06D6A0" : score >= 60 ? "#F59E0B" : score >= 40 ? "#fb923c" : "#F87171";
  const label =
    score >= 80
      ? "Εξαιρετικός! 🌟"
      : score >= 60
      ? "Καλός αποταμιευτής 👍"
      : score >= 40
      ? "Μπορείς καλύτερα 💪"
      : "Ας δουλέψουμε μαζί 🤝";

  const circumference = 2 * Math.PI * 44;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="bg-card rounded-2xl p-5 border border-border flex items-center gap-5">
      <div className="relative w-24 h-24 shrink-0">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle cx="50" cy="50" r="44" fill="none" stroke="#1E3A8A" strokeWidth="10" />
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.8s ease" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-extrabold text-white">{score}</span>
          <span className="text-[9px] text-muted-foreground font-bold">/ 100</span>
        </div>
      </div>
      <div>
        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">
          Financial Health Score
        </p>
        <p className="text-base font-extrabold text-white">{label}</p>
        <p className="text-xs text-muted-foreground mt-1">
          Βασίζεται σε αποταμίευση, missions & streak
        </p>
      </div>
    </div>
  );
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: { name: string; value: number }[] }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-xl px-3 py-2 text-xs text-white font-bold shadow-xl">
        {payload[0].name}: €{payload[0].value}
      </div>
    );
  }
  return null;
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function StatsPage() {
  return (
    <div className="py-4 flex flex-col gap-6 animate-fade-in">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-white mb-0.5">Στατιστικά</h2>
        <p className="text-muted-foreground text-sm">Εβδομαδιαία εικόνα των οικονομικών σου</p>
      </div>

      {/* Health Score */}
      <HealthScore score={HEALTH_SCORE} />

      {/* Donut chart */}
      <div className="bg-card rounded-2xl p-5 border border-border">
        <p className="text-sm font-bold text-white mb-4">Κατανομή Δαπανών</p>
        <div className="flex items-center gap-4">
          <div className="w-36 h-36 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={DONUT_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={38}
                  outerRadius={60}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {DONUT_DATA.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-2 flex-1">
            {DONUT_DATA.map((d) => (
              <div key={d.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                <span className="text-xs text-muted-foreground flex-1">{d.name}</span>
                <span className="text-xs font-bold text-white">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bar chart */}
      <div className="bg-card rounded-2xl p-5 border border-border">
        <p className="text-sm font-bold text-white mb-4">Εβδομαδιαίες Δαπάνες (€)</p>
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={BAR_DATA} barSize={20}>
              <XAxis
                dataKey="day"
                tick={{ fill: "#6b7280", fontSize: 11, fontWeight: 700 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "#1E3A8A33" }} />
              <Bar dataKey="amount" name="Δαπάνες" radius={[6, 6, 0, 0]}>
                {BAR_DATA.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={entry.amount === Math.max(...BAR_DATA.map((d) => d.amount)) ? "#F59E0B" : "#1d4ed8"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          Σύνολο εβδομάδας: <span className="text-white font-bold">€{BAR_DATA.reduce((a, d) => a + d.amount, 0).toFixed(2)}</span>
        </p>
      </div>

      {/* Bucket breakdown */}
      <div className="bg-card rounded-2xl p-5 border border-border">
        <p className="text-sm font-bold text-white mb-4">Κατανομή Buckets</p>
        <div className="flex flex-col gap-3">
          {BUCKETS.map((b) => (
            <div key={b.label}>
              <div className="flex justify-between mb-1">
                <span className="text-xs font-semibold text-white flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: b.color }} />
                  {b.label}
                </span>
                <span className="text-xs font-bold" style={{ color: b.color }}>
                  {b.pct}%
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${b.pct}%`, backgroundColor: b.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
