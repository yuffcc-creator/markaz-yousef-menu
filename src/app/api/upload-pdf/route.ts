import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { verifyAndCountPdf } from '@/lib/pdf-security';
import { uploadPrivatePdf } from '@/lib/r2-storage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file');
    if (!file || !(file instanceof File)) {
      return NextResponse.json({ ok: false, error: 'لم يتم إرفاق ملف PDF.' }, { status: 400 });
    }

    const arrayBuf = await file.arrayBuffer();
    const bytes = new Uint8Array(arrayBuf);
    const check = await verifyAndCountPdf(bytes);

    if (!check.ok || !check.pageCount) {
      return NextResponse.json({ ok: false, error: check.error || 'ملف PDF غير صالح.' }, { status: 400 });
    }

    const now = new Date();
    const ym = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
    const safeId = crypto.randomUUID();
    const key = `orders/${ym}/${safeId}.pdf`;

    let uploadedToR2 = false;
    if (process.env.R2_ACCOUNT_ID && process.env.R2_ACCESS_KEY_ID && process.env.R2_SECRET_ACCESS_KEY && process.env.R2_BUCKET_NAME) {
      await uploadPrivatePdf(key, bytes);
      uploadedToR2 = true;
    }

    return NextResponse.json({
      ok: true,
      key: uploadedToR2 ? key : null,
      uploadedToR2,
      fileName: file.name,
      pageCount: check.pageCount,
      orientation: check.orientation || 'portrait',
    });
  } catch (err) {
    console.error('upload-pdf error:', err);
    return NextResponse.json({ ok: false, error: 'حدث خطأ أثناء فحص أو رفع ملف PDF.' }, { status: 500 });
  }
}
