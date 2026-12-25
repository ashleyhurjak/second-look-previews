// Which shop is open right now (Eastern time). Hours as listed on the current site: [open, close] in hours; null = open 24 hours.
(function () {
  var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
  var now = (+p.hour % 24) + (+p.minute) / 60, open = 0;
  function fmt(h) { var x = h % 12 || 12; return x + (h < 12 || h === 24 ? ' am' : ' pm'); }
  document.querySelectorAll('[data-shop]').forEach(function (li) {
    var h = li.dataset.hours, st = li.querySelector('.st'), is;
    if (h === '24') { is = true; st.textContent = 'Open now, all night'; }
    else {
      var a = h.split('-').map(Number); is = now >= a[0] && now < a[1];
      st.textContent = is ? 'Open now until ' + fmt(a[1]) : (now < a[0] ? 'Opens at ' + fmt(a[0]) : 'Closed now, opens ' + fmt(a[0]));
    }
    li.classList.toggle('open', is); if (is) open++;
  });
  var c = document.querySelector('[data-open-count]'); if (c) c.textContent = open === 1 ? '1 shop is open right now.' : open + ' shops are open right now.';
})();
