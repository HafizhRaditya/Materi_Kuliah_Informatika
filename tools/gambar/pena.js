/* ============================================================
   pena.js — alat menggambar SVG untuk halaman topik.

   Warna tidak ditulis di sini: tiap bentuk hanya diberi kelas,
   dan css/style.css (bagian "Gambar") memberinya warna untuk
   mode terang dan gelap.

   Kelas warna : a hijau, v ungu, w kuning, r merah, m abu-abu.
   Kelas garis : pp putus-putus, tb tebal, tp tipis.
   Kelas teks  : k kecil abu-abu, b tebal, h diberi latar.
   ============================================================ */
const bulatkan = n => String(+(+n).toFixed(1));
const aman = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

class Pena {
  constructor(w, h) { this.w = w; this.h = h; this.isi = []; }
  tulis(s) { this.isi.push(s); return this; }
  el(nama, sifat, kelas) {
    const a = Object.keys(sifat).map(k => ` ${k}="${typeof sifat[k] === 'number' ? bulatkan(sifat[k]) : sifat[k]}"`).join('');
    return this.tulis(`<${nama}${kelas ? ` class="${kelas}"` : ''}${a}/>`);
  }
  /** Garis lurus lewat titik-titik, atau jalur SVG apa adanya kalau berupa teks. */
  garis(t, k = '') {
    const d = typeof t === 'string' ? t : 'M' + t.map(p => bulatkan(p[0]) + ' ' + bulatkan(p[1])).join('L');
    return this.el('path', { d }, k);
  }
  /** Kepala panah di (x, y) menghadap `sudut` derajat (0 = kanan, 90 = bawah). */
  ujung(x, y, sudut, k = '') {
    const r = sudut * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    const t = [[0, 0], [-9, -4.8], [-9, 4.8]].map(p => bulatkan(x + p[0] * c - p[1] * s) + ',' + bulatkan(y + p[0] * s + p[1] * c)).join(' ');
    return this.el('polygon', { points: t }, ('u ' + warna(k)).trim());
  }
  panah(t, k = '') {
    const [a, b] = t.slice(-2), s = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const pendek = t.slice(0, -1).concat([[b[0] - 7 * Math.cos(s), b[1] - 7 * Math.sin(s)]]);
    return this.garis(pendek, k).ujung(b[0], b[1], s * 180 / Math.PI, k);
  }
  /** Panah dua arah, misalnya untuk ukuran jarak. */
  ukur(a, b, k = '') {
    const s = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
    return this.garis([a, b], k).ujung(b[0], b[1], s, k).ujung(a[0], a[1], s + 180, k);
  }
  /** Panah melengkung; `l` = seberapa jauh lengkungnya ke kiri arah gerak. */
  lengkung(a, b, l, k = '') {
    const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1;
    const c = [(a[0] + b[0]) / 2 + dy / n * l, (a[1] + b[1]) / 2 - dx / n * l];
    const s = Math.atan2(b[1] - c[1], b[0] - c[0]);
    return this.garis(`M${bulatkan(a[0])} ${bulatkan(a[1])}Q${bulatkan(c[0])} ${bulatkan(c[1])} ${bulatkan(b[0] - 6 * Math.cos(s))} ${bulatkan(b[1] - 6 * Math.sin(s))}`, k)
      .ujung(b[0], b[1], s * 180 / Math.PI, k);
  }
  /** Teks; `a`: m tengah, s mulai dari x, e berakhir di x. */
  teks(x, y, s, k = '', a = 'm') {
    const j = { m: 'middle', s: 'start', e: 'end' }[a];
    return this.tulis(`<text x="${bulatkan(x)}" y="${bulatkan(y)}"${k ? ` class="${k}"` : ''}${a === 'm' ? '' : ` text-anchor="${j}"`}>${aman(s)}</text>`);
  }
  kotak(x, y, w, h, isi, k = '', rx = 7) {
    this.el('rect', { x, y, width: w, height: h, rx }, k);
    const b = [].concat(isi || []);
    b.forEach((s, i) => this.teks(x + w / 2, y + h / 2 + 5 + (i - (b.length - 1) / 2) * 17, s, i ? 'k' : b.length > 1 ? 'b' : ''));
    return this;
  }
  bulat(x, y, r, isi, k = '') {
    this.el('circle', { cx: x, cy: y, r }, k);
    return isi === undefined || isi === '' ? this : this.teks(x, y + 5, isi, 'b');
  }
  titik(x, y, k = '') { return this.el('circle', { cx: x, cy: y, r: 4 }, ('u ' + k).trim()); }
  poli(t, k = '') { return this.el('polygon', { points: t.map(p => bulatkan(p[0]) + ',' + bulatkan(p[1])).join(' ') }, k); }

