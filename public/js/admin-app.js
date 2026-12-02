const fmt = (n) => Number(n || 0).toFixed(2);
    const esc = (s) => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
    const STATUS = {
      pending_transfer: { label: 'بانتظار تأكيد الحوالة', cls: 'bg-amber-100 text-amber-900', card: 'bg-amber-50/80 border-2 border-amber-400', next: 'new', nextLabel: 'اعتماد الحوالة وإرسال للطباعة' },
      new: { label: 'جديد — جاهز للتجهيز', cls: 'bg-emerald-100 text-emerald-900', card: 'bg-emerald-50/80 border-2 border-emerald-500', next: 'in_progress', nextLabel: 'بدء الطباعة والتغليف' },
      in_progress: { label: 'قيد الطباعة والتغليف', cls: 'bg-sky-100 text-sky-900', card: 'bg-sky-50/80 border-2 border-sky-500', next: 'ready', nextLabel: 'تحديد كجاهز للاستلام' },
      ready: { label: 'جاهز للاستلام / الشحن', cls: 'bg-indigo-100 text-indigo-900', card: 'bg-indigo-50/80 border-2 border-indigo-500', next: 'completed', nextLabel: 'تسليم برمز PIN' },
      completed: { label: 'مكتمل ومسلّم', cls: 'bg-slate-200 text-slate-700', card: 'bg-slate-50 border border-slate-200', next: null },
      cancelled: { label: '⛔ طلب ملغي — لا يُطبع', cls: 'bg-rose-600 text-white', card: 'bg-rose-50 border-2 border-rose-500', next: null }
    };

    const FALLBACK_SETTINGS = {
      crowd_status: 'low', min_order_pre_vat: 5, free_ship_buraydah_threshold: 150,
      ship_qassim_rate: 50, ship_ksa_rate: 40, rep_commission_pct: 5, teacher_platform_fee_pct: 25,
      price_banner_sqm: 40, price_sticker_sqm: 40, price_sticker_cut_sqm: 50,
      price_studio_sticker_sheet: 12, price_studio_cover: 15
    };

    let currentUser = null, orders = [], quotes = [], coupons = [], districts = [], settings = { ...FALLBACK_SETTINGS }, activeFilter = 'all', printedFiles = {}, pinTargetOrder = null, livePulse = { onlineNow: 0, todayVisits: 0, abandonedCarts: [] };

    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg; t.classList.remove('hidden');
      clearTimeout(window._tt); window._tt = setTimeout(() => t.classList.add('hidden'), 3200);
    }

    async function downloadR2(key, dlName) {
      if (!key) { showToast('لا يوجد ملف مرفق في R2 لهذا البند'); return; }
      const r = await fetch('/api/admin/presign-pdf?key=' + encodeURIComponent(key) + (dlName ? '&downloadName=' + encodeURIComponent(dlName) : ''));
      const d = await r.json();
      if (r.ok && d.ok && d.url) window.open(d.url, '_blank');
      else showToast(d.error || 'تعذّر فتح الملف');
    }

    async function checkAuth() {
      const r = await fetch('/api/admin/auth');
      if (r.ok) {
        const d = await r.json();
        if (d.authenticated && d.user) { enterApp(d.user); return; }
      }
      document.getElementById('login-view').classList.remove('hidden');
      document.getElementById('app-view').classList.add('hidden');
    }

    function enterApp(user) {
      currentUser = user;
      const P = user.perms;
      document.getElementById('login-view').classList.add('hidden');
      document.getElementById('app-view').classList.remove('hidden');
      document.getElementById('staff-name').textContent = user.name;
      document.getElementById('staff-role').textContent = user.title;
      document.getElementById('tab-btn-analytics').classList.toggle('hidden', !P.viewAnalytics);
      document.getElementById('tab-btn-quotes').classList.toggle('hidden', !P.confirmTransfers);
      document.getElementById('tab-btn-coupons').classList.toggle('hidden', !P.manageVerifications);
      document.getElementById('tab-btn-curricula').classList.toggle('hidden', !P.manageCatalog);
      document.getElementById('tab-btn-shipping').classList.toggle('hidden', !P.manageShipping);
      document.getElementById('tab-btn-settings').classList.toggle('hidden', !P.managePricing);
      document.getElementById('tab-btn-team').classList.toggle('hidden', !P.manageTeam);
      loadAllData();
    }

    async function loadAllData() {
      await Promise.all([loadOrders(), loadQuotes(), loadSettings(), loadCoupons(), loadVerifications(), loadCurriculaAdmin(), loadNotesAdmin()]);
    }

    async function loadOrders() {
      const r = await fetch('/api/orders');
      if (r.status === 401) { checkAuth();
    startPoll(); return; }
      const d = await r.json();
      orders = d.orders || [];
      renderOrders();
      renderAnalytics();
    }

    async function loadQuotes() {
      const r = await fetch('/api/quotes');
      const d = await r.json();
      quotes = d.quotes || [];
      const pending = quotes.filter(q => q.status === 'pending').length;
      document.getElementById('tab-btn-quotes').innerHTML = `💼 عروض الأسعار الخاصة ${pending > 0 ? `<span class="mr-1 rounded-full bg-rose-600 text-white px-1.5 py-0.5 text-[10px]">${pending}</span>` : ''}`;
      renderQuotes();
    }

    async function loadSettings() {
      try {
        const r = await fetch('/api/settings');
        const d = await r.json();
        settings = (d && d.settings) ? d.settings : { ...FALLBACK_SETTINGS };
        districts = (d && Array.isArray(d.districts)) ? d.districts : [];
      } catch(e) {
        settings = { ...FALLBACK_SETTINGS };
      }
      renderSettings();
      renderDistricts();
    }

    async function loadCoupons() {
      if (!currentUser?.perms?.manageVerifications) return;
      try {
        const r = await fetch('/api/admin/coupons');
        const d = await r.json();
        coupons = d.coupons || [];
        renderCoupons();
      } catch(e) {}
    }

    function renderOrders() {
      const P = currentUser.perms;
      const confirmed = orders.filter(o => ['new', 'in_progress', 'ready', 'completed'].includes(o.status));
      const pendingList = orders.filter(o => o.status === 'pending_transfer');
      const totalSales = confirmed.reduce((s, o) => s + Number(o.total_inc_vat || 0), 0);
      const totalVat = confirmed.reduce((s, o) => s + Number(o.vat_amount || 0), 0);
      const pendingSales = pendingList.reduce((s, o) => s + Number(o.total_inc_vat || 0), 0);
      const pendingTr = orders.filter(o => o.status === 'pending_transfer').length;
      const newCnt = orders.filter(o => o.status === 'new').length;
      const arrivedOrders = orders.filter(o => o.status === 'ready' && o.shipping_address && o.shipping_address.curbsideArrivedAt);
      const cbEl = document.getElementById('curbside-banner');
      if (arrivedOrders.length) {
        cbEl.classList.remove('hidden');
        cbEl.innerHTML = arrivedOrders.map(o => `
          <div class="rounded-2xl bg-amber-400 text-slate-950 border-2 border-amber-600 p-3.5 flex flex-wrap items-center justify-between gap-2 shadow-lg animate-pulse">
            <div class="font-black text-sm">🚗 وصل العميل ${esc(o.customer_name)} عند الباب لاستلام الطلب ${esc(o.order_code)} (رمز PIN: ${esc(o.pickup_pin)}) — جوال: ${esc(o.customer_phone)}</div>
            <button type="button" data-dismiss-curb="${esc(o.id)}" class="dismiss-curb-b rounded-xl bg-slate-900 text-white px-3 py-1.5 text-xs font-extrabold">تم الخروج / إخفاء ✓</button>
          </div>`).join('');
      } else { cbEl.classList.add('hidden'); cbEl.innerHTML = ''; }

      document.getElementById('kpi-row').innerHTML = P.viewAnalytics ? `
        <div class="bg-white rounded-2xl p-4 border shadow-sm"><div class="text-xs text-slate-500">المبيعات المؤكدة (شامل 15%)</div><div class="text-xl font-black text-emerald-700 mt-1">${fmt(totalSales)} ر.س</div>${pendingSales > 0 ? `<div class="text-[10px] text-amber-700 font-bold mt-0.5">+ ${fmt(pendingSales)} ر.س حوالات معلقة</div>` : ''}</div>
        <div class="bg-white rounded-2xl p-4 border shadow-sm"><div class="text-xs text-slate-500">ضريبة القيمة المضافة 15% (المؤكدة)</div><div class="text-xl font-black text-brand-900 mt-1">${fmt(totalVat)} ر.س</div></div>
        <div class="bg-white rounded-2xl p-4 border shadow-sm"><div class="text-xs text-slate-500">حوالات بانتظار الاعتماد</div><div class="text-xl font-black text-amber-600 mt-1">${pendingTr}</div></div>
        <div class="bg-white rounded-2xl p-4 border shadow-sm"><div class="text-xs text-slate-500">طلبات جديدة للتجهيز</div><div class="text-xl font-black text-emerald-600 mt-1">${newCnt}</div></div>
      ` : `<div class="bg-white rounded-2xl p-4 border shadow-sm col-span-2"><div class="text-xs text-slate-500">طلبات جديدة للتجهيز</div><div class="text-2xl font-black text-emerald-600 mt-1">${newCnt}</div></div>`;

      const nowMs = Date.now();
      const delayedPrep = orders.filter(o => (o.status === 'new' || o.status === 'in_progress') && ((nowMs - new Date(o.created_at).getTime()) > 3600000)).length;
      const delayedPickup = orders.filter(o => o.status === 'ready' && ((nowMs - new Date(o.created_at).getTime()) > 86400000)).length;
      document.getElementById('sla-bar').innerHTML = `
        <div class="rounded-2xl bg-slate-900 text-white p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="flex flex-wrap gap-2 font-extrabold">
            <span class="rounded-lg bg-emerald-600 px-2.5 py-1">🟢 جديدة: ${newCnt}</span>
            <span class="rounded-lg ${delayedPrep > 0 ? 'bg-rose-600 animate-pulse' : 'bg-slate-700'} px-2.5 py-1">⏰ متأخرة تجهيز (+60د): ${delayedPrep}</span>
            <span class="rounded-lg ${delayedPickup > 0 ? 'bg-amber-600' : 'bg-slate-700'} px-2.5 py-1">📦 لم تُستلم (+24س): ${delayedPickup}</span>
          </div>
          <div class="text-[11px] text-slate-300">🟢 جديد • 🟡 حوالة • 🔵 طباعة • 🟣 جاهز • 🔴 ملغي</div>
        </div>`;

      const filters = [{ id: 'all', l: 'الكل' }, { id: 'pending_transfer', l: '🟡 حوالات' }, { id: 'new', l: '🟢 جديد' }, { id: 'in_progress', l: '🔵 قيد الطباعة' }, { id: 'ready', l: '🟣 جاهز' }, { id: 'completed', l: 'مكتمل' }, { id: 'cancelled', l: '🔴 ملغي' }];
      document.getElementById('filter-bar').innerHTML = filters.map(f => `<button type="button" data-f="${f.id}" class="flt-b rounded-lg px-3 py-1.5 font-bold ${activeFilter === f.id ? 'bg-brand-900 text-white' : 'bg-white border'}">${f.l}</button>`).join('');
      document.querySelectorAll('.flt-b').forEach(b => b.addEventListener('click', () => { activeFilter = b.dataset.f; renderOrders(); }));

      let vis = orders.filter(o => activeFilter === 'all' || o.status === activeFilter);
      if (!P.confirmTransfers) vis = vis.filter(o => o.status !== 'pending_transfer');

      const listEl = document.getElementById('orders-list');
      if (!vis.length) { listEl.innerHTML = '<div class="bg-white rounded-2xl p-8 text-center text-xs text-slate-500 border">لا توجد طلبات في هذا التصنيف حالياً.</div>'; return; }

      listEl.innerHTML = vis.map(o => {
        const st = STATUS[o.status] || STATUS.new;
        const isCancelled = o.status === 'cancelled';
        const minsAgo = Math.max(0, Math.floor((nowMs - new Date(o.created_at).getTime()) / 60000));
        const items = o.order_items || [];
        return `
          <div class="rounded-2xl p-4 space-y-3 text-xs ${st.card}">
            <div class="flex flex-wrap justify-between items-center gap-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="rounded bg-brand-900 text-white px-2.5 py-0.5 font-black">${esc(o.order_code)}</span>
                <span class="rounded-full px-2.5 py-0.5 font-bold ${st.cls}">${st.label}</span>
                ${(o.status==='new'||o.status==='in_progress') && minsAgo>=60 ? `<span class="rounded-full bg-rose-600 text-white px-2 py-0.5 text-[10px] font-black animate-pulse">⏰ متأخر (${minsAgo} د)</span>` : ''}
              </div>
              <div class="font-extrabold">${esc(o.customer_name)} (${esc(o.customer_phone)}) • ${o.fulfillment_type === 'pickup' ? 'استلام من المركز' : esc(o.shipping_address?.label || 'شحن')}</div>
            </div>
            <div class="bg-white rounded-xl border p-2.5 space-y-2">
              ${items.map((it, idx) => {
                const fk = o.id + '_' + idx;
                const done = !!printedFiles[fk];
                const dlName = `${o.order_code}_${idx+1}_${(it.title||'print').replace(/\s+/g,'-')}.pdf`;
                return `<div class="flex flex-wrap items-center justify-between gap-2 p-2 rounded-lg ${isCancelled?'bg-rose-50 opacity-60':(done?'bg-emerald-50 border border-emerald-200':'bg-slate-50 border')}">
                  <label class="flex items-start gap-2 cursor-pointer flex-1">
                    <input type="checkbox" data-fk="${fk}" ${isCancelled?'disabled':''} class="pf-chk mt-0.5 accent-emerald-600" ${done?'checked':''}/>
                    <div><div class="font-extrabold ${done?'line-through text-emerald-800':'text-brand-900'}">${esc(it.title)} (×${it.quantity})</div><div class="text-[10px] text-slate-600">${esc(it.specs_summary || '')}</div></div>
                  </label>
                  <button type="button" ${isCancelled?'disabled':''} data-r2-key="${esc(it.pdf_r2_key||'')}" data-r2-name="${esc(dlName)}" class="dl-r2-b rounded-lg ${isCancelled?'bg-rose-200 text-rose-700 cursor-not-allowed':(it.pdf_r2_key?'bg-brand-900 hover:bg-brand-800 text-white':'bg-slate-200 text-slate-500')} px-3 py-1.5 text-[11px] font-extrabold">${isCancelled?'⛔ ملغي':'⬇️ تحميل PDF للطباعة'}</button>
                </div>`;
              }).join('')}
            </div>
            <div class="flex flex-wrap justify-between items-center gap-2">
              <div class="font-bold">
                ${P.viewAnalytics ? `<span class="text-emerald-700 font-black">${fmt(o.total_inc_vat)} ر.س</span> • ` : ''}${o.payment_method}
                ${o.transfer_receipt_r2_key && P.confirmTransfers ? `<button type="button" data-r2-key="${esc(o.transfer_receipt_r2_key)}" data-r2-name="receipt_${esc(o.order_code)}" class="dl-r2-b mr-2 rounded bg-amber-600 text-white px-2.5 py-1 text-[10px] font-extrabold">🧾 عرض إيصال التحويل</button>` : ''}
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${st.next && !isCancelled ? `<button type="button" data-adv="${o.id}" class="adv-b rounded-lg bg-brand-900 text-white px-3 py-1.5 font-extrabold">${st.nextLabel} ←</button>` : ''}
                <button type="button" data-ticket-id="${esc(o.id)}" class="ticket-b rounded-lg bg-slate-800 text-white px-2.5 py-1.5 font-bold">🖨 ورقة العمل</button>
                <button type="button" data-wa-id="${esc(o.id)}" class="wa-b rounded-lg bg-emerald-600 text-white px-3 py-1.5 font-extrabold">📲 واتساب + PIN</button>
                ${(o.fulfillment_type==='shipping' || (!isCancelled && o.status !== 'completed' && P.confirmTransfers)) ? `
                <details class="relative inline-block">
                  <summary class="cursor-pointer list-none rounded-lg bg-slate-100 hover:bg-slate-200 border px-2.5 py-1.5 font-bold text-slate-700">إجراءات ▾</summary>
                  <div class="mt-1.5 flex flex-wrap gap-1.5 bg-white border rounded-xl p-2 shadow-lg">
                    ${o.fulfillment_type==='shipping' && !isCancelled ? `<button type="button" data-drv-id="${esc(o.id)}" class="drv-b rounded-lg bg-sky-700 hover:bg-sky-800 text-white px-2.5 py-1.5 font-extrabold">🚗 إرسال للمندوب</button>` : ''}
                    ${o.fulfillment_type==='shipping' && !isCancelled ? `<button type="button" data-rb-id="${esc(o.id)}" class="rb-b rounded-lg bg-rose-600 hover:bg-rose-700 text-white px-2.5 py-1.5 font-extrabold">📦 بوليصة ريدبوكس</button><button type="button" data-trk-id="${esc(o.id)}" class="trk-b rounded-lg bg-slate-700 text-white px-2.5 py-1.5 font-bold">${o.tracking_number?'تتبع: '+esc(o.tracking_number):'رقم تتبع يدوي'}</button>` : ''}
                    ${!isCancelled && o.status !== 'completed' && P.confirmTransfers ? `<button type="button" data-can="${o.id}" class="can-b rounded-lg bg-rose-100 text-rose-700 px-2.5 py-1.5 font-bold">إلغاء الطلب</button>` : ''}
                  </div>
                </details>` : ''}
              </div>
            </div>
          </div>`;
      }).join('');

      listEl.querySelectorAll('.pf-chk').forEach(c => c.addEventListener('change', () => { printedFiles[c.dataset.fk] = c.checked; renderOrders(); }));
      listEl.querySelectorAll('.adv-b').forEach(b => b.addEventListener('click', async () => {
        const o = orders.find(x => x.id === b.dataset.adv); if (!o) return;
        if (o.status === 'ready') {
          pinTargetOrder = o;
          document.getElementById('pin-info').textContent = `أدخل رمز الاستلام (4 أرقام) من العميل ${o.customer_name} للطلب ${o.order_code}:`;
          const inp = document.getElementById('pin-inp'); inp.value = '';
          document.getElementById('pin-err').classList.add('hidden');
          document.getElementById('pin-modal').classList.remove('hidden');
          document.getElementById('pin-modal').classList.add('flex');
          setTimeout(() => { inp.focus(); inp.select(); }, 50);
          return;
        }
        const nextSt = STATUS[o.status].next;
        const r = await fetch(`/api/orders/${o.id}/status`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: nextSt }) });
        const d = await r.json();
        if (r.ok && d.ok) { showToast(`✓ تم تحديث ${o.order_code}`); loadOrders(); }
        else showToast(d.error || 'تعذّر التحديث');
      }));
      listEl.querySelectorAll('.can-b').forEach(b => b.addEventListener('click', async () => {
        if (!confirm('هل أنت متأكد من إلغاء هذا الطلب؟')) return;
        const r = await fetch(`/api/orders/${b.dataset.can}/status`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'cancelled' }) });
        const d = await r.json();
        if (r.ok && d.ok) { showToast('تم إلغاء الطلب وتظليله بالأحمر'); loadOrders(); }
        else showToast(d.error || 'لا يمكن الإلغاء');
      }));
      cbEl.querySelectorAll('.dismiss-curb-b').forEach(b => b.addEventListener('click', () => dismissCurbside(b.dataset.dismissCurb)));
      listEl.querySelectorAll('.dl-r2-b').forEach(b => b.addEventListener('click', () => downloadR2(b.dataset.r2Key, b.dataset.r2Name)));
      listEl.querySelectorAll('.ticket-b').forEach(b => b.addEventListener('click', () => openJobTicket(b.dataset.ticketId)));
      listEl.querySelectorAll('.wa-b').forEach(b => b.addEventListener('click', () => {
        const o = orders.find(x => x.id === b.dataset.waId);
        if (o) sendWa(o.order_code, o.customer_name, o.customer_phone, (STATUS[o.status]||STATUS.new).label, o.pickup_pin);
      }));
      listEl.querySelectorAll('.drv-b').forEach(b => b.addEventListener('click', () => sendToDriver(b.dataset.drvId)));
      listEl.querySelectorAll('.rb-b').forEach(b => b.addEventListener('click', () => {
        const o = orders.find(x => x.id === b.dataset.rbId);
        if (o) createRedboxShipment(o.id, o.order_code);
      }));
      listEl.querySelectorAll('.trk-b').forEach(b => b.addEventListener('click', () => {
        const o = orders.find(x => x.id === b.dataset.trkId);
        if (o) setManualTrack(o.id, o.tracking_number || '');
      }));
    }

    
    async function loadLivePulse() {
      try {
        const r = await fetch('/api/analytics/pulse');
        const d = await r.json();
        if (r.ok && d.ok) {
          livePulse = d;
          renderAnalytics();
        }
      } catch(e) {}
    }
    async function remindAbandonedCart(id, name, phone, summary) {
      const msg = `أهلاً ${name || 'عميلنا العزيز'}، لاحظنا إنك جهزت سلة طباعة في مركز يوسف للنسخ والتصوير (${summary || 'مستندات'}) ولسه ما اكتمل الطلب. لو احتجت أي مساعدة في الرفع أو الدفع أبشر إحنا بخدمتك: https://markazyousef.sa`;
      window.open(`https://wa.me/${String(phone).replace(/^0/, '966')}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      try {
        await fetch('/api/analytics/pulse', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
        loadLivePulse();
      } catch(e) {}
    }

    function renderAnalytics() {
      const barsEl = document.getElementById('analytics-bars');
      const vatEl = document.getElementById('vat-report-box');
      if (!barsEl || !vatEl) return;
      barsEl.innerHTML = `<div class="font-black text-brand-900 text-sm">توزيع حالات الطلبات (${orders.length} طلب)</div>` +
        ['pending_transfer','new','in_progress','ready','completed','cancelled'].map(k => {
          const c = orders.filter(o => o.status === k).length;
          const pct = orders.length ? Math.round((c / orders.length) * 100) : 0;
          return `<div class="space-y-1"><div class="flex justify-between font-bold"><span>${STATUS[k].label}</span><span>${c} طلب (${pct}%)</span></div><div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-brand-700" style="width:${pct}%"></div></div></div>`;
        }).join('');

      const act = orders.filter(o => ['new', 'in_progress', 'ready', 'completed'].includes(o.status));
      const pend = orders.filter(o => o.status === 'pending_transfer');
      const pre = act.reduce((s, o) => s + Number(o.subtotal_pre_vat || 0) - Number(o.discount_pre_vat || 0) + Number(o.shipping_fee_pre_vat || 0), 0);
      const vat = act.reduce((s, o) => s + Number(o.vat_amount || 0), 0);
      const inc = act.reduce((s, o) => s + Number(o.total_inc_vat || 0), 0);
      const pendInc = pend.reduce((s, o) => s + Number(o.total_inc_vat || 0), 0);
      vatEl.innerHTML = `
        <div class="border-b pb-3 flex justify-between items-center">
          <div><div class="font-black text-brand-900 text-base">تقرير ضريبة القيمة المضافة (المبيعات المؤكدة) — مؤسسة مطابع يوسف علي الحسون</div><div class="text-slate-500">الرقم الضريبي: 300705675200003 • السجل التجاري: 1131020901</div></div>
          <div class="font-bold text-slate-500">${new Date().toLocaleDateString('ar-SA')}</div>
        </div>
        <div class="grid grid-cols-3 gap-3 text-center py-2">
          <div class="rounded-xl bg-slate-50 p-3 border"><div class="text-slate-500">المبيعات المؤكدة الخاضعة للضريبة</div><div class="text-lg font-black text-brand-900">${fmt(pre)} ر.س</div></div>
          <div class="rounded-xl bg-amber-50 p-3 border border-amber-200"><div class="text-amber-800">ضريبة القيمة المضافة 15%</div><div class="text-lg font-black text-amber-900">${fmt(vat)} ر.س</div></div>
          <div class="rounded-xl bg-emerald-50 p-3 border border-emerald-200"><div class="text-emerald-800">الإجمالي المؤكد شامل الضريبة</div><div class="text-lg font-black text-emerald-700">${fmt(inc)} ر.س</div></div>
        </div>
        ${pend.length ? `<div class="rounded-xl bg-amber-50 border border-amber-300 px-3 py-2 text-[11px] font-bold text-amber-900">⏳ يوجد ${pend.length} حوالات بنكية بانتظار الاعتماد بإجمالي ${fmt(pendInc)} ر.س (لا تُحتسب في تقرير الضريبة قبل تأكيد السداد).</div>` : ''}
        <div class="mt-4 pt-4 border-t space-y-3">
          <div class="font-black text-brand-900 text-sm">📊 الزوار والمتواجدون الآن والسلات المتروكة</div>
          <div class="grid grid-cols-3 gap-3 text-center">
            <div class="rounded-xl bg-emerald-50 p-3 border border-emerald-200"><div class="text-slate-600">🟢 المتواجدون الآن</div><div class="text-lg font-black text-emerald-700">${livePulse.onlineNow || 0}</div></div>
            <div class="rounded-xl bg-sky-50 p-3 border border-sky-200"><div class="text-slate-600">👥 زوار اليوم</div><div class="text-lg font-black text-brand-900">${livePulse.todayVisits || 0}</div></div>
            <div class="rounded-xl bg-amber-50 p-3 border border-amber-200"><div class="text-slate-600">🛒 سلات متروكة</div><div class="text-lg font-black text-amber-800">${(livePulse.abandonedCarts || []).length}</div></div>
          </div>
          ${(livePulse.abandonedCarts || []).length ? `<div class="space-y-2">${livePulse.abandonedCarts.map(c => `
            <div class="rounded-xl bg-slate-50 border p-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div>
                <div class="font-black text-brand-900">${esc(c.customer_name || 'زائر (لم يكمل البيانات)')} ${c.customer_phone ? `(${esc(c.customer_phone)})` : ''} • <span class="text-emerald-700">${fmt(c.total_inc_vat)} ر.س</span></div>
                <div class="text-slate-600">${esc(c.items_summary || `${c.items_count} منتجات`)}</div>
              </div>
              <div class="flex items-center gap-2">
                <span class="rounded-full px-2 py-0.5 font-bold ${c.status==='reminded'?'bg-emerald-100 text-emerald-800':'bg-amber-100 text-amber-900'}">${c.status==='reminded'?'تم التذكير ✓':'سلة مفتوحة'}</span>
                ${c.customer_phone ? `<button type="button" data-act="remind-cart" data-id="${esc(c.id)}" data-name="${esc(c.customer_name||'')}" data-phone="${esc(c.customer_phone)}" data-sum="${esc(c.items_summary||'')}" class="rounded-lg bg-emerald-600 text-white px-2.5 py-1 font-extrabold">📲 تذكير واتساب</button>` : ''}
              </div>
            </div>`).join('')}</div>` : '<div class="text-[11px] text-slate-400">لا توجد سلات متروكة حالياً.</div>'}
        </div>`;
    }

    document.getElementById('export-csv-btn').addEventListener('click', () => {
      const rows = [['رقم الطلب','التاريخ','العميل','الجوال','قبل الضريبة','الضريبة 15%','الإجمالي شامل الضريبة','الحالة']];
      orders.forEach(o => rows.push([o.order_code, o.created_at, o.customer_name, o.customer_phone, fmt(o.subtotal_pre_vat), fmt(o.vat_amount), fmt(o.total_inc_vat), (STATUS[o.status]?.label || o.status)]));
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(['\uFEFF' + rows.map(r => r.map(x => `"${String(x||'').replace(/"/g,'""')}"`).join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' }));
      a.download = `markazyousef_vat_${new Date().toISOString().slice(0,10)}.csv`;
      a.click();
    });
    document.getElementById('print-vat-btn').addEventListener('click', () => window.print());

    function renderCoupons() {
      const el = document.getElementById('coupons-list');
      if (!coupons.length) { el.innerHTML = '<div class="text-slate-400 py-2">لا توجد أكواد خصم حالياً.</div>'; return; }
      el.innerHTML = coupons.map(c => `
        <div class="flex items-center justify-between rounded-xl border p-2.5 bg-slate-50">
          <div><span class="font-black text-brand-900 bg-white border px-2 py-0.5 rounded">${esc(c.code)}</span> <strong class="text-emerald-700 mr-2">خصم ${c.discount_pct}%</strong> <span class="text-slate-500 mr-1">${c.note || ''}</span></div>
          ${currentUser?.perms?.managePricing ? `<button type="button" data-act="del-coupon" data-code="${esc(c.code)}" class="rounded-lg bg-rose-100 text-rose-700 px-2.5 py-1 font-bold">حذف</button>` : ''}
        </div>`).join('');
    }
    document.getElementById('add-coupon-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const r = await fetch('/api/admin/coupons', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: document.getElementById('nc-code').value, discount_pct: parseFloat(document.getElementById('nc-pct').value), note: document.getElementById('nc-note').value })
      });
      if (r.ok) { document.getElementById('nc-code').value = ''; showToast('✓ تم حفظ الكود في Supabase'); loadCoupons(); }
    });
    async function deleteCoupon(code) {
      await fetch('/api/admin/coupons?code=' + encodeURIComponent(code), { method: 'DELETE' });
      showToast('تم حذف الكود'); loadCoupons();
    }

    function renderDistricts() {
      const el = document.getElementById('districts-list');
      if (!el) return;
      if (!districts.length) { el.innerHTML = '<div class="text-slate-400">جاري تجهيز أحياء بريدة...</div>'; return; }
      el.innerHTML = districts.map(d => `
        <div class="flex items-center justify-between rounded-xl border p-2.5 bg-slate-50">
          <div><strong class="text-brand-900">${esc(d.name)}</strong> <span class="text-slate-500">(${d.approx_km} كم)</span> — <strong class="text-emerald-700">${d.delivery_price} ر.س</strong></div>
          ${d.id ? `<button type="button" data-act="del-district" data-id="${esc(d.id)}" class="text-rose-600 font-bold hover:underline">حذف</button>` : ''}
        </div>`).join('');
    }
    document.getElementById('add-dist-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const r = await fetch('/api/settings', {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'add_district', name: document.getElementById('nd-name').value, approx_km: parseInt(document.getElementById('nd-km').value, 10), delivery_price: parseFloat(document.getElementById('nd-price').value) })
      });
      if (r.ok) { document.getElementById('nd-name').value = ''; showToast('✓ تم حفظ الحي وسعر التوصيل في Supabase'); loadSettings(); }
    });
    async function delDistrict(id) {
      await fetch('/api/settings', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'delete_district', id }) });
      showToast('تم حذف الحي'); loadSettings();
    }

    let liveCurricula = { terms: { term1: true, term2: false }, books: [] };
    const GRADE_ORDER = ['أول ابتدائي','ثاني ابتدائي','ثالث ابتدائي','رابع ابتدائي','خامس ابتدائي','سادس ابتدائي','أول متوسط','ثاني متوسط','ثالث متوسط','أول ثانوي (المشتركة)','ثاني ثانوي (مسارات)','ثالث ثانوي (مسارات)'];

    async function loadCurriculaAdmin() {
      try {
        const r = await fetch('/api/curricula');
        const d = await r.json();
        if (d && d.ok) { liveCurricula = { terms: d.terms || { term1: true, term2: false }, books: d.books || [] }; }
      } catch(e) {}
      renderCurriculaMgr();
    }

    function renderCurriculaMgr() {
      const wrap = document.getElementById('admin-curricula-wrap'); if (!wrap) return;
      const books = liveCurricula.books || [];
      if (!books.length) {
        wrap.innerHTML = `<div class="bg-white rounded-2xl p-5 border text-xs flex justify-between items-center"><span>جاري تحميل المناهج من Supabase...</span><button type="button" data-act="reload-curr" class="rounded-lg bg-brand-900 text-white px-3 py-1.5 font-bold">تحديث ↻</button></div>`;
        return;
      }
      const gradesPresent = [...new Set(books.map(b => b.grade_name))].sort((a, b) => (GRADE_ORDER.indexOf(a) === -1 ? 99 : GRADE_ORDER.indexOf(a)) - (GRADE_ORDER.indexOf(b) === -1 ? 99 : GRADE_ORDER.indexOf(b)));
      const selG = window._admGname && gradesPresent.includes(window._admGname) ? window._admGname : gradesPresent[0];
      const gBooks = books.filter(b => b.grade_name === selG);

      wrap.innerHTML = `
        <div class="bg-white rounded-2xl p-5 border shadow-sm space-y-4 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
            <div><h3 class="text-base font-black text-brand-900">📚 إدارة المناهج الحية في Supabase (12 صفاً — الترم الأول والثاني)</h3><p class="text-slate-500">أي تعديل هنا يُحفظ مباشرة في قاعدة البيانات ويظهر فوراً لجميع العملاء</p></div>
            <div class="flex gap-2">
              <label class="flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-extrabold bg-emerald-50 cursor-pointer"><input id="c-t1" type="checkbox" ${liveCurricula.terms.term1?'checked':''}/>الترم الأول نشط</label>
              <label class="flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-extrabold bg-slate-50 cursor-pointer"><input id="c-t2" type="checkbox" ${liveCurricula.terms.term2?'checked':''}/>الترم الثاني نشط</label>
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5">${gradesPresent.map(gn => `<button type="button" data-gn="${gn}" class="gn-b rounded-lg px-2.5 py-1.5 font-extrabold border ${gn===selG?'bg-brand-900 text-white':'bg-slate-50'}">${gn}</button>`).join('')}</div>
          <form id="add-book-form" class="grid grid-cols-1 sm:grid-cols-4 gap-2 bg-sky-50/60 p-3 rounded-xl border border-sky-200">
            <input id="ab-title" type="text" required placeholder="إضافة مادة جديدة لـ ${selG}" class="sm:col-span-2 rounded-lg border bg-white px-2.5 py-1.5 font-bold" />
            <input id="ab-pages" type="number" min="1" value="100" required placeholder="عدد الصفحات" class="rounded-lg border bg-white px-2.5 py-1.5 font-bold" />
            <button type="submit" class="rounded-lg bg-brand-900 text-white font-black py-1.5">+ إضافة مادة</button>
          </form>
          <div class="space-y-2">${gBooks.map(b => `
            <div class="rounded-xl border p-2.5 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2.5 min-w-[180px]">
                ${b.cover_image_url ? `<img src="${b.cover_image_url}" class="w-10 h-12 object-cover rounded border bg-white"/>` : `<div class="w-10 h-12 rounded border bg-sky-100 flex items-center justify-center">📘</div>`}
                <div><div class="font-black text-brand-900">${b.book_title}</div><div class="text-[10px] text-slate-500">${b.page_count} صفحة</div></div>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <label>الصفحات:<input type="number" data-bp="${b.id}" value="${b.page_count}" class="bp-i w-16 mr-1 rounded border bg-white px-1.5 py-1 font-bold"/></label>
                <label>سعر مخصص:<input type="number" step="0.5" data-bpr="${b.id}" value="${b.custom_price_pre_vat ?? ''}" placeholder="تلقائي" class="bpr-i w-20 mr-1 rounded border bg-white px-1.5 py-1 font-bold"/></label>${b.custom_price_pre_vat != null ? `<button type="button" data-breset="${b.id}" class="breset-b rounded-lg bg-amber-100 text-amber-900 px-2 py-1 text-[10px] font-extrabold">إعادة للتلقائي ↺</button>` : ''}
                <label class="cursor-pointer rounded-lg bg-brand-900 text-white px-2.5 py-1 font-bold">صورة غلاف<input type="file" accept="image/*" data-bimg="${b.id}" class="bimg-i hidden"/></label>
                <button type="button" data-bdel="${b.id}" class="bdel-b rounded-lg bg-rose-100 text-rose-700 px-2 py-1 font-bold">حذف</button>
              </div>
            </div>`).join('')}</div>
        </div>`;

      wrap.querySelectorAll('.gn-b').forEach(b => b.addEventListener('click', () => { window._admGname = b.dataset.gn; renderCurriculaMgr(); }));
      document.getElementById('c-t1').addEventListener('change', async e => {
        const r = await fetch('/api/curricula', { method:'PATCH', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ action:'update_terms', term1: e.target.checked, term2: liveCurricula.terms.term2 }) });
        const d = await r.json();
        if (r.ok && d.ok) { liveCurricula.terms.term1 = e.target.checked; showToast('✓ تم تحديث حالة الترم الأول في Supabase'); }
        else showToast(d.error || 'تعذّر التحديث');
      });
      document.getElementById('c-t2').addEventListener('change', async e => {
        const r = await fetch('/api/curricula', { method:'PATCH', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ action:'update_terms', term1: liveCurricula.terms.term1, term2: e.target.checked }) });
        const d = await r.json();
        if (r.ok && d.ok) { liveCurricula.terms.term2 = e.target.checked; showToast('✓ تم تحديث حالة الترم الثاني في Supabase'); }
        else showToast(d.error || 'تعذّر التحديث');
      });
      document.getElementById('add-book-form').addEventListener('submit', async e => {
        e.preventDefault();
        const stage = gBooks[0]?.stage || 'elementary';
        const r = await fetch('/api/curricula', { method:'PATCH', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ action:'add_book', stage, grade_name: selG, book_title: document.getElementById('ab-title').value, page_count: parseInt(document.getElementById('ab-pages').value, 10) }) });
        if (r.ok) { showToast('✓ تمت إضافة المادة في Supabase'); loadCurriculaAdmin(); }
      });
      wrap.querySelectorAll('.bp-i').forEach(i => i.addEventListener('change', async () => {
        const r = await fetch('/api/curricula', { method:'PATCH', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ action:'update_book', id: i.dataset.bp, page_count: parseInt(i.value, 10) }) });
        if (r.ok) { showToast('✓ تم حفظ عدد الصفحات في Supabase'); loadCurriculaAdmin(); }
      }));
      wrap.querySelectorAll('.breset-b').forEach(btn => btn.addEventListener('click', async () => { const r = await fetch('/api/curricula', { method:'PATCH', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ action:'update_book', id: btn.dataset.breset, custom_price_pre_vat: null }) }); if (r.ok) { showToast('✓ تمت إعادة السعر إلى التلقائي'); loadCurriculaAdmin(); } }));
      wrap.querySelectorAll('.bpr-i').forEach(i => i.addEventListener('change', async () => {
        const r = await fetch('/api/curricula', { method:'PATCH', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ action:'update_book', id: i.dataset.bpr, custom_price_pre_vat: i.value === '' ? null : parseFloat(i.value) }) });
        if (r.ok) { showToast('✓ تم حفظ سعر المادة في Supabase'); loadCurriculaAdmin(); }
      }));
      wrap.querySelectorAll('.bimg-i').forEach(i => i.addEventListener('change', e => {
        const f = e.target.files[0]; if (!f) return;
        // Compress thumbnail to lightweight JPEG <= 300px wide for instant Supabase storage & mobile speed
        const img = new Image();
        const url = URL.createObjectURL(f);
        img.onload = async () => {
          const canvas = document.createElement('canvas');
          const scale = Math.min(1, 300 / img.width);
          canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
          URL.revokeObjectURL(url);
          const r = await fetch('/api/curricula', { method:'PATCH', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ action:'update_book', id: i.dataset.bimg, cover_image_url: dataUrl }) });
          if (r.ok) { showToast('✓ تم حفظ صورة الغلاف في Supabase للجميع!'); loadCurriculaAdmin(); }
        };
        img.src = url;
      }));
      wrap.querySelectorAll('.bdel-b').forEach(b => b.addEventListener('click', async () => {
        if (!confirm('حذف هذه المادة؟')) return;
        const r = await fetch('/api/curricula', { method:'PATCH', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ action:'delete_book', id: b.dataset.bdel }) });
        if (r.ok) { showToast('تم حذف المادة'); loadCurriculaAdmin(); }
      }));
    }


    async function createRedboxShipment(orderId, code) {
      showToast('جاري الاتصال بريدبوكس لإصدار البوليصة...');
      const r = await fetch('/api/admin/redbox/shipment', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ orderId }) });
      const d = await r.json();
      if (r.ok && d.ok) {
        showToast(`✓ تم إصدار شحنة ريدبوكس (${d.trackingNumber})`);
        if (d.shippingLabelUrl) window.open(d.shippingLabelUrl, '_blank');
        loadOrders();
      } else {
        showToast(d.error || 'أضف REDBOX_API_TOKEN في Vercel أو أدخل رقم التتبع يدوياً');
      }
    }
    async function setManualTrack(orderId, cur) {
      const tr = prompt('أدخل رقم التتبع لشركة الشحن (ريدبوكس / سمسا / أرامكس):', cur || '');
      if (!tr) return;
      const r = await fetch('/api/admin/redbox/shipment', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ orderId, manualTracking: tr }) });
      if (r.ok) { showToast('✓ تم حفظ رقم التتبع'); loadOrders(); }
    }

    let liveNotesAdmin = [];
    async function loadNotesAdmin() {
      try { const r = await fetch('/api/notes'); const d = await r.json(); liveNotesAdmin = d.notes || []; } catch(e){}
      renderNotesAdmin();
    }
    function renderNotesAdmin() {
      const wrap = document.getElementById('admin-notes-wrap'); if (!wrap) return;
      wrap.innerHTML = `
        <div class="bg-white rounded-2xl p-5 border shadow-sm space-y-4 text-xs mt-4">
          <div><h3 class="text-base font-black text-brand-900">📝 إدارة المذكرات الجاهزة (Supabase)</h3><p class="text-slate-500">أضف مذكرات جديدة أو احذف النماذج التجريبية لتظهر فوراً في المتجر</p></div>
          <form id="adm-add-note-form" class="grid grid-cols-1 sm:grid-cols-5 gap-2">
            <input id="an-title" type="text" required placeholder="اسم المذكرة" class="sm:col-span-2 rounded-lg border p-2 font-bold" />
            <input id="an-cat" type="text" value="القدرات والتحصيلي" required placeholder="التصنيف" class="rounded-lg border p-2 font-bold" />
            <input id="an-price" type="number" step="0.5" value="25" required placeholder="السعر قبل الضريبة" class="rounded-lg border p-2 font-bold" /><input id="an-desc" type="text" placeholder="وصف أو تنبيه للمذكرة (اختياري)" class="sm:col-span-4 rounded-lg border p-2 font-bold" />
            <button type="submit" class="rounded-lg bg-brand-900 text-white font-black py-2">+ إضافة مذكرة</button>
          </form>
          <div class="space-y-2">${liveNotesAdmin.map(n => `
            <div class="flex items-center justify-between rounded-xl border p-2.5 bg-slate-50">
              <div><strong class="text-brand-900">${esc(n.title)}</strong> <span class="text-slate-500">(${n.category}) — ${n.price_pre_vat} ر.س قبل الضريبة</span></div>
              <button type="button" data-act="del-note" data-id="${esc(n.id)}" class="rounded-lg bg-rose-100 text-rose-700 px-2.5 py-1 font-bold">حذف</button>
            </div>`).join('')}</div>
        </div>`;
      document.getElementById('adm-add-note-form').addEventListener('submit', async e => {
        e.preventDefault();
        const r = await fetch('/api/notes', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ title: document.getElementById('an-title').value, category: document.getElementById('an-cat').value, price_pre_vat: parseFloat(document.getElementById('an-price').value), page_count: 100, description: document.getElementById('an-desc').value.trim() }) });
        if (r.ok) { showToast('✓ تمت إضافة المذكرة في Supabase'); loadNotesAdmin(); }
      });
    }
    async function delNoteAdmin(id) {
      await fetch('/api/notes?id=' + encodeURIComponent(id), { method:'DELETE' });
      showToast('تم حذف المذكرة'); loadNotesAdmin();
    }


    async function dismissCurbside(orderId) {
      await fetch(`/api/orders/${orderId}/status`, { method:'PATCH', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ action:'dismiss_curbside' }) });
      loadOrders();
    }

    function openJobTicket(orderId) {
      const o = orders.find(x => x.id === orderId); if (!o) return;
      const items = o.order_items || [];
      document.getElementById('ticket-body').innerHTML = `
        <div class="border-2 border-slate-900 rounded-xl p-4 space-y-3">
          <div class="flex justify-between items-center border-b pb-2">
            <div><div class="text-lg font-black text-brand-900">ورقة تشغيل — ${esc(o.order_code)}</div><div class="text-slate-500">مركز يوسف للنسخ والتصوير</div></div>
            <div class="text-left"><div class="text-base font-black bg-slate-900 text-white px-3 py-1 rounded-lg">PIN: ${o.pickup_pin}</div></div>
          </div>
          <div class="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded-lg border">
            <div><strong>العميل:</strong> ${esc(o.customer_name)} (${esc(o.customer_phone)})</div>
            <div><strong>التسليم:</strong> ${o.fulfillment_type==='pickup'?'استلام من المركز':(o.shipping_address?.label||'شحن')}</div>
          </div>
          <table class="w-full text-right border"><thead class="bg-slate-900 text-white"><tr><th class="p-2">#</th><th class="p-2">الصنف والمواصفات</th><th class="p-2">الكمية</th></tr></thead>
          <tbody>${items.map((it, i) => `<tr class="border-t"><td class="p-2 font-black">${i+1}</td><td class="p-2"><strong>${it.title}</strong><div class="text-[11px] text-slate-600">${it.specs_summary||''}</div></td><td class="p-2 font-black">${it.quantity}</td></tr>`).join('')}</tbody></table>
        </div>
        <div class="border-2 border-dashed border-slate-400 rounded-xl p-4 bg-amber-50/40 flex justify-between items-center">
          <div><div class="text-sm font-black text-brand-900">🏷️ ملصق كيس التسليم — ${esc(o.order_code)}</div><div class="font-bold">${esc(o.customer_name)} • ${esc(o.customer_phone)}</div><div class="text-[11px] text-slate-600">${items.length} بنود • ${o.fulfillment_type==='pickup'?'استلام فرع':'توصيل'}</div></div>
          <div class="text-center border-2 border-slate-900 rounded-xl px-4 py-2 bg-white"><div class="text-[10px] font-bold">رمز الاستلام</div><div class="text-xl font-black">${o.pickup_pin}</div></div>
        </div>`;
      const m = document.getElementById('ticket-modal'); m.classList.remove('hidden'); m.classList.add('flex');
    }

    function sendToDriver(orderId) {
      const o = orders.find(x => x.id === orderId); if (!o) return;
      let drvPhone = (localStorage.getItem('my_driver_phone') || '').trim();
      if (!drvPhone) {
        drvPhone = prompt('أدخل رقم واتساب مندوب التوصيل (سيُحفظ تلقائياً للمرات القادمة):', '05');
        if (!drvPhone) return;
        localStorage.setItem('my_driver_phone', drvPhone.trim());
      }
      const drvName = localStorage.getItem('my_driver_name') || 'المندوب';
      const addr = o.shipping_address || {};
      const itemsCount = (o.order_items || []).reduce((s, it) => s + Number(it.quantity || 1), 0) || 1;
      const msg = [
        `🚗 مهمة توصيل جديدة — مركز يوسف للنسخ والتصوير`,
        `مرحباً ${drvName}، تفاصيل التوصيل:`,
        `• رقم الطلب: ${o.order_code} (${itemsCount} صنف)`,
        `• العميل / المستلم: ${addr.recipientName || o.customer_name}`,
        `• جوال العميل: ${addr.recipientPhone || o.customer_phone}`,
        `• العنوان: ${addr.label || ''} ${addr.detail ? '— ' + addr.detail : ''}`,
        addr.mapsUrl ? `• موقع الخريطة (Google Maps): ${addr.mapsUrl}` : `• المنطقة: ${o.shipping_zone || 'بريدة'}`,
        `• حالة الدفع: ${o.payment_method === 'bank_transfer' ? 'مدفوع مسبقاً (تحويل بنكي معتمد)' : 'مدفوع'}`,
        `⚠️ مهم: اطلب من العميل كود الاستلام (PIN المكون من 4 أرقام) عند التسليم وأرسله للإدارة لإقفال الطلب.`
      ].join('\n');
      window.open(`https://wa.me/${drvPhone.replace(/^0/, '966')}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      showToast('✓ تم تجهيز رسالة مهمة التوصيل للمندوب');
    }

    async function loadVerifications() {
      if (!currentUser?.perms?.manageVerifications) return;
      const el = document.getElementById('verifications-list'); if (!el) return;
      try {
        const r = await fetch('/api/admin/verifications');
        const d = await r.json();
        const accs = d.accounts || [];
        if (!accs.length) { el.innerHTML = '<div class="text-slate-400 py-2">لا توجد حسابات معلمين أو مناديب أو شركات بانتظار التوثيق حالياً.</div>'; return; }
        el.innerHTML = accs.map(a => `
          <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border p-2.5 bg-slate-50">
            <div><strong class="text-brand-900">${a.full_name}</strong> (${a.phone}) — <span class="font-bold">${a.role}</span> ${a.is_verified?'<span class="text-emerald-700 font-black">✓ موثّق</span>':'<span class="text-amber-700 font-black">⏳ بانتظار التوثيق</span>'}</div>
            <div class="flex gap-1.5">
              ${!a.is_verified ? `<button type="button" data-act="verify-acc" data-id="${esc(a.id)}" data-val="true" class="rounded-lg bg-emerald-600 text-white px-2.5 py-1 font-bold">اعتماد وتوثيق ✓</button>` : `<button type="button" data-act="verify-acc" data-id="${esc(a.id)}" data-val="false" class="rounded-lg bg-rose-100 text-rose-700 px-2.5 py-1 font-bold">إلغاء التوثيق</button>`}
            </div>
          </div>`).join('');
      } catch(e) {}
    }
    async function toggleVerify(id, status) {
      await fetch('/api/admin/verifications', { method:'PATCH', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ id, is_verified: status }) });
      showToast(status ? '✓ تم توثيق الحساب' : 'تم إلغاء التوثيق');
      loadVerifications();
    }

    function sendWa(code, name, phone, stLbl, pin) {
      const msg = `مرحباً ${name}، طلبك رقم ${code} من مركز يوسف للنسخ والتصوير حالته الآن: (${stLbl}).\nكود الاستلام (PIN): ${pin}\nالعنوان: بريدة، طريق الملك عبدالله، حي الصفراء — مقابل النخيل بلازا ومقابل الدانوب.`;
      window.open(`https://wa.me/${String(phone).replace(/^0/, '966')}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    }

    let activeQuoteFilter = 'all';
    function renderQuotes() {
      const el = document.getElementById('quotes-list');
      const qStatusMap = {
        pending: { l: 'بانتظار التسعير', cls: 'bg-amber-100 text-amber-900' },
        quoted: { l: 'مفعّل للدفع', cls: 'bg-sky-100 text-brand-900' },
        paid: { l: 'مدفوع ✓', cls: 'bg-emerald-100 text-emerald-800' },
        rejected: { l: 'مرفوض', cls: 'bg-rose-100 text-rose-800' },
      };
      const fltBar = `<div class="flex flex-wrap gap-1.5 mb-2 text-xs">` +
        [{id:'all',l:'الكل'},{id:'pending',l:'بانتظار التسعير'},{id:'quoted',l:'مفعّل للدفع'},{id:'paid',l:'مدفوع'},{id:'rejected',l:'مرفوض'}].map(f =>
          `<button type="button" data-qflt="${f.id}" class="qflt-b rounded-lg px-3 py-1 font-bold ${activeQuoteFilter===f.id?'bg-brand-900 text-white':'bg-white border'}">${f.l}</button>`
        ).join('') + `</div>`;
      const visQ = quotes.filter(q => activeQuoteFilter === 'all' || q.status === activeQuoteFilter);
      if (!visQ.length) { el.innerHTML = fltBar + '<div class="bg-white rounded-2xl p-6 text-center text-xs text-slate-500 border">لا توجد طلبات عروض أسعار في هذا التصنيف حالياً.</div>'; }
      else {
        el.innerHTML = fltBar + visQ.map(q => {
          const qs = qStatusMap[q.status] || qStatusMap.pending;
          return `
        <div class="bg-white rounded-2xl p-4 border shadow-sm space-y-2 text-xs break-words">
          <div class="flex flex-wrap justify-between items-center gap-2">
            <div class="flex flex-wrap items-center gap-2 font-black text-brand-900 break-words">
              <span>${esc(q.quote_code)} • ${esc(q.title)} (الكمية: ${q.quantity})</span>
              <span class="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${qs.cls}">${qs.l}</span>
            </div>
            <div class="font-bold text-slate-600">${esc(q.customer_name)} (${esc(q.customer_phone)}) — ${esc(q.account_type)}</div>
          </div>
          <div class="bg-slate-50 rounded-xl p-2.5 border break-words">${esc(q.details)}</div>
          <div class="flex flex-wrap items-center gap-2">
            <input id="qp-${esc(q.id)}" type="number" step="0.5" min="0.5" value="${esc(q.quoted_price_pre_vat || '')}" placeholder="السعر قبل الضريبة (ر.س)" class="rounded-xl border px-3 py-2 font-bold w-44" />
            <input id="qn-${esc(q.id)}" type="text" maxlength="500" value="${esc(q.admin_note || '')}" placeholder="ملاحظة للعميل" class="flex-1 rounded-xl border px-3 py-2 font-bold" />
            ${q.status === 'pending' ? `<button type="button" data-act="save-quote" data-id="${esc(q.id)}" class="rounded-xl bg-emerald-600 text-white px-4 py-2 font-black">تفعيل العرض للدفع ✓</button><button type="button" data-act="reject-quote" data-id="${esc(q.id)}" class="rounded-xl bg-amber-100 text-amber-900 px-3 py-2 font-bold">رفض</button>` : ''}
            ${currentUser?.perms?.managePricing ? `<button type="button" data-act="del-quote" data-id="${esc(q.id)}" class="rounded-xl bg-rose-100 text-rose-700 px-3 py-2 font-bold">حذف</button>` : ''}
            ${q.pdf_r2_key ? `<button type="button" data-act="dl-r2" data-r2-key="${esc(q.pdf_r2_key)}" data-r2-name="${esc(q.quote_code)}.pdf" class="rounded-xl bg-brand-900 text-white px-3 py-2 font-bold">⬇️ PDF</button>` : ''}
          </div>
        </div>`;
        }).join('');
      }
      el.querySelectorAll('.qflt-b').forEach(b => b.addEventListener('click', () => { activeQuoteFilter = b.dataset.qflt; renderQuotes(); }));
    }

    async function rejectQuote(id) {
      const note = (document.getElementById('qn-' + id)?.value || '').trim();
      const r = await fetch('/api/quotes/' + id, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'rejected', adminNote: note }) });
      const d = await r.json();
      if (r.ok && d.ok) { showToast('تم رفض عرض السعر'); loadQuotes(); }
      else showToast(d.error || 'تعذّر التحديث');
    }
    async function deleteQuote(id) {
      if (!confirm('حذف عرض السعر نهائياً؟')) return;
      const r = await fetch('/api/quotes/' + id, { method: 'DELETE' });
      const d = await r.json();
      if (r.ok && d.ok) { showToast('تم حذف عرض السعر'); loadQuotes(); }
      else showToast(d.error || 'غير مصرح بالحذف');
    }
    async function saveQuote(id) {
      const price = parseFloat(document.getElementById('qp-' + id).value);
      const note = document.getElementById('qn-' + id).value.trim();
      if (!price || price <= 0) { showToast('أدخل السعر أولاً'); return; }
      const r = await fetch('/api/quotes/' + id, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ quotedPricePreVat: price, adminNote: note, status: 'quoted' }) });
      const d = await r.json();
      if (r.ok && d.ok) { showToast('✓ تم تفعيل عرض السعر للدفع!'); loadQuotes(); }
      else showToast(d.error || 'تعذّر الحفظ');
    }

    function renderSettings() {
      const wrap = document.getElementById('settings-form-wrap');
      const S = settings || FALLBACK_SETTINGS;
      const pc = S.pricing_config || {};
      const pr = pc.printing || { A4: { bw: 0.10, color: 0.25 }, A3: { bw: 0.50, color: 2.00 } };
      const ad = pc.addons || { pageNum: 3, frame: 3, secret: 10 };
      const b4 = pc.binding?.A4 || { spiral: [5,7,10,15,20], tape: 5, thread: 35, thermal: 3 };
      const b3 = pc.binding?.A3 || { spiral: [10,20,30], tape: 6, thread: 40, thermal: 6 };
      const pl = pc.plans || { A2: { bw: 5, color: 15 }, A1: { bw: 10, color: 20 }, A0: { bw: 15, color: 25 } };
      const wd = pc.wide || { bannerPerSqm: 40, stickerPerSqm: 40, stickerCutPerSqm: 50 };
      const bd = pc.boards || { rollup_85x200: 150, foam_50x70: 50, foam_100x70: 70 };
      const st = pc.studio || { stickerSheet24: 12, notebookCoverThermal: 15, notebooks: { nb60: 5, nb100: 10, nb150: 15, nb200: 20 } };
      const cvCfg = pc.cv || { digitalPrice: 15, printPrice: 25 };
      const ft = pc.features || { enable_studio: true, enable_large: true, enable_quotes: true, enable_curricula: true, enable_notes: true, enable_packages: true, enable_cv: true };

      wrap.classList.remove('max-w-2xl');
      wrap.innerHTML = `
        <div class="rounded-xl bg-amber-50 border border-amber-200 p-3 text-[11px] font-bold text-amber-950">
          💡 جميع الأسعار أدناه <strong>قبل ضريبة القيمة المضافة 15%</strong> — أي تعديل يُحفظ في قاعدة البيانات ويُطبّق فوراً في المتجر وحسابات السيرفر.
        </div>

        <div class="border-b pb-4 space-y-3">
          <div class="font-black text-brand-900 text-sm">1. التشغيل والإعلانات والشحن والعمولات</div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="sm:col-span-3"><label class="block font-bold mb-1">شريط إعلان/تنبيه أعلى المتجر (اتركه فارغاً للإخفاء)</label><input id="set-announce" type="text" value="${esc(S.announcement_text || '')}" placeholder="مثال: خصم 10% بمناسبة العودة للمدارس أو تنويه بمواعيد العمل" class="w-full rounded-xl border p-2.5 font-bold" /></div>
            <div><label class="block font-bold mb-1">حالة الضغط في المركز</label><select id="set-crowd" class="w-full rounded-xl border p-2.5 font-bold"><option value="low" ${S.crowd_status==='low'?'selected':''}>خفيف (30–60 دقيقة)</option><option value="mid" ${S.crowd_status==='mid'?'selected':''}>متوسط (2–3 ساعات)</option><option value="high" ${S.crowd_status==='high'?'selected':''}>مزدحم (تفعيل المستعجل)</option></select></div>
            <div><label class="block font-bold mb-1">الحد الأدنى للطلب (ر.س)</label><input id="set-min" type="number" step="0.5" value="${S.min_order_pre_vat ?? 5}" class="w-full rounded-xl border p-2.5 font-bold" /></div>
            <div><label class="block font-bold mb-1">التوصيل المجاني ببريدة (من ر.س)</label><input id="set-freebur" type="number" value="${S.free_ship_buraydah_threshold ?? 150}" class="w-full rounded-xl border p-2.5 font-bold" /></div>
            <div><label class="block font-bold mb-1">شحن محافظات القصيم (ر.س)</label><input id="set-qassim" type="number" value="${S.ship_qassim_rate ?? 50}" class="w-full rounded-xl border p-2.5 font-bold" /></div>
            <div><label class="block font-bold mb-1">شحن باقي المملكة (ر.س)</label><input id="set-ksa" type="number" value="${S.ship_ksa_rate ?? 40}" class="w-full rounded-xl border p-2.5 font-bold" /></div>
            <div><label class="block font-bold mb-1">عمولة المندوب الثابتة (%)</label><input id="set-rep" type="number" value="${S.rep_commission_pct ?? 5}" class="w-full rounded-xl border p-2.5 font-bold" /></div>
            <div><label class="block font-bold mb-1">نسبة المنصة من هامش المعلم (%)</label><input id="set-tplat" type="number" value="${S.teacher_platform_fee_pct ?? 25}" class="w-full rounded-xl border p-2.5 font-bold" /></div>
            <div><label class="block font-bold mb-1">اسم مندوب التوصيل الافتراضي</label><input id="set-drv-name" type="text" value="${esc(localStorage.getItem('my_driver_name')||'مندوب المركز')}" class="w-full rounded-xl border p-2.5 font-bold" /></div>
            <div><label class="block font-bold mb-1">رقم واتساب المندوب</label><input id="set-drv-phone" type="tel" value="${esc(localStorage.getItem('my_driver_phone')||'')}" placeholder="05XXXXXXXX" class="w-full rounded-xl border p-2.5 font-bold" /></div>
          </div>
        </div>

        <div class="border-b pb-4 space-y-3">
          <div class="font-black text-brand-900 text-sm">2. أسعار الطباعة الأساسية (<span class="font-mono">A4 / A3</span>) والإضافات</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div><label class="block font-bold mb-1">A4 أبيض وأسود (وجه)</label><input id="pr-a4-bw" type="number" step="0.01" value="${pr.A4.bw}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">A4 ملون (وجه)</label><input id="pr-a4-col" type="number" step="0.01" value="${pr.A4.color}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">A3 أبيض وأسود (وجه)</label><input id="pr-a3-bw" type="number" step="0.01" value="${pr.A3.bw}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">A3 ملون (وجه)</label><input id="pr-a3-col" type="number" step="0.01" value="${pr.A3.color}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">إضافة ترقيم الصفحات</label><input id="ad-pnum" type="number" step="0.5" value="${ad.pageNum}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">إضافة إطار للصفحات</label><input id="ad-frame" type="number" step="0.5" value="${ad.frame}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">ميزة السرية العالية</label><input id="ad-secret" type="number" step="0.5" value="${ad.secret}" class="w-full rounded-xl border p-2 font-bold" /></div>
          </div>
        </div>

        <div class="border-b pb-4 space-y-3">
          <div class="font-black text-brand-900 text-sm">3. أسعار التغليف والتجليد (<span class="font-mono">A4 & A3</span>)</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div><label class="block font-bold mb-1">A4 سلك (1–50 ورقة)</label><input id="b4-sp1" type="number" step="0.5" value="${b4.spiral[0]}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">A4 سلك (51–100 ورقة)</label><input id="b4-sp2" type="number" step="0.5" value="${b4.spiral[1]}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">A4 سلك (101–150 ورقة)</label><input id="b4-sp3" type="number" step="0.5" value="${b4.spiral[2]}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">A4 سلك (151–200 ورقة)</label><input id="b4-sp4" type="number" step="0.5" value="${b4.spiral[3]}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">A4 سلك (201–310 ورقة)</label><input id="b4-sp5" type="number" step="0.5" value="${b4.spiral[4]}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">A4 شطرطون</label><input id="b4-tape" type="number" step="0.5" value="${b4.tape}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">A4 تجليد خيط كتاب</label><input id="b4-thread" type="number" step="0.5" value="${b4.thread}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">A4 تغليف حراري (للورقة)</label><input id="b4-therm" type="number" step="0.5" value="${b4.thermal}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">A3 سلك (1–100 ورقة)</label><input id="b3-sp1" type="number" step="0.5" value="${b3.spiral[0]}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">A3 سلك (101–200 ورقة)</label><input id="b3-sp2" type="number" step="0.5" value="${b3.spiral[1]}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">A3 سلك (201–300 ورقة)</label><input id="b3-sp3" type="number" step="0.5" value="${b3.spiral[2]}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">A3 شطرطون / خيط / حراري</label>
              <div class="grid grid-cols-3 gap-1">
                <input id="b3-tape" type="number" step="0.5" value="${b3.tape}" title="شطرطون A3" class="rounded-lg border p-1.5 font-bold text-center" />
                <input id="b3-thread" type="number" step="0.5" value="${b3.thread}" title="خيط A3" class="rounded-lg border p-1.5 font-bold text-center" />
                <input id="b3-therm" type="number" step="0.5" value="${b3.thermal}" title="حراري A3" class="rounded-lg border p-1.5 font-bold text-center" />
              </div>
            </div>
          </div>
        </div>

        <div class="border-b pb-4 space-y-3">
          <div class="font-black text-brand-900 text-sm">4. المخططات الهندسية والبنر والاستيكر واللوحات</div>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div><label class="block font-bold mb-1">مخطط A2 (أسود / ملون)</label><div class="grid grid-cols-2 gap-1.5"><input id="pl-a2-bw" type="number" value="${pl.A2.bw}" class="rounded-xl border p-2 font-bold" /><input id="pl-a2-col" type="number" value="${pl.A2.color}" class="rounded-xl border p-2 font-bold" /></div></div>
            <div><label class="block font-bold mb-1">مخطط A1 (أسود / ملون)</label><div class="grid grid-cols-2 gap-1.5"><input id="pl-a1-bw" type="number" value="${pl.A1.bw}" class="rounded-xl border p-2 font-bold" /><input id="pl-a1-col" type="number" value="${pl.A1.color}" class="rounded-xl border p-2 font-bold" /></div></div>
            <div><label class="block font-bold mb-1">مخطط A0 (أسود / ملون)</label><div class="grid grid-cols-2 gap-1.5"><input id="pl-a0-bw" type="number" value="${pl.A0.bw}" class="rounded-xl border p-2 font-bold" /><input id="pl-a0-col" type="number" value="${pl.A0.color}" class="rounded-xl border p-2 font-bold" /></div></div>
            <div><label class="block font-bold mb-1">بنر خارجي (ر.س / م)</label><input id="wd-ban" type="number" value="${wd.bannerPerSqm}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">استيكر (ر.س / م)</label><input id="wd-stk" type="number" value="${wd.stickerPerSqm}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">قص الاستيكر الإضافي (ر.س / م)</label><input id="set-stcut" type="number" value="${wd.stickerCutPerSqm}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">رول أب 85×200 سم</label><input id="bd-roll" type="number" value="${bd.rollup_85x200}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">فوم بورد 50×70 سم</label><input id="bd-f50" type="number" value="${bd.foam_50x70}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">فوم بورد 100×70 سم</label><input id="bd-f100" type="number" value="${bd.foam_100x70}" class="w-full rounded-xl border p-2 font-bold" /></div>
          </div>
        </div>

        <div class="border-b pb-4 space-y-3">
          <div class="font-black text-brand-900 text-sm">5. أسعار الاستوديو وتفعيل أقسام المتجر</div>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div><label class="block font-bold mb-1">استيكرات أسماء (24 حبة)</label><input id="st-stk" type="number" value="${st.stickerSheet24}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">غلاف الدفتر الحراري</label><input id="st-cov" type="number" value="${st.notebookCoverThermal}" class="w-full rounded-xl border p-2 font-bold" /></div>
            <div><label class="block font-bold mb-1">دفتر 60 / 100 ورقة</label><div class="grid grid-cols-2 gap-1.5"><input id="st-nb60" type="number" value="${st.notebooks.nb60}" class="rounded-xl border p-2 font-bold" /><input id="st-nb100" type="number" value="${st.notebooks.nb100}" class="rounded-xl border p-2 font-bold" /></div></div>
            <div><label class="block font-bold mb-1">دفتر 150 / 200 ورقة</label><div class="grid grid-cols-2 gap-1.5"><input id="st-nb150" type="number" value="${st.notebooks.nb150}" class="rounded-xl border p-2 font-bold" /><input id="st-nb200" type="number" value="${st.notebooks.nb200}" class="rounded-xl border p-2 font-bold" /></div></div>
            <div><label class="block font-bold mb-1">سيرة ذاتية (PDF رقمي / مطبوع)</label><div class="grid grid-cols-2 gap-1.5"><input id="cv-dig" type="number" value="${cvCfg.digitalPrice}" class="rounded-xl border p-2 font-bold" /><input id="cv-prt" type="number" value="${cvCfg.printPrice}" class="rounded-xl border p-2 font-bold" /></div></div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
            <label class="flex items-center gap-2 font-bold bg-slate-50 p-2 rounded-xl border"><input id="ft-studio" type="checkbox" ${ft.enable_studio!==false?'checked':''} class="accent-brand-900" /> تفعيل الاستوديو</label>
            <label class="flex items-center gap-2 font-bold bg-slate-50 p-2 rounded-xl border"><input id="ft-large" type="checkbox" ${ft.enable_large!==false?'checked':''} class="accent-brand-900" /> تفعيل المطبوعات الكبيرة</label>
            <label class="flex items-center gap-2 font-bold bg-slate-50 p-2 rounded-xl border"><input id="ft-quotes" type="checkbox" ${ft.enable_quotes!==false?'checked':''} class="accent-brand-900" /> تفعيل عروض الأسعار</label>
            <label class="flex items-center gap-2 font-bold bg-slate-50 p-2 rounded-xl border"><input id="ft-curr" type="checkbox" ${ft.enable_curricula!==false?'checked':''} class="accent-brand-900" /> تفعيل المناهج</label>
            <label class="flex items-center gap-2 font-bold bg-slate-50 p-2 rounded-xl border"><input id="ft-notes" type="checkbox" ${ft.enable_notes!==false?'checked':''} class="accent-brand-900" /> تفعيل المذكرات</label>
            <label class="flex items-center gap-2 font-bold bg-slate-50 p-2 rounded-xl border"><input id="ft-pkgs" type="checkbox" ${ft.enable_packages!==false?'checked':''} class="accent-brand-900" /> تفعيل الباقات</label>
            <label class="flex items-center gap-2 font-bold bg-slate-50 p-2 rounded-xl border"><input id="ft-cv" type="checkbox" ${ft.enable_cv!==false?'checked':''} class="accent-brand-900" /> تفعيل منشئ السيرة الذاتية</label>
          </div>
        </div>

        <button id="save-settings-btn" type="button" class="rounded-xl bg-brand-900 hover:bg-brand-800 text-white px-6 py-3 font-black">حفظ كافة الأسعار والإعدادات في Supabase ✓</button>`;

      const num = (id) => parseFloat(document.getElementById(id).value);
      document.getElementById('save-settings-btn').addEventListener('click', async () => {
        localStorage.setItem('my_driver_name', (document.getElementById('set-drv-name')?.value||'مندوب المركز').trim());
        localStorage.setItem('my_driver_phone', (document.getElementById('set-drv-phone')?.value||'').trim());
        const pricing_config = {
          printing: { A4: { bw: num('pr-a4-bw'), color: num('pr-a4-col') }, A3: { bw: num('pr-a3-bw'), color: num('pr-a3-col') } },
          addons: { pageNum: num('ad-pnum'), frame: num('ad-frame'), secret: num('ad-secret') },
          binding: {
            A4: { spiral: [num('b4-sp1'), num('b4-sp2'), num('b4-sp3'), num('b4-sp4'), num('b4-sp5')], tape: num('b4-tape'), thread: num('b4-thread'), thermal: num('b4-therm') },
            A3: { spiral: [num('b3-sp1'), num('b3-sp2'), num('b3-sp3')], tape: num('b3-tape'), thread: num('b3-thread'), thermal: num('b3-therm') },
          },
          plans: { A2: { bw: num('pl-a2-bw'), color: num('pl-a2-col') }, A1: { bw: num('pl-a1-bw'), color: num('pl-a1-col') }, A0: { bw: num('pl-a0-bw'), color: num('pl-a0-col') } },
          wide: { bannerPerSqm: num('wd-ban'), stickerPerSqm: num('wd-stk'), stickerCutPerSqm: num('set-stcut') },
          boards: { rollup_85x200: num('bd-roll'), foam_50x70: num('bd-f50'), foam_100x70: num('bd-f100') },
          cv: { digitalPrice: num('cv-dig'), printPrice: num('cv-prt') },
          studio: { stickerSheet24: num('st-stk'), notebookCoverThermal: num('st-cov'), notebooks: { nb60: num('st-nb60'), nb100: num('st-nb100'), nb150: num('st-nb150'), nb200: num('st-nb200') } },
          features: {
            enable_studio: document.getElementById('ft-studio').checked,
            enable_large: document.getElementById('ft-large').checked,
            enable_quotes: document.getElementById('ft-quotes').checked,
            enable_curricula: document.getElementById('ft-curr').checked,
            enable_notes: document.getElementById('ft-notes').checked,
            enable_packages: document.getElementById('ft-pkgs').checked,
            enable_cv: document.getElementById('ft-cv').checked,
          },
        };
        const r = await fetch('/api/settings', {
          method: 'PATCH', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            crowd_status: document.getElementById('set-crowd').value,
            announcement_text: document.getElementById('set-announce').value.trim(),
            min_order_pre_vat: num('set-min'),
            free_ship_buraydah_threshold: num('set-freebur'),
            ship_qassim_rate: num('set-qassim'),
            ship_ksa_rate: num('set-ksa'),
            rep_commission_pct: num('set-rep'),
            teacher_platform_fee_pct: num('set-tplat'),
            price_sticker_cut_sqm: num('set-stcut'),
            pricing_config,
          })
        });
        const d = await r.json();
        if (r.ok && d.ok) { settings = d.settings; showToast('✓ تم حفظ كافة الأسعار والإعدادات على السيرفر!'); }
        else showToast(d.error || 'تعذّر الحفظ — تأكد من تشغيل schema_update_v4.sql في Supabase');
      });
    }

    document.getElementById('login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const errEl = document.getElementById('login-err'); errEl.classList.add('hidden');
      const r = await fetch('/api/admin/auth', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: document.getElementById('adm-user').value, password: document.getElementById('adm-pass').value })
      });
      const d = await r.json();
      if (r.ok && d.ok && d.user) { enterApp(d.user); }
      else { errEl.textContent = d.error || 'بيانات الدخول غير صحيحة'; errEl.classList.remove('hidden'); }
    });

    document.getElementById('logout-btn').addEventListener('click', async () => {
      await fetch('/api/admin/auth', { method: 'DELETE' });
      location.reload();
    });

    document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(x => { x.classList.remove('bg-brand-700', 'text-white'); x.classList.add('text-slate-300'); });
      b.classList.add('bg-brand-700', 'text-white'); b.classList.remove('text-slate-300');
      document.querySelectorAll('.panel').forEach(p => p.classList.toggle('hidden', p.id !== 'panel-' + b.dataset.tab));
      if (b.dataset.tab === 'quotes') loadQuotes();
      if (b.dataset.tab === 'orders' || b.dataset.tab === 'analytics') loadOrders();
      if (b.dataset.tab === 'coupons') { loadCoupons(); loadVerifications(); }
      if (b.dataset.tab === 'shipping' || b.dataset.tab === 'settings') loadSettings();
      if (b.dataset.tab === 'curricula') { loadCurriculaAdmin(); loadNotesAdmin(); }
    }));

    document.getElementById('refresh-orders-btn').addEventListener('click', loadOrders);
    document.getElementById('refresh-quotes-btn').addEventListener('click', loadQuotes);
    document.getElementById('pin-cancel').addEventListener('click', () => { document.getElementById('pin-modal').classList.add('hidden'); document.getElementById('pin-modal').classList.remove('flex'); });
    document.getElementById('pin-inp').addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('pin-confirm').click(); });
    document.getElementById('pin-confirm').addEventListener('click', async () => {
      if (!pinTargetOrder) return;
      const pin = document.getElementById('pin-inp').value.trim();
      const r = await fetch(`/api/orders/${pinTargetOrder.id}/deliver`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pin }) });
      const d = await r.json();
      if (r.ok && d.ok) {
        document.getElementById('pin-modal').classList.add('hidden'); document.getElementById('pin-modal').classList.remove('flex');
        showToast(`✓ تم التحقق من PIN وتسليم الطلب ${pinTargetOrder.order_code}`);
        loadOrders();
      } else {
        const er = document.getElementById('pin-err'); er.textContent = d.error || 'رمز PIN غير صحيح'; er.classList.remove('hidden');
      }
    });

    checkAuth();
    let pollTimer = null;
    function startPoll() {
      stopPoll();
      pollTimer = setInterval(() => {
        if (currentUser && !document.hidden) loadOrders();
      }, 15000);
    }
    function stopPoll() {
      if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && currentUser) loadOrders();
    });

    document.getElementById('ticket-print-btn')?.addEventListener('click', () => window.print());
    document.getElementById('ticket-close-btn')?.addEventListener('click', () => {
      document.getElementById('ticket-modal').classList.add('hidden');
      document.getElementById('ticket-modal').classList.remove('flex');
    });
    document.getElementById('reload-verif-btn')?.addEventListener('click', () => loadVerifications());
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === 'del-coupon') deleteCoupon(btn.dataset.code);
      else if (act === 'del-district') delDistrict(btn.dataset.id);
      else if (act === 'reload-curr') loadCurriculaAdmin();
      else if (act === 'del-note') delNoteAdmin(btn.dataset.id);
      else if (act === 'verify-acc') toggleVerify(btn.dataset.id, btn.dataset.val === 'true');
      else if (act === 'save-quote') saveQuote(btn.dataset.id);
      else if (act === 'reject-quote') rejectQuote(btn.dataset.id);
      else if (act === 'del-quote') deleteQuote(btn.dataset.id);
      else if (act === 'dl-r2') downloadR2(btn.dataset.r2Key, btn.dataset.r2Name);
      else if (act === 'remind-cart') remindAbandonedCart(btn.dataset.id, btn.dataset.name, btn.dataset.phone, btn.dataset.sum);
    });
