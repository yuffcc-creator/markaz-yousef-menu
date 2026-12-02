// ============================================================================
// تخزين ملفات PDF المعزول على Cloudflare R2 (بدون روابط عامة)
// يدعم الرفع المباشر من المتصفح (حتى 100MB) والتحميل المؤقت باسم مخصص لموظفي الطباعة
// ============================================================================

import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const r2 = new S3Client({
  region: 'auto',
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || '',
  },
});

export async function uploadPrivatePdf(key: string, body: Uint8Array) {
  await r2.send(
    new PutObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME,
      Key: key,
      Body: body,
      ContentType: 'application/pdf',
    })
  );
  return key;
}

// رابط رفع مباشر مؤقت لمدة 10 دقائق لتجاوز حد 4.5MB في Vercel (يدعم ملفات حتى 100MB+)
export async function getDirectUploadUrl(key: string) {
  const cmd = new PutObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME,
    Key: key,
    ContentType: 'application/pdf',
  });
  return getSignedUrl(r2, cmd, { expiresIn: 600 });
}

// رابط تحميل مؤقت لمدة 10 دقائق لموظفي الطباعة فقط مع تسمية الملف أوتوماتيك بالمواصفات
export async function getStaffDownloadUrl(key: string, downloadName?: string) {
  const safeName = downloadName
    ? downloadName.replace(/["\\\r\n]/g, '').slice(0, 140)
    : undefined;
  const cmd = new GetObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME,
    Key: key,
    ...(safeName
      ? {
          ResponseContentDisposition: `attachment; filename*=UTF-8''${encodeURIComponent(safeName)}`,
        }
      : {}),
  });
  return getSignedUrl(r2, cmd, { expiresIn: 600 });
}
