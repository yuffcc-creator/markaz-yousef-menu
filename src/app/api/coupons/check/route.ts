import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { checkRateLimit, recordFailedAttempt, resetRateLimit } from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const rl = checkRateLimit('coupon_check', req);
  if (!rl.allowed) {
    return NextResponse.json({ ok: false, error: 'محاولات كثيرة — حاول لاحقاً.' }, { status: 429 });
  }
  const code = (req.nextUrl.searchParams.get('code') || '').trim().toUpperCase();
  if (!code) return NextResponse.json({ ok: false, error: 'أدخل كود الخصم.' }, { status: 400 });

  try {
    const supabase = createClient((process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim(), (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim());
    const { data } = await supabase
      .from('coupons')
      .select('code, discount_pct, note')
      .eq('code', code)
      .eq('is_active', true)
      .single();
    if (!data) {
      recordFailedAttempt('coupon_check', req);
      return NextResponse.json({ ok: false, error: 'كود الخصم غير موجود أو منتهي.' }, { status: 404 });
    }
    resetRateLimit('coupon_check', req);
    return NextResponse.json({ ok: true, coupon: { code: data.code, pct: Number(data.discount_pct), note: data.note || '' } });
  } catch {
    return NextResponse.json({ ok: false, error: 'تعذّر التحقق من الكود.' }, { status: 500 });
  }
}
