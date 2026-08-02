import { createSupabaseServerClient } from "@/lib/supabase/server";

type Challenge = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  category: string;
  observable_symptoms: string[];
};

export default async function ChallengesPage() {
  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase
    .from("challenges")
    .select("id, title, slug, summary, category, observable_symptoms")
    .eq("status", "published")
    .order("title");

  const challenges = (data ?? []) as Challenge[];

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

        {error ? (
          <section className="mt-10 rounded-2xl border border-red-500/30 bg-red-500/10 p-6">
            <h2 className="font-bold text-red-200">The Quest Board could not load.</h2>
            <p className="mt-2 text-sm text-red-200/80">{error.message}</p>
          </section>
        ) : challenges.length === 0 ? (
          <section className="mt-10 rounded-2xl border border-dashed border-slate-700 bg-slate-900 p-8 text-center">
            <h2 className="text-xl font-bold">No published challenges found</h2>
            <p className="mt-2 text-slate-400">
              Rogue is connected, but the database does not contain published challenge content.
            </p>
          </section>
        ) : (
          <section className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {challenges.map((challenge) => (
              <article
                key={challenge.id}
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

                <div className="mt-6 border-t border-slate-800 pt-5 text-sm text-slate-400">
                  {challenge.observable_symptoms.length} observable symptoms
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
        )}
      </div>
    </main>
  );
}
