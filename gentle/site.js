// Today's hours (office is in Lawrence, KS: America/Chicago). Hours copied from the practice's website: Mon-Fri 9-1 and 2-5.
(function () {
  var N = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
  var g = function (t) { for (var i = 0; i < p.length; i++) if (p[i].type === t) return p[i].value; };
  var d = N.indexOf(g('weekday')), t = +g('hour') + (+g('minute')) / 60, wk = d >= 1 && d <= 5;
  var row = document.querySelector('.hours tr[data-d="' + (wk ? d : 6) + '"]'); if (row) row.className = 'now';
  var s = document.getElementById('status'); if (!s) return;
  var dot = document.getElementById('dot'), nx = document.getElementById('next'), now = document.getElementById('now');
  var nextDay = d === 5 || d === 6 ? 'Monday' : d === 0 ? 'Monday' : 'tomorrow';
  if (wk && t >= 9 && t < 17) { now.style.display = 'block'; now.style.left = ((t - 9) / 8 * 100) + '%'; }
  if (wk && t >= 9 && t < 13) { s.textContent = 'Open now until 1pm'; dot.className = 'dot open'; nx.textContent = 'Closed 1pm to 2pm, then open until 5pm.'; }
  else if (wk && t >= 13 && t < 14) { s.textContent = 'Closed for lunch, back at 2pm'; nx.textContent = 'Open again 2pm to 5pm today.'; }
  else if (wk && t >= 14 && t < 17) { s.textContent = 'Open now until 5pm'; dot.className = 'dot open'; nx.textContent = 'Opens ' + nextDay + ' at 9am.'; }
  else if (wk && t < 9) { s.textContent = 'Opens today at 9am'; nx.textContent = 'Open 9am to 1pm and 2pm to 5pm today.'; }
  else { s.textContent = 'Closed now'; nx.textContent = 'Opens ' + (wk && d < 5 ? 'tomorrow' : 'Monday') + ' at 9am. Open Monday to Friday, 9am to 1pm and 2pm to 5pm.'; }
})();
// "Can I pay with" checker. Payment methods copied from the practice's Patient Info page.
(function () {
  var box = document.getElementById('pay'); if (!box) return;
  var A = [
    [1, 'Yes', 'Cash is accepted.'],
    [1, 'Yes', 'Personal checks are accepted.'],
    [1, 'Yes', 'Credit and debit cards are accepted, except American Express.'],
    [0, 'Not American Express', 'The office does not accept American Express. Other credit and debit cards are fine.'],
    [1, 'Yes, through CareCredit', 'CareCredit is a patient financing plan. You can apply for interest-free payment plans on the CareCredit website.']
  ];
  var chips = [].slice.call(box.querySelectorAll('.chip')), ans = document.getElementById('answer');
  chips.forEach(function (c, i) {
    c.addEventListener('click', function () {
      chips.forEach(function (x) { x.setAttribute('aria-pressed', x === c); });
      ans.className = 'answer' + (A[i][0] ? '' : ' no');
      ans.innerHTML = '<b></b>'; ans.firstChild.textContent = A[i][1]; ans.appendChild(document.createTextNode(A[i][2]));
    });
  });
})();
// Treatment filter.
(function () {
  var chips = [].slice.call(document.querySelectorAll('[data-f]')); if (!chips.length) return;
  var groups = [].slice.call(document.querySelectorAll('.tg'));
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      chips.forEach(function (x) { x.setAttribute('aria-pressed', x === c); });
      groups.forEach(function (g) { g.hidden = c.dataset.f !== 'all' && g.dataset.g !== c.dataset.f; });
    });
  });
})();
