import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { verifyAdminSession } from '@/lib/admin-auth';
import { checkRateLimit, checkFixedRateLimit, recordFailedAttempt, resetRateLimit } from '@/lib/rate-limit';
import { normalizeSaudiPhone, containsHtmlTags, generateRandomQuoteCode, isValidOrderR2Key } from '@/lib/security';

export const dynamic = 'force-dynamic';

const ALLOWED_ACCOUNT_TYPES = new Set(['student', 'teacher', 'rep', 'company', 'school']);

function getAdminSupabase() {
  return createClient((process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim(), (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim());
}

export async function GET(req: NextRequest) {
  try {
    const supabase = getAdminSupabase();
    const code = req.nextUrl.searchParams.get('code');
    const phoneLast4 = req.nextUrl.searchParams.get('phoneLast4');
    const adminSession = verifyAdminSession(req);

    if (!adminSession) {
      const burst = checkFixedRateLimit('quotes_lookup_burst', req, 10, 60_000);
      if (!burst.allowed) {
        return NextResponse.json(
          { ok: false, error: 'تم تجاوز الحد المسموح للبحث — حاول بعد دقيقة.' },
          { status: 429, headers: { 'Retry-After': String(burst.retryAfterSec) } }
        );
      }

      const rl = checkRateLimit('quotes_lookup', req);
      if (!rl.allowed) {
        const mins = Math.max(1, Math.ceil(rl.retryAfterSec / 60));
        return NextResponse.json(
          { ok: false, error: `تم إيقاف البحث مؤقتاً بعد 5 محاولات خاطئة. حاول بعد ${mins} دقيقة.` },
          { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
        );
      }
      if (!code || !phoneLast4 || !/^\d{4}$/.test(phoneLast4.trim())) {
        return NextResponse.json({ ok: false, error: 'غير مصرح — يلزم رمز العرض وآخر 4 أرقام صحيحة من الجوال.' }, { status: 401 });
      }
      const { data, error } = await supabase
        .from('custom_quotes')
        .select('id, quote_code, title, details, quantity, quoted_price_pre_vat, admin_note, status, customer_phone, created_at')
        .eq('quote_code', code.trim().toUpperCase())
        .limit(1);

      if (error || !data || data.length === 0 || !String(data[0].customer_phone || '').endsWith(phoneLast4.trim())) {
        const failRes = recordFailedAttempt('quotes_lookup', req);
        if (failRes.locked) {
          return NextResponse.json(
            { ok: false, error: 'تم تجاوز 5 محاولات خاطئة — تم الإيقاف المؤقت لمدة 15 دقيقة.' },
            { status: 429, headers: { 'Retry-After': String(failRes.retryAfterSec) } }
          );
        }
        return NextResponse.json({ ok: true, quotes: [] });
      }
      resetRateLimit('quotes_lookup', req);
      const row = data[0];
      return NextResponse.json({
        ok: true,
        quotes: [{
          id: row.id,
          quote_code: row.quote_code,
          title: row.title,
          details: row.details,
          quantity: row.quantity,
          quoted_price_pre_vat: row.quoted_price_pre_vat,
          admin_note: row.admin_note,
          status: row.status,
          created_at: row.created_at,
        }],
      });
    }

    const { data, error } = await supabase
      .from('custom_quotes')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);
    if (error) return NextResponse.json({ ok: false, quotes: [], error: 'تعذّر جلب عروض الأسعار.' }, { status: 500 });
    return NextResponse.json({ ok: true, quotes: data || [] });
  } catch {
    return NextResponse.json({ ok: false, quotes: [], error: 'تعذّر جلب عروض الأسعار.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const burst = checkFixedRateLimit('quotes_create_burst', req, 10, 60_000);
    if (!burst.allowed) {
      return NextResponse.json(
        { ok: false, error: 'تم تجاوز الحد المسموح لإرسال الطلبات — حاول بعد دقيقة.' },
        { status: 429, headers: { 'Retry-After': String(burst.retryAfterSec) } }
      );
    }

    const body = await req.json();
    const validPhone = normalizeSaudiPhone(body.customerPhone);
    if (!validPhone) {
      return NextResponse.json(
        { ok: false, error: 'رقم الجوال السعودي غير صالح. يجب أن يبدأ بـ 05 ويتكون من 10 أرقام.' },
        { status: 422 }
      );
    }

    const customerName = String(body.customerName || '').trim();
    const title = String(body.title || '').trim();
    const details = String(body.details || '').trim();
    const accountType = String(body.accountType || 'student').trim().toLowerCase();
    const qtyNum = Number(body.quantity);

    if (customerName.length < 2 || customerName.length > 120) {
      return NextResponse.json({ ok: false, error: 'يرجى كتابة الاسم بشكل صحيح (2 إلى 120 حرفاً).' }, { status: 400 });
    }
    if (title.length < 2 || title.length > 180) {
      return NextResponse.json({ ok: false, error: 'عنوان الطلب يجب أن يكون بين 2 و180 حرفاً.' }, { status: 400 });
    }
    if (details.length > 1500) {
      return NextResponse.json({ ok: false, error: 'التفاصيل يجب ألا تتجاوز 1500 حرف.' }, { status: 400 });
    }
    if (!ALLOWED_ACCOUNT_TYPES.has(accountType)) {
      return NextResponse.json({ ok: false, error: 'نوع الحساب غير صالح.' }, { status: 400 });
    }
    if (!Number.isInteger(qtyNum) || qtyNum < 1 || qtyNum > 100000) {
      return NextResponse.json({ ok: false, error: 'الكمية يجب أن تكون رقماً صحيحاً بين 1 و100,000.' }, { status: 400 });
    }
    if (containsHtmlTags(customerName) || containsHtmlTags(title) || containsHtmlTags(details)) {
      return NextResponse.json({ ok: false, error: 'الحقول النصية تحتوي على رموز غير مسموح بها.' }, { status: 400 });
    }
    if (!isValidOrderR2Key(body.pdfR2Key)) {
      return NextResponse.json({ ok: false, error: 'مسار الملف المرفق غير صالح.' }, { status: 400 });
    }

    const supabase = getAdminSupabase();
    const { data, error } = await supabase.from('custom_quotes').insert({
      quote_code: generateRandomQuoteCode(),
      customer_name: customerName,
      customer_phone: validPhone,
      account_type: accountType,
      title,
      details,
      quantity: qtyNum,
      pdf_r2_key: body.pdfR2Key ? String(body.pdfR2Key) : null,
      status: 'pending',
    }).select('id, quote_code, title, details, quantity, quoted_price_pre_vat, admin_note, status, created_at').single();

    if (error || !data) {
      return NextResponse.json({ ok: false, error: 'تعذّر حفظ طلب عرض السعر.' }, { status: 500 });
    }
    return NextResponse.json({ ok: true, quote: data });
  } catch {
    return NextResponse.json({ ok: false, error: 'تعذّر إرسال طلب عرض السعر.' }, { status: 500 });
  }
}
