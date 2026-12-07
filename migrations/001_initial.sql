-- Prince Ezenwanta official website — PostgreSQL schema.
-- Applied by scripts/migrate.mjs before every Render deploy.

create table if not exists public.enquiries (
  id bigserial primary key,
  kind text not null check (kind in ('booking', 'partnership', 'fansclub')),
  name varchar(120) not null,
  email varchar(180) not null,
  phone varchar(40),
  company_name varchar(160),
  package varchar(120),
  event_date date,
  event_type varchar(80),
  location varchar(160),
  tier varchar(60),
  message text not null default '',
  source_ip_hash char(64),
  created_at timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx
  on public.enquiries (created_at desc);
create index if not exists enquiries_kind_created_at_idx
  on public.enquiries (kind, created_at desc);

create table if not exists public.enquiry_rate_limits (
  ip_hash char(64) primary key,
  window_started_at timestamptz not null,
  request_count integer not null check (request_count >= 0)
);

create index if not exists enquiry_rate_limits_window_idx
  on public.enquiry_rate_limits (window_started_at);

revoke all on public.enquiries from public;
revoke all on public.enquiry_rate_limits from public;
