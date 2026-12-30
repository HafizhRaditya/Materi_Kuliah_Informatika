/* ============================================================
   jurusan.js — susunan mata kuliah menurut jurusan.

   Isi materinya hanya satu. Yang berbeda tiap jurusan adalah
   semester dan namanya, misalnya "Struktur Data" di Informatika
   tampil sebagai "Algoritma dan Struktur Data" di Teknik Komputer.
   Susunannya ditulis di data/kategori.js.
   ============================================================ */
const Jurusan = (function () {
  'use strict';
  const KUNCI = 'asprak:jurusan';
  const PENDEK = { 'Mata Kuliah Pilihan': 'Pilihan', 'Bahasa Pemrograman': 'Bahasa' };
  // Warna (.g1 sampai .g10 di css/style.css) mengikuti nama kelompoknya, jadi sama di semua jurusan.
  const WARNA = { 'Semester 7': 'g10', 'Mata Kuliah Pilihan': 'g7', 'Bahasa Pemrograman': 'g8', Pelengkap: 'g9' };
  const BERSAMA = ['Bahasa Pemrograman', 'Pelengkap'];

  let A = { simpan: function () {}, ambil: function (k, b) { return b; } };
  let dipilih = JURUSAN[0].id;
  const susunan = {};                              // id jurusan -> daftar kelompok

  /** Kelompok menurut awalan `ringkas`: 'Semester 3 — …', 'Pilihan — …'. Yang khusus jurusan lain: null. */
  function kelompokBawaan(k) {
    const r = k.ringkas || '';
    const sem = /^Semester \d+/.exec(r);
    if (sem) return sem[0];
    return /^Pilihan/.test(r) ? 'Mata Kuliah Pilihan' : /^Bahasa/.test(r) ? 'Bahasa Pemrograman' : /^Khusus/.test(r) ? null : 'Pelengkap';
  }
  /** Ringkasan tanpa awalannya, yang sudah jelas dari tempatnya. */
  function keterangan(k) {
    const ket = (k.ringkas || '').replace(/^(Semester \d+|Pilihan|Bahasa|Khusus) — /, '');
    return ket.charAt(0).toUpperCase() + ket.slice(1);
  }
  function buat(nama, awalan, isi) {
    return { nama: nama, pendek: PENDEK[nama] || nama, warna: WARNA[nama] || 'g' + nama.slice(9),
      slug: awalan + (PENDEK[nama] || nama).toLowerCase().replace(/ /g, '-'), isi: isi };
  }
  function salin(id, nama) {
    const k = KATEGORI.find(function (x) { return x.id === id; });
    return Object.assign({}, k, { nama: nama || k.nama, ket: keterangan(k) });
  }

  function susun(j) {
    const hasil = [];
    KATEGORI.forEach(function (k) {
      const nama = kelompokBawaan(k);
      if (!nama || (j.susunan && BERSAMA.indexOf(nama) === -1)) return;
      let g = hasil.find(function (x) { return x.nama === nama; });
      if (!g) { g = buat(nama, '', []); hasil.push(g); }
      g.isi.push(salin(k.id));
    });
    // Mata kuliah yang belum punya topik tidak ditampilkan, supaya tidak ada halaman kosong.
    const ada = {};
    TOPICS.forEach(function (t) { ada[t.kategori] = true; });
    return (j.susunan ? Object.keys(j.susunan).map(function (nama) {
      return buat(nama, j.awalan, Object.keys(j.susunan[nama]).map(function (id) { return salin(id, j.susunan[nama][id]); }));
    }) : []).concat(hasil).map(function (g) {
      g.isi = g.isi.filter(function (k) { return !TOPICS.length || ada[k.id]; });
      return g;
    }).filter(function (g) { return g.isi.length; });
  }

  function kelompok(id) {
    id = id || dipilih;
    if (!susunan[id]) susunan[id] = susun(JURUSAN.find(function (j) { return j.id === id; }));
    return susunan[id];
  }
  function cari(katId, id) {
    let hasil = null;
    kelompok(id).forEach(function (g) {
      const k = g.isi.find(function (x) { return x.id === katId; });
      if (k) hasil = { kelompok: g, kat: k, jurusan: id || dipilih };
    });
    return hasil;
  }
  /** Tempat sebuah mata kuliah: di jurusan pilihan kalau ada, kalau tidak di jurusan yang memilikinya. */
  function tempat(katId) {
    let t = cari(katId);
    JURUSAN.forEach(function (j) { t = t || cari(katId, j.id); });
    return t;
  }

  function pilih(id) {
    if (!JURUSAN.some(function (j) { return j.id === id; })) return;
    dipilih = id;
    A.simpan(KUNCI, id);
  }

  return {
    kelompok: kelompok,
    tempat: tempat,
    pilih: pilih,
    kini: function () { return JURUSAN.find(function (j) { return j.id === dipilih; }); },
    kat: function (katId) { const t = tempat(katId); return t && t.kat; },
    punya: function (katId) { return !!cari(katId); },
    /** Nama jurusan lain, untuk mata kuliah yang tidak ada di jurusan pilihan. */
    lain: function (katId) {
      if (cari(katId)) return '';
      const t = tempat(katId);
      return t ? JURUSAN.find(function (j) { return j.id === t.jurusan; }).nama : '';
    },
    /** Mata kuliah yang sama di jurusan lain, atau null. `t` dari tempat(). */
    kembaran: function (t) {
      let hasil = null;
      JURUSAN.forEach(function (j) {
        const x = j.id !== t.jurusan && !hasil && cari(t.kat.id, j.id);
        if (x && BERSAMA.indexOf(x.kelompok.nama) === -1) hasil = { nama: j.nama, kat: x.kat, kelompok: x.kelompok };
      });
      return hasil;
    },
    /** Kelompok dari alamatnya. Alamat jurusan lain juga dikenali: 'tk-semester-3'. */
    dariSlug: function (slug) {
      let hasil = null;
      [dipilih].concat(JURUSAN.map(function (j) { return j.id; })).forEach(function (id) {
        if (hasil) return;
        const g = kelompok(id).find(function (x) { return x.slug === slug; });
        if (g) hasil = { kelompok: g, jurusan: id };
      });
      return hasil;
    },
    /** Kelompok yang setara di jurusan lain: Semester 3 tetap Semester 3. */
    setara: function (g, id) {
      const semua = kelompok(id);
      return semua.find(function (x) { return x.nama === g.nama; }) || semua[0];
    },
    pasang: function (a) {
      A = a;
      const v = A.ambil(KUNCI, dipilih);
      if (JURUSAN.some(function (j) { return j.id === v; })) dipilih = v;
    }
  };
})();
