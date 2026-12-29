/* Memeriksa tipe semua kode TypeScript di materi (contoh topik, Bedah, dan kunci jawaban)
   dengan kompilator dan aturan yang sama seperti tombol "Coba sendiri". Kode yang memang
   dibuat salah ditandai // @ts-expect-error; kode Bedah boleh salah asalkan pesannya
   ditulis persis di komentar penutupnya.
   Butuh internet: kompilatornya diambil dari jsDelivr ke memori, tidak disimpan.
   Jalankan: node tools/uji-typescript.js */
const fs = require('fs');
const path = require('path');
const { TOPICS } = require('./berkas-data.js').semua();

// Ambil pekerja TypeScript dari js/mesin.js, lalu jalankan di sini tanpa peramban.
const mesin = fs.readFileSync(path.join(__dirname, '../js/mesin.js'), 'utf8');
const alamat = 'https://cdn.jsdelivr.net/npm/' + /npm\/(typescript@[\d.]+\/lib\/)/.exec(mesin)[1];
const mulai = mesin.indexOf('  function pekerjaTs() {');
const pekerja = mesin.slice(mulai, mesin.indexOf('\n  }\n', mulai) + 4);

(async function () {
  const kompilator = { exports: {} };
  new Function('module', 'exports', 'require', '__filename', '__dirname', await (await fetch(alamat + 'typescript.js')).text())(kompilator, kompilator.exports, require, 'typescript.js', '.');
  let terima;
  const self = { postMessage: d => { if (!d.siap) terima(d); } };
  new Function('self', 'ts', 'importScripts', pekerja + '\npekerjaTs();')(self, kompilator.exports, () => {});
  const periksa = kode => new Promise(r => { terima = r; self.onmessage({ data: { kode, alamat } }); });

  const masalah = [];
  let banyak = 0;
  async function uji(nama, kode) {
    banyak++;
    const h = await periksa(kode);
    if (h.rusak) throw new Error(h.rusak);
    if (h.salah.length) masalah.push(nama + '\n    ' + h.salah.join('\n    '));
  }
  for (const t of TOPICS) {
    if (t.kode && t.kode.ts) await uji(t.id, t.kode.ts);
    for (const [n, k] of Object.entries(t.kunci || {})) if (k.bahasa === 'ts') await uji(t.id + ' kunci ' + (+n + 1), k.kode);
    if (t.kategori !== 'typescript') continue;
    for (const l of t.logicSyntax) {
      banyak++;
      const i = l.kode.lastIndexOf('\n/* main.ts:');
      const h = await periksa(i < 0 ? l.kode : l.kode.slice(0, i));
      const tertulis = i < 0 ? '' : l.kode.slice(i + 4, -3).trim();
      if (h.salah.join('\n') !== tertulis) masalah.push(t.id + ' Bedah: pesan yang tertulis tidak sama\n    ' + h.salah.join('\n    '));
    }
  }
  masalah.forEach(m => console.log('! ' + m));
  console.log(banyak + ' kode TypeScript diperiksa dengan versi ' + kompilator.exports.version + '.');
  console.log(masalah.length ? 'GAGAL: ' + masalah.length : 'BERSIH');
  process.exit(masalah.length ? 1 : 0);
})().catch(e => { console.log('GAGAL', e.message); process.exit(1); });
