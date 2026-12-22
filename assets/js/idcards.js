/* MCDC حج — ID cards: pilgrim card + staff cards (one colour and mark per job), verification and printing.
   QR codes carry only a revocable verification link: no personal or medical data. */
(function(){
'use strict';
const A = window.APP, V = A.views;
const {t, L, nm, esc, fmt, $, $$, ic, kpi, badge, modal, toast, pageHead, log, can, scope, getPilgrim} = A;
const {campOf, userOf, roomOf, hotelOf, busOf, groupOf} = A.h;

/* ---------- one colour, one mark, one set of access zones per job ---------- */
const ZONES = [[1, 'الإدارة', 'Admin', 'building'], [2, 'السكن', 'Housing', 'bed'], [3, 'المخيمات', 'Camps', 'flag'], [4, 'النقل', 'Transport', 'bus'], [5, 'العيادة', 'Clinic', 'heart']];
const ROLE_CARD = {
  pilgrim:          {c:'#1F6F5C', mark:'ح', en:'PILGRIM',      ic:'user',     z:[]},
  company_admin:    {c:'#0F2E33', mark:'ش', en:'MANAGEMENT',   ic:'shield',   z:[1,2,3,4,5], gold:true},
  campaign_manager: {c:'#7A2E45', mark:'ق', en:'CAMPAIGN LEAD',ic:'flag',     z:[1,2,3,4,5]},
  admin_supervisor: {c:'#1F6F5C', mark:'م', en:'SUPERVISOR',   ic:'users',    z:[2,3,4]},
  registrar:        {c:'#0E7C86', mark:'ت', en:'REGISTRATION', ic:'doc',      z:[1]},
  housing:          {c:'#2B6CB0', mark:'س', en:'HOUSING',      ic:'bed',      z:[1,2,3]},
  transport:        {c:'#C2681B', mark:'ن', en:'TRANSPORT',    ic:'bus',      z:[1,4]},
  tafweej:          {c:'#6B46C1', mark:'ف', en:'TAFWEEJ',      ic:'checks',   z:[3,4]},
  doctor:           {c:'#C0392B', mark:'ط', en:'MEDICAL',      ic:'heart',    z:[2,3,5], cross:true},
  nurse:            {c:'#D6456F', mark:'ض', en:'NURSING',      ic:'heart',    z:[2,3,5], cross:true},
  medical_records:  {c:'#9B2C2C', mark:'ص', en:'MED. RECORDS', ic:'lock',     z:[1,5], cross:true},
  driver:           {c:'#B7791F', mark:'ق', en:'DRIVER',       ic:'bus',      z:[4]},
  reports:          {c:'#4A5568', mark:'ر', en:'REPORTS',      ic:'chart',    z:[1]},
  super_admin:      {c:'#0C1A1E', mark:'ن', en:'PLATFORM',     ic:'gear',     z:[1], gold:true}
};
ROLE_CARD.driver.mark = 'د';
const MARK_EN = {pilgrim:'P', company_admin:'M', campaign_manager:'C', admin_supervisor:'S', registrar:'R', housing:'H', transport:'T', tafweej:'F', doctor:'MD', nurse:'N', medical_records:'MR', driver:'D', reports:'RP', super_admin:'PA'};
const mk = (c, role) => A.lang === 'en' ? (MARK_EN[role] || c.en[0]) : c.mark;
const rc = role => ROLE_CARD[role] || ROLE_CARD.reports;
const roleName = role => { const r = A.DB.roles[role]; return r ? nm(r) : role; };
const VALID = () => L('20 ذو الحجة 1448', '20 Dhul-Hijjah 1448');

/* deterministic, non-guessable-looking token per staff member (demo; production issues a random server token) */
function staffToken(id) { let h = 2166136261; const s = 'mcdc-staff|' + id; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } let h2 = h ^ 0x9e3779b9; h2 = Math.imul(h2, 2246822507) >>> 0; return 'S' + h.toString(36) + h2.toString(36); }
const staffCode = s => (s.role === 'driver' ? 'MC-DR-' : 'MC-ST-') + String(s.id).replace(/\D/g, '').padStart(4, '0');

/* every staff member of the signed-in company: system users + drivers who have no account */
function staffList() {
  const me = A.me(); if (!me || !me.company) return [];
  const users = A.DB.users.filter(u => u.company === me.company && !['pilgrim', 'family'].includes(u.role))
    .map(u => ({id:u.id, src:'user', role:u.role, ar:u.ar, en:u.en, title:u.title ? L(u.title, u.titleEn || u.title) : roleName(u.role), company:u.company}));
  const names = new Set(users.map(u => u.ar));
  const drivers = (A.DB.drivers || []).filter(d => d.company === me.company && !names.has(d.ar)).map(d => { const b = (A.DB.buses || []).find(x => x.driver === d.id);
    return {id:d.id, src:'driver', role:'driver', ar:d.ar, en:d.en, title:L('سائق حافلة', 'Bus driver') + (b ? ' ' + b.no : ''), company:d.company, license:d.license}; });
  return users.concat(drivers);
}
const staffById = id => staffList().find(s => s.id === id) || (() => { const u = userOf(id); return u && {id:u.id, src:'user', role:u.role, ar:u.ar, en:u.en, title:u.title ? L(u.title, u.titleEn || u.title) : roleName(u.role), company:u.company}; })();

/* ---------- card faces ---------- */
const head = (sub) => `<div class="idc-head pattern"><div class="idc-brand"><span class="idc-mark">${A.LOGO_SVG}</span><span><b>MCDC <em>${L('حج','Hajj')}</em></b><small>${esc(sub)}</small></span></div><span class="idc-holo" aria-hidden="true"></span></div>`;
const ribbon = (cfg, ar, en) => `<div class="idc-ribbon"><span class="idc-ric">${ic(cfg.ic)}</span><span class="idc-rt"><b>${esc(ar)}</b><small>${esc(en)}</small></span><span class="idc-letter" title="${esc(ar)}">${cfg.mark}</span></div>`;
const photo = (name, f) => `<div class="idc-photo ${f ? 'f' : ''}"><span>${esc(A.initials(name))}</span></div>`;
const style = cfg => `--rc:${cfg.c};--rc-soft:color-mix(in srgb,${cfg.c} 12%,#fff)`;

function pilgrimFront(p) {
  const r = roomOf(p.room), b = busOf(p.bus), g = groupOf(p.group), sup = g && userOf(g.supervisor), camp = campOf(p.campaign), cfg = rc('pilgrim');
  const pk = (A.DB.PACKAGES || []).find(x => x.id === p.pkg);
  const mask = v => v ? '•••• ' + String(v).slice(-4) : '—';
  const fields = [
    [L('الجنسية','Nationality'), A.lang === 'en' ? p.natEn : p.natAr],
    [L('رقم الجواز','Passport'), mask(p.passport), 'ltr'],
    [L('العمر','Age'), p.age ? `${p.age} ${L('سنة','yrs')}` : '—'],
    [L('القسم','Section'), p.gender === 'f' ? L('نساء','Women') : L('رجال','Men')],
    [L('الباقة','Package'), pk ? nm(pk) : '—'],
    [L('المدينة','City'), p.city ? L(p.city[0], p.city[1]) : '—']
  ];
  return `<div class="idc idc-front idc-pilgrim${p.card.status !== 'active' ? ' void' : ''}" style="${style(cfg)}">
    ${head(`${nm(camp)} · ${L(camp.season || 'حج 1448', camp.seasonEn || 'Hajj 1448')}`)}
    ${ribbon(cfg, L('حاج', 'Pilgrim'), 'PILGRIM · ' + L('حج 1448', 'HAJJ 1448'))}
    <div class="idc-body pv">
      <div class="idc-id">${photo(nm(p), p.gender === 'f')}
        <div class="idc-idt"><h4>${esc(p.nameAr)}</h4><div class="idc-en">${esc(p.nameEn.toUpperCase())}</div>
          <div class="idc-code"><small>${L('رقم الحاج','Pilgrim no.')}</small><b class="ltr">${esc(p.code)}</b></div></div></div>
      <div class="idc-fields">${fields.map(([k, v, c]) => `<div><small>${k}</small><b>${c ? `<bdi class="ltr">${esc(v || '—')}</bdi>` : esc(v || '—')}</b></div>`).join('')}</div>
      ${p.emergency ? `<div class="idc-emg"><span class="idc-emg-ic">${ic('phone')}</span><div><small>${L('للطوارئ يُتصل بـ','Emergency contact')}</small><b>${esc(p.emergency.name)} <span>(${esc(L(p.emergency.rel[0], p.emergency.rel[1]))})</span></b></div><bdi class="ltr">${esc(String(p.emergency.mobile).slice(0, 4))} ••• ${esc(String(p.emergency.mobile).slice(-3))}</bdi></div>` : ''}
      <div class="idc-stats s4"><div class="hl"><small>${L('الفوج','Group')}</small><b>${g ? g.no : '—'}</b></div><div><small>${L('الحافلة','Bus')}</small><b>${b ? b.no : '—'}</b>${p.seat ? `<em>${L('مقعد','seat')} ${p.seat}</em>` : ''}</div><div><small>${L('الغرفة','Room')}</small><b>${r ? r.no : '—'}</b></div><div><small>${L('مخيم منى','Mina')}</small><b>48</b></div></div>
    </div>
    <div class="idc-foot gold two"><div><small>${L('مشرف الفوج','Group supervisor')}</small><b>${esc(sup ? nm(sup) : '—')}</b></div><div><small>${L('نقطة التجمع','Assembly point')}</small><b>${esc(g && g.point ? (A.lang === 'en' ? L(g.point, 'North tower gate') : g.point) : '—')}${g && g.time ? ` · <bdi class="ltr">${esc(g.time)}</bdi>` : ''}</b></div></div>
    ${p.card.status !== 'active' ? `<div class="idc-void">${L('ملغاة','REVOKED')}</div>` : ''}</div>`;
}
function pilgrimBack(p) {
  const r = roomOf(p.room), h = r && hotelOf(r.hotel), cfg = rc('pilgrim');
  return `<div class="idc idc-back" style="${style(cfg)}">
    <div class="idc-bhead"><span class="idc-mark sm">${A.LOGO_SVG}</span><b>${L('بطاقة الحاج','Pilgrim card')}</b><span class="idc-chipc" aria-hidden="true"></span></div>
    <div class="idc-qr">${p.card.status === 'active' ? A.qrSvg(A.verifyURL(p.card.token), 4) : `<div class="idc-qr-void">${L('ملغاة','REVOKED')}</div>`}</div>
    <div class="idc-scan">${ic('qr')} ${L('امسح الرمز للتحقق من البطاقة','Scan to verify this card')}</div>
    <div class="idc-rows">${[[L('في حال الضياع','If lost'), L('اتصل بمشرف الفوج فوراً','Call the group supervisor')], [L('مشرف الفوج','Supervisor'), '0555 ••• 214'], [L('السكن في مكة','Makkah housing'), r ? `${nm(h)} · ${r.no}` : '—'], [L('المخيم في منى','Mina camp'), L('مربع 48 · المدخل 3','Block 48 · Gate 3')]].map(([k, v]) => `<div><span>${k}</span><b><bdi>${esc(v)}</bdi></b></div>`).join('')}</div>
    <div class="idc-valid"><span>${L('صالحة حتى','Valid until')}</span><b>${VALID()}</b><span class="ltr">v${p.card.version || 1}</span></div>
    <div class="idc-sos">${[[L('الهلال الأحمر','Red Crescent'), '997'], [L('الدفاع المدني','Civil Defense'), '998'], [L('الشرطة','Police'), '999'], [L('الطوارئ الموحد','Unified'), '911']].map(([k, v]) => `<div><b>${v}</b><small>${k}</small></div>`).join('')}</div>
    <div class="idc-note">${ic('lock')} ${L('لا تحمل البطاقة أي بيانات طبية','This card carries no medical data')}</div>
    <div class="idc-bfoot"><span>${L('الرقم الموحد','Hotline')} <b class="ltr">920 000 448</b></span><span class="idc-bar" aria-hidden="true"></span></div></div>`;
}
function staffFront(s) {
  const cfg = rc(s.role), co = A.DB.companies.find(c => c.id === s.company), camp = A.DB.campaigns.find(c => c.company === s.company);
  return `<div class="idc idc-front idc-staff${cfg.gold ? ' gold-role' : ''}${cfg.cross ? ' med' : ''}" style="${style(cfg)}">
    ${head(co ? nm(co) : 'MCDC')}
    ${ribbon(cfg, roleName(s.role), (s.role === 'driver' ? 'DRIVER' : 'STAFF') + ' · ' + cfg.en)}
    <div class="idc-body">${photo(nm(s))}${cfg.cross ? `<span class="idc-cross" title="${L('طاقم طبي','Medical staff')}">+</span>` : ''}
      <h4>${esc(s.ar)}</h4><div class="idc-en">${esc((s.en || '').toUpperCase())}</div>
      <div class="idc-meta"><span>${esc(co ? nm(co) : '')}</span></div>
      <div class="idc-info"><div><small>${L('المسمى الوظيفي','Job title')}</small><b>${esc(s.title)}</b></div><div><small>${L('الرقم الوظيفي','Staff no.')}</small><b class="ltr">${staffCode(s)}</b></div></div>
      <div class="idc-zones" title="${L('مناطق الدخول المصرّح بها','Authorised access zones')}">${ZONES.map(([n, ar, en, i]) => `<div class="${cfg.z.includes(n) ? 'on' : ''}"><b>${n}</b>${ic(i)}<small>${L(ar, en)}</small></div>`).join('')}</div>
    </div>
    <div class="idc-foot"><small>${camp ? esc(nm(camp)) : L('الحملة','Campaign')}</small><b>${L('صالحة حتى','Valid until')} ${VALID()}</b></div></div>`;
}
function staffBack(s) {
  const cfg = rc(s.role), co = A.DB.companies.find(c => c.id === s.company);
  return `<div class="idc idc-back" style="${style(cfg)}">
    <div class="idc-bhead"><span class="idc-mark sm">${A.LOGO_SVG}</span><b>${L('بطاقة موظف','Staff ID')}</b><span class="idc-chipc" aria-hidden="true"></span></div>
    <div class="idc-qr">${A.qrSvg(A.verifyURL(staffToken(s.id)), 4)}</div>
    <div class="idc-scan">${ic('qr')} ${L('امسح للتحقق من هوية الموظف وصلاحياته','Scan to verify identity & access')}</div>
    <div class="idc-rows">${[[L('الجهة','Company'), co ? nm(co) : '—'], [L('الوظيفة','Job'), roleName(s.role)], [L('مناطق الدخول','Access zones'), cfg.z.length ? cfg.z.join(' · ') : '—'], [L('في حال العثور عليها','If found'), L('سلّمها لمكتب الحملة','Return to campaign office')]].map(([k, v]) => `<div><span>${k}</span><b><bdi>${esc(String(v))}</bdi></b></div>`).join('')}</div>
    <div class="idc-valid"><span>${L('صالحة حتى','Valid until')}</span><b>${VALID()}</b><span class="ltr">${staffCode(s)}</span></div>
    <div class="idc-note">${ic('shield')} ${L('البطاقة شخصية ولا يجوز إعارتها · كل مسح يُسجَّل','Personal card, not transferable · every scan is logged')}</div>
    <div class="idc-bfoot"><span>${L('الرقم الموحد','Hotline')} <b class="ltr">920 000 448</b></span><span class="idc-bar" aria-hidden="true"></span></div></div>`;
}
const pair = (f, b) => `<div class="idc-pair">${f}${b}</div>`;
const flip = (f, b) => `<div class="idc-flip" role="button" tabindex="0" aria-label="${L('اقلب البطاقة','Flip card')}"><div class="idc-flip-in">${f}${b}</div></div>`;
document.addEventListener('click', e => { const f = e.target.closest('.idc-flip'); if (f && !e.target.closest('a,button')) f.classList.toggle('flipped'); });
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('idc-flip')) { e.preventDefault(); e.target.classList.toggle('flipped'); } });

