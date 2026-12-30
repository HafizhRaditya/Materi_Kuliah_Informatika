module.exports = F => {
  F('sisdig-kode', 'Dari 7 ke 8: biner dan Gray', 'Pada biner biasa keempat bitnya berubah sekaligus, dan sensor yang terlambat sedikit saja bisa membuat angka ngawur. Pada kode Gray **hanya satu bit** yang berubah.', [420, 170], g => {
    [[20, 'Biner', '0111', '1000'], [230, 'Gray', '0100', '1100']].forEach(([x, n, a, b]) => {
      g.teks(x + 95, 22, n, 'b').teks(x + 10, 57, '7', 'k').teks(x + 10, 125, '8', 'k');
      [...a].forEach((c, i) => { const u = c !== b[i]; g.kotak(x + 28 + i * 34, 36, 34, 32, c, u ? 'w' : '', 0).kotak(x + 28 + i * 34, 104, 34, 32, b[i], u ? 'w' : '', 0); if (u) g.panah([[x + 45 + i * 34, 72], [x + 45 + i * 34, 101]], 'w'); });
      g.teks(x + 95, 158, a === '0111' ? '4 bit berubah' : '1 bit berubah', a === '0111' ? 'r' : 'a');
    });
  });
  F('sisdig-kode', 'Hamming(7,4): siapa menjaga siapa', 'Data 1011 dikirim sebagai 0110011. Tiap bit paritas menjaga posisi yang bertanda. Kalau posisi 5 rusak, P1 dan P4 yang protes, dan **1 + 4 = 5** menunjukkan tempatnya.', [420, 212], g => {
    const x = i => 86 + i * 46, bit = '0110011'; g.teks(8, 23, 'posisi', 'k', 's').teks(8, 54, 'isi', 'k', 's');
    [...bit].forEach((b, i) => { const p = [1, 2, 4].includes(i + 1); g.teks(x(i), 23, i + 1, i === 4 ? 'r' : 'k').kotak(x(i) - 19, 32, 38, 34, b, i === 4 ? 'r' : p ? 'v' : 'a', 4).teks(x(i), 82, p ? 'P' + (i + 1) : 'data', p ? 'v' : 'a'); });
    [1, 2, 4].forEach((p, j) => { const y = 112 + j * 30, kena = p & 5; g.teks(8, y + 5, 'P' + p + ' jaga', kena ? 'r' : 'k', 's'); for (let i = 1; i <= 7; i++) { if (i & p) g.titik(x(i - 1), y, i === 5 ? 'r' : 'v'); } });
    g.teks(210, 204, 'posisi 5 dijaga P1 dan P4, tidak dijaga P2', 'k');
  });
  F('sisdig-gerbang', 'Gerbang logika dan keluarannya', 'Angka di bawah tiap gerbang adalah keluarannya untuk masukan 00, 01, 10, dan 11. Bulatan kecil di ujung berarti **dibalik**, jadi NAND adalah AND yang keluarannya dibalik.', [420, 210], g => {
    [['AND', '0 0 0 1'], ['OR', '0 1 1 1'], ['XOR', '0 1 1 0'], ['NAND', '1 1 1 0'], ['NOR', '1 0 0 0'], ['NOT', '0→1, 1→0']].forEach(([n, t], i) => {
      const x = 48 + (i % 3) * 138, y = 14 + (i > 2) * 104, k = g.gerbang(n, x, y, i > 2 ? 'v' : 'a');
      if (n === 'NOT') g.garis([[x - 22, y + 18], k.i]); else g.garis([[x - 22, k.a[1]], k.a]).garis([[x - 22, k.b[1]], k.b]);
      g.garis([k.o, [x + 68, y + 18]]).teks(x + 22, y + 58, n, 'b').teks(x + 22, y + 77, t, 'k');
    });
  });
  F('sisdig-gerbang', 'Kenapa 74LS tidak boleh langsung ke 74HC', 'Angka 1 dari 74LS dijamin minimal 2,7 V, sedangkan 74HC baru menganggapnya 1 mulai **3,5 V**. Di antara keduanya tidak ada jaminan. 74HCT menerimanya mulai 2,0 V, jadi aman. Kotak bawah adalah batas untuk angka 0.', [420, 246], g => {
    const Y = v => 200 - v * 34; [0, 1, 2, 3, 4, 5].forEach(v => g.garis([[36, Y(v)], [408, Y(v)]], 'kisi').teks(28, Y(v) + 5, v, 'k', 'e')); g.teks(8, 16, 'volt', 'k', 's');
    const kol = (x, n, s, hi, lo, k) => { g.el('rect', { x: x - 44, y: Y(5), width: 88, height: Y(hi) - Y(5), rx: 0 }, k).el('rect', { x: x - 44, y: Y(lo), width: 88, height: Y(0) - Y(lo), rx: 0 }, 'm').teks(x, 220, n, 'b').teks(x, 234, s, 'k').teks(x, (Y(5) + Y(hi)) / 2 + 5, s === 'mengirim' ? 'angka 1' : 'dibaca 1', '').teks(x, Y(hi) + 15, hi.toFixed(1).replace('.', ',') + ' V', 'h ' + k); };
    kol(92, '74LS', 'mengirim', 2.7, 0.5, 'a'); kol(222, '74HC', 'menerima', 3.5, 1.5, 'r'); kol(352, '74HCT', 'menerima', 2.0, 0.8, 'a');
    g.garis([[136, Y(2.7)], [308, Y(2.7)]], 'w pp').teks(222, Y(2.7) + 17, 'kurang 0,8 V', 'w');
  });
  F('sisdig-karnaugh', 'Peta Karnaugh untuk ruas a', 'Tiap kelompok berisi 2, 4, atau 8 kotak. Tanda X boleh dianggap 1 supaya kelompoknya membesar. Keempat sudut juga satu kelompok, karena **tepi peta saling menyambung**.', [420, 292], g => {
    const isi = ['1011', '0111', 'XXXX', '11XX'], x0 = 92, y0 = 48, L = 56, T = 42, gr = ['00', '01', '11', '10'];
    g.teks(64, 38, 'AB\\CD', 'k'); gr.forEach((s, i) => g.teks(x0 + L * i + 28, 38, s, 'b').teks(74, y0 + T * i + 26, s, 'b'));
    isi.forEach((b, j) => [...b].forEach((c, i) => g.el('rect', { x: x0 + i * L, y: y0 + j * T, width: L, height: T }, 'n m tp').teks(x0 + i * L + 28, y0 + j * T + 26, c, c === '0' ? 'k' : 'b')));
    const gb = (x, y, w, h, k) => g.el('rect', { x: x0 + x * L + 4, y: y0 + y * T + 4, width: w * L - 8, height: h * T - 8, rx: 12 }, 'n ' + k);
    gb(0, 2, 4, 2, 'a'); g.el('rect', { x: x0 + 2 * L + 8, y: y0 + 8, width: 2 * L - 16, height: 4 * T - 16, rx: 12 }, 'n v'); g.el('rect', { x: x0 + L + 9, y: y0 + T + 3, width: 2 * L - 18, height: 2 * T - 6, rx: 12 }, 'n w');
    [[0, 0, 'M%x %yh18a10 10 0 0 0 10 -10v-14', 1, 1]].forEach(() => {}); const p = 11;
    g.garis(`M${x0 - 4} ${y0 + T - p}H${x0 + L - 22}Q${x0 + L - p} ${y0 + T - p} ${x0 + L - p} ${y0 + T - 20}V${y0 - 4}`, 'r').garis(`M${x0 + 4 * L + 4} ${y0 + T - p}H${x0 + 3 * L + 22}Q${x0 + 3 * L + p} ${y0 + T - p} ${x0 + 3 * L + p} ${y0 + T - 20}V${y0 - 4}`, 'r').garis(`M${x0 - 4} ${y0 + 3 * T + p}H${x0 + L - 22}Q${x0 + L - p} ${y0 + 3 * T + p} ${x0 + L - p} ${y0 + 3 * T + 20}V${y0 + 4 * T + 4}`, 'r').garis(`M${x0 + 4 * L + 4} ${y0 + 3 * T + p}H${x0 + 3 * L + 22}Q${x0 + 3 * L + p} ${y0 + 3 * T + p} ${x0 + 3 * L + p} ${y0 + 3 * T + 20}V${y0 + 4 * T + 4}`, 'r');
    [['a', 'A', 332, 160], ['v', 'C', 332, 84], ['w', 'B·D', 332, 122], ['r', "B'·D'", 332, 198]].forEach(([k, s, x, y]) => g.garis([[x, y - 4], [x + 18, y - 4]], k).teks(x + 26, y + 1, s, k, 's'));
    g.teks(204, 246, "a = A + C + B·D + B'·D'", 'b').teks(204, 270, 'X = tidak pernah muncul (10 sampai 15)', 'k');
  });
  F('sisdig-kombinasional', 'Isi satu full adder', 'XOR pertama menjumlahkan A dan B, XOR kedua menambahkan simpanan masuk. Simpanan keluar menyala kalau A dan B sama-sama 1, **atau** salah satunya 1 dan ada simpanan yang datang.', [420, 250], g => {
    const x1 = g.gerbang('XOR', 96, 26), x2 = g.gerbang('XOR', 266, 35), a1 = g.gerbang('AND', 226, 116, 'v'), a2 = g.gerbang('AND', 226, 184, 'v'), o = g.gerbang('OR', 320, 150, 'w');
    g.teks(14, 40, 'A', 'b').teks(14, 58, 'B', 'b').teks(16, 148, 'Cin', 'b');
    g.garis([[24, 35], x1.a]).garis([[24, 53], x1.b]).garis([x1.o, [180, 44], x2.a]).garis([[180, 44], [180, 125], a1.a]).titik(180, 44);
    g.garis([[32, 143], a1.b]).garis([[204, 143], [204, 62], x2.b]).titik(204, 143).garis([[62, 35], [62, 193], a2.a]).titik(62, 35).garis([[42, 53], [42, 211], a2.b]).titik(42, 53);
    g.garis([a1.o, [288, 134], [288, 159], o.a]).garis([a2.o, [288, 202], [288, 177], o.b]).garis([x2.o, [360, 53]]).garis([o.o, [372, 168]]).teks(366, 58, 'jumlah', 'a', 's').teks(378, 173, 'Cout', 'w', 's');
    g.teks(150, 34, 'A⊕B', 'k', 's');
  });
  F('sisdig-kombinasional', 'Empat full adder berderet: 7 + 1', 'Bit paling kanan dihitung dulu, lalu simpanannya merambat ke kiri satu per satu. Bit terakhir harus **menunggu semuanya**. Itulah yang dipercepat oleh carry lookahead.', [420, 168], g => {
    [[0, 0, 1, 1], [1, 0, 0, 1], [1, 0, 0, 1], [1, 1, 0, 0]].forEach(([a, b, s, c], i) => { const x = 50 + i * 94; g.kotak(x, 56, 58, 48, 'FA', 'a').panah([[x + 16, 32], [x + 16, 55]]).panah([[x + 42, 32], [x + 42, 55]]).teks(x + 16, 26, a, 'b').teks(x + 42, 26, b, 'b').panah([[x + 29, 104], [x + 29, 134]]).teks(x + 29, 152, s, 'b'); if (i) g.panah([[x, 80], [x - 35, 80]], 'w').teks(x - 18, 71, '1', 'w'); });
    g.panah([[50, 80], [20, 80]], 'm').teks(20, 71, '0', 'k').panah([[410, 80], [391, 80]], 'm').teks(404, 71, '0', 'k').teks(8, 26, 'A B', 'k', 's').teks(8, 152, 'hasil', 'k', 's');
  });
  F('sisdig-flipflop', 'Latch dan flip-flop pada masukan yang sama', 'Selama detak tinggi, latch **tembus pandang** dan ikut goyah bersama datanya. Flip-flop hanya memotret data tepat di tepi naik (garis tegak), jadi keluarannya tenang.', [420, 236], g => {
    const l = 20, x = 92; [2, 6, 10, 14].forEach(i => g.garis([[x + i * l, 14], [x + i * l, 220]], 'm pp'));
    [['detak', '0011001100110011', ''], ['data', '0110111010001101', 'v'], ['latch', '0010001000000001', 'w'], ['flip-flop', '0011111111000000', 'a']].forEach(([n, b, k], i) => g.teks(8, 41 + i * 54, n, k || 'b', 's').ombak(x, 48 + i * 54, l, b, ('kv ' + k).trim(), 26));
  });
  F('sisdig-fsm', 'Mesin Mealy yang mengenali 1011', 'Tulisan di panah berarti **masukan / keluaran**. Tiap lingkaran mengingat seberapa banyak pola yang sudah cocok. Keluaran 1 hanya muncul saat angka 1 terakhir tiba di keadaan "101".', [420, 240], g => {
    const P = [[60, 120, 'awal'], [160, 120, '1'], [260, 120, '10'], [360, 120, '101']], r = 26;
    P.forEach(([x, y, s], i) => g.bulat(x, y, r, '', i === 3 ? 'a' : '').teks(x, y + 5, s, 'b'));
    [[0, 1, '1/0'], [1, 2, '0/0'], [2, 3, '1/0']].forEach(([a, b, s]) => g.panah([[P[a][0] + r, 120], [P[b][0] - r, 120]]).teks((P[a][0] + P[b][0]) / 2, 111, s, 'k'));
    [[60, '0/0'], [160, '1/0']].forEach(([x, s]) => g.garis(`M${x - 13} 97C${x - 26} 58 ${x + 26} 58 ${x + 14} 92`).ujung(x + 12, 97, 110).teks(x, 58, s, 'k'));
    g.lengkung([244, 143], [74, 143], 70).teks(160, 196, '0/0', 'k').lengkung([346, 98], [180, 102], -90, 'a').teks(290, 42, '1/1  ketemu!', 'a').lengkung([350, 145], [274, 143], 40).teks(316, 182, '0/0', 'k').panah([[8, 120], [34, 120]], 'm');
    g.teks(210, 228, 'sesudah ketemu, angka 1 terakhir bisa menjadi awal pola baru', 'k');
  });
  F('sisdig-memori', 'Tiga bit atas memilih chipnya', 'Alamat 16 bit dipecah dua. Tiga bit teratas masuk ke **dekoder** dan menyalakan satu blok 8 KB, sedangkan 13 bit sisanya menunjuk letak di dalam blok itu. Alamat 4000 berarti blok 2, letak 0.', [420, 270], g => {
    g.kotak(12, 34, 44, 34, '010', 'w', 3).kotak(56, 34, 140, 34, '', '', 3).teks(126, 56, '0 0000 0000 0000', 'k').teks(95, 24, 'alamat 4000 (heksadesimal)', 'k');
    g.kotak(20, 120, 96, 66, ['dekoder', '3 ke 8'], 'w').panah([[34, 68], [34, 119]], 'w');
    ['ROM', 'ROM', 'RAM', 'RAM', 'kosong', 'kosong', 'perangkat', 'kosong'].forEach((s, i) => { const y = 18 + i * 29; g.kotak(286, y, 96, 29, s, i === 2 ? 'a' : s === 'kosong' ? 'n m' : '', 0).teks(278, y + 19, ['0000', '2000', '4000', '6000', '8000', 'A000', 'C000', 'E000'][i], 'k', 'e'); });
    g.panah([[116, 150], [214, 150], [214, 90], [236, 90]], 'a').teks(158, 141, 'nyalakan', 'a').panah([[196, 51], [228, 51], [228, 76], [240, 76]], 'm').teks(200, 26, 'letak', 'k', 's');
    g.teks(334, 266, 'tiap blok 8 KB', 'k');
  });
  F('sisdig-konversi', 'DAC tangga R-2R untuk angka 10', 'Angka 1010 dipasang di empat kaki. Tiap simpul membagi dua pengaruh dari sebelah kirinya, jadi bit paling kanan di gambar (b3) berpengaruh setengah, b1 seperdelapan: 5 V × (1/2 + 1/8) = **3,125 V**.', [420, 230], g => {
    const X = i => 92 + i * 80; g.R([32, 56], [32, 150], ['2R']).garis([[32, 56], [X(0), 56]]).gnd(32, 150);
    [0, 1, 0, 1].forEach((b, i) => { g.R([X(i), 56], [X(i), 150], ['2R']).titik(X(i), 56).kotak(X(i) - 20, 150, 40, 30, b ? '5 V' : '0 V', b ? 'a' : 'm', 4).teks(X(i), 198, 'b' + i + ' = ' + b, b ? 'a' : 'k'); if (i) g.R([X(i - 1), 56], [X(i), 56], ['R']); });
    g.panah([[X(3), 56], [X(3) + 58, 56]], 'a').teks(X(3) + 34, 36, '3,125 V', 'a').teks(210, 224, 'bit rendah di kiri, bit tinggi paling dekat ke keluaran', 'k');
  });
  F('sisdig-konversi', 'IC 555 berdetak', 'Kapasitor diisi sampai 2/3 tegangan catu, lalu dikosongkan sampai 1/3, berulang terus. Keluarannya tinggi saat mengisi. Karena batasnya berupa **perbandingan**, iramanya tidak ikut berubah saat baterai melemah.', [420, 246], g => {
    const a = 0.076, b = 0.069, s = g.sumbu({ x: 46, y: 16, w: 360, h: 118, X: [0, 0.32], Y: [0, 1], yt: [[1 / 3, '1/3'], [2 / 3, '2/3'], [1, 'Vcc']] }), v = [], q = []; let t = 0, u = 1 / 3, on = 1;
    const A = a / Math.LN2, B = b / Math.LN2; for (let i = 0; i <= 640; i++) { t = i * 0.0005; v.push([t, u]); q.push([t, on]); u += (on ? (1 - u) / A : -u / B) * 0.0005; if (u >= 2 / 3) on = 0; if (u <= 1 / 3) on = 1; }
    s.data(v.filter((_, i) => i % 4 === 0), 'v'); let d = 'M46 160'; q.forEach(([t, o]) => { d += `V${o ? 160 : 190}H${s.X(t).toFixed(1)}`; }); g.garis(d.replace(/(V\d+)H[\d.]+(?=\1H)/g, ''), 'kv a');
    g.teks(400, 152, 'keluaran', 'a', 'e').teks(56, 32, 'tegangan kapasitor', 'v', 's').ukur([46, 206], [s.X(a), 206], 'm').ukur([s.X(a), 206], [s.X(a + b), 206], 'm').teks(s.X(a / 2), 224, 'nyala 76 ms', 'k').teks(s.X(a + b / 2), 224, 'mati 69 ms', 'k').teks(226, 242, 'C = 10 µF, R1 = 1k, R2 = 10k: 6,87 kali per detik', 'k');
  });
};
