/* Menguji js/kemajuan.js: menulis, membaca, dan menggabungkan cadangan, termasuk
   berkas yang rusak atau diubah orang. Jalankan: node tools/uji-kemajuan.js */
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { TOPICS } = require('./berkas-data.js').semua();
const PELAJARAN = require('../js/pelajaran.js');
const js = f => fs.readFileSync(path.join(__dirname, '../js', f), 'utf8');
const { Kuis, Kemajuan: K } = new Function(js('kuis.js') + js('kemajuan.js') + '\nreturn { Kuis, Kemajuan };')();
const T = Kuis.JEDA.length;

let benih = 11;
const acak = n => (benih = (benih * 48271) % 2147483647) % n;
const contoh = () => TOPICS.filter(() => acak(3) === 0);
function buat() {
  const kuis = {};
  contoh().forEach(t => Kuis.kartu(t).forEach(c => {
    if (acak(4)) return;
    const n = acak(T);
    kuis[c.kunci] = [n, 20800 + acak(30) + Kuis.JEDA[n]];
  }));
  const latihan = {};
  contoh().forEach(t => { latihan[t.id] = t.latihan.map((_, i) => i).filter(() => acak(2)); if (!latihan[t.id].length) delete latihan[t.id]; });
  const terminal = {};
  PELAJARAN.forEach(p => { if (acak(2)) terminal[p.id] = [0, acak(p.langkah.length - 1) + 1]; });
  return { dibaca: contoh().map(t => t.id), simpanan: contoh().map(t => t.id), latihan, terminal, kuis, terakhir: TOPICS[acak(TOPICS.length)].id };
}

/* 1. Kemajuan sungguhan kembali utuh, dan semua id serta kunci soal diterima */
const a = buat(), b = buat();
assert.deepStrictEqual(K.baca(K.tulis(a, '2026-12-29'), T), { dibuat: '2026-12-29', data: a });
assert.deepStrictEqual(K.baca('\uFEFF' + K.tulis(b, '2026-12-29'), T).data, b, 'penanda BOM dari Notepad harus diabaikan');
const semua = { dibaca: TOPICS.map(t => t.id), simpanan: [], latihan: {}, terminal: {}, kuis: {}, terakhir: '' };
TOPICS.forEach(t => { semua.latihan[t.id] = t.latihan.map((_, i) => i); Kuis.kartu(t).forEach(c => { semua.kuis[c.kunci] = [1, 20000]; }); });
assert.deepStrictEqual(K.rapikan(semua, T), semua);

/* 2. Gabungan: tidak ada tanda yang hilang, arahnya tidak berpengaruh, dan aman diulang */
const urut = d => ({ dibaca: [...d.dibaca].sort(), simpanan: [...d.simpanan].sort(), kuis: d.kuis,
  terminal: Object.fromEntries(Object.entries(d.terminal).map(([k, v]) => [k, [...v].sort((x, y) => x - y)])),
  latihan: Object.fromEntries(Object.entries(d.latihan).map(([k, v]) => [k, [...v].sort((x, y) => x - y)])) });
const ab = K.gabung(a, b, Kuis.JEDA), ba = K.gabung(b, a, Kuis.JEDA);
assert.deepStrictEqual(urut(ab), urut(ba));
assert.deepStrictEqual(K.gabung(ab, b, Kuis.JEDA), ab);
for (const d of [a, b]) {
  assert(d.dibaca.every(x => ab.dibaca.includes(x)) && d.simpanan.every(x => ab.simpanan.includes(x)));
  assert(Object.keys(d.latihan).every(k => d.latihan[k].every(n => ab.latihan[k].includes(n))));
  assert(Object.keys(d.terminal).every(k => d.terminal[k].every(n => ab.terminal[k].includes(n))));
  assert(Object.keys(d.kuis).every(k => ab.kuis[k]));
}
assert.strictEqual(ab.terakhir, a.terakhir);
assert.deepStrictEqual(ab.simpanan.slice(0, a.simpanan.length), a.simpanan, 'urutan simpanan di perangkat ini dipertahankan');

/* 3. Soal di dua perangkat: jawaban terbaru yang berlaku, walaupun jawabannya "lupa" */
const satu = v => ({ dibaca: [], simpanan: [], latihan: {}, terminal: {}, kuis: { 'x/i1': v }, terakhir: '' });
const adu = (x, y) => K.gabung(satu(x), satu(y), Kuis.JEDA).kuis['x/i1'];
const ingatLama = [3, 100 + Kuis.JEDA[3]], lupaBaru = [0, 105 + Kuis.JEDA[0]];
assert.deepStrictEqual(adu(ingatLama, lupaBaru), lupaBaru);
assert.deepStrictEqual(adu(lupaBaru, ingatLama), lupaBaru);
assert.deepStrictEqual(adu([2, 100 + Kuis.JEDA[2]], [0, 100 + Kuis.JEDA[0]]), [0, 100 + Kuis.JEDA[0]], 'hari yang sama: yang lebih cepat diulang');

/* 4. Berkas yang salah ditolak dengan pesan yang bisa dimengerti */
const pesan = teks => { try { K.baca(teks, T); } catch (e) { return e.message; } return ''; };
for (const x of ['', 'halo', '[]', 'null', '42', '{}', '{"situs":"lain","versi":1}', K.tulis(a, '2026-12-29').slice(0, 500)]) assert(/bukan berkas cadangan/.test(pesan(x)), x.slice(0, 30));
assert(/lebih baru/.test(pesan('{"situs":"catatan-kuliah-informatika","versi":2,"data":{}}')));

/* 5. Isi yang diutak-atik dibuang, sisanya tetap dipakai */
const jahat = JSON.parse('{"situs":"catatan-kuliah-informatika","versi":1,"dibuat":"<b>kemarin</b>","data":{' +
  '"dibaca":["queue","<img src=x onerror=alert(1)>",5,null,"queue","__proto__"],"simpanan":"queue","terakhir":{"a":1},' +
  '"terminal":{"proses":[2,2,"1"],"izin":7},"latihan":{"queue":[0,1,1,-1,2.5,"3",1000],"__proto__":[1],"stack":"semua"},' +
  '"kuis":{"queue/i1abc":[1,20000,"lebih"],"queue/x1":[1,1],"queue/i2":[99,1],"queue/i3":["1",1],"queue/i4":[1,null],"__proto__":[1,1]}}}');
assert.deepStrictEqual(K.baca(JSON.stringify(jahat), T), { dibuat: '', data: {
  dibaca: ['queue'], simpanan: [], latihan: { queue: [0, 1] }, terminal: { proses: [2] }, kuis: { 'queue/i1abc': [1, 20000] }, terakhir: '' } });
assert.strictEqual({}.queue, undefined);
assert.deepStrictEqual(K.rapikan(undefined, T), { dibaca: [], simpanan: [], latihan: {}, terminal: {}, kuis: {}, terakhir: '' });

const kb = d => Math.round(K.tulis(d, '2026-12-29').length / 1024);
console.log('Cadangan contoh ' + kb(a) + ' KB; semua topik dan ' + Object.keys(semua.kuis).length + ' soal kuis: ' + kb(semua) + ' KB');
console.log('BERSIH');
