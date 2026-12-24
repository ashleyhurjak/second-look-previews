// Tasting-room hours in Paso Robles time, with the holiday hours the winery lists.
(function () {
  var WEEK = [[10, 16], null, null, [11, 16], [11, 16], [10, 16], [10, 16]]; // Sun..Sat
  var HOLI = { '2026-11-26': null, '2026-11-27': [10, 16], '2026-12-24': null, '2026-12-25': null, '2026-12-31': [10, 13], '2027-01-01': [10, 16] };
  var NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function fmt(h) { var x = h % 12 || 12; return x + (h < 12 ? ' am' : ' pm'); }
  var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit', hour: 'numeric', minute: 'numeric', weekday: 'short', hour12: false })
    .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
  var key = p.year + '-' + p.month + '-' + p.day;
  var dow = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
  var now = (+p.hour % 24) + (+p.minute) / 60;
  var holiday = Object.prototype.hasOwnProperty.call(HOLI, key);
  var today = holiday ? HOLI[key] : WEEK[dow];
  var msg, open = false;
  if (today && now >= today[0] && now < today[1]) { open = true; msg = 'Tasting room open now, until ' + fmt(today[1]) + (holiday ? ' (holiday hours)' : ''); }
  else {
    if (today && now < today[0]) msg = 'Tasting room opens today at ' + fmt(today[0]);
    else {
      for (var i = 1; i < 8; i++) {
        var d = new Date(Date.UTC(+p.year, +p.month - 1, +p.day + i)), k = d.toISOString().slice(0, 10), wd = d.getUTCDay();
        var h = Object.prototype.hasOwnProperty.call(HOLI, k) ? HOLI[k] : WEEK[wd];
        if (h) { msg = 'Tasting room closed now. Next open ' + (i === 1 ? 'tomorrow' : NAMES[wd]) + ', ' + fmt(h[0]) + ' to ' + fmt(h[1]); break; }
      }
      if (holiday && !today) msg = 'Closed today for the holiday. ' + msg.replace('Tasting room closed now. ', '');
    }
  }
  document.querySelectorAll('[data-open-now]').forEach(function (el) { el.classList.toggle('yes', open); el.querySelector('span').textContent = msg; });
  var row = document.querySelector('[data-day="' + dow + '"]'); if (row) row.classList.add('today');
})();

// Wine list filter and case builder (prices and shipping rates from the winery's order form).
(function () {
  var list = document.querySelector('[data-wines]'); if (!list) return;
  var items = [].slice.call(list.querySelectorAll('li')), rows = [].slice.call(list.querySelectorAll('[data-bottle]'));
  document.querySelectorAll('[data-filter]').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      var f = b.dataset.filter;
      items.forEach(function (li) { li.hidden = !(f === 'all' || li.dataset.kind.split(' ').indexOf(f) > -1); });
    });
  });
  var MAX = 12, RATES = { ca: [37, 49], west: [42, 53], east: [49, 69] };
  var region = document.querySelector('[data-region]'), member = document.querySelector('[data-member]');
  var out = { n: document.querySelector('[data-n]'), sub: document.querySelector('[data-sub]'), disc: document.querySelector('[data-disc]'), ship: document.querySelector('[data-ship]'), tot: document.querySelector('[data-tot]'), fill: document.querySelector('[data-fill]'), left: document.querySelector('[data-left]') };
  function money(x) { return '$' + x.toFixed(2); }
  function total() {
    var n = 0, sub = 0;
    rows.forEach(function (r) { var o = r.querySelector('output'); n += +o.value; sub += +o.value * +r.dataset.price; });
    var disc = member.checked ? sub * 0.25 : 0, r = RATES[region.value], ship = (!n || !r) ? 0 : r[n > 6 ? 1 : 0];
    out.n.textContent = n + (n === 1 ? ' bottle' : ' bottles');
    out.sub.textContent = money(sub); out.disc.textContent = disc ? '−' + money(disc) : '$0.00';
    out.ship.textContent = !r ? 'Pick up' : money(ship);
    out.tot.textContent = money(sub - disc + ship);
    out.fill.style.width = (n / MAX * 100) + '%';
    out.left.textContent = n >= MAX ? 'Your case is full: 12 bottles is the most one shipment rate covers.' : (MAX - n) + ' more to fill a case.' + (n && n <= 6 && r ? ' Shipping stays the same up to 6 bottles.' : '');
    rows.forEach(function (r) { r.querySelector('[data-plus]').disabled = n >= MAX; });
  }
  rows.forEach(function (r) {
    var o = r.querySelector('output'), m = r.querySelector('[data-minus]');
    r.querySelector('[data-plus]').addEventListener('click', function () { o.value = +o.value + 1; m.disabled = false; total(); });
    m.addEventListener('click', function () { if (+o.value > 0) o.value = +o.value - 1; m.disabled = +o.value === 0; total(); });
  });
  region.addEventListener('change', total); member.addEventListener('change', total); total();
})();

// Visit form: groups of 7 or more need an appointment.
(function () {
  var g = document.querySelector('[data-group]'), h = document.querySelector('[data-group-hint]'); if (!g) return;
  g.addEventListener('input', function () { h.textContent = +g.value >= 7 ? 'Groups of 7 or more need an appointment, so the family can set up for you.' : ''; });
})();
