/* boot + splash + PWA registration */
(function(){
  var t0 = Date.now();
  var sp = document.getElementById('splash');
  var showSplash = sp && getComputedStyle(sp).display !== 'none';
  var msg = document.getElementById('spMsg');
  if (showSplash && msg && APP.lang === 'en') msg.textContent = 'Preparing the platform…';
  const cr = document.querySelector('.sp-cr'); if (showSplash && cr && APP.lang === 'en') cr.innerHTML = '<small>Concept, design &amp; development</small> <b>Siham Alsarraj</b>';
  APP.initData();
  APP.render();
  if (sp) {
    var wait = showSplash ? Math.max(0, 1500 - (Date.now() - t0)) : 0;
    setTimeout(function(){ sp.classList.add('out'); setTimeout(function(){ sp.remove(); }, 520); }, wait);
  }
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
  }
})();
document.addEventListener('click', function(e){ if (e.target.closest('[data-print]')) window.print(); });
