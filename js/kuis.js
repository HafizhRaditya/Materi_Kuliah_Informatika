/* ============================================================
   kuis.js — mode kuis dengan ulangan berjarak.

   Soalnya tidak ditulis terpisah: setiap topik sudah punya padanan
   istilah, kesalahan umum, pertanyaan uji diri, dan latihan beserta
   kuncinya. Bagian pertama (tanpa document) diuji oleh
   `node tools/uji-kuis.js`.

   Riwayat disimpan di peramban: kunci soal -> [tingkat, hari ulang].
   ============================================================ */
const Kuis = (function () {
  'use strict';

  /* ---------- Logika (tanpa halaman) ---------- */
  const JEDA = [1, 3, 7, 16, 35, 90];              // hari sampai muncul lagi, menurut tingkatnya
  const JENIS = { i: 'Istilah', s: 'Kesalahan umum', u: 'Pertanyaan terbuka', l: 'Latihan' };

  /** Sidik pendek dari teks soal, supaya riwayat tidak tertukar kalau urutan soal berubah. */
  function sidik(teks) {
    let h = 2166136261;
    for (let i = 0; i < teks.length; i++) h = Math.imul(h ^ teks.charCodeAt(i), 16777619);
    return (h >>> 0).toString(36);
  }

  /** Semua soal dari satu topik yang isinya sudah dimuat. */
  function kartu(t) {
    const hasil = [];
    const ada = {};
    function tambah(jenis, depan, isi) {
      const kunci = t.id + '/' + jenis + sidik(depan);
      if (ada[kunci]) return;
      ada[kunci] = true;
      hasil.push(Object.assign({ kunci: kunci, jenis: jenis, topik: t, depan: depan }, isi));
    }
    const f = t.feynman || {};
    (f.istilah || []).forEach(function (x) { tambah('i', x.awam, { jawab: x.teknis }); });
    (t.kesalahanUmum || []).forEach(function (x) { tambah('s', x.salah, { kenapa: x.kenapa, benar: x.benar }); });
    (f.uji || []).forEach(function (x) { tambah('u', x, {}); });
    (t.latihan || []).forEach(function (x, n) { if ((t.kunci || [])[n]) tambah('l', x, { nomor: n }); });
    return hasil;
  }

  function idTopik(kunci) { return kunci.slice(0, kunci.lastIndexOf('/')); }
  function jenisKunci(kunci) { return kunci.charAt(kunci.lastIndexOf('/') + 1); }

  /** Hari ini sebagai nomor hari menurut jam setempat. */
  function hariIni() {
    const d = new Date();
    return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5);
  }

  /** Catat satu jawaban. Ingat sebelum waktunya tidak memajukan jadwal; lupa selalu mengulang dari awal. */
  function nilai(catatan, kunci, ingat, hari) {
    const lama = catatan[kunci];
    if (ingat && lama && lama[1] > hari) return lama;
    const tingkat = !ingat ? 0 : lama ? Math.min(lama[0] + 1, JEDA.length - 1) : 1;
    return (catatan[kunci] = [tingkat, hari + JEDA[tingkat]]);
  }

  function acakUrut(a, acak) {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(acak() * (i + 1));
      const x = b[i]; b[i] = b[j]; b[j] = x;
    }
    return b;
  }

  /**
   * Pilih soal: yang jatuh tempo, lalu soal baru dari topik yang sudah dibaca,
   * lalu soal baru lainnya. Kalau semuanya sudah terjadwal, latihan tambahan.
   * o: { topik, jumlah, jenis, catatan, hari, dibaca(id), muat(t) -> Promise, hanyaUlang, acak }
   */
  async function susun(o) {
    const acak = o.acak || Math.random;
    const peta = {};
    o.topik.forEach(function (t) { peta[t.id] = t; });
    const pakai = {};
    const hasil = [];

    async function ambilLama(kunci) {
      const pilih = kunci.slice(0, o.jumlah - hasil.length);
      await Promise.all(pilih.map(function (k) { return o.muat(peta[idTopik(k)]); }));
      pilih.forEach(function (k) {
        const c = kartu(peta[idTopik(k)]).find(function (x) { return x.kunci === k; });
        if (c) { hasil.push(c); pakai[k] = true; } else delete o.catatan[k];      // soalnya sudah diubah di catatan
      });
    }
    const lama = acakUrut(Object.keys(o.catatan), acak).filter(function (k) {
      return peta[idTopik(k)] && o.jenis.indexOf(jenisKunci(k)) !== -1;
    }).sort(function (a, b) { return o.catatan[a][1] - o.catatan[b][1]; });

    await ambilLama(lama.filter(function (k) { return o.catatan[k][1] <= o.hari; }));
    if (!o.hanyaUlang) {
      const sudah = o.topik.filter(function (t) { return o.dibaca(t.id); });
      const belum = o.topik.filter(function (t) { return !o.dibaca(t.id); });
      for (const kelompok of [sudah, belum]) {
        const antre = acakUrut(kelompok, acak);
        while (hasil.length < o.jumlah && antre.length) {
          const kini = antre.splice(0, o.jumlah - hasil.length);
          await Promise.all(kini.map(o.muat));
          kini.forEach(function (t) {
            const baru = kartu(t).filter(function (c) {
              return !pakai[c.kunci] && !o.catatan[c.kunci] && o.jenis.indexOf(c.jenis) !== -1;
            });
            if (!baru.length) return;
            const c = baru[Math.floor(acak() * baru.length)];
            pakai[c.kunci] = true;
            hasil.push(c);
            antre.push(t);                         // topiknya boleh terpilih lagi di putaran berikut
          });
        }
      }
    }
    let tambahan = false;
    if (!hasil.length && !o.hanyaUlang) {
      await ambilLama(lama);
      tambahan = hasil.length > 0;
    }
    return { soal: acakUrut(hasil, acak), tambahan: tambahan };
  }

  /** Jawaban benar dan paling banyak tiga pengecoh, dari topik yang sama lalu mata kuliah yang sama. */
  function pilihan(c, semuaTopik, acak) {
    acak = acak || Math.random;
    const ada = {};
    ada[c.jawab.toLowerCase()] = true;
    const pengecoh = [];
    function dari(topik) {
      acakUrut(topik, acak).forEach(function (t) {
        acakUrut((t.feynman || {}).istilah || [], acak).forEach(function (x) {
          const k = x.teknis.toLowerCase();
          if (pengecoh.length < 3 && !ada[k]) { ada[k] = true; pengecoh.push(x.teknis); }
        });
      });
    }
    dari([c.topik]);
    dari(semuaTopik.filter(function (t) { return t.kategori === c.topik.kategori && t !== c.topik; }));
    return acakUrut([c.jawab].concat(pengecoh), acak);
  }

  /* ---------- Halaman ---------- */
  const KUNCI = 'asprak:kuis';
  const KUNCI_ATUR = 'asprak:kuis-atur';
  let A = null;                                    // alat dari app.js
  let sesi = null;

  function catatan() { return A.ambil(KUNCI, {}); }
  /** Pilihan terakhir. Yang disimpan sebelum ada soal latihan belum pernah menolaknya, jadi latihannya diikutkan. */
  function atur() {
    const p = Object.assign({ jumlah: 10, jenis: 'isu' }, A.ambil(KUNCI_ATUR, {}));
    return p.latihan ? p : { jumlah: p.jumlah, jenis: p.jenis + 'l' };
  }

  /** Jumlah soal yang perlu diulang hari ini, seluruhnya atau per kelompok topik. */
  function jatuhTempo(ids) {
    const c = catatan();
    const h = hariIni();
    return Object.keys(c).filter(function (k) { return c[k][1] <= h && (!ids || ids[idTopik(k)]); }).length;
  }
  function peta(topik) {
    const p = {};
    topik.forEach(function (t) { p[t.id] = true; });
    return p;
  }

  /** '#/kuis/m/aa' -> { judul, topik, asal: [nama, alamat], hanyaUlang } */
  function cakupan(h) {
    const b = h.split('/');                        // ['#', 'kuis', jenis, id]
    if (b[2] === 'semua') return { judul: 'Kuis campuran', topik: TOPICS };
    if (b[2] === 'ulang') return { judul: 'Ulangan hari ini', topik: TOPICS, hanyaUlang: true };
    if (b[2] === 't') {
      const t = TOPICS.find(function (x) { return x.id === b[3]; });
      return t && { judul: 'Kuis: ' + t.judul, topik: [t], asal: [t.judul, '#/t/' + t.id] };
    }
    if (b[2] === 'm') {
      const k = KATEGORI.find(function (x) { return x.id === b[3]; });
      return k && { judul: 'Kuis: ' + k.nama, topik: A.topikKategori(k.id), asal: [k.nama, '#/m/' + k.id] };
    }
    if (b[2] === 's') {
      const g = A.kelompok().find(function (x) { return x.slug === b[3]; });
      return g && { judul: 'Kuis: ' + g.nama, asal: [g.nama, '#/s/' + g.slug],
        topik: g.isi.reduce(function (s, k) { return s.concat(A.topikKategori(k.id)); }, []) };
    }
    return null;
  }

  function kepala(judul, remah, teks) {
    return '<header class="topic-head">' + A.remah(remah) + '<h1>' + esc(judul) + '</h1>' +
      (teks ? '<p class="ringkas">' + teks + '</p>' : '') + '</header>';
  }

  function halamanUtama() {
    const n = jatuhTempo();
    const c = catatan();
    const total = Object.keys(c).length;
    return '<div class="wrap">' + kepala('Kuis', [['Kuis']],
        'Jawab dalam hati dulu, baru buka jawabannya. Yang lupa akan muncul lagi lebih cepat.') +
      '<section class="kuis-kini"><div><h2>' + (n ? n + ' soal perlu diulang hari ini' : total ? 'Ulangan hari ini sudah beres' : 'Belum ada soal yang dikerjakan') + '</h2><p>' +
        (total ? total + ' soal pernah kamu jawab.' : 'Mulai dari mata kuliah yang paling ingin kamu ingat lagi, atau coba yang campuran.') + '</p></div>' +
        '<div class="kuis-aksi">' + (n ? '<a class="btn btn-utama" href="#/kuis/ulang">Ulang sekarang</a>' : '') +
        '<a class="btn' + (n ? '' : ' btn-utama') + '" href="#/kuis/semua">Kuis campuran</a></div></section>' +
      '<section><h2 class="judul-bagian">Pilih mata kuliah</h2>' + A.kelompok().map(function (g) {
        const tempo = g.isi.map(function (k) { return jatuhTempo(peta(A.topikKategori(k.id))); });
        const jumlah = tempo.reduce(function (a, b) { return a + b; }, 0);
        return '<details class="lipat"' + (g.slug === A.kelompokAwal() ? ' open' : '') + '><summary><h3>' + esc(g.nama) + '</h3>' +
          (jumlah ? '<span class="kuis-tempo">' + jumlah + ' diulang</span>' : '<small>' + g.isi.length + ' mata kuliah</small>') + '</summary><ul class="kuis-mk">' +
          g.isi.map(function (k, i) {
            return '<li><a href="#/kuis/m/' + esc(k.id) + '"><span class="label">' + esc(k.nama) + '</span>' +
              (tempo[i] ? '<span class="kuis-tempo">' + tempo[i] + ' diulang</span>' : '') + '</a></li>';
          }).join('') + (g.isi.length > 1 ? '<li><a class="kuis-semua" href="#/kuis/s/' + g.slug + '"><span class="label">Campur semua ' + esc(g.nama) + '</span></a></li>' : '') + '</ul></details>';
      }).join('') + '</section>' +
      '<section><h2 class="judul-bagian">Cara kerjanya</h2><div class="prose">' + fmt(
        '- **Lupa**: soalnya muncul lagi di kuis yang sama, lalu besok.\n' +
        '- **Ingat**: soalnya muncul lagi 3 hari kemudian, lalu 7, 16, 35, dan 90 hari.\n' +
        '- **Latihan** butuh waktu lebih lama daripada soal lain. Matikan centangnya kalau hanya punya lima menit.\n' +
        '- Soal baru didahulukan dari topik yang sudah kamu tandai dibaca.\n' +
        '- Riwayatnya tersimpan di peramban ini saja. Untuk memindahkannya, buka halaman Kemajuan di menu Lainnya.') + '</div></section></div>';
  }

  function halamanMulai(h, c) {
    const p = atur();
    const ids = peta(c.topik);
    const n = jatuhTempo(ids);
    if (c.hanyaUlang && !n) {
      return '<div class="wrap">' + kepala(c.judul, [['Kuis', '#/kuis'], [c.judul]], 'Tidak ada soal yang perlu diulang hari ini.') +
        '<a class="btn btn-utama" href="#/kuis">Pilih kuis lain</a></div>';
    }
    const jejak = [['Kuis', '#/kuis']].concat(c.asal ? [c.asal] : [[c.judul]]);
    return '<div class="wrap">' + kepala(c.judul, jejak, n ? n + ' soal perlu diulang hari ini. Itu yang muncul lebih dulu.' : 'Jawab dalam hati dulu, baru buka jawabannya.') +
      '<form class="kuis-atur" data-kuis-mulai><fieldset><legend>Banyak soal</legend>' + [10, 20, 30].map(function (x) {
        return '<label><input type="radio" name="jumlah" value="' + x + '"' + (p.jumlah === x ? ' checked' : '') + '>' + x + '</label>';
      }).join('') + '</fieldset><fieldset><legend>Jenis soal</legend>' + Object.keys(JENIS).map(function (x) {
        return '<label><input type="checkbox" name="jenis" value="' + x + '"' + (p.jenis.indexOf(x) !== -1 ? ' checked' : '') + '>' + JENIS[x] + '</label>';
      }).join('') + '</fieldset><p class="kuis-galat" role="alert"></p><button type="submit" class="btn btn-utama">Mulai kuis</button></form></div>';
  }

  /* ---------- Satu sesi ---------- */
  async function mulai(form) {
    const jenis = Array.from(form.querySelectorAll('[name=jenis]:checked')).map(function (x) { return x.value; }).join('');
    const jumlah = Number(form.querySelector('[name=jumlah]:checked').value);
    const galat = form.querySelector('.kuis-galat');
    if (!jenis) { galat.textContent = 'Pilih paling sedikit satu jenis soal.'; return; }
    A.simpan(KUNCI_ATUR, { jumlah: jumlah, jenis: jenis, latihan: true });
    const h = location.hash;
    const c = cakupan(h);
    const tombol = form.querySelector('[type=submit]');
    tombol.disabled = true;
    tombol.textContent = 'Menyiapkan soal…';
    galat.textContent = '';
    const riwayat = catatan();
    try {
      const s = await susun({ topik: c.topik, jumlah: jumlah, jenis: jenis, catatan: riwayat, hari: hariIni(),
        dibaca: A.sudahDibaca, muat: function (t) { return t.belum ? Muat.topik(t.id) : Promise.resolve(); }, hanyaUlang: c.hanyaUlang });
      A.simpan(KUNCI, riwayat);                    // soal yang sudah tidak ada ikut dibersihkan
      if (location.hash !== h) return;
      if (!s.soal.length) {
        galat.textContent = 'Tidak ada soal jenis itu di sini. Coba centang jenis yang lain.';
        tombol.disabled = false; tombol.textContent = 'Mulai kuis';
        return;
      }
      sesi = { hash: h, judul: c.judul, asal: c.asal, tambahan: s.tambahan, total: s.soal.length, antre: s.soal, jawab: {}, beres: 0, buka: false, opsi: null };
      gambar(true);
    } catch (e) {
      if (location.hash !== h) return;
      galat.textContent = 'Soalnya belum bisa dimuat. Periksa sambungan internetmu, lalu coba lagi.';
      tombol.disabled = false; tombol.textContent = 'Mulai kuis';
    }
  }

  function isiSoal(c) {
    if (c.jenis === 'i') return '<p class="kuis-tanya">Apa istilah teknisnya?</p><div class="kuis-depan">' + fmtSebaris(c.depan) + '</div>';
    if (c.jenis === 's') return '<p class="kuis-tanya">Kenapa ini keliru, dan bagaimana seharusnya?</p><div class="kuis-depan prose">' + fmt(c.depan) + '</div>';
    if (c.jenis === 'l') return '<p class="kuis-tanya">Kerjakan latihan ini dulu.</p><div class="kuis-depan prose">' + fmt(c.depan) + '</div>' + A.bekal(c.topik, c.nomor);
    return '<p class="kuis-tanya">Jelaskan dengan kata-katamu sendiri.</p><div class="kuis-depan prose">' + fmt(c.depan) + '</div>';
  }

  function isiJawaban(c) {
    const f = c.topik.feynman || {};
    let h = '';
    if (c.jenis === 'i') h = '<p class="kuis-kunci">' + fmtSebaris(c.jawab) + '</p>';
    else if (c.jenis === 's') {
      h = '<div class="miss"><div class="miss-card"><div class="miss-row miss-w"><span class="miss-badge">SEBAB</span><div class="prose">' + fmt(c.kenapa) +
        '</div></div><div class="miss-row miss-v"><span class="miss-badge">BENAR</span><div class="prose">' + fmt(c.benar) + '</div></div></div></div>';
    } else if (c.jenis === 'l') h = A.isiKunci(c.topik, c.nomor);
    else {
      h = '<p class="kuis-ket">Pertanyaan ini belum punya kunci sendiri. Cocokkan jawabanmu dengan catatannya.</p><div class="prose">' + fmt(f.inti || '') + '</div>' +
        (c.topik.konsep ? '<details class="kuis-konsep"><summary>Lihat konsep lengkapnya</summary><div class="prose">' + fmt(c.topik.konsep) + '</div></details>' : '');
    }
    return h + '<p class="kuis-baca"><a href="#/t/' + esc(c.topik.id) + '">Baca topiknya</a></p>';
  }

  function gambar(baru) {
    const c = sesi.antre[0];
    if (!c) { selesai(); return; }
    const kat = KATEGORI.find(function (k) { return k.id === c.topik.kategori; });
    const ulangan = c.kunci in sesi.jawab;
    let h = '<div class="wrap kuis"><div class="kuis-atas"><span>' + (ulangan ? 'Diulang' : 'Soal ' + (Object.keys(sesi.jawab).length + 1) + ' dari ' + sesi.total) +
      '</span><button type="button" class="kuis-akhiri" data-kuis="akhiri">Akhiri</button></div>' +
      '<div class="bar" role="progressbar" aria-label="Kemajuan kuis" aria-valuemin="0" aria-valuemax="' + sesi.total + '" aria-valuenow="' + sesi.beres + '"><span style="width:' + sesi.beres / sesi.total * 100 + '%"></span></div>' +
      (sesi.tambahan ? '<p class="kuis-ket">Semua soal di sini sudah terjadwal, jadi ini latihan tambahan.</p>' : '') +
      '<article class="kuis-kartu"><p class="meta">' + esc(kat ? kat.nama : '') + ' <span aria-hidden="true">·</span> ' + esc(c.topik.judul) + '</p>' +
      '<div id="kuisSoal" tabindex="-1">' + isiSoal(c) + '</div>';
    if (sesi.opsi) {
      h += '<div class="kuis-opsi">' + sesi.opsi.daftar.map(function (x, i) {
        const tanda = !sesi.buka ? '' : x === c.jawab ? ' benar' : i === sesi.opsi.pilih ? ' salah' : '';
        return '<button type="button" class="kuis-opsi-btn' + tanda + '" data-opsi="' + i + '"' + (sesi.buka ? ' disabled' : '') + '>' + fmtSebaris(x) + '</button>';
      }).join('') + '</div>';
    }
    if (!sesi.buka) {
      h += '<div class="kuis-aksi"><button type="button" class="btn btn-utama" data-kuis="buka">Lihat jawaban</button>' +
        (c.jenis === 'i' && !sesi.opsi ? '<button type="button" class="btn" data-kuis="opsi">Beri pilihan</button>' : '') + '</div>';
    } else {
      const keliru = sesi.opsi && sesi.opsi.pilih !== null && sesi.opsi.daftar[sesi.opsi.pilih] !== c.jawab;
      h += '<div class="kuis-jawab" id="kuisJawab" tabindex="-1">' +
        (sesi.opsi && sesi.opsi.pilih !== null ? '<p class="kuis-hasil">' + (keliru ? 'Belum tepat. Yang benar:' : 'Tepat. Kalau tadi hanya menebak, pilih Lupa.') + '</p>' : '') +
        isiJawaban(c) + '</div><div class="kuis-aksi kuis-nilai">' + (keliru
          ? '<button type="button" class="btn btn-utama" data-nilai="0">Lanjut</button>'
          : '<button type="button" class="btn" data-nilai="0">' + (c.jenis === 'l' ? 'Belum bisa' : 'Lupa') + ' <kbd>1</kbd></button><button type="button" class="btn btn-utama" data-nilai="1">' + (c.jenis === 'l' ? 'Bisa' : 'Ingat') + ' <kbd>2</kbd></button>') + '</div>';
    }
    A.main.innerHTML = h + '</article></div>';
    const fokus = document.getElementById(sesi.buka ? 'kuisJawab' : 'kuisSoal');
    fokus.focus({ preventScroll: true });
    if (baru) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      const k = A.main.querySelector('.kuis-kartu');
      if (A.bolehGerak() && k.animate) k.animate([{ opacity: 0, transform: 'translateX(24px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'ease-out' });
    } else if (sesi.buka) fokus.scrollIntoView({ block: 'nearest' });
  }

  function beriNilai(ingat) {
    const c = sesi.antre.shift();
    if (!(c.kunci in sesi.jawab)) {                // hanya jawaban pertama yang menentukan jadwal
      sesi.jawab[c.kunci] = { ingat: ingat, topik: c.topik };
      const riwayat = catatan();
      nilai(riwayat, c.kunci, ingat, hariIni());
      A.simpan(KUNCI, riwayat);
    }
    if (ingat && c.jenis === 'l') A.tandaiLatihan(c.topik.id, c.nomor);
    if (ingat) sesi.beres++;
    else sesi.antre.splice(Math.min(3, sesi.antre.length), 0, c);
    sesi.buka = false;
    sesi.opsi = null;
    gambar(true);
  }

  function selesai() {
    const s = sesi;
    sesi = null;
    const semua = Object.keys(s.jawab).map(function (k) { return s.jawab[k]; });
    const benar = semua.filter(function (x) { return x.ingat; }).length;
    const ulang = [];
    semua.forEach(function (x) { if (!x.ingat && ulang.indexOf(x.topik) === -1) ulang.push(x.topik); });
    A.main.innerHTML = '<div class="wrap">' + kepala(semua.length ? benar + ' dari ' + semua.length + ' langsung ingat' : 'Kuis dihentikan',
        [['Kuis', '#/kuis']].concat(s.asal ? [s.asal] : [[s.judul]]),
        !semua.length ? 'Belum ada soal yang dijawab.' : ulang.length ? 'Yang lupa muncul lagi besok. Sebelum itu, baca ulang sebentar topiknya.' : 'Semuanya diingat. Soalnya muncul lagi beberapa hari ke depan.') +
      (ulang.length ? '<h2 class="judul-bagian">Baca ulang</h2><ul class="simpanan">' + ulang.map(A.butirTopik).join('') + '</ul>' : '') +
      '<div class="kuis-aksi"><button type="button" class="btn btn-utama" data-kuis="lagi">Kuis lagi</button>' +
      '<a class="btn" href="#/kuis">Pilih kuis lain</a></div></div>';
    window.scrollTo({ top: 0, behavior: 'instant' });
    A.main.focus({ preventScroll: true });
  }

  function klik(e) {
    const b = e.target.closest('[data-kuis], [data-nilai], [data-opsi]');
    if (!b) return;
    if (b.dataset.kuis === 'lagi') { A.main.innerHTML = halaman(location.hash).html; return; }
    if (!sesi) return;
    if (b.dataset.kuis === 'akhiri') selesai();
    else if (b.dataset.kuis === 'buka') { sesi.buka = true; gambar(); }
    else if (b.dataset.kuis === 'opsi') { sesi.opsi = { daftar: pilihan(sesi.antre[0], TOPICS), pilih: null }; gambar(); }
    else if (b.dataset.opsi) { sesi.opsi.pilih = Number(b.dataset.opsi); sesi.buka = true; gambar(); }
    else if (b.dataset.nilai) beriNilai(b.dataset.nilai === '1');
  }

  function tombolPapan(e) {
    if (!sesi || sesi.hash !== location.hash || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const di = document.activeElement;
    if (di && /^(INPUT|TEXTAREA)$/.test(di.tagName)) return;
    if (sesi.buka && (e.key === '1' || e.key === '2')) {
      const b = A.main.querySelector('[data-nilai="' + (e.key - 1) + '"]');
      if (b) { e.preventDefault(); b.click(); }
    } else if (!sesi.buka && (e.key === ' ' || e.key === 'Enter') && !(di && /^(BUTTON|A|SUMMARY)$/.test(di.tagName))) {
      e.preventDefault();
      sesi.buka = true;
      gambar();
    }
  }

  /** Dipanggil router: { judul, html } atau null kalau alamatnya tidak dikenal. */
  function halaman(h) {
    if (h === '#/kuis') return { judul: 'Kuis', html: halamanUtama() };
    const c = cakupan(h);
    return c ? { judul: c.judul, html: halamanMulai(h, c) } : null;
  }

  return {
    JEDA: JEDA, KUNCI: KUNCI, kartu: kartu, nilai: nilai, susun: susun, pilihan: pilihan, idTopik: idTopik,
    jatuhTempo: jatuhTempo, halaman: halaman,
    /** Lanjutkan sesi yang ditinggal sebentar, misalnya untuk membaca topiknya. */
    lanjutkan: function (h) { if (!sesi || sesi.hash !== h) return false; gambar(true); return true; },
    pasang: function (alat) {
      A = alat;
      A.main.addEventListener('click', klik);
      A.main.addEventListener('submit', function (e) {
        if (e.target.matches('[data-kuis-mulai]')) { e.preventDefault(); mulai(e.target); }
      });
      document.addEventListener('keydown', tombolPapan);
    }
  };
})();
