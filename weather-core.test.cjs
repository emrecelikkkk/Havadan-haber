const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const coreSource = fs.readFileSync(path.join(root, 'core.js'), 'utf8');
const context = { Math, Date, Intl, Number, Array, Map, Set };
vm.createContext(context);
vm.runInContext(coreSource, context);

test('WMO açık hava gündüz/gece simgesi', () => {
  assert.equal(context.heroSimgesi(0, 1, 'x'), '☀️');
  assert.equal(context.heroSimgesi(0, 0, 'x'), '🌙');
});
test('WMO yağmur ve kar temaları', () => {
  assert.equal(context.themeFor(61, 1), 'rain');
  assert.equal(context.themeFor(75, 1), 'snow');
});
test('Eksik görüş verisi açık hava kabul edilmez', () => {
  assert.equal(context.visibilityClass(null), 'none');
  assert.equal(context.visibilityClass(500), 'fog');
});
test('Yağış uyarısı eşik histerezisi', () => {
  assert.equal(context.rainSoonHyst(false, { onset: -1 }, 45), true);
  assert.equal(context.rainSoonHyst(true, { onset: -1 }, 30), true);
  assert.equal(context.rainSoonHyst(true, { onset: -1 }, 20), false);
});
test('Yağış durumu değişince tek olay üretilir', () => {
  assert.equal(context.rainChangeEvent('0', true), 'start');
  assert.equal(context.rainChangeEvent('1', false), 'stop');
  assert.equal(context.rainChangeEvent('1', true), null);
});
test('Yağış etiketi Türkçe ondalık kullanır', () => {
  assert.equal(context.mmEtiket(0), '');
  assert.equal(context.mmEtiket(0.4), '0,4 mm');
});
test('app.js içindeki statik DOM kimlikleri HTML içinde var', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  const ids = [...app.matchAll(/getElementById\(["']([^"']+)["']\)/g)].map(m => m[1]);
  const missing = [...new Set(ids.filter(id => !html.includes(`id="${id}"`) && !html.includes(`id='${id}'`)))];
  assert.deepEqual(missing, []);
});
test('Uygulama kabuğu dosyalarının tümü mevcut', () => {
  for (const file of ['index.html', 'app.js', 'core.js', 'styles.css', 'manifest.webmanifest', 'icon.svg', 'sw.js']) {
    assert.ok(fs.existsSync(path.join(root, file)), `${file} bulunamadı`);
  }
});
