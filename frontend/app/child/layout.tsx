"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Target, GraduationCap, CreditCard, BarChart2 } from "lucide-react";

const navItems = [
  { href: "/child",          label: "Home",    icon: Home },
  { href: "/child/goals",    label: "Goals",   icon: Target },
  { href: "/child/academy",  label: "Academy", icon: GraduationCap },
  { href: "/child/card",     label: "Card",    icon: CreditCard },
  { href: "/child/stats",    label: "Stats",   icon: BarChart2 },
];

export default function ChildLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col max-w-[430px] mx-auto relative">
      {/* Top Bar */}
      <header className="flex items-center justify-between px-5 pt-6 pb-3">
        <div>
          <p className="text-xs text-muted-foreground font-semibold">Next Jr.</p>
          <h2 className="text-lg font-extrabold text-white">Γεια σου, Αλέξης! 👋</h2>
        </div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#1E3A8A] flex items-center justify-center text-white font-extrabold text-sm">
          Α
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1 overflow-y-auto pb-24 px-4">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-card border-t border-border px-2 py-2 z-50">
        <div className="flex items-center justify-around">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-colors ${
                  active
                    ? "text-[#F59E0B]"
                    : "text-muted-foreground hover:text-white"
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? "stroke-[2.5]" : "stroke-2"}`} />
                <span className="text-[10px] font-bold">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
