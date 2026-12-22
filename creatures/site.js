// Creatures of Habit concept: open-now (Paducah is on Central time), rental pick-up/return planner, shop tabs.
// Hours and rental timing are as the shop lists them on its current website: Mon-Sat 10am-5pm; closed New Year's Day,
// Christmas Day, the 4th of July and Thanksgiving. Pick up the afternoon before your event, return the day after.
(function () {
  var TZ = 'America/Chicago';
  function holiday(y, m, d) { // m 1-12
    if ((m === 1 && d === 1) || (m === 12 && d === 25) || (m === 7 && d === 4)) return true;
    if (m === 11) { var first = new Date(Date.UTC(y, 10, 1)).getUTCDay(); var thx = 1 + ((4 - first + 7) % 7) + 21; return d === thx; }
    return false;
  }
  function closedOn(dt) { return dt.getDay() === 0 || holiday(dt.getFullYear(), dt.getMonth() + 1, dt.getDate()); }

  var st = document.querySelector('[data-status]');
  if (st) {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'short', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    var g = {}; parts.forEach(function (p) { g[p.type] = p.value; });
    var wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g.weekday);
    var h = +g.hour % 24 + (+g.minute) / 60;
    var hol = holiday(+g.year, +g.month, +g.day);
    var open = wd >= 1 && wd <= 6 && !hol && h >= 10 && h < 17;
    var msg = open ? 'Open now until 5pm' : hol ? 'Closed today for the holiday' : (wd >= 1 && wd <= 6 && h < 10) ? 'Opens today at 10am' : (wd === 6 || wd === 0) ? 'Closed now · opens Monday at 10am' : 'Closed now · opens tomorrow at 10am';
    st.classList.toggle('open', open);
    st.querySelector('span').textContent = msg;
    var row = document.querySelector('[data-day="' + wd + '"]'); if (row) row.classList.add('today');
  }

  var ev = document.querySelector('[data-event]');
  if (ev) {
    var fmt = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    function shift(d, k) { var x = new Date(d); x.setDate(x.getDate() + k); return x; }
    function show() {
      if (!ev.value) return;
      var p = ev.value.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]);
      var up = shift(d, -1), back = shift(d, 1), nUp = '', nBack = '';
      while (closedOn(up)) { up = shift(up, -1); nUp = ' (the shop is closed the day before)'; }
      while (closedOn(back)) { back = shift(back, 1); nBack = ' (the shop is closed the day after)'; }
      document.querySelector('[data-pick]').textContent = fmt.format(up) + ', in the afternoon' + nUp;
      document.querySelector('[data-day-of]').textContent = fmt.format(d);
      document.querySelector('[data-return]').textContent = fmt.format(back) + nBack;
    }
    var t = new Date(); t.setDate(t.getDate() + 14);
    ev.value = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
    ev.addEventListener('change', show); ev.addEventListener('input', show); show();
  }

  var tabs = document.querySelectorAll('[role="tab"]');
  tabs.forEach(function (b) {
    b.addEventListener('click', function () {
      tabs.forEach(function (x) { var on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
    });
    b.addEventListener('keydown', function (e) {
      var i = [].indexOf.call(tabs, b), n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
      if (n === null) return; n = (n + tabs.length) % tabs.length; tabs[n].focus(); tabs[n].click();
    });
  });
})();
