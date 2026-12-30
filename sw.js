/* ============================================================
   sw.js — membuat situs bisa dibuka tanpa internet.

   Rak `catatan-inti` berisi kerangka situs (INTI) dan materi yang
   pernah dibuka atau sengaja disimpan lewat halaman #/luring.
   Rak `catatan-mesin` berisi mesin bahasa pemrograman dari CDN,
   disimpan setelah pertama kali dipakai.

   Setiap alamat memakai penanda versi (?v=), jadi isi yang sudah
   tersimpan tidak pernah usang: versi baru berarti alamat baru.
   Diuji oleh `node tools/uji-luring.js`.
   ============================================================ */
/* Baris berikut DIISI OTOMATIS oleh `node tools/buat-daftar.js`. */
const INTI = ["index.html","manifest.webmanifest","ikon/ikon-192.png","ikon/ikon-apple-180.png","css/style.css?v=cc7a7585","js/store.js?v=2db316db","data/kategori.js?v=613b7f40","data/daftar.js?v=35eb20fb","js/ikon.js?v=4b416abd","js/highlight.js?v=b509f57f","js/cari.js?v=d27c353f","js/muat.js?v=2fd51689","js/jalankan.js?v=24bfa06d","js/jurusan.js?v=9f19faee","js/peta.js?v=c7dd45a8","js/visual.js?v=3baa6f4d","js/kuis.js?v=1ff5e3a2","js/kemajuan.js?v=14270760","js/luring.js?v=a51619a6","js/app.js?v=83926c26","js/coba.js?v=a7410af9","js/mesin.js?v=c07653b4","js/mysql.js?v=182792c6","js/perintah.js?v=c0531663","js/git.js?v=21f80e01","js/proyek.js?v=4e74da07","js/router.js?v=11964e9f","js/suricata.js?v=0e1ec55f","js/pelajaran.js?v=e150b8e8","js/terminal.js?v=b3138ac2","font/plus-jakarta-sans-tegak.woff2","font/plus-jakarta-sans-miring.woff2"];

importScripts(INTI.find(function (u) { return u.indexOf('data/daftar.js') === 0; }));

const RAK = 'catatan-inti';
const RAK_MESIN = 'catatan-mesin';
const CDN = 'https://cdn.jsdelivr.net/';
const lengkap = function (u) { return new URL(u, self.registration.scope).href; };
const SAH = new Set(INTI.concat(DAFTAR.glosarium, DAFTAR.indeks, DAFTAR.berkas.map(function (b) { return b.url; }), DAFTAR.berkas.map(function (b) { return b.gambar; }).filter(Boolean)).map(lengkap));

/** Semua berkas kerangka dulu, baru index.html. Kalau index.html yang diterima masih versi
    lama, pemasangannya dibatalkan dan diulang peramban nanti; simpanan yang ada tetap utuh. */
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(RAK).then(function (rak) {
    const versi = INTI.filter(function (u) { return /\?v=/.test(u); });
    // Modul tidak disebut di index.html, melainkan di data/daftar.js yang sudah ikut diperiksa.
    const modul = Object.keys(DAFTAR.modul).map(function (m) { return DAFTAR.modul[m]; });
    const lain = INTI.filter(function (u) { return !/\?v=/.test(u) && u !== 'index.html'; });
    return Promise.all(versi.map(function (u) {
      return rak.match(lengkap(u)).then(function (ada) { return ada || rak.add(lengkap(u)); });
    }).concat(lain.map(function (u) { return rak.add(new Request(lengkap(u), { cache: 'reload' })); }))).then(function () {
      // Alamat akar, bukan index.html: Cloudflare Pages mengalihkan index.html ke "/", dan jawaban
      // hasil pengalihan ditolak peramban saat dipakai membuka halaman tanpa internet.
      return fetch(new Request(lengkap(''), { cache: 'reload' }));
    }).then(function (r) {
      return r.clone().text().then(function (teks) {
        if (!r.ok || !versi.every(function (u) { return teks.indexOf(u) !== -1 || modul.indexOf(u) !== -1; })) throw new Error('index.html belum versi terbaru');
        return rak.put(lengkap('index.html'), r);
      });
    });
  }).then(function () { return self.skipWaiting(); }));
});

/** Buang isi versi lama. Materi yang tidak berubah tetap dipakai. */
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.open(RAK).then(function (rak) {
    return rak.keys().then(function (isi) {
      return Promise.all(isi.filter(function (r) { return !SAH.has(r.url); }).map(function (r) { return rak.delete(r); }));
    });
  }).then(function () { return self.clients.claim(); }));
});

/** Ambil dari rak; kalau belum ada, unduh lalu simpan bila `boleh`. */
function dariRak(nama, minta, boleh) {
  return caches.open(nama).then(function (rak) {
    return rak.match(minta).then(function (ada) {
      // Skrip yang dimuat Worker diminta tanpa CORS, dan jawabannya tidak bisa diperiksa; karena itu diminta ulang dengan CORS.
      return ada || fetch(nama === RAK_MESIN ? new Request(minta.url, { mode: 'cors', credentials: 'omit' }) : minta).then(function (r) {
        if (r.status === 200 && r.type !== 'opaque' && boleh) {
          const salinan = r.clone();
          rak.put(minta, salinan).catch(function () { /* penyimpanan penuh: tetap jalan tanpa disimpan */ });
        }
        return r;
      });
    });
  });
}

/** Halaman: utamakan yang terbaru, tetapi jangan menunggu sambungan yang mati. */
function halaman(minta) {
  const simpanan = function () {
    return caches.open(RAK).then(function (rak) { return rak.match(lengkap('index.html')); });
  };
  return new Promise(function (jadi, gagal) {
    const jam = setTimeout(function () { simpanan().then(function (r) { if (r) jadi(r); }); }, 4000);
    fetch(minta).then(function (r) { clearTimeout(jam); jadi(r); }, function (x) {
      clearTimeout(jam);
      simpanan().then(function (r) { if (r) jadi(r); else gagal(x); }, gagal);
    });
  });
}

self.addEventListener('fetch', function (e) {
  const minta = e.request;
  if (minta.method !== 'GET') return;
  if (minta.mode === 'navigate') {
    // Hanya halaman situs ini; alamat lain di bawahnya (misalnya gambar) dibiarkan.
    const alamat = minta.url.split(/[?#]/)[0];
    if (alamat === lengkap('') || alamat === lengkap('index.html')) e.respondWith(halaman(minta));
    return;
  }
  if (minta.url.indexOf(CDN) === 0) e.respondWith(dariRak(RAK_MESIN, minta, true));
  else if (SAH.has(minta.url)) e.respondWith(dariRak(RAK, minta, true));
});
