const challenges = [
  {
    title: "Repeated Sprint Spillover",
    slug: "repeated-sprint-spillover",
    summary: "Planned work repeatedly remains unfinished at the end of a sprint and moves into a later sprint.",
    category: "Delivery",
    symptoms: 3,
    interventions: 2,
  },
  {
    title: "Ineffective Backlog Refinement",
    slug: "ineffective-backlog-refinement",
    summary: "Work enters delivery without enough clarity, shared understanding, or useful preparation.",
    category: "Planning",
    symptoms: 4,
    interventions: 3,
  },
  {
    title: "Unclear Priorities",
    slug: "unclear-priorities",
    summary: "The team receives competing signals about what matters most and struggles to focus.",
    category: "Product",
    symptoms: 4,
    interventions: 3,
  },
  {
    title: "Ineffective Retrospectives",
    slug: "ineffective-retrospectives",
    summary: "Retrospectives repeat familiar conversations without producing meaningful learning or change.",
    category: "Improvement",
    symptoms: 4,
    interventions: 3,
  },
  {
    title: "Low Psychological Safety",
    slug: "low-psychological-safety",
    summary: "Team members may hesitate to raise concerns, admit mistakes, disagree, or ask for help.",
    category: "Team Health",
    symptoms: 5,
    interventions: 3,
  },
];

export default function ChallengesPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <a
          href="/"
          className="text-sm font-semibold text-emerald-400 hover:text-emerald-300"
        >
          ← Back to dashboard
        </a>

        <header className="mt-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
            Quest Board
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Team Challenges
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Start with what you can observe. Explore possible causes, ask better questions, and choose a thoughtful intervention.
          </p>
        </header>

        <section className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {challenges.map((challenge) => (
            <article
              key={challenge.slug}
              className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-emerald-500/50"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-300">
                  {challenge.category}
                </span>
                <span className="text-xs text-slate-500">Published</span>
              </div>

              <h2 className="mt-5 text-xl font-bold">{challenge.title}</h2>
              <p className="mt-3 flex-1 leading-7 text-slate-400">
                {challenge.summary}
              </p>

              <div className="mt-6 flex gap-5 border-t border-slate-800 pt-5 text-sm text-slate-400">
                <span>{challenge.symptoms} symptoms</span>
                <span>{challenge.interventions} interventions</span>
              </div>

              <a
                href={`/challenges/${challenge.slug}`}
                className="mt-5 font-semibold text-emerald-400 hover:text-emerald-300"
              >
                Investigate challenge →
              </a>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
