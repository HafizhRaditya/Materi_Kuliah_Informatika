module.exports = F => {
  F('fis2-medan', 'Garis medan sebuah dipol', 'Garis medan keluar dari muatan positif dan masuk ke muatan negatif. Di tempat garisnya **rapat, medannya kuat**. Lingkaran putus-putus bertegangan sama, dan selalu dipotong garis medan secara tegak lurus.', [420, 250], g => {
    const q = [[150, 125, 1], [270, 125, -1]];
    const E = (x, y) => q.reduce((s, [a, b, m]) => { const r = Math.hypot(x - a, y - b) ** 3; return [s[0] + m * (x - a) / r, s[1] + m * (y - b) / r]; }, [0, 0]);
    for (let i = 0; i < 12; i++) {
      const s = (i + 0.5) / 12 * 2 * Math.PI; let x = 150 + 15 * Math.cos(s), y = 125 + 15 * Math.sin(s); const t = [[x, y]]; let kena = false;
      for (let n = 0; n < 900; n++) { const [a, b] = E(x, y), L = Math.hypot(a, b); x += a / L * 1.5; y += b / L * 1.5; if (x < 6 || x > 414 || y < 6 || y > 244) break; t.push([x, y]); if (Math.hypot(x - 270, y - 125) < 16) { kena = true; break; } }
      const jalur = t.filter((_, k) => k % 4 === 0 || k === t.length - 1); g.garis(jalur, 'a tp');
      const m = Math.min(t.length - 2, kena ? t.length >> 1 : t.length - 8), z = t[m], w = t[m + 1]; g.ujung(z[0], z[1], Math.atan2(w[1] - z[1], w[0] - z[0]) * 180 / Math.PI, 'a');
      // Garis yang datang dari jauh ke muatan negatif adalah cerminannya.
      if (!kena) { const c = t[Math.min(60, t.length >> 1)], d = t[Math.min(60, t.length >> 1) - 1]; g.garis(jalur.map(([a, b]) => [420 - a, b]), 'a tp').ujung(420 - c[0], c[1], Math.atan2(d[1] - c[1], c[0] - d[0]) * 180 / Math.PI, 'a'); }
    }
    // ekuipotensial 1/r1 - 1/r2 = c adalah hampir lingkaran di dekat muatan
    [[1, 0.012], [-1, 0.012]].forEach(([t, c]) => { const p = []; for (let i = 0; i <= 60; i++) { const s = i / 60 * 2 * Math.PI, ox = t > 0 ? 150 : 270; let lo = 14, hi = 59; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2, X = ox + m * Math.cos(s), Y = 125 + m * Math.sin(s), v = t * (1 / Math.hypot(X - 150, Y - 125) - 1 / Math.hypot(X - 270, Y - 125)); if (v > c) lo = m; else hi = m; } p.push([ox + lo * Math.cos(s), 125 + lo * Math.sin(s)]); } g.garis(p, 'm pp'); });
    g.bulat(150, 125, 15, '+', 'r').bulat(270, 125, 15, '−', 'v');
  });
  F('fis2-kapasitor', 'Kapasitor pelat sejajar', 'Muatan berkumpul di dua pelat yang berhadapan, dan energinya tersimpan di **medan di antaranya**. Pelat lebih luas atau jarak lebih sempit memperbesar C. Bahan penyekat memperbesarnya lagi εᵣ kali.', [420, 236], g => {
    g.el('rect', { x: 110, y: 62, width: 200, height: 84, rx: 0 }, 'w tp').kotak(110, 48, 200, 14, '', 'r', 2).kotak(110, 146, 200, 14, '', 'v', 2);
    for (let i = 0; i < 6; i++) { const x = 130 + i * 32; g.panah([[x, 66], [x, 144]], 'a').teks(x, 42, '+', 'r').teks(x, 176, '−', 'v'); }
    g.garis([[210, 48], [210, 14], [60, 14]]).garis([[210, 160], [210, 206], [60, 206]]).bat([60, 206], [60, 14], ['V'], -1);
    g.ukur([[326, 62]][0], [326, 146], 'm').teks(336, 109, 'jarak d', 'k', 's').teks(322, 58, 'luas A', 'k', 's').teks(210, 109, 'penyekat εᵣ', 'w h').teks(316, 200, 'C = εᵣ ε₀ A / d', 'b');
  });
  F('fis2-magnet', 'Kenapa motor berputar', 'Kumparan dilihat dari samping. Arus di sisi kiri keluar menuju kamu (titik), di sisi kanan masuk menjauhimu (silang). Arah arusnya berlawanan, jadi **gayanya juga berlawanan**: satu ke atas, satu ke bawah.', [420, 220], g => {
    g.kotak(12, 60, 76, 100, ['U'], 'r').kotak(332, 60, 76, 100, ['S'], 'v');
    [80, 110, 140].forEach(y => { g.panah([[96, y], [326, y]], 'm tp'); });
    g.teks(210, 52, 'medan B', 'k').garis([[150, 110], [270, 110]], 'tb');
    g.bulat(150, 110, 13, '', 'a').titik(150, 110, 'a').bulat(270, 110, 13, '', 'a').garis('M264 104L276 116M276 104L264 116', 'a');
    g.panah([[150, 94], [150, 30]], 'w').panah([[270, 126], [270, 190]], 'w').teks(142, 34, 'gaya', 'w', 'e').teks(279, 188, 'gaya', 'w', 's');
    g.lengkung([188, 88], [232, 88], 22, '').bulat(210, 110, 4, '').teks(210, 180, 'F = B · I · L', 'b');
  });
  F('fis2-induksi', 'Transformator', 'Arus bolak-balik di kiri membuat fluks yang terus berubah di inti besi. Fluks itu menembus lilitan kanan dan **memunculkan tegangan** sebanding dengan jumlah lilitannya. Arus searah tidak bisa lewat, karena fluksnya tidak berubah.', [420, 230], g => {
    g.el('rect', { x: 110, y: 28, width: 200, height: 164, rx: 8 }, 'm').el('rect', { x: 150, y: 68, width: 120, height: 84, rx: 4 }, 'n m');
    const lilit = (x, n, k) => { const j = 92 / n; for (let i = 0; i < n; i++) g.garis(`M${x - 28} ${64 + i * j}Q${x} ${58 + i * j} ${x + 28} ${64 + i * j + j / 2}`, k); };
    lilit(130, 8, 'v'); lilit(290, 3, 'a');
    g.garis([[102, 64], [40, 64]], 'v').garis([[102, 152], [40, 152]], 'v').garis([[318, 64], [380, 64]], 'a').garis([[318, 152], [380, 152]], 'a');
    g.teks(48, 102, '220 V', 'v').teks(48, 122, 'N₁ = 800', 'k').teks(368, 102, '82,5 V', 'a').teks(368, 122, 'N₂ = 300', 'k');
    g.panah([[186, 48], [234, 48]], 'w').panah([[234, 172], [186, 172]], 'w').teks(210, 114, 'fluks', 'w').teks(210, 218, 'V₂ / V₁ = N₂ / N₁', 'b');
  });
  F('fis2-ac', 'Arus kipas terlambat dari tegangannya', 'Kumparan motor menahan perubahan arus, jadi puncak arusnya datang **51 derajat sesudah** puncak tegangan. Saat keduanya berlawanan tanda, daya justru dikembalikan ke jaringan.', [420, 226], g => {
    const s = g.sumbu({ x: 20, y: 16, w: 386, h: 160, X: [0, 40], Y: [-1.2, 1.2], xl: '' }), w = Math.PI / 10;
    s.kurva(t => Math.sin(w * t), 'v').kurva(t => 0.72 * Math.sin(w * t - 51 * Math.PI / 180), 'a');
    const a = s.X(5), b = s.X(5 + 51 / 18); g.garis([[a, s.Y(1)], [a, 194]], 'v pp').garis([[b, s.Y(0.72)], [b, 194]], 'a pp').teks(b + 8, 196, 'terlambat 51° (2,8 milidetik)', 'k', 's').ukur([a, 190], [b, 190], '');
    g.teks(s.X(25) - 6, 14, 'tegangan 220 V', 'v').teks(s.X(28.5) + 8, 50, 'arus 0,46 A', 'a', 's').teks(400, 218, 'satu gelombang = 20 milidetik', 'k', 'e');
  });
  F('fis2-ac', 'Segitiga daya kipas', 'Kabel harus sanggup membawa 100 VA, padahal yang menjadi kerja hanya 63 W. Perbandingannya, 63/100 = **0,63, adalah faktor daya**. Kapasitor memperpendek sisi tegaknya.', [420, 180], g => {
    g.poli([[90, 150], [264, 150], [264, 24]], 'n').garis([[90, 150], [264, 150]], 'a tb').garis([[264, 150], [264, 24]], 'w tb').garis([[90, 150], [264, 24]], 'v tb').garis('M126 150A36 36 0 0 0 119 129', '');
    g.teks(177, 172, 'P = 63 W (nyata)', 'a').teks(276, 92, 'Q = 78 VAR (reaktif)', 'w', 's').teks(160, 74, 'S = 100 VA (semu)', 'v', 'e').teks(134, 140, 'φ', 'b', 's').garis('M250 150V136H264', 'tp');
  });
  F('fis2-gelombang', 'Gelombang elektromagnetik', 'Medan listrik E dan medan magnet B naik-turun bersama, saling tegak lurus, dan sama-sama tegak lurus arah geraknya. E yang berubah membuat B, dan B yang berubah membuat E. Karena itu gelombangnya **tidak butuh perantara**.', [420, 226], g => {
    const X = t => 40 + t * 54, y0 = 112, e = [], b = []; g.panah([[24, y0], [408, y0]]);
    for (let i = 0; i <= 120; i++) { const t = i / 20, v = Math.sin(t * Math.PI / 1.5); e.push([X(t), y0 - 78 * v]); b.push([X(t) - 34 * v, y0 + 40 * v]); }
    for (let i = 0; i <= 24; i++) { const t = i / 4, v = Math.sin(t * Math.PI / 1.5); g.garis([[X(t), y0], [X(t), y0 - 78 * v]], 'v tp').garis([[X(t), y0], [X(t) - 34 * v, y0 + 40 * v]], 'a tp'); }
    g.garis(e, 'kv v').garis(b, 'kv a').teks(X(0.75), 24, 'E (listrik)', 'v').teks(X(0.75) - 20, 170, 'B (magnet)', 'a').teks(404, 96, 'arah', 'k', 'e').garis([[X(0.75), 200], [X(3.75), 200]], 'm').ukur([X(0.75), 200], [X(3.75), 200], 'm').teks(X(2.25), 218, 'panjang gelombang λ', 'k');
  });
  F('fis2-gelombang', 'Spektrum: gelombang yang sama, ukuran yang berbeda', 'Radio, Wi-Fi, cahaya, dan sinar X hanya berbeda panjang gelombangnya. Mata kita menangkap **bagian yang sangat sempit** di tengahnya.', [420, 158], g => {
    const X = p => 20 + (1 - p) / 12 * 380; // p = log10 meter, 10 m .. 1e-11 m
    g.panah([[20, 78], [404, 78]]);
    g.el('rect', { x: X(-6.15), y: 60, width: X(-6.4) - X(-6.15), height: 36, rx: 2 }, 'a');
    [[Math.log10(3), 'Radio FM', '3 m', 0], [-0.9, 'Wi-Fi', '12,5 cm', 1], [-5.9, 'Serat optik', '1.550 nm', 1], [-6.27, 'Cahaya tampak', '400–700 nm', 0], [-7.87, 'EUV', '13,5 nm', 1], [-9.5, 'Sinar X', '0,01–10 nm', 0]].forEach(([p, n, u, b]) => { const x = X(p); g.garis([[x, 78], [x, b ? 100 : 54]], 'm').teks(x + (n === 'Serat optik' ? -16 : n === 'EUV' ? 8 : n === 'Radio FM' ? 14 : 0), b ? 117 : 28, n, 'b').teks(x + (n === 'Serat optik' ? -16 : n === 'EUV' ? 8 : n === 'Radio FM' ? 14 : 0), b ? 134 : 45, u, 'k'); });
    g.teks(404, 152, 'makin pendek, makin berenergi', 'k', 'e');
  });
  F('fis2-semikonduktor', 'Celah pita pada tiga jenis bahan', 'Elektron hanya mengalir kalau bisa naik ke pita hantaran. Pada logam kedua pitanya bertumpuk. Pada silikon celahnya **1,12 eV**, cukup kecil untuk dilompati panas, cahaya, atau tegangan.', [420, 214], g => {
    [[70, 'Logam', 'tidak ada celah', 92, 78], [210, 'Silikon', '1,12 eV', 68, 112], [350, 'Isolator SiO₂', '9 eV', 30, 142]].forEach(([x, n, c, a, b], i) => {
      if (!i) g.kotak(20, 88, 100, 84, '', 'v', 3).kotak(20, 62, 100, 44, '', 'a', 3); else g.kotak(x - 50, a - 26, 100, 26, '', 'a', 3).kotak(x - 50, b, 100, 172 - b, '', 'v', 3);
      g.teks(x, 196, n, 'b').teks(x, i ? (a + b) / 2 + 5 : 212, c, i ? 'w' : 'k');
      if (i) g.ukur([x + 42, a + 1], [x + 42, b - 1], 'w');
    });
    g.teks(210, 58, 'hantaran', 'a').teks(210, 146, 'valensi', 'v').teks(70, 142, 'valensi', 'v').teks(70, 81, 'hantaran', 'a').teks(350, 22, 'hantaran', 'a').teks(350, 162, 'valensi', 'v');
  });
  F('fis2-semikonduktor', 'Sambungan p–n', 'Di perbatasan, elektron mengisi lubang sampai tersisa ion yang tidak bisa bergerak. Daerah kosong itu menjadi penghalang sekitar 0,7 V. Tegangan **maju mempersempitnya**, tegangan mundur melebarkannya.', [420, 200], g => {
    g.kotak(30, 40, 180, 100, '', 'r', 0).kotak(210, 40, 180, 100, '', 'v', 0).el('rect', { x: 160, y: 40, width: 100, height: 100, rx: 0 }, 'tp');
    [[52, 62], [90, 78], [130, 62], [56, 106], [100, 122], [138, 104]].forEach(([x, y]) => g.bulat(x, y, 6, '', 'n r'));
    [[284, 62], [322, 78], [364, 62], [288, 108], [330, 122], [370, 104]].forEach(([x, y]) => g.el('circle', { cx: x, cy: y, r: 5 }, 'u v'));
    [60, 90, 120].forEach(y => { g.teks(176, y + 5, '−', 'b').teks(196, y + 5, '−', 'b').teks(224, y + 5, '+', 'b').teks(244, y + 5, '+', 'b'); });
    g.teks(94, 30, 'tipe p: banyak lubang', 'r').teks(326, 30, 'tipe n: banyak elektron', 'v').ukur([160, 154], [260, 154], 'm').teks(210, 172, 'daerah kosong', 'b').panah([[250, 190], [170, 190]], 'w').teks(262, 194, 'medan penahan', 'w', 's');
  });
};