/* ---------- printing (opens a print sheet; cards keep their colours) ---------- */
function printSheet(htmlList, title) {
  const w = window.open('', '_blank'); if (!w) return toast(L('اسمح بالنوافذ المنبثقة للطباعة','Allow pop-ups to print'), true);
  w.document.write(`<!doctype html><html dir="${A.lang === 'ar' ? 'rtl' : 'ltr'}" data-theme="light"><head><meta charset="utf-8"><title>${esc(title)}</title><link rel="stylesheet" href="${location.href.split('#')[0].replace(/[^/]*$/, '')}assets/css/app.css"><style>body{background:#fff;padding:8mm}.idc-pair{page-break-inside:avoid;margin:0 0 8mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}</style></head><body>${htmlList.join('')}</body></html>`);
  w.document.close(); setTimeout(() => { try { w.focus(); w.print(); } catch (e) {} }, 800);
}

/* ---------- modals ---------- */
V.cardModal = function(p) {
  modal(L('بطاقة الحاج','Pilgrim card') + ' — ' + esc(nm(p)), `<div class="idc-stage">${pair(pilgrimFront(p), pilgrimBack(p))}</div><div class="xs muted mt" style="text-align:center">${L('رابط التحقق (يمكن فتحه من جوال آخر بمسح الرمز)','Verification link (scan from another phone)')}: <a class="ltr" href="#/verify/${p.card.token}" target="_blank">…/verify/${p.card.token.slice(0,6)}…</a> · v${p.card.version || 1}</div>`,
    `${can('qr.manage') ? `<button class="btn" id="revoke">${p.card.status === 'active' ? ic('x') + ' ' + L('إلغاء البطاقة (فاقد)','Revoke (lost)') : ic('refresh') + ' ' + L('إصدار بطاقة بديلة','Issue replacement')}</button>` : ''}<button class="btn btn-primary" id="printOne">${ic('print')} ${L('طباعة','Print')}</button>`, {wide:true});
  $('#printOne').onclick = () => { log('cards.print', p.code); printSheet([pair(pilgrimFront(p), pilgrimBack(p))], p.code); };
  const rv = $('#revoke'); if (rv) rv.onclick = async () => {
    if (p.card.status === 'active') {
      if (!await A.confirmDlg({type:'danger', title:L('إلغاء بطاقة الحاج؟','Revoke pilgrim card?'), msg:L(`سيتوقف رمز QR الحالي لبطاقة ${p.nameAr} فوراً، وأي مسح له سيظهر «بطاقة ملغاة». يمكنك إصدار بطاقة بديلة لاحقاً.`, `The current QR code for ${p.nameEn} stops working immediately. You can issue a replacement later.`), ok:L('إلغاء البطاقة','Revoke card'), cancel:L('تراجع','Keep')})) return;
      p.card.status = 'revoked'; log('card.revoke', p.code); toast(L('أُلغيت البطاقة — الرمز القديم لم يعد صالحاً','Card revoked — old code is now invalid'), false, 'warn');
    } else { p.card = {token: crypto.getRandomValues(new Uint32Array(3)).join('').slice(0,16), status:'active', version:(p.card.version || 1) + 1}; log('card.issue', p.code); toast(L('صدرت بطاقة بديلة برمز جديد','Replacement issued with a new code')); }
    A.saveDB(); V.cardModal(p);
  };
};
V.staffCardModal = function(s) {
  if (!s) return;
  const cfg = rc(s.role);
  modal(`<span class="idc-dot" style="background:${cfg.c}"></span> ${L('بطاقة موظف','Staff card')} — ${esc(nm(s))}`, `<div class="idc-stage">${pair(staffFront(s), staffBack(s))}</div><div class="xs muted mt" style="text-align:center">${L('رابط التحقق','Verification link')}: <a class="ltr" href="#/verify/${staffToken(s.id)}" target="_blank">…/verify/${staffToken(s.id).slice(0,7)}…</a></div>`,
    `<button class="btn btn-primary" id="printStaff">${ic('print')} ${L('طباعة','Print')}</button>`, {wide:true});
  $('#printStaff').onclick = () => { log('cards.print', staffCode(s)); printSheet([pair(staffFront(s), staffBack(s))], staffCode(s)); };
};

