// Open now (Central time) from the hours listed on the current site, and the Boppa's Dozen box builder.
(function () {
  var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
  var now = (+p.hour % 24) + (+p.minute) / 60, we = p.weekday === 'Sat' || p.weekday === 'Sun', open = 0;
  function fmt(h) { var x = Math.floor(h) % 12 || 12, m = h % 1 ? ':30' : ''; return x + m + (h < 12 ? ' am' : ' pm'); }
  document.querySelectorAll('[data-shop]').forEach(function (el) {
    var a = (we ? el.dataset.we : el.dataset.wk).split('-').map(Number), is = now >= a[0] && now < a[1], st = el.querySelector('.st');
    st.textContent = is ? 'Open now until ' + fmt(a[1]) : (now < a[0] ? 'Opens today at ' + fmt(a[0]) : 'Closed for today');
    el.classList.toggle('open', is); if (is) open++;
  });
  var c = document.querySelector('[data-open-count]'); if (c) c.textContent = open === 2 ? 'Both shops are open right now.' : open === 1 ? 'One shop is open right now.' : 'Both shops are closed right now. Here is when they open.';

  var F = ['Plain','Everything','Poppyseed','Onion','Sesame','Garlic','Salt','Cheddar','Swiss','Asiago Cheese','Jalapeno','Sundried Tomato','Multigrain','Pumpernickel','Egg','Sunflower','French Toast','Blueberry','Very Berry','Cin Raisin','Cranberry Orange','Apple Cin Crunch','Choc Chip','Peanut Butter','Banana Nut','Mocha Chip','Caramel Latte'];
  var box = [], wrap = document.querySelector('[data-flavors]'); if (!wrap) return;
  var holes = document.querySelector('[data-holes]'), cnt = document.querySelector('[data-count]'), list = document.querySelector('[data-list]');
  for (var i = 0; i < 14; i++) { var li = document.createElement('li'); if (i >= 12) li.className = 'free'; holes.appendChild(li); }
  F.forEach(function (f) { var b = document.createElement('button'); b.type = 'button'; b.textContent = f; b.addEventListener('click', function () { if (box.length < 14) { box.push(f); draw(); } }); wrap.appendChild(b); });
  function draw() {
    cnt.textContent = box.length;
    [].forEach.call(holes.children, function (h, i) { h.textContent = box[i] ? box[i].split(' ').map(function (w) { return w[0]; }).join('') : ''; h.title = box[i] || ''; h.classList.toggle('on', !!box[i]); });
    if (!box.length) { list.textContent = 'Your box is empty. Tap a flavor to add it.'; return; }
    var t = {}; box.forEach(function (f) { t[f] = (t[f] || 0) + 1; });
    list.textContent = Object.keys(t).map(function (f) { return t[f] + ' ' + f; }).join(', ') + (box.length === 14 ? '. Box full: 12 + 2 free.' : '. ' + (14 - box.length) + ' to go.');
  }
  document.querySelector('[data-undo]').addEventListener('click', function () { box.pop(); draw(); });
  document.querySelector('[data-clear]').addEventListener('click', function () { box = []; draw(); });
})();
