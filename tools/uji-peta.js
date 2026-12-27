/* Memeriksa js/peta.js: id sah, tidak melingkar, urutan belajar benar.
   Jalankan: node tools/uji-peta.js */
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { KATEGORI } = require('./berkas-data.js').semua();
const Peta = new Function('KATEGORI', fs.readFileSync(path.join(__dirname, '../js/peta.js'), 'utf8') + '\nreturn Peta;')(KATEGORI);

const id = KATEGORI.map(k => k.id);
let resmi = 0, saran = 0;
for (const [x, a] of Object.entries(Peta.RESMI)) { assert(id.includes(x), x); a.forEach(y => { assert(id.includes(y), y); resmi++; }); }
for (const [x, a] of Object.entries(Peta.SARAN)) {
  assert(id.includes(x), x);
  for (const [y, s] of Object.entries(a)) { assert(id.includes(y) && s, y); assert(!(Peta.RESMI[x] || []).includes(y), 'ganda ' + x + ' ' + y); saran++; }
}
for (const x of id) for (const s of [false, true]) {
  const r = Peta.rantai(x, s);
  assert(!r.includes(x), 'melingkar: ' + x);
  assert.strictEqual(new Set(r).size, r.length);
  r.forEach((y, i) => Peta.langsung(y, s).forEach(z => assert(r.indexOf(z) !== -1 && r.indexOf(z) < i, 'urutan ' + x + ': ' + z + ' harus sebelum ' + y)));
  Peta.membuka(x, s).forEach(y => assert(Peta.langsung(y, s).includes(x)));
}
assert.deepStrictEqual(Peta.rantai('erp'), ['algoritma', 'struktur-data', 'oop']);
console.log(id.length + ' mata kuliah, ' + resmi + ' prasyarat resmi, ' + saran + ' saran belajar.\nBERSIH');
