/* Menjalankan semua pemeriksa sekaligus dan merangkum hasilnya. Dipakai juga oleh
   GitHub Actions (.github/workflows/uji.yml) setiap kali ada perubahan yang dikirim.
     node tools/uji-semua.js                semuanya, sekitar 2 menit
     node tools/uji-semua.js validasi       yang disebut saja
     node tools/uji-semua.js -uji-kunci     semuanya kecuali itu (tinggal belasan detik)
   Yang gagal diulang sekali sendirian, karena uji-terminal butuh internet dan
   uji-kunci bisa kehabisan waktu saat komputer sibuk. */
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');

const minta = process.argv.slice(2);
const tidak = minta.filter(x => x[0] === '-').map(x => x.slice(1));
const hanya = minta.filter(x => x[0] !== '-');
const semua = fs.readdirSync(__dirname).filter(f => /^(validasi|uji-.*)\.js$/.test(f) && f !== 'uji-semua.js').map(f => f.slice(0, -3));
const asing = tidak.concat(hanya).filter(x => !semua.includes(x));
if (asing.length) { console.log('Tidak ada pemeriksa bernama ' + asing.join(', ') + '. Pilihannya: ' + semua.join(', ')); process.exit(1); }
const pakai = semua.filter(x => !tidak.includes(x) && (!hanya.length || hanya.includes(x)));

const uji = nama => new Promise(r => {
  const mulai = Date.now();
  execFile(process.execPath, [path.join(__dirname, nama + '.js')], { maxBuffer: 1 << 26 }, (e, out, err) =>
    r({ ok: !e && out.includes('BERSIH'), teks: (out + err).trim(), detik: Math.round((Date.now() - mulai) / 1000) }));
});

(async function () {
  const gagal = [];
  await Promise.all(pakai.map(async nama => {
    const h = await uji(nama);
    if (h.ok) console.log('ok ' + nama + ' (' + h.detik + ' detik)'); else { gagal.push(nama); console.log('.. ' + nama + ' belum lolos, diulang nanti:\n' + h.teks.split('\n').filter(b => /^!/.test(b)).slice(0, 5).join('\n').slice(0, 1500)); }
  }));
  let salah = 0;
  for (const nama of gagal) {
    const h = await uji(nama);
    if (h.ok) { console.log('ok ' + nama + ' (baru lolos di percobaan kedua)'); continue; }
    salah++;
    const akhir = h.teks.split('\n').slice(-60).join('\n');
    console.log('!! GAGAL ' + nama + '\n' + akhir);
    if (process.env.GITHUB_ACTIONS) console.log('::error title=' + nama + '::' + akhir.replace(/%/g, '%25').replace(/\r/g, '').replace(/\n/g, '%0A'));
  }
  console.log(salah ? 'GAGAL: ' + salah + ' dari ' + pakai.length : 'BERSIH: ' + pakai.length + ' pemeriksa');
  process.exit(salah ? 1 : 0);
})();
