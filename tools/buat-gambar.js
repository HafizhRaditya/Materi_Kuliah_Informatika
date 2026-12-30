/* ============================================================
   buat-gambar.js — menggambar ulang semua data/gambar/*.js dari
   sumbernya di tools/gambar/.

     node tools/buat-gambar.js && node tools/buat-daftar.js

   Tiap sumber dinamai menurut berkas materinya (elektronika.js
   untuk data/elektronika.js) dan memanggil:
     F(idTopik, judul, keterangan, [lebar, tinggi], g => { ... })
   Keterangan boleh memakai **tebal** dan `kode`. Lebarnya sebaiknya
   420 supaya ukuran hurufnya seragam. Alat gambarnya di pena.js.
   ============================================================ */
const fs = require('fs');
const path = require('path');
const Pena = require('./gambar/pena.js');
const SUMBER = path.join(__dirname, 'gambar');
const TUJUAN = path.join(__dirname, '../data/gambar');

/** { 'elektronika.js': isi berkasnya, ... } */
function susun() {
  const hasil = {};
  fs.readdirSync(SUMBER).filter(f => f.endsWith('.js') && f !== 'pena.js').sort().forEach(f => {
    const o = {};
    require(path.join(SUMBER, f))((id, judul, ket, [w, h], gambar) => {
      const g = new Pena(w, h);
      gambar(g);
      (o[id] = o[id] || []).push({ judul, ket, svg: g.svg(judul) });
    });
    hasil[f] = '/* DIBUAT OTOMATIS oleh `node tools/buat-gambar.js` dari tools/gambar/' + f + '. Jangan disunting tangan. */\n' +
      'Object.assign(GAMBAR, {\n' + Object.keys(o).map(id => JSON.stringify(id) + ': ' + JSON.stringify(o[id])).join(',\n') + '\n});\n';
  });
  return hasil;
}

module.exports = { susun, TUJUAN };
if (require.main === module) {
  const h = susun();
  fs.mkdirSync(TUJUAN, { recursive: true });
  Object.keys(h).forEach(f => fs.writeFileSync(path.join(TUJUAN, f), h[f]));
  Object.keys(h).forEach(f => console.log(f.padEnd(24), (h[f].match(/"svg":/g) || []).length + ' gambar,', Math.round(h[f].length / 1024) + ' KB'));
}
