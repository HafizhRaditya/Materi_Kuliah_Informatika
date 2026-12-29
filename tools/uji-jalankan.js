/* Menjalankan semua contoh JavaScript dua kali — di Node.js dan di konsol
   tiruan js/jalankan.js — lalu membandingkan keluarannya baris demi baris.
   Jalankan: node tools/uji-jalankan.js */
const { execFile } = require('child_process');
const Jalankan = require('../js/jalankan.js');
const { TOPICS } = require('./berkas-data.js').semua();
const util = require('util');

// Waktu ukur dan kedalaman rekursi memang berbeda tiap kali dijalankan.
const samakan = s => s.replace(/\r/g, '').split('\n').map(b => b.replace(/\s+$/, '')).filter(b => !/\d ?ms\b|detik|kedalaman maksimum/.test(b)).join('\n').trim();
const node = kode => new Promise(r => {
  const p = execFile(process.execPath, ['-'], { timeout: 20000 }, (e, out, err) => r(samakan(out + (e ? 'GALAT ' + err.slice(0, 300) : ''))));
  p.stdin.end(kode);
});
const tiruan = kode => new Promise(r => {
  let hasil = '';
  const k = Jalankan.buatKonsol(t => { hasil += t; }, 2000);
  try { new Function('console', 'process', kode)(k.console, k.process); }
  catch (x) { k.kuras(); hasil += 'GALAT ' + x.message; }
  setTimeout(() => { k.kuras(); r(samakan(hasil)); }, 400);
});

// Isi Worker yang sebenarnya, dijalankan dengan Worker tiruan: `await` di luar fungsi, galat, dan urutannya.
async function ujiPekerja() {
  global.Blob = class { constructor(b) { this.isi = b[0]; } };
  URL.createObjectURL = b => b.isi;
  URL.revokeObjectURL = () => {};
  global.Worker = class {
    constructor(teks) {
      const kirim = d => setImmediate(() => this.onmessage({ data: d }));
      this.self = { postMessage: kirim, setTimeout, setInterval: (f, n) => setInterval(f, n).unref(), addEventListener() {} };
      new Function('self', teks)(this.self);
    }
    postMessage(d) { this.self.onmessage({ data: d }); }
    terminate() {}
  };
  const kasus = [
    ['console.log(1 + 1);', '2\n', ''],
    ['const t = ms => new Promise(r => setTimeout(r, ms));\nconsole.log("a");\nawait t(30);\nconsole.log("b");', 'a\nb\n', ''],
    ['for await (const x of [1, Promise.resolve(2)]) console.log(x);', '1\n2\n', ''],
    ['console.log("a");\nawait Promise.reject(new Error("gagal"));\nconsole.log("b");', 'a\n', 'Error: gagal'],
    ['// await hanya disebut\nconsole.log("a"', '', 'SyntaxError'],
    ['const a = ;', '', 'SyntaxError'],
    ['null.x;', '', 'TypeError']
  ];
  let beda = 0;
  for (const [kode, teks, galat] of kasus) {
    const h = await new Promise(r => {
      let isi = '';
      Jalankan.js(kode, { teks: s => { isi += s; }, galat: s => r([isi, s]), selesai: () => r([isi, '']) });
    });
    if (h[0] === teks && (galat ? h[1].startsWith(galat) : !h[1])) continue;
    beda++;
    console.log('BEDA PEKERJA ' + JSON.stringify(kode) + '\n  didapat: ' + JSON.stringify(h));
  }
  Jalankan.hentikan();
  console.log(kasus.length + ' perilaku Worker diperiksa, ' + beda + ' berbeda.');
  return beda;
}

// Nilai acak (berbenih tetap) dibandingkan dengan util.inspect.
function ujiAcak(n) {
  let s = 7;
  const r = k => (s = (s * 1103515245 + 12345) % 2147483648) % k;
  const kata = ['a', 'kunci-1', "it's", 'Budi', 'x\ny', '', 'panjang sekali teksnya', 'q"z'];
  const nilai = d => {
    const j = r(d > 1 ? 6 : 9);
    if (j < 2) return r(1000) - 200;
    if (j === 2) return kata[r(8)];
    if (j === 3) return [null, undefined, true, -0, 1.5, NaN][r(6)];
    if (j < 6) return kata[r(8)];
    if (j === 6) return Array.from({ length: r(30) }, () => (r(2) ? r(500) : nilai(d + 1)));
    if (j === 7) return Object.fromEntries(Array.from({ length: r(6) }, (_, i) => ['k' + i, nilai(d + 1)]));
    return r(2) ? new Map([[kata[r(8)], nilai(d + 1)]]) : new Set([r(9), kata[r(8)]]);
  };
  let beda = 0;
  for (let i = 0; i < n; i++) {
    const v = r(4) ? (r(2) ? Array.from({ length: r(40) }, () => (i % 2 ? r(10000) : nilai(1))) : { a: nilai(0), b: nilai(0) }) : nilai(0);
    let h = '';
    const k = Jalankan.buatKonsol(t => { h += t; }, 1e6);
    k.console.log(v); k.kuras();
    if (h !== util.format(v) + '\n' && beda++ < 3) console.log('BEDA ACAK\n' + util.format(v) + '\n---\n' + h);
  }
  console.log(n + ' nilai acak dibandingkan dengan util.inspect, ' + beda + ' berbeda.');
  return beda;
}

(async () => {
  const js = TOPICS.filter(t => t.kode && t.kode.js);
  const jalan = js.filter(t => Jalankan.cara(t.kode, 'js') === 'jalan');
  const acak = ujiAcak(3000) + await ujiPekerja();
  let beda = 0;
  const antre = jalan.slice();
  await Promise.all([1, 2, 3, 4].map(async () => {
    for (let t; (t = antre.shift());) {
      const [a, b] = await Promise.all([node(t.kode.js), tiruan(t.kode.js)]);
      if (a === b) continue;
      beda++;
      const A = a.split('\n'), B = b.split('\n'), i = A.findIndex((x, n) => x !== B[n]);
      console.log('BEDA ' + t.id + '\n  node  : ' + A.slice(i, i + 3).join(' ⏎ ') + '\n  tiruan: ' + B.slice(i, i + 3).join(' ⏎ '));
    }
  }));
  const tidak = js.filter(t => !Jalankan.cara(t.kode, 'js')).map(t => t.id);
  console.log(jalan.length + ' contoh JavaScript dibandingkan dengan Node.js, ' + beda + ' berbeda.' +
    (tidak.length ? ' Tidak bisa di peramban: ' + tidak.join(', ') + '.' : ''));
  console.log(beda + acak ? 'ADA MASALAH' : 'BERSIH');
  process.exit(beda + acak ? 1 : 0);
})();
