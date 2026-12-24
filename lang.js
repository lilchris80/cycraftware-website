// Greek or English on every page. The first time it follows the language of the browser; then the browser of the visitor remembers what he pressed.
(function () {
'use strict';
var b = document.body, t = document.querySelector('title'), en = t.textContent;
function saved() { try { return localStorage.getItem('lang'); } catch (e) { return null; } }
function show(l) {
  b.classList.toggle('show-el', l === 'el'); b.classList.toggle('show-en', l !== 'el'); document.documentElement.lang = l;
  document.title = l === 'el' && t.getAttribute('data-el') || en;
  document.querySelectorAll('[data-l]').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-l') === l); });
}
var now = location.hash === '#el' ? 'el' : location.hash === '#en' ? 'en' : saved() || ((navigator.language || '').indexOf('el') === 0 ? 'el' : 'en');
show(now);
document.addEventListener('DOMContentLoaded', function () {
  show(now);
  document.querySelectorAll('[data-l]').forEach(function (x) { x.onclick = function () { now = x.getAttribute('data-l'); try { localStorage.setItem('lang', now); } catch (e) {} show(now); }; });
});
})();
