(function () {
  'use strict';

  const STORAGE_KEY = 'my_cv_draft_v1';
  const PENDING_CART_KEY = 'my_cv_pending_cart';

  const TEMPLATES = [
    { id: 'ar-modern', group: 'ar', dir: 'rtl', layout: 'modern', name: 'عربي عصري', badge: 'RTL' },
    { id: 'ar-classic', group: 'ar', dir: 'rtl', layout: 'classic', name: 'عربي كلاسيكي', badge: 'RTL' },
    { id: 'ar-sidebar', group: 'ar', dir: 'rtl', layout: 'sidebar', name: 'عربي عمود جانبي', badge: 'RTL' },
    { id: 'ar-ats', group: 'ar', dir: 'rtl', layout: 'ats', name: 'عربي متوافق ATS', badge: 'ATS' },
    { id: 'en-modern', group: 'en', dir: 'ltr', layout: 'modern', name: 'Modern Pro', badge: 'LTR' },
    { id: 'en-classic', group: 'en', dir: 'ltr', layout: 'classic', name: 'Classic Exec', badge: 'LTR' },
    { id: 'en-sidebar', group: 'en', dir: 'ltr', layout: 'sidebar', name: 'Sidebar Studio', badge: 'LTR' },
    { id: 'en-ats', group: 'en', dir: 'ltr', layout: 'ats', name: 'Clean ATS', badge: 'ATS' },
    { id: 'bi-split', group: 'bi', dir: 'rtl', layout: 'sidebar', name: 'ثنائي اللغة متقابل', badge: 'AR/EN' },
    { id: 'bi-header', group: 'bi', dir: 'rtl', layout: 'modern', name: 'ثنائي رأس مزدوج', badge: 'AR/EN' },
    { id: 'bi-ats', group: 'bi', dir: 'rtl', layout: 'ats', name: 'ثنائي ATS موحّد', badge: 'ATS' },
    { id: 'bi-modern', group: 'bi', dir: 'rtl', layout: 'classic', name: 'ثنائي كلاسيكي', badge: 'AR/EN' },
  ];

  const DEFAULT_SECTIONS = {
    summary: { enabled: true, titleAr: 'نبذة تعريفية', titleEn: 'Professional Summary' },
    experience: { enabled: true, titleAr: 'الخبرات العملية', titleEn: 'Work Experience' },
    education: { enabled: true, titleAr: 'المؤهلات العلمية', titleEn: 'Education' },
    certificates: { enabled: true, titleAr: 'الشهادات والدورات', titleEn: 'Certificates & Courses' },
    skills: { enabled: true, titleAr: 'المهارات', titleEn: 'Skills' },
    languages: { enabled: true, titleAr: 'اللغات', titleEn: 'Languages' },
    projects: { enabled: false, titleAr: 'المشاريع والأعمال التطوعية', titleEn: 'Projects & Volunteering' },
  };

  function getSampleState() {
    return {
      templateId: 'ar-modern',
      tplFilter: 'all',
      color: '#0f2942',
      font: 'Cairo',
      showPhoto: true,
      photoDataUrl: '',
      personal: {
        fullName: 'أحمد بن عبدالله السالم',
        jobTitle: 'أخصائي إدارة مشاريع وتحول رقمي',
        phone: '0551234567',
        email: 'ahmed.salem@example.com',
        city: 'بريدة، القصيم — المملكة العربية السعودية',
        nationality: 'سعودي',
        marital: '',
        website: 'linkedin.com/in/ahmed-salem',
      },
      sections: JSON.parse(JSON.stringify(DEFAULT_SECTIONS)),
      summaryText: 'أخصائي إدارة مشاريع بخبرة تتجاوز 5 سنوات في تنسيق فرق العمل، متابعة مؤشرات الأداء، وتنفيذ مبادرات التحول الرقمي وفق منهجيات Agile وتحقيق أعلى معايير الجودة.',
      experience: [
        { role: 'منسق مشاريع أول', org: 'شركة آفاق التقنية — القصيم', period: '2022 – الآن', desc: 'إدارة 12 مشروعاً تقنياً وتقليص مدة التسليم بنسبة 25% عبر أتمتة التقارير.' },
        { role: 'محلل عمليات إدارية', org: 'مؤسسة نماء للخدمات', period: '2020 – 2022', desc: 'تحليل سير العمل وإعداد خطط التحسين الدورية وتدريب الموظفين الجدد.' },
      ],
      education: [
        { degree: 'بكالوريوس نظم المعلومات الإدارية', school: 'جامعة القصيم', period: '2016 – 2020', details: 'تقدير ممتاز مع مرتبة الشرف' },
      ],
      certificates: [
        { name: 'شهادة إدارة المشاريع الاحترافية (PMP)', issuer: 'PMI', year: '2024' },
        { name: 'تحليل البيانات باستخدام Excel & Power BI', issuer: 'هدف / دروب', year: '2023' },
      ],
      skills: [
        { name: 'إدارة المشاريع (Agile / Scrum)', level: 'متقدم' },
        { name: 'تحليل البيانات و Excel', level: 'متقدم' },
        { name: 'إعداد التقارير والعروض', level: 'ممتاز' },
        { name: 'التواصل والعمل الجماعي', level: 'ممتاز' },
      ],
      languages: [
        { name: 'العربية', level: 'اللغة الأم' },
        { name: 'الإنجليزية', level: 'ممتاز (IELTS 6.5)' },
      ],
      projects: [
        { title: 'بوابة متابعة المهام الداخلية', role: 'قائد الفريق', desc: 'بناء لوحة متابعة قللت زمن المراسلات بنسبة 40%.' },
      ],
    };
  }

  function getEmptyState() {
    const s = getSampleState();
    s.personal = { fullName: '', jobTitle: '', phone: '', email: '', city: '', nationality: '', marital: '', website: '' };
    s.summaryText = '';
    s.experience = [];
    s.education = [];
    s.certificates = [];
    s.skills = [];
    s.languages = [];
    s.projects = [];
    s.photoDataUrl = '';
    return s;
  }

  let state = loadDraft() || getSampleState();
  let cvPrices = { digitalPrice: 15, printPrice: 25 };

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const el = document.getElementById('cv-toast');
    const tx = document.getElementById('cv-toast-msg');
    if (!el || !tx) return;
    tx.textContent = msg;
    el.classList.remove('hidden');
    el.classList.add('flex');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      el.classList.add('hidden');
      el.classList.remove('flex');
    }, 2600);
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      return {
        ...getEmptyState(),
        ...parsed,
        personal: { ...getEmptyState().personal, ...(parsed.personal || {}) },
        sections: { ...JSON.parse(JSON.stringify(DEFAULT_SECTIONS)), ...(parsed.sections || {}) },
      };
    } catch (e) {
      return null;
    }
  }

  function saveDraft() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function getActiveTemplate() {
    return TEMPLATES.find((t) => t.id === state.templateId) || TEMPLATES[0];
  }

  function sectionTitle(key, tpl) {
    const sec = state.sections[key] || DEFAULT_SECTIONS[key];
    if (tpl.group === 'en') return sec.titleEn || sec.titleAr;
    if (tpl.group === 'bi') return `${sec.titleAr} / ${sec.titleEn}`;
    return sec.titleAr || sec.titleEn;
  }

  function renderTemplateGrid() {
    const grid = document.getElementById('cv-template-grid');
    if (!grid) return;
    const list = state.tplFilter === 'all' ? TEMPLATES : TEMPLATES.filter((t) => t.group === state.tplFilter);
    grid.innerHTML = list.map((t) => {
      const active = t.id === state.templateId;
      return `<button type="button" data-select-tpl="${esc(t.id)}" class="rounded-xl border p-2 text-right transition ${active ? 'border-brand-600 bg-sky-50 ring-2 ring-sky-200' : 'border-slate-200 bg-slate-50 hover:bg-white'}">
        <div class="flex items-center justify-between gap-1">
          <span class="text-[11px] font-black text-brand-900 truncate">${esc(t.name)}</span>
          <span class="rounded bg-white border px-1.5 py-0.5 text-[9px] font-extrabold text-slate-600">${esc(t.badge)}</span>
        </div>
      </button>`;
    }).join('');
  }

  function bindPersonalInputs() {
    const fields = ['fullName', 'jobTitle', 'phone', 'email', 'city', 'nationality', 'marital', 'website'];
    fields.forEach((f) => {
      const el = document.getElementById(`cv-${f}`);
      if (!el) return;
      el.value = state.personal[f] || '';
      if (!el.dataset.bound) {
        el.dataset.bound = '1';
        el.addEventListener('input', () => {
          state.personal[f] = el.value;
          saveDraft();
          renderPreview();
        });
      }
    });
    const showPh = document.getElementById('cv-show-photo');
    if (showPh) showPh.checked = state.showPhoto !== false;
    const fontSel = document.getElementById('cv-font-select');
    if (fontSel) fontSel.value = state.font || 'Cairo';
    const colCust = document.getElementById('cv-color-custom');
    if (colCust) colCust.value = state.color || '#0f2942';
  }

  function renderSectionsEditor() {
    const host = document.getElementById('cv-sections-editor');
    if (!host) return;
    const order = ['summary', 'experience', 'education', 'certificates', 'skills', 'languages', 'projects'];
    host.innerHTML = order.map((key) => {
      const sec = state.sections[key];
      const on = sec.enabled !== false;
      let inner = '';
      if (key === 'summary') {
        inner = `<textarea data-summary-input rows="3" placeholder="اكتب نبذة مختصرة عن خبراتك وأهدافك..." class="w-full rounded-xl border p-2.5 text-xs">${esc(state.summaryText || '')}</textarea>`;
      } else if (key === 'experience') {
        inner = (state.experience || []).map((item, i) => `
          <div class="rounded-xl bg-slate-50 border p-2.5 space-y-1.5 text-xs">
            <div class="flex justify-between items-center"><span class="font-black text-slate-600">خبرة #${i + 1}</span><button type="button" data-del-item="experience:${i}" class="text-rose-600 font-bold">حذف</button></div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <input type="text" data-arr="experience:${i}:role" value="${esc(item.role)}" placeholder="المسمى الوظيفي" class="rounded-lg border px-2.5 py-1.5 bg-white font-bold" />
              <input type="text" data-arr="experience:${i}:org" value="${esc(item.org)}" placeholder="اسم الجهة / الشركة" class="rounded-lg border px-2.5 py-1.5 bg-white" />
              <input type="text" data-arr="experience:${i}:period" value="${esc(item.period)}" placeholder="الفترة (مثال: 2022 – الآن)" class="rounded-lg border px-2.5 py-1.5 bg-white sm:col-span-2" />
            </div>
            <textarea rows="2" data-arr="experience:${i}:desc" placeholder="أبرز المهام والإنجازات" class="w-full rounded-lg border px-2.5 py-1.5 bg-white">${esc(item.desc)}</textarea>
          </div>`).join('') +
          `<button type="button" data-add-item="experience" class="w-full rounded-xl border border-dashed border-brand-500 text-brand-900 py-2 text-xs font-extrabold hover:bg-sky-50">+ إضافة خبرة عملية</button>`;
      } else if (key === 'education') {
        inner = (state.education || []).map((item, i) => `
          <div class="rounded-xl bg-slate-50 border p-2.5 space-y-1.5 text-xs">
            <div class="flex justify-between items-center"><span class="font-black text-slate-600">مؤهل #${i + 1}</span><button type="button" data-del-item="education:${i}" class="text-rose-600 font-bold">حذف</button></div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <input type="text" data-arr="education:${i}:degree" value="${esc(item.degree)}" placeholder="الدرجة والتخصص" class="rounded-lg border px-2.5 py-1.5 bg-white font-bold" />
              <input type="text" data-arr="education:${i}:school" value="${esc(item.school)}" placeholder="الجامعة / الجهة" class="rounded-lg border px-2.5 py-1.5 bg-white" />
              <input type="text" data-arr="education:${i}:period" value="${esc(item.period)}" placeholder="سنة التخرج أو الفترة" class="rounded-lg border px-2.5 py-1.5 bg-white" />
              <input type="text" data-arr="education:${i}:details" value="${esc(item.details)}" placeholder="التقدير أو ملاحظات (اختياري)" class="rounded-lg border px-2.5 py-1.5 bg-white" />
            </div>
          </div>`).join('') +
          `<button type="button" data-add-item="education" class="w-full rounded-xl border border-dashed border-brand-500 text-brand-900 py-2 text-xs font-extrabold hover:bg-sky-50">+ إضافة مؤهل علمي</button>`;
      } else if (key === 'certificates') {
        inner = (state.certificates || []).map((item, i) => `
          <div class="rounded-xl bg-slate-50 border p-2.5 space-y-1.5 text-xs">
            <div class="flex justify-between items-center"><span class="font-black text-slate-600">شهادة #${i + 1}</span><button type="button" data-del-item="certificates:${i}" class="text-rose-600 font-bold">حذف</button></div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
              <input type="text" data-arr="certificates:${i}:name" value="${esc(item.name)}" placeholder="اسم الدورة أو الشهادة" class="rounded-lg border px-2.5 py-1.5 bg-white font-bold sm:col-span-2" />
              <input type="text" data-arr="certificates:${i}:year" value="${esc(item.year)}" placeholder="السنة" class="rounded-lg border px-2.5 py-1.5 bg-white" />
              <input type="text" data-arr="certificates:${i}:issuer" value="${esc(item.issuer)}" placeholder="الجهة المانحة" class="rounded-lg border px-2.5 py-1.5 bg-white sm:col-span-3" />
            </div>
          </div>`).join('') +
          `<button type="button" data-add-item="certificates" class="w-full rounded-xl border border-dashed border-brand-500 text-brand-900 py-2 text-xs font-extrabold hover:bg-sky-50">+ إضافة شهادة / دورة</button>`;
      } else if (key === 'skills') {
        inner = (state.skills || []).map((item, i) => `
          <div class="flex items-center gap-1.5 text-xs">
            <input type="text" data-arr="skills:${i}:name" value="${esc(item.name)}" placeholder="اسم المهارة" class="flex-1 rounded-lg border px-2.5 py-1.5 bg-white font-bold" />
            <input type="text" data-arr="skills:${i}:level" value="${esc(item.level)}" placeholder="المستوى (اختياري)" class="w-28 rounded-lg border px-2 py-1.5 bg-white" />
            <button type="button" data-del-item="skills:${i}" class="text-rose-600 font-bold px-1.5">✕</button>
          </div>`).join('') +
          `<button type="button" data-add-item="skills" class="w-full rounded-xl border border-dashed border-brand-500 text-brand-900 py-2 text-xs font-extrabold hover:bg-sky-50">+ إضافة مهارة</button>`;
      } else if (key === 'languages') {
        inner = (state.languages || []).map((item, i) => `
          <div class="flex items-center gap-1.5 text-xs">
            <input type="text" data-arr="languages:${i}:name" value="${esc(item.name)}" placeholder="اللغة" class="flex-1 rounded-lg border px-2.5 py-1.5 bg-white font-bold" />
            <input type="text" data-arr="languages:${i}:level" value="${esc(item.level)}" placeholder="المستوى" class="w-32 rounded-lg border px-2 py-1.5 bg-white" />
            <button type="button" data-del-item="languages:${i}" class="text-rose-600 font-bold px-1.5">✕</button>
          </div>`).join('') +
          `<button type="button" data-add-item="languages" class="w-full rounded-xl border border-dashed border-brand-500 text-brand-900 py-2 text-xs font-extrabold hover:bg-sky-50">+ إضافة لغة</button>`;
      } else if (key === 'projects') {
        inner = (state.projects || []).map((item, i) => `
          <div class="rounded-xl bg-slate-50 border p-2.5 space-y-1.5 text-xs">
            <div class="flex justify-between items-center"><span class="font-black text-slate-600">مشروع #${i + 1}</span><button type="button" data-del-item="projects:${i}" class="text-rose-600 font-bold">حذف</button></div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <input type="text" data-arr="projects:${i}:title" value="${esc(item.title)}" placeholder="اسم المشروع أو المبادرة" class="rounded-lg border px-2.5 py-1.5 bg-white font-bold" />
              <input type="text" data-arr="projects:${i}:role" value="${esc(item.role)}" placeholder="الدور" class="rounded-lg border px-2.5 py-1.5 bg-white" />
            </div>
            <textarea rows="2" data-arr="projects:${i}:desc" placeholder="وصف مختصر" class="w-full rounded-lg border px-2.5 py-1.5 bg-white">${esc(item.desc)}</textarea>
          </div>`).join('') +
          `<button type="button" data-add-item="projects" class="w-full rounded-xl border border-dashed border-brand-500 text-brand-900 py-2 text-xs font-extrabold hover:bg-sky-50">+ إضافة مشروع / تطوع</button>`;
      }

      return `
        <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b pb-2">
            <label class="inline-flex items-center gap-2 cursor-pointer text-xs font-black text-brand-900">
              <input type="checkbox" data-sec-toggle="${key}" ${on ? 'checked' : ''} class="rounded" />
              <span>${esc(sec.titleAr)}</span>
            </label>
            <div class="flex items-center gap-1.5 text-[11px]">
              <input type="text" data-sec-title-ar="${key}" value="${esc(sec.titleAr)}" placeholder="العنوان بالعربي" class="w-28 rounded-lg border px-2 py-1 font-bold" />
              <input type="text" data-sec-title-en="${key}" value="${esc(sec.titleEn)}" placeholder="EN Title" class="w-28 rounded-lg border px-2 py-1" dir="ltr" />
            </div>
          </div>
          ${on ? `<div class="space-y-2">${inner}</div>` : '<div class="text-[11px] text-slate-400">هذا القسم مخفي حالياً في السيرة الذاتية</div>'}
        </div>`;
    }).join('');
  }

  function getContactBadges(tpl) {
    const p = state.personal;
    const labels = tpl.group === 'en'
      ? { phone: 'Phone', email: 'Email', city: 'Location', nationality: 'Nationality', marital: 'Status', website: 'Link' }
      : { phone: 'الجوال', email: 'البريد', city: 'الموقع', nationality: 'الجنسية', marital: 'الحالة', website: 'الرابط' };
    const items = [];
    if (p.phone && p.phone.trim()) items.push({ k: labels.phone, v: p.phone.trim(), ltr: true });
    if (p.email && p.email.trim()) items.push({ k: labels.email, v: p.email.trim(), ltr: true });
    if (p.city && p.city.trim()) items.push({ k: labels.city, v: p.city.trim() });
    if (p.nationality && p.nationality.trim()) items.push({ k: labels.nationality, v: p.nationality.trim() });
    if (p.marital && p.marital.trim()) items.push({ k: labels.marital, v: p.marital.trim() });
    if (p.website && p.website.trim()) items.push({ k: labels.website, v: p.website.trim(), ltr: true });
    return items;
  }

  function renderSectionBlocks(tpl, color, keys) {
    const out = [];
    keys.forEach((key) => {
      const sec = state.sections[key];
      if (!sec || sec.enabled === false) return;
      const title = sectionTitle(key, tpl);
      let body = '';
      if (key === 'summary' && state.summaryText && state.summaryText.trim()) {
        body = `<p class="text-[12.5px] leading-relaxed text-slate-700">${esc(state.summaryText.trim())}</p>`;
      } else if (key === 'experience' && (state.experience || []).length) {
        body = `<div class="space-y-2.5">` + state.experience.map((e) => `
          <div>
            <div class="flex flex-wrap justify-between items-baseline gap-1">
              <span class="font-bold text-[13px] text-slate-900">${esc(e.role)}</span>
              ${e.period ? `<span class="text-[11px] font-bold text-slate-500">${esc(e.period)}</span>` : ''}
            </div>
            ${e.org ? `<div class="text-[12px] font-semibold" style="color:${color}">${esc(e.org)}</div>` : ''}
            ${e.desc ? `<p class="text-[12px] text-slate-600 mt-0.5 leading-relaxed">${esc(e.desc)}</p>` : ''}
          </div>`).join('') + `</div>`;
      } else if (key === 'education' && (state.education || []).length) {
        body = `<div class="space-y-2">` + state.education.map((e) => `
          <div>
            <div class="flex flex-wrap justify-between items-baseline gap-1">
              <span class="font-bold text-[13px] text-slate-900">${esc(e.degree)}</span>
              ${e.period ? `<span class="text-[11px] font-bold text-slate-500">${esc(e.period)}</span>` : ''}
            </div>
            ${e.school ? `<div class="text-[12px] font-semibold" style="color:${color}">${esc(e.school)}</div>` : ''}
            ${e.details ? `<div class="text-[11.5px] text-slate-600">${esc(e.details)}</div>` : ''}
          </div>`).join('') + `</div>`;
      } else if (key === 'certificates' && (state.certificates || []).length) {
        body = `<ul class="space-y-1 text-[12px] text-slate-700">` + state.certificates.map((c) => `
          <li class="flex justify-between gap-2">
            <span><strong>${esc(c.name)}</strong>${c.issuer ? ` — ${esc(c.issuer)}` : ''}</span>
            ${c.year ? `<span class="text-slate-500 font-semibold shrink-0">${esc(c.year)}</span>` : ''}
          </li>`).join('') + `</ul>`;
      } else if (key === 'skills' && (state.skills || []).length) {
        if (tpl.layout === 'ats') {
          body = `<p class="text-[12px] text-slate-700 leading-relaxed">${state.skills.map((s) => esc(s.level ? `${s.name} (${s.level})` : s.name)).join(' • ')}</p>`;
        } else {
          body = `<div class="flex flex-wrap gap-1.5">` + state.skills.map((s) => `
            <span class="rounded-md px-2 py-0.5 text-[11px] font-bold border" style="border-color:${color}33;background:${color}10;color:${color}">${esc(s.name)}${s.level ? ` (${esc(s.level)})` : ''}</span>`).join('') + `</div>`;
        }
      } else if (key === 'languages' && (state.languages || []).length) {
        body = `<div class="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-slate-700">` + state.languages.map((l) => `
          <span><strong>${esc(l.name)}</strong>${l.level ? `: ${esc(l.level)}` : ''}</span>`).join('') + `</div>`;
      } else if (key === 'projects' && (state.projects || []).length) {
        body = `<div class="space-y-2">` + state.projects.map((pr) => `
          <div>
            <div class="font-bold text-[12.5px] text-slate-900">${esc(pr.title)}${pr.role ? ` <span class="text-slate-500 font-normal">— ${esc(pr.role)}</span>` : ''}</div>
            ${pr.desc ? `<p class="text-[12px] text-slate-600">${esc(pr.desc)}</p>` : ''}
          </div>`).join('') + `</div>`;
      }

      if (!body) return;
      if (tpl.layout === 'ats') {
        out.push(`<section class="space-y-1.5">
          <h3 class="text-[13px] font-extrabold uppercase tracking-wide border-b border-slate-400 pb-0.5 text-slate-900">${esc(title)}</h3>
          ${body}
        </section>`);
      } else {
        out.push(`<section class="space-y-1.5">
          <h3 class="text-[13.5px] font-black pb-1 border-b-2" style="color:${color};border-color:${color}33">${esc(title)}</h3>
          ${body}
        </section>`);
      }
    });
    return out.join('');
  }

  function renderPreview() {
    const paper = document.getElementById('cv-a4-paper');
    if (!paper) return;
    const tpl = getActiveTemplate();
    const color = tpl.layout === 'ats' ? '#0f172a' : (state.color || '#0f2942');
    const p = state.personal;
    const contacts = getContactBadges(tpl);
    const hasPhoto = state.showPhoto !== false && !!state.photoDataUrl && tpl.layout !== 'ats';

    paper.setAttribute('dir', tpl.dir);
    paper.style.fontFamily = `'${state.font || 'Cairo'}', 'Cairo', 'Inter', sans-serif`;

    const fullName = p.fullName && p.fullName.trim() ? p.fullName.trim() : (tpl.group === 'en' ? 'Your Full Name' : 'الاسم الكامل');
    const jobTitle = p.jobTitle && p.jobTitle.trim() ? p.jobTitle.trim() : '';

    if (tpl.layout === 'sidebar') {
      const sideHtml = renderSectionBlocks(tpl, color, ['skills', 'languages', 'certificates']);
      const mainHtml = renderSectionBlocks(tpl, color, ['summary', 'experience', 'education', 'projects']);
      paper.innerHTML = `
        <div class="grid grid-cols-12 min-h-[297mm]">
          <aside class="col-span-4 p-6 text-white space-y-5" style="background:${color}">
            ${hasPhoto ? `<div class="flex justify-center"><img src="${esc(state.photoDataUrl)}" alt="" class="w-28 h-28 rounded-full object-cover border-4 border-white/30 shadow" /></div>` : ''}
            <div class="space-y-1 text-center">
              <h1 class="text-lg font-black leading-snug">${esc(fullName)}</h1>
              ${jobTitle ? `<div class="text-xs text-white/85 font-semibold">${esc(jobTitle)}</div>` : ''}
            </div>
            ${contacts.length ? `<div class="space-y-1.5 pt-3 border-t border-white/20 text-[11px]">
              ${contacts.map((c) => `<div><span class="text-white/70">${esc(c.k)}:</span> <span class="font-bold" ${c.ltr ? 'dir="ltr"' : ''}>${esc(c.v)}</span></div>`).join('')}
            </div>` : ''}
          </aside>
          <div class="col-span-8 p-7 space-y-4 bg-white">
            ${mainHtml}
            ${sideHtml}
          </div>
        </div>`;
      return;
    }

    if (tpl.layout === 'ats') {
      const allHtml = renderSectionBlocks(tpl, '#0f172a', ['summary', 'experience', 'education', 'certificates', 'skills', 'languages', 'projects']);
      paper.innerHTML = `
        <div class="p-8 space-y-4 text-slate-900">
          <header class="border-b-2 border-slate-900 pb-3 space-y-1">
            <h1 class="text-2xl font-black tracking-tight">${esc(fullName)}</h1>
            ${jobTitle ? `<div class="text-sm font-bold text-slate-700">${esc(jobTitle)}</div>` : ''}
            ${contacts.length ? `<div class="flex flex-wrap gap-x-3 gap-y-1 text-[11.5px] text-slate-700 pt-1">
              ${contacts.map((c) => `<span ${c.ltr ? 'dir="ltr"' : ''}>${esc(c.v)}</span>`).join('<span>|</span>')}
            </div>` : ''}
          </header>
          ${allHtml}
        </div>`;
      return;
    }

    if (tpl.layout === 'classic') {
      const allHtml = renderSectionBlocks(tpl, color, ['summary', 'experience', 'education', 'certificates', 'skills', 'languages', 'projects']);
      paper.innerHTML = `
        <div class="p-8 space-y-4">
          <header class="flex items-center justify-between gap-4 border-b-4 pb-4" style="border-color:${color}">
            <div class="space-y-1">
              <h1 class="text-2xl font-black" style="color:${color}">${esc(fullName)}</h1>
              ${jobTitle ? `<div class="text-sm font-bold text-slate-600">${esc(jobTitle)}</div>` : ''}
              ${contacts.length ? `<div class="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-600 pt-1">
                ${contacts.map((c) => `<span><strong>${esc(c.k)}:</strong> <span ${c.ltr ? 'dir="ltr"' : ''}>${esc(c.v)}</span></span>`).join('')}
              </div>` : ''}
            </div>
            ${hasPhoto ? `<img src="${esc(state.photoDataUrl)}" alt="" class="w-24 h-24 rounded-xl object-cover border-2 shrink-0" style="border-color:${color}" />` : ''}
          </header>
          ${allHtml}
        </div>`;
      return;
    }

    // Modern header layout
    const allHtml = renderSectionBlocks(tpl, color, ['summary', 'experience', 'education', 'certificates', 'skills', 'languages', 'projects']);
    paper.innerHTML = `
      <div class="min-h-[297mm]">
        <header class="p-7 text-white flex items-center justify-between gap-4" style="background:${color}">
          <div class="space-y-1.5">
            <h1 class="text-2xl font-black leading-tight">${esc(fullName)}</h1>
            ${jobTitle ? `<div class="text-sm font-semibold text-white/90">${esc(jobTitle)}</div>` : ''}
            ${contacts.length ? `<div class="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-white/90 pt-1">
              ${contacts.map((c) => `<span class="bg-white/10 rounded px-2 py-0.5" ${c.ltr ? 'dir="ltr"' : ''}>${esc(c.v)}</span>`).join('')}
            </div>` : ''}
          </div>
          ${hasPhoto ? `<img src="${esc(state.photoDataUrl)}" alt="" class="w-24 h-24 rounded-2xl object-cover border-2 border-white/40 shadow shrink-0" />` : ''}
        </header>
        <div class="p-7 space-y-4">
          ${allHtml}
        </div>
      </div>`;
  }

  function addItem(type) {
    if (type === 'experience') state.experience.push({ role: '', org: '', period: '', desc: '' });
    else if (type === 'education') state.education.push({ degree: '', school: '', period: '', details: '' });
    else if (type === 'certificates') state.certificates.push({ name: '', issuer: '', year: '' });
    else if (type === 'skills') state.skills.push({ name: '', level: '' });
    else if (type === 'languages') state.languages.push({ name: '', level: '' });
    else if (type === 'projects') state.projects.push({ title: '', role: '', desc: '' });
    saveDraft();
    renderSectionsEditor();
    renderPreview();
  }

  function sendToCart(delivery) {
    const p = state.personal;
    const name = (p.fullName || '').trim() || 'عميل مركز يوسف';
    const tpl = getActiveTemplate();
    const isPrint = delivery === 'print';
    const payload = {
      title: `سيرة ذاتية (${tpl.name}) — ${name}`,
      meta: isPrint ? 'طباعة فاخرة A4 مقوّى + تجهيز' : 'ملف PDF رقمي جاهز',
      fileName: `CV_${name.replace(/\s+/g, '_')}.pdf`,
      qty: 1,
      cvConfig: {
        delivery,
        template: tpl.id,
        templateName: tpl.name,
        fullName: name,
        jobTitle: p.jobTitle || '',
      },
    };
    localStorage.setItem(PENDING_CART_KEY, JSON.stringify(payload));
    window.location.href = '/?cvOrder=1';
  }

  async function loadCvPrices() {
    try {
      const r = await fetch('/api/settings');
      const d = await r.json();
      if (d && d.ok && d.settings && d.settings.pricing_config && d.settings.pricing_config.cv) {
        cvPrices = {
          digitalPrice: Number(d.settings.pricing_config.cv.digitalPrice ?? 15),
          printPrice: Number(d.settings.pricing_config.cv.printPrice ?? 25),
        };
      }
    } catch (e) {}
    const dp = document.getElementById('cv-price-digital');
    const pp = document.getElementById('cv-price-print');
    if (dp) dp.textContent = String(cvPrices.digitalPrice);
    if (pp) pp.textContent = String(cvPrices.printPrice);
  }

  function bindGlobalEvents() {
    document.addEventListener('click', (e) => {
      const tplBtn = e.target.closest('[data-select-tpl]');
      if (tplBtn) {
        state.templateId = tplBtn.dataset.selectTpl;
        saveDraft();
        renderTemplateGrid();
        renderPreview();
        return;
      }
      const fltBtn = e.target.closest('[data-tpl-filter]');
      if (fltBtn) {
        state.tplFilter = fltBtn.dataset.tplFilter;
        document.querySelectorAll('.tpl-filter-btn').forEach((b) => {
          const act = b.dataset.tplFilter === state.tplFilter;
          b.className = `tpl-filter-btn rounded-lg px-2 py-1 ${act ? 'bg-brand-900 text-white' : 'bg-slate-100 text-slate-700'}`;
        });
        renderTemplateGrid();
        return;
      }
      const colDot = e.target.closest('[data-color]');
      if (colDot) {
        state.color = colDot.dataset.color;
        const cc = document.getElementById('cv-color-custom');
        if (cc) cc.value = state.color;
        saveDraft();
        renderPreview();
        return;
      }
      const addBtn = e.target.closest('[data-add-item]');
      if (addBtn) {
        addItem(addBtn.dataset.addItem);
        return;
      }
      const delBtn = e.target.closest('[data-del-item]');
      if (delBtn) {
        const [arrName, idxStr] = delBtn.dataset.delItem.split(':');
        const idx = Number(idxStr);
        if (Array.isArray(state[arrName])) {
          state[arrName].splice(idx, 1);
          saveDraft();
          renderSectionsEditor();
          renderPreview();
        }
      }
    });

    document.addEventListener('input', (e) => {
      const t = e.target;
      if (t.matches('[data-summary-input]')) {
        state.summaryText = t.value;
        saveDraft();
        renderPreview();
        return;
      }
      if (t.matches('[data-arr]')) {
        const [arrName, idxStr, field] = t.dataset.arr.split(':');
        const idx = Number(idxStr);
        if (state[arrName] && state[arrName][idx]) {
          state[arrName][idx][field] = t.value;
          saveDraft();
          renderPreview();
        }
        return;
      }
      if (t.matches('[data-sec-title-ar]')) {
        const k = t.dataset.secTitleAr;
        if (state.sections[k]) {
          state.sections[k].titleAr = t.value;
          saveDraft();
          renderPreview();
        }
        return;
      }
      if (t.matches('[data-sec-title-en]')) {
        const k = t.dataset.secTitleEn;
        if (state.sections[k]) {
          state.sections[k].titleEn = t.value;
          saveDraft();
          renderPreview();
        }
      }
    });

    document.addEventListener('change', (e) => {
      const t = e.target;
      if (t.matches('[data-sec-toggle]')) {
        const k = t.dataset.secToggle;
        if (state.sections[k]) {
          state.sections[k].enabled = t.checked;
          saveDraft();
          renderSectionsEditor();
          renderPreview();
        }
      }
    });

    document.getElementById('cv-color-custom')?.addEventListener('input', (e) => {
      state.color = e.target.value;
      saveDraft();
      renderPreview();
    });

    document.getElementById('cv-font-select')?.addEventListener('change', (e) => {
      state.font = e.target.value;
      saveDraft();
      renderPreview();
    });

    document.getElementById('cv-show-photo')?.addEventListener('change', (e) => {
      state.showPhoto = e.target.checked;
      saveDraft();
      renderPreview();
    });

    document.getElementById('cv-photo-input')?.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.photoDataUrl = String(reader.result || '');
        state.showPhoto = true;
        const sp = document.getElementById('cv-show-photo');
        if (sp) sp.checked = true;
        saveDraft();
        renderPreview();
        showToast('تم رفع الصورة الشخصية');
      };
      reader.readAsDataURL(f);
    });

    document.getElementById('cv-clear-photo-btn')?.addEventListener('click', () => {
      state.photoDataUrl = '';
      saveDraft();
      renderPreview();
      showToast('تم حذف الصورة');
    });

    document.getElementById('cv-sample-btn')?.addEventListener('click', () => {
      state = getSampleState();
      saveDraft();
      bindPersonalInputs();
      renderTemplateGrid();
      renderSectionsEditor();
      renderPreview();
      showToast('تم تحميل البيانات التجريبية');
    });

    document.getElementById('cv-reset-btn')?.addEventListener('click', () => {
      state = getEmptyState();
      saveDraft();
      bindPersonalInputs();
      renderTemplateGrid();
      renderSectionsEditor();
      renderPreview();
      showToast('تم تصفير الحقول');
    });

    document.getElementById('cv-print-btn')?.addEventListener('click', () => {
      window.print();
    });

    document.getElementById('cv-order-print-btn')?.addEventListener('click', () => sendToCart('print'));
    document.getElementById('cv-order-digital-btn')?.addEventListener('click', () => sendToCart('digital'));
  }

  bindPersonalInputs();
  renderTemplateGrid();
  renderSectionsEditor();
  renderPreview();
  bindGlobalEvents();
  loadCvPrices();
})();
