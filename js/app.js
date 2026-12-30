/* ============================================================
   app.js — mesin aplikasi: navigasi, pencarian, render materi,
            tema, penanda dibaca.
   Dimuat paling akhir, setelah store.js, daftar.js, highlight.js, muat.js
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Penyimpanan lokal (aman kalau diblokir) ---------- */
  const KEY = { tema: 'asprak:tema', bahasa: 'asprak:bahasa', dibaca: 'asprak:dibaca', terakhir: 'asprak:terakhir',
    simpanan: 'asprak:simpanan', latihan: 'asprak:latihan', ukuran: 'asprak:ukuran', terminal: 'asprak:terminal', semester: 'asprak:semester' };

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
  let dibaca, simpanan, latihan;
  function muatTanda() {
    dibaca = ambil(KEY.dibaca, []);
    simpanan = ambil(KEY.simpanan, []);            // id topik yang disimpan, terbaru di depan
    latihan = ambil(KEY.latihan, {});              // id topik -> nomor latihan yang sudah dikerjakan
  }
  muatTanda();
  let bahasaPilihan = ambil(KEY.bahasa, 'cpp');
  let kueri = '';

  const $ = function (s) { return document.querySelector(s); };
  const elNav = $('#nav');
  const elMain = $('#main');
  const elCari = $('#search');

  /* ---------- Pencarian ---------- */
  // Mesinnya di js/cari.js. Sebelum indeksnya selesai dimuat, yang dicari baru judulnya.
  let mesinCari = null;
  let statusCari = 'belum';                        // belum | memuat | siap | gagal

  function siapkanPencarian() {
    if (statusCari === 'memuat' || statusCari === 'siap') return;
    statusCari = 'memuat';
    Muat.indeks().then(function () { mesinCari = Pencari.buat(TOPICS, INDEKS_CARI); statusCari = 'siap'; }, function () { statusCari = 'gagal'; })
      .then(function () { if (kueri) renderHasil(); });
  }

  function temukan() {
    if (mesinCari) return mesinCari.cari(kueri);
    const h = TOPICS.filter(function (t) { return t.judul.toLowerCase().indexOf(kueri) !== -1; });
    return { hasil: h, pas: h.length };
  }

  function topikKategori(katId) {
    return TOPICS.filter(function (t) { return t.kategori === katId; });
  }

  function topikKelompok(g) {
    return g.isi.reduce(function (s, k) { return s.concat(topikKategori(k.id)); }, []);
  }

  /** Semua topik satu jurusan, berurutan per semester — dipakai tombol sebelumnya/berikutnya. */
  function urutanTopik(jurusan) {
    return Jurusan.kelompok(jurusan).reduce(function (s, g) { return s.concat(topikKelompok(g)); }, []);
  }

  /* ---------- Jurusan & semester (susunannya di js/jurusan.js) ---------- */
  function ubin(k) { return '<span class="ubin">' + ikon(IKON_MK[k.id] || 'buku') + '</span>'; }

  /** Kelompok yang ditampilkan lebih dulu: pilihan terakhir, kelompok topik terakhir, atau yang pertama. */
  function kelompokAwal() {
    const semua = Jurusan.kelompok();
    const slug = ambil(KEY.semester, '');
    const t = TOPICS.find(function (x) { return x.id === ambil(KEY.terakhir, ''); });
    return semua.find(function (g) { return g.slug === slug; }) ||
      semua.find(function (g) { return t && g.isi.some(function (k) { return k.id === t.kategori; }); }) || semua[0];
  }

  /** Nama kelompok, lengkap dengan jurusannya kalau bukan jurusan yang sedang dipilih. */
  function namaTempat(t) {
    const lain = Jurusan.lain(t.kat.id);
    return (lain ? lain + ', ' : '') + t.kelompok.nama;
  }

  /** Sakelar jurusan. `kini` diisi kalau halamannya sedang memakai jurusan di luar pilihan. */
  function sakelarJurusan(kini) {
    kini = kini || Jurusan.kini().id;
    return '<div class="pilih-jur" role="group" aria-label="Jurusan">' + JURUSAN.map(function (j) {
      return '<button type="button" data-jurusan="' + j.id + '" aria-pressed="' + (j.id === kini) + '">' + esc(j.nama) + '</button>';
    }).join('') + '</div>';
  }

  /** Halaman, panel, atau laci tempat sakelarnya ditekan tetap terbuka; semester yang setara ikut dibuka. */
  function gantiJurusan(tombol) {
    const id = tombol.dataset.jurusan;
    const wadah = tombol.closest('.panel') ? '.panel' : tombol.closest('.sidebar') ? '.sidebar' : '#main';
    const setara = Jurusan.setara(kelompokAwal(), id);
    Jurusan.pilih(id);
    simpan(KEY.semester, setara.slug);
    const h = location.hash || '#/';
    const mkPeta = /^#\/peta\/(.+)/.exec(h);
    let tujuan = h;
    if (h.indexOf('#/s/') === 0) tujuan = '#/s/' + setara.slug;
    if (mkPeta && !Jurusan.punya(mkPeta[1])) tujuan = '#/peta';
    if (tujuan !== h) { history.replaceState(history.state, '', tujuan); posisi[tujuan] = window.scrollY; }
    if (/^#\/([tms]\/|kuis|peta|kemajuan|$)/.test(tujuan)) render(true); else renderNav();
    const panel = document.querySelector('.panel-materi');
    if (panel) panel.innerHTML = isiPanelMateri();
    const baru = document.querySelector(wadah + ' [data-jurusan="' + id + '"]');
    if (baru) baru.focus({ preventScroll: true });
  }

  function topikAktif() {
    return TOPICS.find(function (t) { return location.hash === '#/t/' + t.id; });
  }

  /** Mata kuliah yang sedang dibuka, dari halaman topik maupun halaman daftarnya. */
  function kategoriAktif() {
    const t = topikAktif();
    return Jurusan.kat(t ? t.kategori : location.hash.indexOf('#/m/') === 0 ? location.hash.slice(4) : '');
  }

  /** Animasi dilewati kalau pembaca meminta gerakan dikurangi di perangkatnya. */
  function bolehGerak() {
    return !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /** Pesan singkat di bawah layar. */
  let jamPesan = 0;
  function pesan(teks) {
    const el = $('#pesan');
    el.textContent = teks;
    el.classList.add('tampil');
    clearTimeout(jamPesan);
    jamPesan = setTimeout(function () { el.classList.remove('tampil'); }, 2600);
  }

  function sudahDibaca(id) { return dibaca.indexOf(id) !== -1; }

  /* ---------- Menu utama & kaki halaman ---------- */
  function cocok(alamat) { return location.hash === alamat || location.hash.indexOf(alamat + '/') === 0; }

  /** Tandai menu yang sedang dibuka, di bilah atas maupun bilah bawah (HP). */
  function renderMenu() {
    const h = location.hash || '#/';
    document.querySelectorAll('#menu > :not(.panel), #bawah > :not(.panel)').forEach(function (b) {
      const alamat = b.getAttribute('href');
      const kini = alamat === '#/' ? h === '#/'
        : alamat ? cocok(alamat)
        : b.dataset.panel === 'lain' ? ALAT.some(function (x) {   // yang sudah punya tombol sendiri di bilah itu tidak dihitung
            return cocok('#/' + x[0]) && !b.parentNode.querySelector(':scope > a[href="#/' + x[0] + '"]');
          })
        : /^#\/[tms]\//.test(h);
      b.classList.toggle('active', kini);
      if (kini) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
  }

  function renderBawah() {
    $('#bawah').innerHTML = '<a href="#/">' + ikon('beranda') + 'Beranda</a>' +
      '<button type="button" id="btnLaci" aria-expanded="false" aria-controls="sidebar">' + ikon('buku') + 'Materi</button>' +
      '<a href="#/kuis">' + ikon('kuis') + 'Kuis</a><a href="#/coba">' + ikon('kode') + 'Coba</a>' +
      '<button type="button" data-panel="lain" aria-expanded="false">' + ikon('lainnya') + 'Lainnya</button>';
  }

  function isiPanelLain() {
    return '<ul>' + ALAT.map(function (a) {
      return '<li' + (document.querySelector('#menu > a[href="#/' + a[0] + '"]') ? ' class="di-atas"' : '') +
        (document.querySelector('#bawah > a[href="#/' + a[0] + '"]') ? ' hidden' : '') + '><a href="#/' + a[0] + '">' + ikon(a[1]) +
        '<span><strong>' + a[2] + '</strong>' + a[3] + '</span></a></li>';
    }).join('') + '</ul>';
  }

  /** Kelompok halaman yang sedang dibuka, di jurusan pilihan. */
  function kelompokKini() {
    const kat = kategoriAktif();
    return kat && Jurusan.punya(kat.id) ? Jurusan.tempat(kat.id).kelompok : kelompokAwal();
  }

  /** Panel Materi: kelompok di kiri, mata kuliahnya di kanan. */
  function mkPanel(g) {
    return '<ul class="' + g.warna + '">' + g.isi.map(function (k) {
      return '<li><a href="#/m/' + esc(k.id) + '">' + ikon(IKON_MK[k.id] || 'buku') + '<span>' + esc(k.nama) + '</span></a></li>';
    }).join('') + '</ul>';
  }
  function isiPanelMateri() {
    const kini = kelompokKini();
    return '<div class="panel-atas">' + sakelarJurusan() + '</div><ul class="panel-kiri">' + Jurusan.kelompok().map(function (g) {
      return '<li><a href="#/s/' + g.slug + '"' + (g === kini ? ' class="active"' : '') + '>' + esc(g.nama) +
        '<small>' + g.isi.length + '</small></a></li>';
    }).join('') + '</ul><div class="panel-kanan">' + mkPanel(kini) + '</div>';
  }

  let jamPanel = 0;
  function tutupPanel(kembali) {
    clearTimeout(jamPanel);
    const p = document.querySelector('.panel');
    if (!p) return;
    const asal = p.previousElementSibling;
    p.remove();
    asal.setAttribute('aria-expanded', 'false');
    $('#overlay').hidden = !document.body.classList.contains('nav-open');
    if (kembali) asal.focus();
  }
  function bukaPanel(tombol) {
    tutupPanel();
    tutupHasil();
    const jenis = tombol.dataset.panel;
    const p = document.createElement('div');
    p.className = 'panel panel-' + jenis;
    p.innerHTML = jenis === 'materi' ? isiPanelMateri() : isiPanelLain();
    tombol.after(p);                               // tepat setelah tombolnya, supaya urutan Tab-nya wajar
    tombol.setAttribute('aria-expanded', 'true');
    if (tombol.closest('#bawah')) { $('#overlay').hidden = false; return; }
    const kiri = tombol.getBoundingClientRect().left;
    p.style.left = Math.max(12, Math.min(kiri, document.documentElement.clientWidth - p.offsetWidth - 12)) + 'px';
  }
  /** Ganti isi kanan panel Materi mengikuti kelompok yang ditunjuk. */
  function pilihKelompokPanel(a) {
    if (a.classList.contains('active')) return;
    const p = a.closest('.panel');
    p.querySelector('.panel-kiri .active').classList.remove('active');
    a.classList.add('active');
    const g = Jurusan.kelompok().find(function (x) { return '#/s/' + x.slug === a.getAttribute('href'); });
    p.querySelector('.panel-kanan').innerHTML = mkPanel(g);
  }

  function renderKaki() {
    $('#kaki').innerHTML = '<div class="kaki-isi"><p><strong>Akar Komputer</strong> Catatan belajar Informatika dan Teknik Komputer yang bisa dibuka tanpa internet.</p>' +
      '<nav aria-label="Tautan kaki halaman"><a href="#/kemajuan">Simpan kemajuan</a><a href="#/luring">Buka tanpa internet</a><a href="#/glosarium">Glosarium</a></nav></div>';
  }

  /* ---------- Sidebar ---------- */
  /** Di dalam mata kuliah: topik-topiknya dulu. Di bawahnya seluruh mata kuliah per kelompok;
      di layar lebar hanya kelompok yang sedang dibuka yang tampil, sisanya ada di menu Materi. */
  function renderNav() {
    const kat = kategoriAktif();
    const kini = kelompokKini();
    let html = '';
    if (kat) {
      html = '<a class="nav-kepala" href="#/m/' + esc(kat.id) + '"' +
        (location.hash === '#/m/' + kat.id ? ' aria-current="page"' : '') + '>' + esc(kat.nama) + '</a>' +
        '<ul class="nav-list">' + topikKategori(kat.id).map(function (t) {
          const kini = location.hash === '#/t/' + t.id;
          return '<li class="nav-item"><a href="#/t/' + esc(t.id) + '"' +
            (kini ? ' class="active" aria-current="page"' : '') + '><span class="label">' + esc(t.judul) + '</span>' +
            (sudahDibaca(t.id) ? '<span class="nav-cek" title="Sudah dibaca">✓<span class="sr"> sudah dibaca</span></span>' : '') +
            '</a></li>';
        }).join('') + '</ul>';
    }
    elNav.innerHTML = html + '<div class="nav-semua">' + sakelarJurusan() + Jurusan.kelompok().map(function (x) {
      const milik = x === kini;
      const isi = x.isi.filter(function (k) { return !kat || k.id !== kat.id; });
      if (!isi.length) return '';
      return '<details class="nav-grup' + (milik ? ' kini' : '') + '"' + (milik && !kat ? ' open' : '') + '><summary>' +
        (milik && isi.length < x.isi.length ? 'Lainnya di ' + esc(x.pendek) : esc(x.nama)) + '</summary><ul class="nav-list">' + isi.map(function (k) {
          return '<li class="nav-item"><a href="#/m/' + esc(k.id) + '">' + esc(k.nama) + '</a></li>';
        }).join('') + '</ul></details>';
    }).join('') + '</div>';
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
  let hanyaJurusan = false;                        // hasil dari jurusan lain disembunyikan

  function sorotJudul(judul) {
    const i = judul.toLowerCase().indexOf(kueri);
    if (i === -1) return esc(judul);
    return esc(judul.slice(0, i)) +
      '<mark class="hit">' + esc(judul.slice(i, i + kueri.length)) + '</mark>' +
      esc(judul.slice(i + kueri.length));
  }

  function butirHasil(t) {
    const kat = Jurusan.kat(t.kategori);
    const lain = Jurusan.lain(t.kategori);
    return '<li><a href="#/t/' + esc(t.id) + '">' + sorotJudul(t.judul) +
      (kat ? '<small>' + esc(kat.nama) + (lain ? ' <span class="hasil-lain">' + esc(lain) + '</span>' : '') + '</small>' : '') + '</a></li>';
  }

  function tutupHasil() { $('#hasil').hidden = true; }

  function renderHasil() {
    const kotak = $('#hasil');
    if (!kueri) { tutupHasil(); return; }

    const h = temukan();
    const milik = h.hasil.filter(function (t) { return Jurusan.punya(t.kategori); });
    const bisaSaring = milik.length < h.hasil.length;
    const isi = hanyaJurusan ? milik : h.hasil;
    const n = isi.length;
    let info = n + ' topik ditemukan';
    if (statusCari === 'gagal') info = 'Isi materi gagal dimuat, jadi yang dicari baru judulnya. Periksa sambungan, lalu ketik lagi.';
    else if (statusCari !== 'siap') info = 'Memuat isi materi… Sementara ini yang dicari baru judulnya.';
    else if (!n) info = 'Tidak ada materi yang cocok dengan "' + kueri + '". Coba kata yang lebih umum.';
    else if (!h.pas) info = 'Tidak ada yang memuat "' + kueri + '" persis. Ini yang paling mirip:';
    else if (n > BATAS_HASIL) info = 'Menampilkan ' + BATAS_HASIL + ' teratas dari ' + n + ' topik. Tambah kata untuk mempersempit.';

    kotak.innerHTML = '<p class="hasil-info" role="status">' + esc(info) + '</p>' +
      (bisaSaring ? '<button type="button" class="hasil-saring" aria-pressed="' + hanyaJurusan + '">Hanya ' + esc(Jurusan.kini().nama) + '</button>' : '') +
      (n ? '<ul>' + isi.slice(0, BATAS_HASIL).map(butirHasil).join('') + '</ul>' : '');
    kotak.scrollTop = 0;
    kotak.hidden = false;
  }

  /* ---------- Potongan HTML yang dipakai berulang ---------- */
  let daftarSeksi = [];                            // judul seksi di halaman ini, untuk daftar isi

  const IKON_SEKSI = {
    'Dipakai untuk Apa': 'sasaran', 'Bahasa Mudah — Teknik Feynman': 'feynman', 'Konsep': 'buku', 'Contoh Kode': 'kode',
    'Langkah Praktik': 'praktik', 'Dari Proyekku': 'proyek', 'Kompleksitas': 'grafik', 'Kesalahan Umum': 'awas',
    'Analogi & Cara Mengingat': 'ide', 'Latihan': 'latihan'
  };
  /** Tiap seksi bisa dilipat. Yang dilipat diingat selama halamannya belum dimuat ulang. */
  const lipatan = {};                              // alamat -> { nomor seksi: true }
  function seksi(judul, isi) {
    daftarSeksi.push(judul);
    const n = daftarSeksi.length;
    return '<details class="sec" id="bagian-' + n + '"' + ((lipatan[location.hash] || {})[n] ? '' : ' open') + '><summary><h2>' +
      ikon(IKON_SEKSI[judul] || 'terminal') + judul + '</h2></summary><div class="sec-isi">' + isi + '</div></details>';
  }
  function catatLipatan() {
    const x = lipatan[location.hash] = {};
    elMain.querySelectorAll('.sec').forEach(function (d, i) { if (!d.open) x[i + 1] = true; });
    const tombol = elMain.querySelector('[data-lipat]');
    const terbuka = !!elMain.querySelector('.sec[open]');
    tombol.querySelector('span').textContent = terbuka ? 'Lipat semua' : 'Buka semua';
    saatGulir();
  }

  function remah(isi) {
    return '<nav class="crumb" aria-label="Lokasi halaman"><a href="#/">Beranda</a>' + isi.map(function (x) {
      return '<span aria-hidden="true">›</span>' + (x[1] ? '<a href="' + x[1] + '">' + esc(x[0]) + '</a>' : '<span>' + esc(x[0]) + '</span>');
    }).join('') + '</nav>';
  }

  function teksLatihan(kini, semua) {
    return kini ? kini + ' dari ' + semua + ' selesai.' : '';
  }

  /** Perkiraan lama baca: teks tanpa blok kode, 200 kata per menit. */
  function lamaBaca(html) {
    const kata = html.replace(/<pre[\s\S]*?<\/pre>/g, ' ').replace(/<details class="bantu[\s\S]*?<\/details>/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).length;
    return Math.max(1, Math.round(kata / 200));
  }

  /** Ajakan membuka kode ini di halaman Coba, atau alasan kenapa tidak bisa dijalankan di sini. */
  function ajakCoba(alamat, bahasa, kode, bisa) {
    const h = Jalankan.halangan(bahasa, kode);
    if (h) return '<p class="ajak">' + esc(h) + '</p>';
    return bisa ? '<p class="ajak"><a class="btn btn-utama" href="#/coba/' + alamat + '">Coba sendiri <span aria-hidden="true">»</span></a></p>' : '';
  }

  function blokKode(kode, bahasa, cara) {
    // Nama berkas & label bahasa diambil dari LANGS (highlight.js) supaya
    // menambah bahasa baru cukup dilakukan di satu tempat.
    const spek = LANGS[bahasa];
    return '<div class="code-block"><div class="code-bar">' +
        '<span class="code-file">' + esc(spek ? spek.file : bahasa === 'teks' ? 'teks' : 'kode') + '</span>' +
        '<button class="copy-btn" type="button" data-salin>' + ikon('salin') + '<span>Salin</span></button>' +
        (cara && cara !== 'editor' ? '<button class="run-btn" type="button" data-jalan="' + cara + '" data-kode-bahasa="' + bahasa + '">' + (cara === 'lihat' ? 'Lihat hasil' : 'Jalankan') + '</button>' : '') +
      '</div><pre class="code"><code>' + hl(kode, bahasa) + '</code></pre>' +
      (cara && cara !== 'editor' ? '<div class="jalan" hidden></div>' : '') + '</div>';
  }

  /** Satu contoh kode beserta contoh keluarannya. */
  function isiKode(t, bahasa) {
    const cara = Jalankan.cara(t.kode, bahasa);
    return blokKode(t.kode[bahasa], bahasa, cara) + ajakCoba('t/' + t.id + '/' + bahasa, bahasa, t.kode[bahasa], cara) + (t.output
      ? '<div class="out-block"><div class="out-label">Contoh keluaran</div><pre class="out">' + esc(t.output) + '</pre></div>' : '');
  }

  /** Potongan yang belum pernah dijalankan tidak diberi tombol: biasanya bagian dari program yang lebih besar. */
  function ajakKunci(k, t, n) {
    if (!LANGS[k.bahasa] || (k.belumDijalankan && k.bahasa !== 'html' && k.bahasa !== 'css') || (k.bahasa === 'js' && /\b(document|window)\./.test(k.kode))) return '';
    return ajakCoba('k/' + t.id + '/' + n, k.bahasa, k.kode, true);
  }

  function lipat(judul, isi) { return '<details class="bantu"><summary>' + judul + '</summary><div class="bantu-isi">' + isi + '</div></details>'; }

  /** Isi kunci jawaban latihan ke-n (dihitung dari 0). */
  function isiKunci(t, n) {
    const k = t.kunci[n];
    const p = function (s) { return s ? '<div class="prose">' + fmt(s) + '</div>' : ''; };
    return p(k.jawab) +
      (k.kode ? blokKode(k.kode, k.bahasa) + ajakKunci(k, t, n + 1) : '') +
      (k.keluaran ? '<div class="out-block"><div class="out-label">Keluaran</div><pre class="out">' + esc(k.keluaran) + '</pre></div>' : '') +
      (k.belumDijalankan ? '<p class="bantu-ket">' + (k.bahasa === 'sql' ? 'Sintaks ' + (k.dialek || 'Oracle') + '. ' : '') + 'Kode ini belum dijalankan, jadi periksa lagi saat kamu mencobanya.</p>' : '') +
      p(k.catatan);
  }
  function petunjuk(t, n) { return lipat('Petunjuk', '<div class="prose">' + fmt(t.kunci[n].petunjuk) + '</div>'); }
  function dataContoh(t) { return t.kunciData ? '<details class="bantu bantu-data"><summary>Data contoh untuk kunci jawaban</summary><div class="bantu-isi">' + blokKode(t.kunciData, 'sql') + '</div></details>' : ''; }

  /** Petunjuk dan kunci jawaban satu soal latihan; tertutup sampai diklik. */
  function bantuan(t, n) {
    return t.kunci && t.kunci[n] ? petunjuk(t, n) + lipat('Kunci jawaban', isiKunci(t, n)) : '';
  }

  /** Bekal mengerjakan latihan di dalam kuis: petunjuk, data contoh, dan editor kosong kalau jawabannya berupa kode. */
  function bekalLatihan(t, n) {
    const k = t.kunci[n];
    const b = k.bahasa === 'css' ? 'html' : k.bahasa;
    return dataContoh(t) + petunjuk(t, n) + '<div class="kuis-aksi">' + (k.kode && LANGS[b] && b !== 'teks' && !k.belumDijalankan
      ? '<a class="btn" href="#/coba/' + b + '">Kerjakan di Coba kode <span aria-hidden="true">»</span></a>' : '') +
      '<a class="btn" href="#/t/' + esc(t.id) + '">Lihat topiknya</a></div>' +
      '<p class="kuis-ket">Kuisnya menunggu. Tekan Kembali di peramban untuk melanjutkan.</p>';
  }

  function tandaiLatihan(id, n, jadi) {
    const lain = (latihan[id] || []).filter(function (x) { return x !== n; });
    latihan[id] = jadi ? lain.concat(n) : lain;
    if (!latihan[id].length) delete latihan[id];
    simpan(KEY.latihan, latihan);
  }

  /** Kotak menuju pelajaran terminal, untuk topik yang disebut di js/pelajaran.js. */
  function ajakTerminal(t) {
    return ((DAFTAR.terminal || {})[t.id] || []).map(function (p) {
      return '<div class="ajak-term"><div><strong>' + esc(p[1]) + '</strong><a class="btn btn-utama" href="#/terminal/' + p[0] + '">Buka terminal <span aria-hidden="true">»</span></a></div><pre>' +
        p[2].map(function (b) { return (/^\/|^[A-Z]{3,}\b/.test(b) ? '' : '<span aria-hidden="true">$ </span>') + esc(b); }).join('\n') + '</pre></div>';
    }).join('');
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

    return '<div class="kode-grup">' + tabs + '<div id="areaKode">' + isiKode(t, aktif) + '</div></div>';
  }

  /** Nama mata kuliah di tombol bawah, hanya kalau berpindah mata kuliah. */
  function asalLain(tujuan) {
    const kini = topikAktif();
    if (kini && kini.kategori === tujuan.kategori) return '';
    const kat = Jurusan.kat(tujuan.kategori);
    return kat ? '<small>' + esc(kat.nama) + '</small>' : '';
  }

  /* ---------- Halaman: satu topik ---------- */
  function halamanTopik(t) {
    daftarSeksi = [];
    const tempat = Jurusan.tempat(t.kategori);
    const kat = tempat.kat;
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

    // Gambar pertama tampil sebelum tulisannya, supaya ada yang dibayangkan saat membaca.
    const gambar = (GAMBAR[t.id] || []).map(function (g) {
      return '<figure class="gbr">' + g.svg + '<figcaption><b>' + esc(g.judul) + '</b> ' + fmtSebaris(g.ket) + '</figcaption></figure>';
    });
    if (t.konsep) h += seksi('Konsep', (gambar[0] || '') + '<div class="prose">' + fmt(t.konsep) + '</div>' + gambar.slice(1).join(''));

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
    const term = ajakTerminal(t);
    if (term) h += seksi('Praktik di Terminal', term);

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
      const beres = latihan[t.id] || [];
      h += seksi('Latihan', '<p class="drill-info">Klik nomornya kalau sudah dikerjakan. <span id="majuLatihan" role="status">' +
        teksLatihan(beres.length, t.latihan.length) + '</span>' +
        (t.kunci ? ' Coba kerjakan dulu, baru buka petunjuk atau kunci jawabannya.' : '') + '</p>' +
        dataContoh(t) +
        '<ol class="drill">' +
        t.latihan.map(function (l, n) {
          return '<li><button type="button" class="drill-no" data-latihan="' + n + '" aria-pressed="' + (beres.indexOf(n) !== -1) +
            '" aria-label="Latihan ' + (n + 1) + ' selesai"><span>' + (n + 1) + '</span></button><div class="prose">' + fmt(l) + '</div>' +
            bantuan(t, n) + '</li>';
        }).join('') + '</ol>');
    }

    /* kaki halaman: penanda dibaca + navigasi */
    const urut = urutanTopik(tempat.jurusan);
    const i = urut.findIndex(function (x) { return x.id === t.id; });
    const sblm = i > 0 ? urut[i - 1] : null;
    const stlh = i < urut.length - 1 ? urut[i + 1] : null;
    const sudah = dibaca.indexOf(t.id) !== -1;

    const isiSeksi = h;
    const tersimpan = simpanan.indexOf(t.id) !== -1;
    const butirIsi = '<ol>' + daftarSeksi.map(function (j, n) {
      return '<li><button type="button" data-tuju="bagian-' + (n + 1) + '">' + j.split(' — ')[0] + '</button></li>';
    }).join('') + '</ol>';

    const kepala = '<header class="topic-head">' +
      remah([[namaTempat(tempat), '#/s/' + tempat.kelompok.slug], [kat.nama, '#/m/' + kat.id]]) +
      '<h1>' + esc(t.judul) + '</h1>' +
      (t.ringkas ? '<p class="ringkas">' + esc(t.ringkas) + '</p>' : '') +
      '<div class="kepala-bawah"><p class="meta">Topik ' + (seKat.indexOf(t) + 1) + ' dari ' + seKat.length +
        ' <span aria-hidden="true">·</span> sekitar ' + lamaBaca(isiSeksi) + ' menit baca</p>' +
      '<div class="alat">' +
        '<button type="button" data-simpan="' + esc(t.id) + '" aria-pressed="' + tersimpan + '">' + ikon('simpan') +
          '<span>' + (tersimpan ? 'Tersimpan' : 'Simpan') + '</span></button>' +
        '<button type="button" data-tautan>' + ikon('tautan') + '<span>Salin tautan</span></button>' +
        '<button type="button" data-lipat>' + ikon('lipat') + '<span>' + (Object.keys(lipatan[location.hash] || {}).length === daftarSeksi.length ? 'Buka' : 'Lipat') + ' semua</span></button>' +
        '<div class="alat-ukuran" role="group" aria-label="Ukuran teks">' +
          '<button type="button" data-ukuran="-1" aria-label="Perkecil teks">A−</button>' +
          '<button type="button" data-ukuran="1" aria-label="Perbesar teks">A+</button></div></div></div>' +
      (Visual.untukTopik(t.id) ? '<p><a class="btn" href="' + Visual.untukTopik(t.id) + '">Lihat animasi langkahnya</a></p>' : '') +
      '<details class="isi-ringkas"><summary>Di halaman ini</summary>' + butirIsi + '</details></header>';

    const kaki = '<footer class="topic-foot">' +
      '<div class="selesai"><p><strong>Sudah selesai membaca?</strong> Tandai topiknya, lalu uji ingatanmu.</p><div class="kuis-aksi">' +
      '<button class="btn read-btn' + (sudah ? ' on' : ' btn-utama') + '" type="button" data-baca="' + esc(t.id) + '" aria-pressed="' + sudah + '">' +
        '<span class="box" aria-hidden="true">' + (sudah ? '✓' : '') + '</span>' +
        '<span>' + (sudah ? 'Sudah dibaca' : 'Tandai sudah dibaca') + '</span></button>' +
      '<a class="btn" href="#/kuis/t/' + esc(t.id) + '">Kuis topik ini</a></div></div>' +
      (t.tag && t.tag.length
        ? '<div class="tags"><span>Tag:</span>' + t.tag.map(function (x) { return '<span class="tag">' + esc(x) + '</span>'; }).join('') + '</div>'
        : '') +
      '<nav class="pager" aria-label="Topik sebelum dan sesudahnya">' +
        (sblm ? '<a href="#/t/' + esc(sblm.id) + '"><span>← Sebelumnya</span>' + esc(sblm.judul) + asalLain(sblm) + '</a>' : '') +
        (stlh ? '<a class="lanjut" href="#/t/' + esc(stlh.id) + '"><span>Berikutnya →</span>' + esc(stlh.judul) + asalLain(stlh) + '</a>' : '') +
      '</nav></footer>';

    return '<div class="artikel"><article>' + kepala + isiSeksi + kaki + '</article>' +
      '<aside class="rel" aria-label="Daftar isi halaman"><div class="rel-judul">Di halaman ini</div><div class="rel-isi"><span class="rel-tanda" aria-hidden="true"></span>' + butirIsi + '</div>' + '</aside></div>';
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

  function kartuKategori(k, tag) {
    const m = kemajuan(k);
    return '<a class="card" href="#/m/' + esc(k.id) + '">' + ubin(k) + '<' + tag + '>' + esc(k.nama) + '</' + tag + '>' +
      '<p>' + esc(k.ket) + '</p><div class="card-meta"><span>' + m.semua.length + ' topik</span>' +
      (m.sudah ? '<span>' + m.sudah + ' dibaca</span>' + batang(m) : '') + '</div></a>';
  }
  function kartuKelompok(g, tag) {
    return '<div class="cards ' + g.warna + '">' + g.isi.map(function (k) { return kartuKategori(k, tag); }).join('') + '</div>';
  }

  /** Deret pilihan semester. Di beranda berupa tombol, di halaman semester berupa tautan. */
  function tabKelompok(kini, tautan) {
    return '<div class="pilih-sem"' + (tautan ? '' : ' role="group"') + ' aria-label="Pilih semester">' + Jurusan.kelompok().map(function (g) {
      return tautan ? '<a href="#/s/' + g.slug + '"' + (g === kini ? ' aria-current="page"' : '') + '>' + esc(g.pendek) + '</a>'
        : '<button type="button" data-semester="' + g.slug + '" aria-pressed="' + (g === kini) + '">' + esc(g.pendek) + '</button>';
    }).join('') + '</div>';
  }

  // [alamat, ikon, nama, keterangan]. Empat yang pertama tampil sebagai kartu di beranda.
  const ALAT = [
    ['coba', 'kode', 'Coba kode', 'Jalankan 15 bahasa di halaman ini'],
    ['terminal', 'terminal', 'Terminal', 'Latihan perintah Linux, Git, dan lainnya'],
    ['kuis', 'kuis', 'Kuis', 'Soal yang lupa muncul lagi'],
    ['peta', 'peta', 'Peta belajar', 'Yang perlu dipelajari lebih dulu'],
    ['visual', 'animasi', 'Animasi', 'Cara kerja algoritma, langkah demi langkah'],
    ['glosarium', 'glosarium', 'Glosarium', 'Arti istilah dalam satu kalimat'],
    ['kemajuan', 'kemajuan', 'Kemajuan', 'Simpan dan pindahkan catatan belajarmu'],
    ['luring', 'luring', 'Tanpa internet', 'Simpan materi dan pasang di HP']
  ];

  /** Kartu besar di beranda: topik terakhir, atau topik berikutnya kalau yang terakhir sudah dibaca. */
  function kartuLanjut() {
    const akhir = TOPICS.find(function (t) { return t.id === ambil(KEY.terakhir, ''); });
    const urut = urutanTopik(akhir && Jurusan.tempat(akhir.kategori).jurusan);
    const terakhir = urut.indexOf(akhir);
    let t = urut[Math.max(0, terakhir)];
    let label = terakhir === -1 ? 'Mulai dari sini' : 'Lanjutkan belajar';
    if (terakhir !== -1 && sudahDibaca(t.id)) {
      const berikut = urut.slice(terakhir).concat(urut).find(function (x) { return !sudahDibaca(x.id); });
      if (berikut) { t = berikut; label = 'Berikutnya untukmu'; }
    }
    const tempat = Jurusan.tempat(t.kategori);
    const k = tempat.kat;
    const m = kemajuan(k);
    return '<section class="lanjut-kartu ' + tempat.kelompok.warna + '" aria-label="' + label + '"><div class="lanjut-atas">' + ubin(k) +
      '<p>' + label + '<small>' + esc(k.nama) + '</small></p></div><h2>' + esc(t.judul) + '</h2>' + batang(m) +
      '<p class="lanjut-maju">' + m.sudah + ' dari ' + m.semua.length + ' topik sudah dibaca</p>' +
      '<a class="btn btn-utama" href="#/t/' + esc(t.id) + '">' + (terakhir === -1 ? 'Mulai belajar' : 'Buka topik') + ikon('kanan') + '</a></section>';
  }

  function isiSemester(g) {
    return kartuKelompok(g, 'h3') + '<p class="sem-kaki"><a href="#/s/' + g.slug + '">Buka halaman ' + esc(g.nama) + '</a>' +
      '<a href="#/kuis/s/' + g.slug + '">Kuis ' + esc(g.pendek) + '</a></p>';
  }

  function halamanBeranda() {
    const perluUlang = Kuis.jatuhTempo();
    const g = kelompokAwal();
    const topikSimpanan = simpanan.map(function (id) {
      return TOPICS.find(function (t) { return t.id === id; });
    }).filter(Boolean);

    return '<section class="hero"><div class="lebar hero-isi"><div>' +
      '<h1>Mau belajar apa hari ini?</h1>' +
      '<p class="hero-sub">' + TOPICS.length + ' topik Informatika dan Teknik Komputer dengan bahasa mudah, contoh kode, dan latihan.</p>' +
      '<div class="hero-aksi">' +
        (perluUlang ? '<a class="btn" href="#/kuis/ulang">' + ikon('ulang') + 'Ulang ' + perluUlang + ' soal kuis</a>' : '') +
        '<button type="button" class="btn" data-acak>' + ikon('acak') + 'Buka topik acak</button>' +
      '</div></div>' + kartuLanjut() + '</div></section>' +
      '<div class="lebar">' + Kemajuan.pengingat() +
      '<section><div class="judul-baris"><h2 class="judul-bagian">Mata kuliah</h2>' + sakelarJurusan() + '</div>' + tabKelompok(g) + '<div id="isiSemester">' + isiSemester(g) + '</div></section>' +
      (topikSimpanan.length
        ? '<section><h2 class="judul-bagian">Tersimpan</h2><ul class="simpanan">' + topikSimpanan.map(butirHasil).join('') + '</ul></section>' : '') +
      '<section><h2 class="judul-bagian">Alat belajar</h2><ul class="alat-belajar">' + ALAT.slice(0, 4).map(function (a) {
        return '<li><a href="#/' + a[0] + '">' + ikon(a[1]) + '<span><strong>' + a[2] + '</strong>' + a[3] + '</span></a></li>';
      }).join('') + '</ul><p class="alat-lain">Ada juga ' + ALAT.slice(4).map(function (a, i, x) {
        return (i ? i === x.length - 1 ? ', dan ' : ', ' : '') + '<a href="#/' + a[0] + '">' + a[2] + '</a>';
      }).join('') + '.</p></section></div>';
  }

  /* ---------- Halaman: satu semester / kelompok ---------- */
  function halamanKelompok(g) {
    return '<div class="lebar"><header class="topic-head">' + remah([[g.nama]]) +
      '<div class="judul-baris"><h1>' + esc(g.nama) + '</h1>' + sakelarJurusan() + '</div>' +
      '<p class="ringkas">' + (g.isi.length > 1 ? g.isi.length + ' mata kuliah, ' : '') + topikKelompok(g).length + ' topik. ' +
      '<a href="#/kuis/s/' + g.slug + '">Kuis ' + esc(g.nama) + '</a></p></header>' + tabKelompok(g, true) +
      kartuKelompok(g, 'h2') + '</div>';
  }

  /* ---------- Halaman: satu mata kuliah ---------- */
  function halamanMk(k) {
    const m = kemajuan(k);
    const tempat = Jurusan.tempat(k.id);
    const juga = Jurusan.kembaran(tempat);
    const lanjut = m.semua.find(function (t) { return !sudahDibaca(t.id); }) || m.semua[0];
    const ajakan = !m.sudah ? 'Mulai belajar' : m.sudah < m.semua.length ? 'Lanjutkan belajar' : 'Ulangi dari awal';
    return '<div class="wrap"><header class="topic-head">' + remah([[namaTempat(tempat), '#/s/' + tempat.kelompok.slug], [k.nama]]) +
      '<div class="mk-kepala ' + tempat.kelompok.warna + '">' + ubin(k) + '<div><h1>' + esc(k.nama) + '</h1><p class="ringkas">' + esc(k.ket) + '</p>' +
      (juga ? '<p class="meta">Di ' + esc(juga.nama) + ': ' + (juga.kat.nama !== k.nama ? esc(juga.kat.nama) + ', ' : '') + esc(juga.kelompok.nama) + '</p>' : '') + '</div></div>' +
      '<div class="mk-aksi"><a class="btn btn-utama" href="#/t/' + esc(lanjut.id) + '">' + ajakan + '</a>' +
      '<a class="btn" href="#/kuis/m/' + esc(k.id) + '">Kuis</a>' +
      '<div class="mk-maju"><span>' + m.sudah + ' dari ' + m.semua.length + ' topik sudah dibaca</span>' + batang(m) + '</div></div></header>' +
      '<h2 class="judul-bagian">Daftar topik</h2><ol class="topik">' + m.semua.map(function (t, i) {
        const sudah = sudahDibaca(t.id);
        return '<li><a href="#/t/' + esc(t.id) + '"' + (sudah ? ' class="sudah"' : '') + '><span class="topik-no" aria-hidden="true">' + (sudah ? '✓' : i + 1) + '</span>' +
          '<span class="label">' + esc(t.judul) + '</span>' + (sudah ? '<span class="sr">sudah dibaca</span>' : '') + '</a></li>';
      }).join('') + '</ol>' + Peta.bagianMk(k.id) + '</div>';
  }

  /* ---------- Halaman: glosarium ---------- */
  function butirGlosarium(cari) {
    const daftar = GLOSARIUM
      .filter(function (g) {
        return !cari || (g.istilah + ' ' + g.definisi + ' ' + (g.contoh || '')).toLowerCase().indexOf(cari) !== -1;
      })
      .slice()
      .sort(function (a, b) { return a.istilah.localeCompare(b.istilah, 'id'); });

    if (!daftar.length) return '<p class="ringkas">Belum ada istilah "' + esc(cari) + '". Coba kata lain, atau cari di kotak pencarian atas.</p>';
    let huruf = '';
    return daftar.map(function (g) {
      const h = g.istilah.charAt(0).toUpperCase();
      const baru = h !== huruf ? ' id="huruf-' + h + '"' : '';
      huruf = h;
      return '<div class="gloss-item"' + baru + '>' +
        '<div class="gloss-term"><h2>' + esc(g.istilah) + '</h2>' +
        (g.jenis ? '<span class="kind">' + esc(g.jenis) + '</span>' : '') + '</div>' +
        '<div class="gloss-def prose">' + fmt(g.definisi) + '</div>' +
        (g.contoh ? '<div class="gloss-ex prose"><b>Contoh:</b> ' + fmt(g.contoh) + '</div>' : '') +
        '</div>';
    }).join('');
  }

  function halamanGlosarium() {
    const huruf = GLOSARIUM.map(function (g) { return g.istilah.charAt(0).toUpperCase(); })
      .filter(function (h, i, x) { return x.indexOf(h) === i; }).sort();
    return '<div class="wrap"><header class="topic-head">' + remah([['Glosarium']]) +
      '<h1>Glosarium</h1>' +
      '<p class="ringkas">' + GLOSARIUM.length + ' istilah dan singkatan yang sering muncul, masing-masing dengan contoh.</p>' +
      '<input class="saring" id="saring" type="search" placeholder="Saring istilah…" aria-label="Saring istilah" autocomplete="off">' +
      '<div class="abjad" role="group" aria-label="Lompat ke huruf">' + huruf.map(function (h) {
        return '<button type="button" data-tuju="huruf-' + h + '">' + h + '</button>';
      }).join('') + '</div></header><div class="gloss" id="gloss">' + butirGlosarium('') + '</div></div>';
  }

  /* ---------- Router ---------- */
  /** Tampilkan judulnya dulu, lalu gambar ulang setelah isinya tiba. */
  function tungguIsi(judul, janji, hash) {
    const kepala = '<div class="wrap"><header class="topic-head"><h1>' + esc(judul) + '</h1>';
    elMain.innerHTML = kepala + '<p class="ringkas" role="status">Memuat materi…</p></header>' +
      '<div class="rangka" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div>';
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

  /** Halaman yang skripnya baru dimuat saat dibuka: Coba kode dan Terminal. */
  const terpasang = {};
  function halamanModul(nama, judul, h) {
    const M = nama === 'coba' ? (typeof Coba === 'undefined' ? null : Coba) : typeof Terminal === 'undefined' ? null : Terminal;
    if (!M) { tungguIsi(judul, Muat.modul(nama), h); return judul; }
    if (!terpasang[nama]) {
      terpasang[nama] = true;
      M.pasang({
        main: elMain, simpan: simpan, ambil: ambil, remah: remah, pesan: pesan, bolehGerak: bolehGerak,
        salin: function (teks) { salin(teks, null); },
        topik: function (id) { return TOPICS.find(function (t) { return t.id === id; }); },
        topikKategori: topikKategori,
        bahasaTopik: function (t) { return t.belum ? t.bahasaKode || [] : Object.keys(t.kode || {}); }
      });
    }
    const x = M.halaman(h);
    if (x && x.muat) { tungguIsi(x.muat.judul, Muat.topik(x.muat.id), h); return x.muat.judul; }
    const hilang = nama === 'coba' ? 'Kode tidak ditemukan' : 'Pelajaran tidak ditemukan';
    elMain.innerHTML = x ? x.html : tidakAda(hilang);
    if (x) M.siap();
    return x ? x.judul : hilang;
  }

  /** `tetap === true`: menggambar ulang di tempat, jadi menu yang terbuka tidak ditutup. */
  function render(tetap) {
    tetap = tetap === true;                        // hashchange mengirim event ke sini
    let judulTab = '';
    const h = location.hash || '#/';
    Visual.berhenti();
    if (typeof Coba !== 'undefined') Coba.tinggalkan();
    if (typeof Terminal !== 'undefined') Terminal.tinggalkan();
    if (typeof Mesin !== 'undefined') Mesin.henti();
    // Alamat semester sekaligus memilih jurusannya.
    const sem = /^#\/(?:kuis\/)?s\/(.+)/.exec(h);
    const tujuanSem = sem && Jurusan.dariSlug(sem[1]);
    if (tujuanSem) {
      if (tujuanSem.jurusan !== Jurusan.kini().id) Jurusan.pilih(tujuanSem.jurusan);
      simpan(KEY.semester, sem[1]);
    }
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
      const g = tujuanSem && tujuanSem.kelompok;
      judulTab = g ? g.nama + ' ' + Jurusan.kini().nama : 'Halaman tidak ditemukan';
      elMain.innerHTML = g ? halamanKelompok(g) : tidakAda(judulTab);
    } else if (h === '#/kuis' || h.indexOf('#/kuis/') === 0) {
      const q = Kuis.halaman(h);
      judulTab = q ? q.judul : 'Kuis tidak ditemukan';
      if (!Kuis.lanjutkan(h)) elMain.innerHTML = q ? q.html : tidakAda(judulTab);
    } else if (h === '#/peta' || h.indexOf('#/peta/') === 0) {
      const p = Peta.halaman(h);
      judulTab = p ? p.judul : 'Mata kuliah tidak ditemukan';
      elMain.innerHTML = p ? p.html : tidakAda(judulTab);
      Peta.gambar();
    } else if (h === '#/visual' || h.indexOf('#/visual/') === 0) {
      const v = Visual.halaman(h);
      judulTab = v ? v.judul : 'Animasi tidak ditemukan';
      elMain.innerHTML = v ? v.html : tidakAda(judulTab);
      Visual.mulai();
    } else if (h === '#/glosarium') {
      judulTab = 'Glosarium';
      if (!GLOSARIUM.length) tungguIsi(judulTab, Muat.glosarium(), h);
      else elMain.innerHTML = halamanGlosarium();
    } else if (h === '#/coba' || h.indexOf('#/coba/') === 0) {
      judulTab = halamanModul('coba', 'Coba kode', h);
    } else if (h === '#/terminal' || h.indexOf('#/terminal/') === 0) {
      judulTab = halamanModul('terminal', 'Terminal', h);
    } else if (h === '#/kemajuan') {
      judulTab = 'Kemajuan belajar';
      elMain.innerHTML = Kemajuan.halaman();
    } else if (h === '#/luring') {
      judulTab = 'Buka tanpa internet';
      elMain.innerHTML = Luring.halaman();
      Luring.perbarui();
    } else if (h.indexOf('#/') === 0 && h !== '#/') {
      judulTab = 'Halaman tidak ditemukan';
      elMain.innerHTML = tidakAda(judulTab);
    } else {
      elMain.innerHTML = halamanBeranda();
    }
    document.title = (judulTab ? judulTab + ' · ' : '') + 'Akar Komputer';
    // Halaman mata kuliah sudah berisi daftar topiknya sendiri, jadi sidebar cukup di halaman topik.
    document.body.classList.toggle('ada-samping', !!topikAktif());
    renderMenu();
    renderNav();
    sorotAktif();
    Jalankan.hentikan();
    // Lewat tombol Kembali: pulang ke posisi baca terakhir. Lewat tautan: dari atas.
    // Selama isinya masih dimuat, tandanya disimpan untuk gambar ulang berikutnya.
    const menunggu = !!elMain.querySelector('.rangka');
    window.scrollTo({ top: dariTautan ? 0 : posisi[h] || 0, behavior: 'instant' });
    hashKini = h;
    if (!menunggu) { dariTautan = false; if (!tetap) animasiMasuk(); }
    if (!tetap) { tutupNav(); tutupHasil(); tutupPanel(); }
    document.body.classList.remove('sembunyi-atas');
    saatGulir();
  }

  /* ---------- Gerakan ---------- */
  let dariTautan = false;
  let hashKini = '';
  const posisi = {};                               // hash -> jarak gulir terakhir
  let pengamat = null;

  function animasiMasuk() {
    if (pengamat) pengamat.disconnect();
    if (!bolehGerak() || !elMain.animate) return;
    elMain.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
      { duration: 260, easing: 'ease-out' });
    if (!window.IntersectionObserver) return;
    // Kartu di bawah layar muncul bergantian saat digulir sampai ke sana.
    pengamat = new IntersectionObserver(function (daftar) {
      daftar.filter(function (x) { return x.isIntersecting; }).forEach(function (x, i) {
        pengamat.unobserve(x.target);
        x.target.animate([{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }],
          { duration: 380, delay: i * 45, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'backwards' });
        const batang = x.target.querySelector('.bar span');
        if (batang) batang.animate([{ width: 0 }, { width: batang.style.width }], { duration: 700, delay: i * 45 + 150, easing: 'ease-out', fill: 'backwards' });
      });
    }, { rootMargin: '0px 0px -30px' });
    elMain.querySelectorAll('.card, .simpanan li, .mk-maju, .lanjut-kartu').forEach(function (x) { pengamat.observe(x); });
  }

  /** Semua yang mengikuti guliran: garis kemajuan, tombol ke atas, bilah atas, daftar isi. */
  let gulirLama = 0;
  function saatGulir() {
    const y = window.scrollY;
    const jarak = document.documentElement.scrollHeight - window.innerHeight;
    posisi[hashKini] = y;
    $('#garis').style.transform = 'scaleX(' + (elMain.querySelector('.artikel') && jarak > 0 ? Math.min(1, y / jarak) : 0) + ')';
    $('#keAtas').classList.toggle('tampil', y > 700);
    // Di HP bilah pencarian menyingkir saat membaca ke bawah, dan kembali saat digulir naik.
    if (Math.abs(y - gulirLama) > 8) {
      document.body.classList.toggle('sembunyi-atas', y > gulirLama && y > 200 && $('#hasil').hidden && document.activeElement !== elCari);
      gulirLama = y;
    }
    tandaiSeksi();
  }

  /* ---------- Ukuran teks ---------- */
  const UKURAN = [0.9, 1, 1.12, 1.25];
  function pasangUkuran() {
    document.documentElement.style.setProperty('--zum', UKURAN[ambil(KEY.ukuran, 1)] || 1);
  }
  function ubahUkuran(arah) {
    const lama = ambil(KEY.ukuran, 1);
    const baru = Math.max(0, Math.min(UKURAN.length - 1, lama + arah));
    if (baru === lama) { pesan(arah > 0 ? 'Teks sudah paling besar' : 'Teks sudah paling kecil'); return; }
    simpan(KEY.ukuran, baru);
    pasangUkuran();
    pesan('Ukuran teks ' + Math.round(UKURAN[baru] * 100) + '%');
  }

  /* ---------- Menjalankan & mengubah contoh kode ---------- */
  function jalankanKode(tombol) {
    const blok = tombol.closest('.code-block');
    const kotak = blok.querySelector('.jalan');
    const t = topikAktif();
    if (!t) return;
    const kode = blok.querySelector('pre.code').textContent;
    kotak.hidden = false;
    kotak.innerHTML = '<div class="jalan-kepala"><span role="status"></span><button type="button" class="copy-btn" data-tutup-hasil>Tutup</button></div>';
    const status = kotak.querySelector('[role=status]');

    if (tombol.dataset.jalan === 'lihat') {
      kotak.insertAdjacentHTML('beforeend', '<iframe sandbox="allow-scripts" title="Hasil contoh kode"></iframe>');
      status.textContent = 'Hasil di peramban';
      kotak.querySelector('iframe').srcdoc = Jalankan.dokumen(t.kode);
      kotak.scrollIntoView({ block: 'nearest' });
      return;
    }
    kotak.insertAdjacentHTML('beforeend', '<pre class="out" tabindex="0" aria-label="Keluaran"></pre>');
    const pre = kotak.querySelector('pre');
    const tutup = kotak.querySelector('[data-tutup-hasil]');
    let gagal = false;
    const tambah = function (s, kelas) {
      if (!kelas) { pre.append(s); return; }
      const b = document.createElement('span');
      b.className = kelas;
      b.textContent = s;
      pre.append(b);
    };
    const usai = function (teks) { tombol.disabled = false; tutup.textContent = 'Tutup'; status.textContent = teks; };
    status.textContent = 'Menyiapkan…';
    tombol.disabled = true;
    tutup.textContent = 'Hentikan';
    Muat.modul('mesin').then(function () {
      return Mesin.jalan({ bahasa: tombol.dataset.kodeBahasa, kode: kode, masukan: '' }, {
        status: function (s) { status.textContent = s; },
        teks: tambah,
        galat: function (s) { gagal = true; tambah(s + '\n', 'jalan-galat'); },
        catatan: function (s) { tambah('\n' + s + '\n', 'coba-redup'); },
        berhenti: function () { usai('Dihentikan'); }
      });
    }).then(function () { usai(gagal ? 'Berhenti karena galat' : pre.textContent ? 'Selesai' : 'Selesai, tanpa keluaran'); }, function (e) {
      if (e.name === 'AbortError') return;
      tambah(e.message, 'jalan-galat');
      usai('Belum bisa dijalankan');
    });
    kotak.scrollIntoView({ block: 'nearest' });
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
    const tanda = elMain.querySelector('.rel-tanda');
    tanda.style.height = tombol[kini].offsetHeight + 'px';
    tanda.style.transform = 'translateY(' + tombol[kini].offsetTop + 'px)';
    // Daftar isi yang panjang ikut bergulir sendiri, tanpa menggeser halamannya.
    const rel = elMain.querySelector('.rel');
    const bawah = tombol[kini].offsetTop + tombol[kini].offsetHeight + 60;
    if (bawah > rel.scrollTop + rel.clientHeight || tombol[kini].offsetTop < rel.scrollTop) rel.scrollTop = bawah - rel.clientHeight / 2;
  }

  /* ---------- Tema ---------- */
  function pasangTema(t) {
    document.documentElement.setAttribute('data-theme', t);
    simpan(KEY.tema, t);
  }

  /* ---------- Sidebar mobile ---------- */
  function bukaNav() {
    tutupPanel();
    document.body.classList.add('nav-open');
    $('#overlay').hidden = false;
    $('#btnLaci').setAttribute('aria-expanded', 'true');
    sorotAktif();
    $('[data-tutup-laci]').focus({ preventScroll: true });
  }
  function tutupNav(kembali) {
    if (!document.body.classList.contains('nav-open')) return;
    document.body.classList.remove('nav-open');
    $('#overlay').hidden = true;
    $('#btnLaci').setAttribute('aria-expanded', 'false');
    if (kembali) $('#btnLaci').focus();
  }

  /* ---------- Salin kode ---------- */
  function salin(teks, tombol) {
    function sukses() {
      if (!tombol) { pesan('Tersalin'); return; }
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

    // Tanda dari tab lain ikut dibaca. Tanpa ini, tab yang lebih lama terbuka menimpanya.
    window.addEventListener('storage', function (e) {
      if (e.key && [KEY.dibaca, KEY.simpanan, KEY.latihan].indexOf(e.key) === -1) return;
      muatTanda();
      renderNav();
    });

    $('#btnTheme').addEventListener('click', function () {
      const ganti = function () {
        pasangTema(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
      };
      if (!document.startViewTransition || !bolehGerak()) { ganti(); return; }
      // Tema baru membuka seperti lingkaran dari tombolnya.
      const r = this.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const jauh = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      document.startViewTransition(ganti).ready.then(function () {
        document.documentElement.animate(
          { clipPath: ['circle(0 at ' + x + 'px ' + y + 'px)', 'circle(' + jauh + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 420, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' });
      }).catch(function () { /* transisi dibatalkan; temanya tetap terganti */ });
    });

    /* tautan di dalam situs dibuka dari atas; tombol Kembali tidak lewat sini */
    document.addEventListener('click', function (e) {
      const a = e.target.closest('a[href^="#/"]');
      if (a && a.getAttribute('href') !== location.hash && !e.ctrlKey && !e.metaKey && !e.shiftKey) dariTautan = true;
    }, true);

    $('#keAtas').addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: scrollY > innerHeight * 3 ? 'instant' : 'auto' });
      elMain.focus({ preventScroll: true });
    });

    /* tautan "Lompat ke konten": # dipakai alamat halaman, jadi fokusnya dipindah sendiri */
    $('.skip-link').addEventListener('click', function (e) {
      e.preventDefault();
      elMain.focus();
    });

    /* panel Materi dan Lainnya, serta laci materi di HP */
    document.addEventListener('click', function (e) {
      const jur = e.target.closest('[data-jurusan]');
      if (jur) { gantiJurusan(jur); return; }
      const tombol = e.target.closest('[data-panel]');
      if (tombol) { tombol.getAttribute('aria-expanded') === 'true' ? tutupPanel() : bukaPanel(tombol); return; }
      if (e.target.closest('#btnLaci')) { bukaNav(); return; }
      if (e.target.closest('[data-tutup-laci]')) { tutupNav(true); return; }
      if (e.target.id === 'overlay') { tutupNav(true); tutupPanel(); return; }
      // Tautan ke halaman yang sudah terbuka tidak memicu hashchange.
      if (e.target.closest('.panel a') || !e.target.closest('.panel')) tutupPanel();
      if (e.target.closest('.sidebar a')) tutupNav();
    });
    const menu = $('#menu');
    menu.addEventListener('mouseover', function (e) {
      const a = e.target.closest('.panel-kiri a');
      clearTimeout(jamPanel);                      // jeda pendek supaya gerakan miring ke daftar kanan tidak mengganti isinya
      if (a) jamPanel = setTimeout(function () { if (a.isConnected) pilihKelompokPanel(a); }, 90);
    });
    menu.addEventListener('focusin', function (e) {
      const a = e.target.closest('.panel-kiri a');
      if (a) pilihKelompokPanel(a);
    });
    [menu, $('#bawah')].forEach(function (akar) {
      akar.addEventListener('focusout', function (e) {
        if (e.relatedTarget && !akar.contains(e.relatedTarget)) tutupPanel();
      });
      akar.addEventListener('keydown', function (e) {
        const p = akar.querySelector('.panel');
        if (!p || e.key.indexOf('Arrow') !== 0) return;
        const daftar = e.target.closest('.panel ul');
        const semua = Array.from((daftar || p).querySelectorAll('a')).filter(function (a) { return a.offsetParent; });
        const i = semua.indexOf(e.target);
        let tuju = null;
        if (e.key === 'ArrowDown') tuju = semua[Math.min(i + 1, semua.length - 1)];
        else if (e.key === 'ArrowUp') tuju = i > 0 ? semua[i - 1] : p.previousElementSibling;
        else if (e.key === 'ArrowRight' && e.target.closest('.panel-kiri')) tuju = p.querySelector('.panel-kanan a');
        else if (e.key === 'ArrowLeft' && e.target.closest('.panel-kanan')) tuju = p.querySelector('.panel-kiri .active');
        if (tuju) { e.preventDefault(); tuju.focus(); }
      });
    });
    window.addEventListener('resize', function () { if (document.querySelector('#menu .panel')) tutupPanel(); });

    /* saat dicetak, seksi yang dilipat ikut terbuka */
    window.addEventListener('beforeprint', function () {
      elMain.querySelectorAll('.sec:not([open])').forEach(function (d) { d.open = true; d.dataset.cetak = ''; });
    });
    window.addEventListener('afterprint', function () {
      elMain.querySelectorAll('.sec[data-cetak]').forEach(function (d) { d.open = false; delete d.dataset.cetak; });
    });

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
        tutupHasil(); tutupNav(true); tutupPanel(true);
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
    $('#hasil').addEventListener('click', function (e) {
      if (!e.target.closest('.hasil-saring')) return;
      e.stopPropagation();                         // tombolnya digambar ulang, jadi klik ini jangan dianggap di luar hasil
      hanyaJurusan = !hanyaJurusan;
      renderHasil();
      $('#hasil .hasil-saring').focus();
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
      requestAnimationFrame(function () { antre = false; saatGulir(); });
    }, { passive: true });

    elMain.addEventListener('input', function (e) {
      if (e.target.id !== 'saring') return;
      const cari = e.target.value.trim().toLowerCase();
      $('#gloss').innerHTML = butirGlosarium(cari);
      elMain.querySelector('.abjad').hidden = !!cari;
    });

    /* interaksi di dalam materi (delegasi, karena isinya sering dirender ulang) */
    elMain.addEventListener('click', function (e) {
      /* daftar isi: tidak memakai tautan #, karena # sudah dipakai alamat halaman */
      const tuju = e.target.closest('[data-tuju]');
      if (tuju) {
        const lipat = tuju.closest('.isi-ringkas');
        if (lipat) lipat.open = false;
        const sasaran = document.getElementById(tuju.dataset.tuju);
        if (sasaran.matches('.sec') && !sasaran.open) { sasaran.open = true; catatLipatan(); }
        // Jarak jauh langsung lompat: animasinya bisa lebih dari dua detik di halaman panjang.
        const jauh = Math.abs(sasaran.getBoundingClientRect().top) > innerHeight * 3;
        sasaran.scrollIntoView({ block: 'start', behavior: jauh ? 'instant' : 'auto' });
        return;
      }

      /* melipat seksi: klik terjadi sebelum isinya terbuka atau tertutup */
      if (e.target.closest('.sec > summary')) { setTimeout(catatLipatan); return; }
      if (e.target.closest('[data-lipat]')) {
        const buka = !elMain.querySelector('.sec[open]');
        elMain.querySelectorAll('.sec').forEach(function (d) { d.open = buka; });
        catatLipatan();
        return;
      }

      const btnSem = e.target.closest('[data-semester]');
      if (btnSem) {
        const g = Jurusan.kelompok().find(function (x) { return x.slug === btnSem.dataset.semester; });
        simpan(KEY.semester, btnSem.dataset.semester);
        btnSem.parentNode.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b === btnSem); });
        const isi = $('#isiSemester');
        isi.innerHTML = isiSemester(g);
        if (bolehGerak() && isi.animate) isi.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 200, easing: 'ease-out' });
        return;
      }

      if (e.target.closest('[data-ulang]')) { render(); return; }

      /* salin kode */
      const btnSalin = e.target.closest('[data-salin]');
      if (btnSalin) {
        salin(btnSalin.closest('.code-block').querySelector('pre.code').textContent, btnSalin);
        return;
      }

      const btnJalan = e.target.closest('[data-jalan]');
      if (btnJalan) { jalankanKode(btnJalan); return; }
      if (e.target.closest('[data-tutup-hasil]')) {
        const kotak = e.target.closest('.jalan');
        const tombol = kotak.closest('.code-block').querySelector('[data-jalan]');
        if (typeof Mesin !== 'undefined') Mesin.henti();
        kotak.hidden = true;
        tombol.disabled = false;
        return;
      }

      /* bilah alat artikel */
      const btnSimpan = e.target.closest('[data-simpan]');
      if (btnSimpan) {
        const id = btnSimpan.dataset.simpan;
        const ada = simpanan.indexOf(id) !== -1;
        simpanan = ada ? simpanan.filter(function (x) { return x !== id; }) : [id].concat(simpanan);
        simpan(KEY.simpanan, simpanan);
        btnSimpan.setAttribute('aria-pressed', !ada);
        btnSimpan.querySelector('span').textContent = ada ? 'Simpan' : 'Tersimpan';
        pesan(ada ? 'Dihapus dari simpanan' : 'Tersimpan. Topik ini sekarang ada di beranda.');
        return;
      }
      const btnTautan = e.target.closest('[data-tautan]');
      if (btnTautan) { salin(location.href, btnTautan); return; }
      const btnUkuran = e.target.closest('[data-ukuran]');
      if (btnUkuran) { ubahUkuran(Number(btnUkuran.dataset.ukuran)); return; }

      /* latihan yang sudah dikerjakan */
      const btnLatih = e.target.closest('[data-latihan]');
      if (btnLatih) {
        const id = location.hash.slice(4);
        const n = Number(btnLatih.dataset.latihan);
        const jadi = (latihan[id] || []).indexOf(n) === -1;
        tandaiLatihan(id, n, jadi);
        btnLatih.setAttribute('aria-pressed', jadi);
        const semua = elMain.querySelectorAll('[data-latihan]').length;
        const kini = (latihan[id] || []).length;
        $('#majuLatihan').textContent = teksLatihan(kini, semua);
        if (jadi && kini === semua) pesan('Semua latihan di topik ini selesai. Mantap!');
        return;
      }

      if (e.target.closest('[data-acak]')) {
        const semua = urutanTopik();
        const calon = semua.filter(function (x) { return !sudahDibaca(x.id); });
        const dari = calon.length ? calon : semua;
        dariTautan = true;
        location.hash = '#/t/' + dari[Math.floor(Math.random() * dari.length)].id;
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
        Jalankan.hentikan();
        document.getElementById('areaKode').innerHTML = isiKode(t, bahasaPilihan);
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
        btnBaca.classList.toggle('btn-utama', !kini);
        btnBaca.setAttribute('aria-pressed', kini);
        btnBaca.querySelector('.box').textContent = kini ? '✓' : '';
        btnBaca.querySelector('span:last-child').textContent = kini ? 'Sudah dibaca' : 'Tandai sudah dibaca';
        renderNav();
        const k = kategoriAktif();
        if (kini && k) {
          const m = kemajuan(k);
          pesan(m.sudah === m.semua.length ? 'Semua topik ' + k.nama + ' sudah dibaca. Hebat!'
            : m.sudah + ' dari ' + m.semua.length + ' topik ' + k.nama + ' sudah dibaca');
        }
      }
    });
  }

  /* ---------- Mulai ---------- */
  function mulai() {
    const temaSistem = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    Jurusan.pasang({ simpan: simpan, ambil: ambil });
    pasangTema(ambil(KEY.tema, temaSistem));
    pasangUkuran();
    pasangEvent();
    Kuis.pasang({
      main: elMain, simpan: simpan, ambil: ambil, remah: remah, topikKategori: topikKategori,
      sudahDibaca: sudahDibaca, bolehGerak: bolehGerak, butirTopik: butirHasil,
      urutanTopik: urutanTopik, topikKelompok: topikKelompok, kelompokAwal: kelompokAwal, sakelarJurusan: sakelarJurusan, bekal: bekalLatihan, isiKunci: isiKunci,
      tandaiLatihan: function (id, n) { tandaiLatihan(id, n, true); }
    });
    Peta.pasang({
      main: elMain, remah: remah, bolehGerak: bolehGerak, sakelarJurusan: sakelarJurusan,
      awal: function () {
        const t = TOPICS.find(function (x) { return x.id === ambil(KEY.terakhir, ''); });
        return t && Jurusan.punya(t.kategori) ? t.kategori : '';
      },
      kat: Jurusan.kat,
      jurusan: function (id) {
        const j = JURUSAN.find(function (x) { return x.id === (id && !Jurusan.punya(id) ? Jurusan.tempat(id).jurusan : Jurusan.kini().id); });
        const urutan = {};
        Jurusan.kelompok(j.id).forEach(function (g, i) { g.isi.forEach(function (k) { urutan[k.id] = i; }); });
        return { id: j.id, tanpaPrasyarat: j.tanpaPrasyarat, kelompok: Jurusan.kelompok(j.id), urutan: urutan };
      },
      tamat: function (id) { const m = kemajuan({ id: id }); return m.semua.length > 0 && m.sudah === m.semua.length; }
    });
    Kemajuan.pasang({
      main: elMain, simpan: simpan, ambil: ambil, remah: remah, pesan: pesan, gambarUlang: render,
      topikKategori: topikKategori, sudahDibaca: sudahDibaca,
      data: function () {
        return { dibaca: dibaca, simpanan: simpanan, latihan: latihan, terminal: ambil(KEY.terminal, {}), kuis: ambil(Kuis.KUNCI, {}), terakhir: ambil(KEY.terakhir, '') };
      },
      terapkan: function (d) {
        simpan(KEY.dibaca, d.dibaca);
        simpan(KEY.simpanan, d.simpanan);
        simpan(KEY.latihan, d.latihan);
        simpan(KEY.terminal, d.terminal);
        simpan(Kuis.KUNCI, d.kuis);
        simpan(KEY.terakhir, d.terakhir);
        muatTanda();
      }
    });
    Luring.pasang({ main: elMain, simpan: simpan, ambil: ambil, remah: remah, pesan: pesan, ikon: ikon });
    Visual.pasang({ main: elMain, remah: remah, topik: function (id) { return TOPICS.find(function (t) { return t.id === id; }); } });
    renderKaki();
    renderBawah();
    render();
  }

  mulai();
})();