  /* ---------- Rangkaian listrik ----------
     Komponen dua kaki digambar di tengah garis a -> b. `sisi` 1 menaruh
     tulisannya di atas (mendatar) atau kanan (tegak), -1 sebaliknya. */
  dua(a, b, setengah, badan, label, sisi, jarak) {
    const s = Math.atan2(b[1] - a[1], b[0] - a[0]), c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const p = n => [c[0] + n * Math.cos(s), c[1] + n * Math.sin(s)];
    this.garis([a, p(-setengah)]).garis([p(setengah), b]);
    this.tulis(`<g transform="translate(${bulatkan(c[0])} ${bulatkan(c[1])})rotate(${bulatkan(s * 180 / Math.PI)})">${badan}</g>`);
    const t = [].concat(label || []), datar = Math.abs(Math.cos(s)) > 0.7;
    t.forEach((x, i) => datar
      ? this.teks(c[0], sisi > 0 ? c[1] - jarak - 3 - (t.length - 1 - i) * 17 : c[1] + jarak + 16 + i * 17, x, i ? 'k' : 'b')
      : this.teks(c[0] + sisi * (jarak + 5), c[1] + 5 + (i - (t.length - 1) / 2) * 17, x, i ? 'k' : 'b', sisi > 0 ? 's' : 'e'));
    return this;
  }
  R(a, b, l, s = 1) { return this.dua(a, b, 23, '<rect x="-23" y="-9" width="46" height="18" rx="2"/>', l, s, 9); }
  C(a, b, l, s = 1) { return this.dua(a, b, 4, '<path class="tb" d="M-4 -14V14M4 -14V14"/>', l, s, 14); }
  L(a, b, l, s = 1) { return this.dua(a, b, 26, '<path d="M-26 0a6.5 6.5 0 0 1 13 0a6.5 6.5 0 0 1 13 0a6.5 6.5 0 0 1 13 0a6.5 6.5 0 0 1 13 0"/>', l, s, 9); }
  D(a, b, l, s = 1, k = '') { return this.dua(a, b, 10, `<polygon class="${k || 'a'}" points="-10,-10 -10,10 9,0"/><path class="tb" d="M10 -10V10"/>`, l, s, 11); }
  LED(a, b, l, s = 1) { return this.dua(a, b, 10, '<polygon class="r" points="-10,-10 -10,10 9,0"/><path class="tb" d="M10 -10V10"/><path class="a tp" d="M2 -14L10 -24M10 -12L18 -22"/><polygon class="u a" points="13,-28 5,-25 11,-19.5"/><polygon class="u a" points="21,-26 13,-23 19,-17.5"/>', l, s, s > 0 ? 28 : 12); }
  Z(a, b, l, s = 1) { return this.dua(a, b, 10, '<polygon class="v" points="-10,-10 -10,10 9,0"/><path class="tb" d="M5 -13L10 -10V10L15 13"/>', l, s, 13); }
  saklar(a, b, l, s = 1) { return this.dua(a, b, 17, '<path d="M-17 0L14 -14"/><circle class="u" cx="-17" cy="0" r="3"/><circle class="u" cx="17" cy="0" r="3"/>', l, s, 14); }
  /** Sumber DC; kutub + di sisi b. */
  bat(a, b, l, s = 1) { return this.dua(a, b, 6, '<path class="tb" d="M-6 -8V8"/><path d="M6 -17V17"/><path class="tp" d="M13 9.5H19M16 6.5V12.5"/>', l, s, 17); }
  ac(a, b, l, s = 1) { return this.dua(a, b, 16, '<circle r="16"/><path d="M-9 0Q-4.5 -11 0 0T9 0"/>', l, s, 16); }
  sumber(a, b, l, s = 1) { return this.dua(a, b, 15, '<circle r="15"/><path d="M-9 0H5"/><polygon class="u" points="10,0 2,-4.5 2,4.5"/>', l, s, 15); }
  gnd(x, y) { return this.garis(`M${x} ${y}V${y + 8}M${x - 11} ${y + 8}H${x + 11}M${x - 7} ${y + 13}H${x + 7}M${x - 3} ${y + 18}H${x + 3}`); }
  npn(x, y) {
    this.bulat(x + 4, y, 21).garis(`M${x - 34} ${y}H${x - 6}M${x - 6} ${y - 5}L${x + 12} ${y - 16}V${y - 36}M${x - 6} ${y + 5}L${x + 12} ${y + 16}V${y + 36}`).garis(`M${x - 6} ${y - 12}V${y + 12}`, 'tb').ujung(x + 10, y + 15, 32);
    return { b: [x - 34, y], c: [x + 12, y - 36], e: [x + 12, y + 36] };
  }
  nmos(x, y) {
    this.bulat(x + 3, y, 21).garis(`M${x - 34} ${y}H${x - 10}M${x - 3} ${y - 9}H${x + 12}V${y - 36}M${x - 3} ${y + 9}H${x + 12}V${y + 36}`)
      .garis(`M${x - 10} ${y - 10}V${y + 10}M${x - 3} ${y - 14}V${y + 14}`, 'tb').garis([[x + 4, y], [x + 12, y], [x + 12, y + 9]]).ujung(x - 1, y, 180);
    return { g: [x - 34, y], d: [x + 12, y - 36], s: [x + 12, y + 36] };
  }
  /** Op-amp; x,y = ujung keluaran. Masukan minus di atas kalau `minusAtas`. */
  opamp(x, y, minusAtas = true) {
    this.poli([[x - 62, y - 34], [x - 62, y + 34], [x, y]], 'a');
    this.teks(x - 52, y - 11, minusAtas ? '−' : '+', 'b').teks(x - 52, y + 22, minusAtas ? '+' : '−', 'b');
    const atas = [x - 62, y - 16], bawah = [x - 62, y + 16];
    return { n: minusAtas ? atas : bawah, p: minusAtas ? bawah : atas, o: [x, y] };
  }
  /** Gerbang logika 48 x 36; mengembalikan letak kaki a, b, dan keluaran o. */
  gerbang(jenis, x, y, k = 'a') {
    const balik = /^(NAND|NOR|XNOR|NOT)$/.test(jenis), dasar = { NAND: 'AND', NOR: 'OR', XNOR: 'XOR' }[jenis] || jenis;
    if (dasar === 'AND') this.garis(`M${x} ${y}H${x + 24}a18 18 0 0 1 0 36H${x}Z`, 'isi ' + k);
    else if (dasar === 'NOT') this.garis(`M${x + 4} ${y + 3}L${x + 38} ${y + 18}L${x + 4} ${y + 33}Z`, 'isi ' + k);
    else {
      this.garis(`M${x} ${y}Q${x + 28} ${y} ${x + 42} ${y + 18}Q${x + 28} ${y + 36} ${x} ${y + 36}Q${x + 13} ${y + 18} ${x} ${y}Z`, 'isi ' + k);
      if (dasar === 'XOR') this.garis(`M${x - 6} ${y}Q${x + 7} ${y + 18} ${x - 6} ${y + 36}`, k);
    }
    const u = dasar === 'NOT' ? x + 38 : x + 42;
    if (balik) this.el('circle', { cx: u + 4, cy: y + 18, r: 4 }, k);
    const m = dasar === 'AND' ? 0 : dasar === 'XOR' ? -1 : 5;
    return { a: [x + (dasar === 'NOT' ? 4 : m), y + 9], b: [x + m, y + 27], i: [x + 4, y + 18], o: [u + (balik ? 8 : 0), y + 18] };
  }
  /** Diagram waktu dari deret 0 dan 1; tiap huruf selebar `l`. */
  ombak(x, y, l, bit, k = '', t = 22) {
    let d = `M${x} ${y - (bit[0] === '1' ? t : 0)}`;
    [...bit].forEach((b, i) => { d += `V${y - (b === '1' ? t : 0)}H${bulatkan(x + (i + 1) * l)}`; });
    return this.garis(d, k);
  }

