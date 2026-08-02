import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type PageProps = {
  params: Promise<{ slug: string }>;
};

type InterventionLink = {
  recommendation_order: number;
  rationale: string | null;
  interventions: {
    title: string;
    slug: string;
    summary: string;
  } | null;
};

export default async function ChallengeDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = createSupabaseServerClient();

  const { data: challenge, error } = await supabase
    .from("challenges")
    .select(`
      id,
      title,
      slug,
      summary,
      category,
      observable_symptoms,
      possible_causes,
      investigation_questions,
      risks_of_ignoring,
      challenge_interventions (
        recommendation_order,
        rationale,
        interventions (
          title,
          slug,
          summary
        )
      )
    `)
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error || !challenge) {
    notFound();
  }

  const interventionLinks =
    ((challenge.challenge_interventions ?? []) as InterventionLink[])
      .filter((link) => link.interventions)
      .sort((a, b) => a.recommendation_order - b.recommendation_order);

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
              {challenge.category}
            </span>
            <span className="text-xs text-slate-500">Published challenge</span>
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            {challenge.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">
            {challenge.summary}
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
                {challenge.observable_symptoms.map((symptom: string) => (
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
                {challenge.possible_causes.map((cause: string) => (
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
                {challenge.investigation_questions.map((question: string, index: number) => (
                  <li key={question} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-500/15 text-sm font-bold text-sky-300">
                      {index + 1}
                    </span>
                    <span className="pt-1 leading-7 text-slate-300">{question}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-rose-400">
                Why it matters
              </p>
              <h2 className="mt-2 text-2xl font-bold">Risks of ignoring it</h2>
              <ul className="mt-5 space-y-3">
                {challenge.risks_of_ignoring.map((risk: string) => (
                  <li key={risk} className="flex gap-3 text-slate-300">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-rose-400" />
                    <span className="leading-7">{risk}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside>
            <div className="sticky top-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
                Recommended next steps
              </p>
              <h2 className="mt-2 text-xl font-bold">Interventions</h2>

              {interventionLinks.length === 0 ? (
                <p className="mt-4 text-sm leading-6 text-slate-400">
                  No published interventions are connected to this challenge yet.
                </p>
              ) : (
                <div className="mt-5 space-y-4">
                  {interventionLinks.map((link) => {
                    const intervention = link.interventions!;

                    return (
                      <article key={intervention.slug} className="rounded-xl bg-slate-950 p-4">
                        <h3 className="font-bold">{intervention.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-400">
                          {intervention.summary}
                        </p>
                        {link.rationale ? (
                          <p className="mt-3 text-xs leading-5 text-slate-500">
                            {link.rationale}
                          </p>
                        ) : null}
                        <a
                          href={`/interventions/${intervention.slug}`}
                          className="mt-4 inline-block text-sm font-semibold text-emerald-400 hover:text-emerald-300"
                        >
                          View intervention →
                        </a>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
