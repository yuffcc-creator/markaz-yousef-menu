-- ============================================================================
-- التحديث الرابع (v4): التحكم الشامل بالأسعار والمزايا من لوحة التحكم
-- ============================================================================
alter table public.store_settings
  add column if not exists pricing_config jsonb not null default '{}'::jsonb,
  add column if not exists announcement_text text not null default '';
