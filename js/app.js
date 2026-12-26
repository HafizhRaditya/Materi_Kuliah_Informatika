/* ============================================================
   app.js — mesin aplikasi: navigasi, pencarian, render materi,
            tema, penanda dibaca.
   Dimuat paling akhir, setelah store.js, daftar.js, highlight.js, muat.js
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Penyimpanan lokal (aman kalau diblokir) ---------- */
  const KEY = { tema: 'asprak:tema', bahasa: 'asprak:bahasa', dibaca: 'asprak:dibaca', terakhir: 'asprak:terakhir' };

  function simpan(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* diabaikan */ }
  }
  function ambil(k, bawaan) {
    try {
      const v = localStorage.getItem(k);
      return v === null ? bawaan : JSON.parse(v);
    } catch (e) { return bawaan; }
  }

  /* ---------- Keadaan aplikasi ---------- */
  let dibaca = ambil(KEY.dibaca, []);
  let bahasaPilihan = ambil(KEY.bahasa, 'cpp');
  let kueri = '';

  const $ = function (s) { return document.querySelector(s); };
  const elNav = $('#nav');
  const elMain = $('#main');
  const elCari = $('#search');

  /* ---------- Indeks pencarian ---------- */
  // Seluruh teks tiap topik digabung jadi satu string huruf kecil, supaya
  // pencarian tinggal cek .indexOf(). Sebelum isinya selesai dimuat, yang
  // dicari baru judulnya.
  const INDEKS = {};
  let isiSiap = 'belum';                           // belum | memuat | siap | gagal

  function siapkanPencarian() {
    if (isiSiap === 'memuat' || isiSiap === 'siap') return;
    isiSiap = 'memuat';
    Muat.semua().then(function () { bangunIndeks(); isiSiap = 'siap'; }, function () { isiSiap = 'gagal'; })
      .then(function () { if (kueri) renderHasil(); });
  }

  function bangunIndeks() {
    TOPICS.forEach(function (t) {
      const bagian = [t.judul, t.ringkas, (t.tag || []).join(' '), t.konsep, t.analogi, t.fungsi];
      if (t.praktik) {
        bagian.push(t.praktik.tujuan || '');
        (t.praktik.alat || []).forEach(function (a) { bagian.push(a); });
        (t.praktik.langkah || []).forEach(function (l) { bagian.push(l.judul, l.isi); });
        (t.praktik.cek || []).forEach(function (c) { bagian.push(c); });
      }
      (t.logicSyntax || []).forEach(function (l) { bagian.push(l.kode, l.penjelasan); });
      (t.kesalahanUmum || []).forEach(function (k) { bagian.push(k.salah, k.kenapa, k.benar); });
      (t.latihan || []).forEach(function (l) { bagian.push(l); });
      if (t.feynman) {
        bagian.push(t.feynman.inti);
        (t.feynman.istilah || []).forEach(function (x) { bagian.push(x.awam, x.teknis); });
        (t.feynman.uji || []).forEach(function (u) { bagian.push(u); });
      }
      (t.proyek || []).forEach(function (p) { bagian.push(p.nama, p.isi); });
      if (t.kode) Object.keys(t.kode).forEach(function (b) { bagian.push(t.kode[b]); });
      INDEKS[t.id] = bagian.filter(Boolean).join(' \n ').toLowerCase();
    });
  }

  function cocok(t) {
    if (!kueri) return true;
    return (INDEKS[t.id] || '').indexOf(kueri) !== -1;
  }

  /* ---------- Pencarian berperingkat ---------- */
  // Dipakai kalau pencocokan persis hampir tidak menemukan apa-apa, misalnya
  // saat pembaca mengetik pertanyaan. Indeksnya baru disusun saat diperlukan.
  let mesinCari = null;

  function topikMirip(kecuali) {
    if (kueri.length < 3 || isiSiap !== 'siap') return [];
    if (!mesinCari) {
      const nama = {};
      KATEGORI.forEach(function (k) { nama[k.id] = k.nama; });
      mesinCari = Pencari.buat(TOPICS, nama);
    }
    return mesinCari.cari(kueri, 10).filter(function (t) { return kecuali.indexOf(t) === -1; });
  }

  function topikKategori(katId) {
    return TOPICS.filter(function (t) { return t.kategori === katId; });
  }

  /** Semua topik berurutan sesuai urutan kategori — dipakai tombol sebelumnya/berikutnya. */
  function urutanTopik() {
    let hasil = [];
    KATEGORI.forEach(function (k) { hasil = hasil.concat(topikKategori(k.id)); });
    return hasil;
  }

  /* ---------- Pengelompokan per semester ---------- */
  /** 'Semester 3', 'Mata Kuliah Pilihan', 'Bahasa Pemrograman',
      atau 'Pelengkap'. Dibaca dari awalan
      `ringkas` di data/kategori.js. */
  function kelompokKat(kat) {
    const cocokSem = /^Semester \d+/.exec(kat.ringkas || '');
    if (cocokSem) return cocokSem[0];
    return /^Pilihan/.test(kat.ringkas || '') ? 'Mata Kuliah Pilihan'
      : /^Bahasa/.test(kat.ringkas || '') ? 'Bahasa Pemrograman' : 'Pelengkap';
  }

  function daftarKelompok() {
    const hasil = [];
    KATEGORI.forEach(function (kat) {
      const nama = kelompokKat(kat);
      let g = hasil.find(function (x) { return x.nama === nama; });
      if (!g) { g = { nama: nama, isi: [] }; hasil.push(g); }
      g.isi.push(kat);
    });
    return hasil;
  }

  /** Alamat dan nama pendek tiap kelompok, dipakai strip atas dan halamannya. */
  function slugKelompok(nama) {
    return ({ 'Mata Kuliah Pilihan': 'pilihan', 'Bahasa Pemrograman': 'bahasa' })[nama] ||
      nama.toLowerCase().replace(/ /g, '-');
  }
  function namaPendek(nama) {
    return ({ 'Mata Kuliah Pilihan': 'Pilihan', 'Bahasa Pemrograman': 'Bahasa' })[nama] || nama;
  }
  function banyakTopik(g) {
    return g.isi.reduce(function (n, k) { return n + topikKategori(k.id).length; }, 0);
  }

  function topikAktif() {
    return TOPICS.find(function (t) { return location.hash === '#/t/' + t.id; });
  }

  /** Mata kuliah yang sedang dibuka, dari halaman topik maupun halaman daftarnya. */
  function kategoriAktif() {
    const t = topikAktif();
    return KATEGORI.find(function (k) {
      return t ? k.id === t.kategori : location.hash === '#/m/' + k.id;
    });
  }

  function sudahDibaca(id) { return dibaca.indexOf(id) !== -1; }

  /** Ringkasan mata kuliah tanpa awalan "Semester 1 — ", yang sudah jelas dari tempatnya. */
  function ketKategori(k) {
    const ket = (k.ringkas || '').replace(/^(Semester \d+|Pilihan|Bahasa) — /, '');
    return ket.charAt(0).toUpperCase() + ket.slice(1);
  }

  /* ---------- Strip atas & kaki halaman ---------- */
  function renderStrip() {
    const kat = kategoriAktif();
    const aktif = kat ? slugKelompok(kelompokKat(kat)) : location.hash.replace('#/s/', '');
    function tautan(href, nama, kini) {
      return '<a href="' + href + '"' + (kini ? ' class="active" aria-current="true"' : '') + '>' + esc(nama) + '</a>';
    }
    const strip = $('#strip');
    strip.innerHTML = '<div class="strip-isi">' + daftarKelompok().map(function (g) {
      const s = slugKelompok(g.nama);
      return tautan('#/s/' + s, namaPendek(g.nama), s === aktif);
    }).join('') + tautan('#/glosarium', 'Glosarium', location.hash === '#/glosarium') + '</div>';
    // Di HP stripnya digulir ke samping; pastikan yang aktif kelihatan.
    const isi = strip.firstChild;
    const a = isi.querySelector('.active');
    if (a) isi.scrollLeft = a.offsetLeft - (isi.clientWidth - a.offsetWidth) / 2;
  }

  function renderKaki() {
    $('#kaki').innerHTML = '<div class="kaki-isi"><div><strong>Catatan Kuliah</strong>' +
      '<p>Catatan belajar Informatika yang bisa dibuka tanpa internet.</p></div>' +
      '<nav aria-label="Tautan kaki halaman">' + daftarKelompok().map(function (g) {
        return '<a href="#/s/' + slugKelompok(g.nama) + '">' + esc(namaPendek(g.nama)) + '</a>';
      }).join('') + '<a href="#/glosarium">Glosarium</a></nav></div>';
  }

  /* ---------- Sidebar ---------- */
  /** Di dalam mata kuliah: topik-topiknya, lalu mata kuliah lain di kelompok yang sama.
      Di halaman lain (hanya terlihat di HP): seluruh mata kuliah. */
  function renderNav() {
    const kat = kategoriAktif();
    let html = '';
    function daftarMk(isi) {
      return '<ul class="nav-list">' + isi.map(function (k) {
        return '<li class="nav-item"><a href="#/m/' + esc(k.id) + '">' + esc(k.nama) + '</a></li>';
      }).join('') + '</ul>';
    }

    if (kat) {
      const semua = topikKategori(kat.id);
      const kelompok = kelompokKat(kat);
      const lain = KATEGORI.filter(function (k) { return k !== kat && kelompokKat(k) === kelompok; });
      html = '<a class="nav-kepala" href="#/m/' + esc(kat.id) + '"' +
        (location.hash === '#/m/' + kat.id ? ' aria-current="page"' : '') + '>' + esc(kat.nama) + '</a>' +
        '<ul class="nav-list">' + semua.map(function (t) {
          const kini = location.hash === '#/t/' + t.id;
          return '<li class="nav-item"><a href="#/t/' + esc(t.id) + '"' +
            (kini ? ' class="active" aria-current="page"' : '') + '><span class="label">' + esc(t.judul) + '</span>' +
            (sudahDibaca(t.id) ? '<span class="nav-cek" title="Sudah dibaca">✓<span class="sr"> sudah dibaca</span></span>' : '') +
            '</a></li>';
        }).join('') + '</ul>' +
        (lain.length ? '<div class="nav-group">Lainnya di ' + esc(namaPendek(kelompok)) + '</div>' + daftarMk(lain) : '');
    } else {
      daftarKelompok().forEach(function (g) {
        html += '<div class="nav-group">' + esc(g.nama) + '</div>' + daftarMk(g.isi);
      });
    }
    elNav.innerHTML = html;
  }

  /** Geser sidebar (bukan halamannya) supaya topik aktif terlihat. */
  function sorotAktif() {
    const kotak = $('#sidebar');
    const a = elNav.querySelector('a.active');
    if (!a) { kotak.scrollTop = 0; return; }
    const k = kotak.getBoundingClientRect();
    const r = a.getBoundingClientRect();
    if (r.top < k.top + 40 || r.bottom > k.bottom - 40) {
      kotak.scrollTop += r.top - k.top - k.height / 3;
    }
  }

  /* ---------- Hasil pencarian (di bawah kotak cari) ---------- */
  const BATAS_HASIL = 40;

  function sorotJudul(judul) {
    const i = judul.toLowerCase().indexOf(kueri);
    if (i === -1) return esc(judul);
    return esc(judul.slice(0, i)) +
      '<mark class="hit">' + esc(judul.slice(i, i + kueri.length)) + '</mark>' +
      esc(judul.slice(i + kueri.length));
  }

  function butirHasil(t) {
    const kat = KATEGORI.find(function (k) { return k.id === t.kategori; });
    return '<li><a href="#/t/' + esc(t.id) + '">' + sorotJudul(t.judul) +
      (kat ? '<small>' + esc(kat.nama) + '</small>' : '') + '</a></li>';
  }

  function tutupHasil() { $('#hasil').hidden = true; }

  function renderHasil() {
    const kotak = $('#hasil');
    if (!kueri) { tutupHasil(); return; }

    // Yang judulnya cocok didahulukan, lalu yang cocok di isinya.
    const cocokSemua = TOPICS.filter(cocok);
    const diJudul = function (t) { return t.judul.toLowerCase().indexOf(kueri) !== -1; };
    const urut = cocokSemua.filter(diJudul).concat(cocokSemua.filter(function (t) { return !diJudul(t); }));
    // Kurang dari tiga hasil persis: tambahkan yang paling mirip isinya.
    const mirip = urut.length < 3 ? topikMirip(urut) : [];

    let info = '';
    if (isiSiap === 'gagal') info = 'Isi materi gagal dimuat, jadi yang dicari baru judulnya. Periksa sambungan, lalu ketik lagi.';
    else if (isiSiap !== 'siap') info = 'Memuat isi materi… Sementara ini yang dicari baru judulnya.';
    else if (!urut.length && !mirip.length) info = 'Tidak ada materi yang cocok dengan "' + kueri + '". Coba kata yang lebih umum.';
    else if (urut.length > BATAS_HASIL) info = 'Menampilkan ' + BATAS_HASIL + ' dari ' + urut.length + ' topik. Tambah kata untuk mempersempit.';
    else if (urut.length) info = urut.length + ' topik ditemukan';

    kotak.innerHTML = (info ? '<p class="hasil-info" role="status">' + esc(info) + '</p>' : '') +
      (urut.length ? '<ul>' + urut.slice(0, BATAS_HASIL).map(butirHasil).join('') + '</ul>' : '') +
      (mirip.length ? '<p class="hasil-info">' + (urut.length ? 'Mungkin juga' : 'Paling mirip') + '</p><ul>' +
        mirip.map(butirHasil).join('') + '</ul>' : '');
    kotak.scrollTop = 0;
    kotak.hidden = false;
  }

  /* ---------- Potongan HTML yang dipakai berulang ---------- */
  let daftarSeksi = [];                            // judul seksi di halaman ini, untuk daftar isi

  function seksi(judul, isi) {
    daftarSeksi.push(judul);
    return '<section class="sec" id="bagian-' + daftarSeksi.length + '"><h2>' + judul + '</h2>' + isi + '</section>';
  }

  function remah(isi) {
    return '<nav class="crumb" aria-label="Lokasi halaman"><a href="#/">Beranda</a>' + isi.map(function (x) {
      return '<span aria-hidden="true">›</span>' + (x[1] ? '<a href="' + x[1] + '">' + esc(x[0]) + '</a>' : '<span>' + esc(x[0]) + '</span>');
    }).join('') + '</nav>';
  }

  /** Perkiraan lama baca: teks tanpa blok kode, 200 kata per menit. */
  function lamaBaca(html) {
    const kata = html.replace(/<pre[\s\S]*?<\/pre>/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).length;
    return Math.max(1, Math.round(kata / 200));
  }

  const IKON_SALIN = '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="12" height="12" rx="2"></rect><path d="M5 15V5a2 2 0 0 1 2-2h10"></path></svg>';

  function blokKode(kode, bahasa) {
    // Nama berkas & label bahasa diambil dari LANGS (highlight.js) supaya
    // menambah bahasa baru cukup dilakukan di satu tempat.
    const spek = LANGS[bahasa];
    return '<div class="code-block"><div class="code-bar">' +
        '<span class="code-file">' + esc(spek ? spek.file : 'kode') + '</span>' +
        '<button class="copy-btn" type="button" data-salin>' + IKON_SALIN + '<span>Salin</span></button>' +
      '</div><pre class="code"><code>' + hl(kode, bahasa) + '</code></pre></div>';
  }

  function areaKode(t) {
    // Diurutkan menurut URUTAN_BAHASA, bukan urutan penulisan di berkas data,
    // supaya susunan tab seragam di semua topik.
    const ada = URUTAN_BAHASA.filter(function (b) { return t.kode && t.kode[b]; });
    if (!ada.length) return '';
    // Kalau bahasa pilihan tidak tersedia di topik ini, pakai yang pertama ada.
    const aktif = ada.indexOf(bahasaPilihan) !== -1 ? bahasaPilihan : ada[0];

    let tabs = '<div class="lang-tabs" role="tablist" aria-label="Bahasa contoh kode">';
    ada.forEach(function (b) {
      tabs += '<button class="lang-tab" type="button" role="tab" data-bahasa="' + b + '"' +
        ' aria-selected="' + (b === aktif) + '">' + esc(LANGS[b].nama) + '</button>';
    });
    tabs += '</div>';

    let isi = blokKode(t.kode[aktif], aktif);
    if (t.output) {
      isi += '<div class="out-block"><div class="out-label">Contoh keluaran</div>' +
        '<pre class="out">' + esc(t.output) + '</pre></div>';
    }
    return '<div class="kode-grup">' + tabs + '<div id="areaKode">' + isi + '</div></div>';
  }

  /** Nama mata kuliah di tombol bawah, hanya kalau berpindah mata kuliah. */
  function asalLain(tujuan) {
    const kini = topikAktif();
    if (kini && kini.kategori === tujuan.kategori) return '';
    const kat = KATEGORI.find(function (k) { return k.id === tujuan.kategori; });
    return kat ? '<small>' + esc(kat.nama) + '</small>' : '';
  }

  /* ---------- Halaman: satu topik ---------- */
  function halamanTopik(t) {
    daftarSeksi = [];
    const kat = KATEGORI.find(function (k) { return k.id === t.kategori; });
    const seKat = topikKategori(t.kategori);
    let h = '';

    /* "Dipakai untuk apa" sengaja ditaruh SEBELUM Konsep: ia menjawab
       kenapa topik ini perlu dibaca sama sekali, dan pembaca yang tahu
       gunanya membaca teorinya dengan jauh lebih tekun. */
    if (t.fungsi) {
      h += seksi('Dipakai untuk Apa', '<div class="use prose">' + fmt(t.fungsi) + '</div>');
    }

    /* "Bahasa Mudah" memakai teknik Feynman: konsepnya dijelaskan
       tanpa istilah teknis lebih dulu, lalu istilahnya diperkenalkan
       lewat tabel padanan, dan ditutup pertanyaan untuk menguji diri.
       Bentuknya { inti, istilah[{awam,teknis}], uji[] }. */
    if (t.feynman && t.feynman.inti) {
      const f = t.feynman;
      let isi = '<div class="feyn-inti prose">' + fmt(f.inti) + '</div>';
      if (f.istilah && f.istilah.length) {
        isi += '<div class="feyn-istilah"><span class="prak-label">Dari kata sehari-hari ke istilah teknis</span>' +
          '<div class="prose"><div class="tbl-gulir"><table class="tbl"><thead><tr><th>Bahasa sehari-hari</th><th>Istilah teknis</th></tr></thead><tbody>' +
          f.istilah.map(function (x) {
            return '<tr><td>' + fmtSebaris(x.awam) + '</td><td>' + fmtSebaris(x.teknis) + '</td></tr>';
          }).join('') + '</tbody></table></div></div></div>';
      }
      if (f.uji && f.uji.length) {
        isi += '<div class="prak-cek"><span class="prak-label">Uji pemahamanmu: jelaskan dengan kata-katamu sendiri</span>' +
          '<ul>' + f.uji.map(function (u) { return '<li><div class="prose">' + fmt(u) + '</div></li>'; }).join('') +
          '</ul></div>';
      }
      h += seksi('Bahasa Mudah — Teknik Feynman', '<div class="feyn">' + isi + '</div>');
    }

    if (t.konsep) h += seksi('Konsep', '<div class="prose">' + fmt(t.konsep) + '</div>');

    if (t.logicSyntax && t.logicSyntax.length) {
      const kartu = t.logicSyntax.map(function (l) {
        return '<div class="logic-card">' +
          '<div class="logic-code">' + hl(l.kode, l.bahasa || 'cpp') + '</div>' +
          '<div class="logic-body prose">' + fmt(l.penjelasan) + '</div></div>';
      }).join('');
      // Judul seksi bisa ditimpa per topik lewat kolom `judulLogicSyntax`,
      // supaya topik non-pemrograman bisa memakai istilah yang lebih pas
      // (misalnya "Bedah Notasi" untuk Logika Informatika).
      h += seksi(t.judulLogicSyntax || 'Logic Syntax — kenapa ditulis begitu',
                 '<div class="logic">' + kartu + '</div>');
    }

    const kode = areaKode(t);
    if (kode) h += seksi('Contoh Kode', kode);

    /* Langkah praktik: apa yang benar-benar dikerjakan sendiri.
       Bentuknya { tujuan, alat[], langkah[{judul,isi}], cek[] };
       alat dan cek boleh dikosongkan. */
    if (t.praktik && t.praktik.langkah && t.praktik.langkah.length) {
      const p = t.praktik;
      let isi = '';
      if (p.tujuan) {
        isi += '<div class="prak-tujuan prose"><strong>Hasil akhir:</strong> ' +
               fmt(p.tujuan).replace(/^<p>|<\/p>$/g, '') + '</div>';
      }
      if (p.alat && p.alat.length) {
        isi += '<div class="prak-alat"><span class="prak-label">Yang disiapkan</span>' +
               '<ul>' + p.alat.map(function (a) {
                 return '<li><div class="prose">' + fmt(a) + '</div></li>';
               }).join('') + '</ul></div>';
      }
      isi += '<ol class="prak-langkah">' + p.langkah.map(function (l) {
        return '<li><div class="prak-judul">' + esc(l.judul) + '</div>' +
               '<div class="prose">' + fmt(l.isi) + '</div></li>';
      }).join('') + '</ol>';
      if (p.cek && p.cek.length) {
        isi += '<div class="prak-cek"><span class="prak-label">Cara memastikan berhasil</span>' +
               '<ul>' + p.cek.map(function (c) {
                 return '<li><div class="prose">' + fmt(c) + '</div></li>';
               }).join('') + '</ul></div>';
      }
      h += seksi('Langkah Praktik', '<div class="prak">' + isi + '</div>');
    }

    /* "Dari Proyekku": di mana konsep ini muncul di tugas dan proyek
       sendiri. Bentuknya [{ nama, isi }]. */
    if (t.proyek && t.proyek.length) {
      h += seksi('Dari Proyekku', '<div class="proyek">' + t.proyek.map(function (p) {
        return '<div class="proyek-kartu"><div class="proyek-nama">' + esc(p.nama) + '</div>' +
               '<div class="prose">' + fmt(p.isi) + '</div></div>';
      }).join('') + '</div>');
    }

    if (t.kompleksitas && t.kompleksitas.tabel) {
      let tabel = '<div class="table-wrap"><table><thead><tr>' +
        '<th>Operasi</th><th>Waktu</th><th>Memori</th></tr></thead><tbody>';
      t.kompleksitas.tabel.forEach(function (r) {
        tabel += '<tr><td>' + esc(r.operasi) + '</td>' +
          '<td><span class="big-o">' + esc(r.waktu) + '</span></td>' +
          '<td><span class="big-o">' + esc(r.memori || '—') + '</span></td></tr>';
      });
      tabel += '</tbody></table></div>';
      if (t.kompleksitas.intuisi) {
        tabel += '<div class="note prose">' + fmt(t.kompleksitas.intuisi) + '</div>';
      }
      h += seksi('Kompleksitas', tabel);
    }

    if (t.kesalahanUmum && t.kesalahanUmum.length) {
      const kartu = t.kesalahanUmum.map(function (k) {
        return '<div class="miss-card">' +
          '<div class="miss-row miss-x"><span class="miss-badge">SALAH</span><div class="prose">' + fmt(k.salah) + '</div></div>' +
          '<div class="miss-row miss-w"><span class="miss-badge">SEBAB</span><div class="prose">' + fmt(k.kenapa) + '</div></div>' +
          '<div class="miss-row miss-v"><span class="miss-badge">BENAR</span><div class="prose">' + fmt(k.benar) + '</div></div>' +
          '</div>';
      }).join('');
      h += seksi('Kesalahan Umum', '<div class="miss">' + kartu + '</div>');
    }

    if (t.analogi) {
      h += seksi('Analogi & Cara Mengingat', '<div class="analogy prose">' + fmt(t.analogi) + '</div>');
    }

    if (t.latihan && t.latihan.length) {
      h += seksi('Latihan', '<ol class="drill">' +
        t.latihan.map(function (l) { return '<li><div class="prose">' + fmt(l) + '</div></li>'; }).join('') +
        '</ol>');
    }

    /* kaki halaman: penanda dibaca + navigasi */
    const urut = urutanTopik();
    const i = urut.findIndex(function (x) { return x.id === t.id; });
    const sblm = i > 0 ? urut[i - 1] : null;
    const stlh = i < urut.length - 1 ? urut[i + 1] : null;
    const sudah = dibaca.indexOf(t.id) !== -1;

    const isiSeksi = h;
    const kelompok = kat ? kelompokKat(kat) : '';
    const butirIsi = '<ol>' + daftarSeksi.map(function (j, n) {
      return '<li><button type="button" data-tuju="bagian-' + (n + 1) + '">' + j.split(' — ')[0] + '</button></li>';
    }).join('') + '</ol>';

    const kepala = '<header class="topic-head">' +
      remah(kat ? [[kelompok, '#/s/' + slugKelompok(kelompok)], [kat.nama, '#/m/' + kat.id]] : []) +
      '<h1>' + esc(t.judul) + '</h1>' +
      '<p class="meta">Topik ' + (seKat.indexOf(t) + 1) + ' dari ' + seKat.length +
        ' <span aria-hidden="true">·</span> sekitar ' + lamaBaca(isiSeksi) + ' menit baca</p>' +
      (t.ringkas ? '<p class="ringkas">' + esc(t.ringkas) + '</p>' : '') +
      '<details class="isi-ringkas"><summary>Di halaman ini</summary>' + butirIsi + '</details></header>';

    const kaki = '<footer class="topic-foot">' +
      (t.tag && t.tag.length
        ? '<div class="tags"><span>Tag:</span>' + t.tag.map(function (x) { return '<span class="tag">' + esc(x) + '</span>'; }).join('') + '</div>'
        : '') +
      '<button class="read-btn' + (sudah ? ' on' : '') + '" type="button" data-baca="' + esc(t.id) + '" aria-pressed="' + sudah + '">' +
        '<span class="box" aria-hidden="true">' + (sudah ? '✓' : '') + '</span>' +
        '<span>' + (sudah ? 'Sudah dibaca' : 'Tandai sudah dibaca') + '</span></button>' +
      '<nav class="pager" aria-label="Topik sebelum dan sesudahnya">' +
        (sblm ? '<a href="#/t/' + esc(sblm.id) + '"><span>← Sebelumnya</span>' + esc(sblm.judul) + asalLain(sblm) + '</a>' : '') +
        (stlh ? '<a class="lanjut" href="#/t/' + esc(stlh.id) + '"><span>Berikutnya →</span>' + esc(stlh.judul) + asalLain(stlh) + '</a>' : '') +
      '</nav></footer>';

    return '<div class="artikel"><article>' + kepala + isiSeksi + kaki + '</article>' +
      '<aside class="rel" aria-label="Daftar isi halaman"><div class="rel-judul">Di halaman ini</div>' + butirIsi + '</aside></div>';
  }

  /* ---------- Halaman: beranda ---------- */
  function kemajuan(k) {
    const semua = topikKategori(k.id);
    const sudah = semua.filter(function (t) { return sudahDibaca(t.id); }).length;
    return { semua: semua, sudah: sudah, persen: semua.length ? Math.round(sudah / semua.length * 100) : 0 };
  }

  function batang(m) {
    return '<div class="bar"><span style="width:' + m.persen + '%"></span></div>';
  }

  function kartuKategori(k) {
    const m = kemajuan(k);
    return '<a class="card" href="#/m/' + esc(k.id) + '"><h2>' + esc(k.nama) + '</h2>' +
      '<p>' + esc(ketKategori(k)) + '</p>' + batang(m) +
      '<div class="card-meta"><span>' + m.semua.length + ' topik</span><span>' +
        (m.sudah ? m.sudah + ' sudah dibaca' : 'Belum dibaca') + '</span></div></a>';
  }

  function halamanBeranda() {
    const kelompok = daftarKelompok();
    const terakhir = TOPICS.find(function (t) { return t.id === ambil(KEY.terakhir, ''); });
    const petak = kelompok.map(function (g, i) {
      return '<a class="petak w' + (i % 9 + 1) + '" href="#/s/' + slugKelompok(g.nama) + '">' +
        '<h3>' + esc(g.nama) + '</h3>' +
        '<p>' + g.isi.length + ' mata kuliah, ' + banyakTopik(g) + ' topik</p>' +
        '<span class="petak-btn">Lihat materi <span aria-hidden="true">→</span></span></a>';
    }).join('').replace(/1 mata kuliah, (\d+ topik<\/p>)/g, '$1');

    return '<section class="hero"><div class="lebar">' +
      '<h1>Mau belajar apa hari ini?</h1>' +
      '<p class="hero-sub">' + TOPICS.length + ' topik Informatika, dijelaskan dengan bahasa mudah, contoh kode, dan latihan.</p>' +
      '<div class="hero-aksi">' + (terakhir
        ? '<a class="btn btn-utama" href="#/t/' + esc(terakhir.id) + '">Lanjutkan: ' + esc(terakhir.judul) + '</a>' +
          '<a class="btn" href="#/s/semester-1">Buka Semester 1</a>'
        : '<a class="btn btn-utama" href="#/s/semester-1">Mulai dari Semester 1</a>') +
        '<a class="btn" href="#/s/pilihan">Lihat mata kuliah pilihan</a>' +
      '</div></div></section>' +
      '<div class="lebar"><section><h2 class="judul-bagian">Jelajahi</h2><div class="petak-petak">' + petak + '</div></section>' +
      '<section><h2 class="judul-bagian">Semua mata kuliah</h2><div class="indeks">' + kelompok.map(function (g) {
        return '<div class="indeks-grup"><h3><a href="#/s/' + slugKelompok(g.nama) + '">' + esc(g.nama) + '</a></h3><ul>' +
          g.isi.map(function (k) { return '<li><a href="#/m/' + esc(k.id) + '">' + esc(k.nama) + '</a></li>'; }).join('') +
          '</ul></div>';
      }).join('') + '</div></section></div>';
  }

  /* ---------- Halaman: satu semester / kelompok ---------- */
  function halamanKelompok(g) {
    return '<div class="lebar"><header class="topic-head">' + remah([[g.nama]]) +
      '<h1>' + esc(g.nama) + '</h1><p class="ringkas">' + g.isi.length + ' mata kuliah, ' + banyakTopik(g) + ' topik.</p></header>' +
      '<div class="cards">' + g.isi.map(kartuKategori).join('') + '</div></div>';
  }

  /* ---------- Halaman: satu mata kuliah ---------- */
  function halamanMk(k) {
    const m = kemajuan(k);
    const g = kelompokKat(k);
    const lanjut = m.semua.find(function (t) { return !sudahDibaca(t.id); }) || m.semua[0];
    const ajakan = !m.sudah ? 'Mulai belajar' : m.sudah < m.semua.length ? 'Lanjutkan belajar' : 'Ulangi dari awal';
    return '<div class="wrap"><header class="topic-head">' + remah([[g, '#/s/' + slugKelompok(g)], [k.nama]]) +
      '<h1>' + esc(k.nama) + '</h1><p class="ringkas">' + esc(ketKategori(k)) + '</p>' +
      '<div class="mk-aksi"><a class="btn btn-utama" href="#/t/' + esc(lanjut.id) + '">' + ajakan + '</a>' +
      '<div class="mk-maju"><span>' + m.sudah + ' dari ' + m.semua.length + ' topik sudah dibaca</span>' + batang(m) + '</div></div></header>' +
      '<h2 class="judul-bagian">Daftar topik</h2><ol class="topik">' + m.semua.map(function (t) {
        return '<li><a href="#/t/' + esc(t.id) + '"><span class="label">' + esc(t.judul) + '</span>' +
          (sudahDibaca(t.id) ? '<span class="nav-cek">✓ Dibaca</span>' : '') + '</a></li>';
      }).join('') + '</ol></div>';
  }

  /* ---------- Halaman: glosarium ---------- */
  function butirGlosarium(cari) {
    const daftar = GLOSARIUM
      .filter(function (g) {
        return !cari || (g.istilah + ' ' + g.definisi + ' ' + (g.contoh || '')).toLowerCase().indexOf(cari) !== -1;
      })
      .slice()
      .sort(function (a, b) { return a.istilah.localeCompare(b.istilah, 'id'); });

    return daftar.length
      ? daftar.map(function (g) {
          return '<div class="gloss-item">' +
            '<div class="gloss-term"><h2>' + esc(g.istilah) + '</h2>' +
            (g.jenis ? '<span class="kind">' + esc(g.jenis) + '</span>' : '') + '</div>' +
            '<div class="gloss-def prose">' + fmt(g.definisi) + '</div>' +
            (g.contoh ? '<div class="gloss-ex prose"><b>Contoh:</b> ' + fmt(g.contoh) + '</div>' : '') +
            '</div>';
        }).join('')
      : '<p class="ringkas">Belum ada istilah "' + esc(cari) + '". Coba kata lain, atau cari di kotak pencarian atas.</p>';
  }

  function halamanGlosarium() {
    return '<div class="wrap"><header class="topic-head">' + remah([['Glosarium']]) +
      '<h1>Glosarium</h1>' +
      '<p class="ringkas">' + GLOSARIUM.length + ' istilah dan singkatan yang sering muncul, masing-masing dengan contoh.</p>' +
      '<input class="saring" id="saring" type="search" placeholder="Saring istilah…" aria-label="Saring istilah" autocomplete="off">' +
      '</header><div class="gloss" id="gloss">' + butirGlosarium('') + '</div></div>';
  }

  /* ---------- Router ---------- */
  /** Tampilkan judulnya dulu, lalu gambar ulang setelah isinya tiba. */
  function tungguIsi(judul, janji, hash) {
    const kepala = '<div class="wrap"><header class="topic-head"><h1>' + esc(judul) + '</h1>';
    elMain.innerHTML = kepala + '<p class="ringkas" role="status">Memuat materi…</p></header></div>';
    janji.then(function () {
      if (location.hash === hash) render();
    }, function () {
      if (location.hash === hash) {
        elMain.innerHTML = kepala + '<p class="ringkas" role="alert">Materi belum bisa dimuat. Periksa sambungan internetmu, lalu coba lagi.</p>' +
          '<button type="button" class="btn btn-utama" data-ulang>Coba lagi</button></header></div>';
      }
    });
  }

  function tidakAda(judul) {
    return '<div class="wrap"><h1>' + judul + '</h1><p class="ringkas">Alamatnya mungkin salah ketik atau sudah berubah. ' +
      'Cari judulnya di kotak pencarian, atau pilih dari beranda.</p><a class="btn btn-utama" href="#/">Buka beranda</a></div>';
  }

  function render() {
    let judulTab = '';
    const h = location.hash || '#/';
    if (h.indexOf('#/t/') === 0) {
      const id = h.slice(4);
      const t = TOPICS.find(function (x) { return x.id === id; });
      judulTab = t ? t.judul : 'Topik tidak ditemukan';
      if (t && t.belum) tungguIsi(t.judul, Muat.topik(id), h);
      else elMain.innerHTML = t
        ? halamanTopik(t)
        : tidakAda(judulTab);
      if (t) simpan(KEY.terakhir, id);
    } else if (h.indexOf('#/m/') === 0) {
      const k = kategoriAktif();
      judulTab = k ? k.nama : 'Mata kuliah tidak ditemukan';
      elMain.innerHTML = k ? halamanMk(k) : tidakAda(judulTab);
    } else if (h.indexOf('#/s/') === 0) {
      const g = daftarKelompok().find(function (x) { return '#/s/' + slugKelompok(x.nama) === h; });
      judulTab = g ? g.nama : 'Halaman tidak ditemukan';
      elMain.innerHTML = g ? halamanKelompok(g) : tidakAda(judulTab);
    } else if (h === '#/glosarium') {
      judulTab = 'Glosarium';
      if (!GLOSARIUM.length) tungguIsi(judulTab, Muat.glosarium(), h);
      else elMain.innerHTML = halamanGlosarium();
    } else {
      elMain.innerHTML = halamanBeranda();
    }
    document.title = (judulTab ? judulTab + ' · ' : '') + 'Catatan Kuliah Informatika';
    document.body.classList.toggle('ada-samping', !!kategoriAktif());
    renderStrip();
    renderNav();
    sorotAktif();
    window.scrollTo({ top: 0, behavior: 'instant' });
    tutupNav();
    tutupHasil();
    tandaiSeksi();
  }

  /* ---------- Daftar isi: tandai seksi yang sedang dibaca ---------- */
  function tandaiSeksi() {
    const tombol = elMain.querySelectorAll('.rel [data-tuju]');
    if (!tombol.length) return;
    let kini = 0;
    elMain.querySelectorAll('.sec').forEach(function (s, i) {
      if (s.getBoundingClientRect().top < 180) kini = i;
    });
    // Di dasar halaman, seksi terakhir bisa terlalu pendek untuk sampai ke atas layar.
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) kini = tombol.length - 1;
    tombol.forEach(function (b, i) {
      if (i === kini) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
  }

  /* ---------- Tema ---------- */
  function pasangTema(t) {
    document.documentElement.setAttribute('data-theme', t);
    simpan(KEY.tema, t);
  }

  /* ---------- Sidebar mobile ---------- */
  function bukaNav() {
    document.body.classList.add('nav-open');
    $('#overlay').hidden = false;
    $('#btnMenu').setAttribute('aria-expanded', 'true');
  }
  function tutupNav() {
    document.body.classList.remove('nav-open');
    $('#overlay').hidden = true;
    $('#btnMenu').setAttribute('aria-expanded', 'false');
  }

  /* ---------- Salin kode ---------- */
  function salin(teks, tombol) {
    function sukses() {
      const label = tombol.querySelector('span');
      const asli = label.textContent;
      tombol.classList.add('done');
      label.textContent = 'Tersalin!';
      setTimeout(function () { tombol.classList.remove('done'); label.textContent = asli; }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(teks).then(sukses, function () { salinCadangan(teks, sukses); });
    } else {
      salinCadangan(teks, sukses);
    }
  }
  // Cadangan untuk browser/konteks yang memblokir Clipboard API.
  function salinCadangan(teks, sukses) {
    const ta = document.createElement('textarea');
    ta.value = teks;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-9999px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); sukses(); } catch (e) { /* diabaikan */ }
    document.body.removeChild(ta);
  }

  /* ---------- Pemasangan event ---------- */
  function pasangEvent() {
    window.addEventListener('hashchange', render);

    $('#btnTheme').addEventListener('click', function () {
      pasangTema(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });

    $('#btnMenu').addEventListener('click', function () {
      document.body.classList.contains('nav-open') ? tutupNav() : bukaNav();
    });
    $('#overlay').addEventListener('click', tutupNav);

    /* pencarian instan */
    elCari.addEventListener('focus', function () { siapkanPencarian(); if (kueri) renderHasil(); });
    elCari.addEventListener('input', function () {
      siapkanPencarian();
      kueri = elCari.value.trim().toLowerCase();
      renderHasil();
    });

    /* pintasan papan ketik */
    document.addEventListener('keydown', function (e) {
      const diIsian = /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName);
      if (e.key === '/' && !diIsian) {
        e.preventDefault(); elCari.focus(); elCari.select();
      } else if (e.key === 'Escape') {
        const diHasil = $('.search-wrap').contains(document.activeElement);
        tutupHasil(); tutupNav();
        if (diHasil) elCari.blur();
      }
    });

    /* panah dan Enter di hasil pencarian */
    $('.search-wrap').addEventListener('keydown', function (e) {
      const tautan = Array.from(document.querySelectorAll('#hasil a'));
      if ($('#hasil').hidden || !tautan.length) return;
      const i = tautan.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); tautan[Math.min(i + 1, tautan.length - 1)].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); (i > 0 ? tautan[i - 1] : elCari).focus(); }
      else if (e.key === 'Enter' && i === -1) { e.preventDefault(); tautan[0].click(); }
    });
    document.addEventListener('click', function (e) {
      // Tautan hasil ke halaman yang sudah terbuka tidak memicu hashchange.
      if (!e.target.closest('.search-wrap') || e.target.closest('#hasil a')) tutupHasil();
    });

    /* daftar isi mengikuti guliran */
    let antre = false;
    window.addEventListener('scroll', function () {
      if (antre) return;
      antre = true;
      requestAnimationFrame(function () { antre = false; tandaiSeksi(); });
    }, { passive: true });

    elMain.addEventListener('input', function (e) {
      if (e.target.id === 'saring') $('#gloss').innerHTML = butirGlosarium(e.target.value.trim().toLowerCase());
    });

    /* interaksi di dalam materi (delegasi, karena isinya sering dirender ulang) */
    elMain.addEventListener('click', function (e) {
      /* daftar isi: tidak memakai tautan #, karena # sudah dipakai alamat halaman */
      const tuju = e.target.closest('[data-tuju]');
      if (tuju) {
        const lipat = tuju.closest('details');
        if (lipat) lipat.open = false;
        document.getElementById(tuju.dataset.tuju).scrollIntoView({ block: 'start' });
        return;
      }

      if (e.target.closest('[data-ulang]')) { render(); return; }

      /* salin kode */
      const btnSalin = e.target.closest('[data-salin]');
      if (btnSalin) {
        const pre = btnSalin.closest('.code-block').querySelector('pre.code');
        salin(pre.textContent, btnSalin);
        return;
      }

      /* ganti bahasa */
      const tab = e.target.closest('.lang-tab');
      if (tab) {
        const t = TOPICS.find(function (x) { return x.id === location.hash.slice(4); });
        if (!t) return;
        bahasaPilihan = tab.dataset.bahasa;
        simpan(KEY.bahasa, bahasaPilihan);
        tab.parentNode.querySelectorAll('.lang-tab').forEach(function (b) {
          b.setAttribute('aria-selected', String(b === tab));
        });
        let isi = blokKode(t.kode[bahasaPilihan], bahasaPilihan);
        if (t.output) {
          isi += '<div class="out-block"><div class="out-label">Contoh keluaran</div>' +
            '<pre class="out">' + esc(t.output) + '</pre></div>';
        }
        document.getElementById('areaKode').innerHTML = isi;
        return;
      }

      /* penanda sudah dibaca */
      const btnBaca = e.target.closest('[data-baca]');
      if (btnBaca) {
        const id = btnBaca.dataset.baca;
        const i = dibaca.indexOf(id);
        if (i === -1) dibaca.push(id); else dibaca.splice(i, 1);
        simpan(KEY.dibaca, dibaca);
        const kini = dibaca.indexOf(id) !== -1;
        btnBaca.classList.toggle('on', kini);
        btnBaca.setAttribute('aria-pressed', kini);
        btnBaca.querySelector('.box').textContent = kini ? '✓' : '';
        btnBaca.querySelector('span:last-child').textContent = kini ? 'Sudah dibaca' : 'Tandai sudah dibaca';
        renderNav();
      }
    });
  }

  /* ---------- Mulai ---------- */
  function mulai() {
    const temaSistem = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    pasangTema(ambil(KEY.tema, temaSistem));
    TOPICS.forEach(function (t) { INDEKS[t.id] = t.judul.toLowerCase(); });
    pasangEvent();
    renderKaki();
    render();
  }

  mulai();
})();
