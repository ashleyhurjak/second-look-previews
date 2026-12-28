// Highlights the current part of the day, recommends a suite, and checks the 70-guest event limit.
(function () {
  var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
  var h = +p.hour % 24, items = document.querySelectorAll('[data-clock] li[data-from]');
  for (var i = 0; i < items.length; i++) { var a = +items[i].dataset.from, b = +items[i].dataset.to; if (b - a < 24 && h >= a && h < b) { items[i].classList.add('now'); break; } }

  var pick = document.querySelector('[data-pick]'), out = document.querySelector('[data-result]');
  var names = { king: 'King Suite', queen: 'Double Queen Suite', two: 'King Two Room Suite', jacuzzi: 'King Jacuzzi Suite', honeymoon: 'Honeymoon Suite', access: 'an accessible suite' };
  function rec() {
    var who = pick.querySelector('[name=who]:checked').value, x = [].map.call(pick.querySelectorAll('[name=x]:checked'), function (e) { return e.value; }), s;
    if (x.indexOf('roll') > -1) s = 'access';
    else if (x.indexOf('tub') > -1) s = who === 'couple' ? 'honeymoon' : 'jacuzzi';
    else if (x.indexOf('door') > -1) s = 'two';
    else s = who === 'family' ? 'queen' : who === 'couple' ? 'king' : 'king';
    var why = { access: 'There is one roll-in shower suite, so call ahead to hold it.', honeymoon: 'Call the hotel for availability.', jacuzzi: 'Call the hotel for availability.', two: 'The bedroom has its own door and its own TV.', queen: 'Two queen beds plus a pull-out sofa.', king: 'A desk, an activity table and a Keurig.' }[s];
    out.innerHTML = 'Try the <a href="#' + s + '">' + names[s] + '</a>. ' + why;
    [].forEach.call(document.querySelectorAll('[data-suite]'), function (el) { el.classList.toggle('match', el.dataset.suite === s); });
  }
  if (pick) { pick.addEventListener('change', rec); rec(); }

  var g = document.querySelector('[data-guests]'), cap = document.querySelector('[data-cap]');
  if (g && cap) g.addEventListener('input', function () {
    var n = +g.value; if (!n) { cap.textContent = ''; cap.className = 'cap'; return; }
    cap.textContent = n > 70 ? n + ' guests is over the 70-guest maximum. Ask about splitting into sessions.' : 'Fits: up to 70 guests.';
    cap.className = 'cap ' + (n > 70 ? 'no' : 'ok');
  });
})();
