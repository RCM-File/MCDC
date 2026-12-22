/* applied in <head> before first paint: saved theme, else the device setting */
(function(){try{var t=localStorage.getItem('mcdc_theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){}})();
