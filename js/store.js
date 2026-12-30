/* ============================================================
   store.js — wadah data global.
   File ini HARUS dimuat sebelum semua file di /data.
   Jangan taruh materi di sini; materi ada di folder /data.
   ============================================================ */

/** Daftar kategori (diisi oleh data/kategori.js) */
const KATEGORI = [];

/** Jurusan dan susunan semesternya (diisi oleh data/kategori.js, dibaca js/jurusan.js) */
const JURUSAN = [];

/** Daftar semua topik (diisi oleh tiap file di /data) */
const TOPICS = [];

/** Gambar per topik: { idTopik: [{ judul, ket, svg }] } (diisi oleh data/gambar/, dibuat tools/buat-gambar.js) */
const GAMBAR = {};

/** Daftar istilah glosarium (diisi oleh data/glosarium.js) */
const GLOSARIUM = [];
