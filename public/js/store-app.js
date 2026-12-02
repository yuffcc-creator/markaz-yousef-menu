const CFG = {
      vatRate: 0.15, minOrderPreVat: 5, freeShipBuraydahThreshold: 150, repCommissionPct: 5,
      crowd: 'low', flags: { studio: true },
      addons: { pageNumPrice: 3, framePrice: 3, secretPrice: 10, teacherPlatformFeePct: 25 },
      studio: {
        stickerSheetPrice: 12, coverPrice: 15,
        notebooks: [
          { id:'nb60', name:'دفتر صغير (60–80 ورقة)', price: 5 },
          { id:'nb100', name:'دفتر وسط B5 (100 ورقة)', price: 10 },
          { id:'nb150', name:'دفتر 150 ورقة', price: 15 },
          { id:'nb200', name:'دفتر كبير 200 ورقة', price: 20 }
        ]
      },
      shipping: { qassimRate: 50, ksaRate: 40, qassimGovs: ['عنيزة','الرس','البكيرية','البدائع','المذنب','رياض الخبراء','عيون الجواء','الشماسية','الأسياح','النبهانية','عقلة الصقور','ضرية'] },
      // Comprehensive Buraydah Districts List (Editable & Expandable in Admin!)
      buraydahDistricts: [
        { name:'حي الصفراء (جوار المركز)', km:2, price:20 }, { name:'حي الريان', km:4, price:20 },
        { name:'حي النهضة', km:5, price:20 }, { name:'حي الإسكان', km:6, price:22 },
        { name:'حي الفايزية', km:6, price:22 }, { name:'حي المنتزه', km:7, price:24 },
        { name:'حي الربوة', km:8, price:25 }, { name:'حي الرحاب', km:10, price:28 },
        { name:'حي الأفق', km:11, price:30 }, { name:'حي البساتين', km:12, price:30 },
        { name:'حي النقع', km:12, price:32 }, { name:'حي الشقة', km:14, price:35 },
        { name:'حي الضاحي', km:9, price:26 }, { name:'حي الموطأ', km:8, price:25 },
        { name:'حي السالمية', km:7, price:24 }, { name:'حي الخليج', km:9, price:26 }
      ],
      printing: { A4: { bw: 0.10, color: 0.25 }, A3: { bw: 0.50, color: 2.00 } },
      // Includes Thermal Lamination directly in A4/A3!
      binding: {
        A4: [
          { id:'spiral', name:'سلك', hasDir:true, minShow:1, maxShow:9999, type:'tiered', tiers:[{min:1,max:50,price:5},{min:51,max:100,price:7},{min:101,max:150,price:10},{min:151,max:200,price:15},{min:201,max:310,price:20}] },
          { id:'tape', name:'شطرطون', hasDir:true, minShow:1, maxShow:200, type:'fixed', price:5 },
          { id:'thread', name:'خيط (تجليد كتاب)', hasDir:true, minShow:300, maxShow:500, type:'fixed', price:35 },
          { id:'thermal', name:'تغليف حراري A4 (للورقة)', hasDir:false, minShow:1, maxShow:50, type:'per_sheet', price:3 },
          { id:'none', name:'بدون تغليف', hasDir:false, minShow:1, maxShow:9999, type:'fixed', price:0 },
          { id:'corner', name:'دبوس زاوية', hasDir:false, minShow:1, maxShow:50, type:'fixed', price:0 },
          { id:'side', name:'دبوس جانبي', hasDir:true, minShow:1, maxShow:200, type:'fixed', price:0 }
        ],
        A3: [
          { id:'spiral', name:'سلك', hasDir:true, minShow:1, maxShow:9999, type:'tiered', tiers:[{min:1,max:100,price:10},{min:101,max:200,price:20},{min:201,max:300,price:30}] },
          { id:'tape', name:'شطرطون', hasDir:true, minShow:1, maxShow:300, type:'fixed', price:6 },
          { id:'thread', name:'خيط', hasDir:true, minShow:301, maxShow:500, type:'fixed', price:40 },
          { id:'thermal', name:'تغليف حراري A3 (للورقة)', hasDir:false, minShow:1, maxShow:50, type:'per_sheet', price:6 },
          { id:'none', name:'بدون تغليف', hasDir:false, minShow:1, maxShow:9999, type:'fixed', price:0 }
        ]
      },
      plans: { A2:{bw:5,color:15}, A1:{bw:10,color:20}, A0:{bw:15,color:25} },
      widePerSqm: 40, stickerCutPerSqm: 50,
      boards: [
        { id:'rollup', name:'رول أب 85×200 سم (شامل الحامل)', unit:'قطعة', price:150, type:'rollup' },
        { id:'foam50', name:'فوم بورد — لوحة فلين (50×70 سم)', unit:'لوحة', price:50, type:'foam' },
        { id:'foam100', name:'فوم بورد — لوحة فلين (100×70 سم)', unit:'لوحة', price:70, type:'foam' }
      ],
      coupons: [],
      ads: [
        { title:'نُصدر فاتورة ضريبية B2B للشركات والمدارس والمناديب (حتى لطلب واحد بدون باقة!)', sub:'سجّل كشركة أو مندوب واحصل على فاتورة ضريبية برمز QR مع كل طلب', cta:'سجّل حسابك الآن', tab:'packages' },
        { title:'جديد! الاستوديو الذكي بقوالب فنية للأطفال والكبار + إضافة صورة الطفل', sub:'استيكرات مقصوصة 24 حبة • دفاتر بأغلفة حرارية مخصصة أو ارفع تصميمك الجاهز', cta:'افتح الاستوديو', tab:'studio' }
      ]
    };

    // Artistic SVG Themes for Kids & Older Students
    const STUDIO_THEMES = [
      { id:'spider', name:'أبطال الفضاء والنجوم', cat:'أطفال', bg:'linear-gradient(135deg,#7f1d1d,#dc2626,#1e3a8a)', accent:'#fde047', svg:'<svg class="w-7 h-7 text-yellow-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/></svg>' },
      { id:'space', name:'رواد الفضاء', cat:'أطفال', bg:'linear-gradient(135deg,#0f172a,#1e3a8a,#0284c7)', accent:'#38bdf8', svg:'<svg class="w-7 h-7 text-sky-300" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/></svg>' },
      { id:'princess', name:'أميرات وتاج', cat:'أطفال', bg:'linear-gradient(135deg,#831843,#db2777,#f472b6)', accent:'#fbcfe8', svg:'<svg class="w-7 h-7 text-pink-200" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v2H3v-2zm0-2l2-9 5 4 2-6 2 6 5-4 2 9H3z"/></svg>' },
      { id:'sport', name:'أبطال الملاعب', cat:'أطفال', bg:'linear-gradient(135deg,#064e3b,#059669,#34d399)', accent:'#a7f3d0', svg:'<svg class="w-7 h-7 text-emerald-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><polygon points="12,7 16,10 14.5,15 9.5,15 8,10"/></svg>' },
      { id:'dino', name:'عالم الديناصور', cat:'أطفال', bg:'linear-gradient(135deg,#14532d,#16a34a,#84cc16)', accent:'#bef264', svg:'<svg class="w-7 h-7 text-lime-200" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a7 7 0 00-7 7v5l-2 3h18l-2-3v-5a7 7 0 00-7-7z"/></svg>' },
      { id:'classic', name:'أكاديمي فاخر', cat:'كبار', bg:'linear-gradient(135deg,#0f2942,#0369a1,#0ea5e9)', accent:'#bae6fd', svg:'<svg class="w-7 h-7 text-sky-200" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/></svg>' },
      { id:'gold', name:'مينيمال ذهبي', cat:'كبار', bg:'linear-gradient(135deg,#09090b,#27272a,#a16207)', accent:'#fde68a', svg:'<svg class="w-7 h-7 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h6v6H9z"/></svg>' },
      { id:'marble', name:'بنفسجي راقي', cat:'كبار', bg:'linear-gradient(135deg,#3b0764,#7e22ce,#c084fc)', accent:'#e9d5ff', svg:'<svg class="w-7 h-7 text-purple-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>' }
    ];

    const CURRICULA = {
      elementary: {
        'الصف الأول الابتدائي': [{id:'e1-1',name:'لغتي الجميلة',pages:120,c1:'#0369a1',c2:'#38bdf8'},{id:'e1-2',name:'الرياضيات',pages:110,c1:'#1d4ed8',c2:'#60a5fa'}],
        'الصف الرابع الابتدائي': [{id:'e4-1',name:'لغتي الجميلة',pages:148,c1:'#0369a1',c2:'#38bdf8'},{id:'e4-2',name:'الرياضيات',pages:164,c1:'#1d4ed8',c2:'#60a5fa'},{id:'e4-3',name:'Top Goal الإنجليزية',pages:112,c1:'#6d28d9',c2:'#a78bfa'}]
      },
      middle: { 'الصف الأول المتوسط': [{id:'m1-1',name:'الرياضيات',pages:184,c1:'#1e3a8a',c2:'#3b82f6'},{id:'m1-2',name:'العلوم',pages:156,c1:'#065f46',c2:'#10b981'}] },
      high: { 'ثالث ثانوي (العام)': [{id:'h3-1',name:'الرياضيات 3',pages:224,c1:'#0f2942',c2:'#0284c7'},{id:'h3-2',name:'الفيزياء 3',pages:198,c1:'#312e81',c2:'#6366f1'}] }
    };

    const PERM_DEFS = [
      { key:'viewAnalytics', label:'التحليلات والمبيعات وتصدير CSV' },
      { key:'confirmTransfers', label:'تأكيد الحوالات البنكية' },
      { key:'printAndBind', label:'الطباعة والتغليف وتحويل لجاهز (مزدوجة)' },
      { key:'deliverPin', label:'التسليم بكود PIN وإشعار واتساب' },
      { key:'manageVerifications', label:'توثيق المناديب والمعلمين وVIP' },
      { key:'manageCatalog', label:'المناهج والمذكرات والرادار' },
      { key:'manageShipping', label:'أحياء بريدة وأسعار الشحن' },
      { key:'managePricing', label:'تعديل الأسعار الأساسية والميزات' },
      { key:'manageTeam', label:'إدارة الموظفين والصلاحيات' }
    ];

    const state = {
      adIdx: 0, lastAddContext: 'print',
      customer: {
        loggedIn: false, role: 'student', verified: true, companyMode: 'per_order',
        name:'', phone:'', wallet: 0, repEarned: 185, refCode: '', rewardCoupons: [],
        b2bInfo: { org:'', vatNo:'', natAddr:'' },
        kids: [{ name:'سارة', grade:'الصف الرابع الابتدائي' }, { name:'عمر', grade:'الصف الأول المتوسط' }]
      },
      print: { fileLoaded:false, fileName:'', fileUrl:null, pages:0, blankPages:0, orient:'portrait', size:'A4', color:'color', sides:'double', slides:1, copies:1, bindingId:'spiral', bindDir:'rtl', addFrame:false, addSecret:false },
      studio: { mode:'stickers', src:'template', studentName:'', grade:'', school:'', subject:'', theme:'spider', nbId:'nb100', photoUrl:null, customDesignUrl:null, qty:1 },
      curricula: { stage:'elementary', grade:'الصف الأول الابتدائي', color:'color', binding:'spiral' },
      large: { type:'plans', fileLoaded:false, fileName:'', fileUrl:null, planSize:'A1', planColor:'bw', planPages:0, planCopies:1, wideKind:'banner', stickerCut:false, wideW:100, wideH:200, wideQty:1, boardId:'rollup', boardQty:1 },
      groupRooms: [],
      notes: [
        { id:'n1', title:'مذكرة تأسيس القدرات الكمي', cat:'قدرات وتحصيلي', pages:140, price:22, c1:'#0f2942', c2:'#0284c7', imgUrl:null },
        { id:'n2', title:'تجميعات التحصيلي العلمي', cat:'قدرات وتحصيلي', pages:180, price:28, c1:'#1e3a8a', c2:'#6366f1', imgUrl:null }
      ],
      teacherNotes: [{ id:'tn1', title:'مذكرة أ. أحمد — رياضيات 3 ثانوي', pages:92, price:18 }],
      wishlist: [{ id:'w1', title:'مذكرة تفاضل وتكامل', school:'جامعة القصيم', teacher:'د. صالح المحمد', phone:'0551122334', votes:14 }],
      verifications: [
        { id:'VER-01', type:'مندوب مبيعات', name:'فهد الحربي', phone:'0554433221', details:'مندوب مكاتب هندسية بالقصيم', status:'pending' },
        { id:'VER-02', type:'معلم / أستاذ', name:'أ. محمد السبيعي', phone:'0508877665', details:'ثانوية بريدة — مادة الفيزياء', status:'pending' },
        { id:'VER-03', type:'شركة VIP', name:'مدارس منارات القصيم', phone:'0553214567', details:'ضريبي: 300123456700003 • تعاقد رصيد 1000 ر.س', status:'pending' }
      ],
      // 3-Tier Team Hierarchy: Manager -> Deputy Manager -> Print+Bind Operator!
            cart: (function(){ try { return JSON.parse(localStorage.getItem('my_store_cart_v6')||'[]'); } catch(e){ return []; } })(), quotes: [], quotePdfKey: null, printedFiles: {},
      orders: [
        {
          id:'MY-1001', pin:'4821', createdAt:'اليوم 09:10 م', customerName:'عبدالله السالم', phone:'0551234567',
          fulfillmentType:'pickup', fulfillmentLabel:'استلام من المركز', payment:'تحويل بنكي (بانتظار التأكيد)', receiptName:'ايصال_1001.jpg',
          status:'pending_transfer', preVat:42.00, vat:6.30, totalIncVat:48.30, b2b:null, deliveredBy:'', repPhone:null,
          items:[{ title:'طباعة A4 ملون (وش وضهر)', meta:'84 ص × 1 | سلك (عربي يمين)', qty:1, fileName:'بحث_إدارة.pdf' }]
        },
        {
          id:'MY-1002', pin:'7390', createdAt:'اليوم 07:30 م', customerName:'شركة آفاق القصيم', phone:'0509876543',
          fulfillmentType:'pickup', fulfillmentLabel:'استلام من المركز', payment:'مدى (مدفوع)', receiptName:null,
          status:'ready', preVat:100.00, vat:15.00, totalIncVat:115.00, deliveredBy:'', repPhone:null,
          b2b:{ org:'شركة آفاق القصيم للمقاولات', vatNo:'300998877600003', natAddr:'QABW5540' },
          items:[{ title:'مخطط A1 ملون', meta:'5 لوحات × 1', qty:1, fileName:'مخطط_مشروع_الريان.pdf' }]
        }
      ]
    };

    const STATUS = {
      pending_transfer: { label:'بانتظار تأكيد الحوالة', cls:'bg-rose-100 text-rose-900', next:'new', nextLabel:'تأكيد الحوالة وتحويل للتشغيل' },
      new: { label:'جديد (للطباعة والتغليف)', cls:'bg-amber-100 text-amber-900', next:'in_progress', nextLabel:'بدء الطباعة والتغليف' },
      in_progress: { label:'قيد الطباعة والتغليف', cls:'bg-sky-100 text-brand-900', next:'ready', nextLabel:'تحويل إلى جاهز للاستلام ✓' },
      ready: { label:'جاهز للاستلام / الشحن', cls:'bg-emerald-100 text-emerald-900', next:'completed', nextLabel:'تسليم بكود PIN 🔐' },
      completed: { label:'مكتمل (تم التسليم بـ PIN ✓)', cls:'bg-slate-200 text-slate-700', next:null, nextLabel:'' },
      cancelled: { label:'ملغي (مسترجع)', cls:'bg-slate-200 text-rose-700', next:null, nextLabel:'' }
    };

    const fmt = n => (Number.isFinite(Number(n)) ? Number(n).toFixed(2) : '0.00');
    const esc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
    function normalizeSaPhone(v) {
      const a = String(v ?? '').replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660)).replace(/[\s\-().+]/g, '');
      let d = a.startsWith('00966') ? a.slice(5) : a.startsWith('966') ? a.slice(3) : a;
      if (/^5\d{8}$/.test(d)) d = '0' + d;
      return /^05\d{8}$/.test(d) ? d : null;
    }
    function clampInt(v, min, max) {
      const n = Math.floor(Number(v));
      if (!Number.isFinite(n)) return min;
      return Math.max(min, Math.min(max, n));
    }
    let toastT = null;
    function showToast(msg) { const t=document.getElementById('toast'); document.getElementById('toast-msg').textContent=msg; t.classList.remove('hidden'); t.classList.add('flex'); clearTimeout(toastT); toastT=setTimeout(()=>{t.classList.add('hidden');t.classList.remove('flex');},3200); }
    function openM(id) { const m=document.getElementById(id); m.classList.remove('hidden'); m.classList.add('flex'); }
    function closeM(id) { const m=document.getElementById(id); m.classList.add('hidden'); m.classList.remove('flex'); }

    function renderThumb(item) {
      if (item.imgUrl) return `<img src="${item.imgUrl}" class="w-14 h-18 rounded-xl object-cover shrink-0 border" alt="" />`;
      return `<div class="w-14 h-18 rounded-xl shrink-0 p-1.5 text-white flex flex-col justify-between" style="background:linear-gradient(135deg,${item.c1||'#0f2942'},${item.c2||'#0284c7'})"><div class="text-[8px] opacity-80 truncate">${item.cat||item.sub||'كتاب'}</div><div class="text-[9px] font-black leading-tight">${item.title||item.name}</div></div>`;
    }

    function evalBinding(size, bid, sheets) {
      const list = CFG.binding[size] || []; const opt = list.find(b => b.id === bid) || list[0];
      if (opt.type === 'fixed') return { opt, status:'ok', price:opt.price, label: opt.price===0?'مجاني':`${fmt(opt.price)} ر.س` };
      if (opt.type === 'per_sheet') return { opt, status:'ok', price:opt.price * Math.max(1, sheets), label:`${opt.price} ر.س/ورقة` };
      const tier = opt.tiers.find(t => sheets>=t.min && sheets<=t.max);
      return tier ? { opt, status:'ok', price:tier.price, label:`${fmt(tier.price)} ر.س` } : { opt, status:'manual', price:null, label:'عرض سعر يدوي' };
    }

    function estimatePdfPages(buf) { try { const m=new TextDecoder('latin1').decode(buf).match(/\/Type\s*\/Page\b/g); return m&&m.length?m.length:12; } catch(e){return 12;} }

    function renderTopBars() {
      const cm = { low:'الضغط خفيف • تجهيز المستندات القياسية خلال 30–60 دقيقة', mid:'ضغط متوسط • التجهيز خلال 2–4 ساعات', high:'موسم ذروة • التسليم مساءً/غداً' }[CFG.crowd];
      document.getElementById('top-crowd-badge').innerHTML = `<span class="w-2 h-2 rounded-full ${CFG.crowd==='low'?'bg-emerald-400':CFG.crowd==='mid'?'bg-amber-400':'bg-rose-400'}"></span><span>${cm}</span>`;
      document.getElementById('nav-tab-studio').classList.toggle('hidden', !CFG.flags.studio);
      const ad = CFG.ads[state.adIdx % CFG.ads.length];
      document.getElementById('hero-ads-bar').innerHTML = `
        <div class="space-y-0.5"><div class="text-xs sm:text-sm font-black">${ad.title}</div><div class="text-[11px] text-sky-200">${ad.sub}</div></div>
        <div class="flex items-center gap-2"><button id="ad-cta-btn" type="button" class="rounded-xl bg-sky-400 text-slate-950 px-3.5 py-1.5 text-xs font-black">${ad.cta}</button><button id="ad-next-btn" type="button" class="rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-bold">تالي ◀</button></div>`;
      document.getElementById('ad-cta-btn')?.addEventListener('click', () => switchStoreTab(ad.tab));
      document.getElementById('ad-next-btn')?.addEventListener('click', () => { state.adIdx++; renderTopBars(); });
    }

    // =========================================================================
    // Print A4/A3 (Dynamic Available Binding + Accurate Tape/Thread/Lamination Visual!)
    // =========================================================================
    

    async function ensureLeafletLoaded() {
      if (window.L) return window.L;
      if (!document.getElementById('leaflet-css-link')) {
        const lk = document.createElement('link');
        lk.id = 'leaflet-css-link';
        lk.rel = 'stylesheet';
        lk.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(lk);
      }
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
        s.onload = resolve; s.onerror = reject;
        document.head.appendChild(s);
      });
      return window.L;
    }

    async function ensurePdfJsLoaded() {
      if (window.pdfjsLib) return window.pdfjsLib;
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
        s.onload = resolve; s.onerror = reject;
        document.head.appendChild(s);
      });
      return window.pdfjsLib;
    }

    function resetPrintOptions(keepMsg) {
      const P = state.print;
      P.fileLoaded = false; P.fileName = ''; P.pdfR2Key = null; P.pages = 0; P.blankPages = 0;
      P.color = 'color'; P.sides = 'double'; P.size = 'A4'; P.slides = 1; P.copies = 1;
      P.bindingId = 'spiral'; P.bindDir = 'rtl'; P.orient = 'portrait';
      P.addPageNum = false; P.addFrame = false; P.addSecret = false; P.editingCartId = null; P.uploading = false;
      const inp = document.getElementById('pdf-input'); if (inp) inp.value = '';
      document.getElementById('p-copies').value = 1;
      document.getElementById('p-slides-select').value = 1;
      document.getElementById('addon-pagenum-chk').checked = false;
      document.getElementById('addon-frame-chk').checked = false;
      document.getElementById('addon-secret-chk').checked = false;
      document.getElementById('p-file-title').textContent = keepMsg || 'ارفع ملف PDF لعدّ صفحاته تلقائياً';
      renderPrintTab();
    }

    function renderPrintTab() {
      const P = state.print;
      document.getElementById('p-color-sel').value = P.color;
      document.getElementById('p-sides-sel').value = P.sides;
      document.getElementById('p-size-sel').value = P.size;
      document.getElementById('p-slides-select').value = P.slides;
      document.getElementById('p-copies').value = P.copies;
      document.getElementById('p-pages-locked').value = P.pages;
      document.getElementById('addon-pagenum-chk').checked = !!P.addPageNum;
      document.getElementById('addon-frame-chk').checked = !!P.addFrame;
      document.getElementById('addon-secret-chk').checked = !!P.addSecret;
      document.getElementById('clear-pdf-btn').classList.toggle('hidden', !P.fileLoaded);

      const pf = document.getElementById('preflight-alert');
      if (P.fileLoaded && P.blankPages > 0) { pf.classList.remove('hidden'); document.getElementById('preflight-text').textContent = `الفحص الذكي اكتشف ${P.blankPages} صفحة فارغة — احذفها لتوفير السعر!`; } else pf.classList.add('hidden');

      const faces = P.fileLoaded ? Math.ceil(P.pages / P.slides) : 0;
      const sheets = P.sides === 'double' ? Math.ceil(faces / 2) : faces;
      document.getElementById('p-sheets-pill').textContent = `${sheets} ورقة فعلية`;

      const effectiveSheets = Math.max(1, sheets);
      const validBindings = CFG.binding[P.size].filter(b => effectiveSheets >= b.minShow && effectiveSheets <= b.maxShow);
      if (!validBindings.some(b => b.id === P.bindingId)) P.bindingId = validBindings[0].id;
      const curBind = validBindings.find(b => b.id === P.bindingId) || validBindings[0];

      document.getElementById('binding-dir-wrap').classList.toggle('hidden', !curBind.hasDir);
      document.querySelectorAll('.bdir-btn').forEach(b => b.classList.toggle('opt-active', b.dataset.bdir === P.bindDir));

      // Thermal lamination multi-sheet clarity notice
      const thBox = document.getElementById('thermal-notice-box');
      if (P.bindingId === 'thermal' && sheets > 1) {
        const unitTh = P.size === 'A3' ? 6 : 3;
        thBox.classList.remove('hidden');
        thBox.textContent = `💡 تنويه مهم: التغليف الحراري يُنفّذ لكل ورقة منفصلة على حدة (${sheets} ورقة × ${unitTh} ر.س = ${fmt(sheets * unitTh)} ر.س للنسخة قبل الضريبة).`;
      } else {
        thBox.classList.add('hidden');
      }

      const sheetW = P.orient === 'landscape' ? 'w-32 h-24' : 'w-24 h-32';
      const bwCls = P.color === 'bw' ? 'grayscale' : '';
      const isRtl = P.bindDir === 'rtl';
      let bindOverlay = '';
      if (P.bindingId === 'spiral') {
        bindOverlay = `<div class="absolute inset-y-1 ${isRtl?'-right-1.5':'-left-1.5'} w-2.5 flex flex-col justify-around">${'<span class="w-2.5 h-1 rounded-full bg-slate-700 block"></span>'.repeat(6)}</div>`;
      } else if (P.bindingId === 'tape') {
        bindOverlay = `<div class="absolute inset-y-0 ${isRtl?'right-0 rounded-r-md':'left-0 rounded-l-md'} w-3.5 bg-slate-900 border-x border-slate-700"></div>`;
      } else if (P.bindingId === 'thread') {
        bindOverlay = `<div class="absolute inset-y-0 ${isRtl?'right-0 rounded-r-md':'left-0 rounded-l-md'} w-4 bg-brand-900 border-x-2 border-amber-400 flex flex-col justify-around items-center"><span class="w-2 h-0.5 bg-amber-300"></span><span class="w-2 h-0.5 bg-amber-300"></span><span class="w-2 h-0.5 bg-amber-300"></span></div>`;
      } else if (P.bindingId === 'corner') {
        bindOverlay = `<div class="absolute top-1.5 right-1.5 w-3 h-1 bg-slate-500 rotate-45 rounded"></div>`;
      } else if (P.bindingId === 'side') {
        bindOverlay = `<div class="absolute inset-y-3 ${isRtl?'right-1':'left-1'} flex flex-col justify-between"><span class="w-1 h-3 bg-slate-600 rounded"></span><span class="w-1 h-3 bg-slate-600 rounded"></span></div>`;
      } else if (P.bindingId === 'thermal') {
        bindOverlay = `<div class="absolute -inset-1 rounded-lg border-2 border-sky-400/70 bg-sky-200/15 pointer-events-none"></div>`;
      }
      const gridCls = P.slides === 4 ? 'grid-cols-2 grid-rows-2' : (P.slides === 2 ? 'grid-cols-1 grid-rows-2' : 'grid-cols-1');
      document.getElementById('live-visual-sheet').innerHTML = `
        <div class="relative ${sheetW} bg-white rounded-md shadow-md border ${P.addFrame?'border-2 border-brand-900':'border-slate-300'} p-2.5 flex items-stretch ${bwCls}">
          ${bindOverlay}
          <div class="grid ${gridCls} gap-1 w-full h-full">
            ${Array.from({length:P.slides}).map((_,idx) => `<div class="relative rounded bg-gradient-to-br from-sky-200 to-indigo-200 border border-sky-300/60 flex items-center justify-center text-[8px] font-black text-brand-900">${isRtl?'عربي':'ENG'}${P.addPageNum?`<span class="absolute bottom-0.5 text-[7px] text-brand-950 font-black">${idx+1}</span>`:''}</div>`).join('')}
          </div>
        </div>`;
      document.getElementById('live-visual-caption').textContent = `${curBind.name} • ${P.color==='bw'?'أبيض وأسود':'ملون'}${curBind.hasDir?(isRtl?' • يمين (عربي)':' • يسار (إنجليزي)'):''}`;

      const bgrid = document.getElementById('p-binding-grid');
      bgrid.innerHTML = validBindings.map(opt => {
        const ev = evalBinding(P.size, opt.id, effectiveSheets);
        const pill = ev.status==='ok' ? (ev.price===0?'<span class="text-slate-500 font-bold">مجاني</span>':`<span class="text-brand-700 font-bold">${fmt(ev.price*(1+CFG.vatRate))} ر.س</span>`) : `<span class="text-amber-700 font-bold">${ev.label}</span>`;
        return `<button type="button" data-bid="${opt.id}" class="pbind-btn ${P.bindingId===opt.id?'opt-active':'border-slate-200'} rounded-xl border p-2 text-right text-[11px] flex flex-col justify-between"><div class="font-extrabold text-brand-900">${opt.name}</div><div>${pill}</div></button>`;
      }).join('');
      bgrid.querySelectorAll('.pbind-btn').forEach(b => b.addEventListener('click', () => { P.bindingId = b.dataset.bid; renderPrintTab(); }));

      const liveBox = document.getElementById('p-live-box');
      if (!P.fileLoaded) { liveBox.innerHTML = `<div class="text-center text-xs text-slate-500 py-2 font-bold">ارفع ملف PDF من الأعلى لظهور خيارات التغليف المناسبة والسعر.</div>`; return; }

      const ev = evalBinding(P.size, P.bindingId, sheets);
      const printPerCopyPre = CFG.printing[P.size][P.color] * faces;
      const bindPerCopyPre = ev.status==='ok' ? ev.price : 0;
      const addPre = (P.addPageNum?CFG.addons.pageNumPrice:0) + (P.addFrame?CFG.addons.framePrice:0) + (P.addSecret?CFG.addons.secretPrice:0);
      const perCopyPre = printPerCopyPre + bindPerCopyPre;
      const totPre = (perCopyPre * P.copies) + addPre;
      const perCopyInc = perCopyPre * (1 + CFG.vatRate);
      const totInc = totPre * (1 + CFG.vatRate);

      liveBox.innerHTML = `
        <div class="flex flex-wrap justify-between items-center gap-2 text-xs">
          <div class="space-y-1 text-slate-600">
            <div>الطباعة (شامل 15%): <strong>${fmt(printPerCopyPre * P.copies * (1+CFG.vatRate))} ر.س</strong> • ${curBind.name}: <strong>${ev.status==='manual'?'يتطلب عرض سعر':fmt(bindPerCopyPre * P.copies * (1+CFG.vatRate))+' ر.س'}</strong>${addPre>0?` • إضافات: <strong>${fmt(addPre * (1+CFG.vatRate))} ر.س</strong>`:''}</div>
            ${P.copies > 1 ? `<div class="inline-flex items-center gap-1.5 rounded-lg bg-sky-100 text-brand-900 px-2.5 py-1 font-extrabold">سعر النسخة الواحدة (شامل 15%): <span>${fmt(perCopyInc)} ر.س</span> × <span>${P.copies} نسخة</span></div>` : ''}
          </div>
          <div class="text-left">
            <div class="text-[10px] text-slate-500">الإجمالي ${P.copies>1?`لـ ${P.copies} نسخة `:''}(شامل 15%)</div>
            <div class="text-xl font-black text-brand-900">${fmt(totInc)} ر.س</div>
          </div>
        </div>
        <div class="flex gap-2">
          ${P.editingCartId ? `<button id="cancel-edit-print-btn" type="button" class="rounded-xl bg-slate-200 px-4 py-3 text-xs font-extrabold text-slate-700">إلغاء التعديل</button>` : ''}
          ${ev.status==='manual'
            ? `<button id="quote-print-btn" type="button" class="flex-1 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-3 text-xs sm:text-sm">💼 عدد الأوراق يتجاوز حد التغليف الآلي — اطلب عرض سعر لهذا الملف ←</button><button id="add-print-btn" type="button" class="hidden"></button>`
            : `<button id="add-print-btn" type="button" ${P.uploading?'disabled':''} class="flex-1 rounded-xl ${P.uploading?'bg-slate-400 cursor-wait':(P.editingCartId?'bg-emerald-600 hover:bg-emerald-700':'bg-brand-900 hover:bg-brand-800')} text-white font-black py-3 text-xs sm:text-sm">${P.uploading ? '⏳ جاري رفع الملف...' : (P.editingCartId ? '✓ حفظ التعديلات في السلة' : '+ أضف الملف إلى السلة')}</button>`
          }
        </div>`;

      const qPrintBtn = document.getElementById('quote-print-btn');
      if (qPrintBtn) qPrintBtn.addEventListener('click', () => {
        const qtTitle = document.getElementById('qt-title');
        const qtDet = document.getElementById('qt-details');
        const qtQty = document.getElementById('qt-qty');
        if (qtTitle) qtTitle.value = `طلب تغليف ${curBind.name} لملف: ${P.fileName} (${P.pages} صفحة)`;
        if (qtDet) qtDet.value = `المقاس: ${P.size} | اللون: ${P.color==='bw'?'أبيض وأسود':'ملون'} | الأوجه: ${P.sides==='double'?'وش وضهر':'وش واحد'} | عدد الأوراق: ${sheets} ورقة | التغليف المطلوب: ${curBind.name}`;
        if (qtQty) qtQty.value = P.copies;
        if (P.pdfR2Key) state.quotePdfKey = P.pdfR2Key;
        switchStoreTab('quote');
        showToast('تم تجهيز تفاصيل الملف في نموذج عرض السعر');
      });
      const cancelEditBtn = document.getElementById('cancel-edit-print-btn');
      if (cancelEditBtn) cancelEditBtn.addEventListener('click', () => resetPrintOptions('ارفع ملف PDF لعدّ صفحاته تلقائياً'));

      document.getElementById('add-print-btn')?.addEventListener('click', () => {
        const addedName = P.fileName;
        const dirTxt = curBind.hasDir ? (P.bindDir==='rtl'?'عربي يمين':'إنجليزي يسار') : '';
        const extraTags = [P.addPageNum?'ترقيم':'', P.addFrame?'إطار':'', P.addSecret?'سري 🔒':''].filter(Boolean).join(' + ');
        const itemObj = {
          id: P.editingCartId || ('p-' + Date.now()),
          itemType: 'print',
          title: `طباعة ${P.size} ${P.color==='bw'?'أبيض وأسود':'ملون'} (${P.sides==='double'?'وش وضهر':'وش واحد'})`,
          meta: `${P.pages} ص (${sheets} ورقة) × ${P.copies} نسخة | ${curBind.name}${dirTxt?' ('+dirTxt+')':''}${extraTags?' | '+extraTags:''}`,
          fileName: addedName,
          pdfR2Key: P.pdfR2Key || null,
          pages: P.pages,
          bindDir: P.bindDir,
          isConfidential: P.addSecret,
          copiesCount: P.copies,
          perCopyPreVat: perCopyPre,
          unitPreVat: totPre,
          qty: 1,
          printConfig: {
            fileName: P.fileName, pdfR2Key: P.pdfR2Key, pages: P.pages, blankPages: P.blankPages,
            orient: P.orient, color: P.color, sides: P.sides, size: P.size, slides: P.slides,
            copies: P.copies, bindingId: P.bindingId, bindDir: P.bindDir,
            addPageNum: P.addPageNum, addFrame: P.addFrame, addSecret: P.addSecret
          }
        };
        if (P.editingCartId) {
          const idx = state.cart.findIndex(x => x.id === P.editingCartId);
          if (idx >= 0) state.cart[idx] = itemObj;
          saveCart(); renderCart();
          resetPrintOptions('✓ تم حفظ التعديل — جاهز لرفع ملف PDF آخر');
          showToast(`✓ تم تحديث خيارات الملف (${addedName}) في السلة`);
        } else {
          addCart(itemObj, 'print', addedName);
          resetPrintOptions('جاهز لرفع ملف PDF آخر');
        }
      });
    }

    // =========================================================================
    // Studio (FOCUS-SAFE: Updates ONLY Preview & Price — Never Re-Renders Inputs!)
    // =========================================================================
    function updateStudioPreviewOnly() {
      const S = state.studio;
      const th = STUDIO_THEMES.find(t => t.id === S.theme) || STUDIO_THEMES[0];
      const nb = CFG.studio.notebooks.find(x => x.id === S.nbId) || CFG.studio.notebooks[1];
      const unitPre = S.mode === 'stickers' ? CFG.studio.stickerSheetPrice : (CFG.studio.coverPrice + nb.price);
      document.getElementById('st-price-display').textContent = `${fmt(unitPre * S.qty * (1 + CFG.vatRate))} ر.س`;

      const nmTxt = (S.studentName || 'اسم الطالب').trim();
      const grTxt = (S.grade || 'رابع ابتدائي').trim();
      const scTxt = (S.school || 'مدارس الرواد').trim();
      const nmSize = nmTxt.length > 20 ? 'text-[9px]' : nmTxt.length > 13 ? 'text-[10px]' : 'text-[11px]';
      const scSize = scTxt.length > 20 ? 'text-[8px]' : 'text-[9px]';
      const box = document.getElementById('studio-preview-box');
      if (S.src === 'custom') {
        box.innerHTML = S.mode === 'stickers'
          ? `<div class="w-full rounded-xl border bg-white p-3 space-y-2"><div class="text-[10px] font-bold text-slate-500 text-center">معاينة تصميمك (24 ستيكر 6×3 سم)</div><div class="grid grid-cols-2 gap-2">${Array.from({length:4}).map(()=>`<div class="h-14 rounded-lg border overflow-hidden bg-slate-100 flex items-center justify-center">${S.customDesignUrl?`<img src="${S.customDesignUrl}" class="w-full h-full object-cover"/>`:'<span class="text-[10px] text-slate-400">ارفع التصميم</span>'}</div>`).join('')}</div></div>`
          : `<div class="w-40 h-52 rounded-xl border-2 border-brand-900 overflow-hidden bg-slate-100 flex items-center justify-center shadow-lg relative">${S.customDesignUrl?`<img src="${S.customDesignUrl}" class="w-full h-full object-cover"/>`:'<span class="text-xs text-slate-400 p-3 text-center">ارفع صورة الغلاف الجاهز</span>'}<span class="absolute bottom-1 inset-x-1 bg-black/60 text-white text-[9px] text-center rounded py-0.5 font-bold">${nb.name}</span></div>`;
        return;
      }

      if (S.mode === 'stickers') {
        box.innerHTML = `
          <div class="w-full rounded-xl border bg-white p-3 space-y-2">
            <div class="text-[10px] font-bold text-slate-500 text-center">معاينة استيكرات الكتب (24 ستيكر 6×3 سم — قوالب فنية مرتّبة)</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${Array.from({length:4}).map(() => `
                <div class="rounded-xl p-2.5 shadow-md flex items-center gap-2.5 border border-white/20 relative overflow-hidden" style="background:${th.bg};color:#fff">
                  <div class="w-12 h-12 rounded-full shrink-0 border-2 border-white overflow-hidden bg-white/15 flex items-center justify-center shadow-inner">
                    ${S.photoUrl ? `<img src="${S.photoUrl}" class="w-full h-full object-cover" alt=""/>` : th.svg}
                  </div>
                  <div class="flex-1 min-w-0 text-right space-y-0.5">
                    <div class="text-[11px] font-black leading-tight break-words">${S.studentName||'اسم الطالب (حد أقصى 3 كلمات)'}</div>
                    <div class="text-[10px] opacity-95 leading-tight break-words">${S.grade||'الصف'}</div>
                    <div class="text-[9px] font-bold bg-black/25 rounded-md px-1.5 py-0.5 inline-block max-w-full leading-tight break-words">${S.school||'المدرسة'}</div>
                  </div>
                </div>`).join('')}
            </div>
          </div>`;
      } else {
        box.innerHTML = `
          <div class="flex items-center justify-center gap-3">
            <div class="w-40 h-52 rounded-2xl p-3 text-center shadow-xl flex flex-col justify-between border-2 border-white/30 relative overflow-hidden" style="background:${th.bg};color:#fff">
              <div class="text-[9px] font-extrabold bg-black/25 rounded-full py-0.5 px-2 leading-tight break-words">${S.school}</div>
              <div class="space-y-1.5">
                <div class="w-16 h-16 mx-auto rounded-full border-2 border-white overflow-hidden bg-white/15 flex items-center justify-center shadow">${S.photoUrl?`<img src="${S.photoUrl}" class="w-full h-full object-cover"/>`:th.svg}</div>
                <div class="text-sm font-black">${S.subject}</div>
                <div class="text-[10px] bg-white text-slate-900 rounded-lg py-0.5 px-2 font-black leading-tight break-words shadow-sm">${S.studentName}</div>
              </div>
              <div class="text-[8px] opacity-90 font-bold">${nb.name} • تغليف حراري</div>
            </div>
            <div class="w-28 h-52 rounded-2xl p-3 text-center shadow flex flex-col justify-between opacity-90" style="background:${th.bg};color:#fff">
              <div class="text-[8px]">غلاف خلفي</div><div class="mx-auto">${th.svg}</div><div class="text-[8px]">markazyousef.sa</div>
            </div>
          </div>`;
      }
    }

    function renderStudioControls() {
      const S = state.studio;
      document.querySelectorAll('.stmode-btn').forEach(b => b.classList.toggle('opt-active', b.dataset.stmode === S.mode));
      document.querySelectorAll('.stsrc-btn').forEach(b => {
        const a = b.dataset.stsrc === S.src;
        b.className = `stsrc-btn rounded-lg py-2 text-xs font-extrabold transition ${a ? 'bg-white text-brand-900 shadow-sm' : 'text-slate-600'}`;
      });
      document.getElementById('st-template-controls').classList.toggle('hidden', S.src !== 'template');
      document.getElementById('st-custom-controls').classList.toggle('hidden', S.src !== 'custom');
      document.getElementById('st-notebook-wrap').classList.toggle('hidden', S.mode !== 'cover');
      document.getElementById('st-extra-lbl').textContent = S.mode === 'stickers' ? 'المدرسة' : 'اسم المادة';
      document.getElementById('st-extra-inp').value = S.mode === 'stickers' ? S.school : S.subject;
      document.getElementById('st-photo-lbl').textContent = S.photoUrl ? '✓ تغيير الصورة' : '+ أضف صورة';
      document.getElementById('st-rm-photo').classList.toggle('hidden', !S.photoUrl);

      document.getElementById('st-themes-grid').innerHTML = STUDIO_THEMES.map(t => `<button type="button" data-th="${t.id}" class="st-th-b ${S.theme===t.id?'opt-active':'border-slate-200'} rounded-lg border p-1.5 text-[11px] font-extrabold flex justify-between"><span>${t.name}</span><span class="text-[9px] text-slate-400">${t.cat}</span></button>`).join('');
      document.querySelectorAll('.st-th-b').forEach(b => b.addEventListener('click', () => { S.theme=b.dataset.th; renderStudioControls(); }));

      document.getElementById('st-notebooks-grid').innerHTML = CFG.studio.notebooks.map(n => `<button type="button" data-nb="${n.id}" class="st-nb-b ${S.nbId===n.id?'opt-active':'bg-white border-slate-200'} rounded-lg border p-2 text-right"><div class="font-extrabold text-[11px]">${n.name}</div><div class="text-[10px] text-brand-700 font-bold">الإجمالي ${fmt((CFG.studio.coverPrice+n.price)*(1+CFG.vatRate))} ر.س شامل الضريبة</div></button>`).join('');
      document.querySelectorAll('.st-nb-b').forEach(b => b.addEventListener('click', () => { S.nbId=b.dataset.nb; renderStudioControls(); }));

      updateStudioPreviewOnly();
    }

    // =========================================================================
    // Large Format (Focus-Safe Wide + Roll-Up/Foam 3D Mockup!)
    // =========================================================================
    function updateLargeCalculations() {
      const L = state.large;
      document.getElementById('large-file-name').textContent = L.fileLoaded ? `✓ ${L.fileName}` : 'ارفع ملف التصميم (PDF أو صورة) للمعاينة التلقائية';
      document.getElementById('lp-pages-locked').value = L.planPages;

      // Plans price
      const pPre = L.fileLoaded ? (CFG.plans[L.planSize][L.planColor] * L.planPages * L.planCopies) : 0;
      document.getElementById('lp-price-box').innerHTML = L.fileLoaded
        ? `<span>الإجمالي شامل 15% (${L.planSize} ${L.planColor==='bw'?'أسود':'ملون'}): <strong class="text-lg text-brand-900">${fmt(pPre*(1+CFG.vatRate))} ر.س</strong></span><button id="add-lp-btn" type="button" class="rounded-xl bg-brand-900 text-white px-4 py-2 font-extrabold">+ أضف للسلة</button>`
        : `<span class="text-slate-500 font-bold">ارفع ملف PDF للمخطط لعدّ اللوحات وحساب السعر تلقائياً</span>`;
      const alb = document.getElementById('add-lp-btn');
      if (alb) alb.addEventListener('click', () => {
        if (!L.fileLoaded) { showToast('ارفع ملف PDF أولاً'); return; }
        const fn = L.fileName;
        addCart({ id:'pl-'+Date.now(), itemType:'plan', planConfig:{size:L.planSize,color:L.planColor,pages:L.planPages,copies:L.planCopies}, pdfR2Key:L.pdfR2Key||null, title:`مخطط ${L.planSize} (${L.planColor==='bw'?'أبيض وأسود':'ملون'})`, meta:`${L.planPages} لوحة × ${L.planCopies}`, fileName:fn, unitPreVat:pPre }, 'large', fn);
        L.fileLoaded=false; L.fileName=''; L.planPages=0; updateLargeCalculations();
      });

      // Wide (Banner / Sticker + Cutting 50 SAR/m2)
      document.getElementById('sticker-cut-wrap').classList.toggle('hidden', L.wideKind !== 'sticker');
      document.getElementById('sticker-cut-wrap').classList.toggle('flex', L.wideKind === 'sticker');
      const wM = (L.wideW || 100) / 100, hM = (L.wideH || 100) / 100;
      const minD = Math.min(wM, hM), maxD = Math.max(wM, hM);
      const isLinear = minD <= 1;
      const area = isLinear ? Math.max(1, maxD) : Math.max(1, wM * hM);
      const rateSqm = (L.wideKind === 'sticker' && L.stickerCut) ? (CFG.widePerSqm + CFG.stickerCutPerSqm) : CFG.widePerSqm;
      const wPre = area * rateSqm * L.wideQty;
      document.getElementById('lw-price-box').innerHTML = `
        <div class="space-y-1">
          <div>${isLinear ? 'الطول المحسوب (عرض الرول 1م):' : 'المساحة المحسوبة:'} <strong>${area.toFixed(2)} ${isLinear?'متر طولي':'م²'}</strong> • السعر: <strong>${rateSqm} ر.س/م</strong> • شامل 15%: <strong class="text-lg text-brand-900">${fmt(wPre*(1+CFG.vatRate))} ر.س</strong></div>
          <div class="text-[10px] text-slate-500">💡 لأن عرض الرول 1 متر، يُحسب أي مقاس بعرض ≤ 1م بالمتر الطولي بحد أدنى 1 متر (مثال: 50×200 سم = 2 متر طولي).</div>
        </div>
        <button id="add-lw-btn" type="button" ${!L.fileLoaded?'disabled':''} class="rounded-xl ${!L.fileLoaded?'bg-slate-300 text-slate-500 cursor-not-allowed':'bg-brand-900 text-white'} px-4 py-2 font-extrabold">${!L.fileLoaded?'ارفع ملف PDF أولاً':'+ أضف للسلة'}</button>`;
      document.getElementById('add-lw-btn')?.addEventListener('click', () => {
        if (!L.fileLoaded) { showToast('ارفع ملف PDF للتصميم أولاً'); return; }
        const lbl = L.wideKind === 'banner' ? 'بنر' : (L.stickerCut ? 'استيكر مع قص' : 'استيكر');
        addCart({ id:'wd-'+Date.now(), itemType:'wide', wideConfig:{kind:L.wideKind,withCutting:L.stickerCut,widthCm:L.wideW,heightCm:L.wideH,qty:L.wideQty}, pdfR2Key:L.pdfR2Key||null, title:`${lbl} (${L.wideW}×${L.wideH} سم)`, meta:`${area.toFixed(2)} ${isLinear?'متر طولي':'م²'} × ${L.wideQty} قطعة`, fileName:L.fileName, unitPreVat:wPre }, 'large', lbl);
      });

      // Boards (Roll-Up & Foam Board 3D Mockup Preview!)
      const bItem = CFG.boards.find(x => x.id === L.boardId) || CFG.boards[0];
      const bPre = bItem.price * L.boardQty;
      document.getElementById('boards-opts-grid').innerHTML = CFG.boards.map(b => `<button type="button" data-bi="${b.id}" class="lbi-b ${L.boardId===b.id?'opt-active':'border-slate-200'} w-full rounded-xl border p-3 text-right flex justify-between font-bold"><span>${b.name}</span><span class="text-brand-700">${fmt(b.price*(1+CFG.vatRate))} ر.س شامل الضريبة</span></button>`).join('');
      document.querySelectorAll('.lbi-b').forEach(b => b.addEventListener('click', () => { L.boardId=b.dataset.bi; updateLargeCalculations(); }));
      document.getElementById('add-lb-btn').textContent = `+ أضف (${fmt(bPre*(1+CFG.vatRate))} ر.س)`;

      const bImg = L.boardImgUrl || null;
      const isLand = L.boardOrient === 'landscape';
      const foamCls = isLand ? 'w-52 h-36' : 'w-36 h-52';
      document.getElementById('boards-mockup-box').innerHTML = bItem.type === 'rollup'
        ? `<div class="text-[11px] font-extrabold text-brand-900">معاينة الرول أب (85×200 سم)</div>
           <div class="flex flex-col items-center">
             <div class="w-28 h-52 bg-white rounded-t-sm border-2 border-slate-700 flex flex-col justify-center items-center shadow-lg overflow-hidden">
               ${bImg ? `<img src="${bImg}" alt="معاينة التصميم" class="w-full h-full object-contain bg-white"/>` : `<div class="p-2 text-center text-[10px] font-bold text-slate-400">ارفع ملف التصميم من الأعلى لتظهر المعاينة تلقائياً</div>`}
             </div>
             <div class="w-32 h-3 bg-slate-400 rounded-b-md border border-slate-600 shadow"></div>
             <div class="flex justify-between w-24"><span class="w-2 h-1.5 bg-slate-600"></span><span class="w-2 h-1.5 bg-slate-600"></span></div>
           </div>`
        : `<div class="text-[11px] font-extrabold text-brand-900">معاينة لوحة الفلين (${bItem.name} — ${isLand?'عرضي تلقائي':'طولي تلقائي'})</div>
           <div class="${foamCls} bg-white rounded-lg border-4 border-slate-200 flex flex-col justify-center items-center shadow-[6px_6px_0px_#cbd5e1] overflow-hidden transition-all">
             ${bImg ? `<img src="${bImg}" alt="معاينة التصميم" class="w-full h-full object-contain bg-white"/>` : `<div class="p-3 text-center text-[11px] font-bold text-slate-400">ارفع ملف التصميم من الأعلى لتظهر المعاينة تلقائياً</div>`}
           </div>`;
    }

    // =========================================================================
    // Group Print Rooms (Working Create & Join!)
    // =========================================================================
    function renderGroupRooms() {
      if (!state.groupRooms.length) { document.getElementById('group-rooms-list').innerHTML = `<div class="col-span-full rounded-xl bg-white border p-4 text-center text-slate-500 font-bold">لا توجد غرف تجميع نشطة حالياً — اضغط "+ أنشئ غرفة تجميع جديدة" للبدء مع زملائك.</div>`; return; }
      document.getElementById('group-rooms-list').innerHTML = state.groupRooms.map(g => {
        const pct = Math.min(100, Math.round((g.joined / g.target) * 100));
        return `
          <div class="rounded-xl bg-white border border-sky-200 p-3.5 space-y-2">
            <div class="font-black text-brand-900">${g.title}</div>
            <div class="flex justify-between text-[11px] font-bold"><span>المشاركون: ${g.joined} / ${g.target} طالب</span><span class="text-emerald-700">${g.price} ر.س (خصم 15%)</span></div>
            <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-sky-500" style="width:${pct}%"></div></div>
            <button type="button" data-gid="${g.id}" class="join-grp-b w-full rounded-lg bg-sky-600 hover:bg-sky-700 text-white py-1.5 font-extrabold">انضم للغرفة وأضف نسختك للسلة</button>
          </div>`;
      }).join('');
      document.querySelectorAll('.join-grp-b').forEach(b => b.addEventListener('click', () => {
        const g = state.groupRooms.find(x => x.id === b.dataset.gid);
        g.joined++; renderGroupRooms();
        addCart({ id:'gp-'+Date.now(), itemType:'group_pack', dedupeKey:'gp_'+g.id, title:`${g.title} (تجميع جماعي)`, meta:`رقم الغرفة: ${g.id} • تسليم موحّد`, fileName:`${g.id}.pdf`, unitPreVat:g.price }, 'packages', g.title);
      }));
    }

    // =========================================================================
    // Universal Cart + Post-Add Multi-Item Modal
    // =========================================================================
    function addCart(item, sourceTab, label) {
      if (item.dedupeKey && state.cart.some(c => c.dedupeKey === item.dedupeKey)) { showToast('هذا البند موجود بالفعل في السلة — عدّل الكمية من السلة'); return; }
      state.cart.push({ ...item, qty: item.qty || 1 });
      renderCart(); renderCurriculaTab(); renderNotesTab();
      state.lastAddContext = sourceTab || 'print';
      document.getElementById('after-add-desc').textContent = `تمت إضافة «${label || item.title}» إلى السلة (إجمالي البنود: ${state.cart.length}). يمكنك إضافة ملف PDF آخر، منهج، مذكرة، أو استيكر في نفس الطلب!`;
      openM('modal-after-add');
    }

    function saveCart() {
      try { localStorage.setItem('my_store_cart_v6', JSON.stringify(state.cart)); } catch(e) {}
    }

    function renderCart() {
      saveCart();
      const cnt = state.cart.reduce((s,i)=>s+i.qty, 0);
      document.getElementById('header-cart-badge').textContent = cnt;
      document.getElementById('cart-badge-side').textContent = cnt;
      const sub = state.cart.reduce((s,i)=>s+i.unitPreVat*i.qty, 0);
      const rem = Math.max(0, CFG.freeShipBuraydahThreshold - sub);
      document.getElementById('free-ship-bar').textContent = rem > 0 ? `🚚 أضف ${fmt(rem)} ر.س للتوصيل المجاني داخل بريدة (من ${CFG.freeShipBuraydahThreshold} ر.س قبل الضريبة، عدا اللوحات الكبيرة)` : `🎉 طلبك مؤهل للتوصيل المجاني داخل بريدة!`;

      const list=document.getElementById('cart-list'), box=document.getElementById('cart-summary-box'), wrap=document.getElementById('cart-cta-wrap'), clr=document.getElementById('cart-clear-btn');
      if (state.cart.length === 0) { box.classList.add('hidden'); wrap.classList.add('hidden'); clr.classList.add('hidden'); list.innerHTML = `<div class="text-center py-8 text-xs text-slate-500">السلة فارغة حالياً.</div>`; return; }
      box.classList.remove('hidden'); wrap.classList.remove('hidden'); clr.classList.remove('hidden');
      list.innerHTML = state.cart.map(it => `
        <div class="rounded-xl border p-2.5 bg-white space-y-1.5">
          <div class="flex justify-between gap-1 text-xs font-extrabold"><span>${it.title}</span><button type="button" data-rm="${it.id}" class="rm-c text-slate-400 hover:text-rose-600">✕</button></div>
          ${it.fileName ? `<div class="text-[11px] font-extrabold text-brand-700 truncate" title="${it.fileName}">📎 ${it.fileName}</div>` : ''}
          <div class="text-[10px] text-slate-500">${it.meta}</div>
          ${it.copiesCount > 1 && it.perCopyPreVat ? `<div class="text-[10px] font-bold text-sky-800">النسخة: ${fmt(it.perCopyPreVat*(1+CFG.vatRate))} ر.س × ${it.copiesCount}</div>` : ''}
          <div class="flex justify-between items-center pt-1 gap-1">
            <div class="flex items-center gap-1.5">
              ${it.printConfig ? `<button type="button" data-editp="${it.id}" class="ep-b rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-200 text-brand-900 px-2 py-0.5 text-[10px] font-extrabold">تعديل الخيارات ✏️</button>` : `<div class="inline-flex border rounded-lg bg-slate-50 text-xs"><button type="button" data-qid="${it.id}" data-qd="-1" class="cq-b px-2 font-black">−</button><span class="px-2 font-bold">${it.qty}</span><button type="button" data-qid="${it.id}" data-qd="1" class="cq-b px-2 font-black">+</button></div>`}
            </div>
            <span class="text-xs font-black">${fmt(it.unitPreVat*it.qty*(1+CFG.vatRate))} ر.س</span>
          </div>
        </div>`).join('');
      list.querySelectorAll('.rm-c').forEach(b => b.addEventListener('click', () => { state.cart=state.cart.filter(x=>x.id!==b.dataset.rm); renderCart(); renderCurriculaTab(); renderNotesTab(); }));
      list.querySelectorAll('.cq-b').forEach(b => b.addEventListener('click', () => { const it=state.cart.find(x=>x.id===b.dataset.qid); if(it){ it.qty+=parseInt(b.dataset.qd,10); if(it.qty<=0) state.cart=state.cart.filter(x=>x.id!==it.id); renderCart(); renderCurriculaTab(); renderNotesTab(); } }));
      list.querySelectorAll('.ep-b').forEach(b => b.addEventListener('click', () => {
        const it = state.cart.find(x => x.id === b.dataset.editp);
        if (!it || !it.printConfig) return;
        Object.assign(state.print, it.printConfig, { fileLoaded: true, editingCartId: it.id });
        document.getElementById('p-file-title').textContent = `✏️ تعديل: ${it.printConfig.fileName}`;
        switchStoreTab('print');
        renderPrintTab();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        showToast('عدّل الخيارات واضغط "حفظ التعديلات في السلة" بدون إعادة رفع الملف');
      }));
      const eff = Math.max(CFG.minOrderPreVat, sub);
      box.innerHTML = `<div class="flex justify-between"><span>قبل الضريبة:</span><strong>${fmt(eff)} ر.س</strong></div><div class="flex justify-between font-black text-brand-900 text-sm border-t pt-1.5"><span>الإجمالي (شامل 15%)</span><span class="text-emerald-700">${fmt(eff*(1+CFG.vatRate))} ر.س</span></div>`;
    }

    // =========================================================================
    // Curricula, Notes, Role Portal, Account Modal (Pay-Per-Order Company + Verified Roles!)
    // =========================================================================
    function renderCurriculaTab() {
      if (typeof renderCurriculaV7 === 'function') { renderCurriculaV7(); }
    }
    function renderNotesTab() {
      const q = (document.getElementById('notes-search').value||'').trim().toLowerCase();
      document.getElementById('notes-catalog-grid').innerHTML = state.notes.filter(n => !q || n.title.toLowerCase().includes(q)).map(n => {
        const dk = `nt_${n.id}`; const inC = state.cart.find(c => c.dedupeKey === dk);
        return `<div class="rounded-xl border ${inC?'border-emerald-400 bg-emerald-50/30':'border-slate-200'} p-3 flex gap-3 items-start">${renderThumb(n)}<div class="flex-1 min-w-0"><span class="text-[10px] font-bold text-brand-700 bg-sky-50 px-1.5 rounded">${n.cat}</span><div class="text-xs font-black mt-0.5">${n.title}</div><div class="flex justify-between mt-2"><span class="text-xs font-black">${fmt(n.price*(1+CFG.vatRate))} ر.س</span><button type="button" data-nt="${n.id}" class="add-nt-btn rounded-lg ${inC?'bg-emerald-600':'bg-brand-900'} text-white px-2.5 py-1 text-[11px] font-bold">${inC?'في السلة ✓':'+ أضف'}</button></div></div></div>`;
      }).join('');
      document.querySelectorAll('.add-nt-btn').forEach(b => b.addEventListener('click', () => { const n=state.notes.find(x=>x.id===b.dataset.nt); addCart({ id:'nt-'+Date.now(), itemType:'note', noteId:n.id, dedupeKey:`nt_${n.id}`, title:n.title, meta:`مذكرة جاهزة`, imgUrl:n.imgUrl, fileName:`${n.title}.pdf`, unitPreVat:n.price }, 'notes', n.title); }));
    }

    function renderRolePortal() {
      const C = state.customer; const tabBtn = document.getElementById('nav-tab-roleportal'); const panel = document.getElementById('spanel-roleportal');
      if (!C.loggedIn || C.role === 'student') { tabBtn.classList.add('hidden'); return; }
      tabBtn.classList.remove('hidden');
      if (!C.verified) {
        tabBtn.textContent = 'حسابك (قيد التوثيق ⏳)';
        panel.innerHTML = `<div class="rounded-2xl bg-amber-50 border border-amber-300 p-6 text-center space-y-2"><div class="text-2xl">🛡️</div><h3 class="text-base font-black text-amber-950">حسابك بانتظار توثيق الإدارة لمنع انتحال الصفة</h3><p class="text-xs text-amber-800">لضمان عدم تسجيل الطلاب كمعلمين أو مناديب، يراجع المدير/نائب المدير بياناتك من «مركز توثيق الحسابات» في لوحة الإدارة ويفعّله لك فوراً.</p></div>`;
        return;
      }
      if (C.role === 'teacher') {
        tabBtn.textContent = 'بوابتي كمعلم 📚';
        panel.innerHTML = `
          <div class="border-b pb-3"><h2 class="text-lg font-black text-brand-900">بوابة المعلم الموثّق — ${C.name}</h2><p class="text-xs text-slate-500">رابط صفحتك لطلابك: <strong dir="ltr">markazyousef.sa/t/${C.phone.slice(-4)}</strong></p></div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${state.teacherNotes.map(n=>`<div class="rounded-xl border p-3 flex justify-between items-center text-xs"><div><div class="font-black">${n.title}</div><div class="text-slate-500">${fmt(n.price*1.15)} ر.س</div></div><button type="button" data-tn="${n.id}" class="buy-tn-b rounded-lg bg-brand-900 text-white px-3 py-1.5 font-bold">اطلب</button></div>`).join('')}</div>`;
        panel.querySelectorAll('.buy-tn-b').forEach(b=>b.addEventListener('click',()=>{ const n=state.teacherNotes.find(x=>x.id===b.dataset.tn); addCart({id:'tn-'+Date.now(),itemType:'teacher_note',dedupeKey:'tn_'+n.id,title:n.title,meta:'صفحة المعلم',fileName:`${n.title}.pdf`,unitPreVat:n.price},'roleportal',n.title); }));
      } else if (C.role === 'rep') {
        tabBtn.textContent = 'لوحة المندوب 💼';
        panel.innerHTML = `<div class="border-b pb-3"><h2 class="text-lg font-black text-brand-900">لوحة مندوب المبيعات الموثّق — ${C.name}</h2><p class="text-xs text-emerald-700 font-bold">عمولة ثابتة ${CFG.repCommissionPct}% على كل طلب مكتمل • أرباحك الحالية: ${fmt(C.repEarned)} ر.س • فواتير B2B متغيرة لكل طلب</p></div>`;
      } else if (C.role === 'company') {
        tabBtn.textContent = 'حساب الشركة 🏢';
        panel.innerHTML = `<div class="border-b pb-3"><h2 class="text-lg font-black text-brand-900">بوابة الشركة — ${C.b2bInfo.org || C.name}</h2><p class="text-xs text-slate-600">النظام المختار: <strong>${C.companyMode==='per_order'?'طلب بطلبه بدون باقة (فاتورة ضريبية B2B تلقائية لكل طلب)':'تعاقد VIP برصيد مسبق'}</strong> • الرقم الضريبي المحفوظ: <strong>${C.b2bInfo.vatNo}</strong></p></div>`;
      }
    }

    function openAccountModal() {
      let regRole = 'student', compMode = 'per_order';
      function renderAcc() {
        const C = state.customer; const body = document.getElementById('account-modal-body');
        if (C.loggedIn) {
          body.innerHTML = `
            <div class="rounded-xl bg-slate-50 border p-4 space-y-1.5">
              <div><strong>الاسم:</strong> ${C.name} (${C.phone})</div>
              <div><strong>نوع الحساب:</strong> ${C.role} ${C.verified?'(موثّق ✓)':'(بانتظار التوثيق ⏳)'}</div>
              <div><strong>رصيد المحفظة:</strong> <span class="text-emerald-700 font-black">${fmt(C.wallet)} ر.س</span></div>
            </div>
            <button id="logout-cust-btn" type="button" class="w-full rounded-xl bg-rose-50 text-rose-700 font-bold py-2.5">تسجيل الخروج / تجربة حساب آخر</button>`;
          document.getElementById('logout-cust-btn')?.addEventListener('click', () => { C.loggedIn=false; C.role='student'; C.verified=true; renderAccountUI(); renderRolePortal(); renderAcc(); });
          return;
        }
        body.innerHTML = `
          <div class="font-extrabold text-brand-900">اختر نوع حسابك (يُمنع انتحال صفة المعلم أو المندوب عبر توثيق الإدارة):</div>
          <div class="grid grid-cols-2 gap-2">
            <button type="button" data-rr="student" class="rr-b ${regRole==='student'?'opt-active':'border-slate-200'} rounded-xl border p-2.5 text-right"><div class="font-black">طالب / فرد</div><div class="text-[10px] text-slate-500">تسجيل سريع برقم الجوال</div></button>
            <button type="button" data-rr="company" class="rr-b ${regRole==='company'?'opt-active':'border-slate-200'} rounded-xl border p-2.5 text-right"><div class="font-black">شركة / مدرسة</div><div class="text-[10px] text-slate-500">طلب بطلبه (بدون باقة) أو VIP</div></button>
            <button type="button" data-rr="teacher" class="rr-b ${regRole==='teacher'?'opt-active':'border-slate-200'} rounded-xl border p-2.5 text-right"><div class="font-black">معلم / أستاذ</div><div class="text-[10px] text-amber-700">يتطلب توثيق الإدارة أولاً</div></button>
            <button type="button" data-rr="rep" class="rr-b ${regRole==='rep'?'opt-active':'border-slate-200'} rounded-xl border p-2.5 text-right"><div class="font-black">مندوب مبيعات</div><div class="text-[10px] text-amber-700">يتطلب توثيق الهوية (${CFG.repCommissionPct}%)</div></button>
          </div>
          <div class="space-y-2">
            <input id="reg-name" type="text" value="${regRole==='company'?'مؤسسة الإبداع':'سلطان'}" class="w-full rounded-xl border p-2.5 font-bold" placeholder="الاسم" />
            <input id="reg-phone" type="tel" value="0554443322" class="w-full rounded-xl border p-2.5 font-bold" placeholder="رقم الجوال" />
            ${regRole==='company' ? `
              <div class="grid grid-cols-2 gap-2">
                <button type="button" data-cm="per_order" class="cm-b ${compMode==='per_order'?'opt-active':'border-slate-200'} rounded-lg border p-2 text-right font-bold">طلب بطلبه (بدون باقة + فاتورة B2B فورية)</button>
                <button type="button" data-cm="vip" class="cm-b ${compMode==='vip'?'opt-active':'border-slate-200'} rounded-lg border p-2 text-right font-bold">تعاقد VIP برصيد مسبق</button>
              </div>
              <input id="reg-vat" type="text" value="300554433200003" placeholder="الرقم الضريبي (15 رقم)" class="w-full rounded-xl border p-2" />
              <input id="reg-nat" type="text" value="QABW4412" placeholder="العنوان الوطني المختصر" class="w-full rounded-xl border p-2" />` : ''}
            ${(regRole==='teacher'||regRole==='rep') ? `<input id="reg-proof" type="text" value="${regRole==='teacher'?'ثانوية بريدة - رياضيات':'مندوب شركات ومكاتب هندسية'}" placeholder="إثبات الصفة (المدرسة أو جهة العمل للتحقق)" class="w-full rounded-xl border p-2" />` : ''}
          </div>
          <button id="confirm-reg-btn" type="button" class="w-full rounded-xl bg-brand-900 text-white py-3 font-black">إنشاء الحساب</button>`;
        body.querySelectorAll('.rr-b').forEach(b=>b.addEventListener('click',()=>{regRole=b.dataset.rr;renderAcc();}));
        body.querySelectorAll('.cm-b').forEach(b=>b.addEventListener('click',()=>{compMode=b.dataset.cm;renderAcc();}));
        document.getElementById('confirm-reg-btn')?.addEventListener('click', () => {
          C.loggedIn=true; C.role=regRole; C.name=document.getElementById('reg-name').value.trim(); C.phone=document.getElementById('reg-phone').value.trim();
          if (regRole==='company') {
            C.companyMode = compMode; C.b2bInfo = { org:C.name, vatNo:document.getElementById('reg-vat').value, natAddr:document.getElementById('reg-nat').value };
            C.verified = (compMode === 'per_order'); // Pay-per-order B2B activates immediately! VIP waits for Admin!
            if (compMode === 'vip') state.verifications.unshift({ id:'VER-0'+(state.verifications.length+1), type:'شركة VIP', name:C.name, phone:C.phone, details:`ضريبي: ${C.b2bInfo.vatNo}`, status:'pending' });
          } else if (regRole==='teacher' || regRole==='rep') {
            C.verified = false;
            state.verifications.unshift({ id:'VER-0'+(state.verifications.length+1), type:regRole==='teacher'?'معلم / أستاذ':'مندوب مبيعات', name:C.name, phone:C.phone, details:document.getElementById('reg-proof').value, status:'pending' });
          } else { C.verified = true; }
          renderAccountUI(); renderRolePortal();  closeM('modal-account');
          if (regRole!=='student') switchStoreTab('roleportal');
          showToast(C.verified ? `أهلاً بك يا ${C.name}!` : 'تم إرسال طلب توثيق حسابك للإدارة!');
        });
      }
      renderAcc(); openM('modal-account');
    }

    // =========================================================================
    // Checkout (Uses Editable Buraydah Districts List!)
    // =========================================================================
    function openReviewAndCheckout() {
      let step=1, mapOpen=false, coName=state.customer.name||'', coPhone=state.customer.phone||'', couponCode='', couponObj=null, fulfill='pickup', shipZone='buraydah', distIdx=0, qassimGov='عنيزة', ksaCity='الرياض', shipAddrText='', gpsKm=null, gpsPrice=null, gpsMapsUrl='', redboxMode='home', recName='', recPhone='', useWallet=state.customer.wallet>0, payMethod='bank', receiptR2Key=null, receiptFileName='', receiptUploading=false;
      let needB2B = state.customer.role==='company' || state.customer.role==='rep';

      function calcShip() {
        if (fulfill==='pickup') return { fee:0, eta:'حسب ضغط المركز', via:'استلام من الفرع' };
        const sub = state.cart.reduce((s,i)=>s+i.unitPreVat*i.qty, 0);
        if (shipZone==='buraydah') {
          if (sub >= CFG.freeShipBuraydahThreshold) return { fee:0, eta:'اليوم 2–4 ساعات', via:'مندوب المركز (مجاني!)' };
          if (gpsPrice !== null) return { fee:gpsPrice, eta:'اليوم خلال 2–4 ساعات', via:`تحديد GPS (${gpsKm} كم من الصفراء)` };
          const d = CFG.buraydahDistricts[distIdx] || CFG.buraydahDistricts[0];
          return { fee:d.price, eta:'اليوم خلال 2–4 ساعات', via:`مندوب المركز (${d.name})` };
        }
        return shipZone==='qassim'
          ? { fee:CFG.shipping.qassimRate, eta:'1–2 يوم عمل', via:`شحن محافظات القصيم (${qassimGov})` }
          : { fee:CFG.shipping.ksaRate, eta:'3–5 أيام عمل', via:`شحن لباقي المملكة (${ksaCity})` };
      }

      function renderStep() {
        const sub = state.cart.reduce((s,i)=>s+i.unitPreVat*i.qty, 0);
        const eff = Math.max(CFG.minOrderPreVat, sub);
        const coupAmt = couponObj ? eff*(couponObj.pct/100) : 0;
        const sh = calcShip();
        const taxable = Math.max(0, eff - coupAmt + sh.fee);
        const vat = taxable * CFG.vatRate;
        const grand = taxable + vat;
        const wUsed = useWallet ? Math.min(state.customer.wallet, grand) : 0;
        const rem = Math.max(0, grand - wUsed);
        const body = document.getElementById('checkout-modal-body');

        if (step === 1) {
          document.getElementById('checkout-modal-title').textContent = '1) مراجعة السلة والملفات قبل الدفع';
          body.innerHTML = `
            <div class="space-y-2">${state.cart.map((it,i)=>`
              <div class="rounded-xl border p-3 flex justify-between gap-2 bg-slate-50/70">
                <div class="min-w-0 space-y-0.5">
                  <div class="font-extrabold text-brand-900">${i+1}. ${it.title} ${it.qty>1?`(×${it.qty})`:''}</div>
                  ${it.fileName ? `<div class="text-[11px] font-black text-brand-700 break-all">📎 اسم الملف: ${it.fileName}</div>` : ''}
                  <div class="text-[11px] text-slate-600">${it.meta}</div>
                  ${it.copiesCount > 1 && it.perCopyPreVat ? `<div class="text-[10px] font-bold text-sky-800">سعر النسخة: ${fmt(it.perCopyPreVat*(1+CFG.vatRate))} ر.س × ${it.copiesCount} نسخة</div>` : ''}
                </div>
                <div class="text-left shrink-0">
                  <div class="font-black text-brand-900">${fmt(it.unitPreVat*it.qty*(1+CFG.vatRate))} ر.س</div>
                  ${it.printConfig ? `<button type="button" data-coedit="${it.id}" class="coedit-b mt-1 text-[10px] font-extrabold text-brand-700 underline">تعديل ✏️</button>` : ''}
                </div>
              </div>`).join('')}</div>
            <div class="flex gap-2"><input id="coup-inp" type="text" value="${couponCode}" placeholder="أدخل كود الخصم (إن وجد)" class="flex-1 rounded-xl border px-3 py-2 font-bold uppercase"/><button id="apply-coup-btn" type="button" class="rounded-xl bg-slate-900 text-white px-4 py-2 font-extrabold">تطبيق</button></div>
            ${couponObj?`<div class="text-emerald-700 font-bold">✓ تم تطبيق خصم ${couponObj.pct}% (-${fmt(coupAmt)} ر.س قبل الضريبة)</div>`:''}
            <button id="next-to-pay-btn" type="button" class="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3 text-sm">المتابعة للاستلام والشحن والدفع ←</button>`;
          body.querySelectorAll('.coedit-b').forEach(b=>b.addEventListener('click',()=>{
            const it = state.cart.find(x=>x.id===b.dataset.coedit); if(!it||!it.printConfig) return;
            closeM('modal-checkout');
            Object.assign(state.print, it.printConfig, { fileLoaded:true, editingCartId:it.id });
            document.getElementById('p-file-title').textContent = `✏️ تعديل: ${it.printConfig.fileName}`;
            switchStoreTab('print'); renderPrintTab();
          }));
          document.getElementById('apply-coup-btn')?.addEventListener('click',async ()=>{
            const c=document.getElementById('coup-inp').value.trim().toUpperCase();
            if(!c){ showToast('أدخل كود الخصم أولاً'); return; }
            try {
              const r = await fetch('/api/coupons/check?code=' + encodeURIComponent(c));
              const d = await r.json();
              if (r.ok && d.ok && d.coupon) { couponCode = d.coupon.code; couponObj = d.coupon; renderStep(); showToast('✓ تم تطبيق كود الخصم!'); return; }
              showToast(d.error || 'كود الخصم غير موجود أو منتهي');
            } catch(e) { showToast('تعذّر التحقق من الكود'); }
          });
          document.getElementById('next-to-pay-btn')?.addEventListener('click',()=>{step=2;renderStep();});
          return;
        }

        document.getElementById('checkout-modal-title').textContent = '2) بيانات الاستلام / الشحن والفاتورة الضريبية والدفع';
        const b2b = state.customer.b2bInfo || {};
        body.innerHTML = `
          <div class="grid grid-cols-2 gap-2">
            <div><label class="block text-[10px] font-bold text-slate-500 mb-0.5">الاسم الكامل</label><input id="co-name" type="text" value="${coName}" placeholder="اكتب اسمك" class="w-full rounded-xl border p-2 font-bold"/></div>
            <div><label class="block text-[10px] font-bold text-slate-500 mb-0.5">رقم الجوال</label><input id="co-phone" type="tel" value="${coPhone}" placeholder="05XXXXXXXX" class="w-full rounded-xl border p-2 font-bold"/></div>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <button type="button" data-f="pickup" class="cf-b ${fulfill==='pickup'?'opt-active':'border-slate-200'} rounded-xl border p-2.5 text-right font-extrabold">استلام من المركز (مجاني)</button>
            <button type="button" data-f="shipping" class="cf-b ${fulfill==='shipping'?'opt-active':'border-slate-200'} rounded-xl border p-2.5 text-right font-extrabold">توصيل وشحن (3 نطاقات)</button>
          </div>

          ${fulfill==='shipping' ? `
            <div class="rounded-xl bg-sky-50 border border-sky-200 p-3 space-y-2">
              <div class="grid grid-cols-3 gap-1.5">
                <button type="button" data-z="buraydah" class="sz-b ${shipZone==='buraydah'?'opt-active':'bg-white border-slate-200'} rounded-lg border py-1.5 font-extrabold">داخل بريدة</button>
                <button type="button" data-z="qassim" class="sz-b ${shipZone==='qassim'?'opt-active':'bg-white border-slate-200'} rounded-lg border py-1.5 font-extrabold">محافظات القصيم (${CFG.shipping.qassimRate} ر.س)</button>
                <button type="button" data-z="ksa" class="sz-b ${shipZone==='ksa'?'opt-active':'bg-white border-slate-200'} rounded-lg border py-1.5 font-extrabold">باقي المملكة (${CFG.shipping.ksaRate} ر.س)</button>
              </div>
              ${shipZone==='buraydah'
                ? `<div class="space-y-2">
                    <div class="flex flex-wrap gap-2 items-center">
                      <select id="bur-dist-sel" ${gpsPrice!==null?'disabled':''} class="flex-1 rounded-lg border ${gpsPrice!==null?'bg-slate-100 text-slate-500':'bg-white'} p-2 font-bold">${CFG.buraydahDistricts.map((d,i)=>`<option value="${i}" ${i===distIdx?'selected':''}>${d.name} (${d.km} كم) — ${d.price} ر.س</option>`).join('')}</select>
                      <button id="bur-gps-btn" type="button" class="rounded-lg bg-brand-900 hover:bg-brand-800 text-white px-3 py-2 text-[11px] font-extrabold">📍 حدد موقعي (GPS)</button>
                      <button id="bur-map-toggle-btn" type="button" class="rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-2 text-[11px] font-extrabold">🗺️ اختر من الخريطة</button>
                    </div>
                    <div id="bur-map-wrap" class="${mapOpen?'':'hidden'} rounded-xl border-2 border-brand-700/30 overflow-hidden bg-white space-y-1.5 p-2">
                      <div class="flex items-center justify-between text-[11px] font-extrabold text-brand-900">
                        <span>اضغط على موقعك بالخريطة (أو اسحب الدبوس) — مركز يوسف بالصفراء:</span>
                        <span id="bur-map-km-lbl" class="text-emerald-700">${gpsKm !== null ? gpsKm + ' كم — ' + gpsPrice + ' ر.س' : ''}</span>
                      </div>
                      <div id="bur-leaflet-map" style="height:220px; width:100%; border-radius:10px; z-index:1;"></div>
                    </div>
                    <input id="bur-maps-inp" type="url" value="${gpsMapsUrl}" placeholder="أو الصق رابط موقعك من خرائط Google (للتحقق من الحي بدقة)" class="w-full rounded-lg border bg-white p-2 text-[11px] font-bold"/>
                    <div class="text-[10px] text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 font-bold">⚠️ تنويه: يتم التحقق من مطابقة الحي المختار مع موقع التوصيل الفعلي على الخريطة، وفي حال اختلاف الحي يُعدّل فرق رسوم التوصيل قبل خروج المندوب.</div>
                  </div>`
                : shipZone==='qassim'
                  ? `<select id="qassim-gov-sel" class="w-full rounded-lg border bg-white p-2 font-bold">${CFG.shipping.qassimGovs.map(g=>`<option value="${g}" ${g===qassimGov?'selected':''}>محافظة ${g} — ${CFG.shipping.qassimRate} ر.س</option>`).join('')}</select>`
                  : `<div class="space-y-2">
                      <div class="grid grid-cols-2 gap-1.5">
                        <button type="button" data-rbm="home" class="rbm-b ${redboxMode==='home'?'opt-active':'bg-white border-slate-200'} rounded-lg border py-1.5 text-[11px] font-extrabold">🚚 توصيل للعنوان (شحن سريع)</button>
                        <button type="button" data-rbm="locker" class="rbm-b ${redboxMode==='locker'?'opt-active':'bg-white border-slate-200'} rounded-lg border py-1.5 text-[11px] font-extrabold">📦 استلام من خزانة ريدبوكس 24/7</button>
                      </div>
                      <select id="ksa-city-sel" class="w-full rounded-lg border bg-white p-2 font-bold">${['الرياض','جدة','مكة المكرمة','المدينة المنورة','الدمام','الخبر','الظهران','الأحساء','الطائف','أبها','خميس مشيط','تبوك','حائل','حفر الباطن','ينبع','الجبيل','نجران','جازان','الباحة','سكاكا','عرعر','مدينة أخرى'].map(c=>`<option value="${c}" ${c===ksaCity?'selected':''}>${c}</option>`).join('')}</select>
                      <div class="grid grid-cols-2 gap-2">
                        <input id="rec-name-inp" type="text" value="${recName}" placeholder="اسم المستلم (إن كان غيرك)" class="rounded-lg border bg-white p-2 text-[11px] font-bold"/>
                        <input id="rec-phone-inp" type="tel" value="${recPhone}" placeholder="جوال المستلم" class="rounded-lg border bg-white p-2 text-[11px] font-bold"/>
                      </div>
                    </div>`
              }
              <input id="ship-addr-inp" type="text" value="${shipAddrText}" placeholder="العنوان التفصيلي (اسم الحي، الشارع، العنوان الوطني المختصر)" class="w-full rounded-lg border bg-white p-2 font-bold"/>
              <div id="co-ship-preview-bar" class="rounded-lg bg-white border p-2 text-[11px] flex justify-between font-bold text-brand-900"><span>${sh.via} • ${sh.eta}</span><span>${sh.fee===0?'مجاني':fmt(sh.fee)+' ر.س قبل الضريبة'}</span></div>
            </div>` : ''}

          <!-- ZATCA B2B Tax Invoice (6 Mandatory + 2 Optional National Address Fields) -->
          <div class="rounded-xl border p-3 space-y-2 bg-slate-50/50">
            <label class="flex items-center gap-2 font-extrabold cursor-pointer text-brand-900"><input id="b2b-chk" type="checkbox" ${needB2B?'checked':''} class="accent-brand-700"/>إصدار فاتورة ضريبية B2B لشركة / مدرسة (متوافقة مع ZATCA)</label>
            ${needB2B ? `
              <div class="space-y-2 pt-1">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div><label class="block text-[10px] font-bold text-slate-600">اسم الشركة / المؤسسة *</label><input id="b2b-org" type="text" value="${b2b.org||''}" placeholder="الاسم الرسمي للشركة" class="w-full rounded-lg border bg-white p-1.5 font-bold"/></div>
                  <div><label class="block text-[10px] font-bold text-slate-600">الرقم الضريبي (15 رقم) *</label><input id="b2b-vat" type="text" maxlength="15" value="${b2b.vatNo||''}" placeholder="3XXXXXXXXXXXXXX" class="w-full rounded-lg border bg-white p-1.5 font-bold"/></div>
                </div>
                <div class="text-[10px] font-black text-brand-800 border-t pt-1.5">خانات العنوان الوطني الإلزامية الستة (ZATCA):</div>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  <div><label class="block text-[10px] font-bold text-slate-600">رقم المبنى (4 أرقام) *</label><input id="b2b-bldg" type="text" maxlength="4" value="${b2b.buildingNo||''}" placeholder="مثال: 1234" class="w-full rounded-lg border bg-white p-1.5 font-bold"/></div>
                  <div><label class="block text-[10px] font-bold text-slate-600">اسم الشارع *</label><input id="b2b-street" type="text" value="${b2b.street||''}" placeholder="طريق الملك عبدالله" class="w-full rounded-lg border bg-white p-1.5 font-bold"/></div>
                  <div><label class="block text-[10px] font-bold text-slate-600">اسم الحي *</label><input id="b2b-dist" type="text" value="${b2b.district||''}" placeholder="حي الصفراء" class="w-full rounded-lg border bg-white p-1.5 font-bold"/></div>
                  <div><label class="block text-[10px] font-bold text-slate-600">المدينة *</label><input id="b2b-city" type="text" value="${b2b.city||'بريدة'}" placeholder="بريدة" class="w-full rounded-lg border bg-white p-1.5 font-bold"/></div>
                  <div><label class="block text-[10px] font-bold text-slate-600">الرمز البريدي (5 أرقام) *</label><input id="b2b-postal" type="text" maxlength="5" value="${b2b.postalCode||''}" placeholder="مثال: 52382" class="w-full rounded-lg border bg-white p-1.5 font-bold"/></div>
                  <div><label class="block text-[10px] font-bold text-slate-600">رمز الدولة *</label><input id="b2b-country" type="text" maxlength="2" value="${b2b.countryCode||'SA'}" class="w-full rounded-lg border bg-slate-100 p-1.5 font-black uppercase"/></div>
                </div>
                <div class="grid grid-cols-2 gap-2 pt-1">
                  <div><label class="block text-[10px] font-bold text-slate-500">الرقم الإضافي / الفرعي (4 أرقام - اختياري)</label><input id="b2b-addno" type="text" maxlength="4" value="${b2b.additionalNo||''}" placeholder="مثال: 7890" class="w-full rounded-lg border bg-white p-1.5 font-bold"/></div>
                  <div><label class="block text-[10px] font-bold text-slate-500">رقم الوحدة / المكتب (اختياري)</label><input id="b2b-unit" type="text" value="${b2b.unitNo||''}" placeholder="مثال: 12" class="w-full rounded-lg border bg-white p-1.5 font-bold"/></div>
                </div>
              </div>` : ''}
          </div>

          <!-- ZATCA Legal & Professional Financial Breakdown -->
          <div id="co-summary-card" class="rounded-xl bg-white border-2 border-brand-900/15 p-3.5 space-y-1.5 text-xs">
            <div class="font-black text-brand-900 border-b pb-1.5 mb-1">ملخص الطلب</div>
            <div class="flex justify-between text-slate-600"><span>1. المجموع الفرعي للمنتجات (قبل الضريبة)</span><strong>${fmt(eff)} ر.س</strong></div>
            ${coupAmt > 0 ? `<div class="flex justify-between text-emerald-700 font-bold"><span>2. الخصم (${couponCode} — ${couponObj.pct}%)</span><span>-${fmt(coupAmt)} ر.س</span></div>` : ''}
            <div class="flex justify-between text-slate-600"><span>${coupAmt>0?'3':'2'}. رسوم التوصيل / الشحن (قبل الضريبة)</span><strong>${sh.fee===0?'مجاني':fmt(sh.fee)+' ر.س'}</strong></div>
            <div class="flex justify-between text-slate-800 font-bold border-t pt-1.5"><span>الصافي الخاضع للضريبة</span><span>${fmt(taxable)} ر.س</span></div>
            <div class="flex justify-between text-slate-600"><span>ضريبة القيمة المضافة (15%)</span><strong>${fmt(vat)} ر.س</strong></div>
            <div class="flex justify-between text-base font-black text-brand-900 border-t-2 border-slate-200 pt-2"><span>الإجمالي النهائي شامل الضريبة</span><span class="text-emerald-700">${fmt(grand)} ر.س</span></div>
          </div>

          <!-- Payment Methods & Split Wallet -->
          <div class="rounded-xl bg-emerald-50 border border-emerald-200 p-3 space-y-2">
            <label class="flex justify-between font-extrabold cursor-pointer"><span><input id="use-wallet-chk" type="checkbox" ${useWallet?'checked':''} ${state.customer.wallet<=0?'disabled':''} class="ml-1.5"/>خصم من المحفظة (${fmt(state.customer.wallet)} ر.س)</span><span>-${fmt(wUsed)} ر.س</span></label>
            ${rem>0 ? `<div class="grid grid-cols-3 gap-2 pt-1"><button type="button" data-pm="bank" class="pm-b opt-active rounded-lg border py-2 font-extrabold">🏦 تحويل بنكي — الراجحي (${fmt(rem)} ر.س)</button><button type="button" disabled class="rounded-lg border bg-slate-100 text-slate-400 py-2 font-bold cursor-not-allowed">مدى (قريباً)</button><button type="button" disabled class="rounded-lg border bg-slate-100 text-slate-400 py-2 font-bold cursor-not-allowed">Apple Pay (قريباً)</button></div>
            ${payMethod==='bank' ? `
              <div class="mt-2 rounded-xl bg-white border-2 border-brand-900/20 p-3 space-y-2.5 text-xs">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b pb-2">
                  <div class="font-black text-brand-900 text-sm">🏦 بيانات التحويل البنكي — مصرف الراجحي</div>
                  <span class="rounded-full bg-amber-100 text-amber-950 px-2.5 py-0.5 text-[10px] font-black">يُعتمد الطلب بعد مراجعة الإيصال خلال أوقات الدوام</span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                  <div class="sm:col-span-4 flex flex-col items-center justify-center bg-slate-50 rounded-xl p-2 border">
                    <img src="/rajhi-qr.png" alt="باركود مصرف الراجحي" class="w-28 h-28 object-contain rounded-lg border bg-white p-1" />
                    <div class="text-[10px] font-extrabold text-brand-900 mt-1">امسح الكود للسداد فوراً</div>
                  </div>
                  <div class="sm:col-span-8 space-y-1.5 text-[11px]">
                    <div class="flex items-center justify-between gap-1 bg-slate-50 rounded-lg p-2 border">
                      <div><span class="text-slate-500">البنك:</span> <strong class="text-brand-900">مصرف الراجحي</strong></div>
                    </div>
                    <div class="flex items-center justify-between gap-1 bg-slate-50 rounded-lg p-2 border">
                      <div class="truncate"><span class="text-slate-500">اسم الحساب:</span> <strong class="text-brand-900">فرع مركز يوسف الحسون لخدمات النسخ وتصوير المستندات</strong></div>
                      <button type="button" data-copy-text="فرع مركز يوسف الحسون لخدمات النسخ وتصوير المستندات" data-copy-msg="تم نسخ اسم الحساب" class="shrink-0 rounded bg-brand-900 text-white px-2 py-0.5 text-[10px] font-bold">نسخ</button>
                    </div>
                    <div class="flex items-center justify-between gap-1 bg-slate-50 rounded-lg p-2 border">
                      <div><span class="text-slate-500">رقم الحساب:</span> <strong class="font-mono text-brand-900" dir="ltr">495000010006080840009</strong></div>
                      <button type="button" data-copy-text="495000010006080840009" data-copy-msg="تم نسخ رقم الحساب" class="shrink-0 rounded bg-brand-900 text-white px-2 py-0.5 text-[10px] font-bold">نسخ</button>
                    </div>
                    <div class="flex items-center justify-between gap-1 bg-slate-50 rounded-lg p-2 border">
                      <div><span class="text-slate-500">الآيبان (IBAN):</span> <strong class="font-mono text-brand-900" dir="ltr">SA8980000495608010840009</strong></div>
                      <button type="button" data-copy-text="SA8980000495608010840009" data-copy-msg="تم نسخ الآيبان" class="shrink-0 rounded bg-brand-900 text-white px-2 py-0.5 text-[10px] font-bold">نسخ</button>
                    </div>
                  </div>
                </div>
                <div class="rounded-xl bg-amber-50 border border-amber-300 p-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div id="co-receipt-lbl" class="font-extrabold ${receiptFileName?'text-emerald-800':'text-amber-950'}">${receiptFileName ? '✓ تم إرفاق الإيصال: ' + receiptFileName : '📎 إرفاق إيصال التحويل البنكي (إلزامي لإتمام الطلب)'}</div>
                    <div class="text-[10px] text-slate-600">صورة (JPG / PNG) أو ملف PDF لإيصال التحويل</div>
                  </div>
                  <label class="cursor-pointer rounded-xl bg-brand-900 hover:bg-brand-800 text-white px-3 py-1.5 font-extrabold">${receiptUploading?'⏳ جاري الرفع...':'اختر الإيصال'}<input id="co-receipt-inp" type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" class="hidden"/></label>
                </div>
              </div>` : ''}` : `<div class="text-emerald-800 font-black">✓ المحفظة تغطي الطلب بالكامل!</div>`}
          </div>
          <div class="flex gap-2"><button id="back-step1-btn" type="button" class="rounded-xl bg-slate-100 px-4 py-3 font-bold">رجوع</button><button id="confirm-order-btn" type="button" class="flex-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3 text-sm">تأكيد وإتمام الطلب (${fmt(grand)} ر.س)</button></div>`;

        body.querySelectorAll('.cf-b').forEach(b=>b.addEventListener('click',()=>{fulfill=b.dataset.f;renderStep();}));
        body.querySelectorAll('.sz-b').forEach(b=>b.addEventListener('click',()=>{shipZone=b.dataset.z;renderStep();}));
        body.querySelectorAll('.pm-b').forEach(b=>b.addEventListener('click',()=>{payMethod=b.dataset.pm;renderStep();}));
        const ds=document.getElementById('bur-dist-sel'); if(ds) ds.addEventListener('change',e=>{distIdx=parseInt(e.target.value,10);renderStep();});
        const qs=document.getElementById('qassim-gov-sel'); if(qs) qs.addEventListener('change',e=>{qassimGov=e.target.value;renderStep();});
        const kcs=document.getElementById('ksa-city-sel'); if(kcs) kcs.addEventListener('change',e=>{ksaCity=e.target.value;renderStep();});
        body.querySelectorAll('.rbm-b').forEach(b=>b.addEventListener('click',()=>{redboxMode=b.dataset.rbm;renderStep();}));
        const rni=document.getElementById('rec-name-inp'); if(rni) rni.addEventListener('input',e=>{recName=e.target.value;});
        const rpi=document.getElementById('rec-phone-inp'); if(rpi) rpi.addEventListener('input',e=>{recPhone=e.target.value;});
        const bmi=document.getElementById('bur-maps-inp'); if(bmi) bmi.addEventListener('input',e=>{gpsMapsUrl=e.target.value;});
        const gpsBtn=document.getElementById('bur-gps-btn');
        if(gpsBtn) gpsBtn.addEventListener('click',()=>{
          if(!navigator.geolocation){ showToast('المتصفح لا يدعم GPS — الصق رابط خرائط Google'); return; }
          gpsBtn.textContent='⏳ جاري التحديد...';
          navigator.geolocation.getCurrentPosition(async pos=>{
            try {
              const r = await fetch('/api/shipping/buraydah-distance',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({lat:pos.coords.latitude,lng:pos.coords.longitude})});
              const d = await r.json();
              if(r.ok && d.ok){ gpsKm=d.distanceKm; gpsPrice=d.pricePreVat; gpsMapsUrl=d.mapsUrl||''; showToast(`✓ المسافة ${gpsKm} كم من حي الصفراء — التوصيل ${gpsPrice} ر.س`); renderStep(); return; }
            } catch(e){}
            gpsBtn.textContent='📍 حدد موقعي (GPS)';
          },()=>{ showToast('تعذّر قراءة الموقع — اختر من الخريطة أو الصق رابط خرائط Google'); gpsBtn.textContent='📍 حدد موقعي (GPS)'; });
        });
        const mapToggleBtn = document.getElementById('bur-map-toggle-btn');
        if (mapToggleBtn) mapToggleBtn.addEventListener('click', async () => {
          const wrap = document.getElementById('bur-map-wrap');
          mapOpen = !mapOpen; wrap.classList.toggle('hidden', !mapOpen);
          if (!mapOpen) return;
          try {
            const L = await ensureLeafletLoaded();
            const mapEl = document.getElementById('bur-leaflet-map');
            if (window._burMap) { window._burMap.remove(); window._burMap = null; }
            const startLat = 26.3592, startLng = 43.9818;
            const map = L.map(mapEl).setView([startLat, startLng], 13);
            window._burMap = map;
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(map);
            L.circleMarker([startLat, startLng], { radius: 8, color: '#0a2540', fillColor: '#f59e0b', fillOpacity: 1 }).addTo(map).bindPopup('مركز يوسف — حي الصفراء');
            const marker = L.marker([startLat, startLng], { draggable: true }).addTo(map);
            async function updateFromLatLng(lat, lng) {
              const lbl = document.getElementById('bur-map-km-lbl');
              if (lbl) lbl.textContent = '⏳ جاري حساب المسافة...';
              gpsMapsUrl = `https://www.google.com/maps?q=${lat.toFixed(6)},${lng.toFixed(6)}`;
              const bmiEl = document.getElementById('bur-maps-inp'); if (bmiEl) bmiEl.value = gpsMapsUrl;
              try {
                const r = await fetch('/api/shipping/buraydah-distance', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ lat, lng }) });
                const d = await r.json();
                if (r.ok && d.ok) {
                  gpsKm = d.distanceKm; gpsPrice = d.pricePreVat;
                  if (lbl) lbl.textContent = `✓ المعتمد من الخريطة: ${gpsKm} كم — ${gpsPrice} ر.س`;
                  const dsEl = document.getElementById('bur-dist-sel'); if(dsEl){ dsEl.disabled = true; dsEl.classList.add('bg-slate-100','text-slate-500'); }
                  const shNow = calcShip();
                  const subNow = state.cart.reduce((s,i)=>s+i.unitPreVat*i.qty, 0);
                  const effNow = Math.max(CFG.minOrderPreVat, subNow);
                  const coupNow = couponObj ? effNow*(couponObj.pct/100) : 0;
                  const taxNow = Math.max(0, effNow - coupNow + shNow.fee);
                  const vatNow = taxNow * CFG.vatRate;
                  const grandNow = taxNow + vatNow;
                  const spb = document.getElementById('co-ship-preview-bar');
                  if (spb) spb.innerHTML = `<span>${shNow.via} • ${shNow.eta}</span><span>${shNow.fee===0?'مجاني':fmt(shNow.fee)+' ر.س قبل الضريبة'}</span>`;
                  const sc = document.getElementById('co-summary-card');
                  if (sc) sc.innerHTML = `
                    <div class="font-black text-brand-900 border-b pb-1.5 mb-1">ملخص الطلب</div>
                    <div class="flex justify-between text-slate-600"><span>1. المجموع الفرعي للمنتجات (قبل الضريبة)</span><strong>${fmt(effNow)} ر.س</strong></div>
                    ${coupNow > 0 ? `<div class="flex justify-between text-emerald-700 font-bold"><span>2. الخصم (${couponCode} — ${couponObj.pct}%)</span><span>-${fmt(coupNow)} ر.س</span></div>` : ''}
                    <div class="flex justify-between text-slate-600"><span>${coupNow>0?'3':'2'}. رسوم التوصيل / الشحن (قبل الضريبة)</span><strong>${shNow.fee===0?'مجاني':fmt(shNow.fee)+' ر.س'}</strong></div>
                    <div class="flex justify-between text-slate-800 font-bold border-t pt-1.5"><span>الصافي الخاضع للضريبة</span><span>${fmt(taxNow)} ر.س</span></div>
                    <div class="flex justify-between text-slate-600"><span>ضريبة القيمة المضافة (15%)</span><strong>${fmt(vatNow)} ر.س</strong></div>
                    <div class="flex justify-between text-base font-black text-brand-900 border-t-2 border-slate-200 pt-2"><span>الإجمالي النهائي شامل الضريبة</span><span class="text-emerald-700">${fmt(grandNow)} ر.س</span></div>`;
                  const cBtn = document.getElementById('confirm-order-btn');
                  if (cBtn) cBtn.textContent = `تأكيد وإتمام الطلب (${fmt(grandNow)} ر.س)`;
                  showToast(`✓ تم تحديد الموقع (${gpsKm} كم) — التوصيل ${shNow.fee===0?'مجاني':shNow.fee+' ر.س'}`);
                }
              } catch(e) {}
            }
            map.on('click', ev => { marker.setLatLng(ev.latlng); updateFromLatLng(ev.latlng.lat, ev.latlng.lng); });
            marker.on('dragend', () => { const p = marker.getLatLng(); updateFromLatLng(p.lat, p.lng); });
            setTimeout(() => map.invalidateSize(), 150);
          } catch(e) { showToast('تعذّر تحميل الخريطة — يمكنك استخدام GPS أو لصق رابط Google Maps'); }
        });
        const sa=document.getElementById('ship-addr-inp'); if(sa) sa.addEventListener('input',e=>{shipAddrText=e.target.value;});
        const cni=document.getElementById('co-name'); if(cni) cni.addEventListener('input',e=>{coName=e.target.value;});
        const cpi=document.getElementById('co-phone'); if(cpi) cpi.addEventListener('input',e=>{coPhone=e.target.value;});
        document.getElementById('b2b-chk')?.addEventListener('change',e=>{needB2B=e.target.checked;renderStep();});
        document.getElementById('use-wallet-chk')?.addEventListener('change',e=>{useWallet=e.target.checked;renderStep();});
        document.getElementById('back-step1-btn')?.addEventListener('click',()=>{step=1;renderStep();});
        const rInp = document.getElementById('co-receipt-inp');
        if (rInp) rInp.addEventListener('change', async e => {
          const f = e.target.files[0]; if (!f) return;
          receiptUploading = true; receiptFileName = f.name; receiptR2Key = null; renderStep();
          try {
            let uploadedOk = false;
            if (f.size <= 3.8 * 1024 * 1024) {
              const fd = new FormData(); fd.append('file', f);
              const sr = await fetch('/api/upload-receipt', { method:'POST', body: fd });
              const sd = await sr.json();
              if (sr.ok && sd.ok && sd.key) { receiptR2Key = sd.key; uploadedOk = true; }
              else { showToast(sd.error || 'تعذّر رفع الإيصال'); }
            } else {
              const pr = await fetch('/api/upload-pdf/presign', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ fileName: f.name, fileSize: f.size, kind: 'receipt' }) });
              const pd = await pr.json();
              if (pr.ok && pd.ok && pd.uploadUrl) {
                const putRes = await fetch(pd.uploadUrl, { method:'PUT', headers:{'Content-Type': pd.contentType || 'application/octet-stream'}, body: f });
                if (putRes.ok) { receiptR2Key = pd.key; uploadedOk = true; }
              }
            }
            if (!uploadedOk) { receiptFileName = ''; }
            else { showToast('✓ تم رفع إيصال التحويل البنكي بنجاح'); }
          } catch(err) { receiptFileName = ''; showToast('تعذّر رفع الإيصال — حاول مجدداً'); }
          receiptUploading = false; renderStep();
        });

        document.getElementById('confirm-order-btn')?.addEventListener('click',async ()=>{
          const name=document.getElementById('co-name').value.trim(), phone=document.getElementById('co-phone').value.trim();
          if(!name || !phone){ showToast('يرجى كتابة الاسم ورقم الجوال لإتمام الطلب'); return; }
          if(fulfill==='shipping' && !shipAddrText.trim()){ showToast('يرجى كتابة العنوان التفصيلي للتوصيل/الشحن'); return; }
          if(rem>0 && payMethod==='bank' && !receiptFileName){ showToast('يرجى إرفاق صورة أو PDF إيصال التحويل البنكي أولاً لإتمام الطلب'); return; }
          if(receiptUploading){ showToast('انتظر ثانية حتى يكتمل رفع إيصال التحويل'); return; }

          let b2bObj = null;
          if (needB2B) {
            const org = document.getElementById('b2b-org').value.trim();
            const vatNo = document.getElementById('b2b-vat').value.trim();
            const buildingNo = document.getElementById('b2b-bldg').value.trim();
            const street = document.getElementById('b2b-street').value.trim();
            const district = document.getElementById('b2b-dist').value.trim();
            const city = document.getElementById('b2b-city').value.trim();
            const postalCode = document.getElementById('b2b-postal').value.trim();
            const countryCode = (document.getElementById('b2b-country').value.trim()||'SA').toUpperCase();
            const additionalNo = document.getElementById('b2b-addno').value.trim();
            const unitNo = document.getElementById('b2b-unit').value.trim();
            if (!org || !vatNo || !/^\d{4}$/.test(buildingNo) || !street || !district || !city || !/^\d{5}$/.test(postalCode) || /^0{5}$/.test(postalCode) || countryCode.length!==2) {
              showToast('يرجى تعبئة اسم الشركة والرقم الضريبي والـ 6 خانات الإلزامية للعنوان الوطني بدقة (رقم المبنى 4 أرقام والرمز البريدي 5 أرقام غير صفرية)');
              return;
            }
            b2bObj = { org, vatNo, buildingNo, street, district, city, postalCode, countryCode, additionalNo, unitNo };
            state.customer.b2bInfo = b2bObj;
          }

          const btn=document.getElementById('confirm-order-btn');
          btn.disabled=true; btn.textContent='جاري تأكيد وإرسال طلبك...';
          state.customer.loggedIn=true; state.customer.name=name; state.customer.phone=phone; state.customer.wallet=Math.max(0,state.customer.wallet-wUsed);
          if (couponObj && couponObj.ownerPhone) { const r='REW5-'+Math.floor(100+Math.random()*900); CFG.coupons.push({code:r,pct:5,note:'مكافأة دعوة صديق',ownerPhone:null}); state.customer.rewardCoupons.push(r); }
          const isBank = rem>0 && payMethod==='bank';
          const fulfillLbl = fulfill==='pickup'?'استلام من المركز':(shipZone==='buraydah'?`${CFG.buraydahDistricts[distIdx].name} — ${shipAddrText}`:(shipZone==='qassim'?`${qassimGov} — ${shipAddrText}`:`${ksaCity} — ${shipAddrText}`));
          let newId='MY-'+(1001+state.orders.length), pin=String(Math.floor(1000+Math.random()*9000)), dbId=null;
          try {
            const res = await fetch('/api/orders', {
              method:'POST', headers:{'Content-Type':'application/json'},
              body: JSON.stringify({
                sessionId: getVisitorSessionId(), customerName: name, customerPhone: phone,
                fulfillmentType: fulfill, shippingZone: fulfill==='shipping'?shipZone:null,
                shippingAddress: { label: fulfillLbl, detail: shipAddrText, zone: shipZone, city: shipZone==='ksa'?ksaCity:(shipZone==='qassim'?qassimGov:'بريدة'), mapsUrl: gpsMapsUrl || null, redboxMode: shipZone==='ksa'?redboxMode:null, recipientName: recName || name, recipientPhone: recPhone || phone },
                shippingFeePreVat: sh.fee, subtotalPreVat: eff, discountPreVat: coupAmt,
                vatAmount: vat, totalIncVat: grand, walletUsed: wUsed, gatewayPaid: rem,
                paymentMethod: rem<=0 ? 'wallet' : payMethod, couponCode: couponCode || null, transferReceiptR2Key: receiptR2Key, b2b: b2bObj,
                items: state.cart.map(i=>({itemType:i.itemType||'print',title:i.title,meta:i.meta,qty:i.qty,unitPreVat:i.unitPreVat||0,pages:i.pages||null,bindDir:i.bindDir||'rtl',pdfR2Key:i.pdfR2Key||null,isConfidential:!!i.isConfidential,fileName:i.fileName||'ملف.pdf',printConfig:i.printConfig||null,quoteCode:i.quoteCode||null,planConfig:i.planConfig||null,wideConfig:i.wideConfig||null,boardConfig:i.boardConfig||null,studioConfig:i.studioConfig||null,cvConfig:i.cvConfig||null,bookId:i.bookId||null,noteId:i.noteId||null}))
              })
            });
            const data = await res.json();
            if (!res.ok || !data.ok || !data.order) {
              btn.disabled = false; btn.textContent = `تأكيد وإتمام الطلب (${fmt(grand)} ر.س)`;
              showToast(data.error || 'تعذّر حفظ الطلب في السيرفر — يرجى المحاولة مرة أخرى');
              return;
            }
            newId = data.order.order_code || newId;
            pin = data.order.pickup_pin || pin;
            dbId = data.order.id || null;
            var orderQr = data.order.zatcaQr || null;
          } catch(err) {
            btn.disabled = false; btn.textContent = `تأكيد وإتمام الطلب (${fmt(grand)} ر.س)`;
            showToast('تعذّر الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً');
            return;
          }
          state.orders.unshift({
            id:newId, dbId, pin, createdAt:'الآن (محفوظ سحابياً)', createdAtIso: (typeof data !== 'undefined' && data?.order?.created_at) ? data.order.created_at : new Date().toISOString(), customerName:name, phone, fulfillmentType:fulfill,
            fulfillmentLabel: fulfillLbl,
            payment:isBank?'تحويل بنكي (بانتظار التأكيد)':'مدفوع', receiptName:isBank?(receiptFileName||'ايصال.jpg'):null, receiptR2Key:isBank?receiptR2Key:null,
            status:isBank?'pending_transfer':'new', preVat:taxable, vat, totalIncVat:grand, deliveredBy:'',
            repPhone:(state.customer.role==='rep'&&state.customer.verified)?phone:null,
            b2b:b2bObj, zatcaQr: (typeof orderQr !== 'undefined' ? orderQr : null),
            items:state.cart.map(i=>({title:i.title,meta:i.meta,qty:i.qty,pdfR2Key:i.pdfR2Key||null,fileName:i.fileName||'ملف.pdf'}))
          });
          try{ localStorage.setItem('my_customer_orders_v1', JSON.stringify(state.orders.slice(0,30))); }catch(e){}
          state.cart=[]; renderCart(); renderCurriculaTab(); renderNotesTab(); renderAccountUI();
          document.getElementById('checkout-modal-title').textContent = '✓ تم استلام طلبك بنجاح!';
          document.getElementById('checkout-modal-body').innerHTML = `
            <div class="text-center space-y-3 py-2">
              <div class="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-3xl font-black">✓</div>
              <div class="text-lg font-black text-brand-900">شكراً لك يا ${esc(name)}! تم تسجيل طلبك بنجاح</div>
              <div class="flex flex-wrap justify-center gap-2 text-xs">
                <span class="rounded-xl bg-brand-900 text-white px-4 py-2 font-black">رقم الطلب: ${newId}</span>
                <span class="rounded-xl bg-amber-100 text-amber-950 border border-amber-300 px-4 py-2 font-black">رمز الاستلام (PIN): ${pin}</span>
              </div>
              <div class="rounded-xl bg-amber-50 border border-amber-300 px-3 py-2 text-[11px] font-extrabold text-amber-950">⚠️ مهم جداً: احتفظ برمز الاستلام (${pin}) — لن يتم تسليم الطلب (من الفرع أو مع المندوب) إلا بعد تزويد الموظف بهذا الرمز.</div>
              <div class="rounded-2xl bg-slate-50 border p-3.5 text-right space-y-2 text-xs">
                <div class="font-black text-brand-900">مراحل متابعة طلبك:</div>
                <div class="grid grid-cols-4 gap-1.5 text-center text-[10px] font-extrabold">
                  <div class="rounded-lg bg-amber-100 text-amber-950 p-2 border border-amber-300">1. مراجعة السداد</div>
                  <div class="rounded-lg bg-white text-slate-400 p-2 border">2. قيد التجهيز</div>
                  <div class="rounded-lg bg-white text-slate-400 p-2 border">3. جاهز / توصيل</div>
                  <div class="rounded-lg bg-white text-slate-400 p-2 border">4. تم التسليم</div>
                </div>
              </div>
              <div class="flex gap-2 pt-2">
                <button type="button" data-act-store="goto-orders" class="flex-1 rounded-xl bg-brand-900 hover:bg-brand-800 text-white py-3 font-black text-xs">متابعة طلباتي الآن ←</button>
                <button type="button" data-act-store="close-checkout" class="rounded-xl bg-slate-100 px-4 py-3 font-bold text-xs">إغلاق</button>
              </div>
            </div>`;
          showToast(`✓ تم تسجيل طلبك ${newId} بنجاح!`);
        });
      }
      renderStep(); openM('modal-checkout');
    }

    // =========================================================================
    // Upgraded Job Ticket + Bag Sticker + Formatted VAT Report + My Orders
    // =========================================================================
    function openJobTicket(orderId) {
      const o = state.orders.find(x => x.id === orderId);
      document.getElementById('print-modal-title').textContent = `ورقة العمل والملصق — ${o.id}`;
      document.getElementById('print-area').innerHTML = `
        <div class="rounded-2xl border-2 border-slate-900 p-5 space-y-3 bg-white">
          <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3">
            <div><div class="text-base font-black text-brand-900">مركز يوسف للنسخ والتصوير</div><div class="text-[11px] font-bold text-slate-500">ورقة تشغيل وتجهيز داخلية • ${o.createdAt}</div></div>
            <div class="text-left"><div class="text-2xl font-black text-brand-900">${o.id}</div><div class="rounded bg-emerald-100 text-emerald-900 px-2 py-0.5 text-xs font-black">كود الاستلام PIN: ${o.pin}</div></div>
          </div>
          <div class="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl border font-bold">
            <div>العميل: ${o.customerName}</div><div>الجوال: <span dir="ltr">${o.phone}</span></div>
            <div>التسليم: ${o.fulfillmentLabel}</div><div>الدفع: ${o.payment}</div>
          </div>
          <table class="w-full text-right border border-slate-400">
            <thead class="bg-slate-900 text-white"><tr><th class="p-2">#</th><th class="p-2">المواصفات واتجاه التغليف</th><th class="p-2">الملف المرفق</th><th class="p-2">الكمية</th></tr></thead>
            <tbody>${o.items.map((i,idx)=>`<tr class="border-t"><td class="p-2 font-black">${idx+1}</td><td class="p-2"><div class="font-extrabold">${i.title}</div><div class="text-[11px] text-slate-600">${i.meta}</div></td><td class="p-2 font-bold text-brand-800">${i.fileName}</td><td class="p-2 text-center font-black">${i.qty}</td></tr>`).join('')}</tbody>
          </table>
          <div class="flex justify-between items-center pt-2 border-t font-extrabold">
            <div class="flex gap-4"><span>☐ تمت الطباعة</span><span>☐ تم التغليف</span><span>☐ فحص الجودة</span></div>
            <div class="text-sm text-brand-900">الإجمالي: ${fmt(o.totalIncVat)} ر.س</div>
          </div>
        </div>
        <div class="border-t-2 border-dashed border-slate-400 text-center text-[10px] font-bold text-slate-500 pt-1">✂ قص من هنا — ملصق الكيس الخارجي</div>
        <div class="rounded-2xl border-2 border-slate-900 p-4 bg-white max-w-md mx-auto flex justify-between items-center gap-3 shadow-sm">
          <div class="space-y-1">
            <div class="text-[10px] font-bold text-slate-500">مركز يوسف للنسخ والتصوير • markazyousef.sa</div>
            <div class="text-xl font-black text-brand-900">${o.id} <span class="text-xs bg-brand-900 text-white px-2 py-0.5 rounded">PIN: ${o.pin}</span></div>
            <div class="text-sm font-extrabold">${o.customerName} — <span dir="ltr">${o.phone}</span></div>
            <div class="text-[11px] text-slate-600 font-bold">${o.fulfillmentLabel}</div>
          </div>
          <div class="w-16 h-16 border-2 border-brand-900 rounded-xl flex items-center justify-center text-[8px] font-black text-center shrink-0 bg-sky-50">RE-ORDER<br/>QR CODE</div>
        </div>`;
      openM('modal-print');
    }

    function openVatReportPrint() {
      const act = state.orders.filter(o=>o.status!=='cancelled');
      const pre = act.reduce((s,o)=>s+o.preVat,0), vat = act.reduce((s,o)=>s+o.vat,0), tot = act.reduce((s,o)=>s+o.totalIncVat,0);
      document.getElementById('print-modal-title').textContent = 'تقرير المبيعات وضريبة القيمة المضافة (15%)';
      document.getElementById('print-area').innerHTML = `
        <div class="rounded-2xl border-2 border-slate-900 p-5 space-y-4 bg-white">
          <div class="flex justify-between border-b-2 pb-3"><div><div class="text-base font-black text-brand-900">تقرير المبيعات والضريبة — مركز يوسف للنسخ والتصوير</div><div class="text-xs text-slate-500">الرقم الضريبي: 300705675200003</div></div><div class="font-bold text-xs">عدد الطلبات: ${act.length}</div></div>
          <div class="grid grid-cols-3 gap-3 text-center font-black"><div class="border rounded-xl p-3 bg-slate-50"><div class="text-[10px] text-slate-500">الصافي قبل الضريبة</div><div class="text-lg">${fmt(pre)} ر.س</div></div><div class="border rounded-xl p-3 bg-sky-50"><div class="text-[10px] text-slate-500">ضريبة القيمة المضافة 15%</div><div class="text-lg text-brand-900">${fmt(vat)} ر.س</div></div><div class="border rounded-xl p-3 bg-emerald-50"><div class="text-[10px] text-slate-500">الإجمالي شامل الضريبة</div><div class="text-lg text-emerald-700">${fmt(tot)} ر.س</div></div></div>
          <table class="w-full text-right border"><thead class="bg-slate-900 text-white"><tr><th class="p-2">الطلب</th><th class="p-2">العميل</th><th class="p-2">الصافي</th><th class="p-2">الضريبة</th><th class="p-2">الإجمالي</th></tr></thead>
          <tbody>${act.map(o=>`<tr class="border-t"><td class="p-2 font-bold">${o.id}</td><td class="p-2">${o.customerName}</td><td class="p-2">${fmt(o.preVat)}</td><td class="p-2">${fmt(o.vat)}</td><td class="p-2 font-black">${fmt(o.totalIncVat)}</td></tr>`).join('')}</tbody></table>
        </div>`;
      openM('modal-print');
    }

    async function openMyOrdersModal() {
      const body = document.getElementById('my-orders-body');
      const mine = state.customer.loggedIn ? state.orders.filter(o => !state.customer.phone || o.phone === state.customer.phone).slice(0, 20) : [];

      function renderMyOrdersCards(syncing) {
        if (!mine.length) {
          body.innerHTML = `<div class="text-center py-6 space-y-3 text-xs">
          <div class="font-bold text-slate-600">${state.customer.loggedIn ? 'لا توجد طلبات مسجلة لحسابك بعد.' : 'سجّل دخولك برقم جوالك لعرض طلباتك السابقة، أو استخدم تتبع الطلب برقم الطلب وآخر 4 أرقام جوال.'}</div>
          ${!state.customer.loggedIn ? `<button type="button" data-act-store="goto-account" class="rounded-xl bg-brand-900 text-white px-5 py-2.5 font-extrabold">تسجيل الدخول / حسابي ←</button>` : ''}
        </div>`;
          return;
        }
        const stageIdxMap = { pending_transfer: 1, new: 2, in_progress: 2, ready: 3, completed: 4, cancelled: -1 };
        body.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b text-xs">
            <div class="rounded-xl bg-amber-50 border border-amber-300 px-3 py-1.5 font-extrabold text-amber-950">⚠️ تنبيه هام: لن يتم تسليم أي طلب إلا بتزويد الموظف أو المندوب برمز الاستلام (PIN).</div>
            <button id="refresh-my-orders-btn" type="button" class="rounded-lg bg-slate-100 hover:bg-slate-200 px-3 py-1.5 font-extrabold text-brand-900">${syncing ? '⏳ جاري التحديث...' : 'تحديث الحالات ↻'}</button>
          </div>
        ` + mine.map(o => {
          const st = STATUS[o.status] || STATUS.new;
          const canCancel = (o.status==='pending_transfer' && !o.receiptR2Key) || o.status==='new';
          const sIdx = stageIdxMap[o.status] ?? 1;
          const steps = [
            { n: 1, t: '1. مراجعة السداد' },
            { n: 2, t: '2. قيد التجهيز' },
            { n: 3, t: o.fulfillmentType==='shipping' ? '3. خرج للتوصيل' : '3. جاهز للاستلام' },
            { n: 4, t: '4. تم التسليم' }
          ];
          return `
            <div class="rounded-2xl border p-4 space-y-3 bg-white shadow-sm">
              <div class="flex flex-wrap justify-between items-center gap-2">
                <div class="flex items-center gap-2"><span class="font-black text-brand-900 text-sm">${o.id}</span>${o.pin ? `<span class="rounded-lg bg-brand-900 text-white px-2.5 py-0.5 text-xs font-black">رمز الاستلام PIN: ${esc(o.pin)}</span>` : `<span class="rounded-lg bg-slate-100 text-slate-700 px-2.5 py-0.5 text-[11px] font-bold">رمز الاستلام يُرسل عند التجهيز</span>`}</div>
                <span class="rounded-full px-2.5 py-0.5 text-[11px] font-bold ${st.cls}">${st.label}</span>
              </div>
              ${sIdx === -1
                ? `<div class="rounded-xl bg-rose-50 border border-rose-300 p-2 text-center text-xs font-black text-rose-700">⛔ تم إلغاء هذا الطلب</div>`
                : `<div class="grid grid-cols-4 gap-1.5 text-center text-[10px] font-extrabold">${steps.map(sp => {
                    const active = sIdx === sp.n, done = sIdx > sp.n;
                    const cls = done ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : active ? 'bg-amber-100 text-amber-950 border-amber-400 ring-1 ring-amber-400' : 'bg-slate-50 text-slate-400 border-slate-200';
                    return `<div class="rounded-lg border p-2 ${cls}">${done ? '✓ ' : ''}${sp.t}</div>`;
                  }).join('')}</div>`
              }
              ${o.trackingNumber ? `<div class="rounded-lg bg-sky-50 border border-sky-200 px-3 py-1.5 text-[11px] font-extrabold text-brand-900">📦 رقم تتبع الشحنة: <span class="font-mono">${o.trackingNumber}</span></div>` : ''}
              <div class="text-slate-600 bg-slate-50 p-2 rounded-lg text-[11px]">${o.items.map(i=>`• ${esc(i.title)} (×${i.qty})${i.fileName?' — 📎 '+esc(i.fileName):''}`).join('<br/>')}</div>
              <div class="flex flex-wrap justify-between items-center gap-2 pt-2 border-t">
                <span class="font-black text-emerald-700 text-sm">${fmt(o.totalIncVat)} ر.س</span>
                <div class="flex flex-wrap gap-1.5">
                  <button type="button" data-inv="${o.id}" class="inv-b rounded-lg bg-brand-900 text-white px-3 py-1.5 font-bold">الفاتورة الضريبية (QR)</button>
                  ${o.status==='ready' && o.fulfillmentType==='pickup' ? `<button type="button" data-car="${o.id}" class="car-b rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 px-3 py-1.5 font-black">🚗 أنا وصلت عند الباب</button>` : ''}
                  ${canCancel ? `<button type="button" data-can="${o.id}" class="can-b rounded-lg bg-rose-100 text-rose-800 px-3 py-1.5 font-bold">إلغاء الطلب</button>` : ''}
                </div>
              </div>
            </div>`;
        }).join('');

        const refBtn = document.getElementById('refresh-my-orders-btn');
        if (refBtn) refBtn.addEventListener('click', syncStatuses);
        body.querySelectorAll('.inv-b').forEach(b=>b.addEventListener('click',()=>openTaxInvoice(b.dataset.inv)));
        body.querySelectorAll('.car-b').forEach(b=>b.addEventListener('click',async ()=>{
          const o = state.orders.find(x=>x.id===b.dataset.car); if (!o) return;
          b.disabled = true; b.textContent = '⏳ جاري إرسال التنبيه...';
          try {
            const r = await fetch('/api/orders/curbside', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ orderCode: o.id, phoneLast4: String(o.phone||'').slice(-4) }) });
            const d = await r.json();
            if (r.ok && d.ok) { showToast('✓ تم إرسال إشعار وصولك للموظف فوراً — سيخرج إليك خلال لحظات!'); b.textContent = '✓ تم التنبيه بالوصول'; }
            else { showToast(d.error || 'تعذّر إرسال التنبيه'); b.disabled = false; b.textContent = '🚗 أنا وصلت عند الباب'; }
          } catch(e) { b.disabled = false; b.textContent = '🚗 أنا وصلت عند الباب'; }
        }));
        body.querySelectorAll('.can-b').forEach(b=>b.addEventListener('click',async ()=>{
          const o = state.orders.find(x=>x.id===b.dataset.can); if (!o) return;
          if (!confirm(`هل أنت متأكد من إلغاء الطلب ${o.id}؟`)) return;
          try {
            const r = await fetch('/api/orders/cancel', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ orderCode: o.id, phoneLast4: String(o.phone||'').slice(-4) }) });
            const d = await r.json();
            if (r.ok && d.ok) {
              o.status = 'cancelled';
              try { localStorage.setItem('my_customer_orders_v1', JSON.stringify(state.orders.slice(0,30))); } catch(e){}
              renderMyOrdersCards(false);
              showToast('تم إلغاء الطلب وتحديث حالته في المركز');
            } else { showToast(d.error || 'لا يمكن إلغاء الطلب بعد بدء التنفيذ'); }
          } catch(e) { showToast('تعذّر الاتصال بالخادم'); }
        }));
      }

      async function syncStatuses() {
        renderMyOrdersCards(true);
        let changed = false;
        await Promise.all(mine.slice(0, 8).map(async o => {
          const l4 = String(o.phone || '').slice(-4);
          if (!o.id || l4.length < 4) return;
          try {
            const r = await fetch(`/api/orders?code=${encodeURIComponent(o.id)}&phoneLast4=${encodeURIComponent(l4)}`);
            const d = await r.json();
            if (r.ok && d.ok && d.orders && d.orders[0]) {
              const live = d.orders[0];
              if (o.status !== live.status || o.trackingNumber !== live.tracking_number) {
                o.status = live.status;
                o.trackingNumber = live.tracking_number || null;
                changed = true;
              }
            }
          } catch(e) {}
        }));
        if (changed) { try { localStorage.setItem('my_customer_orders_v1', JSON.stringify(state.orders.slice(0,30))); } catch(e){} }
        renderMyOrdersCards(false);
      }

      openM('modal-my-orders');
      syncStatuses();
    }

    function openTaxInvoice(orderId) {
      const o = state.orders.find(x => x.id === orderId);
      if (!o) return;
      const vatVal = Number(o.vat ?? (Number(o.totalIncVat || 0) - Number(o.totalIncVat || 0) / (1 + CFG.vatRate)));
      const tlv = (window.ZatcaQR && o.zatcaQr) ? o.zatcaQr : (window.ZatcaQR ? window.ZatcaQR.buildTlvBase64({ totalIncVat: o.totalIncVat, vatAmount: vatVal, timestampIso: o.createdAtIso || o.created_at || new Date().toISOString() }) : '');
      const qrSvg = (window.ZatcaQR && tlv) ? window.ZatcaQR.renderSvg(tlv, 88) : '';
      document.getElementById('print-modal-title').textContent = `فاتورة ضريبية — ${o.id}`;
      document.getElementById('print-area').innerHTML = `
        <div class="rounded-2xl border-2 border-slate-900 p-5 space-y-3 bg-white text-xs">
          <div class="flex justify-between items-start border-b-2 pb-3 gap-3">
            <div>
              <img src="/logo-full.png" alt="مركز يوسف" class="h-10 w-auto object-contain mb-1.5" />
              <div class="font-black text-base text-brand-900">${o.b2b ? 'فاتورة ضريبية (B2B)' : 'فاتورة ضريبية مبسطة'}</div>
              <div class="font-bold text-slate-700">مؤسسة مطابع يوسف علي الحسون للخدمات الطلابية</div>
              <div class="text-slate-500">الرقم الضريبي: 300705675200003 • السجل التجاري: 1131020901</div>
              <div class="text-[10px] text-slate-500 mt-0.5">رمز استجابة سريعة (المرحلة الأولى ZATCA)</div>
            </div>
            <div class="shrink-0 border border-slate-300 rounded-lg p-1 bg-white">${qrSvg}</div>
          </div>
          <div class="bg-slate-50 p-2.5 rounded border"><strong>الطلب:</strong> ${esc(o.id)} • <strong>العميل:</strong> ${esc(o.b2b ? o.b2b.org : o.customerName)} ${o.b2b ? `• ضريبي: ${esc(o.b2b.vatNo)}` : ''}</div>
          <div class="space-y-1 text-left pt-2 border-t">
            <div>ضريبة القيمة المضافة 15%: <strong>${fmt(vatVal)} ر.س</strong></div>
            <div class="font-black text-base text-brand-900">الإجمالي شامل الضريبة (15%): ${fmt(o.totalIncVat)} ر.س</div>
          </div>
        </div>`;
      openM('modal-print');
    }

    // =========================================================================
    // Professional Admin Portal (Analytics + 3-Tier Roles + Districts + Curricula)
    // =========================================================================
    function renderAdminAll() {}
    function renderAccountUI() {
      document.getElementById('account-btn-label').textContent = state.customer.loggedIn ? state.customer.name : 'تسجيل / حسابي';
      const wp = document.getElementById('header-wallet-pill');
      if (state.customer.wallet > 0) { wp.classList.remove('hidden'); wp.classList.add('inline-flex'); document.getElementById('header-wallet-amount').textContent = `${fmt(state.customer.wallet)} ر.س`; }
      else { wp.classList.add('hidden'); wp.classList.remove('inline-flex'); }
      document.getElementById('my-orders-count').textContent = state.customer.loggedIn ? state.orders.filter(o=>o.phone===state.customer.phone).length : 0;
    }

    function switchStoreTab(t) {
      document.querySelectorAll('.stab-btn').forEach(b=>{const a=b.dataset.stab===t;b.classList.toggle('nav-active',a);if(b.id!=='nav-tab-roleportal'){b.classList.toggle('bg-slate-100',!a);b.classList.toggle('text-slate-700',!a);}});
      document.querySelectorAll('.spanel').forEach(p=>p.classList.toggle('hidden',p.id!==`spanel-${t}`));
    }
    function switchAdminTab(t) {
      state.adminTab=t; if(t==='quotes_mgr') loadQuotes();
            document.querySelectorAll('.apanel').forEach(p=>p.classList.toggle('hidden',p.id!==`apanel-${t}`));
    }

    function init() {
      document.querySelectorAll('.stab-btn').forEach(b=>b.addEventListener('click',()=>switchStoreTab(b.dataset.stab)));
            document.querySelectorAll('.close-m').forEach(b=>b.addEventListener('click',()=>closeM(b.dataset.close)));

      // Universal Post-Add Modal
      document.getElementById('after-add-more-btn')?.addEventListener('click',()=>{closeM('modal-after-add');switchStoreTab(state.lastAddContext);});
      document.getElementById('after-add-checkout-btn')?.addEventListener('click',()=>{closeM('modal-after-add');openReviewAndCheckout();});
      document.getElementById('cart-add-another-btn')?.addEventListener('click',()=>switchStoreTab('print'));

      // Print Events
      document.getElementById('clear-pdf-btn')?.addEventListener('click', () => {
        resetPrintOptions('ارفع ملف PDF لعدّ صفحاته تلقائياً');
        showToast('تم حذف الملف وإعادة ضبط الخيارات');
      });
      document.getElementById('addon-pagenum-chk')?.addEventListener('change', e => { state.print.addPageNum = e.target.checked; renderPrintTab(); });

      document.getElementById('pdf-input')?.addEventListener('change', async e => {
        const f = e.target.files[0]; if (!f) return;
        if (!f.name.toLowerCase().endsWith('.pdf')) { showToast('يُسمح بملفات PDF فقط!'); e.target.value = ''; return; }
        document.getElementById('p-file-title').textContent = `⏳ جاري فحص صفحات ${f.name} واكتشاف اللغة...`;
        try {
          const buf = await f.arrayBuffer();
          const hdr = new TextDecoder('ascii').decode(buf.slice(0, 5));
          if (hdr !== '%PDF-') { showToast('ملف PDF غير صالح — تم رفضه أمنياً'); resetPrintOptions(); return; }

          // 1) Accurate page count, orientation, and Arabic/English detection via PDF.js (works on 825+ pages!)
          let pageCount = 0, orient = 'portrait', detectedDir = 'rtl';
          await ensurePdfJsLoaded().catch(()=>{});
          if (window.pdfjsLib) {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            const pdf = await window.pdfjsLib.getDocument({ data: new Uint8Array(buf.slice(0)) }).promise;
            pageCount = pdf.numPages;
            const p1Obj = await pdf.getPage(1);
            const vp = p1Obj.getViewport({ scale: 1 });
            orient = vp.width > vp.height ? 'landscape' : 'portrait';
            try {
              const txt = await p1Obj.getTextContent();
              const sample = txt.items.map(x => x.str).join(' ');
              const arCount = (sample.match(/[\u0600-\u06FF]/g) || []).length;
              const enCount = (sample.match(/[A-Za-z]/g) || []).length;
              if (enCount > arCount * 1.5 && enCount > 10) detectedDir = 'ltr';
              else detectedDir = 'rtl';
            } catch(_) {}
          } else {
            pageCount = estimatePdfPages(buf);
          }

          state.print.fileLoaded = true;
          state.print.fileName = f.name;
          state.print.pages = pageCount || 1;
          state.print.orient = orient;
          state.print.bindDir = detectedDir;
          state.print.blankPages = 0;
          state.print.pdfR2Key = null; state.print.uploading = true;
          document.getElementById('p-file-title').textContent = `⏳ جاري حفظ ${f.name} (${state.print.pages} صفحة) ...`;
          renderPrintTab();

          // 2) Upload to private Cloudflare R2 (Direct Presigned PUT for large files > 3.5MB, or API route for small files)
          let uploaded = false;
          if (f.size <= 3.8 * 1024 * 1024) {
            const fd = new FormData(); fd.append('file', f);
            const res = await fetch('/api/upload-pdf', { method: 'POST', body: fd });
            const d = await res.json();
            if (res.ok && d.ok && d.key) { state.print.pdfR2Key = d.key; uploaded = !!d.uploadedToR2; }
          } else {
            const pr = await fetch('/api/upload-pdf/presign', {
              method: 'POST', headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ fileName: f.name, fileSize: f.size })
            });
            const pd = await pr.json();
            if (pr.ok && pd.ok && pd.uploadUrl) {
              const putRes = await fetch(pd.uploadUrl, { method: 'PUT', headers: { 'Content-Type': 'application/pdf' }, body: f });
              if (putRes.ok) { state.print.pdfR2Key = pd.key; uploaded = true; }
            }
          }
          state.print.uploading = false;
          const langLabel = detectedDir === 'rtl' ? 'عربي (يمين)' : 'إنجليزي (يسار)';
          document.getElementById('p-file-title').textContent = `✓ ${f.name}`;
          document.getElementById('p-file-meta').textContent = `${state.print.pages} صفحة • اتجاه تلقائي: ${langLabel} • ${uploaded ? 'تم رفع الملف بنجاح ✓' : 'تم الفحص بنجاح'}`;
          renderPrintTab();
          showToast(`تم فحص الملف (${state.print.pages} صفحة — ${langLabel}) بنجاح!`);
        } catch (err) {
          showToast('تعذّر قراءة ملف PDF — تأكد أنه غير محمي بكلمة مرور');
          resetPrintOptions();
        }
      });
      document.querySelectorAll('.spdf-btn').forEach(b=>b.addEventListener('click',()=>{
        state.print.fileLoaded=true;state.print.fileName=b.dataset.sname;state.print.pages=parseInt(b.dataset.spages,10);state.print.orient=b.dataset.sorient;state.print.blankPages=parseInt(b.dataset.sblank,10);
        state.print.bindDir=b.dataset.sname.includes('English')?'ltr':'rtl';
        document.getElementById('p-file-title').textContent=`✓ ${state.print.fileName}`; renderPrintTab();
      }));
      document.querySelectorAll('.bdir-btn').forEach(b=>b.addEventListener('click',()=>{state.print.bindDir=b.dataset.bdir;renderPrintTab();}));
      document.getElementById('remove-blank-pages-btn')?.addEventListener('click',()=>{state.print.pages=Math.max(1,state.print.pages-state.print.blankPages);state.print.blankPages=0;renderPrintTab();});
      document.getElementById('p-color-sel')?.addEventListener('change',e=>{state.print.color=e.target.value;renderPrintTab();});
      document.getElementById('p-sides-sel')?.addEventListener('change',e=>{state.print.sides=e.target.value;renderPrintTab();});
      document.getElementById('p-size-sel')?.addEventListener('change',e=>{state.print.size=e.target.value;renderPrintTab();});
      document.getElementById('p-slides-select')?.addEventListener('change',e=>{state.print.slides=parseInt(e.target.value,10);renderPrintTab();});
      document.getElementById('p-copy-minus')?.addEventListener('click',()=>{state.print.copies=Math.max(1,state.print.copies-1);document.getElementById('p-copies').value=state.print.copies;renderPrintTab();});
      document.getElementById('p-copy-plus')?.addEventListener('click',()=>{state.print.copies=clampInt(state.print.copies+1,1,5000);document.getElementById('p-copies').value=state.print.copies;renderPrintTab();});
      document.getElementById('p-copies')?.addEventListener('input',e=>{state.print.copies=clampInt(e.target.value,1,5000);e.target.value=state.print.copies;renderPrintTab();});
      document.getElementById('addon-frame-chk')?.addEventListener('change',e=>{state.print.addFrame=e.target.checked;renderPrintTab();});
      document.getElementById('addon-secret-chk')?.addEventListener('change',e=>{state.print.addSecret=e.target.checked;renderPrintTab();});

      // Studio Focus-Safe Listeners!
      document.querySelectorAll('.stmode-btn').forEach(b=>b.addEventListener('click',()=>{state.studio.mode=b.dataset.stmode;renderStudioControls();}));
      document.querySelectorAll('.stsrc-btn').forEach(b=>b.addEventListener('click',()=>{state.studio.src=b.dataset.stsrc;renderStudioControls();}));
      document.getElementById('st-name-inp')?.addEventListener('input',e=>{
        const words = e.target.value.trimStart().split(/\s+/);
        if (words.length > 3) { e.target.value = words.slice(0, 3).join(' '); showToast('الحد الأقصى لاسم الطالب 3 كلمات فقط لتنسيق الاستيكر'); }
        state.studio.studentName = e.target.value;
        updateStudioPreviewOnly();
      });
      document.getElementById('st-grade-inp')?.addEventListener('input',e=>{state.studio.grade=e.target.value;updateStudioPreviewOnly();});
      document.getElementById('st-extra-inp')?.addEventListener('input',e=>{if(state.studio.mode==='stickers')state.studio.school=e.target.value;else state.studio.subject=e.target.value;updateStudioPreviewOnly();});
      document.getElementById('st-qty-inp')?.addEventListener('input',e=>{state.studio.qty=clampInt(e.target.value,1,200);e.target.value=state.studio.qty;updateStudioPreviewOnly();});
      document.getElementById('st-photo-inp')?.addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>{state.studio.photoUrl=ev.target.result;renderStudioControls();};r.readAsDataURL(f);});
      document.getElementById('st-rm-photo')?.addEventListener('click',()=>{state.studio.photoUrl=null;renderStudioControls();});
      document.getElementById('st-custom-inp')?.addEventListener('change', async e => {
        const f = e.target.files[0]; if (!f) return;
        state.studio.customFileName = f.name;
        const r = new FileReader();
        r.onload = ev => { state.studio.customDesignUrl = ev.target.result; document.getElementById('st-custom-lbl').textContent = '✓ جاري رفع التصميم...'; updateStudioPreviewOnly(); };
        r.readAsDataURL(f);
        try {
          const pr = await fetch('/api/upload-pdf/presign', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ fileName: f.name, fileSize: f.size, kind: f.name.toLowerCase().endsWith('.pdf') ? 'pdf' : 'image' }) });
          const pd = await pr.json();
          if (pr.ok && pd.ok && pd.uploadUrl) {
            const up = await fetch(pd.uploadUrl, { method:'PUT', headers:{'Content-Type': pd.contentType}, body: f });
            if (up.ok) { state.studio.pdfR2Key = pd.key; document.getElementById('st-custom-lbl').textContent = '✓ تم رفع التصميم بنجاح'; }
          }
        } catch(err) {}
      });
      document.getElementById('add-studio-btn')?.addEventListener('click',()=>{
        const S=state.studio, nb=CFG.studio.notebooks.find(x=>x.id===S.nbId)||CFG.studio.notebooks[1];
        if(S.src==='custom'&&!S.customDesignUrl){showToast('ارفع صورة التصميم أولاً');return;}
        if(S.src==='template'&&!S.studentName.trim()){showToast('يرجى كتابة اسم الطالب أولاً');document.getElementById('st-name-inp')?.focus();return;}
        const uPre=S.mode==='stickers'?CFG.studio.stickerSheetPrice:(CFG.studio.coverPrice+nb.price);
        const title=S.mode==='stickers'?`استيكرات أسماء (24 حبة) — ${S.studentName}`:`دفتر (${nb.name}) بغلاف مخصص`;
        addCart({id:'st-'+Date.now(),itemType:'studio',studioConfig:{mode:S.mode,nbId:S.nbId},pdfR2Key:S.pdfR2Key||null,title,meta:S.src==='custom'?'تصميمك الجاهز':'قالب فني',imgUrl:S.src==='custom'?S.customDesignUrl:S.photoUrl,fileName:S.customFileName||'استوديو.pdf',unitPreVat:uPre,qty:S.qty},'studio',title);
      });

      // Large Format Focus-Safe Listeners!
      document.querySelectorAll('.ltype-btn').forEach(b=>b.addEventListener('click',()=>{
        state.large.type=b.dataset.ltype;
        document.querySelectorAll('.ltype-btn').forEach(x=>x.classList.toggle('opt-active',x.dataset.ltype===state.large.type));
        document.getElementById('lsub-plans').classList.toggle('hidden',state.large.type!=='plans');
        document.getElementById('lsub-wide').classList.toggle('hidden',state.large.type!=='wide');
        document.getElementById('lsub-boards').classList.toggle('hidden',state.large.type!=='boards');
        updateLargeCalculations();
      }));
      document.getElementById('large-pdf-input')?.addEventListener('change', async e => {
        const f = e.target.files[0]; if (!f) return;
        if (f.type.startsWith('image/')) {
          const isFoam = state.large.boardId && state.large.boardId.startsWith('foam');
          if (!isFoam) {
            state.large.fileLoaded = false; state.large.fileName = ''; state.large.boardImgUrl = null; state.large.planPages = 0;
            updateLargeCalculations();
            showToast('المخططات والبنر والاستيكر والرول أب تقبل ملفات PDF فقط لضمان دقة الطباعة (الصور متاحة للوحات الفلين فقط)');
            e.target.value = '';
            return;
          }
        }
        state.large.fileLoaded = true; state.large.fileName = f.name; state.large.pdfR2Key = null;
        (async () => {
          try {
            const pr = await fetch('/api/upload-pdf/presign', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ fileName: f.name, fileSize: f.size, kind: f.type.startsWith('image/') ? 'image' : 'pdf' }) });
            const pd = await pr.json();
            if (pr.ok && pd.ok && pd.uploadUrl) {
              const up = await fetch(pd.uploadUrl, { method:'PUT', headers:{'Content-Type': pd.contentType}, body: f });
              if (up.ok) state.large.pdfR2Key = pd.key;
            }
          } catch(err) {}
        })();
        if (f.type.startsWith('image/')) {
          const r = new FileReader();
          r.onload = ev => {
            const img = new Image();
            img.onload = () => {
              state.large.boardImgUrl = ev.target.result;
              state.large.boardOrient = img.width > img.height ? 'landscape' : 'portrait';
              state.large.planPages = 1;
              updateLargeCalculations();
              showToast(`✓ تم عرض التصميم (${state.large.boardOrient==='landscape'?'عرضي':'طولي'}) في المعاينة!`);
            };
            img.src = ev.target.result;
          };
          r.readAsDataURL(f);
          return;
        }
        try {
          const buf = await f.arrayBuffer();
          await ensurePdfJsLoaded().catch(() => {});
          if (window.pdfjsLib) {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            const pdf = await window.pdfjsLib.getDocument({ data: new Uint8Array(buf.slice(0)) }).promise;
            state.large.planPages = pdf.numPages;
            const p1 = await pdf.getPage(1);
            const vp = p1.getViewport({ scale: 1 });
            state.large.boardOrient = vp.width > vp.height ? 'landscape' : 'portrait';
            const scale = Math.min(1.5, 420 / Math.max(vp.width, vp.height));
            const vp2 = p1.getViewport({ scale });
            const canvas = document.createElement('canvas');
            canvas.width = vp2.width; canvas.height = vp2.height;
            await p1.render({ canvasContext: canvas.getContext('2d'), viewport: vp2 }).promise;
            state.large.boardImgUrl = canvas.toDataURL('image/jpeg', 0.85);
            updateLargeCalculations();
            showToast(`✓ تم فحص الملف (${pdf.numPages} صفحة — ${state.large.boardOrient==='landscape'?'عرضي':'طولي'}) وعرضه في المعاينة!`);
            return;
          }
          state.large.planPages = estimatePdfPages(buf);
          updateLargeCalculations();
        } catch(err) { showToast('تعذّر قراءة ملف التصميم'); }
      });
      document.querySelectorAll('.slarge-btn').forEach(b=>b.addEventListener('click',()=>{state.large.fileLoaded=true;state.large.fileName=b.dataset.lsname;state.large.planPages=parseInt(b.dataset.lspages,10);updateLargeCalculations();}));
      document.querySelectorAll('.lps-b').forEach(b=>b.addEventListener('click',()=>{state.large.planSize=b.dataset.ps;document.querySelectorAll('.lps-b').forEach(x=>x.classList.toggle('opt-active',x.dataset.ps===state.large.planSize));updateLargeCalculations();}));
      document.querySelectorAll('.lpc-b').forEach(b=>b.addEventListener('click',()=>{state.large.planColor=b.dataset.pc;document.querySelectorAll('.lpc-b').forEach(x=>x.classList.toggle('opt-active',x.dataset.pc===state.large.planColor));updateLargeCalculations();}));
      document.getElementById('lp-copies-inp')?.addEventListener('input',e=>{state.large.planCopies=clampInt(e.target.value,1,500);e.target.value=state.large.planCopies;updateLargeCalculations();});
      document.querySelectorAll('.lwk-b').forEach(b=>b.addEventListener('click',()=>{state.large.wideKind=b.dataset.wk;document.querySelectorAll('.lwk-b').forEach(x=>x.classList.toggle('opt-active',x.dataset.wk===state.large.wideKind));updateLargeCalculations();}));
      document.getElementById('sticker-cut-chk')?.addEventListener('change',e=>{state.large.stickerCut=e.target.checked;updateLargeCalculations();});
      document.getElementById('lw-w-inp')?.addEventListener('input',e=>{state.large.wideW=Math.max(10,parseFloat(e.target.value)||10);updateLargeCalculations();});
      document.getElementById('lw-h-inp')?.addEventListener('input',e=>{state.large.wideH=Math.max(10,parseFloat(e.target.value)||10);updateLargeCalculations();});
      document.getElementById('lw-q-inp')?.addEventListener('input',e=>{state.large.wideQty=clampInt(e.target.value,1,200);e.target.value=state.large.wideQty;updateLargeCalculations();});
      document.getElementById('lb-q-inp')?.addEventListener('input',e=>{state.large.boardQty=clampInt(e.target.value,1,200);e.target.value=state.large.boardQty;updateLargeCalculations();});
      document.getElementById('add-lb-btn')?.addEventListener('click',()=>{const b=CFG.boards.find(x=>x.id===state.large.boardId);addCart({id:'bd-'+Date.now(),itemType:'board',boardConfig:{boardId:b.id,qty:state.large.boardQty},pdfR2Key:state.large.pdfR2Key||null,title:b.name,meta:`${state.large.boardQty} ${b.unit}`,fileName:state.large.fileName||'تصميم.pdf',unitPreVat:b.price*state.large.boardQty},'large',b.name);});

      // Packages, Group Print, Gift Cards, Refer-a-Friend, Curricula, Notes
      document.getElementById('open-create-group-btn')?.addEventListener('click',()=>openM('modal-create-group'));
      document.getElementById('create-group-form')?.addEventListener('submit',e=>{
        e.preventDefault();
        const id='GRP-'+(101+state.groupRooms.length);
        state.groupRooms.unshift({id,title:document.getElementById('cg-title').value,joined:1,target:parseInt(document.getElementById('cg-target').value,10)||20,price:parseFloat(document.getElementById('cg-price').value)||15});
        closeM('modal-create-group'); renderGroupRooms(); showToast(`تم إنشاء غرفة التجميع ${id} وهي جاهزة للمشاركة!`);
      });
      document.getElementById('gen-friend-code-btn')?.addEventListener('click',()=>{
        if(!state.customer.refCode){const c='FRND-'+Math.floor(100+Math.random()*900);state.customer.refCode=c;CFG.coupons.push({code:c,pct:5,note:'كود دعوة صديق',ownerPhone:state.customer.phone||'055'});}
        const r=document.getElementById('student-ref-result'); r.classList.remove('hidden'); r.textContent=`كود الدعوة الخاص بك: ${state.customer.refCode} — أرسله لصديقك ليدخله في مراجعة السلة!`;
      });
      document.querySelectorAll('.recharge-btn').forEach(b=>b.addEventListener('click',()=>{ if(!state.customer.loggedIn){ showToast('يرجى تسجيل الدخول أولاً — الشحن الإلكتروني يُفعّل مع بوابة الدفع قريباً'); openAccountModal(); return; } showToast('شحن المحفظة الإلكتروني يُفعّل تلقائياً مع ربط بوابة الدفع قريباً'); }));
      document.querySelectorAll('.buy-gift-btn').forEach(b=>b.addEventListener('click',()=>{
        if(!state.customer.loggedIn){ showToast('يرجى تسجيل الدخول أولاً لإصدار بطاقة هدية'); openAccountModal(); return; }
        showToast('بطاقات الإهداء تُصدر وتُفعّل عبر السيرفر فور تفعيل بوابة الدفع الإلكتروني قريباً');
      }));

      document.querySelectorAll('.stage-btn').forEach(b=>b.addEventListener('click',()=>{state.curricula.stage=b.dataset.stage;renderCurriculaTab();}));
      document.getElementById('curr-grade-select')?.addEventListener('change',e=>{state.curricula.grade=e.target.value;renderCurriculaTab();});
      document.getElementById('curr-color-select')?.addEventListener('change',e=>{state.curricula.color=e.target.value;renderCurriculaTab();});
      document.getElementById('curr-bind-select')?.addEventListener('change',e=>{state.curricula.binding=e.target.value;renderCurriculaTab();});
      document.getElementById('add-kid-form')?.addEventListener('submit',e=>{e.preventDefault();state.customer.kids.push({name:document.getElementById('kid-name-inp').value.trim(),grade:document.getElementById('kid-grade-inp').value});document.getElementById('kid-name-inp').value='';renderCurriculaTab();});
      document.getElementById('add-family-cart-btn')?.addEventListener('click',()=>state.customer.kids.forEach(k=>addCart({id:'fam-'+Date.now()+Math.random(),itemType:'family_pack',dedupeKey:`fam_${k.name}_${k.grade}`,title:`باقة مناهج ${k.name} (${k.grade})`,meta:'سلة العائلة',fileName:`مناهج.pdf`,unitPreVat:95},'curricula',`مناهج ${k.name}`)));
      document.getElementById('notes-search')?.addEventListener('input',renderNotesTab);
      document.getElementById('open-wishlist-btn')?.addEventListener('click',()=>openM('modal-wishlist'));
      document.getElementById('wishlist-form')?.addEventListener('submit',e=>{e.preventDefault();state.wishlist.unshift({id:'w-'+Date.now(),title:document.getElementById('wl-title').value,school:document.getElementById('wl-school').value,teacher:document.getElementById('wl-teacher').value,phone:document.getElementById('wl-phone').value,votes:1});closeM('modal-wishlist');showToast('تم الإرسال لرادار الإدارة!');});

      document.getElementById('open-pdf-merge-btn')?.addEventListener('click',()=>openM('modal-merge'));
      document.getElementById('run-merge-btn')?.addEventListener('click',()=>{state.print.fileLoaded=true;state.print.fileName='ملف_مدمج.pdf';state.print.pages=64;document.getElementById('p-file-title').textContent='✓ ملف_مدمج.pdf';closeM('modal-merge');renderPrintTab();});
      document.getElementById('cart-clear-btn')?.addEventListener('click',()=>{state.cart=[];renderCart();renderCurriculaTab();renderNotesTab();});
      document.getElementById('go-cart-review-btn')?.addEventListener('click',openReviewAndCheckout);
      document.getElementById('open-review-top-btn')?.addEventListener('click',()=>{if(state.cart.length)openReviewAndCheckout();else showToast('السلة فارغة');});
      document.getElementById('open-my-orders-btn')?.addEventListener('click',openMyOrdersModal);
      document.getElementById('open-account-btn')?.addEventListener('click',openAccountModal);
      document.getElementById('do-print-btn')?.addEventListener('click',()=>window.print());

      renderTopBars(); renderAccountUI(); renderRolePortal(); renderPrintTab(); renderStudioControls(); renderCurriculaTab(); renderNotesTab(); updateLargeCalculations(); renderGroupRooms(); renderCart(); 
    }
    // =========================================================================
    // Live Cloud Bridge (Supabase + Cloudflare R2 + /admin direct route)
    // =========================================================================
    async function syncLiveCloud() {
            try {
        const hRes = await fetch('/api/health'); const oRes = { json: async () => ({ ok: false, orders: [] }) };
        const health = await hRes.json();
        const oData = await oRes.json();
        
        if (oData && oData.ok && Array.isArray(oData.orders) && oData.orders.length > 0) {
          const liveOrders = oData.orders.map(r => ({
            id: r.order_code,
            dbId: r.id,
            pin: String(r.pickup_pin || '').trim(),
            createdAt: new Date(r.created_at).toLocaleString('ar-SA', { dateStyle: 'short', timeStyle: 'short' }), createdTs: new Date(r.created_at).getTime(), receiptR2Key: r.transfer_receipt_r2_key || null,
            customerName: r.customer_name,
            phone: r.customer_phone,
            fulfillmentType: r.fulfillment_type,
            fulfillmentLabel: (r.shipping_address && r.shipping_address.label) ? r.shipping_address.label : (r.fulfillment_type === 'pickup' ? 'استلام من المركز' : 'توصيل'),
            payment: r.payment_method === 'bank_transfer' ? 'تحويل بنكي' : 'مدفوع',
            receiptName: r.transfer_receipt_r2_key || null,
            status: r.status,
            preVat: Number(r.subtotal_pre_vat || 0),
            vat: Number(r.vat_amount || 0),
            totalIncVat: Number(r.total_inc_vat || 0),
            deliveredBy: '',
            b2b: r.b2b_invoice_data || null,
            items: (r.order_items || []).map(it => ({
              title: it.title,
              meta: it.specs_summary,
              qty: it.quantity,
              pdfR2Key: it.pdf_r2_key || null,
              fileName: it.pdf_r2_key ? 'ملف PDF محفوظ في R2' : 'ملف.pdf'
            }))
          }));
          state.orders = liveOrders;
          
        }
      } catch (e) { /* silent offline fallback */ }
    }
    window.downloadPrivatePdf = async function(key) {
      if (!key) { showToast('هذا الطلب تجريبي بدون ملف مرفوع في R2'); return; }
      try {
        const r = await fetch('/api/admin/presign-pdf?key=' + encodeURIComponent(key));
        const d = await r.json();
        if (d.ok && d.url) window.open(d.url, '_blank');
        else showToast(d.error || 'تعذّر فتح الملف');
      } catch(e) { showToast('تعذّر الاتصال بخادم الملفات'); }
    };
    // init() moved to bottom of script after all declarations!

    // =========================================================================
    // V6 Upgrades: Teacher Markup (75%/25%), Custom Quotes, Quick Track, R2 Filename Download
    // =========================================================================
    window.downloadPrivatePdf = async function(key, downloadName) {
      if (!key) { showToast('هذا الطلب تجريبي بدون ملف مرفوع في R2'); return; }
      try {
        const qs = 'key=' + encodeURIComponent(key) + (downloadName ? '&downloadName=' + encodeURIComponent(downloadName) : '');
        const r = await fetch('/api/admin/presign-pdf?' + qs);
        const d = await r.json();
        if (d.ok && d.url) window.open(d.url, '_blank');
        else showToast(d.error || 'تعذّر فتح الملف');
      } catch(e) { showToast('تعذّر الاتصال بخادم الملفات'); }
    };

    // Quick Order Tracker on Home Tab
    const qtBtn = document.getElementById('quick-track-btn');
    if (qtBtn) qtBtn.addEventListener('click', async () => {
      const code = document.getElementById('quick-track-code').value.trim().toUpperCase();
      const last4 = document.getElementById('quick-track-phone').value.trim();
      const box = document.getElementById('quick-track-result');
      if (!code || last4.length < 4) { showToast('أدخل رقم الطلب وآخر 4 أرقام من الجوال'); return; }
      box.classList.remove('hidden'); box.textContent = 'جاري البحث عن الطلب...';
      try {
        const res = await fetch('/api/orders?code=' + encodeURIComponent(code) + '&phoneLast4=' + encodeURIComponent(last4));
        const d = await res.json();
        const found = (d.orders && d.orders[0]) || state.orders.find(o => o.id === code && String(o.phone || '').endsWith(last4));
        if (!found) { box.textContent = 'لم يتم العثور على طلب مطابق لرقم الطلب وآخر 4 أرقام من الجوال.'; return; }
        const stKey = found.status || 'new';
        const stLbl = (STATUS[stKey] && STATUS[stKey].label) ? STATUS[stKey].label : stKey;
        const trk = found.tracking_number ? ` • رقم التتبع: <span class="font-mono">${esc(found.tracking_number)}</span>` : '';
        box.innerHTML = `✓ الطلب <strong>${esc(found.order_code || found.id)}</strong> — الحالة: <span class="text-emerald-700 font-black">${esc(stLbl)}</span> • الإجمالي: <strong>${fmt(found.total_inc_vat ?? found.totalIncVat)} ر.س</strong>${trk}`;
      } catch(e) { box.textContent = 'تعذّر الاتصال بالخادم حالياً.'; }
    });

    // Custom Quote System (Customer Submit + Admin Pricing + Customer Pay Online)
    async function loadQuotes() {
      const codeEl = document.getElementById('lookup-qt-code');
      const l4El = document.getElementById('lookup-qt-last4');
      const code = codeEl ? codeEl.value.trim().toUpperCase() : '';
      const last4 = l4El ? l4El.value.trim() : '';
      if (!code || last4.length < 4) { renderQuotesUI(); return; }
      try {
        const r = await fetch('/api/quotes?code=' + encodeURIComponent(code) + '&phoneLast4=' + encodeURIComponent(last4));
        const d = await r.json();
        if (r.ok && d.ok && Array.isArray(d.quotes)) {
          state.quotes = d.quotes;
          renderQuotesUI();
          if (!d.quotes.length) showToast('لم يتم العثور على عرض سعر مطابق للرمز ورقم الجوال');
        }
      } catch(e) {}
    }

    function renderQuotesUI() {
      const cList = document.getElementById('customer-quotes-list');
      if (cList) {
        if (!state.quotes.length) {
          cList.innerHTML = '<div class="text-slate-400 py-3 text-center">لا توجد عروض أسعار مسجلة بعد.</div>';
        } else {
          cList.innerHTML = state.quotes.map(q => {
            const isQuoted = q.status === 'quoted' && Number(q.quoted_price_pre_vat) > 0;
            const totInc = isQuoted ? Number(q.quoted_price_pre_vat) * (1 + CFG.vatRate) : 0;
            const badge = q.status === 'paid' ? '<span class="rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 font-extrabold">تم السداد ✓</span>'
              : q.status === 'rejected' ? '<span class="rounded-full bg-rose-100 text-rose-800 px-2 py-0.5 font-extrabold">مرفوض / ملغي</span>'
              : isQuoted ? '<span class="rounded-full bg-sky-100 text-brand-900 px-2 py-0.5 font-extrabold">تم التسعير — جاهز للدفع</span>'
              : '<span class="rounded-full bg-amber-100 text-amber-900 px-2 py-0.5 font-extrabold">بانتظار التسعير</span>';
            return `<div class="rounded-xl border p-3 bg-slate-50/70 space-y-1.5 break-words">
              <div class="flex flex-wrap justify-between gap-2"><span class="font-black text-brand-900">${esc(q.quote_code)} — ${esc(q.title)} (الكمية: ${q.quantity})</span>${badge}</div>
              <div class="text-[11px] text-slate-600 break-words">${esc(q.details)}</div>
              ${q.admin_note ? `<div class="text-[11px] font-bold text-brand-800 break-words">ملاحظة الإدارة: ${esc(q.admin_note)}</div>` : ''}
              ${isQuoted ? `<div class="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t"><span class="font-black text-emerald-700">السعر المعتمد: ${fmt(q.quoted_price_pre_vat)} ر.س قبل الضريبة (${fmt(totInc)} ر.س شامل 15%)</span><div class="flex flex-wrap gap-1.5"><button type="button" data-printqt="${esc(q.id)}" class="print-qt-b rounded-xl bg-slate-800 hover:bg-slate-900 text-white px-3 py-1.5 font-bold">🖨️ عرض سعر رسمي</button><button type="button" data-payqt="${esc(q.id)}" class="pay-qt-b rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 font-black">قبول العرض وإتمام الدفع ←</button></div></div>` : ''}
            </div>`;
          }).join('');
          cList.querySelectorAll('.print-qt-b').forEach(b => b.addEventListener('click', () => {
            const q = state.quotes.find(x => x.id === b.dataset.printqt); if (!q) return;
            const pre = Number(q.quoted_price_pre_vat || 0), vat = pre * CFG.vatRate, inc = pre + vat;
            const titleEl = document.getElementById('print-modal-title');
            if (titleEl) titleEl.textContent = `عرض سعر رسمي — ${q.quote_code}`;
            const invEl = document.getElementById('print-area');
            if (invEl) {
              invEl.innerHTML = `
                <div class="space-y-3 text-xs">
                  <div class="flex justify-between items-start border-b pb-3">
                    <div><div class="text-base font-black text-brand-900">عرض سعر رسمي — ${esc(q.quote_code)}</div><div class="text-slate-500">مؤسسة مطابع يوسف علي الحسون للخدمات الطلابية</div><div class="text-[11px] text-slate-500">الرقم الضريبي: 300705675200003 • السجل التجاري: 1131020901</div></div>
                    <div class="text-left text-[11px]"><div>التاريخ: ${new Date(q.created_at || Date.now()).toLocaleDateString('ar-SA')}</div><div class="font-bold text-amber-700">صالح لمدة 7 أيام</div></div>
                  </div>
                  <div class="rounded-xl bg-slate-50 border p-3 space-y-1">
                    <div class="font-black text-brand-900">${esc(q.title)} (الكمية: ${q.quantity})</div>
                    <div class="text-slate-600">${esc(q.details)}</div>
                    ${q.admin_note ? `<div class="text-brand-800 font-bold">ملاحظة: ${esc(q.admin_note)}</div>` : ''}
                  </div>
                  <div class="rounded-xl border p-3 space-y-1 text-left">
                    <div>الإجمالي قبل الضريبة: <strong>${fmt(pre)} ر.س</strong></div>
                    <div>ضريبة القيمة المضافة 15%: <strong>${fmt(vat)} ر.س</strong></div>
                    <div class="text-base font-black text-emerald-700">الإجمالي شامل الضريبة: ${fmt(inc)} ر.س</div>
                  </div>
                </div>`;
              openM('modal-print');
            }
          }));
          cList.querySelectorAll('.pay-qt-b').forEach(b => b.addEventListener('click', () => {
            const q = state.quotes.find(x => x.id === b.dataset.payqt); if (!q) return;
            addCart({ id: 'qt-' + q.quote_code, itemType: 'quote', quoteCode: q.quote_code, title: `عرض سعر معتمد (${q.quote_code}): ${q.title}`, meta: `الكمية: ${q.quantity} • ${q.admin_note || 'تسعير خاص'}`, fileName: q.pdf_r2_key ? 'ملف العرض (R2)' : '', pdfR2Key: q.pdf_r2_key || null, unitPreVat: Number(q.quoted_price_pre_vat), qty: 1 }, 'quote', q.quote_code);
            openReviewAndCheckout();
          }));
        }
      }

    }

    const qtPdfInp = document.getElementById('qt-pdf-inp');
    if (qtPdfInp) qtPdfInp.addEventListener('change', async e => {
      const f = e.target.files[0]; if (!f) return;
      document.getElementById('qt-pdf-lbl').textContent = `⏳ جاري رفع ${f.name}...`;
      try {
        const pr = await fetch('/api/upload-pdf/presign', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ fileName: f.name, fileSize: f.size }) });
        const pd = await pr.json();
        if (pd.ok && pd.uploadUrl) {
          const putRes = await fetch(pd.uploadUrl, { method: 'PUT', headers: { 'Content-Type': 'application/pdf' }, body: f });
          if (putRes.ok) { state.quotePdfKey = pd.key; document.getElementById('qt-pdf-lbl').textContent = `✓ تم إرفاق ${f.name}`; return; }
        }
      } catch(err) {}
      document.getElementById('qt-pdf-lbl').textContent = `✓ ${f.name} (مرفق)`;
    });

    const subQtBtn = document.getElementById('submit-quote-btn');
    if (subQtBtn) subQtBtn.addEventListener('click', async () => {
      const customerName = document.getElementById('qt-name').value.trim();
      const customerPhone = document.getElementById('qt-phone').value.trim();
      const accountType = document.getElementById('qt-type').value;
      const title = document.getElementById('qt-title').value.trim();
      const quantity = parseInt(document.getElementById('qt-qty').value, 10) || 1;
      const details = document.getElementById('qt-details').value.trim();
      if (!customerName || !customerPhone || !title || !details) { showToast('يرجى تعبئة الاسم والجوال وعنوان وتفاصيل الطلب'); return; }
      subQtBtn.disabled = true; subQtBtn.textContent = 'جاري الإرسال...';
      try {
        const r = await fetch('/api/quotes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ customerName, customerPhone, accountType, title, quantity, details, pdfR2Key: state.quotePdfKey }) });
        const d = await r.json();
        if (d.ok && d.quote) {
          state.quotes.unshift(d.quote); renderQuotesUI(); showToast(`✓ تم إرسال طلب عرض السعر (${d.quote.quote_code}) للإدارة!`);
          document.getElementById('qt-title').value = ''; document.getElementById('qt-details').value = ''; state.quotePdfKey = null;
          loadQuotes();
        } else { showToast(d.error || 'تعذّر إرسال الطلب'); }
      } catch(e) { showToast('تعذّر الاتصال بالخادم'); }
      subQtBtn.disabled = false; subQtBtn.textContent = 'إرسال طلب عرض السعر للإدارة';
    });

    // =========================================================================
    // V7 Module: Full 12-Grade Saudi Curricula (Terms 1 & 2 + Admin Price/Cover)
    //            + Login-Gated Role-Tailored Packages & Gifts + Quotes Badge
    // =========================================================================
    const SAUDI_CURRICULA_V7 = (function(){
      try { const saved = localStorage.getItem('my_curricula_v7'); if (saved) return JSON.parse(saved); } catch(e){}
      const makeBooks = (arr) => arr.map((b,i) => ({ id: 'bk_' + b[0] + '_' + i, title: b[1], pages: b[2], customPrice: null, coverImg: null }));
      return {
        terms: { term1: true, term2: false },
        activeTerm: 'term1',
        grades: [
          { id:'g1', stage:'الابتدائية', name:'أول ابتدائي', books: makeBooks([['g1','لغتي',110],['g1','الرياضيات',120],['g1','العلوم',95],['g1','الدراسات الإسلامية',90],['g1','اللغة الإنجليزية (Top Goal)',85],['g1','المهارات الحياتية والأسرية',65]]) },
          { id:'g2', stage:'الابتدائية', name:'ثاني ابتدائي', books: makeBooks([['g2','لغتي',115],['g2','الرياضيات',125],['g2','العلوم',100],['g2','الدراسات الإسلامية',95],['g2','اللغة الإنجليزية',85],['g2','المهارات الحياتية والأسرية',65]]) },
          { id:'g3', stage:'الابتدائية', name:'ثالث ابتدائي', books: makeBooks([['g3','لغتي',125],['g3','الرياضيات',135],['g3','العلوم',110],['g3','الدراسات الإسلامية',105],['g3','اللغة الإنجليزية',90],['g3','المهارات الحياتية',70]]) },
          { id:'g4', stage:'الابتدائية', name:'رابع ابتدائي', books: makeBooks([['g4','لغتي الجميلة',130],['g4','الرياضيات',145],['g4','العلوم',125],['g4','الدراسات الإسلامية',115],['g4','الدراسات الاجتماعية',95],['g4','اللغة الإنجليزية',95],['g4','المهارات الرقمية',80]]) },
          { id:'g5', stage:'الابتدائية', name:'خامس ابتدائي', books: makeBooks([['g5','لغتي الجميلة',135],['g5','الرياضيات',150],['g5','العلوم',130],['g5','الدراسات الإسلامية',120],['g5','الدراسات الاجتماعية',100],['g5','اللغة الإنجليزية',95],['g5','المهارات الرقمية',85]]) },
          { id:'g6', stage:'الابتدائية', name:'سادس ابتدائي', books: makeBooks([['g6','لغتي الجميلة',140],['g6','الرياضيات',155],['g6','العلوم',135],['g6','الدراسات الإسلامية',125],['g6','الدراسات الاجتماعية',105],['g6','اللغة الإنجليزية',100],['g6','المهارات الرقمية',85]]) },
          { id:'m1', stage:'المتوسطة', name:'أول متوسط', books: makeBooks([['m1','لغتي الخالدة',150],['m1','الرياضيات',165],['m1','العلوم',155],['m1','الدراسات الإسلامية',135],['m1','الدراسات الاجتماعية',120],['m1','اللغة الإنجليزية (Super Goal 1)',115],['m1','المهارات الرقمية',95]]) },
          { id:'m2', stage:'المتوسطة', name:'ثاني متوسط', books: makeBooks([['m2','لغتي الخالدة',155],['m2','الرياضيات',170],['m2','العلوم',160],['m2','الدراسات الإسلامية',140],['m2','الدراسات الاجتماعية',125],['m2','اللغة الإنجليزية (Super Goal 2)',120],['m2','المهارات الرقمية',95]]) },
          { id:'m3', stage:'المتوسطة', name:'ثالث متوسط', books: makeBooks([['m3','لغتي الخالدة',160],['m3','الرياضيات',175],['m3','العلوم',165],['m3','الدراسات الإسلامية',145],['m3','الدراسات الاجتماعية',130],['m3','اللغة الإنجليزية (Super Goal 3)',120],['m3','المهارات الرقمية',100],['m3','التفكير الناقد',90]]) },
          { id:'h1', stage:'الثانوية', name:'أول ثانوي (المشتركة)', books: makeBooks([['h1','الرياضيات 1',185],['h1','الكيمياء 1',170],['h1','الفيزياء 1',175],['h1','الأحياء 1',165],['h1','اللغة الإنجليزية (Mega Goal 1)',140],['h1','الكفايات اللغوية',145],['h1','التقنية الرقمية 1',110],['h1','علم البيئة',120]]) },
          { id:'h2', stage:'الثانوية', name:'ثاني ثانوي (مسارات)', books: makeBooks([['h2','الرياضيات 2',190],['h2','الفيزياء 2',180],['h2','الكيمياء 2',175],['h2','الأحياء 2',170],['h2','اللغة الإنجليزية (Mega Goal 2)',145],['h2','التقنية الرقمية 2',115],['h2','اللياقة والثقافة الصحية',110],['h2','التوحيد / الفقه',120]]) },
          { id:'h3', stage:'الثانوية', name:'ثالث ثانوي (مسارات)', books: makeBooks([['h3','الرياضيات 3',195],['h3','الفيزياء 3',185],['h3','الكيمياء 3',180],['h3','علوم الأرض والفضاء',160],['h3','اللغة الإنجليزية (Mega Goal 3)',145],['h3','التقنية الرقمية 3',115],['h3','الدراسات الأدبية / اللغوية',135],['h3','البحث ومصادر المعلومات',105]]) }
        ]
      };
    })();
    function saveCurriculaV7(){ try{ localStorage.setItem('my_curricula_v7', JSON.stringify(SAUDI_CURRICULA_V7)); }catch(e){} }
    let selGradeId = 'g1';

    function renderCurriculaV7() {
      const panel = document.getElementById('spanel-curricula'); if (!panel) return;
      const term1On = SAUDI_CURRICULA_V7.terms.term1;
      const term2On = SAUDI_CURRICULA_V7.terms.term2;
      const curTerm = SAUDI_CURRICULA_V7.activeTerm;
      const curGrade = SAUDI_CURRICULA_V7.grades.find(g => g.id === selGradeId) || SAUDI_CURRICULA_V7.grades[0];
      let currColor = window._currColor || 'color';
      let currBind = window._currBind || 'spiral';
      const bookPrice = (b) => {
        if (b.customPrice && currColor === 'color' && currBind === 'spiral') return Number(b.customPrice);
        const pRate = CFG.printing.A4[currColor];
        const sheets = Math.ceil(b.pages / 2);
        const bCost = currBind === 'tape' ? 5 : (sheets <= 50 ? 5 : sheets <= 100 ? 7 : sheets <= 150 ? 10 : sheets <= 200 ? 15 : 20);
        return Number((b.pages * pRate + bCost).toFixed(2));
      };

      panel.innerHTML = `
        <div class="border-b pb-3 flex flex-wrap items-center justify-between gap-2">
          <div><h2 class="text-lg font-black text-brand-900">المناهج الدراسية السعودية (من أول ابتدائي حتى ثالث ثانوي)</h2>
          <p class="text-xs text-slate-500">اختر الفصل الدراسي والصف وأضف الكتب المطلوبة مباشرة للسلة</p></div>
          <div class="flex gap-1.5 text-xs">
            <button type="button" data-cterm="term1" class="cterm-b rounded-xl px-3.5 py-2 font-black border ${curTerm==='term1'?'bg-brand-900 text-white border-brand-900':'bg-white text-slate-700'}">الفصل الدراسي الأول ${term1On?'🟢':'🔒'}</button>
            <button type="button" data-cterm="term2" class="cterm-b rounded-xl px-3.5 py-2 font-black border ${curTerm==='term2'?'bg-brand-900 text-white border-brand-900':'bg-slate-100 text-slate-500'}">الفصل الدراسي الثاني ${term2On?'🟢':'(قريباً)'}</button>
          </div>
        </div>
        ${(curTerm==='term2' && !term2On) || (curTerm==='term1' && !term1On) ? `
          <div class="rounded-2xl bg-amber-50 border border-amber-300 p-8 text-center space-y-2">
            <div class="text-3xl">📚</div>
            <div class="text-base font-black text-amber-950">مناهج ${curTerm==='term2'?'الفصل الدراسي الثاني':'الفصل الدراسي الأول'} غير مفعّلة حالياً</div>
            <p class="text-xs text-amber-800">سيتم إتاحتها تلقائياً فور تفعيلها من إدارة مركز يوسف مع بداية الفصل الدراسي.</p>
          </div>
        ` : `
          <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-sky-50 border border-sky-200 p-2.5 text-xs">
            <div class="flex items-center gap-1.5"><span class="font-extrabold text-brand-900">الطباعة (A4 وش وضهر):</span>
              <button type="button" data-ccol="color" class="ccol-b rounded-lg px-2.5 py-1 font-extrabold border ${currColor==='color'?'bg-brand-900 text-white':'bg-white'}">ملون</button>
              <button type="button" data-ccol="bw" class="ccol-b rounded-lg px-2.5 py-1 font-extrabold border ${currColor==='bw'?'bg-brand-900 text-white':'bg-white'}">أبيض وأسود</button>
            </div>
            <div class="flex items-center gap-1.5"><span class="font-extrabold text-brand-900">التغليف:</span>
              <button type="button" data-cbnd="spiral" class="cbnd-b rounded-lg px-2.5 py-1 font-extrabold border ${currBind==='spiral'?'bg-brand-900 text-white':'bg-white'}">سلك</button>
              <button type="button" data-cbnd="tape" class="cbnd-b rounded-lg px-2.5 py-1 font-extrabold border ${currBind==='tape'?'bg-brand-900 text-white':'bg-white'}">شطرطون</button>
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${SAUDI_CURRICULA_V7.grades.map(g => `<button type="button" data-gid="${g.id}" class="cgrade-b rounded-xl px-2.5 py-1.5 text-[11px] font-extrabold border ${g.id===selGradeId?'bg-brand-900 text-white border-brand-900':'bg-slate-50 hover:bg-slate-100 text-slate-700'}">${g.name}</button>`).join('')}
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 pt-1">
            ${curGrade.books.map(b => {
              const pPre = bookPrice(b);
              return `<div class="rounded-2xl border bg-white p-3 flex flex-col justify-between gap-2 shadow-sm hover:border-brand-500 transition">
                <div class="space-y-2">
                  ${b.coverImg ? `<img src="${b.coverImg}" alt="${b.title}" class="w-full h-28 object-cover rounded-xl border"/>` : `<div class="w-full h-24 rounded-xl bg-gradient-to-br from-sky-100 to-indigo-100 border flex flex-col items-center justify-center text-center p-2"><div class="text-lg">📘</div><div class="text-[10px] font-black text-brand-900">${curGrade.name}</div></div>`}
                  <div class="text-xs font-black text-brand-900">${b.title}</div>
                  <div class="text-[10px] text-slate-500">${b.pages} صفحة • ${currColor==='color'?'ملون':'أبيض وأسود'} A4 + ${currBind==='spiral'?'سلك':'شطرطون'}</div>
                </div>
                <div class="flex items-center justify-between pt-2 border-t">
                  <span class="text-xs font-black text-emerald-700">${fmt(pPre*(1+CFG.vatRate))} ر.س</span>
                  <button type="button" data-addbk="${b.id}" class="addbk-b rounded-lg bg-brand-900 hover:bg-brand-800 text-white px-2.5 py-1 text-[11px] font-extrabold">+ للسلة</button>
                </div>
              </div>`;
            }).join('')}
          </div>
        `}`;
      panel.querySelectorAll('.cterm-b').forEach(b=>b.addEventListener('click',()=>{ SAUDI_CURRICULA_V7.activeTerm=b.dataset.cterm; renderCurriculaV7(); }));
      panel.querySelectorAll('.ccol-b').forEach(b=>b.addEventListener('click',()=>{ window._currColor=b.dataset.ccol; renderCurriculaV7(); }));
      panel.querySelectorAll('.cbnd-b').forEach(b=>b.addEventListener('click',()=>{ window._currBind=b.dataset.cbnd; renderCurriculaV7(); }));
      panel.querySelectorAll('.cgrade-b').forEach(b=>b.addEventListener('click',()=>{ selGradeId=b.dataset.gid; renderCurriculaV7(); }));
      panel.querySelectorAll('.addbk-b').forEach(b=>b.addEventListener('click',()=>{
        const bk = curGrade.books.find(x=>x.id===b.dataset.addbk); if(!bk) return;
        const pPre = bookPrice(bk);
        addCart({ id:'curr-'+bk.id+'-'+Date.now(), itemType:'curriculum', bookId:bk.id, pages:bk.pages, title:`كتاب ${bk.title} — ${curGrade.name}`, meta:`الترم الأول • ${bk.pages} صفحة • ملون سلك`, fileName:`${bk.title}_${curGrade.name}.pdf`, unitPreVat:pPre, qty:1 }, 'curricula', bk.title);
      }));
    }

    // Open Packages & Gifts for ALL visitors to browse — require login ONLY when purchasing!
    function updatePackagesGateV7() {
      const panel = document.getElementById('spanel-packages'); if (!panel) return;
      let banner = document.getElementById('packages-login-banner');
      if (!state.customer.loggedIn) {
        if (!banner) {
          banner = document.createElement('div');
          banner.id = 'packages-login-banner';
          banner.className = 'rounded-xl bg-sky-50 border border-sky-200 p-3 flex flex-wrap items-center justify-between gap-2 text-xs mb-3';
          banner.innerHTML = `<span class="font-bold text-brand-900">💡 يمكنك تصفح جميع الباقات والهدايا بحرية — ويُطلب تسجيل الدخول فقط عند إتمام الشراء لحفظ الرصيد في حسابك.</span><button type="button" data-act-store="open-account" class="rounded-lg bg-brand-900 text-white px-3 py-1.5 font-extrabold">تسجيل الدخول</button>`;
          panel.prepend(banner);
        }
        banner.classList.remove('hidden');
      } else if (banner) {
        banner.classList.add('hidden');
      }
      if (!panel.dataset.buyGuardBound) {
        panel.dataset.buyGuardBound = '1';
        panel.addEventListener('click', (ev) => {
          const btn = ev.target.closest('button');
          if (!btn || btn.closest('#packages-login-banner')) return;
          if (!state.customer.loggedIn) {
            ev.preventDefault(); ev.stopPropagation();
            showToast('سجّل دخولك أولاً لإتمام الشراء وحفظ الرصيد في حسابك');
            openAccountModal();
          }
        }, true);
      }
    }

    // Hook into renderCurriculaTab, renderAccountUI, renderAdminAll, renderQuotesUI
    const origRenderCurricula = renderCurriculaTab;
    renderCurriculaTab = function() { renderCurriculaV7(); };
    const origRenderAccountUI = renderAccountUI;
    renderAccountUI = function() { origRenderAccountUI(); updatePackagesGateV7(); };
    const origRenderAdminAll2 = renderAdminAll;
    renderAdminAll = function() {};
    const origRenderQuotesUI = renderQuotesUI;
    renderQuotesUI = function() {
      origRenderQuotesUI();
      const pendingQ = (state.quotes || []).filter(q => q.status === 'pending').length;
      const qTabBtn = document.getElementById('atab-quotes_mgr');
      if (qTabBtn) qTabBtn.innerHTML = `💼 عروض الأسعار الخاصة ${pendingQ > 0 ? `<span class="mr-1 rounded-full bg-rose-600 text-white px-1.5 py-0.5 text-[10px] font-black">${pendingQ}</span>` : ''}`;
    };

    renderCurriculaV7();
    updatePackagesGateV7();

    // Live Supabase Curricula Loader (syncs Admin price, pages, cover images & Term 1/2 to all customers!)
    async function syncLiveCurriculaFromSupabase() {
      try {
        const r = await fetch('/api/curricula');
        const d = await r.json();
        if (!r.ok || !d.ok || !Array.isArray(d.books) || !d.books.length) return;
        SAUDI_CURRICULA_V7.terms = d.terms || { term1: true, term2: false };
        const gradeOrder = ['أول ابتدائي','ثاني ابتدائي','ثالث ابتدائي','رابع ابتدائي','خامس ابتدائي','سادس ابتدائي','أول متوسط','ثاني متوسط','ثالث متوسط','أول ثانوي (المشتركة)','ثاني ثانوي (مسارات)','ثالث ثانوي (مسارات)'];
        const byGrade = {};
        d.books.forEach(b => {
          if (!byGrade[b.grade_name]) byGrade[b.grade_name] = { id: 'sg_' + b.grade_name, stage: b.stage, name: b.grade_name, books: [] };
          byGrade[b.grade_name].books.push({
            id: b.id, title: b.book_title, pages: Number(b.page_count || 100),
            customPrice: b.custom_price_pre_vat != null ? Number(b.custom_price_pre_vat) : null,
            coverImg: b.cover_image_url || null
          });
        
    async function loadLiveSettings() {
      try {
        const r = await fetch('/api/settings');
        const d = await r.json();
        if (!d || !d.ok || !d.settings) return;
        const S = d.settings;
        const pc = S.pricing_config || {};
        if (S.min_order_pre_vat != null) CFG.minOrderPreVat = Number(S.min_order_pre_vat);
        if (S.free_ship_buraydah_threshold != null) CFG.freeShipBuraydahThreshold = Number(S.free_ship_buraydah_threshold);
        if (S.rep_commission_pct != null) CFG.repCommissionPct = Number(S.rep_commission_pct);
        if (S.crowd_status) CFG.crowd = S.crowd_status;
        if (S.ship_qassim_rate != null) CFG.shipping.qassimRate = Number(S.ship_qassim_rate);
        if (S.ship_ksa_rate != null) CFG.shipping.ksaRate = Number(S.ship_ksa_rate);
        if (Array.isArray(d.districts) && d.districts.length) {
          CFG.buraydahDistricts = d.districts.map(x => ({ name: x.name, km: Number(x.approx_km || 5), price: Number(x.delivery_price || 20) }));
        }
        if (pc.printing) CFG.printing = pc.printing;
        if (pc.addons) {
          CFG.addons.pageNumPrice = Number(pc.addons.pageNum ?? 3);
          CFG.addons.framePrice = Number(pc.addons.frame ?? 3);
          CFG.addons.secretPrice = Number(pc.addons.secret ?? 10);
        }
        if (pc.binding?.A4) {
          const sp4 = pc.binding.A4.spiral || [5,7,10,15,20];
          const bA4 = CFG.binding.A4;
          const s4 = bA4.find(x => x.id === 'spiral');
          if (s4) s4.tiers = [{min:1,max:50,price:sp4[0]},{min:51,max:100,price:sp4[1]},{min:101,max:150,price:sp4[2]},{min:151,max:200,price:sp4[3]},{min:201,max:310,price:sp4[4]}];
          const t4 = bA4.find(x => x.id === 'tape'); if (t4) t4.price = Number(pc.binding.A4.tape ?? 5);
          const th4 = bA4.find(x => x.id === 'thread'); if (th4) th4.price = Number(pc.binding.A4.thread ?? 35);
          const tm4 = bA4.find(x => x.id === 'thermal'); if (tm4) tm4.price = Number(pc.binding.A4.thermal ?? 3);
        }
        if (pc.binding?.A3) {
          const sp3 = pc.binding.A3.spiral || [10,20,30];
          const bA3 = CFG.binding.A3;
          const s3 = bA3.find(x => x.id === 'spiral');
          if (s3) s3.tiers = [{min:1,max:100,price:sp3[0]},{min:101,max:200,price:sp3[1]},{min:201,max:300,price:sp3[2]}];
          const t3 = bA3.find(x => x.id === 'tape'); if (t3) t3.price = Number(pc.binding.A3.tape ?? 6);
          const th3 = bA3.find(x => x.id === 'thread'); if (th3) th3.price = Number(pc.binding.A3.thread ?? 40);
          const tm3 = bA3.find(x => x.id === 'thermal'); if (tm3) tm3.price = Number(pc.binding.A3.thermal ?? 6);
        }
        if (pc.plans) CFG.plans = pc.plans;
        if (pc.wide) {
          CFG.widePerSqm = Number(pc.wide.bannerPerSqm ?? 40);
          CFG.stickerPerSqm = Number(pc.wide.stickerPerSqm ?? 40);
          CFG.stickerCutPerSqm = Number(pc.wide.stickerCutPerSqm ?? 50);
        }
        if (pc.boards) {
          const rB = CFG.boards.find(x => x.id === 'rollup'); if (rB) rB.price = Number(pc.boards.rollup_85x200 ?? 150);
          const f50 = CFG.boards.find(x => x.id === 'foam50'); if (f50) f50.price = Number(pc.boards.foam_50x70 ?? 50);
          const f100 = CFG.boards.find(x => x.id === 'foam100'); if (f100) f100.price = Number(pc.boards.foam_100x70 ?? 70);
        }
        if (pc.studio) {
          CFG.studio.stickerSheetPrice = Number(pc.studio.stickerSheet24 ?? 12);
          CFG.studio.coverPrice = Number(pc.studio.notebookCoverThermal ?? 15);
          if (pc.studio.notebooks) {
            CFG.studio.notebooks.forEach(nb => {
              if (pc.studio.notebooks[nb.id] != null) nb.price = Number(pc.studio.notebooks[nb.id]);
            });
          }
        }
        const annEl = document.getElementById('live-announcement-bar');
        if (annEl) {
          if (S.announcement_text && S.announcement_text.trim()) {
            annEl.textContent = S.announcement_text.trim();
            annEl.classList.remove('hidden');
          } else {
            annEl.classList.add('hidden');
          }
        }
        if (pc.features) {
          const mapFeat = {
            studio: pc.features.enable_studio !== false,
            large: pc.features.enable_large !== false,
            quote: pc.features.enable_quotes !== false,
            curricula: pc.features.enable_curricula !== false,
            notes: pc.features.enable_notes !== false,
            packages: pc.features.enable_packages !== false,
          };
          const cvOn = pc.features.enable_cv !== false;
          document.getElementById('nav-link-cv')?.classList.toggle('hidden', !cvOn);
          document.getElementById('home-card-cv')?.classList.toggle('hidden', !cvOn);
        }
        if (pc.cv) {
          CFG.cv = { digitalPrice: Number(pc.cv.digitalPrice ?? 15), printPrice: Number(pc.cv.printPrice ?? 25) };
          Object.entries(mapFeat).forEach(([tab, on]) => {
            document.querySelectorAll(`[data-tab="${tab}"], [data-tab-jump="${tab}"]`).forEach(el => el.classList.toggle('hidden', !on));
          });
        }
        if (typeof renderPrintTab === 'function') renderPrintTab();
        if (typeof renderStudioControls === 'function') renderStudioControls();
        if (typeof updateLargeCalculations === 'function') updateLargeCalculations();
      } catch(e) {}
    }

    document.addEventListener('click', (e) => {
      const tj = e.target.closest('[data-tab-jump]');
      if (tj) { switchStoreTab(tj.dataset.tabJump); return; }
      const cp = e.target.closest('[data-copy-text]');
      if (cp) { navigator.clipboard.writeText(cp.dataset.copyText); showToast(cp.dataset.copyMsg || 'تم النسخ'); return; }
      const sa = e.target.closest('[data-act-store]');
      if (!sa) return;
      const a = sa.dataset.actStore;
      if (a === 'goto-orders') { closeM('modal-checkout'); openMyOrdersModal(); }
      else if (a === 'close-checkout') { closeM('modal-checkout'); }
      else if (a === 'goto-account') { closeM('modal-my-orders'); openAccountModal(); }
      else if (a === 'open-account') { openAccountModal(); }
    });
    loadLiveSettings();



    function getVisitorSessionId() {
      try {
        let sid = localStorage.getItem('my_visitor_sid');
        if (!sid || sid.length < 8) {
          sid = 'v_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
          localStorage.setItem('my_visitor_sid', sid);
        }
        return sid;
      } catch(e) {
        if (!window._mySid) window._mySid = 'v_' + Math.random().toString(36).slice(2, 12);
        return window._mySid;
      }
    }
    let _lastPulseTs = 0;
    async function sendAnalyticsPulse(cartCleared) {
      try {
        const now = Date.now();
        if (!cartCleared && (now - _lastPulseTs) < 8000) return;
        _lastPulseTs = now;
        const sub = state.cart.reduce((s,i)=>s+(i.unitPreVat*i.qty),0);
        const eff = sub > 0 ? Math.max(CFG.minOrderPreVat, sub) : 0;
        const totInc = eff > 0 ? eff * (1 + CFG.vatRate) : 0;
        const cName = (document.getElementById('co-name')?.value || state.customer.name || '').trim();
        const cPhone = (document.getElementById('co-phone')?.value || state.customer.phone || '').trim();
        await fetch('/api/analytics/pulse', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId: getVisitorSessionId(),
            pagePath: state.tab || 'home',
            cartCount: state.cart.length,
            totalIncVat: Number(totInc.toFixed(2)),
            itemsSummary: state.cart.map(i => `${i.title} (×${i.qty})`).join(' | ').slice(0, 280),
            customerName: cName,
            customerPhone: cPhone,
            cartCleared: !!cartCleared
          })
        });
      } catch(e) {}
    }
    setInterval(() => { if (!document.hidden) sendAnalyticsPulse(false); }, 30000);
    setTimeout(() => sendAnalyticsPulse(false), 1200);

});
        const sortedGrades = Object.values(byGrade).sort((a, b) => (gradeOrder.indexOf(a.name)===-1?99:gradeOrder.indexOf(a.name)) - (gradeOrder.indexOf(b.name)===-1?99:gradeOrder.indexOf(b.name)));
        if (sortedGrades.length) {
          SAUDI_CURRICULA_V7.grades = sortedGrades;
          if (!sortedGrades.some(g => g.id === selGradeId)) selGradeId = sortedGrades[0].id;
          renderCurriculaV7();
        }
      } catch(e) {}
    }
    syncLiveCurriculaFromSupabase();

    async function syncLiveNotesFromSupabase() {
      try {
        const r = await fetch('/api/notes');
        const d = await r.json();
        if (r.ok && d.ok && Array.isArray(d.notes) && d.notes.length) {
          state.notes = d.notes.map(n => ({
            id: n.id, title: n.title, cat: n.category || 'مذكرات عامة',
            pages: Number(n.page_count || 80), price: Number(n.price_pre_vat || 20),
            imgUrl: n.cover_image_url || null, desc: n.description || ''
          }));
          renderNotesTab();
        }
      } catch(e) {}
    }
    syncLiveNotesFromSupabase();

    const refQt1 = document.getElementById('refresh-quotes-btn'); if (refQt1) refQt1.addEventListener('click', loadQuotes);

    // Inject Teacher Markup Calculator (SAR or % with 25% Platform / 75% Teacher Split) inside Teacher Role Portal
    const origRenderRolePortal = renderRolePortal;
    renderRolePortal = function() {
      origRenderRolePortal();
      if (state.customer.role === 'teacher' && state.customer.verified) {
        const body = document.getElementById('roleportal-body');
        if (body && !document.getElementById('teacher-markup-box')) {
          const box = document.createElement('div');
          box.id = 'teacher-markup-box';
          box.className = 'rounded-2xl border-2 border-brand-900/15 bg-sky-50/40 p-4 space-y-3 mt-3 text-xs';
          box.innerHTML = `
            <div class="font-black text-brand-900 text-sm">📘 تسعير مذكرة المعلم وحساب صافي الربح (75% للمعلم / ${CFG.addons.teacherPlatformFeePct}% للمنصة من العمولة المضافة)</div>
            <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
              <div><label class="block text-[10px] font-bold text-slate-600 mb-1">تكلفة الطباعة الأساسية (ر.س)</label><input id="tm-base" type="number" min="1" value="10" class="w-full rounded-xl border bg-white p-2 font-black" /></div>
              <div><label class="block text-[10px] font-bold text-slate-600 mb-1">نوع العمولة المضافة</label><select id="tm-mode" class="w-full rounded-xl border bg-white p-2 font-bold"><option value="none">بدون عمولة (بسعر الطباعة فقط)</option><option value="sar" selected>مبلغ ثابت بالريال (+ر.س)</option><option value="pct">نسبة مئوية (+%)</option></select></div>
              <div><label class="block text-[10px] font-bold text-slate-600 mb-1">قيمة العمولة (ريال أو %)</label><input id="tm-val" type="number" min="0" value="10" class="w-full rounded-xl border bg-white p-2 font-black" /></div>
              <div class="flex items-end"><button id="tm-publish-btn" type="button" class="w-full rounded-xl bg-brand-900 text-white py-2 font-black">إرسال للاعتماد</button></div>
            </div>
            <div id="tm-preview" class="rounded-xl bg-white border p-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center"></div>`;
          body.appendChild(box);
          function calcTm() {
            const base = Math.max(0, parseFloat(document.getElementById('tm-base').value) || 0);
            const mode = document.getElementById('tm-mode').value;
            const val = Math.max(0, parseFloat(document.getElementById('tm-val').value) || 0);
            const markup = mode === 'none' ? 0 : (mode === 'sar' ? val : base * (val / 100));
            const platPct = CFG.addons.teacherPlatformFeePct || 25;
            const platShare = markup * (platPct / 100);
            const teacherNet = markup - platShare;
            const finalStudent = base + markup;
            document.getElementById('tm-preview').innerHTML = `
              <div><div class="text-[10px] text-slate-500">سعر البيع للطالب</div><div class="text-base font-black text-brand-900">${fmt(finalStudent)} ر.س</div></div>
              <div><div class="text-[10px] text-slate-500">حصة المركز (طباعة + ${platPct}% عمولة)</div><div class="text-base font-black text-slate-800">${fmt(base + platShare)} ر.س</div></div>
              <div><div class="text-[10px] text-slate-500">عمولة المنصة (${platPct}%)</div><div class="text-base font-black text-amber-700">${fmt(platShare)} ر.س</div></div>
              <div><div class="text-[10px] text-slate-500">صافي ربح المعلم (75%)</div><div class="text-base font-black text-emerald-700">${fmt(teacherNet)} ر.س</div></div>`;
          }
          ['tm-base','tm-mode','tm-val'].forEach(id => document.getElementById(id)?.addEventListener('input', calcTm));
          document.getElementById('tm-publish-btn')?.addEventListener('click', () => showToast('✓ تم إرسال تسعير المذكرة للإدارة للمراجعة والاعتماد!'));
          calcTm();
        }
      }
    };

    // Load quotes on startup
    loadQuotes();



    function importPendingCvOrder() {
      try {
        const raw = localStorage.getItem('my_cv_pending_cart');
        if (!raw) return;
        const item = JSON.parse(raw);
        localStorage.removeItem('my_cv_pending_cart');
        if (!item || !item.title) return;
        const cvPrices = CFG.cv || { digitalPrice: 15, printPrice: 25 };
        const mode = item.cvConfig && item.cvConfig.delivery === 'print' ? 'print' : 'digital';
        const unitPreVat = mode === 'print' ? Number(cvPrices.printPrice || 25) : Number(cvPrices.digitalPrice || 15);
        addCart({
          id: 'cv-' + Date.now(),
          itemType: 'cv',
          cvConfig: item.cvConfig || { delivery: mode, template: 'ar-modern' },
          title: item.title,
          meta: item.meta || (mode === 'print' ? 'سيرة ذاتية مطبوعة فاخرة (A4)' : 'ملف سيرة ذاتية PDF جاهز'),
          fileName: item.fileName || 'CV.pdf',
          unitPreVat,
          qty: Number(item.qty || 1)
        }, 'home', item.title);
      } catch (e) {}
    }
    importPendingCvOrder();
