/* MCDC حج — views part 1 */
(function(){
'use strict';
const A = window.APP, V = A.views;
const {t, L, nm, esc, fmt, $, $$, ic, kpi, pct, bar, badge, stBadge, av, modal, closeModal, toast, pageHead, log, can, scope, getPilgrim} = A;
const pkgOf = id => A.DB.PACKAGES.find(p => p.id === id) || {};
const campOf = id => A.DB.campaigns.find(c => c.id === id) || {};
const userOf = id => A.DB.users.find(u => u.id === id);
const roomOf = id => A.DB.rooms.find(r => r.id === id);
const hotelOf = id => A.DB.hotels.find(h => h.id === id);
const busOf = id => A.DB.buses.find(b => b.id === id);
const groupOf = id => A.DB.groups.find(g => g.id === id);
const docMissing = p => p.docs.filter(d => d.status === 'missing' || d.status === 'expiring').length;
A.h = {pkgOf, campOf, userOf, roomOf, hotelOf, busOf, groupOf, docMissing};

/* ============ LOGIN ============ */
V.login = function(){
  document.body.className = ''; document.body.dataset.route = 'login';
  const U = id => A.DB.users.find(u => u.id === id);
  const GROUPS = [
    [L('الإدارة','Management'), 'building', ['u2','u3','u12','u1']],
    [L('الميدان والتشغيل','Field operations'), 'bus', ['u4','u9','u6','u7','u5']],
    [L('الرعاية الصحية','Healthcare'), 'heart', ['u8','u11']],
    [L('تطبيقات الجوال','Mobile apps'), 'phone', ['u30','u31','u32']],
    [L('إثبات عزل الشركات','Tenant isolation'), 'shield', ['u21']]
  ];
  const feats = [['users', L('الحجاج والتسجيل','Pilgrims & registration'), L('استيراد ذكي وملف واحد لكل حاج','Smart import, one record per pilgrim')], ['qr', L('بطاقة QR آمنة','Secure QR card'), L('تحقق فوري دون أي بيانات حساسة','Instant check, no sensitive data')], ['bus', L('السكن والنقل والتفويج','Housing, transport & grouping'), L('توزيع ومسح حضور لحظي','Live assignment & attendance')], ['heart', L('رعاية صحية بخصوصية تامة','Private healthcare'), L('للطاقم الطبي فقط وكل اطلاع مسجّل','Medical staff only, every view logged')]];
  $('#app').innerHTML = `
  <div class="login">
    <section class="login-brand pattern">
      <svg class="lb-arch" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M14 60V30c0-11 8-19 18-23 10 4 18 12 18 23v30" stroke="currentColor" stroke-width="1.2"/><path d="M21 60V32c0-7 5-12 11-15 6 3 11 8 11 15v28" stroke="currentColor" stroke-width=".8"/></svg>
      <div class="lb-top"><div class="logo"><div class="logo-mark lb-mark">${A.LOGO_SVG}</div><div><b class="lb-name">MCDC <em>${L('حج','Hajj')}</em></b><small>${t('brandSub')}</small></div></div><span class="lb-chip">${t('season')}</span></div>
      <div class="lb-mid">
        <h1>${t('hero1')}<br><span>${t('hero2')}</span></h1>
        <p>${t('hero3')}</p>
        <div class="lb-feats">${feats.map(([i, a, b]) => `<div class="lb-feat"><span>${ic(i)}</span><div><b>${a}</b><small>${b}</small></div></div>`).join('')}</div>
      </div>
      <div class="lb-bottom">
        <div class="lb-stats">${[['48', L('خدمة متكاملة','services')], [fmt(window.DB0.pilgrims.length), L('حاجاً في العرض','demo pilgrims')], ['3', L('كمبيوتر · جوال · بطاقة','web · mobile · card')]].map(([n, l]) => `<div><b>${n}</b><small>${l}</small></div>`).join('')}</div>
        <div class="lb-credit">${A.credit('brand')}</div>
        <div class="lb-foot">© 1448 ${L('مكة للإنشاء والتعمير','Makkah Construction & Development')} · ${L('نسخة عرض ببيانات اصطناعية','Demo with synthetic data')}</div>
      </div>
    </section>
    <section class="login-form">
      <div class="login-card">
        <div class="lc-top"><div class="logo lc-logo"><div class="logo-mark">${A.LOGO_SVG}</div><b>MCDC <em>${L('حج','Hajj')}</em></b></div><button type="button" class="lc-theme" id="lgTheme" aria-label="theme" title="${L('الوضع الليلي / النهاري','Dark / light mode')}">${ic(A.theme() === 'dark' ? 'sun' : 'moon')}</button><button class="btn btn-sm btn-ghost lc-lang" id="lgLang">${ic('globe')} ${A.lang === 'ar' ? 'English' : 'عربي'}</button></div>
        <h2>${t('login_title')}</h2><p class="muted lc-sub">${t('login_sub')}</p>
        <form id="lgForm" class="lc-form" autocomplete="on" novalidate>
          <label class="fld"><span class="fld-l">${t('email')}</span><span class="fld-w">${ic('mail')}<input class="input ltr" id="lgEmail" type="email" required autocomplete="username" inputmode="email" placeholder="name@mcdc-hajj.demo"></span></label>
          <label class="fld"><span class="fld-l">${t('password')}</span><span class="fld-w">${ic('lock')}<input class="input ltr" id="lgPwd" type="password" required autocomplete="current-password" placeholder="••••••••"><button type="button" class="fld-eye" id="lgEye" aria-label="${L('إظهار كلمة المرور','Show password')}">${ic('eye')}</button></span></label>
          <div class="lc-row"><label class="lc-rem"><input type="checkbox" id="lgRem"><span class="sw"></span>${t('remember')}</label><a href="#" id="lgForgot">${L('نسيت كلمة المرور؟','Forgot password?')}</a></div>
          <div id="lgErr" class="lc-err" role="alert"></div>
          <button class="btn btn-primary lc-submit" id="lgGo"><span>${t('signin')}</span><i class="spin"></i></button>
        </form>
        <div class="lc-or"><span>${L('أو للعرض','or for the demo')}</span></div>
        <button class="btn lc-demo" id="lgDemo">${ic('grid')}<span><b>${L('الدخول بحساب تجريبي','Sign in with a demo account')}</b><small>${L('15 حساباً بأدوار مختلفة · كلمة المرور','15 accounts, different roles · password')} <bdi class="ltr">${A.DB.DEMO_PASSWORD}</bdi></small></span>${ic('chev')}</button>
        <button class="btn lc-demo lc-tour" id="lgTour"><span class="lt-ic">${ic('play')}</span><span><b>${L('ابدأ العرض الموجّه','Start the guided tour')}</b><small>${L('جولة تفاعلية بأهم خدمات المنصة · 10 دقائق تقريباً','Interactive walk-through of key services · about 10 min')}</small></span>${ic('chev')}</button>
        <div class="lc-links"><a href="#/register">${ic('flag')} ${L('تسجيل الحجاج','Pilgrim registration')}</a><a href="#/camp">${ic('eye')} ${L('شاشة المخيم','Camp screen')}</a></div>
        <p class="lc-sec">${ic('shield')} ${L('اتصال مشفّر · صلاحيات حسب الدور · سجل تدقيق لكل عملية','Encrypted · role-based access · full audit log')}</p>
        <div class="lc-credit">${A.credit('form')}</div>
      </div>
    </section>
  </div>`;
  const form = $('#lgForm'), err = $('#lgErr');
  const setErr = (m, shake) => { err.textContent = m || ''; err.classList.toggle('on', !!m); if (shake) { const c = $('.login-card'); c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); } };
  const submit = async () => {
    const email = $('#lgEmail').value.trim(), pwd = $('#lgPwd').value;
    $$('.fld').forEach(f => f.classList.remove('bad'));
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) { $('#lgEmail').closest('.fld').classList.add('bad'); return setErr(L('أدخل بريداً إلكترونياً صحيحاً','Enter a valid email'), true); }
    if (!pwd) { $('#lgPwd').closest('.fld').classList.add('bad'); return setErr(L('أدخل كلمة المرور','Enter your password'), true); }
    const go = $('#lgGo'); go.classList.add('loading'); go.disabled = true;
    await new Promise(r => setTimeout(r, 450));
    const r = A.login(email, pwd, $('#lgRem').checked);
    go.classList.remove('loading'); go.disabled = false;
    if (!r.ok) {
      setErr(r.msg, true); $$('.fld').forEach(f => f.classList.add('bad'));
      if (r.locked) A.alertDlg({type:'lock', title:L('تم إيقاف الدخول مؤقتاً','Sign-in temporarily locked'), msg:L(`لحماية الحسابات أوقفنا محاولات الدخول لمدة ${r.wait || 60} ثانية بعد 5 محاولات خاطئة. سُجّلت المحاولات في سجل التدقيق.`, `To protect accounts, sign-in is paused for ${r.wait || 60} seconds after 5 failed attempts. The attempts were logged.`), ok:L('حسناً','OK')});
      else if (r.left !== undefined && r.left <= 2) A.alertDlg({type:'warn', title:L('تنبيه أمني','Security warning'), msg:L(`بيانات الدخول غير صحيحة. ${r.left === 1 ? 'تبقّت محاولة واحدة' : 'تبقّت محاولتان'} قبل إيقاف الدخول مؤقتاً.`, `Incorrect credentials. ${r.left} attempt(s) left before a temporary lock.`), ok:L('فهمت','Got it')});
      return;
    }
    const u = A.me();
    await A.loadData();
    location.hash = '#/dashboard'; A.render();
  };
  form.onsubmit = e => { e.preventDefault(); submit(); };
  $('#lgEye').onclick = () => { const i = $('#lgPwd'), show = i.type === 'password'; i.type = show ? 'text' : 'password'; $('#lgEye').innerHTML = ic(show ? 'eyeoff' : 'eye'); i.focus(); };
  $('#lgLang').onclick = () => A.setLang(A.lang === 'ar' ? 'en' : 'ar');
  $('#lgTheme').onclick = () => A.toggleTheme($('#lgTheme'));
  $('#lgForgot').onclick = e => { e.preventDefault(); A.alertDlg({type:'info', title:L('استعادة كلمة المرور','Password recovery'), msg:L('في النسخة الإنتاجية يصلك رابط استعادة مؤقت على بريدك المسجّل. في نسخة العرض كلمة المرور لجميع الحسابات: ','In production a temporary reset link is emailed to you. In this demo every account uses: ') + A.DB.DEMO_PASSWORD, ok:L('حسناً','OK')}); };
  $('#lgTour').onclick = () => A.tour && A.tour.start();
  $('#lgDemo').onclick = () => {
    const m = A.modal(L('اختر حساباً تجريبياً','Choose a demo account'), `<div class="demo-pick">
      <div class="dp-pwd">${ic('key')}<span>${L('كلمة المرور لجميع الحسابات','Password for all accounts')}</span><b class="ltr">${A.DB.DEMO_PASSWORD}</b></div>
      ${GROUPS.map(([g, i, ids]) => `<div class="dp-g"><div class="dp-h">${ic(i)}<b>${g}</b></div><div class="dp-list">${ids.map(U).filter(Boolean).map(u => `<button class="dp-acc" data-e="${esc(u.email)}">${av(nm(u))}<span><b>${esc(nm(A.DB.roles[u.role]))}${u.company === 'c2' ? L(' · مؤسسة النور',' · Al-Noor') : ''}</b><small>${esc(nm(u))}</small><small class="ltr">${esc(u.email)}</small></span>${ic('chev')}</button>`).join('')}</div></div>`).join('')}</div>`, '', {wide:true});
    $$('.dp-acc', m).forEach(b => b.onclick = () => { A.closeModal(); $('#lgEmail').value = b.dataset.e; $('#lgPwd').value = A.DB.DEMO_PASSWORD; setErr(''); submit(); });
  };
  setTimeout(() => { if (innerWidth >= 960) $('#lgEmail').focus(); }, 50);
};


/* ============ DAILY REGISTRATIONS CHART ============
   Summary strip + gridlines with axis values + average line + value labels +
   interactive tooltip (hover, tap, keyboard) + daily / cumulative toggle. */
function regChart(host, perDay, P) {
  if (!host) return;
  const HM = L('ذو القعدة', 'Dhu al-Qadah');
  const n = perDay.length, total = perDay.reduce((a, b) => a + b, 0), avg = total / n;
  const wk = perDay.slice(-7).reduce((a, b) => a + b, 0), pw = perDay.slice(-14, -7).reduce((a, b) => a + b, 0);
  const chg = pw ? Math.round((wk - pw) / pw * 100) : 0, peakI = perDay.indexOf(Math.max(...perDay));
  const fShare = P.length ? P.filter(p => p.gender === 'f').length / P.length : .45;
  const cum = perDay.reduce((a, v, i) => (a.push((a[i - 1] || 0) + v), a), []);
  let mode = 'd';
  const nice = m => { const s = Math.pow(10, Math.floor(Math.log10(m || 1))); return Math.ceil(m / s / (m / s > 5 ? 2 : 1)) * s * (m / s > 5 ? 2 : 1) || 1; };
  const draw = () => {
    const vals = mode === 'd' ? perDay : cum, top = nice(Math.max(...vals) * 1.1), ticks = [top, top * 2 / 3, top / 3, 0].map(Math.round);
    host.innerHTML = `
      <div class="rc-sum">
        <div><small>${L('إجمالي الفترة', 'Period total')}</small><b>${fmt(total)}</b></div>
        <div><small>${L('المتوسط اليومي', 'Daily average')}</small><b>${avg.toFixed(1)}</b></div>
        <div><small>${L('أعلى يوم', 'Peak day')}</small><b>${perDay[peakI]} <em>${peakI + 1} ${HM}</em></b></div>
        <div><small>${L('مقارنة بالأسبوع السابق', 'vs previous week')}</small><b class="${chg >= 0 ? 'up' : 'down'}">${chg >= 0 ? '▲' : '▼'} ${Math.abs(chg)}%</b></div>
      </div>
      <div class="rc">
        <div class="rc-y" aria-hidden="true">${ticks.map(t => `<span>${fmt(t)}</span>`).join('')}</div>
        <div class="rc-plot">
          <div class="rc-grid" aria-hidden="true">${ticks.map(() => '<i></i>').join('')}</div>
          ${mode === 'd' ? `<div class="rc-avg" style="bottom:${avg / top * 100}%" aria-hidden="true"><span>${L('المتوسط', 'avg')} ${avg.toFixed(1)}</span></div>` : ''}
          <div class="rc-bars" role="list">${vals.map((v, i) => `<button class="rc-b${i === n - 1 ? ' today' : ''}${mode === 'd' && i === peakI ? ' peak' : ''}" data-i="${i}" role="listitem" aria-label="${i + 1} ${HM}: ${v} ${L('تسجيل', 'registrations')}"><i style="--h:${v / top * 100}%"><span>${fmt(v)}</span></i></button>`).join('')}</div>
          <div class="rc-tip" role="status" aria-live="polite" hidden></div>
        </div>
        <div class="rc-x" aria-hidden="true">${vals.map((_, i) => `<span>${i + 1}</span>`).join('')}</div>
      </div>
      <div class="rc-legend"><span><i class="lg-b"></i>${mode === 'd' ? L('تسجيلات اليوم', 'Daily registrations') : L('الإجمالي التراكمي', 'Running total')}</span><span><i class="lg-t"></i>${L('اليوم', 'Today')}</span>${mode === 'd' ? `<span><i class="lg-a"></i>${L('المتوسط اليومي', 'Daily average')}</span>` : ''}<span class="muted">${HM} 1448</span></div>`;
    const tip = host.querySelector('.rc-tip'), plot = host.querySelector('.rc-plot');
    const show = b => {
      const i = +b.dataset.i, v = perDay[i], d = i ? v - perDay[i - 1] : 0, f = Math.round(v * fShare);
      host.querySelectorAll('.rc-b.on').forEach(x => x.classList.remove('on')); b.classList.add('on');
      tip.innerHTML = `<div class="rt-h">${i + 1} ${HM} 1448${i === n - 1 ? ` · <em>${L('اليوم', 'today')}</em>` : ''}</div>
        <div class="rt-v"><b>${fmt(v)}</b> ${L('تسجيل جديد', 'new registrations')}</div>
        <div class="rt-r"><span>${L('مقارنة بالأمس', 'vs previous day')}</span><b class="${d >= 0 ? 'up' : 'down'}"><bdi dir="ltr">${i ? (d >= 0 ? '+' : '−') + Math.abs(d) : '—'}</bdi></b></div>
        <div class="rt-r"><span>${L('مقارنة بالمتوسط', 'vs average')}</span><b class="${v >= avg ? 'up' : 'down'}"><bdi dir="ltr">${v >= avg ? '+' : '−'}${Math.abs(Math.round((v - avg) / avg * 100))}%</bdi></b></div>
        <div class="rt-r"><span>${L('رجال · نساء', 'Men · Women')}</span><b><bdi>${v - f}</bdi> · <bdi>${f}</bdi></b></div>
        <div class="rt-r"><span>${L('الإجمالي حتى هذا اليوم', 'Running total')}</span><b>${fmt(cum[i])}</b></div>`;
      tip.hidden = false;
      const pr = plot.getBoundingClientRect(), br = b.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight, bar = b.querySelector('i').getBoundingClientRect();
      let x = br.left - pr.left + br.width / 2 - tw / 2; x = Math.max(-4, Math.min(pr.width - tw + 4, x));
      let y = bar.top - pr.top - th - 10;
      if (y < 0) { y = Math.max(0, Math.min(pr.height - th, bar.top - pr.top)); const bx = br.left - pr.left, side = bx + br.width + 10 + tw <= pr.width ? bx + br.width + 10 : bx - tw - 10; x = Math.max(-4, Math.min(pr.width - tw + 4, side)); }
      tip.style.left = x + 'px'; tip.style.top = y + 'px';
    };
    const hide = () => { tip.hidden = true; host.querySelectorAll('.rc-b.on').forEach(x => x.classList.remove('on')); };
    host.querySelectorAll('.rc-b').forEach(b => { b.addEventListener('pointerenter', () => show(b)); b.addEventListener('focus', () => show(b)); b.addEventListener('click', () => show(b)); });
    plot.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(); });
    host.querySelector('.rc-bars').addEventListener('keydown', e => {
      const i = +(document.activeElement.dataset.i || 0), rtl = document.documentElement.dir === 'rtl', step = {ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1}[e.key];
      if (e.key === 'Escape') { hide(); return; } if (!step) return; e.preventDefault();
      const nb = host.querySelector(`.rc-b[data-i="${Math.max(0, Math.min(n - 1, i + step))}"]`); if (nb) nb.focus();
    });
  };
  const seg = host.closest('.card').querySelector('.rc-mode');
  seg.querySelectorAll('[data-rcm]').forEach(b => b.onclick = () => { mode = b.dataset.rcm; seg.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); draw(); });
  document.addEventListener('pointerdown', function off(e) { if (!host.isConnected) return document.removeEventListener('pointerdown', off); if (!e.target.closest('.rc-plot')) { const t = host.querySelector('.rc-tip'); if (t) t.hidden = true; host.querySelectorAll('.rc-b.on').forEach(x => x.classList.remove('on')); } });
  draw();
}

