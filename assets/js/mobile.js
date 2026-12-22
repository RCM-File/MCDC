/* MCDC حج — mobile list clamping.
   On phones a long table (rendered as stacked cards) or list can run to 15,000px+.
   This layer shows the first rows of any long table / list / card grid inside #view and
   adds a «عرض المزيد» button that reveals the next batch. CSS only hides rows below 720px,
   so tablets and desktops always see everything. Re-applies automatically whenever a view
   re-renders (filters, tabs, pagination). */
(function () {
  'use strict';
  const A = window.APP; if (!A) return;
  const FIRST = 12, STEP = 20, MIN = 18;
  const TARGETS = [
    ['table tbody', 'tr'],
    ['.list', ':scope > *:not(.tk-more):not(.mc-more)'],
    ['.idc-grid', ':scope > *'],
    ['.mc-clamp', ':scope > *'],
    ['.kanban > .kcol', ':scope > .kcard']
  ];
  const label = (shown, total) => A.L(`عرض المزيد · ${shown} من ${total}`, `Show more · ${shown} of ${total}`);
  function clamp(box, itemSel) {
    if (box.dataset.mc || box.closest('[data-noclamp],.modal,.phone,.phones,.idc,.dload')) return;
    const items = [...box.querySelectorAll(itemSel)];
    if (items.length < MIN) return;
    box.dataset.mc = '1';
    let shown = FIRST;
    const apply = () => items.forEach((x, i) => x.classList.toggle('mc-h', i >= shown));
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'btn btn-ghost mc-more';
    const paint = () => { btn.innerHTML = `${A.ic('chev')}<span>${label(Math.min(shown, items.length), items.length)}</span>`; btn.hidden = shown >= items.length; };
    btn.onclick = () => { shown += STEP; apply(); paint(); };
    apply(); paint();
    const anchor = box.tagName === 'TBODY' ? (box.closest('.table-wrap,.tbl-wrap') || box.closest('table')) : box;
    if (box.classList.contains('kcol')) box.appendChild(btn); else anchor.insertAdjacentElement('afterend', btn);
  }
  /* boards (.kanban) on phones: one column at a time behind status tabs */
  const boardSel = {};
  function tabs(board) {
    if (board.dataset.tabs) return; board.dataset.tabs = '1';
    const prev = board.previousElementSibling; if (prev && prev.classList.contains('tk-tabs')) return;   // view supplies its own
    const cols = [...board.querySelectorAll(':scope > .kcol')]; if (cols.length < 2) return;
    const key = location.hash.split('/')[1] || 'x';
    let cur = Math.min(boardSel[key] || 0, cols.length - 1);
    const bar = document.createElement('div'); bar.className = 'seg tk-tabs'; bar.setAttribute('role', 'tablist');
    const name = c => { const h = c.querySelector('h4'); if (!h) return '—'; const t = h.cloneNode(true); t.querySelectorAll('span,b,.muted').forEach(x => x.remove()); return t.textContent.trim(); };
    const count = c => c.querySelectorAll('.kcard').length;
    bar.innerHTML = cols.map((c, i) => `<button type="button" role="tab" data-kt="${i}">${A.esc(name(c))} <b>${count(c)}</b></button>`).join('');
    const show = i => { cur = i; boardSel[key] = i; cols.forEach((c, k) => c.classList.toggle('show', k === i)); bar.querySelectorAll('button').forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i); }); };
    bar.addEventListener('click', e => { const b = e.target.closest('[data-kt]'); if (b) show(+b.dataset.kt); });
    board.insertAdjacentElement('beforebegin', bar); show(cur);
  }
  function run() {
    const v = document.querySelector('#view'); if (!v) return;
    v.querySelectorAll('.kanban').forEach(tabs);
    TARGETS.forEach(([b, i]) => v.querySelectorAll(b).forEach(box => clamp(box, i)));
  }
  let q = 0;
  new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; run(); }); })
    .observe(document.documentElement, {childList: true, subtree: true});
  A.mobileClamp = run;
})();
