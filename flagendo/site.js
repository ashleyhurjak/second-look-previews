// Open-now line and today's row (Arizona time, Mon-Thu 8 am-5 pm, Friday by appointment only, as listed), plus the patient / referring dentist switch.
(function () {
  var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Phoenix', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
  var h = (+p.hour % 24) + (+p.minute) / 60, d = p.weekday, wk = ['Mon', 'Tue', 'Wed', 'Thu'];
  var el = document.querySelector('[data-now]');
  if (el) {
    if (wk.indexOf(d) > -1 && h >= 8 && h < 17) { el.textContent = 'Office open now until 5 pm'; el.classList.add('open'); }
    else if (wk.indexOf(d) > -1 && h < 8) el.textContent = 'Office opens today at 8 am';
    else if (d === 'Fri') el.textContent = 'Fridays are by appointment only';
    else { var nx = (d === 'Thu' || d === 'Sat' || d === 'Sun') ? 'Monday' : { Mon: 'Tuesday', Tue: 'Wednesday', Wed: 'Thursday' }[d]; el.textContent = 'Office closed now. Back ' + nx + ' at 8 am'; }
  }
  var row = document.querySelector('.hours tr[data-d="' + d + '"]'); if (row) row.classList.add('today');

  var tabs = document.querySelectorAll('[role=tab]');
  function show(t) {
    tabs.forEach(function (b) { var on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; document.getElementById(b.getAttribute('aria-controls')).hidden = !on; });
  }
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function () { show(b); });
    b.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; show(n); n.focus();
    });
  });
  if (location.hash === '#refer' && tabs[1]) show(tabs[1]);
})();
