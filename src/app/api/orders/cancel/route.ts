import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { checkRateLimit, recordFailedAttempt, resetRateLimit } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  try {
    const rl = checkRateLimit('orders_cancel', req);
    if (!rl.allowed) {
      const mins = Math.max(1, Math.ceil(rl.retryAfterSec / 60));
      return NextResponse.json(
        { ok: false, error: `تم إيقاف المحاولات مؤقتاً. حاول بعد ${mins} دقيقة.` },
        { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
      );
    }

    const { orderCode, phoneLast4 } = await req.json();
    const last4 = String(phoneLast4 || '').trim();
    if (!orderCode || !/^\d{4}$/.test(last4)) {
      return NextResponse.json({ ok: false, error: 'بيانات غير مكتملة — يلزم رقم الطلب وآخر 4 أرقام صحيحة.' }, { status: 400 });
    }
    const supabase = createClient(
      (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim(),
      (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim()
    );
    const { data: order } = await supabase
      .from('orders')
      .select('id, status, customer_phone, transfer_receipt_r2_key')
      .eq('order_code', String(orderCode).trim().toUpperCase())
      .single();

    if (!order || !String(order.customer_phone || '').endsWith(last4)) {
      const failRes = recordFailedAttempt('orders_cancel', req);
      if (failRes.locked) {
        return NextResponse.json(
          { ok: false, error: 'تم تجاوز 5 محاولات خاطئة — تم الإيقاف المؤقت لمدة 15 دقيقة.' },
          { status: 429, headers: { 'Retry-After': String(failRes.retryAfterSec) } }
        );
      }
      return NextResponse.json({ ok: false, error: 'الطلب غير مطابق.' }, { status: 404 });
    }
    resetRateLimit('orders_cancel', req);

    if (!['pending_transfer', 'new'].includes(order.status)) {
      return NextResponse.json({ ok: false, error: 'لا يمكن إلغاء الطلب بعد بدء الموظف في التنفيذ.' }, { status: 400 });
    }
    if (order.status === 'pending_transfer' && order.transfer_receipt_r2_key) {
      return NextResponse.json(
        { ok: false, error: 'تم رفع إيصال التحويل لهذا الطلب — يرجى التواصل مع خدمة العملاء للإلغاء.' },
        { status: 400 }
      );
    }

    await supabase.from('orders').update({ status: 'cancelled' }).eq('id', order.id);
    return NextResponse.json({ ok: true, status: 'cancelled' });
  } catch {
    return NextResponse.json({ ok: false, error: 'تعذّر إلغاء الطلب.' }, { status: 500 });
  }
}
