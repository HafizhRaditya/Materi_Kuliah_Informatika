/* Menyalin berkas yang dibutuhkan pengunjung ke folder tayang/, tanpa alat, README, dan
   berkas kerja. Dipakai Cloudflare Pages sebagai perintah build.
   Jalankan: node tools/siapkan-tayang.js */
const fs = require('fs');
const path = require('path');
const AKAR = path.join(__dirname, '..');
const TUJUAN = path.join(AKAR, 'tayang');
const ISI = ['index.html', '404.html', '_headers', 'sw.js', 'manifest.webmanifest', 'css', 'js', 'data', 'font', 'ikon'];
const BATAS = 25 * 1024 * 1024;                       // batas satu berkas di Cloudflare Pages

/** Semua berkas yang akan tayang, relatif terhadap akar situs. */
function daftar() {
  return ISI.flatMap(n => {
    const p = path.join(AKAR, n);
    if (!fs.statSync(p).isDirectory()) return [n];
    return fs.readdirSync(p, { recursive: true }).map(f => n + '/' + String(f).replace(/\\/g, '/'))
      .filter(f => fs.statSync(path.join(AKAR, f)).isFile());
  });
}

function susun() {
  const semua = daftar();
  const besar = semua.filter(f => fs.statSync(path.join(AKAR, f)).size > BATAS);
  if (besar.length) throw new Error('Lebih dari 25 MB: ' + besar.join(', '));
  fs.rmSync(TUJUAN, { recursive: true, force: true });
  semua.forEach(f => fs.cpSync(path.join(AKAR, f), path.join(TUJUAN, f)));
  console.log('tayang/: ' + semua.length + ' berkas');
}

module.exports = { daftar };
if (require.main === module) susun();
