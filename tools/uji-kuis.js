/* Menguji js/kuis.js terhadap seluruh topik: kunci soal unik, jadwal ulang,
   pemilihan soal, dan pilihan ganda. Jalankan: node tools/uji-kuis.js */
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { TOPICS } = require('./berkas-data.js').semua();
const Kuis = new Function(fs.readFileSync(path.join(__dirname, '../js/kuis.js'), 'utf8') + '\nreturn Kuis;')();

let benih = 7;
const acak = () => (benih = (benih * 48271) % 2147483647) / 2147483647;
const jumlah = { i: 0, s: 0, u: 0, l: 0 };
const kunci = new Set();
let bahan = 0;
for (const t of TOPICS) {
  bahan += t.feynman.istilah.length + t.feynman.uji.length + (t.kesalahanUmum || []).length + t.latihan.length;
  const k = Kuis.kartu(t);
  for (const j of 'isul') assert(k.some(c => c.jenis === j), t.id + ' tidak punya soal jenis ' + j);
  for (const c of k) {
    assert(!kunci.has(c.kunci), 'kunci ganda ' + c.kunci);
    kunci.add(c.kunci);
    jumlah[c.jenis]++;
    assert.strictEqual(Kuis.idTopik(c.kunci), t.id);
    assert(c.depan.trim() && (c.jenis === 'i' ? c.jawab.trim() : c.jenis === 's' ? c.kenapa.trim() && c.benar.trim() : c.jenis === 'l' ? t.latihan[c.nomor] === c.depan && t.kunci[c.nomor].petunjuk.trim() && (t.kunci[c.nomor].jawab || t.kunci[c.nomor].kode) : t.feynman.inti.trim()), 'soal kosong ' + c.kunci);
    if (c.jenis === 'i') {
      const p = Kuis.pilihan(c, TOPICS, acak);
      assert(p.length === 4 && p.includes(c.jawab) && new Set(p.map(x => x.toLowerCase())).size === 4, 'pilihan ' + c.kunci + ' ' + p);
    }
  }
}
assert(kunci.size > bahan * 0.995, 'terlalu banyak soal kembar: ' + kunci.size + ' dari ' + bahan);

/* jadwal: 3, 7, 16, 35, 90 hari; lupa kembali ke besok; ingat terlalu cepat tidak memajukan */
const c = {};
let hari = 100;
for (const j of [3, 7, 16, 35, 90, 90]) { assert.strictEqual(Kuis.nilai(c, 'x/i1', true, hari)[1], hari + j); hari += j; }
assert.deepStrictEqual(Kuis.nilai(c, 'x/i1', false, hari), [0, hari + 1]);
assert.deepStrictEqual(Kuis.nilai(c, 'x/i1', true, hari), [0, hari + 1]);
assert.deepStrictEqual(Kuis.nilai(c, 'x/i1', true, hari + 1), [1, hari + 4]);

(async function () {
  const dasar = { jenis: 'isul', hari: 50, dibaca: () => false, muat: () => Promise.resolve(), acak };
  const susun = o => Kuis.susun(Object.assign({}, dasar, o));
  const unik = s => new Set(s.soal.map(x => x.kunci)).size === s.soal.length;

  for (const kat of new Set(TOPICS.map(t => t.kategori))) {
    const topik = TOPICS.filter(t => t.kategori === kat);
    const s = await susun({ topik, jumlah: 30, catatan: {} });
    assert(s.soal.length === 30 && unik(s) && s.soal.every(x => x.topik.kategori === kat), 'kuis ' + kat);
  }
  let dimuat = 0;
  await susun({ topik: TOPICS, jumlah: 10, catatan: {}, muat: () => { dimuat++; return Promise.resolve(); } });
  assert(dimuat <= 10, 'kuis campuran memuat ' + dimuat + ' topik');

  const satu = [TOPICS[0]];
  const semua = Kuis.kartu(TOPICS[0]);
  let s = await susun({ topik: satu, jumlah: 100, catatan: {} });
  assert.strictEqual(s.soal.length, semua.length);
  assert((await susun({ topik: satu, jumlah: 100, catatan: {}, jenis: 's' })).soal.every(x => x.jenis === 's'));

  const cat = { 'hilang/i9': [0, 1], [TOPICS[0].id + '/i-usang']: [0, 1], [semua[0].kunci]: [0, 49], [semua[1].kunci]: [2, 60] };
  s = await susun({ topik: TOPICS, jumlah: 10, catatan: cat, hanyaUlang: true });
  assert.deepStrictEqual(s.soal.map(x => x.kunci), [semua[0].kunci]);
  assert(!cat[TOPICS[0].id + '/i-usang'], 'riwayat soal yang sudah tidak ada harus dibersihkan');
  s = await susun({ topik: satu, jumlah: 100, catatan: cat });
  assert(s.soal.length === semua.length - 1 && !s.soal.some(x => x.kunci === semua[1].kunci), 'yang belum waktunya jangan ikut');
  const penuh = {};
  semua.forEach(x => { penuh[x.kunci] = [1, 60]; });
  s = await susun({ topik: satu, jumlah: 5, catatan: penuh });
  assert(s.tambahan && s.soal.length === 5);
  s = await susun({ topik: TOPICS, jumlah: 8, catatan: {}, dibaca: id => id === TOPICS[9].id });
  assert(s.soal.every(x => x.topik === TOPICS[9]), 'topik yang sudah dibaca didahulukan');

  console.log(kunci.size + ' soal: ' + jumlah.i + ' istilah, ' + jumlah.s + ' kesalahan umum, ' + jumlah.u + ' pertanyaan terbuka, ' + jumlah.l + ' latihan.');
  console.log('BERSIH');
})().catch(e => { console.log('GAGAL', e.message); process.exit(1); });
