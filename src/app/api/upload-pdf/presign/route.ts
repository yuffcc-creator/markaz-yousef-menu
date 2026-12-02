import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { checkFixedRateLimit } from '@/lib/rate-limit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const rl = checkFixedRateLimit('presign_upload', req, 30, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { ok: false, error: 'تم تجاوز الحد المسموح لطلبات الرفع — حاول لاحقاً.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body.fileName !== 'string' || !body.fileName.trim()) {
      return NextResponse.json({ ok: false, error: 'بيانات الملف مطلوبة (اسم الملف والحجم).' }, { status: 400 });
    }

    const fileName = body.fileName.trim();
    const fileSize = Number(body.fileSize);
    const kind = body.kind === 'receipt' ? 'receipt' : body.kind === 'image' ? 'image' : 'pdf';
    const lower = fileName.toLowerCase();

    if (!Number.isFinite(fileSize) || fileSize <= 0) {
      return NextResponse.json({ ok: false, error: 'حجم الملف غير صالح.' }, { status: 400 });
    }
    if (kind === 'pdf' && !lower.endsWith('.pdf')) {
      return NextResponse.json({ ok: false, error: 'يُسمح بملفات PDF فقط.' }, { status: 400 });
    }
    if ((kind === 'receipt' || kind === 'image') && !/\.(pdf|png|jpe?g|webp)$/.test(lower)) {
      return NextResponse.json({ ok: false, error: 'يُسمح بصور (JPG/PNG/WEBP) أو PDF فقط.' }, { status: 400 });
    }
    if (fileSize > 120 * 1024 * 1024) {
      return NextResponse.json({ ok: false, error: 'الحد الأقصى لحجم الملف هو 120 ميجابايت.' }, { status: 400 });
    }
    if (!process.env.R2_ACCOUNT_ID || !process.env.R2_ACCESS_KEY_ID || !process.env.R2_SECRET_ACCESS_KEY || !process.env.R2_BUCKET_NAME) {
      return NextResponse.json({ ok: false, error: 'تخزين الملفات غير مهيأ.' }, { status: 500 });
    }

    const ext = lower.endsWith('.png') ? 'png' : (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) ? 'jpg' : lower.endsWith('.webp') ? 'webp' : 'pdf';
    const contentType = ext === 'png' ? 'image/png' : ext === 'jpg' ? 'image/jpeg' : ext === 'webp' ? 'image/webp' : 'application/pdf';
    const now = new Date();
    const ym = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
    const folder = kind === 'receipt' ? 'receipts' : 'orders';
    const key = `${folder}/${ym}/${crypto.randomUUID()}.${ext}`;

    const r2 = new S3Client({
      region: 'auto',
      endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: process.env.R2_ACCESS_KEY_ID,
        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
      },
    });
    const cmd = new PutObjectCommand({ Bucket: process.env.R2_BUCKET_NAME, Key: key, ContentType: contentType });
    const uploadUrl = await getSignedUrl(r2, cmd, { expiresIn: 300 }); // 5 minutes short TTL

    return NextResponse.json({ ok: true, key, uploadUrl, contentType });
  } catch (err) {
    console.error('presign upload error:', err);
    return NextResponse.json({ ok: false, error: 'تعذّر تجهيز رابط الرفع.' }, { status: 500 });
  }
}
