import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { verifyAdminSession } from '@/lib/admin-auth';

export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = verifyAdminSession(req);
  if (!session || !session.perms.deliverPin) {
    return NextResponse.json({ error: 'غير مصرح — يلزم تسجيل دخول الموظف.' }, { status: 401 });
  }

  const { id } = await context.params;
  const { pin } = await req.json();
  const supabase = createClient(
    (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim(),
    (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim()
  );

  const { data: order, error } = await supabase
    .from('orders')
    .select('id, order_code, pickup_pin, status, rep_id, subtotal_pre_vat')
    .eq('id', id)
    .single();

  if (error || !order) return NextResponse.json({ error: 'الطلب غير موجود' }, { status: 404 });
  if (order.pickup_pin !== String(pin).trim()) {
    return NextResponse.json({ error: 'كود الاستلام (PIN) غير مطابق! لا يمكن التسليم.' }, { status: 400 });
  }

  await supabase.from('orders').update({
    status: 'completed',
    pin_verified_at: new Date().toISOString(),
  }).eq('id', order.id);

  if (order.rep_id) {
    const { data: settings } = await supabase.from('store_settings').select('rep_commission_pct').eq('id', 1).single();
    const pct = Number(settings?.rep_commission_pct ?? 5);
    const commission = Number((Number(order.subtotal_pre_vat) * (pct / 100)).toFixed(2));
    await supabase.rpc('increment_rep_commission', { rep_uid: order.rep_id, amount: commission });
  }

  return NextResponse.json({ ok: true, orderCode: order.order_code, status: 'completed', deliveredBy: session.name });
}
