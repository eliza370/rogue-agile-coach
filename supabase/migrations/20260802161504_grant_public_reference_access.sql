-- Allow public clients to read Rogue reference content.
-- Row Level Security policies still limit results to published records.

grant usage on schema public to anon, authenticated;

grant select on public.challenges to anon, authenticated;
grant select on public.interventions to anon, authenticated;
grant select on public.workshops to anon, authenticated;
grant select on public.challenge_interventions to anon, authenticated;
grant select on public.intervention_workshops to anon, authenticated;
