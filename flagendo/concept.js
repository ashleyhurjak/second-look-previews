// Shared behaviour: mobile nav toggle + demo-mode forms (a concept preview must never collect real customer data).
document.querySelectorAll('[data-nav-toggle]').forEach(function (b) {
  var nav = document.querySelector('[data-nav]');
  b.addEventListener('click', function () { var o = nav.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); b.setAttribute('aria-expanded', false); } });
});
document.querySelectorAll('form[data-demo]').forEach(function (f) {
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = f.querySelector('[data-demo-note]');
    n.textContent = 'Preview only: nothing was sent. On the live site this ' + (f.dataset.demo || 'message') + ' would go straight to the business.';
    n.classList.add('on'); n.focus();
  });
});
// 30-day expiry: ../expiry.json maps each concept folder to its last day (send date + 30). Past it, the page is replaced.
(function () {
  var dir = location.pathname.split('/').filter(function (x) { return x && !/\.html$/.test(x); }).slice(-1)[0]; // inner pages (x.html) share the folder's date
  fetch('../expiry.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : {}; }).then(function (e) {
    var last = e[dir]; if (!last || new Date() <= new Date(last + 'T23:59:59')) return;
    document.title = 'Preview expired';
    document.body.innerHTML = '<main class="slws-expired"><div><h1>This preview has expired</h1><p>This was a time-limited, unofficial redesign concept. To see it again or talk about a new website, contact <a href="https://second-look-web-studio.foundable.app/">Second Look Web Studio</a>.</p></div></main>';
  }).catch(function () {});
})();
