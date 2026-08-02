import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function InterventionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = createSupabaseServerClient();

  const { data: intervention, error } = await supabase
    .from("interventions")
    .select(`
      id,
      title,
      slug,
      summary,
      purpose,
      appropriate_when,
      avoid_when,
      preparation,
      steps,
      expected_outcomes,
      success_indicators,
      follow_up
    `)
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error || !intervention) {
    notFound();
  }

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
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
              Intervention
            </span>
            <span className="text-xs text-slate-500">Published guidance</span>
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            {intervention.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">
            {intervention.summary}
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
                {intervention.purpose}
              </p>
            </section>

            <section className="grid gap-5 md:grid-cols-2">
              <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-sky-400">
                  Appropriate when
                </p>
                <ul className="mt-4 space-y-3 text-slate-300">
                  {intervention.appropriate_when.map((item: string) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </article>

              <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">
                  Avoid when
                </p>
                <ul className="mt-4 space-y-3 text-slate-300">
                  {intervention.avoid_when.map((item: string) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </article>
            </section>

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-violet-400">
                Preparation
              </p>
              <h2 className="mt-2 text-2xl font-bold">Before you begin</h2>
              <ul className="mt-5 space-y-3 text-slate-300">
                {intervention.preparation.map((item: string) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
                Step-by-step
              </p>
              <h2 className="mt-2 text-2xl font-bold">Run the intervention</h2>
              <ol className="mt-6 space-y-5">
                {intervention.steps.map((step: string, index: number) => (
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
                {intervention.success_indicators.map((indicator: string) => (
                  <li key={indicator} className="flex gap-3 text-slate-300">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sky-400" />
                    <span className="leading-7">{indicator}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-fuchsia-400">
                Follow-up
              </p>
              <h2 className="mt-2 text-2xl font-bold">What happens next</h2>
              <ul className="mt-5 space-y-3 text-slate-300">
                {intervention.follow_up.map((item: string) => (
                  <li key={item}>• {item}</li>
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
                Record what you expect to change and choose a date to review the evidence.
              </p>

              <div className="mt-5 rounded-xl bg-slate-950 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Expected outcomes
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
                  {intervention.expected_outcomes.map((item: string) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <a
                href={`/experiments/new?intervention=${intervention.slug}`}
                className="mt-6 block w-full rounded-xl bg-emerald-500 px-4 py-3 text-center font-semibold text-slate-950 hover:bg-emerald-400"
              >
                Start an Experiment
              </a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
