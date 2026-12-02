import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { verifyAdminSession } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

const SEED_GRADES: Array<{ stage: 'elementary' | 'middle' | 'high'; grade_name: string; books: Array<[string, number]> }> = [
  { stage: 'elementary', grade_name: 'أول ابتدائي', books: [['لغتي', 110], ['الرياضيات', 120], ['العلوم', 95], ['الدراسات الإسلامية', 90], ['اللغة الإنجليزية (Top Goal)', 85], ['المهارات الحياتية والأسرية', 65]] },
  { stage: 'elementary', grade_name: 'ثاني ابتدائي', books: [['لغتي', 115], ['الرياضيات', 125], ['العلوم', 100], ['الدراسات الإسلامية', 95], ['اللغة الإنجليزية', 85], ['المهارات الحياتية والأسرية', 65]] },
  { stage: 'elementary', grade_name: 'ثالث ابتدائي', books: [['لغتي', 125], ['الرياضيات', 135], ['العلوم', 110], ['الدراسات الإسلامية', 105], ['اللغة الإنجليزية', 90], ['المهارات الحياتية', 70]] },
  { stage: 'elementary', grade_name: 'رابع ابتدائي', books: [['لغتي الجميلة', 130], ['الرياضيات', 145], ['العلوم', 125], ['الدراسات الإسلامية', 115], ['الدراسات الاجتماعية', 95], ['اللغة الإنجليزية', 95], ['المهارات الرقمية', 80]] },
  { stage: 'elementary', grade_name: 'خامس ابتدائي', books: [['لغتي الجميلة', 135], ['الرياضيات', 150], ['العلوم', 130], ['الدراسات الإسلامية', 120], ['الدراسات الاجتماعية', 100], ['اللغة الإنجليزية', 95], ['المهارات الرقمية', 85]] },
  { stage: 'elementary', grade_name: 'سادس ابتدائي', books: [['لغتي الجميلة', 140], ['الرياضيات', 155], ['العلوم', 135], ['الدراسات الإسلامية', 125], ['الدراسات الاجتماعية', 105], ['اللغة الإنجليزية', 100], ['المهارات الرقمية', 85]] },
  { stage: 'middle', grade_name: 'أول متوسط', books: [['لغتي الخالدة', 150], ['الرياضيات', 165], ['العلوم', 155], ['الدراسات الإسلامية', 135], ['الدراسات الاجتماعية', 120], ['اللغة الإنجليزية (Super Goal 1)', 115], ['المهارات الرقمية', 95]] },
  { stage: 'middle', grade_name: 'ثاني متوسط', books: [['لغتي الخالدة', 155], ['الرياضيات', 170], ['العلوم', 160], ['الدراسات الإسلامية', 140], ['الدراسات الاجتماعية', 125], ['اللغة الإنجليزية (Super Goal 2)', 120], ['المهارات الرقمية', 95]] },
  { stage: 'middle', grade_name: 'ثالث متوسط', books: [['لغتي الخالدة', 160], ['الرياضيات', 175], ['العلوم', 165], ['الدراسات الإسلامية', 145], ['الدراسات الاجتماعية', 130], ['اللغة الإنجليزية (Super Goal 3)', 120], ['المهارات الرقمية', 100], ['التفكير الناقد', 90]] },
  { stage: 'high', grade_name: 'أول ثانوي (المشتركة)', books: [['الرياضيات 1', 185], ['الكيمياء 1', 170], ['الفيزياء 1', 175], ['الأحياء 1', 165], ['اللغة الإنجليزية (Mega Goal 1)', 140], ['الكفايات اللغوية', 145], ['التقنية الرقمية 1', 110], ['علم البيئة', 120]] },
  { stage: 'high', grade_name: 'ثاني ثانوي (مسارات)', books: [['الرياضيات 2', 190], ['الفيزياء 2', 180], ['الكيمياء 2', 175], ['الأحياء 2', 170], ['اللغة الإنجليزية (Mega Goal 2)', 145], ['التقنية الرقمية 2', 115], ['اللياقة والثقافة الصحية', 110], ['التوحيد / الفقه', 120]] },
  { stage: 'high', grade_name: 'ثالث ثانوي (مسارات)', books: [['الرياضيات 3', 195], ['الفيزياء 3', 185], ['الكيمياء 3', 180], ['علوم الأرض والفضاء', 160], ['اللغة الإنجليزية (Mega Goal 3)', 145], ['التقنية الرقمية 3', 115], ['الدراسات الأدبية / اللغوية', 135], ['البحث ومصادر المعلومات', 105]] },
];

