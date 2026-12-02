import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { checkFixedRateLimit } from '@/lib/rate-limit';
import { verifyReceiptMagicBytes } from '@/lib/security';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_RECEIPT_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(req: NextRequest) {
  try {
    const rl = checkFixedRateLimit('upload_receipt', req, 15, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { ok: false, error: 'تم تجاوز الحد المسموح لرفع الإيصالات — حاول بعد دقيقة.' },
        { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
      );
    }

    const formData = await req.formData();
    const file = formData.get('file');
    if (!file || !(file instanceof File)) {
      return NextResponse.json({ ok: false, error: 'لم يتم إرفاق ملف الإيصال.' }, { status: 400 });
    }
    if (file.size <= 0 || file.size > MAX_RECEIPT_BYTES) {
      return NextResponse.json({ ok: false, error: 'حجم الإيصال يجب أن يكون بين 1 بايت و5 ميجابايت.' }, { status: 400 });
    }

    const lower = file.name.toLowerCase();
    if (!/\.(pdf|png|jpe?g|webp)$/.test(lower)) {
      return NextResponse.json({ ok: false, error: 'يُسمح بصور (JPG/PNG/WEBP) أو PDF لإيصال التحويل.' }, { status: 400 });
    }

    const ext = lower.endsWith('.png') ? 'png' : (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) ? 'jpg' : lower.endsWith('.webp') ? 'webp' : 'pdf';
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (!verifyReceiptMagicBytes(bytes, ext)) {
      return NextResponse.json({ ok: false, error: 'محتوى الملف غير صالح ولا يطابق صيغة صورة أو PDF حقيقية.' }, { status: 400 });
    }

    if (!process.env.R2_ACCOUNT_ID || !process.env.R2_ACCESS_KEY_ID || !process.env.R2_SECRET_ACCESS_KEY || !process.env.R2_BUCKET_NAME) {
      return NextResponse.json({ ok: false, error: 'إعدادات تخزين R2 غير مكتملة في السيرفر.' }, { status: 500 });
    }

    const contentType = ext === 'png' ? 'image/png' : ext === 'jpg' ? 'image/jpeg' : ext === 'webp' ? 'image/webp' : 'application/pdf';
    const now = new Date();
    const ym = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
    const key = `receipts/${ym}/${crypto.randomUUID()}.${ext}`;

    const r2 = new S3Client({
      region: 'auto',
      endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: process.env.R2_ACCESS_KEY_ID,
        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
      },
    });
    await r2.send(new PutObjectCommand({ Bucket: process.env.R2_BUCKET_NAME, Key: key, Body: bytes, ContentType: contentType }));

    return NextResponse.json({ ok: true, key, fileName: file.name });
  } catch (err) {
    console.error('upload-receipt error:', err);
    return NextResponse.json({ ok: false, error: 'تعذّر حفظ الإيصال على الخادم.' }, { status: 500 });
  }
}
