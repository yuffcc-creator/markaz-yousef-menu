-- ============================================================================
-- التحديث الخامس (v5): تتبع الزوار المتواجدين الآن والسلات المتروكة
-- ============================================================================
create table if not exists public.site_sessions (
  session_id text primary key,
  page_path text not null default '/',
  last_seen_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists idx_site_sessions_last_seen on public.site_sessions (last_seen_at desc);
create index if not exists idx_site_sessions_created on public.site_sessions (created_at desc);

create table if not exists public.abandoned_carts (
  id uuid primary key default gen_random_uuid(),
  session_id text unique not null,
  customer_name text default '',
  customer_phone text default '',
  items_count integer not null default 0,
  total_inc_vat numeric(10,2) not null default 0,
  items_summary text default '',
  status text not null default 'open' check (status in ('open', 'recovered', 'reminded')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_abandoned_carts_status on public.abandoned_carts (status, updated_at desc);

alter table public.site_sessions enable row level security;
alter table public.abandoned_carts enable row level security;
grant all on public.site_sessions to service_role;
grant all on public.abandoned_carts to service_role;
