-- Rogue core domain tables

create extension if not exists pgcrypto;

create type public.content_status as enum (
  'draft',
  'reviewed',
  'published',
  'archived'
);

create type public.experiment_status as enum (
  'planned',
  'in_progress',
  'ready_for_review',
  'completed',
  'cancelled'
);

create table public.challenges (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  summary text not null check (char_length(summary) between 10 and 1000),
  category text not null check (char_length(category) between 2 and 80),
  observable_symptoms text[] not null default '{}',
  possible_causes text[] not null default '{}',
  investigation_questions text[] not null default '{}',
  risks_of_ignoring text[] not null default '{}',
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.interventions (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  summary text not null check (char_length(summary) between 10 and 1000),
  purpose text not null check (char_length(purpose) between 10 and 3000),
  appropriate_when text[] not null default '{}',
  avoid_when text[] not null default '{}',
  preparation text[] not null default '{}',
  steps text[] not null default '{}',
  expected_outcomes text[] not null default '{}',
  success_indicators text[] not null default '{}',
  follow_up text[] not null default '{}',
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.workshops (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  summary text not null check (char_length(summary) between 10 and 1000),
  purpose text not null check (char_length(purpose) between 10 and 3000),
  participants text[] not null default '{}',
  duration_minutes integer not null check (duration_minutes between 5 and 1440),
  materials text[] not null default '{}',
  preparation text[] not null default '{}',
  facilitation_steps text[] not null default '{}',
  expected_outputs text[] not null default '{}',
  common_failure_modes text[] not null default '{}',
  follow_up text[] not null default '{}',
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.challenge_interventions (
  challenge_id uuid not null references public.challenges(id) on delete cascade,
  intervention_id uuid not null references public.interventions(id) on delete cascade,
  recommendation_order integer not null default 1 check (recommendation_order > 0),
  rationale text,
  primary key (challenge_id, intervention_id)
);

create table public.intervention_workshops (
  intervention_id uuid not null references public.interventions(id) on delete cascade,
  workshop_id uuid not null references public.workshops(id) on delete cascade,
  usage_notes text,
  primary key (intervention_id, workshop_id)
);

create table public.teams (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 120),
  description text check (description is null or char_length(description) <= 2000),
  team_type text check (team_type is null or char_length(team_type) <= 100),
  working_method text check (working_method is null or char_length(working_method) <= 100),
  product_or_service text check (product_or_service is null or char_length(product_or_service) <= 200),
  notes text check (notes is null or char_length(notes) <= 5000),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.experiments (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  challenge_id uuid references public.challenges(id) on delete restrict,
  intervention_id uuid not null references public.interventions(id) on delete restrict,
  hypothesis text not null check (char_length(hypothesis) between 10 and 3000),
  expected_outcome text not null check (char_length(expected_outcome) between 10 and 3000),
  start_date date not null,
  review_date date not null,
  status public.experiment_status not null default 'planned',
  evidence text check (evidence is null or char_length(evidence) <= 10000),
  result text check (result is null or char_length(result) <= 10000),
  learning text check (learning is null or char_length(learning) <= 10000),
  next_action text check (next_action is null or char_length(next_action) <= 3000),
  completed_at timestamptz,
  cancelled_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint experiments_review_after_start check (review_date >= start_date),
  constraint experiments_completed_requires_result check (
    status <> 'completed' or result is not null
  ),
  constraint experiments_cancelled_requires_timestamp check (
    status <> 'cancelled' or cancelled_at is not null
  )
);

create index challenges_status_idx on public.challenges(status);
create index interventions_status_idx on public.interventions(status);
create index workshops_status_idx on public.workshops(status);
create index teams_owner_id_idx on public.teams(owner_id);
create index experiments_team_id_idx on public.experiments(team_id);
create index experiments_review_date_idx on public.experiments(review_date);
create index experiments_status_idx on public.experiments(status);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger challenges_set_updated_at
before update on public.challenges
for each row execute function public.set_updated_at();

create trigger interventions_set_updated_at
before update on public.interventions
for each row execute function public.set_updated_at();

create trigger workshops_set_updated_at
before update on public.workshops
for each row execute function public.set_updated_at();

create trigger teams_set_updated_at
before update on public.teams
for each row execute function public.set_updated_at();

create trigger experiments_set_updated_at
before update on public.experiments
for each row execute function public.set_updated_at();

-- Row Level Security

alter table public.challenges enable row level security;
alter table public.interventions enable row level security;
alter table public.workshops enable row level security;
alter table public.challenge_interventions enable row level security;
alter table public.intervention_workshops enable row level security;
alter table public.teams enable row level security;
alter table public.experiments enable row level security;

-- Public reference content can be read when published.

create policy "Published challenges are readable"
on public.challenges
for select
using (status = 'published');

create policy "Published interventions are readable"
on public.interventions
for select
using (status = 'published');

create policy "Published workshops are readable"
on public.workshops
for select
using (status = 'published');

create policy "Published challenge links are readable"
on public.challenge_interventions
for select
using (
  exists (
    select 1
    from public.challenges
    where challenges.id = challenge_interventions.challenge_id
      and challenges.status = 'published'
  )
  and exists (
    select 1
    from public.interventions
    where interventions.id = challenge_interventions.intervention_id
      and interventions.status = 'published'
  )
);

create policy "Published workshop links are readable"
on public.intervention_workshops
for select
using (
  exists (
    select 1
    from public.interventions
    where interventions.id = intervention_workshops.intervention_id
      and interventions.status = 'published'
  )
  and exists (
    select 1
    from public.workshops
    where workshops.id = intervention_workshops.workshop_id
      and workshops.status = 'published'
  )
);

-- Signed-in users may manage only their own teams.

create policy "Users can read their own teams"
on public.teams
for select
to authenticated
using ((select auth.uid()) = owner_id);

create policy "Users can create their own teams"
on public.teams
for insert
to authenticated
with check ((select auth.uid()) = owner_id);

create policy "Users can update their own teams"
on public.teams
for update
to authenticated
using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);

create policy "Users can delete their own teams"
on public.teams
for delete
to authenticated
using ((select auth.uid()) = owner_id);

-- Users may manage experiments only for teams they own.

create policy "Users can read experiments for their teams"
on public.experiments
for select
to authenticated
using (
  exists (
    select 1
    from public.teams
    where teams.id = experiments.team_id
      and teams.owner_id = (select auth.uid())
  )
);

create policy "Users can create experiments for their teams"
on public.experiments
for insert
to authenticated
with check (
  exists (
    select 1
    from public.teams
    where teams.id = experiments.team_id
      and teams.owner_id = (select auth.uid())
  )
);

create policy "Users can update experiments for their teams"
on public.experiments
for update
to authenticated
using (
  exists (
    select 1
    from public.teams
    where teams.id = experiments.team_id
      and teams.owner_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1
    from public.teams
    where teams.id = experiments.team_id
      and teams.owner_id = (select auth.uid())
  )
);

create policy "Users can delete experiments for their teams"
on public.experiments
for delete
to authenticated
using (
  exists (
    select 1
    from public.teams
    where teams.id = experiments.team_id
      and teams.owner_id = (select auth.uid())
  )
);
