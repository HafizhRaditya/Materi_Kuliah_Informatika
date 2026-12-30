module.exports = F => {
  F('iot-arsitektur', 'Perjalanan satu bacaan suhu', 'Data naik dari sensor sampai ke layar ponsel, dan perintah turun lewat jalan yang sama. Keputusan yang harus cepat, seperti mematikan pompa, **tidak ikut perjalanan ini**: alatnya sendiri yang memutuskan.', [420, 270], g => {
    [['Aplikasi', 'dasbor dan notifikasi', 'v'], ['Pengolahan', 'basis data, aturan', 'v'], ['Pesan', 'broker MQTT', 'w'], ['Jaringan', 'Wi-Fi, LoRa, gateway', ''], ['Perangkat', 'sensor, ESP32, pompa', 'a']].forEach(([n, s, k], i) => { const y = 8 + i * 52; g.kotak(108, y, 204, 42, '', k).teks(210, y + 18, n, 'b').teks(210, y + 35, s, 'k'); if (i) g.garis([[210, y - 10], [210, y]], 'm'); });
    g.panah([[86, 246], [86, 14]], 'a').teks(78, 120, 'data', 'a', 'e').teks(78, 137, 'naik', 'a', 'e').panah([[334, 14], [334, 246]], 'w').teks(342, 120, 'perintah', 'w', 's').teks(342, 137, 'turun', 'w', 's');
  });
  F('iot-arsitektur', 'Mesin keadaan di dalam alat', 'Alat yang andal selalu tahu ia sedang di keadaan mana. Setiap keadaan punya **batas waktu**, jadi tidak ada tempat untuk macet selamanya. Kalau sambungannya putus, bacaannya disimpan dulu.', [420, 180], g => {
    const k = (x, y, w, s, c) => g.kotak(x, y, w, 38, s, c, 19); k(8, 34, 84, 'mulai', ''); k(150, 34, 116, 'menyambung', 'w'); k(322, 34, 90, 'bekerja', 'a'); k(236, 122, 84, 'putus', 'r');
    g.panah([[92, 53], [149, 53]]).panah([[266, 53], [321, 53]], 'a').teks(294, 44, 'berhasil', 'k').panah([[362, 72], [312, 124]], 'r').teks(350, 104, 'sinyal', 'k', 's').teks(350, 120, 'hilang', 'k', 's').panah([[250, 122], [220, 73]], 'w').teks(222, 106, 'coba lagi', 'k', 'e').teks(138, 145, 'data disimpan di alat', 'k');
  });
  F('iot-sensor', 'Akurat dan presisi itu berbeda', 'Titik tengahnya adalah suhu yang sebenarnya. Sensor A selalu memberi angka yang hampir sama, tetapi **sama-sama salah**. Kesalahan seperti itu bisa dihapus dengan kalibrasi. Sebaran sensor B dikurangi dengan merata-ratakan.', [420, 190], g => {
    const s = [[0.35, 0.8], [-0.7, 0.2], [0.75, -0.35], [-0.3, -0.85], [0.1, 0.25], [-0.85, -0.5], [0.6, 0.55], [-0.2, 0.7], [0.3, -0.55], [-0.45, -0.1]];
    [[74, 'Sensor A', 'presisi, tidak akurat', 24, -26, 8, 'w'], [210, 'Sensor B', 'akurat, tidak presisi', 0, 0, 42, 'v'], [346, 'Sensor C', 'akurat dan presisi', 2, -2, 8, 'a']].forEach(([x, n, k, dx, dy, r, c]) => { [54, 36, 18].forEach(q => g.el('circle', { cx: x, cy: 62, r: q }, 'n m tp')); g.titik(x, 62, 'r'); s.forEach(([a, b]) => g.el('circle', { cx: x + dx + a * r, cy: 62 + dy + b * r, r: 3 }, 'u ' + c)); g.teks(x, 142, n, 'b').teks(x, 160, k, 'k'); });
    g.teks(74, 180, 'rata-rata 26,81', 'k').teks(210, 180, 'rata-rata 25,01', 'k').teks(346, 180, 'rata-rata 25,10', 'k');
  });
  F('iot-mqtt', 'Semua lewat broker', 'Sensor tidak tahu siapa yang membaca datanya, dan ponsel tidak tahu alamat sensornya. Keduanya hanya kenal **nama topik**. Menambah pembaca baru tidak mengubah alatnya sama sekali.', [420, 208], g => {
    g.kotak(158, 66, 104, 76, ['Broker', 'mencocokkan topik'].slice(0, 1), 'w').teks(210, 126, 'cocokkan topik', 'k');
    g.kotak(8, 18, 92, 46, ['Sensor 1', 'lahan1/suhu'], 'a').kotak(8, 144, 92, 46, ['Sensor 2', 'lahan2/suhu'], 'a').kotak(320, 8, 92, 46, ['Dasbor', '+/suhu'], 'v').kotak(320, 81, 92, 46, ['Ponsel', 'lahan1/#'], 'v').kotak(320, 154, 92, 46, ['Basis data', '#'], 'v');
    g.panah([[100, 41], [157, 86]], 'a').panah([[100, 167], [157, 122]], 'a').panah([[262, 82], [319, 34]], 'v').panah([[262, 104], [319, 104]], 'v').panah([[262, 126], [319, 176]], 'v').teks(122, 102, 'terbitkan', 'k').teks(290, 38, 'langganan', 'k', 'e');
  });
  F('iot-mqtt', 'Tiga tingkat jaminan', 'QoS 0 mengirim lalu melupakannya. QoS 1 mengulang sampai ada jawaban, jadi bisa **sampai dua kali**. QoS 2 butuh empat pesan bolak-balik untuk memastikan tepat sekali.', [420, 210], g => {
    [[14, 'QoS 0', [['data', 1]], 'paling banyak 1x'], [152, 'QoS 1', [['data', 1], ['PUBACK', 0]], 'minimal 1x'], [290, 'QoS 2', [['data', 1], ['PUBREC', 0], ['PUBREL', 1], ['PUBCOMP', 0]], 'tepat 1x']].forEach(([x, n, p, j]) => {
      const a = x + 12, b = x + 104; g.teks(x + 58, 16, n, 'b').teks(a, 36, 'alat', 'k').teks(b, 36, 'broker', 'k').garis([[a, 44], [a, 180]], 'm').garis([[b, 44], [b, 180]], 'm');
      p.forEach(([s, t], i) => { const y = 66 + i * 31; g.panah(t ? [[a, y], [b - 1, y + 7]] : [[b, y], [a + 1, y + 7]], t ? 'a' : 'v').teks((a + b) / 2, y - 3, s, 'k'); }); g.teks(x + 58, 202, j, 'a');
    });
  });
  F('iot-api', 'Jawaban yang hilang di jalan', 'Alat tidak bisa membedakan "server tidak menerima" dari "jawabannya hilang", jadi ia mengirim ulang. Dengan **nomor kiriman yang sama**, server tahu itu ulangan dan tidak menyimpannya dua kali.', [420, 236], g => {
    g.kotak(20, 8, 80, 30, 'alat', 'a').kotak(320, 8, 80, 30, 'server', 'v').garis([[60, 38], [60, 226]], 'm').garis([[360, 38], [360, 226]], 'm');
    g.panah([[60, 62], [359, 76]], 'a').teks(200, 58, 'bacaan, nomor 57', 'a').teks(352, 98, 'disimpan', 'k', 'e').panah([[360, 108], [216, 116]], 'r').garis('M204 110L216 124M216 110L204 124', 'r').teks(130, 122, 'jawaban hilang', 'r');
    g.teks(68, 150, 'tidak ada kabar', 'k', 's').panah([[60, 164], [359, 178]], 'a').teks(230, 160, 'ulangi, nomor 57', 'a').panah([[360, 202], [61, 216]], 'v').teks(210, 200, 'sudah ada, anggap berhasil', 'v');
  });
  F('iot-nirkabel', 'Jauh, cepat, hemat: tidak bisa ketiganya', 'Setiap teknologi memilih tempatnya sendiri. LoRa sangat jauh dan hemat, tetapi **sangat pelan**. Wi-Fi sebaliknya. Pilih dari jarak dan ukuran datanya, bukan dari yang paling terkenal.', [420, 262], g => {
    const s = g.sumbu({ x: 66, y: 24, w: 340, h: 186, X: [10, 20000], Y: [2, 8], logx: 1, xt: [[10, '10 m'], [100, '100 m'], [1000, '1 km'], [10000, '10 km']], yt: [[3, '1 kbps'], [4, '10'], [5, '100'], [6, '1 Mbps'], [7, '10'], [8, '100']], xl: 'jangkauan' });
    const k = (a, b, c, d, n, w, y) => { const x = s.X(a); g.el('rect', { x, y: s.Y(d), width: s.X(b) - x, height: s.Y(c) - s.Y(d), rx: 8 }, w).teks((x + s.X(b)) / 2, y || (s.Y(c) + s.Y(d)) / 2 + 5, n, 'b'); };
    k(30, 100, 7, 7.9, 'Wi-Fi', 'v'); k(10, 100, 5.8, 6.5, 'BLE', 'a'); k(10, 100, 5, 5.7, 'Zigbee', 'a'); k(2000, 15000, 2.5, 3.7, 'LoRaWAN', 'w'); k(1000, 15000, 4.3, 6, 'NB-IoT, LTE-M', ''); k(1000, 15000, 6.6, 7.7, '4G', 'r');
  });
  F('iot-nirkabel', 'Bintang dan jala', 'Pada bintang, semua alat bicara langsung ke gateway dan boleh **tidur kapan saja**. Pada jala, alat saling meneruskan sehingga menjangkau lebih jauh, tetapi alat perantaranya harus selalu bangun.', [420, 190], g => {
    const G = (x, y) => g.kotak(x - 36, y - 15, 72, 30, 'gateway', 'v'), n = (x, y, k) => g.bulat(x, y, 10, '', k);
    const b = [[30, 46], [104, 24], [176, 48], [182, 124], [104, 150], [28, 120]]; b.forEach(p => g.garis([p, [104, 86]], 'm')); G(104, 86); b.forEach(p => n(p[0], p[1], 'a'));
    const j = { a: [296, 86], b: [344, 48], c: [346, 122], d: [398, 26], e: [402, 84], f: [396, 146] }; [['g', 'a'], ['a', 'b'], ['a', 'c'], ['b', 'd'], ['b', 'e'], ['c', 'e'], ['c', 'f']].forEach(([p, q]) => g.garis([j[p] || [286, 86], j[q]], 'm')); G(250, 86); Object.keys(j).forEach(q => n(j[q][0], j[q][1], 'abc'.includes(q) ? 'w' : 'a'));
    g.teks(104, 182, 'bintang', 'b').teks(326, 182, 'jala', 'b');
  });
  F('iot-baterai', 'Ke mana perginya isi baterai', 'Pada papan pengembangan, hampir semuanya habis **saat tidur**, karena LED dan pengubah tegangannya tidak ikut tidur. Sesudah papannya dirapikan, yang paling mahal justru menyambung ke Wi-Fi.', [420, 196], g => {
    const w = 386, x0 = 16; [['Papan pengembangan: 15 hari', 5, 40], ['Papan dirapikan: 517 hari', 0.012, 118]].forEach(([n, tidur, y]) => {
      const m = [['tidur', tidur * 3596, 'm'], ['menyambung', 360, 'v'], ['mengirim', 90, 'w'], ['membaca', 20, 'a']], t = m.reduce((s, q) => s + q[1], 0); let x = x0; g.teks(x0, y - 10, n, 'b', 's');
      m.forEach(([s, v, k]) => { const l = v / t * w; g.el('rect', { x, y, width: l, height: 34, rx: 0 }, k); if (l > 36) g.teks(x + l / 2, y + 22, Math.round(v / t * 100) + '%', ''); x += l; });
    });
    [['m', 'tidur', 16], ['v', 'menyambung Wi-Fi', 86], ['w', 'mengirim', 232], ['a', 'membaca', 326]].forEach(([k, s, x]) => g.el('rect', { x, y: 174, width: 13, height: 13, rx: 2 }, k).teks(x + 19, 185, s, 'k', 's'));
  });
  F('iot-data', 'Rata-rata menyembunyikan lonjakan', 'Selama dua menit suhunya mencapai 58 derajat, tetapi rata-rata jam itu hanya 29,8. Simpan juga **yang terendah dan tertinggi**, supaya kejadian seperti ini tetap terlihat di grafik.', [420, 214], g => {
    const s = g.sumbu({ x: 40, y: 24, w: 292, h: 132, X: [0, 60], Y: [20, 62], yt: [20, 30, 40, 50, 60], xt: [0, 15, 30, 45, 60], xl: 'menit sesudah pukul 11.00', yl: '°C' }), t = [];
    for (let m = 0; m < 60; m++) t.push([m, m === 40 || m === 41 ? 58 : 27 + 3 * Math.sin((m + 660 - 540) / 1440 * 2 * Math.PI) + 0.18 * Math.sin(m * 2.3)]);
    s.data(t, 'v'); g.garis([[s.X(0), s.Y(29.8)], [s.X(60), s.Y(29.8)]], 'w pp').el('rect', { x: 352, y: s.Y(58), width: 22, height: s.Y(28.4) - s.Y(58), rx: 3 }, 'a').garis([[346, s.Y(29.8)], [380, s.Y(29.8)]], 'w tb'); g.teks(382, s.Y(58) + 6, '58,0', 'a', 's').teks(384, s.Y(29.8) - 4, '29,8', 'w', 's').teks(384, s.Y(28.4) + 14, '28,4', 'a', 's').teks(366, 174, '1 jam', 'k');
  });
  F('iot-data', 'Batas nyala dan batas mati dibuat berbeda', 'Dengan satu batas di 32, alarm berbunyi setiap kali suhunya bergoyang di sekitarnya. Dengan mati di **30,5**, ia berbunyi sekali dan diam sesudah suhunya benar-benar turun.', [420, 232], g => {
    const s = g.sumbu({ x: 96, y: 12, w: 310, h: 110, X: [0, 100], Y: [28, 34], yt: [30, 32, 34] }), v = m => 29.4 + 3 * Math.sin(m / 100 * Math.PI) ** 1.4 + 0.42 * Math.sin(m * 0.72) + 0.22 * Math.sin(m * 1.9), a = [], b = []; let p = 0;
    for (let m = 0; m < 100; m += 0.5) { const x = v(m); a.push(x > 32 ? 1 : 0); p = x > 32 ? 1 : x < 30.5 ? 0 : p; b.push(p); }
    s.datar(32, 'r pp').datar(30.5, 'm pp').kurva(v, 'v', 200); const naik = z => z.filter((q, i) => q && !z[i - 1]).length;
    g.teks(8, 160, 'satu batas', 'r', 's').ombak(96, 164, 1.55, a.join(''), 'kv r', 20).teks(8, 210, 'dua batas', 'a', 's').ombak(96, 214, 1.55, b.join(''), 'kv a', 20).teks(8, 177, naik(a) + ' kali bunyi', 'k', 's').teks(8, 227, naik(b) + ' kali bunyi', 'k', 's');
  });
  F('iot-aman', 'Pembaruan dengan dua ruang', 'Program baru ditulis ke ruang yang **sedang tidak dipakai**. Kalau listrik padam di tengah jalan, atau program barunya ternyata rusak, alat tinggal menyala dari ruang lama.', [420, 214], g => {
    [[10, '1. Unduh ke B', 'v1', 'baru', 'a', 'w', 'jalan', 'ditulis'], [152, '2. Coba B sekali', 'v1', 'v2', 'm', 'v', 'cadangan', 'diperiksa'], [294, '3. B dikukuhkan', 'v1', 'v2', 'm', 'a', 'cadangan', 'jalan']].forEach(([x, n, a, b, ka, kb, sa, sb], i) => {
      g.teks(x + 58, 18, n, 'b').kotak(x, 32, 116, 44, ['A: ' + a, sa], ka).kotak(x, 84, 116, 44, ['B: ' + b, sb], kb); if (i) g.panah([[x - 24, 80], [x - 3, 80]]); });
    g.panah([[210, 128], [210, 168], [69, 168], [69, 130]], 'r').teks(140, 160, 'gagal: kembali ke A', 'r').teks(210, 204, 'tanda tangan dan nomor versinya diperiksa sebelum dijalankan', 'k');
  });
};
