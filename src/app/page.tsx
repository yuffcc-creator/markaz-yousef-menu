import { MIN_ORDER_PRE_VAT, FREE_SHIP_BURAYDAH_THRESHOLD, WIDE_RATES } from '@/lib/pricing';

export default function HomePage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-12 space-y-6">
      <header className="rounded-2xl bg-slate-900 text-white p-8 space-y-2">
        <h1 className="text-2xl font-black">مركز يوسف للنسخ والتصوير — markazyousef.sa</h1>
        <p className="text-sky-200 text-sm">
          المنصة الإنتاجية جاهزة للربط مع Supabase وCloudflare R2 وبوابة الدفع ميسر.
        </p>
      </header>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div className="rounded-2xl bg-white border p-5">
          <h2 className="font-black text-slate-900">الحد الأدنى للطلب</h2>
          <p className="text-slate-600 mt-1">{MIN_ORDER_PRE_VAT} ر.س قبل الضريبة (5.75 ر.س شامل 15%)</p>
        </div>
        <div className="rounded-2xl bg-white border p-5">
          <h2 className="font-black text-slate-900">التوصيل المجاني ببريدة</h2>
          <p className="text-slate-600 mt-1">للطلبات فوق {FREE_SHIP_BURAYDAH_THRESHOLD} ر.س قبل الضريبة</p>
        </div>
        <div className="rounded-2xl bg-white border p-5">
          <h2 className="font-black text-slate-900">طباعة وقص الاستيكر</h2>
          <p className="text-slate-600 mt-1">
            {WIDE_RATES.stickerPerSqm} ر.س طباعة + {WIDE_RATES.stickerCutPerSqm} ر.س قص = 90 ر.س/م²
          </p>
        </div>
      </section>
    </main>
  );
}
