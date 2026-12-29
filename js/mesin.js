/* ============================================================
   mesin.js — menjalankan kode semua bahasa dari halaman ini.

   Di peramban sendiri (setelah mesinnya diunduh sekali, bisa
   tanpa internet):
     JavaScript, HTML, CSS   js/jalankan.js
     TypeScript              kompilator aslinya, lalu js/jalankan.js
     Python                  Pyodide (CPython yang dikompilasi ke WebAssembly)
     PHP                     php-wasm
     SQL                     SQLite (sql.js) dengan penerjemah MySQL di js/mysql.js
   Di server umum (butuh internet; kodenya dikirim ke sana):
     C, C++, C#, Java, Kotlin, Dart, Go, Rust
                             Compiler Explorer, cadangannya Wandbox

   Dimuat saat dibutuhkan oleh Muat.modul('mesin').
   Diuji oleh `node tools/uji-mesin.js`.
   ============================================================ */
const Mesin = (function () {
  'use strict';
  const CDN = 'https://cdn.jsdelivr.net/';
  const ALAMAT = {
    python: CDN + 'pyodide/v314.0.8/full/',
    php: CDN + 'npm/php-wasm@0.2.0/',
    phpMb: CDN + 'npm/php-wasm-mbstring@0.2.0/index.mjs',
    phpSqlite: CDN + 'npm/php-wasm-sqlite@0.2.0/index.mjs',
    ts: CDN + 'npm/typescript@6.0.3/lib/',
    sql: CDN + 'npm/sql.js@1.17.0/dist/'
  };
  const BATAS_KELUARAN = 200000;

  /* ---------- Keterangan tiap bahasa ---------- */
  const SERVER = {                                 // [bahasa, kompilator, opsi] di Compiler Explorer; nama dan opsi di Wandbox
    c: [['c', 'cg153', '-std=gnu17 -O1 -Wall -lm -pthread'], ['gcc-13.2.0-c', '-std=gnu17\n-Wall\n-lm\n-pthread']],
    cpp: [['c++', 'g153', '-std=c++20 -O1 -Wall -pthread'], ['gcc-13.2.0', '-std=c++20\n-Wall\n-pthread']],
    java: [['java', 'java2700', ''], ['openjdk-jdk-22+36', '']],
    csharp: [['csharp', 'dotnet90csharpcoreclr', ''], ['dotnetcore-8.0.402', '']],
    kotlin: [['kotlin', 'kotlinc2500', ''], null],
    dart: [['dart', 'dart3142', ''], null],
    go: [['go', 'gl1260', ''], ['go-1.26.11', '']],
    rust: [['rust', 'r11000', '--edition=2021'], ['rust-1.100.0', '']],
    python: [['python', 'python314', ''], ['cpython-3.14.10', '']],
    php: [null, ['php-8.3.12', '']]
  };
  const KET = {
    js: 'JavaScript di perambanmu', html: 'Perambanmu sendiri', css: 'Perambanmu sendiri', ts: 'TypeScript 6.0 di perambanmu',
    python: 'Python 3.14 di perambanmu', php: 'PHP 8.4 di perambanmu', sql: 'SQLite di perambanmu, dengan penerjemah MySQL',
    c: 'GCC 15', cpp: 'GCC 15', java: 'Java 27', csharp: '.NET 9', kotlin: 'Kotlin 2.5', dart: 'Dart 3.14', go: 'Go 1.26', rust: 'Rust 1.100'
  };
  const UNDUHAN = { python: 'Python, sekitar 6 MB', php: 'PHP, sekitar 3 MB', ts: 'TypeScript, sekitar 2 MB', sql: 'SQLite, sekitar 0,4 MB' };

  /** Kode Python yang tidak bisa jalan di peramban: butuh proses, benang, atau jaringan sungguhan. */
  const PYTHON_SERVER = /^\s*(?:from|import)\s+(?:[\w.]+\s*,\s*)*(?:threading|multiprocessing|subprocess|socket|socketserver|http\.server|concurrent)\b|\basyncio\.run\(/m;

  function diServer(bahasa, kode) {
    return bahasa === 'python' ? PYTHON_SERVER.test(kode || '') : !!SERVER[bahasa] && bahasa !== 'php';
  }

  /* ---------- Yang sedang berjalan ---------- */
  let giliran = 0;                                 // naik setiap kali dijalankan atau dihentikan; hasil lama diabaikan
  let putus = null;                                // AbortController untuk permintaan ke server
  const pekerja = {};                              // bahasa -> Worker yang dibiarkan hidup supaya cepat

  function matikan(nama) {
    if (pekerja[nama]) { pekerja[nama].w.terminate(); delete pekerja[nama]; }
  }
  let shell = null;                                // AbortController untuk skrip bash, yang memanggil mesin lain di dalamnya
  /** Hentikan yang sedang berjalan. `dalam`: hanya programnya, skrip bash yang memanggilnya tetap jalan. */
  function henti(dalam) {
    if (shell && !dalam) { shell.abort(); shell = null; }
    giliran++;
    Jalankan.hentikan();
    if (putus) { putus.abort(); putus = null; }
    Object.keys(pekerja).forEach(function (n) { if (pekerja[n].sibuk) matikan(n); });
  }

  /** Worker dari teks fungsi. Alamat blob dipakai supaya jalan juga saat dibuka dari folder. */
  function buatPekerja(fungsi, modul) {
    const teks = taruh + '\n' + beda + '\n(' + fungsi + ')();';
    // Pyodide hanya mau di Worker jenis modul. Untuk halaman yang dibuka dari folder, Chrome menolak
    // Worker modul dari blob:, tetapi menerimanya dari data:. Di situs online tetap blob:, karena
    // hanya Worker itu yang mendapat berkas dari penyimpanan luring.
    if (modul && location.protocol === 'file:') return new Worker('data:text/javascript;charset=utf-8,' + encodeURIComponent(teks), { type: 'module' });
    const url = URL.createObjectURL(new Blob([teks], { type: 'text/javascript' }));
    const w = new Worker(url, modul ? { type: 'module' } : {});
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
    return w;
  }

  /** Kirim satu tugas ke worker `nama`; pesannya diteruskan ke `pada`. */
  function lewatPekerja(nama, fungsi, tugas, pada, ini) {
    return new Promise(function (jadi, gagal) {
      let p = pekerja[nama];
      if (!p) {
        p = pekerja[nama] = { w: buatPekerja(fungsi, nama === 'python'), sibuk: false };
        pada.status('Menyiapkan ' + UNDUHAN[nama] + '. Berikutnya langsung jalan…');
      } else pada.status('Menjalankan…');
      p.sibuk = true;
      p.w.onmessage = function (e) {
        if (ini !== giliran) return;
        const d = e.data;
        if (d.siap) pada.status('Menjalankan…');
        if (d.teks) pada.teks(d.teks);
        if (d.galat) pada.galat(d.galat);
        if (d.selesai) { p.sibuk = false; if (d.buang) matikan(nama); jadi(d); }
        if (d.rusak) { matikan(nama); gagal(new Error(d.rusak)); }
      };
      p.w.onerror = function (e) {
        e.preventDefault();
        matikan(nama);
        if (ini === giliran) gagal(new Error('Mesinnya belum bisa dimuat. Periksa sambungan internetmu, lalu coba lagi.'));
      };
      p.w.postMessage(tugas);
    });
  }

  /* ---------- Python ---------- */
  function pekerjaPython() {
    let py = null, siap = null;
    let sisa = '', jam = 0;
    let sandi = false, disiapkan = false;
    // Jam di peramban sengaja dibuat kasar, sehingga dua pengukuran bisa bernilai sama dan pembagiannya
    // menjadi nol. Jam ini dipastikan selalu maju sedikit.
    const AWAL = [
      'def _siap():',
      '    import time, sys, os',
      '    def maju(asli):',
      '        lalu = [0.0]',
      '        def f():',
      '            x = asli()',
      '            lalu[0] = x if x > lalu[0] else lalu[0] + 1e-7',
      '            return lalu[0]',
      '        return f',
      '    time.perf_counter = maju(time.perf_counter)',
      '    time.process_time = maju(time.process_time)',
      '    time.perf_counter_ns = lambda: int(time.perf_counter() * 1e9)',
      '    sys.argv = ["main.py"]',
      '_siap()',
      'del _siap'
    ].join('\n');
    const PINJAM = [
      'import hashlib as _h',
      'from cryptography.hazmat.primitives import hashes as _c',
      'from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC as _P',
      'from cryptography.hazmat.primitives.kdf.scrypt import Scrypt as _S',
      'def _pbkdf2(hash_name, password, salt, iterations, dklen=None):',
      '    a = getattr(_c, hash_name.upper().replace("-", ""))()',
      '    return _P(algorithm=a, length=dklen or a.digest_size, salt=bytes(salt), iterations=iterations).derive(bytes(password))',
      'def _scrypt(password, *, salt, n, r, p, maxmem=0, dklen=64):',
      '    return _S(salt=bytes(salt), length=dklen, n=n, r=r, p=p).derive(bytes(password))',
      '_h.pbkdf2_hmac, _h.scrypt = _pbkdf2, _scrypt'
    ].join('\n');
    const kuras = function () { if (sisa) { self.postMessage({ teks: sisa }); sisa = ''; } jam = Date.now(); };
    const tulis = function (s) { sisa += s; if (sisa.length > 4000 || Date.now() - jam > 80) kuras(); };
    self.onmessage = async function (e) {
      const d = e.data;
      try {
        if (!siap) siap = import(d.alamat + 'pyodide.mjs').then(function (m) { return m.loadPyodide({ indexURL: d.alamat }); });
        py = await siap;
        if (!disiapkan) { await py.runPythonAsync(AWAL); disiapkan = true; }
      } catch (x) { self.postMessage({ rusak: 'Python belum bisa dimuat. Periksa sambungan internetmu, lalu coba lagi.' }); return; }
      const urai = [new TextDecoder(), new TextDecoder()];
      const keluar = function (n) { return { isatty: false, write: function (b) { tulis(urai[n].decode(b, { stream: true })); return b.length; } }; };
      py.setStdout(keluar(0));
      py.setStderr(keluar(1));
      const baris = d.masukan === '' ? [] : d.masukan.replace(/\r/g, '').replace(/\n$/, '').split('\n');
      // Yang diketik pengguna ikut ditampilkan, seperti di terminal.
      py.setStdin({ stdin: function () { if (!baris.length) return undefined; const b = baris.shift(); if (!d.bisu) tulis(b + '\n'); return b; } });
      let galat = '', buang = false, bersih, hasil;
      const nama = d.nama || 'main.py';
      try {
        for (const k of [d.kode].concat(Object.keys(d.berkas || {}).filter(function (n) { return /\.py$/.test(n); }).map(function (n) { return d.berkas[n]; }))) {
          await py.loadPackagesFromImports(k, { messageCallback: function () {}, errorCallback: function () {} });
        }
        if (/\b(?:pbkdf2_hmac|scrypt)\b/.test(d.kode) && !sandi) {
          // hashlib di Pyodide tidak membawa OpenSSL; dua fungsi ini dipinjam dari paket cryptography.
          await py.loadPackage('cryptography', { messageCallback: function () {} });
          await py.runPythonAsync(PINJAM);
          sandi = true;
        }
        self.postMessage({ siap: true });
        bersih = py.globals.get('dict')();
        bersih.set('__name__', '__main__');
        bersih.set('__file__', nama);
        siapkanFolder(py, d);
        await py.runPythonAsync(d.kode, { globals: bersih, filename: nama });
      } catch (x) {
        if (x.name !== 'PythonError') buang = true;
        if (/call stack|recursion/i.test(x.message) && x.name !== 'PythonError') x = new Error('Rekursinya terlalu dalam untuk Python di peramban. Kecilkan datanya, atau ganti dengan perulangan.');
        // Buang jejak bagian dalam Pyodide; yang berguna mulai dari berkas pembaca.
        const b = String(x.message || x).split('\n');
        const i = b.findIndex(function (s) { return s.trim().indexOf('File "' + nama + '"') === 0; });
        galat = (i > 0 ? [b[0]].concat(b.slice(i)) : b).join('\n').trim();
        if (/^SystemExit: ?0?$/m.test(galat)) galat = '';
        if (/EOFError/.test(galat)) galat += '\n\nProgram ini meminta masukan. Isi dulu kotak Masukan, satu jawaban per baris.';
      }
      // Kosongkan variabelnya dulu, supaya __del__ masih sempat mencetak seperti saat program sungguhan selesai.
      // Struktur yang bersarang sangat dalam bisa membuat Python kehabisan tumpukan saat dibersihkan;
      // mesin yang mati seperti itu harus dibuang, kalau tidak kode berikutnya menggantung.
      kuras();
      try {
        if (bersih) bersih.clear();
        py.runPython('import sys; sys.stdout.flush(); sys.stderr.flush()');
        if (bersih) bersih.destroy();
      } catch (x) { sisa = ''; buang = true; }
      kuras();
      if (galat) self.postMessage({ galat: galat });
      try { if (d.berkas && !buang) hasil = beda(py.FS, '/kerja', d.berkas); } catch (x) { /* folder kerjanya dihapus programnya */ }
      self.postMessage({ selesai: true, buang: buang, berkas: hasil });
    };
    /** Isi folder kerja dari terminal, supaya open() dan import berkas sendiri bisa dipakai. */
    function siapkanFolder(py, d) {
      const g = py.toPy({ argumen: [d.nama || 'main.py'].concat(d.argumen || []), kerja: !!d.berkas });
      py.runPython('import os, sys, shutil\nsys.argv = list(argumen)\nos.chdir("/")\nshutil.rmtree("/kerja", ignore_errors=True)\nfor n in [n for n, m in list(sys.modules.items()) if str(getattr(m, "__file__", "") or "").startswith("/kerja/")]: del sys.modules[n]\n' +
        'sys.path[:] = [p for p in sys.path if not p.startswith("/kerja")]\nif kerja: os.makedirs("/kerja", exist_ok=True); sys.path[0:0] = list(dict.fromkeys([os.path.normpath("/kerja/" + os.path.dirname(argumen[0])), "/kerja"]))', { globals: g });
      if (d.berkas) taruh(py.FS, '/kerja', d.berkas);
      py.runPython('import os; os.chdir("' + (d.berkas ? '/kerja' : '/home/pyodide') + '"); import importlib; importlib.invalidate_caches()', { globals: py.toPy({}) });
    }
  }

  /** Menaruh dan membandingkan isi folder kerja di sistem berkas milik Pyodide dan php-wasm.
      Ditempel di depan pekerjanya sebagai teks, jadi harus berdiri sendiri. */
  function taruh(FS, akar, berkas) {
    Object.keys(berkas).forEach(function (n) {
      let p = akar;
      n.split('/').slice(0, -1).forEach(function (x) { p += '/' + x; try { FS.mkdir(p); } catch (e) { /* sudah ada */ } });
      FS.writeFile(akar + '/' + n, berkas[n]);
    });
  }
  function beda(FS, akar, lama) {
    const h = {};
    const jelajah = function (p, n) {
      FS.readdir(p).forEach(function (x) {
        if (x === '.' || x === '..' || x === '__pycache__') return;
        const q = p + '/' + x, m = n ? n + '/' + x : x;
        if (FS.isDir(FS.stat(q).mode)) { jelajah(q, m); return; }
        const isi = new TextDecoder().decode(FS.readFile(q));
        if (lama[m] !== isi) h[m] = isi;
        delete lama[m];
      });
    };
    jelajah(akar, '');
    Object.keys(lama).forEach(function (n) { h[n] = null; });     // dihapus programnya
    return h;
  }

  /* ---------- PHP ---------- */
  function pekerjaPhp() {
    let modul = null;
    const simpanan = {};                           // isi $_SESSION antar-permintaan
    self.onmessage = async function (e) {
      const d = e.data;
      let php, teks = '', galat = '', FS = null, status = 200, kepala = [], asli = {};
      try {
        // Paketnya hanya menyediakan mesin untuk halaman, yang mencari `document`. Di Worker cukup tiruan kecil ini.
        if (!self.document) { self.window = self; self.document = { currentScript: null, baseURI: d.alamat.php }; }
        if (!modul) modul = import(d.alamat.php + 'PhpBase.mjs');
        const M = await modul;
        const tambahan = [];
        if (/\bmb_/.test(d.kode)) tambahan.push(await import(d.alamat.phpMb));
        if (/\bPDO\b|SQLite3/.test(d.kode)) tambahan.push(await import(d.alamat.phpSqlite));
        // Mesin baru di setiap permintaan, sama seperti PHP di server web.
        php = new M.PhpBase(import(d.alamat.php + 'php8.4-web.mjs'), { version: '8.4', sharedLibs: tambahan });
        await php.binary;
      } catch (x) { self.postMessage({ rusak: 'PHP belum bisa dimuat. Periksa sambungan internetmu, lalu coba lagi.' }); return; }
      php.addEventListener('output', function (o) { teks += o.detail.join ? o.detail.join('') : o.detail; });
      php.addEventListener('error', function (o) { galat += o.detail.join ? o.detail.join('') : o.detail; });
      self.postMessage({ siap: true });
      const b64 = function (s) { let h = ''; new TextEncoder().encode(s).forEach(function (x) { h += String.fromCharCode(x); }); return btoa(h); };
      const w = d.web, jalur = w ? w.jalur : '/index.php';       // w: permintaan dari server `php -S` di terminal
      const awal = "ini_set('display_errors','1');ini_set('html_errors','0');error_reporting(E_ALL);" +
        "parse_str(base64_decode('" + b64(d.tanya || '') + "'),$_GET);parse_str(base64_decode('" + b64(d.badan || '') + "'),$_POST);" +
        "$_REQUEST=$_GET+$_POST;$_SERVER['REQUEST_METHOD']='" + (w ? w.cara : d.cara === 'POST' ? 'POST' : 'GET') + "';" +
        (w ? "foreach(json_decode(base64_decode('" + b64(JSON.stringify(w.kepala)) + "'),true) as $k=>$v)$_SERVER[$k]=$v;unset($k,$v);" : '') +
        "$_SERVER['HTTP_HOST']='" + (w ? w.host : 'localhost') + "';$_SERVER['SERVER_NAME']='localhost';$_SERVER['REMOTE_ADDR']='127.0.0.1';$_SERVER['HTTP_USER_AGENT']='Peramban';" +
        "$_SERVER['PHP_SELF']=$_SERVER['SCRIPT_NAME']='/index.php';$_SERVER['REQUEST_URI']=base64_decode('" + b64(jalur + (d.tanya ? '?' + d.tanya : '')) + "');$_SERVER['QUERY_STRING']=base64_decode('" + b64(d.tanya || '') + "');" +
        "@mkdir('/tmp/sesi',0777,true);ini_set('session.save_path','/tmp/sesi');ini_set('session.cache_limiter','');session_id('coba');" +
        "file_put_contents('/tmp/sesi/sess_coba',base64_decode('" + b64(simpanan.sesi || '') + "'));" +
        // `exit` mematikan mesin ini sebelum header dan sesinya sempat dibaca, jadi diganti lemparan yang ditangkap di luar kode pengguna.
        "class BerhentiDiSini extends Error{}function berhenti_di_sini($x=0){if(is_string($x))echo $x;throw new BerhentiDiSini;}" +
        "function ganti_berhenti($f){$t=PhpToken::tokenize(file_get_contents($f));$h='';foreach($t as $i=>$x){if($x->id!==T_EXIT){$h.=$x->text;continue;}" +
        "$j=$i+1;while(isset($t[$j])&&$t[$j]->isIgnorable())$j++;$h.='\\\\berhenti_di_sini'.(isset($t[$j])&&$t[$j]->text==='('?'':'()');}file_put_contents($f,$h);}";
      try {
        await php.run('<?php ' + awal);            // terpisah, karena namespace dan declare harus di baris pertama
        if (d.berkas) {
          FS = (await php.binary).FS;
          try { FS.mkdir('/kerja'); } catch (x) { /* sudah ada */ }
          taruh(FS, '/kerja', d.berkas);
          // Badan permintaan dibaca lewat php://input, yang di sini kosong; diarahkan ke berkas sementara.
          asli = Object.assign({}, d.berkas);
          if (w && w.badan) {
            FS.writeFile('/tmp/badan', w.badan);
            Object.keys(asli).forEach(function (n) {
              if (!/\.php$/.test(n)) return;
              asli[n] = new TextDecoder().decode(FS.readFile('/kerja/' + n)).replace(/(['"])php:\/\/input\1/g, "'/tmp/badan'");
              FS.writeFile('/kerja/' + n, asli[n]);
            });
          }
          const henti = Object.keys(d.berkas).filter(function (n) { return /\.php$/.test(n) && /\b(exit|die)\b/i.test(d.berkas[n]); });
          if (henti.length) {
            await php.run("<?php foreach(json_decode(base64_decode('" + b64(JSON.stringify(henti)) + "'),true) as $f)ganti_berhenti('/kerja/'.$f);unset($f);");
            henti.forEach(function (n) { asli[n] = new TextDecoder().decode(FS.readFile('/kerja/' + n)); });
          }
          await php.run("<?php chdir('/kerja" + (w && w.akar ? '/' + w.akar : '') + "');$argv=json_decode(base64_decode('" + b64(JSON.stringify([d.nama].concat(d.argumen || []))) + "'),true);$argc=count($argv);$_SERVER['argv']=$argv;$_SERVER['argc']=$argc;try{require '/kerja/" + d.nama.replace(/'/g, '') + "';}catch(BerhentiDiSini){}");
        } else if (/\b(exit|die)\b/i.test(d.kode)) {
          (await php.binary).FS.writeFile('/tmp/index.php', d.kode);
          await php.run("<?php ganti_berhenti('/tmp/index.php');try{require '/tmp/index.php';}catch(BerhentiDiSini){}");
        } else await php.run(d.kode);
      } catch (x) { galat += String(x && x.message || x); }
      let alih = null;
      try {
        const lama = teks; teks = '';
        // Sesi yang tidak ditutup sendiri belum sempat ditulis ke berkas, jadi isinya diambil dari $_SESSION.
        await php.run("<?php while(ob_get_level())ob_end_flush();$s='';if(glob('/tmp/sesi/sess_*')){if(isset($_SESSION))foreach($_SESSION as $k=>$v)$s.=$k.'|'.serialize($v);else $s=(string)@file_get_contents('/tmp/sesi/sess_coba');}echo \"\\x01\".json_encode([base64_encode($s),headers_list(),http_response_code()]);");
        const i = teks.lastIndexOf('\x01'), akhir = i === -1 ? null : JSON.parse(teks.slice(i + 1));
        teks = lama + (akhir ? teks.slice(0, i) : '');
        if (akhir) { simpanan.sesi = atob(akhir[0]); kepala = akhir[1]; status = akhir[2] || 200; }      // kosong sesudah galat fatal
        const lokasi = kepala.map(function (h) { return /^Location:\s*(.*)$/i.exec(h); }).filter(Boolean).pop();
        if (lokasi) alih = lokasi[1].split('?')[1] || '';
      } catch (x) { /* sesinya tidak tersimpan; keluarannya tetap ada */ }
      const rapi = function (s) { return s.replace(/ in (php-wasm run script|\/tmp\/index\.php)/g, ' di index.php').replace(/php-wasm run script|\/tmp\/index\.php/g, 'index.php'); };
      if (d.berkas) {
        const benar = function (s) { return s.replace(/\/kerja(?=\/|')/g, d.folder); };
        let ubah = {};
        try { ubah = beda(FS, '/kerja', asli); } catch (x) { /* foldernya dihapus */ }
        self.postMessage({ teks: w ? '' : benar(teks), galat: w ? '' : benar(galat.trim()) });
        self.postMessage({ selesai: true, berkas: ubah, isi: benar(teks), salah: benar(galat.trim()), status: status, kepala: kepala });
        return;
      }
      if (alih !== null && !galat.trim()) { self.postMessage({ selesai: true, alih: alih }); return; }
      if (teks) self.postMessage({ teks: rapi(teks) });
      if (/could not find driver/.test(teks + galat)) galat += '\nDi halaman ini tidak ada server MySQL. Untuk mencoba, ganti alamatnya menjadi new PDO("sqlite::memory:"), lalu buat tabelnya dulu.';
      if (galat.trim()) self.postMessage({ galat: rapi(galat.trim()) });
      self.postMessage({ selesai: true });
    };
  }

  /* ---------- TypeScript ---------- */
  function pekerjaTs() {
    const isi = {};
    let siap = null;
    self.onmessage = async function (e) {
      const d = e.data;
      try {
        if (!siap) {
          siap = (async function () {
            importScripts(d.alamat + 'typescript.js');
            // Pustaka tipe bawaan: lib.es2023 beserta semua yang dirujuknya.
            const ambil = async function (nama) {
              if (isi[nama] !== undefined) return;
              isi[nama] = '';
              const r = await fetch(d.alamat + nama);
              if (!r.ok) throw new Error(nama);
              isi[nama] = await r.text();
              await Promise.all(Array.from(isi[nama].matchAll(/<reference lib="([\w.]+)"/g), function (m) { return ambil('lib.' + m[1] + '.d.ts'); }));
            };
            await ambil('lib.es2023.d.ts');
            isi['konsol.d.ts'] = 'interface Console { log(...x: any[]): void; error(...x: any[]): void; warn(...x: any[]): void; info(...x: any[]): void; debug(...x: any[]): void; table(x: any): void; group(...x: any[]): void; groupEnd(): void; dir(x: any): void; time(n?: string): void; timeEnd(n?: string): void; count(n?: string): void; assert(b?: boolean, ...x: any[]): void }\n' +
              'declare var console: Console;\ndeclare function setTimeout(f: (...x: any[]) => void, ms?: number, ...x: any[]): number;\ndeclare function clearTimeout(n?: number): void;\ndeclare function setInterval(f: (...x: any[]) => void, ms?: number, ...x: any[]): number;\ndeclare function clearInterval(n?: number): void;\ndeclare function structuredClone<T>(x: T): T;\ndeclare function queueMicrotask(f: () => void): void;';
          })();
        }
        await siap;
      } catch (x) { siap = null; self.postMessage({ rusak: 'TypeScript belum bisa dimuat. Periksa sambungan internetmu, lalu coba lagi.' }); return; }
      self.postMessage({ siap: true });
      const opsi = { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleDetection: ts.ModuleDetectionKind.Force, strict: true, erasableSyntaxOnly: !!d.hapusTipe, lib: ['lib.es2023.d.ts'], types: [], noEmitOnError: false };
      isi['main.ts'] = d.kode;
      const sumber = {};
      let js = '';
      const program = ts.createProgram(['konsol.d.ts', 'main.ts'], opsi, {
        fileExists: function (f) { return isi[f] !== undefined; }, readFile: function (f) { return isi[f]; },
        getSourceFile: function (f, t) { if (isi[f] === undefined) return undefined; const s = f === 'main.ts' ? null : sumber[f]; return s || (sumber[f] = ts.createSourceFile(f, isi[f], t)); },
        getDefaultLibFileName: function () { return 'lib.es2023.d.ts'; }, writeFile: function (f, t) { js = t; },
        getCurrentDirectory: function () { return ''; }, getCanonicalFileName: function (f) { return f; }, useCaseSensitiveFileNames: function () { return true; }, getNewLine: function () { return '\n'; }
      });
      program.emit();
      const salah = ts.getPreEmitDiagnostics(program).filter(function (x) { return x.file && x.file.fileName === 'main.ts'; }).map(function (x) {
        const p = x.file.getLineAndCharacterOfPosition(x.start);
        return 'main.ts:' + (p.line + 1) + ':' + (p.character + 1) + ' - error TS' + x.code + ': ' + ts.flattenDiagnosticMessageText(x.messageText, '\n');
      });
      self.postMessage({ selesai: true, js: js.replace(/^export \{\};?\s*$/m, ''), salah: salah });
    };
  }

  /* ---------- Server ---------- */
  const polos = function (s) { return String(s || '').replace(/\x1b\[[0-9;]*[A-Za-z]/g, '').replace(/\r/g, ''); };

  /** Sesuaikan kode dengan server tanpa mengubah nomor barisnya. */
  function sesuaikan(bahasa, kode) {
    // Berkasnya selalu bernama sama, sedangkan kelas `public` harus sama dengan nama berkas.
    if (bahasa === 'java') return kode.replace(/^public\s+(?=(?:(?:final|abstract|sealed)\s+)*(?:class|interface|record|enum)\b)/gm, '');
    return kode;
  }

  function mintaJson(url, isi) {
    return fetch(url, {
      method: 'POST', signal: putus && putus.signal, referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(isi)
    }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  }

  /** Hasil dari kedua layanan disamakan: { keluar, salah, gagalKompilasi, kode }. */
  function compilerExplorer(p, kode, masukan) {
    return mintaJson('https://godbolt.org/api/compiler/' + p[1] + '/compile', {
      source: kode, lang: p[0], allowStoreCodeDebug: false,
      options: { userArguments: p[2], compilerOptions: { executorRequest: true }, filters: { execute: true }, executeParameters: { args: [], stdin: masukan }, tools: [], libraries: [] }
    }).then(function (d) {
      const baris = function (x) { return polos((x || []).map(function (y) { return y.text; }).join('\n')); };
      const b = d.buildResult || {};
      if (!d.didExecute) return { keluar: '', salah: (baris(b.stdout) + '\n' + baris(b.stderr)).trim() || baris(d.stderr), gagalKompilasi: true, kode: 1 };
      return { keluar: baris(d.stdout), salah: baris(d.stderr), peringatan: baris(b.stderr), kode: d.code, lama: d.timedOut };
    });
  }
  function wandbox(p, kode, masukan) {
    return mintaJson('https://wandbox.org/api/compile.json', { compiler: p[0], code: kode, stdin: masukan, 'compiler-option-raw': p[1] }).then(function (d) {
      const gagal = d.status !== '0' && !d.program_output && !d.program_error && !!d.compiler_error;
      return { keluar: polos(d.program_output), salah: polos(gagal ? d.compiler_error : d.program_error), peringatan: gagal ? '' : polos(d.compiler_error), gagalKompilasi: gagal, kode: Number(d.status) || (d.signal ? 1 : 0), lama: d.signal === 'Killed' };
    });
  }

  /** Nama yang didefinisikan (T) dan yang masih dicari (U), dibaca dari hasil bongkaran berkas objek. */
  function simbol(s) {
    const h = {};
    s.split('\n').forEach(function (b) {
      const t = /^([A-Za-z_][\w:]*(?:\(.*\))?(?: const)?):$/.exec(b), u = /R_X86_64_(?:PLT32|PC32|GOTPCREL\w*)\s+([A-Za-z_][\w:]*(?:\(.*\))?)(?:[-+]0x\w+)?$/.exec(b.trim());
      if (t) h[t[1]] = 'T'; else if (u && !h[u[1]]) h[u[1]] = 'U';
    });
    return Object.keys(h).map(function (n) { return [h[n], n]; });
  }

  /** gcc, g++, dan javac di terminal. tahap: 'objek' (-c), 'jadi' (ditautkan), 'asm' (-S), 'pra' (-E), 'jalan'.
      berkas: { nama: isi }, sumber: nama berkas yang dikompilasi, opsi: teks pilihan.
      Hasilnya { ok, pesan, isi } atau, untuk 'jalan', { keluar, salah, kode, lama }. */
  function bangun(t) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return Promise.reject(new Error('Kompilatornya ada di server, jadi butuh internet. Sekarang kamu sedang tidak tersambung.'));
    const p = SERVER[t.bahasa][0];
    const dasar = t.bahasa === 'c' ? '-std=gnu17 ' : t.bahasa === 'cpp' ? '-std=c++20 ' : '';
    const lain = Object.keys(t.berkas).filter(function (n) { return n !== t.sumber[0]; });
    putus = new AbortController();
    const jalan = t.tahap === 'jalan';
    return mintaJson('https://godbolt.org/api/compiler/' + p[1] + '/compile', {
      source: t.berkas[t.sumber[0]], lang: p[0], allowStoreCodeDebug: false,
      files: lain.map(function (n) { return { filename: n, contents: t.berkas[n] }; }),
      options: {
        userArguments: dasar + t.sumber.slice(1).join(' ') + ' ' + (t.opsi || '') + (p[0] === 'java' ? '' : ' -lm -pthread'),
        compilerOptions: jalan ? { executorRequest: true } : t.tahap === 'pra' ? { producePp: { 'filter-headers': false, 'clang-format': false } } : {},
        filters: jalan ? { execute: true } : t.tahap === 'jadi' ? { binary: p[0] !== 'java' } : t.tahap === 'objek' ? { binaryObject: true } : { intel: false },
        executeParameters: { args: t.argumen || [], stdin: t.masukan || '' }, tools: [], libraries: []
      }
    }).then(function (d) {
      const b = function (x) { return polos((x || []).map(function (y) { return y.text; }).join('\n')); };
      const rapi = function (s) { return s.replace(/<source>/g, t.sumber[0]).replace(/\/tmp\/compiler-explorer-compiler\w*\//g, '').replace(/\S*\/bin\/(?:\.\.\/\S*\/)?ld(?=:)/g, '/usr/bin/ld'); };
      if (jalan) return d.didExecute ? { keluar: b(d.stdout), salah: b(d.stderr), kode: d.code, lama: d.timedOut } : { keluar: '', salah: rapi(b((d.buildResult || {}).stderr)), kode: 1 };
      return { ok: d.code === 0, pesan: rapi(b(d.stderr)), isi: t.tahap === 'pra' ? (d.ppOutput || {}).output || '' : t.tahap === 'asm' && Array.isArray(d.asm) ? b(d.asm).replace(/^ {8}(\S+)(?: +(?=\S))?/gm, '\t$1\t').replace(/\t$/gm, '') + '\n' : '', simbol: t.tahap === 'objek' ? simbol(b(d.asm)) : [] };
    }, function (e) { if (e.name === 'AbortError') throw e; throw new Error('Kompilatornya tidak menjawab. Tunggu sebentar, lalu coba lagi.'); });
  }

  function lewatServer(bahasa, kode, masukan, pada, ini) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return Promise.reject(new Error('Bahasa ini dijalankan di server, jadi butuh internet. Sekarang kamu sedang tidak tersambung.'));
    }
    const s = SERVER[bahasa];
    putus = new AbortController();
    const siap = sesuaikan(bahasa, kode);
    // Compiler Explorer tidak menyediakan jaringan dan memori bersama antarproses, Wandbox menyediakannya.
    const langsungW = !s[0] || (s[1] && /\bSharedMemory\b|\bshm_open\b|<sys\/socket\.h>|\bjava\.net\.|^\s*(?:from|import)\s+(?:[\w.]+\s*,\s*)*(?:socket|socketserver|http\.server)\b/m.test(kode));
    pada.status('Mengirim ke ' + (langsungW ? 'Wandbox' : 'Compiler Explorer') + '…');
    return (langsungW ? wandbox(s[1], siap, masukan) : compilerExplorer(s[0], siap, masukan)).catch(function (e) {
      if (e.name === 'AbortError' || langsungW || !s[1] || ini !== giliran) throw e;
      pada.status('Compiler Explorer tidak menjawab. Mencoba Wandbox, bisa sampai 20 detik…');
      return wandbox(s[1], siap, masukan);
    }).catch(function (e) {
      if (e.name === 'AbortError') throw e;
      throw new Error('Servernya tidak menjawab. Tunggu sebentar, lalu jalankan lagi.');
    }).then(function (h) {
      if (ini !== giliran) return;
      if (h.keluar) pada.teks(h.keluar + (/\n$/.test(h.keluar) ? '' : '\n'));
      if (h.gagalKompilasi) pada.galat('Gagal dikompilasi:\n' + h.salah);
      else if (h.lama) pada.galat('Dihentikan server karena terlalu lama. Mungkin ada perulangan yang tidak pernah selesai.');
      else {
        if (h.kode) pada.galat((h.salah + '\nProgram berhenti dengan kode ' + h.kode + '.').trim() +
          (Jalankan.butuhMasukan(bahasa, kode) && !masukan && (bahasa !== 'python' || /EOFError/.test(h.salah)) ? '\n\nProgram ini meminta masukan. Isi dulu kotak Masukan, satu jawaban per baris.' : ''));
        else if (h.salah) pada.teks(h.salah + '\n');
        if (h.peringatan) pada.catatan('Peringatan kompilator:\n' + h.peringatan);
      }
    });
  }

  /* ---------- SQL ---------- */
  function pekerjaSql() {
    let SQL = null, inti = null, sesi = null;
    self.onmessage = async function (e) {
      const d = e.data;
      try {
        if (!SQL) {
          inti = (0, eval)('(' + d.inti + ')');
          importScripts(d.alamat + 'sql-wasm.js');
          SQL = await initSqlJs({ locateFile: function (f) { return d.alamat + f; } });
        }
      } catch (x) { self.postMessage({ rusak: 'SQL belum bisa dimuat. Periksa sambungan internetmu, lalu coba lagi.' }); return; }
      self.postMessage({ siap: true });
      if (!sesi || !d.lanjut) {
        if (sesi) sesi.tutup();
        sesi = inti(SQL, d.contoh);
        sesi.jalan('CREATE DATABASE latihan; USE latihan;' + (d.awal || ''));
      }
      const hasil = sesi.jalan(d.kode);
      self.postMessage({ selesai: true, hasil: hasil.map(function (h) { return { perintah: h.perintah, jenis: h.jenis, teks: h.teks, kaki: h.kaki, saran: h.saran }; }), isi: sesi.isi(), db: sesi.db() });
    };
  }

  /** opsi.lanjut: teruskan database dari perintah sebelumnya (dipakai terminal). */
  function lewatSql(tugas, pada, ini) {
    return Muat.modul('mysql').then(function () {
      return lewatPekerja('sql', pekerjaSql, { kode: tugas.kode, awal: tugas.awal, lanjut: tugas.lanjut, alamat: ALAMAT.sql, inti: String(intiMySql), contoh: intiMySql.CONTOH }, pada, ini);
    }).then(function (d) {
      const banyak = new Set(d.hasil.map(function (h) { return h.perintah; })).size > 1 || d.hasil.length > 1;
      let lalu = null;
      d.hasil.forEach(function (h) {
        if (banyak && h.perintah !== lalu && !tugas.lanjut) pada.catatan((lalu === null ? '' : '\n') + 'mysql> ' + ringkasSql(h.perintah), true);
        lalu = h.perintah;
        if (h.jenis === 'galat' && h.teks.indexOf('ERROR') !== 0) pada.catatan(h.teks, true);        // bukan salahmu: hanya ada di MySQL sungguhan
        else if (h.jenis === 'galat') { pada.galat(h.teks); if (h.saran) pada.catatan(h.saran, true); } else pada.teks(h.teks + '\n' + (h.kaki ? h.kaki + '\n' : ''));
      });
      if (!d.hasil.length) pada.teks('Belum ada perintah yang dijalankan.\n');
      if (pada.tabel) pada.tabel(d);
      return null;
    });
  }
  function ringkasSql(s) {
    const x = s.replace(/\/\*[\s\S]*?\*\/|(?:--(?=\s|$)|#)[^\n]*/g, '').replace(/\s+/g, ' ').trim();
    return x.length > 90 ? x.slice(0, 88) + '…' : x + ';';
  }

  /* ---------- Pintu masuk ---------- */
  /** tugas: { bahasa, kode, masukan }, untuk PHP { cara, isi, tanya, lompat }, untuk SQL { awal, lanjut }
      Dari terminal juga { dalam, bisu, berkas, nama, argumen }: isi folder kerja, yang perubahannya
      dikembalikan sebagai { berkas }.
      pada:  { status(s), teks(s), galat(s), catatan(s), tabel(d), alihkan(tanya, lompat) }
      Promise-nya selesai saat programnya berhenti; ditolak kalau mesinnya bermasalah. */
  function jalan(tugas, pada) {
    henti(tugas.dalam);
    const ini = giliran;
    const b = tugas.bahasa;
    const kode = tugas.kode;
    const masukan = tugas.masukan || '';
    let banyak = 0, penuh = false;
    const aman = { tabel: pada.tabel };
    aman.catatan = function (s, rapat) { if (ini === giliran && pada.catatan) pada.catatan(s, rapat); };
    aman.status = function (s) { if (ini === giliran) pada.status(s); };
    aman.galat = function (s) { if (ini === giliran) pada.galat(s); };
    aman.teks = function (s) {
      if (ini !== giliran || penuh) return;
      banyak += s.length;
      if (banyak <= BATAS_KELUARAN) { pada.teks(s); return; }
      penuh = true;
      pada.teks(s.slice(0, Math.max(0, s.length - (banyak - BATAS_KELUARAN))));
      henti();
      pada.galat('Keluarannya terlalu panjang, jadi dihentikan.');
      if (pada.berhenti) pada.berhenti();
    };
    const js = function (isi) {
      return new Promise(function (jadi) {
        aman.status('Menjalankan…');
        Jalankan.js(isi, { masukan: masukan, bisu: tugas.bisu, berkas: tugas.berkas, argumen: tugas.argumen, teks: aman.teks, galat: function (s) { aman.galat(s); jadi({}); }, selesai: function (berkas) { jadi({ berkas: berkas }); } });
      });
    };
    const larangan = Jalankan.halangan(b, kode);
    if (larangan && !(b === 'js' && tugas.berkas)) return Promise.reject(new Error(larangan));
    if (b === 'js') return js(kode);
    if (b === 'ts') {
      return lewatPekerja('ts', pekerjaTs, { kode: kode, alamat: ALAMAT.ts, hapusTipe: tugas.hapusTipe }, aman, ini).then(function (d) {
        if (tugas.periksa) return d;               // tsc di terminal: hasilnya ditulis ke berkas, bukan dijalankan
        if (d.salah.length) aman.galat('Pemeriksa tipe menemukan ' + d.salah.length + ' masalah:\n' + d.salah.join('\n') + '\n\nKodenya tetap dijalankan di bawah ini.\n');
        return js(d.js);
      });
    }
    if (b === 'sql') return lewatSql(tugas, aman, ini);
    if (b === 'bash') {
      const s = shell = new AbortController();
      pada.status('Menyiapkan terminal…');
      return Muat.modul('terminal').then(function () { return Terminal.skrip(kode, masukan, pada, s.signal); });
    }
    if (b === 'php') {
      return lewatPekerja('php', pekerjaPhp, {
        kode: kode, alamat: ALAMAT, cara: tugas.cara, berkas: tugas.berkas, nama: tugas.nama, folder: tugas.folder, argumen: tugas.argumen, web: tugas.web, tanya: tugas.cara === 'POST' ? tugas.tanya : tugas.isi, badan: tugas.cara === 'POST' ? tugas.isi : ''
      }, aman, ini).then(function (d) {
        if (tugas.berkas) return d;
        // header('Location: ...'): peramban meminta halaman barunya, seperti di server sungguhan.
        if (d.alih === undefined || !pada.alihkan || (tugas.lompat || 0) > 4) return null;
        pada.alihkan(d.alih, (tugas.lompat || 0) + 1);
        return { dialihkan: true };
      });
    }
    if (b === 'python' && !diServer(b, kode)) {
      return lewatPekerja('python', pekerjaPython, { kode: kode, masukan: masukan, alamat: ALAMAT.python, bisu: tugas.bisu, berkas: tugas.berkas, nama: tugas.nama, argumen: tugas.argumen }, aman, ini);
    }
    if (SERVER[b]) return lewatServer(b, kode, masukan, aman, ini);
    return Promise.reject(new Error('Bahasa ini belum bisa dijalankan di sini.'));
  }

  return {
    jalan: jalan, henti: function () { henti(); }, bangun: bangun, diServer: diServer, sesuaikan: sesuaikan,
    ket: function (b, kode) { return (KET[b] || '') + (diServer(b, kode) ? ', di server ' + (SERVER[b][0] ? 'Compiler Explorer' : 'Wandbox') : ''); },
    SERVER: SERVER, ALAMAT: ALAMAT
  };
})();
if (typeof module !== 'undefined') module.exports = Mesin;
