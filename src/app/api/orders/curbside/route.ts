import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: NextRequest) {
  try {
    const { orderCode, phoneLast4 } = await req.json();
    if (!orderCode || !phoneLast4 || String(phoneLast4).trim().length < 4) {
      return NextResponse.json({ ok: false, error: 'بيانات غير مكتملة.' }, { status: 400 });
    }
    const supabase = createClient(
      (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim(),
      (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim()
    );
    const { data: order } = await supabase
      .from('orders')
      .select('id, order_code, customer_name, customer_phone, pickup_pin, shipping_address')
      .eq('order_code', String(orderCode).trim().toUpperCase())
      .single();

    if (!order || !String(order.customer_phone || '').endsWith(String(phoneLast4).trim())) {
      return NextResponse.json({ ok: false, error: 'الطلب غير مطابق.' }, { status: 404 });
    }

    const updatedAddr = {
      ...(order.shipping_address || {}),
      curbsideArrivedAt: new Date().toISOString(),
    };
    await supabase.from('orders').update({ shipping_address: updatedAddr }).eq('id', order.id);
    return NextResponse.json({ ok: true, arrivedAt: updatedAddr.curbsideArrivedAt });
  } catch {
    return NextResponse.json({ ok: false, error: 'تعذّر إرسال تنبيه الوصول.' }, { status: 500 });
  }
}
