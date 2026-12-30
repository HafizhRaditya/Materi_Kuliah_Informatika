/* Kurva dihitung dengan persamaan yang sama seperti program di topiknya. */
const plant = (kp, ki, kd, o = {}) => { // 1 / (s+1)(0,5s+1)(0,2s+1), sama dengan program kendali-pid
  let a = 0, b = 0, c = 0, I = 0, d = 0, y0 = 0; const dt = 0.02, t = [];
  for (let k = 0; k * dt < (o.lama || 10); k++) { const y = c, e = 1 - y; d += 0.4 * (-(y - y0) / dt - d); const u = kp * e + I + kd * d, v = Math.min(o.atas || 1e9, Math.max(o.bawah === undefined ? -1e9 : o.bawah, u)); if (o.anti === false || u === v || (u - v) * e < 0) I += ki * e * dt; y0 = y; for (let i = 0; i < 4; i++) { const h = dt / 4; a += (v - a) * h; b += (a - b) / 0.5 * h; c += (b - c) / 0.2 * h; } t.push([k * dt, y]); }
  return t;
};
const kali = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const akar3 = K => { // akar s^3 + 6s^2 + 5s + K, cara Durand-Kerner
  let z = [[-5, 0.1], [-1, 0.9], [0.4, -0.9]]; const p = s => { let r = [1, 0]; [6, 5, K].forEach(c => { r = kali(r, s); r[0] += c; }); return r; };
  for (let n = 0; n < 200; n++) z = z.map((s, i) => { let q = [1, 0]; z.forEach((w, j) => { if (j !== i) q = kali(q, [s[0] - w[0], s[1] - w[1]]); }); const m = q[0] ** 2 + q[1] ** 2, r = kali(p(s), [q[0] / m, -q[1] / m]); return [s[0] - r[0], s[1] - r[1]]; });
  return z.sort((a, b) => a[0] - b[0]);
};
module.exports = F => {
  F('kendali-loop', 'Loop tertutup pada AC ruangan', 'Hasilnya diukur lalu **dikembalikan** untuk dibandingkan dengan yang diminta. Pengendali bekerja dari selisihnya, bukan dari tebakan. Karena itu pintu yang terbuka pun tetap dilawan.', [420, 220], g => {
    g.teks(22, 70, '24°C', 'b').panah([[4, 80], [43, 80]]).bulat(56, 80, 12, '', 'v').panah([[68, 80], [91, 80]]).teks(78, 48, 'galat', 'k');
    g.kotak(92, 56, 100, 48, ['Pengendali', 'mikrokontroler'], 'a').panah([[192, 80], [209, 80]]).kotak(210, 56, 76, 48, ['Aktuator', 'kompresor'], '').panah([[286, 80], [303, 80]]).kotak(304, 56, 68, 48, ['Plant', 'ruangan'], '').panah([[372, 80], [414, 80]]).teks(394, 66, 'suhu', 'b');
    g.titik(392, 80).garis([[392, 80], [392, 166], [262, 166]], 'v').panah([[262, 166], [261, 166]], 'v').kotak(176, 144, 86, 44, ['Sensor', 'termistor'], 'v').panah([[176, 166], [56, 166], [56, 93]], 'v').teks(46, 112, '−', 'b', 'e').teks(36, 97, '+', 'b').panah([[335, 24], [335, 55]], 'r').teks(328, 20, 'gangguan: pintu dibuka', 'r'); g.teks(120, 184, 'umpan balik', 'v');
  });
  F('kendali-loop', 'Kendali on-off dengan histeresis', 'Pemanas menyala di 23°C dan mati di 25°C. Jarak di antaranya membuat saklarnya tidak klik terus. Sesudah udara luar turun ke 8 derajat, ia menyala **lebih lama**, tetapi suhunya tetap terjaga.', [420, 240], g => {
    const s = g.sumbu({ x: 40, y: 22, w: 366, h: 126, X: [0, 240], Y: [18, 26], yt: [18, 20, 22, 24, 26], yl: '°C' }); let T = 18, u = 0, q = `M40 ${196}`; const t = [[0, 18]];
    for (let m = 0; m < 240; m += 0.25) { u = T < 23 ? 1 : T > 25 ? 0 : u; T += ((m < 150 ? 14 : 8) + 20 * u - T) / 60 * 0.25; t.push([m + 0.25, T]); q += `V${u ? 172 : 196}H${s.X(m + 0.25).toFixed(1)}`; }
    s.datar(23).datar(25).data(t, 'v'); g.garis(q.replace(/(V\d+)H[\d.]+(?=\1H)/g, ''), 'kv a').teks(34, 188, 'nyala', 'k', 'e').garis([[s.X(150), 22], [s.X(150), 200]], 'w pp').teks(s.X(150) + 6, 34, 'luar turun ke 8°C', 'w h', 's');
    [0, 60, 120, 180, 240].forEach(m => g.teks(s.X(m), 216, m, 'k')); g.teks(222, 234, 'menit', 'k');
  });
  F('kendali-alih', 'Aljabar diagram blok', 'Rangkaian blok yang rumit bisa diringkas menjadi satu. **Berurutan dikalikan, sejajar dijumlahkan**, dan umpan balik negatif dibagi 1 + GH. Kerjakan dari yang paling dalam.', [420, 296], g => {
    const S = (x, y) => g.bulat(x, y, 9, '', 'v');
    g.panah([[8, 38], [35, 38]]).kotak(36, 20, 52, 36, 'G₁', 'a').panah([[88, 38], [115, 38]]).kotak(116, 20, 52, 36, 'G₂', 'a').panah([[168, 38], [200, 38]]).teks(222, 43, '=', 'b').panah([[242, 38], [271, 38]]).kotak(272, 20, 110, 36, 'G₁ · G₂', '').panah([[382, 38], [412, 38]]);
    g.garis([[8, 126], [36, 126]]).titik(28, 126).panah([[28, 126], [28, 104], [63, 104]]).panah([[28, 126], [28, 148], [63, 148]]).kotak(64, 88, 52, 32, 'G₁', 'a').kotak(64, 132, 52, 32, 'G₂', 'a').panah([[116, 104], [156, 104], [156, 116]]).panah([[116, 148], [156, 148], [156, 136]]); S(156, 126); g.panah([[165, 126], [200, 126]]).teks(222, 131, '=', 'b').panah([[242, 126], [271, 126]]).kotak(272, 108, 110, 36, 'G₁ + G₂', '').panah([[382, 126], [412, 126]]);
    g.panah([[8, 214], [27, 214]]); S(37, 214); g.panah([[46, 214], [75, 214]]).kotak(76, 196, 58, 36, 'G', 'a').panah([[134, 214], [200, 214]]).titik(166, 214).panah([[166, 214], [166, 262], [135, 262]]).kotak(76, 244, 58, 36, 'H', 'v').panah([[76, 262], [37, 262], [37, 224]]).teks(26, 238, '−', 'b').teks(222, 219, '=', 'b').panah([[242, 214], [261, 214]]).kotak(262, 190, 126, 48, '', '').teks(325, 208, 'G', 'b').garis([[285, 214], [365, 214]]).teks(325, 230, '1 + G·H', 'b').panah([[388, 214], [414, 214]]);
  });
  F('kendali-respons', 'Respons orde satu', 'Sesudah satu konstanta waktu τ, hasilnya baru 63% jalan. Kecepatannya selalu sebanding dengan **jarak yang tersisa**, jadi makin dekat makin pelan. Sesudah 5τ dianggap sampai.', [420, 220], g => {
    const s = g.sumbu({ x: 48, y: 14, w: 350, h: 152, X: [0, 6], Y: [0, 1.08], yt: [[0, '0'], [0.5, '50%'], [1, '100%']], xt: [[0, '0'], [1, 'τ'], [2, '2τ'], [3, '3τ'], [4, '4τ'], [5, '5τ'], [6, '6τ']], xl: 'waktu' }), f = t => 1 - Math.exp(-t);
    s.kurva(f, 'a'); [[1, '63%'], [2, '86%'], [3, '95%'], [5, '99,3%']].forEach(([t, p]) => { g.garis([[s.X(t), s.Y(0)], [s.X(t), s.Y(f(t))]], 'v pp'); s.titik([[t, f(t)]], 'v'); g.teks(s.X(t) + 8, s.Y(f(t)) + 20, p, 'v', 's'); });
  });
  F('kendali-respons', 'Orde dua: redaman menentukan segalanya', 'Ketiganya punya ωn = 2 dan hanya berbeda redaman. Terlalu kecil: kebablasan 53% lalu bergoyang. Terlalu besar: aman tetapi lambat. **Sekitar 0,7** biasanya paling pas.', [420, 230], g => {
    const s = g.sumbu({ x: 40, y: 14, w: 366, h: 160, X: [0, 10], Y: [0, 1.6], yt: [0, 0.5, 1, 1.5], xt: [0, 2, 4, 6, 8, 10], xl: 'waktu (detik)' }), w = 2;
    const f = z => t => z < 1 ? 1 - Math.exp(-z * w * t) * (Math.cos(w * Math.sqrt(1 - z * z) * t) + z / Math.sqrt(1 - z * z) * Math.sin(w * Math.sqrt(1 - z * z) * t)) : (() => { const q = w * Math.sqrt(z * z - 1), a = -z * w + q, b = -z * w - q; return 1 + (b * Math.exp(a * t) - a * Math.exp(b * t)) / (a - b); })();
    s.kurva(f(0.2), 'v', 200).kurva(f(2), 'w').kurva(f(0.7), 'a'); g.teks(s.X(1.95), s.Y(1.5) + 2, 'redaman 0,2: kebablasan 53%', 'v', 's');
    [['a', 'redaman 0,7', 130], ['w', 'redaman 2,0', 148]].forEach(([k, n, y]) => g.garis([[270, y - 5], [292, y - 5]], 'kv ' + k).teks(300, y, n, k, 's'));
  });
  F('kendali-stabil', 'Letak kutub dan tingkah lakunya', 'Kutub di kiri berarti gangguannya mereda, di kanan berarti membesar. Makin jauh dari sumbu mendatar, makin **cepat goyangannya**. Tiap kotak kecil memperlihatkan responsnya.', [420, 262], g => {
    const X = 234, Y = 146; g.el('rect', { x: 14, y: 12, width: 220, height: 236, rx: 0 }, 'a tp'); g.panah([[10, Y], [414, Y]], 'm').panah([[X, 250], [X, 8]], 'm').teks(24, 30, 'stabil', 'a', 's').teks(406, 30, 'tidak stabil', 'r', 'e').teks(404, 164, 'nyata', 'k', 'e').teks(X + 8, 246, 'khayal', 'k', 's');
    [[74, Y, -0.9, 0, 'a'], [146, 78, -0.28, 2.6, 'a'], [X, 58, 0, 2.6, 'w'], [318, 78, 0.24, 2.6, 'r'], [330, Y, 0.55, 0, 'r']].forEach(([x, y, a, w, k]) => {
      g.garis(`M${x - 5} ${y - 5}L${x + 5} ${y + 5}M${x + 5} ${y - 5}L${x - 5} ${y + 5}`, 'tb ' + k); const bx = x === X ? x + 12 : x - 31, by = x === X ? y - 34 : y + 12;
      g.kotak(bx, by, 62, 40, '', 'latar', 4); const t = []; for (let i = 0; i <= 60; i++) { const s = i / 8.5, v = Math.exp(a * s) * Math.cos(w * s), m = a > 0 ? Math.exp(a * 60 / 8.5) : 1; t.push([bx + 4 + i * 0.9, w ? by + 20 - 16 * v / m : by + 36 - 32 * v / m]); } g.garis(t, k);
    });
  });
  F('kendali-stabil', 'Tempat kedudukan akar', 'Kutub dari G = K / s(s+1)(s+5) saat K dinaikkan. Dua kutub bertemu di −0,47, lalu berpisah ke atas dan ke bawah. Di **K = 30** keduanya melintasi sumbu tegak, dan sistemnya mulai membesar.', [420, 262], g => {
    const s = g.sumbu({ x: 20, y: 12, w: 384, h: 220, X: [-7, 1.6], Y: [-3.2, 3.2], xt: [-6, -5, -4, -3, -2, -1, 1] }), j = [[], [], []];
    for (let K = 0; K <= 60; K += K < 1.4 ? 0.02 : 0.5) { const z = akar3(K); const p = z.slice(1).sort((a, b) => Math.abs(a[1] - b[1]) < 1e-6 ? a[0] - b[0] : b[1] - a[1]); j[0].push(z[0]); j[1].push(p[0]); j[2].push(p[1]); }
    const x0 = s.X(0); g.garis([[x0, 12], [x0, 232]], 'm').el('rect', { x: x0, y: 12, width: 404 - x0, height: 220, rx: 0 }, 'r tp'); s.data(j[0], 'v').data(j[1], 'v').data(j[2], 'v');
    [[0, 0], [-1, 0], [-5, 0]].forEach(([a, b]) => { const x = s.X(a), y = s.Y(b); g.garis(`M${x - 5} ${y - 5}L${x + 5} ${y + 5}M${x + 5} ${y - 5}L${x - 5} ${y + 5}`, 'tb'); }); s.titik([[0, 2.236], [0, -2.236]], 'r'); g.teks(x0 - 10, s.Y(2.236) - 4, 'K = 30', 'r', 'e'); const q = akar3(4); s.titik(q.slice(1), 'a'); g.teks(s.X(q[1][0]) - 10, s.Y(Math.abs(q[1][1])) + 2, 'K = 4', 'a', 'e'); g.teks(28, 30, 'tanda silang = kutub saat K = 0', 'k', 's');
  });
  F('kendali-bode', 'Diagram Bode dan marginnya', 'L = 2 / s(s+1)(0,2s+1). Di 1,23 rad/s besarnya 0 dB, dan fasanya masih **25,4 derajat** di atas −180. Itulah margin fasanya: seberapa banyak keterlambatan yang masih sanggup ditahan.', [420, 330], g => {
    const m = w => 20 * Math.log10(2 / (w * Math.hypot(1, w) * Math.hypot(1, 0.2 * w))), p = w => -90 - (Math.atan(w) + Math.atan(0.2 * w)) * 180 / Math.PI;
    const s = g.sumbu({ x: 48, y: 22, w: 350, h: 110, X: [0.1, 10], Y: [-45, 30], yt: [-40, -20, 0, 20], logx: 1, bawah: 1, yl: 'dB' }), f = g.sumbu({ x: 48, y: 166, w: 350, h: 110, X: [0.1, 10], Y: [-250, -80], yt: [-240, -180, -120], xt: [0.1, 1, 10], logx: 1, xl: 'rad/s (tiap ruas 10 kali lipat)', yl: 'fasa (derajat)' });
    s.datar(0).kurva(m, 'a'); f.datar(-180).kurva(p, 'v'); const a = s.X(1.23), b = s.X(2.236);
    g.garis([[a, s.Y(0)], [a, f.Y(p(1.23))]], 'w pp').garis([[b, s.Y(m(2.236))], [b, f.Y(-180)]], 'm pp'); s.titik([[1.23, 0]], 'w'); f.titik([[1.23, p(1.23)]], 'w'); s.titik([[2.236, m(2.236)]], 'r'); f.titik([[2.236, -180]], 'r');
    g.garis([[a, f.Y(p(1.23))], [a, f.Y(-180)]], 'w tb').teks(a - 8, f.Y(-180) + 18, 'margin fasa 25,4°', 'w', 'e').garis([[b, s.Y(0)], [b, s.Y(m(2.236))]], 'r tb').teks(398, s.Y(0) - 10, 'margin penguatan 9,6 dB', 'r', 'e');
  });
  F('kendali-pid', 'Tiga bagian yang bekerja bersama', 'P melihat galat **sekarang**, I menumpuk galat yang **sudah lewat**, dan D melihat ke mana hasilnya **sedang menuju**. Ketiganya dijumlahkan menjadi satu perintah.', [420, 244], g => {
    g.teks(2, 98, 'target', 'k', 's').panah([[4, 112], [37, 112]]).bulat(50, 112, 13, '', 'v').garis([[63, 112], [92, 112]]).teks(78, 103, 'e', 'b').titik(92, 112);
    [['Kp · e', 'P: sekarang', 'a', 36], ['Ki · ∫ e dt', 'I: masa lalu', 'v', 112], ['Kd · de/dt', 'D: arahnya', 'w', 188]].forEach(([a, b, k, y]) => { g.kotak(122, y - 25, 104, 50, [b, a], k); g.panah(y === 112 ? [[92, y], [121, y]] : [[92, 112], [92, y], [121, y]]); g.panah(y === 112 ? [[226, y], [251, y]] : [[226, y], [265, y], [265, y < 112 ? 98 : 126]]); });
    g.bulat(265, 112, 13, '+', '').panah([[278, 112], [309, 112]]).teks(293, 103, 'u', 'b').kotak(310, 90, 62, 44, 'plant', '').panah([[372, 112], [414, 112]]).teks(396, 101, 'hasil', 'k').titik(394, 112).panah([[394, 112], [394, 232], [50, 232], [50, 126]], 'm').teks(34, 142, '−', 'b').teks(330, 224, 'umpan balik', 'k');
  });
  F('kendali-pid', 'P, PI, dan PID pada benda yang sama', 'P saja berhenti di 0,75 dan tidak pernah sampai. Menambah I menghapus sisanya, tetapi kebablasan 35%. Menambah D **meredamnya** menjadi 12%.', [420, 224], g => {
    const s = g.sumbu({ x: 40, y: 12, w: 366, h: 158, X: [0, 8], Y: [0, 1.45], yt: [0, 0.5, 1], xt: [0, 2, 4, 6, 8], xl: 'waktu (detik)' });
    s.datar(1).data(plant(3, 0, 0, { lama: 8 }), 'w').data(plant(3, 2, 0, { lama: 8 }), 'v').data(plant(3, 2, 1, { lama: 8 }), 'a');
    [['v', 'PI: kebablasan 35%', 112], ['a', 'PID: kebablasan 12%', 130], ['w', 'P: berhenti di 0,75', 148]].forEach(([k, n, y]) => g.garis([[232, y - 5], [254, y - 5]], 'kv ' + k).teks(262, y, n, k, 's'));
  });
  F('kendali-digital', 'Mencuplik lalu menahan', 'Komputer hanya melihat hasilnya sesekali (titik) dan menahan perintahnya sampai cuplikan berikutnya (tangga). Rata-rata tangganya **terlambat setengah Ts**, dan keterlambatan itu memakan margin fasa.', [420, 206], g => {
    const s = g.sumbu({ x: 16, y: 14, w: 390, h: 150, X: [0, 10], Y: [-1.2, 1.2] }), f = t => Math.sin(t * 0.68), n = []; let d = '';
    for (let i = 0; i < 10; i++) { n.push([i, f(i)]); d += `${i ? 'V' : 'M' + s.X(0) + ' '}${s.Y(f(i)).toFixed(1)}H${s.X(i + 1).toFixed(1)}`; }
    s.kurva(f, 'm').kurva(t => t < 0.5 ? 0 : f(t - 0.5), 'v pp'); g.garis(d, 'kv a'); s.titik(n, 'a');
    [['m', 'yang sebenarnya', 20], ['a', 'cuplik dan tahan', 156], ['v pp', 'rata-ratanya', 294]].forEach(([k, t, x]) => g.garis([[x, 189], [x + 20, 189]], 'kv ' + k).teks(x + 26, 194, t, k === 'm' ? 'k' : k[0], 's'));
  });
  F('kendali-digital', 'Dari bidang s ke bidang z', 'Mencuplik mengubah peta kestabilannya. Seluruh setengah kiri yang tadinya aman digulung menjadi **bagian dalam lingkaran** berjari-jari 1. Kutub yang makin cepat mendarat makin dekat ke pusat.', [420, 236], g => {
    g.el('rect', { x: 16, y: 26, width: 88, height: 172, rx: 0 }, 'a tp').panah([[12, 112], [176, 112]], 'm').panah([[104, 202], [104, 20]], 'm').teks(94, 16, 'bidang s', 'b');
    const Ts = 0.1, R = 74, cx = 312, cy = 112, k = 7.6; g.el('circle', { cx, cy, r: R }, 'a').panah([[218, cy], [410, cy]], 'm').panah([[cx, 202], [cx, 20]], 'm').teks(cx, 16, 'bidang z', 'b').teks(cx + R + 6, cy + 18, '1', 'k', 's');
    [[-8, 0, 'v'], [-2, 6, 'w'], [-2, -6, 'w']].forEach(([a, b, c]) => { g.titik(104 + a * k, cy - b * k * 1.2, c); const m = Math.exp(a * Ts), h = b * Ts; g.titik(cx + R * m * Math.cos(h), cy - R * m * Math.sin(h), c); });
    g.teks(42, 134, '−8', 'v').teks(78, 58, '−2+6j', 'w', 'e').lengkung([180, 78], [226, 78], 14).teks(203, 60, 'z = e^(sTs)', 'k').teks(210, 226, 'contoh dengan Ts = 0,1 detik', 'k');
  });
  F('kendali-ruang', 'Bandul terbalik dan pengamatnya', 'Hanya sudutnya yang diukur. Pengamat menjalankan **model yang sama di dalam komputer** untuk menebak laju sudutnya, lalu tebakan lengkapnya dikalikan −K menjadi perintah.', [420, 238], g => {
    g.garis([[14, 116], [128, 116]], 'm').kotak(44, 84, 52, 24, '', 'a', 4).bulat(56, 112, 5, '').bulat(84, 112, 5, '').garis([[70, 84], [90, 26]], 'tb').bulat(92, 20, 9, '', 'v').garis([[70, 84], [70, 24]], 'm pp').teks(76, 42, 'θ', 'v').teks(70, 138, 'bandul 0,5 m', 'k');
    g.panah([[116, 72], [223, 72]], 'v').teks(166, 62, 'sudut terukur', 'v').kotak(224, 44, 132, 58, ['Pengamat', 'menebak laju sudut'], 'v').panah([[290, 102], [290, 157]]).teks(299, 134, 'θ dan lajunya', 'k', 's').kotak(237, 158, 106, 42, 'u = −K · x', 'a').panah([[237, 179], [70, 179], [70, 146]], 'a').teks(154, 170, 'perintah motor', 'a').panah([[343, 179], [390, 179], [390, 72], [357, 72]], 'm').teks(397, 130, 'u', 'k', 's');
    g.teks(210, 230, 'kutub −3 dan −4: K = [31,6  6,8]', 'k');
  });
};
