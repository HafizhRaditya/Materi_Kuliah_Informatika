/* ============================================================
   berkas-data.js — daftar berkas di /data, dipakai alat lain.
   Bukan dijalankan langsung.
   ============================================================ */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const Pencari = require('../js/cari.js');
const AKAR = path.join(__dirname, '..');
const BUKAN_MATERI = ['kategori.js', 'daftar.js', 'indeks.js', 'glosarium.js'];

/** Bagian js/ yang baru dimuat saat dibutuhkan, jadi tidak ada di index.html. */
const MODUL = ['coba', 'mesin', 'mysql', 'perintah', 'git', 'proyek', 'router', 'suricata', 'pelajaran', 'terminal'].filter(function (m) { return fs.existsSync(path.join(AKAR, 'js', m + '.js')); });

function baca(f) { return fs.readFileSync(path.join(AKAR, f), 'utf8'); }

/** Semua berkas materi, misalnya ['data/ads.js', ...]. */
function materi() {
  return fs.readdirSync(path.join(AKAR, 'data')).sort()
    .filter(function (f) { return f.endsWith('.js') && BUKAN_MATERI.indexOf(f) === -1; })
    .map(function (f) { return 'data/' + f; });
}

/** Berkas gambar untuk satu berkas materi, kalau ada. */
function gambar(f) {
  const g = f.replace('data/', 'data/gambar/');
  return fs.existsSync(path.join(AKAR, g)) ? g : undefined;
}

/** Jalankan berkas data lalu kembalikan isinya. */
function jalankan(daftar) {
  const h = { KATEGORI: [], JURUSAN: [], TOPICS: [], GLOSARIUM: [] };
  daftar.forEach(function (f) {
    new Function('KATEGORI', 'JURUSAN', 'TOPICS', 'GLOSARIUM', baca(f))(h.KATEGORI, h.JURUSAN, h.TOPICS, h.GLOSARIUM);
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
    KATEGORI: awal.KATEGORI, JURUSAN: awal.JURUSAN, GLOSARIUM: awal.GLOSARIUM, berkas: berkas,
    TOPICS: berkas.reduce(function (a, b) { return a.concat(b.topik); }, [])
  };
}

/** Isi data/daftar.js dan data/indeks.js yang seharusnya, untuk `d` dari semua().
    Akhir baris disamakan dulu supaya penanda versinya tidak berubah antara
    Windows dan GitHub. */
function susunDaftar(d) {
  const sidik = function (teks) {
    return crypto.createHash('sha1').update(teks.replace(/\r\n/g, '\n')).digest('hex').slice(0, 8);
  };
  const nama = {};
  d.KATEGORI.forEach(function (k) { nama[k.id] = k.nama; });
  // Namanya di jurusan lain ikut dicari: "sistem cerdas" menemukan Kecerdasan Buatan.
  d.JURUSAN.forEach(function (j) {
    Object.keys(j.susunan || {}).forEach(function (s) {
      Object.keys(j.susunan[s]).forEach(function (id) { nama[id] += ' ' + j.susunan[s][id]; });
    });
  });
  const indeks = '/* DIBUAT OTOMATIS oleh `node tools/buat-daftar.js`. Jangan disunting tangan.\n' +
    '   Ringkasan kata semua topik untuk pencarian; bentuknya dijelaskan di js/cari.js. */\n' +
    'const INDEKS_CARI = ' + JSON.stringify(Pencari.susun(d.TOPICS, nama)) + ';\n';
  const isi = {
    istilah: d.GLOSARIUM.length,
    glosarium: 'data/glosarium.js?v=' + sidik(baca('data/glosarium.js')),
    indeks: 'data/indeks.js?v=' + sidik(indeks),
    // Perkiraan unduhan semua materi dalam MB; teksnya menyusut kira-kira sepertiga saat dikirim.
    ukuran: Math.round(d.berkas.reduce(function (n, b) { return n + [b.berkas, gambar(b.berkas)].reduce(function (m, f) { return m + (f ? Buffer.byteLength(baca(f).replace(/\r\n/g, '\n')) : 0); }, 0); }, 0) / 3 / 1048576),
    berkas: d.berkas.map(function (b) {
      const g = gambar(b.berkas);
      return { url: b.berkas + '?v=' + sidik(baca(b.berkas)), gambar: g && g + '?v=' + sidik(baca(g)), topik: b.topik.map(function (t) { return [t.id, t.kategori, t.judul, Object.keys(t.kode).join(' ')]; }) };
    }),
    // Topik yang punya pelajaran terminal: { idTopik: [[idPelajaran, judul, contoh perintah], ...] }
    terminal: require('../js/pelajaran.js').reduce(function (o, p) {
      p.topik.forEach(function (t) { (o[t] = o[t] || []).push([p.id, p.judul, p.langkah.slice(0, 3).map(function (l) { return l.p.split('\n')[0]; })]); });
      return o;
    }, {}),
    modul: MODUL.reduce(function (o, m) { o[m] = 'js/' + m + '.js?v=' + sidik(baca('js/' + m + '.js')); return o; }, {})
  };
  const daftar = '/* DIBUAT OTOMATIS oleh `node tools/buat-daftar.js`. Jangan disunting tangan.\n' +
    '   Daftar judul supaya halaman pertama tidak perlu mengunduh semua materi. */\n' +
    'const DAFTAR = ' + JSON.stringify(isi).replace(/(\{"url")/g, '\n$1') + ';\n';
  return { 'data/daftar.js': daftar, 'data/indeks.js': indeks };
}

/** index.html dengan penanda versi (?v=) terbaru, dan sw.js yang mencatat kerangka situs.
    Akhir baris berkasnya sendiri tidak diubah. */
function susunKerangka(daftar) {
  const versi = function (url) {
    const teks = (daftar[url] || baca(url)).replace(/\r\n/g, '\n');
    return url + '?v=' + crypto.createHash('md5').update(teks).digest('hex').slice(0, 8);
  };
  const inti = ['index.html', 'manifest.webmanifest'];
  const html = baca('index.html').replace(/((?:src|href)=")((?:css|js|data|ikon)\/[\w-]+\.(?:css|js|png))(?:\?v=\w+)?"/g, function (_, awal, url) {
    const u = /\.png$/.test(url) ? url : versi(url);
    inti.push(u);
    return awal + u + '"';
  });
  const modul = JSON.parse(/const DAFTAR = ([\s\S]*);/.exec(daftar['data/daftar.js'])[1]).modul;
  Object.keys(modul).forEach(function (m) { inti.push(modul[m]); });
  baca('css/style.css').replace(/url\("\.\.\/(font\/[^"]+)"\)/g, function (_, u) { inti.push(u); });
  const sw = baca('sw.js').replace(/^const INTI = .*;/m, 'const INTI = ' + JSON.stringify(inti) + ';');
  return { 'index.html': html, 'sw.js': sw };
}

module.exports = { AKAR: AKAR, baca: baca, materi: materi, semua: semua, susunDaftar: susunDaftar, susunKerangka: susunKerangka };
