// Append a content hash to the stylesheet and script URLs in every page.
// The filenames stay put; only the query string moves, so a new build can
// never be served out of a stale browser cache while /assets/ is sent with
// a long immutable max-age. Safe to run repeatedly.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const DIST = path.join(import.meta.dirname, 'dist');
const ASSETS = ['/assets/css/styles.css', '/assets/js/app.js'];
const HEX = /[0-9a-f]/;

const hashes = {};
for (const a of ASSETS) {
  const f = path.join(DIST, a.slice(1));
  if (!fs.existsSync(f)) {
    console.error('missing ' + a);
    process.exit(1);
  }
  hashes[a] = crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 10);
}

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

// Remove a version query already sitting on this asset URL, so the script
// can run again on an already-processed tree without stacking suffixes.
function stripVersion(html, asset) {
  const marker = asset + '?v=';
  let out = html;
  let i;
  while ((i = out.indexOf(marker)) !== -1) {
    let end = i + marker.length;
    while (end < out.length && HEX.test(out[end])) end++;
    out = out.slice(0, i) + asset + out.slice(end);
  }
  return out;
}

let changed = 0;
for (const f of walk(DIST).filter((f) => f.endsWith('.html'))) {
  const before = fs.readFileSync(f, 'utf8');
  let after = before;
  for (const [asset, hash] of Object.entries(hashes)) {
    after = stripVersion(after, asset);
    after = after.split(asset).join(asset + '?v=' + hash);
  }
  if (after !== before) {
    fs.writeFileSync(f, after);
    changed++;
  }
}

console.log('hashes:', hashes);
console.log('rewrote ' + changed + ' html files');
