// Open-now line (Eastern time, Tue-Fri 4-8 pm as listed) and the booked-month check for catering dates.
(function () {
  var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
  var h = (+p.hour % 24) + (+p.minute) / 60, d = p.weekday, days = ['Tue', 'Wed', 'Thu', 'Fri'], el = document.querySelector('[data-now]');
  if (el) {
    var on = days.indexOf(d) > -1;
    if (on && h >= 16 && h < 20) { el.textContent = 'Open now for carryout until 8 pm.'; el.classList.add('open'); }
    else if (on && h < 16) el.textContent = 'Carryout opens today at 4 pm.';
    else { var nx = { Sun: 'Tuesday', Mon: 'Tuesday', Tue: 'Wednesday', Wed: 'Thursday', Thu: 'Friday', Fri: 'Tuesday', Sat: 'Tuesday' }[d]; el.textContent = 'Closed now. Carryout is back ' + nx + ' at 4 pm.'; }
  }
  var booked = ['2027-05', '2027-06', '2027-07', '2027-09'], inp = document.querySelector('[data-date]'), out = document.querySelector('[data-avail]');
  if (inp && out) inp.addEventListener('input', function () {
    var v = inp.value; if (!v) { out.textContent = ''; out.className = 'avail'; return; }
    var dec = v.slice(5, 7) === '12', full = booked.indexOf(v.slice(0, 7)) > -1, m = new Date(v + 'T12:00').toLocaleString('en-US', { month: 'long', year: 'numeric' });
    out.textContent = dec ? 'The current site lists December as fully booked. Email to confirm before planning around it.' : full ? m + ' is listed as fully booked. Try another month, or email to ask about a waitlist.' : 'No note that ' + m + ' is full. Send your details to check the date.';
    out.className = 'avail ' + (full || dec ? 'no' : 'ok');
  });
})();
