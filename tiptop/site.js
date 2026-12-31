// "Right now" board in Columbus time, using the hours listed on Tip Top's current site:
// open daily 11 am-2 am, happy hour Mon-Fri 3-6 pm, brunch Sat-Sun 11 am-3 pm. Plus the menu tabs.
(function () {
  var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
  var h = (+p.hour % 24) + (+p.minute) / 60, d = p.weekday;
  var wk = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(d) > -1, we = d === 'Sat' || d === 'Sun';
  function set(sel, txt, live) { var el = document.querySelector('[data-' + sel + ']'); if (!el) return; el.textContent = txt; el.parentNode.classList.toggle('live', !!live); }
  function left(end) { var m = Math.round((end - h) * 60); return m >= 60 ? Math.floor(m / 60) + ' hr ' + (m % 60 ? m % 60 + ' min' : '') : m + ' min'; }

  if (h >= 11 || h < 2) set('open', 'Open now until 2 am', true);
  else set('open', 'Opens today at 11 am');

  if (wk && h >= 15 && h < 18) set('hh', 'On now: ' + left(18).trim() + ' left', true);
  else if (wk && h < 15) set('hh', 'Today, 3 to 6 pm');
  else set('hh', 'Monday to Friday, 3 to 6 pm');

  if (we && h >= 11 && h < 15) set('brunch', 'Serving now until 3 pm', true);
  else if (we && h < 11) set('brunch', 'Today, 11 am to 3 pm');
  else set('brunch', 'Saturday and Sunday, 11 am to 3 pm');

  var tabs = document.querySelectorAll('[role=tab]');
  function show(t) { tabs.forEach(function (b) { var on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; document.getElementById(b.getAttribute('aria-controls')).hidden = !on; }); }
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function () { show(b); });
    b.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; show(n); n.focus();
    });
  });
  if (we && h >= 9 && h < 15 && tabs[1]) show(tabs[1]);
})();
