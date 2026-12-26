/* ============================================================
   muat.js — memuat isi materi seperlunya.

   Halaman pertama hanya memuat data/daftar.js (judul semua topik).
   Isi satu mata kuliah diambil saat topiknya dibuka, dan sisanya
   baru diambil saat kotak pencarian dipakai.

   Memakai tag <script>, bukan fetch(), supaya situs tetap bisa
   dibuka dengan klik dua kali (file://).
   ============================================================ */
const Muat = (function () {
  'use strict';
  const janji = {};                 // url -> Promise, supaya tidak diunduh dua kali
  const asal = {};                  // id topik -> url berkasnya

  DAFTAR.berkas.forEach(function (b) {
    b.topik.forEach(function (t) {
      asal[t[0]] = b.url;
      TOPICS.push({ id: t[0], kategori: t[1], judul: t[2], belum: true });
    });
  });
  const banyakTopik = TOPICS.length;

  function skrip(url) {
    return new Promise(function (jadi, gagal) {
      const s = document.createElement('script');
      s.src = url;
      s.onload = jadi;
      s.onerror = function () { s.remove(); gagal(new Error(url)); };
      document.head.appendChild(s);
    });
  }

  /** Berkas materi memanggil TOPICS.push(); pindahkan isinya ke tempat semula. */
  function rapikan() {
    TOPICS.splice(banyakTopik).forEach(function (baru) {
      const lama = TOPICS.find(function (t) { return t.id === baru.id; });
      if (!lama) return;
      Object.assign(lama, baru);
      delete lama.belum;
    });
  }

  function berkas(url) {
    if (!janji[url]) {
      janji[url] = skrip(url).then(rapikan);
      janji[url].catch(function () { delete janji[url]; });   // boleh dicoba lagi
    }
    return janji[url];
  }

  return {
    topik: function (id) { return berkas(asal[id]); },
    glosarium: function () { return berkas(DAFTAR.glosarium); },
    semua: function () { return Promise.all(DAFTAR.berkas.map(function (b) { return berkas(b.url); })); }
  };
})();
