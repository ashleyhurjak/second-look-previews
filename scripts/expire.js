// Deletes preview folders whose last day (expiry.json) has passed. Run daily by .github/workflows/expire.yml.
const fs = require('fs');
const exp = JSON.parse(fs.readFileSync('expiry.json', 'utf8')); const today = new Date().toISOString().slice(0, 10); let n = 0;
for (const [dir, last] of Object.entries(exp)) {
  if (last && today > last && fs.existsSync(dir)) { fs.rmSync(dir, { recursive: true }); exp[dir] = 'removed ' + today; n++; console.log('removed', dir); }
}
fs.writeFileSync('expiry.json', JSON.stringify(exp, null, 1)); console.log(n, 'expired');
