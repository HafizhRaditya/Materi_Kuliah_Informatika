/* ============================================================
   jalankan.js — menjalankan contoh kode langsung di halaman.

   JavaScript dijalankan di Web Worker: terpisah dari halaman, jadi
   perulangan tanpa akhir bisa dihentikan tanpa membuat situs macet.
   HTML/CSS ditampilkan di <iframe sandbox>, tanpa akses ke situs ini.

   Bahasa lain dijalankan js/mesin.js, yang baru dimuat saat dibutuhkan.

   Diuji oleh `node tools/uji-jalankan.js`, yang membandingkan
   keluarannya dengan Node.js untuk semua contoh JavaScript.
   ============================================================ */
const Jalankan = (function () {
  'use strict';
  const BATAS_WAKTU = 3000;
  const BATAS_TUNGGU = 15000;                    // untuk kode yang memakai `await` di luar fungsi
  const BATAS_BARIS = 2000;

  /** Tiruan `console` dan `process`. Harus berdiri sendiri: teks fungsinya
      disalin ke dalam Worker, jadi tidak boleh memakai variabel dari luar. */
  function buatKonsol(kirim, batas) {
    let penyangga = '';
    let baris = 0;
    let inden = '';
    let dalamTerakhir = 0;                       // kedalaman objek yang terakhir disusun

    function kunci(k) { return typeof k === 'symbol' ? '[' + String(k) + ']' : /^[A-Za-z_$][\w$]*$/.test(k) ? k : kutip(k); }
    function kutip(s) {
      const q = s.indexOf("'") === -1 ? "'" : s.indexOf('"') === -1 ? '"' : s.indexOf('`') === -1 ? '`' : "'";
      return q + s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\t/g, '\\t').replace(q === "'" ? /'/g : /$^/, "\\'") + q;
    }
    /** Aturan pemecahan barisnya mengikuti util.inspect milik Node.js. */
    function gabung(awalan, buka, isi, tutup, dalam, larik) {
      if (!isi.length) return awalan + buka + tutup;
      const kelompok = larik && isi.length > 6 ? kolomkan(isi, dalam, larik === 'angka') : isi;
      const satu = isi.join(', ');
      if (kelompok === isi && satu.length + awalan.length + dalam * 2 + 13 <= 80 && dalamTerakhir - dalam < 3 && satu.indexOf('\n') === -1) {
        return awalan + buka + ' ' + satu + ' ' + tutup;
      }
      const sp = '\n' + '  '.repeat(dalam + 1);
      return awalan + buka + sp + kelompok.join(',' + sp) + '\n' + '  '.repeat(dalam) + tutup;
    }

    function kolomkan(isi, dalam, angka) {
      const n = isi[isi.length - 1].indexOf('... ') === 0 ? isi.length - 1 : isi.length;
      const panjang = isi.slice(0, n).map(function (x) { return x.length + 2; });
      const total = panjang.reduce(function (a, b) { return a + b; }, 0);
      const maks = Math.max.apply(null, panjang);
      if (maks * 3 + dalam * 2 >= 80 || (total / maks <= 5 && maks > 8)) return isi;
      const bias = Math.max(maks - 3 - Math.sqrt(maks - total / isi.length), 1);
      const kolom = Math.min(Math.round(Math.sqrt(2.5 * bias * n) / bias), Math.floor((80 - dalam * 2) / maks), 12, 15);
      if (kolom <= 1) return isi;
      const lebar = [];
      for (let k = 0; k < kolom; k++) {
        let m = 0;
        for (let i = k; i < n; i += kolom) m = Math.max(m, panjang[i]);
        lebar.push(m);
      }
      const hasil = [];
      for (let i = 0; i < n; i += kolom) {
        const akhir = Math.min(i + kolom, n);
        let b = '';
        for (let j = i; j < akhir; j++) {
          const ujung = j === akhir - 1;
          const x = isi[j] + (ujung ? '' : ', ');
          b += angka ? x.padStart(lebar[j - i] - (ujung ? 2 : 0)) : ujung ? x : x.padEnd(lebar[j - i]);
        }
        hasil.push(b);
      }
      return hasil.concat(isi.slice(n));
    }

    function rupa(v, dalam, jejak) {
      if (typeof v === 'string') return kutip(v);
      if (typeof v === 'bigint') return v + 'n';
      if (Object.is(v, -0)) return '-0';
      if (typeof v === 'function') {
        return /^class\b/.test(Function.prototype.toString.call(v)) ? '[class ' + (v.name || '(anonymous)') + ']'
          : '[Function' + (v.name ? ': ' + v.name : ' (anonymous)') + ']';
      }
      if (v === null || typeof v !== 'object') return String(v);
      if (jejak.indexOf(v) !== -1) return '[Circular *1]';
      if (v instanceof Error) return v.stack && v.stack.indexOf(v.message) !== -1 ? v.stack : v.name + ': ' + v.message;
      if (v instanceof Date) return v.toISOString();
      if (v instanceof RegExp) return String(v);
      const proto = Object.getPrototypeOf(v);
      const nama = proto && proto.constructor ? proto.constructor.name : '';
      if (dalam > 2) return Array.isArray(v) ? '[Array]' : '[' + (nama || 'Object') + ']';

      dalamTerakhir = dalam;
      const jejakBaru = jejak.concat([v]);
      const anak = function (x) { return rupa(x, dalam + 1, jejakBaru); };
      const sifat = function (daftar) {
        return daftar.map(function (k) {
          const d = Object.getOwnPropertyDescriptor(v, k);
          const isi = d.get ? (d.set ? '[Getter/Setter]' : '[Getter]') : d.set ? '[Setter]' : anak(d.value);
          return kunci(k) + ': ' + isi;
        });
      };
      if (Array.isArray(v) || ArrayBuffer.isView(v)) {
        const isi = [];
        for (let i = 0; i < Math.min(v.length, 100); i++) {
          if (i in v) { isi.push(anak(v[i])); continue; }
          let n = 0;
          while (i < v.length && !(i in v)) { n++; i++; }
          i--;
          isi.push('<' + n + ' empty item' + (n > 1 ? 's' : '') + '>');
        }
        if (v.length > 100) isi.push('... ' + (v.length - 100) + ' more item' + (v.length > 101 ? 's' : ''));
        const lain = Object.keys(v).filter(function (k) { return !/^\d+$/.test(k); });
        const angka = Array.prototype.every.call(v, function (x) { return typeof x === 'number' || typeof x === 'bigint'; });
        return gabung(nama === 'Array' ? '' : nama + '(' + v.length + ') ', '[', isi.concat(sifat(lain)), ']', dalam, angka ? 'angka' : 'biasa');
      }
      if (v instanceof Map) {
        return gabung('Map(' + v.size + ') ', '{', Array.from(v, function (p) { return anak(p[0]) + ' => ' + anak(p[1]); }), '}', dalam);
      }
      if (v instanceof Set) return gabung('Set(' + v.size + ') ', '{', Array.from(v, anak), '}', dalam);
      return gabung(proto === null ? '[Object: null prototype] ' : nama && nama !== 'Object' ? nama + ' ' : '', '{', sifat(Object.keys(v)), '}', dalam);
    }

    function tampil(v) { return typeof v === 'string' ? v : rupa(v, 0, []); }

    function susun(arg) {
      const a = Array.from(arg);
      if (typeof a[0] === 'string' && a.length > 1 && /%[sdifoOjc%]/.test(a[0])) {
        const pola = a.shift();
        a.unshift(pola.replace(/%([sdifoOjc%])/g, function (utuh, j) {
          if (j === '%') return '%';
          if (!a.length) return utuh;
          const x = a.shift();
          if (j === 's') return tampil(x);
          if (j === 'd') return String(Number(x));
          if (j === 'i') return String(parseInt(x, 10));
          if (j === 'f') return String(parseFloat(x));
          if (j === 'j') return JSON.stringify(x);
          return j === 'c' ? '' : rupa(x, 0, []);
        }));
      }
      return a.map(tampil).join(' ');
    }

    function tulis(teks) {
      penyangga += teks;
      baris += teks.split('\n').length - 1;
      if (baris > batas) { kuras(); throw new Error('Keluaran lebih dari ' + batas + ' baris, jadi dihentikan.'); }
    }
    function kuras() { if (penyangga) { kirim(penyangga); penyangga = ''; } }
    function catat() { tulis(inden + susun(arguments).replace(/\n/g, '\n' + inden) + '\n'); }

    function tabel(data) {
      if (!data || typeof data !== 'object') return catat(data);
      const b = Object.keys(data);
      const kol = [];
      let nilai = false;
      b.forEach(function (i) {
        if (data[i] && typeof data[i] === 'object') Object.keys(data[i]).forEach(function (k) { if (kol.indexOf(k) === -1) kol.push(k); });
        else nilai = true;
      });
      const kepala = ['(index)'].concat(kol, nilai ? ['Values'] : []);
      const isi = b.map(function (i) {
        const o = data[i];
        const objek = o && typeof o === 'object';
        return [i].concat(kol.map(function (k) { return objek && k in o ? rupa(o[k], 1, []) : ''; }), nilai ? [objek ? '' : rupa(o, 1, [])] : []);
      });
      const lebar = kepala.map(function (h, n) { return Math.max.apply(null, [h].concat(isi.map(function (r) { return r[n]; })).map(function (x) { return x.length; })) + 2; });
      const garis = function (a, t, z) { return a + lebar.map(function (l) { return '─'.repeat(l); }).join(t) + z; };
      const deret = function (r) { return '│' + r.map(function (x, n) { return (' ' + x).padEnd(lebar[n]); }).join('│') + '│'; };
      catat([garis('┌', '┬', '┐'), deret(kepala), garis('├', '┼', '┤')].concat(isi.map(deret), garis('└', '┴', '┘')).join('\n'));
    }

    const hitung = {};
    const waktu = {};
    return {
      kuras: kuras,
      console: {
        log: catat, info: catat, debug: catat, error: catat, warn: catat, table: tabel, dir: function (x) { catat(rupa(x, 0, [])); },
        group: function () { if (arguments.length) catat.apply(null, arguments); inden += '  '; },
        groupEnd: function () { inden = inden.slice(2); },
        count: function (n) { n = n || 'default'; hitung[n] = (hitung[n] || 0) + 1; catat(n + ': ' + hitung[n]); },
        time: function (n) { waktu[n || 'default'] = Date.now(); },
        timeEnd: function (n) { catat((n || 'default') + ': ' + (Date.now() - waktu[n || 'default']) + 'ms'); },
        assert: function (benar) { if (!benar) catat.apply(null, ['Assertion failed'].concat(Array.prototype.slice.call(arguments, 1))); },
        trace: catat
      },
      process: { stdout: { write: function (s) { tulis(String(s)); return true; } }, argv: ['node', 'contoh.js'], env: {}, platform: 'browser', exit: function () {}, on: function () {} }
    };
  }

  /** Tiruan kecil `prompt` serta modul readline dan fs milik Node.js; masukannya dari kotak Masukan.
      Yang diketik ikut ditampilkan, seperti di terminal. Berdiri sendiri, sama seperti buatKonsol. */
  function buatMasukan(teks, k, berkas, bisu) {
    const baris = teks === '' ? [] : teks.replace(/\r/g, '').replace(/\n$/, '').split('\n');
    const tulis = k.process.stdout.write;
    const habis = function () { return new Error('Program ini meminta masukan. Isi dulu kotak Masukan, satu jawaban per baris.'); };
    const tanya = function (s) { tulis(s || ''); if (!baris.length) throw habis(); const b = baris.shift(); if (!bisu) tulis(b + '\n'); return b; };
    // Berkas dan modul milik sendiri ('./hitung') datang dari folder kerja di terminal.
    const rapi = function (n) { return String(n).replace(/^\.\//, ''); };
    const modul = {};
    const fs = {
      readFileSync: function (n) {
        if (n === 0 || n === '/dev/stdin') return baris.splice(0).join('\n');
        if (!(rapi(n) in berkas)) throw new Error("ENOENT: no such file or directory, open '" + n + "'");
        return berkas[rapi(n)];
      },
      writeFileSync: function (n, s) { berkas[rapi(n)] = String(s); }, appendFileSync: function (n, s) { berkas[rapi(n)] = (berkas[rapi(n)] || '') + s; },
      existsSync: function (n) { return rapi(n) in berkas; }, unlinkSync: function (n) { delete berkas[rapi(n)]; }
    };
    const readline = function (janji) {
      return { createInterface: function () {
        let tutup = false;
        const acara = { line: [], close: [] };
        const r = {
          question: function (s, opsi, f) {
            f = f || opsi;
            if (janji) return new Promise(function (jadi) { jadi(tanya(s)); });
            setTimeout(function () { if (!tutup) f(tanya(s)); }, 0);
          },
          on: function (n, f) {
            (acara[n] = acara[n] || []).push(f);
            if (n === 'line') setTimeout(function () { while (baris.length && !tutup) f(baris.shift()); r.close(); }, 0);
            return r;
          },
          close: function () { if (!tutup) { tutup = true; acara.close.forEach(function (f) { f(); }); } },
          setPrompt: function () {}, prompt: function () {},
          [Symbol.asyncIterator]: async function* () { while (baris.length) yield baris.shift(); }
        };
        return r;
      } };
    };
    k.process.stdin = { setEncoding: function () {}, on: function (n, f) { setTimeout(function () { if (n === 'data') { const s = baris.splice(0).join('\n'); if (s) f(s); } else if (n === 'end') setTimeout(f, 0); }, 0); } };
    const alat = {
      prompt: function (s) { return baris.length ? tanya((s || '') + ' ') : (tulis((s || '') + '\n'), null); },
      require: function (n) {
        const x = String(n).replace(/^node:/, '');
        if (x === 'readline') return readline(false);
        if (x === 'readline/promises') return readline(true);
        if (x === 'fs') return fs;
        if (x === 'fs/promises') return { readFile: async function (a) { return fs.readFileSync(a); }, writeFile: async function (a, s) { fs.writeFileSync(a, s); } };
        if (x === 'path') return { join: function () { return Array.from(arguments).join('/').replace(/\/\.?\//g, '/'); }, basename: function (a) { return a.split('/').pop(); }, extname: function (a) { return (/\.[^./]+$/.exec(a) || [''])[0]; } };
        if (x === 'os') return { EOL: '\n', platform: function () { return 'linux'; }, cpus: function () { return [{}, {}]; } };
        if (/^\./.test(x)) {
          const f = [rapi(x), rapi(x) + '.js', rapi(x) + '.json', rapi(x) + '/index.js'].find(function (a) { return a in berkas; });
          if (!f) throw new Error("Cannot find module '" + n + "'");
          if (/\.json$/.test(f)) return JSON.parse(berkas[f]);
          if (!modul[f]) { const m = modul[f] = { exports: {} }; new Function('module', 'exports', 'require', 'console', 'process', berkas[f])(m, m.exports, alat.require, k.console, k.process); }
          return modul[f].exports;
        }
        throw new Error("Modul '" + n + "' hanya ada di Node.js.");
      }
    };
    return alat;
  }

  /** Isi Worker. `buatKonsol` dan `buatMasukan` ditempel di depannya sebagai teks. */
  function pekerja() {
    self.onmessage = function (e) {
      const k = buatKonsol(function (teks) { self.postMessage({ teks: teks }); }, e.data.batas);
      const antre = self.setTimeout;
      // Keluaran yang datang belakangan (setTimeout, Promise) dikirim berkala.
      self.setInterval(k.kuras, 60);
      function gagal(x) { k.kuras(); self.postMessage({ galat: x instanceof Error ? x.name + ': ' + x.message : String(x) }); }
      self.addEventListener('unhandledrejection', function (p) { p.preventDefault(); gagal(p.reason); });
      self.onerror = function (pesan, _, __, ___, x) { gagal(x || pesan); return true; };
      const berkas = e.data.berkas || {};
      const alat = buatMasukan(e.data.masukan || '', k, berkas, e.data.bisu);
      if (e.data.argumen) k.process.argv = ['node'].concat(e.data.argumen);
      const modul = { exports: {} };
      const tamat = function () { antre(function () { k.kuras(); self.postMessage({ selesai: true, berkas: berkas }); }, 0); };
      const nama = ['console', 'process', 'require', 'prompt', 'alert', 'module', 'exports', e.data.kode];
      try {
        let f;
        try { f = Function.apply(null, nama); } catch (x) {
          // `await` di luar fungsi hanya sah di dalam modul, jadi dibungkus fungsi asinkron.
          if (!/\bawait\b/.test(e.data.kode)) throw x;
          f = Object.getPrototypeOf(async function () {}).constructor.apply(null, nama);
        }
        const janji = f(k.console, k.process, alat.require, alat.prompt, k.console.log, modul, modul.exports);
        if (janji instanceof Promise) { self.postMessage({ tunggu: true }); janji.then(tamat, gagal); return; }
      } catch (x) { gagal(x); return; }
      tamat();
    };
  }

  let aktif = null;
  function hentikan() {
    if (!aktif) return;
    aktif.w.terminate();
    clearTimeout(aktif.jam);
    aktif = null;
  }

  /** pada: { teks(s), galat(s), selesai(), masukan } */
  function js(kode, pada) {
    hentikan();
    let url;
    try {
      url = URL.createObjectURL(new Blob([buatKonsol + '\n' + buatMasukan + '\n(' + pekerja + ')();'], { type: 'text/javascript' }));
      const w = new Worker(url);
      const ini = aktif = { w: w, jam: 0 };
      const batasi = function (ms, sebab) {
        clearTimeout(ini.jam);
        ini.jam = setTimeout(function () {
          if (aktif !== ini) return;
          hentikan();
          pada.galat('Dihentikan setelah ' + ms / 1000 + ' detik. ' + sebab);
        }, ms);
      };
      batasi(BATAS_WAKTU, 'Mungkin ada perulangan yang tidak pernah selesai.');
      w.onmessage = function (e) {
        if (aktif !== ini) return;
        const d = e.data;
        if (d.teks) pada.teks(d.teks);
        if (d.tunggu) batasi(BATAS_TUNGGU, 'Mungkin ada await yang menunggu sesuatu yang tidak pernah datang.');
        if (d.galat) { hentikan(); pada.galat(d.galat); }
        // Workernya dibiarkan hidup sebentar untuk setTimeout di dalam kode.
        if (d.selesai) { clearTimeout(ini.jam); ini.jam = setTimeout(function () { if (aktif === ini) hentikan(); }, 10000); pada.selesai(d.berkas); }
      };
      w.onerror = function () { if (aktif === ini) { hentikan(); pada.galat('Kode ini tidak bisa dijalankan di peramban.'); } };
      w.postMessage({ kode: kode, batas: BATAS_BARIS, masukan: pada.masukan, berkas: pada.berkas, bisu: pada.bisu, argumen: pada.argumen });
    } catch (x) {
      pada.galat('Peramban ini tidak mengizinkan kode dijalankan dari halaman. Salin kodenya, lalu jalankan dengan Node.js.');
    } finally { if (url) setTimeout(function () { URL.revokeObjectURL(url); }, 1000); }
  }

  /** Satu dokumen utuh dari contoh HTML, CSS, dan JavaScript sebuah topik. */
  function dokumen(kode) {
    const html = (kode.html || '')
      .replace(/<link[^>]*stylesheet[^>]*>/gi, '')
      .replace(/<script[^>]*\ssrc=[^>]*>\s*<\/script>/gi, '');
    const aman = function (s) { return s.replace(/<\/(script|style)/gi, '<\\/$1'); };
    return '<!doctype html><meta charset="utf-8"><style>body{font-family:system-ui,sans-serif;margin:16px;background:#fff;color:#243037}</style>' +
      '<style>' + aman(kode.css || '') + '</style>' + html.replace(/<!doctype[^>]*>/i, '') +
      (kode.js ? '<script>' + aman(kode.js) + '</scr' + 'ipt>' : '');
  }

  /** 'jalan' = keluaran teks, 'lihat' = pratinjau halaman, 'editor' = perlu masukan atau tampilan
      lebih, jadi dibuka di halaman Coba kode, '' = tidak bisa dijalankan di situs ini. */
  function cara(kode, bahasa) {
    const web = kode.html && !/<\?/.test(kode.html);
    if (bahasa === 'html' || bahasa === 'css') return web ? 'lihat' : '';
    if (bahasa !== 'js') {
      if (bahasa === 'teks' || halangan(bahasa, kode[bahasa])) return '';
      return bahasa === 'php' || bahasa === 'sql' || bahasa === 'bash' || butuhMasukan(bahasa, kode[bahasa]) ? 'editor' : 'jalan';
    }
    if (/\b(document|window)\./.test(kode.js)) return web ? 'lihat' : '';
    return halangan('js', kode.js) ? '' : butuhMasukan('js', kode.js) ? 'editor' : 'jalan';
  }

  /** Pustaka yang tidak ada di mana pun: kerangka kerja, paket pihak ketiga, atau perangkat keras. */
  const TIDAK_BISA = {
    python: [[/^\s*(?:from|import)\s+(?:mysql|flask|django|tkinter|tensorflow|keras|torch)\b|\bImageDataGenerator\b|\bvalidation_generator\b/m, 'Kode ini butuh pustaka tambahan yang tidak tersedia di sini.']],
    php: [[/\bIlluminate\\|\bRoute::|extends (?:Model|Controller|CI_Controller|FormRequest|Migration|BaseController)\b|Schema::/, 'Potongan ini bagian dari proyek Laravel atau CodeIgniter, jadi tidak bisa berdiri sendiri.'],
      [/\bcurl_|\bimagecreate|\bfsockopen\b/, 'Kode ini butuh ekstensi PHP yang tidak tersedia di sini.']],
    sql: [[/DBMS_OUTPUT|\bVARCHAR2\b|\bNUMBER\s*\(|\bNVL\s*\(|\bSYSDATE\b|\bFROM DUAL\b|%(?:ROW)?TYPE\b|\bELSIF\b|:=\s*:|\bEXCEPTION\s+WHEN\b|\bIS\s+BEGIN\b/i, 'Kode ini PL/SQL milik Oracle, sedangkan halaman ini meniru MySQL. Coba di Oracle Live SQL (livesql.oracle.com), gratis dengan akun Oracle.'],
      [/\bCREATE POLICY\b|ROW LEVEL SECURITY|\bauth\.uid\(|\bTIMESTAMPTZ\b|\bGENERATE_SERIES\b/i, 'Kode ini khusus PostgreSQL, sedangkan halaman ini meniru MySQL.']],
    kotlin: [[/\bandroidx?\./, 'Kode ini butuh Android. Jalankan di Android Studio.'], [/@Composable|\bInterceptor\b|\bRetrofit\b/, 'Kode ini butuh Android. Jalankan di Android Studio.']],
    dart: [[/package:flutter|\bStatefulWidget\b|\bStatelessWidget\b|\bSupabase\b|\bObx\(|\bGetxController\b|\bPostgrestException\b|\btestWidgets\(/, 'Kode ini butuh Flutter. Jalankan di proyek Flutter.']],
    c: [[/#include\s*[<"](?:avr|Arduino|freertos|FreeRTOS|driver|esp_)/, 'Kode ini untuk mikrokontroler, jadi butuh papan aslinya.']],
    csharp: [[/using System\.Windows\.Forms|using Microsoft\.EntityFrameworkCore/, 'Kode ini butuh pustaka .NET tambahan.']],
    js: [[/^[^/\n]*\brequire\(['"](?!(?:node:)?(?:readline|fs)\b)/m, 'Kode ini butuh Node.js.']]
  };
  /** Pesan kenapa kode ini tidak bisa dijalankan di sini, atau '' kalau bisa. */
  function halangan(bahasa, kode) {
    const x = (TIDAK_BISA[bahasa] || []).find(function (p) { return p[0].test(kode); });
    return x ? x[1] : '';
  }

  /** Apakah programnya membaca masukan dari pengguna. */
  const BACA = {
    c: /\b(?:scanf|fgets|getchar|gets)\s*\(/, cpp: /\bcin\b/, java: /\bSystem\.in\b/, csharp: /\bConsole\.Read/,
    python: /\binput\s*\(|\bsys\.stdin\b/, kotlin: /\breadln|\breadLine\s*\(/, dart: /\bstdin\./, go: /\bfmt\.Scan|\bos\.Stdin\b/,
    js: /\brequire\(['"](?:node:)?readline|\bprompt\s*\(|\bprocess\.stdin\b/, rust: /\bstdin\(\)/, php: /\bSTDIN\b|\breadline\s*\(/
  };
  function butuhMasukan(bahasa, kode) {
    if (!BACA[bahasa]) return false;
    // Yang hanya disebut di dalam teks atau komentar tidak dihitung. JavaScript dikecualikan: nama modulnya memang teks.
    if (bahasa !== 'js') kode = kode.replace(bahasa === 'python' ? /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|#.*/g : /"(?:\\.|[^"\\\n])*"|\/\*[\s\S]*?\*\/|\/\/.*/g, '""');
    return BACA[bahasa].test(kode);
  }

  return { halangan: halangan, butuhMasukan: butuhMasukan, js: js, dokumen: dokumen, cara: cara, hentikan: hentikan, buatKonsol: buatKonsol };
})();
if (typeof module !== 'undefined') module.exports = Jalankan;
