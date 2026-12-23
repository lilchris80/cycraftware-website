// Greek or English, and the small moving picture. Nothing is saved and nothing is sent anywhere.
(function () {
'use strict';
var b = document.body, s = document.getElementById('scene'), still = window.matchMedia('(prefers-reduced-motion: reduce)').matches, timer = null;
function lang(l) {
  b.classList.toggle('show-el', l === 'el'); b.classList.toggle('show-en', l !== 'el'); document.documentElement.lang = l;
  document.querySelectorAll('[data-l]').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-l') === l); });
}
document.querySelectorAll('[data-l]').forEach(function (x) { x.onclick = function () { lang(x.getAttribute('data-l')); }; });
lang((navigator.language || '').indexOf('el') === 0 || location.hash === '#el' ? 'el' : 'en');
// 1 the phone sends, 2 its rows arrive, 3 the office saves, 4 its row arrives, 5 the total
var times = [900, 900, 1300, 900, 900, 4200], step = 0;
function next() { step = step % 6 + 1; s.setAttribute('data-step', step === 6 ? 0 : step); timer = setTimeout(next, times[step - 1]); }
if (!still && 'IntersectionObserver' in window) {
  s.setAttribute('data-step', 0);
  new IntersectionObserver(function (e) { clearTimeout(timer); if (e[0].isIntersecting) { step = 0; s.setAttribute('data-step', 0); timer = setTimeout(next, 700); } }, { threshold: 0.35 }).observe(s);
}
})();