/* ---------- cards page: pilgrims | staff ---------- */
const views2Cards = V.cards;
V.cards = function(el) {
  const S = A.__cardTab || (A.__cardTab = {tab:'pilgrims', role:'', q:''});
  if (S.tab === 'pilgrims') {
    views2Cards(el);
    const ph = $('.page-head', el); if (ph) ph.insertAdjacentHTML('afterend', tabs());
    $$('[data-ctab]', el).forEach(b => b.onclick = () => { S.tab = b.dataset.ctab; V.cards(el); });
    $$('[data-card]', el).forEach(c => c.onclick = () => V.cardModal(getPilgrim(c.dataset.card)));
    const pa = $('#printAll'); if (pa) pa.onclick = () => { const ids = $$('[data-card]', el).map(c => c.dataset.card); log('cards.print', ids.length + ''); printSheet(ids.map(id => getPilgrim(id)).filter(Boolean).map(p => pair(pilgrimFront(p), pilgrimBack(p))), 'MCDC pilgrim cards'); };
    return;
  }
  const all = staffList(), roles = [...new Set(all.map(s => s.role))].sort((a, b) => Object.keys(ROLE_CARD).indexOf(a) - Object.keys(ROLE_CARD).indexOf(b));
  const q = S.q.trim().toLowerCase();
  const list = all.filter(s => (!S.role || s.role === S.role) && (!q || (s.ar + ' ' + s.en + ' ' + staffCode(s) + ' ' + s.title).toLowerCase().includes(q)));
  el.innerHTML = pageHead(L('بطاقات الموظفين','Staff cards'), `${t('s_field')} / ${t('cards')}`, `<button class="btn btn-primary" id="printStaffAll">${ic('print')} ${L('طباعة المعروض','Print shown')} (${list.length > 60 ? 60 : list.length})</button>`) + tabs() +
    `<div class="kpis" style="--k:4">${kpi(L('بطاقات الموظفين','Staff cards'), fmt(all.length), L('موظفون وسائقون','staff & drivers'), 'green', 'card')}${kpi(L('الطاقم الطبي','Medical staff'), all.filter(s => rc(s.role).cross).length, L('علامة + حمراء','red + mark'), 'red', 'heart', 'gold')}${kpi(L('المشرفون','Supervisors'), all.filter(s => s.role === 'admin_supervisor').length, L('دخول السكن والمخيمات والنقل','housing · camps · transport'), 'green', 'users')}${kpi(L('السائقون','Drivers'), all.filter(s => s.role === 'driver').length, L('منطقة النقل فقط','transport zone only'), 'amber', 'bus', 'gold')}</div>
    <div class="card mt card-b"><div class="row wrap" style="gap:8px;justify-content:space-between"><div class="row wrap idc-legend" style="gap:6px"><button class="chip ${!S.role ? 'on' : ''}" data-role="">${L('الكل','All')} <b>${all.length}</b></button>${roles.map(r => `<button class="chip ${S.role === r ? 'on' : ''}" data-role="${r}"><i style="background:${rc(r).c}"></i><span class="idc-lm${rc(r).gold ? ' is-gold' : ''}" style="background:${rc(r).c}">${mk(rc(r), r)}</span>${esc(roleName(r))} <b>${all.filter(s => s.role === r).length}</b></button>`).join('')}</div>
      <input class="input" id="sq" style="max-width:260px" placeholder="${L('بحث بالاسم أو الرقم الوظيفي','Search name or staff no.')}" value="${esc(S.q)}"></div>
      <div class="xs muted mt">${L('كل وظيفة لها لون وحرف مميز على البطاقة، ومربعات مناطق الدخول (1 الإدارة · 2 السكن · 3 المخيمات · 4 النقل · 5 العيادة) تُلوَّن حسب الصلاحية.','Each job has its own colour and letter mark; access-zone squares (1 Admin · 2 Housing · 3 Camps · 4 Transport · 5 Clinic) light up by permission.')}</div></div>
    <div class="idc-grid mt">${list.slice(0, 120).map(s => { const c = rc(s.role); return `<button class="idc-mini${c.gold ? ' is-gold' : ''}" data-staff="${s.id}" style="--rc:${c.c}"><span class="idc-mini-band"></span><span class="av" style="background:${c.c}">${esc(A.initials(nm(s)))}</span><span class="idc-mini-t"><b>${esc(nm(s))}</b><small>${esc(s.title)}</small><span class="idc-mini-r"><span class="idc-lm${c.gold ? ' is-gold' : ''}" style="background:${c.c}">${mk(c, s.role)}</span>${esc(roleName(s.role))} · <bdi class="ltr">${staffCode(s)}</bdi></span></span>${c.cross ? '<span class="idc-mini-x">+</span>' : ''}</button>`; }).join('')}</div>
    ${list.length > 120 ? `<div class="xs muted mt" style="text-align:center">${L(`يُعرض أول 120 من ${list.length} — استخدم البحث أو التصفية`, `Showing 120 of ${list.length} — use search or filters`)}</div>` : ''}${!list.length ? `<div class="card empty mt">${L('لا نتائج','No results')}</div>` : ''}`;
  $$('[data-ctab]', el).forEach(b => b.onclick = () => { S.tab = b.dataset.ctab; V.cards(el); });
  $$('[data-role]', el).forEach(b => b.onclick = () => { S.role = b.dataset.role; V.cards(el); });
  let tm; $('#sq').oninput = e => { clearTimeout(tm); tm = setTimeout(() => { S.q = e.target.value; V.cards(el); const i = $('#sq'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 250); };
  $$('[data-staff]', el).forEach(b => b.onclick = () => V.staffCardModal(list.find(s => s.id === b.dataset.staff)));
  $('#printStaffAll').onclick = () => { log('cards.print', list.length + ' staff'); printSheet(list.slice(0, 60).map(s => pair(staffFront(s), staffBack(s))), 'MCDC staff cards'); };
  function tabs() { return `<div class="seg mb idc-tabs"><button class="${S.tab === 'pilgrims' ? 'on' : ''}" data-ctab="pilgrims">${ic('users')} ${L('بطاقات الحجاج','Pilgrim cards')}</button><button class="${S.tab === 'staff' ? 'on' : ''}" data-ctab="staff">${ic('card')} ${L('بطاقات الموظفين','Staff cards')} <span class="idc-new">${L('جديد','new')}</span></button></div>`; }
};

/* ---------- verification page: staff tokens start with "S" ---------- */
const verifyPilgrim = V.verify;
V.verify = function(token) {
  if (!String(token || '').startsWith('S')) return verifyPilgrim(token);
  const users = A.DB.users.map(u => ({id:u.id, role:u.role, ar:u.ar, en:u.en, title:u.title ? L(u.title, u.titleEn || u.title) : roleName(u.role), company:u.company}));
  const drv = (A.DB.drivers || []).map(d => ({id:d.id, role:'driver', ar:d.ar, en:d.en, title:L('سائق حافلة','Bus driver'), company:d.company}));
  const s = users.concat(drv).find(x => staffToken(x.id) === token && !['pilgrim','family'].includes(x.role));
  A.DB.audit.unshift({t:A.now(), company:s ? s.company : null, user:null, action:'staff.verify', target:s ? staffCode(s) : 'token:' + String(token).slice(0, 8), result:s ? 'ok' : 'denied', ip:'scan'}); A.saveDB();
  const cfg = s && rc(s.role), co = s && A.DB.companies.find(c => c.id === s.company);
  $('#app').innerHTML = `<div class="pattern" style="min-height:100vh;padding:24px 14px;display:flex;justify-content:center;align-items:flex-start">
   <div class="card" style="max-width:420px;width:100%;overflow:hidden">
    <div class="pattern" style="padding:18px;color:#fff"><div class="logo"><div class="logo-mark">${A.LOGO_SVG}</div><div><b>MCDC <em>${L('حج','Hajj')}</em></b><small>${L('التحقق من بطاقة موظف','Staff card verification')}</small></div></div></div>
    ${s ? `<div style="height:6px;background:${cfg.c}"></div><div class="card-b">
      <div class="row"><span class="av" style="background:${cfg.c};width:52px;height:52px">${esc(A.initials(nm(s)))}</span><div><b style="font-size:17px">${esc(nm(s))}</b><div class="small muted">${esc(s.title)} · <bdi class="ltr">${staffCode(s)}</bdi></div></div><span style="margin-inline-start:auto">${badge(L('موظف معتمد','Verified staff'),'b-ok')}</span></div>
      <div class="row mt" style="gap:8px"><span class="idc-lm lg${cfg.gold ? ' is-gold' : ''}" style="background:${cfg.c}">${mk(cfg, s.role)}</span><b>${esc(roleName(s.role))}</b><span class="muted small">· ${esc(co ? nm(co) : '')}</span></div>
      <div class="idc-zones mt" style="--rc:${cfg.c}">${ZONES.map(([n, ar, en, i]) => `<div class="${cfg.z.includes(n) ? 'on' : ''}"><b>${n}</b>${ic(i)}<small>${L(ar, en)}</small></div>`).join('')}</div>
      <div class="lock-banner mt">${ic('shield')}<span>${L('تظهر هنا هوية الموظف ومناطق دخوله فقط. سُجّلت عملية المسح.','Only identity and access zones are shown. This scan was logged.')}</span></div></div>`
    : `<div class="card-b" style="text-align:center;padding:36px 18px"><div class="dlg-ic" style="background:var(--red-bg);color:var(--red);margin:0 auto 12px;width:60px;height:60px;border-radius:50%;display:grid;place-items:center">${ic('x')}</div><b style="font-size:17px">${L('بطاقة غير صالحة','Invalid card')}</b><p class="muted small">${L('الرمز غير معروف أو أُلغي. سُجّلت المحاولة.','Unknown or revoked code. The attempt was logged.')}</p></div>`}
   </div></div>`;
};

A.idc = {ROLE_CARD, ZONES, staffList, staffById, staffToken, staffCode, pilgrimFront, pilgrimBack, staffFront, staffBack, pair, flip, printSheet, rc};
})();
