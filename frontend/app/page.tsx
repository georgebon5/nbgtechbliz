"use client";

import { useRouter } from "next/navigation";
import { Users, User, Lock, Building2, ShieldCheck, ChevronRight } from "lucide-react";

const roles = [
  {
    id: "parent",
    Icon: Users,
    label: "Γονέας",
    subtitle: "Εποπτεία & οικογενειακός έλεγχος",
    route: "/parent",
    accent: "#003087",
    glow: "rgba(0,48,135,0.35)",
    border: "rgba(0,48,135,0.5)",
  },
  {
    id: "child",
    Icon: User,
    label: "Παιδί",
    subtitle: "Μάθε, αποταμίευε και κέρδισε βραβεία",
    route: "/child",
    accent: "#00B4D8",
    glow: "rgba(0,180,216,0.25)",
    border: "rgba(0,180,216,0.45)",
  },
];

const TRUST_BADGES = [
  { Icon: Lock, label: "GDPR" },
  { Icon: Building2, label: "NBG" },
  { Icon: ShieldCheck, label: "Ασφαλής" },
];

export default function LoginPage() {
  const router = useRouter();

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-5 py-12 relative overflow-hidden"
      style={{ background: "radial-gradient(ellipse at 20% 20%, rgba(0,48,135,0.18) 0%, transparent 55%), radial-gradient(ellipse at 80% 80%, rgba(0,180,216,0.12) 0%, transparent 55%), #08091A" }}
    >
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, rgba(0,48,135,0.6) 0%, transparent 70%)", filter: "blur(40px)" }} />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, rgba(0,180,216,0.5) 0%, transparent 70%)", filter: "blur(40px)" }} />
      </div>

      {/* Logo */}
      <div className="mb-12 flex flex-col items-center gap-4 animate-fade-up relative">
        {/* NBG Badge */}
        <div className="relative animate-glow">
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center shadow-2xl"
            style={{ background: "linear-gradient(135deg, #003087 0%, #1E4FC2 50%, #00B4D8 100%)" }}
          >
            <span className="text-white font-black text-3xl tracking-tight" style={{ fontFamily: "Nunito, sans-serif" }}>N</span>
          </div>
          {/* Gold ring */}
          <div className="absolute -inset-1 rounded-3xl opacity-40"
            style={{ border: "1px solid #F5C842", boxShadow: "0 0 20px rgba(245,200,66,0.3)" }} />
        </div>

        <div className="text-center">
          <h1 className="text-4xl font-black tracking-tight text-white">
            Next Jr.{" "}
            <span className="text-gold">by NBG</span>
          </h1>
          <p className="text-[#5C6B8A] text-sm mt-1.5 font-semibold">
            Η πρώτη youth banking εφαρμογή της Εθνικής Τράπεζας
          </p>
        </div>

        {/* Trust badges */}
        <div className="flex items-center gap-3 mt-1">
          {TRUST_BADGES.map(({ Icon, label }) => (
            <span
              key={label}
              className="flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full"
              style={{ background: "rgba(255,255,255,0.05)", color: "#5C6B8A", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <Icon className="w-3 h-3" />
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Role cards */}
      <div className="w-full max-w-sm flex flex-col gap-3">
        <p className="text-center text-xs text-[#5C6B8A] font-bold uppercase tracking-widest mb-1">
          Επίλεξε τύπο λογαριασμού
        </p>

        {roles.map((role, i) => (
          <button
            key={role.id}
            type="button"
            onClick={() => router.push(role.route)}
            className="press animate-fade-up w-full text-left"
            style={{
              animationDelay: `${0.1 + i * 0.08}s`,
              opacity: 0,
            }}
          >
            <div
              className="relative flex items-center gap-4 p-5 rounded-2xl overflow-hidden transition-all duration-200 hover:scale-[1.015]"
              style={{
                background: "rgba(15,22,41,0.8)",
                border: `1px solid ${role.border}`,
                boxShadow: `0 4px 30px ${role.glow}`,
                backdropFilter: "blur(12px)",
              }}
            >
              {/* Left accent bar */}
              <div className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full" style={{ background: role.accent }} />

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg"
                style={{ background: `linear-gradient(135deg, ${role.accent}22 0%, ${role.accent}44 100%)`, border: `1px solid ${role.accent}44` }}
              >
                <role.Icon className="w-6 h-6" style={{ color: role.accent }} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-black text-lg text-white">{role.label}</span>
                </div>
                <p className="text-sm text-[#5C6B8A] font-semibold">{role.subtitle}</p>
              </div>

              <ChevronRight className="w-5 h-5 flex-shrink-0" style={{ color: role.accent }} />
            </div>
          </button>
        ))}
      </div>

      <p className="mt-10 text-[11px] text-[#5C6B8A]/50 font-semibold relative">
        © 2026 National Bank of Greece · GDPR Compliant · Regulated by Bank of Greece
      </p>
    </main>
  );
}
