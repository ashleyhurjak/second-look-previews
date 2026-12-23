// OK Cafe concept: open-now (Marion, OH is Eastern time; Fri & Sat run past midnight), pizza & calzone builder, menu tabs.
// Hours and prices are exactly as listed on the cafe's current website.
(function () {
  var CLOSE = [23, 23, 23, 23, 23, 26.5, 26.5]; // Sun..Sat; 26.5 = 2:30am next day
  var st = document.querySelector('[data-status]');
  if (st) {
    var g = {};
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false })
      .formatToParts(new Date()).forEach(function (p) { g[p.type] = p.value; });
    var wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g.weekday);
    var h = (+g.hour % 24) + (+g.minute) / 60, prev = (wd + 6) % 7, msg, open = false;
    if (h < CLOSE[prev] - 24) { open = true; msg = 'Open now until 2:30am'; }
    else if (h >= 11 && h < CLOSE[wd]) { open = true; msg = 'Open now until ' + (CLOSE[wd] > 24 ? '2:30am' : '11pm'); }
    else if (h < 11) msg = 'Opens today at 11am';
    else msg = 'Closed now · opens tomorrow at 11am';
    st.classList.toggle('open', open);
    st.querySelector('span').textContent = msg;
    var row = document.querySelector('[data-day="' + (h < CLOSE[prev] - 24 ? prev : wd) + '"]'); if (row) row.classList.add('today');
  }

  var b = document.querySelector('[data-builder]');
  if (b) {
    var PIZZA = { '7': [3.49, .49], '10': [6.49, .99], '12': [7.99, 1.49], '14': [9.99, 1.79] };
    var out = document.querySelector('[data-total]'), what = document.querySelector('[data-what]'), list = document.querySelector('[data-list]');
    function money(n) { return '$' + n.toFixed(2); }
    function calc() {
      var kind = b.querySelector('[name=kind]:checked').value;
      var size = b.querySelector('[name=size]:checked').value;
      var tops = [].map.call(b.querySelectorAll('[name=top]:checked'), function (x) { return x.value; });
      b.querySelector('[data-sizes]').disabled = kind === 'calzone';
      b.querySelector('[data-sizes]').hidden = kind === 'calzone';
      var base, each;
      if (kind === 'calzone') { base = 5.99; each = .99; what.textContent = 'Calzone with marinara'; }
      else { base = PIZZA[size][0]; each = PIZZA[size][1]; what.textContent = size + '" pizza'; }
      out.textContent = money(base + each * tops.length);
      list.innerHTML = tops.length ? tops.map(function (t) { return '<li>' + t + ' (+' + money(each) + ')</li>'; }).join('') : '<li>Cheese only</li>';
    }
    b.addEventListener('change', calc); calc();
  }

  var tabs = document.querySelectorAll('[role="tab"]');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
    });
    t.addEventListener('keydown', function (e) {
      var i = [].indexOf.call(tabs, t), n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
      if (n === null) return; n = (n + tabs.length) % tabs.length; tabs[n].focus(); tabs[n].click();
    });
  });
})();
