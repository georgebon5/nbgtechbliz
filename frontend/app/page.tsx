"use client";

import { useRouter } from "next/navigation";
import { Shield, Compass, BarChart3, ChevronRight } from "lucide-react";

type Role = {
  id: string;
  label: string;
  subtitle: string;
  icon: React.ReactNode;
  route: string;
  gradient: string;
  border: string;
  age: string;
};

const roles: Role[] = [
  {
    id: "parent",
    label: "Γονέας",
    subtitle: "Εποπτεία & οικογενειακός έλεγχος",
    icon: <Shield className="w-7 h-7" />,
    route: "/parent",
    gradient: "from-[#1E3A8A] to-[#1e4fc4]",
    border: "border-[#1E3A8A]/60",
    age: "18+",
  },
  {
    id: "explorer",
    label: "Explorer",
    subtitle: "Μάθε και κέρδισε coins!",
    icon: <Compass className="w-7 h-7" />,
    route: "/child",
    gradient: "from-[#1E3A8A] to-[#d97706]",
    border: "border-[#F59E0B]/60",
    age: "8–12",
  },
  {
    id: "navigator",
    label: "Navigator",
    subtitle: "Επένδυσε, ανάλυσε, εξελίξου",
    icon: <BarChart3 className="w-7 h-7" />,
    route: "/child",
    gradient: "from-[#1E3A8A] to-[#0891b2]",
    border: "border-[#00B4D8]/60",
    age: "13–17",
  },
];

export default function LoginPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-10">
      {/* Logo */}
      <div className="mb-10 flex flex-col items-center gap-2 animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-[#1E3A8A] flex items-center justify-center shadow-lg shadow-[#1E3A8A]/40">
          <span className="text-white text-2xl font-extrabold tracking-tight">N</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Next Jr. <span className="text-[#F59E0B]">by NBG</span>
        </h1>
        <p className="text-muted-foreground text-sm">
          Η πρώτη youth banking εφαρμογή της Εθνικής Τράπεζας
        </p>
      </div>

      {/* Role Selector */}
      <div className="w-full max-w-sm flex flex-col gap-4 animate-fade-in">
        <p className="text-center text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-2">
          Επίλεξε ρόλο
        </p>

        {roles.map((role) => (
          <button
            key={role.id}
            type="button"
            onClick={() => router.push(role.route)}
            className={`
              group relative flex items-center gap-4 p-5 rounded-2xl
              bg-card border ${role.border}
              hover:scale-[1.02] active:scale-[0.98]
              transition-all duration-200 text-left w-full
              hover:shadow-lg hover:shadow-black/30
            `}
          >
            <div
              className={`w-14 h-14 rounded-xl bg-gradient-to-br ${role.gradient}
                flex items-center justify-center text-white flex-shrink-0 shadow-md`}
            >
              {role.icon}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg text-white">{role.label}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-semibold">
                  {role.age}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-0.5">{role.subtitle}</p>
            </div>

            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-white transition-colors flex-shrink-0" />
          </button>
        ))}
      </div>

      <p className="mt-10 text-xs text-muted-foreground/40">
        © 2025 National Bank of Greece · GDPR Compliant
      </p>
    </main>
  );
}
