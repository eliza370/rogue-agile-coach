const steps = [
  "Review the sprint goal before discussing individual backlog items.",
  "Estimate the team's realistic availability, including leave, support work, and known interruptions.",
  "Select the smallest set of work needed to achieve the sprint goal.",
  "Remove lower-priority work before asking the team to commit.",
  "Agree on what the team will do when unexpected work appears.",
  "Review the result at the end of the sprint and record what was learned.",
];

const indicators = [
  "The sprint goal is achieved more consistently.",
  "Less work carries into the following sprint.",
  "The team feels less pressure to rush unfinished work.",
  "Unexpected work is handled through an agreed process.",
];

export default function ReduceSprintScopePage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <a
          href="/challenges/repeated-sprint-spillover"
          className="text-sm font-semibold text-emerald-400 hover:text-emerald-300"
        >
          ← Back to Repeated Sprint Spillover
        </a>

        <header className="mt-8 border-b border-slate-800 pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
              Intervention
            </span>
            <span className="text-xs text-slate-500">Delivery planning</span>
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Reduce Sprint Scope
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">
            Select less work, protect the sprint goal, and test whether a smaller commitment improves focus and completion.
          </p>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-8">
            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
                Purpose
              </p>
              <h2 className="mt-2 text-2xl font-bold">What this tests</h2>
              <p className="mt-4 leading-7 text-slate-300">
                This intervention tests whether the team is committing to more work than it can realistically finish. It creates space to focus on the sprint goal instead of treating every selected item as equally essential.
              </p>
            </section>

            <section className="grid gap-5 md:grid-cols-2">
              <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-sky-400">
                  Appropriate when
                </p>
                <ul className="mt-4 space-y-3 text-slate-300">
                  <li>• The team repeatedly carries work forward.</li>
                  <li>• Sprint goals are regularly missed.</li>
                  <li>• The sprint backlog contains several competing priorities.</li>
                  <li>• The team feels pressured to accept more work.</li>
                </ul>
              </article>

              <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">
                  Avoid when
                </p>
                <ul className="mt-4 space-y-3 text-slate-300">
                  <li>• Work is blocked mainly by unresolved external dependencies.</li>
                  <li>• Items are too large to complete within one sprint.</li>
                  <li>• Unplanned emergency work dominates team capacity.</li>
                  <li>• Leadership will punish the team for selecting less work.</li>
                </ul>
              </article>
            </section>

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-violet-400">
                Preparation
              </p>
              <h2 className="mt-2 text-2xl font-bold">Before you begin</h2>
              <ul className="mt-5 space-y-3 text-slate-300">
                <li>• Bring recent evidence about spillover and interruptions.</li>
                <li>• Identify known leave, support duties, and dependencies.</li>
                <li>• Make sure the proposed sprint goal is understandable.</li>
                <li>• Ask the Product Owner which work is genuinely essential.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
                Step-by-step
              </p>
              <h2 className="mt-2 text-2xl font-bold">Run the intervention</h2>
              <ol className="mt-6 space-y-5">
                {steps.map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 font-bold text-emerald-300">
                      {index + 1}
                    </span>
                    <span className="pt-1 leading-7 text-slate-300">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-sky-400">
                Evidence
              </p>
              <h2 className="mt-2 text-2xl font-bold">Success indicators</h2>
              <ul className="mt-5 space-y-3">
                {indicators.map((indicator) => (
                  <li key={indicator} className="flex gap-3 text-slate-300">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sky-400" />
                    <span className="leading-7">{indicator}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside>
            <div className="sticky top-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
                Experiment setup
              </p>
              <h2 className="mt-2 text-xl font-bold">Try this with a team</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Record what you expect to change, choose a review date, and compare the result with the previous sprint.
              </p>

              <div className="mt-5 rounded-xl bg-slate-950 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Example hypothesis
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  If we select less work around one clear sprint goal, then we will finish a larger percentage of what we start.
                </p>
              </div>

              <a href="/experiments/new" className="mt-6 block w-full rounded-xl bg-emerald-500 px-4 py-3 text-center font-semibold text-slate-950 hover:bg-emerald-400">
                Start an Experiment
              </a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

