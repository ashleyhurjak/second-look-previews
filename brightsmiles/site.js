// Open now (Grand Junction, CO: America/Denver). Hours from the practice's contact page: Mon-Thu 8-5, Fri 8-noon.
(function () {
  var H = { 1: [8, 17], 2: [8, 17], 3: [8, 17], 4: [8, 17], 5: [8, 12] }, N = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
  var g = function (t) { for (var i = 0; i < p.length; i++) if (p[i].type === t) return p[i].value; };
  var d = N.indexOf(g('weekday')), t = +g('hour') + (+g('minute')) / 60, h = H[d];
  document.querySelectorAll('.hours tr[data-d]').forEach(function (r) { if (r.dataset.d.split(',').indexOf(String(d)) > -1) r.className = 'now'; });
  var s = document.getElementById('status'); if (!s) return;
  var fmt = function (x) { return x === 12 ? 'noon' : (x > 12 ? x - 12 : x) + (x > 12 ? 'pm' : 'am'); };
  if (h && t >= h[0] && t < h[1]) { s.textContent = 'Open now until ' + fmt(h[1]); document.getElementById('dot').className = 'dot on'; }
  else if (h && t < h[0]) s.textContent = 'Opens today at 8am';
  else { var k = d, n = 0; do { k = (k + 1) % 7; n++; } while (!H[k] && n < 8); s.textContent = 'Closed now'; document.getElementById('next').textContent = 'Opens ' + (n === 1 ? 'tomorrow' : N[k]) + ' at 8am. Call (970) 314-2966.'; }
})();
// Parking finder. Directions copied from the practice's Find Our Office page, lightly shortened.
(function () {
  var R = [
    ['From North Avenue, heading west', 'Go through the 1st and North stoplight, then turn right immediately after CarToons. The uphill driveway leads into the parking lot.'],
    ['From North Avenue, heading east', 'Turn left at the 1st and North Avenue stoplight, then turn left immediately after the car lot, beside the 1st and North Terraces sign (before the Olsson Physical Therapy building). Continue into the parking lot.'],
    ['From 1st Street, heading north', 'Go through the stoplight at 1st and North Avenue and turn left just behind the car lot, at the 1st and North Terraces signpost (before the Olsson Physical Therapy building). Continue into the parking lot.'],
    ['From 1st Street, heading south', 'Before the 1st and North Avenue stoplight, turn right at the 1st and North Avenue Terraces sign, just after the Olsson Physical Therapy building and before the car lot. Continue into the parking lot.']
  ];
  var b = [].slice.call(document.querySelectorAll('.dir')); if (!b.length) return;
  b.forEach(function (x) { x.addEventListener('click', function () { b.forEach(function (y) { y.setAttribute('aria-pressed', y === x); }); var r = R[+x.dataset.r]; document.getElementById('rh').textContent = r[0]; document.getElementById('rt').textContent = r[1]; }); });
})();
// Treatment filter; opening a linked treatment.
(function () {
  var c = [].slice.call(document.querySelectorAll('.cat')), d = [].slice.call(document.querySelectorAll('.acc details')); if (!d.length) return;
  c.forEach(function (x) { x.addEventListener('click', function () { c.forEach(function (y) { y.setAttribute('aria-pressed', y === x); }); d.forEach(function (e) { e.hidden = x.dataset.c !== 'all' && e.dataset.c !== x.dataset.c; }); }); });
  var t = location.hash && document.getElementById(location.hash.slice(1)); if (t && t.tagName === 'DETAILS') t.open = true;
})();
