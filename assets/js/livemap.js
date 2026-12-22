/* MCDC حج — interactive live map (illustrative, synthetic positions).
   Used by «الخريطة المباشرة» and «النقل». Buses move along the day's route on every refresh,
   pins open a detail card, filters/layers toggle what is shown, and a legend explains every mark.
   Ready to be fed by real GPS trackers in production (positions are simulated here). */
(function () {
  'use strict';
  const A = window.APP; if (!A) return;
  const {L, esc, ic, fmt, badge, toast, log, scope} = A;
  const REFRESH = 30;                                   // seconds between automatic updates

  /* route geometry in a 600×320 viewBox (the map stretches to its box) */
  const LEG1 = [[60, 280], [160, 230], [220, 200], [300, 160]];          // برج الضيافة (مكة) ← مخيم منى (today)
  const bez = (p, t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]); };
  const pc = ([x, y]) => ({l: x / 6, t: y / 3.2});         // viewBox → % of the map box
  const STL = {
    road: [L('في الطريق', 'On road'), 'b-info'],
    late: [L('متوقفة', 'Stopped'), 'b-bad'],
    ok:   [L('وصلت', 'Arrived'), 'b-ok'],
    idle: [L('لم تنطلق', 'Not started'), 'b-gray']
  };
  const ORDER = ['road', 'late', 'ok', 'idle'];
  const hhmm = d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');

  function state() {
    const co = A.me() && A.me().company;
    if (A.__lv && A.__lv.co === co) return A.__lv;
    const B = scope('buses').slice(10, 18), D = scope('drivers');
    const init = ['ok', 'late', 'road', 'ok', 'road', 'idle', 'ok', 'road'], prog = [1, .42, .55, 1, .28, 0, 1, .74];
    const SUPS = scope('users').filter(u => ['admin_supervisor', 'tafweej'].includes(u.role));
    A.__lv = {co, sel: null, filter: 'all', layers: {sup: true, route: true}, hl: false, last: new Date(), next: REFRESH, tick: 0,
      buses: B.map((b, i) => ({id: b.id, no: b.no, st: init[i] || 'road', prog: prog[i] ?? .5, seats: b.seats, pax: b.occ.length || 40 + i,
        driver: D.find(d => d.id === b.driver), sup: A.h.userOf(b.supervisor), arr: init[i] === 'ok' ? '07:' + String(10 + i * 4).padStart(2, '0') : null, stopMin: init[i] === 'late' ? 12 : 0})),
      sups: SUPS.slice(0, 6).map((u, i) => ({u, at: [[.18, .72], [.34, .6], [.5, .47], [.47, .4], [.08, .8], [.55, .52]][i]}))};
    return A.__lv;
  }
  function advance(S) {
    S.tick++;
    S.buses.forEach(b => {
      if (b.st === 'road') { b.prog = Math.min(1, b.prog + .07 + (b.no % 3) * .02); if (b.prog >= 1) { b.st = 'ok'; b.arr = hhmm(new Date()); } }
      else if (b.st === 'late') { b.stopMin += 1; if (S.tick % 3 === 0) { b.st = 'road'; b.stopMin = 0; } }
      else if (b.st === 'idle' && S.tick % 2 === 1) { b.st = 'road'; b.prog = .04; }
    });
    S.last = new Date(); S.next = REFRESH;
  }
  /* buses parked at the same place (arrived at camp / waiting at tower) fan out so none hides another */
  const posOf = (S, b) => {
    const p = pc(bez(LEG1, b.prog));
    if (b.prog > 0 && b.prog < 1) return p;
    const grp = S.buses.filter(x => (b.prog >= 1 ? x.prog >= 1 : x.prog <= 0)), k = grp.indexOf(b);
    const ang = (b.prog >= 1 ? -40 : 10) + k * 52, r = 7.5;
    return {l: p.l + Math.cos(ang * Math.PI / 180) * r, t: p.t + Math.sin(ang * Math.PI / 180) * r * 1.9};
  };
  const eta = b => { const m = Math.round((1 - b.prog) * 38) + (b.st === 'late' ? 12 : 0); const d = new Date(Date.now() + m * 60000); return hhmm(d); };
  const counts = S => ORDER.reduce((o, k) => (o[k] = S.buses.filter(b => b.st === k).length, o), {});

  function mapHTML(S, opt) {
    const c = counts(S), vis = b => S.filter === 'all' || b.st === S.filter;
    const lateB = S.buses.find(b => b.st === 'late');
    const camp = pc(LEG1[3]), tower = pc(LEG1[0]);
    return `
      ${opt.compact ? '' : `<div class="lm-bar">
        <div class="lm-chips" role="group" aria-label="${esc(L('تصفية الحافلات', 'Filter buses'))}">
          <button class="chip ${S.filter === 'all' ? 'on' : ''}" data-lf="all">${L('الكل', 'All')} <b>${S.buses.length}</b></button>
          ${ORDER.map(k => `<button class="chip ${S.filter === k ? 'on' : ''}" data-lf="${k}"><i class="lm-dot st-${k}"></i>${STL[k][0]} <b>${c[k]}</b></button>`).join('')}
        </div>
        <div class="lm-layers">
          <label class="lm-tg"><input type="checkbox" data-ll="sup" ${S.layers.sup ? 'checked' : ''}><span>${L('المشرفون', 'Supervisors')}</span></label>
          <label class="lm-tg"><input type="checkbox" data-ll="route" ${S.layers.route ? 'checked' : ''}><span>${L('المسار', 'Route')}</span></label>
        </div></div>`}
      <div class="map lm-map${opt.compact ? ' compact' : ''}${S.hl && !opt.compact ? ' hl' : ''}">
        <svg viewBox="0 0 600 320" preserveAspectRatio="none" aria-hidden="true">
          <ellipse class="lm-t1" cx="300" cy="150" rx="95" ry="55"/><ellipse class="lm-t2" cx="470" cy="120" rx="70" ry="45"/><ellipse class="lm-t3" cx="555" cy="70" rx="60" ry="40"/><ellipse class="lm-t2" cx="80" cy="260" rx="85" ry="50"/>
          <path class="lm-road" d="M0 300 C 140 250, 260 210, 600 150"/><path class="lm-road" d="M120 320 C 200 220, 360 140, 600 40"/>
          ${S.layers.route ? `<path class="lm-leg1" d="M60 280 C 160 230, 220 200, 300 160"/><path class="lm-leg2" d="M300 160 S 440 120, 480 115 C 520 95, 545 80, 580 60"/>` : ''}
        </svg>
        <span class="zone" style="left:5%;top:90%">${L('مكة المكرمة', 'Makkah')}</span><span class="zone" style="left:46%;top:30%">${L('منى', 'Mina')}</span><span class="zone" style="left:74%;top:54%">${L('مزدلفة', 'Muzdalifah')}</span><span class="zone" style="left:80%;top:8%">${L('عرفات', 'Arafat')}</span>
        <span class="lm-poi" style="left:${tower.l}%;top:${tower.t}%" title="${esc(L('نقطة التجمع · برج الضيافة', 'Assembly point · Al-Diyafa Tower'))}">${ic('building')}</span>
        <span class="lm-poi camp" style="left:${camp.l}%;top:${camp.t}%" title="${esc(L('مخيم منى · مربع 48', 'Mina camp · block 48'))}">${ic('flag')}</span>
        ${S.hl && !opt.compact ? [[LEG1[0], L('١ مكة', '1 Makkah')], [LEG1[3], L('٢ منى', '2 Mina')], [[580, 60], L('٣ عرفات', '3 Arafat')], [[475, 117], L('٤ مزدلفة', '4 Muzdalifah')]].map(([p, n]) => { const q = pc(p); return `<span class="lm-stop" style="left:${q.l}%;top:${q.t}%">${n}</span>`; }).join('') : ''}
        ${S.layers.sup ? S.sups.map(s => `<span class="lm-sup" style="left:${s.at[0] * 100}%;top:${s.at[1] * 100}%" title="${esc(L('مشرف', 'Supervisor') + ': ' + A.nm(s.u))}"></span>`).join('') : ''}
        ${S.buses.filter(vis).map(b => { const q = posOf(S, b); return `<button class="lm-bus st-${b.st}${S.sel === b.id && !opt.compact ? ' sel' : ''}" style="left:${q.l}%;top:${q.t}%" data-lb="${b.id}" aria-label="${esc(L('الحافلة', 'Bus') + ' ' + b.no + ' · ' + STL[b.st][0])}">${b.no}</button>`; }).join('')}
        <div class="lm-compass" aria-hidden="true"><b>N</b>${ic('chev')}</div>
        <div class="lm-scale" aria-hidden="true"><i></i>${L('≈ 2 كم', '≈ 2 km')}</div>
        ${lateB && !opt.compact ? `<button class="lm-alert" data-lb="${lateB.id}">${ic('alert')} ${L(`الحافلة ${lateB.no} متوقفة منذ ${lateB.stopMin} دقيقة · تم إبلاغ المشرف`, `Bus ${lateB.no} stopped for ${lateB.stopMin} min · supervisor notified`)}</button>` : ''}
        <details class="lm-legend" data-lleg${(S.legend ?? (!opt.compact && innerWidth >= 720)) ? ' open' : ''}><summary>${ic('info')} ${L('توضيح الخريطة', 'Map legend')}</summary>
          <div class="lm-lg">
            ${ORDER.map(k => `<span><i class="lm-dot st-${k}"></i>${STL[k][0]}</span>`).join('')}
            <span><i class="lg-line"></i>${L('مسار اليوم: البرج ← منى', 'Today: tower → Mina')}</span>
            <span><i class="lg-line dash"></i>${L('مسار الغد: منى ← عرفات', 'Tomorrow: Mina → Arafat')}</span>
            <span><i class="lm-sup static"></i>${L('مشرف يشارك موقعه', 'Supervisor (live location)')}</span>
            <span><i class="lg-ic">${ic('building')}</i>${L('نقطة التجمع', 'Assembly point')}</span>
            <span><i class="lg-ic camp">${ic('flag')}</i>${L('المخيم', 'Camp')}</span>
          </div></details>
        ${S.sel && !opt.compact && innerWidth >= 720 ? popHTML(S, S.buses.find(b => b.id === S.sel), opt) : ''}
      </div>
      ${S.sel && !opt.compact && innerWidth < 720 ? popHTML(S, S.buses.find(b => b.id === S.sel), opt).replace('class="lm-pop"', 'class="lm-pop out"') : ''}
      <div class="lm-foot"><span class="lm-live"><i></i>${L('مباشر', 'Live')}</span><span>${L('آخر تحديث', 'Last update')} <b class="num">${hhmm(S.last)}:${String(S.last.getSeconds()).padStart(2, '0')}</b></span><span class="lm-next">${L('التحديث التالي خلال', 'Next update in')} <b class="num" data-lnext>${S.next}</b> ${L('ث', 's')}</span><button class="btn btn-sm btn-ghost" data-lrefresh>${ic('refresh')} ${L('تحديث الآن', 'Refresh now')}</button><span class="muted lm-note">${L('مواقع توضيحية في نسخة العرض', 'Illustrative positions in this demo')}</span></div>`;
  }
  function popHTML(S, b, opt) {
    if (!b) return '';
    const q = pc(bez(LEG1, b.prog)), right = q.l > 55;
    const mob = b.driver && b.driver.mobile ? b.driver.mobile : '0555000' + b.no;
    return `<div class="lm-pop" style="${right ? 'right' : 'left'}:${right ? 100 - q.l + 3 : q.l + 3}%;top:${Math.min(62, Math.max(4, q.t - 20))}%" role="dialog" aria-label="${esc(L('الحافلة', 'Bus') + ' ' + b.no)}">
      <div class="row between"><b>${L('الحافلة', 'Bus')} ${b.no}</b>${badge(STL[b.st][0], STL[b.st][1])}<button class="lm-x" data-lclose aria-label="${esc(L('إغلاق', 'Close'))}">${ic('x')}</button></div>
      <div class="xs muted">${L('برج الضيافة ← مخيم منى', 'Al-Diyafa Tower → Mina camp')}</div>
      <div class="lm-prog"><i style="width:${Math.round(b.prog * 100)}%"></i></div>
      <div class="lm-rows">
        <span>${L('السائق', 'Driver')}</span><b>${esc(A.nm(b.driver))}</b>
        <span>${L('المشرف', 'Supervisor')}</span><b>${esc(A.nm(b.sup))}</b>
        <span>${L('الركاب', 'Passengers')}</span><b class="num">${b.pax} / ${b.seats}</b>
        <span>${b.st === 'ok' ? L('وقت الوصول', 'Arrived at') : L('الوصول المتوقع', 'ETA')}</span><b class="num">${b.st === 'ok' ? b.arr : b.st === 'idle' ? '—' : eta(b)}</b>
        ${b.st === 'late' ? `<span>${L('مدة التوقف', 'Stopped for')}</span><b class="red">${b.stopMin} ${L('د', 'min')}</b>` : ''}
      </div>
      <div class="lm-acts">
        <a class="btn btn-sm" href="tel:${esc(mob)}" aria-label="${esc(L('اتصال بالسائق', 'Call driver'))}">${ic('phone')} ${L('اتصال', 'Call')}</a>
        ${b.st === 'late' ? `<button class="btn btn-sm btn-gold" data-lnotify="${b.id}">${ic('send')} ${L('تنبيه المشرف', 'Alert supervisor')}</button>` : ''}
        ${opt.compact ? '' : `<button class="btn btn-sm btn-primary" data-ldetail="${b.id}">${L('تفاصيل الحافلة', 'Bus details')}</button>`}
      </div></div>`;
  }
  function listHTML(S) {
    const vis = S.buses.filter(b => S.filter === 'all' || b.st === S.filter);
    return vis.length ? vis.map(b => `<button class="lm-row${S.sel === b.id ? ' sel' : ''}" data-lb="${b.id}"><span class="lm-no st-${b.st}">${b.no}</span><span class="grow"><b class="small">${L('البرج ← مخيم منى', 'Tower → Mina camp')}</b><span class="xs muted">${b.st === 'ok' ? L('وصلت', 'Arrived') + ' ' + b.arr : b.st === 'late' ? L(`متوقفة ${b.stopMin} د · تم إبلاغ المشرف`, `stopped ${b.stopMin} min · supervisor notified`) : b.st === 'idle' ? L('بانتظار الانطلاق من البرج', 'Waiting at the tower') : L('الوصول المتوقع', 'ETA') + ' ' + eta(b)}</span><span class="lm-prog sm"><i style="width:${Math.round(b.prog * 100)}%"></i></span></span>${badge(STL[b.st][0], STL[b.st][1])}</button>`).join('')
      : `<div class="kempty">${L('لا توجد حافلات بهذه الحالة', 'No buses with this status')}</div>`;
  }

  /* mount: host = map container, opt = {compact, listHost, countHost, onBus} */
  function mount(host, opt = {}) {
    if (!host) return;
    const S = state();
    const paint = () => {
      host.innerHTML = mapHTML(S, opt);
      if (opt.listHost) opt.listHost.innerHTML = listHTML(S);
      if (opt.countHost) opt.countHost.textContent = S.buses.filter(b => S.filter === 'all' || b.st === S.filter).length;
    };
    const select = id => {
      if (opt.onBus) { const b = S.buses.find(x => x.id === id); if (b) return opt.onBus(b); }
      S.sel = S.sel === id ? null : id; paint();
    };
    const onClick = e => {
      const t = e.target;
      const f = t.closest('[data-lf]'); if (f) { S.filter = f.dataset.lf; if (S.sel && !S.buses.some(b => b.id === S.sel && (S.filter === 'all' || b.st === S.filter))) S.sel = null; return paint(); }
      if (t.closest('[data-lclose]')) { S.sel = null; return paint(); }
      if (t.closest('[data-lrefresh]')) { advance(S); paint(); return toast(L('تم تحديث مواقع الحافلات', 'Bus positions updated')); }
      const n = t.closest('[data-lnotify]'); if (n) { const b = S.buses.find(x => x.id === n.dataset.lnotify); log('transport.alert', 'bus ' + b.no); return toast(L(`أُرسل تنبيه لمشرف الحافلة ${b.no}: ${A.nm(b.sup)}`, `Alert sent to bus ${b.no} supervisor`)); }
      const d = t.closest('[data-ldetail]'); if (d) { A.__ts = Object.assign(A.__ts || {}, {bus: d.dataset.ldetail, seat: null}); location.hash = '#/transport'; return; }
      const b = t.closest('[data-lb]'); if (b) return select(b.dataset.lb);
    };
    const onChange = e => { const l = e.target.closest('[data-ll]'); if (l) { S.layers[l.dataset.ll] = l.checked; paint(); } };
    [host, opt.listHost].filter(Boolean).forEach(h => { h.addEventListener('click', onClick); h.addEventListener('change', onChange); });
    host.addEventListener('toggle', e => { if (e.target.matches && e.target.matches('[data-lleg]')) S.legend = e.target.open; }, true);
    paint();
    const timer = setInterval(() => {
      if (!host.isConnected) return clearInterval(timer);
      S.next--; if (S.next <= 0) { advance(S); paint(); return; }
      const n = host.querySelector('[data-lnext]'); if (n) n.textContent = S.next;
    }, 1000);
    return {state: S, paint, toggleRoute: () => { S.hl = !S.hl; S.layers.route = true; paint(); return S.hl; }};
  }
  A.mapMount = mount;
  A.liveState = state;
})();
