/* Menguji sw.js dengan peramban tiruan: situs harus bisa dibuka tanpa internet, versi baru
   menggantikan yang lama, dan unduhan yang setengah jadi tidak merusak simpanan.
   Jalankan: node tools/uji-luring.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
const B = require('./berkas-data.js');
const TAYANG = require('./siapkan-tayang.js');
const AKAR = 'https://contoh.test/situs/';
const baca = f => fs.readFileSync(path.join(B.AKAR, f));

/** Server, rak, dan jaringan tiruan. `ubah` mengganti isi berkas untuk meniru versi baru. */
function dunia() {
  const rak = {};
  const d = { hidup: true, unduhan: [], ubah: {}, rak };
  class Request { constructor(url, o) { this.url = String(url.url || url); this.method = 'GET'; this.mode = 'cors'; Object.assign(this, o); } }
  class Response { constructor(isi, status) { this.isi = isi; this.status = status; this.ok = status === 200; this.type = 'basic'; } clone() { return this; } async text() { return String(this.isi); } }
  const url = x => (x.url || x);
  const fetch = async x => {
    if (!d.hidup) throw new TypeError('Failed to fetch');
    const u = url(x); d.unduhan.push(u);
    if (u.startsWith('https://cdn.jsdelivr.net/')) return new Response('mesin', 200);
    const f = decodeURIComponent(u.slice(AKAR.length).split(/[?#]/)[0]) || 'index.html';
    const r = d.ubah[f] !== undefined ? new Response(d.ubah[f], 200)
      : fs.existsSync(path.join(B.AKAR, f)) ? new Response(baca(f), 200) : new Response('', 404);
    r.redirected = /\/index\.html$/.test(u.split(/[?#]/)[0]);     // seperti Cloudflare Pages
    return r;
  };
  const buka = n => {
    const m = rak[n] = rak[n] || new Map();
    return {
      match: async x => m.get(url(x)), put: async (x, r) => { m.set(url(x), r); }, delete: async x => m.delete(url(x)),
      keys: async () => [...m.keys()].map(u => new Request(u)),
      add: async x => { const r = await fetch(x); if (!r.ok) throw new TypeError('gagal: ' + url(x)); m.set(url(x), r); }
    };
  };
  d.pasang = async (sw = String(baca('sw.js'))) => {
    const dengar = {};
    const ctx = vm.createContext({ URL, Set, Promise, Map, setTimeout, clearTimeout, fetch, Request, console,
      caches: { open: async n => buka(n) },
      importScripts: u => { vm.runInContext(String(d.ubah[u.split('?')[0]] || baca(u.split('?')[0])), ctx); } });
    ctx.self = { registration: { scope: AKAR }, addEventListener: (n, f) => { dengar[n] = f; }, skipWaiting: async () => {}, clients: { claim: async () => {} } };
    vm.runInContext(sw, ctx);
    const jalan = async n => { let p; dengar[n]({ waitUntil: x => { p = x; } }); await p; };
    await jalan('install'); await jalan('activate');
    d.minta = async (u, mode = 'no-cors') => {
      let p = null;
      dengar.fetch({ request: new Request(new URL(u, AKAR).href, { mode }), respondWith: x => { p = x; } });
      return p ? p : fetch(new URL(u, AKAR).href);
    };
  };
  return d;
}

(async () => {
  const susunan = B.susunDaftar(B.semua());
  const sw = String(baca('sw.js'));
  const INTI = JSON.parse(/^const INTI = (.*);/m.exec(sw)[1]);
  const materi = JSON.parse(/const DAFTAR = ([\s\S]*);/.exec(susunan['data/daftar.js'])[1]).berkas.map(b => b.url);
  const gambar = JSON.parse(/const DAFTAR = ([\s\S]*);/.exec(susunan['data/daftar.js'])[1]).berkas.map(b => b.gambar).filter(Boolean);
  assert(gambar.length);

  /* 1. Semua berkas di kerangka ada, dan ikon di manifest ukurannya benar */
  INTI.forEach(u => assert(fs.existsSync(path.join(B.AKAR, u.split('?')[0])), u));
  const m = JSON.parse(baca('manifest.webmanifest'));
  m.icons.concat(...m.shortcuts.map(x => x.icons)).forEach(i => {
    const b = baca(i.src);
    assert.strictEqual(b.readUInt32BE(16) + 'x' + b.readUInt32BE(20), i.sizes, i.src);
  });

  /* 1b. Semua yang dipakai situs ikut disalin ke folder tayang/ */
  const tayang = new Set(TAYANG.daftar());
  INTI.concat(materi, gambar, '404.html', 'sw.js', '_headers').forEach(u => assert(tayang.has(u.split('?')[0]), 'tidak ikut tayang: ' + u));

  /* 2. Setelah satu kunjungan, halaman dan semua kerangkanya terbuka tanpa internet */
  const d = dunia();
  await d.pasang();
  await d.minta(materi[3]);
  await d.minta(gambar[0]);
  d.hidup = false;
  const beranda = await d.minta('./#/kuis', 'navigate');
  assert(/<title>Akar Komputer/.test(await beranda.text()));
  assert(!beranda.redirected, 'peramban menolak halaman simpanan yang berasal dari pengalihan');
  for (const u of INTI.concat(materi[3], gambar[0])) assert.strictEqual((await d.minta(u)).status, 200, u);
  await assert.rejects(d.minta(materi[4]), 'materi yang belum disimpan tidak boleh pura-pura ada');

  /* 3. Saat ada internet, halaman selalu yang terbaru */
  d.hidup = true;
  d.ubah['index.html'] = 'halaman baru';
  assert.strictEqual(await (await d.minta('./', 'navigate')).text(), 'halaman baru');
  delete d.ubah['index.html'];

  /* 4. Versi baru: yang berubah diunduh, yang lama dibuang, yang sama tidak diunduh lagi */
  const cssLama = INTI.find(u => u.startsWith('css/'));
  const naik = s => String(s).split(cssLama).join('css/style.css?v=baru0000');
  await d.minta(materi[5]);
  d.ubah['index.html'] = naik(baca('index.html'));
  d.unduhan.length = 0;
  await d.pasang(naik(sw));
  assert(d.unduhan.includes(AKAR + 'css/style.css?v=baru0000'));
  assert(!d.unduhan.some(u => /js\/app\.js/.test(u)), 'berkas yang tidak berubah diunduh ulang');
  assert(!d.rak['catatan-inti'].has(AKAR + cssLama), 'versi lama belum dibuang');
  assert(d.rak['catatan-inti'].has(AKAR + materi[5]), 'materi tersimpan ikut terbuang');

  /* 5. index.html yang masih versi lama membatalkan pemasangan tanpa merusak simpanan */
  const e = dunia();
  await e.pasang();
  const sebelum = await (await e.minta('./', 'navigate')).text();
  await assert.rejects(e.pasang(naik(sw)), /belum versi terbaru/);
  e.hidup = false;
  await e.pasang().catch(() => {});
  assert.strictEqual(await e.rak['catatan-inti'].get(AKAR + 'index.html').text(), sebelum);

  /* 6. Mesin bahasa dari CDN disimpan setelah sekali dipakai */
  const f = dunia();
  await f.pasang();
  const cdn = 'https://cdn.jsdelivr.net/npm/contoh@1.0.0/x.js';
  await f.minta(cdn);
  await new Promise(r => setTimeout(r, 10));
  f.hidup = false;
  assert.strictEqual(await (await f.minta(cdn)).text(), 'mesin');

  console.log(INTI.length + ' berkas kerangka, ' + materi.length + ' berkas materi, ' + gambar.length + ' berkas gambar');
  console.log('BERSIH');
})().catch(e => { console.error('GAGAL: ' + e.stack); process.exit(1); });
