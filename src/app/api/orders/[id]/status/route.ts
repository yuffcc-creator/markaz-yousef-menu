import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { verifyAdminSession } from '@/lib/admin-auth';

const ALLOWED = new Set(['pending_transfer', 'new', 'in_progress', 'ready', 'cancelled']);

export async function PATCH(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = verifyAdminSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'غير مصرح — يلزم تسجيل دخول الإدارة.' }, { status: 401 });
  }
  try {
    const { id } = await context.params;
    const body = await req.json();
    if (body.action === 'dismiss_curbside') {
      const supabase = createClient((process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim(), (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim());
      const { data: ord } = await supabase.from('orders').select('shipping_address').eq('id', id).single();
      const addr = { ...(ord?.shipping_address || {}) };
      delete addr.curbsideArrivedAt;
      await supabase.from('orders').update({ shipping_address: addr }).eq('id', id);
      return NextResponse.json({ ok: true });
    }
    const { status } = body;
    if (!ALLOWED.has(String(status))) {
      return NextResponse.json({ ok: false, error: 'حالة غير صالحة.' }, { status: 400 });
    }

    const supabase = createClient(
      (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim(),
      (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim()
    );

    const { data: current } = await supabase.from('orders').select('id, status').eq('id', id).single();
    if (!current) {
      return NextResponse.json({ ok: false, error: 'الطلب غير موجود.' }, { status: 404 });
    }
    if (current.status === 'pending_transfer' && !session.perms.confirmTransfers) {
      return NextResponse.json({ ok: false, error: 'اعتماد التحويلات البنكية مقتصر على المدير أو النائب فقط.' }, { status: 403 });
    }
    if (status === 'cancelled' && ['in_progress', 'ready', 'completed'].includes(current.status)) {
      return NextResponse.json({ ok: false, error: 'لا يمكن إلغاء الطلب بعد بدء الموظف في التنفيذ.' }, { status: 400 });
    }

    const { error } = await supabase.from('orders').update({ status }).eq('id', id);
    if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true, id: id, status });
  } catch (err) {
    console.error('PATCH status error:', err);
    return NextResponse.json({ ok: false, error: 'تعذّر تحديث حالة الطلب.' }, { status: 500 });
  }
}
