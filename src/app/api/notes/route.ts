import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { verifyAdminSession } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

const SEED_NOTES = [
  { title: 'مذكرة القدرات العامة (كمي + لفظي)', category: 'القدرات والتحصيلي', page_count: 140, price_pre_vat: 28.0, is_active: true },
  { title: 'مذكرة التحصيلي العلمي الشاملة', category: 'القدرات والتحصيلي', page_count: 180, price_pre_vat: 35.0, is_active: true },
];

function sanitizePublicNote(n: Record<string, unknown>) {
  return {
    id: n.id,
    title: n.title,
    category: n.category,
    page_count: n.page_count,
    price_pre_vat: n.price_pre_vat,
    cover_image_url: n.cover_image_url || null,
    description: n.description || null,
  };
}

function getAdminSupabase() {
  return createClient((process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim(), (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim());
}

export async function GET() {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ ok: true, notes: SEED_NOTES.map((n, i) => sanitizePublicNote({ id: 'seed-' + i, ...n })) });
    }
    const supabase = getAdminSupabase();
    let { data: notes, error } = await supabase
      .from('ready_notes')
      .select('id, title, category, page_count, price_pre_vat, cover_image_url')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ ok: true, notes: SEED_NOTES.map((n, i) => sanitizePublicNote({ id: 'seed-' + i, ...n })) });
    }
    if (!notes || notes.length === 0) {
      await supabase.from('ready_notes').insert(SEED_NOTES);
      const refetch = await supabase
        .from('ready_notes')
        .select('id, title, category, page_count, price_pre_vat, cover_image_url')
        .eq('is_active', true)
        .order('created_at', { ascending: false });
      notes = refetch.data || [];
    }
    return NextResponse.json({ ok: true, notes: notes.map((n) => sanitizePublicNote(n as Record<string, unknown>)) });
  } catch {
    return NextResponse.json({ ok: true, notes: SEED_NOTES.map((n, i) => sanitizePublicNote({ id: 'seed-' + i, ...n })) });
  }
}

export async function POST(req: NextRequest) {
  const session = verifyAdminSession(req);
  if (!session || !session.perms.manageCatalog) {
    return NextResponse.json({ ok: false, error: 'غير مصرح.' }, { status: 403 });
  }
  try {
    const body = await req.json();
    const supabase = getAdminSupabase();
    const { data, error } = await supabase.from('ready_notes').insert({
      title: String(body.title || '').trim(),
      category: String(body.category || 'مذكرات عامة').trim(),
      page_count: Math.max(1, Number(body.page_count || 80)),
      price_pre_vat: Math.max(1, Number(body.price_pre_vat || 20)),
      cover_image_url: body.cover_image_url || null,
      is_active: true,
    }).select('id, title, category, page_count, price_pre_vat, cover_image_url').single();
    if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true, note: data });
  } catch {
    return NextResponse.json({ ok: false, error: 'تعذّر إضافة المذكرة.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = verifyAdminSession(req);
  if (!session || !session.perms.manageCatalog) {
    return NextResponse.json({ ok: false, error: 'غير مصرح.' }, { status: 403 });
  }
  const id = req.nextUrl.searchParams.get('id');
  if (!id) return NextResponse.json({ ok: false, error: 'المعرف مطلوب.' }, { status: 400 });
  const supabase = getAdminSupabase();
  await supabase.from('ready_notes').update({ is_active: false }).eq('id', id);
  return NextResponse.json({ ok: true });
}
