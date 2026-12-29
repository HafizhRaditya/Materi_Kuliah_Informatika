/* ============================================================
   buat-daftar.js — menyusun ulang data/daftar.js dan indeks
   pencarian data/indeks.js, memberi penanda versi (?v=) pada
   CSS dan JS di index.html supaya peramban tidak memakai versi
   lama, dan mencatat kerangka situs di sw.js.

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

const kerangka = B.susunKerangka(isi);
Object.keys(kerangka).forEach(function (f) { fs.writeFileSync(path.join(B.AKAR, f), kerangka[f]); });

const kb = function (f) { return Math.round(Buffer.byteLength(isi[f]) / 1024) + ' KB'; };
console.log('data/daftar.js: ' + d.TOPICS.length + ' topik dari ' + d.berkas.length + ' berkas, ' +
  kb('data/daftar.js') + ' (indeks pencarian ' + kb('data/indeks.js') + ')');
