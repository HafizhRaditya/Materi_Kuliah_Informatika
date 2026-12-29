/* ============================================================
   perintah.js — perintah Linux yang tidak dimiliki mesin shell
   di halaman Terminal: pemilik dan izin berkas, sudo, proses,
   layanan, paket, jaringan, dan bahasa pemrograman.

   Shell-nya (pipa, variabel, perulangan, grep, sed, awk) dari
   just-bash. Yang di berkas ini tiruan untuk belajar: hasilnya
   mengikuti Ubuntu, tetapi komputer dan jaringannya karangan.

   Perintah baru: tambahkan ke Perintah.daftar.
     nama: async function (a, os, ctx) -> teks, atau { o, e, k }
     lempar Perintah.gagal(pesan, kode) untuk galat.
   ============================================================ */
const Perintah = (function () {
  'use strict';
  const daftar = {};
  const RUMAH = '/home/mahasiswa';

  function gagal(pesan, kode) { const x = new Error(pesan); x.perintah = true; x.kode = kode || 1; return x; }
  function induk(p) { return p.replace(/\/[^/]*$/, '') || '/'; }
  function nama(p) { return p.replace(/^.*\//, ''); }
  function urai(cwd, p) {
    const h = [];
    (p[0] === '/' ? p : cwd + '/' + p).split('/').forEach(function (x) { if (x === '..') h.pop(); else if (x && x !== '.') h.push(x); });
    return '/' + h.join('/');
  }
  function kanan(s, n) { return String(s).padStart(n); }
  function kiri(s, n) { return String(s).padEnd(n); }
  function tidur(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function acak(n) { return Math.floor(Math.random() * n); }
  /** Pisahkan pilihan (-l, --all) dari argumen biasa. `bernilai`: pilihan yang diikuti nilai. */
  function pilah(a, bernilai) {
    const h = { _: [] };
    for (let i = 0; i < a.length; i++) {
      const x = a[i];
      if (x === '--') { h._ = h._.concat(a.slice(i + 1)); break; }
      if (/^--./.test(x)) { const p = x.slice(2).split('='); h[p[0]] = p.length > 1 ? p.slice(1).join('=') : (bernilai || []).indexOf(p[0]) !== -1 ? a[++i] : true; }
      else if (/^-./.test(x)) {
        const s = x.slice(1), b = bernilai || [];
        if (b.indexOf(s) !== -1) { h[s] = a[++i]; continue; }
        for (let j = 0; j < s.length; j++) {               // -am "pesan", -p80:80
          if (b.indexOf(s[j]) === -1) { h[s[j]] = true; continue; }
          h[s[j]] = j < s.length - 1 ? s.slice(j + 1) : a[++i];
          break;
        }
      } else h._.push(x);
    }
    return h;
  }
  const BULAN = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  const HARI = 'Sun Mon Tue Wed Thu Fri Sat'.split(' ');
  function dua(n) { return String(n).padStart(2, '0'); }
  function jam(d) { return dua(d.getHours()) + ':' + dua(d.getMinutes()); }
  function tglLog(d) { return BULAN[d.getMonth()] + ' ' + kanan(d.getDate(), 2) + ' ' + jam(d) + ':' + dua(d.getSeconds()); }
  function tglPanjang(d) { return HARI[d.getDay()] + ' ' + d.getFullYear() + '-' + dua(d.getMonth() + 1) + '-' + dua(d.getDate()) + ' ' + jam(d) + ':' + dua(d.getSeconds()) + ' WIB'; }

  /* ---------- Isi awal komputernya ---------- */
  function berkasAwal() {
    const log = [];
    const alamat = ['10.10.1.5', '10.10.1.8', '10.10.2.17', '10.10.1.5', '198.51.100.23', '10.10.2.17', '198.51.100.23'];
    const jalur = ['/', '/materi', '/login', '/materi/linux', '/admin', '/gambar/logo.png', '/login'];
    for (let i = 0; i < 40; i++) {
      const a = alamat[(i * 3 + (i >> 2)) % 7], j = jalur[(i * 5 + (i >> 1)) % 7];
      const k = j === '/admin' ? 403 : j === '/login' && a[0] === '1' && a[1] === '9' ? 401 : i % 11 === 7 ? 404 : i === 23 ? 500 : 200;
      log.push(a + ' - - [28/Dec/2026:' + dua(8 + (i >> 3)) + ':' + dua(i * 7 % 60) + ':' + dua(i * 13 % 60) + ' +0700] "' + (j === '/login' ? 'POST' : 'GET') + ' ' + j + ' HTTP/1.1" ' + k + ' ' + (200 + i * 37 % 900));
    }
    const auth = [];
    for (let i = 0; i < 14; i++) auth.push('Dec 28 02:' + dua(10 + i) + ':' + dua(i * 17 % 60) + ' latihan sshd[' + (3100 + i) + ']: ' + (i % 5 === 4 ? 'Accepted password for mahasiswa from 10.10.1.5 port ' + (50000 + i) + ' ssh2' : 'Failed password for ' + (i % 3 ? 'root' : 'invalid user admin') + ' from 198.51.100.23 port ' + (40000 + i * 7) + ' ssh2'));
    const f = {};
    f[RUMAH + '/baca-aku.txt'] = 'Selamat datang di terminal latihan.\nSemua yang ada di sini tiruan, jadi tidak ada yang bisa rusak.\nCoba: ls -l, cd tugas, cat nilai.csv\n';
    f[RUMAH + '/tugas/nilai.csv'] = 'nama,matkul,nilai\nAni,Sistem Operasi,88\nBudi,Sistem Operasi,72\nCitra,Basis Data,95\nAni,Basis Data,80\nDedi,Sistem Operasi,65\nBudi,Jaringan Komputer,77\nCitra,Sistem Operasi,91\nDedi,Basis Data,58\n';
    f[RUMAH + '/tugas/laporan.txt'] = 'Laporan Praktikum\nBab 1 Pendahuluan\nBab 2 Dasar Teori\nTODO: lengkapi tabel hasil\nBab 3 Hasil\nTODO: tambah kesimpulan\n';
    f[RUMAH + '/tugas/arsip/lama.txt'] = 'berkas semester lalu\n';
    f[RUMAH + '/skrip/sapa.sh'] = '#!/bin/bash\nnama=${1:-teman}\necho "Halo, $nama!"\n';
    f[RUMAH + '/log/akses.log'] = log.join('\n') + '\n';
    f[RUMAH + '/.bashrc'] = 'alias ll="ls -l"\nalias la="ls -la"\n';
    f['/etc/passwd'] = 'root:x:0:0:root:/root:/bin/bash\ndaemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin\nsshd:x:110:65534::/run/sshd:/usr/sbin/nologin\nmahasiswa:x:1000:1000:Mahasiswa:/home/mahasiswa:/bin/bash\n';
    f['/etc/group'] = 'root:x:0:\nsudo:x:27:mahasiswa\nwww-data:x:33:\nmahasiswa:x:1000:\n';
    f['/etc/shadow'] = 'root:*:20450:0:99999:7:::\nmahasiswa:$y$j9T$contoh$tiruan:20450:0:99999:7:::\n';
    f['/etc/hosts'] = '127.0.0.1 localhost\n127.0.1.1 latihan\n192.168.56.20 server\n';
    f['/etc/hostname'] = 'latihan\n';
    f['/etc/resolv.conf'] = 'nameserver 192.168.56.1\n';
    f['/etc/os-release'] = 'PRETTY_NAME="Ubuntu 24.04.3 LTS"\nNAME="Ubuntu"\nVERSION_ID="24.04"\nID=ubuntu\n';
    f['/etc/ssh/sshd_config'] = '# Pengaturan server SSH\nPort 22\nPermitRootLogin yes\nPasswordAuthentication yes\nMaxAuthTries 6\n';
    f['/etc/crontab'] = '# m h dom mon dow user command\n17 * * * * root cd / && run-parts --report /etc/cron.hourly\n';
    f['/var/log/auth.log'] = auth.join('\n') + '\n';
    f['/var/log/syslog'] = 'Dec 28 06:00:01 latihan systemd[1]: Started Daily apt download activities.\nDec 28 06:17:01 latihan CRON[2210]: (root) CMD (run-parts /etc/cron.hourly)\nDec 28 07:02:44 latihan kernel: usb 1-1: new high-speed USB device\nDec 28 07:10:12 latihan systemd[1]: nginx.service: Failed with result \'exit-code\'.\n';
    f['/var/www/html/index.html'] = '<!doctype html>\n<h1>Berhasil! Web server latihan sudah menyala.</h1>\n';
    f['/root/rahasia.txt'] = 'Hanya root yang boleh membaca ini.\n';
    f['/tmp/.simpan'] = '';
    f['/opt/.simpan'] = '';
    f['/srv/.simpan'] = '';
    return f;
  }

  function komputer() {
    const os = {
      user: 'root', host: 'latihan', mulai: Date.now() - 3 * 3600e3 - 12 * 60e3, pemilik: new Map(), ditolak: new Set(), fungsi: {},
      akun: {
        root: { uid: 0, gid: 0, grup: ['root'], rumah: '/root' },
        mahasiswa: { uid: 1000, gid: 1000, grup: ['mahasiswa', 'sudo'], rumah: RUMAH },
        'www-data': { uid: 33, gid: 33, grup: ['www-data'], rumah: '/var/www' }
      },
      grup: { root: 0, sudo: 27, 'www-data': 33, mahasiswa: 1000 },
      pid: 2300, kerja: [], proses: [], layanan: {}, paket: new Set(['openssh-server', 'cron', 'bash', 'git', 'php8.4-cli', 'python3', 'gcc', 'composer', 'nodejs', 'npm', 'mysql-server', 'ufw']),
      repo: {}, minta: null, tty: false, wadah: [], citra: ['ubuntu:24.04'], ufw: { aktif: false, aturan: [] }
    };
    const P = function (pid, ppid, user, cpu, mem, rss, tty, stat, cmd) { os.proses.push({ pid: pid, ppid: ppid, user: user, cpu: cpu, mem: mem, rss: rss, tty: tty, stat: stat, cmd: cmd, mulai: os.mulai }); };
    P(1, 0, 'root', 0, 0.3, 13212, '?', 'Ss', '/sbin/init');
    P(2, 0, 'root', 0, 0, 0, '?', 'S', '[kthreadd]');
    P(298, 1, 'root', 0, 0.4, 17480, '?', 'Ss', '/usr/lib/systemd/systemd-journald');
    P(541, 1, 'root', 0, 0.2, 8120, '?', 'Ss', 'sshd: /usr/sbin/sshd -D [listener]');
    P(560, 1, 'root', 0, 0.1, 2904, '?', 'Ss', '/usr/sbin/cron -f');
    P(611, 1, 'root', 0.1, 9.6, 392104, '?', 'Ssl', '/usr/sbin/mysqld');
    P(1204, 1, 'mahasiswa', 0, 0.2, 9980, '?', 'Ss', '/usr/lib/systemd/systemd --user');
    P(1233, 1204, 'mahasiswa', 0, 0.1, 5376, 'pts/0', 'Ss', '-bash');
    const L = function (n, ket, pid, jalan) { os.layanan[n] = { ket: ket, pid: pid, aktif: jalan, nyala: jalan, sejak: os.mulai }; };
    L('ssh', 'OpenBSD Secure Shell server', 541, true);
    L('cron', 'Regular background program processing daemon', 560, true);
    L('mysql', 'MySQL Community Server', 611, true);
    return os;
  }

  /* ---------- Izin dan pemilik berkas ---------- */
  /** Bungkus penyimpanan just-bash supaya mengenal pemilik dan menolak yang tidak diizinkan. */
  function berizin(dasar, os) {
    const milik = function (p) { return os.pemilik.get(p) || (p === RUMAH || p.indexOf(RUMAH + '/') === 0 ? ['mahasiswa', 'mahasiswa'] : ['root', 'root']); };
    const boleh = async function (p, bit) {
      if (os.user === 'root') return true;
      let st;
      try { st = await dasar.stat(p); } catch (x) { return true; }
      const m = milik(p);
      const geser = m[0] === os.user ? 6 : os.akun[os.user].grup.indexOf(m[1]) !== -1 ? 3 : 0;
      return ((st.mode >> geser) & bit) === bit;
    };
    const tolak = function (p) { os.ditolak.add(p); const x = new Error("EACCES: permission denied, open '" + p + "'"); x.code = 'EACCES'; return x; };
    const lewat = async function (p) {
      for (let q = induk(p); ; q = induk(q)) { if (!(await boleh(q, 1))) throw tolak(p); if (q === '/') return; }
    };
    const ada = async function (p) { try { await dasar.lstat(p); return true; } catch (x) { return false; } };
    const catat = function (p, siapa) { os.pemilik.set(p, siapa || [os.user, os.akun[os.user].grup[0]]); };
    const tulisDi = async function (p) {
      await lewat(p);
      if (await ada(p)) { if (!(await boleh(p, 2))) throw tolak(p); return false; }
      if (!(await boleh(induk(p), 2))) throw tolak(p);
      return true;
    };
    const hapusDi = async function (p) { await lewat(p); if ((await ada(p)) && !(await boleh(induk(p), 2))) throw tolak(p); };
    const salinPemilik = function (dari, ke, pindah) {
      Array.from(os.pemilik.keys()).forEach(function (k) {
        if (k !== dari && k.indexOf(dari + '/') !== 0) return;
        catat(ke + k.slice(dari.length), pindah ? os.pemilik.get(k) : undefined);
        if (pindah) os.pemilik.delete(k);
      });
    };
    const baca = function (n) { return async function (p) { await lewat(p); if (!(await boleh(p, 4))) throw tolak(p); return dasar[n].apply(dasar, arguments); }; };
    const tulis = function (n) { return async function (p) { const baru = await tulisDi(p); const h = await dasar[n].apply(dasar, arguments); if (baru) catat(p); return h; }; };
    const ganti = {
      milik: milik, boleh: boleh, catat: catat, dasar: dasar,
      readFile: baca('readFile'), readFileBuffer: baca('readFileBuffer'), readFileBytes: baca('readFileBytes'), readdir: baca('readdir'), readdirWithFileTypes: baca('readdirWithFileTypes'),
      writeFile: tulis('writeFile'), appendFile: tulis('appendFile'),
      stat: async function (p) { await lewat(p); return dasar.stat(p); },
      lstat: async function (p) { await lewat(p); return dasar.lstat(p); },
      exists: async function (p) { try { await lewat(p); } catch (x) { return false; } return dasar.exists(p); },
      mkdir: async function (p) {
        let q = p; const baru = [];
        while (q !== '/' && !(await ada(q))) { baru.push(q); q = induk(q); }
        if (baru.length) { await lewat(baru[baru.length - 1]); if (!(await boleh(q, 2))) throw tolak(p); }
        const h = await dasar.mkdir.apply(dasar, arguments);
        baru.forEach(function (x) { catat(x); });
        return h;
      },
      rm: async function (p) { await hapusDi(p); return dasar.rm.apply(dasar, arguments); },
      mv: async function (a, b) { await hapusDi(a); await tulisDi(b); const m = milik(a); const h = await dasar.mv(a, b); salinPemilik(a, b, true); catat(b, m); return h; },
      cp: async function (a, b) { await lewat(a); if (!(await boleh(a, 4))) throw tolak(a); await tulisDi(b); const h = await dasar.cp.apply(dasar, arguments); salinPemilik(a, b, false); catat(b); return h; },
      chmod: async function (p) {
        await lewat(p);
        if (os.user !== 'root' && milik(p)[0] !== os.user) { os.ditolak.add('!' + p); throw new Error("EPERM: operation not permitted, chmod '" + p + "'"); }
        return dasar.chmod.apply(dasar, arguments);
      },
      symlink: async function (t, p) { await tulisDi(p); const h = await dasar.symlink(t, p); catat(p); return h; },
      link: async function (t, p) { await tulisDi(p); const m = milik(t); const h = await dasar.link(t, p); catat(p, m); return h; }
    };
    return new Proxy(dasar, {
      get: function (o, n) { if (n in ganti && (n in o || /^(milik|boleh|catat|dasar)$/.test(n))) return ganti[n]; const v = o[n]; return typeof v === 'function' ? v.bind(o) : v; }
    });
  }

  function rwx(mode, jenis) {
    let s = jenis;
    for (let g = 6; g >= 0; g -= 3) s += (mode >> g & 4 ? 'r' : '-') + (mode >> g & 2 ? 'w' : '-') + (mode >> g & 1 ? 'x' : '-');
    if (mode & 0o1000) s = s.slice(0, 9) + (mode & 1 ? 't' : 'T');
    if (mode & 0o4000) s = s.slice(0, 3) + (mode & 0o100 ? 's' : 'S') + s.slice(4);
    if (mode & 0o2000) s = s.slice(0, 6) + (mode & 0o10 ? 's' : 'S') + s.slice(7);
    return s;
  }
  function besar(n) { if (n < 1024) return String(n); let i = -1; do { n /= 1024; i++; } while (n >= 1024 && i < 3); return (n < 10 ? n.toFixed(1) : Math.round(n)) + 'KMGT'[i]; }
  function warnai(os, x) {
    if (!os.tty) return x.nama;
    const w = x.jenis === 'd' ? '1;34' : x.jenis === 'l' ? '1;36' : x.mode & 0o111 ? '1;32' : '';
    return w ? '\x1b[' + w + 'm' + x.nama + '\x1b[0m' : x.nama;
  }
  function kolomkan(os, isi) {
    if (!isi.length) return '';
    if (!os.tty) return isi.map(function (x) { return x.nama; }).join('\n') + '\n';
    const n = isi.length, lebar = os.lebar || 80;
    for (let b = 1; b <= n; b++) {
      const kol = [];
      for (let i = 0; i < n; i += b) kol.push(isi.slice(i, i + b));
      const l = kol.map(function (k) { return Math.max.apply(null, k.map(function (x) { return x.nama.length; })) + 2; });
      if (b < n && l.reduce(function (p, q) { return p + q; }, 0) - 2 > lebar) continue;
      let s = '';
      for (let r = 0; r < b; r++) s += kol.map(function (k, j) { return k[r] ? warnai(os, k[r]) + ' '.repeat(j < kol.length - 1 && kol[j + 1][r] ? l[j] - k[r].nama.length : 0) : ''; }).join('') + '\n';
      return s;
    }
    return '';
  }

  daftar.ls = async function (a, os, ctx) {
    const o = pilah(a), fs = ctx.fs, sasaran = o._.length ? o._ : ['.'];
    const satu = async function (p, n) {
      const st = await fs.lstat(p);
      const x = { nama: n, jenis: st.isSymbolicLink ? 'l' : st.isDirectory ? 'd' : '-', mode: st.isSymbolicLink ? 0o777 : st.mode, besar: st.isDirectory ? 4096 : st.size, waktu: new Date(st.mtime), milik: fs.milik(p) };
      if (x.jenis === 'l') x.tujuan = await fs.readlink(p);
      return x;
    };
    const tampil = function (isi) {
      if (o.S) isi.sort(function (x, y) { return y.besar - x.besar; });
      else if (o.t) isi.sort(function (x, y) { return y.waktu - x.waktu; });
      if (o.r) isi.reverse();
      if (!o.l) return o[1] ? isi.map(function (x) { return warnai(os, x) + '\n'; }).join('') : kolomkan(os, isi);
      const uk = isi.map(function (x) { return o.h ? besar(x.besar) : String(x.besar); });
      const l = function (f) { return Math.max.apply(null, [0].concat(isi.map(f))); };
      const lu = l(function (x) { return x.milik[0].length; }), lg = l(function (x) { return x.milik[1].length; }), lb = Math.max.apply(null, [0].concat(uk.map(function (x) { return x.length; })));
      return isi.map(function (x, i) {
        const d = x.waktu, tua = Date.now() - d > 183 * 864e5;
        return rwx(x.mode, x.jenis) + ' ' + (x.jenis === 'd' ? 2 : 1) + ' ' + kiri(x.milik[0], lu) + ' ' + kiri(x.milik[1], lg) + ' ' + kanan(uk[i], lb) + ' ' +
          BULAN[d.getMonth()] + ' ' + kanan(d.getDate(), 2) + ' ' + (tua ? ' ' + d.getFullYear() : jam(d)) + ' ' + warnai(os, x) + (x.tujuan ? ' -> ' + x.tujuan : '') + '\n';
      }).join('');
    };
    const biasa = [], folder = [];
    let e = '', h = '';
    for (const s of sasaran) {
      const p = urai(ctx.cwd, s);
      try { const x = await satu(p, s); if (x.jenis === 'd' && !o.d) folder.push([p, s]); else if (x.jenis === 'l' && !o.l && !o.d && (await fs.stat(p)).isDirectory) folder.push([p, s]); else biasa.push(x); } catch (x) { e += "ls: cannot access '" + s + "': " + (os.ditolak.has(p) ? 'Permission denied' : 'No such file or directory') + '\n'; }
    }
    if (biasa.length) h += tampil(biasa);
    while (folder.length) {
      const f = folder.shift();
      let isi;
      try { isi = await fs.readdir(f[0]); } catch (x) { e += "ls: cannot open directory '" + f[1] + "': Permission denied\n"; continue; }
      isi = isi.filter(function (n) { return n !== '.simpan' && (o.a || o.A || n[0] !== '.'); }).sort();
      const rinci = [];
      if (o.a) { rinci.push(await satu(f[0], '.')); rinci.push(await satu(induk(f[0]), '..')); }
      for (const n of isi) rinci.push(await satu(f[0] === '/' ? '/' + n : f[0] + '/' + n, n));
      if (sasaran.length > 1 || o.R) h += (h ? '\n' : '') + f[1] + ':\n';
      if (o.l) h += 'total ' + rinci.reduce(function (n, x) { return n + Math.max(4, Math.ceil(x.besar / 4096) * 4); }, 0) + '\n';
      h += tampil(rinci);
      if (o.R) folder.unshift.apply(folder, rinci.filter(function (x) { return x.jenis === 'd' && !/^\.\.?$/.test(x.nama); }).map(function (x) { return [f[0] + '/' + x.nama, f[1] + '/' + x.nama]; }));
    }
    return { o: h, e: e, k: e ? 2 : 0 };
  };
  daftar.dir = daftar.ls;

  daftar.stat = async function (a, os, ctx) {
    const o = pilah(a, ['c', 'format']);
    if (!o._.length) throw gagal('stat: missing operand');
    let h = '';
    for (const s of o._) {
      const p = urai(ctx.cwd, s);
      let st;
      try { st = await ctx.fs.lstat(p); } catch (x) { throw gagal("stat: cannot statx '" + s + "': No such file or directory"); }
      const m = ctx.fs.milik(p), ok = (st.mode & 0o7777).toString(8), r = rwx(st.mode, st.isSymbolicLink ? 'l' : st.isDirectory ? 'd' : '-');
      const u = function (n) { return os.akun[n] ? os.akun[n].uid : 0; }, g = function (n) { return os.grup[n] || 0; }, w = new Date(st.mtime);
      const waktu = w.getFullYear() + '-' + dua(w.getMonth() + 1) + '-' + dua(w.getDate()) + ' ' + jam(w) + ':' + dua(w.getSeconds()) + '.000000000 +0700';
      const f = o.c || o.format;
      if (f) { h += f.replace(/%([aAUGsnFy%])/g, function (_, c) { return { a: ok, A: r, U: m[0], G: m[1], s: st.isDirectory ? 4096 : st.size, n: s, F: st.isDirectory ? 'directory' : 'regular file', y: waktu, '%': '%' }[c]; }) + '\n'; continue; }
      h += '  File: ' + s + '\n  Size: ' + kiri(st.isDirectory ? 4096 : st.size, 10) + '\tBlocks: ' + kiri(8, 10) + ' IO Block: 4096   ' + (st.isDirectory ? 'directory' : 'regular file') +
        '\nAccess: (0' + ok + '/' + r + ')  Uid: (' + kanan(u(m[0]), 5) + '/' + kanan(m[0], 8) + ')   Gid: (' + kanan(g(m[1]), 5) + '/' + kanan(m[1], 8) + ')\nModify: ' + waktu + '\n';
    }
    return h;
  };

  async function telusuri(fs, p, f) {
    await f(p);
    const st = await fs.lstat(p);
    if (st.isDirectory) for (const n of await fs.readdir(p)) await telusuri(fs, p === '/' ? '/' + n : p + '/' + n, f);
  }
  daftar.chmod = async function (a, os, ctx) {
    const rek = a[0] === '-R' || a[0] === '--recursive';
    if (rek) a = a.slice(1);
    const pola = a[0];
    if (a.length < 2) throw gagal('chmod: missing operand' + (pola ? " after '" + pola + "'" : ''));
    if (!/^[0-7]{3,4}$/.test(pola) && !/^([ugoa]*[-+=][rwxXst]*)(,[ugoa]*[-+=][rwxXst]*)*$/.test(pola)) throw gagal("chmod: invalid mode: '" + pola + "'");
    const hitung = function (m, folder) {
      if (/^[0-7]+$/.test(pola)) return parseInt(pola, 8);
      pola.split(',').forEach(function (b) {
        const x = /^([ugoa]*)([-+=])([rwxXst]*)$/.exec(b);
        const siapa = x[1] && x[1].indexOf('a') === -1 ? x[1] : 'ugo';
        siapa.split('').forEach(function (s) {
          const g = { u: 6, g: 3, o: 0 }[s];
          let bit = 0;
          x[3].split('').forEach(function (c) { bit |= { r: 4, w: 2, x: 1, X: folder || m & 0o111 ? 1 : 0, s: 0, t: 0 }[c]; });
          if (x[2] === '=') m &= ~(7 << g);
          m = x[2] === '-' ? m & ~(bit << g) : m | bit << g;
          if (x[3].indexOf('s') !== -1 && s !== 'o') m = x[2] === '-' ? m & ~(s === 'u' ? 0o4000 : 0o2000) : m | (s === 'u' ? 0o4000 : 0o2000);
        });
        if (x[3].indexOf('t') !== -1) m = x[2] === '-' ? m & ~0o1000 : m | 0o1000;
      });
      return m;
    };
    let e = '';
    for (const s of a.slice(1)) {
      const p = urai(ctx.cwd, s);
      const satu = async function (q) {
        const st = await ctx.fs.stat(q);
        try { await ctx.fs.chmod(q, hitung(st.mode & 0o7777, st.isDirectory)); } catch (x) { e += "chmod: changing permissions of '" + s + "': Operation not permitted\n"; }
      };
      try { if (rek) await telusuri(ctx.fs, p, satu); else await satu(p); } catch (x) { e += "chmod: cannot access '" + s + "': " + (os.ditolak.has(p) ? 'Permission denied' : 'No such file or directory') + '\n'; }
    }
    return { o: '', e: e, k: e ? 1 : 0 };
  };
  daftar.chown = async function (a, os, ctx, apa) {
    apa = apa || 'chown';
    const rek = a[0] === '-R';
    if (rek) a = a.slice(1);
    if (a.length < 2) throw gagal(apa + ': missing operand');
    let u = apa === 'chgrp' ? '' : a[0].split(/[:.]/)[0], g = apa === 'chgrp' ? a[0] : a[0].split(/[:.]/)[1];
    if (u && !os.akun[u]) throw gagal("chown: invalid user: '" + a[0] + "'");
    if (g && !(g in os.grup)) throw gagal(apa + ": invalid group: '" + a[0] + "'");
    if (g === '') g = os.akun[u].grup[0];
    let e = '';
    for (const s of a.slice(1)) {
      const p = urai(ctx.cwd, s);
      const satu = async function (q) {
        const m = ctx.fs.milik(q);
        if (os.user !== 'root' && (u && u !== m[0] || m[0] !== os.user || (g && os.akun[os.user].grup.indexOf(g) === -1))) { e += apa + ": changing " + (apa === 'chgrp' ? 'group' : 'ownership') + " of '" + s + "': Operation not permitted\n"; return; }
        ctx.fs.catat(q, [u || m[0], g || m[1]]);
      };
      try { await ctx.fs.lstat(p); if (rek) await telusuri(ctx.fs, p, satu); else await satu(p); } catch (x) { e += apa + ": cannot access '" + s + "': No such file or directory\n"; }
    }
    return { o: '', e: e, k: e ? 1 : 0 };
  };
  daftar.chgrp = function (a, os, ctx) { return daftar.chown(a, os, ctx, 'chgrp'); };
  daftar.umask = async function (a) { return a.length ? '' : '0022\n'; };

  /* ---------- Pengguna ---------- */
  function kutip(s) { return /^[\w@%+=:,./-]+$/.test(s) ? s : "'" + s.replace(/'/g, "'\\''") + "'"; }
  daftar.whoami = async function (a, os) { return os.user + '\n'; };
  daftar.id = async function (a, os) {
    const n = a.filter(function (x) { return x[0] !== '-'; })[0] || os.user, k = os.akun[n];
    if (!k) throw gagal("id: '" + n + "': no such user");
    if (a[0] === '-u') return k.uid + '\n';
    if (a[0] === '-un') return n + '\n';
    return 'uid=' + k.uid + '(' + n + ') gid=' + k.gid + '(' + k.grup[0] + ') groups=' + k.grup.map(function (g) { return os.grup[g] + '(' + g + ')'; }).join(',') + '\n';
  };
  daftar.groups = async function (a, os) { const n = a[0] || os.user; if (!os.akun[n]) throw gagal("groups: '" + n + "': no such user"); return (a[0] ? n + ' : ' : '') + os.akun[n].grup.join(' ') + '\n'; };
  daftar.who = async function (a, os) { return 'mahasiswa pts/0        ' + new Date(os.mulai).toISOString().slice(0, 10) + ' ' + jam(new Date(os.mulai)) + ' (10.10.1.5)\n'; };
  daftar.w = async function (a, os) { return (await daftar.uptime([], os)) + 'USER     TTY      FROM             LOGIN@   IDLE   JCPU   PCPU WHAT\nmahasisw pts/0    10.10.1.5        ' + jam(new Date(os.mulai)) + '    0.00s  0.04s  0.00s w\n'; };
  daftar.sudo = async function (a, os, ctx) {
    if (os.user !== 'root' && os.akun[os.user].grup.indexOf('sudo') === -1) throw gagal(os.user + ' is not in the sudoers file.');
    let sebagai = 'root';
    if (a[0] === '-u') { sebagai = a[1]; a = a.slice(2); }
    if (!os.akun[sebagai]) throw gagal('sudo: unknown user ' + sebagai);
    if (!a.length) return { o: '', e: 'usage: sudo [-u user] command\n', k: 1 };
    if (a[0] === '-i' || a[0] === '-s' || (a[0] === 'su' && a.length < 3)) { os.minta = { user: sebagai, pulang: a[0] === '-i' }; return ''; }
    if (a[0] === '-l') return 'User ' + os.user + ' may run the following commands on latihan:\n    (ALL : ALL) ALL\n';
    const lama = os.user;
    os.user = sebagai;
    try { const r = await ctx.exec(a.map(kutip).join(' '), { cwd: ctx.cwd, stdin: ctx.stdin }); return { o: r.stdout, e: r.stderr, k: r.exitCode }; } finally { os.user = lama; }
  };
  daftar.su = async function (a, os) {
    const n = a.filter(function (x) { return x[0] !== '-'; })[0] || 'root';
    if (!os.akun[n]) throw gagal('su: user ' + n + ' does not exist or the user entry does not contain all the required fields');
    if (os.user !== 'root') throw gagal('su: Authentication failure\nKata sandinya tidak ada di sini. Pakai: sudo su ' + (n === 'root' ? '' : n), 1);
    os.minta = { user: n, pulang: a.indexOf('-') !== -1 || a.indexOf('-l') !== -1 };
    return '';
  };
  function perluRoot(os, pesan) { if (os.user !== 'root') throw gagal(pesan); }
  async function tambahBaris(ctx, p, baris) { await ctx.fs.dasar.appendFile(p, baris + '\n'); }
  daftar.useradd = async function (a, os, ctx, dari) {
    const o = pilah(a, ['s', 'G', 'g', 'd', 'c']), n = o._[0];
    if (!n) throw gagal('useradd: missing username');
    perluRoot(os, dari === 'adduser' ? 'fatal: Only root may add a user or group to the system.' : 'useradd: Permission denied.\nuseradd: cannot lock /etc/passwd; try again later.');
    if (os.akun[n]) throw gagal((dari || 'useradd') + ": user '" + n + "' already exists", 9);
    const uid = Math.max.apply(null, [1000].concat(Object.keys(os.akun).map(function (x) { return os.akun[x].uid; }))) + 1;
    os.akun[n] = { uid: uid, gid: uid, grup: [n].concat(o.G ? o.G.split(',') : []), rumah: '/home/' + n };
    os.grup[n] = uid;
    await tambahBaris(ctx, '/etc/passwd', n + ':x:' + uid + ':' + uid + '::/home/' + n + ':' + (o.s || (dari ? '/bin/bash' : '/bin/sh')));
    await tambahBaris(ctx, '/etc/group', n + ':x:' + uid + ':');
    if (o.m || dari) { await ctx.fs.dasar.mkdir('/home/' + n, { recursive: true }); ctx.fs.catat('/home/' + n, [n, n]); await ctx.fs.dasar.chmod('/home/' + n, 0o750); }
    return dari ? "info: Adding user `" + n + "' ...\ninfo: Selecting UID/GID from range 1000 to 59999 ...\ninfo: Creating home directory `/home/" + n + "' ...\n" : '';
  };
  daftar.adduser = async function (a, os, ctx) {
    if (a.length === 2 && os.akun[a[0]]) return daftar.usermod(['-aG', a[1], a[0]], os, ctx);
    return daftar.useradd(a, os, ctx, 'adduser');
  };
  daftar.groupadd = async function (a, os, ctx) {
    const n = a[a.length - 1];
    perluRoot(os, 'groupadd: Permission denied.\ngroupadd: cannot lock /etc/group; try again later.');
    if (n in os.grup) throw gagal("groupadd: group '" + n + "' already exists", 9);
    os.grup[n] = Math.max.apply(null, [1000].concat(Object.keys(os.grup).map(function (x) { return os.grup[x]; }))) + 1;
    await tambahBaris(ctx, '/etc/group', n + ':x:' + os.grup[n] + ':');
    return '';
  };
  daftar.usermod = async function (a, os, ctx) {
    const n = a[a.length - 1], g = /G/.test(a[0]) ? a[1] : '';
    perluRoot(os, 'usermod: Permission denied.\nusermod: cannot lock /etc/passwd; try again later.');
    if (!os.akun[n]) throw gagal("usermod: user '" + n + "' does not exist", 6);
    if (!g) return '';
    const baru = g.split(',');
    baru.forEach(function (x) { if (!(x in os.grup)) throw gagal("usermod: group '" + x + "' does not exist", 6); });
    os.akun[n].grup = (/a/.test(a[0]) ? os.akun[n].grup : [os.akun[n].grup[0]]).concat(baru).filter(function (x, i, d) { return d.indexOf(x) === i; });
    const isi = Object.keys(os.grup).map(function (x) { return x + ':x:' + os.grup[x] + ':' + Object.keys(os.akun).filter(function (u) { return os.akun[u].grup.indexOf(x) > 0; }).join(','); });
    await ctx.fs.dasar.writeFile('/etc/group', isi.join('\n') + '\n');
    return '';
  };
  daftar.userdel = async function (a, os, ctx) {
    const n = a[a.length - 1];
    perluRoot(os, 'userdel: Permission denied.');
    if (!os.akun[n]) throw gagal("userdel: user '" + n + "' does not exist", 6);
    delete os.akun[n]; delete os.grup[n];
    const s = await ctx.fs.dasar.readFile('/etc/passwd');
    await ctx.fs.dasar.writeFile('/etc/passwd', s.split('\n').filter(function (b) { return b.indexOf(n + ':') !== 0; }).join('\n'));
    if (a[0] === '-r') await ctx.fs.dasar.rm('/home/' + n, { recursive: true, force: true });
    return '';
  };
  daftar.passwd = async function (a, os) { return 'Terminal ini tidak meminta kata sandi, jadi tidak ada yang perlu diganti.\nDi komputer sungguhan: passwd ' + (a[0] || os.user) + '\n'; };

  /* ---------- Proses ---------- */
  function waktuProses(p) { return p.cpu > 50 ? '0:' + dua(Math.min(59, Math.round((Date.now() - p.mulai) / 1000))) : '0:00'; }
  daftar.ps = async function (a, os) {
    const s = a.join(' ').replace(/^-/, ''), L = os.proses.concat([{ pid: ++os.pid, ppid: 1233, user: os.user, cpu: 0, mem: 0.1, rss: 4480, tty: 'pts/0', stat: 'R+', cmd: 'ps' + (a.length ? ' ' + a.join(' ') : ''), mulai: Date.now() }]);
    const pil = pilah(a, ['u', 'p', 'o', 'C']);
    let pakai = L;
    if (typeof pil.p === 'string') pakai = L.filter(function (p) { return pil.p.split(',').indexOf(String(p.pid)) !== -1; });
    else if (typeof pil.C === 'string') pakai = L.filter(function (p) { return p.cmd.indexOf(pil.C) !== -1; });
    else if (a[0] === '-u') pakai = L.filter(function (p) { return p.user === a[1]; });
    else if (!/^(aux|axu|ef|e|A|ax|au)/.test(s)) pakai = L.filter(function (p) { return p.tty === 'pts/0'; });
    if (typeof pil.o === 'string' || /-e?o\b/.test(a.join(' '))) {
      const k = (typeof pil.o === 'string' ? pil.o : a[a.findIndex(function (x) { return /o$/.test(x); }) + 1]).split(',');
      const isi = function (p, n) { return String({ pid: p.pid, ppid: p.ppid, user: p.user, '%cpu': p.cpu.toFixed(1), pcpu: p.cpu.toFixed(1), '%mem': p.mem.toFixed(1), stat: p.stat, state: p.stat[0], ni: p.nice || 0, cmd: p.cmd, comm: nama(p.cmd.split(' ')[0]).replace(/^-|:$/g, '') }[n]); };
      const judul = k.map(function (n) { return n === 'comm' ? 'COMMAND' : n.toUpperCase(); });
      return [judul].concat(pakai.map(function (p) { return k.map(function (n) { return isi(p, n); }); })).map(function (r) { return r.map(function (x, i) { return i === r.length - 1 ? x : kanan(x, 8); }).join(' '); }).join('\n') + '\n';
    }
    if (/^(aux|axu|au)/.test(s)) {
      const h = ['USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND'];
      let b = pakai;
      if (/sort=-%?cpu/.test(s)) b = pakai.slice().sort(function (x, y) { return y.cpu - x.cpu; });
      if (/sort=-%?mem/.test(s)) b = pakai.slice().sort(function (x, y) { return y.mem - x.mem; });
      b.forEach(function (p) { h.push(kiri(p.user.length > 8 ? p.user.slice(0, 7) + '+' : p.user, 8) + kanan(p.pid, 8) + kanan(p.cpu.toFixed(1), 5) + kanan(p.mem.toFixed(1), 5) + ' ' + kanan(p.rss * 4 + 1200, 6) + ' ' + kanan(p.rss, 5) + ' ' + kiri(p.tty, 8) + ' ' + kiri(p.stat, 4) + ' ' + jam(new Date(p.mulai)) + kanan(waktuProses(p), 7) + ' ' + p.cmd); });
      return h.join('\n') + '\n';
    }
    if (/^(ef|e|A|f)/.test(s)) return ['UID          PID    PPID  C STIME TTY          TIME CMD'].concat(pakai.map(function (p) { return kiri(p.user.length > 8 ? p.user.slice(0, 7) + '+' : p.user, 8) + kanan(p.pid, 8) + kanan(p.ppid, 8) + kanan(Math.round(p.cpu), 3) + ' ' + jam(new Date(p.mulai)) + ' ' + kiri(p.tty, 8) + ' 00:0' + waktuProses(p) + ' ' + p.cmd; })).join('\n') + '\n';
    return ['    PID TTY          TIME CMD'].concat(pakai.map(function (p) { return kanan(p.pid, 7) + ' ' + kiri(p.tty, 8) + ' 00:0' + waktuProses(p) + ' ' + nama(p.cmd.split(' ')[0]).replace(/^-/, ''); })).join('\n') + '\n';
  };
  const SINYAL = { 1: 'HUP', 2: 'INT', 3: 'QUIT', 9: 'KILL', 15: 'TERM', 18: 'CONT', 19: 'STOP' };
  function akhiri(os, p, s) {
    if (s === 'STOP') { p.stat = 'T'; p.cpuLama = p.cpu; p.cpu = 0; return; }
    if (s === 'CONT') { p.stat = 'R'; p.cpu = p.cpuLama || p.cpu; return; }
    if (p.kebal && s !== 'KILL') return;                // contoh program yang menangkap SIGTERM
    os.proses.splice(os.proses.indexOf(p), 1);
    const k = os.kerja.find(function (x) { return x.pid === p.pid; });
    if (k) k.selesai = s === 'KILL' ? 'Killed' : 'Terminated';
    Object.keys(os.layanan).forEach(function (n) { if (os.layanan[n].pid === p.pid) os.layanan[n].aktif = false; });
  }
  daftar.kill = async function (a, os) {
    if (a[0] === '-l') return Object.keys(SINYAL).map(function (n) { return kanan(n, 2) + ') SIG' + SINYAL[n]; }).join('\n') + '\n';
    let s = 'TERM';
    if (a[0] === '-s') { s = a[1].replace(/^SIG/, ''); a = a.slice(2); } else if (/^-./.test(a[0] || '')) { s = a[0].slice(1).replace(/^SIG/, ''); s = SINYAL[s] || s; a = a.slice(1); }
    if (!a.length) throw gagal('kill: usage: kill [-s sigspec | -n signum | -sigspec] pid | jobspec ... or kill -l [sigspec]', 2);
    let e = '';
    a.forEach(function (x) {
      const k = /^%(\d+)$/.exec(x), pid = k ? (os.kerja.find(function (j) { return j.n === Number(k[1]); }) || {}).pid : Number(x);
      const p = os.proses.find(function (q) { return q.pid === pid; });
      if (!p) e += 'bash: kill: ' + (k ? x + ': no such job' : '(' + x + ') - No such process') + '\n';
      else if (os.user !== 'root' && p.user !== os.user) e += 'bash: kill: (' + x + ') - Operation not permitted\n';
      else if (pid === 1233) e += 'Itu shell yang sedang kamu pakai, jadi dibiarkan.\n';
      else akhiri(os, p, s);
    });
    return { o: '', e: e, k: e ? 1 : 0 };
  };
  function cariProses(os, n) { return os.proses.filter(function (p) { return p.cmd.indexOf(n) !== -1 && p.pid !== 1233; }); }
  daftar.pgrep = async function (a, os) { const o = pilah(a, ['u']), h = cariProses(os, o._[0] || ''); return { o: h.map(function (p) { return p.pid + (o.l || o.a ? ' ' + (o.a ? p.cmd : nama(p.cmd.split(' ')[0])) : '') + '\n'; }).join(''), e: '', k: h.length ? 0 : 1 }; };
  daftar.pkill = async function (a, os, ctx, dari) {
    const s = /^-\d|^-[A-Z]/.test(a[0] || '') ? SINYAL[a[0].slice(1)] || a[0].slice(1).replace(/^SIG/, '') : 'TERM', n = a[a.length - 1];
    const h = cariProses(os, n).filter(function (p) { return os.user === 'root' || p.user === os.user; });
    if (!h.length) { if (dari) throw gagal(n + ': no process found'); return { o: '', e: '', k: 1 }; }
    h.forEach(function (p) { akhiri(os, p, s); });
    return '';
  };
  daftar.killall = function (a, os, ctx) { return daftar.pkill(a, os, ctx, 'killall'); };
  daftar.jobs = async function (a, os) {
    return os.kerja.map(function (k, i) { return '[' + k.n + ']' + (i === os.kerja.length - 1 ? '+' : i === os.kerja.length - 2 ? '-' : ' ') + (a[0] === '-l' ? ' ' + k.pid : '') + '  ' + kiri(k.selesai || ((os.proses.find(function (p) { return p.pid === k.pid; }) || {}).stat === 'T' ? 'Stopped' : 'Running'), 24) + k.cmd + (k.selesai ? '' : ' &') + '\n'; }).join('');
  };
  daftar.fg = async function (a, os) {
    const k = a[0] ? os.kerja.find(function (x) { return '%' + x.n === a[0] || String(x.n) === a[0]; }) : os.kerja[os.kerja.length - 1];
    if (!k) throw gagal('bash: fg: ' + (a[0] || 'current') + ': no such job');
    const p = os.proses.find(function (x) { return x.pid === k.pid; });
    if (p) akhiri(os, p, 'KILL');
    os.kerja.splice(os.kerja.indexOf(k), 1);
    return k.cmd + '\n^C   (di sini langsung dihentikan, supaya terminalnya bisa dipakai lagi)\n';
  };
  daftar.bg = async function (a, os) { const k = os.kerja[os.kerja.length - 1]; if (!k) throw gagal('bash: bg: current: no such job'); const p = os.proses.find(function (x) { return x.pid === k.pid; }); if (p) akhiri(os, p, 'CONT'); return '[' + k.n + ']+ ' + k.cmd + ' &\n'; };
  daftar.nohup = function (a, os, ctx) { return ctx.exec(a.map(kutip).join(' '), { cwd: ctx.cwd }).then(function (r) { return { o: r.stdout, e: "nohup: ignoring input\n" + r.stderr, k: r.exitCode }; }); };
  daftar.nice = function (a, os, ctx) { const x = a[0] === '-n' ? a.slice(2) : a; return x.length ? ctx.exec(x.map(kutip).join(' '), { cwd: ctx.cwd }).then(function (r) { return { o: r.stdout, e: r.stderr, k: r.exitCode }; }) : Promise.resolve('0\n'); };
  daftar.renice = async function (a, os) {
    const o = pilah(a, ['n', 'p']), n = Number(o.n !== undefined ? o.n : o._[0]), pid = Number(o.p || o._[o._.length - 1]), p = os.proses.find(function (x) { return x.pid === pid; });
    if (!p) throw gagal('renice: failed to get priority for ' + pid + ' (process ID): No such process');
    if (os.user !== 'root' && (n < (p.nice || 0) || p.user !== os.user)) throw gagal('renice: failed to set priority for ' + pid + ' (process ID): Permission denied');
    const lama = p.nice || 0;
    p.nice = n;
    return pid + ' (process ID) old priority ' + lama + ', new priority ' + n + '\n';
  };
  daftar.top = async function (a, os) {
    const b = os.proses.slice().sort(function (x, y) { return y.cpu - x.cpu || y.mem - x.mem; }), c = Math.min(100, b.reduce(function (n, p) { return n + p.cpu; }, 0) / 2);
    return 'top - ' + (await daftar.uptime([], os)).trim() + '\nTasks: ' + b.length + ' total,   1 running, ' + (b.length - 1) + ' sleeping,   0 stopped,   0 zombie\n%Cpu(s): ' + c.toFixed(1) + ' us,  0.3 sy,  0.0 ni, ' + (99.7 - c).toFixed(1) + ' id\nMiB Mem :   3919.6 total,   1480.2 free,    902.7 used,   1536.7 buff/cache\n\n    PID USER      PR  NI    RES S  %CPU  %MEM     TIME+ COMMAND\n' +
      b.slice(0, 12).map(function (p) { return kanan(p.pid, 7) + ' ' + kiri(p.user.length > 8 ? p.user.slice(0, 7) + '+' : p.user, 8) + kanan(20 + (p.nice || 0), 4) + kanan(p.nice || 0, 4) + kanan(p.rss, 7) + ' ' + p.stat[0] + kanan(p.cpu.toFixed(1), 6) + kanan(p.mem.toFixed(1), 6) + kanan(waktuProses(p) + '.00', 10) + ' ' + nama(p.cmd.split(' ')[0]).replace(/^-/, ''); }).join('\n') + '\n\n(potret sekali; di Linux sungguhan top terus diperbarui sampai kamu menekan q)\n';
  };
  daftar.htop = daftar.top;
  /** Dipanggil terminal untuk perintah yang diakhiri &. */
  function dibelakang(os, cmd) {
    const pid = ++os.pid, sibuk = /^(yes|while|stress)\b/.test(cmd) || /while true/.test(cmd), n = os.kerja.length ? Math.max.apply(null, os.kerja.map(function (k) { return k.n; })) + 1 : 1;
    os.proses.push({ pid: pid, ppid: 1233, user: os.user, cpu: sibuk ? 98.7 : 0, mem: 0.1, rss: 3200, tty: 'pts/0', stat: sibuk ? 'R' : 'S', cmd: cmd.replace(/\s*>.*$/, ''), mulai: Date.now(), kebal: /trap /.test(cmd) });
    const k = { n: n, pid: pid, cmd: cmd };
    os.kerja.push(k);
    const t = /^sleep\s+([\d.]+)/.exec(cmd);
    if (t) setTimeout(function () { const i = os.proses.findIndex(function (p) { return p.pid === pid; }); if (i !== -1) { os.proses.splice(i, 1); k.selesai = 'Done'; } }, Number(t[1]) * 1000);
    return '[' + n + '] ' + pid + '\n';
  }
  function kabarKerja(os) {
    const h = os.kerja.filter(function (k) { return k.selesai; });
    os.kerja = os.kerja.filter(function (k) { return !k.selesai; });
    return h.map(function (k) { return '[' + k.n + ']+  ' + kiri(k.selesai, 24) + k.cmd + '\n'; }).join('');
  }

  /* ---------- Keadaan komputer ---------- */
  daftar.hostname = async function (a) { return a[0] === '-I' ? '192.168.56.10 \n' : 'latihan\n'; };
  daftar.uname = async function (a) { const s = a.join(''); return s.indexOf('a') !== -1 ? 'Linux latihan 6.8.0-49-generic #49-Ubuntu SMP PREEMPT_DYNAMIC x86_64 x86_64 x86_64 GNU/Linux\n' : s.indexOf('r') !== -1 ? '6.8.0-49-generic\n' : s.indexOf('m') !== -1 ? 'x86_64\n' : s.indexOf('n') !== -1 ? 'latihan\n' : 'Linux\n'; };
  daftar.arch = async function () { return 'x86_64\n'; };
  daftar.uptime = async function (a, os) { const m = Math.floor((Date.now() - os.mulai) / 60e3), d = new Date(), c = Math.min(2, os.proses.reduce(function (n, p) { return n + p.cpu; }, 0) / 100); return ' ' + jam(d) + ':' + dua(d.getSeconds()) + ' up ' + kanan(Math.floor(m / 60), 2) + ':' + dua(m % 60) + ',  1 user,  load average: ' + (c + 0.08).toFixed(2) + ', ' + (c / 2 + 0.05).toFixed(2) + ', 0.01\n'; };
  daftar.free = async function (a) {
    const h = a.indexOf('-h') !== -1, m = a.indexOf('-m') !== -1, b = function (k) { return h ? (k > 1048576 ? (k / 1048576).toFixed(1) + 'Gi' : Math.round(k / 1024) + 'Mi') : m ? Math.round(k / 1024) : k; };
    const r = function (n, x) { return kiri(n, 8) + x.map(function (y) { return kanan(b(y), 12); }).join('') + '\n'; };
    return ' '.repeat(8) + ['total', 'used', 'free', 'shared', 'buff/cache', 'available'].map(function (x) { return kanan(x, 12); }).join('') + '\n' + r('Mem:', [4013672, 924364, 1515724, 3204, 1573584, 2842208]) + r('Swap:', [2097148, 0, 2097148]);
  };
  daftar.df = async function (a) {
    const o = pilah(a), h = o.h, b = function (k) { return h ? besar(k * 1024) : String(k); };
    return kiri('Filesystem', 15) + kanan(h ? 'Size' : '1K-blocks', 10) + kanan('Used', 10) + kanan(h ? 'Avail' : 'Available', 10) + ' Use% Mounted on\n' +
      [['tmpfs', 401368, 1080, 400288, '1%', '/run'], ['/dev/sda2', 25626852, 8214776, 16084968, '34%', '/'], ['tmpfs', 2006836, 0, 2006836, '0%', '/dev/shm'], ['/dev/sda1', 1098632, 6284, 1092348, '1%', '/boot/efi']].map(function (r) { return kiri(r[0], 15) + kanan(b(r[1]), 10) + kanan(b(r[2]), 10) + kanan(b(r[3]), 10) + kanan(r[4], 5) + ' ' + r[5]; }).join('\n') + '\n';
  };
  daftar.lsblk = async function () { return 'NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS\nsda      8:0    0   26G  0 disk \n├─sda1   8:1    0    1G  0 part /boot/efi\n└─sda2   8:2    0   25G  0 part /\nsdb      8:16   0   10G  0 disk \n'; };
  daftar.lscpu = async function () { return 'Architecture:             x86_64\n  CPU op-mode(s):         32-bit, 64-bit\nCPU(s):                   2\n  On-line CPU(s) list:    0,1\nModel name:               CPU Latihan @ 2.50GHz\n  Thread(s) per core:     1\n  Core(s) per socket:     2\nVirtualization features:  \n  Hypervisor vendor:      KVM\nCaches (sum of all):      \n  L1d:                    64 KiB (2 instances)\n  L2:                     512 KiB (2 instances)\n  L3:                     8 MiB (1 instance)\n'; };
  daftar.nproc = async function () { return '2\n'; };
  daftar.vmstat = async function () { return 'procs -----------memory---------- ---swap-- -----io---- -system-- ------cpu-----\n r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st\n 1  0      0 1515724  84120 1489464    0    0    12     9   88  140  1  0 99  0  0\n'; };
  daftar.lsb_release = async function () { return 'Distributor ID:\tUbuntu\nDescription:\tUbuntu 24.04.3 LTS\nRelease:\t24.04\nCodename:\tnoble\n'; };
  daftar.dmesg = async function (a, os) { perluRoot(os, 'dmesg: read kernel buffer failed: Operation not permitted'); return '[    0.000000] Linux version 6.8.0-49-generic\n[    0.412034] smpboot: CPU0: CPU Latihan\n[    1.204417] sda: sda1 sda2\n[    3.880121] e1000: eth0 NIC Link is Up 1000 Mbps\n'; };
  daftar.reboot = async function (a, os) { perluRoot(os, 'Call to Reboot failed: Interactive authentication required.'); os.minta = { ulang: true }; return ''; };
  daftar.shutdown = daftar.poweroff = daftar.reboot;
  daftar.history = async function (a, os) { if (a[0] === '-c') { os.riwayat.length = 0; return ''; } const r = os.riwayat || [], n = Number(a[0]) || r.length; return r.map(function (x, i) { return kanan(i + 1, 5) + '  ' + x + '\n'; }).slice(-n).join(''); };
  /* ---------- tar: arsip sungguhan (ustar), bisa dipadatkan dengan gzip ---------- */
  function lewatAliran(b, A) { return new Response(new Blob([b]).stream().pipeThrough(new A('gzip'))).arrayBuffer().then(function (x) { return new Uint8Array(x); }); }
  daftar.tar = async function (a, os, ctx) {
    if (a[0] && a[0][0] !== '-') a = ['-' + a[0]].concat(a.slice(1));
    const o = pilah(a, ['f', 'C']), sisa = o._, cara = o.c || o.create ? 'c' : o.x || o.extract ? 'x' : o.t || o.list ? 't' : '';
    if (!cara) throw gagal("tar: You must specify one of the '-Acdtrux', '--delete' or '--test-label' options\nTry 'tar --help' or 'tar --usage' for more information.", 2);
    if (!o.f) throw gagal('tar: Refusing to ' + (cara === 'c' ? 'write archive contents to' : 'read archive contents from') + ' terminal (missing -f option?)\ntar: Error is not recoverable: exiting now', 2);
    const arsip = urai(ctx.cwd, o.f), di = o.C ? urai(ctx.cwd, o.C) : ctx.cwd, fs = ctx.fs, E = new TextEncoder(), D = new TextDecoder();
    let h = '', e = '';
    if (cara === 'c') {
      if (!sisa.length) throw gagal("tar: Cowardly refusing to create an empty archive\nTry 'tar --help' or 'tar --usage' for more information.", 2);
      const potong = [];
      const satu = async function (p, n) {
        const st = await fs.stat(p), folder = st.isDirectory, isi = folder ? new Uint8Array(0) : await fs.readFileBuffer(p), k = new Uint8Array(512);
        const tulis = function (s, i) { k.set(E.encode(s), i); }, okt = function (v, l) { return v.toString(8).padStart(l - 1, '0') + '\0'; };
        n = n.replace(/^\/+/, '');
        if (folder) n = n.replace(/\/*$/, '/');
        tulis(n.slice(0, 100), 0); tulis(okt(st.mode & 4095, 8), 100); tulis(okt(1000, 8), 108); tulis(okt(1000, 8), 116); tulis(okt(isi.length, 12), 124); tulis(okt(Math.floor(new Date(st.mtime || Date.now()) / 1000), 12), 136);
        tulis('        ', 148); tulis(folder ? '5' : '0', 156); tulis('ustar\0' + '00', 257); tulis('mahasiswa', 265); tulis('mahasiswa', 297);
        tulis(okt(k.reduce(function (j, b) { return j + b; }, 0), 7) + ' ', 148);
        potong.push(k, isi, new Uint8Array((512 - isi.length % 512) % 512));
        if (o.v) h += n + '\n';
        if (folder) for (const m of (await fs.readdir(p)).sort()) if (m !== '.simpan' && p + '/' + m !== arsip) await satu((p === '/' ? '' : p) + '/' + m, n + m);
      };
      for (const s of sisa) {
        const p = urai(di, s);
        if (!(await fs.exists(p))) { e += 'tar: ' + s + ': Cannot stat: No such file or directory\n'; continue; }
        if (s[0] === '/' && !/Removing/.test(e)) e += "tar: Removing leading `/' from member names\n";
        await satu(p, s);
      }
      potong.push(new Uint8Array(1024));
      const b = new Uint8Array(potong.reduce(function (n, y) { return n + y.length; }, 0));
      let i = 0;
      potong.forEach(function (y) { b.set(y, i); i += y.length; });
      await fs.writeFile(arsip, o.z || (o.a && /gz$/.test(o.f)) ? await lewatAliran(b, CompressionStream) : b);
      const buruk = /Cannot stat/.test(e);
      return { o: h, e: e + (buruk ? 'tar: Exiting with failure status due to previous errors\n' : ''), k: buruk ? 2 : 0 };
    }
    if (!(await fs.exists(arsip))) throw gagal('tar (child): ' + o.f + ': Cannot open: No such file or directory\ntar: Error is not recoverable: exiting now', 2);
    let b = await fs.readFileBuffer(arsip);
    if (b[0] === 31 && b[1] === 139) b = await lewatAliran(b, DecompressionStream);
    else if (o.z) throw gagal('gzip: stdin: not in gzip format\ntar: Child returned status 1\ntar: Error is not recoverable: exiting now', 2);
    const kata = function (i, l) { return D.decode(b.subarray(i, i + l)).replace(/\0[\s\S]*$/, ''); };
    if (kata(257, 5) !== 'ustar') throw gagal('tar: This does not look like a tar archive\ntar: Exiting with failure status due to previous errors', 2);
    for (let i = 0; i + 512 <= b.length && b[i];) {
      const n = kata(i, 100), besar = parseInt(kata(i + 124, 12), 8) || 0, mode = parseInt(kata(i + 100, 8), 8), folder = kata(i + 156, 1) === '5', ambil = !sisa.length || sisa.some(function (s) { s = s.replace(/\/$/, ''); return n === s || n.indexOf(s + '/') === 0; });
      if (ambil && cara === 't') { const w = new Date(parseInt(kata(i + 136, 12), 8) * 1000); h += (o.v ? rwx(mode, folder ? 'd' : '-') + ' mahasiswa/mahasiswa ' + kanan(besar, 9) + ' ' + w.getFullYear() + '-' + dua(w.getMonth() + 1) + '-' + dua(w.getDate()) + ' ' + jam(w) + ' ' : '') + n + '\n'; }
      else if (ambil) {
        const p = urai(di, n);
        if (o.v) h += n + '\n';
        if (folder) await fs.mkdir(p, { recursive: true });
        else { await fs.mkdir(induk(p), { recursive: true }); await fs.writeFile(p, b.slice(i + 512, i + 512 + besar)); await fs.chmod(p, mode); }
      }
      i += 512 + Math.ceil(besar / 512) * 512;
    }
    return h;
  };
  /* ---------- sort dan cmp ---------- */
  function kunciUrut(s) {
    const m = /^(\d+)(?:\.(\d+))?([a-zA-Z]*)(?:,(\d+)(?:\.(\d+))?([a-zA-Z]*))?$/.exec(s);
    if (!m) throw gagal('sort: invalid number at field start: invalid count at start of ‘' + s + '’', 2);
    return { dari: Number(m[1]), huruf: Number(m[2] || 1), sampai: m[4] ? Number(m[4]) : 0, akhir: Number(m[5] || 0), cara: m[3] + (m[6] || '') };
  }
  function ambilKunci(b, k, pisah) {
    const u = pisah ? b.split(pisah) : b.match(/\s*\S+|\s+$/g) || [''], sela = pisah ? 1 : 0;
    let i = 0, j = b.length;
    for (let n = 0; n < k.dari - 1 && n < u.length; n++) i += u[n].length + sela;
    if (k.sampai) { j = 0; for (let n = 0; n < k.sampai - 1 && n < u.length; n++) j += u[n].length + sela; j = Math.min(b.length, j + (k.akhir || (u[k.sampai - 1] || '').length)); }
    return b.slice(Math.min(i + k.huruf - 1, b.length), j);
  }
  function ukuranH(s) { const m = /^\s*(-?[\d.]+)\s*([KMGTP]?)/i.exec(s); return m ? Number(m[1]) * Math.pow(1024, ' KMGTP'.indexOf(m[2].toUpperCase() || ' ')) : 0; }
  function banding(x, y, cara) {
    if (/b/.test(cara)) { x = x.trimStart(); y = y.trimStart(); }
    if (/f/.test(cara)) { x = x.toUpperCase(); y = y.toUpperCase(); }
    if (/[ng]/.test(cara)) return (parseFloat(x) || 0) - (parseFloat(y) || 0);
    if (/h/.test(cara)) return ukuranH(x) - ukuranH(y);
    if (/M/.test(cara)) { const b = function (s) { return BULAN.map(function (z) { return z.toUpperCase(); }).indexOf(s.trim().slice(0, 3).toUpperCase()); }; return b(x) - b(y); }
    if (/V/.test(cara)) { const p = x.match(/\d+|\D+/g) || [], q = y.match(/\d+|\D+/g) || []; for (let i = 0; i < Math.max(p.length, q.length); i++) { if (p[i] === q[i]) continue; if (p[i] === undefined) return -1; if (q[i] === undefined) return 1; return /^\d/.test(p[i]) && /^\d/.test(q[i]) && Number(p[i]) !== Number(q[i]) ? p[i] - q[i] : p[i] < q[i] ? -1 : 1; } return 0; }
    return x < y ? -1 : x > y ? 1 : 0;
  }
  /** Teks dari pipa datang sebagai byte; kembalikan jadi huruf. */
  function hurufkan(s) { if (!s || !/[\x80-\xff]/.test(s) || /[^\x00-\xff]/.test(s)) return s || ''; try { return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(s, function (c) { return c.charCodeAt(0); })); } catch (x) { return s; } }
  daftar.sort = async function (a, os, ctx) {
    const kunci = [], sisa = [];
    let cara = '', unik = false, periksa = false, pisah = '', ke = '', tetap = false;
    for (let i = 0; i < a.length; i++) {
      const x = a[i];
      if (x === '--') { sisa.push.apply(sisa, a.slice(i + 1)); break; }
      const pjg = { '--numeric-sort': 'n', '--reverse': 'r', '--unique': 'u', '--ignore-case': 'f', '--human-numeric-sort': 'h', '--version-sort': 'V', '--check': 'c', '--stable': 's' }[x];
      const y = pjg ? '-' + pjg : x.replace(/^--key=/, '-k').replace(/^--field-separator=/, '-t').replace(/^--output=/, '-o');
      if (y[0] !== '-' || y === '-') { sisa.push(y); continue; }
      for (let j = 1; j < y.length; j++) {
        const c = y[j];
        if (c === 'k' || c === 't' || c === 'o') { const v = j < y.length - 1 ? y.slice(j + 1) : a[++i]; if (v === undefined) throw gagal("sort: option requires an argument -- '" + c + "'", 2); if (c === 'k') kunci.push(kunciUrut(v)); else if (c === 't') pisah = v === '\\t' ? '\t' : v; else ke = v; break; }
        if (c === 'u') unik = true; else if (c === 'c') periksa = true; else if (c === 's') tetap = true; else if (/[nrfbhVgMd]/.test(c)) cara += c; else throw gagal("sort: invalid option -- '" + c + "'\nTry 'sort --help' for more information.", 2);
      }
    }
    let t = '';
    for (const f of sisa.length ? sisa : ['-']) {
      if (f === '-') { t += hurufkan(ctx.stdin); continue; }
      const p = urai(ctx.cwd, f);
      try { t += await ctx.fs.readFile(p); } catch (x) { throw gagal((os.ditolak.has(p) ? 'sort: cannot open ' + f + ': Permission denied' : /EISDIR|directory/i.test(x.message) ? 'sort: read failed: ' + f + ': Is a directory' : 'sort: cannot read: ' + f + ': No such file or directory'), 2); }
      if (t && !/\n$/.test(t)) t += '\n';
    }
    if (!t) { if (ke) await ctx.fs.writeFile(urai(ctx.cwd, ke), ''); return ''; }
    const b = t.replace(/\n$/, '').split('\n'), K = kunci.length ? kunci : [{ dari: 1, huruf: 1, sampai: 0, cara: '' }];
    const utama = function (x, y) {
      for (const k of K) { const c = k.cara || cara, n = kunci.length ? banding(ambilKunci(x, k, pisah), ambilKunci(y, k, pisah), c) : banding(x, y, c); if (n) return /r/.test(c) ? -n : n; }
      return 0;
    };
    const penuh = function (x, y) { return utama(x, y) || (unik || tetap ? 0 : (x < y ? -1 : x > y ? 1 : 0) * (/r/.test(cara) ? -1 : 1)); };
    if (periksa) { for (let i = 1; i < b.length; i++) if (penuh(b[i - 1], b[i]) > 0) throw gagal('sort: ' + (sisa[0] || '-') + ':' + (i + 1) + ': disorder: ' + b[i], 1); return ''; }
    let h = b.sort(penuh);
    if (unik) h = h.filter(function (x, i) { return !i || utama(h[i - 1], x) !== 0; });
    h = h.join('\n') + '\n';
    if (ke) { await ctx.fs.writeFile(urai(ctx.cwd, ke), h); return ''; }
    return h;
  };
  daftar.cmp = async function (a, os, ctx) {
    const o = pilah(a, ['n']), f = o._, isi = [];
    if (f.length < 2) throw gagal("cmp: missing operand after '" + (f[0] || 'cmp') + "'", 2);
    for (const n of f.slice(0, 2)) { try { isi.push(await ctx.fs.readFileBuffer(urai(ctx.cwd, n))); } catch (x) { throw gagal('cmp: ' + n + ': No such file or directory', 2); } }
    const x = isi[0], y = isi[1], n = Math.min(x.length, y.length);
    let i = 0, baris = 1;
    while (i < n && x[i] === y[i]) { if (x[i] === 10) baris++; i++; }
    if (i === n && x.length === y.length) return '';
    if (o.s) return { k: 1 };
    return i === n ? { e: 'cmp: EOF on ' + f[x.length < y.length ? 0 : 1] + ' after byte ' + n + ', line ' + baris + '\n', k: 1 } : { o: f[0] + ' ' + f[1] + ' differ: byte ' + (i + 1) + ', line ' + baris + '\n', k: 1 };
  };
  ['1', '256', '384', '512'].forEach(function (n) {
    const saya = 'sha' + n + 'sum';
    daftar[saya] = async function (a, os, ctx) {
      const o = pilah(a), f = o._.length ? o._ : ['-'];
      if (!crypto.subtle) throw gagal(saya + ': hash hanya tersedia lewat alamat https atau localhost.');
      const hitung = async function (p) {
        const b = p === '-' ? Uint8Array.from(unescape(encodeURIComponent(hurufkan(ctx.stdin))), function (c) { return c.charCodeAt(0); }) : await ctx.fs.readFileBuffer(urai(ctx.cwd, p));
        return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-' + n, b)), function (x) { return x.toString(16).padStart(2, '0'); }).join('');
      };
      const tolak = function (p) { return saya + ': ' + p + ': ' + (os.ditolak.has(urai(ctx.cwd, p)) ? 'Permission denied' : 'No such file or directory') + '\n'; };
      let h = '', e = '', beda = 0, hilang = 0;
      if (o.c || o.check) {
        for (const p of f) {
          const isi = p === '-' ? hurufkan(ctx.stdin) : await ctx.fs.readFile(urai(ctx.cwd, p)).catch(function () { throw gagal(tolak(p).trim()); });
          for (const b of isi.split('\n')) {
            const m = /^\\?([\da-f]+)\s[\s*](.+)$/i.exec(b);
            if (!m) continue;
            const d = await hitung(m[2]).catch(function () { return null; }), ok = d === m[1].toLowerCase();
            if (d === null) { e += tolak(m[2]); hilang++; }
            if (!ok && d !== null) beda++;
            if (!o.status && !(ok && o.quiet)) h += m[2] + ': ' + (ok ? 'OK' : d === null ? 'FAILED open or read' : 'FAILED') + '\n';
          }
        }
        if (!o.status) { if (hilang) e += saya + ': WARNING: ' + hilang + ' listed file' + (hilang > 1 ? 's' : '') + ' could not be read\n'; if (beda) e += saya + ': WARNING: ' + beda + ' computed checksum' + (beda > 1 ? 's' : '') + ' did NOT match\n'; }
        return { o: h, e: o.status ? '' : e, k: beda || hilang ? 1 : 0 };
      }
      for (const p of f) { try { h += (await hitung(p)) + '  ' + p + '\n'; } catch (x) { if (/EISDIR/.test(x.message)) e += saya + ': ' + p + ': Is a directory\n'; else e += tolak(p); } }
      return { o: h, e: e, k: e ? 1 : 0 };
    };
  });
  const SUID = ['chfn', 'chsh', 'gpasswd', 'mount', 'newgrp', 'passwd', 'su', 'sudo', 'umount'];
  daftar['cari-suid'] = async function (a, os) { return { o: SUID.map(function (n) { return '/usr/bin/' + n; }).concat('/usr/lib/openssh/ssh-keysign').filter(function (p) { return p.indexOf(a[0] === '/' ? '/' : a[0].replace(/\/$/, '') + '/') === 0; }).map(function (p) { return p + '\n'; }).join(''), e: a[0] === '/' && os.user !== 'root' ? 'find: ‘/root’: Permission denied\n' : '' }; };
  daftar.exit = daftar.logout = async function (a, os) { os.minta = { keluar: true }; return ''; };

  /* ---------- Layanan dan paket ---------- */
  const TAMBAHAN = { nginx: ['A high performance web server and a reverse proxy server', '80'], apache2: ['The Apache HTTP Server', '80'], 'docker.io': ['Docker Application Container Engine', ''], suricata: ['Suricata IDS/IDP daemon', ''], bind9: ['BIND Domain Name Server', '53'], fail2ban: ['Fail2Ban Service', ''], tree: null, curl: null, htop: null, nmap: null, net_tools: null, 'net-tools': null, vim: null, nano: null, build_essential: null, 'build-essential': null, unzip: null, traceroute: null, 'mysql-client': null };
  function layanan(os, n) { n = n.replace(/\.service$/, ''); if (n === 'sshd') n = 'ssh'; if (n === 'mysqld') n = 'mysql'; if (n === 'docker.io') n = 'docker'; return n; }
  daftar.systemctl = async function (a, os) {
    const o = pilah(a), apa = o._[0], n = o._[1] && layanan(os, o._[1]), l = n && os.layanan[n];
    if (!apa || apa === 'list-units') return '  UNIT             LOAD   ACTIVE SUB     DESCRIPTION\n' + Object.keys(os.layanan).filter(function (x) { return os.layanan[x].aktif; }).map(function (x) { return '  ' + kiri(x + '.service', 16) + ' loaded active running ' + os.layanan[x].ket; }).join('\n') + '\n';
    if (apa === 'daemon-reload') { perluRoot(os, 'Failed to reload daemon: Interactive authentication required.'); return ''; }
    if (!n) throw gagal('Too few arguments.');
    if (!l) throw gagal(apa === 'status' ? 'Unit ' + n + '.service could not be found.' : 'Failed to ' + apa + ' ' + n + '.service: Unit ' + n + '.service not found.', apa === 'status' ? 4 : 5);
    if (apa === 'status') {
      const lama = Math.max(1, Math.round((Date.now() - l.sejak) / 60e3));
      return { o: (l.aktif ? '\x1b[1;32m●\x1b[0m ' : '○ ') + n + '.service - ' + l.ket + '\n     Loaded: loaded (/usr/lib/systemd/system/' + n + '.service; ' + (l.nyala ? 'enabled' : 'disabled') + '; preset: enabled)\n     Active: ' + (l.aktif ? '\x1b[1;32mactive (running)\x1b[0m since ' : 'inactive (dead) since ') + tglPanjang(new Date(l.sejak)) + '; ' + (lama > 60 ? Math.floor(lama / 60) + 'h ' + lama % 60 : lama) + 'min ago\n' + (l.aktif ? '   Main PID: ' + l.pid + ' (' + n + ')\n' : ''), e: '', k: l.aktif ? 0 : 3 };
    }
    if (apa === 'is-active') return { o: (l.aktif ? 'active' : 'inactive') + '\n', e: '', k: l.aktif ? 0 : 3 };
    if (apa === 'is-enabled') return { o: (l.nyala ? 'enabled' : 'disabled') + '\n', e: '', k: l.nyala ? 0 : 1 };
    perluRoot(os, 'Failed to ' + apa + ' ' + n + '.service: Interactive authentication required.\nTambahkan sudo di depannya.');
    if (apa === 'enable' || apa === 'disable') {
      l.nyala = apa === 'enable';
      if (o.now) await daftar.systemctl([l.nyala ? 'start' : 'stop', n], os);
      return l.nyala ? 'Created symlink /etc/systemd/system/multi-user.target.wants/' + n + '.service → /usr/lib/systemd/system/' + n + '.service.\n' : 'Removed "/etc/systemd/system/multi-user.target.wants/' + n + '.service".\n';
    }
    const mati = function () { if (l.aktif) { const i = os.proses.findIndex(function (p) { return p.pid === l.pid; }); if (i !== -1) os.proses.splice(i, 1); l.aktif = false; l.sejak = Date.now(); } };
    const hidup = function () { if (!l.aktif) { l.pid = ++os.pid; l.aktif = true; l.sejak = Date.now(); os.proses.push({ pid: l.pid, ppid: 1, user: 'root', cpu: 0, mem: 0.3, rss: 11200, tty: '?', stat: 'Ss', cmd: '/usr/sbin/' + n, mulai: Date.now() }); } };
    if (apa === 'stop') mati(); else if (apa === 'start') hidup(); else if (apa === 'restart') { mati(); hidup(); } else if (apa !== 'reload') throw gagal('Unknown command verb ' + apa + '.');
    return '';
  };
  daftar.service = async function (a, os) { if (a[0] === '--status-all') return Object.keys(os.layanan).map(function (n) { return ' [ ' + (os.layanan[n].aktif ? '+' : '-') + ' ]  ' + n + '\n'; }).join(''); if (!a[1]) throw gagal('Usage: service < option > | --status-all | [ service_name [ command | --full-restart ] ]'); return daftar.systemctl([a[1], a[0]], os); };
  daftar.journalctl = async function (a, os) {
    const o = pilah(a, ['u', 'n']), n = o.u ? layanan(os, o.u) : '', l = os.layanan[n];
    if (n && !l) return '-- No entries --\n';
    const b = [];
    Object.keys(os.layanan).filter(function (x) { return !n || x === n; }).forEach(function (x) { const d = new Date(os.layanan[x].sejak); b.push(tglLog(d) + ' latihan systemd[1]: ' + (os.layanan[x].aktif ? 'Started ' : 'Stopped ') + x + '.service - ' + os.layanan[x].ket + '.'); });
    return b.join('\n') + '\n';
  };
  daftar.apt = async function (a, os, ctx, dari) {
    const o = pilah(a), apa = o._[0], p = o._.slice(1);
    if (apa === 'list') return 'Listing... Done\n' + Array.from(os.paket).sort().map(function (n) { return n + '/noble,now amd64 [installed]\n'; }).join('');
    if (apa === 'search' || apa === 'show') return Object.keys(TAMBAHAN).filter(function (n) { return n.indexOf(p[0] || '') !== -1; }).map(function (n) { return n + '/noble amd64\n  ' + (TAMBAHAN[n] ? TAMBAHAN[n][0] : 'paket ' + n) + '\n\n'; }).join('') || '\n';
    if (['update', 'upgrade', 'install', 'remove', 'purge', 'autoremove'].indexOf(apa) === -1) return 'apt 2.8.3 (amd64)\nUsage: apt [options] command\n';
    perluRoot(os, 'E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)\nE: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?');
    if (apa === 'update') return 'Hit:1 http://archive.ubuntu.com/ubuntu noble InRelease\nGet:2 http://security.ubuntu.com/ubuntu noble-security InRelease [126 kB]\nFetched 126 kB in 1s (118 kB/s)\nReading package lists... Done\nBuilding dependency tree... Done\nAll packages are up to date.\n';
    if (apa === 'upgrade' || apa === 'autoremove') return 'Reading package lists... Done\nBuilding dependency tree... Done\n0 upgraded, 0 newly installed, 0 to remove and 0 not upgraded.\n';
    let h = 'Reading package lists... Done\nBuilding dependency tree... Done\n';
    for (const n of p) {
      const s = layanan(os, n);
      if (apa !== 'install') { if (!os.paket.delete(n)) { h += "Package '" + n + "' is not installed, so not removed\n"; continue; } delete os.layanan[s]; h += 'Removing ' + n + ' ...\n'; continue; }
      if (!(n in TAMBAHAN) && !os.paket.has(n)) throw gagal('E: Unable to locate package ' + n, 100);
      if (os.paket.has(n)) { h += n + ' is already the newest version.\n'; continue; }
      os.paket.add(n);
      await tidur(350);
      h += 'The following NEW packages will be installed:\n  ' + n + '\nSetting up ' + n + ' ...\n';
      if (TAMBAHAN[n]) { os.layanan[s] = { ket: TAMBAHAN[n][0], aktif: false, nyala: true, pid: 0, sejak: Date.now() }; await daftar.systemctl(['start', s], os); }
      if (n === 'nginx') await ctx.fs.dasar.writeFile('/etc/nginx/sites-available/default', 'server {\n    listen 80 default_server;\n    root /var/www/html;\n    index index.html;\n    location / {\n        try_files $uri $uri/ =404;\n    }\n}\n');
      if (n === 'docker.io') os.grup.docker = 998;
      if (n === 'suricata') await Perintah.pasangSuricata(os, ctx.fs);
    }
    return h;
  };
  daftar['apt-get'] = daftar.apt;
  daftar.dpkg = async function (a, os) { return Array.from(os.paket).sort().filter(function (n) { return !a[1] || n.indexOf(a[1]) !== -1; }).map(function (n) { return 'ii  ' + kiri(n, 22) + ' amd64\n'; }).join(''); };
  daftar.ufw = async function (a, os) {
    perluRoot(os, 'ERROR: You need to be root to run this script');
    const f = os.ufw;
    if (a[0] === 'enable') { f.aktif = true; return 'Firewall is active and enabled on system startup\n'; }
    if (a[0] === 'disable') { f.aktif = false; return 'Firewall stopped and disabled on system startup\n'; }
    if (a[0] === 'status') return 'Status: ' + (f.aktif ? 'active\n' + (f.aturan.length ? '\nTo                         Action      From\n--                         ------      ----\n' + f.aturan.map(function (r) { return kiri(r[1], 27) + kiri(r[0], 12) + r[2] + '\n'; }).join('') : '') : 'inactive\n');
    if (/^(allow|deny|reject)$/.test(a[0])) { const dari = a.indexOf('from') !== -1 ? a[a.indexOf('from') + 1] : 'Anywhere', ke = a.indexOf('port') !== -1 ? a[a.indexOf('port') + 1] : a[1] === 'from' ? 'Anywhere' : { ssh: '22/tcp', http: '80/tcp', https: '443/tcp' }[a[1]] || a[1]; f.aturan.push([a[0].toUpperCase(), ke, dari]); return f.aktif ? 'Rule added\n' : 'Rules updated\n'; }
    if (a[0] === 'delete') { const i = f.aturan.findIndex(function (r) { return r[0].toLowerCase() === a[1] && r[1].split('/')[0] === (a[2] || '').split('/')[0]; }); if (i === -1) throw gagal('Could not delete non-existent rule'); f.aturan.splice(i, 1); return 'Rule deleted\n'; }
    return 'Usage: ufw enable|disable|status|allow PORT|deny PORT|delete allow PORT\n';
  };
  daftar.crontab = async function (a, os, ctx) {
    const p = '/var/spool/cron/crontabs/' + os.user, fs = ctx.fs.dasar;
    if (a[0] === '-l') { if (!(await fs.exists(p))) throw gagal('no crontab for ' + os.user); return fs.readFile(p); }
    if (a[0] === '-r') { await fs.rm(p, { force: true }); return ''; }
    if (a[0] === '-e') { if (!(await fs.exists(p))) { await fs.writeFile(p, '# menit jam tanggal bulan hari perintah\n# contoh: setiap hari jam 02.30\n# 30 2 * * * /home/mahasiswa/skrip/cadangan.sh\n'); ctx.fs.catat(p); } os.minta = { sunting: p }; return ''; }
    const s = a[0] === '-' || !a[0] ? ctx.stdin : await ctx.fs.readFile(urai(ctx.cwd, a[0]));
    await fs.writeFile(p, s);
    ctx.fs.catat(p);
    return '';
  };

  /* ---------- Jaringan (karangan) ---------- */
  const HOST = { localhost: '127.0.0.1', latihan: '192.168.56.10', server: '192.168.56.20', gerbang: '192.168.56.1', 'contoh.id': '203.0.113.10', 'www.contoh.id': '203.0.113.10', 'dns.google': '8.8.8.8' };
  function alamat(n) {
    if (/^\d+(\.\d+){3}$/.test(n)) return n.split('.').every(function (x) { return x < 256; }) ? n : null;
    if (HOST[n]) return HOST[n];
    if (!/^[\w-]+(\.[\w-]+)+$/.test(n)) return null;
    let h = 0;
    for (const c of n) h = (h * 31 + c.charCodeAt(0)) % 200;
    return '203.0.113.' + (20 + h);
  }
  function terjangkau(ip) { return !/^192\.168\.56\.(?!(1|10|20)$)|^(10|172\.16|192\.168)\.(?!56)/.test(ip); }
  daftar.ip = async function (a, os) {
    const o = pilah(a), x = (o._[0] || '')[0];
    if (x === 'r') return 'default via 192.168.56.1 dev eth0 proto dhcp src 192.168.56.10 metric 100 \n192.168.56.0/24 dev eth0 proto kernel scope link src 192.168.56.10 metric 100 \n';
    if (x === 'n') return '192.168.56.1 dev eth0 lladdr 52:54:00:00:56:01 REACHABLE\n192.168.56.20 dev eth0 lladdr 52:54:00:00:56:20 STALE\n';
    if (x !== 'a' && x !== 'l') return 'Usage: ip [ OPTIONS ] OBJECT { COMMAND | help }\nwhere  OBJECT := { address | link | route | neigh }\n';
    const l = x === 'l';
    return '1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000\n    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00\n' + (l ? '' : '    inet 127.0.0.1/8 scope host lo\n       valid_lft forever preferred_lft forever\n') +
      '2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000\n    link/ether 52:54:00:00:56:10 brd ff:ff:ff:ff:ff:ff\n' + (l ? '' : '    inet 192.168.56.10/24 brd 192.168.56.255 scope global dynamic eth0\n       valid_lft 86112sec preferred_lft 86112sec\n');
  };
  daftar.ifconfig = async function () { return 'eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500\n        inet 192.168.56.10  netmask 255.255.255.0  broadcast 192.168.56.255\n        ether 52:54:00:00:56:10  txqueuelen 1000  (Ethernet)\n\nlo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536\n        inet 127.0.0.1  netmask 255.0.0.0\n        loop  txqueuelen 1000  (Local Loopback)\n'; };
  daftar.route = async function () { return 'Kernel IP routing table\nDestination     Gateway         Genmask         Flags Metric Ref    Use Iface\ndefault         gerbang         0.0.0.0         UG    100    0        0 eth0\n192.168.56.0    0.0.0.0         255.255.255.0   U     100    0        0 eth0\n'; };
  daftar.arp = async function () { return 'Address                  HWtype  HWaddress           Flags Mask            Iface\ngerbang                  ether   52:54:00:00:56:01   C                     eth0\nserver                   ether   52:54:00:00:56:20   C                     eth0\n'; };
  daftar.ping = async function (a, os, ctx) {
    let depan = '';
    const tulis = function (s) { if (os.tty) os.tulis(s); else depan += s; };
    const o = pilah(a, ['c', 'i', 'W', 's']), n = o._[0];
    if (!n) throw gagal('ping: usage error: Destination address required', 2);
    const ip = alamat(n), kali = Math.min(10, Number(o.c) || 4), dasar = ip === '127.0.0.1' || ip === '192.168.56.10' ? 0.04 : /^192/.test(ip || '') ? 0.6 : 18;
    if (!ip) throw gagal('ping: ' + n + ': Name or service not known', 2);
    if (os.pantau) await os.pantau({ proto: 'icmp', itype: 8, tuju: ip, kali: kali, buf: { semua: '' } }, ctx.fs);
    tulis('PING ' + n + ' (' + ip + ') 56(84) bytes of data.\n');
    const t = [];
    for (let i = 1; i <= kali; i++) {
      if (os.batal && os.batal.aborted) break;
      await tidur(i === 1 ? 60 : 420);
      if (!terjangkau(ip)) { tulis('From 192.168.56.10 icmp_seq=' + i + ' Destination Host Unreachable\n'); continue; }
      const x = dasar * (0.9 + Math.random() * 0.4);
      t.push(x);
      tulis('64 bytes from ' + ip + ': icmp_seq=' + i + ' ttl=' + (dasar > 1 ? 57 : 64) + ' time=' + x.toFixed(dasar > 1 ? 1 : 3) + ' ms\n');
    }
    const h = Math.round((kali - t.length) / kali * 100);
    return { o: depan + '\n--- ' + n + ' ping statistics ---\n' + kali + ' packets transmitted, ' + t.length + ' received, ' + (h ? '+' + (kali - t.length) + ' errors, ' : '') + h + '% packet loss, time ' + (kali - 1) * 1001 + 'ms\n' +
      (t.length ? 'rtt min/avg/max/mdev = ' + Math.min.apply(null, t).toFixed(3) + '/' + (t.reduce(function (p, q) { return p + q; }, 0) / t.length).toFixed(3) + '/' + Math.max.apply(null, t).toFixed(3) + '/0.041 ms\n' : '') + (o.c ? '' : '(di Linux sungguhan ping berjalan terus sampai Ctrl+C; di sini cukup 4 kali)\n'), e: '', k: t.length ? 0 : 1 };
  };
  daftar.traceroute = async function (a) {
    const n = pilah(a)._[0], ip = n && alamat(n);
    if (!ip) throw gagal((n || '') + ': Name or service not known\nCannot handle "host" cmdline arg `' + (n || '') + "' on position 1 (argc 1)", 2);
    const l = ip === '127.0.0.1' ? [['localhost', ip, 0.03]] : /^192\.168\.56/.test(ip) ? [[n, ip, 0.6]] : [['gerbang', '192.168.56.1', 0.6], ['10.20.0.1', '10.20.0.1', 6], ['198.51.100.1', '198.51.100.1', 11], [n, ip, 18]];
    return 'traceroute to ' + n + ' (' + ip + '), 30 hops max, 60 byte packets\n' + l.map(function (x, i) { return kanan(i + 1, 2) + '  ' + x[0] + ' (' + x[1] + ')  ' + [0, 0, 0].map(function () { return (x[2] * (0.9 + Math.random() * 0.3)).toFixed(3) + ' ms'; }).join('  ') + '\n'; }).join('');
  };
  daftar.tracepath = daftar.traceroute;
  daftar.nslookup = async function (a) { const n = a[0] || '', ip = alamat(n); return 'Server:\t\t192.168.56.1\nAddress:\t192.168.56.1#53\n\n' + (ip ? 'Non-authoritative answer:\nName:\t' + n + '\nAddress: ' + ip + '\n' : "** server can't find " + n + ': NXDOMAIN\n'); };
  daftar.host = async function (a) { const n = a[0] || '', ip = alamat(n); if (!ip) throw gagal('Host ' + n + ' not found: 3(NXDOMAIN)'); return n + ' has address ' + ip + '\n'; };
  daftar.dig = async function (a) {
    const o = a.filter(function (x) { return x[0] !== '+' && x[0] !== '@'; }), n = o[0] || '', j = (o[1] || 'A').toUpperCase(), ip = alamat(n);
    const h = !ip ? [] : j === 'A' ? [ip] : j === 'MX' ? ['10 mail.' + n + '.'] : j === 'NS' ? ['ns1.' + n + '.', 'ns2.' + n + '.'] : j === 'TXT' ? ['"v=spf1 mx -all"'] : [];
    if (a.indexOf('+short') !== -1) return h.map(function (x) { return x + '\n'; }).join('');
    return ';; ->>HEADER<<- opcode: QUERY, status: ' + (ip ? 'NOERROR' : 'NXDOMAIN') + ', id: ' + (10000 + acak(50000)) + '\n\n;; QUESTION SECTION:\n;' + n + '.\t\t\tIN\t' + j + '\n' + (h.length ? '\n;; ANSWER SECTION:\n' + h.map(function (x) { return n + '.\t\t300\tIN\t' + j + '\t' + x + '\n'; }).join('') : '') + '\n;; Query time: 12 msec\n;; SERVER: 192.168.56.1#53(192.168.56.1) (UDP)\n';
  };
  function porta(os) {
    const h = [];
    if (os.layanan.ssh.aktif) h.push(['0.0.0.0:22', 'sshd', os.layanan.ssh.pid]);
    if (os.layanan.mysql && os.layanan.mysql.aktif) h.push(['127.0.0.1:3306', 'mysqld', os.layanan.mysql.pid]);
    ['nginx', 'apache2'].forEach(function (n) { if (os.layanan[n] && os.layanan[n].aktif) h.push(['0.0.0.0:80', n, os.layanan[n].pid]); });
    os.proses.forEach(function (p) { if (p.porta) h.push(['127.0.0.1:' + p.porta, nama(p.cmd.split(' ')[0]), p.pid]); });
    os.wadah.forEach(function (w) { if (w.jalan && w.porta) h.push(['0.0.0.0:' + w.porta.split(':')[0], 'docker-proxy', 4000 + w.porta.length]); });
    return h;
  }
  daftar.ss = async function (a, os) { return 'Netid State  Recv-Q Send-Q Local Address:Port  Peer Address:Port' + (os.user === 'root' ? ' Process' : '') + '\n' + porta(os).map(function (p) { return kiri('tcp', 6) + kiri('LISTEN', 7) + kiri('0', 7) + kiri('128', 7) + kanan(p[0], 18) + kanan('0.0.0.0:*', 19) + (os.user === 'root' ? ' users:(("' + p[1] + '",pid=' + p[2] + ',fd=3))' : '') + '\n'; }).join(''); };
  daftar.netstat = async function (a, os) { return 'Active Internet connections (only servers)\nProto Recv-Q Send-Q Local Address           Foreign Address         State       PID/Program name\n' + porta(os).map(function (p) { return 'tcp        0      0 ' + kiri(p[0], 23) + ' ' + kiri('0.0.0.0:*', 23) + ' LISTEN      ' + (os.user === 'root' ? p[2] + '/' + p[1] : '-') + '\n'; }).join(''); };
  daftar.lsof = async function (a, os) { const n = (/:(\d+)/.exec(a.join(' ')) || [])[1]; return 'COMMAND    PID  USER   FD   TYPE NODE NAME\n' + porta(os).filter(function (p) { return !n || p[0].split(':')[1] === n; }).map(function (p) { return kiri(p[1], 9) + kanan(p[2], 5) + '  root    3u  IPv4  TCP ' + p[0] + ' (LISTEN)\n'; }).join(''); };
  /** minta: { cara, kepala: { Nama: nilai }, badan } */
  async function ambilWeb(os, ctx, url, minta) {
    const m = /^(?:https?:\/\/)?([^/:?]+)(?::(\d+))?([^?#]*)(?:\?([^#]*))?/.exec(url), ip = m && alamat(m[1]);
    if (!ip) throw gagal('curl: (6) Could not resolve host: ' + (m ? m[1] : url), 6);
    const jalur = m[3] || '/', lokal = /^127\.|^192\.168\.56\.10$/.test(ip), po = m[2] || (/^https/.test(url) ? '443' : '80');
    if (!lokal) return { kode: 200, server: 'nginx', isi: '<!doctype html>\n<title>' + m[1] + '</title>\n<h1>Halaman contoh dari ' + m[1] + '</h1>\n' };
    if (os.pantau) {
      const q = Object.assign({ cara: 'GET', kepala: {}, badan: '' }, minta), u = jalur + (m[4] ? '?' + m[4] : ''), kp = Object.keys(q.kepala).map(function (n) { return n + ': ' + q.kepala[n] + '\r\n'; }).join('');
      let terang = u;
      try { terang = decodeURIComponent(u); } catch (x) { /* biarkan mentah */ }
      await os.pantau({ proto: 'http', tuju: /^127/.test(ip) ? '127.0.0.1' : ip, pTuju: Number(po), buf: { uri: terang, mentah: u, cara: q.cara, badan: q.badan, agen: q.kepala['User-Agent'] || 'curl/8.5.0', host: m[1], kepala: kp, kue: q.kepala.Cookie || '', semua: q.cara + ' ' + u + ' HTTP/1.1\r\nHost: ' + m[1] + '\r\n' + kp + '\r\n' + q.badan } }, ctx.fs);
    }
    const p = porta(os).find(function (x) { return x[0].split(':')[1] === po; });
    if (!p) throw gagal('curl: (7) Failed to connect to ' + m[1] + ' port ' + po + ' after 0 ms: Couldn\'t connect to server', 7);
    const aplikasi = os.proses.find(function (x) { return String(x.porta) === po; });
    if (aplikasi) return aplikasi.jawab(Object.assign({ jalur: jalur, tanya: m[4] || '', host: m[1] + ':' + po, cara: 'GET', kepala: {}, badan: '' }, minta), ctx);
    if (p[1] === 'docker-proxy') return { kode: 200, server: 'nginx/1.27', isi: '<!DOCTYPE html>\n<title>Welcome to nginx!</title>\n<h1>Welcome to nginx!</h1>\n' };
    return statis(os, null, '/var/www/html', 'nginx/1.24.0 (Ubuntu)')({ jalur: jalur }, { fs: ctx.fs.dasar });
  }
  const STATUS = { 200: 'OK', 201: 'Created', 204: 'No Content', 301: 'Moved Permanently', 302: 'Found', 303: 'See Other', 304: 'Not Modified', 400: 'Bad Request', 401: 'Unauthorized', 403: 'Forbidden', 404: 'Not Found', 405: 'Method Not Allowed', 409: 'Conflict', 419: 'unknown status', 500: 'Internal Server Error' };
  function kepalaWeb(r) { return 'HTTP/1.1 ' + r.kode + ' ' + (STATUS[r.kode] || 'Unknown Status Code') + '\nServer: ' + r.server + '\nDate: ' + new Date().toUTCString() + '\n' + (r.kepala || []).map(function (x) { return x + '\n'; }).join('') + ((r.kepala || []).some(function (x) { return /^content-type:/i.test(x); }) ? '' : 'Content-Type: ' + (r.jenis || 'text/html; charset=UTF-8') + '\n') + 'Content-Length: ' + r.isi.length + '\n\n'; }
  daftar.curl = async function (a, os, ctx) {
    const kepala = {}, badan = [];
    let cara = '';
    a = a.filter(function (x, i) {                     // pilihan yang boleh berulang diambil dulu
      const n = a[i - 1];
      if (n === '-H' || n === '--header') { const p = x.split(/:\s*/); kepala[p[0]] = p.slice(1).join(': '); return false; }
      if (/^(-d|--data|--data-raw|--json|--data-urlencode)$/.test(n)) { badan.push(x); if (n === '--json') kepala['Content-Type'] = 'application/json'; return false; }
      if (n === '-X' || n === '--request') { cara = x.toUpperCase(); return false; }
      return !/^(-H|--header|-d|--data|--data-raw|--json|--data-urlencode|-X|--request)$/.test(x);
    });
    const o = pilah(a, ['o', 'u', 'w', 'A', 'b', 'c', 'm', 'max-time']);
    let u = o._[0];
    if (!u) throw gagal("curl: try 'curl --help' or 'curl --manual' for more information", 2);
    let isi = badan.join('&');
    if (isi[0] === '@') isi = await isiBerkas(ctx, isi.slice(1), 'curl: option -d: error encountered when reading a file');
    if (isi && !kepala['Content-Type']) kepala['Content-Type'] = 'application/x-www-form-urlencoded';
    if (typeof o.A === 'string') kepala['User-Agent'] = o.A;
    let r = await ambilWeb(os, ctx, u, { cara: cara || (badan.length ? 'POST' : o.I ? 'HEAD' : 'GET'), kepala: kepala, badan: isi });
    let h = '';
    for (let i = 0; o.L && i < 5; i++) {
      const l = (r.kepala || []).map(function (x) { return /^location:\s*(.*)/i.exec(x); }).filter(Boolean)[0];
      if (!l) break;
      if (o.i || o.I) h += kepalaWeb(r);
      u = /^https?:/.test(l[1]) ? l[1] : u.replace(/^((?:https?:\/\/)?[^/]+).*/, '$1') + (l[1][0] === '/' ? '' : '/') + l[1];
      r = await ambilWeb(os, ctx, u, {});
    }
    if (typeof o.o === 'string') { if (o.o !== '/dev/null') await ctx.fs.writeFile(urai(ctx.cwd, o.o), r.isi); }
    return h + (o.v ? '> ' + (cara || 'GET') + ' ' + u + '\n>\n' : '') + (o.I || o.i || o.v ? kepalaWeb(r) : '') + (o.I || o.o ? '' : r.isi) + (o.w ? o.w.replace(/%\{http_code\}/g, r.kode).replace(/\\n/g, '\n') : '');
  };
  daftar.buka = async function (a, os) {
    if (!a[0]) throw gagal('Tulis juga alamatnya, misalnya: buka http://localhost:8000');
    if (!os.tanya) throw gagal('buka hanya ada di halaman Terminal.');
    os.minta = { web: a[0] };
    return '';
  };
  daftar['xdg-open'] = daftar.buka;
  daftar.wget = async function (a, os, ctx) {
    const o = pilah(a, ['O']), u = o._[0], n = o.O || nama(u.replace(/^https?:\/\//, '').replace(/\/$/, '')) || 'index.html';
    let r;
    try { r = await ambilWeb(os, ctx, u, {}); } catch (x) { throw gagal("wget: unable to resolve host address '" + u + "'", 4); }
    const b = /\./.test(n) && !/^[^/]+$/.test(u.replace(/^https?:\/\//, '')) || o.O ? n : 'index.html';
    await ctx.fs.writeFile(urai(ctx.cwd, b), r.isi);
    return "Saving to: '" + b + "'\n\n" + b + '     100%[===================>]     ' + r.isi.length + "  --.-KB/s    in 0s\n\n'" + b + "' saved [" + r.isi.length + '/' + r.isi.length + ']\n';
  };
  daftar.nmap = async function (a, os, ctx) {
    const n = pilah(a, ['p', 'o'])._[0], ip = n && alamat(n);
    if (!os.paket.has('nmap')) throw gagal("Command 'nmap' not found, but can be installed with:\nsudo apt install nmap", 127);
    if (!ip || !/^(127\.|192\.168\.56\.)/.test(ip)) throw gagal('Di terminal latihan ini nmap hanya untuk jaringan 192.168.56.0/24.\nMemindai komputer orang lain tanpa izin tertulis melanggar hukum.');
    const h = ip === '192.168.56.20' ? [['22/tcp', 'ssh', 'OpenSSH 9.6p1'], ['80/tcp', 'http', 'nginx 1.24.0'], ['3306/tcp', 'mysql', 'MySQL 8.4.3']] : ip === '192.168.56.1' ? [['53/tcp', 'domain', 'dnsmasq 2.90']] : porta(os).filter(function (p) { return /^127/.test(ip) || !/^127/.test(p[0]); }).map(function (p) { const n = p[0].split(':')[1]; return [n + '/tcp', { 22: 'ssh', 80: 'http', 3306: 'mysql' }[n] || 'unknown', { sshd: 'OpenSSH 9.6p1', nginx: 'nginx 1.24.0', mysqld: 'MySQL 8.4.3' }[p[1]] || p[1]]; });
    const v = a.indexOf('-sV') !== -1;
    if (os.pantau && /^192/.test(ip)) await os.pantau({ proto: 'tcp', tuju: ip, pTuju: 80, kali: 1000, buf: { semua: '' } }, ctx.fs);
    return 'Starting Nmap 7.94SVN ( https://nmap.org )\nNmap scan report for ' + n + (n === ip ? '' : ' (' + ip + ')') + '\nHost is up (0.00042s latency).\nNot shown: ' + (1000 - h.length) + ' closed tcp ports (conn-refused)\nPORT     STATE SERVICE' + (v ? ' VERSION' : '') + '\n' + h.map(function (x) { return kiri(x[0], 9) + 'open  ' + kiri(x[1], 8) + (v ? x[2] : ''); }).map(function (x) { return x.trimEnd() + '\n'; }).join('') + '\nNmap done: 1 IP address (1 host up) scanned in 0.12 seconds\n';
  };
  daftar.ssh = async function (a) { throw gagal('ssh: komputer ini tidak tersambung ke mana pun, jadi ssh tidak bisa dicoba.\nPerintahnya sudah benar bentuknya kalau: ssh pengguna@alamat' + (a.length ? '  (kamu mengetik: ssh ' + a.join(' ') + ')' : ''), 255); };
  daftar.scp = daftar.ssh;

  /** openssl yang butuh kunci atau sertifikat: dikerjakan paket cryptography, jadi hasilnya sungguhan. */
  const OPENSSL = `
import json, sys, os, base64, datetime, ipaddress
from cryptography import x509
from cryptography.x509.oid import NameOID as N
from cryptography.hazmat.primitives import hashes, serialization as S, padding as P
from cryptography.hazmat.primitives.asymmetric import rsa, ec, ed25519, padding as AP
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms as A, modes as M
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.exceptions import InvalidSignature
D = json.loads(sys.stdin.read()); a = D['a']; berkas = {}; o = []; e = []; k = 0
class Salah(Exception): pass
def nilai(n, d=None):
    return a[a.index(n) + 1] if n in a and a.index(n) + 1 < len(a) else d
def isi(n):
    if n is None: return D['masuk'].encode('latin1', 'ignore')
    if n not in D['b']: raise Salah(f"Can't open \\"{n}\\" for reading, No such file or directory")
    return bytes(D['b'][n])
def keluar(b, n='-out'):
    if nilai(n): berkas[nilai(n)] = list(b)
    else: o.append(b.decode('utf-8', 'replace') if b[:5] == b'-----' or b.isascii() else b.decode('latin1'))
def sandi():
    v = nilai('-pass') or nilai('-k') or nilai('-passin') or nilai('-passout')
    if v is None: raise Salah('kata sandinya belum diberi; tambahkan -pass pass:katasandi')
    return (v[5:] if v.startswith('pass:') else v).encode()
def privat(n):
    try: return S.load_pem_private_key(isi(n), None)
    except TypeError: return S.load_pem_private_key(isi(n), sandi())
    except ValueError: raise Salah(f'Could not find private key from {n}')
def pem(x, f=S.PrivateFormat.PKCS8): return x.private_bytes(S.Encoding.PEM, f, S.NoEncryption())
def pub(x): return x.public_bytes(S.Encoding.PEM, S.PublicFormat.SubjectPublicKeyInfo)
KURVA = {'P-256': ec.SECP256R1, 'prime256v1': ec.SECP256R1, 'secp256r1': ec.SECP256R1, 'P-384': ec.SECP384R1, 'secp384r1': ec.SECP384R1, 'P-521': ec.SECP521R1, 'secp256k1': ec.SECP256K1}
def buat(jenis, opsi):
    j = jenis.lower()
    if j.startswith('rsa'):
        n = int(j.split(':')[1]) if ':' in j else 2048
        for x in opsi:
            if x.startswith('rsa_keygen_bits:'): n = int(x.split(':')[1])
        return rsa.generate_private_key(65537, n)
    if j == 'ec':
        c = [x.split(':')[1] for x in opsi if x.startswith('ec_paramgen_curve:')]
        if not c: raise Salah('kurvanya belum dipilih; tambahkan -pkeyopt ec_paramgen_curve:P-256')
        return ec.generate_private_key(KURVA[c[0]]())
    if j == 'ed25519': return ed25519.Ed25519PrivateKey.generate()
    raise Salah('Algorithm ' + jenis + ' not found')
opsi = [a[i + 1] for i, x in enumerate(a[:-1]) if x == '-pkeyopt']
H = hashes.SHA512() if '-sha512' in a else hashes.SHA384() if '-sha384' in a else hashes.SHA256()
NAMA = {'C': N.COUNTRY_NAME, 'ST': N.STATE_OR_PROVINCE_NAME, 'L': N.LOCALITY_NAME, 'O': N.ORGANIZATION_NAME, 'OU': N.ORGANIZATIONAL_UNIT_NAME, 'CN': N.COMMON_NAME}
BALIK = {v: q for q, v in NAMA.items()}
def tulisNama(n): return ', '.join(BALIK.get(x.oid, x.oid.dotted_string) + '=' + x.value for x in n)
def waktu(t): return t.strftime('%b ') + str(t.day).rjust(2) + t.strftime(' %H:%M:%S %Y GMT')
def san(c):
    try: v = c.extensions.get_extension_for_class(x509.SubjectAlternativeName).value
    except x509.ExtensionNotFound: return None
    return ', '.join(('DNS:' if isinstance(x, x509.DNSName) else 'IP Address:') + str(x.value) for x in v)
def verifikasi(kp, t, d):
    if isinstance(kp, rsa.RSAPublicKey): kp.verify(t, d, AP.PKCS1v15(), H)
    elif isinstance(kp, ec.EllipticCurvePublicKey): kp.verify(t, d, ec.ECDSA(H))
    else: kp.verify(t, d)
try:
    c = a[0]
    if c in ('genpkey', 'genrsa'):
        x = buat('rsa:' + (a[-1] if a[-1].isdigit() else '2048') if c == 'genrsa' else nilai('-algorithm', 'RSA'), opsi); keluar(pem(x))
    elif c in ('pkey', 'rsa', 'ec'):
        if '-pubin' in a: x = S.load_pem_public_key(isi(nilai('-in')))
        else: q = privat(nilai('-in')); x = q.public_key()
        if '-text' in a: o.append(('Public-Key' if '-pubin' in a else 'Private-Key') + f': ({x.key_size} bit)\\n')
        if '-noout' not in a: keluar(pub(x) if '-pubout' in a or '-pubin' in a else pem(q))
    elif c == 'dgst':
        d = isi(next((x for i, x in list(enumerate(a))[:0:-1] if x[0] != '-' and a[i - 1] not in ('-sign', '-verify', '-signature', '-out')), None))
        if '-sign' in a:
            x = privat(nilai('-sign'))
            t = x.sign(d, AP.PKCS1v15(), H) if isinstance(x, rsa.RSAPrivateKey) else x.sign(d, ec.ECDSA(H)) if isinstance(x, ec.EllipticCurvePrivateKey) else x.sign(d)
            keluar(t)
        else:
            try: verifikasi(S.load_pem_public_key(isi(nilai('-verify'))), isi(nilai('-signature')), d); o.append('Verified OK\\n')
            except InvalidSignature: o.append('Verification failure\\n'); k = 1
    elif c == 'enc':
        m = next((x[1:] for x in a if x.startswith('-aes-')), None)
        if not m: raise Salah('di sini baru ada -aes-128-cbc, -aes-192-cbc, -aes-256-cbc, dan -aes-256-ctr')
        n = int(m.split('-')[1]) // 8; buka = '-d' in a; b = isi(nilai('-in')); b64 = '-a' in a or '-base64' in a
        if buka and b64: b = base64.b64decode(b)
        if '-pbkdf2' not in a: e.append('*** WARNING : deprecated key derivation used.\\nUsing -iter or -pbkdf2 would be better.\\n')
        garam = os.urandom(8)
        if buka:
            if b[:8] != b'Salted__': raise Salah('bad magic number')
            garam, b = b[8:16], b[16:]
        if '-pbkdf2' in a or '-iter' in a: kunci = PBKDF2HMAC(hashes.SHA256(), n + 16, garam, int(nilai('-iter', 10000))).derive(sandi())
        else:
            import hashlib
            kunci = t = b''
            while len(kunci) < n + 16: t = hashlib.sha256(t + sandi() + garam).digest(); kunci += t
        cp = Cipher(A.AES(kunci[:n]), M.CTR(kunci[n:n + 16]) if m.endswith('ctr') else M.CBC(kunci[n:n + 16])); blok = m.endswith('cbc')
        if buka:
            u = cp.decryptor(); h = u.update(b) + u.finalize()
            if blok:
                p = P.PKCS7(128).unpadder()
                try: h = p.update(h) + p.finalize()
                except ValueError: raise Salah('bad decrypt')
            keluar(h)
        else:
            if blok: p = P.PKCS7(128).padder(); b = p.update(b) + p.finalize()
            u = cp.encryptor(); h = b'Salted__' + garam + u.update(b) + u.finalize()
            keluar(base64.encodebytes(h) if b64 else h)
    elif c == 'req':
        if '-x509' not in a: raise Salah('di sini baru ada req -x509 (sertifikat yang ditandatangani sendiri)')
        x = buat(nilai('-newkey'), opsi) if '-newkey' in a else privat(nilai('-key'))
        if '-newkey' in a: berkas[nilai('-keyout', 'privkey.pem')] = list(pem(x))
        s = nilai('-subj')
        if not s: raise Salah('di sini -subj wajib, misalnya -subj "/O=Contoh/CN=contoh.test"')
        n = x509.Name([x509.NameAttribute(NAMA[q.split('=')[0]], q.split('=', 1)[1]) for q in s.split('/') if q])
        w = datetime.datetime.now(datetime.timezone.utc)
        b = x509.CertificateBuilder().subject_name(n).issuer_name(n).public_key(x.public_key()).serial_number(x509.random_serial_number()).not_valid_before(w).not_valid_after(w + datetime.timedelta(days=int(nilai('-days', 30)))).add_extension(x509.BasicConstraints(True, None), True)
        for i, y in enumerate(a[:-1]):
            if y == '-addext' and a[i + 1].startswith('subjectAltName='): b = b.add_extension(x509.SubjectAlternativeName([x509.DNSName(z[4:]) if z.startswith('DNS:') else x509.IPAddress(ipaddress.ip_address(z.split(':', 1)[1])) for z in a[i + 1][15:].replace(' ', '').split(',')]), False)
        t = b.sign(x, None if isinstance(x, ed25519.Ed25519PrivateKey) else H); keluar(t.public_bytes(S.Encoding.PEM))
    elif c == 'x509':
        t = x509.load_pem_x509_certificate(isi(nilai('-in'))); q = t.public_key()
        for y in a[1:]:
            if y == '-subject': o.append('subject=' + tulisNama(t.subject) + '\\n')
            elif y == '-issuer': o.append('issuer=' + tulisNama(t.issuer) + '\\n')
            elif y == '-serial': o.append(f'serial={t.serial_number:X}\\n')
            elif y == '-pubkey': o.append(pub(q).decode())
            elif y == '-fingerprint': o.append('sha256 Fingerprint=' + t.fingerprint(hashes.SHA256()).hex(':').upper() + '\\n')
            elif y in ('-dates', '-startdate', '-enddate'):
                if y != '-enddate': o.append('notBefore=' + waktu(t.not_valid_before_utc) + '\\n')
                if y != '-startdate': o.append('notAfter=' + waktu(t.not_valid_after_utc) + '\\n')
            elif y == '-ext' and 'subjectAltName' in nilai('-ext'): o.append('X509v3 Subject Alternative Name: \\n    ' + san(t) + '\\n' if san(t) else 'No extensions matching\\n')
            elif y == '-checkend':
                habis = (t.not_valid_after_utc - datetime.datetime.now(datetime.timezone.utc)).total_seconds() < int(nilai('-checkend')); k = 1 if habis else 0
                o.append('Certificate will ' + ('' if habis else 'not ') + 'expire\\n')
            elif y == '-text':
                r = isinstance(q, rsa.RSAPublicKey)
                o.append(f'Certificate:\\n    Data:\\n        Version: 3 (0x2)\\n        Serial Number:\\n            {t.serial_number:x}\\n        Signature Algorithm: {"sha256WithRSAEncryption" if r else "ecdsa-with-SHA256" if isinstance(q, ec.EllipticCurvePublicKey) else "ED25519"}\\n        Issuer: {tulisNama(t.issuer)}\\n        Validity\\n            Not Before: {waktu(t.not_valid_before_utc)}\\n            Not After : {waktu(t.not_valid_after_utc)}\\n        Subject: {tulisNama(t.subject)}\\n        Subject Public Key Info:\\n            Public Key Algorithm: {"rsaEncryption" if r else "id-ecPublicKey"}\\n                Public-Key: ({getattr(q, "key_size", 253)} bit)\\n' + ('' if r or not hasattr(q, 'curve') else '                ASN1 OID: prime256v1\\n                NIST CURVE: P-256\\n' if q.curve.name == 'secp256r1' else f'                ASN1 OID: {q.curve.name}\\n') + ('        X509v3 extensions:\\n            X509v3 Subject Alternative Name: \\n                ' + san(t) + '\\n' if san(t) else ''))
        if '-noout' not in a: keluar(t.public_bytes(S.Encoding.PEM))
    elif c == 'verify':
        t = x509.load_pem_x509_certificate(isi(a[-1])); i = x509.load_pem_x509_certificate(isi(nilai('-CAfile'))) if '-CAfile' in a else None
        try:
            if i is None: raise ValueError
            t.verify_directly_issued_by(i); o.append(a[-1] + ': OK\\n')
        except Exception: e.append(tulisNama(t.subject) + '\\nerror 18 at 0 depth lookup: self-signed certificate\\nerror ' + a[-1] + ': verification failed\\n'); k = 2
    elif c == 'pkeyutl':
        d = isi(nilai('-in')); oaep = 'rsa_padding_mode:oaep' in opsi; pd = AP.OAEP(AP.MGF1(hashes.SHA256()), hashes.SHA256(), None) if oaep else AP.PKCS1v15()
        keluar(S.load_pem_public_key(isi(nilai('-inkey'))).encrypt(d, pd) if '-encrypt' in a else privat(nilai('-inkey')).decrypt(d, pd))
except Salah as x: e.append(f'{a[0]}: {x}\\n'); k = 1
except (KeyError, ValueError, TypeError, IndexError) as x: e.append(f'{a[0]}: pilihannya tidak dikenali di terminal ini ({x})\\n'); k = 1
print(json.dumps({'o': ''.join(o), 'e': ''.join(e), 'k': k, 'berkas': berkas}))
`;
  daftar.openssl = async function (a, os, ctx) {
    const apa = a[0], ambil = async function () { const f = a.filter(function (x, i) { return i && x[0] !== '-' && a[i - 1] !== '-out'; }).pop(); return f && !/^\d+$/.test(f) ? [f, await ctx.fs.readFileBuffer(urai(ctx.cwd, f))] : ['stdin', new TextEncoder().encode(ctx.stdin || '')]; };
    const heks = function (b) { return Array.from(new Uint8Array(b), function (x) { return x.toString(16).padStart(2, '0'); }).join(''); };
    if (apa === 'version') return 'OpenSSL 3.0.13 30 Jan 2024\n';
    if (apa === 'rand') { const b = crypto.getRandomValues(new Uint8Array(Math.min(4096, Number(a[a.length - 1]) || 16))); return (a.indexOf('-hex') !== -1 ? heks(b) : btoa(String.fromCharCode.apply(null, b))) + '\n'; }
    const lewatPython = async function () {
      const b = {};
      for (const x of a) { const p = urai(ctx.cwd, x); if (/^[\w./-]+$/.test(x) && x[0] !== '-' && await ctx.fs.exists(p)) b[x] = Array.from(await ctx.fs.readFileBuffer(p)); }
      const r = await jalankan('python', OPENSSL, JSON.stringify({ a: a, b: b, masuk: ctx.stdin || '' }), {}, ctx);
      if (r.e) return { e: r.e, k: 1 };
      const h = JSON.parse(r.o);
      for (const n of Object.keys(h.berkas)) { await ctx.fs.writeFile(urai(ctx.cwd, n), Uint8Array.from(h.berkas[n])); if (/PRIVATE KEY/.test(String.fromCharCode.apply(null, h.berkas[n].slice(0, 40)))) await ctx.fs.chmod(urai(ctx.cwd, n), 0o600); }
      return h;
    };
    if (apa === 'dgst' && /(^| )-(sign|verify) /.test(a.join(' '))) return lewatPython();
    if (apa === 'dgst' || /^sha/.test(apa || '')) {
      const n = (a.join(' ').match(/sha(1|256|384|512)/) || ['', '256'])[1], f = await ambil();
      if (!crypto.subtle) throw gagal('openssl: hash hanya tersedia lewat alamat https atau localhost.');
      return 'SHA' + (n === '1' ? '1' : '2-' + n) + '(' + f[0] + ')= ' + heks(await crypto.subtle.digest('SHA-' + n, f[1])) + '\n';
    }
    if (!/^(req|x509|genpkey|genrsa|pkey|rsa|ec|enc|pkeyutl|verify)$/.test(apa || '')) throw gagal('openssl: di sini ada: version, rand, dgst, genpkey, genrsa, pkey, rsa, enc, req -x509, x509, verify, pkeyutl');
    return lewatPython();
  };

  /* ---------- Bahasa pemrograman: dijalankan js/mesin.js ---------- */
  /** Isi folder kerja sebagai { nama: teks }, supaya program bisa membaca berkas dan modul di sebelahnya. */
  async function isiFolder(ctx) {
    const h = {};
    let n = 0, besarnya = 0;
    const jelajah = async function (p, awal) {
      for (const x of await ctx.fs.readdir(p)) {
        if (n > 250 || besarnya > 1.5e6 || /^(\.git|node_modules|vendor|\.simpan)$/.test(x)) continue;
        const q = (p === '/' ? '' : p) + '/' + x, st = await ctx.fs.stat(q).catch(function () { return null; });
        if (!st) continue;
        if (st.isDirectory) { await jelajah(q, awal + x + '/'); continue; }
        const isi = await ctx.fs.readFile(q).catch(function () { return null; });
        if (isi === null) continue;
        h[awal + x] = isi;
        n++;
        besarnya += isi.length;
      }
    };
    await jelajah(ctx.cwd, '');
    return h;
  }
  /** Berkas yang ditulis, diubah, atau dihapus programnya. */
  async function kembalikan(ctx, ubah) {
    for (const n of Object.keys(ubah || {})) {
      const p = urai(ctx.cwd, n);
      if (ubah[n] === null) await ctx.fs.rm(p, { force: true });
      else { if (!(await ctx.fs.exists(induk(p)))) await ctx.fs.mkdir(induk(p), { recursive: true }); await ctx.fs.writeFile(p, ubah[n]); }
    }
  }
  async function jalankan(bahasa, kode, masukan, tambahan, ctx) {
    await Muat.modul('mesin');
    let o = '', e = '', h = null;
    const lama = tambahan && tambahan.berkas ? Object.assign({}, tambahan.berkas) : null;
    try {
      h = await Mesin.jalan(Object.assign({ bahasa: bahasa, kode: kode, masukan: masukan || '', dalam: true, bisu: true }, tambahan), {
        status: function () {}, teks: function (s) { o += s; }, galat: function (s) { e += s + '\n'; }, catatan: function (s) { e += bahasa === 'sql' ? s + '\n' : ''; }
      });
    } catch (x) { e += x.message + '\n'; }
    if (lama && h && h.berkas) {
      const ubah = h.berkas;
      if (bahasa === 'js') Object.keys(lama).forEach(function (n) { if (ubah[n] === lama[n]) delete ubah[n]; else if (!(n in ubah)) ubah[n] = null; });
      await kembalikan(ctx, ubah);
    }
    return { o: o, e: e, k: e && bahasa !== 'sql' ? 1 : 0 };
  }
  async function isiBerkas(ctx, n, pesan) { try { return await ctx.fs.readFile(urai(ctx.cwd, n)); } catch (x) { throw gagal(pesan, 2); } }
  /** Program yang membaca masukan, tetapi tidak diberi apa-apa: minta jawabannya dulu. */
  async function masukanProgram(os, ctx, bahasa, kode) {
    if (ctx.stdin || !os.tanya || !Jalankan.butuhMasukan(bahasa, kode)) return ctx.stdin || '';
    return os.tanya();
  }
  async function jalankanBerkas(os, ctx, bahasa, a, pesan, jadi) {
    const p = urai(ctx.cwd, a[0]), kode = jadi || await isiBerkas(ctx, a[0], pesan), berkas = await isiFolder(ctx), dekat = ctx.cwd === '/' ? '/' : ctx.cwd + '/';
    const n = p.indexOf(dekat) === 0 ? p.slice(dekat.length) : nama(p);
    berkas[n] = kode;
    return jalankan(bahasa, kode, await masukanProgram(os, ctx, bahasa, kode), { berkas: berkas, nama: n, folder: ctx.cwd, argumen: a.slice(1) }, ctx);
  }
  const PAKET_PY = 'numpy pandas matplotlib scipy scikit-learn sympy networkx pillow requests beautifulsoup4 cryptography statsmodels'.split(' ');
  daftar.python3 = async function (a, os, ctx) {
    while (/^-[IuBEsS]+$/.test(a[0] || '')) a = a.slice(1);
    if (a[0] === '--version' || a[0] === '-V') return 'Python 3.14.0\n';
    if (a[0] === '-c') return jalankan('python', a[1] || '', ctx.stdin, { berkas: await isiFolder(ctx), nama: '-c', argumen: a.slice(2) }, ctx);
    if (a[0] === '-m' && a[1] === 'http.server') return peladen(os, ctx, a[2] || '8000', 'python3 -m http.server ' + (a[2] || '8000'), 'Serving HTTP on 0.0.0.0 port ' + (a[2] || '8000') + ' (http://localhost:' + (a[2] || '8000') + '/) ...\n', statis(os, ctx, ctx.cwd, 'SimpleHTTP/0.6 Python/3.14.0'));
    if (a[0] === '-m' && a[1] === 'json.tool') { try { return JSON.stringify(JSON.parse(a[2] ? await isiBerkas(ctx, a[2], 'berkas tidak ada') : ctx.stdin), null, 4) + '\n'; } catch (x) { throw gagal(x.perintah ? x.message : 'Expecting value: isinya bukan JSON yang benar'); } }
    if (a[0] === '-m' && a[1] === 'venv') { const f = urai(ctx.cwd, a[2] || '.venv'); await ctx.fs.mkdir(f + '/bin', { recursive: true }); await ctx.fs.writeFile(f + '/bin/activate', 'export VIRTUAL_ENV=' + f + '\n'); await ctx.fs.writeFile(f + '/pyvenv.cfg', 'home = /usr/bin\nversion = 3.14.0\n'); return ''; }
    if (a[0] === '-m' && a[1] === 'pip') return daftar.pip(a.slice(2), os, ctx);
    if (a[0] === '-m') throw gagal('Di sini baru ada: python3 -m http.server, -m json.tool, -m venv, -m pip');
    if (!a.length || a[0] === '-') {
      if (!ctx.stdin) throw gagal('Mode tanya jawab Python belum ada di sini.\nPakai: python3 berkas.py, atau python3 -c "print(1 + 1)"');
      return jalankan('python', ctx.stdin, '', { berkas: await isiFolder(ctx), nama: '-', argumen: a.slice(1) }, ctx);
    }
    return jalankanBerkas(os, ctx, 'python', a, "python3: can't open file '" + urai(ctx.cwd, a[0]) + "': [Errno 2] No such file or directory");
  };
  daftar.python = daftar.python3;
  daftar.pip = async function (a) {
    if (a[0] === 'list') return kiri('Package', 18) + 'Version\n' + '-'.repeat(17) + ' -------\n' + PAKET_PY.map(function (n) { return kiri(n, 18) + 'tersedia\n'; }).join('');
    if (a[0] !== 'install') return 'Usage: pip install <paket> | pip list\n';
    const n = a.slice(1).filter(function (x) { return x[0] !== '-'; });
    const lain = n.filter(function (x) { return PAKET_PY.indexOf(x.split(/[=<>]/)[0].toLowerCase()) === -1; });
    if (lain.length) throw gagal('Paket ' + lain.join(', ') + ' tidak tersedia di terminal ini.\nYang ada: ' + PAKET_PY.join(', '));
    return n.map(function (x) { return 'Requirement already satisfied: ' + x + '\n'; }).join('');
  };
  daftar.pip3 = daftar.pip;
  daftar.node = async function (a, os, ctx) {
    if (a[0] === '-v' || a[0] === '--version') return 'v22.21.0\n';
    if (a[0] === '-e' || a[0] === '-p') return jalankan('js', a[0] === '-p' ? 'console.log(' + a[1] + ')' : a[1] || '', ctx.stdin, { berkas: await isiFolder(ctx) }, ctx);
    if (!a.length) throw gagal('Pakai: node berkas.js atau node -e "kode"');
    const hilang = "Error: Cannot find module '" + urai(ctx.cwd, a[0]) + "'";
    if (!/\.m?ts$/.test(a[0])) return jalankanBerkas(os, ctx, 'js', a, hilang);
    // Node.js hanya menghapus tipenya, tanpa memeriksa. Yang tidak bisa sekadar dihapus ditolak.
    const h = await kompilasiTs(ctx, a[0], hilang, true), x = h.salah.find(function (s) { return /TS1294/.test(s); });
    if (x) throw gagal('SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: ' + x.replace(/ - error TS1294:.*/, '') + ' memakai tulisan yang tidak bisa sekadar dihapus (enum, namespace, atau private di constructor).');
    return jalankanBerkas(os, ctx, 'js', a, hilang, h.js || ' ');
  };
  /** { js, salah } dari kompilator TypeScript yang sama dengan halaman Coba kode. */
  async function kompilasiTs(ctx, n, pesan, hapusTipe) {
    const kode = await isiBerkas(ctx, n, pesan), diam = function () {};
    await Muat.modul('mesin');
    const h = await Mesin.jalan({ bahasa: 'ts', kode: kode, periksa: true, hapusTipe: hapusTipe, dalam: true, bisu: true }, { status: diam, teks: diam, galat: diam });
    return { js: h.js, salah: h.salah.map(function (s) { return s.replace(/^main\.ts/, n); }) };
  }
  daftar.tsc = async function (a, os, ctx) {
    if (/^(-v|--version)$/.test(a[0] || '')) return 'Version 6.0.3\n';
    const n = a.find(function (x) { return /\.[mc]?tsx?$/.test(x); });
    if (!n) throw gagal('Di sini tsc memeriksa satu berkas setiap kali.\nPakai: tsc --noEmit berkas.ts, atau tsc berkas.ts untuk membuat berkas.js');
    const h = await kompilasiTs(ctx, n, "error TS6053: File '" + n + "' not found."), b = h.salah.length;
    if (a.indexOf('--noEmit') === -1) await ctx.fs.writeFile(urai(ctx.cwd, n).replace(/\.([mc]?)tsx?$/, '.$1js'), h.js);
    return { o: b ? h.salah.join('\n') + '\n\nFound ' + b + ' error' + (b > 1 ? 's' : '') + ' in ' + n + '\n' : '', e: '', k: b ? 2 : 0 };
  };
  /** Bahasa yang satu perintahnya mengompilasi sekaligus menjalankan. */
  function langsung(bahasa, kata) {
    return async function (a, os, ctx) {
      if (a[0] === 'run') a = a.slice(1);
      if (!a[0]) throw gagal('Tulis juga nama berkasnya, misalnya: ' + kata);
      const kode = await isiBerkas(ctx, a[0], a[0] + ': No such file or directory');
      return jalankan(bahasa, kode, await masukanProgram(os, ctx, bahasa, kode), {}, ctx);
    };
  }
  daftar.go = langsung('go', 'go run main.go');
  daftar.dart = langsung('dart', 'dart run main.dart');
  daftar.cargo = async function (a, os, ctx) {
    if (a[0] === 'new') { const f = urai(ctx.cwd, a[1] || 'proyek'); await ctx.fs.mkdir(f + '/src', { recursive: true }); await ctx.fs.writeFile(f + '/Cargo.toml', '[package]\nname = "' + nama(f) + '"\nversion = "0.1.0"\nedition = "2024"\n\n[dependencies]\n'); await ctx.fs.writeFile(f + '/src/main.rs', 'fn main() {\n    println!("Hello, world!");\n}\n'); return '    Creating binary (application) `' + nama(f) + '` package\n'; }
    if (['run', 'build', 'check'].indexOf(a[0]) === -1) return 'Usage: cargo new NAMA | cargo run | cargo build | cargo check\n';
    const r = await jalankan('rust', await isiBerkas(ctx, 'src/main.rs', 'error: could not find `Cargo.toml` in `' + ctx.cwd + '` or any parent directory'), ctx.stdin, {}, ctx);
    return { o: a[0] === 'run' ? r.o : '', e: (/^Gagal/.test(r.e) ? '' : '    Finished `dev` profile target(s)\n' + (a[0] === 'run' ? '     Running `target/debug/' + nama(ctx.cwd) + '`\n' : '')) + r.e, k: r.k };
  };

  /* gcc, g++, dan javac. Berkas .o, .a, dan program jadinya menyimpan sumbernya; kompilasinya
     sendiri sungguhan, dikerjakan Compiler Explorer. */
  const OBJEK = '\x7fELF (tiruan)\n';
  const kemas = function (x) { return btoa(unescape(encodeURIComponent(JSON.stringify(x)))); };
  const buka = function (s) { return JSON.parse(decodeURIComponent(escape(atob(s)))); };
  async function bangun(t) { await Muat.modul('mesin'); try { return await Mesin.bangun(t); } catch (x) { throw gagal(x.message); } }
  function kompilator(bahasa, apa) {
    return async function (a, os, ctx) {
      if (a[0] === '--version' || a[0] === '-v') return apa + ' (Ubuntu) 15.3.0\nCopyright (C) 2025 Free Software Foundation, Inc.\n';
      let keluar = '', tahap = 'jadi';
      const opsi = [], folder = [], sumber = [], jadi = { bahasa: bahasa, sumber: [], berkas: {}, opsi: '' };
      const gabung = function (x) { Object.assign(jadi.berkas, x.berkas); x.sumber.forEach(function (n) { if (jadi.sumber.indexOf(n) === -1) jadi.sumber.push(n); }); };
      const pustaka = [];
      for (let i = 0; i < a.length; i++) {
        const x = a[i];
        if (x === '-o') keluar = a[++i];
        else if (x === '-c') tahap = 'objek'; else if (x === '-S') tahap = 'asm'; else if (x === '-E') tahap = 'pra';
        else if (x === '-L') folder.push(a[++i]); else if (/^-L./.test(x)) folder.push(x.slice(2));
        else if (/^-l/.test(x)) pustaka.push([x.slice(2), sumber.length]);
        else if (x[0] === '-') { if (/^-(D|W|O|I|g|std=|f|U|m|pedantic|w$|pthread)/.test(x)) opsi.push(x === '-D' || x === '-I' ? x + a[++i] : x); }
        else sumber.push(x);
      }
      if (!sumber.length) throw gagal(apa + ': fatal error: no input files\ncompilation terminated.');
      const semua = await isiFolder(ctx), kepala = {};
      Object.keys(semua).forEach(function (n) { if (/\.(h|hpp|hh|inc)$/.test(n)) kepala[n] = semua[n]; });
      const asli = [];
      for (const n of sumber) {
        const isi = await isiBerkas(ctx, n, apa + ': error: ' + n + ': No such file or directory\n' + apa + ': fatal error: no input files');
        if (isi.indexOf(OBJEK) === 0) { gabung(buka(isi.slice(OBJEK.length))); continue; }
        const b = nama(n);
        asli.push(n);
        gabung({ berkas: Object.assign({ [b]: isi }, kepala), sumber: [b] });
      }
      for (const p of pustaka) {
        for (const f of folder) {
          const isi = await ctx.fs.readFile(urai(ctx.cwd, f + '/lib' + p[0] + '.a')).catch(function () { return ''; });
          if (isi && p[1]) gabung(buka(isi.slice(OBJEK.length)));       // pustaka di depan objeknya tidak terpakai, sama seperti aslinya
        }
      }
      const teksOpsi = opsi.map(kutip).join(' ');
      jadi.opsi = teksOpsi;
      if (tahap !== 'jadi') {
        let o = '', e = '', k = 0;
        for (const n of asli) {
          const b = nama(n), r = await bangun({ bahasa: bahasa, berkas: Object.assign({}, kepala, { [b]: jadi.berkas[b] }), sumber: [b], opsi: teksOpsi, tahap: tahap });
          if (r.pesan) e += r.pesan + '\n';
          if (!r.ok) { k = 1; continue; }
          if (tahap === 'pra') { if (keluar) await ctx.fs.writeFile(urai(ctx.cwd, keluar), r.isi); else o += r.isi; }
          else if (tahap === 'asm') await ctx.fs.writeFile(urai(ctx.cwd, keluar || b.replace(/\.\w+$/, '.s')), r.isi);
          else await ctx.fs.writeFile(urai(ctx.cwd, keluar || b.replace(/\.\w+$/, '.o')), OBJEK + kemas({ bahasa: bahasa, sumber: [b], berkas: Object.assign({}, kepala, { [b]: jadi.berkas[b] }), simbol: r.simbol }));
        }
        return { o: o, e: e, k: k };
      }
      const r = await bangun(Object.assign({ tahap: 'jadi' }, jadi));
      if (r.ok) {
        const p = urai(ctx.cwd, keluar || 'a.out');
        await ctx.fs.writeFile(p, '#!/bin/bash\n# Program hasil kompilasi (tiruan). Isi aslinya kode mesin.\njalankan-hasil ' + kemas(jadi) + ' "$@"\n');
        await ctx.fs.chmod(p, 0o755);
      }
      return { o: '', e: r.pesan ? r.pesan + '\n' : '', k: r.ok ? 0 : 1 };
    };
  }
  daftar.gcc = daftar.cc = daftar.clang = kompilator('c', 'gcc');
  daftar['g++'] = kompilator('cpp', 'g++');
  daftar.ar = async function (a, os, ctx) {
    const h = { sumber: [], berkas: {}, simbol: [] };
    for (const n of a.slice(2)) { const x = buka((await isiBerkas(ctx, n, 'ar: ' + n + ': No such file or directory')).slice(OBJEK.length)); Object.assign(h.berkas, x.berkas); h.sumber = h.sumber.concat(x.sumber); h.simbol = h.simbol.concat(x.simbol || []); }
    await ctx.fs.writeFile(urai(ctx.cwd, a[1]), OBJEK + kemas(h));
    return '';
  };
  daftar.nm = async function (a, os, ctx) {
    const n = a[a.length - 1], isi = await isiBerkas(ctx, n, "nm: '" + n + "': No such file");
    if (isi.indexOf(OBJEK)) throw gagal('nm: ' + n + ': file format not recognized');
    return (buka(isi.slice(OBJEK.length)).simbol || []).sort(function (x, y) { return x[1] < y[1] ? -1 : 1; }).map(function (x) { return (x[0] === 'U' ? ' '.repeat(16) : '0'.repeat(16)) + ' ' + x[0] + ' ' + x[1] + '\n'; }).join('');
  };
  async function jalankanHasil(os, ctx, x, argumen) {
    const kode = x.sumber.map(function (n) { return x.berkas[n]; }).join('\n');
    const r = await bangun(Object.assign({}, x, { tahap: 'jalan', argumen: argumen, masukan: await masukanProgram(os, ctx, x.bahasa, kode) }));
    if (r.lama) return { o: r.keluar, e: r.salah + 'Dihentikan server karena terlalu lama. Mungkin ada perulangan yang tidak pernah selesai.\n', k: 124 };
    return { o: r.keluar && r.kode !== undefined && !/\n$/.test(r.keluar) ? r.keluar + '\n' : r.keluar, e: (r.salah ? r.salah + '\n' : '') + (r.kode === 139 ? 'Segmentation fault (core dumped)\n' : r.kode === 136 ? 'Floating point exception (core dumped)\n' : r.kode === 134 ? 'Aborted (core dumped)\n' : ''), k: r.kode };
  }
  daftar['jalankan-hasil'] = function (a, os, ctx) { return jalankanHasil(os, ctx, buka(a[0]), a.slice(1)); };
  function kelasUtama(s) { return s.replace(/^public\s+(?=(?:(?:final|abstract|sealed)\s+)*(?:class|interface|record|enum)\b)/gm, ''); }
  async function bahanJava(ctx, sumber) {
    const semua = await isiFolder(ctx), berkas = {};
    Object.keys(semua).forEach(function (n) { if (/^[^/]+\.java$/.test(n)) berkas[n] = semua[n]; });
    const n = sumber.find(function (x) { return /\bvoid\s+main\s*\(/.test(berkas[x] || ''); }) || sumber[0];
    berkas[n] = kelasUtama(berkas[n]);                // berkas utamanya berganti nama di server
    return { bahasa: 'java', berkas: berkas, sumber: [n], opsi: '' };
  }
  daftar.javac = async function (a, os, ctx) {
    if (/^--?version$/.test(a[0] || '')) return 'javac 27\n';
    const s = a.filter(function (x) { return x[0] !== '-'; });
    if (!s.length) throw gagal('error: no source files');
    for (const n of s) await isiBerkas(ctx, n, 'error: file not found: ' + n);
    let e = '', k = 0;
    for (const n of s.length > 1 ? [(await bahanJava(ctx, s)).sumber[0]] : s) {
      const x = await bahanJava(ctx, [n]);
      const r = await bangun(Object.assign({ tahap: 'jadi' }, x, { berkas: s.length > 1 ? x.berkas : pilihJava(x.berkas, n) }));
      if (r.pesan) e += r.pesan + '\n';
      if (!r.ok) { k = 1; continue; }
      for (const f of s) for (const m of x.berkas[f].matchAll(/\b(?:class|interface|enum|record)\s+([A-Z]\w*)/g)) await ctx.fs.writeFile(urai(ctx.cwd, m[1] + '.class'), '\xca\xfe\xba\xbe (tiruan)\n' + kemas(Object.assign({}, x, { utama: f })));
    }
    return { o: '', e: e, k: k };
  };
  /** Berkas .java lain hanya disertakan kalau kelasnya disebut, supaya galat di berkas lain tidak ikut muncul. */
  function pilihJava(berkas, n) {
    const h = { [n]: berkas[n] };
    const tambah = function (isi) { Object.keys(berkas).forEach(function (x) { if (!(x in h) && new RegExp('\\b' + x.replace(/\.java$/, '') + '\\b').test(isi)) { h[x] = berkas[x]; tambah(berkas[x]); } }); };
    tambah(berkas[n]);
    return h;
  }
  daftar.java = async function (a, os, ctx) {
    if (/^--?version$/.test(a[0] || '')) return 'openjdk 27 2026-09-15\n';
    if (!a[0]) throw gagal('Usage: java [options] <mainclass> [args...]');
    if (/\.java$/.test(a[0])) { await isiBerkas(ctx, a[0], 'error: file not found: ' + a[0]); const x = await bahanJava(ctx, [a[0]]); x.berkas = pilihJava(x.berkas, a[0]); return jalankanHasil(os, ctx, x, a.slice(1)); }
    const s = await isiBerkas(ctx, a[0] + '.class', 'Error: Could not find or load main class ' + a[0] + '\nCaused by: java.lang.ClassNotFoundException: ' + a[0]);
    const x = buka(s.split('\n')[1]);
    if (!/\bvoid\s+main\s*\(/.test(x.berkas[x.utama])) throw gagal('Error: Main method not found in class ' + a[0] + ', please define the main method as:\n   public static void main(String[] args)');
    x.berkas[x.utama] = kelasUtama(x.berkas[x.utama]);
    return jalankanHasil(os, ctx, { bahasa: 'java', sumber: [x.utama], berkas: pilihJava(x.berkas, x.utama), opsi: '' }, a.slice(1));
  };

  /* ---------- Server web di terminal ---------- */
  /** Daftarkan server yang berjalan di belakang. jawab(permintaan) -> { kode, server, jenis, isi }. */
  function peladen(os, ctx, porta, cmd, pesan, jawab) {
    if (os.proses.some(function (p) { return String(p.porta) === String(porta); })) throw gagal('Failed to listen on localhost:' + porta + ' (reason: Address already in use)\nHentikan dulu yang lama: pkill -f ' + porta);
    const pid = ++os.pid, n = os.kerja.length + 1;
    os.proses.push({ pid: pid, ppid: 1233, user: os.user, cpu: 0.1, mem: 0.7, rss: 28400, tty: 'pts/0', stat: 'S', cmd: cmd, mulai: Date.now(), porta: Number(porta), jawab: jawab });
    os.kerja.push({ n: n, pid: pid, cmd: cmd });
    os.pidTerakhir = pid;
    return { o: '', e: pesan + '(servernya dibiarkan jalan di belakang supaya kamu bisa mengetik lagi.\n Lihat hasilnya: buka http://localhost:' + porta + '   Hentikan: kill %' + n + ')\n', k: 0 };
  }
  const JENIS = { html: 'text/html; charset=UTF-8', css: 'text/css', js: 'text/javascript', json: 'application/json', txt: 'text/plain', svg: 'image/svg+xml' };
  function statis(os, awal, akar, server) {
    return async function (m, ctx) {
      let p = urai(akar, '.' + decodeURIComponent(m.jalur));
      const st = await ctx.fs.stat(p).catch(function () { return null; });
      if (st && st.isDirectory) {
        if (await ctx.fs.exists(p + '/index.html')) p += '/index.html';
        else return { kode: 200, server: server, isi: '<!DOCTYPE HTML>\n<title>Directory listing for ' + m.jalur + '</title>\n<h1>Directory listing for ' + m.jalur + '</h1>\n<ul>\n' + (await ctx.fs.readdir(p)).map(function (n) { return '<li><a href="' + n + '">' + n + '</a></li>\n'; }).join('') + '</ul>\n' };
      } else if (!st) return { kode: 404, server: server, isi: '<h1>404 Not Found</h1>\n' };
      return { kode: 200, server: server, jenis: JENIS[p.split('.').pop()] || 'application/octet-stream', isi: await ctx.fs.readFile(p) };
    };
  }

  daftar.mysql = async function (a, os, ctx) {
    if (!os.layanan.mysql || !os.layanan.mysql.aktif) throw gagal("ERROR 2002 (HY000): Can't connect to local MySQL server through socket '/var/run/mysqld/mysqld.sock' (2)");
    const o = pilah(a, ['u', 'h', 'e', 'D']), db = o._[0] || o.D;
    const kode = (db ? 'USE ' + db + ';\n' : '') + (typeof o.e === 'string' ? o.e : ctx.stdin || '');
    if (typeof o.e === 'string' || (ctx.stdin || '').trim()) return jalankan('sql', kode, '', { lanjut: true });
    os.minta = { mode: 'mysql', db: db };
    return '';
  };
  daftar.nano = async function (a, os, ctx) {
    const n = a.filter(function (x) { return x[0] !== '-'; })[0];
    if (!n) throw gagal('Tulis juga nama berkasnya, misalnya: nano catatan.txt');
    const p = urai(ctx.cwd, n);
    let st = null;
    try { st = await ctx.fs.stat(p); } catch (x) { if (os.ditolak.has(p)) throw gagal('Error reading ' + n + ': Permission denied'); }
    if (st && st.isDirectory) throw gagal(n + ' is a directory');
    os.minta = { sunting: p, sebagai: os.user };
    return '';
  };
  daftar.vim = daftar.vi = daftar.code = daftar.gedit = daftar.nano;

  /* ---------- Docker (tiruan) ---------- */
  daftar.docker = async function (a, os, ctx) {
    if (!os.paket.has('docker.io')) throw gagal("Command 'docker' not found, but can be installed with:\nsudo apt install docker.io", 127);
    if (os.user !== 'root' && os.akun[os.user].grup.indexOf('docker') === -1) throw gagal('permission denied while trying to connect to the Docker daemon socket at unix:///var/run/docker.sock\nPakai sudo, atau masukkan dirimu ke grup docker: sudo usermod -aG docker ' + os.user);
    let apa = a[0], s = a.slice(1);
    if (apa === 'container' || apa === 'image') { apa = apa === 'image' && s[0] === 'ls' ? 'images' : s[0] === 'ls' ? 'ps' : s[0]; s = s.slice(1); }
    const o = pilah(s, apa === 'run' ? ['p', 'name', 'v', 'e', 'network', 'memory', 'm', 'cpus', 'w'] : apa === 'build' ? ['t', 'f'] : []);
    const cari = function (n) { const w = os.wadah.find(function (x) { return x.nama === n || x.id.indexOf(n) === 0; }); if (!w) throw gagal('Error response from daemon: No such container: ' + n); return w; };
    const citra = function (n) { return n.indexOf(':') === -1 ? n + ':latest' : n; };
    const tarik = function (n) { const c = citra(n); if (os.citra.indexOf(c) !== -1) return ''; os.citra.push(c); return "Unable to find image '" + c + "' locally\n" + c.split(':')[1] + ': Pulling from library/' + c.split(':')[0] + '\n' + heks6() + ': Pull complete\nStatus: Downloaded newer image for ' + c + '\n'; };
    const heks6 = function () { return Array.from({ length: 12 }, function () { return '0123456789abcdef'[acak(16)]; }).join(''); };
    if (apa === '--version' || apa === 'version') return 'Docker version 28.2.2, build e6534b4\n';
    if (apa === 'pull') return tarik(o._[0]).replace(/^Unable.*\n/, '') || citra(o._[0]) + ': Image is up to date\n';
    if (apa === 'stats') return 'CONTAINER ID   NAME               CPU %     MEM USAGE / LIMIT     PIDS\n' + os.wadah.filter(function (w) { return w.jalan; }).map(function (w) { return kiri(w.id, 15) + kiri(w.nama, 19) + kiri('0.00%', 10) + kiri('8.6MiB / 3.8GiB', 22) + '5\n'; }).join('') + (s.indexOf('--no-stream') === -1 ? '(di Docker sungguhan angkanya terus diperbarui sampai Ctrl+C)\n' : '');
    if (apa === 'images') return kiri('REPOSITORY', 14) + kiri('TAG', 10) + kiri('IMAGE ID', 15) + 'SIZE\n' + os.citra.map(function (c, i) { const p = c.split(':'); return kiri(p[0], 14) + kiri(p[1], 10) + kiri('9f2c' + (1000 + i * 37) + 'ab31', 15) + ({ nginx: '192MB', ubuntu: '78.1MB', 'hello-world': '10.1kB', mysql: '797MB', redis: '137MB' }[p[0]] || '145MB') + '\n'; }).join('');
    if (apa === 'ps') return kiri('CONTAINER ID', 15) + kiri('IMAGE', 14) + kiri('STATUS', 24) + kiri('PORTS', 24) + 'NAMES\n' + os.wadah.filter(function (w) { return w.jalan || o.a; }).map(function (w) { return kiri(w.id, 15) + kiri(w.citra, 14) + kiri(w.jalan ? 'Up ' + Math.max(1, Math.round((Date.now() - w.sejak) / 1000)) + ' seconds' : 'Exited (0)', 24) + kiri(w.porta && w.jalan ? '0.0.0.0:' + w.porta.replace(':', '->') + '/tcp' : '', 24) + w.nama + '\n'; }).join('');
    if (apa === 'run') {
      const n = o._[0];
      if (!n) throw gagal("docker: 'docker run' requires at least 1 argument");
      const h = tarik(n), w = { id: heks6(), citra: n, nama: typeof o.name === 'string' ? o.name : ['tekun', 'sigap', 'ceria', 'teliti'][acak(4)] + '_' + ['rusa', 'elang', 'komodo', 'badak'][acak(4)], porta: typeof o.p === 'string' ? o.p : '', jalan: !!o.d, sejak: Date.now() };
      if (os.wadah.some(function (x) { return x.nama === w.nama; })) throw gagal('docker: Error response from daemon: Conflict. The container name "/' + w.nama + '" is already in use.', 125);
      if (!o.rm || o.d) os.wadah.push(w);
      if (/^hello-world/.test(n)) return h + '\nHello from Docker!\nThis message shows that your installation appears to be working correctly.\n';
      if (o.d) return h + w.id + 'd41d8cd98f00b204e9800998ecf8427e9b2c1f0a77c4e5d6a1b2\n';
      const p = o._.slice(1);
      return p.length ? ctx.exec(p.map(kutip).join(' '), { cwd: '/' }).then(function (r) { return { o: h + r.stdout, e: r.stderr, k: r.exitCode }; }) : h;
    }
    if (apa === 'stop' || apa === 'start' || apa === 'restart') { const w = cari(o._[0]); w.jalan = apa !== 'stop'; w.sejak = Date.now(); return o._[0] + '\n'; }
    if (apa === 'rm') { const w = cari(o._[0]); if (w.jalan && !o.f) throw gagal('Error response from daemon: cannot remove container "' + w.nama + '": container is running: stop the container before removing or force remove'); os.wadah.splice(os.wadah.indexOf(w), 1); return o._[0] + '\n'; }
    if (apa === 'rmi') { const i = os.citra.indexOf(citra(o._[0])); if (i === -1) throw gagal('Error response from daemon: No such image: ' + citra(o._[0])); os.citra.splice(i, 1); return 'Untagged: ' + citra(o._[0]) + '\n'; }
    if (apa === 'logs') { cari(o._[0]); return '/docker-entrypoint.sh: Configuration complete; ready for start up\n'; }
    if (apa === 'exec') { cari(o._[0]); return ctx.exec(o._.slice(1).map(kutip).join(' '), { cwd: '/' }).then(function (r) { return { o: r.stdout, e: r.stderr, k: r.exitCode }; }); }
    if (apa === 'build') { const t = typeof o.t === 'string' ? citra(o.t) : 'tanpa-nama:latest'; const d = await isiBerkas(ctx, (o._[0] || '.') + '/Dockerfile', 'ERROR: failed to read dockerfile: open Dockerfile: no such file or directory'); const l = d.split('\n').filter(function (x) { return /^\s*[A-Z]+\s/.test(x); }); os.citra.push(t); return l.map(function (x, i) { return ' => [' + (i + 1) + '/' + l.length + '] ' + x.trim() + '\n'; }).join('') + ' => naming to docker.io/library/' + t + '\n'; }
    return "docker: perintah di sini: run, ps, stats, images, pull, stop, start, rm, rmi, logs, exec, build\n";
  };

  /* ---------- Bantuan ---------- */
  const KET = {
    'Berkas dan folder': { pwd: 'folder tempatmu sekarang', ls: 'daftar isi folder; -l rinci, -a termasuk yang tersembunyi', cd: 'pindah folder; cd .. naik, cd ~ pulang', mkdir: 'membuat folder; -p sekaligus induknya', touch: 'membuat berkas kosong', cp: 'menyalin; -r untuk folder', mv: 'memindah atau mengganti nama', rm: 'menghapus; -r untuk folder', cat: 'menampilkan isi berkas', head: 'baris-baris awal', tail: 'baris-baris akhir', nano: 'mengubah isi berkas', tree: 'susunan folder', find: 'mencari berkas', du: 'ukuran folder', tar: 'membungkus dan membuka arsip', ln: 'membuat tautan; -s simbolik' },
    'Teks': { grep: 'mencari baris; -i, -n, -r, -c', sort: 'mengurutkan; -n angka, -r terbalik', uniq: 'membuang baris berurutan yang sama; -c menghitung', wc: 'menghitung baris, kata, huruf', cut: 'mengambil kolom; -d pemisah, -f nomor', awk: 'mengolah kolom', sed: 'mengganti teks', tr: 'mengganti huruf', diff: 'membandingkan dua berkas', tee: 'menyimpan sekaligus menampilkan', jq: 'mengolah JSON' },
    'Izin dan pengguna': { chmod: 'mengubah izin; 755, u+x', chown: 'mengubah pemilik', whoami: 'siapa kamu', id: 'nomor pengguna dan grup', sudo: 'menjalankan sebagai root', useradd: 'menambah pengguna; -m dengan rumahnya', usermod: 'memasukkan ke grup; -aG', groupadd: 'membuat grup', su: 'berganti pengguna' },
    'Proses dan layanan': { ps: 'daftar proses; aux semuanya', top: 'proses paling sibuk', kill: 'menghentikan proses; -9 paksa', jobs: 'pekerjaan di belakang', systemctl: 'mengatur layanan', journalctl: 'catatan layanan', crontab: 'jadwal otomatis', free: 'memori', df: 'ruang disk', uptime: 'lama menyala', uname: 'versi kernel' },
    'Jaringan': { ip: 'alamat dan rute; ip a, ip r', ping: 'mengecek sambungan', traceroute: 'jalur yang dilewati', nslookup: 'mencari alamat IP', dig: 'rincian DNS', ss: 'porta yang terbuka; -tln', curl: 'mengambil halaman web', buka: 'menampilkan halaman dari server di terminal ini', ufw: 'dinding api', nmap: 'memindai porta di jaringan latihan', suricata: 'pendeteksi serangan; sudo apt install suricata dulu', mikrotik: 'masuk ke router MikroTik tiruan' },
    'Proyek': { git: 'mencatat versi kode', composer: 'paket PHP; create-project laravel/laravel toko', php: 'menjalankan PHP, artisan, dan spark', npm: 'paket JavaScript', node: 'menjalankan JavaScript dan TypeScript', tsc: 'memeriksa TypeScript; --noEmit tanpa membuat berkas', python3: 'menjalankan Python', gcc: 'mengompilasi C; -o nama programnya', 'g++': 'mengompilasi C++', javac: 'mengompilasi Java', java: 'menjalankan Java', cargo: 'proyek Rust', mysql: 'masuk ke MySQL', docker: 'wadah aplikasi', apt: 'memasang program' },
    'Shell': { echo: 'menampilkan teks', export: 'membuat variabel lingkungan', alias: 'membuat singkatan', history: 'perintah yang pernah diketik', clear: 'membersihkan layar', man: 'penjelasan satu perintah', exit: 'keluar' }
  };
  function cariKet(n) { for (const g in KET) if (KET[g][n]) return KET[g][n]; return ''; }
  daftar.help = async function () {
    return Object.keys(KET).map(function (g) { return '\x1b[1;32m' + g + '\x1b[0m\n' + Object.keys(KET[g]).map(function (n) { return '  ' + kiri(n, 12) + KET[g][n] + '\n'; }).join(''); }).join('\n') + '\nKetik man diikuti nama perintah untuk contohnya.\n';
  };
  const CONTOH = { ls: 'ls -la\nls -lh tugas', chmod: 'chmod 755 skrip.sh    rwx untuk pemilik, r-x untuk yang lain\nchmod u+x skrip.sh    tambah izin jalan untuk pemilik\nchmod -R go-w folder  cabut izin tulis dari grup dan yang lain', chown: 'sudo chown budi:budi berkas\nsudo chown -R www-data:www-data /var/www/html', grep: 'grep -n "TODO" laporan.txt\ngrep -c "Failed" /var/log/auth.log\ngrep -rn "main" src/', find: 'find . -name "*.txt"\nfind / -perm -4000 2>/dev/null', awk: "awk '{print $1}' log/akses.log\nawk -F, '$3 > 80 {print $1, $3}' tugas/nilai.csv", sed: "sed 's/lama/baru/g' berkas\nsed -n '2,4p' berkas", kill: 'kill 2301\nkill -9 2301\nkill %1', tar: 'tar -czf arsip.tar.gz folder\ntar -xzf arsip.tar.gz\ntar -tzf arsip.tar.gz', git: 'git init\ngit add .\ngit commit -m "Mulai"\ngit log --oneline', systemctl: 'systemctl status ssh\nsudo systemctl restart nginx\nsudo systemctl enable nginx', crontab: 'crontab -e\ncrontab -l\n30 2 * * * perintah    setiap hari pukul 02.30', sudo: 'sudo cat /etc/shadow\nsudo -i    menjadi root sampai exit', ps: 'ps aux\nps aux | grep ssh\nps -ef', sort: 'sort -t, -k3 -n nilai.csv\nsort nama.txt | uniq -c | sort -rn' };
  daftar.man = async function (a) {
    const n = a[a.length - 1];
    if (!n) return 'What manual page do you want?\nFor example, try \'man ls\'.\n';
    const k = cariKet(n);
    if (!k) throw gagal('No manual entry for ' + n + ' (di sini hanya ada yang tercantum di help)', 16);
    return '\x1b[1m' + n + '\x1b[0m: ' + k + '\n' + (CONTOH[n] ? '\nContoh:\n' + CONTOH[n].replace(/^/gm, '  ') + '\n' : '') + '\nPilihan lengkapnya: ' + n + ' --help\n';
  };

  return {
    daftar: daftar, RUMAH: RUMAH, KET: KET, komputer: komputer, berkasAwal: berkasAwal, SUID: SUID, berizin: berizin, dibelakang: dibelakang, kabarKerja: kabarKerja, gagal: gagal, pilah: pilah, urai: urai, induk: induk, nama: nama,
    kiri: kiri, kanan: kanan, dua: dua, jam: jam, jalankan: jalankan, isiBerkas: isiBerkas, tidur: tidur, HARI: HARI, BULAN: BULAN, kutip: kutip,
    peladen: peladen, statis: statis, ambilWeb: ambilWeb, isiFolder: isiFolder, jalankanBerkas: jalankanBerkas, kembalikan: kembalikan
  };
})();
if (typeof module !== 'undefined') module.exports = Perintah;
