/* MCDC حج — English localisation of demo DATA (not UI labels).
   UI strings are bilingual at source via L()/t(). The synthetic data, however, is authored
   in Arabic (times, places, tickets, vendor notes…). In English mode this layer localises
   that data as it is rendered:
     1. pairs harvested from the data itself (ar/en, nameAr/nameEn, x/xEn…)
     2. a phrase dictionary for data that has no English field
     3. patterns for times, counts, rooms, tents, buses, groups and Hijri dates
     4. names: whole-name map + word-by-word fallback (built from the pilgrim roster)
   Elements marked lang="ar" (or any other non-English lang) are intentionally left as is:
   bilingual card names, interpreter source phrases, language endonyms. */
(function () {
  'use strict';
  const A = window.APP; if (!A) return;
  const AR = /[\u0600-\u06FF]/;

  const DICT = {
    // departments / modules
    'السكن':'Housing','النقل':'Transport','التفويج':'Tafweej','البطاقات':'Cards','المستندات':'Documents','المخزون':'Inventory','المالية':'Finance','العقود':'Contracts','خدمة الحاج':'Pilgrim care','الرعاية الصحية':'Healthcare','الإعاشة':'Catering','العيادة':'Clinic','التطبيق':'App','تم':'Done','عربي':'عربي',
    // job titles
    'مدير الشركة':'Company manager','مدير النظام':'System administrator','مدير حملة الرحمة':'Al-Rahma campaign manager','مدير مؤسسة النور':'Al-Noor Est. manager','موظفة التسجيل':'Registration officer','مسؤول السكن':'Housing officer','مسؤول النقل':'Transport officer','طبيبة الحملة':'Campaign physician','مسؤول التفويج':'Tafweej officer','مشرفة قسم النساء':"Women's section supervisor",'ممرض':'Nurse','ممرضة':'Nurse','موظفة التقارير':'Reports officer','مشرف':'Supervisor','ابن الحاج':"Pilgrim's son",'حاج · حملة الرحمة':'Pilgrim · Al-Rahma',
    'مشرف ميداني':'Field supervisor','مشرفة نساء':"Women's supervisor",'عامل خدمات':'Service worker','موظف مطبخ':'Kitchen staff','مسعف':'Paramedic','مترجم':'Interpreter','حارس أمن':'Security guard','سائق احتياط':'Reserve driver',
    // cities & places
    'الرياض':'Riyadh','جدة':'Jeddah','الدمام':'Dammam','مكة المكرمة':'Makkah','مكة':'Makkah','المدينة المنورة':'Madinah','المدينة':'Madinah','أبها':'Abha','الطائف':'Taif','بريدة':'Buraydah','تبوك':'Tabuk','منى':'Mina','عرفات':'Arafat','مزدلفة':'Muzdalifah',
    'مخيم منى':'Mina camp','جسر الجمرات':'Jamarat Bridge','قرب جسر الجمرات':'Near Jamarat Bridge','قرب الجمرات':'Near Jamarat','الطابق الأرضي':'Ground floor','الطابق الثاني':'Second floor','طريق المشاة':'Pedestrian route','المسجد الحرام':'Masjid al-Haram','باب الملك فهد':'King Fahd Gate','بوابة البرج الشمالية':'North Tower gate','بهو الفندق':'Hotel lobby','مستودع العزيزية':'Al-Aziziyah warehouse','عهدة المشرفين':'Supervisors custody','عهدة التفويج':'Tafweej custody','مكتب البطاقات':'Cards desk',
    // kitchens & inventory
    'مطابخ الخيار':'Al-Khayyar Kitchens','مطابخ الديار':'Al-Diyar Kitchens','مطبخ الفندق':'Hotel kitchen',
    'جهاز مسح بطاقات + لاسلكي':'Card scanner + radio','جهاز لاسلكي + شاحن متنقل':'Radio + power bank','جهاز لاسلكي + كشاف':'Radio + flashlight','جهاز لاسلكي + 2 بطارية':'Radio + 2 batteries',
    // payments / security
    'مدى':'mada','بطاقة ائتمانية':'Credit card','تحويل بنكي':'Bank transfer','نسخة كاملة مشفّرة':'Full encrypted backup','نسخة تزايدية':'Incremental backup',
    // awareness
    'صوتي':'Audio','حضوري':'In person','فيديو قصير':'Short video','حضوري + بث':'In person + live stream','الشيخ عبدالرحمن الغامدي':'Sheikh Abdulrahman Al-Ghamdi','الشيخ ماجد القحطاني':'Sheikh Majed Al-Qahtani','الشيخ د. سعد الحربي':'Sheikh Dr. Saad Al-Harbi','د. عمر الجهني':'Dr. Omar Al-Juhani',
    // offline queue
    'مزامنة أجهزة المشرفين':'Supervisor devices sync','قراءة أساور ذكية':'Smart wristband reads','استيراد كشف حملة السكينة':'Al-Sakina roster import','استيراد كشف حجاج':'Pilgrim roster import','مطابقة سجلات نسك (Mock)':'Nusuk records match (Mock)',
    // AI recommendations
    'إعادة توزيع 9 حجاج على الطابق 3':'Reassign 9 pilgrims to floor 3','يجمع 3 عائلات في غرف متجاورة ويحرر غرفتين في الطابق 4':'Groups 3 families in adjacent rooms and frees 2 rooms on floor 4',
    'تقديم تحرك الحافلة 15 ربع ساعة':'Move bus 15 departure 15 min earlier','تجنّب ذروة الازدحام المتوقعة على طريق منى 07:10–07:40':'Avoids the expected Mina-road peak 07:10–07:40',
    'تذكير 14 حاجاً بالمستندات الناقصة اليوم':'Remind 14 pilgrims of missing documents today','جوازات وشهادات تطعيم لم تُرفع بعد':'Passports and vaccination certificates not yet uploaded',
    'نقل 23 حاجاً من كبار السن إلى خيام قرب العيادة':'Move 23 elderly pilgrims to tents near the clinic','مؤشر الحرارة 46° ظهراً وجميعهم مصنفون عالي الخطورة':'Heat index 46° at noon and all are classified high-risk',
    'دمج فوجي 17 و18 في التحرك إلى عرفات':'Merge groups 17 & 18 for the move to Arafat','الفوجان بنسبة حضور 71% ويوفّر الدمج حافلة كاملة':'Both groups at 71% attendance; merging saves a full bus',
    'إرسال روابط دفع لـ 41 حاجاً متأخراً':'Send payment links to 41 overdue pilgrims','متوسط التحصيل يرتفع 34% عند الإرسال مساءً':'Collection rises 34% when sent in the evening',
    // tasks & notifications without English
    '12 جواز سفر تنتهي صلاحيتها خلال 6 أشهر':'12 passports expire within 6 months','5 عقود بانتظار التوقيع':'5 contracts awaiting signature','استكمال جوازات 9 حجاج':'Complete passports for 9 pilgrims','استكمال عقود حجاج النور':'Complete Al-Noor pilgrim contracts','اعتماد قائمة الإعاشة':'Approve the catering menu','اكتمل استيراد 312 حاجاً من ملف Excel':'Imported 312 pilgrims from Excel','الحافلة 14 متوقفة منذ 12 دقيقة':'Bus 14 stopped for 12 minutes','تأكيد سائقي حافلات يوم التروية':'Confirm Tarwiyah-day bus drivers','تسليم أساور الفوج 4':'Hand out group 4 wristbands','توزيع غرف الطابق الرابع':'Assign 4th-floor rooms','جرد المخيم الثاني':'Stock-take camp 2','فحص الحافلات قبل التحرك':'Inspect buses before departure','لم يؤكد السائق ماجد العنزي رحلة 07:15':'Driver Majed Al-Anazi has not confirmed the 07:15 trip','مخيم منى مربع 48 وصل إلى 96% من السعة':'Mina camp block 48 reached 96% capacity','مراجعة الملفات الصحية لكبار السن':'Review elderly health records','طباعة 12 بطاقة بديلة':'Print 12 replacement cards',
    // messages
    'تذكير بموعد التحرك إلى منى':'Reminder: departure to Mina','موقع المخيم في منى':'Camp location in Mina','تذكير بالقسط الثالث':'Third instalment reminder','تعليمات الإحرام':'Ihram instructions','جدول الوجبات ليوم التروية':'Tarwiyah-day meal schedule','تنبيه حرارة: تجنبوا الخروج 12–16':'Heat alert: avoid going out 12–16','موعد درس أحكام يوم عرفة':'Day of Arafah lesson time','استكمال المستندات الناقصة':'Complete missing documents','رابط تقييم الخدمة':'Service rating link','كل الحجاج':'All pilgrims','عمرة رمضان':'Ramadan Umrah','عمرة منتصف العام':'Mid-year Umrah','حملة الرحمة':'Al-Rahma campaign','حملة السكينة':'Al-Sakina campaign',
    'السلام عليكم {اسم_الحاج}، نذكّركم بالتحرك إلى منى غداً الساعة 06:00 من بوابة البرج الشمالي':'Peace be upon you {pilgrim_name}, a reminder that we depart to Mina tomorrow at 06:00 from the North Tower gate',
    // tickets
    'حاجة تائهة عن الفوج':'Pilgrim separated from group','التكييف لا يعمل':'Air conditioning not working','طلب تغيير الغرفة':'Room change request','البطاقة لا تُقرأ':'Card not scanning','استفسار عن الاستراحة':'Rest-stop enquiry','تسرب مياه في دورة المياه':'Water leak in restroom','ازدحام عند بوابة المخيم':'Crowding at camp gate','طلب كرسي متحرك':'Wheelchair request','فقدان حقيبة يد':'Lost handbag','تعديل رقم الجوال':'Update mobile number','طلب مرافق لكبير سن':'Escort request for elderly pilgrim','وجبة سكري لم تصل':'Diabetic meal not delivered',
    // feedback
    'التنظيم في يوم عرفة كان ممتازاً، جزاكم الله خيراً':'Organisation on the Day of Arafah was excellent, may God reward you','الوجبات جيدة لكن نتمنى تنويعاً أكثر في العشاء':'Meals are good but we hope for more variety at dinner','المشرف كان متعاوناً جداً والرسائل وصلت بلغتي':'The supervisor was very helpful and messages arrived in my language','تأخر الغداء يوم التروية قليلاً':'Lunch was a little late on Tarwiyah day','نرجو زيادة عدد دورات المياه في المخيم':'Please add more restrooms in the camp','الحافلات كانت في وقتها تماماً':'The buses were right on time','التطبيق سهّل علينا كل شيء، خاصة البطاقة':'The app made everything easy, especially the card','السكن نظيف وقريب من الحرم':'Accommodation is clean and close to the Haram','خدمة كبار السن ممتازة والكرسي المتحرك وصل بسرعة':'Elderly care was excellent and the wheelchair arrived quickly','الطبيب كان متواجداً دائماً، شكراً':'The doctor was always available, thank you',
    // vendors
    'وجبات منى وعرفات':'Mina & Arafat meals','وجبات المخيم 51 والفندق':'Camp 51 & hotel meals','20 حافلة + احتياط':'20 buses + reserve','منى وعرفات · 32 خيمة':'Mina & Arafat · 32 tents','مياه ومستلزمات':'Water & supplies','أدوية ومحاليل':'Medicines & IV fluids','حراسة المخيمات':'Camp security','بطاقات وأساور':'Cards & wristbands','نظافة المخيمات والفنادق':'Camp & hotel cleaning','مترجمون · 6 لغات':'Interpreters · 6 languages',
    // billing
    '✓ تسجيل الحجاج':'✓ Pilgrim registration','✓ السكن والنقل':'✓ Housing & transport','✓ التفويج والإعاشة':'✓ Tafweej & catering','✓ تطبيق الحاج والمشرف':'✓ Pilgrim & supervisor apps','✓ البطاقات ورموز QR':'✓ Cards & QR codes','ترقية إلى الباقة المؤسسية · سنوي':'Upgrade to Enterprise plan · annual','أساور ذكية · 2,600 سوار (رسوم ربط)':'Smart wristbands · 2,600 (linking fee)','رسائل SMS إضافية · 50,000':'Extra SMS · 50,000','الباقة الاحترافية · سنوي':'Professional plan · annual','مستخدمون إضافيون (5)':'Additional users (5)',
    'حج 1448':'Hajj 1448','الآن':'Now','اليوم':'Today','أمس':'Yesterday','غداً':'Tomorrow','الأسبوع الماضي':'Last week','قبل ساعة':'1 h ago','قبل ساعتين':'2 h ago','قبل يومين':'2 days ago','متأخر ساعتين':'2 h overdue','متأخر ساعة':'1 h overdue'
  };

  const HIJRI = {'محرم':'Muharram','صفر':'Safar','ربيع الأول':'Rabi I','ربيع الآخر':'Rabi II','جمادى الأولى':'Jumada I','جمادى الآخرة':'Jumada II','رجب':'Rajab','شعبان':'Shaban','رمضان':'Ramadan','شوال':'Shawwal','ذو القعدة':'Dhu al-Qadah','ذو الحجة':'Dhu al-Hijjah'};
  const N = '([\\d,٠-٩]+)';
  const PAT = [
    [new RegExp('^قبل ' + N + ' د$'), m => m[1] + ' min ago'], [new RegExp('^قبل ' + N + ' س$'), m => m[1] + ' h ago'], [new RegExp('^قبل ' + N + ' أيام$'), m => m[1] + ' days ago'],
    [/^اليوم (\d\d?:\d\d)$/, m => 'Today ' + m[1]], [/^أمس (\d\d?:\d\d)$/, m => 'Yesterday ' + m[1]], [/^غداً (\d\d?:\d\d)$/, m => 'Tomorrow ' + m[1]],
    [new RegExp('^غرفة ' + N + '$'), m => 'Room ' + m[1]], [new RegExp('^خيمة ' + N + '$'), m => 'Tent ' + m[1]], [new RegExp('^مربع ' + N + '$'), m => 'Block ' + m[1]], [new RegExp('^مخيم ' + N + '$'), m => 'Camp ' + m[1]],
    [new RegExp('^مدخل ' + N + '$'), m => 'Entrance ' + m[1]], [new RegExp('^نفق ' + N + '$'), m => 'Tunnel ' + m[1]], [new RegExp('^(?:ال)?حافلة ' + N + '$'), m => 'Bus ' + m[1]], [new RegExp('^فوج ' + N + '$'), m => 'Group ' + m[1]],
    [new RegExp('^مشرف فوج ' + N + '$'), m => 'Group ' + m[1] + ' supervisor'], [new RegExp('^سائق (?:ال)?حافلة ' + N + '$'), m => 'Bus ' + m[1] + ' driver'],
    [new RegExp('^' + N + ' حاج(?:اً|ا)?$'), m => m[1] + ' pilgrims'], [new RegExp('^' + N + ' حجاج$'), m => m[1] + ' pilgrims'], [new RegExp('^' + N + ' سجل$'), m => m[1] + ' records'],
    [new RegExp('^' + N + ' غرفة$'), m => m[1] + ' rooms'], [new RegExp('^' + N + ' حافلة$'), m => m[1] + ' buses'], [new RegExp('^' + N + ' خيمة$'), m => m[1] + ' tents'],
    [new RegExp('^' + N + ' عملية$'), m => m[1] + ' operations'], [new RegExp('^' + N + ' تعارض$'), m => m[1] + ' conflicts'], [new RegExp('^' + N + ' قراءة$'), m => m[1] + ' reads'],
    [new RegExp('^' + N + ' ناجح$'), m => m[1] + ' ok'], [new RegExp('^' + N + ' مكرر$'), m => m[1] + ' duplicates'], [new RegExp('^' + N + ' أخطاء$'), m => m[1] + ' errors'],
    [new RegExp('^' + N + ' مطابق$'), m => m[1] + ' matched'], [new RegExp('^' + N + ' غير موجود$'), m => m[1] + ' not found'],
    [new RegExp('^' + N + ' ملغ$'), m => m[1] + ' mg'], [new RegExp('^' + N + ' وحدات$'), m => m[1] + ' units'], [new RegExp('^' + N + ' غرفة · (.+)$'), m => m[1] + ' rooms · ' + seg(m[2])],
    [/^(.+) \(صحي\)$/, m => seg(m[1]) + ' (health)'],
    [/^(\d+) (.+)$/, m => HIJRI[m[2]] ? m[1] + ' ' + HIJRI[m[2]] : null]
  ];

  // ---- maps harvested from the data -------------------------------------------------
  let MAP = null, WORD = null, sig = '';
  function harvest() {
    const DB = A.DB; const s = DB ? [A.dataLoaded, Object.keys(DB).length, (DB.pilgrims || []).length, (DB.hotels || []).length, (DB.users || []).length].join(':') : '0';
    if (MAP && s === sig) return; sig = s; MAP = new Map(); WORD = new Map();
    const add = (a, e) => { if (typeof a === 'string' && typeof e === 'string' && e && AR.test(a) && !AR.test(e) && !MAP.has(a.trim())) MAP.set(a.trim(), e.trim()); };
    const words = (a, e) => { if (!a || !e) return; const x = a.trim().split(/\s+/), y = e.trim().split(/\s+/); if (x.length === y.length) x.forEach((w, i) => { if (!WORD.has(w)) WORD.set(w, y[i]); }); };
    const walk = (o, d) => { if (!o || typeof o !== 'object' || d > 3) return; if (Array.isArray(o)) { o.forEach(x => walk(x, d + 1)); return; }
      for (const k in o) { const v = o[k];
        if (typeof v === 'string') { const person = 'email' in o || 'gender' in o || 'license' in o || 'nameEn' in o;
          if (k === 'ar') { add(v, o.en); if (person) words(v, o.en); } else if (k === 'nameAr') { add(v, o.nameEn); words(v, o.nameEn); } else if (k === 'name') { add(v, o.nameEn); words(v, o.nameEn); } else if (k === 'natAr') add(v, o.natEn); else add(v, o[k + 'En']); if (k === 'title' && o.en) add(v, o.en); }
        else if (v && typeof v === 'object') walk(v, d + 1); } };
    if (DB) for (const k in DB) walk(DB[k], 0);
    ['د.', 'الشيخ'].forEach(p => WORD.set(p, p === 'د.' ? 'Dr.' : 'Sheikh'));
  }
  function seg(s) {
    const t = s.trim(); if (!t || !AR.test(t)) return s;
    if (DICT[t]) return DICT[t]; if (MAP.has(t)) return MAP.get(t);
    for (const [re, fn] of PAT) { const m = t.match(re); if (m) { const r = fn(m); if (r) return r; } }
    const w = t.split(/\s+/); if (w.length > 1 && w.length < 6 && w.every(x => WORD.has(x))) return w.map(x => WORD.get(x)).join(' ');
    if (w.length === 1 && WORD.has(t)) return WORD.get(t);
    return null;
  }
  function tr(s) {
    const lead = s.match(/^[\s·:—,،]*/)[0], tail = s.match(/[\s·:—,،]*$/)[0], t = s.slice(lead.length, s.length - tail.length || undefined);
    if (!t) return s;
    const whole = seg(t); if (whole) return lead.replace('،', ',') + whole + tail.replace('،', ',');
    for (const sep of [' · ', '، ', ' — ', ' + ']) if (t.includes(sep)) { let changed = false;
      const out = t.split(sep).map(p => { if (!AR.test(p)) return p; const r = tr(p); if (r !== p) changed = true; return r; });
      if (changed) return lead + out.join(sep === '، ' ? ', ' : sep) + tail.replace('،', ','); }
    // "Label: value" / "prefix · …" already handled; try trailing Arabic after Latin text
    const m = t.match(/^(.*?[A-Za-z0-9)\]] )([\u0600-\u06FF].*)$/); if (m) { const r = seg(m[2]); if (r) return lead + m[1] + r + tail; }
    return s;
  }
  const SKIP = 'script,style,textarea,input,[lang]:not([lang=en]),.sp-cr,.credit,.lb-credit,.lc-credit,.idc h4,.idc-mk,[data-noxl]';
  function run(root) {
    if (A.lang !== 'en' || !root) return; harvest();
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; const todo = [];
    while ((n = tw.nextNode())) { const v = n.nodeValue; if (v && AR.test(v)) { const p = n.parentElement; if (p && !p.closest(SKIP)) todo.push(n); } }
    todo.forEach(x => { const r = tr(x.nodeValue); if (r !== x.nodeValue) x.nodeValue = r; });
  }
  A.trData = tr; A.localiseData = run;
  let q = null; const pend = new Set();
  const flush = () => { q = null; pend.forEach(el => el.isConnected && run(el)); pend.clear(); };
  new MutationObserver(ms => { if (A.lang !== 'en') return; for (const m of ms) m.addedNodes.forEach(x => { const el = x.nodeType === 1 ? x : x.parentElement; if (el) pend.add(el); });
    if (!q) { q = true; flush(); } }).observe(document.documentElement, {childList: true, subtree: true});
})();
