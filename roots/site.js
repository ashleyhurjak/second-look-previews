// Open-now line, today's card and time pin (Mountain time, Wed-Sun 8 am-2 pm as listed), plus live patio weather from the National Weather Service.
(function () {
  var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
  var h = (+p.hour % 24) + (+p.minute) / 60, d = p.weekday, days = ['Wed', 'Thu', 'Fri', 'Sat', 'Sun'], on = days.indexOf(d) > -1;
  var el = document.querySelector('[data-now]');
  if (el) {
    if (on && h >= 8 && h < 14) { el.textContent = 'Open now until 2 pm.'; el.classList.add('open'); }
    else if (on && h < 8) el.textContent = 'Opens today at 8 am.';
    else { var nx = { Mon: 'Wednesday', Tue: 'Wednesday', Wed: 'Thursday', Thu: 'Friday', Fri: 'Saturday', Sat: 'Sunday', Sun: 'Wednesday' }[d]; el.textContent = 'Closed now. Back ' + nx + ' at 8 am.'; }
  }
  var t = document.querySelector('[data-days] [data-d="' + d + '"]'); if (t) t.classList.add('today');
  var pin = document.querySelector('[data-pin]');
  if (pin && h >= 6 && h <= 16) { pin.style.left = ((h - 6) / 10 * 100) + '%'; pin.classList.add('on'); }

  var box = document.querySelector('[data-wx]'); if (!box || !window.fetch) return;
  fetch('https://api.weather.gov/gridpoints/GJT/95,102/forecast/hourly', { headers: { Accept: 'application/geo+json' } })
    .then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function (j) {
      var ps = j.properties.periods, c = ps[0], day = c.startTime.slice(0, 10), hi = -999;
      ps.forEach(function (x) { if (x.startTime.slice(0, 10) === day && x.temperature > hi) hi = x.temperature; });
      box.querySelector('[data-wx-temp]').textContent = c.temperature;
      box.querySelector('[data-wx-line]').textContent = 'This hour: ' + c.shortForecast.toLowerCase() + (hi > c.temperature ? ', warming to ' + hi + '°F later today. ' : ', cooling from here. ') + (on && h < 14 ? (h >= 8 ? 'The patio is open until 2 pm.' : 'The patio opens at 8 am.') : 'The patio is closed right now.');
    })
    .catch(function () { box.querySelector('[data-wx-line]').textContent = 'Live weather could not load. Call 970.200.7207 if you are unsure.'; });
})();
