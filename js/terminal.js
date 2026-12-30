/* ============================================================
   terminal.js — halaman Terminal: Linux tiruan untuk latihan.

     #/terminal              terminal bebas dan daftar pelajaran
     #/terminal/git-dasar    satu pelajaran, langkah demi langkah

   Shell-nya just-bash (Apache-2.0), diunduh sekali dari jsDelivr.
   Perintah lain ditiru oleh js/perintah.js, js/git.js, js/proyek.js,
   dan js/router.js; langkah pelajarannya di js/pelajaran.js.
   `Terminal.skrip` menjalankan kode Bash dari halaman Coba kode.

   Komputernya hidup selama halaman ini terbuka, lalu hilang.
   Dimuat oleh Muat.modul('terminal'). Diuji `node tools/uji-terminal.js`.
   ============================================================ */
const Terminal = (function () {
  'use strict';
  const CDN = 'https://cdn.jsdelivr.net/npm/';
  const JB = CDN + 'just-bash@3.6.5/dist/bundle/browser.js';
  const KUNCI = 'asprak:terminal';                 // { idPelajaran: [nomor langkah yang sudah selesai] }
  const BATAS_LAYAR = 400000;                      // huruf; bagian paling atas dibuang

  /* ---------- Shell ---------- */
  let mesin = null;
  /** Siapkan teks paketnya: nama pustaka diganti alamat, dan satu pemeriksaan yang terlalu ketat dilonggarkan. */
  function rakit(s, ganti) {
    return s.replace(/from\s*"(sprintf-js|diff|turndown|node:zlib)"/g, function (_, n) { return 'from"' + ganti[n] + '"'; })
      // Hitungan keluarannya bisa salah saat galat dibuang ke /dev/null di tengah pipa, lalu seluruh perintah dibatalkan.
      .replace(/\(!Number\.isSafeInteger\((\w)\)\|\|\1<0\|\|\1>(\w)\)&&this\.fail\(new \w+\(`\$\{\w\}: invalid \$\{\w\} accounting`,"output_size"\)\)/, '($1>$2&&($1=$2))')
      .replace(/padStart\(4\)\} \$\{/g, 'padStart(7)} ${')                                 // lebar angka uniq -c
      .replace('.state.env.set("0",e)', '.state.env.set("0",e.startsWith(t.state.cwd+"/")?"."+e.slice(t.state.cwd.length):e)')
      // Skrip yang diawali #!/usr/bin/env python3 dijalankan Python, bukan Bash.
      .replace('if(i.startsWith("#!")){let l=i.indexOf(', '{const j=/^#!.*\\b(python3?|node|php)\\b/.exec(i);if(j)i="#!\\n"+j[1]+" \'"+e+"\' \\"$@\\"\\n"}if(i.startsWith("#!")){let l=i.indexOf(');
  }
  function muatShell() {
    if (!mesin) {
      mesin = fetch(JB).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (s) {
        const data = function (t) { return 'data:text/javascript,' + encodeURIComponent(t); };
        const u = URL.createObjectURL(new Blob([rakit(s, {
          'sprintf-js': CDN + 'sprintf-js@1.1.3/+esm', diff: CDN + 'diff@8.0.4/+esm',
          turndown: data('export default class{turndown(s){return s}}'),
          'node:zlib': data("export{gzipSync,gunzipSync}from'" + CDN + "fflate@0.8.2/+esm';export const constants={Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1}")
        })], { type: 'text/javascript' }));
        return import(u).finally(function () { URL.revokeObjectURL(u); });
      });
      mesin.catch(function () { mesin = null; });
    }
    return mesin.catch(function () { throw new Error('Terminalnya belum bisa dimuat. Periksa sambungan internetmu, lalu coba lagi.'); });
  }

  /** Satu komputer baru. pada: { tulis(s), tanya() } */
  async function nyalakan(pada) {
    const J = await muatShell();
    const os = Perintah.komputer();
    os.tulis = pada.tulis;
    os.tanya = pada.tanya || null;
    const perintah = Object.keys(Perintah.daftar).map(function (n) {
      return J.defineCommand(n, async function (a, ctx) {
        try {
          const h = await Perintah.daftar[n](a, os, ctx);
          return typeof h === 'string' ? { stdout: h, stderr: '', exitCode: 0 } : { stdout: h.o || '', stderr: h.e || '', exitCode: h.k || 0 };
        } catch (x) {
          if (x.perintah) return { stdout: '', stderr: x.message + (/\n$/.test(x.message) ? '' : '\n'), exitCode: x.kode || 1 };
          const m = /EACCES|EPERM/.test(x.message) ? 'Permission denied' : /ENOENT/.test(x.message) ? 'No such file or directory' : /EISDIR/.test(x.message) ? 'Is a directory' : x.message;
          return { stdout: '', stderr: n + ': ' + ((/'([^']+)'$/.exec(x.message) || ['', ''])[1] + ': ').replace(/^: $/, '') + m + '\n', exitCode: 1 };
        }
      });
    });
    const dasar = new J.InMemoryFs(Perintah.berkasAwal());
    const fs = Perintah.berizin(dasar, os);
    const bash = new J.Bash({ fs: fs, customCommands: perintah, cwd: Perintah.RUMAH, executionLimits: { maxCommandCount: 100000, maxLoopIterations: 100000, maxCallDepth: 200 } });
    const S = { tty: !!pada.tty, os: os, bash: bash, fs: fs, cwd: Perintah.RUMAH, env: { HOME: Perintah.RUMAH, USER: 'mahasiswa', LOGNAME: 'mahasiswa', HOSTNAME: 'latihan', LANG: 'C.UTF-8', TZ: 'Asia/Jakarta', SHELL: '/bin/bash', PWD: Perintah.RUMAH }, fungsi: {}, tumpuk: [], riwayat: [], batal: null };
    for (const f of ['/bin', '/usr/bin']) for (const n of await dasar.readdir(f)) await dasar.chmod(f + '/' + n, Perintah.SUID.indexOf(n) === -1 ? 0o755 : 0o4755);
    const izin = { '/root': 0o700, '/etc/shadow': 0o640, '/tmp': 0o1777, '/home/mahasiswa': 0o750, '/var/log/auth.log': 0o640, '/var/log/syslog': 0o640 };
    for (const p of Object.keys(izin)) await dasar.chmod(p, izin[p]);
    os.pemilik.set('/var/www/html', ['www-data', 'www-data']);
    await bash.exec('true');
    os.user = 'mahasiswa';
    os.riwayat = S.riwayat;
    return S;
  }

  /** Jalankan satu perintah shell dan simpan keadaannya (folder, variabel, alias, fungsi). */
  async function laksana(S, cmd, sinyal, masukan) {
    const os = S.os;
    os.ditolak.clear();
    os.batal = sinyal;
    // Warna dan kolom hanya kalau keluarannya langsung ke layar, bukan ke pipa atau berkas.
    os.tty = S.tty && !/\$\(|`/.test(cmd) && !/[|>]/.test(cmd.replace(/'[^']*'|"[^"]*"|2>(&1|\s*\/dev\/null)/g, ''));
    if (/^\s*(exit|logout)(\s+\d+)?\s*$/.test(cmd)) { os.minta = { keluar: true }; return { o: '', e: '', k: 0 }; }
    const def = /^\s*(?:function\s+)?([A-Za-z_]\w*)\s*(?:\(\s*\))\s*\{/.exec(cmd);
    const awalan = (/^BASH_ALIAS_/m.test(Object.keys(S.env).join('\n')) ? 'shopt -s expand_aliases\n' : '') + Object.keys(S.fungsi).map(function (n) { return S.fungsi[n] + '\n'; }).join('') + (S.kode && /\$\?/.test(cmd) ? '(exit ' + S.kode + ')\n' : '');
    const r = await S.bash.exec(awalan + rapikan(cmd), { cwd: S.cwd, env: S.env, replaceEnv: true, signal: sinyal, stdin: masukan });
    if (def && r.exitCode === 0) S.fungsi[def[1]] = cmd;
    if (r.env) {
      const ke = r.env.PWD || S.cwd;
      if (ke !== S.cwd && !(await S.fs.boleh(ke, 1).catch(function () { return true; }))) {   // cd-nya tidak memeriksa izin folder
        r.env.PWD = S.cwd;
        r.stderr += 'bash: cd: ' + ke + ': Permission denied\n';
        r.exitCode = 1;
      } else S.cwd = ke;
      S.env = Object.assign({}, r.env);
    }
    S.kode = r.exitCode;
    return { o: betulkan(S, r.stdout), e: betulkan(S, r.stderr), k: r.exitCode };
  }
  /** Hal kecil yang belum dikenal shell-nya. */
  function rapikan(cmd) {
    return cmd.replace(/\$!/g, '$(pid-terakhir)').replace(/(\bgrep\s+(?:-\S+\s+)*-\w*[rR]\w*\s(?:'[^']*'|"[^"]*"|[^|;&\n'"])*?[\w.])\/(?=\s|$)/gm, '$1').replace(/\bfind\s+(\/\S*)\s+(?:-type\s+f\s+)?-perm\s+[-\/](?:4000|u=s)(?:\s+-type\s+f)?/g, 'cari-suid $1').replace(/^(\s*)trap\s+(['"]).*?\2\s+[A-Z0-9 ]+$/gm, '$1:');
  }
  Perintah.daftar['pid-terakhir'] = async function (a, os) { return String(os.pidTerakhir || os.pid) + '\n'; };

  /** Shell-nya menganggap semua kegagalan sebagai "tidak ada"; yang sebetulnya ditolak dibetulkan di sini. */
  function betulkan(S, s) {
    if (!s || !/No such file|EACCES|ENOENT|command not found/.test(s)) return s || '';
    return s.replace(/^(.*?)(['"]?)([^\s'":]+)\2: (?:No such file or directory|ENOENT.*|EACCES.*)$/gm, function (utuh, depan, q, p) {
      const lengkap = Perintah.urai(S.cwd, p);
      return S.os.ditolak.has(lengkap) ? depan + q + p + q + ': Permission denied' : utuh;
    }).replace(/EACCES: permission denied, \w+ '([^']+)'/g, '$1: Permission denied').replace(/^bash: ([\w.+-]+): command not found$/gm, function (utuh, n) {
      return utuh + (n in SARAN ? '\n(' + SARAN[n] + ')' : '');
    });
  }
  const SARAN = { flutter: 'Flutter butuh komputer sungguhan; di sini baru ada dart', winget: 'winget milik Windows; di Linux pakai apt', choco: 'choco milik Windows; di Linux pakai apt', cls: 'di Linux namanya clear', ipconfig: 'di Linux namanya ip a', del: 'di Linux namanya rm', copy: 'di Linux namanya cp', move: 'di Linux namanya mv', md: 'di Linux namanya mkdir', tracert: 'di Linux namanya traceroute', systeminfo: 'di Linux: uname -a dan free -h', yum: 'Ubuntu memakai apt', dnf: 'Ubuntu memakai apt', brew: 'Ubuntu memakai apt' };

  /** Apakah perintahnya masih bersambung ke baris berikutnya: kutipan, heredoc, for/if/while yang belum ditutup. */
  function belumLengkap(s) {
    const h = /<<-?\s*(['"]?)(\w+)\1/.exec(s);
    if (h && !new RegExp('^\\s*' + h[2] + '\\s*$', 'm').test(s.slice(h.index + h[0].length))) return true;
    if (h) return false;
    let k = '', polos = '';
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (k) { if (c === '\\' && k === '"') i++; else if (c === k) k = ''; continue; }
      if (c === '\\') { if (i === s.length - 1) return true; i++; continue; }
      if (c === "'" || c === '"') { k = c; continue; }
      if (c === '#' && (i === 0 || /\s/.test(s[i - 1]))) { while (i < s.length && s[i] !== '\n') i++; polos += '\n'; continue; }
      polos += c;
    }
    if (k || /(\||&&)\s*$/.test(polos)) return true;
    const hit = function (re) { return (polos.match(re) || []).length; }, awal = '(?:^|[;\\n&|({]|\\bdo\\b|\\bthen\\b|\\belse\\b)\\s*';
    return hit(new RegExp(awal + '(?:for|while|until)\\b', 'g')) > hit(/(?:^|[;\n])\s*done\b/g) || hit(new RegExp(awal + 'if\\b', 'g')) > hit(/(?:^|[;\n])\s*fi\b/g) || hit(new RegExp(awal + 'case\\b', 'g')) > hit(/\besac\b/g) || hit(/(?:^|\s|\))\{(?=\s|$)/g) > hit(/(?:^|[;\n\s])\}/g);
  }

  /* ---------- Skrip dari halaman Coba kode ---------- */
  async function skrip(kode, masukan, pada, sinyal) {
    let o = '';
    const S = await nyalakan({ tulis: function (s) { pada.teks(s); } });
    if (sinyal && sinyal.aborted) return null;
    pada.status('Menjalankan…');
    await S.fs.mkdir(Perintah.RUMAH + '/kerja', { recursive: true });
    S.cwd = Perintah.RUMAH + '/kerja';
    S.env.PWD = S.cwd;
    let r;
    try { r = await laksana(S, kode.replace(/\r/g, ''), sinyal, masukan); } catch (x) { if (sinyal && sinyal.aborted) return null; throw new Error(String(x.message || x)); }
    if (sinyal && sinyal.aborted) return null;
    o = tanpaWarna(r.o);
    if (o) pada.teks(o);
    if (r.e) (r.k ? pada.galat : pada.teks)(tanpaWarna(r.e).replace(/\n$/, r.k ? '' : '\n'));
    if (r.k) pada.catatan('Selesai dengan kode keluar ' + r.k + '.', true);
    return null;
  }
  function tanpaWarna(s) { return s.replace(/\x1b\[[\d;]*[A-Za-z]/g, ''); }

  /* ============================================================
     Halaman
     ============================================================ */
  let A = null;                                    // alat dari app.js
  let S = null;                                    // komputer yang sedang menyala
  let L = null;                                    // { isi: elemen keluaran yang bertahan saat pindah halaman }
  let mode = 'bash';                               // bash, mysql, mikrotik
  let sambung = '';                                // baris yang belum selesai
  let sibuk = false, menunggu = null;              // menunggu: janji jawaban untuk program yang meminta masukan
  let antre = [];                                  // perintah hasil tempelan
  let kini = null;                                 // pelajaran yang dibuka
  let di = false;                                  // halaman Terminal sedang tampil
  let posisi = 0, konsep = '';
  const $ = function (s) { return A.main.querySelector(s); };

  function selesaiLangkah(id) { const d = A.ambil(KUNCI, {}); return Array.isArray(d[id]) ? d[id] : []; }
  function tandai(id, n) { const d = A.ambil(KUNCI, {}); const x = selesaiLangkah(id); if (x.indexOf(n) === -1) { d[id] = x.concat(n); A.simpan(KUNCI, d); } }

  function daftarPelajaran() {
    const grup = [];
    PELAJARAN.forEach(function (p) { let g = grup.find(function (x) { return x.nama === p.kelompok; }); if (!g) grup.push(g = { nama: p.kelompok, isi: [] }); g.isi.push(p); });
    return '<nav class="term-daftar" aria-label="Pelajaran">' + grup.map(function (g) {
      return '<h2>' + esc(g.nama) + '</h2><ul>' + g.isi.map(function (p) {
        const n = selesaiLangkah(p.id).length, b = p.langkah.length;
        return '<li><a href="#/terminal/' + p.id + '"><span>' + esc(p.judul) + '</span><small>' + (n >= b ? ikon('cek') + 'Selesai' : n ? n + ' dari ' + b : b + ' langkah') + '</small></a></li>';
      }).join('') + '</ul>';
    }).join('') + '</nav>';
  }
  function isiPelajaran(p) {
    const s = selesaiLangkah(p.id), kerja = p.langkah.findIndex(function (_, i) { return s.indexOf(i) === -1; });
    const i = PELAJARAN.indexOf(p), lanjut = PELAJARAN[i + 1];
    const topik = (p.topik || []).map(A.topik).filter(Boolean);
    return '<p class="term-ket">' + fmt(p.ket) + '</p><ol class="term-langkah">' + p.langkah.map(function (l, n) {
      const sudah = s.indexOf(n) !== -1;
      return '<li' + (sudah ? ' class="sudah"' : n === kerja ? ' class="kerja" aria-current="step"' : '') + '><div class="term-no" aria-hidden="true">' + (sudah ? ikon('cek') : n + 1) + '</div><div>' + fmt(l.t) +
        '<div class="term-contoh"><code>' + esc(l.p) + '</code><button type="button" data-ketik="' + n + '" aria-label="Ketikkan perintah langkah ' + (n + 1) + '">Ketikkan</button></div>' + (sudah ? '<span class="sr">Selesai</span>' : '') + '</div></li>';
    }).join('') + '</ol>' +
      (kerja === -1 ? '<div class="term-tamat"><strong>Pelajaran ini selesai.</strong>' + (lanjut ? ' <a class="btn btn-utama" href="#/terminal/' + lanjut.id + '">Lanjut: ' + esc(lanjut.judul) + '</a>' : '') + '</div>' : '') +
      (topik.length ? '<p class="term-topik">Penjelasannya: ' + topik.map(function (t) { return '<a href="#/t/' + t.id + '">' + esc(t.judul) + '</a>'; }).join(', ') + '</p>' : '') +
      '<p class="term-topik"><button type="button" class="tautan" data-term="ulangi">Ulangi dari awal</button></p>';
  }
  function halaman(h) {
    const id = h.replace(/^#\/terminal\/?/, '');
    kini = id ? PELAJARAN.find(function (p) { return p.id === id; }) || null : null;
    if (id && !kini) return null;
    return {
      judul: kini ? kini.judul + ' · Terminal' : 'Terminal',
      html: '<div class="coba"><header class="coba-kepala">' + A.remah(kini ? [['Terminal', '#/terminal'], [kini.judul]] : [['Terminal']]) +
        '<h1>' + esc(kini ? kini.judul : 'Terminal') + '</h1></header>' +
        '<div class="term-hal"><aside class="term-kiri" aria-label="' + (kini ? 'Langkah' : 'Pelajaran') + '">' +
          (kini ? isiPelajaran(kini) : '<p class="term-ket">Linux tiruan untuk latihan. Tidak ada yang bisa rusak, jadi coba saja. Ketik <code>help</code> untuk melihat semua perintah, atau pilih pelajaran.</p>' + daftarPelajaran()) + '</aside>' +
        '<section class="term" aria-label="Terminal"><div class="term-atas"><span class="term-nama">' + ikon('terminal') + '<span></span></span><span class="term-status" role="status"></span>' +
          '<button type="button" data-term="bersih">Bersihkan</button><button type="button" data-term="baru">Mulai ulang</button></div>' +
          '<div class="term-layar"><div class="term-keluar" role="log" aria-live="polite"></div>' +
            '<form class="term-baris"><span class="term-prompt" aria-hidden="true"></span><input type="text" aria-label="Ketik perintah lalu tekan Enter" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send"></form></div>' +
          '<div class="term-tombol" role="group" aria-label="Tombol bantu">' + [['Tab', 'tab'], ['↑', 'atas', 'Perintah sebelumnya'], ['↓', 'bawah', 'Perintah berikutnya'], ['Ctrl+C', 'henti']].map(function (t) { return '<button type="button" data-tombol="' + t[1] + '"' + (t[2] ? ' aria-label="' + t[2] + '"' : '') + '>' + t[0] + '</button>'; }).join('') +
            ['/', '~', '-', '|', '>', '$', '"'].map(function (c) { return '<button type="button" data-sisip="' + esc(c).replace(/"/g, '&quot;') + '">' + esc(c) + '</button>'; }).join('') + '</div>' +
        '</section></div></div>'
    };
  }

  /* ---------- Layar ---------- */
  const WARNA = { 1: 'tb', 30: 'a0', 31: 'a1', 32: 'a2', 33: 'a3', 34: 'a4', 35: 'a5', 36: 'a6', 37: 'a7', 90: 'a8', 91: 'a1', 92: 'a2', 93: 'a3', 94: 'a4', 95: 'a5', 96: 'a6', 97: 'a7', 44: 'l4', 41: 'l1', 42: 'l2' };
  function keHtml(s) {
    let kelas = [];
    return s.split(/(\x1b\[[\d;]*[A-Za-z])/).map(function (x) {
      const m = /^\x1b\[([\d;]*)([A-Za-z])$/.exec(x);
      if (m) { if (m[2] === 'm') { if (!m[1] || m[1] === '0') kelas = []; else m[1].split(';').forEach(function (k) { if (WARNA[k]) kelas.push(WARNA[k]); }); } return ''; }
      if (!x) return '';
      const t = esc(x).replace(/https?:\/\/(?:localhost|127\.0\.0\.1):\d+[^\s<\])]*/g, function (u) { return '<a href="' + u + '" data-web="' + u + '">' + u + '</a>'; });
      return kelas.length ? '<span class="' + kelas.join(' ') + '">' + t + '</span>' : t;
    }).join('');
  }
  function tulis(s, kelas) {
    if (!s) return;
    if (s.length > BATAS_LAYAR) s = s.slice(0, BATAS_LAYAR) + '\n… (dipotong)\n';
    const el = document.createElement('div');
    if (kelas) el.className = kelas;
    el.innerHTML = keHtml(s.replace(/\n$/, ''));
    if (s === '\n') el.innerHTML = '\u200b';
    L.append(el);
    L._n = (L._n || 0) + s.length;
    while (L._n > BATAS_LAYAR && L.firstChild) { L._n -= L.firstChild.textContent.length; L.firstChild.remove(); }
    bawah();
  }
  function bawah() { const l = di && $('.term-layar'); if (l) l.scrollTop = l.scrollHeight; }
  function status(s) { const el = di && $('.term-status'); if (el) el.textContent = s; }

  function teksPrompt() {
    if (menunggu) return 'jawaban> ';
    if (sambung) return mode === 'mysql' ? '    -> ' : '> ';
    if (mode === 'mysql') return 'mysql> ';
    if (mode === 'mikrotik') return Router.prompt(S.os.router);
    if (!S) return '';
    const rumah = S.os.akun[S.os.user].rumah, d = S.cwd === rumah ? '~' : S.cwd.indexOf(rumah + '/') === 0 ? '~' + S.cwd.slice(rumah.length) : S.cwd, c = Perintah.cabangGit(S.os, S.cwd);
    return (innerWidth <= 600 ? '' : '\x1b[1;32m' + S.os.user + '@latihan\x1b[0m:') + '\x1b[1;34m' + d + '\x1b[0m' + (c ? '\x1b[33m (' + c + ')\x1b[0m' : '') + (S.os.user === 'root' ? '# ' : '$ ');
  }
  function gambarPrompt() {
    if (!di) return;
    const b = $('.term-baris');
    b.hidden = sibuk && !menunggu;
    $('.term-prompt').innerHTML = keHtml(teksPrompt());
    $('.term-nama span').textContent = mode === 'mysql' ? 'MySQL' : mode === 'mikrotik' ? 'Router MikroTik' : (S ? S.os.user : 'mahasiswa') + '@latihan';
    bawah();
  }
  function kotak() { return $('.term-baris input'); }
  function fokus() { const k = kotak(); if (k && !(sibuk && !menunggu)) k.focus({ preventScroll: true }); }

  /* ---------- Menjalankan ---------- */
  async function mulai() {
    if (S || sibuk) return;
    sibuk = true;
    gambarPrompt();
    status('Menyiapkan terminal, sekitar 0,6 MB. Berikutnya langsung jalan…');
    try {
      S = await nyalakan({ tty: true, tulis: function (s) { tulis(s); }, tanya: tanyaMasukan });
      S.os.lebar = lebarHuruf();
      if (!L.childNodes.length) tulis('Selamat datang di Ubuntu 24.04.3 LTS (tiruan untuk latihan)\n\nKetik help untuk melihat semua perintah.\n');
      status('');
      await siapkanPelajaran();
    } catch (x) {
      status('');
      tulis(x.message + '\n', 'galat');
      const el = document.createElement('div');
      el.innerHTML = '<button type="button" class="btn" data-term="coba">Coba lagi</button>';
      L.append(el);
      sibuk = false;
      if (di) $('.term-baris').hidden = true;         // halamannya bisa sudah ditinggalkan selama memuat
      return;
    }
    sibuk = false;
    gambarPrompt();
    if (matchMedia('(hover: hover)').matches) fokus();       // di HP papan ketiknya jangan langsung muncul
    if (antre.length) jalankan(antre.shift());
  }
  function lebarHuruf() { if (!di) return 80; const l = $('.term-layar'), k = document.createElement('span'); k.textContent = 'M'.repeat(20); k.style.cssText = 'position:absolute;visibility:hidden'; $('.term-keluar').append(k); const w = k.getBoundingClientRect().width / 20; k.remove(); return Math.max(40, Math.floor((l.clientWidth - 32) / (w || 8.4))); }

  /** Berkas dan keadaan awal yang dibutuhkan sebuah pelajaran; dijalankan sekali per komputer. */
  async function siapkanPelajaran() {
    if (!kini || !S) return;
    S.disiapkan = S.disiapkan || {};
    sambung = '';
    if (S.disiapkan[kini.id]) { mode = kini.mode || 'bash'; return; }
    S.disiapkan[kini.id] = true;
    mode = 'bash';
    while (S.tumpuk.length) keluarPengguna();
    S.tty = false;
    S.cwd = Perintah.RUMAH;
    S.env.PWD = S.cwd;
    const r = kini.siap ? await laksana(S, kini.siap) : null;
    S.tty = true;
    if (r && r.k && r.e) tulis(r.e, 'galat');
    tulis('\n── ' + kini.judul + ' ──\n', 'redup');
    if (kini.mode === 'mikrotik') {
      S.os.router = Router.awal();
      for (const b of kini.router || []) await Router.jalan(S.os.router, b);
    }
    if (kini.mode) await layani({ mode: kini.mode });
  }

  function tanyaMasukan() {
    tulis('Program ini meminta masukan. Ketik semua jawabannya, satu per baris, lalu Enter di baris kosong.\n', 'redup');
    const h = [];
    return new Promise(function (jadi) {
      menunggu = function (b) { if (b === null || b === '') { menunggu = null; gambarPrompt(); jadi(h.length ? h.join('\n') + '\n' : '\n'); } else h.push(b); };
      gambarPrompt();
      fokus();
    });
  }

  function keluarPengguna() { const u = S.tumpuk.pop(); S.os.user = u.user; S.cwd = u.cwd; S.env = u.env; }

  /** Satu baris dari pengguna, lalu baris tempelan berikutnya kalau masih ada. */
  async function jalankan(b) {
    await satuBaris(b);
    if (antre.length && !sibuk) { const b2 = antre.shift(); if (antre.length || b2) await jalankan(b2); }
  }
  async function satuBaris(b) {
    const cetak = keHtml(teksPrompt()) + esc(b), el = document.createElement('div');
    el.className = 'term-ketik';
    el.innerHTML = cetak || '\u200b';
    L.append(el);
    bawah();
    if (menunggu) { menunggu(b); return; }
    let cmd = sambung ? sambung + '\n' + b : b;
    if (mode === 'bash') {
      if (!sambung && /^!(!|\d+)$/.test(cmd.trim())) { const n = cmd.trim() === '!!' ? S.riwayat.length : Number(cmd.trim().slice(1)); cmd = S.riwayat[n - 1]; if (!cmd) { tulis('bash: ' + b + ': event not found\n', 'galat'); gambarPrompt(); return; } tulis(cmd + '\n'); }
      if (belumLengkap(cmd)) { sambung = cmd; gambarPrompt(); return; }
    } else if (mode === 'mysql') {
      if (/^\s*(exit|quit|\\q)\s*;?\s*$/i.test(cmd)) { sambung = ''; catat(cmd); mode = 'bash'; tulis('Bye\n'); periksaLangkah(cmd, 0); gambarPrompt(); return; }
      if (cmd.trim() && !/(;|\\G|\\g)\s*$/.test(cmd) && !/^\s*(use|source|status)\b/i.test(cmd)) { sambung = cmd; gambarPrompt(); return; }
    }
    sambung = '';
    if (!cmd.trim()) { gambarPrompt(); return; }
    catat(cmd);
    sibuk = true;
    gambarPrompt();
    const jam = setTimeout(function () { status('Berjalan… (Ctrl+C untuk menghentikan)'); }, 700);
    const putus = S.batal = new AbortController();
    let h = { o: '', e: '', k: 0 };
    try {
      if (mode === 'mikrotik') {
        const r = await Router.jalan(S.os.router, cmd, S.os);
        h = { o: r.o, e: r.e, k: r.e ? 1 : 0 };
        if (r.keluar) mode = 'bash';
      } else if (mode === 'mysql') h = await jalanMysql(cmd);
      else {
        const s = cmd.trim(), dibelakang = /[^&|]&$/.test(s) && !/\b(php\s+(-S|artisan|spark)|http\.server|npm)\b/.test(s);
        if (/^clear$/.test(s)) L.textContent = '';
        else if (dibelakang) h.o = Perintah.dibelakang(S.os, s.replace(/\s*&$/, ''));
        else {
          h = await Promise.race([laksana(S, cmd, putus.signal), new Promise(function (_, g) { putus.signal.addEventListener('abort', function () { g(new Error('batal')); }); })]);
        }
      }
    } catch (x) {
      if (putus.signal.aborted) h = { o: '^C\n', e: '', k: 130 };
      else h = { o: '', e: String(x.message || x) + '\n', k: 1 };
    }
    clearTimeout(jam);
    status('');
    tulis(h.o);
    tulis(h.e, h.k ? 'galat' : '');
    if (S.batal === putus) S.batal = null;
    const kabar = mode === 'bash' ? Perintah.kabarKerja(S.os) : '';
    if (kabar) tulis(kabar);
    periksaLangkah(cmd, h.k);
    const m = S.os.minta;
    S.os.minta = null;
    sibuk = false;
    if (m) await layani(m);
    gambarPrompt();
    if (di) { if (matchMedia('(hover: hover)').matches || document.activeElement === kotak()) fokus(); }
  }
  function catat(c) { if (S.riwayat[S.riwayat.length - 1] !== c) S.riwayat.push(c); posisi = S.riwayat.length; konsep = ''; }

  async function jalanMysql(cmd) {
    const m = /^\s*source\s+(\S+?);?\s*$/i.exec(cmd);
    if (m) cmd = await S.fs.readFile(Perintah.urai(S.cwd, m[1])).catch(function () { return "SELECT 'Failed to open file " + m[1].replace(/'/g, '') + ", error: 2' AS ERROR;"; });
    return Perintah.jalankan('sql', cmd, '', { lanjut: true }).then(function (r) { return { o: r.o + (r.o ? '\n' : ''), e: r.e, k: r.e ? 1 : 0 }; });
  }

  /** Permintaan khusus dari perintah: ganti pengguna, masuk ke program lain, buka berkas atau halaman. */
  async function layani(m) {
    const os = S.os;
    if (m.user) {
      S.tumpuk.push({ user: os.user, cwd: S.cwd, env: Object.assign({}, S.env) });
      os.user = m.user;
      S.env = Object.assign({}, S.env, { USER: m.user, LOGNAME: m.user, HOME: os.akun[m.user].rumah });
      if (m.pulang && await S.fs.exists(S.env.HOME)) S.cwd = S.env.PWD = S.env.HOME;
    } else if (m.keluar) {
      if (S.tumpuk.length) { tulis('exit\n'); keluarPengguna(); } else tulis('Kamu sudah di shell paling luar. Untuk memulai dari awal, klik "Mulai ulang".\n', 'redup');
    } else if (m.mode === 'mysql') {
      mode = 'mysql';
      tulis('Welcome to the MySQL monitor.  Commands end with ; or \\g.\nServer version: 8.4.3 (tiruan: SQLite dengan penerjemah MySQL)\n\nContoh: SHOW DATABASES;   Keluar: exit\n\n');
      if (m.db) await jalanMysql('USE ' + m.db + ';').then(function (h) { tulis(h.o); tulis(h.e, 'galat'); });
    } else if (m.mode === 'mikrotik') mode = 'mikrotik';
    else if (m.sunting) await sunting(m.sunting);
    else if (m.web) bukaWeb(m.web);
    else if (m.ulang) { tulis('Komputer dimulai ulang…\n', 'redup'); os.proses = Perintah.komputer().proses; os.kerja = []; os.mulai = Date.now(); while (S.tumpuk.length) keluarPengguna(); S.cwd = Perintah.RUMAH; }
  }

  function samakan(s) { return s.trim().replace(/\s+/g, ' ').replace(/;$/, ''); }
  function periksaLangkah(cmd, k) {
    if (!kini) return;
    const s = selesaiLangkah(kini.id);
    // Langkah boleh dikerjakan tidak berurutan; yang dicentang yang pertama cocok.
    const n = kini.langkah.findIndex(function (l, i) { return s.indexOf(i) === -1 && (l.c ? l.c.test(samakan(cmd)) : samakan(l.p) === samakan(cmd)) && (l.gagal ? true : k === 0); });
    if (n === -1) return;
    tandai(kini.id, n);
    const el = $('.term-kiri');
    if (!el) return;
    const lama = el.scrollTop;
    el.innerHTML = isiPelajaran(kini);
    el.scrollTop = lama;
    const x = el.querySelector('.kerja') || el.querySelector('.term-tamat');
    if (x && innerWidth > 900) x.scrollIntoView({ block: 'nearest', behavior: A.bolehGerak() ? 'smooth' : 'auto' });
  }

  function hentikan() {
    if (menunggu) { const f = menunggu; tulis('^C\n'); menunggu = null; if (S.batal) S.batal.abort(); if (typeof Mesin !== 'undefined') Mesin.henti(); f(null); return; }
    if (sibuk) { antre = []; if (S && S.batal) S.batal.abort(); if (typeof Mesin !== 'undefined') Mesin.henti(); return; }
    const k = kotak();
    const el = document.createElement('div');
    el.className = 'term-ketik';
    el.innerHTML = keHtml(teksPrompt()) + esc(k.value) + '^C';
    L.append(el);
    k.value = '';
    sambung = '';
    gambarPrompt();
  }

  /* ---------- Tab: melengkapi nama ---------- */
  let tabLalu = '';
  async function lengkapi() {
    const k = kotak(), kiriTeks = k.value.slice(0, k.selectionStart), kata = /[^\s|;&<>"'=]*$/.exec(kiriTeks)[0], depan = kiriTeks.slice(0, kiriTeks.length - kata.length);
    if (!S || mode !== 'bash') return;
    let pilihan = [];
    const utama = /(^|[|;&]\s*|\bsudo\s+)$/.test(depan);
    if (utama && kata.indexOf('/') === -1) {
      Object.keys(Perintah.KET).forEach(function (g) { pilihan = pilihan.concat(Object.keys(Perintah.KET[g])); });
      pilihan = pilihan.concat(Object.keys(Perintah.daftar)).filter(function (x, i, d) { return x.indexOf(kata) === 0 && d.indexOf(x) === i && !/^(pid-terakhir|jalankan-hasil)$/.test(x); }).sort().map(function (x) { return [x, x + ' ']; });
    } else if (/(^|\s)git\s+$/.test(depan)) pilihan = 'add bisect blame branch checkout cherry-pick clone commit config diff fetch init log merge mv pull push reflog remote reset restore revert rm show stash status switch tag'.split(' ').filter(function (x) { return x.indexOf(kata) === 0; }).map(function (x) { return [x, x + ' ']; });
    else if (/git\s+(switch|checkout|merge|branch\s+-[dD])\s+$/.test(depan) && Perintah.repoGit(S.os, S.cwd)) pilihan = Object.keys(Perintah.repoGit(S.os, S.cwd).cabang).filter(function (x) { return x.indexOf(kata) === 0; }).map(function (x) { return [x, x + ' ']; });
    if (!pilihan.length) {
      const i = kata.lastIndexOf('/') + 1, folder = kata.slice(0, i), awal = kata.slice(i);
      const p = Perintah.urai(S.cwd, folder.replace(/^~(?=\/|$)/, S.os.akun[S.os.user].rumah) || '.');
      let isi = [];
      try { isi = await S.fs.readdir(p); } catch (x) { return; }
      for (const n of isi.sort()) {
        if (n.indexOf(awal) !== 0 || n === '.simpan' || (n[0] === '.' && awal[0] !== '.')) continue;
        const st = await S.fs.stat((p === '/' ? '' : p) + '/' + n).catch(function () { return {}; });
        if (/(^|\s)(cd|rmdir)\s+$/.test(depan) && !st.isDirectory) continue;
        pilihan.push([n + (st.isDirectory ? '/' : ''), folder + n.replace(/ /g, '\\ ') + (st.isDirectory ? '/' : ' ')]);
      }
    }
    if (!pilihan.length) return;
    let isi = pilihan[0][1];
    if (pilihan.length > 1) {
      isi = pilihan.map(function (x) { return x[1].replace(/ $/, ''); }).reduce(function (a, b) { let i = 0; while (i < a.length && a[i] === b[i]) i++; return a.slice(0, i); });
      if (isi.length <= kata.length) {
        if (tabLalu === k.value) { tulis(keHtmlPolos(teksPrompt()) + k.value + '\n'); tulis(pilihan.map(function (x) { return x[0]; }).join('  ') + '\n'); }
        tabLalu = k.value;
        return;
      }
    }
    k.setRangeText(isi, kiriTeks.length - kata.length, kiriTeks.length, 'end');
    tabLalu = '';
  }
  function keHtmlPolos(s) { return s; }

  function mundur(arah) {
    if (!S) return;
    const k = kotak();
    if (posisi === S.riwayat.length) konsep = k.value;
    posisi = Math.max(0, Math.min(S.riwayat.length, posisi + arah));
    k.value = posisi === S.riwayat.length ? konsep : S.riwayat[posisi];
    k.setSelectionRange(k.value.length, k.value.length);
  }

  /* ---------- Mengubah berkas (nano) ---------- */
  async function sunting(p) {
    let isi = '';
    try { isi = await S.fs.readFile(p); } catch (x) { /* berkas baru */ }
    if (!di) return;
    const el = document.createElement('div');
    el.className = 'term-lapis';
    el.innerHTML = '<form class="term-sunting" role="dialog" aria-label="Mengubah ' + esc(p) + '"><div class="term-atas"><span class="term-nama">' + ikon('ubah') + '<span></span></span>' +
      '<button type="submit" class="utama">Simpan</button><button type="button" data-tutup>Tutup</button></div><textarea spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Isi berkas"></textarea><p>Ctrl+S menyimpan dan menutup, Esc menutup tanpa menyimpan.</p></form>';
    el.querySelector('.term-nama span').textContent = p;
    const ta = el.querySelector('textarea');
    ta.value = isi;
    $('.term').append(el);
    ta.focus();
    ta.setSelectionRange(0, 0);
    await new Promise(function (jadi) {
      const tutup = function () { el.remove(); jadi(); };
      const simpan = async function () {
        let s = ta.value;
        if (s && !/\n$/.test(s)) s += '\n';
        try { await S.fs.writeFile(p, s); tulis('Tersimpan: ' + p + ' (' + s.replace(/\n$/, '').split('\n').length + ' baris)\n', 'redup'); } catch (x) { tulis('Error writing ' + p + ': Permission denied\n', 'galat'); }
        tutup();
        periksaLangkah('nano ' + p, 0);
      };
      el.firstChild.addEventListener('submit', function (e) { e.preventDefault(); simpan(); });
      el.querySelector('[data-tutup]').addEventListener('click', tutup);
      ta.addEventListener('keydown', function (e) {
        e.stopPropagation();
        if ((e.ctrlKey || e.metaKey) && /^[sSoOxX]$/.test(e.key) && !(e.key.toLowerCase() === 'x' && ta.selectionStart !== ta.selectionEnd)) { e.preventDefault(); simpan(); }
        else if (e.key === 'Escape') { e.preventDefault(); tutup(); }
        else if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); document.execCommand('insertText', false, '    '); }
      });
      S.tutupLapis = tutup;
    });
    S.tutupLapis = null;
  }

  /* ---------- Peramban kecil untuk server di terminal ---------- */
  const PENGANTAR = '<script>(function(){var k=function(o){parent.postMessage(Object.assign({term:1},o),"*")};' +
    'addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a||/^#/.test(a.getAttribute("href")))return;e.preventDefault();k({cara:"GET",url:a.getAttribute("href"),isi:""})});' +
    'addEventListener("submit",function(e){e.preventDefault();var f=e.target,q=new URLSearchParams();new FormData(f,e.submitter||undefined).forEach(function(v,n){if(typeof v==="string")q.append(n,v)});k({cara:(f.getAttribute("method")||"get").toUpperCase(),url:f.getAttribute("action")||"",isi:q.toString()})})})();</scr' + 'ipt>';
  function alamatPenuh(dasar, u) { try { return new URL(u || dasar, dasar).href; } catch (x) { return dasar; } }
  async function minta(url, o) {
    const ctx = { fs: S.fs, cwd: S.cwd, env: new Map(), stdin: '', exec: function (c, p) { return S.bash.exec(c, p); } };
    return Perintah.ambilWeb(S.os, ctx, url, o || {});
  }
  async function bukaWeb(url) {
    if (!/^https?:/.test(url)) url = 'http://' + url;
    let el = $('.term-web');
    if (!el) {
      const lapis = document.createElement('div');
      lapis.className = 'term-lapis';
      lapis.innerHTML = '<div class="term-web" role="dialog" aria-label="Peramban"><form class="term-atas"><input type="text" aria-label="Alamat" autocapitalize="off" spellcheck="false"><button type="submit">Buka</button><button type="button" data-tutup>Tutup</button></form><iframe sandbox="allow-scripts allow-forms allow-modals" title="Halaman dari server di terminal"></iframe></div>';
      $('.term').append(lapis);
      el = lapis.firstChild;
      el.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); bukaWeb(el.querySelector('input').value); });
      el.querySelector('[data-tutup]').addEventListener('click', function () { lapis.remove(); fokus(); });
      lapis.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Escape') { lapis.remove(); fokus(); } });
      el.querySelector('input').focus();
    }
    await tampilWeb(el, url, {});
  }
  async function tampilWeb(el, url, o) {
    let r;
    try {
      for (let i = 0; i < 6; i++) {
        r = await minta(url, o);
        const l = (r.kepala || []).map(function (x) { return /^location:\s*(.*)/i.exec(x); }).filter(Boolean)[0];
        if (!l) break;
        url = alamatPenuh(url, l[1]);
        o = {};
      }
    } catch (x) { r = { isi: '<h2>Situs ini tidak bisa dijangkau</h2><p>' + esc(x.message.replace(/^curl: \(\d+\) /, '')) + '</p><p>Pastikan servernya sudah dinyalakan di terminal.</p>' }; }
    el.querySelector('input').value = url;
    let isi = r.isi;
    if (/json/.test(r.jenis || (r.kepala || []).join())) { try { isi = JSON.stringify(JSON.parse(isi), null, 2); } catch (x) { /* biarkan */ } isi = '<pre>' + esc(isi) + '</pre>'; }
    else if (!/<[a-z!]/i.test(isi)) isi = '<pre>' + esc(isi) + '</pre>';
    // Berkas CSS dan JavaScript di sebelahnya disisipkan, karena bingkai ini tidak bisa meminta ke server tiruan.
    for (const m of Array.from(isi.matchAll(/<link\b[^>]*href=["']([^"']+)["'][^>]*>|<script\b[^>]*src=["']([^"']+)["'][^>]*>\s*<\/script>/gi))) {
      const u = alamatPenuh(url, m[1] || m[2]);
      if (!/^http:\/\/(localhost|127\.)/.test(u) || (m[1] && !/stylesheet/i.test(m[0]))) continue;
      const x = await minta(u).catch(function () { return null; });
      if (x && x.kode === 200) isi = isi.replace(m[0], function () { return m[1] ? '<style>' + x.isi + '</style>' : '<script>' + x.isi + '</scr' + 'ipt>'; });
    }
    el.querySelector('iframe').srcdoc = PENGANTAR + '<style>body{font-family:system-ui,sans-serif;margin:16px;background:#fff;color:#243037}</style>' + isi;
    el.dataset.url = url;
  }

  /* ---------- Kejadian ---------- */
  function tombol(e) {
    if (!di || !e.target.closest || !e.target.closest('.term-baris')) return;
    if (e.ctrlKey && !e.altKey && /^[cC]$/.test(e.key) && kotak().selectionStart === kotak().selectionEnd) { e.preventDefault(); hentikan(); }
    else if (e.ctrlKey && /^[lL]$/.test(e.key)) { e.preventDefault(); L.textContent = ''; }
    else if (e.ctrlKey && /^[uU]$/.test(e.key)) { e.preventDefault(); kotak().value = ''; }
    else if (e.ctrlKey && /^[dD]$/.test(e.key) && !kotak().value) { e.preventDefault(); if (menunggu) menunggu(null); else jalankan('exit'); }
    else if (e.key === 'Tab' && !e.shiftKey && kotak().value) { e.preventDefault(); lengkapi(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); mundur(-1); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); mundur(1); }
  }
  function kirim(b) { if (!S) return; if (sibuk && !menunggu) { antre.push(b); return; } jalankan(b); }
  function klik(e) {
    if (!di) return;
    const t = e.target.closest('[data-term],[data-ketik],[data-tombol],[data-sisip],[data-web]');
    if (!t) {
      if (e.target.closest('.term-layar') && !String(getSelection())) fokus();
      return;
    }
    if (t.dataset.web) { e.preventDefault(); if (S) bukaWeb(t.dataset.web); return; }
    if (t.dataset.ketik !== undefined) {
      const l = kini.langkah[Number(t.dataset.ketik)];
      if (!S || (sibuk && !menunggu)) return;
      const b = l.p.split('\n');
      if (b.length > 1) { antre = b.slice(1); kirim(b[0]); } else { kotak().value = l.p; }
      if (innerWidth <= 900) $('.term').scrollIntoView({ block: 'start', behavior: A.bolehGerak() ? 'smooth' : 'auto' });
      fokus();
      return;
    }
    if (t.dataset.sisip) { const k = kotak(); k.setRangeText(t.dataset.sisip, k.selectionStart, k.selectionEnd, 'end'); k.focus(); return; }
    if (t.dataset.tombol) { const x = t.dataset.tombol; if (x === 'tab') lengkapi(); else if (x === 'henti') hentikan(); else mundur(x === 'atas' ? -1 : 1); kotak().focus(); return; }
    const apa = t.dataset.term;
    if (apa === 'bersih') { L.textContent = ''; fokus(); }
    else if (apa === 'coba') { L.textContent = ''; mulai(); }
    else if (apa === 'baru' || apa === 'ulangi') {
      if (apa === 'ulangi' && kini) { const d = A.ambil(KUNCI, {}); delete d[kini.id]; A.simpan(KUNCI, d); $('.term-kiri').innerHTML = isiPelajaran(kini); }
      if (sibuk && S) hentikan();
      L.textContent = '';
      S = null; mode = 'bash'; sambung = ''; sibuk = false; menunggu = null; antre = [];
      mulai();
    }
  }
  function tempel(e) {
    if (!di || !e.target.closest('.term-baris')) return;
    const s = (e.clipboardData || { getData: function () { return ''; } }).getData('text').replace(/\r/g, '');
    if (s.replace(/\n$/, '').indexOf('\n') === -1) return;
    e.preventDefault();
    const b = s.replace(/\n$/, '').split('\n').map(function (x) { return x.replace(/^\$ /, ''); });
    b[0] = kotak().value + b[0];
    kotak().value = '';
    antre = antre.concat(b.slice(1));
    kirim(b[0]);
  }

  return {
    /** Untuk pengujian di Node, yang tidak bisa memuat modul dari alamat blob. */
    pakai: function (m) { mesin = Promise.resolve(m); }, rakit: rakit,
    KUNCI: KUNCI, skrip: skrip, nyalakan: nyalakan, laksana: laksana, belumLengkap: belumLengkap,
    halaman: halaman,
    siap: function () {
      di = true;
      // Keluarannya dipindahkan, bukan digambar ulang, jadi terminalnya masih sama saat halaman ini dibuka lagi.
      const kosong = $('.term-keluar');
      if (L) kosong.replaceWith(L); else L = kosong;
      gambarPrompt();
      if (S) S.os.lebar = lebarHuruf();
      if (S) siapkanPelajaran().then(function () { gambarPrompt(); if (matchMedia('(hover: hover)').matches) fokus(); }); else mulai();
    },
    tinggalkan: function () {
      if (!di) return;
      if (sibuk && S) { if (S.tutupLapis) S.tutupLapis(); else hentikan(); }
      di = false;
    },
    pasang: function (alat) {
      A = alat;
      A.main.addEventListener('click', klik);
      A.main.addEventListener('keydown', tombol);
      A.main.addEventListener('paste', tempel);
      A.main.addEventListener('submit', function (e) { if (!e.target.classList.contains('term-baris')) return; e.preventDefault(); const k = kotak(), b = k.value; k.value = ''; kirim(b); });
      window.addEventListener('message', function (e) {
        const el = di && $('.term-web');
        if (!el || !e.data || !e.data.term || e.source !== el.querySelector('iframe').contentWindow) return;
        const d = e.data, isi = String(d.isi || '');
        let u = alamatPenuh(el.dataset.url, String(d.url || ''));
        if (!/^http:\/\/(localhost|127\.)/.test(u)) { A.pesan('Tautan ke luar tidak dibuka dari sini'); return; }
        if (d.cara === 'GET' && isi) u = u.split('?')[0] + '?' + isi;
        tampilWeb(el, u, d.cara === 'GET' ? {} : { cara: 'POST', kepala: { 'Content-Type': 'application/x-www-form-urlencoded' }, badan: isi });
      });
      document.addEventListener('keydown', function (e) { if (di && sibuk && !menunggu && e.ctrlKey && /^[cC]$/.test(e.key) && !String(getSelection())) { e.preventDefault(); hentikan(); } });
    }
  };
})();
if (typeof module !== 'undefined') module.exports = Terminal;
