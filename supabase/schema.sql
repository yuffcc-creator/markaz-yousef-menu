-- ============================================================================
-- قاعدة بيانات متجر مركز يوسف للنسخ والتصوير (markazyousef.sa)
-- انسخ هذا الملف بالكامل وشغّله داخل Supabase -> SQL Editor
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1) المستخدمون والحسابات (طالب، معلم، مندوب، شركة، وموظفو الإدارة)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text unique not null,
  role text not null default 'student' check (role in ('student', 'teacher', 'rep', 'company', 'operator', 'deputy', 'admin')),
  is_verified boolean not null default true, -- المعلم والمندوب وVIP يبدأ false حتى توثيق الإدارة
  company_billing_mode text default 'per_order' check (company_billing_mode in ('per_order', 'vip')),
  wallet_balance numeric(10,2) not null default 0.00 check (wallet_balance >= 0),
  rep_commission_earned numeric(10,2) not null default 0.00,
  b2b_org_name text,
  b2b_vat_number text,
  b2b_national_address text,
  verification_proof text,
  created_at timestamptz not null default now()
);

-- 2) صلاحيات فريق العمل القابلة للتعديل (3 مستويات + تخصيص لكل موظف)
create table if not exists public.staff_permissions (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  job_title text not null,
  view_analytics boolean not null default false,
  confirm_transfers boolean not null default false,
  print_and_bind boolean not null default true,
  deliver_pin boolean not null default true,
  manage_verifications boolean not null default false,
  manage_catalog boolean not null default false,
  manage_shipping boolean not null default false,
  manage_pricing boolean not null default false,
  manage_team boolean not null default false
);

-- 3) إعدادات الأسعار والميزات المركزية (صف واحد قابل للتعديل من لوحة المدير)
create table if not exists public.store_settings (
  id int primary key default 1 check (id = 1),
  vat_rate numeric(4,2) not null default 0.15,
  min_order_pre_vat numeric(8,2) not null default 5.00,
  free_ship_buraydah_threshold numeric(8,2) not null default 150.00,
  rep_commission_pct numeric(5,2) not null default 5.00,
  crowd_status text not null default 'low' check (crowd_status in ('low', 'mid', 'high')),
  enable_studio boolean not null default true,
  enable_rush boolean not null default false,
  rush_pct numeric(5,2) not null default 30.00,
  -- أسعار الطباعة والخدمات قبل الضريبة
  price_a4_bw numeric(8,3) not null default 0.10,
  price_a4_color numeric(8,3) not null default 0.25,
  price_a3_bw numeric(8,3) not null default 0.50,
  price_a3_color numeric(8,3) not null default 2.00,
  price_thermal_a4 numeric(8,2) not null default 3.00,
  price_thermal_a3 numeric(8,2) not null default 6.00,
  price_banner_sqm numeric(8,2) not null default 40.00,
  price_sticker_sqm numeric(8,2) not null default 40.00,
  price_sticker_cut_sqm numeric(8,2) not null default 50.00, -- يضاف للطباعة = 90 ر.س/م²
  price_studio_sticker_sheet numeric(8,2) not null default 12.00,
  price_studio_cover numeric(8,2) not null default 15.00,
  price_nb_60 numeric(8,2) not null default 5.00,
  price_nb_100 numeric(8,2) not null default 10.00,
  price_nb_150 numeric(8,2) not null default 15.00,
  price_nb_200 numeric(8,2) not null default 20.00,
  ship_qassim_rate numeric(8,2) not null default 28.00,
  ship_ksa_rate numeric(8,2) not null default 35.00,
  updated_at timestamptz not null default now()
);

insert into public.store_settings (id) values (1) on conflict (id) do nothing;

-- 4) أحياء بريدة وأسعار التوصيل (قابلة للإضافة والتعديل من لوحة التحكم)
create table if not exists public.buraydah_districts (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  approx_km int not null default 5,
  delivery_price numeric(8,2) not null default 20.00,
  is_active boolean not null default true
);

insert into public.buraydah_districts (name, approx_km, delivery_price) values
  ('حي الصفراء (جوار المركز)', 2, 20),
  ('حي الريان', 4, 20),
  ('حي النهضة', 5, 20),
  ('حي الإسكان', 6, 22),
  ('حي الفايزية', 6, 22),
  ('حي المنتزه', 7, 24),
  ('حي الربوة', 8, 25),
  ('حي الرحاب', 10, 28),
  ('حي الأفق', 11, 30),
  ('حي البساتين', 12, 30),
  ('حي النقع', 12, 32),
  ('حي الشقة', 14, 35)
