/* Memeriksa kontras warna di css/style.css menurut WCAG 2.1:
   teks biasa minimal 4,5:1. Jalankan: node tools/uji-kontras.js */
const css = require('fs').readFileSync(require('path').join(__dirname, '../css/style.css'), 'utf8');
function tema(pemilih) {
  const isi = css.slice(css.indexOf(pemilih + ' {'));
  const v = {};
  isi.slice(0, isi.indexOf('\n}')).replace(/--([\w-]+):\s*(#[0-9a-f]{6})/gi, (_, k, w) => { v[k] = w; });
  return v;
}
const lum = w => [1, 3, 5].map(i => parseInt(w.slice(i, i + 2), 16) / 255)
  .map(c => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
const rasio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const terang = tema(':root'), gelap = tema(':root[data-theme="dark"]');
const pasangan = [];
const token = ['c-key', 'c-str', 'c-com', 'c-num', 'c-fn', 'c-prep'];
['text', 'muted', 'accent'].forEach(t => ['bg', 'surface', 'surface-2', 'accent-sf'].forEach(l => pasangan.push([t, l])));
['bad-sf', 'warn-sf', 'hero'].forEach(l => pasangan.push(['text', l]));
token.forEach(t => ['surface', 'surface-2'].forEach(l => pasangan.push([t, l])));
pasangan.push(['on-accent', 'accent'], ['ok', 'ok-sf'], ['bad', 'bad-sf'], ['warn', 'surface'], ['violet', 'violet-sf']);

let gagal = 0, terendah = 99;
function cek(nama, a, b) {
  const r = a && b ? rasio(a, b) : 0;
  terendah = Math.min(terendah, r);
  if (r < 4.5) { gagal++; console.log('GAGAL', nama, r.toFixed(2)); }
}
[['terang', terang], ['gelap', gelap]].forEach(([n, v]) => pasangan.forEach(([a, b]) => cek(n + ' ' + a + '/' + b, v[a], v[b])));
let petak = 0;
css.replace(/\.(w\d) \{ --w1: (#\w{6}); --w2: (#\w{6})/g, (_, n, a, b) => { petak++; cek('petak ' + n + ' awal', '#ffffff', a); cek('petak ' + n + ' akhir', '#ffffff', b); });
if (petak !== 9) { gagal++; console.log('Petak terbaca', petak, 'dari 9'); }
console.log(gagal ? gagal + ' pasangan gagal' : 'BERSIH - semua pasangan warna minimal 4,5:1 (terendah ' + terendah.toFixed(2) + ':1).');
process.exit(gagal ? 1 : 0);
