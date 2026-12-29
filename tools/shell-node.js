/* ============================================================
   shell-node.js — menyalakan terminal situs di Node, untuk
   pengujian. Bukan dijalankan langsung.

   Shell-nya diambil dari jsDelivr dan dimuat dari memori, jadi
   tidak ada yang disimpan di komputer.
   ============================================================ */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const AKAR = path.join(__dirname, '..');
const CDN = 'https://cdn.jsdelivr.net/npm/';

async function ambil(url) {
  for (let i = 0; ; i++) {
    try { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); return await r.text(); } catch (x) { if (i > 2) throw x; await new Promise(function (t) { setTimeout(t, 1000 * (i + 1)); }); }
  }
}
function data(t) { return 'data:text/javascript;base64,' + Buffer.from(t).toString('base64'); }

/** { Terminal, Perintah, Router, PELAJARAN, Jalankan }, siap dipakai. */
exports.siapkan = async function () {
  const [jb, sprintf, diff] = await Promise.all([ambil(CDN + 'just-bash@3.6.5/dist/bundle/browser.js'), ambil(CDN + 'sprintf-js@1.1.3/+esm'), ambil(CDN + 'diff@8.0.4/+esm')]);
  const ganti = { 'sprintf-js': data(sprintf), diff: data(diff), turndown: data('export default class{turndown(s){return s}}'), 'node:zlib': 'node:zlib' };
  const dunia = { console, Uint8Array, ArrayBuffer, Blob, Response, CompressionStream, DecompressionStream, fetch, setTimeout, clearTimeout, setInterval, clearInterval, AbortController, TextEncoder, TextDecoder, URL, URLSearchParams, crypto, atob, btoa, navigator: { onLine: true }, performance, location: { protocol: 'https:' }, Muat: { modul: function () { return Promise.resolve(); } } };
  vm.createContext(dunia);
  const nama = ['jalankan', 'mesin', 'perintah', 'git', 'proyek', 'router', 'suricata', 'pelajaran', 'terminal'].filter(function (n) { return fs.existsSync(path.join(AKAR, 'js', n + '.js')); });
  vm.runInContext(nama.map(function (n) { return fs.readFileSync(path.join(AKAR, 'js', n + '.js'), 'utf8'); }).join('\n;\n') +
    '\n;this.keluar = { Terminal, Perintah, Router, Jalankan, Mesin, PELAJARAN: typeof PELAJARAN === "undefined" ? [] : PELAJARAN };', dunia, { filename: 'terminal' });
  dunia.keluar.Terminal.pakai(await import(data(dunia.keluar.Terminal.rakit(jb, ganti))));
  return dunia.keluar;
};
