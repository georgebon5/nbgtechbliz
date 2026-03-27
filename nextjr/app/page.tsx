const quickChecks = [
  { label: "Users", path: "/api/users" },
  { label: "Login", path: "/api/auth/login" },
  { label: "Accounts (child-1)", path: "/api/accounts/child-1" },
  { label: "Transactions (child-1)", path: "/api/transactions/child-1" },
  { label: "Requests", path: "/api/requests?parentId=parent-1" },
  { label: "Notifications", path: "/api/notifications/parent-1" },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto max-w-5xl px-6 py-16">
        <p className="mb-3 inline-block rounded-full border border-cyan-400/50 px-3 py-1 text-xs font-semibold tracking-wider text-cyan-300">
          NEXT JR. BY NBG
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Youth Banking MVP API is Live
        </h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          Working prototype for ages 8-17 with money management, parental controls,
          gamification, and safety-first flows. This deployment currently exposes
          backend API routes for parallel Dev testing.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {quickChecks.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className="rounded-lg border border-slate-700 bg-slate-900/70 p-4 transition hover:border-cyan-400 hover:bg-slate-900"
            >
              <div className="text-sm text-slate-400">Quick Check</div>
              <div className="mt-1 font-semibold text-cyan-300">{item.label}</div>
              <div className="mt-1 text-xs text-slate-400">{item.path}</div>
            </a>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-slate-700 bg-slate-900/60 p-5">
          <h2 className="text-lg font-bold">Demo Credentials</h2>
          <ul className="mt-3 space-y-1 text-sm text-slate-300">
            <li>Parent: parent@demo.com / demo</li>
            <li>Explorer: nikos@demo.com / demo</li>
            <li>Navigator: maria@demo.com / demo</li>
          </ul>
        </div>
      </section>
    </main>
  )
}
