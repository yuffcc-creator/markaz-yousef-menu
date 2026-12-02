alter table public.curricula_books
  add column if not exists custom_price_pre_vat numeric(8,2);

alter table public.store_settings
  add column if not exists term1_active boolean not null default true,
  add column if not exists term2_active boolean not null default false;
