/* ============================================================
   peta.js — peta prasyarat antar mata kuliah.

   RESMI : prasyarat di Kurikulum 2021. Praktikum digabung dengan
           teorinya (misalnya ERP mensyaratkan Praktikum PBO -> oop).
   SARAN : bukan aturan kampus, hanya materi yang sangat membantu.

   Diuji oleh `node tools/uji-peta.js`.
   ============================================================ */
const Peta = (function () {
  'use strict';

  const RESMI = {
    'struktur-data': ['algoritma'], 'basis-data-2': ['basis-data'], 'web-desain': ['algoritma'],
    'matematika-diskrit': ['matematika-dasar'], ecommerce: ['sisfo'],
    oop: ['struktur-data'], 'kecerdasan-buatan': ['algoritma'], 'jaringan-komputer': ['sistem-operasi'],
    'pemrograman-web': ['web-desain'],
    'data-mining': ['basis-data-2'], rpl: ['ads'], fuzzy: ['kecerdasan-buatan'], pemweb2: ['pemrograman-web'],
    ukpl: ['rpl'], mpi: ['ads', 'basis-data-2'], audit: ['sisfo'], mobile: ['oop'], kaminfo: ['jaringan-komputer'],
    metpen: ['rpl'], 'infra-ti': ['jaringan-komputer'],
    game: ['oop'], tertanam: ['algoritma'], kinerja: ['ads'], tersebar: ['basis-data'],
    ml: ['kecerdasan-buatan'], teks: ['kecerdasan-buatan'], ga: ['kecerdasan-buatan'], jst: ['kecerdasan-buatan'],
    pakar: ['kecerdasan-buatan'], nf: ['kecerdasan-buatan'], aa: ['struktur-data'], oto: ['struktur-data'],
    pola: ['data-mining'], dw: ['basis-data-2'], sig: ['sisfo'], crm: ['oop'], erp: ['oop'], rt: ['struktur-data']
  };

  const SARAN = {
    'matematika-diskrit': { logika: 'pembuktian dan himpunan memakai logika proposisi' },
    'struktur-data': { 'matematika-diskrit': 'graph dan pohon berasal dari sana' },
    'sistem-operasi': { orkom: 'proses dan memori lebih mudah kalau paham CPU' },
    'kecerdasan-buatan': { 'struktur-data': 'pencarian berjalan di atas graph, antrean, dan tumpukan', probstat: 'penalaran dengan ketidakpastian memakai peluang' },
    'pemrograman-web': { 'basis-data': 'situs dinamis menyimpan datanya di sana' },
    'data-mining': { probstat: 'klasifikasi dan evaluasi model memakai statistika' },
    imk: { probstat: 'hasil uji pengguna dibaca dengan statistika dasar' },
    multimedia: { 'aljabar-linear': 'transformasi gambar memakai matriks' },
    forensik: { 'sistem-operasi': 'barang buktinya ada di sistem berkas dan memori', 'jaringan-komputer': 'jejak serangan sering ada di lalu lintas jaringan' },
    kaminfo: { 'sistem-operasi': 'hak akses dan proses adalah dasar pengamanan' },
    metpen: { probstat: 'pengujian hipotesis dan pengolahan data' },
    'infra-ti': { 'sistem-operasi': 'server dan virtualisasi berjalan di atasnya' },
    kriptografi: { 'matematika-diskrit': 'aritmetika modular adalah bahan utamanya' },
    game: { 'aljabar-linear': 'gerak dan tumbukan dihitung dengan vektor' },
    tertanam: { orkom: 'kamu bekerja langsung dengan register dan memori' },
    kinerja: { probstat: 'antrean dan beban dimodelkan dengan peluang' },
    tersebar: { 'sistem-operasi': 'proses dan sinkronisasi', 'jaringan-komputer': 'semua komponennya berbicara lewat jaringan' },
    ml: { probstat: 'hampir semua model berangkat dari peluang', 'aljabar-linear': 'data dan bobot adalah matriks' },
    citra: { 'aljabar-linear': 'gambar adalah matriks angka', algoritma: 'setiap filter adalah perulangan bersarang' },
    teks: { 'aljabar-linear': 'dokumen diubah menjadi vektor', 'data-mining': 'klasifikasi dan pengelompokannya sama' },
    jst: { 'aljabar-linear': 'setiap lapisan adalah perkalian matriks' },
    nf: { fuzzy: 'separuh pertama dari namanya', jst: 'separuh keduanya' },
    aa: { 'matematika-diskrit': 'rekurens dan pembuktian' },
    oto: { 'matematika-diskrit': 'himpunan, relasi, dan pembuktian' },
    pola: { probstat: 'pengenalan pola memakai sebaran peluang' },
    rt: { 'sistem-operasi': 'penjadwalan adalah inti keduanya' },
    lanjutan: { 'struktur-data': 'pengurutan lanjutan dan Dijkstra memakai heap serta graph' },
    rust: { algoritma: 'dasar pemrogramannya sama', 'struktur-data': 'aturan kepemilikan paling terasa di struktur data' },
    typescript: { 'web-desain': 'TypeScript adalah JavaScript ditambah tipe', oop: 'kelas dan antarmukanya memakai ide yang sama' }
  };

  function langsung(id, saran) {
    const r = RESMI[id] || [];
    return saran ? r.concat(Object.keys(SARAN[id] || {}).filter(function (x) { return r.indexOf(x) === -1; })) : r.slice();
  }

  /** Semua mata kuliah yang perlu lebih dulu, sudah berurutan: yang paling dasar di depan. */
  function rantai(id, saran) {
    const hasil = [];
    (function turun(x) {
      langsung(x, saran).forEach(function (y) {
        if (hasil.indexOf(y) === -1) { turun(y); if (hasil.indexOf(y) === -1) hasil.push(y); }
      });
    })(id);
    return hasil;
  }

  /** Mata kuliah yang terbuka langsung setelah `id`. */
  function membuka(id, saran) {
    return KATEGORI.map(function (k) { return k.id; }).filter(function (x) { return langsung(x, saran).indexOf(id) !== -1; });
  }

  /* ---------- Tampilan ---------- */
  let D;
  let denganSaran = true;
  function nama(id) { return KATEGORI.find(function (k) { return k.id === id; }).nama; }
  function tautan(id) { return '<a href="#/m/' + id + '">' + esc(nama(id)) + '</a>'; }
  function gabung(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + (a.length > 2 ? ',' : '') + ' dan ' + a[a.length - 1]; }

  /** Bagian di halaman mata kuliah: apa yang perlu dipahami lebih dulu. */
  function bagianMk(id) {
    const r = RESMI[id] || [];
    const s = SARAN[id] || {};
    const b = membuka(id);
    const baris = r.map(function (x) { return '<li>' + tautan(x) + ' <span class="peta-jenis">prasyarat resmi</span></li>'; })
      .concat(Object.keys(s).map(function (x) { return '<li>' + tautan(x) + ' <span class="peta-alasan">disarankan: ' + esc(s[x]) + '</span></li>'; }));
    return '<section class="peta-mk"><h2 class="judul-bagian">Sebelum ini</h2>' +
      (baris.length ? '<ul>' + baris.join('') + '</ul>' : '<p>Tidak ada prasyarat. Kamu bisa langsung mulai.</p>') +
      (b.length ? '<p>Setelah ini terbuka: ' + gabung(b.map(tautan)) + '.</p>' : '') +
      '<p><a href="#/peta/' + id + '">Lihat di peta belajar</a></p></section>';
  }

  function rincian(id) {
    if (!id) return '<p>Pilih satu mata kuliah untuk melihat apa yang perlu dipahami lebih dulu dan apa yang terbuka sesudahnya.</p>';
    const r = rantai(id, denganSaran);
    const b = membuka(id, denganSaran);
    return '<h2>' + esc(nama(id)) + '</h2>' +
      (r.length
        ? '<p>Urutan belajar menuju ke sini:</p><ol class="peta-urut">' + r.concat(id).map(function (x) {
            return '<li' + (x === id ? ' class="tujuan"' : '') + '>' + tautan(x) + (D.tamat(x) ? ' <span class="nav-cek">✓ Dibaca</span>' : '') + '</li>';
          }).join('') + '</ol>'
        : '<p>Tidak perlu mata kuliah lain lebih dulu. <a href="#/m/' + id + '">Mulai belajar</a></p>') +
      (b.length ? '<p>Setelah ini terbuka: ' + gabung(b.map(tautan)) + '.</p>' : '') +
      (id === 'ecommerce' ? '<p class="peta-ket">Aneh tetapi memang tertulis begitu: E-Commerce ada di semester 2, sedangkan prasyaratnya di semester 5.</p>' : '') +
      (id === 'pola' ? '<p class="peta-ket">Prasyarat ini hanya tertulis di salah satu dokumen kurikulum, jadi periksa lagi saat mengisi KRS.</p>' : '');
  }

  function halaman(hash) {
    const id = hash.replace(/^#\/peta\/?/, '') || (D.awal ? D.awal() : '');
    if (id && !KATEGORI.some(function (k) { return k.id === id; })) return null;
    return { judul: 'Peta belajar', html: '<div class="lebar peta" data-peta="' + id + '"><header class="topic-head">' + D.remah([['Peta belajar']]) +
      '<h1>Peta belajar</h1><p class="ringkas">Mata kuliah mana yang perlu dipahami lebih dulu.</p></header>' +
      '<div class="peta-kunci"><label class="peta-pilih">Mata kuliah<select data-peta-pilih><option value="">Pilih mata kuliah</option>' + D.kelompok().map(function (g) {
        return '<optgroup label="' + esc(g.nama) + '">' + g.isi.map(function (k) { return '<option value="' + k.id + '">' + esc(k.nama) + '</option>'; }).join('') + '</optgroup>';
      }).join('') + '</select></label>' +
      '<label><input type="checkbox" data-peta-saran' + (denganSaran ? ' checked' : '') + '> Ikutkan saran belajar (garis putus-putus)</label>' +
      '<p><span class="peta-contoh butuh"></span> dipahami lebih dulu <span class="peta-contoh buka"></span> terbuka sesudahnya</p></div>' +
      '<div class="peta-badan"><div class="peta-papan"><svg class="peta-garis" aria-hidden="true"></svg>' + D.kelompok().map(function (g) {
        return '<section class="peta-baris"><h2>' + esc(g.nama) + '</h2><ul>' + g.isi.map(function (k) {
          return '<li><button type="button" data-petak="' + k.id + '" aria-pressed="false">' + esc(k.nama) + '</button></li>';
        }).join('') + '</ul></section>';
      }).join('') + '</div>' +
      '<aside class="peta-sisi" id="petaSisi" tabindex="-1" aria-live="polite"></aside></div>' +
      '<p class="peta-ket">Prasyarat resmi mengikuti Kurikulum 2021, diperiksa 27 Desember 2026. Saran belajar bukan aturan kampus. Untuk mengisi KRS, tetap ikuti sistem akademik.</p></div>' };
  }

  /** Mewarnai petak, mengisi rincian, dan menggambar garis untuk pilihan saat ini. */
  function gambar() {
    const akar = D.main.querySelector('[data-peta]');
    if (!akar) return;
    const id = akar.dataset.peta;
    const perlu = id ? rantai(id, denganSaran) : [];
    const buka = id ? membuka(id, denganSaran) : [];
    const petak = {};
    akar.querySelectorAll('[data-petak]').forEach(function (b) {
      const x = b.dataset.petak;
      petak[x] = b;
      b.setAttribute('aria-pressed', x === id);
      b.className = x === id ? 'pilih' : perlu.indexOf(x) !== -1 ? 'butuh' : buka.indexOf(x) !== -1 ? 'buka' : id ? 'redup' : '';
    });
    D.main.querySelector('#petaSisi').innerHTML = rincian(id);
    D.main.querySelector('[data-peta-pilih]').value = id;

    const svg = akar.querySelector('.peta-garis');
    const papan = akar.querySelector('.peta-papan').getBoundingClientRect();
    svg.setAttribute('viewBox', '0 0 ' + papan.width + ' ' + papan.height);
    const pasangan = [];
    if (id) {
      perlu.concat(id).forEach(function (x) { langsung(x, denganSaran).forEach(function (y) { pasangan.push([y, x, 'butuh']); }); });
      buka.forEach(function (x) { pasangan.push([id, x, 'buka']); });
    }
    svg.innerHTML = pasangan.map(function (p) {
      const a = petak[p[0]].getBoundingClientRect();
      const b = petak[p[1]].getBoundingClientRect();
      const x1 = a.left + a.width / 2 - papan.left, x2 = b.left + b.width / 2 - papan.left;
      let y1 = a.bottom - papan.top, y2 = b.top - papan.top, m;
      if (a.top > b.bottom) { y1 = a.top - papan.top; y2 = b.bottom - papan.top; }      // anak panah mundur
      if (Math.abs(a.top - b.top) < 4) { y1 = y2 = a.bottom - papan.top; m = y1 + 22; }  // sebaris: lengkung di bawah
      else m = (y1 + y2) / 2;
      const resmi = (RESMI[p[1]] || []).indexOf(p[0]) !== -1;
      return '<path class="' + p[2] + (resmi ? '' : ' saran') + '" d="M' + [x1, y1, 'C', x1, m, x2, m, x2, y2].join(' ') + '"></path>';
    }).join('');
  }

  function pilih(akar, id) {
    akar.dataset.peta = id;
    history.replaceState(history.state, '', '#/peta' + (id ? '/' + id : ''));
    gambar();
    if (id && window.innerWidth <= 1000) {
      D.main.querySelector('#petaSisi').scrollIntoView({ block: 'nearest', behavior: D.bolehGerak() ? 'smooth' : 'instant' });
    }
  }

  function pasang(d) {
    D = d;
    D.main.addEventListener('click', function (e) {
      const b = e.target.closest('[data-petak]');
      if (!b) return;
      const akar = D.main.querySelector('[data-peta]');
      pilih(akar, akar.dataset.peta === b.dataset.petak ? '' : b.dataset.petak);
    });
    D.main.addEventListener('change', function (e) {
      if (e.target.matches('[data-peta-pilih]')) { pilih(D.main.querySelector('[data-peta]'), e.target.value); return; }
      if (!e.target.matches('[data-peta-saran]')) return;
      denganSaran = e.target.checked;
      gambar();
    });
    let tunda;
    window.addEventListener('resize', function () { clearTimeout(tunda); tunda = setTimeout(gambar, 120); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(gambar);
  }

  return { RESMI: RESMI, SARAN: SARAN, langsung: langsung, rantai: rantai, membuka: membuka,
    bagianMk: bagianMk, halaman: halaman, gambar: gambar, pasang: pasang };
})();
