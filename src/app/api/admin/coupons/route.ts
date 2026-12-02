import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { verifyAdminSession } from '@/lib/admin-auth';
import { containsHtmlTags } from '@/lib/security';

export const dynamic = 'force-dynamic';

function getAdminSupabase() {
  return createClient((process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim(), (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim());
}

export async function GET(req: NextRequest) {
  const session = verifyAdminSession(req);
  if (!session || !session.perms.managePricing) {
    return NextResponse.json({ ok: false, error: 'غير مصرح.' }, { status: 403 });
  }
  const supabase = getAdminSupabase();
  const { data } = await supabase.from('coupons').select('*').order('code');
  return NextResponse.json({ ok: true, coupons: data || [] });
}

export async function POST(req: NextRequest) {
  const session = verifyAdminSession(req);
  if (!session || !session.perms.managePricing) {
    return NextResponse.json({ ok: false, error: 'غير مصرح — إنشاء أكواد الخصم مقتصر على المدير العام.' }, { status: 403 });
  }
  const body = await req.json();
  const code = String(body.code || '').trim().toUpperCase();
  const discount_pct = Math.min(50, Math.max(1, Number(body.discount_pct || 10)));
  const note = String(body.note || 'كود خصم').slice(0, 120);
  if (!code || containsHtmlTags(code) || containsHtmlTags(note)) {
    return NextResponse.json({ ok: false, error: 'بيانات الكود غير صالحة.' }, { status: 400 });
  }
  const supabase = getAdminSupabase();
  const { data, error } = await supabase.from('coupons').upsert({ code, discount_pct, note, is_active: true }).select('*').single();
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, coupon: data });
}

export async function DELETE(req: NextRequest) {
  const session = verifyAdminSession(req);
  if (!session || !session.perms.managePricing) {
    return NextResponse.json({ ok: false, error: 'غير مصرح — حذف أكواد الخصم مقتصر على المدير العام.' }, { status: 403 });
  }
  const code = req.nextUrl.searchParams.get('code');
  if (!code) return NextResponse.json({ ok: false, error: 'الكود مطلوب.' }, { status: 400 });
  const supabase = getAdminSupabase();
  await supabase.from('coupons').delete().eq('code', code.trim().toUpperCase());
  return NextResponse.json({ ok: true });
}
