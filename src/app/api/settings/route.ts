import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { verifyAdminSession } from '@/lib/admin-auth';
import { DEFAULT_PRICING_CONFIG, mergePricingConfig } from '@/lib/pricing';
import { containsHtmlTags } from '@/lib/security';

export const dynamic = 'force-dynamic';

const DEFAULT_SETTINGS = {
  id: 1,
  vat_rate: 0.15,
  min_order_pre_vat: 5.0,
  free_ship_buraydah_threshold: 150.0,
  rep_commission_pct: 5.0,
  teacher_platform_fee_pct: 25.0,
  crowd_status: 'low',
  enable_studio: true,
  enable_rush: false,
  rush_pct: 30.0,
  price_banner_sqm: 40.0,
  price_sticker_sqm: 40.0,
  price_sticker_cut_sqm: 50.0,
  price_studio_sticker_sheet: 12.0,
  price_studio_cover: 15.0,
  ship_qassim_rate: 50.0,
  ship_ksa_rate: 40.0,
  announcement_text: '',
  pricing_config: DEFAULT_PRICING_CONFIG,
};

const DEFAULT_DISTRICTS = [
  { name: 'حي الصفراء', approx_km: 2, delivery_price: 20 },
  { name: 'حي الريان', approx_km: 4, delivery_price: 20 },
  { name: 'حي النهضة', approx_km: 5, delivery_price: 20 },
  { name: 'حي الأفق', approx_km: 6, delivery_price: 22 },
  { name: 'حي الإسكان', approx_km: 4, delivery_price: 20 },
  { name: 'حي الفايزية', approx_km: 6, delivery_price: 22 },
  { name: 'حي البساتين', approx_km: 7, delivery_price: 25 },
  { name: 'حي الشقة', approx_km: 12, delivery_price: 30 },
  { name: 'حي الضاحي', approx_km: 8, delivery_price: 25 },
  { name: 'حي الربوة', approx_km: 5, delivery_price: 20 },
  { name: 'حي المنتزه', approx_km: 5, delivery_price: 20 },
  { name: 'حي الرحاب', approx_km: 7, delivery_price: 25 },
  { name: 'حي الهلال', approx_km: 9, delivery_price: 25 },
  { name: 'حي النقع', approx_km: 10, delivery_price: 28 },
  { name: 'حي سلطانة', approx_km: 6, delivery_price: 22 },
];

function getAdminSupabase() {
  return createClient((process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim(), (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim());
}

export async function GET(req: NextRequest) {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ ok: true, settings: DEFAULT_SETTINGS, districts: DEFAULT_DISTRICTS, seeded: false });
    }
    const supabase = getAdminSupabase();
    let { data: settings } = await supabase.from('store_settings').select('*').eq('id', 1).single();
    if (!settings) {
      const { data: inserted } = await supabase.from('store_settings').upsert({
        id: 1,
        vat_rate: 0.15,
        min_order_pre_vat: 5.0,
        free_ship_buraydah_threshold: 150.0,
        rep_commission_pct: 5.0,
        teacher_platform_fee_pct: 25.0,
        crowd_status: 'low',
        enable_studio: true,
        enable_rush: false,
        rush_pct: 30.0,
        price_banner_sqm: 40.0,
        price_sticker_sqm: 40.0,
        price_sticker_cut_sqm: 50.0,
        price_studio_sticker_sheet: 12.0,
        price_studio_cover: 15.0,
        ship_qassim_rate: 50.0,
        ship_ksa_rate: 40.0,
      }).select('*').single();
      settings = inserted || DEFAULT_SETTINGS;
    }

    const mergedSettings = {
      ...DEFAULT_SETTINGS,
      ...settings,
      pricing_config: mergePricingConfig(settings?.pricing_config),
    };

    let { data: districts } = await supabase.from('buraydah_districts').select('*').eq('is_active', true).order('name');
    if (!districts || districts.length === 0) {
      await supabase.from('buraydah_districts').upsert(
        DEFAULT_DISTRICTS.map((d) => ({ ...d, is_active: true })),
        { onConflict: 'name' }
      );
      const refetch = await supabase.from('buraydah_districts').select('*').eq('is_active', true).order('name');
      districts = refetch.data || DEFAULT_DISTRICTS;
    }

    const adminSession = verifyAdminSession(req);
    if (!adminSession) {
      const publicSettings = { ...mergedSettings };
      delete (publicSettings as Record<string, unknown>).rep_commission_pct;
      delete (publicSettings as Record<string, unknown>).teacher_platform_fee_pct;
      return NextResponse.json({ ok: true, settings: publicSettings, districts });
    }
    return NextResponse.json({ ok: true, settings: mergedSettings, districts });
  } catch {
    return NextResponse.json({ ok: true, settings: DEFAULT_SETTINGS, districts: DEFAULT_DISTRICTS });
  }
}

