/* MCDC حج — core: i18n, store, auth, RBAC, tenant scope, audit, router, layout */
(function(){
'use strict';
const STORE_KEY = 'mcdc_demo_db_v3', SESSION_KEY = 'mcdc_demo_session', LANG_KEY = 'mcdc_lang', RL_KEY = 'mcdc_rl';
const SESSION_TTL_MIN = 30;

/* ---------- i18n ---------- */
const I = {
 ar:{brand:'MCDC',brandSub:'مكة للإنشاء والتعمير',appName:'منصة إدارة حملات الحج والعمرة',
  login_title:'أهلاً بعودتك',login_sub:'سجّل دخولك لإدارة حملتك',email:'البريد الإلكتروني',password:'كلمة المرور',remember:'تذكرني على هذا الجهاز',signin:'تسجيل الدخول',
  demo_acc:'حسابات تجريبية — اضغط للتعبئة',demo_pwd:'كلمة المرور لجميع الحسابات',bad_login:'بيانات الدخول غير صحيحة',locked:'تم إيقاف المحاولات مؤقتاً. حاول بعد',sec:'ثانية',
  hero1:'منصة واحدة تدير حملتك',hero2:'من التسجيل حتى العودة',hero3:'الحجاج · المستندات · السكن · النقل · التفويج · الرعاية الصحية',
  demo_ribbon:'نسخة عرض تجريبية — جميع البيانات اصطناعية ولا تمثل أشخاصاً حقيقيين',
  s_main:'الرئيسية',s_campaign:'الحملات والحجاج',s_field:'الميدان',s_care:'الرعاية',s_admin:'الإدارة والنظام',
  dashboard:'لوحة التحكم',executive:'الإدارة العليا',companies:'الشركات',campaigns:'الحملات',pilgrims:'الحجاج',import:'الاستيراد الذكي',documents:'المستندات',
  housing:'السكن',transport:'النقل',tafweej:'التفويج والحضور',cards:'بطاقات الحجاج',health:'الرعاية الصحية',tasks:'المهام والإشعارات',reports:'التقارير',
  users:'المستخدمون والصلاحيات',audit:'سجل التدقيق',integrations:'الربط مع الأنظمة',billing:'الاشتراك والفواتير',settings:'الإعدادات',
  search_ph:'ابحث بالاسم أو الجواز أو رقم الحاج…',season:'موسم حج 1448',current_campaign:'الحملة الحالية',logout:'تسجيل الخروج',
  more:'المزيد',home:'الرئيسية',denied:'لا تملك صلاحية الوصول',denied_sub:'تم تسجيل هذه المحاولة في سجل التدقيق. تواصل مع مدير الحملة إن كنت تحتاج هذه الصلاحية.',
  back:'رجوع',save:'حفظ',cancel:'إلغاء',close:'إغلاق',add:'إضافة',edit:'تعديل',export:'تصدير',all:'الكل',view:'عرض',
  st_draft:'مسودة',st_incomplete:'قيد الاستكمال',st_complete:'مكتمل',st_approved:'معتمد',st_suspended:'موقوف',
  male:'رجل',female:'امرأة',install:'تثبيت التطبيق',reset:'إعادة البيانات التجريبية',
  morning:'صباح الخير',evening:'مساء الخير',
  ai:'التنبؤ والتوصيات',contracts:'العقود الإلكترونية',payments:'المدفوعات والأقساط',live:'الخريطة المباشرة',meals:'الإعاشة',luggage:'الأمتعة',inventory:'المخزون والعهد',
  sos:'مركز الطوارئ',messages:'مركز الرسائل',tickets:'الطلبات والبلاغات',feedback:'رضا الحجاج',crm:'التسويق والعملاء',loyalty:'برنامج الولاء',budget:'الميزانية والأرباح',vendors:'الموردون',staff:'الموظفون الموسميون',
  supervisor:'تطبيق المشرف',apps:'التطبيقات والشاشات',s_ai:'الذكاء الاصطناعي',heat:'الإجهاد الحراري',ocr:'القراءة الذكية',season:'تقرير الموسم',voice:'الترجمة الصوتية',smart:'أدوات ذكية للميدان',offline:'العمل دون إنترنت',awareness:'البرنامج التوعوي',interpreter:'المترجم الفوري',pharmacy:'صرف الأدوية',devices:'تطبيق على كل جهاز',roles:'فريق العمل والصلاحيات',security:'الخصوصية والأمان',s_service:'خدمة الحاج',s_growth:'المالية والتسويق',s_apps:'التطبيقات',
  sh_dashboard:'الرئيسية',sh_pilgrims:'الحجاج',sh_health:'الصحة',sh_tafweej:'الحضور',sh_cards:'البطاقات',sh_housing:'السكن',sh_transport:'النقل',sh_tasks:'المهام',sh_companies:'الشركات',sh_audit:'السجل',sh_supervisor:'فوجي',sh_sos:'الطوارئ'},
 en:{brand:'MCDC',brandSub:'Makkah Construction & Development',appName:'Hajj & Umrah Campaign Management Platform',
  login_title:'Welcome back',login_sub:'Sign in to manage your campaign',email:'Email',password:'Password',remember:'Remember me on this device',signin:'Sign in',
  demo_acc:'Demo accounts — click to fill',demo_pwd:'Password for all accounts',bad_login:'Invalid credentials',locked:'Too many attempts. Try again in',sec:'s',
  hero1:'One platform for your campaign',hero2:'from registration to return',hero3:'Pilgrims · Documents · Housing · Transport · Grouping · Healthcare',
  demo_ribbon:'Demo version — all data is synthetic and does not represent real people',
  s_main:'Main',s_campaign:'Campaigns & pilgrims',s_field:'In the field',s_care:'Care',s_admin:'Administration',
  dashboard:'Dashboard',executive:'Executive',companies:'Companies',campaigns:'Campaigns',pilgrims:'Pilgrims',import:'Smart import',documents:'Documents',
  housing:'Housing',transport:'Transport',tafweej:'Grouping & attendance',cards:'Pilgrim cards',health:'Health care',tasks:'Tasks & notifications',reports:'Reports',
  users:'Users & permissions',audit:'Audit log',integrations:'Integrations',billing:'Subscription & billing',settings:'Settings',
  search_ph:'Search by name, passport or pilgrim no…',season:'Hajj season 1448',current_campaign:'Current campaign',logout:'Sign out',
  more:'More',home:'Home',denied:'Access denied',denied_sub:'This attempt has been recorded in the audit log. Contact your campaign manager if you need this permission.',
  back:'Back',save:'Save',cancel:'Cancel',close:'Close',add:'Add',edit:'Edit',export:'Export',all:'All',view:'View',
  st_draft:'Draft',st_incomplete:'Incomplete',st_complete:'Complete',st_approved:'Approved',st_suspended:'Suspended',
  male:'Male',female:'Female',install:'Install app',reset:'Reset demo data',
  morning:'Good morning',evening:'Good evening',
  ai:'Forecasts & recommendations',contracts:'E-contracts',payments:'Payments & installments',live:'Live map',meals:'Catering',luggage:'Luggage',inventory:'Inventory & custody',
  sos:'Emergency center',messages:'Message center',tickets:'Requests & tickets',feedback:'Pilgrim satisfaction',crm:'Marketing & CRM',loyalty:'Loyalty program',budget:'Budget & profit',vendors:'Vendors',staff:'Seasonal staff',
  supervisor:'Supervisor app',apps:'Apps & screens',s_ai:'Artificial intelligence',heat:'Heat stress',ocr:'Smart reading',season:'Season report',voice:'Voice translation',smart:'Smart field tools',offline:'Offline mode',awareness:'Awareness program',interpreter:'Live interpreter',pharmacy:'Medication dispensing',devices:'App on every device',roles:'Team & permissions',security:'Privacy & security',s_service:'Pilgrim services',s_growth:'Finance & marketing',s_apps:'Apps',
  sh_dashboard:'Home',sh_pilgrims:'Pilgrims',sh_health:'Health',sh_tafweej:'Attendance',sh_cards:'Cards',sh_housing:'Housing',sh_transport:'Transport',sh_tasks:'Tasks',sh_companies:'Companies',sh_audit:'Log',sh_supervisor:'My group',sh_sos:'SOS'}
};
let lang = localStorage.getItem(LANG_KEY) || 'ar';
const t = k => (I[lang] && I[lang][k]) || I.ar[k] || k;
const L = (ar, en) => lang === 'en' && en ? en : ar;    // inline bilingual helper
const nm = o => o ? (lang === 'en' ? (o.en || o.nameEn || o.ar || o.nameAr) : (o.ar || o.nameAr)) : '—';

/* ---------- helpers ---------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = n => Number(n || 0).toLocaleString(lang === 'en' ? 'en-US' : 'en-US');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const now = () => { const d = new Date(); const p = n => String(n).padStart(2,'0'); return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`; };
const initials = s => (s || '').replace(/^د\.\s*/,'').split(' ').filter(Boolean).slice(0,2).map(w => w[0]).join('\u200c');

/* ---------- icons (inline SVG, stroke) ---------- */
const P = {
  chev:'<path d="m15 18-6-6 6-6"/>',database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',cmd:'<path d="M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z"/>', eyeoff:'<path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7a9.6 9.6 0 0 0 4.4-1"/>', mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>', chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', building:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>', users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14.5c2 .6 3.2 2.5 3.6 5.5"/>',
 upload:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>', download:'<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>', doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
 bed:'<path d="M3 18V8M3 14h18v4M21 14v-2a3 3 0 00-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>', bus:'<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 21v-3M16 21v-3"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/>',
 check:'<path d="M4 12l5 5L20 6"/>', checks:'<path d="M2 12l5 5L18 6M12 17l1 1 9-11"/>', card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>', qr:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3M21 14v7h-4M17 21h0"/>',
 heart:'<path d="M12 20s-7-4.4-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.6-9 9-9 9z"/><path d="M7 12h3l1.5-2 2 4 1.5-2h2"/>', tasks:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 12l3 3 5-6"/>', report:'<path d="M5 3h14v18H5z"/><path d="M9 17v-4M12 17V9M15 17v-6"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', log:'<path d="M5 4h14v16H5z"/><path d="M9 8h6M9 12h6M9 16h3"/>', plug:'<path d="M9 7V3M15 7V3M7 7h10v4a5 5 0 01-10 0zM12 16v5"/>',
 wallet:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/>', gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', bell:'<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 20a2 2 0 004 0"/>', menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', alert:'<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.5"/>', lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>', globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>', msg:'<path d="M4 5h16v11H8l-4 4z"/>', camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', print:'<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><rect x="7" y="14" width="10" height="7"/>',
 filter:'<path d="M3 5h18l-7 8v6l-4 2v-8z"/>', eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', refresh:'<path d="M20 11a8 8 0 00-14-5L4 8M4 4v4h4M4 13a8 8 0 0014 5l2-2M20 20v-4h-4"/>', copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V4h12"/>',
 pin:'<path d="M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', star:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-3-5.5 3 1-6.2L3 9.6l6.2-.9z"/>', sos:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', logout:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>', user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>', send:'<path d="M3 11l18-8-8 18-2-8z"/>', key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>'
};
const ic = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n] || ''}</svg>`;
const LOGO_SVG = `<svg viewBox="0 0 64 64" fill="none"><path d="M14 54V30c0-11 8-19 18-23 10 4 18 12 18 23v24" stroke="#C8A45C" stroke-width="3.2"/><path d="M21 54V32c0-7 5-12 11-15 6 3 11 8 11 15v22" stroke="#C8A45C" stroke-width="2"/><path d="M32 4v4" stroke="#C8A45C" stroke-width="2.5"/><path d="M24 42l8-4 8 4v10l-8 3-8-3z" fill="#0C1A1E" stroke="#C8A45C" stroke-width="1.5"/><path d="M24 45l8 3 8-3" stroke="#C8A45C" stroke-width="2.2"/><path d="M10 55h44" stroke="#C8A45C" stroke-width="3"/></svg>`;

/* ---------- store (localStorage) ----------
   The full season (~2,800 pilgrims) is larger than localStorage allows, so the store keeps only what changed:
   the seeded data (window.DB0) is regenerated identically on every load, big arrays are split into chunks,
   and only chunks that differ from the seed are saved, LZW-compressed. Saving is debounced. */
let DB;
const CHUNK = 200, LZ_OFF = 32, LZ_MAX = 0xD7FF - LZ_OFF;
function lzc(s){ const d = new Map(); let next = 1, w = '', out = [], res = '';
  for (let i = 0; i < s.length; i++) { const c = s[i];
    if (!d.has(c)) { if (w) { out.push(d.get(w) + LZ_OFF); w = ''; } const k = c.charCodeAt(0); out.push(LZ_OFF, (k >> 8) + LZ_OFF, (k & 255) + LZ_OFF); if (next < LZ_MAX) d.set(c, next++); }
    else { const wc = w + c; if (d.has(wc)) w = wc; else { out.push(d.get(w) + LZ_OFF); if (next < LZ_MAX) d.set(wc, next++); w = c; } }
    if (out.length > 8000) { res += String.fromCharCode.apply(null, out); out = []; } }
  if (w) out.push(d.get(w) + LZ_OFF); return res + String.fromCharCode.apply(null, out); }
function lzd(z){ const d = [null]; let prev = null; const out = []; let i = 0;
  while (i < z.length) { const k = z.charCodeAt(i++) - LZ_OFF; let e;
    if (k === 0) { e = String.fromCharCode(((z.charCodeAt(i++) - LZ_OFF) << 8) | (z.charCodeAt(i++) - LZ_OFF)); if (d.length < LZ_MAX) d.push(e); out.push(e); prev = null; continue; }
    e = k < d.length ? d[k] : prev + prev[0]; if (prev !== null && d.length < LZ_MAX) d.push(prev + e[0]); out.push(e); prev = e; }
  return out.join(''); }
const partsOf = db => { const o = {}; Object.keys(db).forEach(k => { const v = db[k]; if (Array.isArray(v) && v.length > CHUNK) { for (let i = 0; i * CHUNK < v.length; i++) o[k + '#' + i] = v.slice(i * CHUNK, (i + 1) * CHUNK); } else o[k] = v; }); return o; };
let lastJson = {}, baseJson = null, stored = {}, saveTimer = null, warned = false;
const baseOf = key => { if (!baseJson) baseJson = {}; if (!(key in baseJson)) { const [k, is] = key.split('#'), i = is === undefined ? undefined : +is; const v = window.DB0[k]; baseJson[key] = v === undefined ? null : JSON.stringify(i === undefined ? v : (Array.isArray(v) ? v.slice(i * CHUNK, (i + 1) * CHUNK) : null)); } return baseJson[key]; };
function loadDB() {
  const D0 = window.DB0; stored = {}; lastJson = {};
  DB = JSON.parse(JSON.stringify(D0));
  try { const man = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
    if (man && man.data === D0.DATA_VER) {
      const arr = {};
      Object.keys(man.lens).forEach(k => { arr[k] = []; for (let i = 0; i < man.lens[k]; i++) { const key = k + '#' + i; const z = man.parts.includes(key) && localStorage.getItem(STORE_KEY + ':' + key);
        const chunk = z ? JSON.parse(lzd(z)) : (D0[k] || []).slice(i * CHUNK, (i + 1) * CHUNK); if (z) stored[key] = true; arr[k].push(...chunk); } DB[k] = arr[k]; });
      man.parts.filter(p => !p.includes('#') && !(p in man.lens)).forEach(k => { const z = localStorage.getItem(STORE_KEY + ':' + k); if (z) { DB[k] = JSON.parse(lzd(z)); stored[k] = true; } });
    } else if (man) clearStore();
  } catch (e) { console.warn('store unreadable — starting from the demo data', e); clearStore(); DB = JSON.parse(JSON.stringify(D0)); stored = {}; }
  // code-owned definitions always come from the current release
  DB.roles = D0.roles; DB.PERMS = D0.PERMS; DB.plans = D0.plans;
  D0.users.forEach(u => { if (!DB.users.find(x => x.id === u.id)) DB.users.push(u); });
  const P = partsOf(DB); Object.keys(P).forEach(k => { if (stored[k]) lastJson[k] = JSON.stringify(P[k]); });
  scopeCache = null; dataLoaded = true;
}
function clearStore() { Object.keys(localStorage).filter(k => k === STORE_KEY || k.startsWith(STORE_KEY + ':') || k.startsWith('mcdc_demo_db_v')).forEach(k => localStorage.removeItem(k)); }
function flushDB() {
  clearTimeout(saveTimer); saveTimer = null; if (!DB || !dataLoaded) return;
  const P = partsOf(DB), lens = {}, parts = [];
  Object.keys(DB).forEach(k => { if (Array.isArray(DB[k]) && DB[k].length > CHUNK) lens[k] = Math.ceil(DB[k].length / CHUNK); });
  try {
    Object.keys(P).forEach(key => { const json = JSON.stringify(P[key]);
      if (json === lastJson[key]) { if (stored[key]) parts.push(key); return; }
      lastJson[key] = json;
      if (json === baseOf(key)) { if (stored[key]) { localStorage.removeItem(STORE_KEY + ':' + key); delete stored[key]; } return; }   // same as the seeded data
      localStorage.setItem(STORE_KEY + ':' + key, lzc(json)); stored[key] = true; parts.push(key); });
    Object.keys(stored).forEach(k => { if (!(k in P)) { localStorage.removeItem(STORE_KEY + ':' + k); delete stored[k]; } });
    localStorage.setItem(STORE_KEY, JSON.stringify({v:3, data:window.DB0.DATA_VER, lens, parts}));
  } catch (e) { console.warn('store full', e); if (!warned) { warned = true; try { toast(L('مساحة التخزين في المتصفح ممتلئة — أعد البيانات التجريبية من الإعدادات','Browser storage is full — reset the demo data in Settings'), true); } catch (x) {} } }
}
function saveDB() { scopeCache = null; clearTimeout(saveTimer); saveTimer = setTimeout(flushDB, 350); }
addEventListener('pagehide', () => { if (saveTimer) flushDB(); });
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && saveTimer) flushDB(); });
function resetDB() { clearStore(); baseJson = null; loadDB(); }

/* ---------- demo-data lifecycle ----------
   Before sign-in only the system tables exist (accounts, companies, roles, packages), enough to sign in.
   The operational data (pilgrims, housing, transport, health…) is loaded at sign-in behind a progress screen
   and wiped from memory and from browser storage at sign-out or when the session expires. */
const CORE_KEYS = ['DATA_VER','companies','plans','roles','PERMS','users','DEMO_PASSWORD','campaigns','campaignFill','PACKAGES','DOC_TYPES','NATS','SHOWCASE_ID','integrations'];
let dataLoaded = false;
const clone = v => v === undefined ? v : JSON.parse(JSON.stringify(v));
function loadCore() {
  const D0 = window.DB0; DB = {}; CORE_KEYS.forEach(k => { DB[k] = clone(D0[k]); }); DB.audit = [];
  stored = {}; lastJson = {}; baseJson = null; scopeCache = null; dataLoaded = false;
}
function initData() { if (getSession()) loadDB(); else { clearStore(); loadCore(); } }
const LOAD_STEPS = [
  ['pilgrims', 'الحجاج والعائلات والعقود', 'Pilgrims, families & contracts', ['pilgrims','contracts','invoices','leads','feedback','comments'], d => [d.pilgrims.length, L('حاج','pilgrims')]],
  ['housing', 'السكن والفنادق والمخيمات', 'Housing, hotels & camps', ['hotels','rooms'], d => [d.rooms.length, L('غرفة','rooms')]],
  ['transport', 'النقل والتفويج والحشود', 'Transport, tafweej & crowds', ['drivers','buses','trips','groups','heat','crowdCounts','wristbands'], d => [d.buses.length, L('حافلة','buses')]],
  ['health', 'السجلات الصحية (مقيّدة بالدور)', 'Health records (role-restricted)', ['medical','doses','pharmacy'], d => [Object.keys(d.medical).length, L('سجل','records')]],
  ['meals', 'الإعاشة والأمتعة والمخزون', 'Meals, luggage & inventory', ['meals','mealSites','bags','inventory','custody'], d => [d.bags.length, L('حقيبة','bags')]],
  ['ops', 'المهام والبلاغات والرسائل', 'Tasks, incidents & messages', ['tasks','notifications','sosCalls','messages','tickets','aiRecs'], d => [d.tasks.length, L('مهمة','tasks')]],
  ['admin', 'الموظفون والمالية والأجهزة', 'Staff, finance & devices', ['staff','budget','vendors','devices','offlineDevices','lessons','backups','syncLog'], d => [d.staff.length, L('موظف','staff')]],
  ['audit', 'سجل التدقيق', 'Audit log', ['audit'], d => [d.audit.length, L('عملية','entries')]],
];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const frame = () => new Promise(r => requestAnimationFrame(() => r()));
function loaderEl(title, sub, steps, purge) {
  const el = document.createElement('div'); el.className = 'dload' + (purge ? ' purge' : ''); el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
  el.innerHTML = `<div class="dl-card">
    <div class="dl-head"><div class="dl-logo">${LOGO_SVG}<svg class="dl-ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><circle class="dl-arc" cx="50" cy="50" r="46" pathLength="100"/></svg></div>
      <div><span class="dl-tag">${ic(purge ? 'shield' : 'database')} ${purge ? L('حماية البيانات','Data protection') : L('بيانات تجريبية','Demo data')}</span><h2></h2><p></p></div></div>
    <div class="dl-prog"><div class="dl-bar"><i></i></div><b class="dl-pct num">0%</b></div>
    <ul class="dl-steps">${steps.map((s, i) => `<li data-i="${i}"><span class="dl-dot"></span><span class="dl-l">${L(s[1], s[2])}</span><span class="dl-c num"></span></li>`).join('')}</ul>
    <div class="dl-note">${ic('info')} <span></span></div></div>`;
  el.querySelector('h2').textContent = title; el.querySelector('.dl-note span').textContent = sub;
  document.body.appendChild(el); return el;
}
function setProg(el, f) { const p = Math.round(f * 100); el.querySelector('.dl-bar i').style.width = p + '%'; el.querySelector('.dl-pct').textContent = p + '%'; el.querySelector('.dl-arc').style.strokeDashoffset = 100 - p; }
async function loadData() {
  const D0 = window.DB0, fresh = !dataLoaded, steps = LOAD_STEPS.concat([['idx', 'بناء الفهارس وعزل بيانات الجهة', 'Indexes & tenant isolation', [], null]]);
  const el = loaderEl(L('جارٍ تحميل البيانات التجريبية…', 'Loading demo data…'), L('بيانات اصطناعية لأغراض العرض فقط — تُحذف تلقائياً من هذا الجهاز عند تسجيل الخروج.', 'Synthetic data for demonstration only, wiped from this device automatically at sign-out.'), steps);
  el.querySelector('p').textContent = me() ? L(`مرحباً ${nm(me()).split(' ')[0]} · نجهّز مساحة عملك`, `Welcome ${nm(me()).split(' ')[0]} · preparing your workspace`) : L('نجهّز بوابة العرض', 'Preparing the demo portal');
  await frame();
  if (fresh) { const pre = DB.audit || []; clearStore(); stored = {}; lastJson = {}; baseJson = null; DB.__pre = pre; }
  const known = new Set(CORE_KEYS.concat(...LOAD_STEPS.map(s => s[3])));
  const extra = Object.keys(D0).filter(k => !known.has(k));
  for (let i = 0; i < steps.length; i++) {
    const li = el.querySelector(`[data-i="${i}"]`); li.classList.add('on'); const t0 = performance.now();
    const [id, , , keys, count] = steps[i];
    if (fresh && keys.length) keys.concat(id === 'admin' ? extra : []).forEach(k => { DB[k] = clone(D0[k]); });
    if (id === 'audit' && fresh) { DB.audit = DB.__pre.concat(DB.audit); delete DB.__pre; }
    if (id === 'idx') { dataLoaded = true; scopeCache = null; if (me()) ['pilgrims','rooms','buses','groups','tasks','notifications'].forEach(c => scope(c)); }
    if (count) { const [n, u] = count(DB); li.querySelector('.dl-c').textContent = `${fmt(n)} ${u}`; }
    await sleep(Math.max(0, (fresh ? 230 : 120) - (performance.now() - t0)));
    li.classList.remove('on'); li.classList.add('done'); setProg(el, (i + 1) / steps.length);
  }
  if (fresh) { log('data.load', `${fmt(DB.pilgrims.length)} ${L('حاج','pilgrims')}`); flushDB(); }
  el.querySelector('h2').textContent = L('اكتمل التحميل', 'Ready'); el.classList.add('ok');
  await sleep(420); el.classList.add('out'); setTimeout(() => el.remove(), 380);
}
async function purgeData(showUI = true) {
  const steps = [['m', 'حذف البيانات من الذاكرة', 'Clearing data from memory'], ['s', 'مسح التخزين المحلي للمتصفح', 'Wiping browser storage'], ['k', 'إنهاء الجلسة ومفاتيح الوصول', 'Ending session & access keys']];
  let el = null;
  if (showUI) { el = loaderEl(L('جارٍ حذف بيانات الجلسة…', 'Wiping session data…'), L('لا يبقى أي من بيانات العرض على هذا الجهاز بعد الخروج.', 'No demo data stays on this device after sign-out.'), steps, true); el.querySelector('p').textContent = L('تسجيل خروج آمن', 'Secure sign-out'); await frame(); }
  for (let i = 0; i < steps.length; i++) {
    if (i === 0) { clearTimeout(saveTimer); saveTimer = null; loadCore(); APP.__hAck = null; APP.pilgrimFilter = {}; }
    if (i === 1) clearStore();
    if (i === 2) clearSession();
    if (el) { const li = el.querySelector(`[data-i="${i}"]`); li.classList.add('done'); setProg(el, (i + 1) / steps.length); await sleep(260); }
  }
  if (el) { el.querySelector('h2').textContent = L('تم حذف البيانات', 'Data wiped'); el.classList.add('ok'); await sleep(380); el.classList.add('out'); setTimeout(() => el.remove(), 380); }
}
async function signOut(o = {}) {
  if (!o.skipConfirm && !await confirmDlg({type:'info', title:L('تسجيل الخروج؟','Sign out?'), msg:L('ستنتهي جلستك وتُحذف البيانات التجريبية من هذا الجهاز.','Your session ends and the demo data is wiped from this device.'), ok:t('logout')})) return;
  log('auth.logout', '—'); flushDB(); await purgeData(true); location.hash = '#/login'; render();
}

/* ---------- auth & session ---------- */
let session = null;
let sessionExpired = false;
function getSession() {
  try { const s = JSON.parse(sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY) || 'null');
    if (!s) return null; if (Date.now() - s.last > SESSION_TTL_MIN * 60000) { clearSession(); sessionExpired = true; return null; } return s; } catch (e) { return null; }
}
function touchSession() { if (!session) return; session.last = Date.now(); (session.remember ? localStorage : sessionStorage).setItem(SESSION_KEY, JSON.stringify(session)); }
function clearSession() { sessionStorage.removeItem(SESSION_KEY); localStorage.removeItem(SESSION_KEY); session = null; }
function rateState() { try { return JSON.parse(localStorage.getItem(RL_KEY) || '{"n":0,"until":0}'); } catch (e) { return {n:0,until:0}; } }
function login(email, pwd, remember) {
  const rl = rateState();
  if (rl.until > Date.now()) return {ok:false, locked:true, wait:Math.ceil((rl.until - Date.now())/1000), msg:`${t('locked')} ${Math.ceil((rl.until - Date.now())/1000)} ${t('sec')}`};
  const u = DB.users.find(x => x.email.toLowerCase() === String(email).trim().toLowerCase());
  if (!u || pwd !== DB.DEMO_PASSWORD) {
    rl.n++; let lockedNow = false, left = 5 - rl.n; if (rl.n >= 5) { rl.until = Date.now() + 60000; rl.n = 0; lockedNow = true; left = 0; }
    localStorage.setItem(RL_KEY, JSON.stringify(rl));
    DB.audit.unshift({t:now(), company:u ? u.company : null, user:u ? u.id : null, action:'auth.login', target:String(email).slice(0,60), result:'denied', ip:'demo'}); saveDB();
    return {ok:false, msg:t('bad_login'), left, locked:lockedNow};
  }
  localStorage.setItem(RL_KEY, '{"n":0,"until":0}');
  // session id regenerated on every login (demo equivalent of session_regenerate_id)
  session = {sid: crypto.getRandomValues(new Uint32Array(4)).join('-'), uid:u.id, remember:!!remember, last:Date.now(), csrf: crypto.getRandomValues(new Uint32Array(2)).join('')};
  touchSession(); log('auth.login', '—'); return {ok:true};
}
const me = () => session && DB.users.find(u => u.id === session.uid);
const role = () => DB.roles[me().role];
const can = p => !!me() && role().perms.includes(p);
const isSuper = () => me() && me().role === 'super_admin';
const myCompany = () => DB.companies.find(c => c.id === me().company);

/* ---------- tenant isolation: every read goes through scope() ---------- */
let scopeCache = null;   // per-user memo, dropped on every save, login and render
function scope(coll) {
  const u = me(); if (!u) return [];
  if (!scopeCache || scopeCache.uid !== u.id) scopeCache = {uid:u.id, c:{}};
  if (scopeCache.c[coll]) return scopeCache.c[coll];
  const arr = DB[coll] || [];
  const r = u.role === 'super_admin' ? (coll === 'companies' || coll === 'audit' || coll === 'users' ? arr : []) : arr.filter(x => x.company === u.company);
  return scopeCache.c[coll] = r;
}
function getPilgrim(id) {   // cross-tenant ids resolve to undefined
  const P = scope('pilgrims'); if (!P.length) return undefined;
  if (!scopeCache.idx) { const m = new Map(); P.forEach(p => { m.set(p.id, p); m.set(p.code, p); }); scopeCache.idx = m; }
  return scopeCache.idx.get(id);
}
const medOf = id => can('health.view') && getPilgrim(id) ? DB.medical[id] : null;     // health is gated twice

function log(action, target, result = 'ok') {
  const u = me(); DB.audit.unshift({t:now(), company:u ? u.company : null, user:u ? u.id : null, action, target:String(target), result, ip:'demo'});
  if (DB.audit.length > 1600) DB.audit.length = 1600; saveDB();
}

/* ---------- UI helpers ---------- */
function toast(msg, bad, type) {
  const w = $('#toasts'); const k = type || (bad ? 'bad' : 'ok'); const d = document.createElement('div');
  d.className = 'toast t-' + k; d.innerHTML = `<span class="t-ic">${ic({ok:'check', bad:'alert', warn:'alert', info:'info'}[k] || 'check')}</span><span class="t-msg"></span>`;
  d.querySelector('.t-msg').textContent = msg; w.appendChild(d);
  setTimeout(() => { d.classList.add('out'); setTimeout(() => d.remove(), 260); }, bad ? 4200 : 3200);
}
/* popup dialogs: confirm / warning / success / info — resolve true (confirm) or false (cancel) */
function dialog(o = {}) {
  return new Promise(res => {
    const old = $('#dlg'); if (old) old.remove();
    const type = o.type || 'warn';
    const icon = {warn:'alert', danger:'alert', info:'info', success:'check', lock:'lock'}[type] || 'info';
    const bg = document.createElement('div'); bg.className = 'dlg-bg'; bg.id = 'dlg';
    bg.innerHTML = `<div class="dlg dlg-${type}" role="alertdialog" aria-modal="true"><div class="dlg-ic">${ic(icon)}</div><h3></h3><p></p>${o.html || ''}<div class="dlg-f">${o.cancel === false ? '' : `<button class="btn" data-r="0">${esc(o.cancel || t('cancel'))}</button>`}<button class="btn ${type === 'danger' ? 'btn-danger' : type === 'success' ? 'btn-primary' : type === 'warn' ? 'btn-gold' : 'btn-primary'}" data-r="1">${esc(o.ok || L('موافق','OK'))}</button></div></div>`;
    bg.querySelector('h3').textContent = o.title || ''; const pEl = bg.querySelector('p'); if (o.msg) pEl.textContent = o.msg; else pEl.remove();
    const done = v => { document.removeEventListener('keydown', key); bg.classList.add('out'); setTimeout(() => bg.remove(), 180); res(v); };
    const key = e => { if (!bg.isConnected || bg.classList.contains('out')) return document.removeEventListener('keydown', key); if (e.key === 'Escape') done(false); if (e.key === 'Enter') { e.preventDefault(); done(true); } };
    bg.addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) done(b.dataset.r === '1'); else if (e.target === bg && o.cancel !== false) done(false); });
    document.addEventListener('keydown', key); document.body.appendChild(bg); setTimeout(() => bg.querySelector('[data-r="1"]').focus(), 30);
  });
}
const confirmDlg = o => dialog(o);
const alertDlg = o => dialog(Object.assign({cancel:false}, o));
/* app-like loading overlay for heavier transitions (sign-in, sign-out, data reset) */
function busy(msg, ms = 850) {
  return new Promise(res => {
    const b = document.createElement('div'); b.className = 'busy'; b.innerHTML = `<div class="busy-card"><div class="busy-logo">${LOGO_SVG}<i class="busy-ring"></i></div><b></b><div class="busy-bar"><i></i></div></div>`;
    b.querySelector('b').textContent = msg || L('جارٍ التحميل…','Loading…'); document.body.appendChild(b);
    setTimeout(() => { res(); b.classList.add('out'); setTimeout(() => b.remove(), 300); }, ms);
  });
}
function modal(title, body, footer = '', opts = {}) {
  closeModal();
  const bg = document.createElement('div'); bg.className = 'modal-bg'; bg.id = 'modal';
  bg.innerHTML = `<div class="modal" style="${opts.wide ? 'max-width:920px' : ''}"><div class="modal-h"><h3>${title}</h3><button class="btn btn-ghost btn-icon" data-close>${ic('x')}</button></div><div class="modal-b">${body}</div>${footer ? `<div class="modal-f">${footer}</div>` : ''}</div>`;
  bg.addEventListener('click', e => { if (e.target === bg || e.target.closest('[data-close]')) closeModal(); });
  document.body.appendChild(bg); return bg;
}
function closeModal() { const m = $('#modal'); if (m) { m.querySelectorAll('video').forEach(v => v.srcObject && v.srcObject.getTracks().forEach(tr => tr.stop())); m.remove(); } }
const badge = (txt, cls = 'b-gray') => `<span class="badge ${cls}">${esc(txt)}</span>`;
const ST_CLS = {draft:'b-gray', incomplete:'b-warn', complete:'b-info', approved:'b-ok', suspended:'b-bad'};
const stBadge = s => badge(t('st_' + s), ST_CLS[s]);
const av = (name, g) => `<span class="av ${g === 'f' ? 'f' : ''}">${esc(initials(name))}</span>`;
const kpi = (label, value, sub, subCls = 'green', icon = 'chart', icCls = '') => `<div class="card kpi"><div class="k-ic ${icCls}">${ic(icon)}</div><div class="k-l">${label}</div><div class="k-v">${value}</div><div class="k-s ${subCls}">${sub || '&nbsp;'}</div></div>`;
const pct = (a, b) => b ? Math.round(a * 100 / b) : 0;
const bar = (p, cls = '') => `<div class="bar ${cls}"><i style="width:${Math.min(100, p)}%"></i></div>`;
function donut(parts, size = 130, center = '') {
  const tot = parts.reduce((s, p) => s + p.v, 0) || 1; let acc = 0; const r = 52, c = 2 * Math.PI * r;
  const segs = parts.map(p => { const len = p.v / tot * c; const s = `<circle r="${r}" cx="65" cy="65" fill="none" stroke="${p.c}" stroke-width="16" stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-acc}" transform="rotate(-90 65 65)"/>`; acc += len; return s; }).join('');
  return `<svg width="${size}" height="${size}" viewBox="0 0 130 130"><circle r="${r}" cx="65" cy="65" fill="none" stroke="#efe9dc" stroke-width="16"/>${segs}<text x="65" y="62" text-anchor="middle" font-size="18" font-weight="800" fill="#14262a">${center}</text><text x="65" y="80" text-anchor="middle" font-size="10" fill="#7a7f80">${lang==='en'?'pilgrims':'حاج'}</text></svg>`;
}
function qrSvg(text, cell = 4) { try { const q = qrcode(0, 'M'); q.addData(text); q.make(); return q.createSvgTag({cellSize: cell, margin: 2, scalable: true}); } catch (e) { return '<div class="muted small">QR</div>'; } }
function download(name, content, type = 'text/csv;charset=utf-8') { const blob = new Blob([type.startsWith('text/csv') ? '\ufeff' + content : content], {type}); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
const csvCell = v => { let s = String(v == null ? '' : v); if (/^[=+\-@]/.test(s)) s = "'" + s; return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; }; // CSV-injection safe
const toCSV = (rows) => rows.map(r => r.map(csvCell).join(',')).join('\n');
const verifyURL = token => location.href.split('#')[0] + '#/verify/' + token;

/* ---------- navigation model ---------- */
const NAV = [
 ['s_main', [['dashboard','chart','dashboard.view'],['executive','report','campaigns.manage'],['companies','building','companies.manage']]],
 ['s_ai', [['ai','star','ai.view'],['heat','alert','ai.view'],['ocr','eye','ai.view'],['season','report','ai.view'],['voice','msg','ai.view']]],
 ['s_campaign', [['campaigns','flag','campaigns.view'],['pilgrims','users','pilgrims.view'],['import','upload','pilgrims.import'],['documents','doc','documents.view'],['contracts','key','finance.view'],['payments','wallet','finance.view']]],
 ['s_field', [['live','pin','field.manage'],['housing','bed','housing.manage'],['transport','bus','transport.manage'],['tafweej','checks','tafweej.manage'],['meals','clock','field.manage'],['luggage','card','field.manage'],['inventory','building','field.manage'],['cards','qr','qr.manage'],['smart','camera','tafweej.manage'],['offline','refresh','field.manage']]],
 ['s_service', [['sos','sos','sos.manage'],['messages','msg','service.manage'],['tickets','tasks','service.manage'],['feedback','star','service.manage'],['awareness','doc','service.manage'],['interpreter','globe','service.manage']]],
 ['s_care', [['health','heart','health.view'],['pharmacy','plus','health.view'],['tasks','tasks','tasks.view']]],
 ['s_growth', [['crm','send','crm.view'],['loyalty','star','crm.view'],['budget','report','finance.view'],['vendors','plug','finance.view'],['staff','user','staff.manage']]],
 ['s_apps', [['supervisor','phone','tafweej.manage'],['apps','phone','campaigns.view'],['devices','download','campaigns.view']]],
 ['s_admin', [['reports','report','reports.view'],['users','shield','users.manage'],['roles','key','users.manage'],['security','lock','audit.view'],['audit','log','audit.view'],['integrations','plug','integrations.view'],['billing','wallet','billing.view'],['settings','gear','settings.manage']]]
];
const ROUTE_PERM = {}; NAV.forEach(s => s[1].forEach(([r,, p]) => ROUTE_PERM[r] = p));
Object.assign(ROUTE_PERM, {pilgrim:'pilgrims.view', record:'health.view'});

function shell() {
  const u = me(), comp = myCompany(), camp = scope('campaigns')[0];
  const counts = {sos: scope('sosCalls').filter(x => x.status !== 'closed').length, tickets: scope('tickets').filter(x => x.status === 'new').length, pilgrims: scope('pilgrims').length, tasks: scope('tasks').filter(x => x.status !== 'done').length, health: Object.keys(DB.medical).filter(id => getPilgrim(id) && DB.medical[id].risk === 'high').length};
  const nav = NAV.map(([sec, items]) => { const vis = items.filter(i => can(i[2]) && !(isSuper() && i[0] === 'apps')); if (!vis.length) return '';
    return `<div class="nav-sec">${t(sec)}</div>` + vis.map(([r, icon]) => `<a href="#/${r}" data-r="${r}" title="${esc(t(r))}">${ic(icon)}<span>${t(r)}</span>${counts[r] ? `<span class="cnt ${r === 'health' || r === 'sos' ? 'red' : ''}">${fmt(counts[r])}</span>` : ''}</a>`).join(''); }).join('');
  const bottomItems = [['dashboard','home','dashboard.view'],['supervisor','phone','tafweej.manage'],['pilgrims','users','pilgrims.view'],['health','heart','health.view'],['sos','sos','sos.manage'],['tafweej','checks','tafweej.manage'],['cards','qr','qr.manage'],['housing','bed','housing.manage'],['transport','bus','transport.manage'],['tasks','tasks','tasks.view'],['companies','building','companies.manage'],['audit','log','audit.view']].filter(i => can(i[2])).slice(0, 4);
  $('#app').innerHTML = `
  <div class="app">
    <aside class="sidebar pattern" id="sidebar">
      <button class="side-toggle" id="sideToggle" aria-label="${L('طي القائمة','Collapse menu')}" title="${L('طي / توسيع القائمة','Collapse / expand menu')}">${ic('chev')}</button>
      <div class="side-head"><div class="logo"><div class="logo-mark">${LOGO_SVG}</div><div><b>${t('brand')} <em>${L('حج','Hajj')}</em></b><small>${t('brandSub')}</small></div></div></div>
      ${comp ? `<div class="tenant-box"><small>${t('current_campaign')}</small><b>${esc(nm(camp))} · ${esc(L(camp.season, camp.seasonEn))}</b><small style="margin-top:2px">${esc(nm(comp))}</small></div>` : `<div class="tenant-box"><small>${L('نطاق الوصول','Scope')}</small><b>${L('إدارة المنصة · كل الشركات','Platform administration')}</b></div>`}
      <nav class="nav" id="nav">${nav}</nav>
      <div class="side-foot">${credit('side')}</div>
    </aside>
    <div class="backdrop hidden" id="backdrop"></div>
    <div class="main">
      <div class="demo-ribbon">${t('demo_ribbon')}</div>
      <header class="topbar">
        <button class="icon-btn menu-btn" id="menuBtn">${ic('menu')}</button>
        <button class="icon-btn search-btn" id="searchBtn" aria-label="search">${ic('search')}</button><div class="search" id="searchBox">${ic('search')}<input class="input" id="gsearch" type="search" enterkeyhint="search" placeholder="${t('search_ph')}" autocomplete="off"><kbd>${/Mac|iP/.test(navigator.platform) ? '⌘K' : 'Ctrl K'}</kbd></div>
        <span class="chip gold hide-sm" style="display:none" id="seasonChip">${t('season')}</span>
        <div class="row" style="margin-inline-start:auto;gap:6px">
          <button class="icon-btn" id="installBtn" title="${t('install')}" style="display:none">${ic('download')}</button>
          <button class="icon-btn tour-btn" id="tourBtn" title="${L('ابدأ العرض · جولة موجّهة','Start the presenter tour')}" aria-label="${L('ابدأ العرض','Start tour')}">${ic('play')}</button>
          <button class="icon-btn theme-btn" id="themeBtn" title="${L('الوضع الليلي / النهاري','Dark / light mode')}" aria-label="theme">${ic(theme() === 'dark' ? 'sun' : 'moon')}</button>
          <button class="icon-btn lang-btn" id="langBtn" title="Language" style="width:auto;padding:0 10px;font-weight:800;font-size:12px">${lang === 'ar' ? 'EN' : 'عربي'}</button>
          ${can('tasks.view') ? `<a class="icon-btn" href="#/tasks">${ic('bell')}<span class="dot">${scope('notifications').length}</span></a>` : ''}
          <div class="user-pill" id="userPill"><span class="av" style="background:var(--night)">${esc(initials(nm(u)))}</span><div class="meta"><b>${esc(nm(u))}</b><span class="xs muted">${esc(nm(role()))}</span></div></div>
        </div>
      </header>
      <main class="content" id="view"></main>
    </div>
    <nav class="bottom-nav">${bottomItems.map(([r, icon]) => `<a href="#/${r}" data-r="${r}">${ic(icon)}<span>${t('sh_' + r)}</span></a>`).join('')}<a href="#" id="moreBtn">${ic('menu')}<span>${t('more')}</span></a></nav>
  </div>`;
  if (innerWidth > 900) $('#seasonChip').style.display = '';
  const openSide = o => { $('#sidebar').classList.toggle('open', o); $('#backdrop').classList.toggle('hidden', !o); sideState(); };
  $('#menuBtn').onclick = () => openSide(true); $('#moreBtn').onclick = e => { e.preventDefault(); openSide(true); };
  const sideState = () => { const sb = $('#sidebar'); if (!sb) return; const tab = innerWidth >= 768 && innerWidth < 1024; sb.classList.toggle('is-mini', tab ? !sb.classList.contains('open') : innerWidth >= 1024 && document.body.classList.contains('side-mini')); };
  document.body.classList.toggle('side-mini', localStorage.getItem('mcdc_side') === 'mini');
  $('#sideToggle').onclick = e => { e.stopPropagation(); if (innerWidth >= 1024) { const m = !document.body.classList.contains('side-mini'); document.body.classList.toggle('side-mini', m); localStorage.setItem('mcdc_side', m ? 'mini' : 'full'); } else { const o = !$('#sidebar').classList.contains('open'); $('#sidebar').classList.toggle('open', o); $('#backdrop').classList.toggle('hidden', !o || innerWidth >= 768); } sideState(); };
  sideState(); window.onresize = sideState;
  $('#backdrop').onclick = () => openSide(false); $('#nav').addEventListener('click', () => openSide(false));
  A_logout = () => signOut();
  $('#userPill').onclick = () => userMenu();
  $('#searchBtn').onclick = () => { $('#searchBox').classList.toggle('open'); if ($('#searchBox').classList.contains('open')) $('#gsearch').focus(); };
  $('#langBtn').onclick = () => { setLang(lang === 'ar' ? 'en' : 'ar'); };
  $('#themeBtn').onclick = () => toggleTheme($('#themeBtn'));
  $('#tourBtn').onclick = () => APP.tour && APP.tour.start();
  $('#gsearch').addEventListener('keydown', e => { if (e.key === 'Enter') { APP.pilgrimFilter = {q: e.target.value}; location.hash = '#/pilgrims'; if (currentRoute()[0] === 'pilgrims') render(); } });
  if (window.__installEvt) $('#installBtn').style.display = '';
  $('#installBtn').onclick = () => { if (window.__installEvt) { window.__installEvt.prompt(); window.__installEvt = null; $('#installBtn').style.display = 'none'; } };
}
let A_logout = () => {};
/* Programming credits — as on the cover of the concept document */
const CREDIT = { ar:'سهام السراج', en:'Siham Alsarraj', role_ar:'فكرة وإعداد وبرمجة', role_en:'Concept, design & development', year:2026 };
function credit(kind) {
  const who = L(CREDIT.ar, CREDIT.en), what = L(CREDIT.role_ar, CREDIT.role_en);
  const rights = `© ${CREDIT.year} ${L('جميع الحقوق محفوظة','All rights reserved')}`;
  return `<div class="credit credit-${kind}" title="${esc(what + ': ' + who + ' · ' + rights)}"><span class="cr-ic">${ic('shield')}</span><span class="cr-t"><small>${what}</small><b>${esc(who)}</b></span>${kind === 'side' || kind === 'form' ? `<span class="cr-r">${rights}</span>` : ''}</div>`;
}
function userMenu() {
  const u = me();
  modal(esc(nm(u)), `<div class="stack"><div class="row">${av(nm(u))}<div><b>${esc(u.email)}</b><div class="small muted">${esc(nm(role()))} · ${esc(myCompany() ? nm(myCompany()) : L('كل الشركات','All companies'))}</div></div></div>
   <div class="card card-b small"><b>${L('الجلسة','Session')}</b><div class="muted">${L('معرّف الجلسة (يُعاد توليده عند كل دخول)','Session ID (regenerated at each login)')}: <span class="ltr">${esc(session.sid.slice(0,18))}…</span></div><div class="muted">${L('انتهاء تلقائي بعد','Auto-expires after')} ${SESSION_TTL_MIN} ${L('دقيقة من عدم النشاط','min of inactivity')}</div></div>
   <div><b class="small">${L('صلاحياتك','Your permissions')}</b><div class="row wrap mt" style="gap:6px">${role().perms.map(p => badge(L(...(DB.PERMS.find(x => x[0] === p) || [p,p,p]).slice(1)), p.startsWith('health') ? 'b-bad' : 'b-ok')).join('')}</div></div></div>`,
   `${APP.idc && !['pilgrim','family','super_admin'].includes(u.role) ? `<button class="btn" id="myCard">${ic('card')} ${L('بطاقتي الوظيفية','My staff card')}</button>` : ''}<button class="btn btn-danger" id="lo2">${ic('logout')} ${t('logout')}</button>`);
  $('#lo2').onclick = () => { closeModal(); A_logout(); };
  const mc = $('#myCard'); if (mc) mc.onclick = () => APP.views.staffCardModal(APP.idc.staffById(u.id));
}
/* ---------- theme (light / dark), page motion ---------- */
const theme = () => document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
const vt = fn => { const x = document.startViewTransition(fn); [x.ready, x.finished, x.updateCallbackDone].forEach(p => p && p.catch(() => {})); };
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function toggleTheme(btn) {
  const next = theme() === 'dark' ? 'light' : 'dark';
  const apply = () => { document.documentElement.setAttribute('data-theme', next); localStorage.setItem('mcdc_theme', next); const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = next === 'dark' ? '#081d20' : '#0F2E33'; if (btn) btn.innerHTML = ic(next === 'dark' ? 'sun' : 'moon'); };
  if (document.startViewTransition && !reduced()) vt(apply); else apply();
}
function countUp(root) {
  if (reduced()) return;
  $$('.k-v', root).forEach(el => {
    if (el.children.length) return;
    const m = el.textContent.trim().match(/^([\d,]+)(\.\d+)?(%?)$/); if (!m) return;
    const end = +m[1].replace(/,/g, ''); if (end < 10) return;
    const dec = m[2] ? m[2].length - 1 : 0, target = parseFloat(m[1].replace(/,/g, '') + (m[2] || '')), suf = m[3], t0 = performance.now(), D = 900;
    const step = now => { const k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3), v = target * e;
      el.textContent = (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US')) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
/* unified required-field feedback instead of the browser's native bubble */
let invT = 0;
document.addEventListener('invalid', e => { e.preventDefault(); const f = e.target; f.classList.add('is-bad'); const w = f.closest('.fld'); if (w) w.classList.add('bad');
  if (Date.now() - invT > 800) { invT = Date.now(); f.focus(); const lb = f.closest('div') && f.closest('div').querySelector('label'); toast(L('أكمل الحقول المطلوبة', 'Please complete the required fields') + (lb ? ' · ' + lb.textContent.trim() : ''), false, 'warn'); } }, true);
document.addEventListener('input', e => { if (e.target.classList && e.target.classList.contains('is-bad') && e.target.checkValidity()) e.target.classList.remove('is-bad'); }, true);
document.addEventListener('keydown', e => {
  const typing = /INPUT|TEXTAREA|SELECT/.test((e.target.tagName || '')) || e.target.isContentEditable;
  if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) {
    const g = $('#gsearch'); if (!g) return; e.preventDefault(); const b = $('#searchBox'); if (b) b.classList.add('open'); g.focus(); g.select();
  }
});
function setLang(l) { lang = l; localStorage.setItem(LANG_KEY, l); document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'; render(); }

/* ---------- router ---------- */
const currentRoute = () => (location.hash.replace(/^#\/?/, '') || 'dashboard').split('/');
let lastShellUser = null, lastShellLang = null;
function render() {
  scopeCache = null;
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  const [r, ...args] = currentRoute();
  closeModal();
  if (['verify','register','camp'].includes(r) && !dataLoaded) { loadData().then(render); return; }
  if (r === 'verify') { lastShellUser = null; return APP.views.verify(args[0]); }   // public QR verification page
  if (r === 'register') { lastShellUser = null; return APP.views.register(); }      // public campaign registration page
  if (r === 'camp') { lastShellUser = null; return APP.views.camp(); }              // camp display screen (no personal data)
  session = getSession();
  if (sessionExpired && dataLoaded) purgeData(false);
  if (!session || !me()) { lastShellUser = null; APP.views.login(); if (sessionExpired) { sessionExpired = false; alertDlg({type:'lock', title:L('انتهت الجلسة','Session expired'), msg:L(`انتهت جلستك تلقائياً بعد ${SESSION_TTL_MIN} دقيقة من عدم النشاط لحماية بيانات الحجاج. سجّل الدخول مجدداً.`, `Your session ended after ${SESSION_TTL_MIN} minutes of inactivity to protect pilgrim data. Please sign in again.`), ok:L('تسجيل الدخول','Sign in')}); } return; }
  touchSession();
  if (['pilgrim','driver','family'].includes(me().role)) { lastShellUser = null; return APP.mobileShell(); }   // mobile apps for pilgrims, drivers, families
  if (lastShellUser !== session.uid + lang + JSON.stringify(scope('tasks').map(x=>x.status)) || !$('#view')) { shell(); lastShellUser = session.uid + lang + JSON.stringify(scope('tasks').map(x=>x.status)); }
  let route = r === 'login' ? 'dashboard' : r;
  if (route === 'dashboard' && isSuper()) route = 'companies';
  $$('#nav a, .bottom-nav a').forEach(a => a.classList.toggle('active', a.dataset.r === route || (route === 'pilgrim' && a.dataset.r === 'pilgrims') || (route === 'record' && a.dataset.r === 'health')));
  if (route === 'ai' && !args.length) APP.__aiTab = 'recs';
  const view = APP.views[route];
  const perm = ROUTE_PERM[route];
  const el = $('#view');
  if (!view) { el.innerHTML = `<div class="card empty">404</div>`; return; }
  if (perm && !can(perm)) { log('access.' + route, location.hash, 'denied'); el.innerHTML = deniedHTML(); return; }
  const changed = document.body.dataset.route !== route || lastArgs !== args.join('/'); lastArgs = args.join('/');
  if (changed) window.scrollTo(0, 0);
  document.body.dataset.route = route;
  view(el, ...args);
  if (changed && !reduced()) { el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); clearTimeout(enterT); enterT = setTimeout(() => el.classList.remove('enter'), 900); countUp(el); }
}
let lastArgs = '', enterT = null;
const deniedHTML = (msg) => `<div class="card denied"><div class="big">${ic('lock')}</div><h2>${t('denied')}</h2><p class="muted" style="max-width:460px;margin:8px auto 18px">${msg || t('denied_sub')}</p><a class="btn btn-primary" href="#/dashboard">${t('back')}</a></div>`;
const pageHead = (title, crumb, actions = '') => `<div class="page-head"><div><div class="crumb">${crumb || ''}</div><h1>${title}</h1></div><div class="page-actions">${actions}</div></div>`;

// a confirmation left open must not survive navigation or a change of account: dismiss it as "cancel"
window.addEventListener('hashchange', () => { const d = $('#dlg'); if (d && !d.classList.contains('out')) { d.classList.add('out'); setTimeout(() => d.remove(), 180); } });
window.addEventListener('hashchange', () => { if (document.startViewTransition && !reduced() && $('#view') && session) vt(render); else render(); });
['click','keydown'].forEach(ev => document.addEventListener(ev, () => { if (session) touchSession(); }, {passive:true}));
setInterval(() => { if (session && !getSession()) { toast(L('انتهت الجلسة لعدم النشاط','Session expired'), true); render(); } }, 30000);
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.__installEvt = e; const b = $('#installBtn'); if (b) b.style.display = ''; });

window.APP = {credit, CREDIT, I, t, L, nm, esc, fmt, $, $$, ic, P, LOGO_SVG, now, initials, get DB(){return DB}, get dataLoaded(){return dataLoaded}, saveDB, resetDB, loadDB, initData, loadData, signOut, login, me, role, can, isSuper, myCompany, scope, getPilgrim, medOf, log, dialog, confirmDlg, alertDlg, busy,
  toast, modal, closeModal, badge, stBadge, ST_CLS, av, kpi, pct, bar, donut, qrSvg, download, toCSV, verifyURL, render, pageHead, deniedHTML, setLang, get lang(){return lang}, clearSession, views:{}, pilgrimFilter:{}, theme, toggleTheme};
})();
