/* Menguji js/visual.js dengan data acak terhadap jawaban yang dihitung dengan
   cara lain. Jalankan: node tools/uji-visual.js */
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { TOPICS } = require('./berkas-data.js').semua();
const Visual = new Function(fs.readFileSync(path.join(__dirname, '../js/visual.js'), 'utf8') + '\nreturn Visual;')();
const A = Visual.ALAT;

let benih = 11;
const acak = n => (benih = (benih * 48271) % 2147483647) % n;
const deret = n => Array.from({ length: n }, () => 1 + acak(99));
const naik = a => a.slice().sort((x, y) => x - y);
let bingkai = 0;
const akhir = f => { bingkai += f.length; f.forEach(x => assert(x.teks && x.baris !== undefined)); return f[f.length - 1]; };

/* susun kembali pohon dari potretnya, lalu periksa bentuknya */
function bangun(potret) {
  const s = {}; let akar = null;
  potret.forEach(p => { s[p.id] = { ...p, anak: [] }; });
  potret.forEach(p => { if (p.ind === null) { assert(!akar); akar = s[p.id]; } else { assert.strictEqual(s[p.ind].y + 1, p.y); s[p.ind].anak.push(s[p.id]); } });
  Object.values(s).forEach(p => { assert(p.anak.length < 3); p.ki = p.anak.find(a => a.x < p.x); p.ka = p.anak.find(a => a.x > p.x); assert.strictEqual(p.anak.length, !!p.ki + !!p.ka); });
  return akar;
}
const tinggi = p => p ? 1 + Math.max(tinggi(p.ki), tinggi(p.ka)) : 0;
const urutan = {
  preorder: p => p ? [p.v, ...urutan.preorder(p.ki), ...urutan.preorder(p.ka)] : [],
  inorder: p => p ? [...urutan.inorder(p.ki), p.v, ...urutan.inorder(p.ka)] : [],
  postorder: p => p ? [...urutan.postorder(p.ki), ...urutan.postorder(p.ka), p.v] : [],
  levelorder: p => { let t = [p], h = []; while (t.length) { h.push(...t.map(x => x.v)); t = t.flatMap(x => [x.ki, x.ka].filter(Boolean)); } return h; }
};
const imbang = p => !p || Math.abs(tinggi(p.ki) - tinggi(p.ka)) < 2 && imbang(p.ki) && imbang(p.ka);

for (let u = 0; u < 150; u++) {
  const d = deret(2 + acak(11)), unik = naik([...new Set(d)]);

  for (const x of ['bubble', 'selection', 'insertion', 'merge', 'quick']) {
    const f = A[x].buat(d);
    const e = akhir(f);
    assert.deepStrictEqual(e.a.map(y => y.v), naik(d), x);
    f.forEach(g => {
      assert.deepStrictEqual(naik(g.a.map(y => y.v)), naik(d), x + ' kehilangan data');
      g.beres.forEach(i => assert.strictEqual(g.a[i].v, naik(d)[i], x + ' menandai beres terlalu cepat'));
    });
    if (x !== 'quick' && x !== 'selection') e.a.forEach((y, i) => assert(!i || e.a[i - 1].v !== y.v || e.a[i - 1].id < y.id, x + ' tidak stabil'));
    if (x === 'selection') assert.strictEqual(e.angka[0][1], d.length * (d.length - 1) / 2);
    if (x === 'insertion') { let inv = 0; d.forEach((p, i) => d.slice(i + 1).forEach(q => { inv += p > q; })); assert.strictEqual(e.angka[1][1], inv); }
  }

  const bst = bangun(akhir(A.bst.buat(d)).pohon);
  assert.deepStrictEqual(urutan.inorder(bst), unik);
  A.avl.buat(d).forEach(g => assert.deepStrictEqual(g.pohon.map(p => p.v), naik(g.pohon.map(p => p.v))));
  const av = akhir(A.avl.buat(d));
  assert.deepStrictEqual(av.pohon.map(p => p.v), unik);
  assert(imbang(bangun(av.pohon)), 'AVL tidak seimbang ' + d);
  for (const x of Object.keys(urutan)) assert.deepStrictEqual(akhir(A[x].buat(d)).hasil, urutan[x](bst), x);

  for (const x of [d[acak(d.length)], 1 + acak(99)]) {
    assert.strictEqual(akhir(A['bst-cari'].buat(d, x)).teks.startsWith('Ketemu'), unik.includes(x));
    const h = akhir(A['bst-hapus'].buat(d, x)).pohon;
    if (h.length) bangun(h);
    assert.deepStrictEqual(h.map(p => p.v), unik.filter(y => y !== x));
  }

  const hp = akhir(A.heap.buat(d)).larik.map(y => y.v);
  assert.deepStrictEqual(naik(hp), naik(d).slice(1));
  hp.forEach((v, i) => assert(!i || hp[(i - 1) >> 1] <= v, 'heap rusak'));

  /* Dijkstra dibandingkan dengan Floyd-Warshall */
  const sisi = Visual.SISI.map(s => [s[0], s[1], 1 + acak(9)]);
  const T = [...'ABCDEFG'], J = {};
  T.forEach(a => { J[a] = {}; T.forEach(b => { J[a][b] = a === b ? 0 : Infinity; }); });
  sisi.forEach(([a, b, w]) => { J[a][b] = J[b][a] = w; });
  T.forEach(k => T.forEach(a => T.forEach(b => { J[a][b] = Math.min(J[a][b], J[a][k] + J[k][b]); })));
  const awal = T[acak(7)];
  const dj = akhir(A.dijkstra.buat(sisi, awal));
  dj.tabel.forEach(([t, j, dari]) => {
    assert.strictEqual(j, J[awal][t]);
    if (dari) assert.strictEqual(j, J[awal][dari] + sisi.find(s => s[0] + s[1] === t + dari || s[1] + s[0] === t + dari)[2]);
  });
  assert.strictEqual(dj.pakai.length, 6);
  const langkah = {}; let batas = [awal]; langkah[awal] = 0;
  while (batas.length) batas = batas.flatMap(v => sisi.flatMap(s => s[0] === v ? [s[1]] : s[1] === v ? [s[0]] : []).filter(t => !(t in langkah) && (langkah[t] = langkah[v] + 1)));
  const b = akhir(A.bfs.buat(sisi, awal)).hasil;
  b.forEach((v, i) => assert(!i || langkah[b[i - 1]] <= langkah[v]));
  assert.deepStrictEqual(akhir(A.dfs.buat(sisi, awal)).hasil.slice().sort(), T);
  assert.deepStrictEqual(b.slice().sort(), T);
}

for (const x of Object.values(A)) {
  assert(TOPICS.some(t => t.id === x.topik), x.topik);
  const f = x.jenis === 'graf' ? x.buat(Visual.SISI, 'A') : x.buat(x.data || [50, 30, 70, 20, 40, 60, 80], x.cari);
  f.forEach(g => assert(g.baris >= -1 && g.baris < x.kode.length, x.nama));
}
Object.entries(Visual.UNTUK_TOPIK).forEach(([t, v]) => assert(A[v] && TOPICS.some(y => y.id === t)));
assert(Visual.baca('5, 3 8', 'urut').data.length === 3 && ['', '5', '5 x', '0 1', '100 2', '1 '.repeat(13)].every(s => Visual.baca(s, 'urut').galat));
console.log(Object.keys(A).length + ' animasi, ' + bingkai + ' langkah diperiksa.\nBERSIH');
