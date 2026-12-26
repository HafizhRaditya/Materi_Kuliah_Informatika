/* ============================================================
   berkas-data.js — daftar berkas di /data, dipakai alat lain.
   Bukan dijalankan langsung.
   ============================================================ */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const AKAR = path.join(__dirname, '..');
const BUKAN_MATERI = ['kategori.js', 'daftar.js', 'glosarium.js'];

function baca(f) { return fs.readFileSync(path.join(AKAR, f), 'utf8'); }

/** Semua berkas materi, misalnya ['data/ads.js', ...]. */
function materi() {
  return fs.readdirSync(path.join(AKAR, 'data')).sort()
    .filter(function (f) { return f.endsWith('.js') && BUKAN_MATERI.indexOf(f) === -1; })
    .map(function (f) { return 'data/' + f; });
}

/** Jalankan berkas data lalu kembalikan isinya. */
function jalankan(daftar) {
  const h = { KATEGORI: [], TOPICS: [], GLOSARIUM: [] };
  daftar.forEach(function (f) {
    new Function('KATEGORI', 'TOPICS', 'GLOSARIUM', baca(f))(h.KATEGORI, h.TOPICS, h.GLOSARIUM);
  });
  return h;
}

/** Materi lengkap, berurutan menurut data/kategori.js. */
function semua() {
  const awal = jalankan(['data/kategori.js', 'data/glosarium.js']);
  const urut = {};
  awal.KATEGORI.forEach(function (k, i) { urut[k.id] = i; });
  const berkas = materi().map(function (f) { return { berkas: f, topik: jalankan([f]).TOPICS }; })
    .sort(function (a, b) {
      const x = a.topik.length ? urut[a.topik[0].kategori] : 999;
      const y = b.topik.length ? urut[b.topik[0].kategori] : 999;
      return (x === undefined ? 998 : x) - (y === undefined ? 998 : y);
    });
  return {
    KATEGORI: awal.KATEGORI, GLOSARIUM: awal.GLOSARIUM, berkas: berkas,
    TOPICS: berkas.reduce(function (a, b) { return a.concat(b.topik); }, [])
  };
}

/** Isi data/daftar.js yang seharusnya. Akhir baris disamakan dulu supaya
    penanda versinya tidak berubah antara Windows dan GitHub. */
function susunDaftar() {
  const d = semua();
  const sidik = function (f) {
    return crypto.createHash('sha1').update(baca(f).replace(/\r\n/g, '\n')).digest('hex').slice(0, 8);
  };
  const isi = {
    istilah: d.GLOSARIUM.length,
    glosarium: 'data/glosarium.js?v=' + sidik('data/glosarium.js'),
    berkas: d.berkas.map(function (b) {
      return { url: b.berkas + '?v=' + sidik(b.berkas), topik: b.topik.map(function (t) { return [t.id, t.kategori, t.judul]; }) };
    })
  };
  return '/* DIBUAT OTOMATIS oleh `node tools/buat-daftar.js`. Jangan disunting tangan.\n' +
    '   Daftar judul supaya halaman pertama tidak perlu mengunduh semua materi. */\n' +
    'const DAFTAR = ' + JSON.stringify(isi).replace(/(\{"url")/g, '\n$1') + ';\n';
}

module.exports = { AKAR: AKAR, baca: baca, materi: materi, semua: semua, susunDaftar: susunDaftar };
