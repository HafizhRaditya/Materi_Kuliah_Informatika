/* ============================================================
   luring.js — membuka situs tanpa internet dan memasangnya
   seperti aplikasi. Halamannya #/luring.

   Penyimpanannya diurus sw.js. Berkas ini mendaftarkan sw.js,
   mengisi raknya dengan semua materi kalau diminta, dan
   menampilkan keadaannya.
   ============================================================ */
const Luring = (function () {
  'use strict';
  const RAK = 'catatan-inti';                      // sama dengan di sw.js
  const KUNCI = 'asprak:luring';                   // true = semua materi dijaga tetap tersimpan
  const bisa = 'serviceWorker' in navigator && 'caches' in window && /^https?:$/.test(location.protocol);
  // Saat situs dikembangkan di komputer sendiri, sw.js menyembunyikan perubahan. Buka dengan ?luring untuk mengujinya.
  const lokal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && !/[?&]luring\b/.test(location.search);
  const alamat = DAFTAR.berkas.map(function (b) { return b.url; }).concat(DAFTAR.berkas.map(function (b) { return b.gambar; }).filter(Boolean), DAFTAR.glosarium, DAFTAR.indeks);
  let A = null;
  let tawaran = null;                              // tawaran pemasangan dari peramban
  let jalan = null;                                // penyimpanan yang sedang berlangsung
  let galat = '';

  function terpasang() { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; }

  /** Alamat materi yang belum tersimpan. */
  function kurang() {
    return caches.open(RAK).then(function (rak) {
      return Promise.all(alamat.map(function (u) { return rak.match(u).then(function (r) { return r ? '' : u; }); }));
    }).then(function (x) { return x.filter(Boolean); });
  }

  /** Unduh semua yang belum ada, empat sekaligus. */
  function simpanSemua() {
    if (jalan) return jalan;
    galat = '';
    A.simpan(KUNCI, true);
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () { /* tidak wajib */ });
    jalan = Promise.all([caches.open(RAK), kurang()]).then(function (x) {
      const rak = x[0], antre = x[1];
      // Sambungan yang putus sebentar jangan menghentikan semuanya: tiap berkas dicoba tiga kali.
      const ambil = function (u, sisa) {
        return rak.add(u).catch(function (e) {
          if (!sisa || (e && e.name === 'QuotaExceededError')) throw e;
          return new Promise(function (r) { setTimeout(r, 1500); }).then(function () { return ambil(u, sisa - 1); });
        });
      };
      let gagal = null;
      const pekerja = function () {
        const u = antre.shift();
        if (!u) return Promise.resolve();
        return ambil(u, 2).catch(function (e) { gagal = e; }).then(perbarui).then(pekerja);
      };
      return Promise.all([pekerja(), pekerja(), pekerja(), pekerja()]).then(function () { if (gagal) throw gagal; });
    }).catch(function (e) {
      galat = e && e.name === 'QuotaExceededError'
        ? 'Penyimpanan perangkat ini penuh. Kosongkan sedikit ruang, lalu coba lagi.'
        : 'Unduhannya terputus. Yang sudah tersimpan tetap ada; coba lagi saat sambungannya baik.';
    }).then(function () { jalan = null; return perbarui(); });
    perbarui();
    return jalan;
  }

  function hapus() {
    A.simpan(KUNCI, false);
    return caches.open(RAK).then(function (rak) { return Promise.all(alamat.map(function (u) { return rak.delete(u); })); })
      .then(function () { return caches.delete('catatan-mesin'); }).then(perbarui);
  }

  /** Isi ulang kotak keadaan, kalau halamannya sedang dibuka. */
  function perbarui() {
    const kotak = document.getElementById('luringKeadaan');
    if (!kotak) return Promise.resolve();
    return kurang().then(function (k) {
      const ada = alamat.length - k.length;
      const lengkap = !k.length;
      kotak.innerHTML = '<p>' + (lengkap ? A.ikon('cek') + ' Semua materi tersimpan di perangkat ini.'
        : jalan ? 'Menyimpan materi, ' + ada + ' dari ' + alamat.length + ' berkas…'
          : ada ? 'Baru ' + ada + ' dari ' + alamat.length + ' berkas materi yang tersimpan, yaitu yang pernah kamu buka.'
            : 'Belum ada materi yang tersimpan.') + '</p>' +
        (lengkap ? '' : '<div class="bar"><span style="width:' + ada / alamat.length * 100 + '%"></span></div>') +
        (galat ? '<p class="kemajuan-galat" role="alert">' + galat + '</p>' : '') +
        '<div class="kuis-aksi">' + (lengkap
          ? '<button type="button" class="btn" data-luring="hapus">Hapus simpanan</button>'
          : '<button type="button" class="btn btn-utama" data-luring="simpan"' + (jalan ? ' disabled' : '') + '>Simpan semua materi (sekitar ' + DAFTAR.ukuran + ' MB)</button>') + '</div>';
    });
  }

  function bagianPasang() {
    if (terpasang()) return '<p>Kamu sedang memakainya sebagai aplikasi.</p>';
    if (tawaran) return '<p>Aplikasinya punya ikon sendiri dan terbuka tanpa bilah alamat.</p><div class="kuis-aksi"><button type="button" class="btn btn-utama" data-luring="pasang">Pasang aplikasi</button></div>';
    return '<div class="prose">' + fmt('- **Android (Chrome):** buka menu titik tiga, lalu pilih **Tambahkan ke layar utama**.\n' +
      '- **iPhone (Safari):** ketuk tombol Bagikan, lalu pilih **Tambah ke Layar Utama**.\n' +
      '- **Laptop (Chrome atau Edge):** klik ikon pasang di ujung kanan bilah alamat.') + '</div>';
  }

  function halaman() {
    return '<div class="wrap"><header class="topic-head">' + A.remah([['Buka tanpa internet']]) + '<h1>Buka tanpa internet</h1>' +
      '<p class="ringkas">Simpan materinya sekali, lalu baca di mana saja walaupun tidak ada sinyal.</p></header>' +
      '<section class="kemajuan-bagian"><h2 class="judul-bagian">Materi di perangkat ini</h2><div id="luringKeadaan" role="status">' + (bisa
        ? '<p>Memeriksa…</p>'
        : '<p>' + (location.protocol === 'file:' ? 'Kamu membuka situs ini dari folder, jadi semuanya memang sudah ada di komputermu.' : 'Peramban ini belum bisa menyimpan situs. Coba Chrome, Edge, Firefox, atau Safari versi baru, dan jangan pakai mode penyamaran.') + '</p>') + '</div></section>' +
      '<section class="kemajuan-bagian"><h2 class="judul-bagian">Pasang seperti aplikasi</h2><div id="luringPasang">' + bagianPasang() + '</div></section>' +
      '<section class="kemajuan-bagian"><h2 class="judul-bagian">Yang tetap jalan tanpa internet</h2><div class="prose">' + fmt(
        '- Semua materi yang tersimpan, pencarian, kuis, peta, animasi, dan glosarium.\n' +
        '- Menjalankan HTML, CSS, dan JavaScript.\n' +
        '- Menjalankan Python, PHP, SQL, TypeScript, dan terminal, asalkan pernah dipakai sekali saat ada internet.\n\n' +
        'C, C++, C#, Java, Kotlin, Dart, Go, dan Rust tetap butuh internet, karena dijalankan di server.') + '</div></section></div>';
  }

  function klik(e) {
    const b = e.target.closest('[data-luring]');
    if (!b) return;
    if (b.dataset.luring === 'simpan') simpanSemua().then(function () { if (!galat) A.pesan('Semua materi tersimpan. Situs ini bisa dibuka tanpa internet.'); });
    else if (b.dataset.luring === 'hapus') hapus().then(function () { A.pesan('Simpanan dihapus. Kemajuan belajarmu tidak ikut terhapus.'); });
    else if (b.dataset.luring === 'pasang' && tawaran) { tawaran.prompt(); tawaran = null; }
  }

  function gambarPasang() {
    const el = document.getElementById('luringPasang');
    if (el) el.innerHTML = bagianPasang();
  }

  return {
    halaman: halaman, perbarui: function () { if (bisa) perbarui(); },
    pasang: function (alat) {
      A = alat;
      A.main.addEventListener('click', klik);
      if (!bisa) return;
      const m = document.createElement('link');
      m.rel = 'manifest'; m.href = 'manifest.webmanifest';
      document.head.appendChild(m);
      window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); tawaran = e; gambarPasang(); });
      window.addEventListener('appinstalled', function () { tawaran = null; gambarPasang(); simpanSemua(); });
      if (lokal) return;
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function () { return navigator.serviceWorker.ready; }).then(function () {
          // Setelah materinya diperbarui, unduh lagi yang berubah saja.
          const hemat = navigator.connection && navigator.connection.saveData;
          const mau = A.ambil(KUNCI, null);
          if (navigator.onLine && !hemat && (mau || (mau === null && terpasang()))) setTimeout(simpanSemua, 4000);
        }).catch(function () { /* situsnya tetap jalan, hanya tidak bisa dibuka tanpa internet */ });
      });
    }
  };
})();
