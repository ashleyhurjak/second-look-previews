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
