/* uji-render.js — menjalankan mesin render terhadap SELURUH konten.

   Bedanya dengan validasi.js: validasi.js memeriksa *struktur* data
   (field wajib, id unik, backtick berpasangan). Skrip ini melangkah
   lebih jauh dengan benar-benar memanggil fmt() dan hl() pada tiap
   blok, lalu memeriksa hasil HTML-nya.

   Yang ditangkapnya dan tidak tertangkap validasi.js:
   - pagar ``` gaya Markdown, yang tidak didukung fmt() dan menyisakan
     backtick mentah di halaman
   - penampung kode sebaris yang bocor sebagai <<0>>
   - tag atau span yang tidak berpasangan
   - bahasa di blok `kode` yang tidak terdaftar di URUTAN_BAHASA,
     sehingga tabnya tidak akan pernah muncul di situs
   - gambar yang basi, salah topik, atau warnanya tidak ikut mode gelap

   Cara pakai:  node tools/uji-render.js

   Semua berkas di folder /data dibaca, jadi berkas baru otomatis
   ikut terperiksa. app.js sengaja dilewati karena ia butuh document. */
const fs = require('fs');
const path = require('path');

const akar = path.join(__dirname, '..');
const berkas = ['js/store.js', 'data/kategori.js', ...require('./berkas-data.js').materi(),
                'data/glosarium.js', 'js/highlight.js', 'js/ikon.js'];

let src = '';
for (const b of berkas) {
  src += fs.readFileSync(path.join(akar, b), 'utf8') + '\n;\n';
}
src += 'return { TOPICS, KATEGORI, GLOSARIUM, hl, fmt, fmtSebaris, LANGS, URUTAN_BAHASA, IKON, IKON_MK };';

const { TOPICS, KATEGORI, GLOSARIUM, hl, fmt, fmtSebaris, LANGS, URUTAN_BAHASA, IKON, IKON_MK } = new Function(src)();

let cekProsa = 0, cekKode = 0;
const masalah = [];

function prosa(nilai, dimana) {
  if (typeof nilai !== 'string' || !nilai.trim()) return;
  cekProsa++;
  let out;
  try { out = fmt(nilai); }
  catch (e) { masalah.push(dimana + ' -> fmt() melempar: ' + e.message); return; }
  if (/<<\d+>>/.test(out))    masalah.push(dimana + ' -> penampung kode sebaris bocor ke keluaran');
  if (out.includes('`'))      masalah.push(dimana + ' -> masih ada backtick mentah di hasil render');
  if (/\\\*/.test(out.replace(/<code[^>]*>[\s\S]*?<\/code>/g, ''))) masalah.push(dimana + ' -> \\* tidak didukung fmt(), tulis * saja');
  const buka = (out.match(/<(p|ul|li|strong|code|table|thead|tbody|tr|th|td)\b/g) || []).length;
  const tutup = (out.match(/<\/(p|ul|li|strong|code|table|thead|tbody|tr|th|td)>/g) || []).length;
  if (buka !== tutup)         masalah.push(dimana + ' -> tag tidak berpasangan (' + buka + ' buka, ' + tutup + ' tutup)');
  // Tabel bergaya markdown yang tidak terdeteksi tersisa sebagai deretan
  // pipa di dalam satu <p>. Penandanya baris pemisah |---|, bukan sekadar
  // pipa -- notasi kardinalitas seperti |A| x |B| juga memakai pipa.
  if (/\|\s*:?-{2,}:?\s*\|/.test(out))
    masalah.push(dimana + ' -> ada tabel markdown yang tidak terender (baris pemisah bocor)');
}

KATEGORI.forEach(k => { if (!IKON[IKON_MK[k.id]]) masalah.push('kategori ' + k.id + ' -> ikonnya belum ada di IKON_MK (js/ikon.js)'); });

