module.exports = F => {
  F('orkom-arsitektur-organisasi', 'Janji di atas, cara di bawah', 'Program hanya mengenal instruksi perkalian. **Itu arsitektur.** Dua prosesor boleh mengerjakannya dengan cara yang berbeda. **Itu organisasi**, dan programnya tidak perlu tahu.', [420, 232], g => {
    g.kotak(130, 8, 160, 32, 'program', 'v').panah([[210, 40], [210, 62]], 'v').kotak(40, 62, 340, 38, '', 'a').teks(210, 86, 'instruksi: kalikan A dengan B', 'b').teks(210, 122, 'arsitektur', 'a').garis([[14, 132], [406, 132]], 'm pp');
    g.panah([[100, 100], [100, 152]], 'm').panah([[320, 100], [320, 152]], 'm').kotak(24, 152, 160, 44, ['prosesor pertama', 'unit pengali khusus'], 'w').kotak(236, 152, 160, 44, ['prosesor kedua', 'menjumlah berulang'], 'w').teks(210, 220, 'organisasi', 'w');
  });
  F('orkom-arsitektur-organisasi', 'Kotak di dalam kotak', 'Komputer dibuka, isinya CPU dan kawan-kawannya. CPU dibuka, ada isinya lagi. **Tiap tingkat menyembunyikan kerumitan tingkat di bawahnya.**', [420, 226], g => {
    g.kotak(8, 8, 190, 206, '', 'n').teks(103, 30, 'komputer', 'b').kotak(22, 44, 162, 40, 'CPU', 'a').kotak(22, 90, 162, 34, 'memori utama').kotak(22, 130, 162, 34, 'I/O').kotak(22, 170, 162, 34, 'sistem interkoneksi');
    g.garis([[184, 44], [226, 8]], 'a pp').garis([[184, 84], [226, 214]], 'a pp').kotak(226, 8, 186, 206, '', 'n').teks(319, 30, 'CPU', 'b').kotak(240, 44, 158, 40, 'unit kendali', 'v').kotak(240, 90, 158, 34, 'ALU').kotak(240, 130, 158, 34, 'register').kotak(240, 170, 158, 34, 'interkoneksi CPU');
  });
  F('orkom-von-neumann', 'Satu memori, satu jalur', 'Instruksi dan data tinggal di memori yang sama, dan lewat **jalur yang sama** menuju CPU. Selagi instruksi lewat, data harus menunggu. Penyempitan itulah von Neumann bottleneck.', [420, 226], g => {
    g.kotak(12, 20, 134, 150, '', 'n').teks(79, 42, 'CPU', 'b').kotak(26, 54, 106, 44, 'unit kendali', 'v').kotak(26, 110, 106, 44, 'ALU', 'a');
    g.garis([[146, 82], [262, 82]], 'r').garis([[146, 108], [262, 108]], 'r').ukur([152, 95], [256, 95], 'r').teks(204, 70, 'satu jalur', 'r').teks(204, 130, 'bergantian', 'k');
    g.teks(335, 14, 'memori utama', 'b'); ['LOAD 6', 'ADD 7', 'STORE 8'].forEach((s, i) => g.kotak(262, 22 + i * 25, 146, 25, s, 'v', 0)); ['12', '30', '42'].forEach((s, i) => g.kotak(262, 97 + i * 25, 146, 25, s, 'a', 0));
    g.panah([[79, 170], [79, 188]], 'm').kotak(26, 188, 106, 30, 'I/O').teks(262, 200, 'ungu: instruksi', 'v', 's').teks(262, 218, 'hijau: data', 'a', 's');
  });
  F('orkom-cpu', 'Saat LOAD 6 diambil', 'PC memberi alamat ke MAR, isinya datang lewat MBR, lalu disimpan di IR. Sesudah itu PC naik menjadi 1. **PC menunjuk yang berikutnya, IR menyimpan yang sekarang.**', [420, 250], g => {
    g.kotak(8, 8, 262, 234, '', 'n').teks(139, 30, 'CPU', 'b').kotak(22, 44, 92, 40, ['PC', '0 → 1'], 'v').kotak(164, 44, 92, 40, ['MAR', '0'], 'w').kotak(164, 104, 92, 40, ['MBR', 'LOAD 6'], 'w').kotak(22, 104, 92, 40, ['IR', 'LOAD 6'], 'v').kotak(22, 188, 92, 40, ['unit', 'kendali']).kotak(164, 188, 92, 40, ['ALU', 'dan AC'], 'a');
    g.panah([[114, 64], [163, 64]], 'v').panah([[164, 124], [115, 124]], 'w').panah([[68, 144], [68, 187]], 'm').panah([[114, 208], [163, 208]], 'm').bulat(138, 50, 10, '1', 'v').bulat(138, 110, 10, '3', 'w');
    g.teks(362, 30, 'memori', 'b'); [['0', 'LOAD 6'], ['1', 'ADD 7'], ['2', 'STORE 8'], ['3', 'HALT']].forEach(([n, s], i) => g.kotak(322, 44 + i * 26, 88, 26, s, i ? '' : 'v', 0).teks(316, 62 + i * 26, n, 'k', 'e')); g.panah([[256, 56], [302, 56]], 'w').panah([[321, 68], [290, 68], [290, 124], [257, 124]], 'w').bulat(278, 40, 10, '1', 'w').bulat(290, 142, 10, '2', 'w');
    g.teks(290, 172, '1  kirim alamat', 'k', 's').teks(290, 192, '2  isinya datang', 'k', 's').teks(290, 212, '3  simpan ke IR', 'k', 's');
  });
  F('orkom-siklus-instruksi', 'Tujuh tahap, sebagian boleh dilewati', 'Tiga tahap pertama dijalani **semua instruksi**. Yang bergaris putus hanya dipakai kalau perlu: `STORE` tidak mengambil operand, dan `HALT` berhenti sesudah IOD.', [420, 250], g => {
    const k = (x, y, a, b, c) => g.kotak(x, y, 118, 44, [a, b], c);
    k(8, 20, 'IAC', 'hitung alamat', 'v'); k(151, 20, 'IF', 'ambil instruksi', 'v'); k(294, 20, 'IOD', 'artikan', 'v'); g.panah([[126, 42], [150, 42]], 'v').panah([[269, 42], [293, 42]], 'v').panah([[353, 64], [353, 101]], 'm');
    k(294, 102, 'OAC', 'alamat operand', 'w pp'); k(151, 102, 'OF', 'ambil operand', 'w pp'); k(8, 102, 'DO', 'ALU bekerja', 'a'); g.panah([[294, 124], [270, 124]], 'w').panah([[151, 124], [127, 124]], 'w').panah([[67, 146], [67, 183]], 'm'); k(8, 184, 'OS', 'simpan hasil', 'w pp');
    g.garis([[126, 206], [140, 206], [140, 84], [67, 84]], 'm').panah([[67, 84], [67, 65]], 'm').teks(160, 194, 'LOAD, ADD: sampai DO', 'k', 's').teks(160, 214, 'STORE: IOD, DO, OS', 'k', 's').teks(160, 234, 'HALT: berhenti di IOD', 'k', 's');
  });
  F('orkom-cache', 'Makin dekat, makin cepat dan makin kecil', 'Tidak ada memori yang cepat, besar, dan murah sekaligus. Jadi beberapa jenis **disusun bertingkat**, dan data yang sering dipakai didekatkan ke CPU.', [420, 230], g => {
    const t = [['register', 'v'], ['cache', 'a'], ['memori utama', 'w'], ['penyimpanan', 'm']]; t.forEach(([s, k], i) => { const y = 12 + i * 50, a = 24 + i * 30, b = a + 30; g.poli([[210 - a, y], [210 + a, y], [210 + b, y + 46], [210 - b, y + 46]], k); g.teks(210, y + 29, s, i ? 'b' : 'k'); });
    g.panah([[46, 200], [46, 16]], 'v').teks(58, 30, 'makin cepat', 'v', 's').teks(58, 48, 'dan mahal', 'v', 's').panah([[374, 16], [374, 200]], 'a').teks(362, 30, 'makin besar', 'a', 'e').teks(362, 48, 'dan murah', 'a', 'e');
  });
  F('orkom-cache', 'Sekali meleset, delapan terbawa', 'Cache mengambil **satu blok utuh**, bukan satu elemen. Pada akses berurutan, satu miss dibayar oleh tujuh hit berikutnya: 7 dari 8, atau 87,5%.', [420, 196], g => {
    g.teks(14, 24, 'memori utama', 'b', 's').sel(14, 34, 32, 32, ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'], Object.fromEntries([...Array(8).keys()].map(i => [i, 'a']))).garis('M14 74V80H270V74', 'a').panah([[142, 80], [142, 112]], 'a').teks(154, 101, 'satu blok ikut semua', 'a', 's');
    g.teks(286, 134, 'cache', 'b', 's').sel(14, 113, 32, 32, ['0', '1', '2', '3', '4', '5', '6', '7'], Object.assign({ 0: 'r' }, Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map(i => [i, 'a'])))).teks(30, 166, 'miss', 'r').teks(158, 166, 'hit, hit, hit, hit, hit, hit, hit', 'a');
  });
  F('orkom-cache', 'Beberapa persen terakhir paling berharga', 'Waktu rata-rata pada cache 4 detak dan memori 200 detak. Garisnya lurus, tetapi lihat **perbandingannya**: dari 95% ke 99%, waktunya turun dari 13,8 menjadi 6,0 detak.', [420, 270], g => {
    const s = g.sumbu({ x: 56, y: 32, w: 336, h: 184, X: [50, 100], Y: [0, 110], xt: [50, 60, 70, 80, 90, 100], yt: [0, 25, 50, 75, 100], xl: 'hit ratio (persen)', yl: 'detak' }); s.kurva(h => 4 * h / 100 + 200 * (1 - h / 100), 'a'); const d = [[50, 102], [80, 43.2], [90, 23.6], [95, 13.8], [99, 6]]; s.titik(d, 'v');
    g.teks(s.X(50) + 12, s.Y(102) - 2, '102', 'v', 's').teks(s.X(80) + 8, s.Y(43.2) - 6, '43,2', 'v', 's').teks(s.X(90) + 7, s.Y(23.6) - 6, '23,6', 'v', 's').teks(s.X(95) + 5, s.Y(13.8) - 7, '13,8', 'v', 's').teks(s.X(97.2), s.Y(6) + 5, '6,0', 'v', 'e');
  });
  F('orkom-pemetaan-cache', 'Blok 8 boleh duduk di mana?', 'Cache berisi 8 saluran. Pemetaan langsung hanya memberi **satu kursi** (8 mod 8 = 0). Asosiatif set 2-way memberi dua kursi di set 0. Asosiatif penuh membebaskan semuanya.', [420, 270], g => {
    g.kotak(150, 8, 120, 32, 'blok 8', 'v'); [['langsung', 64, [0]], ['2-way', 210, [0, 1]], ['penuh', 356, [0, 1, 2, 3, 4, 5, 6, 7]]].forEach(([n, x, b]) => { g.panah([[210, 40], [x, 66]], 'v'); for (let i = 0; i < 8; i++) { const y = 68 + i * 20; g.kotak(x - 34, y, 68, 20, '', b.includes(i) ? 'a' : 'm', 0); if (n !== '2-way') g.teks(x - 42, y + 15, '' + i, 'k', 'e'); } g.teks(x, 250, n, 'b'); });
    for (let i = 0; i < 4; i++) g.garis([[174, 68 + i * 40], [246, 68 + i * 40]], 'tb').teks(166, 93 + i * 40, 'set ' + i, 'k', 'e');
  });
  F('orkom-pemetaan-cache', 'Blok 0 dan 8 saling mengusir', 'Dipanggil bergantian 100 kali. Di pemetaan langsung keduanya berebut saluran 0, jadi **tidak pernah hit** walaupun tujuh saluran lain kosong. Dengan dua kursi, 98 dari 100 hit.', [420, 202], g => {
    g.teks(14, 22, 'langsung', 'b', 's'); ['0', '8', '0', '8', '0', '8'].forEach((s, i) => { g.kotak(14 + i * 50, 34, 40, 32, s, 'r', 4).teks(34 + i * 50, 84, 'miss', 'r'); }); g.teks(320, 54, '0 dari 100', 'r', 's');
    g.teks(14, 122, '2-way', 'b', 's'); ['0', '8', '0', '8', '0', '8'].forEach((s, i) => { g.kotak(14 + i * 50, 134, 40, 32, s, i < 2 ? 'r' : 'a', 4).teks(34 + i * 50, 184, i < 2 ? 'miss' : 'hit', i < 2 ? 'r' : 'a'); }); g.teks(320, 154, '98 dari 100', 'a', 's');
  });
  F('orkom-hamming', 'Penjaga yang wilayahnya tumpang tindih', 'Bit di posisi 6 berubah. Hanya **C2 dan C4** yang mengawasi posisi itu, jadi hanya keduanya yang gagal. Jumlahkan nomornya: 2 + 4 = 6, tepat di bit yang rusak.', [420, 236], g => {
    const bit = '101001110010'.split(''), x = i => 46 + i * 27, awas = [1, 2, 4, 8]; bit[5] = bit[5] === '1' ? '0' : '1';
    bit.forEach((b, i) => { g.teks(x(i) + 13, 22, '' + (i + 1), i === 5 ? 'r' : 'k').kotak(x(i), 30, 27, 32, b, i === 5 ? 'r' : awas.includes(i + 1) ? 'v' : '', 0); });
    awas.forEach((p, j) => { const y = 88 + j * 34, gagal = p === 2 || p === 4; g.teks(38, y + 5, 'C' + p, 'b', 'e').garis([[x(0), y], [x(12), y]], 'kisi'); bit.forEach((_, i) => { if ((i + 1) & p) g.titik(x(i) + 13, y, i === 5 ? 'r' : gagal ? 'w' : 'a'); }); g.teks(376, y + 5, gagal ? 'gagal' : 'lolos', gagal ? 'r' : 'a', 's'); }); g.garis([[x(5), 66], [x(5), 208], [x(6), 208], [x(6), 66]], 'r pp').teks(210, 228, 'titik: posisi yang diawasi', 'k');
  });
  F('orkom-bus', 'Tiga saluran yang dipakai bersama', 'Bus alamat menentukan **berapa banyak** tempat yang bisa ditunjuk, bus data menentukan **berapa besar** yang diangkut sekali jalan, bus kontrol memberi perintah.', [420, 226], g => {
    [['CPU', 'v'], ['memori', 'a'], ['I/O', 'w']].forEach(([s, k], i) => { const x = 14 + i * 104; g.kotak(x, 10, 88, 44, s, k); g.garis([[x + 20, 54], [x + 20, 100]], 'v').titik(x + 20, 100, 'v').garis([[x + 44, 54], [x + 44, 146]], 'a').titik(x + 44, 146, 'a').garis([[x + 68, 54], [x + 68, 192]], 'w').titik(x + 68, 192, 'w'); });
    [['bus alamat', '32 bit: 4 GB', 100, 'v'], ['bus data', '64 bit: 8 byte', 146, 'a'], ['bus kontrol', 'baca, tulis', 192, 'w']].forEach(([s, t, y, k]) => g.garis([[10, y], [316, y]], k + ' tb').teks(324, y - 2, s, k, 's').teks(324, y + 15, t, 'k', 's'));
  });
  F('orkom-bilangan', 'Lingkaran komplemen dua', 'Contoh 4 bit. Menambah satu berarti maju satu langkah. Sesudah 7, langkah berikutnya mendarat di **−8**. Itulah overflow: positif ditambah positif menjadi negatif.', [420, 290], g => {
    const c = [210, 146]; g.el('circle', { cx: 210, cy: 146, r: 82 }, 'n'); for (let i = 0; i < 16; i++) { const s = i * Math.PI / 8, n = i < 8 ? i : i - 16, X = r => c[0] + r * Math.sin(s), Y = r => c[1] - r * Math.cos(s), k = n < 0 ? 'w' : 'a'; g.titik(X(82), Y(82), k).teks(X(62), Y(62) + 5, String(n).replace('-', '−'), n < 0 ? 'w' : 'a').teks(X(112), Y(110) + 4, i.toString(2).padStart(4, '0'), 'mono'); }
    g.teks(210, 140, 'maju:', 'k').teks(210, 158, 'tambah 1', 'k').teks(330, 250, '7 + 1 = −8', 'r', 's').teks(330, 270, 'overflow', 'r', 's');
  });
  F('orkom-bilangan', 'Isi 32 bit dari −6,5', '−6,5 sama dengan −1,101 × 2² dalam biner. Yang disimpan hanya tanda, eksponen 2 + 127 = 129, dan angka di belakang koma. **Angka 1 di depan tidak disimpan** karena selalu ada.', [420, 158], g => {
    const b = '1' + '10000001' + '10100000000000000000000'; [...b].forEach((s, i) => { g.kotak(10 + i * 12.5, 34, 12.5, 30, '', i ? i < 9 ? 'w' : 'a' : 'r', 0).teks(16.2 + i * 12.5, 53, s, 'k'); });
    g.teks(12, 24, 'tanda', 'r', 's').teks(85, 24, 'eksponen', 'w').teks(266, 24, 'mantissa', 'a').garis([[16, 64], [16, 92]], 'r').teks(10, 110, 'negatif', 'r', 's').garis([[85, 64], [85, 92]], 'w').teks(100, 110, '129 − 127 = 2', 'w').garis([[266, 64], [266, 92]], 'a').teks(266, 110, '1,101 biner = 1,625', 'a').teks(210, 144, '−1,625 × 4 = −6,5', 'b');
  });
  F('orkom-gerbang-logika', 'Half adder: dua gerbang saja', 'XOR menulis angkanya, AND menyimpan sisanya. Pada 1 + 1, XOR memberi 0 dan AND memberi 1, jadi hasilnya **10 biner**, yaitu dua.', [420, 176], g => {
    const x = g.gerbang('XOR', 200, 24), y = g.gerbang('AND', 200, 112, 'v'); g.teks(40, x.a[1] + 5, 'A = 1', 'b', 'e').teks(40, x.b[1] + 5, 'B = 1', 'b', 'e').garis([[48, x.a[1]], x.a]).garis([[48, x.b[1]], x.b]).garis([[120, x.a[1]], [120, y.a[1]], y.a]).garis([[150, x.b[1]], [150, y.b[1]], y.b]).titik(120, x.a[1]).titik(150, x.b[1]); g.garis([x.o, [290, x.o[1]]], 'a').garis([y.o, [290, y.o[1]]], 'v').teks(298, x.o[1] + 5, 'tulis 0', 'a', 's').teks(298, y.o[1] + 5, 'simpan 1', 'v', 's');
  });
  F('orkom-gerbang-logika', '6 + 7 merambat dari kanan', 'Empat full adder disambung. Tiap kolom **menunggu simpanan dari kolom di kanannya**. Untuk 64 bit, antreannya jadi panjang.', [420, 206], g => {
    const A = [0, 1, 1, 0], B = [0, 1, 1, 1], H = [1, 1, 0, 1], C = [0, 1, 1, 0]; A.forEach((a, i) => { const x = 46 + i * 92; g.teks(x + 20, 20, '' + a, 'b').teks(x + 46, 20, '' + B[i], 'b').panah([[x + 20, 28], [x + 20, 59]], 'm').panah([[x + 46, 28], [x + 46, 59]], 'm').kotak(x, 60, 66, 46, ['kolom ' + (3 - i), 'full adder'], 'a').panah([[x + 33, 106], [x + 33, 142]], 'a').kotak(x + 17, 142, 32, 30, '' + H[i], 'a', 3); g.panah([[x, 83], [x - 25, 83]], 'w').teks(x - 13, 74, '' + C[i], 'w'); }); g.teks(210, 196, '0110 + 0111 = 1101, yaitu 13', 'b');
  });
  F('orkom-unit-kendali', 'Siapa yang sibuk selama menunggu?', 'Kotak ungu adalah saat CPU mengurus I/O, kotak hijau saat CPU bebas mengerjakan yang lain. **DMA hanya menyita CPU di awal dan akhir.**', [420, 216], g => {
    const b = (y, s, t, p) => { g.teks(12, y, s, 'b', 's').teks(408, y, t, 'k', 'e'); let x = 12; p.forEach(([w, k]) => { g.kotak(x, y + 10, w, 26, '', k, 0); x += w; }); };
    b(22, 'polling', 'terus bertanya "sudah siap?"', [[396, 'v']]); b(86, 'interupsi', 'dipanggil tiap satuan data', [[36, 'v'], [54, 'a'], [22, 'v'], [54, 'a'], [22, 'v'], [54, 'a'], [22, 'v'], [54, 'a'], [22, 'v'], [56, 'a']]); b(150, 'DMA', 'satu blok dipindah tanpa CPU', [[36, 'v'], [324, 'a'], [36, 'v']]); g.panah([[330, 206], [408, 206]], 'm').teks(322, 210, 'waktu', 'k', 'e');
  });
  F('orkom-pengalamatan', 'Di mana datanya sebenarnya?', 'R1 berisi 400 dan R2 berisi 3. Mode **langsung** cukup sekali ke memori. Mode **tidak langsung** dua kali: isi alamat 200 ternyata alamat lagi.', [420, 254], g => {
    g.teks(360, 20, 'memori', 'b'); const m = [['200', '300', 'a'], ['203', '77', 'w'], ['300', '45', 'v'], ['400', '9', 'r']]; m.forEach(([a, s, k], i) => g.kotak(330, 32 + i * 54, 60, 34, s, k, 0).teks(322, 54 + i * 54, a, 'mono', 'e'));
    const p = (y, s, t, k) => g.teks(10, y, s, k, 's').teks(10, y + 18, t, 'mono', 's'); p(40, 'langsung', '200', 'a'); g.panah([[92, 46], [292, 46]], 'a'); p(94, 'berindeks', '200 + R2', 'w'); g.panah([[92, 103], [292, 103]], 'w'); p(148, 'tidak langsung', '(200)', 'v'); g.panah([[118, 144], [250, 144], [250, 60], [292, 56]], 'v').panah([[391, 49], [408, 49], [408, 157], [391, 157]], 'v'); p(202, 'lewat register', '(R1)', 'r'); g.panah([[118, 211], [292, 211]], 'r');
  });
  const pipa = (g, brs, n, t = 32) => { const T = ['IF', 'ID', 'EX', 'MEM', 'WB'], K = ['v', 'w', 'a', 'r', 'm'], x0 = 112, l = 300 / n; for (let i = 0; i < n; i++) g.teks(x0 + i * l + l / 2, 18, '' + (i + 1), 'k'); brs.forEach(([s, m], j) => { const y = 28 + j * t; g.teks(8, y + 18, s, 'mono', 's'); m.forEach((c, i) => g.kotak(x0 + (c - 1) * l, y, l, 26, '', K[i], 0).teks(x0 + (c - 0.5) * l, y + 18, T[i], 'k')); }); return (c, j) => [x0 + c * l, 28 + j * t]; };
  F('orkom-pipeline', 'Lima instruksi dalam sembilan siklus', 'Begitu yang pertama pindah ke ID, yang kedua sudah masuk IF. Tanpa pipeline butuh 5 × 5 = 25 siklus. Dengan pipeline: **5 + (5 − 1) = 9**.', [420, 214], g => {
    const p = pipa(g, [1, 2, 3, 4, 5].map(i => ['instruksi ' + i, [0, 1, 2, 3, 4].map(k => k + i)]), 9); const a = p(4, 0), b = p(5, 4); g.garis([[a[0], a[1] - 3], [b[0], a[1] - 3], [b[0], b[1] + 29], [a[0], b[1] + 29], [a[0], a[1] - 3]], 'a tb'); g.teks(210, 206, 'siklus 5: kelima tahap bekerja bersamaan', 'a');
  });
  F('orkom-pipeline', 'Satu siklus kosong sesudah load', '`load` baru memegang datanya di akhir MEM, padahal `add` membutuhkannya di awal EX. Forwarding mengirimnya lewat jalan pintas, tetapi **satu siklus tetap terbuang**.', [420, 210], g => {
    const p = pipa(g, [['load R1', [1, 2, 3, 4, 5]], ['add R2, R1', [3, 4, 5, 6, 7]], ['sub R4, R2', [4, 5, 6, 7, 8]]], 8, 46), a = p(4, 0), b = p(4, 1), c = p(1, 1); g.kotak(c[0], c[1], 300 / 8, 26, '', 'm pp', 0).teks(c[0] + 19, c[1] + 18, 'stall', 'k'); g.panah([[a[0], a[1] + 26], [b[0] + 14, b[1]]], 'a tb').teks(210, 178, 'panah: hasil dikirim langsung ke EX', 'a').teks(210, 198, 'R1 siap di akhir siklus 4, dipakai di siklus 5', 'k');
  });
};
