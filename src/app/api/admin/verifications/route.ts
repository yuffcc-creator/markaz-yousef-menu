import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { verifyAdminSession } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

function getAdminSupabase() {
  return createClient((process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim(), (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim());
}

export async function GET(req: NextRequest) {
  const session = verifyAdminSession(req);
  if (!session || !session.perms.manageVerifications) {
    return NextResponse.json({ ok: false, error: 'غير مصرح.' }, { status: 403 });
  }
  const supabase = getAdminSupabase();
  const { data } = await supabase
    .from('profiles')
    .select('id, full_name, phone, role, is_verified, company_billing_mode, verification_proof, created_at')
    .in('role', ['teacher', 'rep', 'company'])
    .order('created_at', { ascending: false });
  return NextResponse.json({ ok: true, accounts: data || [] });
}

export async function PATCH(req: NextRequest) {
  const session = verifyAdminSession(req);
  if (!session || !session.perms.manageVerifications) {
    return NextResponse.json({ ok: false, error: 'غير مصرح.' }, { status: 403 });
  }
  const { id, is_verified } = await req.json();
  if (!id) return NextResponse.json({ ok: false, error: 'المعرف مطلوب.' }, { status: 400 });
  const supabase = getAdminSupabase();
  await supabase.from('profiles').update({ is_verified: Boolean(is_verified) }).eq('id', id);
  return NextResponse.json({ ok: true });
}
