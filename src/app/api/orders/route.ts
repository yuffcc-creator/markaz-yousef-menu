import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import {
  MIN_ORDER_PRE_VAT,
  VAT_RATE,
  FREE_SHIP_BURAYDAH_THRESHOLD,
  mergePricingConfig,
  calculatePrintItemPreVat,
  calculateStickerOrBanner,
  PaperSize,
  PrintColor,
  PrintSides,
  BindingType,
} from '@/lib/pricing';
import { generateZatcaQrBase64 } from '@/lib/zatca-qr';
import { verifyAdminSession } from '@/lib/admin-auth';
import { checkRateLimit, checkFixedRateLimit, recordFailedAttempt, resetRateLimit } from '@/lib/rate-limit';
import { normalizeSaudiPhone, containsHtmlTags, generateRandomOrderCode, isValidOrderR2Key } from '@/lib/security';

export const dynamic = 'force-dynamic';

function getAdminSupabase() {
  return createClient(
    (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim(),
    (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim()
  );
}

export async function GET(req: NextRequest) {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ ok: false, orders: [], error: 'Supabase not configured' }, { status: 200 });
    }
    const supabase = getAdminSupabase();
    const code = req.nextUrl.searchParams.get('code');
    const phoneLast4 = req.nextUrl.searchParams.get('phoneLast4');
    const adminSession = verifyAdminSession(req);

    // Public guest tracking: ONLY allowed with BOTH exact order code AND 4-digit phone suffix.
    // Note: pickup_pin is NEVER exposed in public unauthenticated tracking.
    if (!adminSession) {
      const burst = checkFixedRateLimit('orders_lookup_burst', req, 10, 60_000);
      if (!burst.allowed) {
        return NextResponse.json(
          { ok: false, error: 'تم تجاوز الحد المسموح لتتبع الطلبات — حاول بعد دقيقة.' },
          { status: 429, headers: { 'Retry-After': String(burst.retryAfterSec) } }
        );
      }
      const normalizedCode = (code || '').trim().toUpperCase();
      const rlIp = checkRateLimit('orders_lookup', req);
      const rlCode = normalizedCode ? checkRateLimit('orders_lookup_code', req, normalizedCode) : { allowed: true, retryAfterSec: 0 };
      if (!rlIp.allowed || !rlCode.allowed) {
        const retry = Math.max(rlIp.retryAfterSec, rlCode.retryAfterSec);
        const mins = Math.max(1, Math.ceil(retry / 60));
        return NextResponse.json(
          { ok: false, error: `تم إيقاف البحث مؤقتاً بعد 5 محاولات خاطئة. حاول بعد ${mins} دقيقة.` },
          { status: 429, headers: { 'Retry-After': String(retry) } }
        );
      }
      if (!normalizedCode || !phoneLast4 || !/^\d{4}$/.test(phoneLast4.trim())) {
        return NextResponse.json({ ok: false, error: 'غير مصرح — يلزم رقم الطلب وآخر 4 أرقام صحيحة من الجوال.' }, { status: 401 });
      }
      const { data, error } = await supabase
        .from('orders')
        .select('order_code, status, customer_phone, created_at, fulfillment_type, total_inc_vat, tracking_number')
        .eq('order_code', normalizedCode)
        .limit(1);

      if (error || !data || data.length === 0 || !String(data[0].customer_phone || '').endsWith(phoneLast4.trim())) {
        const failIp = recordFailedAttempt('orders_lookup', req);
        const failCode = recordFailedAttempt('orders_lookup_code', req, normalizedCode);
        if (failIp.locked || failCode.locked) {
          const retry = Math.max(failIp.retryAfterSec, failCode.retryAfterSec);
          return NextResponse.json(
            { ok: false, error: 'تم تجاوز 5 محاولات خاطئة — تم الإيقاف المؤقت لمدة 15 دقيقة.' },
            { status: 429, headers: { 'Retry-After': String(retry) } }
          );
        }
        return NextResponse.json({ ok: true, orders: [] });
      }

      resetRateLimit('orders_lookup', req);
      resetRateLimit('orders_lookup_code', req, normalizedCode);
      return NextResponse.json({
        ok: true,
        orders: [{
          order_code: data[0].order_code,
          status: data[0].status,
          created_at: data[0].created_at,
          fulfillment_type: data[0].fulfillment_type,
          total_inc_vat: data[0].total_inc_vat,
          tracking_number: data[0].tracking_number || null,
        }],
      });
    }

    // Authenticated Admin/Staff: full orders list including pickup_pin
    let query = supabase
      .from('orders')
      .select('*, order_items(*)')
      .order('created_at', { ascending: false })
      .limit(100);
    if (code) query = query.eq('order_code', code.trim().toUpperCase());

    const { data, error } = await query;
    if (error) {
      return NextResponse.json({ ok: false, orders: [], error: error.message }, { status: 500 });
    }
    return NextResponse.json({ ok: true, orders: data || [] });
  } catch (err) {
    console.error('GET /api/orders error:', err);
    return NextResponse.json({ ok: false, orders: [], error: 'تعذّر جلب الطلبات.' }, { status: 500 });
  }
}

