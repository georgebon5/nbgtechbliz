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
    accent: "#002E39",
    bg: "rgba(0,46,57,0.06)",
    border: "rgba(0,46,57,0.15)",
  },
  {
    id: "child",
    Icon: User,
    label: "Παιδί",
    subtitle: "Μάθε, αποταμίευε και κέρδισε βραβεία",
    route: "/child",
    accent: "#00D4E0",
    bg: "rgba(0,212,224,0.08)",
    border: "rgba(0,212,224,0.3)",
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
      style={{ background: "linear-gradient(160deg, #C8F0F0 0%, #E8FAFA 35%, #F5FDFD 70%, #FFFFFF 100%)" }}
    >
      {/* Soft ambient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full opacity-40"
          style={{ background: "radial-gradient(circle, rgba(0,212,224,0.35) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full opacity-30"
          style={{ background: "radial-gradient(circle, rgba(0,46,57,0.2) 0%, transparent 70%)", filter: "blur(60px)" }} />
      </div>

      {/* Logo */}
      <div className="mb-10 flex flex-col items-center gap-4 animate-fade-up relative">
        <div className="relative animate-glow">
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center shadow-xl"
            style={{ background: "linear-gradient(135deg, #002E39 0%, #006D77 50%, #00D4E0 100%)" }}
          >
            <span className="text-white font-black text-3xl tracking-tight">N</span>
          </div>
          <div className="absolute -inset-1 rounded-3xl opacity-30"
            style={{ border: "2px solid #00D4E0", boxShadow: "0 0 24px rgba(0,212,224,0.4)" }} />
        </div>

        <div className="text-center">
          <h1 className="text-4xl font-black tracking-tight" style={{ color: "#002E39" }}>
            Next Jr.{" "}
            <span style={{ color: "#00D4E0" }}>by NBG</span>
          </h1>
          <p className="text-sm mt-1.5 font-semibold" style={{ color: "#5A7A7A" }}>
            Η πρώτη youth banking εφαρμογή της Εθνικής Τράπεζας
          </p>
        </div>

        {/* Trust badges */}
        <div className="flex items-center gap-3 mt-1">
          {TRUST_BADGES.map(({ Icon, label }) => (
            <span
              key={label}
              className="flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full"
              style={{ background: "rgba(0,46,57,0.07)", color: "#5A7A7A", border: "1px solid rgba(0,46,57,0.12)" }}
            >
              <Icon className="w-3 h-3" />
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Role cards */}
      <div className="w-full max-w-sm flex flex-col gap-3">
        <p className="text-center text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "#5A7A7A" }}>
          Επίλεξε τύπο λογαριασμού
        </p>

        {roles.map((role, i) => (
          <button
            key={role.id}
            type="button"
            onClick={() => router.push(role.route)}
            className="press animate-fade-up w-full text-left"
            style={{ animationDelay: `${0.1 + i * 0.08}s`, opacity: 0 }}
          >
            <div
              className="relative flex items-center gap-4 p-5 rounded-2xl overflow-hidden transition-all duration-200 hover:scale-[1.015] shadow-sm hover:shadow-md"
              style={{
                background: role.bg,
                border: `1.5px solid ${role.border}`,
                backdropFilter: "blur(8px)",
              }}
            >
              <div className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full" style={{ background: role.accent }} />

              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm"
                style={{ background: `${role.accent}18`, border: `1px solid ${role.accent}30` }}
              >
                <role.Icon className="w-6 h-6" style={{ color: role.accent }} />
              </div>

              <div className="flex-1 min-w-0">
                <span className="font-black text-lg block mb-0.5" style={{ color: "#002E39" }}>{role.label}</span>
                <p className="text-sm font-semibold" style={{ color: "#5A7A7A" }}>{role.subtitle}</p>
              </div>

              <ChevronRight className="w-5 h-5 flex-shrink-0" style={{ color: role.accent }} />
            </div>
          </button>
        ))}
      </div>

      <p className="mt-10 text-[11px] font-semibold relative" style={{ color: "#5A7A7A" }}>
        © 2026 National Bank of Greece · GDPR Compliant · Regulated by Bank of Greece
      </p>
    </main>
  );
}
