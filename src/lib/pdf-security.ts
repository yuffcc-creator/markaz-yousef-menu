// ============================================================================
// طبقة أمان ملفات PDF (فحص البايتات الحقيقية + عدّ الصفحات على السيرفر)
// تمنع رفع الملفات الملغومة أو تعديل عدد الصفحات من المتصفح
// ============================================================================

import { PDFDocument } from 'pdf-lib';

const MAX_PDF_BYTES = 100 * 1024 * 1024; // حد أقصى 100 ميجابايت

export async function verifyAndCountPdf(buffer: Uint8Array): Promise<{
  ok: boolean;
  pageCount?: number;
  orientation?: 'portrait' | 'landscape';
  error?: string;
}> {
  if (buffer.byteLength === 0 || buffer.byteLength > MAX_PDF_BYTES) {
    return { ok: false, error: 'حجم الملف غير صالح أو يتجاوز الحد المسموح (100MB).' };
  }

  // 1) التحقق من التوقيع الثنائي الحقيقي لملف PDF (%PDF-)
  const header = Buffer.from(buffer.slice(0, 5)).toString('ascii');
  if (header !== '%PDF-') {
    return { ok: false, error: 'يُسمح بملفات PDF أصلية فقط — تم رفض الملف.' };
  }

  // 2) رفض الملفات التي تحتوي على أوامر تنفيذ أو سكريبتات خطرة
  const rawAscii = Buffer.from(buffer).toString('latin1');
  if (/\/Launch\b|\/OpenAction\b[\s\S]{0,120}\/JavaScript\b/i.test(rawAscii)) {
    return { ok: false, error: 'تم رفض الملف لأسباب أمنية (يحتوي على أكواد تنفيذ غير مسموحة).' };
  }

  // 3) عدّ الصفحات واكتشاف الاتجاه الحقيقي (طولي / عرضي) من السيرفر
  try {
    const doc = await PDFDocument.load(buffer, { ignoreEncryption: false });
    const pages = doc.getPages();
    if (pages.length === 0) {
      return { ok: false, error: 'ملف PDF فارغ ولا يحتوي على صفحات.' };
    }
    const { width, height } = pages[0].getSize();
    const orientation = width > height ? 'landscape' : 'portrait';
    return { ok: true, pageCount: pages.length, orientation };
  } catch {
    return { ok: false, error: 'تعذّر قراءة ملف PDF (تأكد أنه غير محمي بكلمة مرور وغير تالف).' };
  }
}
