// "Open today" board in Staunton time, from the hours on Massaki's current site:
// lunch Mon-Fri 11:30-2:00; dinner Mon-Thu 4:30-8:30, Fri 4:30-9:00, Sat 2:00-9:00, Sun 12:00-8:00.
// Take-out orders must be placed at least 30 minutes before closing.
(function () {
  var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
  var h = (+p.hour % 24) + (+p.minute) / 60, d = p.weekday;
  var wk = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(d) > -1;
  var dinner = { Mon: [16.5, 20.5], Tue: [16.5, 20.5], Wed: [16.5, 20.5], Thu: [16.5, 20.5], Fri: [16.5, 21], Sat: [14, 21], Sun: [12, 20] }[d];
  function t(x) { var hr = Math.floor(x), m = Math.round((x - hr) * 60); hr = hr > 12 ? hr - 12 : hr; return hr + ':' + (m < 10 ? '0' : '') + m; }
  function set(sel, txt, live) { var el = document.querySelector('[data-' + sel + ']'); if (!el) return; el.textContent = txt; el.parentNode.classList.toggle('live', !!live); }

  if (wk && h >= 11.5 && h < 14) set('lunch', 'Serving now until 2:00', true);
  else if (wk && h < 11.5) set('lunch', 'Today, 11:30 to 2:00');
  else set('lunch', 'Monday to Friday, 11:30 to 2:00');

  if (h >= dinner[0] && h < dinner[1]) set('dinner', 'Serving now until ' + t(dinner[1]), true);
  else if (h < dinner[0]) set('dinner', 'Today, ' + t(dinner[0]) + ' to ' + t(dinner[1]));
  else set('dinner', 'Closed for tonight');

  var lunchOn = wk && h >= 11.5 && h < 13.5, dinnerOn = h >= dinner[0] && h < dinner[1] - 0.5;
  if (lunchOn) set('takeout', 'Taking orders until 1:30', true);
  else if (dinnerOn) set('takeout', 'Taking orders until ' + t(dinner[1] - 0.5), true);
  else if (h < dinner[0]) set('takeout', 'Call from ' + t(wk && h < 11.5 ? 11.5 : dinner[0]));
  else set('takeout', 'Orders close 30 minutes before closing');
})();
