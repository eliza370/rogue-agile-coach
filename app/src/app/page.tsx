const challenges = [
  {
    title: "Repeated Sprint Spillover",
    slug: "repeated-sprint-spillover",
    summary: "Planned work repeatedly remains unfinished at the end of a sprint.",
    tag: "Delivery",
  },
  {
    title: "Ineffective Backlog Refinement",
    slug: "ineffective-backlog-refinement",
    summary: "Work enters delivery without enough shared understanding or clarity.",
    tag: "Planning",
  },
  {
    title: "Unclear Priorities",
    slug: "unclear-priorities",
    summary: "The team receives competing signals about what matters most.",
    tag: "Product",
  },
];

const navigation = [
  {
    name: "Dashboard",
    description: "Your coaching overview",
    href: "/",
    active: true,
  },
  {
    name: "Quest Board",
    description: "Team challenges",
    href: "/challenges",
    active: false,
  },
  {
    name: "Armory",
    description: "Interventions and workshops",
    href: "/interventions/reduce-sprint-scope",
    active: false,
  },
  {
    name: "Experiments",
    description: "Track improvement attempts",
    href: "/experiments/new",
    active: false,
  },
  {
    name: "Teams",
    description: "Team workspaces",
    href: "#teams-coming-soon",
    active: false,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl">
        <aside className="hidden w-72 border-r border-slate-800 bg-slate-900/60 p-6 lg:block">
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
              Rogue
            </p>
            <h1 className="mt-2 text-2xl font-bold">Agile Coaching Command Center</h1>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Recognize challenges, choose interventions, and learn from experiments.
            </p>
          </div>

          <nav className="space-y-2">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`block w-full rounded-xl px-4 py-3 text-left transition ${
                  item.active
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <span className="block font-medium">{item.name}</span>
                <span className="mt-1 block text-xs text-slate-500">
                  {item.description}
                </span>
              </a>
            ))}
          </nav>
        </aside>

        <section className="flex-1 p-6 sm:p-10">
          <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-emerald-400">Dashboard</p>
              <h2 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
                Welcome to Rogue
              </h2>
              <p className="mt-3 max-w-2xl text-slate-400">
                A practical workspace for understanding team challenges and testing thoughtful interventions.
              </p>
            </div>

            <a
              href="/challenges"
              className="rounded-xl bg-emerald-500 px-5 py-3 text-center font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Start an Experiment
            </a>
          </header>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ["5", "Team challenges"],
              ["0", "Active experiments"],
              ["0", "Teams"],
              ["0", "Ready for review"],
            ].map(([value, label]) => (
              <article
                key={label}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm"
              >
                <p className="text-3xl font-bold">{value}</p>
                <p className="mt-2 text-sm text-slate-400">{label}</p>
              </article>
            ))}
          </div>

          <section className="mt-10">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-emerald-400">
                  Quest Board
                </p>
                <h3 className="mt-1 text-2xl font-bold">Explore team challenges</h3>
              </div>
              <a
                href="/challenges"
                className="text-sm font-semibold text-emerald-400 hover:text-emerald-300"
              >
                View all
              </a>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {challenges.map((challenge) => (
                <article
                  key={challenge.slug}
                  className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-emerald-500/50"
                >
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-300">
                    {challenge.tag}
                  </span>
                  <h4 className="mt-5 text-xl font-bold">{challenge.title}</h4>
                  <p className="mt-3 leading-7 text-slate-400">
                    {challenge.summary}
                  </p>
                  <a
                    href={`/challenges/${challenge.slug}`}
                    className="mt-6 inline-block text-sm font-semibold text-emerald-400 hover:text-emerald-300"
                  >
                    Investigate challenge →
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section
            id="teams-coming-soon"
            className="mt-10 rounded-2xl border border-dashed border-slate-700 bg-slate-900/50 p-8 text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Experiments
            </p>
            <h3 className="mt-3 text-xl font-bold">No active experiments yet</h3>
            <p className="mx-auto mt-2 max-w-xl text-slate-400">
              Choose a team challenge, select an intervention, and record what you expect to change.
            </p>
            <a
              href="/challenges"
              className="mt-5 inline-block text-sm font-semibold text-emerald-400 hover:text-emerald-300"
            >
              Choose a challenge →
            </a>
          </section>
        </section>
      </div>
    </main>
  );
}
