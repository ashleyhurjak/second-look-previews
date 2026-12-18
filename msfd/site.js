// Open-now status (office is in Madison, WI: America/Chicago). Hours copied from the practice's contact page.
(function () {
  var H = { 1: [8, 16], 2: [8, 16], 3: [7, 15], 4: [7, 15] }, N = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
  var g = function (t) { for (var i = 0; i < p.length; i++) if (p[i].type === t) return p[i].value; };
  var d = N.indexOf(g('weekday')), now = +g('hour') + (+g('minute')) / 60, h = H[d];
  var fmt = function (x) { return (x > 12 ? x - 12 : x) + (x >= 12 ? 'pm' : 'am'); };
  var s = document.getElementById('status'), dot = document.getElementById('dot'), nx = document.getElementById('next');
  var row = document.querySelector('.hours tr[data-d="' + d + '"]'); if (row) row.className = 'now';
  if (!s) return;
  if (h && now >= h[0] && now < h[1]) { s.textContent = 'Open now until ' + fmt(h[1]); dot.className = 'dot open'; }
  else if (h && now < h[0]) { s.textContent = 'Opens today at ' + fmt(h[0]); }
  else {
    var k = d, n = 0; do { k = (k + 1) % 7; n++; } while (!H[k] && n < 8);
    s.textContent = 'Closed now'; nx.textContent = 'Opens ' + N[k] + ' at ' + fmt(H[k][0]) + '. Mon and Tue 8 to 4, Wed and Thu 7 to 3.';
  }
})();
// First-visit picker. Text is the practice's own wording from its New Patients page.
(function () {
  var box = document.getElementById('picker'); if (!box) return;
  var D = [
    ['Free consultation', "Do you dip your toes in first instead of diving right in? Come see us for a free consultation. We'll learn more about you and your dental needs. If there is a specific issue you want to address, this is the perfect way to test the waters.", 'Ask for a free consultation'],
    ['Focus on your needs', "If you have a dental emergency or an immediate need, we're okay with that too. We'll make our introduction a bit quicker than standard and get your immediate concern handled straight away.", 'Request an urgent visit'],
    ['Comprehensive exam', "Our new patient exam takes about two hours. Why? We'd rather meet you when you're upright, without a napkin around your neck. What we learn from meeting you informs how we spend that time with you.", 'Request a comprehensive exam'],
    ['Care for a lifetime', 'Whether four or sixty-four, you can count on our team to help your teeth last a lifetime. First exams for kids under the age of three are complimentary.', 'Book a family visit']
  ];
  var tabs = [].slice.call(box.querySelectorAll('[role=tab]')), panel = document.getElementById('pp');
  function pick(i, focus) {
    tabs.forEach(function (t, j) { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
    panel.setAttribute('aria-labelledby', 'pt' + i);
    document.getElementById('pname').textContent = D[i][0]; document.getElementById('ptext').textContent = D[i][1]; document.getElementById('pcta').textContent = D[i][2];
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pick(i); });
    t.addEventListener('keydown', function (e) {
      var k = e.key; if (k === 'ArrowDown' || k === 'ArrowRight') { e.preventDefault(); pick((i + 1) % 4, true); }
      if (k === 'ArrowUp' || k === 'ArrowLeft') { e.preventDefault(); pick((i + 3) % 4, true); }
    });
  });
})();
// Membership Club calculator. Prices copied from the practice's New Patients page.
(function () {
  var c = document.getElementById('calc'); if (!c) return;
  var n = { a: 2, k: 2, p: 0 }, Y = { a: 525, k: 425, p: 925 }, M = { a: 55, k: 45, p: 95 };
  var $ = function (x) { return '$' + x.toLocaleString('en-US'); };
  function draw() {
    ['a', 'k', 'p'].forEach(function (x) { document.getElementById('n' + x).textContent = n[x]; });
    var members = n.a + n.k + n.p;
    document.getElementById('ty').textContent = $(n.a * Y.a + n.k * Y.k + n.p * Y.p);
    document.getElementById('tm').textContent = $(n.a * M.a + n.k * M.k + n.p * M.p) + ' a month';
    document.getElementById('tn').textContent = members ? 'Monthly plans add a one-time $150 activation fee per membership (' + $(150 * members) + ' for ' + members + '), which includes each member\'s first month.' : 'Add at least one member to see a total.';
  }
  c.addEventListener('click', function (e) { var b = e.target.closest('button[data-k]'); if (!b) return; var k = b.dataset.k; n[k] = Math.max(0, Math.min(9, n[k] + (+b.dataset.v))); draw(); });
  draw();
})();
