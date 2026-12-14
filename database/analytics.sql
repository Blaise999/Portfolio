-- Run once in the Supabase SQL Editor. No public access policies are created.
create table if not exists public.portfolio_visits (
  id uuid primary key,
  created_at timestamptz not null default now(),
  ip inet,
  city text,
  country text,
  path text not null,
  referrer text,
  device text,
  browser text,
  user_agent text,
  is_bot boolean not null default false
);
create index if not exists portfolio_visits_created_at_idx on public.portfolio_visits(created_at desc);
alter table public.portfolio_visits enable row level security;
revoke all on public.portfolio_visits from anon, authenticated;
grant select, insert on public.portfolio_visits to service_role;
-- Optional maintenance: run periodically to keep only the last 90 days.
-- delete from public.portfolio_visits where created_at < now() - interval '90 days';

-- Upgrade: safe to run on an existing visitor table.
alter table public.portfolio_visits add column if not exists event_kind text not null default 'page_view';
alter table public.portfolio_visits add column if not exists project_id text;
create index if not exists portfolio_visits_event_kind_idx on public.portfolio_visits(event_kind, created_at desc);
