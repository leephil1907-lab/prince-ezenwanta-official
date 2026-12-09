-- ---------------------------------------------------------------------------
-- Enquiries: every booking, fans-club and partnership lead that comes through
-- the site, plus a server-side rate-limit ledger.
--
-- Idempotent: safe to re-run (the migrator records applied files, but this is
-- written to survive a manual re-run as well).
-- ---------------------------------------------------------------------------

create table if not exists public.enquiries (
  id            bigserial primary key,
  kind          text not null check (kind in ('booking', 'partnership', 'fansclub')),
  name          varchar(120) not null,
  email         varchar(180) not null,
  phone         varchar(40),
  company_name  varchar(160),
  package       varchar(120),
  event_date    date,
  event_type    varchar(80),
  location      varchar(160),
  tier          varchar(60),
  message       text not null default '',
  -- We never store the raw IP: only a salted hash, for abuse investigation.
  source_ip_hash char(64),
  created_at    timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx
  on public.enquiries (created_at desc);

create index if not exists enquiries_kind_created_at_idx
  on public.enquiries (kind, created_at desc);

-- Fold the older snake_case column names in, if an earlier deploy made them.
alter table public.enquiries
  add column if not exists source_ip_hash char(64);

-- ---------------------------------------------------------------------------
-- Rate limiting. Kept in the database rather than in module memory because a
-- Render web service can run more than one instance, and an in-process Map
-- would let a caller get N times the quota.
-- ---------------------------------------------------------------------------

create table if not exists public.enquiry_rate_limits (
  ip_hash          char(64) primary key,
  window_started_at timestamptz not null,
  request_count    integer not null default 0 check (request_count >= 0)
);

create index if not exists enquiry_rate_limits_window_idx
  on public.enquiry_rate_limits (window_started_at);

-- Housekeeping: a tiny function so the app can prune stale windows without a
-- cron job.
create or replace function public.prune_rate_limits()
returns void
language sql
as $$
  delete from public.enquiry_rate_limits
  where window_started_at < now() - interval '1 day';
$$;

-- The site reaches the database as the table owner over the private internal
-- connection string, so RLS is not the access control here; keep the default
-- Postgres grants away from the public roles anyway.
revoke all on public.enquiries from public;
revoke all on public.enquiry_rate_limits from public;
