import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { verifyAdminSession } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const session = verifyAdminSession(req);
  if (!session || !session.perms.printAndBind) {
    return NextResponse.json({ ok: false, error: 'غير مصرح.' }, { status: 401 });
  }

  try {
    const { orderId, manualTracking } = await req.json();
    const supabase = createClient((process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim(), (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim());
    const { data: order } = await supabase.from('orders').select('*').eq('id', orderId).single();
    if (!order) return NextResponse.json({ ok: false, error: 'الطلب غير موجود.' }, { status: 404 });

    // Option A: Manual tracking number saved by staff (works immediately for any carrier!)
    if (manualTracking) {
      await supabase.from('orders').update({ tracking_number: String(manualTracking).trim() }).eq('id', order.id);
      return NextResponse.json({ ok: true, trackingNumber: String(manualTracking).trim(), mode: 'manual' });
    }

    // Option B: Live RedBox API shipment creation (activates automatically once REDBOX_API_TOKEN is set in Vercel!)
    const token = process.env.REDBOX_API_TOKEN;
    if (!token) {
      return NextResponse.json({
        ok: false,
        error: 'أضف مفتاح REDBOX_API_TOKEN في إعدادات Vercel لتفعيل إصدار بوليصة ريدبوكس تلقائياً، أو أدخل رقم التتبع يدوياً.',
      }, { status: 400 });
    }

    const addr = order.shipping_address || {};
    const payload = {
      reference: order.order_code,
      cod_amount: 0,
      cod_currency: 'SAR',
      customer_name: addr.recipientName || order.customer_name,
      customer_phone: addr.recipientPhone || order.customer_phone,
      customer_city: addr.city || 'الرياض',
      customer_address: addr.detail || addr.label || '',
      delivery_method: addr.redboxMode === 'locker' ? 'point' : 'home_delivery',
      ...(process.env.REDBOX_PICKUP_LOCATION_ID ? { pickup_location_id: process.env.REDBOX_PICKUP_LOCATION_ID } : {}),
    };

    const rbRes = await fetch('https://api.redboxsa.com/api/business/v1/create-shipment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    const rbData = await rbRes.json();
    if (!rbRes.ok || rbData.success === false) {
      return NextResponse.json({ ok: false, error: rbData.msg || 'تعذّر إنشاء شحنة ريدبوكس.' }, { status: 400 });
    }

    const tracking = rbData.tracking_number || rbData.shipment_id || '';
    if (tracking) {
      await supabase.from('orders').update({ tracking_number: tracking }).eq('id', order.id);
    }
    return NextResponse.json({
      ok: true,
      trackingNumber: tracking,
      shippingLabelUrl: rbData.shipping_label_url || null,
      trackingUrl: rbData.tracking_page_url || null,
    });
  } catch (err) {
    console.error('RedBox API error:', err);
    return NextResponse.json({ ok: false, error: 'حدث خطأ أثناء الاتصال بخادم ريدبوكس.' }, { status: 500 });
  }
}
