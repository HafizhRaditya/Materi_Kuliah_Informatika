/* ============================================================
   kemajuan.js — menyimpan, memindahkan, dan menggabungkan
   kemajuan belajar.

   Semua tanda (dibaca, tersimpan, latihan, jadwal kuis) hanya ada di
   localStorage satu peramban. Halaman #/kemajuan mengunduhnya sebagai
   satu berkas, dan menggabungkan berkas itu di perangkat lain.

   Isinya: { dibaca: [id], simpanan: [id], latihan: { id: [nomor] },
             terminal: { pelajaran: [langkah] },
             kuis: { kunci: [tingkat, hari ulang] }, terakhir: id }

   Bagian pertama (tanpa document) diuji oleh `node tools/uji-kemajuan.js`.
   ============================================================ */
const Kemajuan = (function () {
  'use strict';

  /* ---------- Logika (tanpa halaman) ---------- */
  const SITUS = 'catatan-kuliah-informatika';
  const VERSI = 1;
  const ID = /^[a-z0-9][\w-]*$/i;                  // huruf depannya dibatasi supaya "__proto__" tidak lolos
  const SOAL = /^[a-z0-9][\w-]*\/[isul][0-9a-z]+$/i;

  function objek(x) { return x && typeof x === 'object' && !Array.isArray(x) ? x : {}; }
  function unik(a) { return Array.from(new Set(a)); }
  function daftarId(a) { return unik((Array.isArray(a) ? a : []).filter(function (x) { return typeof x === 'string' && ID.test(x); })); }

  /** Buang semua yang bentuknya tidak dikenal. `banyakTingkat`: panjang Kuis.JEDA. */
  function rapikan(d, banyakTingkat) {
    d = objek(d);
    const kuis = {};
    const bernomor = function (asal) {
      const h = {};
      Object.keys(objek(asal)).forEach(function (id) {
        const n = asal[id];
        if (!ID.test(id) || !Array.isArray(n)) return;
        const sah = unik(n.filter(function (x) { return Number.isInteger(x) && x >= 0 && x < 100; }));
        if (sah.length) h[id] = sah;
      });
      return h;
    };
    Object.keys(objek(d.kuis)).forEach(function (k) {
      const v = d.kuis[k];
      if (SOAL.test(k) && Array.isArray(v) && Number.isInteger(v[0]) && v[0] >= 0 && v[0] < banyakTingkat &&
        Number.isInteger(v[1]) && v[1] > 0) kuis[k] = [v[0], v[1]];
    });
    return {
      dibaca: daftarId(d.dibaca), simpanan: daftarId(d.simpanan), latihan: bernomor(d.latihan), terminal: bernomor(d.terminal), kuis: kuis,
      terakhir: daftarId([d.terakhir])[0] || ''
    };
  }

  /** Isi berkas cadangan. `tanggal`: '2026-12-29'. */
  function tulis(data, tanggal) {
    return JSON.stringify({ situs: SITUS, versi: VERSI, dibuat: tanggal, data: data });
  }

  /** Isi berkas -> { dibuat, data }. Pesan galatnya untuk ditampilkan ke pembaca. */
  function baca(teks, banyakTingkat) {
    let b;
    try { b = objek(JSON.parse(String(teks).replace(/^\uFEFF/, ''))); } catch (e) { b = {}; }
    if (b.situs !== SITUS) throw new Error('Ini bukan berkas cadangan dari situs ini, atau isinya terpotong. Pilih berkas yang namanya diawali "kemajuan-belajar".');
    if (!(b.versi <= VERSI)) throw new Error('Cadangan ini dibuat oleh versi situs yang lebih baru. Muat ulang halaman ini, lalu coba lagi.');
    return { dibuat: /^\d{4}-\d\d-\d\d$/.test(b.dibuat) ? b.dibuat : '', data: rapikan(b.data, banyakTingkat) };
  }

  /** Gabungan dua kemajuan; tidak ada tanda yang hilang. Untuk soal kuis yang ada
      di keduanya, jawaban yang paling baru yang berlaku. */
  function gabung(sini, sana, jeda) {
    const latihan = {}, terminal = {}, kuis = {};
    [sini, sana].forEach(function (d) {
      Object.keys(d.latihan).forEach(function (id) { latihan[id] = unik((latihan[id] || []).concat(d.latihan[id])); });
      Object.keys(d.terminal).forEach(function (id) { terminal[id] = unik((terminal[id] || []).concat(d.terminal[id])); });
      Object.keys(d.kuis).forEach(function (k) {
        const a = kuis[k], b = d.kuis[k];
        const beda = a ? (b[1] - jeda[b[0]]) - (a[1] - jeda[a[0]]) : 1;    // selisih hari menjawabnya
        if (beda > 0 || (beda === 0 && b[1] < a[1])) kuis[k] = b;
      });
    });
    return {
      dibaca: unik(sini.dibaca.concat(sana.dibaca)), simpanan: unik(sini.simpanan.concat(sana.simpanan)),
      latihan: latihan, terminal: terminal, kuis: kuis, terakhir: sini.terakhir || sana.terakhir
    };
  }

  function hitung(d) {
    const jumlah = function (x) { return Object.keys(x).reduce(function (n, id) { return n + x[id].length; }, 0); };
    return {
      dibaca: d.dibaca.length, simpanan: d.simpanan.length, kuis: Object.keys(d.kuis).length,
      latihan: jumlah(d.latihan), terminal: jumlah(d.terminal)
    };
  }

  /* ---------- Halaman ---------- */
  const KUNCI = 'asprak:cadangan';                 // tanggal cadangan terakhir
  const LAMA = 14;                                 // hari sampai diingatkan lagi
  let A = null;                                    // alat dari app.js
  let calon = null;                                // cadangan yang sudah dipilih, menunggu persetujuan

  function hariIni() {
    const d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }
  function selisihHari(tanggal) { return Math.round((Date.parse(hariIni()) - Date.parse(tanggal)) / 864e5); }
  function namaTanggal(tanggal) {
    return new Date(tanggal + 'T12:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function kini() { return rapikan(A.data(), Kuis.JEDA.length); }

  function rincian(d) {
    const n = hitung(d);
    return n.dibaca + ' topik dibaca, ' + n.latihan + ' latihan selesai, ' + (n.terminal ? n.terminal + ' langkah terminal, ' : '') + n.kuis + ' soal kuis, dan ' + n.simpanan + ' topik tersimpan';
  }

  function bisaMenyimpan() {
    try {
      localStorage.setItem('asprak:uji', '1');
      localStorage.removeItem('asprak:uji');
      return true;
    } catch (e) { return false; }
  }

  function berkas() {
    // .txt, karena peramban di HP tidak mau membagikan .json.
    return new File([tulis(kini(), hariIni())], 'kemajuan-belajar-' + hariIni() + '.txt', { type: 'text/plain' });
  }
  function bisaBerbagi() {
    try { return !!navigator.canShare && navigator.canShare({ files: [berkas()] }); } catch (e) { return false; }
  }

  function halaman() {
    const n = hitung(kini());
    const angka = [[n.dibaca, 'dari ' + TOPICS.length + ' topik dibaca'], [n.latihan, 'latihan selesai'], [n.kuis, 'soal kuis terjadwal'], [n.simpanan, 'topik tersimpan']].concat(n.terminal ? [[n.terminal, 'langkah terminal selesai']] : []);
    const terakhir = A.ambil(KUNCI, '');
    const kosong = !n.dibaca && !n.latihan && !n.kuis && !n.simpanan && !n.terminal;
    return '<div class="wrap"><header class="topic-head">' + A.remah([['Kemajuan']]) + '<h1>Kemajuan belajar</h1>' +
      '<p class="ringkas">Semua tandamu hanya tersimpan di peramban ini. Simpan cadangannya supaya tidak hilang, atau supaya bisa dilanjutkan di perangkat lain.</p></header>' +
      (bisaMenyimpan() ? '' : '<p class="kemajuan-galat" role="alert">Peramban ini menolak menyimpan data, mungkin karena mode penyamaran. Kemajuanmu akan hilang saat halamannya ditutup.</p>') +
      '<ul class="angka">' + angka.map(function (x) { return '<li><strong>' + x[0] + '</strong> ' + x[1] + '</li>'; }).join('') + '</ul>' +

      '<section class="kemajuan-bagian"><h2 class="judul-bagian">Simpan cadangan</h2><p>' + (kosong
        ? 'Belum ada yang perlu disimpan. Tandai topik yang sudah kamu baca, atau kerjakan satu kuis dulu.'
        : terakhir ? 'Cadangan terakhir dibuat ' + namaTanggal(terakhir) + '.' : 'Kamu belum pernah membuat cadangan.') + '</p>' +
      (kosong ? '' : '<div class="kuis-aksi"><button type="button" class="btn btn-utama" data-kemajuan="unduh">Unduh cadangan</button>' +
        (bisaBerbagi() ? '<button type="button" class="btn" data-kemajuan="bagi">Kirim ke aplikasi lain</button>' : '') + '</div>') + '</section>' +

      '<section class="kemajuan-bagian"><h2 class="judul-bagian">Pulihkan cadangan</h2>' +
      '<p>Isinya digabung dengan kemajuan di peramban ini. Tidak ada tanda yang dihapus.</p>' +
      '<label class="btn">Pilih berkas cadangan<input type="file" class="sr" data-cadangan></label>' +
      '<div id="kemajuanPilih" role="status"></div></section>' +

      '<section class="kemajuan-bagian"><h2 class="judul-bagian">Pindah ke HP atau laptop lain</h2><div class="prose">' + fmt(
        '1. Di perangkat lama, unduh cadangannya.\n' +
        '2. Kirim berkasnya ke perangkat baru, misalnya lewat Google Drive atau pesan ke dirimu sendiri.\n' +
        '3. Di perangkat baru, buka halaman ini dan pilih berkas itu di bagian **Pulihkan cadangan**.\n\n' +
        'Kalau kamu belajar di dua perangkat, lakukan ke dua arah sesekali. Soal kuis yang dijawab di keduanya mengikuti jawaban yang paling baru.\n\nKode yang kamu ubah di halaman **Coba kode** tidak ikut. Simpan dengan tombol Unduh di sana.') + '</div></section>' +

      '<section class="kemajuan-bagian"><h2 class="judul-bagian">Per semester, ' + esc(Jurusan.kini().nama) + '</h2><ul class="kemajuan-daftar">' + Jurusan.kelompok().map(function (g) {
        const semua = g.isi.reduce(function (s, k) { return s.concat(A.topikKategori(k.id)); }, []);
        const sudah = semua.filter(function (t) { return A.sudahDibaca(t.id); }).length;
        return '<li><a href="#/s/' + g.slug + '">' + esc(g.nama) + '</a><span>' + sudah + ' dari ' + semua.length + '</span>' +
          '<div class="bar"><span style="width:' + (semua.length ? sudah / semua.length * 100 : 0) + '%"></span></div></li>';
      }).join('') + '</ul></section></div>';
  }

  /** Pengingat di beranda: ada yang bisa hilang, dan cadangannya belum ada atau sudah lama. */
  function pengingat() {
    const n = hitung(kini());
    const terakhir = A.ambil(KUNCI, '');
    if (n.dibaca + n.kuis < 10 || (terakhir && selisihHari(terakhir) < LAMA)) return '';
    return '<p class="ingatkan">' + (terakhir ? 'Cadangan kemajuan belajarmu terakhir dibuat ' + selisihHari(terakhir) + ' hari lalu.'
      : 'Kemajuan belajarmu baru tersimpan di peramban ini.') + ' <a href="#/kemajuan">Simpan cadangan</a></p>';
  }

  function sudahDicadangkan(teks) {
    A.simpan(KUNCI, hariIni());
    const tadi = document.activeElement && document.activeElement.dataset.kemajuan;
    A.gambarUlang();
    const b = tadi && A.main.querySelector('[data-kemajuan="' + tadi + '"]');
    if (b) b.focus({ preventScroll: true });
    A.pesan(teks);
  }

  function unduh() {
    const f = berkas();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(f);
    a.download = f.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
    sudahDicadangkan('Cadangan diunduh: ' + f.name);
  }

  function pilih(input) {
    const f = input.files[0];
    const kotak = document.getElementById('kemajuanPilih');
    if (!f) return;
    calon = null;
    (f.size > 5e6 ? Promise.resolve('') : f.text()).then(function (teks) {
      calon = baca(teks, Kuis.JEDA.length);
      const lama = kini();
      const baru = gabung(lama, calon.data, Kuis.JEDA);
      const sama = JSON.stringify(hitung(lama)) === JSON.stringify(hitung(baru));
      kotak.innerHTML = '<div class="kemajuan-calon"><p><strong>Cadangan' + (calon.dibuat ? ' ' + namaTanggal(calon.dibuat) : '') + '</strong><br>' + rincian(calon.data) + '.</p>' +
        '<p>' + (sama ? 'Semua tanda di cadangan ini sudah ada di peramban ini. Menggabungkannya hanya memperbarui jadwal kuis.'
          : 'Setelah digabung: ' + rincian(baru) + '.') + '</p>' +
        '<div class="kuis-aksi"><button type="button" class="btn btn-utama" data-kemajuan="gabung">Gabungkan</button><button type="button" class="btn" data-kemajuan="batal">Batal</button></div></div>';
    }).catch(function (e) {
      kotak.innerHTML = '<p class="kemajuan-galat" role="alert">' + esc(e.message) + '</p>';
    }).then(function () { input.value = ''; });    // berkas yang sama boleh dipilih lagi
  }

  function klik(e) {
    const b = e.target.closest('[data-kemajuan]');
    if (!b) return;
    const apa = b.dataset.kemajuan;
    if (apa === 'unduh') unduh();
    else if (apa === 'bagi') {
      navigator.share({ files: [berkas()] }).then(function () { sudahDicadangkan('Cadangan dikirim'); }, function (g) {
        if (g.name !== 'AbortError') A.pesan('Belum bisa dikirim. Pakai tombol Unduh cadangan.');
      });
    } else if (apa === 'gabung' && calon) {
      A.terapkan(gabung(kini(), calon.data, Kuis.JEDA));
      calon = null;
      A.gambarUlang();
      A.pesan('Kemajuan digabung. Sekarang ' + hitung(kini()).dibaca + ' topik dibaca.');
    } else if (apa === 'batal') {
      calon = null;
      document.getElementById('kemajuanPilih').innerHTML = '';
    }
  }

  return {
    rapikan: rapikan, tulis: tulis, baca: baca, gabung: gabung, hitung: hitung,
    halaman: halaman, pengingat: pengingat,
    pasang: function (alat) {
      A = alat;
      A.main.addEventListener('click', klik);
      A.main.addEventListener('change', function (e) { if (e.target.matches('[data-cadangan]')) pilih(e.target); });
    }
  };
})();
