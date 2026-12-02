import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import {
  getConfiguredAdminUsers,
  SESSION_COOKIE_NAME,
  signAdminSession,
  verifyAdminSession,
} from '@/lib/admin-auth';
import { checkRateLimit, recordFailedAttempt, resetRateLimit } from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';

function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a, 'utf8');
  const bb = Buffer.from(b, 'utf8');
  if (ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}

export async function GET(req: NextRequest) {
  const session = verifyAdminSession(req);
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({
    authenticated: true,
    user: { username: session.username, name: session.name, role: session.role, title: session.title, perms: session.perms },
  });
}

export async function POST(req: NextRequest) {
  const rl = checkRateLimit('admin_auth', req);
  if (!rl.allowed) {
    const mins = Math.max(1, Math.ceil(rl.retryAfterSec / 60));
    return NextResponse.json(
      { ok: false, error: `تم إيقاف المحاولات مؤقتاً بعد 5 محاولات خاطئة. حاول بعد ${mins} دقيقة.` },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    );
  }

  try {
    const { username, password } = await req.json();
    const users = getConfiguredAdminUsers();
    if (users.length === 0) {
      return NextResponse.json(
        { ok: false, error: 'لم يتم تعيين كلمات مرور الإدارة في إعدادات Vercel بعد (ADMIN_PASSWORD).' },
        { status: 503 }
      );
    }

    const uname = String(username || '').trim().toLowerCase();
    const pass = String(password || '');
    const matched = users.find((u) => u.username === uname && safeEqual(u.password, pass));

    if (!matched) {
      const failRes = recordFailedAttempt('admin_auth', req);
      if (failRes.locked) {
        return NextResponse.json(
          { ok: false, error: 'تم تجاوز 5 محاولات خاطئة — تم الإيقاف المؤقت لمدة 15 دقيقة.' },
          { status: 429, headers: { 'Retry-After': String(failRes.retryAfterSec) } }
        );
      }
      return NextResponse.json(
        { ok: false, error: `اسم المستخدم أو كلمة المرور غير صحيحة (متبقي ${failRes.remaining} محاولات).` },
        { status: 401 }
      );
    }

    resetRateLimit('admin_auth', req);

    const session = {
      username: matched.username,
      name: matched.name,
      role: matched.role,
      title: matched.title,
      perms: matched.perms,
      exp: Date.now() + 12 * 60 * 60 * 1000,
    };
    const token = signAdminSession(session);
    const res = NextResponse.json({
      ok: true,
      user: { username: matched.username, name: matched.name, role: matched.role, title: matched.title, perms: matched.perms },
    });
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 12 * 60 * 60,
    });
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: 'تعذّر التحقق من بيانات الدخول.' }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE_NAME, '', { httpOnly: true, secure: true, sameSite: 'strict', path: '/', maxAge: 0 });
  return res;
}
