module.exports = F => {
  F('elka-hukum', 'Pembagi tegangan', 'Dua resistor yang sama besar membagi 5 V menjadi dua. Alat yang membaca Vout ikut menyedot arus: makin kecil hambatannya, makin **turun Vout-nya**. Dengan beban 1k, 2,5 V tinggal 0,417 V.', [420, 236], g => {
    g.bat([70, 200], [70, 36], ['5 V'], -1).garis([[70, 36], [190, 36]]).garis([[70, 200], [330, 200]]);
    g.R([190, 36], [190, 118], ['R1 = 10k', 'turun 2,5 V']).R([190, 118], [190, 200], ['R2 = 10k', 'turun 2,5 V']);
    g.titik(190, 118).titik(190, 200).garis([[190, 118], [330, 118]], 'a').R([330, 118], [330, 200], ['beban'], 1);
    g.teks(330, 106, 'Vout: 2,5 V tanpa beban', 'a').gnd(190, 200).panah([[96, 26], [140, 26]], 'a').teks(118, 16, 'arus', 'a');
  });
  F('elka-hukum', 'Seri dan paralel', 'Pada susunan seri, arusnya sama dan tegangannya terbagi. Pada susunan paralel, tegangannya sama dan arusnya terbagi, sehingga hambatan gabungannya **lebih kecil** dari yang terkecil.', [420, 150], g => {
    g.R([14, 70], [104, 70], ['1k']).R([104, 70], [194, 70], ['1k']).panah([[12, 92], [60, 92]], 'a').teks(104, 97, 'arus sama', 'a').panah([[148, 92], [196, 92]], 'a').teks(104, 134, 'gabungan 2k', 'b');
    g.garis([[236, 70], [266, 70]]).garis([[376, 70], [408, 70]]).R([266, 40], [376, 40], ['1k']).R([266, 100], [376, 100], ['1k'], -1).garis([[266, 40], [266, 100]]).garis([[376, 40], [376, 100]]).titik(266, 70).titik(376, 70);
    g.teks(321, 75, 'tegangan sama', 'a').teks(321, 146, 'gabungan 500 Ω', 'b');
  });
  F('elka-thevenin', 'Menyederhanakan rangkaian menurut Thevenin', 'Dilihat dari dua ujung bebannya, pembagi 10k–10k di 5 V tidak bisa dibedakan dari satu sumber 2,5 V dengan hambatan dalam 5k. Beban 5k langsung terlihat akan mendapat **setengahnya, 1,25 V**.', [420, 220], g => {
    g.bat([48, 176], [48, 44], ['5 V'], -1).garis([[48, 44], [112, 44]]).garis([[48, 176], [168, 176]]).R([112, 44], [112, 110], ['10k']).R([112, 110], [112, 176], ['10k']).titik(112, 110).titik(112, 176).garis([[112, 110], [168, 110]]);
    g.bulat(171, 110, 3.5, '', 'n').bulat(171, 176, 3.5, '', 'n');
    g.panah([[186, 143], [226, 143]], 'a').teks(206, 131, 'setara', 'a');
    g.bat([300, 176], [300, 80], ['2,5 V'], -1).garis([[300, 80], [300, 72], [304, 72]]).R([304, 72], [384, 72], ['5k']).garis([[300, 176], [384, 176]]).bulat(388, 72, 3.5, '', 'n').bulat(388, 176, 3.5, '', 'n');
    g.teks(300, 30, 'Vth dan Rth', 'b').teks(94, 24, 'rangkaian asli', 'b').teks(356, 128, 'beban', 'k').ukur([388, 84], [388, 164], 'm').teks(210, 208, 'Rth: sumber dimatikan, 10k sejajar 10k = 5k', 'k');
  });
  F('elka-transien', 'Kapasitor 1.000 µF diisi lewat 10k', 'Awalnya tegangannya naik cepat, lalu makin pelan. Sesudah satu konstanta waktu (τ = R × C = 10 detik) baru **63,2%**, dan sesudah 5τ dianggap penuh.', [420, 292], g => {
    g.saklar([64, 34], [120, 34], []).R([120, 34], [200, 34], ['10k']).garis([[200, 34], [270, 34]]).C([270, 34], [270, 88], ['1.000 µF']).bat([64, 88], [64, 34], ['5 V'], -1).garis([[64, 88], [270, 88]]);
    const s = g.sumbu({ x: 48, y: 122, w: 356, h: 122, X: [0, 50], Y: [0, 5], xt: [0, 10, 20, 30, 40, 50], yt: [0, 2.5, 5], xl: 'waktu (detik)' });
    s.kurva(t => 5 * (1 - Math.exp(-t / 10)), 'a');
    g.garis([[s.X(10), s.Y(0)], [s.X(10), s.Y(3.161)], [s.X(0), s.Y(3.161)]], 'v pp'); s.titik([[10, 3.161]], 'v');
    g.teks(s.X(10) + 12, s.Y(3.161) + 16, '1τ: 3,16 V (63,2%)', 'v', 's');
  });
  F('elka-transien', 'Redaman pada rangkaian RLC', 'L = 10 mH dan C = 1 µF diberi lompatan 5 V. Hambatan kecil membuat tegangannya melonjak sampai 8,65 V lalu bergoyang. Pada 200 Ω ia sampai paling cepat **tanpa melewati target**.', [420, 250], g => {
    const s = g.sumbu({ x: 40, y: 20, w: 366, h: 174, X: [0, 2], Y: [0, 10], xt: [0, 0.5, 1, 1.5, 2], yt: [0, 5, 10], xl: 'waktu (milidetik)' }), w0 = 1e4;
    const y = (z, t) => { t /= 1000; if (z < 1) { const d = w0 * Math.sqrt(1 - z * z); return 5 * (1 - Math.exp(-z * w0 * t) * (Math.cos(d * t) + z * w0 / d * Math.sin(d * t))); } if (z === 1) return 5 * (1 - Math.exp(-w0 * t) * (1 + w0 * t)); const q = Math.sqrt(z * z - 1), a = w0 * (z - q), b = w0 * (z + q); return 5 * (1 - (b * Math.exp(-a * t) - a * Math.exp(-b * t)) / (b - a)); };
    s.kurva(t => y(5, t), 'w'); s.kurva(t => y(0.1, t), 'v pp', 300); s.kurva(t => y(1, t), 'a');
    [['v pp', 'R 20 Ω: bergoyang'], ['a', 'R 200 Ω: paling pas'], ['w', 'R 1.000 Ω: merayap']].forEach(([k, t], i) => { g.garis([[238, 146 + i * 18], [262, 146 + i * 18]], 'kv ' + k).teks(270, 151 + i * 18, t, 'k', 's'); });
  });
  F('elka-dioda', 'Penyearah jembatan dan kapasitor perata', 'Arah arus trafo bolak-balik, tetapi keempat dioda selalu mengarahkannya ke rel atas. Pada tiap setengah gelombang **dua dioda bekerja**, jadi tegangannya berkurang 1,4 V.', [420, 226], g => {
    const T = [118, 30], B = [118, 186], L = [40, 108], R = [196, 108];
    g.D(L, T, []).D(R, T, []).D(B, L, []).D(B, R, []).ac(L, R, []).teks(118, 140, '12 V AC', 'k');
    [T, B, L, R].forEach(p => g.titik(...p));
    g.garis([T, [370, 30]], 'a').garis([B, [370, 186]]).C([268, 30], [268, 186], ['C']).R([370, 30], [370, 186], ['beban'], -1).titik(268, 30).titik(268, 186).gnd(268, 186);
    g.teks(318, 20, '+ 15,6 V puncak', 'a');
  });
  F('elka-dioda', 'Tegangan sesudah diratakan', 'Garis putus-putus adalah hasil penyearah saja. Kapasitor 3.300 µF mengisi celahnya, sehingga yang tersisa hanya **riak** 1,3 V, seratus kali per detik.', [420, 236], g => {
    const s = g.sumbu({ x: 40, y: 16, w: 366, h: 164, X: [0, 40], Y: [0, 20], xt: [0, 10, 20, 30, 40], yt: [0, 10, 20], xl: 'waktu (milidetik)' });
    const m = t => Math.max(Math.abs(17 * Math.sin(2 * Math.PI * 0.05 * t)) - 1.4, 0); let v = 15.6; const d = [];
    for (let t = -20; t <= 40; t += 0.05) { v = Math.max(m(t), v - 0.5 / 3.3e-3 * 0.05e-3); if (t >= 0) d.push([t, v]); }
    s.kurva(m, 'm pp', 400); s.data(d.filter((_, i) => i % 3 === 0), 'a'); g.teks(s.X(22), 30, 'sesudah kapasitor', 'a').teks(s.X(15), 150, 'tanpa kapasitor', 'k h');
  });
  F('elka-transistor', 'Pin kecil menyalakan motor besar', 'Pin mikrokontroler hanya mengatur **gate**. Arus motornya lewat jalur lain: dari 12 V, melalui motor dan MOSFET, ke ground. Dioda memberi jalan memutar bagi arus motor saat dimatikan.', [420, 260], g => {
    const q = g.nmos(268, 172);
    g.garis([[280, 22], [280, 44]]).garis([[280, 44], [280, 60]]).bulat(280, 80, 20, 'M').garis([[280, 100], [280, 136]]).garis([q.s, [280, 224]]).gnd(280, 224);
    g.garis([[280, 44], [350, 44], [350, 60]]).D([350, 116], [350, 58], ['dioda']).garis([[350, 116], [280, 116]]).titik(280, 44).titik(280, 116).teks(280, 14, '12 V', 'b');
    g.kotak(16, 148, 92, 48, ['Pin', '3,3 V'], 'a').R([108, 172], [q.g[0], 172], ['220 Ω']).teks(222, 194, 'gate', 'k');
    g.panah([[250, 58], [250, 104]], 'v').teks(238, 86, 'arus motor', 'v', 'e');
  });
  F('elka-transistor', 'H-bridge: membalik arah motor', 'Sakelar yang menyala selalu **bersilangan**: A dan D untuk maju, B dan C untuk mundur. Kalau A dan C menyala bersamaan, catu terhubung singkat. Karena itu selalu ada jeda mati.', [420, 226], g => {
    [[0, 'maju', [1, 0, 0, 1]], [212, 'mundur', [0, 1, 1, 0]]].forEach(([dx, nama, on]) => {
      const x1 = 44 + dx, x2 = 164 + dx;
      g.garis([[x1, 34], [x2, 34]]).garis([[x1, 190], [x2, 190]]).garis([[x1, 112], [x2 - 80, 112]]).garis([[x2 - 40, 112], [x2, 112]]).bulat(104 + dx, 112, 20, 'M').teks(104 + dx, 24, '12 V', 'k').gnd(104 + dx, 190).teks(104 + dx, 80, nama, 'b');
      [[x1, 34, 'A'], [x2, 34, 'B'], [x1, 112, 'C'], [x2, 112, 'D']].forEach(([x, y, n], i) => { const k = on[i] ? 'a' : 'm'; g.garis([[x, y], [x, y + 24]], k).garis([[x, y + 54], [x, y + 78]], k); if (on[i]) g.garis([[x, y + 24], [x, y + 54]], k); else g.garis([[x, y + 54], [x - 14, y + 27]], k); g.titik(x, y + 24, k).titik(x, y + 54, k).teks(x + 13, y + 44, n, on[i] ? 'a' : 'k', 's'); });
      const s = on[0] ? 1 : -1; g.panah([[104 + dx - s * 28, 142], [104 + dx + s * 28, 142]], 'a');
    });
  });
  F('elka-penguat', 'Penguat common emitter', 'R1 dan R2 menetapkan titik kerja, Rc mengubah perubahan arus menjadi perubahan tegangan. Sinyal keluarannya lebih besar dan **terbalik**: saat masukan naik, arus naik, dan tegangan kolektor turun.', [420, 270], g => {
    const q = g.npn(218, 138);
    g.garis([[140, 26], [230, 26]]).R([140, 26], [140, 138], ['R1'], -1).R([140, 138], [140, 236], ['R2'], -1).garis([[140, 138], q.b]).R([230, 26], q.c, ['Rc 4k']).R(q.e, [230, 236], ['Re 1k']).garis([[140, 236], [230, 236]]).gnd(185, 236).titik(140, 138).titik(230, 102).titik(185, 236).teks(185, 16, '9 V', 'b').titik(185, 26);
    g.C([72, 138], [140, 138], []).C([230, 102], [336, 102], []);
    g.garis('M14 138q7 -14 14 0t14 0t14 0t14 0', 'v').teks(42, 116, 'masuk', 'v').garis('M340 102q8 56 16 0t16 0t16 0t16 0', 'a').teks(372, 56, 'keluar', 'a');
  });
  F('elka-opamp', 'Penguat tidak membalik untuk LM35', 'Op-amp mengatur keluarannya sampai kedua masukannya sama. Sebagian keluaran dikembalikan lewat pembagi Rf–Rg, jadi penguatannya **1 + 130/24 = 6,42 kali**, hanya ditentukan dua resistor.', [420, 240], g => {
    const o = g.opamp(250, 74, false);
    g.garis([[96, 58], o.p]).kotak(10, 34, 86, 48, ['LM35', '10 mV/°C'], 'v').garis([o.o, [392, 74]]).titik(306, 74).R([306, 74], [306, 144], ['Rf 130k']).R([306, 144], [306, 212], ['Rg 24k']).gnd(306, 212).garis([o.n, [160, 90], [160, 144], [306, 144]], 'a').titik(306, 144);
    g.teks(228, 162, 'umpan balik', 'a').teks(350, 62, 'ke ADC', 'b');
  });
  F('elka-opamp', 'Histeresis: ambang naik dan turun berbeda', 'Keluaran baru menyala sesudah masukan melewati ambang atas, dan baru padam di bawah ambang bawah. Derau di antara keduanya **diabaikan**, jadi keluarannya tidak bolak-balik.', [420, 236], g => {
    const s = g.sumbu({ x: 30, y: 16, w: 376, h: 130, X: [0, 10], Y: [0, 5] }), d = []; let on = 0; const u = [];
    for (let i = 0; i <= 200; i++) { const t = i / 20, v = 2.5 + 1.7 * Math.sin(t * 0.72 - 1.3) + 0.28 * Math.sin(t * 9) + 0.16 * Math.sin(t * 23); d.push([t, v]); if (v > 3) on = 1; if (v < 2) on = 0; u.push(on); }
    g.garis([[30, s.Y(3)], [406, s.Y(3)]], 'w pp').garis([[30, s.Y(2)], [406, s.Y(2)]], 'w pp').teks(404, s.Y(3) - 7, 'ambang atas', 'w h', 'e').teks(178, s.Y(2) - 7, 'ambang bawah', 'w');
    s.data(d, 'v'); let p = 'M30 ' + (u[0] ? 178 : 204); u.forEach((b, i) => { p += 'V' + (b ? 178 : 204) + 'H' + (30 + i * 1.88).toFixed(1); }); g.garis(p, 'kv a').teks(38, 226, 'keluaran: menyala sekali, padam sekali', 'a', 's').teks(38, 34, 'masukan berderau', 'v', 's');
  });
  F('elka-frekuensi', 'Filter RC lolos rendah', 'Sinyal pelan lewat utuh, sinyal cepat dialirkan kapasitor ke ground. Tepat di frekuensi potong **15,9 Hz** tersisa 71% (−3 dB). Setelah itu, tiap frekuensi naik 10 kali, sinyalnya tinggal sepersepuluh.', [420, 316], g => {
    g.R([90, 34], [220, 34], ['10k']).garis([[220, 34], [330, 34]]).C([220, 34], [220, 88], ['1 µF']).gnd(220, 88).titik(220, 34).bulat(86, 34, 3.5, '', 'n').bulat(334, 34, 3.5, '', 'n').teks(74, 39, 'masuk', 'b', 'e').teks(346, 39, 'keluar', 'b', 's');
    const s = g.sumbu({ x: 48, y: 130, w: 344, h: 134, X: [0.1, 1000], Y: [-40, 5], logx: 1, bawah: 1, kisix: 1, xt: [[0.1, '0,1'], [1, '1'], [10, '10'], [100, '100'], [1000, '1.000']], yt: [0, -20, -40], xl: 'frekuensi (Hz)', yl: 'dB' }), H = f => -10 * Math.log10(1 + (f / 15.9) ** 2);
    s.kurva(H, 'a').titik([[15.9, -3]], 'v'); g.garis([[s.X(15.9), s.Y(-3)], [s.X(15.9), 264]], 'v pp').teks(s.X(15.9) + 10, s.Y(-3) - 1, '15,9 Hz: −3 dB', 'v', 's').teks(s.X(12), 226, 'lolos', 'b h', 'e').teks(396, 172, 'diredam', 'b h', 'e');
  });
};