export async function PATCH(req: NextRequest) {
  const session = verifyAdminSession(req);
  if (!session || (!session.perms.managePricing && !session.perms.manageShipping)) {
    return NextResponse.json({ ok: false, error: 'غير مصرح — تعديل الإعدادات مقتصر على الإدارة.' }, { status: 403 });
  }
  try {
    const body = await req.json();
    const supabase = getAdminSupabase();

    if (body.action === 'add_district') {
      if (!session.perms.manageShipping) return NextResponse.json({ ok: false, error: 'غير مصرح.' }, { status: 403 });
      const name = String(body.name || '').trim();
      if (!name || containsHtmlTags(name)) return NextResponse.json({ ok: false, error: 'اسم الحي غير صالح.' }, { status: 400 });
      const approx_km = Math.max(1, Number(body.approx_km || 5));
      const delivery_price = Math.max(0, Number(body.delivery_price || 20));
      const { data, error } = await supabase
        .from('buraydah_districts')
        .upsert({ name, approx_km, delivery_price, is_active: true }, { onConflict: 'name' })
        .select('*')
        .single();
      if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
      return NextResponse.json({ ok: true, district: data });
    }

    if (body.action === 'delete_district' && body.id) {
      if (!session.perms.manageShipping) return NextResponse.json({ ok: false, error: 'غير مصرح.' }, { status: 403 });
      await supabase.from('buraydah_districts').update({ is_active: false }).eq('id', body.id);
      return NextResponse.json({ ok: true });
    }

    if (!session.perms.managePricing) {
      return NextResponse.json({ ok: false, error: 'تعديل الأسعار مقتصر على المدير العام.' }, { status: 403 });
    }

    const allowed: Record<string, unknown> = { id: 1 };
    const numericFields = [
      'rush_pct', 'min_order_pre_vat', 'free_ship_buraydah_threshold',
      'rep_commission_pct', 'teacher_platform_fee_pct',
      'price_banner_sqm', 'price_sticker_sqm', 'price_sticker_cut_sqm',
      'price_studio_sticker_sheet', 'price_studio_cover', 'ship_qassim_rate', 'ship_ksa_rate',
    ];
    for (const f of numericFields) {
      if (body[f] !== undefined) {
        const val = Number(body[f]);
        if (!Number.isFinite(val) || val < 0) {
          return NextResponse.json({ ok: false, error: `قيمة غير صالحة للحقل ${f}.` }, { status: 400 });
        }
        allowed[f] = val;
      }
    }
    if (body.crowd_status !== undefined) allowed.crowd_status = String(body.crowd_status);
    if (body.enable_studio !== undefined) allowed.enable_studio = Boolean(body.enable_studio);
    if (body.enable_rush !== undefined) allowed.enable_rush = Boolean(body.enable_rush);
    if (body.announcement_text !== undefined) {
      if (containsHtmlTags(body.announcement_text)) {
        return NextResponse.json({ ok: false, error: 'نص الإعلان يحتوي على رموز غير مسموح بها.' }, { status: 400 });
      }
      allowed.announcement_text = String(body.announcement_text || '').trim().slice(0, 220);
    }
    if (body.pricing_config !== undefined) {
      const mergedCfg = mergePricingConfig(body.pricing_config);
      allowed.pricing_config = mergedCfg;
      allowed.enable_studio = mergedCfg.features.enable_studio;
      allowed.price_banner_sqm = mergedCfg.wide.bannerPerSqm;
      allowed.price_sticker_sqm = mergedCfg.wide.stickerPerSqm;
      allowed.price_sticker_cut_sqm = mergedCfg.wide.stickerCutPerSqm;
      allowed.price_studio_sticker_sheet = mergedCfg.studio.stickerSheet24;
      allowed.price_studio_cover = mergedCfg.studio.notebookCoverThermal;
    }

    allowed.updated_at = new Date().toISOString();
    const { data, error } = await supabase.from('store_settings').upsert(allowed).select('*').single();
    if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    return NextResponse.json({
      ok: true,
      settings: { ...DEFAULT_SETTINGS, ...data, pricing_config: mergePricingConfig(data?.pricing_config) },
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'تعذّر حفظ الإعدادات.' }, { status: 500 });
  }
}
