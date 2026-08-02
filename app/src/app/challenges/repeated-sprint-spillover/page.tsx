const symptoms = [
  "Sprint backlog items regularly remain unfinished.",
  "Sprint goals are frequently missed.",
  "Work repeatedly moves into the next sprint.",
];

const causes = [
  "The team may be planning more work than its available capacity.",
  "Work items may be too large or unclear.",
  "Unplanned work may be interrupting delivery.",
  "Dependencies may prevent work from finishing inside the sprint.",
];

const questions = [
  "How much unplanned work enters during the sprint?",
  "Are work items small enough to finish within the sprint?",
  "How often does the team depend on people outside the team?",
  "Is the sprint goal used when selecting and adjusting work?",
];

const interventions = [
  {
    title: "Reduce Sprint Scope",
    summary: "Select less work and protect the sprint goal before increasing commitments.",
    href: "/interventions/reduce-sprint-scope",
  },
  {
    title: "Split Work into Smaller Outcomes",
    summary: "Break large items into smaller pieces that can deliver useful value independently.",
    href: "#",
  },
];

export default function SprintSpilloverPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <a
          href="/challenges"
          className="text-sm font-semibold text-emerald-400 hover:text-emerald-300"
        >
          ← Back to Quest Board
        </a>

        <header className="mt-8 border-b border-slate-800 pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-300">
              Delivery
            </span>
            <span className="text-xs text-slate-500">Published challenge</span>
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Repeated Sprint Spillover
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">
            Planned work repeatedly remains unfinished at the end of a sprint and moves into a later sprint.
          </p>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-8">
            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
                What you may observe
              </p>
              <h2 className="mt-2 text-2xl font-bold">Observable symptoms</h2>
              <ul className="mt-5 space-y-3">
                {symptoms.map((symptom) => (
                  <li key={symptom} className="flex gap-3 text-slate-300">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                    <span className="leading-7">{symptom}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">
                Possibilities, not diagnoses
              </p>
              <h2 className="mt-2 text-2xl font-bold">Possible causes</h2>
              <ul className="mt-5 space-y-3">
                {causes.map((cause) => (
                  <li key={cause} className="rounded-xl bg-slate-950 p-4 leading-7 text-slate-300">
                    {cause}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-sky-400">
                Gather evidence first
              </p>
              <h2 className="mt-2 text-2xl font-bold">Questions to investigate</h2>
              <ol className="mt-5 space-y-4">
                {questions.map((question, index) => (
                  <li key={question} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-500/15 text-sm font-bold text-sky-300">
                      {index + 1}
                    </span>
                    <span className="pt-1 leading-7 text-slate-300">{question}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside>
            <div className="sticky top-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
                Recommended next steps
              </p>
              <h2 className="mt-2 text-xl font-bold">Interventions</h2>

              <div className="mt-5 space-y-4">
                {interventions.map((intervention) => (
                  <article key={intervention.title} className="rounded-xl bg-slate-950 p-4">
                    <h3 className="font-bold">{intervention.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {intervention.summary}
                    </p>
                    <a href={intervention.href} className="mt-4 inline-block text-sm font-semibold text-emerald-400 hover:text-emerald-300">
                      View intervention →
                    </a>
                  </article>
                ))}
              </div>

              <button className="mt-6 w-full rounded-xl bg-emerald-500 px-4 py-3 font-semibold text-slate-950 hover:bg-emerald-400">
                Start an Experiment
              </button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