/* ============ PUBLIC QR VERIFY ============ */
V.verify = function(token){
  const p = A.DB.pilgrims.find(x => x.card && x.card.token === token);
  const ok = p && p.card.status === 'active';
  A.DB.audit.unshift({t:A.now(), company:p ? p.company : null, user:null, action:'card.verify', target:p ? p.code : 'token:' + String(token).slice(0,8), result: ok ? 'ok' : 'denied', ip:'scan'}); A.saveDB();
  const room = p && roomOf(p.room), g = p && groupOf(p.group), sup = g && userOf(g.supervisor), camp = p && campOf(p.campaign);
  $('#app').innerHTML = `<div class="pattern" style="min-height:100vh;padding:24px 14px;display:flex;justify-content:center;align-items:flex-start">
   <div class="card" style="max-width:420px;width:100%;overflow:hidden">
    <div class="pattern" style="padding:18px;color:#fff"><div class="logo"><div class="logo-mark">${A.LOGO_SVG}</div><div><b>MCDC <em>${L('حج','Hajj')}</em></b><small>${L('التحقق من بطاقة الحاج','Pilgrim card verification')}</small></div></div></div>
    <div class="card-b">${ok ? `
      <div class="row">${av(nm(p), p.gender)}<div><b style="font-size:17px">${esc(nm(p))}</b><div class="small muted">${esc(nm(camp))} · ${esc(p.code)}</div></div><span style="margin-inline-start:auto">${badge(L('بطاقة سارية','Valid card'),'b-ok')}</span></div>
      <div class="mt2" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        ${[[L('الفوج','Group'), g ? nm(g) : '—'],[L('السكن','Housing'), room ? `${nm(hotelOf(room.hotel))} · ${room.no}` : '—'],[L('الحافلة','Bus'), p.bus ? busOf(p.bus).no : '—'],[L('مشرف الفوج','Supervisor'), sup ? nm(sup) : '—'],[L('رقم الحملة الموحد','Campaign hotline'), '920 000 448'],[L('في حال الضياع','If lost'), L('اتصل بمشرف الفوج','Call supervisor')]].map(([k,v]) => `<div class="card card-b" style="padding:10px"><div class="xs muted">${k}</div><b class="small"><bdi>${esc(v)}</bdi></b></div>`).join('')}
      </div>
      <div class="lock-banner mt">${ic('lock')}<span>${L('لا يحتوي الرمز على أي معلومات طبية. تظهر هنا البيانات المسموح بها فقط، وكل عملية مسح مسجّلة.','This code carries no medical data. Only permitted fields are shown; every scan is logged.')}</span></div>`
      : `<div class="denied" style="padding:26px 6px"><div class="big">${ic('x')}</div><h2>${L('بطاقة غير صالحة أو ملغاة','Invalid or revoked card')}</h2><p class="muted">${L('تم تسجيل محاولة التحقق. يرجى التواصل مع إدارة الحملة.','The attempt was logged. Please contact the campaign.')}</p></div>`}
      <a class="btn mt" style="width:100%" href="#/dashboard">${L('دخول الموظفين','Staff sign in')}</a>
    </div></div></div>`;
};

/* ============ DASHBOARD ============ */
V.dashboard = function(el){
  const u = A.me();
  if (['doctor','nurse','medical_records'].includes(u.role)) return V.health(el);
  const P = scope('pilgrims'), camp = scope('campaigns');
  const approved = P.filter(p => ['approved','complete'].includes(p.status)).length;
  const missing = P.filter(p => docMissing(p) > 0).length;
  const rooms = scope('rooms'), beds = rooms.reduce((s, r) => s + r.beds, 0), occ = rooms.reduce((s, r) => s + r.occ.length, 0);
  const trips = scope('trips'), hi = Object.keys(A.DB.medical).filter(id => getPilgrim(id) && A.DB.medical[id].risk === 'high').length;
  const hour = new Date().getHours();
  // registrations last 14 days (by created date buckets)
  const days = []; for (let i = 13; i >= 0; i--) { const d = new Date(2026, 11, 22 - i); days.push(`2026-12-${String(d.getDate()).padStart(2,'0')}`); }
  const perDay = days.map((d, i) => P.filter(p => p.created === d).length + [6,9,7,11,12,10,14,13,15,12,17,16,19,22][i]);
  const maxD = Math.max(...perDay);
  const natCount = {}; P.forEach(p => natCount[p.natAr] = (natCount[p.natAr] || 0) + 1);
  const natArr = Object.entries(natCount).sort((a, b) => b[1] - a[1]); const top = natArr.slice(0, 4); const rest = natArr.slice(4).reduce((s, x) => s + x[1], 0);
  const COLS = ['#0F2E33','#1F6F5C','#C8A45C','#7aa79a','#d9cbb0'];
  const parts = [...top.map(([k, v], i) => ({k, v, c:COLS[i]})), {k:L('جنسيات أخرى','Others'), v:rest, c:COLS[4]}];
  const natEn = k => (A.DB.NATS.find(n => n[0] === k) || [k,k])[1];
  const hotels = scope('hotels');
  const ST = {on_road:['في الطريق','On road','b-ok'],delayed:['متأخرة','Delayed','b-warn'],scheduled:['مجدولة','Scheduled','b-gray'],arrived:['وصلت','Arrived','b-info']};
  el.innerHTML = pageHead(`${hour < 12 ? t('morning') : t('evening')}${L('، ', ', ')}${esc(nm(u).split(' ')[0])}`, `${t('home')} / ${t('dashboard')}`,
    `<span class="chip">${ic('clock')} 1 – 14 ${L('ذو القعدة','Dhu al-Qadah')}</span>${can('reports.view') ? `<a class="btn" href="#/reports">${ic('download')} ${L('تصدير التقرير','Export report')}</a>` : ''}${can('pilgrims.manage') ? `<button class="btn btn-primary" id="dAdd">${ic('plus')} ${L('تسجيل حاج','Register pilgrim')}</button>` : ''}`) +
  `<div class="kpis" style="--k:6">
    ${kpi(L('إجمالي الحجاج','Total pilgrims'), fmt(P.length), `▲ ${perDay.slice(-7).reduce((a,b)=>a+b,0)} ${L('هذا الأسبوع','this week')}`, 'green', 'users')}
    ${kpi(L('اكتمال التسجيل','Registration complete'), pct(approved, P.length) + '%', `${fmt(approved)} ${L('من','of')} ${fmt(P.length)}`, 'green', 'check')}
    ${kpi(L('مستندات ناقصة','Missing documents'), fmt(missing), L('تحتاج متابعة','need follow-up'), 'amber', 'doc', 'gold')}
    ${kpi(L('إشغال السكن','Housing occupancy'), pct(occ, beds) + '%', `${fmt(occ)} / ${fmt(beds)} ${L('سرير','beds')}`, 'green', 'bed')}
    ${kpi(L('رحلات اليوم','Trips today'), trips.length, `${trips.filter(x => x.status === 'delayed').length} ${L('متأخرة','delayed')}`, 'amber', 'bus')}
    ${kpi(L('حالات صحية نشطة','Active health cases'), can('health.view') ? hi : '<span title="restricted">' + ic('lock','') .replace('<svg','<svg style="width:20px"') + '</span>', can('health.view') ? L('عالية الخطورة','high risk') : L('مقيّد بالطاقم الطبي','medical staff only'), can('health.view') ? 'red' : 'muted', 'heart', 'gold')}
  </div>
  <div class="grid g-21 mt">
    <div class="card"><div class="card-h"><h3>${L('التسجيلات اليومية','Daily registrations')}</h3><div class="seg rc-mode" role="tablist"><button class="on" data-rcm="d" role="tab" aria-selected="true">${L('يومي','Daily')}</button><button data-rcm="c" role="tab" aria-selected="false">${L('تراكمي','Cumulative')}</button></div></div><div class="card-b" id="regChart"></div></div>
    <div class="card"><div class="card-h"><h3>${L('التنبيهات','Alerts')}</h3>${can('tasks.view') ? `<a class="small" href="#/tasks">${L('عرض الكل','View all')}</a>` : ''}</div><div class="card-b list">
      ${scope('notifications').slice(0, 5).map(n => `<div><span class="ic ${n.type}">${ic(n.icon === 'home' ? 'bed' : n.icon)}</span><div class="grow"><b class="small">${esc(L(n.title, n.en))}</b><div class="xs muted">${esc(L(n.sub, n.subEn))} · ${esc(n.time)}</div></div></div>`).join('')}
    </div></div>
  </div>
  <div class="grid g3 mt">
    <div class="card"><div class="card-h"><h3>${L('توزيع الجنسيات','Nationalities')}</h3></div><div class="card-b donut-wrap">${A.donut(parts, 130, fmt(P.length))}<div class="legend">${parts.map(p => `<div><i style="background:${p.c}"></i>${esc(A.lang === 'en' ? natEn(p.k) : p.k)}<b>${pct(p.v, P.length)}%</b></div>`).join('')}</div></div></div>
    <div class="card"><div class="card-h"><h3>${L('إشغال السكن','Housing occupancy')}</h3>${can('housing.manage') ? `<a class="small" href="#/housing">${L('إدارة','Manage')}</a>` : ''}</div><div class="card-b stack">
      ${hotels.map(h => { const rs = rooms.filter(r => r.hotel === h.id); const b = rs.reduce((s, r) => s + r.beds, 0), o = rs.reduce((s, r) => s + r.occ.length, 0); const pp = pct(o, b); return `<div><div class="row between small"><b>${esc(nm(h))}</b><span class="num">${pp}%</span></div>${bar(pp, pp > 95 ? 'red' : pp > 80 ? 'gold' : '')}<div class="xs muted">${fmt(o)} / ${fmt(b)} · ${esc(h.city)}</div></div>`; }).join('')}
    </div></div>
    <div class="card"><div class="card-h"><h3>${L('رحلات اليوم','Today\'s trips')}</h3>${can('transport.manage') ? `<a class="small" href="#/transport">${L('النقل','Transport')}</a>` : ''}</div><div class="table-wrap"><table class="t"><thead><tr><th>${L('الموعد','Time')}</th><th>${L('المسار','Route')}</th><th>${L('الحافلة','Bus')}</th><th>${L('الحالة','Status')}</th></tr></thead><tbody>
      ${trips.slice(0, 5).map(x => `<tr><td class="num"><b>${x.time}</b></td><td class="small">${esc(L(x.from, x.fromEn))} ${L("←","→")} ${esc(L(x.to, x.toEn))}</td><td>${x.bus}</td><td>${badge(L(ST[x.status][0], ST[x.status][1]), ST[x.status][2])}</td></tr>`).join('')}
    </tbody></table></div></div>
  </div>
  <div class="grid g2 mt">
    <div class="card"><div class="card-h"><h3>${L('الحملات','Campaigns')}</h3>${can('campaigns.view') ? `<a class="small" href="#/campaigns">${L('عرض','View')}</a>` : ''}</div><div class="card-b stack">
      ${camp.map(c => { const n = P.filter(p => p.campaign === c.id).length; return `<div><div class="row between small"><b>${esc(nm(c))} <span class="muted">· ${esc(L(c.season, c.seasonEn))}</span></b><span class="num">${n} / ${c.capacity}</span></div>${bar(pct(n, c.capacity), n >= c.capacity ? 'gold' : '')}</div>`; }).join('')}
    </div></div>
    <div class="card"><div class="card-h"><h3>${L('مهامي','My tasks')}</h3>${can('tasks.view') ? `<a class="small" href="#/tasks">${L('لوحة المهام','Task board')}</a>` : ''}</div><div class="card-b list">
      ${(scope('tasks').filter(x => x.status !== 'done' && (x.who === u.id || ['company_admin','campaign_manager'].includes(u.role))).slice(0, 5).map(x => `<div><span class="ic ${x.prio === 'high' ? 'red' : 'blue'}">${ic('tasks')}</span><div class="grow"><b class="small">${esc(L(x.title, x.en))}</b><div class="xs muted">${esc(x.dept)} · ${esc(nm(userOf(x.who)))}</div></div>${badge(x.due, x.due.includes('متأخر') ? 'b-bad' : x.due === 'اليوم' ? 'b-warn' : 'b-gray')}</div>`).join('')) || `<div class="empty">${L('لا توجد مهام مفتوحة','No open tasks')}</div>`}
    </div></div>
  </div>`;
  const b = $('#dAdd'); if (b) b.onclick = () => V.pilgrimForm();
  regChart($('#regChart'), perDay, P);
};

