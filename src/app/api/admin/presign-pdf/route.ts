import { NextRequest, NextResponse } from 'next/server';
import { getStaffDownloadUrl } from '@/lib/r2-storage';
import { verifyAdminSession } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const session = verifyAdminSession(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'غير مصرح — يلزم تسجيل دخول الإدارة.' }, { status: 401 });
  }
  try {
    const key = req.nextUrl.searchParams.get('key');
    const downloadName = req.nextUrl.searchParams.get('downloadName') || undefined;
    if (!key || (!key.startsWith('orders/') && !key.startsWith('receipts/'))) {
      return NextResponse.json({ ok: false, error: 'مفتاح الملف غير صالح.' }, { status: 400 });
    }
    if (key.startsWith('receipts/') && !session.perms.confirmTransfers) {
      return NextResponse.json({ ok: false, error: 'عرض إيصالات التحويل مقتصر على المدير أو النائب.' }, { status: 403 });
    }
    const url = await getStaffDownloadUrl(key, downloadName);
    return NextResponse.json({ ok: true, url, expiresInSeconds: 600 });
  } catch (err) {
    console.error('presign-pdf error:', err);
    return NextResponse.json({ ok: false, error: 'تعذّر توليد رابط التحميل المؤقت.' }, { status: 500 });
  }
}