const BUILTIN_NOTE_PRICES: Record<string, number> = { n1: 22, n2: 28 };

export async function POST(req: NextRequest) {
  try {
    const postRl = checkFixedRateLimit('orders_create', req, 10, 60_000);
    if (!postRl.allowed) {
      return NextResponse.json(
        { ok: false, error: 'تم تجاوز الحد المسموح لإنشاء الطلبات — حاول بعد دقيقة.' },
        { status: 429, headers: { 'Retry-After': String(postRl.retryAfterSec) } }
      );
    }
    const body = await req.json();
    const items = Array.isArray(body.items) ? body.items : [];
    if (items.length === 0) {
      return NextResponse.json({ ok: false, error: 'السلة فارغة.' }, { status: 400 });
    }

    const validPhone = normalizeSaudiPhone(body.customerPhone);
    if (!validPhone) {
      return NextResponse.json(
        { ok: false, error: 'رقم الجوال السعودي غير صالح. يجب أن يبدأ بـ 05 ويتكون من 10 أرقام.' },
        { status: 422 }
      );
    }

    if (containsHtmlTags(body.customerName)) {
      return NextResponse.json({ ok: false, error: 'الاسم يحتوي على رموز غير مسموح بها.' }, { status: 400 });
    }
    if (body.shippingAddress && typeof body.shippingAddress === 'object') {
      const sa = body.shippingAddress as Record<string, unknown>;
      if (containsHtmlTags(sa.label) || containsHtmlTags(sa.city) || containsHtmlTags(sa.district) || containsHtmlTags(sa.details)) {
        return NextResponse.json({ ok: false, error: 'بيانات العنوان تحتوي على رموز غير مسموح بها.' }, { status: 400 });
      }
    }

    const supabase = getAdminSupabase();
    const { data: dbSettings } = await supabase.from('store_settings').select('*').eq('id', 1).single();
    const vatRate = Number(dbSettings?.vat_rate ?? VAT_RATE);
    const minOrderPreVat = Number(dbSettings?.min_order_pre_vat ?? MIN_ORDER_PRE_VAT);
    const freeBuraydah = Number(dbSettings?.free_ship_buraydah_threshold ?? FREE_SHIP_BURAYDAH_THRESHOLD);
    const qassimShip = Number(dbSettings?.ship_qassim_rate ?? 50);
    const ksaShip = Number(dbSettings?.ship_ksa_rate ?? 40);
    const pricingCfg = mergePricingConfig(dbSettings?.pricing_config);

    // 1) SERVER-SIDE AUTHORITATIVE PRICE RECALCULATION using live Supabase pricing_config
    let serverSubtotal = 0;
    const verifiedItems: Array<Record<string, unknown>> = [];

    for (const raw of items) {
      if (!isValidOrderR2Key(raw.pdfR2Key)) {
        return NextResponse.json({ ok: false, error: 'مسار الملف المرفق غير صالح.' }, { status: 400 });
      }
      if (containsHtmlTags(raw.title) || containsHtmlTags(raw.meta) || containsHtmlTags(raw.fileName)) {
        return NextResponse.json({ ok: false, error: 'تفاصيل المنتج تحتوي على رموز غير مسموح بها.' }, { status: 400 });
      }

      const qty = Math.max(1, Math.min(5000, Math.floor(Number(raw.qty || 1))));
      let unitPreVat = 0;

      if (raw.itemType === 'print' && raw.printConfig) {
        const pc = raw.printConfig;
        const size: PaperSize = pc.size === 'A3' ? 'A3' : 'A4';
        const color: PrintColor = pc.color === 'bw' ? 'bw' : 'color';
        const sides: PrintSides = pc.sides === 'single' ? 'single' : 'double';
        const slides: 1 | 2 | 4 = pc.slides === 4 ? 4 : pc.slides === 2 ? 2 : 1;
        const pages = Math.max(1, Math.floor(Number(pc.pages || 1)));
        const copies = Math.max(1, Math.min(5000, Math.floor(Number(pc.copies || 1))));
        const validBindings: BindingType[] = ['none', 'corner', 'side', 'tape', 'spiral', 'thread', 'thermal'];
        const binding: BindingType = validBindings.includes(pc.bindingId) ? pc.bindingId : 'none';

        const sheetsCheck = sides === 'double' ? Math.ceil(Math.ceil(pages / slides) / 2) : Math.ceil(pages / slides);
        if ((binding === 'spiral' && sheetsCheck > (size === 'A3' ? 300 : 310)) || (binding === 'tape' && size === 'A4' && sheetsCheck > 200) || (binding === 'thermal' && sheetsCheck > 50)) {
          return NextResponse.json({ ok: false, error: 'عدد الأوراق يتجاوز حد التغليف الآلي — يرجى طلب عرض سعر لهذا الملف.' }, { status: 400 });
        }
        const calc = calculatePrintItemPreVat({
          size, color, sides, pages, slidesPerFace: slides, copies, binding,
          addPageNum: Boolean(pc.addPageNum),
          addFrame: Boolean(pc.addFrame),
          addSecret: Boolean(pc.addSecret),
          config: pricingCfg,
        });
        unitPreVat = Number(calc.totalPreVat.toFixed(2));
      } else if (raw.itemType === 'quote' && raw.quoteCode) {
        const { data: qRow } = await supabase
          .from('custom_quotes')
          .select('quoted_price_pre_vat, status')
          .eq('quote_code', String(raw.quoteCode))
          .single();
        if (!qRow || qRow.status !== 'quoted' || !qRow.quoted_price_pre_vat) {
          return NextResponse.json({ ok: false, error: 'عرض السعر غير معتمد أو تم سداده مسبقاً.' }, { status: 400 });
        }
        unitPreVat = Number(qRow.quoted_price_pre_vat);
      } else if (raw.itemType === 'plan' && raw.planConfig) {
        const pl = raw.planConfig;
        const pSize = pl.size === 'A0' ? 'A0' : pl.size === 'A1' ? 'A1' : 'A2';
        const pColor = pl.color === 'bw' ? 'bw' : 'color';
        const pPages = Math.max(1, Math.floor(Number(pl.pages || 1)));
        const pCopies = Math.max(1, Math.min(500, Math.floor(Number(pl.copies || 1))));
        unitPreVat = Number((pricingCfg.plans[pSize][pColor] * pPages * pCopies).toFixed(2));
      } else if (raw.itemType === 'wide' && raw.wideConfig) {
        const wd = raw.wideConfig;
        const kind = wd.kind === 'banner' ? 'banner' : 'sticker';
        const withCutting = kind === 'sticker' && Boolean(wd.withCutting);
        const widthCm = Math.max(10, Math.min(5000, Number(wd.widthCm || 100)));
        const heightCm = Math.max(10, Math.min(5000, Number(wd.heightCm || 100)));
        const wQty = Math.max(1, Math.min(500, Math.floor(Number(wd.qty || 1))));
        const calcW = calculateStickerOrBanner({ kind, withCutting, widthCm, heightCm, qty: wQty, config: pricingCfg });
        unitPreVat = Number(calcW.preVat.toFixed(2));
      } else if (raw.itemType === 'board' && raw.boardConfig) {
        const bd = raw.boardConfig;
        const mapBoard: Record<string, number> = {
          rollup_85x200: pricingCfg.boards.rollup_85x200,
          rollup: pricingCfg.boards.rollup_85x200,
          foam_50x70: pricingCfg.boards.foam_50x70,
          foam50: pricingCfg.boards.foam_50x70,
          foam_100x70: pricingCfg.boards.foam_100x70,
          foam100: pricingCfg.boards.foam_100x70,
        };
        const basePrice = mapBoard[String(bd.boardId || '')];
        if (!basePrice) {
          return NextResponse.json({ ok: false, error: 'نوع اللوحة غير صالح.' }, { status: 400 });
        }
        const bQty = Math.max(1, Math.min(200, Math.floor(Number(bd.qty || 1))));
        unitPreVat = Number((basePrice * bQty).toFixed(2));
      } else if (raw.itemType === 'studio' && raw.studioConfig) {
        const st = raw.studioConfig;
        if (st.mode === 'stickers') {
          unitPreVat = pricingCfg.studio.stickerSheet24;
        } else {
          const nbKey = String(st.nbId || 'nb100') as keyof typeof pricingCfg.studio.notebooks;
          const nbPrice = pricingCfg.studio.notebooks[nbKey] ?? pricingCfg.studio.notebooks.nb100;
          unitPreVat = Number((pricingCfg.studio.notebookCoverThermal + nbPrice).toFixed(2));
        }
      } else if (raw.itemType === 'curriculum') {
        let pages = Number(raw.pages || 0);
        if (raw.bookId) {
          const { data: bRow } = await supabase
            .from('curricula_books')
            .select('pages_count')
            .eq('id', String(raw.bookId))
            .single();
          if (bRow?.pages_count) pages = Number(bRow.pages_count);
        }
        if (!Number.isFinite(pages) || pages < 1) {
          return NextResponse.json({ ok: false, error: 'بيانات المنهج غير صالحة.' }, { status: 400 });
        }
        const calcC = calculatePrintItemPreVat({
          size: 'A4', color: 'color', sides: 'double', pages: Math.floor(pages),
          slidesPerFace: 1, copies: 1, binding: 'spiral', config: pricingCfg,
        });
        unitPreVat = Number(calcC.totalPreVat.toFixed(2));
      } else if (raw.itemType === 'note') {
        const nid = String(raw.noteId || '');
        if (nid) {
          const { data: nRow } = await supabase
            .from('ready_notes')
            .select('price_pre_vat')
            .eq('id', nid)
            .single();
          if (nRow?.price_pre_vat) unitPreVat = Number(nRow.price_pre_vat);
        }
        if (unitPreVat <= 0 && BUILTIN_NOTE_PRICES[nid]) {
          unitPreVat = BUILTIN_NOTE_PRICES[nid];
        }
        if (unitPreVat <= 0) {
          return NextResponse.json({ ok: false, error: 'المذكرة غير مسجلة في قاعدة البيانات.' }, { status: 400 });
        }
      } else if (raw.itemType === 'cv' && raw.cvConfig) {
        const mode = raw.cvConfig.mode === 'print' ? 'print' : 'digital';
        unitPreVat = mode === 'print' ? pricingCfg.cv.printPrice : pricingCfg.cv.digitalPrice;
      } else if (raw.itemType === 'family_pack') {
        unitPreVat = 95;
      } else {
        return NextResponse.json({ ok: false, error: 'نوع المنتج غير صالح أو غير مسعّر.' }, { status: 400 });
      }

      if (!Number.isFinite(unitPreVat) || unitPreVat <= 0) {
        return NextResponse.json({ ok: false, error: 'لا يمكن قبول منتج بسعر 0 أو غير صالح.' }, { status: 400 });
      }

      serverSubtotal += unitPreVat * qty;
      verifiedItems.push({
        item_type: String(raw.itemType || 'print'),
        title: String(raw.title || 'منتج طباعة').slice(0, 180),
        specs_summary: String(raw.meta || '').slice(0, 500),
        quantity: qty,
        locked_page_count: raw.pages ? Number(raw.pages) : null,
        binding_direction: raw.bindDir === 'ltr' ? 'ltr' : 'rtl',
        pdf_r2_key: raw.pdfR2Key ? String(raw.pdfR2Key) : null,
        is_confidential: Boolean(raw.isConfidential),
        unit_price_pre_vat: unitPreVat,
      });
    }

    const effectiveSub = Math.max(minOrderPreVat, Number(serverSubtotal.toFixed(2)));

    // 2) Server-side coupon validation (never trust browser discount)
    let serverDiscount = 0;
    if (body.couponCode) {
      const { data: coup } = await supabase
        .from('coupons')
        .select('discount_pct, is_active')
        .eq('code', String(body.couponCode).trim().toUpperCase())
        .eq('is_active', true)
        .single();
      if (coup && Number(coup.discount_pct) > 0) {
        serverDiscount = Number((effectiveSub * (Number(coup.discount_pct) / 100)).toFixed(2));
      }
    }

    // 3) Server-side shipping fee calculation
    let serverShipFee = 0;
    const fulfillType = body.fulfillmentType === 'shipping' ? 'shipping' : 'pickup';
    const shipZone = fulfillType === 'shipping' ? String(body.shippingZone || 'buraydah') : null;
    if (fulfillType === 'shipping') {
      if (shipZone === 'buraydah') {
        serverShipFee = serverSubtotal >= freeBuraydah ? 0 : Math.max(20, Math.min(45, Number(body.shippingFeePreVat || 20)));
      } else if (shipZone === 'qassim') {
        serverShipFee = qassimShip;
      } else {
        serverShipFee = ksaShip;
      }
    }

    const taxableAmount = Math.max(0, Number((effectiveSub - serverDiscount + serverShipFee).toFixed(2)));
    const serverVat = Number((taxableAmount * vatRate).toFixed(2));
    const serverGrand = Number((taxableAmount + serverVat).toFixed(2));

    const pin = String(Math.floor(1000 + Math.random() * 9000));
    const orderCode = generateRandomOrderCode();
    const paymentMethodMap: Record<string, string> = {
      wallet: 'wallet', mada: 'mada', apple: 'apple_pay', apple_pay: 'apple_pay', bank: 'bank_transfer', bank_transfer: 'bank_transfer',
    };
    const pm = paymentMethodMap[String(body.paymentMethod || 'bank_transfer')] || 'bank_transfer';
    if (pm === 'wallet') {
      return NextResponse.json(
        { ok: false, error: 'رصيد المحفظة غير كافٍ لتغطية إجمالي الطلب — يرجى الدفع بالتحويل البنكي.' },
        { status: 400 }
      );
    }
    const gatewayLive = Boolean(process.env.MOYASAR_SECRET_KEY);
    const effectivePm = (!gatewayLive && (pm === 'mada' || pm === 'apple_pay')) ? 'bank_transfer' : pm;
    const status = effectivePm === 'bank_transfer' ? 'pending_transfer' : 'new';

    const { data: order, error: orderErr } = await supabase
      .from('orders')
      .insert({
        order_code: orderCode,
        customer_name: String(body.customerName || 'عميل').trim().slice(0, 120),
        customer_phone: validPhone,
        pickup_pin: pin,
        status,
        fulfillment_type: fulfillType,
        shipping_zone: shipZone,
        shipping_address: body.shippingAddress || null,
        shipping_fee_pre_vat: serverShipFee,
        subtotal_pre_vat: effectiveSub,
        discount_pre_vat: serverDiscount,
        vat_amount: serverVat,
        total_inc_vat: serverGrand,
        wallet_used: 0,
        gateway_paid: serverGrand,
        payment_method: effectivePm,
        transfer_receipt_r2_key: (typeof body.transferReceiptR2Key === 'string' && /^receipts\/\d{4}-\d{2}\/[0-9a-f-]{36}\.(pdf|png|jpe?g|webp)$/i.test(body.transferReceiptR2Key)) ? body.transferReceiptR2Key : null,
        b2b_invoice_data: body.b2b || null,
      })
      .select('*')
      .single();

    if (orderErr || !order) {
      return NextResponse.json({ ok: false, error: orderErr?.message || 'تعذّر حفظ الطلب.' }, { status: 500 });
    }

    await supabase.from('order_items').insert(verifiedItems.map((row) => ({ ...row, order_id: order.id })));
    if (typeof body.sessionId === 'string' && /^[a-zA-Z0-9_-]{8,64}$/.test(body.sessionId)) {
      await supabase.from('abandoned_carts').update({ status: 'recovered', updated_at: new Date().toISOString() }).eq('session_id', body.sessionId);
    }

    const zatcaQr = generateZatcaQrBase64({
      sellerName: process.env.SHOP_LEGAL_NAME || 'مؤسسة مطابع يوسف علي الحسون للخدمات الطلابية',
      vatNumber: process.env.SHOP_VAT_NUMBER || '300705675200003',
      timestampIso: order.created_at || new Date().toISOString(),
      totalIncVat: serverGrand,
      vatAmount: serverVat,
    });

    return NextResponse.json({
      ok: true,
      order: { ...order, zatcaQr },
      serverPricingVerified: true,
    });
  } catch (err) {
    console.error('POST /api/orders error:', err);
    return NextResponse.json({ ok: false, error: 'تعذّر تسجيل الطلب في قاعدة البيانات.' }, { status: 500 });
  }
}
