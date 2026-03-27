export default function DemoPage() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-8 p-8"
      style={{ background: "linear-gradient(135deg, #002E39 0%, #005F6B 50%, #00D4E0 100%)" }}
    >
      {/* Logo / title */}
      <div className="text-center">
        <p className="text-white/60 text-sm font-bold uppercase tracking-widest mb-1">NBG · Hackathon Demo</p>
        <h1 className="text-5xl font-black text-white">Next Jr.</h1>
        <p className="text-white/70 text-lg font-semibold mt-1">Η χρηματοοικονομική εκπαίδευση για παιδιά</p>
      </div>

      {/* QR Code */}
      <div className="flex flex-col items-center gap-4">
        <div className="bg-white rounded-3xl p-5 shadow-2xl shadow-black/40">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/qr.png" alt="QR Code" width={260} height={260} />
        </div>
        <p className="text-white/80 text-sm font-semibold">Σκανάρετε για να ανοίξετε την εφαρμογή</p>
        <p className="text-white/50 text-xs font-mono">frontend-sand-pi-23.vercel.app/child</p>
      </div>

      {/* Roles */}
      <div className="flex gap-4 flex-wrap justify-center">
        {[
          { label: "Παιδί", path: "/child", color: "#00D4E0" },
          { label: "Γονέας", path: "/parent", color: "#10B981" },
        ].map((r) => (
          <a
            key={r.path}
            href={r.path}
            className="px-6 py-3 rounded-2xl font-extrabold text-sm transition-all hover:scale-105"
            style={{ background: r.color, color: "#002E39" }}
          >
            {r.label} →
          </a>
        ))}
      </div>
    </div>
  );
}
