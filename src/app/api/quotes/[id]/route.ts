import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { verifyAdminSession } from '@/lib/admin-auth';
import { containsHtmlTags, isValidUuid } from '@/lib/security';

const ALLOWED_ADMIN_STATUSES = new Set(['pending', 'quoted', 'rejected']);

function getAdminSupabase() {
  return createClient((process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim(), (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim());
}

export async function PATCH(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = verifyAdminSession(req);
  if (!session || !session.perms.confirmTransfers) {
    return NextResponse.json({ ok: false, error: 'غير مصرح — تسعير العروض مقتصر على الإدارة.' }, { status: 403 });
  }
  if (!isValidUuid(id)) {
    return NextResponse.json({ ok: false, error: 'معرّف العرض غير صالح.' }, { status: 400 });
  }
  try {
    const { id } = await context.params;
    const body = await req.json();
    const update: Record<string, unknown> = { updated_at: new Date().toISOString() };

    if (body.status !== undefined) {
      const nextSt = String(body.status).trim();
      if (nextSt === 'paid') {
        return NextResponse.json({ ok: false, error: 'حالة مدفوع تُعتمد تلقائياً من الدفع فقط.' }, { status: 400 });
      }
      if (!ALLOWED_ADMIN_STATUSES.has(nextSt)) {
        return NextResponse.json({ ok: false, error: 'حالة العرض غير صالحة.' }, { status: 400 });
      }
      update.status = nextSt;
    }

    if (body.quotedPricePreVat !== undefined) {
      const price = Number(body.quotedPricePreVat);
      if (!Number.isFinite(price) || price <= 0 || price > 500000) {
        return NextResponse.json({ ok: false, error: 'السعر المعتمد يجب أن يكون رقماً أكبر من صفر (بحد أقصى 500,000).' }, { status: 400 });
      }
      update.quoted_price_pre_vat = Number(price.toFixed(2));
    }

    if (update.status === 'quoted' && update.quoted_price_pre_vat === undefined) {
      return NextResponse.json({ ok: false, error: 'يجب تحديد سعر صالح أكبر من صفر لتفعيل العرض.' }, { status: 400 });
    }

    if (body.adminNote !== undefined) {
      const note = String(body.adminNote || '').trim();
      if (containsHtmlTags(note)) {
        return NextResponse.json({ ok: false, error: 'ملاحظة الإدارة تحتوي على رموز غير مسموح بها.' }, { status: 400 });
      }
      update.admin_note = note.slice(0, 500);
    }

    const supabase = getAdminSupabase();
    const { data: existingQ } = await supabase.from('custom_quotes').select('status, quoted_price_pre_vat').eq('id', id).single();
    if (!existingQ) {
      return NextResponse.json({ ok: false, error: 'عرض السعر غير موجود.' }, { status: 404 });
    }
    if (existingQ.status === 'paid') {
      return NextResponse.json({ ok: false, error: 'العرض مدفوع بالفعل ولا يمكن تعديله.' }, { status: 400 });
    }
    if (existingQ.status === 'quoted' && update.quoted_price_pre_vat !== undefined && Number(update.quoted_price_pre_vat) !== Number(existingQ.quoted_price_pre_vat)) {
      return NextResponse.json({ ok: false, error: 'العرض مفعّل بالفعل ولا يمكن تعديل سعره بعد الاعتماد.' }, { status: 400 });
    }
    const { data, error } = await supabase.from('custom_quotes').update(update).eq('id', id).select('*').single();
    if (error || !data) {
      return NextResponse.json({ ok: false, error: 'تعذّر تحديث عرض السعر.' }, { status: 500 });
    }
    return NextResponse.json({ ok: true, quote: data });
  } catch {
    return NextResponse.json({ ok: false, error: 'تعذّر تحديث عرض السعر.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = verifyAdminSession(req);
  if (!session || !session.perms.managePricing) {
    return NextResponse.json({ ok: false, error: 'غير مصرح — حذف العروض مقتصر على المدير العام.' }, { status: 403 });
  }
  if (!isValidUuid(id)) {
    return NextResponse.json({ ok: false, error: 'معرّف العرض غير صالح.' }, { status: 400 });
  }
  try {
    const supabase = getAdminSupabase();
    const { error } = await supabase.from('custom_quotes').delete().eq('id', id);
    if (error) {
      return NextResponse.json({ ok: false, error: 'تعذّر حذف عرض السعر.' }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'تعذّر حذف عرض السعر.' }, { status: 500 });
  }
}
