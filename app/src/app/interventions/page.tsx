import { createSupabaseServerClient } from "@/lib/supabase/server";

type Intervention = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  appropriate_when: string[];
  expected_outcomes: string[];
};

export default async function InterventionsPage() {
  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase
    .from("interventions")
    .select("id, title, slug, summary, appropriate_when, expected_outcomes")
    .eq("status", "published")
    .order("title");

  const interventions = (data ?? []) as Intervention[];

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
            Armory
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Interventions and Tools
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Browse practical actions for investigating challenges, improving team conditions, and testing better ways of working.
          </p>
        </header>

        <section className="mt-10 grid gap-4 sm:grid-cols-3">
          <article className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
            <p className="text-3xl font-bold text-emerald-300">
              {interventions.length}
            </p>
            <p className="mt-2 text-sm text-slate-300">Published interventions</p>
          </article>

          <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-3xl font-bold">0</p>
            <p className="mt-2 text-sm text-slate-400">Published workshops</p>
          </article>

          <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-3xl font-bold">More</p>
            <p className="mt-2 text-sm text-slate-400">Framework coverage coming</p>
          </article>
        </section>

        {error ? (
          <section className="mt-10 rounded-2xl border border-red-500/30 bg-red-500/10 p-6">
            <h2 className="font-bold text-red-200">The Armory could not load.</h2>
            <p className="mt-2 text-sm text-red-200/80">{error.message}</p>
          </section>
        ) : interventions.length === 0 ? (
          <section className="mt-10 rounded-2xl border border-dashed border-slate-700 bg-slate-900 p-8 text-center">
            <h2 className="text-xl font-bold">No published interventions found</h2>
            <p className="mt-2 text-slate-400">
              Rogue is connected, but no intervention guidance has been published.
            </p>
          </section>
        ) : (
          <section className="mt-10">
            <div className="mb-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
                Available now
              </p>
              <h2 className="mt-2 text-2xl font-bold">Intervention Library</h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {interventions.map((intervention) => (
                <article
                  key={intervention.id}
                  className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-emerald-500/50"
                >
                  <span className="w-fit rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                    Intervention
                  </span>

                  <h3 className="mt-5 text-xl font-bold">{intervention.title}</h3>
                  <p className="mt-3 flex-1 leading-7 text-slate-400">
                    {intervention.summary}
                  </p>

                  <div className="mt-6 border-t border-slate-800 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Useful when
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {intervention.appropriate_when[0] ?? "Review the full guide for context."}
                    </p>
                  </div>

                  <a
                    href={`/interventions/${intervention.slug}`}
                    className="mt-5 font-semibold text-emerald-400 hover:text-emerald-300"
                  >
                    Open intervention →
                  </a>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="mt-10 rounded-2xl border border-dashed border-slate-700 bg-slate-900/50 p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-violet-400">
            Coming later
          </p>
          <h2 className="mt-3 text-2xl font-bold">Workshops, artifacts, and framework filters</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-400">
            The Armory will grow to include facilitation guides, templates, practices, and tools from Scrum, Kanban, Lean, XP, SAFe, LeSS, Flight Levels, DevOps, systems thinking, and other approaches.
          </p>
        </section>
      </div>
    </main>
  );
}
