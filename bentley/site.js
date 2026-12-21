// Bentley-Wheeler concept: room finder (party size -> which stays fit + listed nightly rate) and cancellation-date calculator.
// Rates and rules are exactly as the inn lists them on its current website; peak dates are priced differently.
(function () {
  var STAYS = [
    { id: 'guest-house', name: 'The Guest House', base: 200, extra: 50, max: 8,
      why: 'All four bedrooms are yours; no other party is added.' },
    { id: 'ballroom', name: '3rd Floor Ballroom Suite', base: 200, extra: 45, max: 4,
      why: '2,500 sq ft with two balconies; second bedroom for up to 2 more.' },
    { id: 'second-floor', name: '2nd Floor Suite', base: 155, extra: null, max: 2,
      why: 'King bed, sitting room and a back porch.' },
    { id: 'wheeler', name: 'Wheeler Suite', base: 165, extra: null, max: 2,
      why: 'King bed, heated bathroom floor, walk-in shower.' }
  ];
  var list = document.querySelector('[data-fits]');
  if (list) {
    var page = list.getAttribute('data-fits') || '';
    function render(n) {
      list.innerHTML = STAYS.map(function (s) {
        var ok = n <= s.max;
        var rate = s.base + (n > 2 && s.extra ? (n - 2) * s.extra : 0);
        return '<li class="' + (ok ? '' : 'no') + '"><b>' + s.name + '</b>' +
          (ok ? '<span class="rate">$' + rate + '</span> <span class="mute">a night for ' + n + (n === 1 ? ' guest' : ' guests') + '</span>'
              : '<span class="mute">Sleeps ' + s.max + ' at most</span>') +
          '<p class="why">' + s.why + '</p><a href="' + page + '#' + s.id + '">See the ' + (s.id === 'guest-house' ? 'house' : 'suite') + '</a></li>';
      }).join('');
    }
    document.querySelectorAll('[name="guests"]').forEach(function (r) {
      r.addEventListener('change', function () { render(+r.value); });
    });
    render(2);
  }

  var arr = document.querySelector('[data-arrival]');
  if (arr) {
    var out = document.querySelector('[data-bands]');
    var fmt = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    function day(d, k) { var x = new Date(d); x.setDate(x.getDate() + k); return fmt.format(x); }
    function show() {
      if (!arr.value) return;
      var p = arr.value.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]);
      out.querySelector('.full span').textContent = 'On or before ' + day(d, -7);
      out.querySelector('.half span').textContent = day(d, -6) + ' to ' + day(d, -3);
      out.querySelector('.none span').textContent = day(d, -2) + ' or later';
    }
    var t = new Date(); t.setDate(t.getDate() + 21);
    arr.value = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
    arr.addEventListener('change', show); arr.addEventListener('input', show);
    show();
  }
})();
