"use client";

import { FormEvent, useState } from "react";

export default function NewExperimentPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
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
              Rogue has captured the plan in this demonstration. Database storage will be added in a later checkpoint.
            </p>
            <a
              href="/interventions/reduce-sprint-scope"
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
          href="/interventions/reduce-sprint-scope"
          className="text-sm font-semibold text-emerald-400 hover:text-emerald-300"
        >
          ← Back to Reduce Sprint Scope
        </a>

        <header className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
            New Experiment
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            Test Reduce Sprint Scope
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-400">
            Record what you plan to try, what you expect to change, and when you will review the evidence.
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
            <label htmlFor="challenge" className="block text-sm font-semibold text-slate-200">
              Challenge
            </label>
            <input
              id="challenge"
              name="challenge"
              value="Repeated Sprint Spillover"
              readOnly
              className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-400"
            />
          </div>

          <div>
            <label htmlFor="intervention" className="block text-sm font-semibold text-slate-200">
              Intervention
            </label>
            <input
              id="intervention"
              name="intervention"
              value="Reduce Sprint Scope"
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
              defaultValue="If we select less work around one clear sprint goal, then we will finish a larger percentage of what we start."
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 leading-7 text-slate-100 outline-none focus:border-emerald-500"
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
              placeholder="What observable change do you expect?"
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 leading-7 text-slate-100 outline-none placeholder:text-slate-600 focus:border-emerald-500"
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
              This form currently demonstrates the workflow. It does not save data permanently yet.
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
