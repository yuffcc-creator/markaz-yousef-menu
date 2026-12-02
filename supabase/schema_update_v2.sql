-- تحديث قاعدة البيانات v2: عروض الأسعار + نسبة منصة المعلمين (25%) + أسعار الشحن الجديدة
alter table public.store_settings
  add column if not exists teacher_platform_fee_pct numeric(5,2) not null default 25.00;

update public.store_settings
set ship_qassim_rate = 50.00,
    ship_ksa_rate = 40.00,
    updated_at = now()
where id = 1;

alter table public.ready_notes
  add column if not exists print_cost_pre_vat numeric(8,2) not null default 0,
  add column if not exists teacher_markup_pre_vat numeric(8,2) not null default 0,
  add column if not exists platform_fee_pct numeric(5,2) not null default 25.00,
  add column if not exists teacher_net_earning numeric(8,2) not null default 0,
  add column if not exists pdf_r2_key text,
  add column if not exists approval_status text not null default 'approved' check (approval_status in ('pending', 'approved', 'rejected'));

create sequence if not exists public.quote_number_seq start 101;

create table if not exists public.custom_quotes (
  id uuid primary key default gen_random_uuid(),
  quote_code text unique not null default ('QT-' || nextval('public.quote_number_seq')::text),
  customer_name text not null,
  customer_phone text not null,
  account_type text not null default 'student',
  title text not null,
  details text not null,
  quantity int not null default 1,
  pdf_r2_key text,
  quoted_price_pre_vat numeric(10,2),
  admin_note text,
  status text not null default 'pending' check (status in ('pending', 'quoted', 'paid', 'rejected')),
  converted_order_id uuid references public.orders(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.custom_quotes enable row level security;
