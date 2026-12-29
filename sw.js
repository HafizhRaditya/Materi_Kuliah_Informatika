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
const INTI = ["index.html","manifest.webmanifest","ikon/ikon-192.png","ikon/ikon-apple-180.png","css/style.css?v=5adcb053","js/store.js?v=f3bc5516","data/kategori.js?v=eb157159","data/daftar.js?v=afdcc98e","js/ikon.js?v=d7303d05","js/highlight.js?v=e6399f30","js/cari.js?v=d27c353f","js/muat.js?v=dd0d2847","js/jalankan.js?v=c30ba389","js/peta.js?v=0b2935cf","js/visual.js?v=3baa6f4d","js/kuis.js?v=b5a2c6c7","js/kemajuan.js?v=2c6dc1cb","js/luring.js?v=e7b883f4","js/app.js?v=66aa1d72","font/plus-jakarta-sans-tegak.woff2","font/plus-jakarta-sans-miring.woff2"];

importScripts(INTI.find(function (u) { return u.indexOf('data/daftar.js') === 0; }));

const RAK = 'catatan-inti';
const RAK_MESIN = 'catatan-mesin';
const CDN = 'https://cdn.jsdelivr.net/';
const lengkap = function (u) { return new URL(u, self.registration.scope).href; };
const SAH = new Set(INTI.concat(DAFTAR.glosarium, DAFTAR.indeks, DAFTAR.berkas.map(function (b) { return b.url; })).map(lengkap));

/** Semua berkas kerangka dulu, baru index.html. Kalau index.html yang diterima masih versi
    lama, pemasangannya dibatalkan dan diulang peramban nanti; simpanan yang ada tetap utuh. */
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(RAK).then(function (rak) {
    const versi = INTI.filter(function (u) { return /\?v=/.test(u); });
    const lain = INTI.filter(function (u) { return !/\?v=/.test(u) && u !== 'index.html'; });
    return Promise.all(versi.map(function (u) {
      return rak.match(lengkap(u)).then(function (ada) { return ada || rak.add(lengkap(u)); });
    }).concat(lain.map(function (u) { return rak.add(new Request(lengkap(u), { cache: 'reload' })); }))).then(function () {
      return fetch(new Request(lengkap('index.html'), { cache: 'reload' }));
    }).then(function (r) {
      return r.clone().text().then(function (teks) {
        if (!r.ok || !versi.every(function (u) { return teks.indexOf(u) !== -1; })) throw new Error('index.html belum versi terbaru');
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
      return ada || fetch(minta).then(function (r) {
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
