/* MCDC حج — guided presenter tour «ابدأ العرض».
   A spotlight walk-through of the platform for live demos (≈10 minutes).
   - Starts from the login page (signs in as the company manager automatically) or from the topbar.
   - Each step navigates to a page, waits for its element, spotlights it and explains it.
   - Keyboard: ← / → (direction-aware), Space = next, Esc = end. Optional auto-play.
   - Uses only the synthetic demo data; nothing leaves the browser. */
(function () {
  'use strict';
  const A = window.APP; if (!A) return;
  const {L, esc, ic} = A;
  A.P.play = '<circle cx="12" cy="12" r="9.5"/><path d="m10 8.5 5.5 3.5-5.5 3.5z" fill="currentColor" stroke="none"/>';
  A.P.pause = '<rect x="7" y="5.5" width="3.4" height="13" rx="1"/><rect x="13.6" y="5.5" width="3.4" height="13" rx="1"/>';

  const MANAGER = 'manager@mcdc-hajj.demo';
  const AUTO_MS = 9000;
  const $v = s => document.querySelector('#view ' + s) || document.querySelector(s);
  /* find the card whose heading contains one of the given texts */
  const card = (...txt) => () => { const h = [...document.querySelectorAll('#view h3')].find(x => txt.some(t => x.textContent.includes(t))); return h && (h.closest('.card') || h); };
  const sel = s => () => $v(s);

  const STEPS = [
    {route:'dashboard', center:true, icon:'grid',
     t:['أهلاً بك في MCDC حج','Welcome to MCDC Hajj'],
     d:['جولة موجّهة لأهم ما تقدمه المنصة لإدارة الحملة: من التسجيل حتى العودة. نعمل الآن بحساب «مدير الشركة» وببيانات تجريبية كاملة (2,770 حاجاً).','A guided walk through how the platform runs a campaign, from registration to return. You are signed in as the company manager with full synthetic data (2,770 pilgrims).']},
    {route:'dashboard', el:sel('.kpis'), icon:'chart',
     t:['مؤشرات لحظية','Live indicators'],
     d:['لوحة واحدة تجمع أرقام الموسم: الحجاج المسجّلون، اكتمال المستندات، الإشغال، والتحصيل، وتتحدّث مع كل عملية في النظام.','One board for the season’s numbers: registered pilgrims, document completion, occupancy and collections, updated with every operation.']},
    {route:'dashboard', el:card('التنبيهات','Alerts'), icon:'alert',
     t:['تنبيهات تشغيلية مبكرة','Early operational alerts'],
     d:['تأخر حافلة، امتلاء مخيم، جوازات قاربت على الانتهاء… تصل التنبيهات للمسؤول المختص قبل أن تتحول إلى مشكلة.','Late buses, full camps, expiring passports… alerts reach the right officer before they become problems.']},
    {route:'pilgrims', el:sel('#view > .card'), icon:'users',
     t:['سجل الحجاج','Pilgrim registry'],
     d:['ملف موحّد لكل حاج مع بحث وفلترة فورية بالحملة والجنسية والحالة والفوج، واستيراد ذكي من Excel يكتشف التكرار تلقائياً.','One record per pilgrim with instant search and filters by campaign, nationality, status and group, plus smart Excel import with duplicate detection.']},
    {route:'housing', el:sel('.floor-bar'), icon:'bed',
     t:['التسكين الذكي','Smart housing'],
     d:['خريطة الطوابق والغرف بالألوان، مع «توزيع تلقائي» يجمع العائلات ويفصل الأقسام ويراعي كبار السن.','Colour-coded floors and rooms, with auto-assign that keeps families together, separates sections and prioritises the elderly.']},
    {route:'transport', el:card('الخريطة','map'), icon:'bus',
     t:['النقل والتتبّع','Transport & tracking'],
     d:['جدول الرحلات وحالة كل حافلة على الخريطة، ومخطط مقاعد لكل حافلة، وإشعار الحجاج بموعد التحرك بضغطة واحدة.','Trip schedule and each bus on the map, seat plans per bus, and one-tap departure notices to pilgrims.']},
    {route:'tafweej', el:sel('#scan'), icon:'checks',
     t:['التفويج والحضور','Tafweej & attendance'],
     d:['يمسح المشرف بطاقات فوجه عند نقطة التجمع؛ يظهر الغائبون فوراً ويمكن مراسلتهم مباشرة، ويعمل المسح دون اتصال ثم يُزامن.','Supervisors scan their group’s cards at the assembly point; absentees show instantly and can be messaged. Works offline, then syncs.']},
    {route:'cards', el:sel('.idc-tabs'), icon:'card',
     t:['بطاقات الحجاج والموظفين','Pilgrim & staff cards'],
     d:['بطاقة لكل حاج وبطاقة لكل موظف بلون وعلامة تميّز الوظيفة ومربعات مناطق الدخول، جاهزة للطباعة بمقاس البطاقة القياسي.','A card for every pilgrim and staff member, with a colour and mark per job and access-zone squares, print-ready at standard ID size.']},
    {route:'cards', el:() => document.querySelector('.modal .idc-back') || document.querySelector('.modal .idc-stage'), icon:'qr',
     before:() => { const p = A.getPilgrim(A.DB.SHOWCASE_ID) || A.scope('pilgrims')[0]; if (p) A.views.cardModal(p); }, after:() => A.closeModal(),
     t:['رمز QR آمن','Secure QR'],
     d:['يحمل الرمز رمز تحقق فقط — لا بيانات صحية ولا شخصية. عند الفقد تُلغى البطاقة فوراً وتُصدر بديلة بإصدار جديد.','The QR holds only a verification token — no health or personal data. A lost card is revoked instantly and reissued with a new version.']},
    {route:'health', el:sel('.denied'), icon:'lock',
     t:['خصوصية البيانات الصحية','Health data privacy'],
     d:['حتى مدير الشركة لا يرى الملف الصحي. البيانات الطبية متاحة للفريق الطبي فقط، وكل اطلاع عليها مسجّل في سجل التدقيق.','Even the company manager cannot open health records. Medical data is for the medical team only, and every view is audited.']},
    {route:'luggage', el:sel('#bagScan'), icon:'qr',
     t:['تتبّع الحقائب','Luggage tracking'],
     d:['ملصق QR لكل قطعة بلون الفوج، ومسح عند التحميل والوصول والتسليم؛ تظهر الحقيبة المفقودة بآخر نقطة مسح معروفة.','A QR tag per piece in the group colour, scanned at loading, arrival and delivery; a missing bag shows its last known scan.']},
    {route:'ai', el:card('توصيات','recommend'), icon:'star',
     t:['توصيات ذكية بموافقتك','AI recommendations, with approval'],
     d:['يقترح النظام إعادة توزيع، دمج أفواج، وتذكيرات دفع مع نسبة الثقة — ولا يُطبَّق شيء دون موافقة المسؤول.','The system suggests reassignments, group merges and payment reminders with a confidence score — nothing applies without approval.']},
    {route:'sos', el:card('مواقع','Locations'), icon:'alert',
     t:['الاستغاثة والحالات الطارئة','SOS & emergencies'],
     d:['زر استغاثة في تطبيق الحاج يرسل موقعه لأقرب مشرف، مع تتبع الحالة حتى إغلاقها.','An SOS button in the pilgrim app sends the location to the nearest supervisor and tracks the case until closed.']},
    {route:'apps', el:sel('.phones'), icon:'phone',
     t:['تطبيقات الميدان','Field apps'],
     d:['تطبيق للحاج (البطاقة الرقمية والجدول والتنبيهات)، وتطبيق للسائق، وتطبيق للعائلة للاطمئنان — من نفس المنصة.','A pilgrim app (digital card, schedule, alerts), a driver app and a family app — all from the same platform.']},
    {route:'dashboard', center:true, end:true, icon:'checks',
     t:['شكراً لكم','Thank you'],
     d:['هذه نسخة عرض ببيانات اصطناعية وتكاملات تجريبية (Mock). تُحذف كل البيانات من الجهاز تلقائياً عند تسجيل الخروج.','This is a demo with synthetic data and mock integrations. All data is wiped from the device automatically at sign-out.']}
  ];

  let i = -1, root = null, raf = 0, timer = 0, auto = false, lastRect = '', stepEl = null, busyStep = false;
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function waitFor(fn, ms = 2200) { const t0 = performance.now(); while (performance.now() - t0 < ms) { const el = fn(); if (el && el.getBoundingClientRect().height > 0) return el; await wait(60); } return null; }

  function build() {
    root = document.createElement('div'); root.id = 'tour'; root.className = 'tour'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true');
    root.innerHTML = `<div class="tour-veil"></div><div class="tour-spot"></div>
      <div class="tour-card" tabindex="-1" aria-live="polite">
        <div class="tour-prog"><i></i></div>
        <div class="tour-h"><span class="tour-ic"></span><div class="tour-hd"><small class="tour-n"></small><b class="tour-t"></b></div>
          <button class="tour-x" data-t="end" aria-label="${esc(L('إنهاء الجولة','End tour'))}">${ic('x')}</button></div>
        <p class="tour-d"></p>
        <div class="tour-dots"></div>
        <div class="tour-f"><button class="tour-auto" data-t="auto"></button><span class="grow"></span>
          <button class="btn btn-ghost btn-sm" data-t="prev">${esc(L('السابق','Back'))}</button>
          <button class="btn btn-primary btn-sm" data-t="next"></button></div>
      </div>`;
    document.body.appendChild(root);
    root.querySelector('.tour-dots').innerHTML = STEPS.map((_, k) => `<button data-go="${k}" aria-label="${k + 1}"></button>`).join('');
    root.addEventListener('click', e => { const b = e.target.closest('[data-t],[data-go]'); if (!b) return;
      if (b.dataset.go) return go(+b.dataset.go);
      ({next, prev, end: () => end(), auto: toggleAuto, restart: () => go(1)})[b.dataset.t](); });
    document.addEventListener('keydown', onKey, true);
    addEventListener('resize', place); addEventListener('scroll', place, true);
    document.body.classList.add('touring');
    const loop = () => { if (!root) return; place(); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop);
  }
  function onKey(e) {
    if (!root) return; const rtl = document.documentElement.dir === 'rtl';
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); end(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); rtl ? next() : prev(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); rtl ? prev() : next(); }
    else if (e.key === ' ' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); next(); }
  }
  function place() {
    if (!root) return; const s = STEPS[i]; if (!s) return;
    const spot = root.querySelector('.tour-spot'), cardEl = root.querySelector('.tour-card'), vw = innerWidth, vh = innerHeight, mob = vw < 720;
    root.classList.toggle('sheet', mob);
    if (!stepEl || !stepEl.isConnected || s.center) { root.classList.add('center'); spot.style.opacity = 0; if (!mob) { cardEl.style.top = ''; cardEl.style.left = ''; } return; }
    root.classList.remove('center');
    const r = stepEl.getBoundingClientRect(), pad = 8;
    const box = {l: Math.max(6, r.left - pad), t: Math.max(6, r.top - pad)}; box.r = Math.min(vw - 6, r.right + pad); box.b = Math.min(vh - 6, r.bottom + pad);
    const key = [box.l, box.t, box.r, box.b, vw, vh].map(Math.round).join(',');
    if (key === lastRect) return; lastRect = key;
    Object.assign(spot.style, {opacity: 1, left: box.l + 'px', top: box.t + 'px', width: Math.max(0, box.r - box.l) + 'px', height: Math.max(0, box.b - box.t) + 'px'});
    if (mob) { cardEl.style.top = ''; cardEl.style.left = ''; return; }
    const cw = cardEl.offsetWidth, ch = cardEl.offsetHeight, gap = 14;
    const clampX = x => Math.min(vw - cw - 16, Math.max(16, x)), clampY = y => Math.min(vh - ch - 16, Math.max(16, y));
    let top, left = clampX((box.l + box.r) / 2 - cw / 2);
    if (box.b + gap + ch <= vh - 12) top = box.b + gap;                                   // below
    else if (box.t - gap - ch >= 12) top = box.t - gap - ch;                              // above
    else if (box.l - gap - cw >= 12) { left = box.l - gap - cw; top = clampY((box.t + box.b) / 2 - ch / 2); }   // beside (left)
    else if (vw - box.r - gap - cw >= 12) { left = box.r + gap; top = clampY((box.t + box.b) / 2 - ch / 2); }   // beside (right)
    else top = vh - ch - 18;                                                              // large target: dock at bottom
    cardEl.style.top = Math.round(top) + 'px'; cardEl.style.left = Math.round(left) + 'px';
  }
  function paint() {
    const s = STEPS[i], n = STEPS.length, q = x => root.querySelector(x);
    q('.tour-n').textContent = s.end ? L('نهاية الجولة', 'End of tour') : (i === 0 ? L('جولة العرض', 'Presenter tour') : L(`الخطوة ${i} من ${n - 2}`, `Step ${i} of ${n - 2}`));
    q('.tour-t').textContent = L(s.t[0], s.t[1]);
    q('.tour-d').textContent = L(s.d[0], s.d[1]);
    q('.tour-ic').innerHTML = ic(s.icon || 'star');
    q('[data-t=prev]').style.visibility = i === 0 ? 'hidden' : '';
    q('[data-t=next]').textContent = s.end ? L('إنهاء العرض', 'Finish') : (i === 0 ? L('ابدأ الجولة', 'Start tour') : L('التالي', 'Next'));
    if (s.end) { if (!q('[data-t=restart]')) q('[data-t=prev]').insertAdjacentHTML('beforebegin', `<button class="btn btn-ghost btn-sm" data-t="restart">${esc(L('إعادة الجولة', 'Restart'))}</button>`); }
    else { const rs = q('[data-t=restart]'); if (rs) rs.remove(); }
    q('[data-t=auto]').innerHTML = `${ic(auto ? 'pause' : 'play')}<span>${esc(auto ? L('إيقاف التشغيل التلقائي', 'Pause auto-play') : L('تشغيل تلقائي', 'Auto-play'))}</span>`;
    q('[data-t=auto]').setAttribute('aria-pressed', auto);
    root.querySelectorAll('.tour-dots button').forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('done', k < i); });
    const bar = q('.tour-prog i'); bar.style.transition = 'none'; bar.style.width = (i / (n - 1) * 100) + '%';
    if (auto && !s.end) { bar.offsetWidth; bar.style.transition = `width ${AUTO_MS}ms linear`; bar.style.width = ((i + 1) / (n - 1) * 100) + '%'; }
  }
  async function go(k) {
    if (busyStep || k < 0 || k >= STEPS.length) return; busyStep = true; clearTimeout(timer);
    const prevStep = STEPS[i]; if (prevStep && prevStep.after) { try { prevStep.after(); } catch (e) {} }
    i = k; const s = STEPS[i]; stepEl = null; lastRect = '';
    root.classList.add('moving');
    if (s.route && location.hash !== '#/' + s.route) { location.hash = '#/' + s.route; await wait(80); }
    if (s.before) { await wait(120); try { s.before(); } catch (e) {} }
    if (!s.center && s.el) {
      stepEl = await waitFor(s.el);
      if (stepEl) {
        const mob = innerWidth < 720, sheetH = mob ? (root.querySelector('.tour-card').offsetHeight || 280) : 0, r = stepEl.getBoundingClientRect();
        if (r.top < 70 || r.bottom > innerHeight - 40 - sheetH) {
          stepEl.style.scrollMarginTop = '84px';
          stepEl.scrollIntoView({block: mob || r.height > innerHeight * .7 ? 'start' : 'center', behavior: reduced() ? 'auto' : 'smooth'});
        }
        await wait(reduced() ? 30 : 360);
      }
    }
    paint(); root.classList.remove('moving'); place();
    root.querySelector('.tour-card').focus({preventScroll: true});
    busyStep = false;
    if (auto && !s.end) timer = setTimeout(next, AUTO_MS);
  }
  const next = () => { if (STEPS[i] && STEPS[i].end) return end(true); go(i + 1); };
  const prev = () => go(i - 1);
  function toggleAuto() { auto = !auto; paint(); clearTimeout(timer); if (auto && !STEPS[i].end) timer = setTimeout(next, AUTO_MS); }
  function end(done) {
    if (!root) return; clearTimeout(timer); cancelAnimationFrame(raf);
    const s = STEPS[i]; if (s && s.after) { try { s.after(); } catch (e) {} }
    document.removeEventListener('keydown', onKey, true); removeEventListener('resize', place); removeEventListener('scroll', place, true);
    root.classList.add('out'); const r = root; root = null; i = -1; stepEl = null; document.body.classList.remove('touring');
    setTimeout(() => r.remove(), reduced() ? 0 : 220);
    if (done) A.toast(L('انتهت الجولة — المنصة جاهزة للتجربة الحرة', 'Tour finished — the platform is yours to explore'), false, 'ok');
  }
  async function asManager() {
    const u = A.me();
    if (u && u.email === MANAGER) return true;
    if (u && !(await A.confirmDlg({type: 'info', title: L('بدء جولة العرض', 'Start the presenter tour'), msg: L('تعمل الجولة بحساب «مدير الشركة» لإظهار كامل الصلاحيات. سيتم التبديل إليه الآن.', 'The tour runs as the company manager to show full access. You will be switched to that account now.'), ok: L('متابعة', 'Continue')}))) return false;
    if (u) A.clearSession();
    const r = A.login(MANAGER, A.DB.DEMO_PASSWORD, false); if (!r.ok) { A.toast(r.msg, true); return false; }
    if (!A.dataLoaded) await A.loadData();
    location.hash = '#/dashboard'; A.render(); await wait(250);
    return true;
  }
  async function start() {
    if (root) return;
    if (!(await asManager())) return;
    auto = false; build(); go(0);
  }
  A.tour = {start, end, get active() { return !!root; }, steps: STEPS};
})();
