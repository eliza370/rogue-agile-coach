"use client";

import { FormEvent, useEffect, useState } from "react";

type Intervention = {
  title: string;
  slug: string;
  summary: string;
  expected_outcomes: string[];
};

export default function NewExperimentPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [intervention, setIntervention] = useState<Intervention | null>(null);

  useEffect(() => {
    async function loadIntervention() {
      const params = new URLSearchParams(window.location.search);
      const slug = params.get("intervention");

      if (!slug) {
        setError("No intervention was selected.");
        setLoading(false);
        return;
      }

      const response = await fetch(`/api/interventions/${slug}`);

      if (!response.ok) {
        setError("The selected intervention could not be loaded.");
        setLoading(false);
        return;
      }

      const data = (await response.json()) as Intervention;
      setIntervention(data);
      setLoading(false);
    }

    loadIntervention();
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100 sm:px-10">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
            <p className="text-slate-400">Loading intervention...</p>
          </div>
        </div>
      </main>
    );
  }

  if (error || !intervention) {
    return (
      <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100 sm:px-10">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-8">
            <h1 className="text-2xl font-bold text-red-200">Experiment setup unavailable</h1>
            <p className="mt-3 text-red-200/80">{error}</p>
            <a
              href="/challenges"
              className="mt-6 inline-block text-sm font-semibold text-emerald-400 hover:text-emerald-300"
            >
              Return to Quest Board
            </a>
          </div>
        </div>
      </main>
    );
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100 sm:px-10">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-2xl border border-emerald-500/40 bg-slate-900 p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
              Experiment planned
            </p>
            <h1 className="mt-3 text-3xl font-bold">Your experiment is ready</h1>
            <p className="mt-4 leading-7 text-slate-300">
              Rogue captured this demonstration plan for {intervention.title}. Permanent database storage comes next.
            </p>
            <a
              href={`/interventions/${intervention.slug}`}
              className="mt-6 inline-block rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
            >
              Return to intervention
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100 sm:px-10">
      <div className="mx-auto max-w-3xl">
        <a
          href={`/interventions/${intervention.slug}`}
          className="text-sm font-semibold text-emerald-400 hover:text-emerald-300"
        >
          ← Back to {intervention.title}
        </a>

        <header className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
            New Experiment
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            Test {intervention.title}
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-400">
            {intervention.summary}
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-6 rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8"
        >
          <div>
            <label htmlFor="team" className="block text-sm font-semibold text-slate-200">
              Team name
            </label>
            <input
              id="team"
              name="team"
              required
              placeholder="Example: Phoenix Delivery Team"
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none placeholder:text-slate-600 focus:border-emerald-500"
            />
          </div>

          <div>
            <label htmlFor="intervention" className="block text-sm font-semibold text-slate-200">
              Intervention
            </label>
            <input
              id="intervention"
              name="intervention"
              value={intervention.title}
              readOnly
              className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-400"
            />
          </div>

          <div>
            <label htmlFor="hypothesis" className="block text-sm font-semibold text-slate-200">
              Hypothesis
            </label>
            <textarea
              id="hypothesis"
              name="hypothesis"
              required
              rows={4}
              placeholder="If we try this intervention, then what observable change do we expect?"
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 leading-7 text-slate-100 outline-none placeholder:text-slate-600 focus:border-emerald-500"
            />
          </div>

          <div>
            <label htmlFor="outcome" className="block text-sm font-semibold text-slate-200">
              Expected outcome
            </label>
            <textarea
              id="outcome"
              name="outcome"
              required
              rows={3}
              defaultValue={intervention.expected_outcomes[0] ?? ""}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 leading-7 text-slate-100 outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="start-date" className="block text-sm font-semibold text-slate-200">
                Start date
              </label>
              <input
                id="start-date"
                name="start-date"
                type="date"
                required
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label htmlFor="review-date" className="block text-sm font-semibold text-slate-200">
                Review date
              </label>
              <input
                id="review-date"
                name="review-date"
                type="date"
                required
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
            <p className="text-sm leading-6 text-amber-200">
              This still demonstrates the workflow only. Permanent saving will be added in the next database checkpoint.
            </p>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
          >
            Plan Experiment
          </button>
        </form>
      </div>
    </main>
  );
}
