/* ============================================================
   uji-terminal.js — menjalankan semua pelajaran terminal dan
   contoh Bash di materi, langkah demi langkah.

   Jalankan:  node tools/uji-terminal.js
              node tools/uji-terminal.js izin git-dasar   (sebagian)

   Butuh internet untuk mengambil shell-nya (0,6 MB). Pelajaran yang
   memakai compiler atau PHP (server: true) hanya diperiksa pola
   perintahnya; jalannya diuji di peramban.
   ============================================================ */
const { siapkan } = require('./shell-node.js');
const { semua } = require('./berkas-data.js');
const pilih = process.argv.slice(2);
const galat = [];
let langkah = 0, contoh = 0;
function rapi(s) { return s.trim().replace(/\s+/g, ' ').replace(/;$/, ''); }
function warna(s) { return String(s).replace(/\x1b\[[\d;]*m/g, ''); }

(async function () {
  const T = await siapkan(), Terminal = T.Terminal, d = semua();

  /* 1. Baris yang belum selesai */
  [['ls', false], ['echo "a', true], ["echo 'a\nb'", false], ['cat <<E\nx', true], ['cat <<E\nx\nE', false], ['for i in 1 2; do', true], ['for i in 1; do echo $i; done', false], ['if true; then\necho a', true], ['ls |', true], ['true &&', true], ['f() {', true], ['f() { ls; }', false], ['echo a # "', false], ['echo ${x}', false], ['echo a \\', true], ['echo done', false], ["awk '{print $1}' x", false], ['while read b; do echo $b; done < x', false]].forEach(function (x) {
    if (Terminal.belumLengkap(x[0]) !== x[1]) galat.push('belumLengkap(' + JSON.stringify(x[0]) + ') seharusnya ' + x[1]);
  });

  /* 2. Pelajaran */
  const id = {}, topik = {};
  d.TOPICS.forEach(function (t) { topik[t.id] = true; });
  await Promise.all(T.PELAJARAN.filter(function (p) { return !pilih.length || pilih.indexOf(p.id) !== -1; }).map(async function (p) {
    if (id[p.id]) galat.push('Id pelajaran kembar: ' + p.id);
    id[p.id] = true;
    p.topik.forEach(function (t) { if (!topik[t]) galat.push(p.id + ': topik tidak ada: ' + t); });
    p.langkah.forEach(function (l, i) {
      langkah++;
      if (!l.t || !l.p) galat.push(p.id + ' langkah ' + (i + 1) + ': isinya kurang');
      if (l.c && !l.c.test(rapi(l.p))) galat.push(p.id + ' langkah ' + (i + 1) + ': contohnya sendiri tidak cocok dengan polanya');
    });
    if (p.server) return;
    const S = await Terminal.nyalakan({ tty: true, tulis: function () {}, tanya: function () { return Promise.resolve(''); } }), sinyal = new AbortController().signal;
    let mode = p.mode || 'bash';
    if (p.mode === 'mikrotik') S.os.router = T.Router.awal();
    for (const r of p.router || []) { const h = await T.Router.jalan(S.os.router, r); if (h.e) galat.push(p.id + ' (router): ' + h.e); }
    if (p.siap) { S.tty = false; const h = await Terminal.laksana(S, p.siap, sinyal); S.tty = true; if (h.k) galat.push(p.id + ' (siap): ' + h.e); }
    for (let i = 0; i < p.langkah.length; i++) {
      const l = p.langkah[i];
      let h;
      if (mode === 'mikrotik') { const r = await T.Router.jalan(S.os.router, l.p); h = { o: r.o, e: r.e, k: r.e ? 1 : 0 }; }
      else if (/[^&]&$/.test(l.p)) h = { o: T.Perintah.dibelakang(S.os, l.p.replace(/\s*&$/, '')), e: '', k: 0 };
      else h = await Terminal.laksana(S, l.p, sinyal);
      S.os.minta = null;
      if (process.env.LIHAT) console.log('\n' + p.id + ' ' + (i + 1) + '. ' + l.p + '\n' + warna(h.o + h.e).slice(0, Number(process.env.LIHAT)));
      if (!!h.k !== !!l.gagal) galat.push(p.id + ' langkah ' + (i + 1) + ' (' + l.p.slice(0, 60) + '): kode ' + h.k + ' ' + warna(h.e || h.o).trim().slice(0, 200));
      if (!l.gagal && h.e && !/^(Switched|Cloning|Created|To |remote|Already|Auto|tar: Removing)|erver (running|started)/.test(h.e) && !/^git |^composer|^npm/.test(l.p)) galat.push(p.id + ' langkah ' + (i + 1) + ': ada pesan galat padahal berhasil: ' + warna(h.e).trim().slice(0, 200));
    }
  }));

  /* 3. Contoh Bash di materi yang tidak butuh compiler */
  if (!pilih.length) {
    const uji = [];
    d.TOPICS.forEach(function (t) {
      if (t.kode.bash) uji.push([t.id, t.kode.bash, t.output]);
      Object.keys(t.kunci || {}).forEach(function (i) { const k = t.kunci[i]; if (k.bahasa === 'bash' && k.keluaran && !k.belumDijalankan) uji.push([t.id + '#' + i, k.kode, k.keluaran]); });
    });
    const sama = function (s) { return String(s).replace(/[ \t]+$/gm, '').trim(); };
    await Promise.all(uji.filter(function (u) { return !/\b(gcc|g\+\+|cc|javac|java|python3?|php|node|openssl)\b/.test(u[1]); }).map(async function (u) {
      let o = '';
      contoh++;
      await Terminal.skrip(u[1], '', { teks: function (s) { o += s; }, galat: function (s) { o += s; }, catatan: function () {}, status: function () {} }, new AbortController().signal);
      if (sama(o) !== sama(u[2])) galat.push(u[0] + ': keluarannya berbeda.\n--- di materi\n' + sama(u[2]) + '\n--- di terminal\n' + sama(o));
    }));
  }

  console.log(T.PELAJARAN.length + ' pelajaran, ' + langkah + ' langkah, ' + contoh + ' contoh Bash');
  if (galat.length) { console.log('\n' + galat.length + ' masalah:\n- ' + galat.join('\n- ')); process.exit(1); }
  console.log('BERSIH');
  process.exit(0);
})().catch(function (x) { console.error(x); process.exit(1); });