for (const t of TOPICS) {
  const id = t.id;
  if (!KATEGORI.some(k => k.id === t.kategori))
    masalah.push(id + ' -> kategori "' + t.kategori + '" tidak terdaftar di kategori.js');

  prosa(t.konsep, id + '.konsep');
  prosa(t.analogi, id + '.analogi');
  prosa(t.fungsi, id + '.fungsi');
  if (t.praktik) {
    prosa(t.praktik.tujuan, id + '.praktik.tujuan');
    (t.praktik.alat || []).forEach((a, i) => prosa(a, id + '.praktik.alat[' + i + ']'));
    (t.praktik.langkah || []).forEach((l, i) => prosa(l.isi, id + '.praktik.langkah[' + i + '].isi'));
    // judul langkah ditampilkan apa adanya, tanpa fmt()
    (t.praktik.langkah || []).forEach((l, i) => { if (/`|\*\*/.test(l.judul)) masalah.push(id + '.praktik.langkah[' + i + '].judul -> format sebaris bocor'); });
    (t.praktik.cek || []).forEach((c, i) => prosa(c, id + '.praktik.cek[' + i + ']'));
  }
  // Bahasa Mudah wajib di setiap topik: penjelasan, padanan istilah, dan pertanyaan uji diri.
  const f = t.feynman || {};
  if (!f.inti || f.inti.split(/\s+/).length < 40 || (f.istilah || []).length < 3 || (f.uji || []).length < 2)
    masalah.push(id + ' -> Bahasa Mudah (feynman) belum lengkap: inti minimal 40 kata, istilah 3, uji 2');
  if (t.kompleksitas) prosa(t.kompleksitas.intuisi, id + '.kompleksitas.intuisi');
  if (t.feynman) {
    prosa(t.feynman.inti, id + '.feynman.inti');
    (t.feynman.uji || []).forEach((u, i) => prosa(u, id + '.feynman.uji[' + i + ']'));
    (t.feynman.istilah || []).forEach((x, i) => ['awam', 'teknis'].forEach(f => {
      const out = fmtSebaris(x[f]);
      cekProsa++;
      if (/<<\d+>>/.test(out) || out.includes('`') || /<p>/.test(out))
        masalah.push(id + '.feynman.istilah[' + i + '].' + f + ' -> format sebaris bocor');
    }));
  }
  (t.proyek || []).forEach((p, i) => prosa(p.isi, id + '.proyek[' + i + '].isi'));
  (t.kunci || []).forEach((k, i) => ['petunjuk', 'jawab', 'catatan'].forEach(f => prosa(k[f], id + '.kunci[' + i + '].' + f)));

  (t.logicSyntax || []).forEach((l, i) => {
    prosa(l.penjelasan, id + '.logicSyntax[' + i + '].penjelasan');
    const bhs = l.bahasa || 'cpp';
    if (!LANGS[bhs]) masalah.push(id + '.logicSyntax[' + i + '] -> bahasa "' + bhs + '" tidak ada di LANGS');
    if (l.kode) { cekKode++; try { hl(l.kode, bhs); } catch (e) { masalah.push(id + '.logicSyntax[' + i + '] -> hl() melempar: ' + e.message); } }
  });

  // rand() milik C menghasilkan deret yang berbeda di Windows dan Linux, jadi keluarannya tidak bisa dicocokkan.
  if (id !== 'sorting-lanjutan') (t.kunci || []).map(k => [k.bahasa, k.kode]).concat(Object.entries(t.kode || {})).forEach(([b, kode]) => {
    if (['c', 'cpp'].includes(b) && /\brand\(\)/.test(kode || '')) masalah.push(id + ' -> kode ' + b + ' memakai rand(); tulis pembangkit acak sendiri supaya hasilnya sama di semua komputer');
  });
  Object.keys(t.kode || {}).forEach(bhs => {
    if (!LANGS[bhs])          masalah.push(id + '.kode -> bahasa "' + bhs + '" tidak ada di LANGS');
    if (!URUTAN_BAHASA.includes(bhs)) masalah.push(id + '.kode -> "' + bhs + '" tidak ada di URUTAN_BAHASA, tabnya tak akan muncul');
    cekKode++;
    try {
      const out = hl(t.kode[bhs], bhs);
      const buka = (out.match(/<span\b/g) || []).length;
      const tutup = (out.match(/<\/span>/g) || []).length;
      if (buka !== tutup) masalah.push(id + '.kode.' + bhs + ' -> span tidak berpasangan');
    } catch (e) { masalah.push(id + '.kode.' + bhs + ' -> hl() melempar: ' + e.message); }
  });

  (t.kesalahanUmum || []).forEach((k, i) => {
    ['salah', 'kenapa', 'benar'].forEach(f => prosa(k[f], id + '.kesalahanUmum[' + i + '].' + f));
  });
}

GLOSARIUM.forEach((g, i) => { prosa(g.definisi, 'glosarium[' + i + '].definisi'); prosa(g.contoh, 'glosarium[' + i + '].contoh'); });

/* Gambar: berkasnya sama dengan yang dihasilkan sumbernya, menempel di topik yang benar, dan
   warnanya lewat kelas supaya ikut mode gelap. */
const { susun, TUJUAN } = require('./buat-gambar.js');
const bacaAda = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n') : '';
const gambarBaru = susun();
let cekGambar = 0;
fs.readdirSync(TUJUAN).filter(f => !gambarBaru[f]).forEach(f => masalah.push('data/gambar/' + f + ' -> tidak punya sumber di tools/gambar/'));
Object.keys(gambarBaru).forEach(f => {
  if (bacaAda(path.join(TUJUAN, f)) !== gambarBaru[f]) masalah.push('data/gambar/' + f + ' -> basi, jalankan node tools/buat-gambar.js && node tools/buat-daftar.js');
  const pemilik = new Set(new Function('KATEGORI', 'TOPICS', bacaAda(path.join(akar, 'data', f)) + ';return TOPICS;')([], []).map(t => t.id));
  const G = new Function('GAMBAR', gambarBaru[f] + 'return GAMBAR;')({});
  Object.keys(G).forEach(id => G[id].forEach((g, i) => {
    const di = 'gambar ' + id + '[' + i + ']';
    cekGambar++;
    if (!pemilik.has(id)) masalah.push(di + ' -> topiknya tidak ada di data/' + f);
    if (!g.judul || !g.ket) masalah.push(di + ' -> judul atau keterangannya kosong');
    if (/`|\*\*|\*[^\s*][^*]*\*|<<\d+>>/.test(g.judul + fmtSebaris(g.ket))) masalah.push(di + ' -> format sebaris bocor di keterangannya');
    if (/NaN|undefined|Infinity/.test(g.svg)) masalah.push(di + ' -> ada angka yang gagal dihitung');
    if (/(fill|stroke|style|id)="/.test(g.svg)) masalah.push(di + ' -> warna harus lewat kelas, dan tidak boleh memakai id');
  }));
});

console.log('Topik diperiksa   : ' + TOPICS.length);
console.log('Blok prosa dirender: ' + cekProsa);
console.log('Blok kode diwarnai : ' + cekKode);
console.log('Gambar diperiksa  : ' + cekGambar);
console.log('');
if (masalah.length === 0) console.log('BERSIH - seluruh konten berhasil dirender tanpa masalah.');
else { console.log('DITEMUKAN ' + masalah.length + ' MASALAH:'); masalah.slice(0, 40).forEach(m => console.log('  - ' + m)); process.exitCode = 1; }
