/* MCDC حج — synthetic demo data (no real persons). Seeded => identical on every load. */
(function(){
'use strict';
let seed = 1448;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pick = a => a[Math.floor(rnd() * a.length)];
const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pad = (n, l) => String(n).padStart(l, '0');

const MALE = [['عبدالله','Abdullah'],['محمد','Mohammed'],['خالد','Khalid'],['يوسف','Yousef'],['سلمان','Salman'],['فيصل','Faisal'],['إبراهيم','Ibrahim'],['طارق','Tariq'],['عمر','Omar'],['سعد','Saad'],['ماجد','Majed'],['فهد','Fahad'],['أحمد','Ahmed'],['ناصر','Nasser'],['بندر','Bandar'],['حسن','Hassan'],['علي','Ali'],['تركي','Turki'],['عبدالرحمن','Abdulrahman'],['منصور','Mansour'],['مازن','Mazen'],['سامي','Sami'],['هشام','Hisham'],['راشد','Rashed']];
const FEMALE = [['فاطمة','Fatimah'],['نورة','Noura'],['مريم','Maryam'],['هند','Hind'],['عائشة','Aisha'],['سارة','Sarah'],['لطيفة','Latifa'],['ريم','Reem'],['منيرة','Munira'],['هيا','Haya'],['أمل','Amal'],['خديجة','Khadija'],['ليلى','Layla'],['جواهر','Jawaher'],['أسماء','Asma'],['حصة','Hessa']];
const FAMILY = [['العتيبي','Al-Otaibi'],['الزهراني','Al-Zahrani'],['القحطاني','Al-Qahtani'],['الشهري','Al-Shehri'],['الغامدي','Al-Ghamdi'],['الدوسري','Al-Dosari'],['المطيري','Al-Mutairi'],['الحربي','Al-Harbi'],['السبيعي','Al-Subaie'],['الشمري','Al-Shammari'],['العنزي','Al-Anazi'],['المالكي','Al-Malki'],['الجهني','Al-Juhani'],['البقمي','Al-Buqami'],['العمري','Al-Omari'],['الرشيدي','Al-Rashidi'],['السهلي','Al-Sahli'],['اليامي','Al-Yami']];
const NATS = [['السعودية','Saudi Arabia',58],['مصر','Egypt',12],['إندونيسيا','Indonesia',10],['باكستان','Pakistan',8],['الأردن','Jordan',5],['الهند','India',4],['نيجيريا','Nigeria',3]];
const natPick = () => { let r = rnd() * 100, s = 0; for (const n of NATS) { s += n[2]; if (r <= s) return n; } return NATS[0]; };
const RELS = [['ابن','Son'],['ابنة','Daughter'],['زوج','Husband'],['زوجة','Wife'],['أخ','Brother'],['أخت','Sister']];
const CITIES = [['الرياض','Riyadh'],['جدة','Jeddah'],['الدمام','Dammam'],['مكة المكرمة','Makkah'],['المدينة المنورة','Madinah'],['أبها','Abha'],['الطائف','Taif'],['بريدة','Buraydah']];

const PACKAGES = [
  {id:'eco', ar:'الاقتصادية', en:'Economy', price:14500, cost:11900},
  {id:'prem', ar:'المميزة', en:'Premium', price:19800, cost:15300},
  {id:'gold', ar:'الضيافة الذهبية', en:'Golden Hospitality', price:24900, cost:18700}
];
const STATUSES = ['draft','incomplete','complete','approved','suspended'];
const DOC_TYPES = [
  {id:'passport', ar:'جواز السفر', en:'Passport', exp:true},
  {id:'nid', ar:'الهوية الوطنية / الإقامة', en:'National ID / Iqama', exp:true},
  {id:'permit', ar:'تصريح الحج', en:'Hajj permit', exp:true},
  {id:'vaccine', ar:'شهادة التطعيم', en:'Vaccination certificate', exp:false},
  {id:'contract', ar:'عقد الحملة', en:'Campaign contract', exp:false},
  {id:'photo', ar:'الصورة الشخصية', en:'Personal photo', exp:false}
];

/* ---------------- Companies (tenants) ---------------- */
const companies = [
  {id:'c1', ar:'شركة مكة للإنشاء والتعمير', en:'Makkah Construction & Development Co.', short:'MCDC', type:'company', plan:'enterprise', subStatus:'active', renew:'1448-10-01', city:'مكة المكرمة', cr:'4031000001', users:0, created:'2025-06-01'},
  {id:'c2', ar:'مؤسسة النور للحج', en:'Al-Noor Hajj Est.', short:'NOOR', type:'est', plan:'basic', subStatus:'active', renew:'1448-07-15', city:'الرياض', cr:'1010000002', created:'2025-08-12'},
  {id:'c3', ar:'حملة الهدى للعمرة', en:'Al-Huda Umrah Campaign', short:'HUDA', type:'campaign', plan:'basic', subStatus:'renew_due', renew:'1448-04-02', city:'جدة', cr:'4030000003', created:'2025-09-20'},
  {id:'c4', ar:'شركة المسار للخدمات', en:'Al-Masar Services Co.', short:'MASAR', type:'company', plan:'pro', subStatus:'active', renew:'1448-11-20', city:'المدينة المنورة', cr:'4650000004', created:'2025-10-03'},
  {id:'c5', ar:'حملة الإيثار', en:'Al-Ithar Campaign', short:'ITHAR', type:'campaign', plan:'trial', subStatus:'trial', renew:'1448-03-30', city:'الطائف', cr:'4032000005', created:'2026-11-28'},
  {id:'c6', ar:'مؤسسة الإحسان', en:'Al-Ihsan Est.', short:'IHSAN', type:'est', plan:'enterprise', subStatus:'suspended', renew:'1447-12-30', city:'الدمام', cr:'2050000006', created:'2025-05-14'},
  {id:'c7', ar:'شركة البيت العتيق', en:'Al-Bait Al-Ateeq Co.', short:'ATEEQ', type:'company', plan:'enterprise', subStatus:'active', renew:'1449-01-10', city:'مكة المكرمة', cr:'4031000007', created:'2025-04-02'},
  {id:'c8', ar:'حملة الفرقان', en:'Al-Furqan Campaign', short:'FURQ', type:'campaign', plan:'pro', subStatus:'active', renew:'1448-12-05', city:'بريدة', cr:'1131000008', created:'2025-07-19'},
  {id:'c9', ar:'مؤسسة زمزم للحج والعمرة', en:'Zamzam Hajj & Umrah Est.', short:'ZMZM', type:'est', plan:'pro', subStatus:'active', renew:'1448-09-18', city:'جدة', cr:'4030000009', created:'2025-06-25'},
  {id:'c10', ar:'حملة الصفا', en:'Al-Safa Campaign', short:'SAFA', type:'campaign', plan:'basic', subStatus:'renew_due', renew:'1448-04-11', city:'أبها', cr:'5850000010', created:'2025-11-08'},
  {id:'c11', ar:'شركة الركب للسياحة الدينية', en:'Al-Rakb Religious Tourism Co.', short:'RAKB', type:'company', plan:'pro', subStatus:'active', renew:'1448-10-27', city:'الرياض', cr:'1010000011', created:'2025-03-30'},
  {id:'c12', ar:'حملة المروة', en:'Al-Marwa Campaign', short:'MRWA', type:'campaign', plan:'trial', subStatus:'trial', renew:'1448-04-20', city:'تبوك', cr:'3550000012', created:'2026-12-10'}
];
// aggregate figures for tenants whose records are not generated in this demo (platform admin sees aggregates only)
const TSTATS = {c3:[1,4,180],c4:[4,18,1640],c5:[1,2,55],c6:[3,11,1210],c7:[6,42,3480],c8:[2,9,620],c9:[3,14,1150],c10:[1,3,140],c11:[3,16,1320],c12:[1,2,40]};
companies.forEach(c => { const x = TSTATS[c.id]; if (x) c.stats = {campaigns:x[0], users:x[1], pilgrims:x[2]}; });

const plans = [
  {id:'basic', ar:'الأساسية', en:'Basic', users:5, campaigns:1, storageGB:20, features:['registration','pilgrims','documents','payments','dashboard']},
  {id:'pro', ar:'الاحترافية', en:'Professional', users:25, campaigns:3, storageGB:100, features:['registration','pilgrims','documents','payments','dashboard','housing','transport','tafweej','meals','cards','pilgrim_app','supervisor_app']},
  {id:'enterprise', ar:'المؤسسية', en:'Enterprise', users:999, campaigns:99, storageGB:1000, features:['*','health','live_map','ai_assistant','custom_support']},
  {id:'trial', ar:'تجريبية', en:'Trial', users:3, campaigns:1, storageGB:5, features:['registration','pilgrims','dashboard']}
];

/* ---------------- Campaigns ---------------- */
const campaigns = [
  {id:'k1', company:'c1', ar:'حملة الرحمة', en:'Al-Rahma Campaign', season:'حج 1448', seasonEn:'Hajj 1448', type:'hajj', pkg:'الضيافة الذهبية', capacity:1000, status:'open', loc:'مكة · المدينة · المشاعر', supervisors:['u4','u9'], color:'#0F2E33'},
  {id:'k2', company:'c1', ar:'حملة السكينة', en:'Al-Sakina Campaign', season:'حج 1448', seasonEn:'Hajj 1448', type:'hajj', pkg:'الاقتصادية', capacity:600, status:'closed_full', loc:'مكة · المشاعر', supervisors:['u10'], color:'#123c3a'},
  {id:'k3', company:'c1', ar:'حملة الوفاء', en:'Al-Wafa Campaign', season:'حج 1448', seasonEn:'Hajj 1448', type:'hajj', pkg:'المميزة', capacity:400, status:'open', loc:'مكة · المشاعر', supervisors:['u9'], color:'#3b2f1e'},
  {id:'k4', company:'c1', ar:'عمرة رمضان', en:'Ramadan Umrah', season:'رمضان 1448', seasonEn:'Ramadan 1448', type:'umrah', pkg:'العشر الأواخر', capacity:300, status:'running', loc:'مكة · المدينة', supervisors:['u10'], color:'#1F4F45'},
  {id:'k5', company:'c1', ar:'عمرة منتصف العام', en:'Mid-year Umrah', season:'1448', seasonEn:'1448', type:'umrah', pkg:'7 أيام', capacity:200, status:'ended', loc:'مكة', supervisors:['u4'], color:'#4a3b28'},
  {id:'k6', company:'c2', ar:'حملة النور الأولى', en:'Al-Noor First Campaign', season:'حج 1448', seasonEn:'Hajj 1448', type:'hajj', pkg:'الاقتصادية', capacity:300, status:'open', loc:'مكة · المشاعر', supervisors:['u22'], color:'#0F2E33'}
];
const FILL = {k1:984,k2:600,k3:388,k4:300,k5:200,k6:296};
const campaignFill = FILL;

/* ---------------- Roles & permissions ---------------- */
const PERMS = [
  ['dashboard.view','لوحة التحكم','Dashboard'],
  ['companies.manage','إدارة الشركات','Manage companies'],
  ['users.manage','المستخدمون والصلاحيات','Users & permissions'],
  ['campaigns.view','عرض الحملات','View campaigns'],
  ['campaigns.manage','إدارة الحملات','Manage campaigns'],
  ['pilgrims.view','عرض الحجاج','View pilgrims'],
  ['pilgrims.manage','إضافة وتعديل الحجاج','Add & edit pilgrims'],
  ['pilgrims.import','استيراد وتصدير','Import & export'],
  ['documents.view','المستندات','Documents'],
  ['housing.manage','السكن والتوزيع','Housing'],
  ['transport.manage','النقل والحافلات','Transport'],
  ['tafweej.manage','التفويج والحضور','Grouping & attendance'],
  ['health.view','الملف الصحي (عرض)','Health record (view)'],
  ['health.manage','الملف الصحي (تعديل)','Health record (edit)'],
  ['qr.manage','البطاقات ورموز QR','Cards & QR'],
  ['reports.view','التقارير','Reports'],
  ['audit.view','سجل التدقيق','Audit log'],
  ['integrations.view','الربط والاستيراد','Integrations'],
  ['billing.view','الاشتراك والفواتير','Subscription & billing'],
  ['settings.manage','الإعدادات','Settings'],
  ['tasks.view','المهام والإشعارات','Tasks & notifications'],
  ['finance.view','المالية والعقود','Finance & contracts'],
  ['crm.view','التسويق والولاء','Marketing & loyalty'],
  ['field.manage','الإعاشة والأمتعة والمخزون','Catering, luggage & inventory'],
  ['service.manage','الرسائل والبلاغات والرضا','Messages, tickets & feedback'],
  ['sos.manage','مركز الطوارئ','Emergency center'],
  ['staff.manage','الموظفون الموسميون','Seasonal staff'],
  ['ai.view','مركز الذكاء الاصطناعي','AI center'],
  ['app.pilgrim','تطبيق الحاج','Pilgrim app'],
  ['app.driver','تطبيق السائق','Driver app'],
  ['app.family','بوابة الأهل','Family portal']
];
const ADMIN_SET = ['finance.view','crm.view','field.manage','service.manage','sos.manage','staff.manage','ai.view','dashboard.view','users.manage','campaigns.view','campaigns.manage','pilgrims.view','pilgrims.manage','pilgrims.import','documents.view','housing.manage','transport.manage','tafweej.manage','qr.manage','reports.view','audit.view','integrations.view','billing.view','settings.manage','tasks.view'];
const roles = {
  super_admin:{ar:'مدير النظام',en:'System administrator',perms:['dashboard.view','companies.manage','users.manage','campaigns.view','audit.view','integrations.view','billing.view','settings.manage','reports.view','tasks.view']},
  company_admin:{ar:'مدير الشركة',en:'Company manager',perms:ADMIN_SET},
  campaign_manager:{ar:'مدير الحملة',en:'Campaign manager',perms:ADMIN_SET.filter(p=>!['billing.view','users.manage','integrations.view','finance.view'].includes(p))},
  admin_supervisor:{ar:'المشرف الإداري',en:'Administrative supervisor',perms:['field.manage','service.manage','sos.manage','dashboard.view','campaigns.view','pilgrims.view','documents.view','tafweej.manage','tasks.view','qr.manage']},
  registrar:{ar:'موظف التسجيل',en:'Registration officer',perms:['crm.view','dashboard.view','campaigns.view','pilgrims.view','pilgrims.manage','pilgrims.import','documents.view','tasks.view']},
  housing:{ar:'مسؤول السكن',en:'Housing officer',perms:['field.manage','dashboard.view','pilgrims.view','housing.manage','tasks.view']},
  transport:{ar:'مسؤول النقل',en:'Transport officer',perms:['field.manage','dashboard.view','pilgrims.view','transport.manage','tasks.view']},
  tafweej:{ar:'مسؤول التفويج',en:'Grouping officer',perms:['field.manage','sos.manage','dashboard.view','pilgrims.view','tafweej.manage','qr.manage','tasks.view']},
  doctor:{ar:'الطبيب',en:'Doctor',perms:['sos.manage','dashboard.view','health.view','health.manage','tasks.view']},
  nurse:{ar:'الممرض',en:'Nurse',perms:['sos.manage','dashboard.view','health.view','tasks.view']},
  medical_records:{ar:'مسؤول الملفات الطبية',en:'Medical records officer',perms:['dashboard.view','health.view','tasks.view']},
  pilgrim:{ar:'حاج',en:'Pilgrim',perms:['app.pilgrim']},
  driver:{ar:'سائق',en:'Driver',perms:['app.driver']},
  family:{ar:'أهل الحاج',en:'Pilgrim family',perms:['app.family']},
  reports:{ar:'موظف التقارير',en:'Reports officer',perms:['ai.view','dashboard.view','campaigns.view','reports.view','tasks.view']}
};

/* ---------------- Users (demo accounts: password for all = Mcdc@2026) ---------------- */
const users = [
  {id:'u1', company:null, role:'super_admin', ar:'عبدالعزيز الثبيتي', en:'Abdulaziz Al-Thubaiti', email:'admin@mcdc-hajj.demo', title:'مدير النظام'},
  {id:'u2', company:'c1', role:'company_admin', ar:'مازن العمري', en:'Mazen Al-Omari', email:'manager@mcdc-hajj.demo', title:'مدير الشركة'},
  {id:'u3', company:'c1', role:'campaign_manager', ar:'سلمان الحربي', en:'Salman Al-Harbi', email:'campaign@mcdc-hajj.demo', title:'مدير حملة الرحمة'},
  {id:'u4', company:'c1', role:'admin_supervisor', ar:'فيصل العتيبي', en:'Faisal Al-Otaibi', email:'supervisor@mcdc-hajj.demo', title:'مشرف فوج 4'},
  {id:'u5', company:'c1', role:'registrar', ar:'ريم القرني', en:'Reem Al-Qarni', email:'register@mcdc-hajj.demo', title:'موظفة التسجيل'},
  {id:'u6', company:'c1', role:'housing', ar:'فهد الشمري', en:'Fahad Al-Shammari', email:'housing@mcdc-hajj.demo', title:'مسؤول السكن'},
  {id:'u7', company:'c1', role:'transport', ar:'ماجد العنزي', en:'Majed Al-Anazi', email:'transport@mcdc-hajj.demo', title:'مسؤول النقل'},
  {id:'u8', company:'c1', role:'doctor', ar:'د. هالة السبيعي', en:'Dr. Hala Al-Subaie', email:'doctor@mcdc-hajj.demo', title:'طبيبة الحملة'},
  {id:'u9', company:'c1', role:'tafweej', ar:'سامي الحربي', en:'Sami Al-Harbi', email:'tafweej@mcdc-hajj.demo', title:'مسؤول التفويج'},
  {id:'u10', company:'c1', role:'admin_supervisor', ar:'ليلى المطيري', en:'Layla Al-Mutairi', email:'supervisor2@mcdc-hajj.demo', title:'مشرفة قسم النساء'},
  {id:'u11', company:'c1', role:'nurse', ar:'عزيز الدوسري', en:'Aziz Al-Dosari', email:'nurse@mcdc-hajj.demo', title:'ممرض'},
  {id:'u12', company:'c1', role:'reports', ar:'هيا البقمي', en:'Haya Al-Buqami', email:'reports@mcdc-hajj.demo', title:'موظفة التقارير'},
  {id:'u21', company:'c2', role:'company_admin', ar:'ناصر اليامي', en:'Nasser Al-Yami', email:'manager@alnoor.demo', title:'مدير مؤسسة النور'},
  {id:'u30', company:'c1', role:'pilgrim', ar:'عبدالله محمد العتيبي', en:'Abdullah M. Al-Otaibi', email:'pilgrim@mcdc-hajj.demo', title:'حاج · حملة الرحمة', pilgrim:'SHOWCASE'},
  {id:'u31', company:'c1', role:'driver', ar:'ماجد العنزي', en:'Majed Al-Anazi', email:'driver@mcdc-hajj.demo', title:'سائق الحافلة 14', bus:14},
  {id:'u32', company:'c1', role:'family', ar:'سعد عبدالله العتيبي', en:'Saad A. Al-Otaibi', email:'family@mcdc-hajj.demo', title:'ابن الحاج', pilgrim:'SHOWCASE'},
  {id:'u22', company:'c2', role:'admin_supervisor', ar:'بندر السهلي', en:'Bandar Al-Sahli', email:'supervisor@alnoor.demo', title:'مشرف'}
];
const DEMO_PASSWORD = 'Mcdc@2026';
const STAFF_PLAN = [['admin_supervisor','sup',30,'مشرف فوج','Group supervisor'],['doctor','doc',5,'طبيب ميداني','Field doctor'],['nurse','nurse',10,'ممرض ميداني','Field nurse'],['registrar','reg',6,'موظف تسجيل','Registration officer'],['housing','house',5,'مشرف سكن','Housing supervisor'],['transport','trans',5,'مشرف نقل','Transport supervisor'],['tafweej','taf',6,'منسق تفويج','Grouping coordinator'],['admin_supervisor','fsup',12,'مشرفة قسم النساء','Women section supervisor']];
let uid = 100;
STAFF_PLAN.forEach(([r, key, n, ttl, ttlEn]) => { for (let i = 1; i <= n; i++) { const fem = key === 'fsup' || (key === 'nurse' && i % 2 === 0); const a = fem ? pick(FEMALE) : pick(MALE), b = pick(FAMILY);
  users.push({id:'u' + (uid++), company:'c1', role:r, ar:(r === 'doctor' ? 'د. ' : '') + `${a[0]} ${b[0]}`, en:(r === 'doctor' ? 'Dr. ' : '') + `${a[1]} ${b[1]}`, email:`${key}${pad(i,2)}@mcdc-hajj.demo`, title:ttl, titleEn:ttlEn}); } });
for (let i = 1; i <= 6; i++) { const a = pick(MALE), b = pick(FAMILY); users.push({id:'u' + (uid++), company:'c2', role: i === 1 ? 'registrar' : 'admin_supervisor', ar:`${a[0]} ${b[0]}`, en:`${a[1]} ${b[1]}`, email:`staff${i}@alnoor.demo`, title: i === 1 ? 'موظف تسجيل' : 'مشرف فوج'}); }
const SUPS = users.filter(u => u.company === 'c1' && u.role === 'admin_supervisor' && u.id !== 'u10').map(u => u.id);
const SUPS2 = users.filter(u => u.company === 'c2' && u.role === 'admin_supervisor').map(u => u.id);

/* ---------------- Housing ---------------- */
const hotels = [
  {id:'h1', company:'c1', ar:'برج الضيافة', en:'Al-Diyafa Tower', city:'مكة المكرمة', floors:[3,4,5,6,7,8,9,10,11,12,13,14], roomsPerFloor:20, beds:4},
  {id:'h2', company:'c1', ar:'فندق دار الهجرة', en:'Dar Al-Hijra Hotel', city:'المدينة المنورة', floors:[2,3,4,5,6,7,8,9,10], roomsPerFloor:20, beds:4},
  {id:'h3', company:'c1', ar:'مخيم منى · مربع 48', en:'Mina Camp · Block 48', city:'منى', floors:[1,2], roomsPerFloor:15, beds:20},
  {id:'h5', company:'c1', ar:'فندق النخيل', en:'Al-Nakheel Hotel', city:'مكة المكرمة', floors:[2,3,4,5,6], roomsPerFloor:10, beds:4},
  {id:'h4', company:'c2', ar:'فندق النور', en:'Al-Noor Hotel', city:'مكة المكرمة', floors:[3,4,5,6,7,8,9], roomsPerFloor:11, beds:4}
];
const rooms = [];
hotels.forEach(h => h.floors.forEach(f => { for (let r = 1; r <= h.roomsPerFloor; r++) rooms.push({id:`${h.id}-${f}${pad(r,2)}`, hotel:h.id, company:h.company, floor:f, no:`${f}${pad(r,2)}`, beds:h.beds, gender: (r % 2 === 0 ? 'f' : 'm'), occ:[]}); }));

/* ---------------- Transport ---------------- */
const drivers = [];
const buses = [];
for (let i = 1; i <= 60; i++) {
  const n = pick(MALE), f = pick(FAMILY);
  drivers.push({id:'d'+i, company:'c1', ar:`${n[0]} ${f[0]}`, en:`${n[1]} ${f[1]}`, license:'L-'+int(100000,999999), mobile:'05' + int(10000000, 99999999), status: rnd() > .1 ? 'confirmed' : 'pending'});
  buses.push({id:'b'+i, company:'c1', no:i, plate:`${pick(['أ ب ج','ر س ع','ك م ن','د هـ و'])} ${int(1000,9999)}`, seats: 49, driver:'d'+i, supervisor: pick(['u4','u9','u10']), occ:[]});
}
for (let i = 1; i <= 7; i++) { const n = pick(MALE), f = pick(FAMILY); drivers.push({id:'d9' + i, company:'c2', ar:`${n[0]} ${f[0]}`, en:`${n[1]} ${f[1]}`, license:'L-' + int(100000,999999), mobile:'05' + int(10000000, 99999999), status:'confirmed'});
  buses.push({id:'b9' + i, company:'c2', no:i, plate:`ن و ر ${1440 + i}`, seats:49, driver:'d9' + i, supervisor:'u22', occ:[]}); }
const TRIP_ST = ['on_road','delayed','scheduled','scheduled','arrived'];
const trips = [
  {id:'t1', time:'06:00', from:'برج الضيافة', fromEn:'Al-Diyafa Tower', to:'مخيم منى', toEn:'Mina camp', bus:12, driver:'d12', pax:'48/48', status:'on_road'},
  {id:'t2', time:'07:15', from:'برج الضيافة', fromEn:'Al-Diyafa Tower', to:'مخيم منى', toEn:'Mina camp', bus:14, driver:'d14', pax:'45/48', status:'delayed'},
  {id:'t3', time:'08:00', from:'دار الهجرة', fromEn:'Dar Al-Hijra', to:'مخيم منى', toEn:'Mina camp', bus:18, driver:'d18', pax:'47/49', status:'scheduled'},
  {id:'t4', time:'08:45', from:'فندق النخيل', fromEn:'Al-Nakheel Hotel', to:'مخيم منى', toEn:'Mina camp', bus:16, driver:'d16', pax:'44/48', status:'scheduled'},
  {id:'t5', time:'09:50', from:'فندق النخيل', fromEn:'Al-Nakheel Hotel', to:'مخيم منى', toEn:'Mina camp', bus:17, driver:'d17', pax:'48/48', status:'scheduled'},
  {id:'t6', time:'11:00', from:'مخيم منى', fromEn:'Mina camp', to:'جسر الجمرات', toEn:'Jamarat Bridge', bus:3, driver:'d3', pax:'49/49', status:'arrived'}
].map(t => ({...t, company:'c1'}));
// full day schedule: every bus runs 2–3 legs on Tarwiyah day
const LEGS = [['برج الضيافة','Al-Diyafa Tower','مخيم منى','Mina camp'],['فندق النخيل','Al-Nakheel Hotel','مخيم منى','Mina camp'],['دار الهجرة','Dar Al-Hijra','مخيم منى','Mina camp'],['مخيم منى','Mina camp','جسر الجمرات','Jamarat Bridge'],['مخيم منى','Mina camp','المسجد الحرام','Masjid al-Haram'],['جسر الجمرات','Jamarat Bridge','مخيم منى','Mina camp']];
for (let b = 1; b <= 55; b++) { if ([3,12,14,16,17,18].includes(b)) continue; const legs = b % 3 === 0 ? 3 : 2;
  for (let l = 0; l < legs; l++) { const h = 5 + l * 5 + (b % 5), m = pick(['00','15','30','45']); const lg = LEGS[b <= 21 ? (l ? 3 + (b % 3) : 0) : b <= 34 ? (l ? 5 : 3) : b <= 50 ? (l ? 4 : 2) : (l ? 3 : 1)];
    trips.push({id:`t${b}-${l}`, company:'c1', time:`${pad(h,2)}:${m}`, from:lg[0], fromEn:lg[1], to:lg[2], toEn:lg[3], bus:b, driver:'d' + b, pax:`${int(40,49)}/49`, status: h < 9 ? (rnd() < .85 ? 'arrived' : 'on_road') : h < 12 ? pick(['on_road','on_road','delayed','arrived']) : 'scheduled'}); } }
trips.sort((a, b) => a.time.localeCompare(b.time));
for (let i = 1; i <= 7; i++) trips.push({id:'t9' + i, company:'c2', time:`0${6 + (i % 3)}:${pick(['00','30'])}`, from:'فندق النور', fromEn:'Al-Noor Hotel', to:'مخيم منى', toEn:'Mina camp', bus:i, driver:'d9' + i, pax:`${int(38,47)}/49`, status: pick(['on_road','scheduled','arrived'])});

/* ---------------- Groups (أفواج) ---------------- */
const groups = [];
const GPLAN = [['k1','c1',24],['k2','c1',15],['k3','c1',10],['k4','c1',8],['k5','c1',5]];
let gi = 1, sI = 0;
GPLAN.forEach(([k, co, n]) => { for (let g = 1; g <= n; g++) { groups.push({id:'g' + gi, company:co, campaign:k, no:g, ar:`فوج ${g}`, en:`Group ${g}`, supervisor: SUPS[sI++ % SUPS.length], point: pick(['بوابة البرج الشمالية','بهو الفندق','المدخل 3','بوابة المخيم 2','البوابة الجنوبية']), time: pick(['05:30','06:00','06:30','07:00']), present:0, total:0}); gi++; } });
groups.find(g => g.id === 'g4').supervisor = 'u4'; groups.find(g => g.id === 'g2').supervisor = 'u10';
for (let g = 0; g < 7; g++) groups.push({id:'g9' + g, company:'c2', campaign:'k6', no:g + 1, ar:`فوج ${g + 1}`, en:`Group ${g + 1}`, supervisor: g === 0 ? 'u22' : SUPS2[g % SUPS2.length], point:'بهو الفندق', time: pick(['06:00','06:30']), present:0, total:0});

/* ---------------- Pilgrims ---------------- */
const pilgrims = [];
const medical = {};
const CONDITIONS = [['السكري النوع الثاني','Type 2 diabetes'],['ارتفاع ضغط الدم','Hypertension'],['الربو','Asthma'],['أمراض القلب','Heart disease'],['قصور كلوي','Kidney disease'],['خشونة الركبة','Knee osteoarthritis']];
const ALLERGIES = [['البنسلين','Penicillin'],['الفول السوداني','Peanuts'],['الأسبرين','Aspirin'],['المأكولات البحرية','Seafood'],['اللاتكس','Latex']];
const MEDS = [['ميتفورمين','Metformin','500 ملغ','مرتين يومياً'],['أملوديبين','Amlodipine','5 ملغ','مرة يومياً'],['أسبرين','Aspirin','81 ملغ','مرة يومياً'],['إنسولين','Insulin','10 وحدات','قبل العشاء'],['فنتولين','Ventolin','بخاخ','عند الحاجة'],['أتورفاستاتين','Atorvastatin','20 ملغ','مساءً']];
const BLOOD = ['O+','A+','B+','AB+','O-','A-','B-'];
const DOCTORS = ['د. هالة السبيعي','د. عمر الجهني'];

function makePilgrim(i, company, campaign, gender, base) {
  const fn = gender === 'm' ? pick(MALE) : pick(FEMALE);
  const mid = pick(MALE), fam = base && base.fam || pick(FAMILY);
  const nat = base && base.nat || natPick();
  const pkg = PACKAGES[campaign === 'k1' ? (rnd() > .35 ? 2 : 1) : campaign === 'k2' ? 0 : int(0,2)];
  const age = int(24, 82);
  const statusR = rnd();
  const status = statusR < .62 ? 'approved' : statusR < .78 ? 'complete' : statusR < .92 ? 'incomplete' : statusR < .97 ? 'draft' : 'suspended';
  const paidR = rnd();
  const paid = status === 'draft' ? 0 : paidR < .7 ? pkg.price : paidR < .92 ? Math.round(pkg.price * pick([.4,.6,.75]) / 100) * 100 : 0;
  const docs = DOC_TYPES.map(d => {
    let st = status === 'approved' ? 'valid' : pick(['valid','valid','valid','review','missing']);
    if (status === 'draft') st = pick(['missing','missing','review']);
    let exp = d.exp ? `20${int(27,33)}-${pad(int(1,12),2)}-${pad(int(1,28),2)}` : null;
    if (d.id === 'passport' && rnd() < .05) { exp = `2027-0${int(2,5)}-${pad(int(1,28),2)}`; st = 'expiring'; }
    return {type:d.id, status:st, expiry:exp, uploaded: st !== 'missing' ? `2026-${pad(int(8,12),2)}-${pad(int(1,20),2)}` : null, by: st !== 'missing' ? pick(['ريم القرني','الحاج (من التطبيق)','سلمان الحربي']) : null};
  });
  const p = {
    id: 'p' + i, code: `MC-1448-${pad(i,5)}`, company, campaign,
    nameAr: `${fn[0]} ${mid[0]} ${fam[0]}`, nameEn: `${fn[1]} ${mid[1]} ${fam[1]}`, fam, gender,
    nat, natAr: nat[0], natEn: nat[1],
    dob: `${2026 - age}-${pad(int(1,12),2)}-${pad(int(1,28),2)}`, age,
    passport: (nat[1] === 'Saudi Arabia' ? 'S' : nat[1].slice(0,1).toUpperCase()) + int(1000000, 9999999),
    nid: (nat[1] === 'Saudi Arabia' ? '1' : '2') + int(100000000, 999999999),
    mobile: '05' + int(10000000, 99999999), city: pick(CITIES),
    emergency: {name: `${pick(MALE)[0]} ${fn[0] === 'x' ? '' : fam[0]}`, rel: pick(RELS), mobile: '05' + int(10000000, 99999999)},
    nusuk: rnd() > .25 ? 'NSK-' + int(10000000, 99999999) : null,
    pkg: pkg.id, total: pkg.price, paid, payMethod: paid ? pick(['مدى','Apple Pay','تحويل بنكي','بطاقة ائتمانية']) : '—',
    status, docs, group: null, room: null, bus: null, seat: null, mahram: null,
    created: `2026-${pad(int(7,12),2)}-${pad(int(1,22),2)}`, regBy: pick(['ريم القرني','صفحة التسجيل','استيراد Excel']),
    card: {token: rnd().toString(36).slice(2,10) + rnd().toString(36).slice(2,8), status:'active', version:1}
  };
  pilgrims.push(p);
  // medical (~45%)
  if (rnd() < .45 || age > 65) {
    const conds = []; const nC = age > 60 ? int(1,3) : int(0,1);
    for (let c = 0; c < nC; c++) { const x = pick(CONDITIONS); if (!conds.find(y => y[0] === x[0])) conds.push(x); }
    const alg = rnd() < .25 ? [pick(ALLERGIES)] : [];
    const meds = conds.length ? conds.map(() => pick(MEDS)).filter((v,i,a)=>a.indexOf(v)===i) : [];
    const visits = [];
    for (let v = 0; v < int(0,3); v++) visits.push({date:`${pick([5,6,7,8])} ذو الحجة`, time:`${pad(int(6,22),2)}:${pick(['00','15','30','45'])}`, doctor:pick(DOCTORS), complaint:pick(['إرهاق ودوخة','صداع واحتقان','ارتفاع سكر 210','ارتفاع ضغط 158/96','التواء في الكاحل','إجهاد حراري خفيف']), action:pick(['محاليل وراحة','قياس ومتابعة','تعديل جرعة الدواء','ضماد ومسكن','إحالة لمستشفى منى']), loc:pick(['عيادة مخيم منى','عيادة البرج','زيارة في الغرفة'])});
    medical[p.id] = {blood: pick(BLOOD), conditions: conds, allergies: alg, meds: meds.map(m => ({ar:m[0], en:m[1], dose:m[2], freq:m[3], by:pick(DOCTORS), status:pick(['منتظم','منتظم','منتظم','تحت المراقبة'])})), visits,
      vitals:{bp:`${int(112,162)}/${int(70,98)}`, sugar:int(90,240), pulse:int(64,104), temp:(36 + rnd()*1.4).toFixed(1), spo2:int(93,99)},
      risk: age > 70 || conds.length > 1 ? 'high' : conds.length ? 'medium' : 'low', updated:`2026-12-${pad(int(1,21),2)} ${pad(int(8,20),2)}:${pick(['05','20','40'])}`, updatedBy: pick(DOCTORS)};
  }
  return p;
}

let idx = 101;
function genCampaign(k, co, n, startIdx) {
  let c = 0, i = startIdx;
  while (c < n) {
    const head = makePilgrim(i++, co, k, 'm'); c++;
    if (c < n && rnd() < .6) { const w = makePilgrim(i++, co, k, 'f', {fam: head.fam, nat: head.nat}); w.mahram = head.id; head.mahram = w.id; c++; }
    while (c < n && rnd() < .38) { makePilgrim(i++, co, k, rnd() > .5 ? 'm' : 'f', {fam: head.fam, nat: head.nat}); c++; }
  }
  return i;
}
for (const k of ['k1','k2','k3','k4','k5']) idx = genCampaign(k, 'c1', FILL[k], idx);
genCampaign('k6', 'c2', FILL.k6, 5000);

// Fixed showcase pilgrim (as in the concept)
const showcase = pilgrims.find(p => p.campaign === 'k1' && p.gender === 'm');
Object.assign(showcase, {nameAr:'عبدالله محمد العتيبي', nameEn:'Abdullah Mohammed Al-Otaibi', fam:FAMILY[0], code:'MC-1448-00127', nat:NATS[0], natAr:'السعودية', natEn:'Saudi Arabia', age:54, dob:'1972-03-14', status:'approved', paid:24900, total:24900, pkg:'gold', city:CITIES[0], emergency:{name:'سعد عبدالله العتيبي', rel:RELS[0], mobile:'0503218640'}});
showcase.docs.forEach(d => { d.status = 'valid'; if (!d.uploaded) { d.uploaded = '2026-11-02'; d.by = 'ريم القرني'; } });
medical[showcase.id] = {blood:'O+', conditions:[CONDITIONS[0],CONDITIONS[1]], allergies:[ALLERGIES[0],ALLERGIES[1]], meds:[{ar:'ميتفورمين',en:'Metformin',dose:'500 ملغ',freq:'مرتين يومياً',by:'د. هالة السبيعي',status:'منتظم'},{ar:'أملوديبين',en:'Amlodipine',dose:'5 ملغ',freq:'مرة يومياً',by:'د. هالة السبيعي',status:'منتظم'},{ar:'أسبرين',en:'Aspirin',dose:'81 ملغ',freq:'مرة يومياً',by:'طبيب الأسرة',status:'تحت المراقبة'}], visits:[{date:'8 ذو الحجة',time:'10:40',doctor:'د. هالة السبيعي',complaint:'إرهاق خفيف بعد الوصول',action:'محاليل فموية وراحة',loc:'عيادة مخيم منى'},{date:'7 ذو الحجة',time:'21:15',doctor:'د. عمر الجهني',complaint:'سكر 182 بعد العشاء',action:'تعديل توقيت الجرعة',loc:'عيادة البرج'}], vitals:{bp:'138/88',sugar:146,pulse:82,temp:'36.9',spo2:97}, risk:'medium', updated:'2026-12-21 10:40', updatedBy:'د. هالة السبيعي'};
const SHOWCASE_ID = showcase.id;

// Assign groups / rooms / buses for every campaign (system running at full capacity)
const PID = {}; pilgrims.forEach(p => PID[p.id] = p);
const CAMP_PLAN = {k1:['h1',1,21,'c1'], k2:['h3',22,34,'c1'], k3:['h2',35,43,'c1'], k4:['h2',44,50,'c1'], k5:['h5',51,55,'c1'], k6:['h4',1,7,'c2']};
rooms.forEach(r => r.gender = null);
Object.entries(CAMP_PLAN).forEach(([k, [hid, b0, b1, co]]) => {
  const P = pilgrims.filter(p => p.campaign === k && !['draft','suspended'].includes(p.status));
  const G = groups.filter(g => g.campaign === k);
  P.forEach((p, i) => { p.group = G[Math.floor(i * G.length / P.length)].id; });
  const R = rooms.filter(r => r.hotel === hid); let cur = null;
  [...P.filter(p => p.gender === 'm'), ...P.filter(p => p.gender === 'f')].forEach(p => {
    if (rnd() < .025) return;                                   // ~2.5% still awaiting housing
    if (!cur || cur.gender !== p.gender || cur.occ.length >= cur.beds) cur = R.find(r => !r.occ.length && r.gender === null) || null;
    if (!cur) return; cur.gender = p.gender; cur.occ.push(p.id); p.room = cur.id;
  });
  const BB = buses.filter(b => b.company === co && b.no >= b0 && b.no <= b1);
  P.forEach((p, i) => { const b = BB[Math.floor(i * BB.length / P.length)]; if (b.occ.length < b.seats) { b.occ.push(p.id); p.bus = b.id; p.seat = b.occ.length; } });
});
rooms.forEach(r => { if (r.gender === null) r.gender = r.no.endsWith('2') || r.no.endsWith('6') ? 'f' : 'm'; });
// showcase specific: room 312, group 4, bus 12 seat 7
(function(){
  const clash = pilgrims.find(p => p.code === 'MC-1448-00127' && p !== showcase); if (clash) clash.code = 'MC-1448-00101';
  const r = rooms.find(r => r.id === 'h1-312');
  const old = rooms.find(x => x.id === showcase.room); if (old) old.occ = old.occ.filter(x => x !== showcase.id);
  if (r.gender !== 'm') { r.occ.forEach(id => PID[id].room = null); r.occ = []; r.gender = 'm'; }
  if (r.occ.length >= r.beds) { PID[r.occ.pop()].room = null; }
  r.occ.unshift(showcase.id); showcase.room = r.id; showcase.group = 'g4';
  const ob = buses.find(x => x.id === showcase.bus); if (ob) { ob.occ = ob.occ.filter(x => x !== showcase.id); ob.occ.forEach((id, i) => PID[id].seat = i + 1); }
  const b = buses.find(b => b.no === 12 && b.company === 'c1'); if (b.occ.length >= b.seats) { const out = PID[b.occ.pop()]; out.bus = null; out.seat = null; }
  b.occ.splice(6, 0, showcase.id); b.occ.forEach((id, i) => { PID[id].bus = b.id; PID[id].seat = i + 1; });
})();
groups.forEach(g => { const m = pilgrims.filter(p => p.group === g.id); g.total = m.length; g.present = Math.max(0, m.length - int(0, 6)); g.members = m.map(p => p.id); });

// intentional duplicates for detection demo
(function(){ const a = pilgrims.find(p=>p.campaign==='k1'&&p.status==='incomplete'); const b = makePilgrim(idx++, 'c1', 'k1', a.gender); b.nameAr = a.nameAr; b.nameEn = a.nameEn; b.passport = a.passport; b.dob = a.dob; b.status='draft';
  const c = pilgrims.find(p=>p.campaign==='k1'&&p.status==='complete'&&p.id!==a.id); const d = makePilgrim(idx++, 'c1', 'k1', c.gender); d.nameAr = c.nameAr; d.nameEn = c.nameEn; d.dob = c.dob; d.status='draft'; })();

/* ---------------- Tasks / notifications ---------------- */
const tasks = [
  {id:'tk1', company:'c1', title:'تسليم أساور الفوج 4', en:'Hand out Group 4 wristbands', dept:'التفويج', who:'u9', due:'اليوم', prio:'high', status:'new'},
  {id:'tk2', company:'c1', title:'توزيع غرف الطابق الرابع', en:'Assign 4th-floor rooms', dept:'السكن', who:'u6', due:'غداً', prio:'mid', status:'new'},
  {id:'tk3', company:'c1', title:'طباعة 12 بطاقة بديلة', en:'Print 12 replacement cards', dept:'البطاقات', who:'u4', due:'متأخر ساعتين', prio:'high', status:'new'},
  {id:'tk4', company:'c1', title:'استكمال جوازات 9 حجاج', en:'Complete passports for 9 pilgrims', dept:'المستندات', who:'u5', due:'اليوم', prio:'high', status:'doing'},
  {id:'tk5', company:'c1', title:'تأكيد سائقي حافلات يوم التروية', en:'Confirm Tarwiyah-day bus drivers', dept:'النقل', who:'u7', due:'اليوم', prio:'mid', status:'doing'},
  {id:'tk6', company:'c1', title:'مراجعة الملفات الصحية لكبار السن', en:'Review elderly health records', dept:'الرعاية الصحية', who:'u8', due:'غداً', prio:'mid', status:'doing'},
  {id:'tk7', company:'c1', title:'جرد المخيم الثاني', en:'Inventory of camp 2', dept:'المخزون', who:'u6', due:'تم', prio:'low', status:'done'},
  {id:'tk8', company:'c1', title:'فحص الحافلات قبل التحرك', en:'Inspect buses before departure', dept:'النقل', who:'u7', due:'تم', prio:'low', status:'done'},
  {id:'tk9', company:'c1', title:'اعتماد قائمة الإعاشة', en:'Approve catering menu', dept:'الإعاشة', who:'u3', due:'تم', prio:'low', status:'done'},
  {id:'tk17', company:'c1', title:'اعتماد خطة تفويج يوم عرفة', en:'Approve Arafat-day movement plan', dept:'التفويج', who:'u2', due:'اليوم', prio:'high', status:'new'},
  {id:'tk18', company:'c1', title:'مراجعة تقرير التحصيل الشهري', en:'Review monthly collection report', dept:'المالية', who:'u2', due:'غداً', prio:'mid', status:'doing'},
  {id:'tk19', company:'c1', title:'توقيع عقد الإعاشة الجديد', en:'Sign new catering contract', dept:'العقود', who:'u2', due:'تم', prio:'mid', status:'done'},
  {id:'tk20', company:'c2', title:'استكمال عقود حجاج النور', en:'Complete Al-Noor contracts', dept:'العقود', who:'u21', due:'اليوم', prio:'mid', status:'new'}
];
const notifications = [
  {id:'n1', company:'c1', type:'red', icon:'alert', title:'الحافلة 14 متوقفة منذ 12 دقيقة', en:'Bus 14 stopped for 12 minutes', sub:'طريق منى · تم إبلاغ المشرف', subEn:'Mina road · supervisor notified', time:'قبل 3 د'},
  {id:'n2', company:'c1', type:'amber', icon:'doc', title:'12 جواز سفر تنتهي صلاحيتها خلال 6 أشهر', en:'12 passports expire within 6 months', sub:'المستندات · قسم الجوازات', subEn:'Documents · passports', time:'قبل 20 د'},
  {id:'n3', company:'c1', type:'blue', icon:'home', title:'مخيم منى مربع 48 وصل إلى 96% من السعة', en:'Mina camp block 48 at 96% capacity', sub:'السكن', time:'قبل ساعة'},
  {id:'n4', company:'c1', type:'ok', icon:'check', title:'اكتمل استيراد 312 حاجاً من ملف Excel', en:'Imported 312 pilgrims from Excel', sub:'الاستيراد · 298 ناجح · 9 مكرر · 5 أخطاء', subEn:'Import · 298 ok · 9 duplicates · 5 errors', time:'اليوم 09:12'},
  {id:'n5', company:'c1', type:'gold', icon:'bus', title:'لم يؤكد السائق ماجد العنزي رحلة 07:15', en:'Driver Majed Al-Anazi has not confirmed the 07:15 trip', sub:'النقل', time:'أمس'},
  {id:'n20', company:'c2', type:'amber', icon:'doc', title:'5 عقود بانتظار التوقيع', en:'5 contracts awaiting signature', sub:'العقود', time:'اليوم'}
];

/* ---------------- Audit log (seed) ---------------- */
const audit = [
  {t:'2026-12-22 09:41:12', company:'c1', user:'u5', action:'pilgrim.view', target:'MC-1448-00127', result:'ok', ip:'10.0.4.21'},
  {t:'2026-12-22 09:38:05', company:'c1', user:'u4', action:'card.scan', target:'MC-1448-00218', result:'ok', ip:'10.0.4.55'},
  {t:'2026-12-22 09:30:22', company:'c1', user:'u7', action:'health.view', target:'MC-1448-00194', result:'denied', ip:'10.0.4.31'},
  {t:'2026-12-22 09:22:47', company:'c1', user:'u3', action:'pilgrims.export', target:'1,240 سجل', result:'ok', ip:'10.0.4.12'},
  {t:'2026-12-22 09:15:30', company:'c1', user:'u8', action:'health.update', target:'MC-1448-00127', result:'ok', ip:'10.0.4.40'},
  {t:'2026-12-22 09:02:11', company:'c1', user:'u6', action:'room.assign', target:'غرفة 312', result:'ok', ip:'10.0.4.18'},
  {t:'2026-12-22 08:51:09', company:'c1', user:'u2', action:'card.revoke', target:'MC-1448-00504', result:'ok', ip:'10.0.4.10'},
  {t:'2026-12-22 08:40:44', company:'c2', user:'u21', action:'auth.login', target:'—', result:'ok', ip:'10.8.1.3'},
  {t:'2026-12-22 08:12:03', company:null, user:'u1', action:'company.update', target:'مؤسسة الإحسان', result:'ok', ip:'10.0.0.2'}
];

/* ---------------- Integrations / imports / invoices ---------------- */
const integrations = [
  {id:'nusuk', ar:'نسك', en:'Nusuk', desc:'بيانات الحجاج والتصاريح', status:'pending', note:'بانتظار الاعتماد الرسمي'},
  {id:'moh', ar:'وزارة الحج والعمرة', en:'Ministry of Hajj & Umrah', desc:'الحملات والتراخيص', status:'pending', note:'بانتظار الاعتماد الرسمي'},
  {id:'nafath', ar:'نفاذ', en:'Nafath', desc:'التحقق من الهوية والتوقيع', status:'pending', note:'بانتظار الاعتماد الرسمي'},
  {id:'pay', ar:'بوابة الدفع', en:'Payment gateway', desc:'مدى · Apple Pay · البطاقات', status:'ready', note:'جاهز · بعد اختيار المزوّد'},
  {id:'sms', ar:'الرسائل النصية وواتساب', en:'SMS & WhatsApp', desc:'إشعارات الحجاج', status:'mock', note:'Mock Adapter للاختبار'},
  {id:'maps', ar:'الخرائط وتتبع الحافلات', en:'Maps & bus tracking', desc:'أجهزة التتبع', status:'ready', note:'جاهز · بعد تركيب الأجهزة'},
  {id:'acc', ar:'المحاسبة', en:'Accounting', desc:'تصدير القيود والفواتير', status:'mock', note:'تصدير ملفات فقط'},
  {id:'weather', ar:'الطقس', en:'Weather', desc:'درجات الحرارة بالساعة', status:'mock', note:'بيانات تجريبية'}
];
const syncLog = [
  {op:'استيراد كشف حجاج', src:'ملف Excel', n:312, res:'298 ناجح · 9 مكرر · 5 أخطاء', resT:'warn', t:'اليوم 09:12'},
  {op:'مطابقة سجلات نسك (Mock)', src:'Mock Adapter', n:226, res:'219 مطابق · 7 غير موجود', resT:'warn', t:'اليوم 08:30'},
  {op:'إرسال إشعارات', src:'الرسائل (Mock)', n:1150, res:'وصل 1,149', resT:'ok', t:'أمس 21:00'},
  {op:'تصدير قيود', src:'المحاسبة', n:86, res:'تم', resT:'ok', t:'أمس 18:00'}
];
const invoices = [
  {no:'INV-1448-014', item:'الباقة الاحترافية · سنوي', amount:'38,000', status:'paid', date:'2026-10-01'},
  {no:'INV-1448-007', item:'مستخدمون إضافيون (5)', amount:'4,250', status:'paid', date:'2026-08-16'},
  {no:'INV-1447-031', item:'الباقة الاحترافية · سنوي', amount:'34,500', status:'paid', date:'2025-10-01'}
];


/* ---------------- Phase-2 datasets (finance, CRM, field, service, staff, AI) ---------------- */
users.forEach(u => { if (u.pilgrim === 'SHOWCASE') u.pilgrim = SHOWCASE_ID; });
{ const d14 = drivers.find(d => d.id === 'd14'), u31 = users.find(u => u.id === 'u31'); if (d14 && u31) { u31.ar = d14.ar; u31.en = d14.en; } }   // driver login = bus 14's driver
pilgrims.forEach(p => { p.trips = p.age > 40 ? int(0, 6) : int(0, 2); p.points = p.trips * 400 + int(0, 380); });
showcase.trips = 5; showcase.points = 2450;
const contracts = {};
pilgrims.forEach((p, i) => { if (p.company !== 'c1') return; const r = rnd(); contracts[p.id] = p.status === 'draft' ? 'notsent' : r < .82 ? 'signed' : r < .93 ? 'sent' : 'opened'; });
contracts[SHOWCASE_ID] = 'signed';
const leads = [
  ['سارة منصور الجهني','Sarah Al-Juhani','registration','new','حج 1448 · الضيافة الذهبية','اليوم 10:20'],['لطيفة عبدالعزيز البقمي','Latifa Al-Buqami','whatsapp','contacted','عمرة رمضان','أمس'],
  ['عمر يحيى العسيري','Omar Al-Asiri','referral','booked','حج 1448 · المميزة','أمس'],['منيرة صالح الدوسري','Munira Al-Dosari','registration','paid','حج 1448 · الاقتصادية','قبل يومين'],
  ['فهد ناصر الشهري','Fahad Al-Shehri','social','new','عمرة منتصف العام','اليوم 08:45'],['هيا خالد العمري','Haya Al-Omari','returning','contacted','حج 1448 · الضيافة الذهبية','اليوم 09:10'],
  ['بندر سعيد الغامدي','Bandar Al-Ghamdi','whatsapp','booked','حج 1448 · المميزة','قبل 3 أيام'],['ريم علي القحطاني','Reem Al-Qahtani','registration','new','عمرة رمضان','اليوم 11:02'],
  ['تركي حمد المطيري','Turki Al-Mutairi','referral','paid','حج 1448 · الضيافة الذهبية','الأسبوع الماضي'],['أسماء فيصل الحربي','Asma Al-Harbi','social','contacted','حج 1448 · الاقتصادية','أمس'],
  ['ناصر عبدالرحمن اليامي','Nasser Al-Yami','returning','new','حج 1448 · المميزة','اليوم 07:30'],['جواهر سلمان الرشيدي','Jawaher Al-Rashidi','registration','booked','عمرة رمضان','قبل يومين']
].map((l, i) => ({id:'l' + (i + 1), company:'c1', ar:l[0], en:l[1], source:l[2], stage:l[3], interest:l[4], last:l[5], mobile:'05' + int(10000000, 99999999), owner: pick(['u5','u3'])}));
const meals = [
  {id:'m1', ar:'الإفطار', en:'Breakfast', time:'05:30 – 07:00', status:'done', served:1186, total:1226},
  {id:'m2', ar:'الغداء', en:'Lunch', time:'12:30 – 14:00', status:'on_way', served:0, total:1226},
  {id:'m3', ar:'العشاء', en:'Dinner', time:'19:30 – 21:00', status:'scheduled', served:0, total:1226}
];
const mealSites = [
  {site:'مخيم منى · مربع 48', siteEn:'Mina camp · block 48', kitchen:'مطابخ الخيار', qty:612, status:'on_way'},
  {site:'مخيم منى · مربع 49', siteEn:'Mina camp · block 49', kitchen:'مطابخ الخيار', qty:398, status:'on_way'},
  {site:'برج الضيافة', siteEn:'Al-Diyafa Tower', kitchen:'مطبخ الفندق', qty:216, status:'preparing'}
];
const bagStages = ['tagged','loaded','on_way','arrived','delivered'];
const bags = pilgrims.filter(p => p.company === 'c1' && ['k1','k2','k3'].includes(p.campaign) && p.room).map((p, i) => ({id:'BG-' + p.code.slice(-5) + '-1', pid:p.id, company:'c1', count: rnd() > .7 ? 2 : 1, stage: i % 397 === 5 ? 'lost' : bagStages[Math.min(4, Math.floor(rnd() * 5.4))], bus: p.bus}));
const inventory = [
  ['خيام مكيفة','Air-conditioned tents','مخيم منى',120,120,0],['أسرّة قابلة للطي','Folding beds','مخيم منى',1240,1226,14],['مياه شرب (كرتون)','Drinking water (cartons)','مستودع العزيزية',960,812,148],
  ['مظلات','Umbrellas','مستودع العزيزية',1380,1266,114],['كراسٍ متحركة','Wheelchairs','مخيم منى',30,27,3],['حقائب الإحرام','Ihram kits','مستودع العزيزية',1250,1240,10],['أجهزة لاسلكي للمشرفين','Supervisor radios','عهدة المشرفين',45,41,4]
].map((x, i) => ({id:'inv' + i, company:'c1', ar:x[0], en:x[1], loc:x[2], total:x[3], used:x[4], left:x[5]}));
const custody = [{who:'u9', item:'جهاز لاسلكي + 2 بطارية', status:'signed'}, {who:'u4', item:'جهاز لاسلكي + كشاف', status:'signed'}, {who:'u10', item:'جهاز لاسلكي', status:'pending'}];
const sosCalls = [
  {id:'s1', company:'c1', pid: pilgrims.find(p => p.campaign === 'k1' && p.gender === 'f').id, type:'lost', loc:'قرب جسر الجمرات · الطابق الأرضي', dist:120, time:'قبل 3 د', status:'open'},
  {id:'s2', company:'c1', pid: pilgrims.find(p => p.campaign === 'k1' && p.age > 70).id, type:'medical', loc:'مخيم منى · خيمة 9', dist:40, time:'قبل 7 د', status:'dispatched'},
  {id:'s3', company:'c1', pid: pilgrims.filter(p => p.campaign === 'k1' && p.gender === 'm')[9].id, type:'lost_item', loc:'الحافلة 15', dist:0, time:'قبل 25 د', status:'open'}
];
const messages = [
  {id:'ms1', company:'c1', title:'تذكير بموعد التحرك إلى منى', to:'فوج 4 · 42 حاجاً', ch:'app,sms', sent:42, read:40, time:'اليوم 21:00'},
  {id:'ms2', company:'c1', title:'موقع المخيم في منى', to:'كل الحجاج · 1,226', ch:'app,whatsapp', sent:1226, read:1180, time:'اليوم 16:30'},
  {id:'ms3', company:'c1', title:'تذكير بالقسط الثالث', to:'137 حاجاً', ch:'sms', sent:137, read:121, time:'أمس'},
  {id:'ms4', company:'c1', title:'تعليمات الإحرام', to:'كل الحجاج', ch:'app', sent:1226, read:1203, time:'قبل يومين'}
];
const tickets = [
  ['حاجة تائهة عن الفوج','lost','high','new','فوج 3 · قرب الجمرات','u4'],['التكييف لا يعمل','ac','mid','new','برج الضيافة · 316','u6'],['طلب تغيير الغرفة','room','low','new','برج الضيافة · 405','u6'],
  ['طلب كرسي متحرك','wheelchair','high','doing','مخيم منى · مدخل 3','u9'],['فقدان حقيبة يد','luggage','mid','doing','الحافلة 14','u7'],['استفسار عن الاستراحة','info','low','doing','مخيم منى','u10'],
  ['وجبة سكري لم تصل','meal','high','done','مخيم منى · مربع 48','u3'],['تعديل رقم الجوال','data','low','done','التطبيق','u5']
].map((x, i) => ({id:'tc' + (i + 1), company:'c1', title:x[0], cat:x[1], prio:x[2], status:x[3], loc:x[4], owner:x[5], pid: pilgrims.filter(p => p.campaign === 'k1')[i * 7].id, age: ['قبل 4 د','قبل 15 د','قبل 40 د','قبل ساعة','قبل ساعتين','قبل 3 س','أمس','أمس'][i], rating: x[3] === 'done' ? (i === 6 ? 4 : 5) : null}));
const feedback = [
  {area:'التنظيم والتفويج', areaEn:'Organisation', score:4.8}, {area:'السكن والنظافة', areaEn:'Housing', score:4.5}, {area:'الوجبات', areaEn:'Meals', score:4.1}, {area:'النقل', areaEn:'Transport', score:4.4}, {area:'تعامل المشرفين', areaEn:'Supervisors', score:4.9}
];
const comments = [
  {pid: pilgrims[12].id, stars:5, text:'التنظيم في يوم عرفة كان ممتازاً، جزاكم الله خيراً', public:true},
  {pid: pilgrims[30].id, stars:4, text:'الوجبات جيدة لكن نتمنى تنويعاً أكثر في العشاء', public:false},
  {pid: pilgrims[44].id, stars:5, text:'المشرف كان متعاوناً جداً والرسائل وصلت بلغتي', public:true}
];
const SHIFTS = ['am','pm','night','off'];
const staff = users.filter(u => u.company === 'c1' && !['pilgrim','driver','family'].includes(u.role)).map(u => ({uid:u.id, company:'c1', shifts: Array.from({length:5}, () => SHIFTS[Math.floor(rnd() * 3.4)]), hours: int(32, 48), present: rnd() > .15}))
  .concat([['منصور الرشيدي','Mansour Al-Rashidi','مشرف ميداني'],['هشام السهلي','Hisham Al-Sahli','مشرف ميداني'],['أمل الجهني','Amal Al-Juhani','مشرفة نساء'],['راشد اليامي','Rashed Al-Yami','عامل خدمات']].map(x => ({name:x[0], nameEn:x[1], title:x[2], company:'c1', shifts: Array.from({length:5}, () => SHIFTS[Math.floor(rnd() * 3.4)]), hours:int(36, 52), present:true})));
const budget = {revenue:24.6, cost:21.5, approved:22.4, lines:[['السكن','Housing',9.8,'#0F2E33'],['النقل','Transport',3.1,'#1F6F5C'],['الإعاشة','Catering',2.9,'#C8A45C'],['المخيمات','Camps',3.4,'#7aa79a'],['الكوادر','Staff',1.2,'#b9a37a'],['أخرى','Other',1.1,'#d9cbb0']]};
const vendors = [
  ['مطابخ الخيار','Al-Khayyar Kitchens','catering','وجبات منى وعرفات',2.9,4.2,'warn'],['نقل الخليج','Gulf Transport','transport','26 حافلة',3.1,4.7,'ok'],['برج الضيافة','Al-Diyafa Tower','housing','96 غرفة · مكة',4.8,4.6,'ok'],
  ['فندق دار الهجرة','Dar Al-Hijra Hotel','housing','80 غرفة · المدينة',2.3,4.5,'ok'],['خيام المشاعر','Mashaer Tents','camps','منى وعرفات',3.6,4.5,'ok'],['مياه زمزم الصحية','Zamzam Healthy Water','supply','مياه ومستلزمات',0.9,4.4,'expiring']
].map((v, i) => ({id:'v' + i, company:'c1', ar:v[0], en:v[1], cat:v[2], scope:v[3], value:v[4], rating:v[5], status:v[6]}));
const aiRecs = [
  {id:'ai1', icon:'bed', title:'إعادة توزيع 9 حجاج على الطابق 3', sub:'يجمع 3 عائلات في غرف متجاورة ويحرر غرفتين في الطابق 4', conf:92, status:'pending'},
  {id:'ai2', icon:'bus', title:'تقديم تحرك الحافلة 15 ربع ساعة', sub:'تجنّب ذروة الازدحام المتوقعة على طريق منى 07:10–07:40', conf:87, status:'pending'},
  {id:'ai3', icon:'doc', title:'تذكير 14 حاجاً بالمستندات الناقصة اليوم', sub:'جوازات وشهادات تطعيم لم تُرفع بعد', conf:81, status:'pending'}
];
const heat = [['06:00',34],['09:00',39],['12:00',44],['14:00',46],['16:00',43],['18:00',38]];


/* ---------------- Full-capacity operations (scaled to the live season) ---------------- */
const C1 = pilgrims.filter(p => p.company === 'c1'), HAJJ = C1.filter(p => ['k1','k2','k3'].includes(p.campaign) && p.status !== 'draft');
const NH = HAJJ.length;
meals.forEach((m, i) => { m.total = NH; m.served = i === 0 ? NH - int(30, 60) : 0; });
mealSites.length = 0;
[['مخيم منى · مربع 48','Mina camp · block 48','مطابخ الخيار',.34,'on_way'],['مخيم منى · مربع 49','Mina camp · block 49','مطابخ الخيار',.28,'on_way'],['مخيم منى · مربع 51','Mina camp · block 51','مطابخ الديار',.18,'preparing'],['برج الضيافة','Al-Diyafa Tower','مطبخ الفندق',.12,'preparing'],['فندق النخيل','Al-Nakheel Hotel','مطبخ الفندق',.08,'delivered']]
  .forEach(x => mealSites.push({site:x[0], siteEn:x[1], kitchen:x[2], qty:Math.round(NH * x[3]), status:x[4]}));
mealSites.push({site:'وجبات خاصة (سكري · نباتي · لين)', siteEn:'Special diets (diabetic · veg · soft)', kitchen:'مطابخ الخيار', qty:Object.values(medical).filter(m => m.conditions.length).length, status:'preparing'});
inventory.length = 0;
[['خيام مكيفة','Air-conditioned tents','مخيم منى',34,32],['أسرّة قابلة للطي','Folding beds','مخيم منى',NH + 80,NH],['مياه شرب (كرتون)','Drinking water (cartons)','مستودع العزيزية',6400,5130],['مظلات','Umbrellas','مستودع العزيزية',2600,2410],['كراسٍ متحركة','Wheelchairs','مخيم منى',90,84],['حقائب الإحرام','Ihram kits','مستودع العزيزية',2600,2488],
 ['أجهزة لاسلكي للمشرفين','Supervisor radios','عهدة المشرفين',80,74],['أساور ذكية','Smart wristbands','عهدة التفويج',2600,2465],['بطاقات حاج مطبوعة','Printed pilgrim cards','مكتب البطاقات',2800,2511],['مراوح رذاذ','Mist fans','مخيم منى',220,214],['حقائب إسعاف أولي','First-aid kits','العيادة',60,51],['محاليل وريدية','IV fluids','العيادة',900,612],['أكياس ثلج','Ice packs','مخيم منى',3000,2140],['سجاد صلاة','Prayer mats','مخيم منى',2600,2520],['شواحن متنقلة','Power banks','عهدة المشرفين',150,139]]
  .forEach((x, i) => inventory.push({id:'inv' + i, company:'c1', ar:x[0], en:x[1], loc:x[2], total:x[3], used:x[4], left:x[3] - x[4]}));
custody.length = 0;
users.filter(u => u.company === 'c1' && ['admin_supervisor','tafweej','transport','housing'].includes(u.role)).forEach((u, i) => custody.push({who:u.id, item: pick(['جهاز لاسلكي + 2 بطارية','جهاز لاسلكي + كشاف','جهاز لاسلكي + شاحن متنقل','جهاز مسح بطاقات + لاسلكي']), status: i % 9 === 4 ? 'pending' : 'signed'}));
const SOS_T = ['lost','medical','lost_item','medical','lost','heat'];
const SOS_L = ['قرب جسر الجمرات · الطابق الأرضي','مخيم منى · خيمة 9','الحافلة 15','طريق المشاة · نفق 3','المسجد الحرام · باب الملك فهد','مخيم منى · مربع 49','عرفات · مخيم 7','جسر الجمرات · الطابق الثاني'];
for (let i = 4; i <= 26; i++) sosCalls.push({id:'s' + i, company:'c1', pid: pick(HAJJ).id, type: pick(SOS_T), loc: pick(SOS_L), dist: int(0, 600), time: i < 9 ? `قبل ${int(8, 55)} د` : i < 16 ? `اليوم ${pad(int(6, 11),2)}:${pick(['05','20','40'])}` : 'أمس', status: i < 7 ? pick(['open','dispatched']) : 'closed'});
messages.length = 0;
[['تذكير بموعد التحرك إلى منى','فوج 4 · 41 حاجاً','app,sms',41,40,'اليوم 21:00'],['موقع المخيم في منى',`كل الحجاج · ${NH}`,'app,whatsapp',NH,NH - 61,'اليوم 16:30'],['تذكير بالقسط الثالث','412 حاجاً','sms',412,377,'أمس'],['تعليمات الإحرام',`كل الحجاج · ${NH}`,'app',NH,NH - 24,'قبل يومين'],
 ['جدول الوجبات ليوم التروية','حملة الرحمة · 984','app',984,951,'اليوم 05:00'],['تنبيه حرارة: تجنبوا الخروج 12–16','كل الحجاج','app,sms',NH,NH - 140,'اليوم 11:30'],['موعد درس أحكام يوم عرفة','حملة السكينة · 600','app',600,544,'اليوم 14:00'],['Bus departure reminder','English speakers · 186','app',186,180,'اليوم 20:30'],
 ['Pengingat keberangkatan bus','Bahasa Indonesia · 248','app,whatsapp',248,239,'اليوم 20:30'],['بس روانگی کی یاد دہانی','اردو · 201','app',201,190,'اليوم 20:30'],['استكمال المستندات الناقصة','97 حاجاً','sms,whatsapp',97,81,'أمس'],['رابط تقييم الخدمة','عمرة رمضان · 300','app',300,262,'الأسبوع الماضي']]
  .forEach((x, i) => messages.push({id:'ms' + (i + 1), company:'c1', title:x[0], to:x[1], ch:x[2], sent:x[3], read:x[4], time:x[5]}));
const TK = [['حاجة تائهة عن الفوج','lost','high'],['التكييف لا يعمل','ac','mid'],['طلب تغيير الغرفة','room','low'],['طلب كرسي متحرك','wheelchair','high'],['فقدان حقيبة يد','luggage','mid'],['استفسار عن الاستراحة','info','low'],['وجبة سكري لم تصل','meal','high'],['تعديل رقم الجوال','data','low'],['تسرب مياه في دورة المياه','ac','mid'],['طلب مرافق لكبير سن','wheelchair','high'],['البطاقة لا تُقرأ','data','low'],['ازدحام عند بوابة المخيم','info','mid']];
const TKL = ['برج الضيافة · ','مخيم منى · خيمة ','فندق النخيل · ','الحافلة '];
for (let i = 9; i <= 74; i++) { const x = pick(TK), st = i < 22 ? 'new' : i < 38 ? 'doing' : 'done'; tickets.push({id:'tc' + i, company:'c1', title:x[0], cat:x[1], prio:x[2], status:st, loc: pick(TKL) + int(1, 60), owner: pick(SUPS.concat(['u6','u7','u3'])), pid: pick(HAJJ).id, age: st === 'new' ? `قبل ${int(2, 50)} د` : st === 'doing' ? `قبل ${int(1, 5)} س` : pick(['أمس','قبل يومين','اليوم']), rating: st === 'done' ? (rnd() < .8 ? 5 : 4) : null}); }
const SRC = ['registration','whatsapp','referral','social','returning'], STG = ['new','contacted','booked','paid'];
const INT = ['حج 1449 · الضيافة الذهبية','حج 1449 · المميزة','حج 1449 · الاقتصادية','عمرة رمضان 1449','عمرة منتصف العام'];
for (let i = 13; i <= 320; i++) { const g = rnd() > .45 ? 'm' : 'f', a = g === 'm' ? pick(MALE) : pick(FEMALE), b = pick(FAMILY);
  leads.push({id:'l' + i, company:'c1', ar:`${a[0]} ${pick(MALE)[0]} ${b[0]}`, en:`${a[1]} ${b[1]}`, source: pick(SRC), stage: STG[Math.min(3, Math.floor(rnd() * 4.6))], interest: pick(INT), last: pick(['اليوم','أمس','قبل يومين','الأسبوع الماضي']), mobile:'05' + int(10000000, 99999999), owner: pick(['u5','u3','u106','u107'])}); }
const CMT = ['التنظيم في يوم عرفة كان ممتازاً، جزاكم الله خيراً','الوجبات جيدة لكن نتمنى تنويعاً أكثر في العشاء','المشرف كان متعاوناً جداً والرسائل وصلت بلغتي','الحافلات كانت في وقتها تماماً','السكن نظيف وقريب من الحرم','نرجو زيادة عدد دورات المياه في المخيم','التطبيق سهّل علينا كل شيء، خاصة البطاقة','الطبيب كان متواجداً دائماً، شكراً','تأخر الغداء يوم التروية قليلاً','خدمة كبار السن ممتازة والكرسي المتحرك وصل بسرعة'];
for (let i = 0; i < 60; i++) comments.push({pid: pick(C1).id, stars: rnd() < .7 ? 5 : rnd() < .7 ? 4 : 3, text: pick(CMT), public: rnd() < .6});
for (let i = 0; i < 160; i++) { const a = rnd() > .3 ? pick(MALE) : pick(FEMALE), b = pick(FAMILY); staff.push({name:`${a[0]} ${b[0]}`, nameEn:`${a[1]} ${b[1]}`, title: pick(['عامل خدمات','عامل خدمات','سائق احتياط','مشرف ميداني','موظف مطبخ','حارس أمن','مسعف','مترجم']), company:'c1', shifts: Array.from({length:5}, () => SHIFTS[Math.floor(rnd() * 3.4)]), hours:int(36, 56), present: rnd() > .06}); }
Object.assign(budget, {revenue:48.6, cost:41.3, approved:43.0, lines:[['السكن','Housing',18.9,'#0F2E33'],['النقل','Transport',6.2,'#1F6F5C'],['الإعاشة','Catering',5.8,'#C8A45C'],['المخيمات','Camps',6.1,'#7aa79a'],['الكوادر','Staff',2.6,'#b9a37a'],['أخرى','Other',1.7,'#d9cbb0']]});
vendors.length = 0;
[['مطابخ الخيار','Al-Khayyar Kitchens','catering','وجبات منى وعرفات',3.6,4.2,'warn'],['مطابخ الديار','Al-Diyar Kitchens','catering','وجبات المخيم 51 والفندق',2.2,4.5,'ok'],['نقل الخليج','Gulf Transport','transport','40 حافلة',4.1,4.7,'ok'],['النقل الذهبي','Golden Transport','transport','20 حافلة + احتياط',2.1,4.4,'ok'],
 ['برج الضيافة','Al-Diyafa Tower','housing','252 غرفة · مكة',9.6,4.6,'ok'],['فندق دار الهجرة','Dar Al-Hijra Hotel','housing','180 غرفة · المدينة',5.1,4.5,'ok'],['فندق النخيل','Al-Nakheel Hotel','housing','50 غرفة · مكة',1.9,4.3,'ok'],['خيام المشاعر','Mashaer Tents','camps','منى وعرفات · 32 خيمة',6.1,4.5,'ok'],
 ['مياه زمزم الصحية','Zamzam Healthy Water','supply','مياه ومستلزمات',1.3,4.4,'expiring'],['المستلزمات الطبية المتحدة','United Medical Supplies','medical','أدوية ومحاليل',0.8,4.8,'ok'],['شركة الحماية المتقدمة','Advanced Security Co.','security','حراسة المخيمات',0.9,4.1,'ok'],['مطبعة الحرمين','Al-Haramain Press','supply','بطاقات وأساور',0.4,4.6,'ok'],
 ['نظافة المشاعر','Mashaer Cleaning','services','نظافة المخيمات والفنادق',1.1,3.9,'warn'],['الترجمة الفورية','Live Interpretation','services','مترجمون · 6 لغات',0.3,4.7,'ok']]
  .forEach((v, i) => vendors.push({id:'v' + i, company:'c1', ar:v[0], en:v[1], cat:v[2], scope:v[3], value:v[4], rating:v[5], status:v[6]}));
aiRecs.push({id:'ai4', icon:'heart', title:'نقل 23 حاجاً من كبار السن إلى خيام قرب العيادة', sub:'مؤشر الحرارة 46° ظهراً وجميعهم مصنفون عالي الخطورة', conf:90, status:'pending'},
  {id:'ai5', icon:'users', title:'دمج فوجي 17 و18 في التحرك إلى عرفات', sub:'الفوجان بنسبة حضور 71% ويوفّر الدمج حافلة كاملة', conf:78, status:'pending'},
  {id:'ai6', icon:'wallet', title:'إرسال روابط دفع لـ 41 حاجاً متأخراً', sub:'متوسط التحصيل يرتفع 34% عند الإرسال مساءً', conf:84, status:'pending'});
const DEPTS = [['التفويج','tafweej'],['السكن','housing'],['البطاقات','cards'],['المستندات','docs'],['النقل','transport'],['الرعاية الصحية','health'],['المخزون','inventory'],['الإعاشة','meals'],['خدمة الحاج','service']];
const TASKT = [['تأكيد حضور الفوج قبل التحرك','Confirm group attendance before departure'],['توزيع المظلات والمياه','Distribute umbrellas & water'],['فحص التكييف في الخيام','Check tent air-conditioning'],['تحديث كشف الركاب','Update passenger manifest'],['مراجعة المستندات الناقصة','Review missing documents'],['جرد مستودع العزيزية','Inventory Aziziyah store'],['متابعة وجبات السكري','Follow up diabetic meals'],['تجهيز كراسٍ متحركة إضافية','Prepare extra wheelchairs'],['طباعة بطاقات بديلة','Print replacement cards'],['إعادة شحن أجهزة اللاسلكي','Recharge radios'],['متابعة بلاغات التكييف','Follow up A/C tickets'],['تأكيد مواعيد السائقين','Confirm driver schedules']];
for (let i = 21; i <= 110; i++) { const x = pick(TASKT), d = pick(DEPTS), st = i < 50 ? 'new' : i < 78 ? 'doing' : 'done'; tasks.push({id:'tk' + i, company:'c1', title:x[0], en:x[1], dept:d[0], who: pick(SUPS.concat(['u5','u6','u7','u8','u9','u3'])), due: st === 'done' ? 'تم' : pick(['اليوم','غداً','اليوم 14:00','متأخر ساعة']), prio: pick(['high','mid','mid','low']), status:st}); }
[['red','heart','3 حالات إجهاد حراري في مخيم 49','3 heat-exhaustion cases in camp 49','تم إرسال الفريق الطبي','Medical team dispatched','قبل 9 د'],['amber','bus','الحافلة 27 تأخرت 18 دقيقة','Bus 27 delayed 18 minutes','ازدحام طريق الجمرات','Jamarat road congestion','قبل 14 د'],['ok','check','اكتمل تسكين حملة السكينة','Al-Sakina housing completed','600 حاج · مخيم منى','600 pilgrims · Mina camp','قبل 30 د'],
 ['blue','users','حضور فوج 11: 41 من 42','Group 11 attendance: 41 of 42','حاج واحد غائب · تم الاتصال','One absent · called','قبل 35 د'],['gold','wallet','تحصيل 1.2 مليون ر.س اليوم','SAR 1.2M collected today','214 عملية دفع','214 payments','قبل ساعة'],['amber','doc','97 حاجاً بمستندات ناقصة','97 pilgrims with missing documents','قبل إغلاق التسجيل','before registration closes','قبل ساعتين'],
 ['red','alert','بلاغ: حاجة تائهة قرب الجمرات','Report: pilgrim lost near Jamarat','تم تحديد موقعها عبر السوار','Located via wristband','قبل ساعتين'],['blue','home','برج الضيافة 94% إشغال','Al-Diyafa Tower 94% occupied','الطوابق 3–14','Floors 3–14','اليوم'],['ok','checks','اكتمل مسح 1,940 حاجاً صباح اليوم','1,940 pilgrims scanned this morning','التفويج · 69 فوجاً','Grouping · 69 groups','اليوم'],
 ['amber','sos','6 نداءات استغاثة منذ الفجر','6 SOS calls since dawn','متوسط الاستجابة 4 دقائق','Avg response 4 min','اليوم'],['gold','star','تقييم الحجاج 4.7 من 5','Pilgrim rating 4.7 / 5','1,280 تقييماً','1,280 ratings','أمس'],['blue','plug','مزامنة 48 جهازاً بعد انقطاع الشبكة','48 devices synced after outage','312 عملية محفوظة','312 queued operations','أمس']]
  .forEach((x, i) => notifications.push({id:'n' + (30 + i), company:'c1', type:x[0], icon:x[1], title:x[2], en:x[3], sub:x[4], subEn:x[5], time:x[6]}));
// audit trail: ~3 days of activity at full strength
const AUD = [['pilgrim.view',30],['card.scan',34],['attendance.mark',14],['doc.upload',8],['room.assign',5],['health.view',6],['health.update',3],['health.visit',2],['message.send',4],['payment.link',3],['pilgrim.update',5],['auth.login',6],['doc.download',2],['card.issue',1],['pilgrims.export',1],['health.view',1,'denied'],['pilgrim.view',1,'denied']];
const AUDW = []; AUD.forEach(a => { for (let i = 0; i < a[1]; i++) AUDW.push(a); });
const MEDU = users.filter(u => u.company === 'c1' && ['doctor','nurse'].includes(u.role)).map(u => u.id), NONMED = users.filter(u => u.company === 'c1' && !['doctor','nurse','pilgrim','driver','family'].includes(u.role)).map(u => u.id);
const gen = [];
for (let i = 0; i < 1400; i++) { const a = pick(AUDW), denied = a[2] === 'denied', health = a[0].startsWith('health');
  const d = 22 - Math.floor(i / 520), hh = 22 - Math.floor((i % 520) / 30), mm = int(0, 59), ss = int(0, 59);
  gen.push({t:`2026-12-${d} ${pad(Math.max(5, hh),2)}:${pad(mm,2)}:${pad(ss,2)}`, company:'c1', user: health && !denied ? pick(MEDU) : pick(NONMED), action:a[0], target: a[0] === 'pilgrims.export' ? `${int(200, 2400)} سجل` : a[0] === 'room.assign' ? `غرفة ${int(3, 14)}${pad(int(1, 21),2)}` : a[0] === 'auth.login' ? '—' : pick(C1).code, result: denied ? 'denied' : 'ok', ip:`10.0.${int(1, 9)}.${int(2, 250)}`}); }
gen.sort((x, y) => y.t.localeCompare(x.t)); audit.push(...gen.filter(x => x.t < '2026-12-22 09:41'));
for (let i = 0; i < 60; i++) audit.push({t:`2026-12-2${int(0,2)} ${pad(int(6,21),2)}:${pad(int(0,59),2)}:00`, company:'c2', user: pick(['u21','u22']), action: pick(['pilgrim.view','card.scan','doc.upload','attendance.mark']), target:'MC-1448-0' + int(5000, 5295), result:'ok', ip:'10.8.1.' + int(2, 90)});
audit.sort((x, y) => y.t.localeCompare(x.t));
invoices.unshift({no:'INV-1448-022', item:'ترقية إلى الباقة المؤسسية · سنوي', amount:'96,000', status:'paid', date:'2026-11-12'}, {no:'INV-1448-026', item:'أساور ذكية · 2,600 سوار (رسوم ربط)', amount:'18,200', status:'due', date:'2026-12-15'}, {no:'INV-1448-027', item:'رسائل SMS إضافية · 50,000', amount:'6,500', status:'due', date:'2026-12-18'});
syncLog.unshift({op:'مزامنة أجهزة المشرفين', src:'العمل دون إنترنت', n:312, res:'312 عملية · 0 تعارض', resT:'ok', t:'اليوم 07:10'}, {op:'قراءة أساور ذكية', src:'بوابات المخيم (NFC)', n:1940, res:'1,940 قراءة', resT:'ok', t:'اليوم 06:40'}, {op:'استيراد كشف حملة السكينة', src:'ملف Excel', n:600, res:'592 ناجح · 6 مكرر · 2 أخطاء', resT:'warn', t:'قبل 3 أيام'});

/* ---------------- Smart field tools, offline, awareness, pharmacy, devices ---------------- */
const wristbands = C1.filter(p => p.group && p.status !== 'suspended').map((p, i) => ({id:'WB-' + pad(i + 1, 5), pid:p.id, company:'c1', battery: int(18, 100), status: i % 211 === 7 ? 'lost' : i % 97 === 3 ? 'low' : i % 53 === 0 ? 'offline' : 'ok', seen: pick(['قبل 1 د','قبل 2 د','قبل 4 د','قبل 6 د']), zone: pick(['مخيم منى · مربع 48','مخيم منى · مربع 49','جسر الجمرات','طريق المشاة','برج الضيافة'])}));
const crowdCounts = groups.filter(g => g.company === 'c1').slice(0, 24).map((g, i) => ({gid:g.id, company:'c1', expected:0, counted:0, time:`0${6 + (i % 3)}:${pad(int(0,59),2)}`, point:g.point}));
const offlineDevices = users.filter(u => u.company === 'c1' && ['admin_supervisor','tafweej','nurse'].includes(u.role)).map((u, i) => ({uid:u.id, company:'c1', device: pick(['iPhone 14','iPhone 13','Galaxy S23','Galaxy A54','Redmi Note 12','iPhone 15']), state: i % 11 === 3 ? 'offline' : i % 7 === 2 ? 'weak' : 'online', queue: i % 11 === 3 ? int(4, 26) : i % 7 === 2 ? int(1, 5) : 0, last: i % 11 === 3 ? `قبل ${int(12, 40)} د` : 'الآن', app:'1.8.' + int(2, 4)}));
const LES = [['أحكام الإحرام ومحظوراته','Ihram rules','ihram','8 ذو الحجة','05:00'],['صفة يوم التروية','Day of Tarwiyah','tarwiyah','8 ذو الحجة','16:00'],['أحكام يوم عرفة والدعاء','Day of Arafah','arafah','8 ذو الحجة','19:00'],['المبيت بمزدلفة','Muzdalifah','muzdalifah','9 ذو الحجة','17:30'],['رمي الجمرات بأمان','Safe stoning','jamarat','10 ذو الحجة','06:00'],['أحكام الحلق والتحلل','Tahallul','tahallul','10 ذو الحجة','13:00'],['طواف الإفاضة والسعي','Tawaf al-Ifadah','ifadah','10 ذو الحجة','20:00'],['أيام التشريق','Days of Tashreeq','tashreeq','11 ذو الحجة','16:00'],['الوقاية من ضربات الشمس','Heat-stroke prevention','health','8 ذو الحجة','11:00'],['السلامة في الزحام','Crowd safety','safety','9 ذو الحجة','05:30'],['طواف الوداع','Farewell Tawaf','wada','12 ذو الحجة','18:00']];
const lessons = LES.map((x, i) => ({id:'ls' + i, company:'c1', ar:x[0], en:x[1], topic:x[2], day:x[3], time:x[4], speaker: pick(['الشيخ د. سعد الحربي','الشيخ عبدالرحمن الغامدي','د. هالة السبيعي (صحي)','الشيخ ماجد القحطاني']), langs: pick([['ar','en','ur','id'],['ar','en'],['ar','ur','id','tr','fr'],['ar']]), audience: Math.round(NH * (.55 + rnd() * .4)), done: i < 3 ? true : false, format: pick(['حضوري + بث','حضوري','صوتي','فيديو قصير'])}));
const doses = [];
Object.entries(medical).forEach(([pid, m]) => { const p = PID[pid] || pilgrims.find(x => x.id === pid); if (!p || p.company !== 'c1') return; m.meds.forEach((md, j) => { const times = /مرتين/.test(md.freq) ? ['08:00','20:00'] : /مساء|العشاء/.test(md.freq) ? ['20:00'] : /الحاجة/.test(md.freq) ? [] : ['08:00'];
  times.forEach(tm => doses.push({pid, company:'c1', med:md.ar, medEn:md.en, dose:md.dose, time:tm, status: tm === '08:00' ? (rnd() < .93 ? 'given' : 'missed') : 'due', by: tm === '08:00' ? pick(MEDU) : null})); }); });
const pharmacy = [['ميتفورمين 500 ملغ','Metformin 500 mg',1800,1260,'شريط'],['أملوديبين 5 ملغ','Amlodipine 5 mg',1200,830,'شريط'],['أسبرين 81 ملغ','Aspirin 81 mg',1500,1105,'شريط'],['إنسولين','Insulin',220,148,'قلم'],['فنتولين بخاخ','Ventolin inhaler',160,121,'بخاخ'],['أتورفاستاتين 20 ملغ','Atorvastatin 20 mg',900,640,'شريط'],['باراسيتامول 500 ملغ','Paracetamol 500 mg',4000,1730,'شريط'],['محلول أملاح فموي','Oral rehydration salts',3000,880,'كيس']]
  .map((x, i) => ({id:'ph' + i, company:'c1', ar:x[0], en:x[1], total:x[2], left:x[3], unit:x[4]}));
const devices = {installs:{ios:1184, android:1342, desktop:96}, versions:[['1.8.4',2018],['1.8.3',488],['1.8.2',116]], weekly:[210,340,520,780,1120,1690,2622]};
const backups = [['2026-12-22 04:00','نسخة كاملة مشفّرة','2.4 GB','ok'],['2026-12-21 16:00','نسخة تزايدية','310 MB','ok'],['2026-12-21 04:00','نسخة كاملة مشفّرة','2.3 GB','ok'],['2026-12-20 16:00','نسخة تزايدية','284 MB','ok'],['2026-12-20 04:00','نسخة كاملة مشفّرة','2.3 GB','ok']].map(x => ({t:x[0], type:x[1], size:x[2], status:x[3]}));

window.DB0 = {DATA_VER:'3.0', wristbands, crowdCounts, offlineDevices, lessons, doses, pharmacy, devices, backups, contracts, leads, meals, mealSites, bags, inventory, custody, sosCalls, messages, tickets, feedback, comments, staff, budget, vendors, aiRecs, heat, companies, plans, campaigns, campaignFill, roles, PERMS, users, DEMO_PASSWORD, hotels, rooms, drivers, buses, trips, groups, pilgrims, medical, tasks, notifications, audit, integrations, syncLog, invoices, PACKAGES, DOC_TYPES, NATS, SHOWCASE_ID};
})();
