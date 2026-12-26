/* ============================================================
   cari.js — pencarian berperingkat (dipakai app.js)

   Pencarian utama di app.js mencocokkan ketikan persis. Kalau
   hasilnya nol atau sedikit, berkas ini mengurutkan topik dengan
   BM25, sehingga pertanyaan berbentuk kalimat tetap terjawab.
   Penjelasan metodenya ada di topik "Temu Balik Informasi".

   Tidak menyentuh `document`, supaya bisa diuji dengan Node:
     node tools/uji-pencarian.js
   ============================================================ */
const Pencari = (function () {
  'use strict';

  // Kata yang tidak menjelaskan topiknya.
  const UMUM = new Set(('yang dan di ke dari ini itu untuk dengan pada adalah atau juga ' +
    'kenapa mengapa apa apakah bagaimana gimana cara caranya kapan siapa mana berapa saat ' +
    'agar supaya biar kalau jika bila maka karena sebab oleh dalam sebuah suatu seorang para ' +
    'aku saya kamu kita kami dia mereka nya sih dong ya kok aja saja lagi akan sudah bisa harus ' +
    'ada jadi beda bedanya perbedaan antara contoh maksud maksudnya arti artinya pengertian ' +
    'the of a an is to in what how why').split(' '));

  // Istilah sehari-hari -> istilah di catatan. Dicari dua arah.
  const SINONIM = [
    ['otomata', 'automata'], ['gis', 'sig'],
    ['password', 'sandi'], ['login', 'autentikasi'], ['database', 'basisdata'],
    ['error', 'galat'], ['array', 'larik'], ['loop', 'perulangan'], ['looping', 'perulangan'],
    ['foto', 'gambar', 'citra'], ['hp', 'ponsel', 'mobile'], ['android', 'mobile'],
    ['macet', 'deadlock'], ['enkripsi', 'kriptografi'], ['bug', 'cacat'],
    ['testing', 'pengujian'], ['tes', 'pengujian'], ['hacker', 'penyerang'],
    ['chatgpt', 'llm'], ['lemot', 'lambat'], ['upload', 'unggah'], ['download', 'unduh'],
    ['server', 'peladen'], ['browser', 'peramban'], ['hosting', 'cloud'], ['ngoding', 'pemrograman']
  ];

  const AWALAN = [['meng', 'k'], ['meny', 's'], ['mem', 'p'], ['men', 't'], ['me', ''],
    ['peng', 'k'], ['peny', 's'], ['pem', 'p'], ['pen', 't'], ['per', ''], ['pe', ''],
    ['ber', ''], ['ter', ''], ['di', ''], ['ke', ''], ['se', '']];

  function pecah(s) {
    return String(s || '').toLowerCase().match(/[a-z0-9]+(?:[+#]+)?/g) || [];
  }

  /** Kata dasar. Potongan hanya diterima kalau ada di `kamus` (kosakata
      situs), supaya "sekolah" tidak menjadi "kolah". */
  function dasar(kata, kamus) {
    if (kata.length < 5) return kata;
    const calon = [kata];
    ['nya', 'lah', 'kah', 'ku', 'mu'].forEach(function (a) {
      if (kata.endsWith(a)) calon.push(kata.slice(0, -a.length));
    });
    calon.slice().forEach(function (c) {
      ['kan', 'an', 'i'].forEach(function (a) { if (c.endsWith(a)) calon.push(c.slice(0, -a.length)); });
    });
    let terbaik = kata;
    calon.forEach(function (c) {
      const coba = [c];
      AWALAN.forEach(function (p) {
        if (c.startsWith(p[0])) { const s = c.slice(p[0].length); coba.push(s, p[1] + s); }
      });
      coba.forEach(function (x) {
        if (x.length >= 4 && x.length < terbaik.length && kamus.has(x)) terbaik = x;
      });
    });
    return terbaik;
  }

  /** Jarak sunting paling banyak `batas`; tukar dua huruf dihitung satu. */
  function jarak(a, b, batas) {
    if (Math.abs(a.length - b.length) > batas) return batas + 1;
    let lama2 = [], lama = [], kini = [];
    for (let j = 0; j <= b.length; j++) lama[j] = j;
    for (let i = 1; i <= a.length; i++) {
      kini = [i];
      let kecil = i;
      for (let j = 1; j <= b.length; j++) {
        const sama = a[i - 1] === b[j - 1] ? 0 : 1;
        kini[j] = Math.min(lama[j] + 1, kini[j - 1] + 1, lama[j - 1] + sama);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          kini[j] = Math.min(kini[j], lama2[j - 2] + 1);
        }
        if (kini[j] < kecil) kecil = kini[j];
      }
      if (kecil > batas) return batas + 1;
      lama2 = lama; lama = kini;
    }
    return lama[b.length];
  }

  /** Bagian topik beserta bobotnya. Kode sengaja tidak diikutkan. */
  function bagian(t) {
    const f = t.feynman || {};
    const L = function (a, k) { return (a || []).map(function (x) { return k.map(function (n) { return x[n]; }).join(' '); }).join(' '); };
    return [
      [8, t.judul], [5, (t.tag || []).join(' ')], [3, t.ringkas],
      [1, [t.fungsi, t.konsep, t.analogi, f.inti, L(f.istilah, ['awam', 'teknis']),
        L(t.kesalahanUmum, ['salah', 'kenapa', 'benar'])].join(' ')],
      [0.4, [L(t.proyek, ['nama', 'isi']), (t.latihan || []).join(' '), (f.uji || []).join(' ')].join(' ')]
    ];
  }

  /** `mataKuliah` (opsional): id kategori -> namanya, supaya nama mata kuliah bisa dicari. */
  function buat(topik, mataKuliah) {
    // K1 lebih besar dari lazimnya (1,2-2) karena hitungannya sudah dikalikan
    // bobot bagian; dengan nilai kecil, kata di judul cepat jenuh dan tidak menonjol.
    const K1 = 8, B = 0.6, BOBOT_MK = 2;
    const isi = topik.map(function (t) {
      const b = bagian(t);
      if (mataKuliah && mataKuliah[t.kategori]) b.push([BOBOT_MK, mataKuliah[t.kategori]]);
      return b.map(function (x) { return [x[0], pecah(x[1])]; });
    });
    const kamus = new Map();                       // kata -> banyak kemunculan
    isi.forEach(function (d) {
      d.forEach(function (b) { b[1].forEach(function (k) { kamus.set(k, (kamus.get(k) || 0) + 1); }); });
    });
    const cacheDasar = new Map();
    const akar = function (k) {
      if (!cacheDasar.has(k)) cacheDasar.set(k, dasar(k, kamus));
      return cacheDasar.get(k);
    };

    const indeks = new Map();                      // kata dasar -> Map(topik -> bobot)
    const panjang = [];
    isi.forEach(function (d, i) {
      let n = 0;
      d.forEach(function (b) {
        n += b[0] * Math.min(b[1].length, 4000);
        b[1].forEach(function (k) {
          const a = akar(k);
          if (!indeks.has(a)) indeks.set(a, new Map());
          const m = indeks.get(a);
          m.set(i, (m.get(i) || 0) + b[0]);
        });
      });
      panjang[i] = n;
    });
    const N = topik.length;
    const rata = panjang.reduce(function (a, b) { return a + b; }, 0) / N;
    const semuaKata = Array.from(kamus.keys());

    /** Satu kata ketikan -> [[kata dasar, bobot], ...] */
    function luaskan(kata, terakhir) {
      const h = new Map();
      const tambah = function (k, b) { if (indeks.has(k) && !(h.get(k) >= b)) h.set(k, b); };
      tambah(akar(kata), 1);
      SINONIM.forEach(function (g) {
        if (g.indexOf(kata) !== -1 || g.indexOf(akar(kata)) !== -1) {
          g.forEach(function (s) { tambah(akar(s), 0.7); });
        }
      });
      // Kata terakhir mungkin belum selesai diketik.
      if (terakhir && kata.length >= 3 && !kamus.has(kata)) {
        semuaKata.filter(function (k) { return k.startsWith(kata); })
          .sort(function (a, b) { return kamus.get(b) - kamus.get(a); }).slice(0, 5)
          .forEach(function (k) { tambah(akar(k), 0.8); });
      }
      // Tidak dikenal sama sekali: anggap salah ketik.
      if (!h.size && kata.length >= 4) {
        const batas = kata.length >= 8 ? 2 : 1;
        semuaKata.map(function (k) { return [jarak(kata, k, batas), k]; })
          .filter(function (x) { return x[0] <= batas; })
          .sort(function (a, b) { return a[0] - b[0] || kamus.get(b[1]) - kamus.get(a[1]); }).slice(0, 3)
          .forEach(function (x) { tambah(akar(x[1]), 0.8 / x[0]); });
      }
      // Hanya ada di satu topik, dan dua hurufnya tertukar dari kata yang umum:
      // itu contoh salah ketik di dalam catatan. Dahulukan kata umumnya.
      const m = indeks.get(akar(kata));
      if (m && m.size === 1 && kata.length >= 6) {
        const urut = function (k) { return k.split('').sort().join(''); };
        const huruf = urut(kata);
        semuaKata.forEach(function (k) {
          if (k.length !== kata.length || indeks.get(akar(k)).size < 5) return;
          if (jarak(kata, k, 1) === 1 && urut(k) === huruf) { tambah(akar(k), 0.8); h.set(akar(kata), 0.2); }
        });
      }
      return Array.from(h);
    }

    /** Topik diurutkan dari yang paling cocok. */
    function cari(kueri, banyak) {
      const semua = pecah(kueri);
      let kata = semua.filter(function (k) { return !UMUM.has(k); });
      if (!kata.length) kata = semua;
      const skor = new Map();
      kata.forEach(function (k) {
        const satu = new Map();                    // ambil perluasan terbaik per topik
        luaskan(k, k === semua[semua.length - 1]).forEach(function (p) {
          const m = indeks.get(p[0]);
          const idf = Math.log((N - m.size + 0.5) / (m.size + 0.5) + 1);
          m.forEach(function (f, i) {
            const s = p[1] * idf * f * (K1 + 1) / (f + K1 * (1 - B + B * panjang[i] / rata));
            if (!(satu.get(i) >= s)) satu.set(i, s);
          });
        });
        satu.forEach(function (s, i) { skor.set(i, (skor.get(i) || 0) + s); });
      });
      const h = Array.from(skor).sort(function (a, b) { return b[1] - a[1] || a[0] - b[0]; });
      const batas = h.length ? h[0][1] * 0.4 : 0;  // buang yang jauh di bawah juara
      return h.filter(function (x) { return x[1] >= batas; }).slice(0, banyak || 10)
        .map(function (x) { return topik[x[0]]; });
    }

    return { cari: cari };
  }

  return { buat: buat, dasar: dasar, jarak: jarak };
})();

if (typeof module !== 'undefined') module.exports = Pencari;