  /* ---------- Grafik ----------
     o = { x, y, w, h, X: [min, maks], Y: [min, maks], xt, yt, xl, yl, logx } */
  sumbu(o) {
    const lg = o.logx ? Math.log10 : v => v, [a, b] = o.X.map(lg), [c, d] = o.Y;
    const X = v => o.x + (lg(v) - a) / (b - a) * o.w, Y = v => o.y + o.h - (v - c) / (d - c) * o.h, g = this;
    const rapi = v => Array.isArray(v) ? v : [v, String(v).replace('.', ',').replace('-', '−')];
    (o.yt || []).map(rapi).forEach(([v, s]) => { this.garis([[o.x, Y(v)], [o.x + o.w, Y(v)]], 'kisi').teks(o.x - 8, Y(v) + 4.5, s, 'k', 'e'); });
    (o.xt || []).map(rapi).forEach(([v, s]) => { if (o.kisix) this.garis([[X(v), o.y], [X(v), o.y + o.h]], 'kisi'); this.teks(X(v), o.y + o.h + 18, s, 'k'); });
    const nol = c < 0 && d > 0 && !o.bawah ? Y(0) : o.y + o.h;
    this.garis([[o.x, o.y], [o.x, o.y + o.h]], 'm').garis([[o.x, nol], [o.x + o.w, nol]], 'm');
    if (o.xl) this.teks(o.x + o.w / 2, o.y + o.h + (o.xt ? 37 : 20), o.xl, 'k');
    if (o.yl) this.teks(o.x - (o.yt ? 30 : 0), o.y - 10, o.yl, 'k', 's');
    return {
      X, Y,
      kurva(f, k = '', n = 120, dari = o.X[0], ke = o.X[1]) {
        const t = [];
        for (let i = 0; i <= n; i++) {
          const v = o.logx ? Math.pow(10, lg(dari) + (lg(ke) - lg(dari)) * i / n) : dari + (ke - dari) * i / n;
          t.push([X(v), Y(Math.max(c, Math.min(d, f(v))))]);
        }
        g.garis(t, ('kv ' + k).trim()); return this;
      },
      data(t, k = '') { g.garis(t.map(p => [X(p[0]), Y(p[1])]), ('kv ' + k).trim()); return this; },
      titik(t, k = '') { t.forEach(p => g.titik(X(p[0]), Y(p[1]), k)); return this; },
      tegak(v, k = 'm pp') { g.garis([[X(v), o.y], [X(v), o.y + o.h]], k); return this; },
      datar(v, k = 'm pp') { g.garis([[o.x, Y(v)], [o.x + o.w, Y(v)]], k); return this; }
    };
  }