function buildFallbackBooks() {
  return SEED_GRADES.flatMap((g, gi) =>
    g.books.map(([book_title, page_count], bi) => ({
      id: `fb-${gi}-${bi}`,
      stage: g.stage,
      grade_name: g.grade_name,
      book_title,
      page_count,
      cover_image_url: null,
      custom_price_pre_vat: null,
      is_active: true,
    }))
  );
}

function getAdminSupabase() {
  return createClient((process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim(), (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim());
}

export async function GET() {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ ok: true, terms: { term1: true, term2: false }, books: buildFallbackBooks() });
    }
    const supabase = getAdminSupabase();
    let { data: books, error } = await supabase
      .from('curricula_books')
      .select('*')
      .eq('is_active', true)
      .order('stage')
      .order('grade_name')
      .order('book_title');

    if (error) {
      return NextResponse.json({ ok: true, terms: { term1: true, term2: false }, books: buildFallbackBooks() });
    }

    if (!books || books.length === 0) {
      const seedRows = SEED_GRADES.flatMap((g) =>
        g.books.map(([book_title, page_count]) => ({
          stage: g.stage,
          grade_name: g.grade_name,
          book_title,
          page_count,
          cover_image_url: null,
          is_active: true,
        }))
      );
      await supabase.from('curricula_books').insert(seedRows);
      const refetch = await supabase
        .from('curricula_books')
        .select('*')
        .eq('is_active', true)
        .order('stage')
        .order('grade_name')
        .order('book_title');
      books = (refetch.data && refetch.data.length > 0) ? refetch.data : buildFallbackBooks();
    }

    const { data: settings } = await supabase.from('store_settings').select('*').eq('id', 1).single();
    const terms = {
      term1: settings && typeof settings.term1_active === 'boolean' ? settings.term1_active : true,
      term2: settings && typeof settings.term2_active === 'boolean' ? settings.term2_active : false,
    };

    return NextResponse.json({ ok: true, terms, books });
  } catch {
    return NextResponse.json({ ok: true, terms: { term1: true, term2: false }, books: buildFallbackBooks() });
  }
}

export async function PATCH(req: NextRequest) {
  const session = verifyAdminSession(req);
  if (!session || !session.perms.manageCatalog) {
    return NextResponse.json({ ok: false, error: 'غير مصرح.' }, { status: 403 });
  }
  try {
    const body = await req.json();
    const supabase = getAdminSupabase();

    if (body.action === 'update_book' && body.id) {
      const upd: Record<string, unknown> = {};
      if (body.page_count !== undefined) upd.page_count = Math.max(1, Number(body.page_count));
      if (body.cover_image_url !== undefined) upd.cover_image_url = body.cover_image_url;
      if (body.book_title !== undefined) upd.book_title = String(body.book_title).trim();
      if (body.custom_price_pre_vat !== undefined) upd.custom_price_pre_vat = body.custom_price_pre_vat === null || body.custom_price_pre_vat === '' ? null : Number(body.custom_price_pre_vat);

      let { data, error } = await supabase.from('curricula_books').update(upd).eq('id', body.id).select('*').single();
      if (error && error.message && error.message.includes('custom_price_pre_vat')) {
        delete upd.custom_price_pre_vat;
        const retry = await supabase.from('curricula_books').update(upd).eq('id', body.id).select('*').single();
        data = retry.data; error = retry.error;
      }
      if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
      return NextResponse.json({ ok: true, book: data });
    }

    if (body.action === 'add_book') {
      const stage = ['elementary', 'middle', 'high'].includes(body.stage) ? body.stage : 'elementary';
      const grade_name = String(body.grade_name || '').trim();
      const book_title = String(body.book_title || '').trim();
      const page_count = Math.max(1, Number(body.page_count || 100));
      if (!grade_name || !book_title) return NextResponse.json({ ok: false, error: 'الصف واسم المادة مطلوبان.' }, { status: 400 });
      const { data, error } = await supabase.from('curricula_books').insert({ stage, grade_name, book_title, page_count, is_active: true }).select('*').single();
      if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
      return NextResponse.json({ ok: true, book: data });
    }

    if (body.action === 'delete_book' && body.id) {
      await supabase.from('curricula_books').update({ is_active: false }).eq('id', body.id);
      return NextResponse.json({ ok: true });
    }

    if (body.action === 'update_terms') {
      const upd: Record<string, unknown> = { id: 1 };
      if (typeof body.term1 === 'boolean') upd.term1_active = body.term1;
      if (typeof body.term2 === 'boolean') upd.term2_active = body.term2;
      const { error } = await supabase.from('store_settings').upsert(upd);
      if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: false, error: 'إجراء غير معروف.' }, { status: 400 });
  } catch {
    return NextResponse.json({ ok: false, error: 'تعذّر تحديث المناهج.' }, { status: 500 });
  }
}
