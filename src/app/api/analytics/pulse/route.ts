import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { verifyAdminSession } from '@/lib/admin-auth';
import { checkFixedRateLimit } from '@/lib/rate-limit';
import { containsHtmlTags, normalizeSaudiPhone, isValidUuid } from '@/lib/security';

export const dynamic = 'force-dynamic';

function getAdminSupabase() {
  return createClient(
    (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim(),
    (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim()
  );
}

export async function POST(req: NextRequest) {
  try {
    const rl = checkFixedRateLimit('analytics_pulse', req, 40, 60_000);
    if (!rl.allowed) {
      return NextResponse.json({ ok: false }, { status: 429 });
    }
    const body = await req.json().catch(() => null);
    if (!body || typeof body.sessionId !== 'string' || body.sessionId.length < 8 || body.sessionId.length > 64) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    if (!/^[a-zA-Z0-9_-]+$/.test(body.sessionId)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const supabase = getAdminSupabase();
    const nowIso = new Date().toISOString();

    await supabase.from('site_sessions').upsert(
      {
        session_id: body.sessionId,
        page_path: String(body.pagePath || '/').slice(0, 80),
        last_seen_at: nowIso,
      },
      { onConflict: 'session_id' }
    );

    const cartCount = Math.max(0, Math.floor(Number(body.cartCount || 0)));
    const totalIncVat = Math.max(0, Number(Number(body.totalIncVat || 0).toFixed(2)));
    const itemsSummary = containsHtmlTags(body.itemsSummary) ? '' : String(body.itemsSummary || '').slice(0, 300);
    const customerName = containsHtmlTags(body.customerName) ? '' : String(body.customerName || '').trim().slice(0, 100);
    const validPhone = body.customerPhone ? normalizeSaudiPhone(body.customerPhone) || '' : '';

    if (cartCount > 0) {
      const payload: Record<string, unknown> = {
        session_id: body.sessionId,
        items_count: cartCount,
        total_inc_vat: totalIncVat,
        items_summary: itemsSummary,
        status: 'open',
        updated_at: nowIso,
      };
      if (customerName) payload.customer_name = customerName;
      if (validPhone) payload.customer_phone = validPhone;
      await supabase.from('abandoned_carts').upsert(payload, { onConflict: 'session_id' });
    } else if (body.cartCleared === true) {
      await supabase
        .from('abandoned_carts')
        .update({ status: 'recovered', updated_at: nowIso })
        .eq('session_id', body.sessionId)
        .eq('status', 'open');
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}

export async function GET(req: NextRequest) {
  const session = verifyAdminSession(req);
  if (!session || !session.perms.viewAnalytics) {
    return NextResponse.json({ ok: false, error: 'غير مصرح.' }, { status: 403 });
  }
  try {
    const supabase = getAdminSupabase();
    const twoMinsAgo = new Date(Date.now() - 2 * 60 * 1000).toISOString();
    const startOfDay = new Date();
    startOfDay.setUTCHours(0, 0, 0, 0);

    const [onlineRes, todayRes, cartsRes] = await Promise.all([
      supabase.from('site_sessions').select('session_id', { count: 'exact', head: true }).gte('last_seen_at', twoMinsAgo),
      supabase.from('site_sessions').select('session_id', { count: 'exact', head: true }).gte('created_at', startOfDay.toISOString()),
      supabase.from('abandoned_carts').select('*').in('status', ['open', 'reminded']).order('updated_at', { ascending: false }).limit(50),
    ]);

    return NextResponse.json({
      ok: true,
      onlineNow: onlineRes.count || 0,
      todayVisits: todayRes.count || 0,
      abandonedCarts: cartsRes.data || [],
    });
  } catch {
    return NextResponse.json({ ok: true, onlineNow: 0, todayVisits: 0, abandonedCarts: [] });
  }
}

export async function PATCH(req: NextRequest) {
  const session = verifyAdminSession(req);
  if (!session || !session.perms.viewAnalytics) {
    return NextResponse.json({ ok: false, error: 'غير مصرح.' }, { status: 403 });
  }
  try {
    const { id } = await req.json();
    if (!isValidUuid(id)) {
      return NextResponse.json({ ok: false, error: 'معرّف غير صالح.' }, { status: 400 });
    }
    const supabase = getAdminSupabase();
    await supabase
      .from('abandoned_carts')
      .update({ status: 'reminded', updated_at: new Date().toISOString() })
      .eq('id', id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'تعذّر التحديث.' }, { status: 500 });
  }
}