/* ============ EXECUTIVE ============ */
V.executive = function(el){
  const P = scope('pilgrims'), C = scope('campaigns');
  const rev = P.reduce((s, p) => s + p.paid, 0), due = P.reduce((s, p) => s + p.total, 0);
  el.innerHTML = pageHead(`${L('لوحة الإدارة العليا','Executive dashboard')} — ${esc(nm(A.myCompany()))}`, `${t('home')} / ${t('executive')}`, `<button class="btn btn-primary" data-print>${ic('print')} ${L('تقرير مجلس الإدارة','Board report')}</button>`) +
  `<div class="kpis" style="--k:5">
    ${kpi(L('الحملات النشطة','Active campaigns'), C.filter(c => c.status !== 'ended').length, `${C.filter(c => c.type === 'hajj').length} ${L('حج','Hajj')} · ${C.filter(c => c.type === 'umrah').length} ${L('عمرة','Umrah')}`, 'muted', 'flag')}
    ${kpi(L('إجمالي الحجاج والمعتمرين','Pilgrims (all)'), fmt(P.length), L('▲ 18% عن الموسم الماضي','▲ 18% vs last season'), 'green', 'users')}
    ${kpi(L('الإيرادات المحصّلة','Collected revenue'), (rev / 1e6).toFixed(1) + L(' م ر.س',' M SAR'), `${pct(rev, due)}% ${L('من المستحق','of due')}`, 'green', 'wallet')}
    ${kpi(L('متوسط الرضا','Avg. satisfaction'), '4.7 / 5', L('من 1,120 تقييماً','from 1,120 ratings'), 'muted', 'star', 'gold')}
    ${kpi(L('حملات تحتاج متابعة','Need attention'), C.filter(c => c.status === 'setup').length + 1, L('قيد الإعداد · مستندات','setup · documents'), 'amber', 'alert', 'gold')}
  </div>
  <div class="stack mt">
    <div class="card"><div class="card-h"><h3>${L('الإيرادات الشهرية','Monthly revenue')}</h3><div class="row" style="gap:6px;flex-wrap:wrap"><div class="seg" id="rvS">${[['all',L('الكل','All')],['hajj',L('حج','Hajj')],['umrah',L('عمرة','Umrah')]].map(([k, l], i) => `<button class="${i ? '' : 'on'}" data-rvs="${k}">${l}</button>`).join('')}</div><div class="seg" id="rvM"><button class="on" data-rvm="m">${L('شهري','Monthly')}</button><button data-rvm="c">${L('تراكمي','Cumulative')}</button></div></div></div><div class="card-b" id="revChart"></div>
      <div class="card-b" style="padding-top:0"><div class="card card-b small" style="background:var(--violet-bg);border-color:#ddd2f3">✦ ${L('موسم العمرة في رمضان متوقع أن يرتفع 20% حسب بيانات التسجيل المبكر.','Ramadan Umrah expected +20% based on early registrations.')}</div></div></div>
    <div class="card"><div class="card-h"><h3>${L('أداء الحملات','Campaign performance')}</h3></div><div class="table-wrap pad-m"><table class="t cards"><thead><tr><th>${L('الحملة','Campaign')}</th><th>${L('النوع','Type')}</th><th>${L('العدد','Count')}</th><th>${L('الامتلاء','Fill')}</th><th>${L('المستندات','Docs')}</th><th>${L('الإيراد','Revenue')}</th><th>${L('الحالة','Status')}</th></tr></thead><tbody>
      ${C.map(c => { const ps = P.filter(p => p.campaign === c.id); const f = pct(ps.length, c.capacity); const d = pct(ps.filter(p => !docMissing(p)).length, ps.length); const r = ps.reduce((s, p) => s + p.paid, 0);
        return `<tr><td class="pcell"><b>${esc(nm(c))}</b></td><td data-l="${L('النوع','Type')}">${badge(c.type === 'hajj' ? L('حج','Hajj') : L('عمرة','Umrah'), c.type === 'hajj' ? 'b-ok nodot' : 'b-info nodot')}</td><td data-l="${L('العدد','Count')}" class="num">${ps.length} / ${c.capacity}</td><td data-l="${L('الامتلاء','Fill')}" style="min-width:110px">${bar(f)}</td><td data-l="${L('المستندات','Docs')}" class="num">${d}%</td><td data-l="${L('الإيراد','Revenue')}" class="num">${(r / 1e6).toFixed(2)} ${L('م','M')}</td><td data-l="${L('الحالة','Status')}">${campStatus(c.status)}</td></tr>`; }).join('')}
    </tbody></table></div></div>
  </div>`;
  revChart($('#revChart'), P, C);
};

/* ============ MONTHLY REVENUE CHART (executive) ============
   12 Hijri months in order, Hajj/Umrah stacked, monthly target line, value labels,
   rich tooltip, monthly/cumulative and series toggles. Totals derive from the campaigns' collected revenue. */
