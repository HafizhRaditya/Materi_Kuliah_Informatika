/* ============================================================
   cari.js — mesin pencari (dipakai app.js)

   Topik diurutkan dengan BM25, jadi pertanyaan berbentuk kalimat
   pun terjawab. Penjelasan metodenya ada di topik "Temu Balik
   Informasi".

   Peramban tidak mengunduh seluruh materi untuk mencari. Kata-kata
   semua topik sudah diringkas lebih dulu ke data/indeks.js oleh
   `node tools/buat-daftar.js`, lewat susun() di bawah.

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

  /* ---------- Menyusun indeks (di komputer, bukan di peramban) ---------- */
  /** Bagian topik beserta bobotnya. Kode dan praktik berbobot 0: katanya bisa
      dicari (misalnya nama fungsi), tetapi tidak ikut menentukan peringkat. */
  function bagian(t, mataKuliah) {
    const f = t.feynman || {};
    const p = t.praktik || {};
    const L = function (a, k) { return (a || []).map(function (x) { return k.map(function (n) { return x[n]; }).join(' '); }).join(' '); };
    return [
      [8, t.judul], [5, (t.tag || []).join(' ')], [3, t.ringkas], [2, mataKuliah],
      [1, [t.fungsi, t.konsep, t.analogi, f.inti, L(f.istilah, ['awam', 'teknis']),
        L(t.kesalahanUmum, ['salah', 'kenapa', 'benar'])].join(' ')],
      [0.4, [L(t.proyek, ['nama', 'isi']), (t.latihan || []).join(' '), (f.uji || []).join(' ')].join(' ')],
      [0, [L(t.logicSyntax, ['kode', 'penjelasan']), Object.keys(t.kode || {}).map(function (b) { return t.kode[b]; }).join(' '),
        p.tujuan, (p.alat || []).join(' '), L(p.langkah, ['judul', 'isi']), (p.cek || []).join(' ')].join(' ')]
    ];
  }

  // Satu kemunculan ditulis dua huruf: lompatan dari topik sebelumnya (0-39,
  // didahului satu huruf lagi kalau lebih jauh), lalu tingkat bobotnya.
  // Tingkat 0 berarti hanya ada di kode atau praktik.
  const HURUF = (function () {
    let h = '';
    for (let i = 33; i < 127; i++) if ('"\\|'.indexOf(String.fromCharCode(i)) === -1) h += String.fromCharCode(i);
    return h;
  })();
  const LOMPAT = 40, TINGKAT = 14;
  const keTingkat = function (f) { return f ? Math.min(TINGKAT - 1, Math.round(Math.log2(f / 0.4) * 1.5) + 1) : 0; };
  const dariTingkat = function (n) { return n ? 0.4 * Math.pow(2, (n - 1) / 1.5) : 0; };

  /** Semua topik -> { panjang, kata }. `mataKuliah`: id kategori -> namanya.
      Satu baris `kata`: kata dasar, turunannya, tanda |, lalu kemunculannya. */
  function susun(topik, mataKuliah) {
    const isi = topik.map(function (t) {
      return bagian(t, mataKuliah[t.kategori]).map(function (x) { return [x[0], pecah(x[1])]; });
    });
    const kamus = new Set();
    isi.forEach(function (d) { d.forEach(function (b) { b[1].forEach(function (k) { kamus.add(k); }); }); });
    const akar = new Map();
    const turunan = new Map();                     // kata dasar -> kata lain yang berasal darinya
    kamus.forEach(function (k) {
      const a = dasar(k, kamus);
      akar.set(k, a);
      if (!turunan.has(a)) turunan.set(a, []);
      if (a !== k) turunan.get(a).push(k);
    });
    const muncul = new Map();                      // kata dasar -> Map(topik -> bobot)
    const panjang = isi.map(function (d, i) {
      let n = 0;
      d.forEach(function (b) {
        n += b[0] * Math.min(b[1].length, 4000);
        b[1].forEach(function (k) {
          const a = akar.get(k);
          if (!muncul.has(a)) muncul.set(a, new Map());
          const m = muncul.get(a);
          m.set(i, (m.get(i) || 0) + b[0]);
        });
      });
      return Math.round(n / 10);
    });
    return { panjang: panjang, kata: Array.from(muncul.keys()).sort().map(function (a) {
      let lalu = -1, s = '';
      muncul.get(a).forEach(function (f, i) {      // topiknya sudah berurutan
        const l = i - lalu - 1;
        lalu = i;
        if (l >= LOMPAT) s += HURUF[LOMPAT + Math.floor(l / LOMPAT) - 1];
        s += HURUF[l % LOMPAT] + HURUF[keTingkat(f)];
      });
      return [a].concat(turunan.get(a).sort()).join(' ') + '|' + s;
    }).join('\n') };
  }

  /* ---------- Mencari ---------- */
  /** `topik` harus berurutan sama seperti saat susun(). */
  function buat(topik, ringkasan) {
    // K1 lebih besar dari lazimnya (1,2-2) karena hitungannya sudah dikalikan
    // bobot bagian; dengan nilai kecil, kata di judul cepat jenuh dan tidak menonjol.
    const K1 = 8, B = 0.6;
    const panjang = ringkasan.panjang;
    const kamus = new Map();                       // kata -> kata dasarnya
    const mentah = new Map();                      // kata dasar -> kemunculan yang belum dibaca
    ringkasan.kata.split('\n').forEach(function (baris) {
      const p = baris.indexOf('|');
      const kata = baris.slice(0, p).split(' ');
      kata.forEach(function (k) { kamus.set(k, kata[0]); });
      mentah.set(kata[0], baris.slice(p + 1));
    });
    const semuaKata = Array.from(kamus.keys());
    const akar = function (k) { return kamus.get(k) || dasar(k, kamus); };

    /** Kata dasar -> Map(topik -> bobot). Baru dibaca saat dibutuhkan. */
    const indeks = new Map();
    function muncul(a) {
      if (!indeks.has(a)) {
        const s = mentah.get(a) || '';
        const m = new Map();
        for (let i = 0, t = -1; i < s.length; i += 2) {
          let l = HURUF.indexOf(s[i]);
          if (l >= LOMPAT) l = (l - LOMPAT + 1) * LOMPAT + HURUF.indexOf(s[++i]);
          t += l + 1;
          m.set(t, dariTingkat(HURUF.indexOf(s[i + 1])));
        }
        indeks.set(a, m);
      }
      return indeks.get(a);
    }
    /** Banyaknya topik yang membahas kata ini di luar kodenya. */
    const cacahan = new Map();
    function sering(k) {
      const a = akar(k);
      if (!cacahan.has(a)) {
        let n = 0;
        muncul(a).forEach(function (f) { if (f) n++; });
        cacahan.set(a, n);
      }
      return cacahan.get(a);
    }
    const N = topik.length;
    const rata = panjang.reduce(function (a, b) { return a + b; }, 0) / N;

    /** Satu kata ketikan -> [[kata dasar, bobot], ...] */
    function luaskan(kata, terakhir) {
      const h = new Map();
      const tambah = function (k, b) { if (mentah.has(k) && !(h.get(k) >= b)) h.set(k, b); };
      tambah(akar(kata), 1);
      SINONIM.forEach(function (g) {
        if (g.indexOf(kata) !== -1 || g.indexOf(akar(kata)) !== -1) {
          g.forEach(function (s) { tambah(akar(s), 0.7); });
        }
      });
      // Kata terakhir mungkin belum selesai diketik.
      if (terakhir && kata.length >= 3 && !kamus.has(kata)) {
        semuaKata.filter(function (k) { return k.startsWith(kata); })
          .sort(function (a, b) { return sering(b) - sering(a); }).slice(0, 5)
          .forEach(function (k) { tambah(akar(k), 0.8); });
      }
      // Tidak dikenal sama sekali: anggap salah ketik.
      if (!h.size && kata.length >= 4) {
        const batas = kata.length >= 8 ? 2 : 1;
        semuaKata.map(function (k) { return [jarak(kata, k, batas), k]; })
          .filter(function (x) { return x[0] <= batas; })
          .sort(function (a, b) { return a[0] - b[0] || sering(b[1]) - sering(a[1]); }).slice(0, 3)
          .forEach(function (x) { tambah(akar(x[1]), 0.8 / x[0]); });
      }
      // Hanya ada di satu topik, dan dua hurufnya tertukar dari kata yang umum:
      // itu contoh salah ketik di dalam catatan. Dahulukan kata umumnya.
      if (kata.length >= 6 && sering(kata) === 1) {
        const urut = function (k) { return k.split('').sort().join(''); };
        const huruf = urut(kata);
        semuaKata.forEach(function (k) {
          if (k.length !== kata.length || urut(k) !== huruf) return;
          if (sering(k) >= 5 && jarak(kata, k, 1) === 1) { tambah(akar(k), 0.8); h.set(akar(kata), 0.2); }
        });
      }
      return Array.from(h);
    }

    /** Nilai BM25 tiap topik: Map(topik -> nilai). */
    function nilai(kata, terakhir) {
      const skor = new Map();
      kata.forEach(function (k) {
        const satu = new Map();                    // ambil perluasan terbaik per topik
        luaskan(k, k === terakhir).forEach(function (p) {
          const n = sering(p[0]);
          const idf = Math.log((N - n + 0.5) / (n + 0.5) + 1);
          muncul(p[0]).forEach(function (f, i) {
            const s = p[1] * idf * f * (K1 + 1) / (f + K1 * (1 - B + B * panjang[i] / rata));
            if (!(satu.get(i) >= s)) satu.set(i, s);
          });
        });
        satu.forEach(function (s, i) { skor.set(i, (skor.get(i) || 0) + s); });
      });
      return skor;
    }

    /** Topik yang memuat kata ini, termasuk kalau baru diketik depannya. */
    function memuat(kata) {
      const ada = new Set();
      const ambil = function (k) { muncul(akar(k)).forEach(function (f, i) { ada.add(i); }); };
      if (kamus.has(kata)) ambil(kata);
      if (kata.length > 1) semuaKata.forEach(function (k) { if (k.startsWith(kata)) ambil(k); });
      if (!ada.size && kata.length > 2) semuaKata.forEach(function (k) { if (k.indexOf(kata) !== -1) ambil(k); });
      return ada;
    }

    /** Semua hasil untuk satu ketikan, yang paling cocok di depan.
        `pas`: banyaknya topik yang memuat seluruh katanya. Kalau 0, isinya hanya yang mirip. */
    function cari(kueri) {
      const semua = pecah(kueri);
      if (!semua.length) return { hasil: [], pas: 0 };
      let kata = semua.filter(function (k) { return !UMUM.has(k); });
      if (!kata.length) kata = semua;

      const skor = nilai(kata, semua[semua.length - 1]);
      const wadah = kata.map(memuat);
      const pas = Array.from(wadah[0]).filter(function (i) { return wadah.every(function (w) { return w.has(i); }); });
      const pilih = new Set(pas);
      const puncak = Math.max.apply(null, [0].concat(Array.from(skor.values())));
      skor.forEach(function (s, i) { if (s >= puncak * 0.4) pilih.add(i); });    // buang yang jauh di bawah juara

      // Judul yang memuat ketikannya utuh selalu didahulukan.
      const frasa = ' ' + semua.join(' ');
      const diJudul = function (i) { return (' ' + pecah(topik[i].judul).join(' ')).indexOf(frasa) !== -1 ? 1 : 0; };
      return { pas: pas.length, hasil: Array.from(pilih).map(function (i) { return [i, diJudul(i), skor.get(i) || 0]; })
        .sort(function (a, b) { return b[1] - a[1] || b[2] - a[2] || a[0] - b[0]; })
        .map(function (x) { return topik[x[0]]; }) };
    }

    return { cari: cari };
  }

  return { susun: susun, buat: buat, dasar: dasar, jarak: jarak };
})();

if (typeof module !== 'undefined') module.exports = Pencari;
