module.exports = F => {
  F('tertanam-mikrokontroler', 'Isi satu chip ATmega328P', 'Semua yang dibutuhkan ada di dalam satu chip. Program dan data punya **jalan sendiri-sendiri** ke CPU. Itulah arsitektur Harvard, dan karena itu data di flash harus dibaca dengan cara khusus.', [420, 240], g => {
    g.el('rect', { x: 8, y: 8, width: 404, height: 224, rx: 10 }, 'pp n m');
    g.kotak(24, 34, 104, 58, ['Flash 32 KB', 'program'], 'v').kotak(158, 34, 104, 58, ['CPU', '8 bit, 16 MHz'], 'a').kotak(292, 34, 104, 58, ['SRAM 2 KB', 'variabel'], 'w');
    g.panah([[128, 63], [157, 63]], 'v').ukur([263, 63], [291, 63], 'w');
    g.garis([[210, 92], [210, 128]]).garis([[50, 128], [370, 128]], 'tb');
    [['EEPROM', '1 KB'], ['Timer', 'menghitung'], ['ADC', '10 bit'], ['Port I/O', 'kaki chip']].forEach((s, i) => { const x = 24 + i * 95; g.garis([[x + 43, 128], [x + 43, 154]]).kotak(x, 154, 87, 56, s, ''); });
    g.teks(388, 120, 'bus', 'k');
  });
  F('tertanam-mikrokontroler', 'Menyalakan satu bit tanpa mengganggu yang lain', 'Pompa (bit 0) dan buzzer (bit 3) sedang menyala. Operasi OR hanya bisa menyalakan, jadi keduanya **tetap menyala**. Kalau ditulis dengan `=` saja, keduanya ikut padam.', [420, 200], g => {
    const x = 120, l = 34, b = (y, s, k, n, t) => { [...s].forEach((c, i) => g.kotak(x + i * l, y, l, 30, c, k(i, c), 0)); g.teks(x - 10, y + 20, n, t || 'b', 'e'); };
    for (let i = 0; i < 8; i++) g.teks(x + i * l + 17, 16, 7 - i, 'k');
    b(24, '00001001', (i, c) => c === '1' ? 'a' : '', 'PORTB'); b(72, '00100000', (i, c) => c === '1' ? 'w' : '', '1 << 5'); b(130, '00101001', (i, c) => i === 2 ? 'w' : c === '1' ? 'a' : '', 'hasil OR');
    g.garis([[x, 116], [x + 8 * l, 116]], 'tb').teks(x + 2.5 * l, 182, 'LED', 'w').teks(x + 4.5 * l, 182, 'buzzer', 'a').teks(x + 7.5 * l, 182, 'pompa', 'a').teks(44, 114, 'atau', 'k');
  });
  F('tertanam-platform', 'Satu peta alamat di Cortex-M', 'Program, variabel, dan semua periferal tinggal di **satu deretan alamat**. Menulis ke `0x4001080C` berarti mengubah kaki Port A. Alamat yang tidak dihuni siapa pun memicu **hard fault**.', [420, 226], g => {
    [['0x4000 0000', 'Periferal', 'GPIO, ADC, timer', 'a'], ['', 'kosong', '', ''], ['0x2000 0000', 'SRAM 20 KB', 'variabel dan stack', 'w'], ['', 'kosong', '', ''], ['0x0800 0000', 'Flash', 'program', 'v']].forEach(([al, n, s, k], i) => { const t = n === 'kosong' ? 24 : 48, y = [10, 58, 82, 130, 154][i]; g.kotak(106, y, 160, t, '', k || 'n m pp', 0).teks(186, y + (s ? 20 : 17), n, s ? 'b' : 'k'); if (s) g.teks(186, y + 38, s, 'k').teks(100, y + t - 4, al, 'k', 'e'); });
    g.panah([[310, 28], [269, 28]], 'a').teks(315, 25, '0x4001080C', 'k', 's').teks(315, 42, 'pin Port A', 'k', 's').panah([[310, 118], [269, 118]], 'w').teks(315, 115, '0x20000010', 'k', 's').teks(315, 132, 'variabel', 'k', 's').panah([[310, 72], [269, 72]], 'r').teks(315, 77, 'hard fault', 'r', 's');
    g.teks(186, 220, 'alamat makin besar ke atas', 'k');
  });
  F('tertanam-gpio', 'Tombol dengan resistor pull-up', 'Saat tombol dilepas, resistor menarik pin ke 5 V sehingga terbaca 1. Saat ditekan, pin tersambung langsung ke tanah dan terbaca **0**. Tanpa resistor itu pin mengambang dan nilainya acak.', [420, 220], g => {
    [[110, 'dilepas', '1', 0], [310, 'ditekan', '0', 1]].forEach(([x, n, v, t]) => {
      g.teks(x, 18, '5 V', 'k').R([x, 24], [x, 96], ['10k'], 1).titik(x, 96).garis([[x, 96], [x - 44, 96]], t ? 'r' : 'a').kotak(x - 98, 80, 54, 32, 'pin', t ? 'r' : 'a');
      if (t) g.garis([[x, 96], [x, 170]], 'tb').titik(x, 118).titik(x, 148); else g.saklar([x, 96], [x, 170], [], 1);
      g.gnd(x, 170).teks(x - 71, 132, 'terbaca ' + v, t ? 'r' : 'a').teks(x + 24, 138, n, 'b', 's');
    });
  });
  F('tertanam-gpio', 'Satu tekanan, tujuh kali terbaca', 'Logam tombol memantul saat menempel dan saat lepas, dan tiap garis naik dihitung sebagai satu tekanan. Dengan syarat **stabil 3 ms**, hanya satu yang tercatat, terlambat beberapa milidetik.', [420, 164], g => {
    const b = '00000' + '1010110111' + '1'.repeat(44) + '01001110100' + '0'.repeat(18); let st = '0', hit = 0, k = '';
    [...b].forEach(c => { if (c === st) hit = 0; else if (++hit >= 3) { st = c; hit = 0; } k += st; });
    const l = 5.7, x = 86, p = s => s.slice(0, 27) + s.slice(56, 85), c = x + 27 * l;
    g.teks(8, 47, 'kontak', 'r', 's').ombak(x, 54, l, p(b), 'kv r', 30).teks(8, 107, 'disaring', 'a', 's').ombak(x, 114, l, p(k), 'kv a', 30);
    g.el('rect', { x: c - 5, y: 16, width: 10, height: 104, rx: 0 }, 'latar kosong').garis([[c - 8, 32], [c - 2, 16]], 'm').garis([[c + 2, 32], [c + 8, 16]], 'm').garis([[c - 8, 92], [c - 2, 76]], 'm').garis([[c + 2, 92], [c + 8, 76]], 'm');
    const a = x + 5 * l, d = x + k.indexOf('1') * l; g.garis([[a, 14], [a, 130]], 'm pp').garis([[d, 60], [d, 130]], 'm pp').ukur([a, 136], [d, 136], 'm').teks((a + d) / 2 + 10, 154, 'menunggu stabil', 'k').teks(x + 20 * l, 15, 'ditekan', 'k').teks(x + 41 * l, 15, 'dilepas', 'k');
  });
  F('tertanam-gpio', 'PWM: mengatur rata-rata dengan waktu nyala', 'Pin tetap hanya bisa 0 atau 5 V. Yang berubah adalah **berapa lama** ia menyala di setiap periode. LED dan motor hanya merasakan rata-ratanya (garis putus-putus).', [420, 214], g => {
    [[64, '25%', '1,25 V'], [128, '50%', '2,51 V'], [191, '75%', '3,75 V']].forEach(([v, d, r], i) => {
      const y = 50 + i * 62, p = 68, x = 78, t = 34, f = v / 255; let q = `M${x} ${y}`; for (let j = 0; j < 3; j++) q += `V${y - t}H${(x + (j + f) * p).toFixed(1)}V${y}H${x + (j + 1) * p}`;
      g.garis(q, 'kv a').garis([[x, y - t * f], [x + 3 * p + 14, y - t * f]], 'v pp').teks(8, y - 12, d, 'b', 's').teks(x + 3 * p + 20, y - t * f + 5, 'rata-rata ' + r, 'v', 's');
    });
    g.ukur([78, 190], [146, 190], 'm').teks(154, 195, 'satu periode, 1,02 milidetik (976,6 Hz)', 'k', 's');
  });
  F('tertanam-adc-dac', 'ADC menebak seperti bermain tebak angka', 'SAR mencoba setengah rentang dulu, lalu memperkecilnya. Setiap tebakan yang masih **di bawah** masukan disimpan (hijau), yang kelebihan dibuang (merah). Sepuluh tebakan cukup untuk 10 bit.', [420, 228], g => {
    const s = g.sumbu({ x: 40, y: 22, w: 330, h: 150, X: [0, 10], Y: [2, 4], yt: [2, 2.5, 3, 3.5, 4], xt: Array.from({ length: 10 }, (_, i) => [i + 0.5, i + 1]), xl: 'tebakan ke-', yl: 'volt' }); let d = 0;
    s.datar(3.3, 'v pp'); g.teks(376, s.Y(3.3) + 5, '3,30 V', 'v', 's');
    for (let i = 0; i < 10; i++) { const c = d + 5 / 2 ** (i + 1), ok = c <= 3.3; if (ok) d = c; g.garis([[s.X(i + 0.12), s.Y(c)], [s.X(i + 0.88), s.Y(c)]], 'tb ' + (ok ? 'a' : 'r')); if (i < 4) g.teks(s.X(i + 0.5), s.Y(c) + (ok ? 18 : -8), String(+c.toFixed(3)).replace('.', ','), ok ? 'a' : 'r'); }
  });
  F('tertanam-adc-dac', 'Dengung 50 Hz yang menyamar menjadi 2,4 Hz', 'Garis tipis adalah gangguan listrik yang sebenarnya. Kalau dibaca setiap 21 milidetik (titik), yang terlihat adalah **gelombang pelan** yang tidak pernah ada. Menyaringnya harus sebelum ADC.', [420, 170], g => {
    const s = g.sumbu({ x: 12, y: 14, w: 396, h: 116, X: [0, 441], Y: [-1.15, 1.15] }), f = t => Math.sin(2 * Math.PI * 0.05 * t), t = [];
    s.data(Array.from({ length: 883 }, (_, i) => [i / 2, f(i / 2)]), 'tp m'); for (let i = 0; i <= 21; i++) t.push([i * 21, f(i * 21)]);
    s.kurva(t => Math.sin(2 * Math.PI * (0.05 - 1 / 21) * t), 'v').titik(t, 'v'); g.teks(210, 158, 'yang terbaca: satu gelombang dalam 0,42 detik', 'v');
  });
  F('tertanam-interupsi', 'Angka yang tidak pernah ada', 'CPU 8 bit membaca penghitung 16 bit dalam dua langkah. Kalau interupsi menaikkannya **di antara** kedua langkah itu, hasilnya campuran: byte rendah yang lama dan byte tinggi yang baru.', [420, 220], g => {
    const k = (x, y, a, b, n, ka, kb) => g.teks(x + 45, y - 8, n, 'k').kotak(x, y, 45, 34, a, ka || '', 0).kotak(x + 45, y, 45, 34, b, kb || '', 0);
    k(20, 34, '00', 'FF', 'penghitung = 255', '', 'a'); k(20, 146, '01', '00', 'penghitung = 256', 'w', ''); g.panah([[65, 70], [65, 122]], 'w').teks(76, 100, 'interupsi: +1', 'w', 's');
    k(306, 90, '01', 'FF', 'terbaca = 511', 'w', 'a');
    g.panah([[111, 51], [372, 51], [372, 72]], 'a').teks(236, 42, '1. baca byte rendah', 'a').panah([[111, 163], [328, 163], [328, 126]], 'w').teks(214, 182, '2. baca byte tinggi', 'w'); g.teks(210, 212, 'Obatnya: matikan interupsi sebentar saat menyalin', 'k');
  });
  F('tertanam-interupsi', 'Ring buffer', 'ISR menaruh data di `kepala` lalu memajukannya. Program utama mengambil dari `ekor`. Masing-masing indeks hanya punya **satu penulis**, jadi keduanya bisa bekerja tanpa saling mengunci.', [420, 236], g => {
    const X = 210, Y = 116, R = 92, r = 50, isi = { 1: 'W', 2: 'A', 3: 'D' }, P = (a, q) => [X + q * Math.cos(a), Y + q * Math.sin(a)];
    for (let i = 0; i < 8; i++) { const a = (i / 8 - 0.5) * 2 * Math.PI, b = a + Math.PI / 4, [p, q, u, v] = [P(a, R), P(b, R), P(b, r), P(a, r)].map(z => z.map(n => n.toFixed(1)).join(' ')); g.garis(`M${p}A${R} ${R} 0 0 1 ${q}L${u}A${r} ${r} 0 0 0 ${v}Z`, 'isi ' + (isi[i] ? 'a' : '')); const m = P((a + b) / 2, 71); g.teks(m[0], m[1] + 5, isi[i] || i, isi[i] ? 'b' : 'k'); }
    const e = P((1.5 / 8 - 0.5) * 2 * Math.PI, R + 4), h = P((4.5 / 8 - 0.5) * 2 * Math.PI, R + 4);
    g.panah([[112, 26], e], 'v').teks(106, 24, 'ekor', 'v', 'e').teks(106, 41, 'diambil program', 'k', 'e').panah([[336, 176], h], 'w').teks(342, 180, 'kepala', 'w', 's').teks(330, 198, 'diisi ISR', 'k', 's').lengkung([184, 116], [236, 112], 26, 'm').teks(210, 138, 'arah maju', 'k');
  });
  F('tertanam-penjadwalan', 'Tiga tugas berbagi satu CPU', 'Yang periodenya paling pendek selalu didahulukan. Tugas "tampil" disela dua kali dan baru selesai di milidetik ke-10, masih **sebelum tenggatnya** di 12. Perhitungan waktu respons memberi angka yang sama.', [420, 196], g => {
    const T = [['tombol', 1, 4, 'a'], ['sensor', 2, 6, 'v'], ['tampil', 3, 12, 'w']], x = 78, l = 27, sisa = [0, 0, 0];
    for (let t = 0; t <= 12; t += 2) g.garis([[x + t * l, 14], [x + t * l, 152]], 'kisi').teks(x + t * l, 170, t, 'k');
    T.forEach(([n], i) => g.teks(8, 42 + i * 46, n, 'b', 's').garis([[x, 52 + i * 46], [x + 12 * l, 52 + i * 46]], 'm tp'));
    const jejak = []; for (let t = 0; t < 12; t++) { T.forEach((q, i) => { if (t % q[2] === 0) { sisa[i] = q[1]; g.panah([[x + t * l + 0.5, 10 + i * 46], [x + t * l + 0.5, 27 + i * 46]], 'm'); } }); const i = sisa.findIndex(s => s > 0); if (i >= 0) { sisa[i]--; const j = jejak[jejak.length - 1]; if (j && j[0] === i && j[2] === t) j[2]++; else jejak.push([i, t, t + 1]); } }
    jejak.forEach(([i, a, b]) => g.el('rect', { x: x + a * l, y: 28 + i * 46, width: (b - a) * l, height: 24, rx: 2 }, T[i][3]));
    g.teks(240, 190, 'milidetik; panah = tugas tiba', 'k');
  });
  F('tertanam-penjadwalan', 'Inversi prioritas', 'Tugas penting H menunggu kunci yang dipegang L. Lalu M, yang tidak ada urusannya, menyela L. Akibatnya H **menunggu M**, padahal M kurang penting. Pewarisan prioritas menaikkan L sementara supaya M tidak bisa menyela.', [420, 180], g => {
    const x = 70, r = (a, b, i, k, s) => { g.kotak(x + a, 20 + i * 44, b - a, 28, s || '', k, 2); };
    [['H', 'r'], ['M', 'w'], ['L', 'a']].forEach(([n], i) => g.teks(20, 39 + i * 44, n, 'b').garis([[x, 48 + i * 44], [x + 336, 48 + i * 44]], 'm tp').teks(36, 39 + i * 44, ['tinggi', 'sedang', 'rendah'][i], 'k', 's'));
    r(24, 64, 2, 'a', ''); r(64, 88, 0, 'r', ''); r(88, 118, 2, 'a', ''); r(118, 232, 1, 'w', 'menyela'); r(232, 262, 2, 'a', ''); r(262, 326, 0, 'r', 'jalan');
    g.garis([[x + 88, 34], [x + 262, 34]], 'r pp').teks(x + 175, 26, 'H tertahan', 'r').teks(x + 44, 160, 'L pegang kunci', 'k').teks(x + 247, 160, 'kunci dilepas', 'k');
  });
  F('tertanam-sumber-daya', 'Tidur, bangun sebentar, tidur lagi', 'Aktif terus memakan 15 mA. Kalau hanya bangun 200 milidetik setiap detik, rata-ratanya **3,08 mA**, dan baterai yang sama bertahan 27 hari, bukan 5,6 hari.', [420, 206], g => {
    const s = g.sumbu({ x: 42, y: 24, w: 292, h: 126, X: [0, 4], Y: [0, 19], yt: [0, 5, 10, 15], xt: [0, 1, 2, 3, 4], xl: 'waktu (detik)', yl: 'mA' }); let d = `M${s.X(0)} ${s.Y(0.1)}`;
    for (let i = 0; i < 4; i++) d += `V${s.Y(15)}H${s.X(i + 0.2)}V${s.Y(0.1)}H${s.X(i + 1)}`; g.garis(d, 'kv a').garis([[s.X(0), s.Y(3.08)], [s.X(4), s.Y(3.08)]], 'v pp').teks(s.X(4) + 8, s.Y(3.08) - 4, 'rata-rata', 'v', 's').teks(s.X(4) + 8, s.Y(3.08) + 14, '3,08 mA', 'v', 's').teks(s.X(0) + 6, s.Y(15) - 8, 'aktif 15 mA', 'a', 's').teks(s.X(0.6), s.Y(0.1) - 6, 'tidur', 'k');
  });
  F('tertanam-rancangan', 'Alarm kendaraan sebagai mesin keadaan', 'Satu getaran hanya membuatnya waspada, jadi seekor kucing tidak membangunkan tetangga. Sirene baru berbunyi kalau getarannya **berulang** atau kendaraannya bergerak. Pemilik bisa mematikannya dari keadaan mana pun.', [420, 262], g => {
    const k = (x, y, s, c) => g.kotak(x, y, 92, 38, s, c, 19);
    k(14, 40, 'mati', 'm'); k(164, 40, 'siaga', 'a'); k(314, 40, 'waspada', 'w'); k(239, 176, 'sirene', 'r');
    g.panah([[106, 52], [163, 52]]).teks(134, 45, 'kunci', 'k').panah([[164, 68], [107, 68]], 'm').teks(135, 86, 'pemilik', 'k');
    g.panah([[256, 52], [313, 52]]).teks(285, 45, 'getar', 'k').panah([[314, 68], [257, 68]]).teks(285, 86, 'tenang', 'k');
    g.panah([[362, 78], [318, 175]], 'r').teks(352, 140, 'getar lagi', 'k', 's').teks(346, 156, 'atau gerak', 'k', 's').panah([[222, 78], [268, 175]], 'r').teks(254, 128, 'gerak', 'k', 's').panah([[242, 180], [198, 79]]).teks(204, 150, 'habis waktu', 'k', 'e');
    g.teks(210, 250, 'tombol pemilik: dari semua keadaan kembali ke mati', 'k');
  });
  F('tertanam-komunikasi', "Huruf 'A' di kabel UART", 'Kabel yang diam bernilai 1. Satu bit mulai (0) memberi tahu penerima untuk mulai menghitung, lalu delapan bit data dikirim **dari yang terkecil**, dan ditutup bit henti. Pada 9600 baud semuanya butuh 1,04 milidetik.', [420, 168], g => {
    const b = '1010000010' + '11', x = 26, l = 31; for (let i = 1; i <= 11; i++) g.garis([[x + i * l, 26], [x + i * l, 92]], 'm pp');
    g.el('rect', { x: x + l, y: 36, width: l, height: 50, rx: 0 }, 'w tp').el('rect', { x: x + 10 * l, y: 36, width: l, height: 50, rx: 0 }, 'v tp').ombak(x, 80, l, '1' + '0' + '10000010' + '1' + '1', 'kv a', 38);
    [...'10000010'].forEach((c, i) => g.teks(x + (i + 2.5) * l, 110, c, 'b')); g.teks(x + 1.5 * l, 110, 'mulai', 'w').teks(x + 10.5 * l, 110, 'henti', 'v').ukur([x + 2 * l, 124], [x + 10 * l, 124], 'm').teks(x + 6 * l, 142, '8 bit data, dibaca terbalik: 0100 0001 = 0x41', 'k').teks(x + 1.5 * l, 20, '104 µs', 'k');
  });
  F('tertanam-komunikasi', 'Banyak alat di dua kabel: I2C', 'Semua alat menempel di kabel yang sama dan dibedakan oleh **alamatnya**. Alat hanya bisa menarik kabel ke 0. Resistor pull-up-lah yang mengembalikannya ke 1.', [420, 222], g => {
    g.kotak(10, 128, 124, 58, ['Mikrokontroler', 'pengatur'], 'a').kotak(166, 128, 104, 58, ['Layar OLED', 'alamat 0x3C'], '').kotak(304, 128, 104, 58, ['Sensor suhu', 'alamat 0x76'], '');
    g.garis([[40, 70], [386, 70]], 'v tb').garis([[40, 98], [386, 98]], 'w tb').teks(34, 75, 'SDA', 'v', 'e').teks(34, 103, 'SCL', 'w', 'e');
    [[52, 88], [204, 236], [342, 374]].forEach(([a, b]) => g.garis([[a, 70], [a, 128]], 'v').titik(a, 70, 'v').garis([[b, 98], [b, 128]], 'w').titik(b, 98, 'w'));
    g.R([112, 14], [112, 62], ['4k7'], -1).garis([[112, 62], [112, 70]]).R([150, 14], [150, 62], ['4k7'], 1).garis([[150, 62], [150, 98]]).titik(112, 70, 'v').titik(150, 98, 'w').garis([[100, 14], [162, 14]]).teks(170, 19, '3,3 V', 'k', 's').teks(210, 212, 'GND semua alat juga harus tersambung', 'k');
  });
  F('tertanam-dma', 'Data mengalir tanpa CPU', 'Timer menyuruh ADC mengukur, ADC memanggil DMA, dan DMA menaruh hasilnya di memori. CPU **baru dipanggil** saat separuh buffer penuh, sekali untuk ratusan data.', [420, 200], g => {
    [['Timer', 'irama'], ['ADC', 'mengukur'], ['DMA', 'memindahkan']].forEach((s, i) => { g.kotak(6 + i * 110, 26, 92, 50, s, i === 2 ? 'a' : ''); if (i) g.panah([[-12 + i * 110, 51], [5 + i * 110, 51]]); });
    g.sel(268, 118, 36, 34, ['', '', '', ''], { 0: 'v', 1: 'v', 2: 'w', 3: 'w' }).panah([[318, 51], [350, 51], [350, 117]], 'a').teks(302, 172, 'separuh A', 'v').teks(376, 172, 'separuh B', 'w').teks(358, 98, 'memori', 'k', 's');
    g.kotak(48, 110, 104, 50, ['CPU', 'mengolah A'], 'v').panah([[267, 135], [153, 135]], 'v').teks(207, 126, 'A penuh!', 'v').teks(207, 192, 'selagi CPU mengolah A, DMA mengisi B', 'k');
  });
};
