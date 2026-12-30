/* Semua kurva dihitung, bukan digambar tangan. */
module.exports = F => {
  const pangkat = n => '10' + [...String(n)].map(c => ({ '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }[c])).join('');
  F('num-galat', 'Langkah lebih kecil tidak selalu lebih teliti', 'Galat turunan sin di x = 1. Dari kanan, mengecilkan langkah memperbaiki hasilnya. Lewat dari titik terendah, pembulatan komputer mengambil alih dan galatnya **naik lagi**.', [420, 252], g => {
    const s = g.sumbu({ x: 52, y: 14, w: 352, h: 188, X: [1e-14, 1], Y: [-12, 0], logx: 1, bawah: 1, xt: [-14, -11, -8, -5, -2].map(n => [10 ** n, pangkat(n)]), yt: [-12, -9, -6, -3, 0].map(n => [n, pangkat(n)]), xl: 'panjang langkah h' });
    const f = Math.sin, t = Math.cos(1), L = v => Math.max(-12, Math.log10(Math.abs(v) || 1e-12)), a = [], b = [];
    for (let p = -14; p <= -0.3; p += 0.25) { const h = 10 ** p; a.push([h, L((f(1 + h) - f(1)) / h - t)]); b.push([h, L((f(1 + h) - f(1 - h)) / (2 * h) - t)]); }
    s.data(b, 'a').data(a, 'v'); g.teks(s.X(3e-5), s.Y(-3.5), 'satu sisi', 'v', 'e').teks(s.X(2e-3), s.Y(-9.6), 'dua sisi', 'a', 's').teks(s.X(3e-14), s.Y(-9.4), 'pembulatan', 'k', 's').teks(s.X(3e-14), s.Y(-9.4) + 16, 'menang', 'k', 's');
  });
  F('num-akar', 'Bagi dua: mengurung akarnya', 'Mencari √2 dari f(x) = x² − 2. Di setiap langkah, selang dibelah dua dan disimpan **separuh yang tandanya berbeda** di kedua ujungnya. Pelan, tetapi pasti sampai.', [420, 226], g => {
    const s = g.sumbu({ x: 20, y: 10, w: 386, h: 92, X: [1, 2], Y: [-1.1, 2.1] }), r = Math.SQRT2; s.kurva(x => x * x - 2, 'a'); g.teks(s.X(1.72), s.Y(1.5), 'x² − 2', 'a', 'e').garis([[s.X(r), s.Y(0)], [s.X(r), 212]], 'r pp'); s.titik([[r, 0]], 'r'); g.teks(s.X(r) - 8, s.Y(0) - 8, '√2', 'r', 'e');
    let a = 1, b = 2; for (let i = 0; i < 5; i++) { const y = 116 + i * 20; g.el('rect', { x: s.X(a), y, width: s.X(b) - s.X(a), height: 12, rx: 2 }, 'v'); if (i) g.teks(s.X(b) + 8, y + 11, String(+(b - a).toFixed(4)).replace('.', ','), 'k', 's'); const c = (a + b) / 2; if (c * c > 2) b = c; else a = c; }
    g.teks(400, 222, 'angka = lebar selang yang tersisa', 'k', 'e');
  });
  F('num-akar', 'Newton: meluncur lewat garis singgung', 'Mulai dari tebakan 3, tarik garis singgungnya sampai memotong sumbu. Titik potongnya menjadi tebakan berikutnya. Dalam dua langkah sudah **1,46**, dan jumlah angka yang benar berlipat dua setiap kali.', [420, 224], g => {
    const s = g.sumbu({ x: 20, y: 10, w: 386, h: 176, X: [1, 3.2], Y: [-1.4, 8] }), f = x => x * x - 2; s.kurva(f, 'a', 120, 1, 3.16); let x = 3; const w = ['v', 'w'];
    for (let i = 0; i < 2; i++) { const n = x - f(x) / (2 * x); g.garis([[s.X(x), s.Y(0)], [s.X(x), s.Y(f(x))]], w[i] + ' pp').garis([[s.X(x), s.Y(f(x))], [s.X(n), s.Y(0)]], w[i]); s.titik([[x, f(x)]], w[i]); g.teks(s.X(x), s.Y(0) + 19, String(+x.toFixed(2)).replace('.', ','), w[i]); x = n; }
    s.titik([[x, 0]], 'r'); g.teks(s.X(x), s.Y(0) + 19, '1,46', 'r').teks(s.X(2.5), s.Y(6.2), 'x² − 2', 'a', 'e').teks(210, 216, 'akar yang dicari: 1,4142…', 'k');
  });
  F('num-linear', 'Eliminasi lalu substitusi mundur', 'Eliminasi menghapus angka di bawah diagonal sampai tersisa segitiga. Baris terakhir tinggal punya **satu yang tidak diketahui**, lalu jawabannya merambat ke atas. Pengalinya disimpan di L supaya bisa dipakai lagi.', [420, 200], g => {
    const m = (x, f, n) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const [s, k] = f(i, j); g.kotak(x + j * 27, 34 + i * 27, 27, 27, s, k, 0); } g.teks(x + 54, 24, n, 'b'); };
    m(10, () => ['•', 'v'], 'A'); g.teks(130, 94, '=', 'b'); m(144, (i, j) => i === j ? ['1', ''] : j < i ? ['•', 'w'] : ['0', 'n m tp'], 'L (pengali)'); g.teks(264, 94, '×', 'b'); m(278, (i, j) => j >= i ? ['•', 'a'] : ['0', 'n m tp'], 'U (segitiga)');
    g.panah([[402, 138], [402, 40]], 'a').teks(332, 164, 'dijawab dari bawah ke atas', 'a').teks(210, 192, 'ruas kanan yang baru cukup dua kali substitusi', 'k');
  });
  F('num-interpolasi', 'Gejala Runge', 'Sebelas titik berjarak sama dari kurva abu-abu. Satu polinom yang melewati semuanya **mengamuk di pinggir**, sampai meleset 1,9. Spline memakai potongan pendek dan tetap menempel.', [420, 236], g => {
    const s = g.sumbu({ x: 34, y: 12, w: 372, h: 170, X: [-1, 1], Y: [-0.5, 2.1], yt: [0, 1, 2], xt: [-1, 0, 1], bawah: 1 }), f = x => 1 / (1 + 25 * x * x), X = Array.from({ length: 11 }, (_, i) => -1 + i / 5), Y = X.map(f);
    const P = x => X.reduce((t, a, i) => t + Y[i] * X.reduce((q, b, j) => j === i ? q : q * (x - b) / (a - b), 1), 0);
    const n = 10, h = 0.2, M = Array(11).fill(0), c = [], d = []; for (let i = 1; i < n; i++) { const r = 6 * (Y[i - 1] - 2 * Y[i] + Y[i + 1]) / (h * h), z = 4 - (i > 1 ? c[i - 1] : 0); c[i] = 1 / z; d[i] = (r - (i > 1 ? d[i - 1] : 0)) / z; } for (let i = n - 1; i > 0; i--) M[i] = d[i] - c[i] * M[i + 1];
    const sp = x => { const i = Math.min(n - 1, Math.max(0, Math.floor((x + 1) / h))), a = (X[i + 1] - x) / h, b = 1 - a; return a * Y[i] + b * Y[i + 1] + ((a ** 3 - a) * M[i] + (b ** 3 - b) * M[i + 1]) * h * h / 6; };
    s.kurva(f, 'm').kurva(P, 'r', 240).kurva(sp, 'a', 200).titik(X.map((x, i) => [x, Y[i]]), 'v'); [['r', 'satu polinom', 30], ['a', 'spline', 160], ['v', 'titik data', 250]].forEach(([k, t, x]) => { if (k === 'v') g.titik(x + 10, 219, k); else g.garis([[x, 219], [x + 20, 219]], 'kv ' + k); g.teks(x + 27, 224, t, k, 's'); });
  });
  F('num-regresi', 'Kuadrat terkecil', 'Garis terbaik adalah garis yang membuat **jumlah luas kotaknya paling kecil**. Sisi tiap kotak adalah jarak titik ke garis, jadi titik yang jauh dihukum jauh lebih berat.', [420, 226], g => {
    const X = [1, 2, 3, 4, 5, 6], Y = [2.4, 2.1, 4.2, 3.6, 6.1, 5.5], n = 6, mx = 3.5, my = Y.reduce((a, b) => a + b) / n, b = X.reduce((t, x, i) => t + (x - mx) * (Y[i] - my), 0) / X.reduce((t, x) => t + (x - mx) ** 2, 0), a = my - b * mx;
    const s = g.sumbu({ x: 24, y: 10, w: 380, h: 190, X: [0, 8], Y: [0, 7] }); X.forEach((x, i) => { const p = s.Y(Y[i]), q = s.Y(a + b * x), l = Math.abs(p - q); g.el('rect', { x: s.X(x), y: Math.min(p, q), width: l, height: l, rx: 0 }, 'w tp'); }); s.kurva(x => a + b * x, 'a', 2, 0.3, 7.4).titik(X.map((x, i) => [x, Y[i]]), 'v'); g.teks(s.X(6.3), s.Y(4.2), 'kotak = sisa²', 'w').teks(214, 220, `y = ${a.toFixed(2)} + ${b.toFixed(2)}x`.replace(/\./g, ','), 'b');
  });
  F('num-regresi', 'Terlalu banyak tombol', 'Sepuluh titik yang sama. Polinom derajat 9 melewati semuanya dengan galat **nol**, tetapi berliuk di antaranya dan jauh dari kurva aslinya. Derajat 2 tidak mengejar setiap titik, dan justru lebih benar.', [420, 236], g => {
    const Y = [-0.0723, 0.2859, 0.5135, 0.7162, 0.9445, 0.9868, 0.9817, 1.0211, 0.7705, 0.5353], X = Y.map((_, i) => i / 9), s = g.sumbu({ x: 34, y: 12, w: 372, h: 172, X: [0, 1], Y: [-0.2, 1.35], yt: [0, 0.5, 1], bawah: 1 });
    const L = x => X.reduce((t, a, i) => t + Y[i] * X.reduce((q, b, j) => j === i ? q : q * (x - b) / (a - b), 1), 0);
    const M = [0, 1, 2].map(i => [0, 1, 2].map(j => X.reduce((t, x) => t + x ** (i + j), 0)).concat(X.reduce((t, x, k) => t + x ** i * Y[k], 0))); for (let k = 0; k < 3; k++) { const p = M[k][k]; M[k] = M[k].map(v => v / p); M.forEach((r, i) => { if (i !== k) { const q = r[k]; M[i] = r.map((v, j) => v - q * M[k][j]); } }); }
    s.kurva(x => Math.sin(2.5 * x), 'm pp').kurva(L, 'r', 240).kurva(x => M[0][3] + M[1][3] * x + M[2][3] * x * x, 'a').titik(X.map((x, i) => [x, Y[i]]), 'v'); [['r', 'derajat 9', 34], ['a', 'derajat 2', 148], ['m pp', 'kurva asli', 262]].forEach(([k, t, x]) => g.garis([[x, 211], [x + 22, 211]], 'kv ' + k).teks(x + 29, 216, t, k[0] === 'm' ? 'k' : k, 's'));
  });
  F('num-integral', 'Trapesium dan Simpson', 'Keduanya memakai tiga titik yang sama. Trapesium menyambungnya dengan garis lurus dan **selalu kurang** pada kurva yang berbentuk kubah. Simpson menyambungnya dengan parabola, sehingga nyaris tidak ada sisa.', [420, 206], g => {
    const f = x => 0.25 + Math.sin(x * 2.4) ** 1 * 0.9 + 0.12 * x, q = [0, 0.6, 1.2]; [[14, 'Trapesium', 'w'], [222, 'Simpson', 'a']].forEach(([x, n, k], j) => {
      const s = g.sumbu({ x, y: 14, w: 184, h: 150, X: [-0.08, 1.32], Y: [0, 1.4] }), P = v => q.reduce((t, a, i) => t + f(a) * q.reduce((r, b, m) => m === i ? r : r * (v - b) / (a - b), 1), 0), h = j ? P : v => v < 0.6 ? f(0) + (f(0.6) - f(0)) * v / 0.6 : f(0.6) + (f(1.2) - f(0.6)) * (v - 0.6) / 0.6;
      let d = `M${s.X(0)} ${s.Y(0)}`; for (let i = 0; i <= 60; i++) d += `L${s.X(i / 50).toFixed(1)} ${s.Y(h(i / 50)).toFixed(1)}`; g.garis(d + `L${s.X(1.2)} ${s.Y(0)}Z`, 'isi tp ' + k); g.garis([[s.X(0.6), s.Y(0)], [s.X(0.6), s.Y(f(0.6))]], k + ' pp'); s.kurva(f, '').titik(q.map(a => [a, f(a)]), k); g.teks(x + 92, 188, n, 'b');
    });
  });
  F('num-pd', 'Euler berjalan lurus di jalan yang membelok', 'Soalnya y′ = y dari 1, dengan langkah 0,5. Setiap langkah mengikuti kemiringan **di awal langkah**, jadi selalu tertinggal. RK4 mengintip kemiringan di empat tempat dan hampir tepat di atas kurvanya.', [420, 232], g => {
    const s = g.sumbu({ x: 34, y: 12, w: 372, h: 170, X: [0, 2.05], Y: [0, 7.8], yt: [1, 3, 5, 7], xt: [0, 0.5, 1, 1.5, 2] }), e = [[0, 1]], r = [[0, 1]], h = 0.5; for (let i = 1; i <= 4; i++) { e.push([i * h, e[i - 1][1] * (1 + h)]); r.push([i * h, r[i - 1][1] * (1 + h + h * h / 2 + h ** 3 / 6 + h ** 4 / 24)]); }
    s.kurva(Math.exp, 'm').data(e, 'r').titik(e, 'r').titik(r, 'a'); g.garis([[s.X(2), s.Y(5.0625)], [s.X(2), s.Y(7.35)]], 'r pp').teks(s.X(2) - 8, s.Y(5.05), 'galat', 'r', 'e'); [['r', 'Euler: 5,06', 40], ['a', 'RK4: 7,38', 160], ['m', 'sebenarnya: 7,39', 268]].forEach(([k, t, x]) => { if (k === 'a') g.titik(x + 10, 220, k); else g.garis([[x, 220], [x + 20, 220]], 'kv ' + k); g.teks(x + 27, 225, t, k === 'm' ? 'k' : k, 's'); });
  });
  F('num-pd', 'Orbit yang bocor energinya', 'Bumi mengelilingi matahari, 200 langkah per tahun, selama 4 tahun. Dengan Euler jaraknya terus **melebar**. Cara semi-implisit hanya menukar urutan dua baris, dan orbitnya tetap menutup.', [420, 246], g => {
    const G = 4 * Math.PI ** 2, h = 1 / 200, jalan = semi => { let x = 1, y = 0, u = 0, v = 2 * Math.PI; const t = [[x, y]]; for (let i = 0; i < 800; i++) { const r = Math.hypot(x, y) ** 3, a = -G * x / r, b = -G * y / r; if (semi) { u += a * h; v += b * h; x += u * h; y += v * h; } else { const p = x + u * h, q = y + v * h; u += a * h; v += b * h; x = p; y = q; } if (i % 4 === 3) t.push([x, y]); } return t; };
    [[112, 0, 'Euler', 'r'], [312, 1, 'semi-implisit', 'a']].forEach(([cx, m, n, k]) => { const c = 44; g.garis(jalan(m).map(([x, y]) => [cx + x * c, 108 - y * c]), k).bulat(cx, 108, 7, '', 'w').teks(cx, 236, n, 'b'); });
  });
  F('num-montecarlo', 'Menaksir π dengan titik acak', 'Empat ratus titik dijatuhkan sembarangan. Bagian yang jatuh di dalam seperempat lingkaran mendekati **π/4**. Supaya sepuluh kali lebih teliti, titiknya harus seratus kali lebih banyak.', [420, 236], g => {
    let z = 20261; const r = () => (z = (z * 16807) % 2147483647) / 2147483647, X = 24, Y = 212, L = 196; let d = 0; g.el('rect', { x: X, y: Y - L, width: L, height: L, rx: 0 }, 'latar'); for (let i = 0; i < 400; i++) { const a = r(), b = r(), m = a * a + b * b <= 1; if (m) d++; g.el('circle', { cx: X + a * L, cy: Y - b * L, r: 2.2 }, 'u ' + (m ? 'a' : 'w')); }
    g.garis(`M${X} ${Y - L}A${L} ${L} 0 0 1 ${X + L} ${Y}`, 'tb').garis([[X, Y - L], [X, Y], [X + L, Y]]); g.teks(246, 60, 'di dalam: ' + d, 'a', 's').teks(246, 84, 'di luar: ' + (400 - d), 'w', 's').garis([[246, 98], [396, 98]], 'm').teks(246, 122, `4 × ${d} / 400`, '', 's').teks(246, 146, '= ' + (4 * d / 400).toFixed(2).replace('.', ','), 'b', 's').teks(246, 178, 'sebenarnya 3,14', 'k', 's');
  });
};