  /* ---------- Struktur ---------- */
  /** Deret sel seperti larik; isi berupa teks, kelas per sel lewat k[i]. */
  sel(x, y, w, h, isi, k = {}) {
    isi.forEach((s, i) => this.kotak(x + i * w, y, w, h, s === '' ? undefined : s, k[i] || '', 0));
    return this;
  }
  /** Tabel kecil. lebar: daftar lebar kolom; baris pertama = kepala. k['b,c'] = kelas sel. */
  tabel(x, y, lebar, baris, k = {}, t = 26) {
    baris.forEach((b, j) => {
      let cx = x;
      b.forEach((s, i) => {
        this.el('rect', { x: cx, y: y + j * t, width: lebar[i], height: t }, k[j + ',' + i] || k[j] || (j ? 'n tp' : 'kep tp'));
        this.teks(cx + lebar[i] / 2, y + j * t + t / 2 + 5, s, j ? '' : 'b');
        cx += lebar[i];
      });
    });
    return this;
  }
  /** Pohon biner. n = [nilai, kiri, kanan, kelas]; d = jarak mendatar anak pertama. */
  pohon(n, x, y, d, t = 54, r = 17) {
    const gambar = (n, x, y, d) => {
      [[n[1], -1], [n[2], 1]].forEach(([a, s]) => { if (a) { this.garis([[x, y], [x + s * d, y + t]]); gambar(a, x + s * d, y + t, d / 2); } });
      this.bulat(x, y, r, n[0], n[3] || '');
    };
    gambar(n, x, y, d); return this;
  }
  svg(judul) {
    return `<svg viewBox="0 0 ${this.w} ${this.h}" role="img" aria-label="${aman(judul).replace(/"/g, '&quot;')}">${this.isi.join('')}</svg>`;
  }
}
/** Hanya kelas warnanya, untuk kepala panah. */
function warna(k) { return (k.match(/\b[avwrm]\b/) || [''])[0]; }

module.exports = Pena;
