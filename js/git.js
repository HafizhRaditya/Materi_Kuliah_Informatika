/* ============================================================
   git.js — perintah git untuk halaman Terminal.

   Versinya benar-benar dicatat: commit menyimpan isi semua berkas,
   cabang bisa digabung baris per baris, dan konflik muncul seperti
   aslinya. Remote-nya tiruan: push dan pull tidak keluar dari sini.
   Dimuat setelah js/perintah.js.
   ============================================================ */
(function () {
  'use strict';
  const P = Perintah, gagal = P.gagal, urai = P.urai;

  /* ---------- Pembantu ---------- */
  function sidik(s) {
    let h = '';
    for (let k = 0; k < 5; k++) {
      let x = 2166136261 ^ (k * 2654435761);
      for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i) + k; x = Math.imul(x, 16777619); }
      x ^= x >>> 13; x = Math.imul(x, 1540483477); x ^= x >>> 15;
      h += (x >>> 0).toString(16).padStart(8, '0');
    }
    return h;
  }
  function pendek(id) { return id.slice(0, 7); }
  function warna(os, w, s) { return os.tty ? '\x1b[' + w + 'm' + s + '\x1b[0m' : s; }
  function waktuGit(d) { return P.HARI[d.getDay()] + ' ' + P.BULAN[d.getMonth()] + ' ' + d.getDate() + ' ' + P.jam(d) + ':' + P.dua(d.getSeconds()) + ' ' + d.getFullYear() + ' +0700'; }

  /** Pasangan baris yang sama antara dua teks (subbarisan bersama terpanjang). */
  function samakan(a, b) {
    const n = a.length, m = b.length, t = Array.from({ length: n + 1 }, function () { return new Uint32Array(m + 1); });
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
    const h = new Array(n).fill(-1);
    for (let i = 0, j = 0; i < n && j < m;) if (a[i] === b[j]) h[i++] = j++; else if (t[i + 1][j] >= t[i][j + 1]) i++; else j++;
    return h;
  }
  function langkah(a, b) {
    const c = samakan(a, b), h = [];
    let j = 0;
    for (let i = 0; i < a.length; i++) { if (c[i] === -1) h.push(['-', a[i]]); else { while (j < c[i]) h.push(['+', b[j++]]); h.push([' ', a[i]]); j++; } }
    while (j < b.length) h.push(['+', b[j++]]);
    return h;
  }
  function baris(s) { const x = s.split('\n'); if (x[x.length - 1] === '') x.pop(); return x; }
  function beda(os, n, lama, baru) {
    const l = langkah(lama === undefined ? [] : baris(lama), baru === undefined ? [] : baris(baru));
    let h = warna(os, 1, 'diff --git a/' + n + ' b/' + n) + '\n';
    if (lama === undefined) h += warna(os, 1, 'new file mode 100644') + '\n';
    if (baru === undefined) h += warna(os, 1, 'deleted file mode 100644') + '\n';
    h += warna(os, 1, 'index ' + (lama === undefined ? '0000000' : pendek(sidik(lama))) + '..' + (baru === undefined ? '0000000' : pendek(sidik(baru))) + (lama !== undefined && baru !== undefined ? ' 100644' : '')) + '\n';
    h += warna(os, 1, '--- ' + (lama === undefined ? '/dev/null' : 'a/' + n)) + '\n' + warna(os, 1, '+++ ' + (baru === undefined ? '/dev/null' : 'b/' + n)) + '\n';
    for (let i = 0; i < l.length;) {
      while (i < l.length && l[i][0] === ' ') i++;
      if (i >= l.length) break;
      const awal = Math.max(0, i - 3);
      let akhir = i, sepi = 0;
      while (akhir < l.length && sepi <= 6) { sepi = l[akhir][0] === ' ' ? sepi + 1 : 0; akhir++; }
      akhir = Math.max(i + 1, akhir - Math.max(0, sepi - 3));
      const hit = function (d, s, e) { return l.slice(s, e).filter(function (x) { return x[0] !== d; }).length; };
      const a0 = hit('+', 0, awal), b0 = hit('-', 0, awal), an = hit('+', awal, akhir), bn = hit('-', awal, akhir);
      const r = function (o, k) { return (k ? o + 1 : o) + (k === 1 ? '' : ',' + k); };
      h += warna(os, 36, '@@ -' + r(a0, an) + ' +' + r(b0, bn) + ' @@') + '\n';
      l.slice(awal, akhir).forEach(function (x) { h += x[0] === ' ' ? ' ' + x[1] + '\n' : warna(os, x[0] === '+' ? 32 : 31, x[0] + x[1]) + '\n'; });
      i = akhir;
    }
    return h;
  }
  /** Gabungkan dua versi dari satu asal. Bagian yang diubah keduanya menjadi konflik. */
  function gabung3(asal, sini, sana, nama) {
    const O = asal.split('\n'), A = sini.split('\n'), B = sana.split('\n'), ma = samakan(O, A), mb = samakan(O, B), h = [];
    const sama = function (x, y) { return x.length === y.length && x.every(function (v, i) { return v === y[i]; }); };
    let i = 0, ia = 0, ib = 0, bentrok = false;
    for (;;) {
      let j = i;
      while (j < O.length && (ma[j] < 0 || mb[j] < 0)) j++;
      const ja = j < O.length ? ma[j] : A.length, jb = j < O.length ? mb[j] : B.length;
      const so = O.slice(i, j), sa = A.slice(ia, ja), sb = B.slice(ib, jb);
      if (sama(sa, so)) h.push.apply(h, sb);
      else if (sama(sb, so) || sama(sa, sb)) h.push.apply(h, sa);
      else { bentrok = true; h.push.apply(h, ['<<<<<<< HEAD'].concat(sa.filter(function (x, n) { return x !== '' || n < sa.length - 1; }), '=======', sb.filter(function (x, n) { return x !== '' || n < sb.length - 1; }), '>>>>>>> ' + nama)); if (j >= O.length) h.push(''); }
      if (j >= O.length) break;
      h.push(O[j]);
      i = j + 1; ia = ja + 1; ib = jb + 1;
    }
    return { isi: h.join('\n'), bentrok: bentrok };
  }

  /* ---------- Repositori ---------- */
  function cariRepo(os, cwd) {
    for (let p = cwd; ; p = P.induk(p)) { if (os.repo[p]) return os.repo[p]; if (p === '/') break; }
    throw gagal('fatal: not a git repository (or any of the parent directories): .git', 128);
  }
  async function kerja(fs, r) {
    const h = {}, pola = [];
    try { baris(await fs.readFile(r.akar + '/.gitignore')).forEach(function (x) { x = x.trim(); if (x && x[0] !== '#') pola.push(x); }); } catch (x) { /* tidak ada .gitignore */ }
    const abai = function (n, folder) {
      return pola.some(function (p) {
        const f = /\/$/.test(p), q = p.replace(/\/$/, ''), re = new RegExp('^' + q.replace(/^\//, '').replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*').replace(/\?/g, '.') + '$');
        return (!f || folder) && (q.indexOf('/') > -1 ? re.test(n) : re.test(P.nama(n)));
      });
    };
    const jelajah = async function (p, n) {
      for (const x of await fs.readdir(p)) {
        if (x === '.git' || x === '.simpan') continue;
        const q = p + '/' + x, m = n ? n + '/' + x : x, st = await fs.lstat(q);
        if (abai(m, st.isDirectory)) { r.abai = r.abai || {}; r.abai[m] = true; continue; }
        if (st.isDirectory) await jelajah(q, m); else h[m] = st.isSymbolicLink ? await fs.readlink(q) : await fs.readFile(q);
      }
    };
    await jelajah(r.akar, '');
    return h;
  }
  function ujung(r) { return r.lepas || r.cabang[r.HEAD] || null; }
  function pohon(r, id) { return id ? r.komit[id].pohon : {}; }
  function cariKomit(r, n) {
    if (!n) return ujung(r);
    const m = /^(.*?)((?:[~^]\d*)*)$/.exec(n);
    let id = m[1] === 'HEAD' || m[1] === '@' ? ujung(r) : r.cabang[m[1]] || r.tag[m[1]] || r.jauh[m[1]] || Object.keys(r.komit).find(function (k) { return m[1].length > 3 && k.indexOf(m[1]) === 0; });
    (m[2].match(/[~^]\d*/g) || []).forEach(function (x) { let k = x[0] === '~' ? Number(x.slice(1) || 1) : 1; while (k-- && id) id = r.komit[id].induk[0]; });
    if (!id) throw gagal("fatal: ambiguous argument '" + n + "': unknown revision or path not in the working tree.", 128);
    return id;
  }
  function leluhur(r, id) { const h = [], a = [id]; while (a.length) { const x = a.shift(); if (!x || h.indexOf(x) !== -1) continue; h.push(x); a.push.apply(a, r.komit[x].induk); } return h; }
  function salin(o) { return Object.assign({}, o); }
  async function tuliskan(fs, r, lama, baru) {
    for (const n in lama) if (!(n in baru)) { await fs.rm(r.akar + '/' + n, { force: true }); for (let q = P.induk(r.akar + '/' + n); q !== r.akar && !(await fs.readdir(q)).length; q = P.induk(q)) await fs.rm(q, { recursive: true, force: true }); }
    for (const n in baru) if (lama[n] !== baru[n]) { const p = r.akar + '/' + n; if (!(await fs.exists(P.induk(p)))) await fs.mkdir(P.induk(p), { recursive: true }); await fs.writeFile(p, baru[n]); }
  }
  async function catatKepala(fs, r) { await fs.writeFile(r.akar + '/.git/HEAD', (r.lepas || 'ref: refs/heads/' + r.HEAD) + '\n'); if (r.cabang[r.HEAD]) { await fs.mkdir(r.akar + '/.git/refs/heads/' + P.induk('/' + r.HEAD).slice(1), { recursive: true }); await fs.writeFile(r.akar + '/.git/refs/heads/' + r.HEAD, r.cabang[r.HEAD] + '\n'); } }
  function majukan(r, id) { if (r.lepas) r.lepas = id; else r.cabang[r.HEAD] = id; }
  function daftarBeda(a, b) { return Object.keys(Object.assign({}, a, b)).sort().filter(function (n) { return a[n] !== b[n]; }).map(function (n) { return [n in a ? n in b ? 'M' : 'D' : 'A', n]; }); }
  function ringkasBeda(a, b) {
    const d = daftarBeda(a, b);
    let t = 0, k = 0;
    const l = d.map(function (x) { const g = langkah(baris(a[x[1]] || ''), baris(b[x[1]] || '')); const p = g.filter(function (y) { return y[0] === '+'; }).length, q = g.filter(function (y) { return y[0] === '-'; }).length; t += p; k += q; return [x, p, q]; });
    return { rinci: l, teks: ' ' + d.length + ' file' + (d.length > 1 ? 's' : '') + ' changed' + (t ? ', ' + t + ' insertion' + (t > 1 ? 's' : '') + '(+)' : '') + (k ? ', ' + k + ' deletion' + (k > 1 ? 's' : '') + '(-)' : '') + '\n', baru: d.filter(function (x) { return x[0] !== 'M'; }).map(function (x) { return ' ' + (x[0] === 'A' ? 'create' : 'delete') + ' mode 100644 ' + x[1] + '\n'; }).join('') };
  }
  function statistik(os, a, b) {
    const r = ringkasBeda(a, b), l = Math.max.apply(null, [0].concat(r.rinci.map(function (x) { return x[0][1].length; })));
    return r.rinci.map(function (x) { return ' ' + P.kiri(x[0][1], l) + ' | ' + P.kanan(x[1] + x[2], 2) + ' ' + warna(os, 32, '+'.repeat(Math.min(30, x[1]))) + warna(os, 31, '-'.repeat(Math.min(30, x[2]))) + '\n'; }).join('') + r.teks;
  }
  function buatKomit(r, pesan, induk, tree) {
    const k = { pesan: pesan, induk: induk.filter(Boolean), pohon: tree, waktu: Date.now(), nama: r.atur['user.name'] || 'contoh', email: r.atur['user.email'] || 'contoh@contoh.id' };
    const id = sidik(JSON.stringify([pesan, k.induk, tree, k.waktu, Object.keys(r.komit).length]));
    r.komit[id] = k;
    return id;
  }
  function pilihBerkas(r, cwd, daftar, semua) {
    return daftar.reduce(function (h, a) {
      const p = urai(cwd, a), n = p === r.akar ? '' : p.slice(r.akar.length + 1), re = /[*?]/.test(a) ? new RegExp('^' + n.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$') : null;
      const c = semua.filter(function (x) { return !n || x === n || x.indexOf(n + '/') === 0 || (re && re.test(x)); });
      if (!c.length && !(p === r.akar)) throw gagal("fatal: pathspec '" + a + "' did not match any files", 128);
      return h.concat(c);
    }, []);
  }
  function hiasan(os, r, id) {
    const h = [];
    if (id === ujung(r)) h.push(r.lepas ? warna(os, '1;36', 'HEAD') : warna(os, '1;36', 'HEAD -> ') + warna(os, '1;32', r.HEAD));
    Object.keys(r.tag).forEach(function (t) { if (r.tag[t] === id) h.push(warna(os, '1;33', (t.indexOf('refs/') === 0 ? '' : 'tag: ') + t)); });
    Object.keys(r.jauh).forEach(function (t) { if (r.jauh[t] === id) h.push(warna(os, '1;31', t)); });
    Object.keys(r.cabang).forEach(function (t) { if (r.cabang[t] === id && (r.lepas || t !== r.HEAD)) h.push(warna(os, '1;32', t)); });
    return h.length ? warna(os, 33, ' (') + h.join(warna(os, 33, ', ')) + warna(os, 33, ')') : '';
  }
  function urutkan(r, mulai) { return mulai.reduce(function (h, m) { return h.concat(leluhur(r, m)); }, []).filter(function (x, i, d) { return d.indexOf(x) === i; }).sort(function (a, b) { const s = r.komit[b].waktu - r.komit[a].waktu; return s || (leluhur(r, a).indexOf(b) !== -1 ? -1 : 1); }); }

  const G = {};
  /* ---------- Perintah ---------- */
  G.init = async function (a, os, ctx) {
    const o = P.pilah(a, ['b', 'initial-branch']), akar = urai(ctx.cwd, o._[0] || '.');
    if (os.repo[akar]) return 'Reinitialized existing Git repository in ' + akar + '/.git/\n';
    await ctx.fs.mkdir(akar + '/.git/refs/heads', { recursive: true });
    const r = os.repo[akar] = { akar: akar, HEAD: o.b || o['initial-branch'] || 'main', cabang: {}, komit: {}, indeks: {}, jauh: {}, tag: {}, remote: {}, simpan: [], catatan: [], atur: Object.assign({ 'user.name': '', 'user.email': '' }, os.aturGit), hulu: {} };
    await catatKepala(ctx.fs, r);
    await ctx.fs.writeFile(akar + '/.git/config', '[core]\n\trepositoryformatversion = 0\n\tfilemode = true\n\tbare = false\n');
    return 'Initialized empty Git repository in ' + akar + '/.git/\n';
  };
  G.config = async function (a, os, ctx) {
    const g = a.indexOf('--global') !== -1, b = a.filter(function (x) { return x[0] !== '-'; });
    os.aturGit = os.aturGit || {};
    let r = null;
    try { r = cariRepo(os, ctx.cwd); } catch (x) { if (!g && b.length > 1) throw gagal('fatal: not in a git directory', 128); }
    if (a.indexOf('--list') !== -1 || a.indexOf('-l') !== -1) { const x = Object.assign({}, os.aturGit, r && r.atur); return Object.keys(x).filter(function (k) { return x[k]; }).map(function (k) { return k + '=' + x[k] + '\n'; }).join(''); }
    if (b.length === 1) { const v = (r && r.atur[b[0]]) || os.aturGit[b[0]]; return { o: v ? v + '\n' : '', e: '', k: v ? 0 : 1 }; }
    if (b.length < 2) throw gagal('usage: git config [<options>]', 129);
    if (g) { os.aturGit[b[0]] = b[1]; Object.keys(os.repo).forEach(function (k) { if (!os.repo[k].atur[b[0]]) os.repo[k].atur[b[0]] = b[1]; }); } else r.atur[b[0]] = b[1];
    return '';
  };
  G.status = async function (a, os, ctx, r) {
    const w = await kerja(ctx.fs, r), T = pohon(r, ujung(r)), siap = daftarBeda(T, r.indeks), belum = Object.keys(r.indeks).sort().filter(function (n) { return w[n] !== r.indeks[n]; }).map(function (n) { return [n in w ? 'M' : 'D', n]; });
    const bentrok = r.gabung ? r.gabung.bentrok.filter(function (n) { return r.gabung.sisa.indexOf(n) !== -1; }) : [];
    let baru = Object.keys(w).filter(function (n) { return !(n in r.indeks); }).sort();
    // Folder yang seluruh isinya baru cukup disebut namanya.
    baru = baru.map(function (n) { const f = n.split('/'); for (let i = 1; i < f.length; i++) { const d = f.slice(0, i).join('/') + '/'; if (!Object.keys(r.indeks).some(function (x) { return x.indexOf(d) === 0; })) return d; } return n; }).filter(function (x, i, d) { return d.indexOf(x) === i; });
    if (a[0] === '-s' || a[0] === '--short' || a[0] === '--porcelain') {
      const m = {};
      siap.forEach(function (x) { m[x[1]] = [x[0], ' ']; });
      belum.forEach(function (x) { m[x[1]] = [(m[x[1]] || [' '])[0], x[0]]; });
      return Object.keys(m).sort().map(function (n) { return warna(os, 32, m[n][0]) + warna(os, 31, m[n][1]) + ' ' + n + '\n'; }).join('') + baru.map(function (n) { return warna(os, 31, '??') + ' ' + n + '\n'; }).join('');
    }
    const J = { M: 'modified:   ', A: 'new file:   ', D: 'deleted:    ' };
    let h = r.lepas ? warna(os, 31, 'HEAD detached at ') + pendek(r.lepas) + '\n' : 'On branch ' + r.HEAD + '\n';
    const hulu = r.hulu[r.HEAD], x = hulu && r.jauh[hulu];
    if (x && !r.lepas) { const d = leluhur(r, ujung(r)).filter(function (k) { return leluhur(r, x).indexOf(k) === -1; }).length; h += d ? "Your branch is ahead of '" + hulu + "' by " + d + ' commit' + (d > 1 ? 's' : '') + '.\n  (use "git push" to publish your local commits)\n' : "Your branch is up to date with '" + hulu + "'.\n"; }
    if (!ujung(r)) h += '\nNo commits yet\n';
    if (r.gabung) h += bentrok.length ? 'You have unmerged paths.\n  (fix conflicts and run "git commit")\n  (use "git merge --abort" to abort the merge)\n' : 'All conflicts fixed but you are still merging.\n  (use "git commit" to conclude merge)\n';
    const S = siap.filter(function (y) { return bentrok.indexOf(y[1]) === -1; }), B = belum.filter(function (y) { return bentrok.indexOf(y[1]) === -1; });
    if (S.length) h += '\nChanges to be committed:\n  (use "' + (ujung(r) ? 'git restore --staged <file>...' : 'git rm --cached <file>...') + '" to unstage)\n' + S.map(function (y) { return '\t' + warna(os, 32, J[y[0]] + y[1]) + '\n'; }).join('');
    if (bentrok.length) h += '\nUnmerged paths:\n  (use "git add <file>..." to mark resolution)\n' + bentrok.map(function (n) { return '\t' + warna(os, 31, 'both modified:   ' + n) + '\n'; }).join('');
    if (B.length) h += '\nChanges not staged for commit:\n  (use "git add <file>..." to update what will be committed)\n  (use "git restore <file>..." to discard changes in working directory)\n' + B.map(function (y) { return '\t' + warna(os, 31, J[y[0]] + y[1]) + '\n'; }).join('');
    if (baru.length) h += '\nUntracked files:\n  (use "git add <file>..." to include in what will be committed)\n' + baru.map(function (n) { return '\t' + warna(os, 31, n) + '\n'; }).join('');
    if (!S.length && !bentrok.length) h += (B.length || baru.length ? '\n' : '') + (B.length ? 'no changes added to commit (use "git add" and/or "git commit -a")\n' : baru.length ? 'nothing added to commit but untracked files present (use "git add" to track)\n' : ujung(r) ? 'nothing to commit, working tree clean\n' : 'nothing to commit (create/copy files and use "git add" to track)\n');
    return h;
  };
  G.add = async function (a, os, ctx, r) {
    const w = await kerja(ctx.fs, r), semua = a.some(function (x) { return x === '-A' || x === '--all'; }), n = a.filter(function (x) { return x[0] !== '-'; });
    if (!n.length && !semua && a[0] !== '-u') return "Nothing specified, nothing added.\nhint: Maybe you wanted to say 'git add .'?\n";
    n.forEach(function (x) { const k = urai(ctx.cwd, x).slice(r.akar.length + 1); if (r.abai && r.abai[k]) throw gagal('The following paths are ignored by one of your .gitignore files:\n' + k + '\nhint: Use -f if you really want to add them.'); });
    const daftar = n.length ? pilihBerkas(r, ctx.cwd, n, Object.keys(Object.assign({}, w, r.indeks))) : Object.keys(Object.assign({}, w, r.indeks)).filter(function (x) { return semua || x in r.indeks; });
    daftar.forEach(function (x) { if (x in w) r.indeks[x] = w[x]; else delete r.indeks[x]; if (r.gabung) r.gabung.sisa = r.gabung.sisa.filter(function (y) { return y !== x; }); });
    return '';
  };
  G.commit = async function (a, os, ctx, r) {
    const o = P.pilah(a, ['m', 'message']);
    if (o.a) { const w = await kerja(ctx.fs, r); Object.keys(r.indeks).forEach(function (n) { if (n in w) r.indeks[n] = w[n]; else delete r.indeks[n]; }); }
    if (!((r.atur['user.name'] || ctx.env.get('GIT_AUTHOR_NAME')) && (r.atur['user.email'] || ctx.env.get('GIT_AUTHOR_EMAIL')))) throw gagal('Author identity unknown\n\n*** Please tell me who you are.\n\nRun\n\n  git config --global user.email "you@example.com"\n  git config --global user.name "Your Name"\n\nto set your account\'s default identity.\nOmit --global to set the identity only in this repository.\n\nfatal: unable to auto-detect email address', 128);
    if (r.gabung && r.gabung.sisa.length) throw gagal('error: Committing is not possible because you have unmerged files.\nhint: Fix them up in the work tree, and then use \'git add/rm <file>\'\nhint: as appropriate to mark resolution and make a commit.\nfatal: Exiting because of an unresolved conflict.', 128);
    const kini = ujung(r);
    let pesan = typeof o.m === 'string' ? o.m : typeof o.message === 'string' ? o.message : r.gabung ? r.gabung.pesan : '';
    if (o.amend && kini) { pesan = pesan || r.komit[kini].pesan; const id = buatKomit(r, pesan, r.komit[kini].induk, salin(r.indeks)); majukan(r, id); r.catatan.unshift([id, 'commit (amend): ' + pesan.split('\n')[0]]); await catatKepala(ctx.fs, r); const g = ringkasBeda(pohon(r, r.komit[id].induk[0]), r.indeks); return '[' + (r.lepas ? 'detached HEAD' : r.HEAD) + ' ' + pendek(id) + '] ' + pesan.split('\n')[0] + '\n' + g.teks + g.baru; }
    if (!r.gabung && !daftarBeda(pohon(r, kini), r.indeks).length) { const s = await G.status([], os, ctx, r); return { o: s, e: '', k: 1 }; }
    if (!pesan) throw gagal('Aborting commit due to empty commit message.\nDi terminal ini pesannya ditulis langsung: git commit -m "pesan"');
    const id = buatKomit(r, pesan, [kini].concat(r.gabung ? [r.gabung.sana] : []), salin(r.indeks)), g = ringkasBeda(pohon(r, kini), r.indeks), gabungan = r.gabung;
    majukan(r, id);
    r.gabung = null;
    r.catatan.unshift([id, 'commit' + (kini ? gabungan ? ' (merge)' : '' : ' (initial)') + ': ' + pesan.split('\n')[0]]);
    await catatKepala(ctx.fs, r);
    return '[' + (r.lepas ? 'detached HEAD' : r.HEAD) + (kini ? '' : ' (root-commit)') + ' ' + pendek(id) + '] ' + pesan.split('\n')[0] + '\n' + (gabungan ? '' : g.teks + g.baru);
  };
  G.log = async function (a, os, ctx, r) {
    const o = P.pilah(a, ['n', 'format', 'pretty', 'author', 'grep']), angka = a.map(function (x) { return /^-(\d+)$/.exec(x); }).filter(Boolean)[0], n = angka ? Number(angka[1]) : o.n ? Number(o.n) : Infinity;
    if (!ujung(r)) throw gagal("fatal: your current branch '" + r.HEAD + "' does not have any commits yet", 128);
    const mulai = o.all ? Object.keys(r.cabang).map(function (c) { return r.cabang[c]; }).concat(Object.keys(r.jauh).map(function (c) { return r.jauh[c]; }), [ujung(r)]) : [cariKomit(r, o._[0])];
    const L = urutkan(r, mulai).filter(function (id) { return !o.grep || r.komit[id].pesan.indexOf(o.grep) !== -1; }).slice(0, n);
    const satu = function (id) {
      const k = r.komit[id];
      if (o.oneline) return [warna(os, 33, pendek(id)) + hiasan(os, r, id) + ' ' + k.pesan.split('\n')[0]];
      const f = o.format || (typeof o.pretty === 'string' && o.pretty.replace(/^format:/, ''));
      if (f) return [f.replace(/%(h|H|s|an|ae|ar|ad|d)/g, function (_, c) { return { h: pendek(id), H: id, s: k.pesan.split('\n')[0], an: k.nama, ae: k.email, ar: 'baru saja', ad: waktuGit(new Date(k.waktu)), d: hiasan(os, r, id) }[c]; })];
      return [warna(os, 33, 'commit ' + id) + hiasan(os, r, id)].concat(k.induk.length > 1 ? ['Merge: ' + k.induk.map(pendek).join(' ')] : [], ['Author: ' + k.nama + ' <' + k.email + '>', 'Date:   ' + waktuGit(new Date(k.waktu)), ''], k.pesan.split('\n').map(function (x) { return '    ' + x; }), o.stat ? [''].concat(baris(statistik(os, pohon(r, k.induk[0]), k.pohon))) : [], ['']);
    };
    if (!o.graph) return L.map(function (id) { return satu(id).join('\n') + '\n'; }).join('').replace(/\n\n$/, '\n');
    // Gambar jalur cabang: satu kolom untuk setiap ujung yang masih ditunggu.
    let kol = [], h = '';
    L.forEach(function (id) {
      let i = kol.indexOf(id);
      if (i === -1) { i = kol.length; kol.push(id); }
      const b = satu(id), jalur = function (t) { return kol.map(function (x, j) { return j === i ? t : warna(os, 31 + j % 6, '|'); }).join(' '); };
      h += jalur('*') + ' ' + b[0] + '\n';
      const k = r.komit[id].induk;
      if (k.length > 1) { kol.splice(i, 1, k[0]); if (kol.indexOf(k[1]) === -1) { kol.splice(i + 1, 0, k[1]); h += kol.map(function (x, j) { return j === i ? '|' : j === i + 1 ? '\\' : '|'; }).join(' ').replace('| \\', '|\\') + '\n'; } } else if (k.length) kol[i] = k[0]; else kol.splice(i, 1);
      b.slice(1).forEach(function (x) { h += kol.map(function () { return '|'; }).join(' ') + ' ' + x + '\n'; });
      for (let j = kol.length - 1; j > 0; j--) if (kol.indexOf(kol[j]) < j) { h += kol.map(function (x, m) { return m === j ? '/' : '|'; }).join(' ').replace('| /', '|/') + '\n'; kol.splice(j, 1); }
    });
    return h;
  };
  G.show = async function (a, os, ctx, r) {
    const n = a.filter(function (x) { return x[0] !== '-'; })[0], f = a.filter(function (x) { return x.indexOf('--format=') === 0; })[0];
    if (f) return G.log([f, '-1'].concat(n ? [n] : []), os, ctx, r);
    if (n && n.indexOf(':') > 0) { const p = n.split(':'), t = pohon(r, cariKomit(r, p[0])); if (!(p[1] in t)) throw gagal("fatal: path '" + p[1] + "' does not exist in '" + p[0] + "'", 128); return t[p[1]]; }
    const id = cariKomit(r, n), k = r.komit[id], T = pohon(r, k.induk[0]);
    return warna(os, 33, 'commit ' + id) + hiasan(os, r, id) + '\nAuthor: ' + k.nama + ' <' + k.email + '>\nDate:   ' + waktuGit(new Date(k.waktu)) + '\n\n' + k.pesan.replace(/^/gm, '    ') + '\n\n' + (a.indexOf('--stat') !== -1 ? statistik(os, T, k.pohon) : daftarBeda(T, k.pohon).map(function (x) { return beda(os, x[1], T[x[1]], k.pohon[x[1]]); }).join(''));
  };
  G.diff = async function (a, os, ctx, r) {
    const siap = a.some(function (x) { return x === '--staged' || x === '--cached'; }), b = a.filter(function (x) { return x[0] !== '-'; }), w = await kerja(ctx.fs, r);
    let A, B, sisa = b;
    const komit = function (x) { try { return cariKomit(r, x); } catch (y) { return null; } };
    if (b[0] && b[0].indexOf('..') !== -1) { const p = b[0].split(/\.{2,3}/); A = pohon(r, cariKomit(r, p[0])); B = pohon(r, cariKomit(r, p[1])); sisa = b.slice(1); }
    else if (b[0] && komit(b[0]) && b[1] && komit(b[1])) { A = pohon(r, komit(b[0])); B = pohon(r, komit(b[1])); sisa = b.slice(2); }
    else if (b[0] && !(b[0] in w) && komit(b[0])) { A = pohon(r, komit(b[0])); B = siap ? r.indeks : w; sisa = b.slice(1); }
    else { A = siap ? pohon(r, ujung(r)) : r.indeks; B = siap ? r.indeks : Object.keys(w).reduce(function (h, n) { if (n in r.indeks) h[n] = w[n]; return h; }, {}); }
    let d = daftarBeda(A, B);
    if (sisa.length) { const p = pilihBerkas(r, ctx.cwd, sisa, Object.keys(Object.assign({}, A, B))); d = d.filter(function (x) { return p.indexOf(x[1]) !== -1; }); }
    if (a.indexOf('--stat') !== -1) return d.length ? statistik(os, A, B) : '';
    if (a.indexOf('--name-only') !== -1) return d.map(function (x) { return x[1] + '\n'; }).join('');
    return d.map(function (x) { return beda(os, x[1], A[x[1]], B[x[1]]); }).join('');
  };
  G.branch = async function (a, os, ctx, r) {
    const o = P.pilah(a, ['m', 'M', 'd', 'D']);
    if (o.d || o.D) { const n = o.d || o.D, id = r.cabang[n]; if (!id) throw gagal("error: branch '" + n + "' not found"); if (n === r.HEAD) throw gagal("error: cannot delete branch '" + n + "' used by worktree at '" + r.akar + "'"); if (o.d && leluhur(r, ujung(r)).indexOf(id) === -1) throw gagal("error: the branch '" + n + "' is not fully merged\nhint: If you are sure you want to delete it, run 'git branch -D " + n + "'"); delete r.cabang[n]; return 'Deleted branch ' + n + ' (was ' + pendek(id) + ').\n'; }
    if (o.m || o.M) { const x = o.m || o.M, baru = o._[0] || x, lama = o._[0] ? x : r.HEAD; if (r.cabang[lama]) { r.cabang[baru] = r.cabang[lama]; if (lama !== baru) delete r.cabang[lama]; } if (r.HEAD === lama) r.HEAD = baru; await catatKepala(ctx.fs, r); return ''; }
    if (o['show-current']) return r.lepas ? '' : r.HEAD + '\n';
    if (o._[0]) { if (r.cabang[o._[0]]) throw gagal("fatal: a branch named '" + o._[0] + "' already exists", 128); if (!ujung(r)) throw gagal("fatal: not a valid object name: '" + r.HEAD + "'", 128); r.cabang[o._[0]] = cariKomit(r, o._[1]); return ''; }
    return (r.lepas ? '* ' + warna(os, 32, '(HEAD detached at ' + pendek(r.lepas) + ')') + '\n' : '') + Object.keys(r.cabang).sort().map(function (n) { const k = !r.lepas && n === r.HEAD; return (k ? '* ' + warna(os, 32, n) : '  ' + n) + (o.v ? ' ' + pendek(r.cabang[n]) + ' ' + r.komit[r.cabang[n]].pesan.split('\n')[0] : '') + '\n'; }).join('') + (o.a || o.r ? Object.keys(r.jauh).map(function (n) { return '  ' + warna(os, 31, 'remotes/' + n) + '\n'; }).join('') : '');
  };
  async function pindah(os, ctx, r, id, nama, lepas) {
    const w = await kerja(ctx.fs, r), T = pohon(r, ujung(r)), B = pohon(r, id);
    const ubah = Object.keys(Object.assign({}, r.indeks, w)).filter(function (n) { return (n in r.indeks || n in B) && (w[n] !== T[n] || r.indeks[n] !== T[n]); });
    const kena = ubah.filter(function (n) { return T[n] !== B[n] && w[n] !== B[n]; });
    if (kena.length) throw gagal('error: Your local changes to the following files would be overwritten by checkout:\n' + kena.map(function (n) { return '\t' + n + '\n'; }).join('') + 'Please commit your changes or stash them before you switch branches.\nAborting');
    const X = salin(B), Y = salin(w), I = salin(B);
    ubah.forEach(function (n) { if (n in w) X[n] = w[n]; else delete X[n]; if (n in r.indeks) I[n] = r.indeks[n]; });
    Object.keys(Y).forEach(function (n) { if (!(n in T) && !(n in r.indeks)) delete Y[n]; });
    await tuliskan(ctx.fs, r, Y, X);
    r.indeks = I;
    if (lepas) r.lepas = id; else { r.lepas = null; r.HEAD = nama; }
    r.catatan.unshift([id, 'checkout: moving to ' + nama]);
    await catatKepala(ctx.fs, r);
    return ubah.filter(function (n) { return n in T || n in r.indeks; }).map(function (n) { return (n in w ? n in T ? 'M' : 'A' : 'D') + '\t' + n + '\n'; }).join('');
  }
  G.checkout = async function (a, os, ctx, r, dari) {
    const o = P.pilah(a, ['b', 'B', 'c']), baru = o.b || o.c || o.B, tanda = a.indexOf('--');
    if (baru) {
      if (r.cabang[baru]) throw gagal("fatal: a branch named '" + baru + "' already exists", 128);
      if (!ujung(r)) { r.HEAD = baru; await catatKepala(ctx.fs, r); return "Switched to a new branch '" + baru + "'\n"; }
      const id = cariKomit(r, o._[0]);
      const h = await pindah(os, ctx, r, id, baru);
      r.cabang[baru] = id;
      await catatKepala(ctx.fs, r);
      return h + "Switched to a new branch '" + baru + "'\n";
    }
    if (tanda !== -1) return G.restore(a.slice(tanda + 1), os, ctx, r);
    const n = o._[0];
    if (!n) throw gagal('fatal: missing branch or commit argument', 128);
    if (n === r.HEAD && !r.lepas) return "Already on '" + n + "'\n";
    if (r.cabang[n]) return (await pindah(os, ctx, r, r.cabang[n], n)) + "Switched to branch '" + n + "'\n";
    if (r.jauh['origin/' + n]) { r.cabang[n] = r.jauh['origin/' + n]; r.hulu[n] = 'origin/' + n; await pindah(os, ctx, r, r.cabang[n], n); return "branch '" + n + "' set up to track 'origin/" + n + "'.\nSwitched to a new branch '" + n + "'\n"; }
    let id = null;
    try { id = cariKomit(r, n); } catch (x) { if (dari !== 'switch' && n in r.indeks) return G.restore([n], os, ctx, r); throw gagal(dari === 'switch' ? 'fatal: invalid reference: ' + n : "error: pathspec '" + n + "' did not match any file(s) known to git"); }
    if (dari === 'switch' && !o.detach && !o.d) throw gagal("fatal: a branch is expected, got commit '" + n + "'\nhint: If you want to detach HEAD at the commit, try again with the --detach option.", 128);
    await pindah(os, ctx, r, id, n, true);
    return "Note: switching to '" + n + "'.\n\nYou are in 'detached HEAD' state. You can look around, make experimental\nchanges and commit them, and you can discard any commits you make in this\nstate without impacting any branches by switching back to a branch.\n\nHEAD is now at " + pendek(id) + ' ' + r.komit[id].pesan.split('\n')[0] + '\n';
  };
  G.switch = function (a, os, ctx, r) { return G.checkout(a, os, ctx, r, 'switch'); };
  G.restore = async function (a, os, ctx, r) {
    const o = P.pilah(a, ['source', 's']), T = o.source || o.s ? pohon(r, cariKomit(r, o.source || o.s)) : o.staged || o.S ? pohon(r, ujung(r)) : r.indeks;
    if (!o._.length) throw gagal('fatal: you must specify path(s) to restore', 128);
    for (const n of pilihBerkas(r, ctx.cwd, o._, Object.keys(Object.assign({}, T, r.indeks)))) {
      if (o.staged || o.S) { if (n in T) r.indeks[n] = T[n]; else delete r.indeks[n]; } else if (n in T) await tuliskan(ctx.fs, r, {}, { [n]: T[n] });
    }
    return '';
  };
  G.reset = async function (a, os, ctx, r) {
    const o = P.pilah(a), kini = ujung(r);
    let id = kini, berkas = o._;
    if (o._.length) try { id = cariKomit(r, o._[0]); berkas = o._.slice(1); } catch (x) { id = kini; }
    if (berkas.length) { await G.restore(['--staged'].concat(berkas), os, ctx, r); return 'Unstaged changes after reset:\n' + berkas.map(function (n) { return 'M\t' + n + '\n'; }).join(''); }
    const w = await kerja(ctx.fs, r);
    if (o.hard) { const Y = {}; Object.keys(w).forEach(function (n) { if (n in r.indeks || n in pohon(r, kini)) Y[n] = w[n]; }); await tuliskan(ctx.fs, r, Y, pohon(r, id)); }
    if (!o.soft) r.indeks = salin(pohon(r, id));
    majukan(r, id);
    r.gabung = null;
    r.catatan.unshift([id, 'reset: moving to ' + (o._[0] || 'HEAD')]);
    await catatKepala(ctx.fs, r);
    if (o.hard) return 'HEAD is now at ' + pendek(id) + ' ' + r.komit[id].pesan.split('\n')[0] + '\n';
    const s = o.soft ? [] : Object.keys(r.indeks).filter(function (n) { return w[n] !== r.indeks[n]; });
    return s.length ? 'Unstaged changes after reset:\n' + s.map(function (n) { return (n in w ? 'M' : 'D') + '\t' + n + '\n'; }).join('') : '';
  };
  G.merge = async function (a, os, ctx, r) {
    if (a[0] === '--abort') { if (!r.gabung) throw gagal('fatal: There is no merge to abort (MERGE_HEAD missing).', 128); await G.reset(['--hard'], os, ctx, r); return ''; }
    const o = P.pilah(a, ['m']), n = o._[0], kini = ujung(r);
    if (!n) throw gagal('fatal: No commit specified and merge.defaultToUpstream not set.', 128);
    let sana;
    try { sana = cariKomit(r, n); } catch (x) { throw gagal('merge: ' + n + ' - not something we can merge'); }
    const w = await kerja(ctx.fs, r), T = pohon(r, kini);
    if (Object.keys(r.indeks).some(function (x) { return w[x] !== T[x] || r.indeks[x] !== T[x]; })) throw gagal('error: Your local changes to the following files would be overwritten by merge:\n' + Object.keys(r.indeks).filter(function (x) { return w[x] !== T[x]; }).map(function (x) { return '\t' + x + '\n'; }).join('') + 'Please commit your changes or stash them before you merge.\nAborting');
    const milikku = leluhur(r, kini);
    if (milikku.indexOf(sana) !== -1) return 'Already up to date.\n';
    const B = pohon(r, sana);
    if (leluhur(r, sana).indexOf(kini) !== -1 && !o['no-ff']) {
      await tuliskan(ctx.fs, r, T, B);
      r.indeks = salin(B);
      majukan(r, sana);
      r.catatan.unshift([sana, 'merge ' + n + ': Fast-forward']);
      await catatKepala(ctx.fs, r);
      return 'Updating ' + pendek(kini) + '..' + pendek(sana) + '\nFast-forward\n' + statistik(os, T, B) + ringkasBeda(T, B).baru;
    }
    const asal = leluhur(r, sana).filter(function (x) { return milikku.indexOf(x) !== -1; })[0], A = pohon(r, asal), X = {}, bentrok = [];
    let h = '';
    Object.keys(Object.assign({}, A, T, B)).sort().forEach(function (f) {
      if (T[f] === B[f] || B[f] === A[f]) { if (f in T) X[f] = T[f]; return; }
      if (T[f] === A[f]) { if (f in B) X[f] = B[f]; return; }
      if (!(f in T) || !(f in B)) { bentrok.push(f); X[f] = f in T ? T[f] : B[f]; h += 'CONFLICT (modify/delete): ' + f + ' deleted in ' + (f in T ? n : 'HEAD') + ' and modified in ' + (f in T ? 'HEAD' : n) + '.\n'; return; }
      const g = gabung3(A[f] || '', T[f], B[f], n);
      X[f] = g.isi;
      h += 'Auto-merging ' + f + '\n';
      if (g.bentrok) { bentrok.push(f); h += 'CONFLICT (' + (f in A ? 'content' : 'add/add') + '): Merge conflict in ' + f + '\n'; }
    });
    await tuliskan(ctx.fs, r, T, X);
    r.indeks = salin(X);
    const pesan = typeof o.m === 'string' ? o.m : "Merge branch '" + n + "'";
    r.gabung = { sana: sana, pesan: pesan, bentrok: bentrok, sisa: bentrok.slice() };
    if (bentrok.length) return { o: h + 'Automatic merge failed; fix conflicts and then commit the result.\n', e: '', k: 1 };
    const id = buatKomit(r, pesan, [kini, sana], salin(X));
    majukan(r, id);
    r.gabung = null;
    r.catatan.unshift([id, 'merge ' + n + ": Merge made by the 'ort' strategy."]);
    await catatKepala(ctx.fs, r);
    return h + "Merge made by the 'ort' strategy.\n" + statistik(os, T, X) + ringkasBeda(T, X).baru;
  };
  G.revert = async function (a, os, ctx, r) {
    const id = cariKomit(r, a.filter(function (x) { return x[0] !== '-'; })[0]), k = r.komit[id], A = k.pohon, B = pohon(r, k.induk[0]), T = pohon(r, ujung(r)), X = salin(T);
    for (const d of daftarBeda(A, B)) { const n = d[1]; if (T[n] === A[n]) { if (n in B) X[n] = B[n]; else delete X[n]; } else { const g = gabung3(A[n] || '', T[n] || '', B[n] || '', 'parent of ' + pendek(id)); if (g.bentrok) throw gagal('error: could not revert ' + pendek(id) + '... ' + k.pesan + '\nBerkasnya sudah berubah lagi setelah itu, jadi perbaiki langsung isinya.'); X[n] = g.isi; } }
    await tuliskan(ctx.fs, r, T, X);
    r.indeks = salin(X);
    const baru = buatKomit(r, 'Revert "' + k.pesan.split('\n')[0] + '"\n\nThis reverts commit ' + id + '.', [ujung(r)], X), g = ringkasBeda(T, X);
    majukan(r, baru);
    r.catatan.unshift([baru, 'revert: ' + k.pesan]);
    await catatKepala(ctx.fs, r);
    return '[' + r.HEAD + ' ' + pendek(baru) + '] Revert "' + k.pesan.split('\n')[0] + '"\n' + g.teks + g.baru;
  };
  G.stash = async function (a, os, ctx, r) {
    const apa = a[0] || 'push', T = pohon(r, ujung(r));
    if (apa === 'list') return r.simpan.map(function (s, i) { return 'stash@{' + i + '}: ' + s.ket + '\n'; }).join('');
    if (apa === 'pop' || apa === 'apply') {
      const s = r.simpan[0];
      if (!s) throw gagal('No stash entries found.');
      const w = await kerja(ctx.fs, r), X = salin(w);
      daftarBeda(s.asal, s.isi).forEach(function (d) { if (d[1] in s.isi) X[d[1]] = s.isi[d[1]]; else delete X[d[1]]; });
      await tuliskan(ctx.fs, r, w, X);
      if (apa === 'pop') r.simpan.shift();
      return (await G.status([], os, ctx, r)) + (apa === 'pop' ? 'Dropped refs/stash@{0}\n' : '');
    }
    if (apa === 'drop') { if (!r.simpan.shift()) throw gagal('No stash entries found.'); return 'Dropped refs/stash@{0}\n'; }
    const w = await kerja(ctx.fs, r), isi = {};
    Object.keys(r.indeks).forEach(function (n) { if (n in w) isi[n] = w[n]; });
    if (!daftarBeda(T, isi).length) return 'No local changes to save\n';
    const ket = 'WIP on ' + r.HEAD + ': ' + pendek(ujung(r)) + ' ' + r.komit[ujung(r)].pesan.split('\n')[0];
    r.simpan.unshift({ ket: ket, isi: isi, asal: salin(T) });
    await tuliskan(ctx.fs, r, isi, T);
    r.indeks = salin(T);
    return 'Saved working directory and index state ' + ket + '\n';
  };
  G.tag = async function (a, os, ctx, r) { const o = P.pilah(a, ['m', 'd']); if (o.d) { delete r.tag[o.d]; return "Deleted tag '" + o.d + "'\n"; } if (!o._[0]) return Object.keys(r.tag).sort().map(function (t) { return t + '\n'; }).join(''); if (r.tag[o._[0]]) throw gagal("fatal: tag '" + o._[0] + "' already exists", 128); r.tag[o._[0]] = cariKomit(r, o._[1]); return ''; };
  G.rm = async function (a, os, ctx, r) { const simpan = a.indexOf('--cached') !== -1, n = a.filter(function (x) { return x[0] !== '-'; }); const d = pilihBerkas(r, ctx.cwd, n, Object.keys(r.indeks)); for (const x of d) { delete r.indeks[x]; if (!simpan) await ctx.fs.rm(r.akar + '/' + x, { force: true }); } return d.map(function (x) { return "rm '" + x + "'\n"; }).join(''); };
  G.mv = async function (a, os, ctx, r) { const p = urai(ctx.cwd, a[0]).slice(r.akar.length + 1), q = urai(ctx.cwd, a[1]).slice(r.akar.length + 1); if (!(p in r.indeks)) throw gagal('fatal: bad source, source=' + a[0] + ', destination=' + a[1], 128); await ctx.fs.mv(r.akar + '/' + p, r.akar + '/' + q); r.indeks[q] = r.indeks[p]; delete r.indeks[p]; return ''; };
  G.reflog = async function (a, os, ctx, r) { return r.catatan.map(function (c, i) { return warna(os, 33, pendek(c[0])) + ' HEAD@{' + i + '}: ' + c[1] + '\n'; }).join(''); };
  G['ls-files'] = async function (a, os, ctx, r) { return Object.keys(r.indeks).sort().map(function (n) { return n + '\n'; }).join(''); };
  G['rev-parse'] = async function (a, os, ctx, r) { const n = a[a.length - 1]; if (n === '--show-toplevel') return r.akar + '\n'; if (a[0] === '--abbrev-ref') return (r.lepas ? 'HEAD' : r.HEAD) + '\n'; const id = cariKomit(r, n); return (a[0] === '--short' ? pendek(id) : id) + '\n'; };
  G.blame = async function (a, os, ctx, r) {
    const n = urai(ctx.cwd, a[a.length - 1]).slice(r.akar.length + 1), L = leluhur(r, ujung(r)), T = pohon(r, ujung(r));
    if (!(n in T)) throw gagal("fatal: no such path '" + n + "' in HEAD", 128);
    const isi = baris(T[n]);
    return isi.map(function (s, i) { let id = L[0]; for (const k of L) { if (baris(pohon(r, k)[n] || '').indexOf(s) === -1) break; id = k; } const k = r.komit[id], d = new Date(k.waktu); return pendek(id) + ' (' + k.nama + ' ' + d.getFullYear() + '-' + P.dua(d.getMonth() + 1) + '-' + P.dua(d.getDate()) + ' ' + P.kanan(i + 1, String(isi.length).length) + ') ' + s + '\n'; }).join('');
  };
  G.remote = async function (a, os, ctx, r) {
    if (a[0] === 'add') { if (r.remote[a[1]]) throw gagal('error: remote ' + a[1] + ' already exists.', 3); r.remote[a[1]] = a[2]; return ''; }
    if (a[0] === 'remove' || a[0] === 'rm') { delete r.remote[a[1]]; return ''; }
    if (a[0] === 'set-url') { r.remote[a[1]] = a[2]; return ''; }
    if (a[0] === 'get-url') return (r.remote[a[1]] || '') + '\n';
    return Object.keys(r.remote).map(function (n) { return a[0] === '-v' ? n + '\t' + r.remote[n] + ' (fetch)\n' + n + '\t' + r.remote[n] + ' (push)\n' : n + '\n'; }).join('');
  };
  function pusat(os, url) { os.pusat = os.pusat || {}; return os.pusat[url] || (os.pusat[url] = { cabang: {}, komit: {} }); }
  G.push = async function (a, os, ctx, r) {
    const o = P.pilah(a), n = o._[0] || 'origin', c = o._[1] || r.HEAD;
    if (!r.remote[n]) throw gagal(o._[0] ? "fatal: '" + n + "' does not appear to be a git repository\nfatal: Could not read from remote repository." : 'fatal: No configured push destination.\nEither specify the URL from the command-line or configure a remote repository using\n\n    git remote add <name> <url>', 128);
    if (!r.cabang[c]) throw gagal('error: src refspec ' + c + ' does not match any');
    if (!o._[0] && !r.hulu[c] && !o.u) throw gagal('fatal: The current branch ' + c + ' has no upstream branch.\nTo push the current branch and set the remote as upstream, use\n\n    git push --set-upstream origin ' + c + '\n', 128);
    const u = pusat(os, r.remote[n]), lama = u.cabang[c], baru = r.cabang[c];
    if (o.u || o['set-upstream']) r.hulu[c] = n + '/' + c;
    const setel = o.u || o['set-upstream'] ? "branch '" + c + "' set up to track '" + n + '/' + c + "'.\n" : '';
    if (lama === baru) return setel + 'Everything up-to-date\n';
    if (lama && leluhur(r, baru).indexOf(lama) === -1 && !o.f && !o.force) throw gagal('To ' + r.remote[n] + '\n ! [rejected]        ' + c + ' -> ' + c + " (fetch first)\nerror: failed to push some refs to '" + r.remote[n] + "'\nhint: Updates were rejected because the remote contains work that you do not\nhint: have locally. Use 'git pull' before pushing again.");
    const J = leluhur(r, baru);
    J.forEach(function (k) { u.komit[k] = r.komit[k]; });
    u.cabang[c] = baru;
    r.jauh[n + '/' + c] = baru;
    return 'Enumerating objects: ' + J.length * 3 + ', done.\nWriting objects: 100% (' + J.length * 3 + '/' + J.length * 3 + '), done.\nTo ' + r.remote[n] + '\n' + (lama ? '   ' + pendek(lama) + '..' + pendek(baru) + '  ' : ' * [new branch]      ') + c + ' -> ' + c + '\n' + setel + '(remote-nya tiruan, tidak ada yang dikirim ke internet)\n';
  };
  G.fetch = async function (a, os, ctx, r) { const n = a.filter(function (x) { return x[0] !== '-'; })[0] || 'origin'; if (!r.remote[n]) throw gagal("fatal: '" + n + "' does not appear to be a git repository", 128); const u = pusat(os, r.remote[n]); let h = ''; Object.keys(u.cabang).forEach(function (c) { if (r.jauh[n + '/' + c] !== u.cabang[c]) h += '   ' + (r.jauh[n + '/' + c] ? pendek(r.jauh[n + '/' + c]) + '..' + pendek(u.cabang[c]) : '* [new branch]     ') + '  ' + c + ' -> ' + n + '/' + c + '\n'; Object.assign(r.komit, u.komit); r.jauh[n + '/' + c] = u.cabang[c]; }); return h ? 'From ' + r.remote[n] + '\n' + h : ''; };
  G.pull = async function (a, os, ctx, r) { const o = P.pilah(a), n = o._[0] || 'origin', c = o._[1] || r.HEAD, f = await G.fetch([n], os, ctx, r); if (!r.jauh[n + '/' + c]) throw gagal("fatal: couldn't find remote ref " + c, 128); const m = await G.merge([n + '/' + c], os, ctx, r); return typeof m === 'string' ? f + m : { o: f + m.o, e: m.e, k: m.k }; };
  G.clone = async function (a, os, ctx) {
    const o = P.pilah(a, ['b', 'depth']), url = o._[0];
    if (!url) throw gagal('fatal: You must specify a repository to clone.', 129);
    const n = o._[1] || P.nama(url.replace(/\/$/, '')).replace(/\.git$/, ''), akar = urai(ctx.cwd, n);
    if (await ctx.fs.exists(akar)) throw gagal("fatal: destination path '" + n + "' already exists and is not an empty directory.", 128);
    const u = pusat(os, url);
    if (!Object.keys(u.cabang).length) {               // repositori yang belum pernah dikirim dari sini: isi dengan contoh
      const s = { komit: u.komit, atur: { 'user.name': 'Pemilik Repo', 'user.email': 'pemilik@contoh.id' } }, T = { 'README.md': '# ' + n + '\n\nRepositori contoh.\n' };
      const x = buatKomit(s, 'Mulai proyek', [], T);
      u.komit[x].waktu -= 864e5;
      const y = buatKomit(s, 'Tambah halaman utama', [x], Object.assign({ 'index.html': '<h1>' + n + '</h1>\n' }, T));
      u.komit[y].waktu -= 36e5;
      u.cabang.main = y;
    }
    await G.init([n], os, ctx);
    const r = os.repo[akar], c = o.b || (u.cabang.main ? 'main' : Object.keys(u.cabang)[0]);
    Object.assign(r.komit, u.komit);
    r.remote.origin = url;
    Object.keys(u.cabang).forEach(function (x) { r.jauh['origin/' + x] = u.cabang[x]; });
    r.HEAD = c;
    r.cabang[c] = u.cabang[c];
    r.hulu[c] = 'origin/' + c;
    r.indeks = salin(pohon(r, u.cabang[c]));
    await tuliskan(ctx.fs, r, {}, r.indeks);
    r.catatan.unshift([u.cabang[c], 'clone: from ' + url]);
    await catatKepala(ctx.fs, r);
    return "Cloning into '" + n + "'...\nremote: Enumerating objects: " + Object.keys(u.komit).length * 3 + ', done.\nReceiving objects: 100%, done.\n';
  };

  G['cherry-pick'] = async function (a, os, ctx, r) {
    const id = cariKomit(r, a[0]), k = r.komit[id], A = pohon(r, k.induk[0]), B = k.pohon, T = pohon(r, ujung(r)), X = salin(T);
    for (const d of daftarBeda(A, B)) { const n = d[1]; if (T[n] === A[n]) { if (n in B) X[n] = B[n]; else delete X[n]; } else { const g = gabung3(A[n] || '', T[n] || '', B[n] || '', pendek(id)); if (g.bentrok) throw gagal('error: could not apply ' + pendek(id) + '... ' + k.pesan + '\nBerkas ' + n + ' sudah berubah di cabang ini, jadi perbaiki langsung isinya.'); X[n] = g.isi; } }
    await tuliskan(ctx.fs, r, T, X);
    r.indeks = salin(X);
    const baru = buatKomit(r, k.pesan, [ujung(r)], X), g = ringkasBeda(T, X);
    majukan(r, baru);
    r.catatan.unshift([baru, 'cherry-pick: ' + k.pesan]);
    await catatKepala(ctx.fs, r);
    return '[' + r.HEAD + ' ' + pendek(baru) + '] ' + k.pesan.split('\n')[0] + '\n' + g.teks + g.baru;
  };
  /** Mencari commit yang mulai merusak dengan membagi dua, seperti pencarian biner. */
  G.bisect = async function (a, os, ctx, r) {
    const apa = a[0];
    if (apa === 'start') { r.telusur = { buruk: null, baik: [], asal: r.lepas || r.HEAD, lepas: !!r.lepas }; if (a[1]) r.telusur.buruk = cariKomit(r, a[1]); a.slice(2).forEach(function (x) { r.telusur.baik.push(cariKomit(r, x)); }); return lanjut(); }
    const t = r.telusur;
    if (!t) throw gagal('You need to start by "git bisect start"');
    if (apa === 'reset') { r.telusur = null; delete r.tag['refs/bisect/bad']; await pindah(os, ctx, r, t.lepas ? t.asal : r.cabang[t.asal], t.asal, t.lepas); return "Switched to branch '" + t.asal + "'\n"; }
    if (apa === 'bad' || apa === 'new') { t.buruk = cariKomit(r, a[1]); return lanjut(); }
    if (apa === 'good' || apa === 'old') { t.baik.push(cariKomit(r, a[1])); return lanjut(); }
    if (apa === 'run') {
      let h = '';
      for (let i = 0; i < 40; i++) {
        h += 'running ' + a.slice(1).map(function (x) { return "'" + x + "'"; }).join(' ') + '\n';
        const x = await ctx.exec(a.slice(1).map(P.kutip).join(' '), { cwd: ctx.cwd });
        h += x.stdout + x.stderr;
        const y = await G.bisect([x.exitCode ? 'bad' : 'good'], os, ctx, r);
        h += y;
        if (/is the first bad commit/.test(y)) return h + 'bisect found first bad commit\n';
      }
      return h;
    }
    throw gagal('usage: git bisect start|bad|good|run|reset');
    async function lanjut() {
      const t2 = r.telusur;
      if (!t2.buruk) return 'status: waiting for both good and bad commits\n';
      if (!t2.baik.length) return 'status: waiting for good commit(s), bad commit known\n';
      r.tag['refs/bisect/bad'] = t2.buruk;
      const aman = t2.baik.reduce(function (x, y) { return x.concat(leluhur(r, y)); }, []), c = leluhur(r, t2.buruk).filter(function (x) { return aman.indexOf(x) === -1; });
      if (c.length < 2) return t2.buruk + ' is the first bad commit\n' + (await G.show([t2.buruk, '--stat'], os, ctx, r));
      const p = c[Math.floor(c.length / 2)], sisa = Math.floor(c.length / 2) - 1;
      await pindah(os, ctx, r, p, p, true);
      return 'Bisecting: ' + sisa + ' revision' + (sisa === 1 ? '' : 's') + ' left to test after this (roughly ' + Math.floor(Math.log2(c.length)) + ' step' + (Math.floor(Math.log2(c.length)) === 1 ? '' : 's') + ')\n[' + p + '] ' + r.komit[p].pesan.split('\n')[0] + '\n';
    }
  };

  const LAGI = { rebase: 'rebase', submodule: 'submodule', worktree: 'worktree' };
  P.daftar.git = async function (a, os, ctx) {
    while (a[0] === '-C' || a[0] === '-c') a = a.slice(2);
    const n = a[0];
    if (!n || n === '--help' || n === 'help') return 'usage: git <command>\n\nYang tersedia di sini:\n  ' + Object.keys(G).join(', ').replace(/(.{60,72}), /g, '$1,\n  ') + '\n';
    if (n === '--version') return 'git version 2.43.0\n';
    if (LAGI[n]) throw gagal('git ' + n + ' belum tersedia di terminal ini.');
    if (!G[n]) throw gagal("git: '" + n + "' is not a git command. See 'git --help'.");
    // Folder .git yang dihapus berarti repositorinya ikut hilang, sama seperti aslinya.
    for (const p of Object.keys(os.repo)) if (!(await ctx.fs.dasar.exists(p + '/.git'))) delete os.repo[p];
    const h = await G[n](a.slice(1), os, ctx, /^(init|clone|config)$/.test(n) ? null : cariRepo(os, ctx.cwd));
    const senyap = a.slice(1).some(function (x) { return /^-[a-z]*q/.test(x) || x === '--quiet'; });
    if (typeof h !== 'string') return h;
    if (senyap && n === 'merge') return h.split('\n').filter(function (x) { return /^(Auto-merging|CONFLICT)/.test(x); }).map(function (x) { return x + '\n'; }).join('');
    if (senyap && /^(init|commit|switch|checkout|clone|push|pull|fetch|reset|rm)$/.test(n)) return '';
    // Kabar seperti "Switched to branch" memang lewat jalur galat di git yang asli.
    return /^(switch|checkout|clone|push|fetch)$/.test(n) ? { o: '', e: h, k: 0 } : h;
  };
  /** Nama cabang untuk prompt, atau ''. */
  P.cabangGit = function (os, cwd) { try { const r = cariRepo(os, cwd); return r.lepas ? pendek(r.lepas) : r.HEAD; } catch (x) { return ''; } };
  P.repoGit = function (os, cwd) { try { return cariRepo(os, cwd); } catch (x) { return null; } };
})();
