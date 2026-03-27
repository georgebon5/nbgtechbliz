"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Users, Send, Bell, Settings } from "lucide-react";

const navItems = [
  { href: "/parent",          label: "Οικογένεια", icon: Users },
  { href: "/parent/send",     label: "Στείλε",     icon: Send },
  { href: "/parent/requests", label: "Αιτήματα",   icon: Bell, badge: 2 },
  { href: "/parent/settings", label: "Ρυθμίσεις",  icon: Settings },
];

export default function ParentLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen flex flex-col max-w-[430px] mx-auto relative"
      style={{ background: "linear-gradient(180deg, #E0F8F8 0%, #F0FAFA 30%)" }}>
      <header className="flex items-center justify-between px-5 pt-7 pb-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest" style={{ color: "#5A7A7A" }}>Next by NBG</p>
          <h2 className="text-xl font-black mt-0.5" style={{ color: "#002E39" }}>Οικογένεια Παπαδόπουλου</h2>
        </div>
        <div className="w-11 h-11 rounded-2xl flex items-center justify-center font-black text-sm text-white shadow-lg"
          style={{ background: "linear-gradient(135deg, #002E39 0%, #005F6B 100%)" }}>Π</div>
      </header>
      <main className="flex-1 overflow-y-auto pb-28 px-4">{children}</main>
      <nav className="nav-frosted fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-2 py-2 z-50">
        <div className="flex items-center justify-around">
          {navItems.map(({ href, label, icon: Icon, badge }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href}
                className="flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all duration-200 relative"
                style={active ? { background: "rgba(0,212,224,0.12)", boxShadow: "0 0 12px rgba(0,212,224,0.2)" } : {}}>
                {badge && !active && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-black flex items-center justify-center">{badge}</span>
                )}
                <Icon className="w-5 h-5" style={{ color: active ? "#002E39" : "#5A7A7A", strokeWidth: active ? 2.5 : 2 }} />
                <span className="text-[10px] font-bold" style={{ color: active ? "#002E39" : "#5A7A7A" }}>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