on conflict (name) do nothing;

-- 5) المناهج المدرسية والمذكرات الجاهزة ورادار الطلب
create table if not exists public.curricula_books (
  id uuid primary key default gen_random_uuid(),
  stage text not null check (stage in ('elementary', 'middle', 'high')),
  grade_name text not null,
  book_title text not null,
  page_count int not null check (page_count > 0),
  cover_image_url text,
  is_active boolean not null default true
);

create table if not exists public.ready_notes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid references public.profiles(id) on delete set null,
  title text not null,
  category text not null,
  page_count int not null default 80,
  price_pre_vat numeric(8,2) not null,
  cover_image_url text,
  pdf_r2_key text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.missing_note_requests (
  id uuid primary key default gen_random_uuid(),
  note_title text not null,
  school_or_uni text not null,
  teacher_name text not null,
  teacher_phone text,
  votes int not null default 1,
  status text not null default 'open' check (status in ('open', 'contacted', 'added')),
  created_at timestamptz not null default now()
);

-- 6) أكواد الخصم (الافتتاح / العملاء / دعوة الصديق 5%+5%) وبطاقات الإهداء
create table if not exists public.coupons (
  code text primary key,
  discount_pct numeric(5,2) not null check (discount_pct > 0 and discount_pct <= 50),
  note text,
  owner_user_id uuid references public.profiles(id) on delete set null, -- لصاحب كود دعوة الصديق
  is_active boolean not null default true,
  expires_at timestamptz
);

create table if not exists public.gift_cards (
  code text primary key,
  amount numeric(8,2) not null check (amount in (50, 100, 200)),
  is_redeemed boolean not null default false,
  redeemed_by uuid references public.profiles(id),
  redeemed_at timestamptz,
  created_at timestamptz not null default now()
);

-- 7) غرف التجميع الذكي للدفعة (Group Print Rooms)
create table if not exists public.group_print_rooms (
  id uuid primary key default gen_random_uuid(),
  room_code text unique not null,
  creator_id uuid references public.profiles(id),
  title text not null,
  pdf_r2_key text not null,
  target_students int not null default 20,
  joined_count int not null default 0,
  unit_price_pre_vat numeric(8,2) not null,
  expires_at timestamptz not null default (now() + interval '48 hours'),
  status text not null default 'open' check (status in ('open', 'printing', 'completed'))
);

-- 8) الطلبات وبنودها (برقم طلب موحد + كود PIN إلزامي للتسليم + الدفع الجزئي + B2B)
create sequence if not exists public.order_number_seq start 1001;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text unique not null default ('MY-' || nextval('public.order_number_seq')::text),
  customer_id uuid references public.profiles(id),
  customer_name text not null,
  customer_phone text not null,
  pickup_pin char(4) not null,
  status text not null default 'new' check (status in ('pending_transfer', 'new', 'in_progress', 'ready', 'completed', 'cancelled')),
  fulfillment_type text not null check (fulfillment_type in ('pickup', 'shipping')),
  shipping_zone text check (shipping_zone in ('buraydah', 'qassim', 'ksa')),
  shipping_address jsonb,
  shipping_fee_pre_vat numeric(8,2) not null default 0,
  tracking_number text,
  -- المالية والدفع الجزئي
  subtotal_pre_vat numeric(10,2) not null,
  discount_pre_vat numeric(10,2) not null default 0,
  vat_amount numeric(10,2) not null,
  total_inc_vat numeric(10,2) not null,
  wallet_used numeric(10,2) not null default 0,
  gateway_paid numeric(10,2) not null default 0,
  payment_method text not null check (payment_method in ('wallet', 'mada', 'apple_pay', 'bank_transfer')),
  transfer_receipt_r2_key text,
  -- الفاتورة الضريبية B2B (متغيرة لكل طلب للمناديب والشركات)
  b2b_invoice_data jsonb,
  -- التوثيق والتسليم والعمولات
  rep_id uuid references public.profiles(id),
  delivered_by uuid references public.profiles(id),
  pin_verified_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  item_type text not null,
  title text not null,
  specs_summary text not null,
  quantity int not null default 1,
  locked_page_count int,
  binding_direction text check (binding_direction in ('rtl', 'ltr')),
  pdf_r2_key text,
  is_confidential boolean not null default false, -- يُحذف الملف بعد 10 دقائق من الطباعة
  unit_price_pre_vat numeric(10,2) not null
);

-- تفعيل حماية الصفوف (Row Level Security)
alter table public.profiles enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "Users view own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "Users view own orders" on public.orders
  for select using (auth.uid() = customer_id);