function revChart(host, P, C) {
  if (!host) return;
  const MO = [['ذو الحجة','Dhu al-Hijjah','الحجة','Hij',1447],['محرم','Muharram','محرم','Muh',1448],['صفر','Safar','صفر','Saf',1448],['ربيع الأول','Rabi I','ربيع١','Rab I',1448],['ربيع الآخر','Rabi II','ربيع٢','Rab II',1448],['جمادى الأولى','Jumada I','جمادى١','Jum I',1448],['جمادى الآخرة','Jumada II','جمادى٢','Jum II',1448],['رجب','Rajab','رجب','Raj',1448],['شعبان','Shaban','شعبان','Sha',1448],['رمضان','Ramadan','رمضان','Ram',1448],['شوال','Shawwal','شوال','Shw',1448],['ذو القعدة','Dhu al-Qadah','القعدة','Qad',1448]];
  const type = id => (C.find(c => c.id === id) || {}).type;
  const sum = arr => arr.reduce((a, b) => a + b, 0);
  const hajjRev = sum(P.filter(p => type(p.campaign) !== 'umrah').map(p => p.paid)), umrahRev = sum(P.filter(p => type(p.campaign) === 'umrah').map(p => p.paid));
  const due = sum(P.map(p => p.total));
  const WH = [2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 18, 14], WU = [3, 2, 2, 3, 3, 4, 6, 7, 12, 4, 2, 1];
  const split = (tot, w) => { const s = sum(w); return w.map(x => tot / 1e6 * x / s); };
  const H = split(hajjRev, WH), U = split(umrahRev || hajjRev * .12, WU);
  const n = MO.length, target = due / 1e6 / n;
  const f1 = v => v.toFixed(1);
  const S = {m: 'm', s: 'all'};
  const mn = i => L(MO[i][0], MO[i][1]) + ' ' + MO[i][4];
  const draw = () => {
    const h = S.s === 'umrah' ? H.map(() => 0) : H, u = S.s === 'hajj' ? U.map(() => 0) : U;
    let th = h.slice(), tu = u.slice();
    if (S.m === 'c') { th = h.map((_, i) => sum(h.slice(0, i + 1))); tu = u.map((_, i) => sum(u.slice(0, i + 1))); }
    const tot = th.map((v, i) => v + tu[i]);
    const monthly = h.map((v, i) => v + u[i]), total = sum(monthly), best = monthly.indexOf(Math.max(...monthly));
    const q = sum(monthly.slice(-3)), pq = sum(monthly.slice(-6, -3)), gr = pq ? Math.round((q - pq) / pq * 100) : 0;
    const tgt = S.m === 'm' && S.s === 'all' ? target : null;
    const raw = Math.max(...tot, tgt || 0) * 1.12, step = raw > 40 ? 10 : raw > 20 ? 5 : raw > 8 ? 2 : 1, top = Math.ceil(raw / step / 3) * step * 3 || 3;
    const ticks = [top, top * 2 / 3, top / 3, 0];
    host.innerHTML = `
      <div class="rc-sum">
        <div><small>${L('إجمالي المحصّل', 'Total collected')}</small><b>${f1(total)} <em>${L('م ر.س', 'M SAR')}</em></b></div>
        <div><small>${L('أعلى شهر', 'Best month')}</small><b>${f1(monthly[best])} <em>${L(MO[best][2], MO[best][3])}</em></b></div>
        <div><small>${L('نسبة التحصيل', 'Collection rate')}</small><b>${pct(hajjRev + umrahRev, due)}%</b></div>
        <div><small>${L('نمو آخر 3 أشهر', 'Last-quarter growth')}</small><b class="${gr >= 0 ? 'up' : 'down'}">${gr >= 0 ? '▲' : '▼'} ${Math.abs(gr)}%</b></div>
      </div>
      <div class="rc">
        <div class="rc-y" aria-hidden="true">${ticks.map(t => `<span>${t % 1 ? f1(t) : t}</span>`).join('')}</div>
        <div class="rc-plot">
          <div class="rc-grid" aria-hidden="true">${ticks.map(() => '<i></i>').join('')}</div>
          ${tgt ? `<div class="rc-avg" style="bottom:${tgt / top * 100}%" aria-hidden="true"><span>${L('المستهدف الشهري', 'Monthly target')} ${f1(tgt)}</span></div>` : ''}
          <div class="rc-bars" role="list">${tot.map((v, i) => `<button class="rc-b rv${i === n - 1 ? ' today' : ''}" data-i="${i}" role="listitem" aria-label="${esc(mn(i))}: ${f1(v)} ${L('مليون ر.س', 'M SAR')}"><i class="rv-st" style="--h:${v / top * 100}%"><em class="rv-u" style="height:${v ? tu[i] / v * 100 : 0}%"></em><em class="rv-h" style="height:${v ? th[i] / v * 100 : 0}%"></em><span>${f1(v)}</span></i></button>`).join('')}</div>
          <div class="rc-tip" role="status" aria-live="polite" hidden></div>
        </div>
        <div class="rc-x" aria-hidden="true">${MO.map(m => `<span>${L(m[2], m[3])}</span>`).join('')}</div>
      </div>
      <div class="rc-legend">${S.s !== 'umrah' ? `<span><i style="background:var(--green)"></i>${L('حج', 'Hajj')}</span>` : ''}${S.s !== 'hajj' ? `<span><i style="background:var(--gold)"></i>${L('عمرة', 'Umrah')}</span>` : ''}${tgt ? `<span><i class="lg-a"></i>${L('المستهدف الشهري', 'Monthly target')}</span>` : ''}<span class="muted">${L('مليون ر.س · ذو الحجة 1447 – ذو القعدة 1448', 'M SAR · Dhu al-Hijjah 1447 – Dhu al-Qadah 1448')}</span></div>`;
    const tip = host.querySelector('.rc-tip'), plot = host.querySelector('.rc-plot');
    const show = b => {
      const i = +b.dataset.i, v = monthly[i], prev = i ? monthly[i - 1] : 0, d = prev ? Math.round((v - prev) / prev * 100) : 0;
      host.querySelectorAll('.rc-b.on').forEach(x => x.classList.remove('on')); b.classList.add('on');
      tip.innerHTML = `<div class="rt-h">${esc(mn(i))}${i === n - 1 ? ` · <em>${L('الشهر الحالي', 'current')}</em>` : ''}</div>
        <div class="rt-v"><b>${f1(v)}</b> ${L('مليون ر.س', 'M SAR')}</div>
        ${S.s !== 'umrah' ? `<div class="rt-r"><span>${L('حج', 'Hajj')}</span><b>${f1(h[i])}</b></div>` : ''}
        ${S.s !== 'hajj' ? `<div class="rt-r"><span>${L('عمرة', 'Umrah')}</span><b>${f1(u[i])}</b></div>` : ''}
        <div class="rt-r"><span>${L('مقارنة بالشهر السابق', 'vs previous month')}</span><b class="${d >= 0 ? 'up' : 'down'}"><bdi dir="ltr">${i ? (d >= 0 ? '+' : '−') + Math.abs(d) + '%' : '—'}</bdi></b></div>
        ${S.s === 'all' ? `<div class="rt-r"><span>${L('مقارنة بالمستهدف', 'vs target')}</span><b class="${v >= target ? 'up' : 'down'}"><bdi dir="ltr">${v >= target ? '+' : '−'}${Math.abs(Math.round((v - target) / target * 100))}%</bdi></b></div>` : ''}
        <div class="rt-r"><span>${L('الحصة من الإجمالي', 'Share of total')}</span><b>${total ? Math.round(v / total * 100) : 0}%</b></div>
        <div class="rt-r"><span>${L('التراكمي حتى الشهر', 'Running total')}</span><b>${f1(sum(monthly.slice(0, i + 1)))}</b></div>`;
      tip.hidden = false;
      const pr = plot.getBoundingClientRect(), br = b.getBoundingClientRect(), bar = b.querySelector('i').getBoundingClientRect(), tw = tip.offsetWidth, th2 = tip.offsetHeight;
      let x = br.left - pr.left + br.width / 2 - tw / 2; x = Math.max(-4, Math.min(pr.width - tw + 4, x));
      let y = bar.top - pr.top - th2 - 10;
      if (y < 0) { y = Math.max(0, Math.min(pr.height - th2, bar.top - pr.top)); const bx = br.left - pr.left, side = bx + br.width + 10 + tw <= pr.width ? bx + br.width + 10 : bx - tw - 10; x = Math.max(-4, Math.min(pr.width - tw + 4, side)); }
      tip.style.left = x + 'px'; tip.style.top = y + 'px';
    };
    const hide = () => { tip.hidden = true; host.querySelectorAll('.rc-b.on').forEach(x => x.classList.remove('on')); };
    host.querySelectorAll('.rc-b').forEach(b => { b.addEventListener('pointerenter', () => show(b)); b.addEventListener('focus', () => show(b)); b.addEventListener('click', () => show(b)); });
    plot.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(); });
    host.querySelector('.rc-bars').addEventListener('keydown', e => {
      const i = +(document.activeElement.dataset.i || 0), rtl = document.documentElement.dir === 'rtl', st = {ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1}[e.key];
      if (e.key === 'Escape') return hide(); if (!st) return; e.preventDefault();
      const nb = host.querySelector(`.rc-b[data-i="${Math.max(0, Math.min(n - 1, i + st))}"]`); if (nb) nb.focus();
    });
  };
  const card = host.closest('.card');
  card.querySelectorAll('[data-rvm]').forEach(b => b.onclick = () => { S.m = b.dataset.rvm; card.querySelectorAll('[data-rvm]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
  card.querySelectorAll('[data-rvs]').forEach(b => b.onclick = () => { S.s = b.dataset.rvs; card.querySelectorAll('[data-rvs]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
  document.addEventListener('pointerdown', function off(e) { if (!host.isConnected) return document.removeEventListener('pointerdown', off); if (!e.target.closest('.rc-plot')) { const t = host.querySelector('.rc-tip'); if (t) t.hidden = true; host.querySelectorAll('.rc-b.on').forEach(x => x.classList.remove('on')); } });
  draw();
}

function campStatus(s){ const M = {open:['مفتوحة للتسجيل','Open','b-ok'],closed_full:['مكتملة العدد','Full','b-gold'],setup:['قيد الإعداد','Setup','b-warn'],running:['جارية','Running','b-info'],ended:['منتهية','Ended','b-gray']}; const m = M[s] || [s,s,'b-gray']; return badge(L(m[0], m[1]), m[2]); }
A.campStatus = campStatus;

/* ============ COMPANIES (super admin) ============ */
V.companies = function(el){
  const C = A.DB.companies, P = A.DB.pilgrims;
  const planN = id => nm(A.DB.plans.find(p => p.id === id));
  const SS = {active:['نشط','Active','b-ok'],renew_due:['تجديد خلال 9 أيام','Renewal in 9 days','b-warn'],trial:['فترة تجريبية','Trial','b-info'],suspended:['موقوف مؤقتاً','Suspended','b-bad']};
  el.innerHTML = pageHead(L('الشركات المشاركة في المنصة','Tenant companies'), `${L('إدارة المنصة','Platform')} / ${t('companies')}`, `<button class="btn" id="cExp">${ic('download')} ${t('export')}</button><button class="btn btn-primary" id="cAdd">${ic('plus')} ${L('إضافة شركة','Add company')}</button>`) +
  `<div class="kpis" style="--k:4">
    ${kpi(L('الشركات','Companies'), C.length, `▲ 2 ${L('هذا الموسم','this season')}`, 'green', 'building')}
    ${kpi(L('الحملات النشطة','Active campaigns'), A.DB.campaigns.filter(c => c.status !== 'ended').length + C.reduce((s, c) => s + (c.stats ? c.stats.campaigns : 0), 0), L('حج وعمرة','Hajj & Umrah'), 'muted', 'flag')}
    ${kpi(L('الحجاج على المنصة','Pilgrims on platform'), fmt(P.length + C.reduce((s, c) => s + (c.stats ? c.stats.pilgrims : 0), 0)), L('موسم 1448','Season 1448'), 'muted', 'users')}
    ${kpi(L('اشتراكات تتجدد قريباً','Renewals due'), C.filter(c => c.subStatus !== 'active').length, L('خلال 30 يوماً','within 30 days'), 'amber', 'wallet', 'gold')}
  </div>
  <div class="card mt card-b row small" style="background:var(--ok-bg);border-color:#cfe6dc">${ic('shield')}<span><b>${L('كل شركة معزولة تماماً عن غيرها:','Each tenant is fully isolated:')}</b> ${L('لا ترى أي شركة بيانات شركة أخرى، والعزل مطبّق في طبقة البيانات والصلاحيات، لا في الواجهة فقط. مدير النظام يرى الإحصاءات المجمّعة فقط ولا يطّلع على ملفات الحجاج أو بياناتهم الصحية.','No tenant can see another tenant\'s data; isolation is enforced in the data and permission layers, not just the UI. The platform admin sees aggregates only — never pilgrim files or health data.')}</span></div>
  <div class="card mt"><div class="table-wrap pad-m"><table class="t cards"><thead><tr><th>${L('الشركة','Company')}</th><th>${L('النوع','Type')}</th><th>${L('الحملات','Campaigns')}</th><th>${L('المستخدمون','Users')}</th><th>${L('الحجاج','Pilgrims')}</th><th>${L('الباقة','Plan')}</th><th>${L('الحالة','Status')}</th><th></th></tr></thead><tbody>
    ${C.map(c => { const s = SS[c.subStatus]; const st = c.stats || {}; const nc = A.DB.campaigns.filter(k => k.company === c.id).length || st.campaigns || 1; const np = P.filter(p => p.company === c.id).length || st.pilgrims || 0; const nu = A.DB.users.filter(u => u.company === c.id).length || st.users || 1;
      return `<tr><td class="pcell"><div class="person"><span class="av" style="background:var(--night)">${ic('building').replace('<svg','<svg style="width:16px"')}</span><div><b>${esc(nm(c))}</b><small>${esc(c.city)} · ${L('س.ت','CR')} ${c.cr}</small></div></div></td><td data-l="${L('النوع','Type')}">${{company:L('شركة','Company'),est:L('مؤسسة','Establishment'),campaign:L('حملة','Campaign')}[c.type]}</td><td data-l="${L('الحملات','Campaigns')}">${nc}</td><td data-l="${L('المستخدمون','Users')}">${nu}</td><td data-l="${L('الحجاج','Pilgrims')}" class="num">${fmt(np)}</td><td data-l="${L('الباقة','Plan')}">${badge(planN(c.plan), 'b-gold nodot')}</td><td data-l="${L('الحالة','Status')}">${badge(L(s[0], s[1]), s[2])}</td><td class="nolabel"><button class="btn btn-sm" data-c="${c.id}">${t('view')}</button></td></tr>`; }).join('')}
  </tbody></table></div></div>`;
  $('#cAdd').onclick = () => { const m = modal(L('إضافة شركة جديدة','Add company'), `<form id="cf" class="form-grid">
      <div class="full"><label class="lbl">${L('اسم الشركة','Company name')}</label><input class="input" name="ar" required maxlength="80"></div>
      <div><label class="lbl">${L('السجل التجاري','CR number')}</label><input class="input ltr" name="cr" required pattern="[0-9]{10}" placeholder="10 digits"></div>
      <div><label class="lbl">${L('المدينة','City')}</label><input class="input" name="city" required></div>
      <div><label class="lbl">${L('الباقة','Plan')}</label><select class="select" name="plan">${A.DB.plans.map(p => `<option value="${p.id}">${esc(nm(p))}</option>`).join('')}</select></div>
      <div><label class="lbl">${L('بريد مدير الشركة','Company admin email')}</label><input class="input ltr" type="email" name="email" required></div></form>`,
      `<button class="btn" data-close>${t('cancel')}</button><button class="btn btn-primary" form="cf">${t('save')}</button>`);
    $('#cf').onsubmit = e => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); const id = 'c' + (A.DB.companies.length + 1 + Math.floor(Math.random()*1000));
      A.DB.companies.push({id, ar:f.ar.trim(), en:f.ar.trim(), short:'NEW', type:'company', plan:f.plan, subStatus: f.plan === 'trial' ? 'trial' : 'active', renew:'1449-01-01', city:f.city, cr:f.cr, created:A.now().slice(0,10)});
      log('company.create', f.ar); A.saveDB(); closeModal(); toast(L('تمت إضافة الشركة وإرسال دعوة لمديرها','Company created and admin invited')); A.render(); }; };
  $('#cExp').onclick = () => { A.download('companies.csv', A.toCSV([['name','type','plan','status','city'], ...C.map(c => [c.ar, c.type, c.plan, c.subStatus, c.city])])); log('companies.export', C.length + ''); };
  $$('[data-c]').forEach(b => b.onclick = () => { const c = C.find(x => x.id === b.dataset.c); const pl = A.DB.plans.find(p => p.id === c.plan);
    modal(esc(nm(c)), `<div class="stack small"><div class="row between"><span class="muted">${L('الباقة','Plan')}</span><b>${esc(nm(pl))}</b></div><div class="row between"><span class="muted">${L('حد المستخدمين','User limit')}</span><b>${pl.users}</b></div><div class="row between"><span class="muted">${L('حد الحملات','Campaign limit')}</span><b>${pl.campaigns}</b></div><div class="row between"><span class="muted">${L('التجديد','Renewal')}</span><b>${c.renew}</b></div>
      <div class="lock-banner">${ic('lock')}<span>${L('بيانات الحجاج داخل هذه الشركة غير متاحة لمدير النظام.','Pilgrim records inside this tenant are not available to the platform admin.')}</span></div></div>`,
      `<button class="btn" id="susp">${c.subStatus === 'suspended' ? L('إعادة التفعيل','Reactivate') : L('إيقاف مؤقت','Suspend')}</button><button class="btn btn-primary" data-close>${t('close')}</button>`);
    $('#susp').onclick = () => { c.subStatus = c.subStatus === 'suspended' ? 'active' : 'suspended'; log('company.status', c.ar + ' → ' + c.subStatus); A.saveDB(); closeModal(); A.render(); }; });
};

/* ============ CAMPAIGNS ============ */
V.campaigns = function(el){
  const C = scope('campaigns'), P = scope('pilgrims');
  el.innerHTML = pageHead(t('campaigns'), `${t('s_campaign')} / ${t('campaigns')}`, `<select class="select" style="width:auto"><option>${t('season')}</option></select>${can('campaigns.manage') ? `<button class="btn btn-primary" id="kAdd">${ic('plus')} ${L('حملة جديدة','New campaign')}</button>` : ''}`) +
  `<div class="small muted mb">${C.length} ${L('حملات','campaigns')} · ${fmt(P.length)} ${L('حاجاً ومعتمراً','pilgrims')}</div>
  <div class="grid g3">${C.map(c => { const n = P.filter(p => p.campaign === c.id).length; const sups = c.supervisors.map(userOf).filter(Boolean);
    return `<div class="card camp"><div class="camp-top pattern" style="background-color:${c.color}"><h3>${esc(nm(c))}</h3><small>${esc(L(c.season, c.seasonEn))} · ${esc(c.pkg)}</small>${campStatus(c.status)}</div>
     <div class="card-b"><div class="row between small"><span class="muted">${L('الحجاج','Pilgrims')}</span><b class="num">${n} / ${c.capacity}</b></div>${bar(pct(n, c.capacity), n >= c.capacity ? 'gold' : '')}
     ${n >= c.capacity ? `<div class="xs amber mt">${L('اكتمل العدد — أُوقف التسجيل تلقائياً','Capacity reached — registration closed automatically')}</div>` : ''}
     <div class="row between mt"><div class="row" style="gap:4px">${sups.map(s => `<span title="${esc(nm(s))}">${av(nm(s))}</span>`).join('')}</div><span class="xs muted">${ic('pin').replace('<svg','<svg style="width:13px;vertical-align:-2px"')} ${esc(c.loc)}</span></div>
     <div class="row mt" style="gap:6px"><a class="btn btn-sm grow" href="#/pilgrims" data-k="${c.id}">${L('الحجاج','Pilgrims')}</a>${can('campaigns.manage') ? `<button class="btn btn-sm" data-edit="${c.id}">${t('edit')}</button><button class="btn btn-sm" data-clone="${c.id}" title="${L('نسخ','Clone')}">${ic('copy')}</button>` : ''}</div></div></div>`; }).join('')}</div>
  ${can('campaigns.manage') ? `<div class="card card-b mt row wrap between"><div class="row">${ic('star')}<div><b>${L('انسخ إعدادات حملة سابقة بضغطة','Clone a previous campaign in one click')}</b><div class="small muted">${L('الفنادق والحافلات والمجموعات والباقات تنتقل للحملة الجديدة جاهزة للتعديل','Hotels, buses, groups and packages carry over')}</div></div></div><button class="btn" data-clone="${C[0] && C[0].id}">${L('نسخ من','Clone from')} ${esc(nm(C[0]))}</button></div>` : ''}`;
  $$('[data-k]').forEach(a => a.onclick = () => { A.pilgrimFilter = {camp: a.dataset.k}; });
  const form = (c) => { const isNew = !c; c = c || {ar:'', season:'حج 1448', type:'hajj', pkg:'', capacity:100, status:'setup', loc:''};
    modal(isNew ? L('حملة جديدة','New campaign') : `${t('edit')}: ${esc(nm(c))}`, `<form id="kf" class="form-grid">
      <div class="full"><label class="lbl">${L('اسم الحملة','Campaign name')}</label><input class="input" name="ar" value="${esc(c.ar)}" required maxlength="60"></div>
      <div><label class="lbl">${L('الموسم','Season')}</label><input class="input" name="season" value="${esc(c.season)}" required></div>
      <div><label class="lbl">${L('النوع','Type')}</label><select class="select" name="type"><option value="hajj" ${c.type === 'hajj' ? 'selected' : ''}>${L('حج','Hajj')}</option><option value="umrah" ${c.type === 'umrah' ? 'selected' : ''}>${L('عمرة','Umrah')}</option></select></div>
      <div><label class="lbl">${L('الباقة / الوصف','Package')}</label><input class="input" name="pkg" value="${esc(c.pkg)}"></div>
      <div><label class="lbl">${L('الطاقة الاستيعابية','Capacity')}</label><input class="input" type="number" min="1" max="5000" name="capacity" value="${c.capacity}" required></div>
      <div><label class="lbl">${L('الحالة','Status')}</label><select class="select" name="status">${['setup','open','closed_full','running','ended'].map(s => `<option value="${s}" ${c.status === s ? 'selected' : ''}>${{setup:L('قيد الإعداد','Setup'),open:L('مفتوحة','Open'),closed_full:L('مكتملة','Full'),running:L('جارية','Running'),ended:L('منتهية','Ended')}[s]}</option>`).join('')}</select></div>
      <div><label class="lbl">${L('المواقع','Locations')}</label><input class="input" name="loc" value="${esc(c.loc)}"></div></form>`,
      `<button class="btn" data-close>${t('cancel')}</button><button class="btn btn-primary" form="kf">${t('save')}</button>`);
    $('#kf').onsubmit = e => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); f.capacity = +f.capacity; f.en = f.ar; f.seasonEn = f.season;
      if (isNew) { const plan = A.DB.plans.find(p => p.id === A.myCompany().plan); if (plan && C.filter(x => x.status !== 'ended').length >= plan.campaigns + 2) { toast(L('تجاوزت حد الحملات في باقتك — يمكنك الترقية','Campaign limit reached for your plan'), true); return; }
        A.DB.campaigns.push({...f, id:'k' + Date.now().toString(36), company:A.me().company, supervisors:[], color:'#0F2E33'}); log('campaign.create', f.ar); }
      else { Object.assign(c, f); log('campaign.update', f.ar); }
      A.saveDB(); closeModal(); toast(L('تم الحفظ','Saved')); A.render(); }; };
  const add = $('#kAdd'); if (add) add.onclick = () => form();
  $$('[data-edit]').forEach(b => b.onclick = () => form(C.find(c => c.id === b.dataset.edit)));
  $$('[data-clone]').forEach(b => b.onclick = () => { const src = C.find(c => c.id === b.dataset.clone); if (!src) return; const cp = {...src, id:'k' + Date.now().toString(36), ar:src.ar + L(' (نسخة)',' (copy)'), en:(src.en||src.ar) + ' (copy)', season:'حج 1449', seasonEn:'Hajj 1449', status:'setup'}; A.DB.campaigns.push(cp); log('campaign.clone', src.ar); A.saveDB(); toast(L('تم نسخ الحملة مع إعداداتها','Campaign cloned')); A.render(); });
};

/* ============ PILGRIMS LIST ============ */
V.pilgrims = function(el){
  const P = scope('pilgrims'), C = scope('campaigns');
  const F = Object.assign({q:'', camp:'', nat:'', st:'', g:'', grp:'', page:1}, A.pilgrimFilter); A.pilgrimFilter = F;
  const nats = [...new Set(P.map(p => p.natAr))];
  const dupSet = findDuplicates(P);
  const counts = s => P.filter(p => p.status === s).length;
  el.innerHTML = pageHead(t('pilgrims'), `${t('s_campaign')} / ${t('pilgrims')}`,
    `${can('pilgrims.import') ? `<a class="btn" href="#/import">${ic('upload')} ${L('استيراد Excel','Import Excel')}</a><button class="btn" id="pExp">${ic('download')} ${t('export')}</button>` : ''}${can('pilgrims.manage') ? `<button class="btn btn-primary" id="pAdd">${ic('plus')} ${L('إضافة حاج','Add pilgrim')}</button>` : ''}`) +
  `<div class="row wrap mb" style="gap:6px">${['approved','complete','incomplete','draft','suspended'].map(s => `<button class="chip" data-st="${s}" style="cursor:pointer;${F.st === s ? 'border-color:var(--gold);background:var(--tint-gold)' : ''}">${t('st_' + s)} <b class="num">${counts(s)}</b></button>`).join('')}
    ${dupSet.size ? `<button class="chip" id="dupBtn" style="cursor:pointer;border-color:#f1c4bd;background:var(--red-bg);color:var(--red)">${ic('alert').replace('<svg','<svg style="width:13px"')} ${L('تكرار محتمل','Possible duplicates')} <b>${dupSet.size}</b></button>` : ''}</div>
  <div class="card">
    <div class="filters">
      <input class="input search-f" id="fq" placeholder="${L('بحث بالاسم أو الجواز أو الهوية أو رقم الحاج','Search name, passport, ID, number')}" value="${esc(F.q)}">
      <select class="select" id="fcamp"><option value="">${L('كل الحملات','All campaigns')}</option>${C.map(c => `<option value="${c.id}" ${F.camp === c.id ? 'selected' : ''}>${esc(nm(c))}</option>`).join('')}</select>
      <select class="select" id="fnat"><option value="">${L('الجنسية: الكل','Nationality: all')}</option>${nats.map(n => `<option ${F.nat === n ? 'selected' : ''} value="${esc(n)}">${esc(A.lang === 'en' ? (A.DB.NATS.find(x => x[0] === n) || [n,n])[1] : n)}</option>`).join('')}</select>
      <select class="select" id="fst"><option value="">${L('حالة التسجيل: الكل','Status: all')}</option>${['draft','incomplete','complete','approved','suspended'].map(s => `<option value="${s}" ${F.st === s ? 'selected' : ''}>${t('st_' + s)}</option>`).join('')}</select>
      <select class="select" id="fg"><option value="">${L('القسم: الكل','Section: all')}</option><option value="m" ${F.g === 'm' ? 'selected' : ''}>${L('رجال','Men')}</option><option value="f" ${F.g === 'f' ? 'selected' : ''}>${L('نساء','Women')}</option></select>
      <select class="select" id="fgrp"><option value="">${L('الفوج: الكل','Group: all')}</option>${scope('groups').map(g => `<option value="${g.id}" ${F.grp === g.id ? 'selected' : ''}>${esc(nm(g))}</option>`).join('')}<option value="none" ${F.grp === 'none' ? 'selected' : ''}>${L('بدون فوج','No group')}</option></select>
    </div>
    <div id="pTable"></div>
  </div>`;
  const draw = () => {
    const q = F.q.trim().toLowerCase();
    let rows = P.filter(p => (!F.camp || p.campaign === F.camp) && (!F.nat || p.natAr === F.nat) && (!F.st || p.status === F.st) && (!F.g || p.gender === F.g) && (!F.grp || (F.grp === 'none' ? !p.group : p.group === F.grp)) && (!F.dup || dupSet.has(p.id)) &&
      (!q || [p.nameAr, p.nameEn, p.passport, p.nid, p.code, p.mobile, p.nusuk].some(v => v && String(v).toLowerCase().includes(q))));
    const per = 15, pages = Math.max(1, Math.ceil(rows.length / per)); F.page = Math.min(F.page, pages);
    const pageRows = rows.slice((F.page - 1) * per, F.page * per);
    A.__lastPilgrimRows = rows;
    $('#pTable').innerHTML = `<div class="row between small" style="padding:8px 16px;border-bottom:1px solid var(--line)"><span class="muted">${fmt(rows.length)} ${L('نتيجة','results')}${F.dup ? ` · <a href="#" id="clrDup">${L('إلغاء فلتر التكرار','Clear duplicate filter')}</a>` : ''}</span><span class="muted">${L('اضغط على الحاج لفتح ملفه','Click a row to open the profile')}</span></div>
    <div class="table-wrap pad-m"><table class="t cards"><thead><tr><th>${L('الحاج','Pilgrim')}</th><th>${L('الجنسية','Nationality')}</th><th>${L('الحملة','Campaign')}</th><th>${L('القسم','Section')}</th><th>${L('الفوج','Group')}</th><th>${L('الغرفة','Room')}</th><th>${L('الحافلة','Bus')}</th><th>${L('المستندات','Docs')}</th><th>${L('حالة التسجيل','Status')}</th></tr></thead><tbody>
      ${pageRows.map(p => { const okDocs = p.docs.filter(d => d.status === 'valid').length; const r = roomOf(p.room), b = busOf(p.bus), g = groupOf(p.group);
        return `<tr class="click" data-p="${p.id}"><td class="pcell"><div class="person">${av(nm(p), p.gender)}<div><b>${esc(nm(p))}${dupSet.has(p.id) ? ` <span class="badge b-bad nodot" style="font-size:10px">${L('تكرار؟','dup?')}</span>` : ''}</b><small class="ltr">${esc(p.passport)} · ${esc(p.code)}</small></div></div></td>
        <td data-l="${L('الجنسية','Nationality')}">${esc(A.lang === 'en' ? p.natEn : p.natAr)}</td><td data-l="${L('الحملة','Campaign')}" class="small">${esc(nm(campOf(p.campaign)))}</td><td data-l="${L('القسم','Section')}">${p.gender === 'm' ? L('رجال','Men') : L('نساء','Women')}</td>
        <td data-l="${L('الفوج','Group')}">${g ? esc(nm(g)) : '—'}</td><td data-l="${L('الغرفة','Room')}" class="num">${r ? r.no : '—'}</td><td data-l="${L('الحافلة','Bus')}" class="num">${b ? b.no : '—'}</td>
        <td data-l="${L('المستندات','Docs')}"><span class="num ${okDocs === 6 ? 'green' : okDocs < 4 ? 'red' : 'amber'}"><b>${okDocs}/6</b></span></td><td data-l="${L('الحالة','Status')}">${stBadge(p.status)}</td></tr>`; }).join('') || `<tr><td colspan="9" class="empty">${L('لا توجد نتائج','No results')}</td></tr>`}
    </tbody></table></div>
    <div class="pager"><span class="small muted">${L('صفحة','Page')} ${F.page} ${L('من','of')} ${pages}</span><div class="row" style="gap:4px"><button class="btn btn-sm" id="pPrev" ${F.page <= 1 ? 'disabled' : ''}>‹</button>${Array.from({length: Math.min(5, pages)}, (_, i) => { const n = Math.max(1, Math.min(pages - 4, F.page - 2)) + i; return n <= pages ? `<button class="btn btn-sm ${n === F.page ? 'btn-primary' : ''}" data-pg="${n}">${n}</button>` : ''; }).join('')}<button class="btn btn-sm" id="pNext" ${F.page >= pages ? 'disabled' : ''}>›</button></div></div>`;
    $$('[data-p]').forEach(r => r.onclick = () => location.hash = '#/pilgrim/' + r.dataset.p);
    $$('[data-pg]').forEach(b => b.onclick = () => { F.page = +b.dataset.pg; draw(); });
    $('#pPrev').onclick = () => { F.page--; draw(); }; $('#pNext').onclick = () => { F.page++; draw(); };
    const cd = $('#clrDup'); if (cd) cd.onclick = e => { e.preventDefault(); F.dup = false; draw(); };
  };
  let deb; $('#fq').oninput = e => { clearTimeout(deb); deb = setTimeout(() => { F.q = e.target.value; F.page = 1; draw(); }, 180); };
  [['fcamp','camp'],['fnat','nat'],['fst','st'],['fg','g'],['fgrp','grp']].forEach(([id, k]) => $('#' + id).onchange = e => { F[k] = e.target.value; F.page = 1; draw(); });
  $$('[data-st]').forEach(b => b.onclick = () => { F.st = F.st === b.dataset.st ? '' : b.dataset.st; F.page = 1; V.pilgrims(el); });
  const db = $('#dupBtn'); if (db) db.onclick = () => { F.dup = true; F.page = 1; draw(); };
  const ex = $('#pExp'); if (ex) ex.onclick = () => { const rows = A.__lastPilgrimRows; A.download(`pilgrims-${A.now().slice(0,10)}.csv`, A.toCSV([['code','name_ar','name_en','gender','nationality','dob','passport','national_id','mobile','nusuk','campaign','group','room','bus','status'], ...rows.map(p => [p.code, p.nameAr, p.nameEn, p.gender, p.natEn, p.dob, p.passport, p.nid, p.mobile, p.nusuk || '', nm(campOf(p.campaign)), p.group ? nm(groupOf(p.group)) : '', p.room ? roomOf(p.room).no : '', p.bus ? busOf(p.bus).no : '', p.status])])); log('pilgrims.export', rows.length + ' records'); toast(L(`تم تصدير ${rows.length} سجل`, `Exported ${rows.length} records`)); };
  const ad = $('#pAdd'); if (ad) ad.onclick = () => V.pilgrimForm();
  draw();
};
function findDuplicates(P){
  const s = new Set(), byPass = {}, byNameDob = {};
  P.forEach(p => { const k1 = p.passport; const k2 = p.nameAr + '|' + p.dob;
    if (byPass[k1]) { s.add(p.id); s.add(byPass[k1]); } else byPass[k1] = p.id;
    if (byNameDob[k2]) { s.add(p.id); s.add(byNameDob[k2]); } else byNameDob[k2] = p.id; });
  return s;
}
A.findDuplicates = findDuplicates;

/* ============ PILGRIM FORM (add / edit) with duplicate detection ============ */
V.pilgrimForm = function(p){
  if (!can('pilgrims.manage')) return toast(t('denied'), true);
  const isNew = !p; p = p || {nameAr:'', nameEn:'', gender:'m', natAr:'السعودية', dob:'', passport:'', nid:'', mobile:'', nusuk:'', campaign: scope('campaigns')[0].id, pkg:'gold', emergency:{name:'', rel:['ابن','Son'], mobile:''}, status:'draft'};
  modal(isNew ? L('تسجيل حاج جديد','Register new pilgrim') : `${t('edit')}: ${esc(nm(p))}`, `<form id="pf" class="form-grid" novalidate>
    <div><label class="lbl">${L('الاسم الكامل (عربي)','Full name (Arabic)')} *</label><input class="input" name="nameAr" value="${esc(p.nameAr)}" required maxlength="80"></div>
    <div><label class="lbl">${L('الاسم كما في الجواز (إنجليزي)','Name as in passport')}</label><input class="input ltr" name="nameEn" value="${esc(p.nameEn)}" maxlength="80"></div>
    <div><label class="lbl">${L('رقم الجواز','Passport no.')} *</label><input class="input ltr" name="passport" value="${esc(p.passport)}" required pattern="[A-Za-z0-9]{6,12}"></div>
    <div><label class="lbl">${L('رقم الهوية / الإقامة','National ID / Iqama')} *</label><input class="input ltr" name="nid" value="${esc(p.nid)}" required pattern="[12][0-9]{9}" placeholder="10 digits"></div>
    <div><label class="lbl">${L('تاريخ الميلاد','Date of birth')} *</label><input class="input" type="date" name="dob" value="${esc(p.dob)}" required></div>
    <div><label class="lbl">${L('الجنس','Gender')}</label><select class="select" name="gender"><option value="m" ${p.gender === 'm' ? 'selected' : ''}>${t('male')}</option><option value="f" ${p.gender === 'f' ? 'selected' : ''}>${t('female')}</option></select></div>
    <div><label class="lbl">${L('الجنسية','Nationality')}</label><select class="select" name="natAr">${A.DB.NATS.map(n => `<option value="${n[0]}" ${p.natAr === n[0] ? 'selected' : ''}>${esc(A.lang === 'en' ? n[1] : n[0])}</option>`).join('')}</select></div>
    <div><label class="lbl">${L('رقم الجوال','Mobile')} *</label><input class="input ltr" name="mobile" value="${esc(p.mobile)}" required pattern="05[0-9]{8}" placeholder="05XXXXXXXX" inputmode="tel"></div>
    <div><label class="lbl">${L('رقم نسك (إن وجد)','Nusuk no. (optional)')}</label><input class="input ltr" name="nusuk" value="${esc(p.nusuk || '')}"></div>
    <div><label class="lbl">${L('الحملة','Campaign')}</label><select class="select" name="campaign">${scope('campaigns').map(c => `<option value="${c.id}" ${p.campaign === c.id ? 'selected' : ''}>${esc(nm(c))}</option>`).join('')}</select></div>
    <div><label class="lbl">${L('الباقة','Package')}</label><select class="select" name="pkg">${A.DB.PACKAGES.map(k => `<option value="${k.id}" ${p.pkg === k.id ? 'selected' : ''}>${esc(nm(k))} — ${fmt(k.price)} ${L('ر.س','SAR')}</option>`).join('')}</select></div>
    <div><label class="lbl">${L('حالة التسجيل','Status')}</label><select class="select" name="status">${['draft','incomplete','complete','approved','suspended'].map(s => `<option value="${s}" ${p.status === s ? 'selected' : ''}>${t('st_' + s)}</option>`).join('')}</select></div>
    <div class="full" style="border-top:1px solid var(--line);padding-top:10px"><b class="small">${L('جهة الاتصال في الطوارئ','Emergency contact')}</b></div>
    <div><label class="lbl">${L('الاسم','Name')}</label><input class="input" name="eName" value="${esc(p.emergency.name)}"></div>
    <div><label class="lbl">${L('جوال الطوارئ','Emergency mobile')}</label><input class="input ltr" name="eMobile" value="${esc(p.emergency.mobile)}" pattern="05[0-9]{8}" inputmode="tel"></div>
    <div class="full" id="pfErr"></div></form>`,
    `<button class="btn" data-close>${t('cancel')}</button><button class="btn btn-primary" form="pf">${t('save')}</button>`);
  $('#pf').onsubmit = e => { e.preventDefault(); const form = e.target; const errBox = $('#pfErr');
    if (!form.checkValidity()) { const bad = [...form.elements].filter(x => x.willValidate && !x.checkValidity()).map(x => x.previousElementSibling ? x.previousElementSibling.textContent.replace('*','') : x.name); errBox.innerHTML = `<div class="card card-b small" style="background:var(--red-bg);border-color:#f1c4bd;color:var(--red)">${L('يرجى تصحيح الحقول:','Please fix:')} ${bad.map(esc).join('، ')}</div>`; return; }
    const f = Object.fromEntries(new FormData(form));
    const all = scope('pilgrims');
    const dup = all.find(x => x.id !== p.id && (x.passport.toLowerCase() === f.passport.toLowerCase() || x.nid === f.nid || (x.nameAr === f.nameAr.trim() && x.dob === f.dob)));
    if (dup && !form.dataset.force) { errBox.innerHTML = `<div class="card card-b small" style="background:var(--amber-bg);border-color:#ecd9ae"><b>${L('تنبيه تكرار محتمل:','Possible duplicate:')}</b> ${esc(nm(dup))} (${esc(dup.code)}) ${L('يطابق','matches by')} ${dup.passport.toLowerCase() === f.passport.toLowerCase() ? L('رقم الجواز','passport') : dup.nid === f.nid ? L('رقم الهوية','ID') : L('الاسم وتاريخ الميلاد','name + DOB')}. <a href="#/pilgrim/${dup.id}">${L('فتح الملف','Open')}</a> · <a href="#" id="force">${L('الحفظ على أي حال','Save anyway')}</a></div>`; $('#force').onclick = ev => { ev.preventDefault(); form.dataset.force = 1; form.requestSubmit(); }; return; }
    const nat = A.DB.NATS.find(n => n[0] === f.natAr); const pkg = pkgOf(f.pkg);
    const data = {nameAr:f.nameAr.trim(), nameEn:f.nameEn.trim() || f.nameAr.trim(), passport:f.passport.toUpperCase(), nid:f.nid, dob:f.dob, gender:f.gender, natAr:nat[0], natEn:nat[1], nat, mobile:f.mobile, nusuk:f.nusuk || null, campaign:f.campaign, pkg:f.pkg, total:pkg.price, status:f.status, emergency:{name:f.eName, rel:p.emergency.rel, mobile:f.eMobile}};
    if (isNew) { const camp = campOf(f.campaign); const n = all.filter(x => x.campaign === f.campaign).length;
      if (n >= camp.capacity) { errBox.innerHTML = `<div class="card card-b small" style="background:var(--red-bg);color:var(--red)">${L('اكتمل عدد الحملة — لا يمكن تجاوز الطاقة الاستيعابية','Campaign is full — capacity cannot be exceeded')} (${camp.capacity})</div>`; return; }
      const id = 'p' + Date.now().toString(36); const num = 100 + A.DB.pilgrims.length + 1;
      const np = {...data, id, code:`MC-1448-${String(num).padStart(5,'0')}`, company:A.me().company, age: 2026 - (+f.dob.slice(0,4)), city:['الرياض','Riyadh'], paid:0, payMethod:'—', docs:A.DB.DOC_TYPES.map(d => ({type:d.id, status:'missing', expiry:null, uploaded:null, by:null})), group:null, room:null, bus:null, seat:null, mahram:null, created:A.now().slice(0,10), regBy:nm(A.me()), card:{token:crypto.getRandomValues(new Uint32Array(3)).join('').slice(0,16), status:'active', version:1}};
      A.DB.pilgrims.push(np); log('pilgrim.create', np.code); A.saveDB(); closeModal(); toast(L('تم تسجيل الحاج','Pilgrim registered')); location.hash = '#/pilgrim/' + id; }
    else { Object.assign(p, data); log('pilgrim.update', p.code); A.saveDB(); closeModal(); toast(L('تم حفظ التعديلات','Changes saved')); A.render(); }
  };
};

/* ============ PILGRIM PROFILE ============ */
V.pilgrim = function(el, id, tab = 'info'){
  const p = getPilgrim(id);
  if (!p) { log('pilgrim.view', id, 'denied'); el.innerHTML = A.deniedHTML(L('الملف غير موجود أو يتبع شركة أخرى. عزل الشركات يمنع الوصول إلى بيانات غيرها.','Record not found or belongs to another tenant. Tenant isolation prevents access.')); return; }
  log('pilgrim.view', p.code);
  const r = roomOf(p.room), h = r && hotelOf(r.hotel), b = busOf(p.bus), g = groupOf(p.group), camp = campOf(p.campaign), pk = pkgOf(p.pkg), mah = p.mahram && getPilgrim(p.mahram);
  const TABS = [['info', L('البيانات الشخصية','Personal data')], ['docs', L('المستندات','Documents')], ['stay', L('السكن والنقل','Housing & transport')], ['pay', L('المدفوعات','Payments')], ['health', L('الملف الصحي','Health record') + ' 🔒'], ['log', L('سجل النشاط','Activity log')]];
  const field = (k, v, cls = '') => `<div><div class="xs muted">${k}</div><b class="small ${cls}">${v || '—'}</b></div>`;
  el.innerHTML = pageHead(esc(nm(p)), `<a href="#/pilgrims">${t('pilgrims')}</a> / ${esc(p.code)}`,
    `${can('qr.manage') ? `<button class="btn" id="showCard">${ic('qr')} ${L('عرض البطاقة','Show card')}</button>` : ''}<button class="btn" id="sendMsg">${ic('msg')} ${L('إرسال رسالة','Send message')}</button>${can('pilgrims.manage') ? `<button class="btn btn-primary" id="editP">${ic('gear')} ${L('تعديل الملف','Edit')}</button>` : ''}`) +
  `<div class="card card-b"><div class="row wrap" style="gap:16px;align-items:flex-start">
     <span class="av lg ${p.gender === 'f' ? 'f' : ''}">${esc(A.initials(nm(p)))}</span>
     <div class="grow"><div class="row wrap" style="gap:6px"><h2 style="font-size:20px">${esc(nm(p))}</h2>${stBadge(p.status)}${badge(nm(pk), 'b-gold nodot')}</div>
       <div class="small muted ltr" style="text-align:start">${esc(p.code)} · ${L('جواز','Passport')} ${esc(p.passport)} · ${esc(A.lang === 'en' ? p.natEn : p.natAr)} · ${p.age} ${L('سنة','yrs')}</div>
       <div class="row wrap mt" style="gap:6px"><span class="chip">${ic('flag').replace('<svg','<svg style="width:13px"')} ${esc(nm(camp))}</span>${g ? `<span class="chip">${esc(nm(g))} · ${esc(nm(userOf(g.supervisor)))}</span>` : ''}${r ? `<span class="chip">${ic('bed').replace('<svg','<svg style="width:13px"')} ${esc(nm(h))} · ${r.no}</span>` : ''}${b ? `<span class="chip">${ic('bus').replace('<svg','<svg style="width:13px"')} ${L('الحافلة','Bus')} ${b.no} · ${L('مقعد','seat')} ${p.seat}</span>` : ''}</div></div>
     <div style="width:110px;text-align:center">${p.card.status === 'active' ? `<div class="qr-box">${A.qrSvg(A.verifyURL(p.card.token), 3)}</div><div class="xs muted">${L('بطاقة سارية','Card active')}</div>` : `<div class="qr-box" style="opacity:.35">${A.qrSvg('revoked', 3)}</div><div class="xs red">${L('البطاقة ملغاة','Card revoked')}</div>`}</div>
  </div></div>
  <div class="card mt"><div class="tabs">${TABS.map(([k, l]) => `<button data-tab="${k}" class="${tab === k ? 'on' : ''}">${l}</button>`).join('')}</div><div class="card-b" id="tabBody"></div></div>`;
  const body = $('#tabBody');
  const T = {
    info: () => `<div class="grid g2"><div class="card card-b"><b>${L('البيانات الأساسية','Basic data')}</b><div class="mt" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px">
        ${field(L('الاسم الكامل','Full name'), esc(p.nameAr))}${field(L('الاسم بالإنجليزي','English name'), esc(p.nameEn))}${field(L('تاريخ الميلاد','Date of birth'), esc(p.dob))}${field(L('الجنسية','Nationality'), esc(A.lang === 'en' ? p.natEn : p.natAr))}
        ${field(L('رقم الجواز','Passport'), esc(p.passport))}${field(L('الهوية / الإقامة','ID / Iqama'), esc(p.nid.slice(0,3) + '••••' + p.nid.slice(-3)))}${field(L('رقم الجوال','Mobile'), `<span class="ltr">${esc(p.mobile)}</span>`)}${field(L('رقم نسك','Nusuk no.'), esc(p.nusuk || L('غير متوفر','N/A')))}
        ${field(L('المدينة','City'), esc(nm({ar:p.city[0], en:p.city[1]})))}${field(L('سُجّل بواسطة','Registered by'), esc(p.regBy))}${field(L('تاريخ التسجيل','Registered on'), esc(p.created))}${field(L('المحرم / المرافق','Mahram / companion'), mah ? `<a href="#/pilgrim/${mah.id}">${esc(nm(mah))}</a>` : '—')}
      </div></div>
      <div class="card card-b"><b>${L('جهة الاتصال في الطوارئ','Emergency contact')}</b><div class="mt" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px">${field(L('الاسم','Name'), esc(p.emergency.name))}${field(L('صلة القرابة','Relation'), esc(nm({ar:p.emergency.rel[0], en:p.emergency.rel[1]})))}${field(L('الجوال','Mobile'), `<span class="ltr">${esc(p.emergency.mobile)}</span>`)}</div>
      <div class="lock-banner mt">${ic('shield')}<span>${L('رقم الهوية مقنّع في العرض وفق مبدأ تقليل البيانات (نظام حماية البيانات الشخصية).','ID is masked in view per data-minimisation (PDPL).')}</span></div></div></div>`,
    docs: () => docsGrid(p),
    stay: () => `<div class="grid g3">
       <div class="card card-b"><b>${L('السكن','Housing')}</b>${r ? `<div class="mt stack small"><div>${esc(nm(h))} · ${esc(h.city)}</div><div>${L('الطابق','Floor')} ${r.floor} · ${L('غرفة','Room')} <b>${r.no}</b></div><div class="muted">${L('شركاء الغرفة','Roommates')}: ${r.occ.filter(x => x !== p.id).map(x => esc(nm(getPilgrim(x)))).join(L('، ', ', ')) || '—'}</div></div>` : `<div class="empty">${L('لم يُوزّع بعد','Not assigned')}</div>`}</div>
       <div class="card card-b"><b>${L('النقل','Transport')}</b>${b ? `<div class="mt stack small"><div>${L('الحافلة','Bus')} <b>${b.no}</b> · ${esc(b.plate)}</div><div>${L('المقعد','Seat')} <b>${p.seat}</b></div><div class="muted">${L('السائق','Driver')}: ${esc(nm(A.DB.drivers.find(d => d.id === b.driver)))}</div></div>` : `<div class="empty">${L('لم يُوزّع بعد','Not assigned')}</div>`}</div>
       <div class="card card-b"><b>${L('التفويج','Group')}</b>${g ? `<div class="mt stack small"><div><b>${esc(nm(g))}</b></div><div>${L('المشرف','Supervisor')}: ${esc(nm(userOf(g.supervisor)))}</div><div>${L('نقطة التجمع','Assembly point')}: ${esc(g.point)} · ${g.time}</div></div>` : `<div class="empty">—</div>`}</div></div>`,
    pay: () => `<div class="grid g2"><div class="card card-b"><div class="row between"><b>${esc(nm(pk))}</b><b class="num">${fmt(p.total)} ${L('ر.س','SAR')}</b></div><div class="mt">${bar(pct(p.paid, p.total), 'gold')}</div><div class="row between small mt"><span class="green">${L('مدفوع','Paid')} ${fmt(p.paid)}</span><span class="amber">${L('متبقي','Remaining')} ${fmt(p.total - p.paid)}</span></div><div class="small muted mt">${L('طريقة الدفع','Method')}: ${esc(p.payMethod)}</div></div>
      <div class="card card-b small"><b>${L('بوابة الدفع','Payment gateway')}</b><p class="muted">${L('بنية الدفع جاهزة (مدى · Apple Pay · البطاقات · التحويل). لم يُربط مزوّد دفع حقيقي في هذه النسخة — يتم الربط بعد اختيار المزوّد واعتماد بيانات الاعتماد.','Payment architecture is ready. No live provider is connected in this demo; it is connected once a provider is chosen and credentials are issued.')}</p><button class="btn btn-gold" id="payLink">${ic('send')} ${L('إرسال رابط دفع (محاكاة)','Send payment link (simulated)')}</button></div></div>`,
    health: () => { if (!can('health.view')) { log('health.view', p.code, 'denied'); return `<div class="denied"><div class="big">${ic('lock')}</div><h3>${L('الملف الصحي مقفل على الطاقم الطبي','Health record is restricted to medical staff')}</h3><p class="muted small">${L('حتى مدير الحملة لا يطّلع عليه. تم تسجيل محاولة الوصول في سجل التدقيق.','Even the campaign manager cannot view it. This attempt was logged.')}</p></div>`; }
      return `<div class="row between"><span>${L('للاطلاع الكامل افتح السجل الصحي','Open the full health record')}</span><a class="btn btn-primary" href="#/record/${p.id}">${ic('heart')} ${L('فتح الملف الصحي','Open health record')}</a></div>`; },
    log: () => { const L2 = A.DB.audit.filter(a => a.target === p.code).slice(0, 12); return `<div class="list">${L2.map(a => `<div><span class="ic ${a.result === 'ok' ? 'ok' : 'red'}">${ic(a.result === 'ok' ? 'check' : 'lock')}</span><div class="grow"><b class="small">${esc(actionLabel(a.action))}</b><div class="xs muted">${esc(nm(userOf(a.user)) || L('مسح عام','Public scan'))} · <span class="ltr">${a.t}</span></div></div>${a.result !== 'ok' ? badge(L('مرفوض','Denied'), 'b-bad') : ''}</div>`).join('')}
      <div><span class="ic gold">${ic('plus')}</span><div class="grow"><b class="small">${L('إنشاء الملف','Record created')}</b><div class="xs muted">${esc(p.regBy)} · ${esc(p.created)}</div></div></div></div>`; }
  };
  const show = k => { $$('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === k)); body.innerHTML = T[k](); bindDocs(p, () => show('docs')); const pl = $('#payLink'); if (pl) pl.onclick = () => { log('payment.link', p.code); toast(L('تم إنشاء رابط دفع تجريبي (لا يوجد مزوّد حقيقي)','Demo payment link created (no live provider)')); }; };
  $$('.tabs button').forEach(b => b.onclick = () => show(b.dataset.tab));
  show(tab);
  const e1 = $('#editP'); if (e1) e1.onclick = () => V.pilgrimForm(p);
  const sc = $('#showCard'); if (sc) sc.onclick = () => V.cardModal(p);
  $('#sendMsg').onclick = () => { modal(L('رسالة إلى الحاج','Message pilgrim'), `<div class="stack"><div class="row wrap" style="gap:6px">${[L('تطبيق الحاج','App'),'SMS',L('واتساب','WhatsApp')].map((x,i) => `<label class="chip"><input type="checkbox" ${i < 2 ? 'checked' : ''}> ${x}</label>`).join('')}</div><textarea class="input" rows="4" id="msgT">${L(`السلام عليكم ${p.nameAr.split(' ')[0]}، نذكّركم بموعد التجمع ${g ? g.time + ' عند ' + g.point : ''}.`, `Dear ${p.nameEn.split(' ')[0]}, reminder of assembly ${g ? 'at ' + g.time : ''}.`)}</textarea><div class="xs muted">${L('الإرسال في هذه النسخة عبر Mock Adapter — لا تُرسل رسائل فعلية.','Sending uses a Mock Adapter in this demo — no real messages are sent.')}</div></div>`, `<button class="btn" data-close>${t('cancel')}</button><button class="btn btn-primary" id="msgGo">${ic('send')} ${L('إرسال','Send')}</button>`); $('#msgGo').onclick = () => { log('message.send', p.code); closeModal(); toast(L('تمت إضافة الرسالة لقائمة الإرسال (Mock)','Message queued (mock)')); }; };
};
function actionLabel(a){ const M = {'pilgrim.view':['عرض الملف','Viewed record'],'pilgrim.update':['تعديل البيانات','Updated data'],'pilgrim.create':['إنشاء الملف','Created record'],'card.scan':['مسح البطاقة','Card scanned'],'card.verify':['تحقق عبر QR','QR verification'],'card.revoke':['إلغاء البطاقة','Card revoked'],'card.issue':['إصدار بطاقة بديلة','Replacement card issued'],'health.view':['عرض الملف الصحي','Viewed health record'],'health.update':['تحديث الملف الصحي','Updated health record'],'health.visit':['تسجيل زيارة طبية','Medical visit recorded'],'doc.upload':['رفع مستند','Document uploaded'],'doc.download':['تنزيل مستند','Document downloaded'],'room.assign':['توزيع على غرفة','Room assigned'],'message.send':['إرسال رسالة','Message sent'],'payment.link':['رابط دفع','Payment link'],'attendance.mark':['تسجيل حضور','Attendance marked'],'pilgrims.export':['تصدير الحجاج','Exported pilgrims'],'auth.login':['تسجيل دخول','Sign in'],'auth.logout':['تسجيل خروج','Sign out'],'company.update':['تعديل شركة','Company updated'],'company.create':['إضافة شركة','Company created'],'campaign.create':['إنشاء حملة','Campaign created'],'campaign.update':['تعديل حملة','Campaign updated'],'import.commit':['اعتماد استيراد','Import committed'],'integration.sync':['مزامنة تكامل','Integration sync'],'health.dispense':['صرف دواء','Medication dispensed'],'sos.create':['نداء استغاثة','SOS call'],'trip.arrived':['وصول رحلة','Trip arrived'],'attendance.sync':['مزامنة حضور محفوظ','Queued attendance synced'],'wristband.ping':['تحديد موقع سوار','Wristband located'],'crowd.count':['عدّ الفوج بالكاميرا','Camera group count'],'lesson.publish':['نشر درس توعوي','Lesson published'],'sync.run':['مزامنة الأجهزة','Devices synced'],'cards.print':['طباعة البطاقات','Cards printed'],'message.bulk':['رسالة جماعية','Bulk message'],'message.schedule':['جدولة رسالة','Message scheduled'],'interpreter.session':['جلسة ترجمة فورية','Interpreter session'],'security.backup':['نسخة احتياطية','Backup'],'role.view':['عرض مصفوفة الصلاحيات','Viewed permission matrix'],'data.load':['تحميل البيانات التجريبية','Demo data loaded'],'staff.verify':['تحقق من بطاقة موظف','Staff card verified'],'luggage.scan':['مسح حقيبة','Bag scanned'],'luggage.tags':['طباعة ملصقات الحقائب','Bag tags printed'],'luggage.found':['العثور على حقيبة','Bag found']}; const m = M[a]; return m ? L(m[0], m[1]) : a; }
A.actionLabel = actionLabel;

/* ---------- documents (shared) ---------- */
const DST = {valid:['ساري','Valid','b-ok'], review:['بانتظار المراجعة','Pending review','b-warn'], missing:['ناقص','Missing','b-bad'], expiring:['ينتهي قريباً','Expiring soon','b-bad']};
function docsGrid(p){
  return `<div class="grid g3">${p.docs.map((d, i) => { const dt = A.DB.DOC_TYPES.find(x => x.id === d.type); const s = DST[d.status];
    return `<div class="card card-b"><div class="row"><span class="ic ${d.status === 'valid' ? 'ok' : d.status === 'missing' ? 'red' : 'amber'}" style="width:34px;height:34px;border-radius:9px;display:grid;place-items:center">${ic('doc')}</span><div class="grow"><b class="small">${esc(nm(dt))}</b><div class="xs muted">${d.expiry ? L('تنتهي','Expires') + ' ' + d.expiry : d.uploaded ? L('رُفع','Uploaded') + ' ' + d.uploaded : L('لم يُرفع','Not uploaded')}</div></div>${badge(L(s[0], s[1]), s[2])}</div>
      <div class="row mt" style="gap:6px">${d.status === 'missing' ? `<button class="btn btn-sm btn-primary grow" data-up="${i}">${ic('camera')} ${L('رفع / تصوير','Upload / capture')}</button>` : `<button class="btn btn-sm grow" data-dl="${i}">${ic('eye')} ${L('معاينة','Preview')}</button>${d.status === 'review' && can('pilgrims.manage') ? `<button class="btn btn-sm" data-ok="${i}">${ic('check')} ${L('اعتماد','Approve')}</button>` : ''}`}</div></div>`; }).join('')}</div>
    <div class="xs muted mt">${L('تُخزَّن الملفات خارج المجلد العام وتُقدَّم عبر معرّف آمن مؤقت بعد التحقق من الصلاحية. كل تنزيل مسجّل. الأنواع المسموحة: PDF, JPG, PNG — بحد أقصى 5 ميغابايت.','Files are stored outside the web root and served via short-lived secure IDs after permission checks. Every download is logged. Allowed: PDF, JPG, PNG — max 5 MB.')}</div>`;
}
function bindDocs(p, refresh){
  $$('[data-up]').forEach(b => b.onclick = () => uploadDoc(p, +b.dataset.up, refresh));
  $$('[data-ok]').forEach(b => b.onclick = () => { p.docs[+b.dataset.ok].status = 'valid'; log('doc.approve', p.code); A.saveDB(); toast(L('تم اعتماد المستند','Document approved')); refresh(); });
  $$('[data-dl]').forEach(b => b.onclick = () => { const d = p.docs[+b.dataset.dl]; const dt = A.DB.DOC_TYPES.find(x => x.id === d.type); log('doc.download', p.code);
    modal(esc(nm(dt)) + ' — ' + esc(nm(p)), `<div class="card" style="background:linear-gradient(135deg,#eef3ef,#e3ece6);padding:18px;border-radius:14px"><div class="row" style="align-items:flex-start;gap:14px"><span class="av lg ${p.gender === 'f' ? 'f' : ''}">${esc(A.initials(nm(p)))}</span><div class="small stack"><b>${esc(p.nameEn.toUpperCase())}</b><div>${L('الرقم','No.')}: <span class="ltr">${esc(d.type === 'passport' ? p.passport : p.nid)}</span></div><div>${L('الميلاد','DOB')}: ${esc(p.dob)}</div>${d.expiry ? `<div>${L('الانتهاء','Expiry')}: ${d.expiry}</div>` : ''}</div></div><div class="ltr xs" style="font-family:monospace;margin-top:14px;letter-spacing:2px;color:#4b5b5c">P&lt;SAMPLE&lt;&lt;${esc(p.nameEn.toUpperCase().replace(/[^A-Z]/g,'<').slice(0,24))}&lt;&lt;&lt;&lt;</div></div>
      <div class="row between small mt"><span class="muted">${L('رُفع بواسطة','Uploaded by')}: ${esc(d.by || '—')} · ${esc(d.uploaded || '')}</span>${badge(L('معاينة نموذجية — بيانات اصطناعية','Sample preview — synthetic'), 'b-gray nodot')}</div>`); });
}
function uploadDoc(p, i, refresh){
  const dt = A.DB.DOC_TYPES.find(x => x.id === p.docs[i].type);
  modal(L('رفع مستند','Upload document') + ': ' + esc(nm(dt)), `<label class="dropzone" style="display:block">${ic('camera').replace('<svg','<svg style="width:34px;color:var(--gold-2)"')}<div><b>${L('صوّر المستند أو اختر ملفاً','Capture or choose a file')}</b></div><div class="xs muted">PDF · JPG · PNG — ${L('حتى 5 ميغابايت','up to 5 MB')}</div><input type="file" id="docFile" accept="image/jpeg,image/png,application/pdf" capture="environment" hidden></label><div id="docPrev" class="mt"></div>
    ${dt.exp ? `<div class="mt"><label class="lbl">${L('تاريخ الانتهاء','Expiry date')}</label><input class="input" type="date" id="docExp"></div>` : ''}`,
    `<button class="btn" data-close>${t('cancel')}</button><button class="btn btn-primary" id="docSave" disabled>${t('save')}</button>`);
  $('#docFile').onchange = e => { const f = e.target.files[0]; const prev = $('#docPrev'); if (!f) return;
    const okType = ['image/jpeg','image/png','application/pdf'].includes(f.type);
    if (!okType) { prev.innerHTML = `<div class="small red">${L('نوع الملف غير مسموح','File type not allowed')}</div>`; return; }
    if (f.size > 5 * 1024 * 1024) { prev.innerHTML = `<div class="small red">${L('الملف أكبر من 5 ميغابايت','File exceeds 5 MB')}</div>`; return; }
    prev.innerHTML = f.type.startsWith('image/') ? `<img src="${URL.createObjectURL(f)}" style="max-width:100%;max-height:240px;border-radius:10px;border:1px solid var(--line)">` : `<div class="chip">${ic('doc')} ${esc(f.name)}</div>`;
    $('#docSave').disabled = false; };
  $('#docSave').onclick = () => { const d = p.docs[i]; d.status = 'review'; d.uploaded = A.now().slice(0,10); d.by = nm(A.me()); const ex = $('#docExp'); if (ex && ex.value) d.expiry = ex.value; log('doc.upload', p.code); A.saveDB(); closeModal(); toast(L('تم رفع المستند وهو بانتظار المراجعة','Uploaded — pending review')); refresh(); };
}
A.docsGrid = docsGrid; A.bindDocs = bindDocs;

/* ============ SMART IMPORT ============ */
V.import = function(el){
  const S = A.__imp || (A.__imp = {step:1});
  const steps = [L('رفع الملف','Upload'), L('مطابقة الأعمدة','Map columns'), L('فحص التكرار','Duplicates'), L('مراجعة الأخطاء','Errors'), L('الاعتماد','Commit')];
  const FIELDS = [['nameAr',L('الاسم الكامل','Full name'),['name','الاسم','full name','الاسم الكامل','name_ar']],['nameEn',L('الاسم بالإنجليزي','English name'),['name_en','english name','الاسم بالانجليزي']],['passport',L('رقم الجواز','Passport'),['passport','passport no','رقم الجواز','جواز']],['nid',L('رقم الهوية','National ID'),['id','national id','national_id','الهوية','رقم الهوية']],['nationality',L('الجنسية','Nationality'),['nationality','الجنسية']],['dob',L('تاريخ الميلاد','Date of birth'),['dob','birth','تاريخ الميلاد','birthdate']],['gender',L('الجنس','Gender'),['gender','sex','الجنس']],['mobile',L('رقم الجوال','Mobile'),['mobile','phone','الجوال','رقم الجوال']],['nusuk',L('رقم نسك','Nusuk ID'),['nusuk','nusuk id','رقم نسك']]];
  const head = pageHead(L('استيراد كشف الحجاج من Excel / CSV','Import pilgrims from Excel / CSV'), `${t('pilgrims')} / ${t('import')}`, `<button class="btn" id="tpl">${ic('download')} ${L('تنزيل القالب','Download template')}</button>`) +
    `<div class="card"><div class="steps">${steps.map((s, i) => `<span class="step ${i + 1 < S.step ? 'done' : i + 1 === S.step ? 'cur' : ''}"><i>${i + 1 < S.step ? '✓' : i + 1}</i>${s}</span>`).join('')}</div></div>`;
  const sample = () => { const P = scope('pilgrims'); const ex1 = P.find(p => p.status === 'complete'), ex2 = P.find(p => p.status === 'approved' && p.id !== ex1.id);
    const rows = [['الاسم الكامل','Name_EN','Passport No','الهوية','Nationality','تاريخ الميلاد','Gender','الجوال','Nusuk ID']];
    const M = [['خالد','Khalid'],['سعود','Saud'],['نايف','Naif'],['عادل','Adel'],['وليد','Waleed']], Fm = [['نوال','Nawal'],['رهف','Rahaf'],['دانة','Dana']], Fa = [['الشهراني','Al-Shahrani'],['الأحمدي','Al-Ahmadi'],['الخالدي','Al-Khalidi'],['التميمي','Al-Tamimi']];
    for (let i = 0; i < 24; i++) { const fem = i % 4 === 3; const fn = fem ? Fm[i % 3] : M[i % 5]; const fa = Fa[i % 4];
      rows.push([`${fn[0]} عبدالله ${fa[0]}`, `${fn[1]} Abdullah ${fa[1]}`, 'S' + (7300000 + i * 137), '1' + (100000000 + i * 7919), i % 5 === 0 ? 'Egypt' : 'Saudi Arabia', `19${60 + i % 30}-0${1 + i % 9}-1${i % 9}`, fem ? 'F' : 'M', '05' + (50000000 + i * 3331), i % 3 ? 'NSK-' + (40000000 + i) : '']); }
    rows.push([ex1.nameAr, ex1.nameEn, ex1.passport, ex1.nid, ex1.natEn, ex1.dob, ex1.gender.toUpperCase(), ex1.mobile, '']);   // duplicate by passport
    rows.push([ex2.nameAr, ex2.nameEn, 'X0001234', '1999999999', ex2.natEn, ex2.dob, ex2.gender.toUpperCase(), ex2.mobile, '']);  // duplicate by name+dob
    rows.push(['', 'No Name', 'S1234', '', 'Saudi Arabia', '1970-01-01', 'M', '0512', '']);                                        // errors
    rows.push(['منيرة صالح الدوسري', 'Munira Saleh Al-Dosari', '', '1088776655', 'Saudi Arabia', '1958-13-40', 'F', '0555123456', '']);
    return rows; };
  const parseCSV = txt => { const out = []; let row = [], cell = '', q = false; txt = txt.replace(/^\ufeff/, '');
    for (let i = 0; i < txt.length; i++) { const c = txt[i];
      if (q) { if (c === '"' && txt[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
      else if (c === '"') q = true; else if (c === ',' || c === ';' || c === '\t') { row.push(cell); cell = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && txt[i + 1] === '\n') i++; row.push(cell); if (row.some(x => x.trim())) out.push(row); row = []; cell = ''; } else cell += c; }
    row.push(cell); if (row.some(x => x.trim())) out.push(row); return out; };
  const autoMap = hdr => { const m = {}; FIELDS.forEach(([k,, al]) => { const i = hdr.findIndex(h => al.some(a => h.trim().toLowerCase() === a.toLowerCase())); m[k] = i; }); return m; };
  const validate = () => { const all = scope('pilgrims'); S.ok = []; S.dups = []; S.errs = [];
    S.rows.forEach((r, i) => { const g = k => S.map[k] >= 0 ? String(r[S.map[k]] || '').trim() : ''; const rec = {}; FIELDS.forEach(([k]) => rec[k] = g(k)); rec._line = i + 2;
      const e = []; if (!rec.nameAr) e.push(L('الاسم ناقص','Missing name')); if (!/^[A-Za-z0-9]{6,12}$/.test(rec.passport)) e.push(L('رقم جواز غير صالح','Invalid passport')); if (!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(rec.dob)) e.push(L('تاريخ ميلاد غير صالح','Invalid DOB')); if (rec.mobile && !/^05\d{8}$/.test(rec.mobile)) e.push(L('جوال غير صالح','Invalid mobile'));
      if (e.length) { S.errs.push({rec, e}); return; }
      const d = all.find(x => x.passport.toLowerCase() === rec.passport.toLowerCase() || (rec.nid && x.nid === rec.nid) || (x.nameAr === rec.nameAr && x.dob === rec.dob)) || S.ok.find(x => x.passport === rec.passport);
      if (d) { S.dups.push({rec, match:d, by: d.passport && d.passport.toLowerCase() === rec.passport.toLowerCase() ? L('رقم الجواز','passport') : L('الاسم وتاريخ الميلاد','name + DOB'), action:'skip'}); return; }
      S.ok.push(rec); }); };
  const stepBody = () => {
    if (S.step === 1) return `<div class="grid g-21 mt"><div class="card card-b"><label class="dropzone" style="display:block" id="dz">${ic('upload').replace('<svg','<svg style="width:40px;color:var(--gold-2)"')}<h3 class="mt">${L('اسحب ملف CSV هنا أو اضغط للاختيار','Drop a CSV file here or click to choose')}</h3><p class="small muted">${L('احفظ ملف Excel بصيغة CSV (UTF-8). يتعرف النظام على الأعمدة تلقائياً مهما كانت أسماؤها.','Save your Excel as CSV (UTF-8). Columns are detected automatically.')}</p><input type="file" id="impFile" accept=".csv,text/csv" hidden></label>
      <div class="row center mt"><span class="muted small">${L('أو','or')}</span><button class="btn btn-gold" id="useSample">${ic('doc')} ${L('استخدم ملف كشف تجريبي (28 حاجاً)','Use a sample file (28 pilgrims)')}</button></div></div>
      <div class="card card-b small stack"><b>${L('ماذا يحدث عند الاستيراد؟','What happens on import?')}</b><div>✓ ${L('مطابقة الأعمدة تلقائياً','Automatic column mapping')}</div><div>✓ ${L('كشف التكرار بالجواز والهوية والاسم وتاريخ الميلاد','Duplicate detection by passport, ID, name + DOB')}</div><div>✓ ${L('مراجعة الأخطاء قبل الاعتماد','Error review before commit')}</div><div>✓ ${L('سجل لكل عملية استيراد','A log for every import')}</div><div class="muted">${L('مصدر نسك/الوزارة: يعمل حالياً عبر Mock Adapter حتى اعتماد الربط الرسمي.','Nusuk/Ministry source: Mock Adapter until official approval.')}</div></div></div>`;
    if (S.step === 2) return `<div class="grid g2 mt"><div class="card"><div class="card-h"><h3>${L('مطابقة الأعمدة تلقائياً','Automatic column mapping')}</h3><span class="small muted">${esc(S.fileName)} · ${S.rows.length} ${L('سجل','rows')}</span></div><div class="card-b stack">
      ${FIELDS.map(([k, l]) => `<div class="row"><b class="small" style="width:130px">${l}</b><span class="muted">←</span><select class="select grow" data-map="${k}"><option value="-1">— ${L('تجاهل','skip')} —</option>${S.hdr.map((h, i) => `<option value="${i}" ${S.map[k] === i ? 'selected' : ''}>${esc(h)}</option>`).join('')}</select>${S.map[k] >= 0 ? A.badge(L('مطابق','matched'), 'b-ok') : ''}</div>`).join('')}</div></div>
      <div class="card"><div class="card-h"><h3>${L('معاينة أول 5 سجلات','Preview first 5 rows')}</h3></div><div class="table-wrap"><table class="t"><thead><tr>${S.hdr.slice(0, 5).map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${S.rows.slice(0, 5).map(r => `<tr>${r.slice(0, 5).map(c => `<td class="small">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div></div>
      <div class="row mt" style="justify-content:flex-end;gap:8px"><button class="btn" id="back">${t('back')}</button><button class="btn btn-primary" id="next">${L('التالي: فحص التكرار','Next: check duplicates')}</button></div>`;
    if (S.step === 3) return `<div class="kpis mt" style="--k:4">${kpi(L('سجلات الملف','File rows'), S.rows.length, esc(S.fileName), 'muted', 'doc')}${kpi(L('جاهزة للإضافة','Ready'), S.ok.length, '', 'green', 'check')}${kpi(L('مكررة','Duplicates'), S.dups.length, L('تحتاج قراراً','need a decision'), 'amber', 'copy', 'gold')}${kpi(L('أخطاء','Errors'), S.errs.length, L('حقول ناقصة أو غير صالحة','invalid fields'), 'red', 'alert', 'gold')}</div>
      <div class="card mt"><div class="card-h"><h3>${L('اكتشاف التكرار','Duplicate detection')}</h3></div><div class="card-b list">${S.dups.map((d, i) => `<div>${av(d.rec.nameAr)}<div class="grow"><b class="small">${esc(d.rec.nameAr)}</b><div class="xs muted">${L('يطابق','Matches')} <a href="#/pilgrim/${d.match.id}">${esc(nm(d.match))} (${esc(d.match.code || '')})</a> ${L('في','by')} ${d.by}</div></div><select class="select" style="width:auto" data-dup="${i}"><option value="skip">${L('تجاهل','Skip')}</option><option value="merge">${L('دمج (تحديث الحقول الفارغة)','Merge (fill blanks)')}</option><option value="add">${L('إضافة كسجل جديد','Add as new')}</option></select></div>`).join('') || `<div class="empty">${L('لا يوجد تكرار','No duplicates')}</div>`}</div></div>
      <div class="row mt" style="justify-content:flex-end;gap:8px"><button class="btn" id="back">${t('back')}</button><button class="btn btn-primary" id="next">${L('التالي: مراجعة الأخطاء','Next: review errors')}</button></div>`;
    if (S.step === 4) return `<div class="card mt"><div class="card-h"><h3>${L('مراجعة الأخطاء قبل الاعتماد','Review errors before commit')}</h3><span class="small muted">${S.errs.length} ${L('سجل لن يُستورد','rows will be skipped')}</span></div><div class="table-wrap pad-m"><table class="t cards"><thead><tr><th>${L('السطر','Line')}</th><th>${L('الاسم','Name')}</th><th>${L('الجواز','Passport')}</th><th>${L('الخطأ','Error')}</th></tr></thead><tbody>${S.errs.map(x => `<tr><td data-l="${L('السطر','Line')}">${x.rec._line}</td><td data-l="${L('الاسم','Name')}">${esc(x.rec.nameAr || '—')}</td><td data-l="${L('الجواز','Passport')}" class="ltr">${esc(x.rec.passport || '—')}</td><td data-l="${L('الخطأ','Error')}">${x.e.map(e => badge(e, 'b-bad')).join(' ')}</td></tr>`).join('') || `<tr><td colspan="4" class="empty">${L('لا أخطاء','No errors')}</td></tr>`}</tbody></table></div>
      <div class="card-b row wrap between"><div><label class="lbl">${L('إضافة السجلات إلى حملة','Add records to campaign')}</label><select class="select" id="impCamp">${(() => { const free = c => c.capacity - scope('pilgrims').filter(p => p.campaign === c.id).length; const best = scope('campaigns').filter(c => c.status !== 'ended').sort((a, b) => free(b) - free(a))[0]; return scope('campaigns').map(c => `<option value="${c.id}" ${best && best.id === c.id ? 'selected' : ''}>${esc(nm(c))} (${scope('pilgrims').filter(p => p.campaign === c.id).length}/${c.capacity})</option>`).join(''); })()}</select></div><button class="btn" id="errCsv">${ic('download')} ${L('تنزيل ملف الأخطاء','Download error file')}</button></div></div>
      <div class="row mt" style="justify-content:flex-end;gap:8px"><button class="btn" id="back">${t('back')}</button><button class="btn btn-primary" id="commit">${ic('check')} ${L('اعتماد','Commit')} ${S.ok.length + S.dups.filter(d => d.action === 'add').length} ${L('سجل','records')}</button></div>`;
    if (S.step === 5) return `<div class="card card-b mt" style="text-align:center;padding:40px 20px"><div class="big" style="width:72px;height:72px;border-radius:20px;background:var(--ok-bg);color:var(--green);display:grid;place-items:center;margin:0 auto 12px">${ic('check').replace('<svg','<svg style="width:34px"')}</div><h2>${L('اكتمل الاستيراد','Import complete')}</h2><p class="muted">${S.result}</p><div class="row center mt"><a class="btn btn-primary" href="#/pilgrims">${L('عرض الحجاج','View pilgrims')}</a><button class="btn" id="again">${L('استيراد ملف آخر','Import another file')}</button></div></div>`;
  };
  el.innerHTML = head + stepBody();
  const go = n => { S.step = n; V.import(el); };
  $('#tpl').onclick = () => A.download('mcdc-pilgrims-template.csv', A.toCSV([['الاسم الكامل','Name_EN','Passport No','الهوية','Nationality','تاريخ الميلاد','Gender','الجوال','Nusuk ID'], ['محمد أحمد مثال','Mohammed Ahmed Example','S1234567','1000000000','Saudi Arabia','1970-05-20','M','0500000000','']]));
  const load = (name, rows) => { S.fileName = name; S.hdr = rows[0]; S.rows = rows.slice(1); S.map = autoMap(S.hdr); go(2); };
  if (S.step === 1) {
    $('#useSample').onclick = () => load('كشف_حجاج_الدفعة_الثانية.csv', sample());
    $('#impFile').onchange = e => { const f = e.target.files[0]; if (!f) return; if (f.size > 5 * 1024 * 1024) return toast(L('الملف أكبر من 5 ميغابايت','File exceeds 5 MB'), true);
      const rd = new FileReader(); rd.onload = () => { const rows = parseCSV(rd.result); if (rows.length < 2) return toast(L('الملف فارغ أو غير مقروء','Empty or unreadable file'), true); load(f.name, rows); }; rd.readAsText(f, 'utf-8'); };
    const dz = $('#dz'); ['dragover','dragenter'].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.style.borderColor = 'var(--gold)'; }));
    dz.addEventListener('drop', e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) { const dt = new DataTransfer(); dt.items.add(f); $('#impFile').files = dt.files; $('#impFile').dispatchEvent(new Event('change')); } });
  }
  $$('[data-map]').forEach(s => s.onchange = () => { S.map[s.dataset.map] = +s.value; });
  $$('[data-dup]').forEach(s => s.onchange = () => { S.dups[+s.dataset.dup].action = s.value; });
  const bk = $('#back'); if (bk) bk.onclick = () => go(S.step - 1);
  const nx = $('#next'); if (nx) nx.onclick = () => { if (S.step === 2) validate(); go(S.step + 1); };
  const ec = $('#errCsv'); if (ec) ec.onclick = () => A.download('import-errors.csv', A.toCSV([['line','name','passport','errors'], ...S.errs.map(x => [x.rec._line, x.rec.nameAr, x.rec.passport, x.e.join(' | ')])]));
  const cm = $('#commit'); if (cm) cm.onclick = () => {
    const campId = $('#impCamp').value, camp = campOf(campId); const cur = scope('pilgrims').filter(p => p.campaign === campId).length;
    const toAdd = [...S.ok, ...S.dups.filter(d => d.action === 'add').map(d => d.rec)];
    const room = camp.capacity - cur; const accepted = toAdd.slice(0, Math.max(0, room));
    let merged = 0;
    S.dups.filter(d => d.action === 'merge').forEach(d => { const m = getPilgrim(d.match.id); if (m) { if (!m.nusuk && d.rec.nusuk) m.nusuk = d.rec.nusuk; if (!m.mobile && d.rec.mobile) m.mobile = d.rec.mobile; merged++; } });
    accepted.forEach(rec => { const nat = A.DB.NATS.find(n => n[1].toLowerCase() === rec.nationality.toLowerCase() || n[0] === rec.nationality) || A.DB.NATS[0]; const id = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2,5); const num = 100 + A.DB.pilgrims.length + 1;
      A.DB.pilgrims.push({id, code:`MC-1448-${String(num).padStart(5,'0')}`, company:A.me().company, campaign:campId, nameAr:rec.nameAr, nameEn:rec.nameEn || rec.nameAr, gender: /^f/i.test(rec.gender) || rec.gender === 'أنثى' ? 'f' : 'm', nat, natAr:nat[0], natEn:nat[1], dob:rec.dob, age:2026 - +rec.dob.slice(0,4), passport:rec.passport.toUpperCase(), nid:rec.nid || '—', mobile:rec.mobile || '', city:['—','—'], emergency:{name:'', rel:['—','—'], mobile:''}, nusuk:rec.nusuk || null, pkg:'eco', total:14500, paid:0, payMethod:'—', status:'incomplete', docs:A.DB.DOC_TYPES.map(d => ({type:d.id, status:'missing', expiry:null, uploaded:null, by:null})), group:null, room:null, bus:null, seat:null, mahram:null, created:A.now().slice(0,10), regBy:L('استيراد Excel','Excel import'), card:{token:crypto.getRandomValues(new Uint32Array(3)).join('').slice(0,16), status:'active', version:1}}); });
    const skippedCap = toAdd.length - accepted.length;
    S.result = `${accepted.length} ${L('أضيف','added')} · ${merged} ${L('دُمج','merged')} · ${S.dups.filter(d => d.action === 'skip').length} ${L('مكرر تم تجاهله','duplicates skipped')} · ${S.errs.length} ${L('خطأ','errors')}${skippedCap ? ` · ${skippedCap} ${L('تجاوز السعة','over capacity')}` : ''}`;
    A.DB.syncLog.unshift({op:L('استيراد كشف حجاج','Pilgrim import'), src:S.fileName, n:S.rows.length, res:S.result, resT:S.errs.length || skippedCap ? 'warn' : 'ok', t:A.now().slice(0,16)});
    A.DB.notifications.unshift({id:'n' + Date.now(), company:A.me().company, type:'ok', icon:'check', title:L(`اكتمل استيراد ${S.rows.length} سجل`, `Imported ${S.rows.length} rows`), sub:S.result, time:L('الآن','now')});
    log('import.commit', S.fileName + ' · ' + accepted.length); A.saveDB(); go(5); };
  const ag = $('#again'); if (ag) ag.onclick = () => { A.__imp = {step:1}; V.import(el); };
};

/* ============ DOCUMENTS ============ */
V.documents = function(el){
  const P = scope('pilgrims'); const all = []; P.forEach(p => p.docs.forEach((d, i) => all.push({p, d, i})));
  const F = A.__docF || (A.__docF = {type:'', st:''});
  const cnt = s => all.filter(x => x.d.status === s).length;
  el.innerHTML = pageHead(t('documents'), `${t('s_campaign')} / ${t('documents')}`, `<button class="btn" id="dExp">${ic('download')} ${L('تقرير الناقص','Missing report')}</button>`) +
  `<div class="kpis" style="--k:4">${kpi(L('إجمالي المستندات','Total documents'), fmt(all.length), `${fmt(P.length)} ${L('حاج','pilgrims')}`, 'muted', 'doc')}${kpi(L('سارية ومعتمدة','Valid'), fmt(cnt('valid')), pct(cnt('valid'), all.length) + '%', 'green', 'check')}${kpi(L('بانتظار المراجعة','Pending review'), fmt(cnt('review')), L('تحتاج اعتماد','need approval'), 'amber', 'eye', 'gold')}${kpi(L('ناقصة أو تنتهي قريباً','Missing / expiring'), fmt(cnt('missing') + cnt('expiring')), L('تنبيه للمتابعة','follow up'), 'red', 'alert', 'gold')}</div>
  <div class="card mt"><div class="tabs">${[['', L('الكل','All')], ...A.DB.DOC_TYPES.map(d => [d.id, nm(d)])].map(([k, l]) => `<button data-dt="${k}" class="${F.type === k ? 'on' : ''}">${esc(l)}</button>`).join('')}</div>
   <div class="filters"><select class="select" id="dst"><option value="">${L('الحالة: الكل','Status: all')}</option>${Object.entries(DST).map(([k, v]) => `<option value="${k}" ${F.st === k ? 'selected' : ''}>${L(v[0], v[1])}</option>`).join('')}</select></div>
   <div class="table-wrap pad-m"><table class="t cards"><thead><tr><th>${L('الحاج','Pilgrim')}</th><th>${L('المستند','Document')}</th><th>${L('الانتهاء','Expiry')}</th><th>${L('رُفع بواسطة','Uploaded by')}</th><th>${L('الحالة','Status')}</th><th></th></tr></thead><tbody id="dBody"></tbody></table></div></div>`;
  const draw = () => { const rows = all.filter(x => (!F.type || x.d.type === F.type) && (!F.st || x.d.status === F.st)).sort((a, b) => ({missing:0, expiring:1, review:2, valid:3}[a.d.status] - {missing:0, expiring:1, review:2, valid:3}[b.d.status])).slice(0, 60);
    $('#dBody').innerHTML = rows.map(({p, d, i}) => { const s = DST[d.status]; return `<tr><td class="pcell"><div class="person">${av(nm(p), p.gender)}<div><b>${esc(nm(p))}</b><small>${esc(p.code)}</small></div></div></td><td data-l="${L('المستند','Document')}">${esc(nm(A.DB.DOC_TYPES.find(x => x.id === d.type)))}</td><td data-l="${L('الانتهاء','Expiry')}" class="num">${d.expiry || '—'}</td><td data-l="${L('رُفع بواسطة','By')}" class="small">${esc(d.by || '—')}</td><td data-l="${L('الحالة','Status')}">${badge(L(s[0], s[1]), s[2])}</td><td class="nolabel"><a class="btn btn-sm" href="#/pilgrim/${p.id}/docs">${t('view')}</a></td></tr>`; }).join('') + `<tr><td colspan="6" class="xs muted" style="text-align:center">${L('يعرض أول 60 نتيجة','Showing first 60')}</td></tr>`; };
  $$('[data-dt]').forEach(b => b.onclick = () => { F.type = b.dataset.dt; V.documents(el); });
  $('#dst').onchange = e => { F.st = e.target.value; draw(); };
  $('#dExp').onclick = () => { const rows = all.filter(x => x.d.status !== 'valid'); A.download('missing-documents.csv', A.toCSV([['code','name','document','status','expiry'], ...rows.map(({p, d}) => [p.code, p.nameAr, d.type, d.status, d.expiry || ''])])); log('documents.export', rows.length + ''); };
  draw();
};
})();
