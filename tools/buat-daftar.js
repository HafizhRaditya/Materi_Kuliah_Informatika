/* ============================================================
   buat-daftar.js — menyusun ulang data/daftar.js dan indeks
   pencarian data/indeks.js, dan memberi
   penanda versi (?v=) pada CSS dan JS di index.html supaya
   peramban tidak memakai versi lama dari cache.

     node tools/buat-daftar.js

   Jalankan setiap kali isi folder /data, /js, atau /css berubah. Kalau lupa,
   `node tools/validasi.js` akan mengingatkan.
   ============================================================ */
const fs = require('fs');
const path = require('path');
const B = require('./berkas-data.js');
const d = B.semua();
const isi = B.susunDaftar(d);
Object.keys(isi).forEach(function (f) { fs.writeFileSync(path.join(B.AKAR, f), isi[f]); });

const berkasHtml = path.join(B.AKAR, 'index.html');
const html = fs.readFileSync(berkasHtml, 'utf8');
fs.writeFileSync(berkasHtml, html.replace(/((?:src|href)=")((?:css|js|data)\/[\w-]+\.(?:css|js))(?:\?v=\w+)?"/g, function (_, awal, url) {
  // Akhir baris diseragamkan supaya penandanya sama di Windows dan Linux.
  const teks = fs.readFileSync(path.join(B.AKAR, url), 'utf8').replace(/\r\n/g, '\n');
  return awal + url + '?v=' + require('crypto').createHash('md5').update(teks).digest('hex').slice(0, 8) + '"';
}));

const kb = function (f) { return Math.round(Buffer.byteLength(isi[f]) / 1024) + ' KB'; };
console.log('data/daftar.js: ' + d.TOPICS.length + ' topik dari ' + d.berkas.length + ' berkas, ' +
  kb('data/daftar.js') + ' (indeks pencarian ' + kb('data/indeks.js') + ')');
