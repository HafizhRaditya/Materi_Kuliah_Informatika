/* ============================================================
   muat.js — memuat isi materi seperlunya.

   Halaman pertama hanya memuat data/daftar.js (judul semua topik).
   Isi satu mata kuliah diambil saat topiknya dibuka. Pencarian
   hanya mengambil data/indeks.js, bukan seluruh materi.

   Memakai tag <script>, bukan fetch(), supaya situs tetap bisa
   dibuka dengan klik dua kali (file://).
   ============================================================ */
const Muat = (function () {
  'use strict';
  const janji = {};                 // url -> Promise, supaya tidak diunduh dua kali
  const asal = {};                  // id topik -> url berkasnya
  const gambar = {};                // url berkas -> url gambarnya

  DAFTAR.berkas.forEach(function (b) {
    gambar[b.url] = b.gambar;
    b.topik.forEach(function (t) {
      asal[t[0]] = b.url;
      TOPICS.push({ id: t[0], kategori: t[1], judul: t[2], bahasaKode: t[3], belum: true });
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
      // Gambar yang gagal diunduh tidak boleh menghalangi tulisannya.
      const g = gambar[url] && skrip(gambar[url]).catch(function () {});
      janji[url] = Promise.all([skrip(url), g]).then(rapikan);
      janji[url].catch(function () { delete janji[url]; });   // boleh dicoba lagi
    }
    return janji[url];
  }

  return {
    topik: function (id) { return berkas(asal[id]); },
    glosarium: function () { return berkas(DAFTAR.glosarium); },
    indeks: function () { return berkas(DAFTAR.indeks); },
    /** Bagian aplikasi yang jarang dipakai: 'coba', 'mesin', 'mysql', 'terminal'.
        Terminal terdiri dari beberapa berkas yang harus dijalankan berurutan. */
    modul: function (nama) {
      if (nama !== 'terminal') return berkas(DAFTAR.modul[nama]);
      const urut = ['perintah', 'git', 'proyek', 'router', 'suricata', 'pelajaran', 'terminal'].map(function (n) { return DAFTAR.modul[n]; });
      urut.forEach(function (u) { if (janji[u]) return; const l = document.createElement('link'); l.rel = 'preload'; l.as = 'script'; l.href = u; document.head.appendChild(l); });
      return urut.reduce(function (p, u) { return p.then(function () { return berkas(u); }); }, Promise.resolve());
    },
    skrip: function (url) {
      if (!janji[url]) { janji[url] = skrip(url); janji[url].catch(function () { delete janji[url]; }); }
      return janji[url];
    }
  };
})();
