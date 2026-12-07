-- Production enquiry storage and globally shared rate limiting.
-- Apply once in the Supabase SQL editor before deploying this branch.

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'booking',
  name text not null,
  email text not null,
  phone text,
  company_name text,
  package text,
  event_date date,
  event_type text,
  location text,
  tier text,
  message text not null default '',
  source_ip text,
  created_at timestamptz not null default now()
);

alter table public.enquiries
  add column if not exists kind text not null default 'booking',
  add column if not exists company_name text,
  add column if not exists package text,
  add column if not exists tier text;

alter table public.enquiries enable row level security;
revoke all on public.enquiries from anon, authenticated;

create table if not exists public.enquiry_rate_limits (
  ip_hash text primary key,
  window_started_at timestamptz not null,
  request_count integer not null check (request_count >= 0)
);

alter table public.enquiry_rate_limits enable row level security;
revoke all on public.enquiry_rate_limits from anon, authenticated;

create or replace function public.check_enquiry_rate_limit(
  p_ip_hash text,
  p_window_seconds integer default 60,
  p_max_requests integer default 4
)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_count integer;
  v_now timestamptz := clock_timestamp();
begin
  if p_ip_hash is null or length(p_ip_hash) <> 64 then
    raise exception 'Invalid rate-limit key';
  end if;

  insert into public.enquiry_rate_limits (ip_hash, window_started_at, request_count)
  values (p_ip_hash, v_now, 1)
  on conflict (ip_hash) do update
    set window_started_at = case
          when public.enquiry_rate_limits.window_started_at
               <= v_now - make_interval(secs => greatest(p_window_seconds, 1))
          then v_now
          else public.enquiry_rate_limits.window_started_at
        end,
        request_count = case
          when public.enquiry_rate_limits.window_started_at
               <= v_now - make_interval(secs => greatest(p_window_seconds, 1))
          then 1
          else public.enquiry_rate_limits.request_count + 1
        end
  returning request_count into v_count;

  -- Opportunistic cleanup; the primary-key upsert above remains atomic.
  delete from public.enquiry_rate_limits
  where window_started_at < v_now - interval '1 day';

  return v_count > greatest(p_max_requests, 1);
end;
$$;

revoke all on function public.check_enquiry_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.check_enquiry_rate_limit(text, integer, integer) to service_role;
