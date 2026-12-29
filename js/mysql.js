/* ============================================================
   mysql.js — MySQL kecil di peramban, untuk halaman Coba kode.

   Penyimpanannya SQLite (sql.js). Berkas ini membaca perintah
   bergaya MySQL, mencatat struktur tabelnya sendiri, lalu
   menerjemahkannya. Tipe data, pesan galat, format desimal,
   AUTO_INCREMENT, trigger, dan prosedurnya dibuat mengikuti
   MySQL 8, tetapi ini bukan server sungguhan: tidak ada mesin
   penyimpanan InnoDB, penguncian, atau statistiknya.

   Seluruh isinya satu fungsi yang berdiri sendiri, karena teksnya
   disalin ke dalam Worker oleh js/mesin.js. Diuji oleh
   `node tools/uji-mesin.js` terhadap keluaran MySQL asli di materi.
   ============================================================ */
function intiMySql(SQL, contoh) {
  'use strict';

  /* ---------- Galat ---------- */
  function G(kode, status, pesan, saran) { this.kode = kode; this.status = status; this.pesan = pesan; this.saran = saran || ''; }
  G.prototype.toString = function () { return 'ERROR ' + this.kode + ' (' + this.status + '): ' + this.pesan; };
  const SARAN = {
    1064: 'Ada salah tulis di sekitar bagian yang dikutip. Sering kali koma, kurung, atau titik koma sebelumnya.',
    1146: 'Tabelnya belum dibuat, salah nama, atau ada di database lain. Cek dengan SHOW TABLES.',
    1054: 'Nama kolomnya tidak ada. Cek dengan DESC nama_tabel.',
    1052: 'Nama kolom ini ada di lebih dari satu tabel. Tulis bersama tabelnya, misalnya m.nim.',
    1055: 'Kolom yang ditampilkan harus ada di GROUP BY atau dibungkus fungsi seperti COUNT dan MAX.',
    1062: 'Nilai itu sudah ada, sedangkan kolomnya harus unik.',
    1452: 'Baris induknya belum ada. Isi dulu tabel yang dirujuk.',
    1451: 'Masih ada baris lain yang merujuk ke baris ini.',
    1136: 'Banyaknya nilai tidak sama dengan banyaknya kolom.',
    1050: 'Tabel dengan nama itu sudah ada. Pakai CREATE TABLE IF NOT EXISTS atau hapus dulu.',
    1046: 'Pilih database dulu, misalnya USE akademik;'
  };

  /* ---------- Memecah teks menjadi token ---------- */
  function token(s) {
    const h = [];
    let i = 0, baris = 1;
    const tambah = function (t, v, a, b, q) { h.push({ t: t, v: v, u: t === 'id' && !q ? v.toUpperCase() : '', a: a, b: b, baris: baris, q: !!q }); };
    while (i < s.length) {
      const c = s[i], a = i;
      if (c === '\n') { baris++; i++; continue; }
      if (/\s/.test(c)) { i++; continue; }
      if (c === '#' || (c === '-' && s[i + 1] === '-' && /\s|$/.test(s[i + 2] || ''))) { while (i < s.length && s[i] !== '\n') i++; continue; }
      if (c === '/' && s[i + 1] === '*') { const e = s.indexOf('*/', i + 2); const x = s.slice(i, e < 0 ? s.length : e + 2); baris += x.split('\n').length - 1; i += x.length; continue; }
      if (c === "'" || c === '"') {
        let v = '';
        i++;
        for (; i < s.length; i++) {
          if (s[i] === '\\') { const n = s[++i]; v += { n: '\n', t: '\t', r: '\r', 0: '\0', b: '\b', Z: '\x1a' }[n] || (n === '%' || n === '_' ? '\\' + n : n); continue; }
          if (s[i] === c) { if (s[i + 1] === c) { v += c; i++; continue; } break; }
          if (s[i] === '\n') baris++;
          v += s[i];
        }
        if (i >= s.length) throw salahTulis(s, a, baris);
        i++;
        // Dua teks yang bersebelahan digabung, seperti di MySQL.
        const p = h[h.length - 1];
        if (p && p.t === 'str' && !/\S/.test(s.slice(p.b, a))) { p.v += v; p.b = i; } else tambah('str', v, a, i);
        continue;
      }
      if (c === '`') { const e = s.indexOf('`', i + 1); if (e < 0) throw salahTulis(s, a, baris); i = e + 1; tambah('id', s.slice(a + 1, e), a, i, true); continue; }
      let m = /^(?:0x[0-9a-f]+|\d+\.?\d*(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?)/i.exec(s.slice(i, i + 60));
      if (m && !/[A-Za-z_]/.test(s[i + m[0].length] || '')) { i += m[0].length; tambah('num', m[0], a, i); continue; }
      m = /^[A-Za-z0-9_$\u0080-\uffff]+/.exec(s.slice(i, i + 200));
      if (m) { i += m[0].length; tambah('id', m[0], a, i); continue; }
      m = /^@@?(?:`[^`]+`|[\w.$]+)/.exec(s.slice(i, i + 100));
      if (m) { i += m[0].length; tambah(m[0][1] === '@' ? 'sys' : 'var', m[0].replace(/^@+|`/g, ''), a, i); continue; }
      m = /^(?:<=>|<<|>>|<=|>=|<>|!=|:=|\|\||&&|->>|->|[-+*/%=<>(),;.!~^&|?:@])/.exec(s.slice(i, i + 3));
      if (!m) throw salahTulis(s, a, baris);
      i += m[0].length;
      tambah('op', m[0], a, i);
    }
    h.push({ t: 'eof', v: '', u: '', a: s.length, b: s.length, baris: baris });
    return h;
  }
  function salahTulis(s, a, baris) {
    return new G(1064, '42000', "You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near '" +
      s.slice(a, a + 80) + "' at line " + baris);
  }

  /** Pecah skrip menjadi perintah, mengikuti DELIMITER seperti program mysql. */
  function pecah(s) {
    const h = [];
    let d = ';', a = 0, i = 0;
    const simpan = function (b, tegak) { const x = s.slice(a, b); if (bersih(x)) h.push({ s: x.trim(), tegak: !!tegak }); };
    while (i < s.length) {
      if (!bersih(s.slice(a, i))) {
        const m = /^[ \t]*DELIMITER[ \t]+(\S+)[^\n]*(?:\n|$)/i.exec(s.slice(i));
        if (m && (i === 0 || s[i - 1] === '\n')) { d = m[1]; i += m[0].length; a = i; continue; }
      }
      const c = s[i];
      if (c === "'" || c === '"' || c === '`') { i++; while (i < s.length && s[i] !== c) { if (s[i] === '\\' && c !== '`') i++; i++; } i++; continue; }
      if (c === '#' || (c === '-' && s[i + 1] === '-' && /\s|$/.test(s[i + 2] || ''))) { while (i < s.length && s[i] !== '\n') i++; continue; }
      if (c === '/' && s[i + 1] === '*') { const e = s.indexOf('*/', i + 2); i = e < 0 ? s.length : e + 2; continue; }
      if (s.startsWith(d, i)) { simpan(i); i += d.length; a = i; continue; }
      if (s.startsWith('\\G', i)) { simpan(i, true); i += 2; a = i; while (s.startsWith(d, i)) { i += d.length; a = i; } continue; }
      i++;
    }
    simpan(s.length);
    return h;
  }
  function bersih(x) { return x.replace(/\/\*[\s\S]*?\*\/|(?:--(?=\s|$)|#)[^\n]*/g, '').trim(); }

  /* ---------- Pembaca (parser) ---------- */
  const AKHIR_ALIAS = new Set(('FROM WHERE GROUP HAVING ORDER LIMIT UNION INTERSECT EXCEPT ON USING JOIN INNER LEFT RIGHT CROSS NATURAL STRAIGHT_JOIN SET VALUES INTO FOR WINDOW AS AND OR XOR NOT ' +
    'IS IN LIKE BETWEEN REGEXP RLIKE DIV MOD ASC DESC WHEN THEN ELSE END OVER WITH SELECT ROWS RANGE SEPARATOR INTERVAL COLLATE UNTIL DO OFFSET PARTITION USE FORCE IGNORE LOCK LATERAL FULL').split(' '));
  const KATA_CADANG = new Set(('SELECT FROM WHERE GROUP HAVING ORDER LIMIT UNION JOIN INNER ON USING SET VALUES INTO TABLE CREATE DROP ALTER INSERT UPDATE DELETE AND OR NOT IN IS LIKE BETWEEN CASE WHEN THEN ELSE ' +
    'AS BY KEY PRIMARY FOREIGN REFERENCES INDEX UNIQUE CHECK CONSTRAINT DEFAULT NULL EXISTS DISTINCT ASC DESC WITH FOR TO GRANT REVOKE TRIGGER PROCEDURE RANK ROWS SYSTEM GROUPS WINDOW OVER LAG LEAD ROW_NUMBER DENSE_RANK').split(' '));
  const SATUAN = new Set('MICROSECOND SECOND MINUTE HOUR DAY WEEK MONTH QUARTER YEAR'.split(' '));

  function Baca(s) { this.s = s; this.t = token(s); this.i = 0; }
  const P = Baca.prototype;
  P.kini = function () { return this.t[this.i]; };
  P.gagal = function (x) { x = x || this.kini(); throw salahTulis(this.s, x.a, x.baris); };
  P.lihat = function (k, n) { const x = this.t[this.i + (n || 0)]; return !!x && (x.u === k || (x.t === 'op' && x.v === k)); };
  P.ambil = function () { for (let j = 0; j < arguments.length; j++) if (!this.lihat(arguments[j], j)) return false; this.i += arguments.length; return true; };
  P.wajib = function () { for (let j = 0; j < arguments.length; j++) { if (!this.lihat(arguments[j])) this.gagal(); this.i++; } };
  P.salahSatu = function (daftar) { const x = daftar.split(' ').find(function (k) { return this.lihat(k); }, this); if (x) this.i++; return x || ''; };
  P.nama = function () { const x = this.kini(); if (x.t !== 'id' || (!x.q && KATA_CADANG.has(x.u))) this.gagal(); this.i++; return x.v; };
  P.namaBebas = function () { const x = this.kini(); if (x.t !== 'id') this.gagal(); this.i++; return x.v; };
  P.namaTabel = function () { let a = this.nama(), db = null; if (this.ambil('.')) { db = a; a = this.namaBebas(); } return { db: db, nama: a }; };
  P.daftar = function (f) { const h = [f.call(this)]; while (this.ambil(',')) h.push(f.call(this)); return h; };
  P.kurung = function (f) { this.wajib('('); const h = f.call(this); this.wajib(')'); return h; };
  P.daftarNama = function () { return this.kurung(function () { return this.daftar(this.nama); }); };
  P.angka = function () { const x = this.kini(); if (x.t !== 'num') this.gagal(); this.i++; return Number(x.v); };
  P.selesai = function () { this.ambil(';'); if (this.kini().t !== 'eof') this.gagal(); };

  /* Ekspresi; urutan kekuatannya mengikuti MySQL. */
  P.eks = function () {
    let a = this.eXor();
    while (this.lihat('OR') || this.lihat('||')) { this.i++; a = { k: 'bin', op: 'OR', a: a, b: this.eXor() }; }
    return a;
  };
  P.eXor = function () { let a = this.eDan(); while (this.ambil('XOR')) a = { k: 'xor', a: a, b: this.eDan() }; return a; };
  P.eDan = function () { let a = this.eTidak(); while (this.lihat('AND') || this.lihat('&&')) { this.i++; a = { k: 'bin', op: 'AND', a: a, b: this.eTidak() }; } return a; };
  P.eTidak = function () { return this.ambil('NOT') ? { k: 'un', op: 'NOT', a: this.eTidak() } : this.eBanding(); };
  P.eBanding = function () {
    let a = this.eBit();
    for (;;) {
      const op = this.salahSatu('= <=> >= > <= < <> !=');
      if (op) {
        const jenis = this.salahSatu('ANY SOME ALL');
        if (jenis) { a = { k: 'semua', op: op, a: a, semua: jenis === 'ALL', q: this.kurung(this.kueri) }; continue; }
        a = { k: 'banding', op: op, a: a, b: this.eBit() };
        continue;
      }
      if (this.ambil('IS')) {
        const bukan = this.ambil('NOT');
        const x = this.salahSatu('NULL TRUE FALSE UNKNOWN');
        if (!x) this.gagal();
        a = { k: 'is', a: a, bukan: bukan, x: x };
        continue;
      }
      const awal = this.i;
      const bukan = this.ambil('NOT');
      if (this.ambil('IN')) {
        this.wajib('(');
        if (this.lihat('SELECT') || this.lihat('WITH')) a = { k: 'in', a: a, bukan: bukan, q: this.kueri() };
        else a = { k: 'in', a: a, bukan: bukan, isi: this.daftar(this.eks) };
        this.wajib(')');
        continue;
      }
      if (this.ambil('BETWEEN')) { const x = this.eBit(); this.wajib('AND'); a = { k: 'antara', a: a, bukan: bukan, x: x, y: this.eBit() }; continue; }
      if (this.ambil('LIKE')) { const p = this.eBit(); a = { k: 'like', a: a, bukan: bukan, p: p, lepas: this.ambil('ESCAPE') ? this.eBit() : null }; continue; }
      if (this.ambil('REGEXP') || this.ambil('RLIKE')) { a = { k: 'fn', nama: 'REGEXP_LIKE', args: [a, this.eBit()] }; if (bukan) a = { k: 'un', op: 'NOT', a: a }; continue; }
      this.i = awal;
      return a;
    }
  };
  P.eBit = function () { let a = this.eJumlah(), op; while ((op = this.salahSatu('| & << >>'))) a = { k: 'bin', op: op, a: a, b: this.eJumlah() }; return a; };
  P.eJumlah = function () {
    let a = this.eKali();
    for (;;) {
      const op = this.salahSatu('+ -');
      if (!op) return a;
      if (this.lihat('INTERVAL')) { const v = this.interval(); a = { k: 'geser', a: a, n: v.n, s: v.s, tanda: op }; } else a = { k: 'bin', op: op, a: a, b: this.eKali() };
    }
  };
  P.interval = function () {
    this.wajib('INTERVAL');
    const n = this.eks(), s = this.kini();
    if (!SATUAN.has(s.u)) this.gagal();
    this.i++;
    return { n: n, s: s.u };
  };
  P.eKali = function () { let a = this.eSatu(), op; while ((op = this.salahSatu('* / DIV % MOD'))) a = { k: 'bin', op: op === 'MOD' ? '%' : op, a: a, b: this.eSatu() }; return a; };
  P.eSatu = function () {
    if (this.ambil('-')) { const a = this.eSatu(); return a.k === 'angka' && a.v[0] !== '-' ? { k: 'angka', v: '-' + a.v } : { k: 'un', op: '-', a: a }; }
    if (this.ambil('+')) return this.eSatu();
    if (this.ambil('!')) return { k: 'un', op: 'NOT', a: this.eSatu() };
    if (this.ambil('~')) return { k: 'un', op: '~', a: this.eSatu() };
    if (this.ambil('BINARY')) return { k: 'biner', a: this.eSatu() };
    let a = this.eDasar();
    for (;;) {
      if (this.ambil('COLLATE')) { const c = this.namaBebas(); a = { k: 'biner', a: a, peka: /_bin$|_cs$/i.test(c) }; } else if (this.ambil('->>')) a = { k: 'fn', nama: 'JSON_UNQUOTE', args: [{ k: 'fn', nama: 'JSON_EXTRACT', args: [a, this.eDasar()] }] };
      else if (this.ambil('->')) a = { k: 'fn', nama: 'JSON_EXTRACT', args: [a, this.eDasar()] };
      else return a;
    }
  };
  P.eDasar = function () {
    const x = this.kini();
    if (x.t === 'num') { this.i++; return { k: 'angka', v: /^0x/i.test(x.v) ? String(parseInt(x.v, 16)) : x.v }; }
    if (x.t === 'str') { this.i++; return { k: 'teks', v: x.v }; }
    if (x.t === 'var') { this.i++; if (this.ambil(':=')) return { k: 'isiVar', nama: x.v, e: this.eks() }; return { k: 'var', nama: x.v }; }
    if (x.t === 'sys') { this.i++; return { k: 'sys', nama: x.v.replace(/^(?:global|session)\./i, '') }; }
    if (this.ambil('(')) {
      if (this.lihat('SELECT') || this.lihat('WITH')) { const q = this.kueri(); this.wajib(')'); return { k: 'sub', q: q }; }
      const d = this.daftar(this.eks);
      this.wajib(')');
      return d.length > 1 ? { k: 'baris', isi: d } : { k: 'kurung', a: d[0] };
    }
    if (x.t !== 'id') this.gagal();
    if (!x.q) {
      if (this.ambil('NULL')) return { k: 'null' };
      if (this.ambil('TRUE')) return { k: 'angka', v: '1' };
      if (this.ambil('FALSE')) return { k: 'angka', v: '0' };
      if (this.ambil('DEFAULT')) return { k: 'bawaan' };
      if (this.ambil('EXISTS')) return { k: 'ada', q: this.kurung(this.kueri) };
      if (this.ambil('ROW', '(')) { this.i--; return { k: 'baris', isi: this.kurung(function () { return this.daftar(this.eks); }) }; }
      if (this.ambil('CASE')) {
        const c = { k: 'case', dasar: this.lihat('WHEN') ? null : this.eks(), kapan: [], lain: null };
        while (this.ambil('WHEN')) { const w = this.eks(); this.wajib('THEN'); c.kapan.push([w, this.eks()]); }
        if (!c.kapan.length) this.gagal();
        if (this.ambil('ELSE')) c.lain = this.eks();
        this.wajib('END');
        return c;
      }
      const lanjut = this.t[this.i + 1];
      if (/^(DATE|TIME|TIMESTAMP)$/.test(x.u) && lanjut.t === 'str') { this.i += 2; return { k: 'teks', v: lanjut.v, tgl: x.u === 'DATE' ? 'tgl' : 'waktu' }; }
      if (/^(CURRENT_DATE|CURRENT_TIMESTAMP|CURRENT_TIME|LOCALTIME|UTC_DATE|UTC_TIMESTAMP|CURRENT_USER)$/.test(x.u) && lanjut.v !== '(') { this.i++; return { k: 'fn', nama: x.u, args: [] }; }
      if (lanjut.v === '(' && lanjut.t === 'op') return this.fungsi();
      if (KATA_CADANG.has(x.u)) this.gagal();
    }
    this.i++;
    const h = { k: 'kol', tabel: null, nama: x.v };
    if (this.ambil('.')) { if (this.ambil('*')) this.gagal(); h.tabel = h.nama; h.nama = this.namaBebas(); if (this.ambil('.')) { h.tabel = h.nama; h.nama = this.namaBebas(); } }
    return h;
  };
  P.fungsi = function () {
    const nama = this.kini().u || this.kini().v.toUpperCase();
    const f = { k: 'fn', nama: nama, args: [] };
    this.i += 2;
    if (nama === 'CAST' || nama === 'CONVERT') {
      const a = this.eks();
      if (nama === 'CONVERT' && this.ambil('USING')) { this.namaBebas(); this.wajib(')'); return a; }
      if (nama === 'CAST') this.wajib('AS'); else this.wajib(',');
      const t = this.tipe();
      this.wajib(')');
      return { k: 'cast', a: a, tipe: t };
    }
    if (nama === 'EXTRACT') { f.args.push({ k: 'teks', v: this.kini().u }); this.i++; this.wajib('FROM'); f.args.push(this.eks()); this.wajib(')'); return f; }
    if (nama === 'TIMESTAMPDIFF' || nama === 'TIMESTAMPADD') { f.args.push({ k: 'teks', v: this.kini().u }); this.i++; this.wajib(','); f.args = f.args.concat(this.daftar(this.eks)); this.wajib(')'); return f; }
    if (/^(DATE_ADD|DATE_SUB|ADDDATE|SUBDATE)$/.test(nama)) {
      const a = this.eks();
      this.wajib(',');
      const v = this.lihat('INTERVAL') ? this.interval() : { n: this.eks(), s: 'DAY' };
      this.wajib(')');
      return { k: 'geser', a: a, n: v.n, s: v.s, tanda: /SUB/.test(nama) ? '-' : '+' };
    }
    if (nama === 'TRIM') {
      const sisi = this.salahSatu('BOTH LEADING TRAILING') || 'BOTH';
      let a = this.lihat('FROM') ? null : this.eks(), apa = null;
      if (this.ambil('FROM')) { apa = a; a = this.eks(); }
      this.wajib(')');
      return { k: 'fn', nama: 'TRIM', args: [a, { k: 'teks', v: sisi }].concat(apa ? [apa] : []) };
    }
    if (/^(SUBSTRING|SUBSTR|MID)$/.test(nama)) {
      f.nama = 'SUBSTRING';
      f.args.push(this.eks());
      if (this.ambil('FROM')) { f.args.push(this.eks()); if (this.ambil('FOR')) f.args.push(this.eks()); } else while (this.ambil(',')) f.args.push(this.eks());
      this.wajib(')');
      return f;
    }
    if (nama === 'POSITION') { const a = this.eBit(); this.wajib('IN'); f.nama = 'LOCATE'; f.args = [a, this.eks()]; this.wajib(')'); return f; }
    if (this.ambil('*')) f.bintang = true;
    else if (!this.lihat(')')) {
      f.distinct = this.ambil('DISTINCT') || (this.ambil('ALL') && false);
      f.args = this.daftar(this.eks);
      if (nama === 'GROUP_CONCAT') { if (this.ambil('ORDER', 'BY')) f.urut = this.daftarUrut(); if (this.ambil('SEPARATOR')) f.sep = this.eDasar(); }
      if (nama === 'CHAR' && this.ambil('USING')) this.namaBebas();
    }
    this.wajib(')');
    if (this.ambil('OVER')) f.over = this.lihat('(') ? this.jendela() : { acuan: this.nama() };
    return f;
  };
  P.jendela = function () {
    this.wajib('(');
    const w = { bagi: [], urut: [], bingkai: '' };
    if (this.kini().t === 'id' && !this.salahSatuLihat('PARTITION ORDER ROWS RANGE')) w.acuan = this.nama();
    if (this.ambil('PARTITION', 'BY')) w.bagi = this.daftar(this.eks);
    if (this.ambil('ORDER', 'BY')) w.urut = this.daftarUrut();
    const a = this.kini().a;
    while (!this.lihat(')')) { if (this.kini().t === 'eof') this.gagal(); this.i++; }
    w.bingkai = this.s.slice(a, this.kini().a);
    this.i++;
    return w;
  };
  P.salahSatuLihat = function (d) { return d.split(' ').some(function (k) { return this.lihat(k); }, this); };
  P.daftarUrut = function () { return this.daftar(function () { const e = this.eks(); const turun = this.ambil('DESC'); if (!turun) this.ambil('ASC'); return { e: e, turun: turun }; }); };

  /* Tipe data */
  P.tipe = function () {
    let n = this.namaBebas().toUpperCase();
    if (n === 'DOUBLE') this.ambil('PRECISION');
    if (n === 'CHARACTER' || n === 'NATIONAL') n = this.ambil('VARYING') ? 'VARCHAR' : 'CHAR';
    n = { INTEGER: 'INT', NUMERIC: 'DECIMAL', DEC: 'DECIMAL', BOOL: 'BOOLEAN', REAL: 'DOUBLE', INT4: 'INT', INT8: 'BIGINT' }[n] || n;
    const t = { n: n, p: [] };
    if (this.ambil('(')) { t.p = this.daftar(function () { const x = this.kini(); if (x.t !== 'num' && x.t !== 'str') this.gagal(); this.i++; return x.t === 'num' ? Number(x.v) : x.v; }); this.wajib(')'); }
    if (n === 'BOOLEAN') { t.n = 'TINYINT'; t.p = [1]; }
    if (n === 'SIGNED' || n === 'UNSIGNED') { this.ambil('INTEGER') || this.ambil('INT'); t.unsigned = n === 'UNSIGNED'; t.n = 'BIGINT'; }
    if (n === 'DECIMAL' && !t.p.length) t.p = [10, 0];
    if (n === 'DECIMAL' && t.p.length === 1) t.p.push(0);
    if (/^(CHAR|BINARY)$/.test(n) && !t.p.length) t.p = [1];
    if (n === 'VARCHAR' && !t.p.length) this.gagal();
    for (;;) {
      if (this.ambil('UNSIGNED')) t.unsigned = true;
      else if (this.ambil('ZEROFILL') || this.ambil('SIGNED')) continue;
      else if (this.ambil('CHARACTER', 'SET') || this.ambil('CHARSET')) t.set = this.namaBebas();
      else return t;
    }
  };

  /* SELECT */
  P.kueri = function () {
    let dengan = null;
    if (this.ambil('WITH')) {
      dengan = { rekursif: this.ambil('RECURSIVE'), isi: this.daftar(function () {
        const n = this.nama();
        const kolom = this.lihat('(') ? this.daftarNama() : null;
        this.wajib('AS');
        return { nama: n, kolom: kolom, q: this.kurung(this.kueri) };
      }) };
    }
    const bagian = [{ op: '', q: this.satuKueri() }];
    let op;
    while ((op = this.salahSatu('UNION INTERSECT EXCEPT'))) {
      if (op === 'UNION' && this.ambil('ALL')) op = 'UNION ALL'; else this.ambil('DISTINCT');
      bagian.push({ op: op, q: this.satuKueri() });
    }
    let q = bagian.length === 1 ? bagian[0].q : { k: 'gabung', bagian: bagian };
    if (bagian.length === 1 && q.batas !== undefined && (this.lihat('ORDER') || this.lihat('LIMIT'))) q = { k: 'gabung', bagian: bagian };
    if (dengan) q = Object.assign({}, q, { dengan: dengan });
    if (this.ambil('ORDER', 'BY')) q.urut = this.daftarUrut();
    if (this.ambil('LIMIT')) {
      q.batas = this.eDasar();
      if (this.ambil(',')) { q.lewat = q.batas; q.batas = this.eDasar(); } else if (this.ambil('OFFSET')) q.lewat = this.eDasar();
    }
    if (this.ambil('INTO')) q.ke = this.daftar(this.sasaran);
    if (this.ambil('FOR')) { this.salahSatu('UPDATE SHARE'); this.ambil('NOWAIT'); this.ambil('SKIP', 'LOCKED'); }
    this.ambil('LOCK', 'IN', 'SHARE', 'MODE');
    return q;
  };
  P.sasaran = function () { const x = this.kini(); if (x.t === 'var') { this.i++; return { k: 'var', nama: x.v }; } return { k: 'lokal', nama: this.nama() }; };
  P.satuKueri = function () {
    if (this.ambil('(')) { const q = this.kueri(); this.wajib(')'); return q; }
    if (this.ambil('TABLE')) return { k: 'select', isi: [{ bintang: true }], dari: Object.assign({ k: 'tabel' }, this.namaTabel()) };
    if (this.ambil('VALUES')) {
      const b = this.daftar(function () { this.ambil('ROW'); return this.kurung(function () { return this.daftar(this.eks); }); });
      return { k: 'nilai', baris: b };
    }
    this.wajib('SELECT');
    const q = { k: 'select' };
    while (this.salahSatu('ALL SQL_NO_CACHE SQL_CALC_FOUND_ROWS HIGH_PRIORITY')) { /* tidak berpengaruh di sini */ }
    q.distinct = this.ambil('DISTINCT') || this.ambil('DISTINCTROW');
    q.isi = this.daftar(function () {
      const a = this.kini();
      if (this.ambil('*')) return { bintang: true };
      if (a.t === 'id' && this.lihat('.', 1) && this.lihat('*', 2)) { this.i += 3; return { bintang: true, tabel: a.v }; }
      const e = this.eks();
      const teks = this.s.slice(a.a, this.t[this.i - 1].b);
      let alias = null;
      if (this.ambil('AS')) { const x = this.kini(); if (x.t !== 'id' && x.t !== 'str') this.gagal(); if (x.t === 'id' && !x.q && KATA_CADANG.has(x.u)) this.gagal(); this.i++; alias = x.v; } else { const x = this.kini(); if ((x.t === 'id' && (x.q || (!AKHIR_ALIAS.has(x.u) && !KATA_CADANG.has(x.u)))) || x.t === 'str') { this.i++; alias = x.v; } }
      return { e: e, alias: alias, teks: e.k === 'kol' ? e.nama : e.k === 'teks' ? e.v : teks };
    });
    if (this.ambil('INTO')) q.ke = this.daftar(this.sasaran);
    if (this.ambil('FROM') && !this.ambil('DUAL')) q.dari = this.sumber();
    if (this.ambil('WHERE')) q.di = this.eks();
    if (this.ambil('GROUP', 'BY')) { q.grup = this.daftar(function () { const e = this.eks(); this.salahSatu('ASC DESC'); return e; }); q.rollup = this.ambil('WITH', 'ROLLUP'); }
    if (this.ambil('HAVING')) q.punya = this.eks();
    if (this.ambil('WINDOW')) q.jendela = this.daftar(function () { const n = this.nama(); this.wajib('AS'); return { nama: n, w: this.jendela() }; });
    return q;
  };
  P.sumber = function () {
    let a = this.gabungan();
    while (this.ambil(',')) a = { k: 'join', jenis: ',', a: a, b: this.gabungan() };
    return a;
  };
  P.gabungan = function () {
    let a = this.satuSumber();
    for (;;) {
      let jenis = '';
      const alami = this.ambil('NATURAL');
      if (this.ambil('INNER', 'JOIN') || this.ambil('JOIN') || this.ambil('STRAIGHT_JOIN')) jenis = 'JOIN';
      else if (this.ambil('CROSS', 'JOIN')) jenis = 'CROSS JOIN';
      else {
        const s = this.salahSatu('LEFT RIGHT');
        if (!s) { if (alami) this.gagal(); return a; }
        this.ambil('OUTER');
        this.wajib('JOIN');
        jenis = s + ' JOIN';
      }
      const j = { k: 'join', jenis: jenis, alami: alami, a: a, b: this.satuSumber() };
      if (this.ambil('ON')) j.on = this.eks(); else if (this.ambil('USING')) j.using = this.daftarNama();
      else if (!alami && jenis !== 'JOIN' && jenis !== 'CROSS JOIN') this.gagal();
      a = j;
    }
  };
  P.satuSumber = function () {
    this.ambil('LATERAL');
    if (this.ambil('(')) {
      if (this.lihat('SELECT') || this.lihat('WITH') || this.lihat('VALUES') || this.lihat('(')) {
        const q = this.kueri();
        this.wajib(')');
        const alias = this.aliasTabel();
        if (!alias) throw new G(1248, '42000', 'Every derived table must have its own alias', 'Beri nama untuk subkueri di FROM, misalnya (SELECT ...) AS x.');
        return { k: 'turunan', q: q, alias: alias, kolom: this.lihat('(') ? this.daftarNama() : null };
      }
      const s = this.sumber();
      this.wajib(')');
      return { k: 'kurung', a: s };
    }
    const t = Object.assign({ k: 'tabel' }, this.namaTabel());
    t.alias = this.aliasTabel();
    while (this.salahSatuLihat('USE FORCE IGNORE') && (this.lihat('INDEX', 1) || this.lihat('KEY', 1))) { this.i += 2; this.kurung(function () { if (!this.lihat(')')) this.daftar(this.namaBebas); }); }
    return t;
  };
  P.aliasTabel = function () {
    if (this.ambil('AS')) return this.nama();
    const x = this.kini();
    if (x.t === 'id' && (x.q || (!AKHIR_ALIAS.has(x.u) && !KATA_CADANG.has(x.u)))) { this.i++; return x.v; }
    return null;
  };

  /* Struktur tabel */
  P.kolomBaru = function (nama) {
    const k = { nama: nama || this.nama(), tipe: this.tipe(), wajib: false };
    const kunci = [];
    for (;;) {
      if (this.ambil('NOT', 'NULL')) k.wajib = true;
      else if (this.ambil('NULL')) k.wajib = false;
      else if (this.ambil('DEFAULT')) k.bawaan = this.lihat('(') ? this.kurung(this.eks) : this.eSatu();
      else if (this.ambil('ON', 'UPDATE')) k.saatUbah = this.eDasar();
      else if (this.ambil('AUTO_INCREMENT')) k.otomatis = true;
      else if (this.ambil('PRIMARY', 'KEY') || (this.lihat('KEY') && this.ambil('KEY'))) kunci.push({ j: 'pk', kolom: [k.nama] });
      else if (this.ambil('UNIQUE')) { this.ambil('KEY'); kunci.push({ j: 'unik', kolom: [k.nama] }); } else if (this.ambil('COMMENT')) k.komentar = this.eDasar().v;
      else if (this.ambil('COLLATE')) this.namaBebas();
      else if (this.ambil('REFERENCES')) { this.rujukan(); /* MySQL membaca bentuk ini tetapi mengabaikannya */ } else if (this.lihat('CONSTRAINT') || this.lihat('CHECK')) { const n = this.ambil('CONSTRAINT') ? this.nama() : null; this.wajib('CHECK'); kunci.push(this.cek(n, k.nama)); } else if (this.ambil('GENERATED', 'ALWAYS', 'AS') || this.ambil('AS')) { k.hitung = this.kurungTeks(); k.simpan = this.ambil('STORED'); if (!k.simpan) this.ambil('VIRTUAL'); } else break;
    }
    return { kolom: k, kunci: kunci };
  };
  P.kurungTeks = function () { this.wajib('('); const a = this.kini().a; const e = this.eks(); const teks = this.s.slice(a, this.kini().a); this.wajib(')'); return { e: e, teks: teks }; };
  P.cek = function (nama) { const c = this.kurungTeks(); this.ambil('NOT', 'ENFORCED') || this.ambil('ENFORCED'); return { j: 'cek', nama: nama, e: c.e, teks: c.teks }; };
  P.rujukan = function () {
    const t = this.namaTabel(), r = { tabel: t, kolom: this.daftarNama(), hapus: '', ubah: '' };
    while (this.ambil('ON')) {
      const apa = this.salahSatu('DELETE UPDATE');
      const aksi = this.ambil('SET', 'NULL') ? 'SET NULL' : this.ambil('SET', 'DEFAULT') ? 'SET DEFAULT' : this.ambil('NO', 'ACTION') ? 'NO ACTION' : this.salahSatu('CASCADE RESTRICT');
      if (!apa || !aksi) this.gagal();
      r[apa === 'DELETE' ? 'hapus' : 'ubah'] = aksi;
    }
    return r;
  };
  P.kolomIndeks = function () { return this.kurung(function () { return this.daftar(function () { const n = this.nama(); if (this.ambil('(')) { this.angka(); this.wajib(')'); } this.salahSatu('ASC DESC'); return n; }); }); };
  /** Kunci, indeks, dan batasan yang berdiri sendiri; null kalau yang dibaca ternyata kolom. */
  P.kunciBaru = function () {
    let nama = null;
    if (this.ambil('CONSTRAINT')) nama = this.salahSatuLihat('PRIMARY UNIQUE FOREIGN CHECK') ? null : this.nama();
    if (this.ambil('PRIMARY', 'KEY')) return { j: 'pk', kolom: this.kolomIndeks() };
    if (this.ambil('UNIQUE')) { this.salahSatu('INDEX KEY'); if (!this.lihat('(')) nama = this.nama(); return { j: 'unik', nama: nama, kolom: this.kolomIndeks() }; }
    if (this.ambil('FOREIGN', 'KEY')) { if (!this.lihat('(')) nama = nama || this.nama(); const kolom = this.kolomIndeks(); this.wajib('REFERENCES'); return Object.assign({ j: 'fk', nama: nama, kolomAnak: kolom }, this.rujukan()); }
    if (this.ambil('CHECK')) return this.cek(nama);
    if (this.ambil('FULLTEXT') || this.ambil('INDEX') || this.ambil('KEY')) { this.salahSatu('INDEX KEY'); if (!this.lihat('(')) nama = this.nama(); return { j: 'indeks', nama: nama, kolom: this.kolomIndeks() }; }
    return null;
  };

  /* Satu perintah */
  P.perintah = function () {
    const x = this.kini();
    if (this.salahSatuLihat('SELECT WITH ( TABLE VALUES')) return { p: 'kueri', q: this.kueri() };
    if (this.lihat('INSERT') || this.lihat('REPLACE')) return this.sisip();
    if (this.ambil('UPDATE')) {
      this.ambil('IGNORE');
      const c = { p: 'ubah', dari: this.sumber() };
      this.wajib('SET');
      c.isi = this.daftar(this.penetapan);
      return this.ekor(c);
    }
    if (this.ambil('DELETE')) {
      const c = { p: 'hapus' };
      if (this.ambil('FROM')) {
        const a = this.i;
        const t = this.daftar(function () { const n = this.namaTabel(); this.ambil('.', '*'); return n.nama; });
        if (this.ambil('USING')) { c.sasaran = t; c.dari = this.sumber(); } else { this.i = a; c.dari = this.sumber(); }
      } else { c.sasaran = this.daftar(function () { const n = this.namaTabel(); this.ambil('.', '*'); return n.nama; }); this.wajib('FROM'); c.dari = this.sumber(); }
      return this.ekor(c);
    }
    if (this.ambil('CREATE')) return this.buat();
    if (this.ambil('DROP')) return this.buang();
    if (this.ambil('ALTER', 'TABLE')) return this.alter();
    if (this.ambil('ALTER', 'DATABASE')) { while (this.kini().t !== 'eof') this.i++; return { p: 'abaikan' }; }
    if (this.ambil('RENAME', 'TABLE')) { const a = this.namaTabel(); this.wajib('TO'); return { p: 'alter', tabel: a, aksi: [{ a: 'namai', nama: this.nama() }] }; }
    if (this.ambil('TRUNCATE')) { this.ambil('TABLE'); return { p: 'kosongkan', tabel: this.namaTabel() }; }
    if (this.ambil('USE')) return { p: 'pakai', db: this.nama() };
    if (this.ambil('DESC') || this.ambil('DESCRIBE') || this.ambil('EXPLAIN')) {
      if (this.ambil('ANALYZE') || this.ambil('FORMAT', '=') || this.salahSatuLihat('SELECT WITH UPDATE DELETE INSERT (')) {
        const m = /\b(?:SELECT|WITH|UPDATE|DELETE|INSERT)\b[\s\S]*$/i.exec(this.s.slice(this.kini().a));
        const isi = m ? m[0] : this.gagal();
        this.i = this.t.length - 1;
        return { p: 'jelaskan', q: isi };
      }
      return { p: 'desc', tabel: this.namaTabel() };
    }
    if (this.ambil('SHOW')) return this.tampilkan();
    if (this.ambil('START', 'TRANSACTION')) { while (this.kini().t !== 'eof' && !this.lihat(';')) this.i++; return { p: 'mulai' }; }
    if (x.u === 'BEGIN' && (this.t[this.i + 1].t === 'eof' || this.lihat('WORK', 1))) { this.i++; this.ambil('WORK'); return { p: 'mulai' }; }
    if (this.ambil('COMMIT')) { this.ambil('WORK'); return { p: 'sahkan' }; }
    if (this.ambil('ROLLBACK')) { this.ambil('WORK'); if (this.ambil('TO')) { this.ambil('SAVEPOINT'); return { p: 'batalKe', nama: this.nama() }; } return { p: 'batal' }; }
    if (this.ambil('SAVEPOINT')) return { p: 'titik', nama: this.nama() };
    if (this.ambil('RELEASE', 'SAVEPOINT')) return { p: 'lepasTitik', nama: this.nama() };
    if (this.ambil('SET')) return this.setel();
    if (this.ambil('CALL')) { const n = this.namaTabel().nama; let a = []; if (this.ambil('(')) { if (!this.lihat(')')) a = this.daftar(this.eks); this.wajib(')'); } return { p: 'panggil', nama: n, args: a }; }
    if (this.ambil('PREPARE')) { const n = this.nama(); this.wajib('FROM'); return { p: 'siapkan', nama: n, e: this.eDasar() }; }
    if (this.ambil('EXECUTE')) return { p: 'laksanakan', nama: this.nama(), pakai: this.ambil('USING') ? this.daftar(this.eDasar) : [] };
    if (this.ambil('DEALLOCATE', 'PREPARE')) return { p: 'abaikan', x: this.nama() };
    if (this.lihat('GRANT') || this.lihat('REVOKE')) return this.hak();
    if (this.lihat('ANALYZE') || this.lihat('OPTIMIZE') || this.lihat('CHECK')) { const apa = this.kini().v.toLowerCase(); this.i++; this.wajib('TABLE'); const c = { p: 'rawat', apa: apa, tabel: this.daftar(this.namaTabel) }; if (this.ambil('UPDATE', 'HISTOGRAM', 'ON')) { c.histogram = this.daftar(this.nama); if (this.ambil('WITH')) this.i += 2; } return c; }
    if (this.salahSatu('FLUSH LOCK UNLOCK DO')) { while (this.kini().t !== 'eof' && !this.lihat(';')) this.i++; return { p: 'abaikan' }; }
    return this.gagal(x);
  };
  P.penetapan = function () { const a = this.eDasar(); if (a.k !== 'kol') this.gagal(); if (!this.ambil('=')) this.wajib(':='); return { kol: a, e: this.eks() }; };
  P.ekor = function (c) { if (this.ambil('WHERE')) c.di = this.eks(); if (this.ambil('ORDER', 'BY')) c.urut = this.daftarUrut(); if (this.ambil('LIMIT')) c.batas = this.eDasar(); return c; };
  P.sisip = function () {
    const c = { p: 'sisip', ganti: this.ambil('REPLACE') };
    if (!c.ganti) this.wajib('INSERT');
    c.abaikan = this.ambil('IGNORE');
    this.ambil('INTO');
    c.tabel = this.namaTabel();
    if (this.lihat('(') && !this.lihat('SELECT', 1)) c.kolom = this.lihat(')', 1) ? (this.i += 2, []) : this.daftarNama();
    if (this.ambil('VALUES') || this.ambil('VALUE')) c.baris = this.daftar(function () { this.ambil('ROW'); return this.lihat(')', 1) ? (this.i += 2, []) : this.kurung(function () { return this.daftar(this.eks); }); });
    else if (this.ambil('SET')) { const s = this.daftar(this.penetapan); c.kolom = s.map(function (x) { return x.kol.nama; }); c.baris = [s.map(function (x) { return x.e; })]; } else if (this.salahSatuLihat('SELECT WITH ( TABLE')) c.q = this.kueri();
    else this.gagal();
    if (this.ambil('AS')) c.aliasBaru = this.nama();
    if (this.ambil('ON', 'DUPLICATE', 'KEY', 'UPDATE')) c.kembar = this.daftar(this.penetapan);
    return c;
  };
  P.buat = function () {
    const ganti = this.ambil('OR', 'REPLACE');
    if (this.ambil('DEFINER', '=')) { this.akun(); }
    if (this.ambil('DATABASE') || this.ambil('SCHEMA')) { const ada = this.ambil('IF', 'NOT', 'EXISTS'); const n = this.nama(); while (this.kini().t !== 'eof') this.i++; return { p: 'buatDb', nama: n, ada: ada }; }
    if (this.ambil('USER')) {
      const ada = this.ambil('IF', 'NOT', 'EXISTS');
      return { p: 'buatAkun', ada: ada, akun: this.daftar(function () { const a = this.akun(); if (this.ambil('IDENTIFIED')) { if (this.ambil('WITH')) this.i++; if (this.ambil('BY')) this.eDasar(); } return a; }) };
    }
    if (this.ambil('ROLE')) return { p: 'buatAkun', akun: this.daftar(this.akun) };
    if (this.ambil('TEMPORARY') || this.lihat('TABLE')) {
      this.wajib('TABLE');
      const c = { p: 'buatTabel', ada: this.ambil('IF', 'NOT', 'EXISTS'), tabel: this.namaTabel(), kolom: [], kunci: [] };
      if (this.ambil('LIKE')) { c.seperti = this.namaTabel(); return c; }
      if (this.lihat('(') && !this.lihat('SELECT', 1)) {
        this.kurung(function () {
          this.daftar(function () { const k = this.kunciBaru(); if (k) { c.kunci.push(k); return; } const x = this.kolomBaru(); c.kolom.push(x.kolom); c.kunci = c.kunci.concat(x.kunci); });
        });
      }
      while (this.kini().t === 'id' && !this.salahSatuLihat('AS SELECT WITH')) {
        // Opsi seperti ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 hanya dicatat.
        if (this.ambil('AUTO_INCREMENT')) { this.ambil('='); c.mulai = this.angka(); } else if (this.ambil('PARTITION')) { while (this.kini().t !== 'eof') this.i++; } else { this.i++; if (this.ambil('=') || this.kini().t !== 'eof') if (!this.salahSatuLihat('AS SELECT WITH ;') && this.kini().t !== 'eof') { if (!this.lihat('AUTO_INCREMENT')) this.i++; } }
        this.ambil(',');
      }
      this.ambil('AS');
      if (this.salahSatuLihat('SELECT WITH (')) c.q = this.kueri();
      if (!c.kolom.length && !c.q) this.gagal();
      return c;
    }
    if (this.ambil('ALGORITHM', '=')) this.i++;
    if (this.ambil('SQL', 'SECURITY')) this.i++;
    if (this.ambil('VIEW')) { const n = this.namaTabel(); const kolom = this.lihat('(') ? this.daftarNama() : null; this.wajib('AS'); const a = this.kini().a; const q = this.kueri(); const teks = this.s.slice(a, this.t[this.i - 1].b); if (this.ambil('WITH')) { this.salahSatu('CASCADED LOCAL'); this.wajib('CHECK', 'OPTION'); } return { p: 'buatView', ganti: ganti, nama: n, kolom: kolom, q: q, teks: teks }; }
    const unik = this.ambil('UNIQUE') || (this.ambil('FULLTEXT') && false);
    if (this.ambil('INDEX')) { const n = this.nama(); this.wajib('ON'); const t = this.namaTabel(); return { p: 'alter', tabel: t, aksi: [{ a: 'kunci', k: { j: unik ? 'unik' : 'indeks', nama: n, kolom: this.kolomIndeks() } }] }; }
    if (this.ambil('TRIGGER')) {
      this.ambil('IF', 'NOT', 'EXISTS');
      const c = { p: 'buatTrigger', nama: this.namaTabel().nama, saat: this.salahSatu('BEFORE AFTER'), kejadian: this.salahSatu('INSERT UPDATE DELETE') };
      if (!c.saat || !c.kejadian) this.gagal();
      this.wajib('ON'); c.tabel = this.namaTabel(); this.wajib('FOR', 'EACH', 'ROW');
      if (this.salahSatu('FOLLOWS PRECEDES')) this.nama();
      c.teks = this.s.slice(this.kini().a);
      c.isi = this.pernyataan();
      return c;
    }
    const jenis = this.salahSatu('PROCEDURE FUNCTION');
    if (!jenis) this.gagal();
    const c = { p: 'buatRutin', jenis: jenis, nama: this.namaTabel().nama };
    c.args = this.kurung(function () { return this.lihat(')') ? [] : this.daftar(function () { const arah = this.salahSatu('INOUT IN OUT') || 'IN'; return { arah: arah, nama: this.nama(), tipe: this.tipe() }; }); });
    if (jenis === 'FUNCTION') { this.wajib('RETURNS'); c.hasil = this.tipe(); }
    while (this.ambil('DETERMINISTIC') || this.ambil('NOT', 'DETERMINISTIC') || this.ambil('READS', 'SQL', 'DATA') || this.ambil('MODIFIES', 'SQL', 'DATA') || this.ambil('CONTAINS', 'SQL') || this.ambil('NO', 'SQL') || (this.lihat('COMMENT') && (this.i += 2)) || (this.lihat('SQL') && (this.i += 3))) { /* sifat rutin tidak berpengaruh di sini */ }
    c.isi = this.pernyataan();
    return c;
  };
  P.akun = function () { const x = this.kini(); if (x.t !== 'str' && x.t !== 'id') this.gagal(); this.i++; let host = '%'; const y = this.kini(); if (y.t === 'var') { this.i++; host = y.v; } else if (this.ambil('@')) { host = this.kini().v; this.i++; } return { nama: x.v, host: host }; };
  P.buang = function () {
    const jenis = this.salahSatu('DATABASE SCHEMA TEMPORARY TABLE VIEW TRIGGER PROCEDURE FUNCTION USER ROLE INDEX');
    if (!jenis) this.gagal();
    if (jenis === 'TEMPORARY') this.wajib('TABLE');
    if (jenis === 'INDEX') { const n = this.nama(); this.wajib('ON'); return { p: 'alter', tabel: this.namaTabel(), aksi: [{ a: 'buangIndeks', nama: n }] }; }
    const ada = this.ambil('IF', 'EXISTS');
    const isi = this.daftar(/USER|ROLE/.test(jenis) ? this.akun : this.namaTabel);
    this.salahSatu('CASCADE RESTRICT');
    return { p: 'buang', jenis: jenis === 'SCHEMA' ? 'DATABASE' : jenis === 'TEMPORARY' ? 'TABLE' : jenis === 'ROLE' ? 'USER' : jenis, ada: ada, isi: isi };
  };
  P.alter = function () {
    const c = { p: 'alter', tabel: this.namaTabel() };
    const letak = function () { return this.ambil('FIRST') ? { awal: true } : this.ambil('AFTER') ? { setelah: this.nama() } : null; };
    c.aksi = this.daftar(function () {
      if (this.ambil('ADD')) {
        const k = this.lihat('COLUMN') ? null : this.kunciBaru();
        if (k) return { a: 'kunci', k: k };
        this.ambil('COLUMN');
        if (this.ambil('(')) { const d = this.daftar(function () { return this.kolomBaru(); }); this.wajib(')'); return { a: 'tambah', banyak: d }; }
        const x = this.kolomBaru();
        return { a: 'tambah', banyak: [x], letak: letak.call(this) };
      }
      if (this.ambil('MODIFY')) { this.ambil('COLUMN'); const x = this.kolomBaru(); return { a: 'ganti', lama: x.kolom.nama, x: x, letak: letak.call(this) }; }
      if (this.ambil('CHANGE')) { this.ambil('COLUMN'); const l = this.nama(); const x = this.kolomBaru(); return { a: 'ganti', lama: l, x: x, letak: letak.call(this) }; }
      if (this.ambil('ALTER')) { this.ambil('COLUMN'); const n = this.nama(); if (this.ambil('DROP', 'DEFAULT')) return { a: 'bawaan', nama: n }; this.wajib('SET', 'DEFAULT'); return { a: 'bawaan', nama: n, e: this.eSatu() }; }
      if (this.ambil('DROP')) {
        if (this.ambil('PRIMARY', 'KEY')) return { a: 'buangPk' };
        if (this.ambil('FOREIGN', 'KEY')) return { a: 'buangFk', nama: this.nama() };
        if (this.salahSatu('INDEX KEY')) return { a: 'buangIndeks', nama: this.nama() };
        if (this.salahSatu('CONSTRAINT CHECK')) return { a: 'buangBatasan', nama: this.nama() };
        this.ambil('COLUMN');
        return { a: 'buangKolom', nama: this.nama() };
      }
      if (this.ambil('RENAME')) {
        if (this.ambil('COLUMN')) { const l = this.nama(); this.wajib('TO'); return { a: 'namaiKolom', lama: l, baru: this.nama() }; }
        if (this.salahSatu('INDEX KEY')) { const l = this.nama(); this.wajib('TO'); return { a: 'namaiIndeks', lama: l, baru: this.nama() }; }
        this.salahSatu('TO AS');
        return { a: 'namai', nama: this.namaTabel().nama };
      }
      if (this.ambil('AUTO_INCREMENT')) { this.ambil('='); return { a: 'mulai', n: this.angka() }; }
      if (this.salahSatu('ENGINE COMMENT COLLATE CHARSET ALGORITHM LOCK')) { this.ambil('='); this.i++; return { a: 'abaikan' }; }
      return this.gagal();
    });
    return c;
  };
  P.tampilkan = function () {
    this.salahSatu('FULL SESSION GLOBAL');
    const pola = function (c) { if (this.ambil('LIKE')) c.pola = this.eDasar().v; else if (this.ambil('WHERE')) { while (this.kini().t !== 'eof' && !this.lihat(';')) this.i++; } return c; };
    if (this.salahSatu('DATABASES SCHEMAS')) return pola.call(this, { p: 'tampil', apa: 'db' });
    if (this.ambil('TABLES')) return pola.call(this, { p: 'tampil', apa: 'tabel', db: this.salahSatu('FROM IN') ? this.nama() : null });
    if (this.salahSatu('COLUMNS FIELDS')) { this.salahSatu('FROM IN'); return { p: 'desc', tabel: this.namaTabel() }; }
    if (this.salahSatu('INDEX INDEXES KEYS')) { this.salahSatu('FROM IN'); return { p: 'tampil', apa: 'indeks', tabel: this.namaTabel() }; }
    if (this.ambil('TRIGGERS')) return pola.call(this, { p: 'tampil', apa: 'trigger' });
    if (this.ambil('WARNINGS') || this.ambil('ERRORS')) return { p: 'tampil', apa: 'peringatan' };
    if (this.ambil('GRANTS')) return { p: 'tampil', apa: 'hak', akun: this.ambil('FOR') ? this.akun() : null };
    if (this.ambil('CREATE')) { const j = this.salahSatu('TABLE VIEW DATABASE PROCEDURE FUNCTION TRIGGER'); if (!j) this.gagal(); return { p: 'tampil', apa: 'buat', jenis: j, tabel: this.namaTabel() }; }
    if (this.salahSatu('VARIABLES STATUS ENGINE PROCESSLIST ENGINES BINARY MASTER REPLICA PROCEDURE FUNCTION')) { while (this.kini().t !== 'eof' && !this.lihat(';')) this.i++; return { p: 'server' }; }
    return this.gagal();
  };
  P.setel = function () {
    if (this.ambil('NAMES') || this.ambil('CHARACTER') || (this.salahSatuLihat('SESSION GLOBAL') && this.lihat('TRANSACTION', 1)) || this.lihat('TRANSACTION')) { while (this.kini().t !== 'eof' && !this.lihat(';')) this.i++; return { p: 'abaikan' }; }
    return { p: 'setel', isi: this.daftar(function () {
      const sesi = this.salahSatu('SESSION GLOBAL PERSIST');
      const x = this.kini();
      let s;
      if (x.t === 'var') { this.i++; s = { k: 'var', nama: x.v }; } else if (x.t === 'sys') { this.i++; s = { k: 'sys', nama: x.v }; } else { const e = this.eDasar(); if (e.k !== 'kol') this.gagal(); s = sesi ? { k: 'sys', nama: e.nama } : e.tabel ? { k: 'baru', tabel: e.tabel.toUpperCase(), nama: e.nama } : { k: 'lokal', nama: e.nama }; }
      if (!this.ambil('=')) this.wajib(':=');
      return { s: s, e: this.eks() };
    }) };
  };
  P.hak = function () {
    const beri = this.ambil('GRANT');
    if (!beri) this.wajib('REVOKE');
    const c = { p: 'hak', beri: beri, hak: [] };
    do {
      let h = '', kolom = '';
      while (this.kini().t === 'id' && !this.lihat('ON') && !this.lihat('TO') && !this.lihat('FROM')) { h += (h ? ' ' : '') + this.kini().u; this.i++; }
      if (this.lihat('(')) kolom = ' (`' + this.daftarNama().sort().join('`, `') + '`)';
      if (h && h !== 'PRIVILEGES') c.hak.push(h.replace(/^ALL.*/, 'ALL PRIVILEGES') + kolom); else if (!h) this.gagal();
    } while (this.ambil(','));
    if (this.ambil('ON')) { this.salahSatu('TABLE PROCEDURE FUNCTION'); const bagian = function () { if (this.ambil('*')) return '*'; return '`' + this.nama() + '`'; }; const a = bagian.call(this); c.pada = this.ambil('.') ? a + '.' + bagian.call(this) : (a === '*' ? '*' : null, '`' + (S.db || '') + '`.' + a); }
    if (!this.ambil('TO')) this.wajib('FROM');
    c.akun = this.daftar(this.akun);
    if (this.ambil('WITH', 'GRANT', 'OPTION')) c.opsi = true;
    return c;
  };

  /* Pernyataan di dalam trigger, prosedur, dan fungsi */
  P.blok = function () { const h = []; const akhir = [].slice.call(arguments); while (!akhir.some(function (k) { return this.lihat(k); }, this)) { if (this.kini().t === 'eof') this.gagal(); h.push(this.pernyataan()); this.wajib(';'); } return h; };
  P.pernyataan = function () {
    let label = null;
    if (this.kini().t === 'id' && this.lihat(':', 1)) { label = this.nama(); this.i++; }
    const tutup = function (kata) { if (kata) this.wajib(kata); if (label && this.kini().t === 'id' && this.kini().v === label) this.i++; };
    if (this.ambil('BEGIN')) { const isi = this.blok('END'); this.i++; tutup.call(this); return { p: 'blok', isi: isi, label: label }; }
    if (this.ambil('DECLARE')) {
      if (this.lihat('CONTINUE') || this.lihat('EXIT')) {
        const c = { p: 'penangan', lanjut: this.salahSatu('CONTINUE EXIT') === 'CONTINUE' };
        this.wajib('HANDLER', 'FOR');
        c.untuk = this.daftar(function () { if (this.ambil('NOT', 'FOUND')) return 'NOT FOUND'; if (this.ambil('SQLSTATE')) { this.ambil('VALUE'); return 'S' + this.eDasar().v; } const x = this.kini(); this.i++; return x.t === 'num' ? Number(x.v) : x.u; });
        c.isi = this.pernyataan();
        return c;
      }
      const n = this.daftar(this.nama);
      if (this.ambil('CURSOR', 'FOR')) return { p: 'kursor', nama: n[0], q: this.kueri() };
      const t = this.tipe();
      return { p: 'nyatakan', nama: n, tipe: t, e: this.ambil('DEFAULT') ? this.eks() : { k: 'null' } };
    }
    if (this.ambil('IF')) {
      const c = { p: 'jika', cabang: [], lain: [] };
      do { const e = this.eks(); this.wajib('THEN'); c.cabang.push([e, this.blok('ELSEIF', 'ELSE', 'END')]); } while (this.ambil('ELSEIF'));
      if (this.ambil('ELSE')) c.lain = this.blok('END');
      this.wajib('END', 'IF');
      return c;
    }
    if (this.ambil('CASE')) {
      const c = { p: 'jika', cabang: [], lain: [] };
      const dasar = this.lihat('WHEN') ? null : this.eks();
      while (this.ambil('WHEN')) { const e = this.eks(); this.wajib('THEN'); c.cabang.push([dasar ? { k: 'banding', op: '=', a: dasar, b: e } : e, this.blok('WHEN', 'ELSE', 'END')]); }
      if (this.ambil('ELSE')) c.lain = this.blok('END');
      this.wajib('END', 'CASE');
      return c;
    }
    if (this.ambil('WHILE')) { const e = this.eks(); this.wajib('DO'); const isi = this.blok('END'); this.i++; tutup.call(this, 'WHILE'); return { p: 'selama', e: e, isi: isi, label: label }; }
    if (this.ambil('REPEAT')) { const isi = this.blok('UNTIL'); this.i++; const e = this.eks(); this.wajib('END'); tutup.call(this, 'REPEAT'); return { p: 'ulangi', e: e, isi: isi, label: label }; }
    if (this.ambil('LOOP')) { const isi = this.blok('END'); this.i++; tutup.call(this, 'LOOP'); return { p: 'selama', e: { k: 'angka', v: '1' }, isi: isi, label: label }; }
    if (this.ambil('LEAVE')) return { p: 'keluar', label: this.nama() };
    if (this.ambil('ITERATE')) return { p: 'lanjut', label: this.nama() };
    if (this.ambil('RETURN')) return { p: 'kembali', e: this.eks() };
    if (this.ambil('OPEN')) return { p: 'buka', nama: this.nama() };
    if (this.ambil('CLOSE')) return { p: 'tutup', nama: this.nama() };
    if (this.ambil('FETCH')) { this.ambil('NEXT'); this.ambil('FROM'); const n = this.nama(); this.wajib('INTO'); return { p: 'petik', nama: n, ke: this.daftar(this.sasaran) }; }
    if (this.lihat('SIGNAL') || this.lihat('RESIGNAL')) {
      const c = { p: 'tolak', status: '45000', isi: {}, ulang: this.kini().u === 'RESIGNAL' };
      this.i++;
      if (this.ambil('SQLSTATE')) { this.ambil('VALUE'); c.status = this.eDasar().v; }
      if (this.ambil('SET')) this.daftar(function () { const n = this.namaBebas().toUpperCase(); this.wajib('='); c.isi[n] = this.eks(); });
      return c;
    }
    return this.perintah();
  };

  /* ---------- Keadaan: database, tabel, variabel ---------- */
  let db = new SQL.Database();
  db.run('PRAGMA foreign_keys = ON');
  const S = { db: null, dbs: {}, vars: {}, akun: {}, siap: {}, transaksi: false, idTerakhir: 0, banyak: -1, fungsi: {}, peringatan: [], peringatanLalu: [], longgar: false, langkah: 0 };
  let lokal = null;                                // variabel milik trigger atau prosedur yang sedang berjalan
  let keluar = [];                                 // hasil yang akan ditampilkan

  const kecil = function (s) { return String(s).toLowerCase(); };
  const id = function (s) { return '`' + String(s).replace(/`/g, '``') + '`'; };
  const fisik = function (t) { return id(t.db + '.' + t.nama); };
  function dbKini(n) {
    const x = n || S.db;
    if (!x) throw new G(1046, '3D000', 'No database selected');
    const d = S.dbs[kecil(x)] || siapkanContoh(kecil(x));
    if (!d) throw new G(1049, '42000', "Unknown database '" + x + "'");
    return d;
  }
  /** Database contoh baru dibuat saat pertama dipakai. */
  function siapkanContoh(n) {
    if (!contoh || !contoh[n]) return null;
    const simpan = [S.db, keluar, S.idTerakhir, lokal, S.transaksi];
    S.transaksi = false;
    S.dbs[n] = { nama: n, tabel: {}, view: {}, trigger: {}, rutin: {} };
    S.db = n;
    lokal = null;
    keluar = [];                                   // pesannya tidak perlu tampil
    pecah(contoh[n]).forEach(function (x) { laksanakan(new Baca(x.s).perintah()); });
    S.db = simpan[0]; keluar = simpan[1]; S.idTerakhir = simpan[2]; lokal = simpan[3]; S.transaksi = simpan[4];
    return S.dbs[n];
  }
  function cariTabel(t, boleh) {
    const d = dbKini(t.db);
    const x = d.tabel[kecil(t.nama)] || d.view[kecil(t.nama)];
    if (!x && !boleh) throw new G(1146, '42S02', "Table '" + d.nama + '.' + t.nama + "' doesn't exist");
    return x;
  }
  function kolomDari(t, nama) { return t.kolom.find(function (k) { return kecil(k.nama) === kecil(nama); }); }

  /* ---------- Menjalankan SQL di SQLite ---------- */
  function semuaBaris(sql, isi) {
    const st = db.prepare(sql);
    const h = [];
    try { if (isi) st.bind(isi); while (st.step()) h.push(st.get()); } finally { st.free(); }
    return h;
  }

  /* ---------- Tipe hasil: untuk format angka dan perataan ---------- */
  const INT = { j: 'int' }, REAL = { j: 'real' }, TEKS = { j: 'teks' }, KOSONG = { j: 'null' };
  const DES = function (s) { return { j: 'des', s: Math.max(0, Math.min(30, s)) }; };
  function tipeKolom(t) {
    if (/INT$|^YEAR$|^BIT$/.test(t.n)) return INT;
    if (t.n === 'DECIMAL') return DES(t.p[1]);
    if (/^(FLOAT|DOUBLE)$/.test(t.n)) return t.p.length > 1 ? DES(t.p[1]) : { j: 'real', kasar: t.n === 'FLOAT' };
    if (t.n === 'DATE') return { j: 'tgl' };
    if (/^(DATETIME|TIMESTAMP|TIME)$/.test(t.n)) return { j: 'waktu' };
    return TEKS;
  }
  const skala = function (t) { return t.j === 'des' ? t.s : 0; };
  const angka = function (t) { return t.j === 'int' || t.j === 'des' || t.j === 'real'; };
  function satukan(d) {
    d = d.filter(function (t) { return t.j !== 'null'; });
    if (!d.length) return KOSONG;
    if (d.every(function (t) { return t.j === d[0].j; })) return d[0].j === 'des' ? DES(Math.max.apply(null, d.map(skala))) : d[0];
    if (!d.every(angka)) return TEKS;
    return d.some(function (t) { return t.j === 'real'; }) ? REAL : DES(Math.max.apply(null, d.map(skala)));
  }
  const HASIL_INT = /^(COUNT|LENGTH|CHAR_LENGTH|CHARACTER_LENGTH|YEAR|MONTH|DAY|DAYOFMONTH|DAYOFWEEK|DAYOFYEAR|WEEKDAY|WEEK|QUARTER|HOUR|MINUTE|SECOND|DATEDIFF|TIMESTAMPDIFF|LOCATE|INSTR|FIELD|FIND_IN_SET|ASCII|SIGN|ROW_NUMBER|RANK|DENSE_RANK|NTILE|ROW_COUNT|FOUND_ROWS|LAST_INSERT_ID|CONNECTION_ID|UNIX_TIMESTAMP|EXTRACT|REGEXP_LIKE|ISNULL|FLOOR|CEIL|CEILING|BIT_COUNT|STRCMP|CRC32|JSON_LENGTH|JSON_VALID|JSON_CONTAINS|GROUPING|BIT_AND|BIT_OR|BIT_XOR|TO_DAYS)$/;
  const HASIL_REAL = /^(SQRT|POW|POWER|EXP|LN|LOG|LOG2|LOG10|RAND|PI|SIN|COS|TAN|ASIN|ACOS|ATAN|ATAN2|RADIANS|DEGREES|STD|STDDEV|STDDEV_POP|STDDEV_SAMP|VARIANCE|VAR_POP|VAR_SAMP|PERCENT_RANK|CUME_DIST)$/;
  function tipe(e, L) {
    switch (e.k) {
      case 'angka': return /e/i.test(e.v) ? REAL : /\./.test(e.v) ? DES(e.v.split('.')[1].length) : INT;
      case 'teks': return e.tgl ? { j: e.tgl } : TEKS;
      case 'null': case 'bawaan': return KOSONG;
      case 'kurung': case 'biner': return tipe(e.a, L);
      case 'kol': { const r = cariKolom(e, L, true); return r ? r.tipe : TEKS; }
      case 'var': case 'isiVar': { const v = e.k === 'var' ? S.vars[kecil(e.nama)] : null; return e.k === 'isiVar' ? tipe(e.e, L) : !v || v.v === null ? KOSONG : v.t || (typeof v.v === 'number' ? (Number.isInteger(v.v) ? INT : REAL) : TEKS); }
      case 'sys': return typeof nilaiSistem(e.nama) === 'number' ? INT : TEKS;
      case 'cast': return tipeKolom(e.tipe);
      case 'geser': { const t = tipe(e.a, L); return t.j === 'tgl' && /DAY|WEEK|MONTH|QUARTER|YEAR/.test(e.s) ? t : { j: 'waktu' }; }
      case 'case': return satukan(e.kapan.map(function (w) { return tipe(w[1], L); }).concat(e.lain ? [tipe(e.lain, L)] : []));
      case 'sub': return (kolomHasil(e.q, L)[0] || {}).tipe || TEKS;
      case 'un': return e.op === '-' ? (function (t) { return angka(t) ? t : REAL; })(tipe(e.a, L)) : INT;
      case 'bin': {
        if (e.op === 'AND' || e.op === 'OR' || /^[|&<>]/.test(e.op) || e.op === 'DIV') return INT;
        const a = tipe(e.a, L), b = tipe(e.b, L);
        if (!angka(a) && a.j !== 'null' || !angka(b) && b.j !== 'null') return a.j === 'tgl' || b.j === 'tgl' ? INT : REAL;
        if (a.j === 'real' || b.j === 'real') return REAL;
        if (e.op === '/') return DES(skala(a) + 4);
        if (a.j !== 'des' && b.j !== 'des') return INT;
        return DES(e.op === '*' ? skala(a) + skala(b) : Math.max(skala(a), skala(b)));
      }
      case 'fn': {
        const n = e.nama, a = e.args;
        if (HASIL_INT.test(n)) return INT;
        if (HASIL_REAL.test(n)) return REAL;
        if (/^(SUM|AVG)$/.test(n)) { const t = tipe(a[0], L); return t.j === 'real' || !angka(t) && t.j !== 'null' ? REAL : DES(skala(t) + (n === 'AVG' ? 4 : 0)); }
        if (/^(MIN|MAX|ANY_VALUE|ABS|LAG|LEAD|FIRST_VALUE|LAST_VALUE|NTH_VALUE|NULLIF)$/.test(n)) return tipe(a[0], L);
        if (/^(IFNULL|COALESCE|GREATEST|LEAST)$/.test(n)) return satukan(a.map(function (x) { return tipe(x, L); }));
        if (n === 'IF') return satukan([tipe(a[1], L), tipe(a[2], L)]);
        if (n === 'MOD') return satukan([tipe(a[0], L), tipe(a[1], L)]);
        if (n === 'ROUND' || n === 'TRUNCATE') { const t = tipe(a[0], L); const d = a[1] ? (a[1].k === 'angka' ? Number(a[1].v) : skala(t)) : 0; return t.j === 'des' ? DES(Math.min(d, t.s)) : t.j === 'int' ? INT : { j: 'real' }; }
        if (/^(CURDATE|CURRENT_DATE|DATE|LAST_DAY|MAKEDATE|UTC_DATE|FROM_DAYS)$/.test(n)) return { j: 'tgl' };
        if (/^(NOW|SYSDATE|CURRENT_TIMESTAMP|LOCALTIME|TIMESTAMP|FROM_UNIXTIME|UTC_TIMESTAMP)$/.test(n)) return { j: 'waktu' };
        const r = rutin(n);
        if (r && r.jenis === 'FUNCTION') return tipeKolom(r.hasil);
        return TEKS;
      }
      default: return INT;
    }
  }

  /** Apakah nilainya mungkin NULL; program mysql melebarkan kolomnya untuk tulisan NULL. */
  function boleh(e, L) {
    const b = function (x) { return boleh(x, L); };
    switch (e.k) {
      case 'angka': case 'teks': case 'ada': case 'is': return false;
      case 'kol': { const r = cariKolom(e, L, true); return !r || !r.kolom || !!r.kolom.boleh; }
      case 'kurung': case 'biner': case 'un': return b(e.a);
      case 'bin': return e.op === '/' || e.op === '%' || e.op === 'DIV' || b(e.a) || b(e.b);
      case 'banding': case 'xor': return e.op !== '<=>' && (b(e.a) || b(e.b));
      case 'like': return b(e.a) || b(e.p);
      case 'antara': return b(e.a) || b(e.x) || b(e.y);
      case 'in': return b(e.a) || !!e.q || e.isi.some(b);
      case 'case': return !e.lain || b(e.lain) || e.kapan.some(function (w) { return b(w[1]); });
      case 'fn':
        if (/^(COUNT|ROW_NUMBER|RANK|DENSE_RANK|PERCENT_RANK|CUME_DIST|NOW|CURDATE|CURTIME|CURRENT_\w+|USER|VERSION|RAND|PI|FIELD|ISNULL|CONCAT_WS|GROUPING|BIT_AND|BIT_OR|BIT_XOR|LAST_INSERT_ID|ROW_COUNT)$/.test(e.nama)) return false;
        if (/^(COALESCE|IFNULL)$/.test(e.nama)) return e.args.every(b);
        if (e.nama === 'IF') return b(e.args[1]) || b(e.args[2]);
        if (/^(CONCAT|ROUND|TRUNCATE|ABS|CEIL|CEILING|FLOOR|LENGTH|CHAR_LENGTH|UPPER|LOWER|REPLACE|TRIM|LTRIM|RTRIM|REVERSE|LEFT|RIGHT|SUBSTRING|GREATEST|LEAST|FORMAT|LOCATE|INSTR|SIGN|ASCII|REGEXP_LIKE|MD5|MOD)$/.test(e.nama)) return e.args.some(b);
        return true;
      default: return true;
    }
  }

  /* ---------- Lingkup nama kolom ---------- */
  /** L: { sumber: [{ alias, kolom: [{nama, tipe, samar}] }], luar, alias: [{nama, e, tipe}], klausa, cte } */
  const KLAUSA = { isi: 'field list', di: 'where clause', on: 'on clause', grup: 'group statement', punya: 'having clause', urut: 'order clause' };
  function cariKolom(e, L, diam) {
    if (lokal && !e.tabel) { const v = lokal.cari(e.nama); if (v) return { lokal: v, tipe: tipeKolom(v.tipe) }; }
    if (lokal && e.tabel && /^(NEW|OLD)$/i.test(e.tabel)) {
      const b = lokal[e.tabel.toUpperCase()];
      const k = b && kolomDari(lokal.tabel, e.nama);
      if (k) return { lokal: { v: b[k.nama] }, tipe: tipeKolom(k.tipe) };
      if (!diam) throw new G(b ? 1054 : 1363, b ? '42S22' : 'HY000', b ? "Unknown column '" + e.nama + "' in '" + e.tabel + "'" : 'There is no ' + e.tabel.toUpperCase() + ' row in on ' + (lokal.kejadian || '') + ' trigger');
      return null;
    }
    for (let l = L; l; l = l.luar) {
      const h = [];
      l.sumber.forEach(function (s) {
        if (e.tabel && kecil(s.alias) !== kecil(e.tabel)) return;
        s.kolom.forEach(function (k) { if (kecil(k.nama) === kecil(e.nama) && (e.tabel || !k.samar)) h.push({ sumber: s, kolom: k, tipe: k.tipe }); });
      });
      if (h.length > 1 && !e.tabel) { if (diam) return h[0]; throw new G(1052, '23000', "Column '" + e.nama + "' in " + KLAUSA[L.klausa || 'isi'] + ' is ambiguous'); }
      if (h.length) return h[0];
    }
    if (diam) return null;
    throw new G(1054, '42S22', "Unknown column '" + (e.tabel ? e.tabel + '.' : '') + e.nama + "' in '" + KLAUSA[L && L.klausa || 'isi'] + "'");
  }

  /** Kolom hasil sebuah kueri: [{ nama, tipe }]. */
  function kolomHasil(q, luar) {
    const L = lingkup(q, luar);
    if (q.k === 'nilai') return q.baris[0].map(function (e, i) { return { nama: 'column_' + i, tipe: satukan(q.baris.map(function (b) { return tipe(b[i], L); })), boleh: q.baris.some(function (b) { return boleh(b[i], L); }) }; });
    if (q.k === 'gabung') {
      const semua = q.bagian.map(function (b) { return kolomHasil(b.q, L); });
      return semua[0].map(function (k, i) { return { nama: k.nama, tipe: satukan(semua.map(function (s) { return (s[i] || k).tipe; })), boleh: semua.some(function (s) { return (s[i] || k).boleh; }) }; });
    }
    const h = [];
    q.isi.forEach(function (x) {
      if (x.bintang) {
        const s = x.tabel ? L.sumber.filter(function (s) { return kecil(s.alias) === kecil(x.tabel); }) : L.sumber;
        if (!s.length) throw x.tabel ? new G(1051, '42S02', "Unknown table '" + x.tabel + "'") : new G(1096, 'HY000', 'No tables used');
        s.forEach(function (y) { y.kolom.forEach(function (k) { if (x.tabel || !k.samar) h.push({ nama: k.nama, tipe: k.tipe, boleh: k.boleh, sumber: y.alias }); }); });
      } else h.push({ nama: x.alias || x.teks, tipe: tipe(x.e, L), boleh: boleh(x.e, L) });
    });
    return h;
  }
  /** Tabel dan kolom yang terlihat di dalam sebuah kueri. */
  function lingkup(q, luar) {
    const L = { sumber: [], luar: luar || null, cte: Object.create(luar && luar.cte || null) };
    if (q.dengan) q.dengan.isi.forEach(function (c) {
      if (q.dengan.rekursif && c.q.k === 'gabung') {
        const awal = kolomHasil(c.q.bagian[0].q, L);
        L.cte[kecil(c.nama)] = awal.map(function (k, i) { return { nama: c.kolom ? c.kolom[i] : k.nama, tipe: k.tipe, boleh: k.boleh }; });
      }
      L.cte[kecil(c.nama)] = kolomHasil(c.q, L).map(function (k, i) { return { nama: c.kolom ? c.kolom[i] || k.nama : k.nama, tipe: k.tipe, boleh: k.boleh }; });
    });
    if (q.dari) kumpul(q.dari, L);
    const ada = {};
    L.sumber.forEach(function (s) { const n = kecil(s.alias); if (ada[n]) throw new G(1066, '42000', "Not unique table/alias: '" + s.alias + "'"); ada[n] = true; });
    if (q.k === 'select') L.alias = q.isi.filter(function (x) { return !x.bintang; }).map(function (x) { return { nama: x.alias || x.teks, asli: !!x.alias, e: x.e }; });
    return L;
  }
  function kumpul(s, L) {
    if (s.k === 'kurung') { kumpul(s.a, L); return; }
    if (s.k === 'join') {
      const a = L.sumber.length;
      kumpul(s.a, L);
      const m = L.sumber.length;
      kumpul(s.b, L);
      const kiri = L.sumber.slice(a, m), kanan = L.sumber.slice(m);
      if (/LEFT|RIGHT/.test(s.jenis)) (s.jenis[0] === 'L' ? kanan : kiri).forEach(function (x) { x.kolom = x.kolom.map(function (k) { return Object.assign({}, k, { boleh: true }); }); });
      const ada = function (d, n) { return d.some(function (x) { return x.kolom.some(function (k) { return kecil(k.nama) === kecil(n); }); }); };
      if (s.alami) { s.using = []; kanan.forEach(function (x) { x.kolom.forEach(function (k) { if (ada(kiri, k.nama)) s.using.push(k.nama); }); }); }
      if (s.using) kanan.forEach(function (x) { x.kolom = x.kolom.map(function (k) { return s.using.some(function (u) { return kecil(u) === kecil(k.nama); }) ? Object.assign({}, k, { samar: true }) : k; }); });
      return;
    }
    if (s.k === 'turunan') { L.sumber.push({ alias: s.alias, kolom: kolomHasil(s.q, { sumber: [], luar: L.luar, cte: L.cte }).map(function (k, i) { return { nama: s.kolom ? s.kolom[i] : k.nama, tipe: k.tipe, boleh: k.boleh }; }) }); return; }
    if (!s.db && L.cte[kecil(s.nama)]) { L.sumber.push({ alias: s.alias || s.nama, kolom: L.cte[kecil(s.nama)].slice(), cte: true }); return; }
    if (/^information_schema$/i.test(s.db || '')) { L.sumber.push({ alias: s.alias || s.nama, kolom: skema(s.nama).kolom }); return; }
    if (/^mysql$/i.test(s.db || '') && kecil(s.nama) === 'user') { L.sumber.push({ alias: s.alias || s.nama, kolom: skema('user').kolom }); return; }
    if (/^(mysql|performance_schema|sys)$/i.test(s.db || '')) throw server();
    const t = cariTabel(s);
    L.sumber.push({ alias: s.alias || s.nama, tabel: t, kolom: t.q ? kolomView(t) : t.kolom.map(function (k) { return { nama: k.nama, tipe: tipeKolom(k.tipe), boleh: !k.wajib }; }) });
  }
  function dalamDb(t, f) { const lama = S.db, l = lokal; S.db = t.db; lokal = null; try { return f(); } finally { S.db = lama; lokal = l; } }
  function kolomView(v) { return dalamDb(v, function () { return kolomHasil(v.q, null).map(function (k, i) { return { nama: v.kolom ? v.kolom[i] : k.nama, tipe: k.tipe, boleh: k.boleh }; }); }); }
  function server() { return new G(0, '', 'Bagian ini membaca isi dalam server MySQL, jadi hanya ada di MySQL sungguhan.'); }

  /** information_schema secukupnya: tables dan columns. */
  function skema(nama) {
    const n = kecil(nama), semua = [];
    Object.keys(S.dbs).forEach(function (d) { const x = S.dbs[d]; Object.keys(x.tabel).forEach(function (t) { semua.push([x.nama, x.tabel[t], 'BASE TABLE']); }); Object.keys(x.view).forEach(function (t) { semua.push([x.nama, x.view[t], 'VIEW']); }); });
    const K = function (d) { return d.split(' ').map(function (x) { return { nama: x, tipe: TEKS }; }); };
    if (n === 'tables') return { kolom: K('TABLE_SCHEMA TABLE_NAME TABLE_TYPE ENGINE'), baris: semua.map(function (x) { return [x[0], x[1].nama, x[2], x[2] === 'VIEW' ? null : 'InnoDB']; }) };
    if (n === 'columns') return { kolom: K('TABLE_SCHEMA TABLE_NAME COLUMN_NAME DATA_TYPE COLUMN_TYPE IS_NULLABLE COLUMN_KEY'), baris: [].concat.apply([], semua.filter(function (x) { return !x[1].q; }).map(function (x) { return x[1].kolom.map(function (k) { return [x[0], x[1].nama, k.nama, kecil(k.tipe.n), teksTipe(k.tipe), k.wajib ? 'NO' : 'YES', tandaKunci(x[1], k)]; }); })) };
    if (n === 'user') return { kolom: K('User Host'), baris: Object.keys(S.akun).map(function (x) { return [S.akun[x].a.nama, S.akun[x].a.host]; }).concat([['root', 'localhost']]) };
    if (n === 'schemata') return { kolom: K('SCHEMA_NAME'), baris: Object.keys(S.dbs).map(function (d) { return [S.dbs[d].nama]; }) };
    throw server();
  }

  /* ---------- Mencetak menjadi SQL milik SQLite ---------- */
  const AGREGAT = /^(COUNT|SUM|AVG|MIN|MAX|GROUP_CONCAT|STD|STDDEV|STDDEV_POP|STDDEV_SAMP|VARIANCE|VAR_POP|VAR_SAMP|BIT_AND|BIT_OR|BIT_XOR|JSON_ARRAYAGG|JSON_OBJECTAGG|ANY_VALUE)$/;
  const JENDELA = /^(ROW_NUMBER|RANK|DENSE_RANK|NTILE|LAG|LEAD|FIRST_VALUE|LAST_VALUE|NTH_VALUE|PERCENT_RANK|CUME_DIST)$/;
  const literal = function (v) {
    if (v === null || v === undefined) return 'NULL';
    if (typeof v === 'number') return Number.isFinite(v) ? String(v) : 'NULL';
    if (typeof v === 'boolean') return v ? '1' : '0';
    return "'" + String(v).replace(/'/g, "''") + "'";
  };
  function cetak(e, L) {
    const c = function (x) { return cetak(x, L); };
    switch (e.k) {
      case 'angka': return e.v;
      case 'teks': return literal(e.v);
      case 'null': return 'NULL';
      case 'kurung': return '(' + c(e.a) + ')';
      case 'biner': return e.peka === false ? c(e.a) : '(' + c(e.a) + ' COLLATE BINARY)';
      case 'nilai': return literal(e.v);
      case 'kol': {
        const r = cariKolom(e, L);
        if (r.lokal) return literal(r.lokal.v);
        return id(r.sumber.alias) + '.' + id(r.kolom.nama);
      }
      case 'var': { const v = S.vars[kecil(e.nama)]; return L && L.kueri ? pakai('__VAR', 1) + '(' + literal(e.nama) + ')' : literal(v ? v.v : null); }
      case 'isiVar': return pakai('__ISI', 2) + '(' + literal(e.nama) + ',' + c(e.e) + ')';
      case 'sys': return literal(nilaiSistem(e.nama));
      case 'bin':
        if (L && L.tulis && !S.longgar) [e.a, e.b].forEach(function (x) { x = buka(x); if (x.k === 'teks' && !x.tgl && !/^\s*[-+]?(\d|\.\d)/.test(x.v)) throw new G(1292, '22007', "Truncated incorrect DOUBLE value: '" + x.v + "'", e.op === 'AND' ? 'Antar kolom di SET dipisah koma, bukan AND.' : 'Teks tidak bisa dihitung. Untuk menyambung teks, pakai CONCAT.'); });
        if (e.op === '/') return '(' + c(e.a) + ' * 1.0 / ' + c(e.b) + ')';
        if (e.op === 'DIV') return pakai('DIV', 2) + '(' + c(e.a) + ',' + c(e.b) + ')';
        if (e.op === '%') return pakai('MOD', 2) + '(' + c(e.a) + ',' + c(e.b) + ')';
        return '(' + c(e.a) + ' ' + e.op + ' ' + c(e.b) + ')';
      case 'xor': return '((' + c(e.a) + ' <> 0) <> (' + c(e.b) + ' <> 0))';
      case 'un': return '(' + e.op + ' ' + c(e.a) + ')';
      case 'banding': {
        // Teks dibandingkan dengan angka sebagai angka, seperti di MySQL.
        let a = c(e.a), b = c(e.b);
        const ta = tipe(e.a, L), tb = tipe(e.b, L);
        if (ta.j === 'teks' && angka(tb)) a = 'CAST(' + a + ' AS REAL)'; else if (tb.j === 'teks' && angka(ta)) b = 'CAST(' + b + ' AS REAL)';
        else if (ta.j === 'des' || tb.j === 'des') { if (ta.j === 'des' && !/^(kol|angka)$/.test(e.a.k)) a = 'round(' + a + ', ' + ta.s + ')'; if (tb.j === 'des' && !/^(kol|angka)$/.test(e.b.k)) b = 'round(' + b + ', ' + tb.s + ')'; } else if ((ta.j === 'teks' || tb.j === 'teks') && e.a.k !== 'biner' && e.b.k !== 'biner' && e.a.k !== 'kol' && e.b.k !== 'kol' && e.a.k !== 'baris') b += ' COLLATE NOCASE';
        return '(' + a + ' ' + (e.op === '<=>' ? 'IS' : e.op) + ' ' + b + ')';
      }
      case 'is': return '(' + c(e.a) + (e.x === 'NULL' || e.x === 'UNKNOWN' ? ' IS ' + (e.bukan ? 'NOT ' : '') + 'NULL)' : ' IS ' + (e.bukan ? 'NOT ' : '') + e.x + ')');
      case 'in': return '(' + c(e.a) + (e.bukan ? ' NOT' : '') + ' IN (' + (e.q ? cetakQ(e.q, L, 1) : e.a.k === 'baris' ? 'VALUES ' + e.isi.map(c).join(', ') : e.isi.map(c).join(', ')) + '))';
      case 'antara': return '(' + c(e.a) + (e.bukan ? ' NOT' : '') + ' BETWEEN ' + c(e.x) + ' AND ' + c(e.y) + ')';
      case 'like': return '(' + c(e.a) + (e.bukan ? ' NOT' : '') + ' LIKE ' + c(e.p) + " ESCAPE " + (e.lepas ? c(e.lepas) : "'\\'") + ')';
      case 'ada': return 'EXISTS (' + cetakQ(e.q, L) + ')';
      case 'semua': {
        const kol = kolomHasil(e.q, L)[0].nama, a = c(e.a);
        const s = '(SELECT ' + id(kol) + ' AS x FROM (' + cetakQ(e.q, L) + '))';
        return e.semua ? '(NOT EXISTS (SELECT 1 FROM ' + s + ' WHERE NOT (' + a + ' ' + e.op + ' x)))' : '(EXISTS (SELECT 1 FROM ' + s + ' WHERE ' + a + ' ' + e.op + ' x))';
      }
      case 'sub': {
        const q = e.q, s = cetakQ(q, L);
        if ((q.k === 'select' && (!q.dari || (!q.grup && !q.isi.some(function (x) { return x.bintang; }) && q.isi.every(function (x) { return punyaAgregat(x.e); })))) || (q.batas && q.batas.v === '1') || kolomHasil(q, L).length !== 1) return '(' + s + ')';
        // MySQL menolak subkueri yang menghasilkan lebih dari satu baris; SQLite diam-diam mengambil yang pertama.
        return '(SELECT ' + pakai('__SATU', 2) + '(COUNT(*), MIN(`x`)) FROM (WITH `x`(`x`) AS (' + s + ') SELECT * FROM `x`))';
      }
      case 'baris': return '(' + e.isi.map(c).join(', ') + ')';
      case 'case': return '(CASE ' + (e.dasar ? c(e.dasar) + ' ' : '') + e.kapan.map(function (w) { return 'WHEN ' + c(w[0]) + ' THEN ' + c(w[1]); }).join(' ') + (e.lain ? ' ELSE ' + c(e.lain) : '') + ' END)';
      case 'geser': return pakai('__GESER', 3) + '(' + c(e.a) + ',' + (e.tanda === '-' ? '-(' + c(e.n) + ')' : c(e.n)) + ',' + literal(e.s) + ')';
      case 'cast': return pakai('__CAST', 4) + '(' + [c(e.a), literal(e.tipe.n), literal(e.tipe.p[0] === undefined ? null : e.tipe.p[0]), literal(e.tipe.p[1] === undefined ? null : e.tipe.p[1])].join(',') + ')';
      case 'fn': return cetakFungsi(e, L, c);
      default: throw new G(1064, '42000', 'Bentuk ini belum didukung di sini.');
    }
  }
  function cetakJendela(w, L, c) {
    const h = [];
    if (w.acuan) h.push(id(w.acuan));
    if (w.bagi.length) h.push('PARTITION BY ' + w.bagi.map(c).join(', '));
    if (w.urut.length) h.push('ORDER BY ' + w.urut.map(function (u) { return c(u.e) + (u.turun ? ' DESC' : ''); }).join(', '));
    if (w.bingkai) h.push(w.bingkai);
    return '(' + h.join(' ') + ')';
  }
  function cetakFungsi(e, L, c) {
    const n = e.nama, a = e.args;
    const over = e.over ? ' OVER ' + (e.over.bagi ? cetakJendela(e.over, L, c) : id(e.over.acuan)) : '';
    if (AGREGAT.test(n) && L && L.klausa === 'di' && !over) throw new G(1111, 'HY000', 'Invalid use of group function', 'WHERE bekerja sebelum pengelompokan. Untuk menyaring hasil COUNT atau SUM, pakai HAVING.');
    if (n === 'COUNT') {
      if (e.bintang) return 'COUNT(*)' + over;
      if (a.length > 1) return 'COUNT(DISTINCT CASE WHEN ' + a.map(function (x) { return c(x) + ' IS NOT NULL'; }).join(' AND ') + ' THEN ' + a.map(c).join(" || char(31) || ") + ' END)' + over;
      return 'COUNT(' + (e.distinct ? 'DISTINCT ' : '') + c(a[0]) + ')' + over;
    }
    if (/^(SUM|AVG|MIN|MAX)$/.test(n)) return n + '(' + (e.distinct ? 'DISTINCT ' : '') + c(a[0]) + ')' + over;
    if (n === 'ANY_VALUE') return 'MIN(' + c(a[0]) + ')';
    if (n === 'GROUP_CONCAT') {
      const urut = (e.urut || []).slice(0, 2);
      const isi = [a.length > 1 ? pakai('CONCAT', a.length) + '(' + a.map(c).join(',') + ')' : c(a[0]), e.sep ? c(e.sep) : "','", e.distinct ? '1' : '0'];
      for (let i = 0; i < 2; i++) isi.push(urut[i] ? c(urut[i].e) : 'NULL', urut[i] ? (urut[i].turun ? '-1' : '1') : '0');
      return pakai('GROUP_CONCAT', 7, true) + '(' + isi.join(',') + ')';
    }
    if (AGREGAT.test(n)) return pakai(n, a.length, true) + '(' + a.map(c).join(',') + ')' + over;
    if (JENDELA.test(n)) {
      if (!e.over) throw new G(3593, 'HY000', "You cannot use the window function '" + kecil(n) + "' in this context.'", 'Fungsi jendela harus diikuti OVER (...).');
      return n + '(' + a.map(c).join(',') + ')' + over;
    }
    if (n === 'IF') return '(CASE WHEN ' + c(a[0]) + ' THEN ' + c(a[1]) + ' ELSE ' + c(a[2]) + ' END)';
    if (n === 'ISNULL') return '(' + c(a[0]) + ' IS NULL)';
    if (n === 'VALUES') return literal((L && L.baru || {})[a[0].nama]);
    if (/^(COALESCE|IFNULL|NULLIF)$/.test(n)) return n + '(' + a.map(c).join(',') + ')';
    if (n === 'LAST_INSERT_ID') return literal(S.idTerakhir);
    if (n === 'ROW_COUNT') return literal(S.banyak);
    if (/^(DATABASE|SCHEMA)$/.test(n)) return literal(S.db && S.dbs[kecil(S.db)].nama);
    const r = rutin(n);
    if (r && r.jenis === 'FUNCTION') { if (r.args.length !== a.length) throw new G(1318, '42000', 'Incorrect number of arguments for FUNCTION ' + S.db + '.' + r.nama + '; expected ' + r.args.length + ', got ' + a.length); return pakaiRutin(r) + '(' + a.map(c).join(',') + ')'; }
    if (!F[n]) throw new G(1305, '42000', 'FUNCTION ' + (S.db ? S.db + '.' : '') + n + ' does not exist');
    return pakai(n, a.length) + '(' + a.map(c).join(',') + ')';
  }
  function rutin(n) { const d = S.db && S.dbs[kecil(S.db)]; return d && d.rutin[kecil(n)]; }

  function cetakSumber(s, L) {
    if (s.k === 'kurung') return '(' + cetakSumber(s.a, L) + ')';
    if (s.k === 'join') {
      const b = cetakSumber(s.a, L) + (s.jenis === ',' ? ' CROSS JOIN ' : ' ' + s.jenis + ' ') + cetakSumber(s.b, L);
      if (s.on) return b + ' ON ' + cetak(s.on, Object.assign({}, L, { klausa: 'on' }));
      if (s.using) return b + (s.using.length ? ' USING (' + s.using.map(id).join(', ') + ')' : '');
      return b;
    }
    if (s.k === 'turunan') return '(' + namai(s.q, { sumber: [], luar: L.luar, cte: L.cte }, s.kolom) + ') AS ' + id(s.alias);
    if (!s.db && L.cte[kecil(s.nama)]) return id('cte ' + kecil(s.nama)) + ' AS ' + id(s.alias || s.nama);
    if (/^(information_schema|mysql)$/i.test(s.db || '')) {
      const x = skema(s.nama);
      return '(SELECT ' + x.kolom.map(function (k, i) { return 'column' + (i + 1) + ' AS ' + id(k.nama); }).join(', ') + ' FROM (VALUES ' + (x.baris.map(function (b) { return '(' + b.map(literal).join(',') + ')'; }).join(',') || '(' + x.kolom.map(function () { return 'NULL'; }).join(',') + ')') + ')) AS ' + id(s.alias || s.nama);
    }
    const t = cariTabel(s);
    if (t.q) return '(' + dalamDb(t, function () { return namai(t.q, null, t.kolom); }) + ') AS ' + id(s.alias || s.nama);
    return fisik(t) + ' AS ' + id(s.alias || s.nama);
  }
  /** Kueri yang kolom hasilnya diberi nama lain. */
  function namai(q, luar, kolom) {
    const s = cetakQ(q, luar);
    if (!kolom) return s;
    const h = kolomHasil(q, luar);
    if (h.length !== kolom.length) throw new G(1353, 'HY000', "In definition of view, derived table or common table expression, SELECT list and column names list have different column counts");
    return 'WITH `x`(' + kolom.map(id).join(', ') + ') AS (' + s + ') SELECT * FROM `x`';
  }
  function punyaAgregat(e) {
    if (!e || typeof e !== 'object') return false;
    if (e.k === 'fn' && AGREGAT.test(e.nama) && !e.over) return true;
    if (e.k === 'sub' || e.k === 'ada') return false;
    return Object.keys(e).some(function (k) { const v = e[k]; return k === 'q' ? false : Array.isArray(v) ? v.some(function (x) { return Array.isArray(x) ? x.some(punyaAgregat) : punyaAgregat(x); }) : typeof v === 'object' && punyaAgregat(v); });
  }
  const sama = function (a, b, L) { try { return cetak(a, L) === cetak(b, L); } catch (x) { return false; } };

  /** ONLY_FULL_GROUP_BY: kolom di luar fungsi agregat harus ditentukan oleh GROUP BY. */
  function periksaGrup(q, L) {
    const grup = q.grup || [];
    const kunci = {};                              // 'alias.kolom' yang nilainya pasti dalam satu kelompok
    const nm = function (r) { return kecil(r.sumber.alias) + '.' + kecil(r.kolom.nama); };
    grup.forEach(function (g) { g = buka(g); if (g.k === 'kol') { const r = cariKolom(g, L, true); if (r && r.sumber) kunci[nm(r)] = 1; } });
    const setara = [];
    const kumpulSetara = function (e) { if (!e) return; e = buka(e); if (e.k === 'bin' && e.op === 'AND') { kumpulSetara(e.a); kumpulSetara(e.b); } else if (e.k === 'banding' && e.op === '=') { const a = buka(e.a), b = buka(e.b); const ra = a.k === 'kol' && cariKolom(a, L, true), rb = b.k === 'kol' && cariKolom(b, L, true); if (ra && rb && ra.sumber && rb.sumber) setara.push([nm(ra), nm(rb)]); else if (ra && ra.sumber && /angka|teks/.test(b.k)) kunci[nm(ra)] = 1; } };
    kumpulSetara(q.di);
    (function on(s) { if (s && s.k === 'join') { on(s.a); on(s.b); kumpulSetara(s.on); (s.using || []).forEach(function (u) { const h = L.sumber.filter(function (x) { return x.kolom.some(function (k) { return kecil(k.nama) === kecil(u); }); }); for (let i = 1; i < h.length; i++) setara.push([kecil(h[0].alias + '.' + u), kecil(h[i].alias + '.' + u)]); }); } else if (s && s.k === 'kurung') on(s.a); })(q.dari);
    for (let ubah = true; ubah;) {
      ubah = false;
      setara.forEach(function (s) { if (!!kunci[s[0]] !== !!kunci[s[1]]) { kunci[s[0]] = kunci[s[1]] = 1; ubah = true; } });
      L.sumber.forEach(function (s) {
        if (kunci['*' + kecil(s.alias)]) return;
        if (s.tabel && !s.tabel.q && !kunciUnik(s.tabel).some(function (k) { return k.every(function (n) { return kunci[kecil(s.alias + '.' + n)]; }); }) || !s.tabel || s.tabel.q) return;
        kunci['*' + kecil(s.alias)] = 1;
        s.kolom.forEach(function (k) { kunci[kecil(s.alias + '.' + k.nama)] = 1; });
        ubah = true;
      });
    }
    const cek = function (e, n, klausa) {
      if (!e || typeof e !== 'object') return;
      if (Array.isArray(e)) { e.forEach(function (x) { cek(x, n, klausa); }); return; }
      if (e.k === 'fn' && AGREGAT.test(e.nama) && !e.over) return;
      if (e.k && grup.some(function (g) { return e.k !== 'angka' && sama(g, e, L); })) return;
      if (e.k === 'sub' || e.k === 'ada' || e.q) return;
      if (e.k === 'kol') {
        const r = cariKolom(e, L, true);
        if (!r || !r.sumber || L.sumber.indexOf(r.sumber) === -1 || kunci[nm(r)]) return;
        const nama = (r.sumber.tabel ? r.sumber.tabel.db + '.' : '') + r.sumber.alias + '.' + r.kolom.nama;
        if (!grup.length) throw new G(1140, '42000', 'In aggregated query without GROUP BY, expression #' + n + " of SELECT list contains nonaggregated column '" + nama + "'; this is incompatible with sql_mode=only_full_group_by", 'Tambahkan GROUP BY, atau hapus kolom itu dari SELECT.');
        throw new G(1055, '42000', 'Expression #' + n + ' of ' + klausa + " is not in GROUP BY clause and contains nonaggregated column '" + nama + "' which is not functionally dependent on columns in GROUP BY clause; this is incompatible with sql_mode=only_full_group_by");
      }
      Object.keys(e).forEach(function (k) { if (e[k] && typeof e[k] === 'object') cek(e[k], n, klausa); });
    };
    let n = 0;
    q.isi.forEach(function (x) {
      if (x.bintang) L.sumber.forEach(function (s) { if (!x.tabel || kecil(s.alias) === kecil(x.tabel)) s.kolom.forEach(function (k) { cek({ k: 'kol', tabel: s.alias, nama: k.nama }, ++n, 'SELECT list'); }); });
      else cek(x.e, ++n, 'SELECT list');
    });
    (q.urut || []).forEach(function (u, i) { if (u.e.k === 'kol' && !u.e.tabel && L.alias.some(function (a) { return a.asli && kecil(a.nama) === kecil(u.e.nama); })) return; cek(u.e, i + 1, 'ORDER BY clause'); });
  }
  const buka = function (e) { while (e && e.k === 'kurung') e = e.a; return e; };
  function kunciUnik(t) { return t.kunci.filter(function (k) { return k.j === 'pk' || (k.j === 'unik' && k.kolom.every(function (n) { const x = kolomDari(t, n); return x && x.wajib; })); }).map(function (k) { return k.kolom; }); }

  /** Ganti nama alias dari SELECT dengan ekspresinya. */
  function denganAlias(e, L, utama) {
    if (!e || typeof e !== 'object') return e;
    if (Array.isArray(e)) return e.map(function (x) { return denganAlias(x, L, utama); });
    if (e.k === 'kol' && !e.tabel) {
      const a = L.alias.find(function (x) { return x.asli && kecil(x.nama) === kecil(e.nama); });
      if (a && (utama || !cariKolom(e, Object.assign({}, L, { luar: null }), true))) return { k: 'kurung', a: a.e };
      return e;
    }
    if (e.k === 'sub' || e.k === 'ada' || e.k === 'angka' || e.k === 'teks') return e;
    const h = {};
    Object.keys(e).forEach(function (k) { h[k] = e[k] && typeof e[k] === 'object' && k !== 'q' ? denganAlias(e[k], L, utama) : e[k]; });
    return h;
  }

  function cetakQ(q, luar, satu) {
    const L = lingkup(q, luar);
    L.kueri = true;
    let awal = '';
    if (q.dengan) {
      awal = 'WITH ' + (q.dengan.rekursif ? 'RECURSIVE ' : '') + q.dengan.isi.map(function (c, i) {
        const Lc = lingkup({ dengan: { rekursif: q.dengan.rekursif, isi: q.dengan.isi.slice(0, i + (q.dengan.rekursif ? 1 : 0)) } }, luar);
        const kol = L.cte[kecil(c.nama)];
        return id('cte ' + kecil(c.nama)) + '(' + kol.map(function (k) { return id(k.nama); }).join(', ') + ') AS (' + cetakQ(c.q, Lc) + ')';
      }).join(', ') + ' ';
    }
    const ekor = function (urutkan) {
      return (q.urut ? ' ORDER BY ' + q.urut.map(function (u) { return urutkan(u.e) + (u.turun ? ' DESC' : ''); }).join(', ') : '') +
        (q.batas ? ' LIMIT ' + cetak(q.batas, L) + (q.lewat ? ' OFFSET ' + cetak(q.lewat, L) : '') : '');
    };
    if (q.k === 'nilai') return awal + 'SELECT ' + q.baris[0].map(function (_, i) { return 'column' + (i + 1) + ' AS ' + id('column_' + i); }).join(', ') + ' FROM (VALUES ' + q.baris.map(function (b) { return '(' + b.map(function (e) { return cetak(e, L); }).join(', ') + ')'; }).join(', ') + ')';
    if (q.k === 'gabung') {
      const n = kolomHasil(q.bagian[0].q, L).length;
      return awal + q.bagian.map(function (b) {
        if (kolomHasil(b.q, L).length !== n) throw new G(1222, '21000', 'The used SELECT statements have a different number of columns');
        const s = cetakQ(b.q, L);
        return (b.op ? ' ' + b.op + ' ' : '') + (b.q.urut || b.q.batas || b.q.k === 'gabung' || b.q.dengan ? 'SELECT * FROM (' + s + ')' : s);
      }).join('') + ekor(function (e) {
        e = buka(e);
        if (e.k === 'angka') return e.v;
        const h = kolomHasil(q, luar);
        const i = e.k === 'kol' ? h.findIndex(function (k) { return kecil(k.nama) === kecil(e.nama); }) : -1;
        if (i < 0) throw new G(1054, '42S22', "Unknown column '" + (e.nama || '') + "' in 'order clause'");
        return String(i + 1);
      });
    }
    const pakaiGrup = q.grup || q.isi.some(function (x) { return punyaAgregat(x.e); }) || punyaAgregat(q.punya);
    const K = function (klausa) { return Object.assign({}, L, { klausa: klausa }); };
    if (q.grup) q = Object.assign({}, q, { grup: q.grup.map(function (g) { if (g.k === 'angka') { const x = q.isi[Number(g.v) - 1]; if (!x || x.bintang) throw new G(1054, '42S22', "Unknown column '" + g.v + "' in 'group statement'"); return x.e; } return denganAlias(g, L); }) });
    if (satu && kolomHasil(q, luar).length !== 1 && satu === 1 && !q.banyakKolom) { if (!q.isi.some(function (x) { return x.bintang; }) || true) { /* (a,b) IN (SELECT a,b ...) boleh; diperiksa SQLite */ } }
    const nama = [];
    const isi = q.isi.map(function (x) {
      if (x.bintang) {
        return L.sumber.filter(function (s) { return !x.tabel || kecil(s.alias) === kecil(x.tabel); }).map(function (s) { return s.kolom.filter(function (k) { return x.tabel || !k.samar; }).map(function (k) { nama.push(k.nama); return id(s.alias) + '.' + id(k.nama) + ' AS ' + id(k.nama); }).join(', '); }).filter(Boolean).join(', ');
      }
      nama.push(x.alias || x.teks);
      return cetak(x.e, K('isi')) + ' AS ' + id(x.alias || x.teks);
    }).join(', ');
    if (q.isi.some(function (x) { return x.bintang; })) kolomHasil(q, luar);    // memeriksa SELECT * tanpa tabel
    if (pakaiGrup) periksaGrup(q, L);
    let s = 'SELECT ' + (q.distinct ? 'DISTINCT ' : '') + isi;
    if (q.dari) s += ' FROM ' + cetakSumber(q.dari, L);
    if (q.di) s += ' WHERE ' + cetak(q.di, K('di'));
    if (q.rollup) return awal + rollup(q, L, s) + ekor(function (e) { return urutNama(e, q, L, K); });
    if (q.grup) s += ' GROUP BY ' + q.grup.map(function (g) { return cetak(g, K('grup')); }).join(', ');
    if (q.punya) s += (pakaiGrup ? ' HAVING ' : q.di ? ' AND ' : ' WHERE ') + cetak(denganAlias(q.punya, L, true), K('punya'));
    if (q.jendela) s += ' WINDOW ' + q.jendela.map(function (w) { return id(w.nama) + ' AS ' + cetakJendela(w.w, L, function (x) { return cetak(x, L); }); }).join(', ');
    // Tanpa ORDER BY, MySQL menampilkan kelompok menurut urutan pertama kali ditemukan.
    if (q.grup && !q.urut && !q.distinct && L.sumber.length && L.sumber[0].tabel && !L.sumber[0].tabel.q && !luar) return awal + s + ' ORDER BY min(' + id(L.sumber[0].alias) + '.rowid)' + ekor(String);
    return awal + s + ekor(function (e) { return urutNama(e, q, L, K); });
  }
  function urutNama(e, q, L, K) {
    if (e.k === 'angka') { if (Number(e.v) > kolomHasil(q, L.luar).length || Number(e.v) < 1) throw new G(1054, '42S22', "Unknown column '" + e.v + "' in 'order clause'"); return e.v; }
    if (e.k === 'kol' && !e.tabel && L.alias.some(function (a) { return a.asli && kecil(a.nama) === kecil(e.nama); })) return id(e.nama);
    return cetak(denganAlias(e, L), K('urut'));
  }
  /** GROUP BY ... WITH ROLLUP: baris subtotal ditulis sebagai UNION ALL. */
  function rollup(q, L, s) {
    const g = q.grup.map(function (x) { return cetak(x, L); });
    const isi = [];
    for (let n = g.length; n >= 0; n--) {
      const buang = q.grup.slice(n);
      const ganti = function (e) {
        if (!e || typeof e !== 'object') return e;
        if (Array.isArray(e)) return e.map(ganti);
        if (e.k === 'fn' && e.nama === 'GROUPING') return { k: 'angka', v: buang.some(function (b) { return sama(b, e.args[0], L); }) ? '1' : '0' };
        if (e.k === 'fn' && AGREGAT.test(e.nama)) return e;
        if (e.k && e.k !== 'angka' && buang.some(function (b) { return sama(b, e, L); })) return { k: 'null' };
        const h = {};
        Object.keys(e).forEach(function (k) { h[k] = e[k] && typeof e[k] === 'object' && k !== 'q' ? ganti(e[k]) : e[k]; });
        return h;
      };
      const kol = q.isi.map(function (x) { return cetak(ganti(x.e), L) + ' AS ' + id(x.alias || x.teks); });
      const kunci = g.map(function (x, i) { return i < n ? '0 AS ' + id('__r' + i) + ', ' + x + ' AS ' + id('__k' + i) : '1, NULL'; });
      isi.push('SELECT ' + kol.concat(kunci).join(', ') + s.slice(s.indexOf(' FROM ')) + (n ? ' GROUP BY ' + g.slice(0, n).join(', ') : '') + (q.punya ? ' HAVING ' + cetak(ganti(denganAlias(q.punya, L, true)), L) : ''));
    }
    return 'SELECT ' + q.isi.map(function (x) { return id(x.alias || x.teks); }).join(', ') + ' FROM (' + isi.join(' UNION ALL ') + ')' +
      (q.urut ? '' : ' ORDER BY ' + g.map(function (_, i) { return id('__r' + i) + ', ' + id('__k' + i); }).join(', '));
  }

  /* ---------- Tanggal ---------- */
  const dua = function (n) { return (n < 10 ? '0' : '') + n; };
  function bacaWaktu(v) {
    if (v === null || v === undefined) return null;
    let s = String(v).trim();
    if (/^\d{8}$/.test(s)) s = s.slice(0, 4) + '-' + s.slice(4, 6) + '-' + s.slice(6);
    const m = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[ T](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?(?:\.\d+)?)?$/.exec(s);
    if (!m) return null;
    const d = new Date(Date.UTC(+m[1], m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)));
    if (d.getUTCMonth() !== m[2] - 1 || d.getUTCDate() !== +m[3] || +(m[4] || 0) > 23 || +(m[5] || 0) > 59) return null;
    d.jam = m[4] !== undefined;
    return d;
  }
  const teksTgl = function (d) { return String(d.getUTCFullYear()).padStart(4, '0') + '-' + dua(d.getUTCMonth() + 1) + '-' + dua(d.getUTCDate()); };
  const teksJam = function (d) { return dua(d.getUTCHours()) + ':' + dua(d.getUTCMinutes()) + ':' + dua(d.getUTCSeconds()); };
  const teksWaktu = function (d) { return teksTgl(d) + ' ' + teksJam(d); };
  function kini() { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000); }
  const HARI = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const BULAN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function tambahBulan(d, n) { const h = d.getUTCDate(); const x = new Date(d.getTime()); x.setUTCDate(1); x.setUTCMonth(x.getUTCMonth() + n); x.setUTCDate(Math.min(h, new Date(Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + 1, 0)).getUTCDate())); return x; }
  function format(d, f) {
    return f.replace(/%(.)/g, function (_, c) {
      const j = d.getUTCHours();
      switch (c) {
        case 'Y': return d.getUTCFullYear(); case 'y': return dua(d.getUTCFullYear() % 100); case 'm': return dua(d.getUTCMonth() + 1); case 'c': return d.getUTCMonth() + 1;
        case 'd': return dua(d.getUTCDate()); case 'e': return d.getUTCDate(); case 'M': return BULAN[d.getUTCMonth()]; case 'b': return BULAN[d.getUTCMonth()].slice(0, 3);
        case 'W': return HARI[d.getUTCDay()]; case 'a': return HARI[d.getUTCDay()].slice(0, 3); case 'H': return dua(j); case 'k': return j; case 'h': case 'I': return dua(j % 12 || 12); case 'l': return j % 12 || 12;
        case 'i': return dua(d.getUTCMinutes()); case 's': case 'S': return dua(d.getUTCSeconds()); case 'p': return j < 12 ? 'AM' : 'PM'; case 'T': return teksJam(d); case 'w': return d.getUTCDay();
        case 'j': return String(Math.floor((d - Date.UTC(d.getUTCFullYear(), 0, 1)) / 864e5) + 1).padStart(3, '0'); case 'f': return '000000';
        case 'D': { const n = d.getUTCDate(); return n + (n > 10 && n < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'); } default: return c;
      }
    });
  }

  /* ---------- Fungsi MySQL yang tidak ada di SQLite ---------- */
  /** Pembulatan menjauhi nol pada nilai desimalnya, bukan pada biner di dalamnya. */
  function bulat(x, d, potong) {
    if (x === null) return null;
    x = Number(x); d = Number(d || 0);
    if (!Number.isFinite(x)) return null;
    const t = x < 0 ? -1 : 1;
    const s = Number(Math.abs(x).toPrecision(15)) + 'e' + d;
    const n = Number(s);
    return t * Number((potong ? Math.floor(n) : Math.round(n)) + 'e' + -d);
  }
  const T = function (v) { return v === null || v === undefined ? null : String(v); };
  const tanpaNull = function (f) { return function () { for (let i = 0; i < arguments.length; i++) if (arguments[i] === null || arguments[i] === undefined) return null; return f.apply(null, arguments); }; };
  const padaTgl = function (f) { return function (v) { const d = bacaWaktu(v); return d ? f(d) : null; }; };
  function polaRegex(p, m) { return new RegExp(p.replace(/\[\[:(\w+):\]\]/g, function (_, n) { return { digit: '\\d', alpha: '[A-Za-z]', alnum: '[A-Za-z0-9]', space: '\\s' }[n] || '.'; }).replace(/\[:(\w+):\]/g, function (_, n) { return { digit: '0-9', alpha: 'A-Za-z', alnum: 'A-Za-z0-9', space: '\\s', upper: 'A-Z', lower: 'a-z' }[n] || ''; }), m); }
  const F = {
    CONCAT: tanpaNull(function () { return [].join.call(arguments, ''); }),
    CONCAT_WS: function (s) { return s === null ? null : [].slice.call(arguments, 1).filter(function (x) { return x !== null; }).join(s); },
    LENGTH: tanpaNull(function (s) { return unescape(encodeURIComponent(String(s))).length; }), CHAR_LENGTH: tanpaNull(function (s) { return Array.from(String(s)).length; }),
    UPPER: tanpaNull(function (s) { return String(s).toUpperCase(); }), LOWER: tanpaNull(function (s) { return String(s).toLowerCase(); }),
    SUBSTRING: tanpaNull(function (s, a, n) { s = String(s); if (!a) return ''; const m = a < 0 ? s.length + a : a - 1; return m < 0 ? '' : s.substr(m, n === undefined ? s.length : Math.max(0, n)); }),
    LEFT: tanpaNull(function (s, n) { return String(s).slice(0, Math.max(0, n)); }), RIGHT: tanpaNull(function (s, n) { return n <= 0 ? '' : String(s).slice(-n); }),
    LPAD: tanpaNull(function (s, n, p) { s = String(s); return s.length > n ? s.slice(0, n) : s.padStart(n, p); }), RPAD: tanpaNull(function (s, n, p) { s = String(s); return s.length > n ? s.slice(0, n) : s.padEnd(n, p); }),
    TRIM: tanpaNull(function (s, sisi, apa) { s = String(s); const p = apa === undefined ? ' ' : apa; if (!p) return s; if (sisi !== 'TRAILING') while (s.startsWith(p)) s = s.slice(p.length); if (sisi !== 'LEADING') while (s.endsWith(p)) s = s.slice(0, -p.length); return s; }),
    LTRIM: tanpaNull(function (s) { return String(s).replace(/^ +/, ''); }), RTRIM: tanpaNull(function (s) { return String(s).replace(/ +$/, ''); }),
    REPLACE: tanpaNull(function (s, a, b) { return a === '' ? String(s) : String(s).split(a).join(b); }), REVERSE: tanpaNull(function (s) { return Array.from(String(s)).reverse().join(''); }), REPEAT: tanpaNull(function (s, n) { return String(s).repeat(Math.max(0, n)); }), SPACE: tanpaNull(function (n) { return ' '.repeat(n); }),
    LOCATE: tanpaNull(function (a, s, m) { return kecil(s).indexOf(kecil(a), (m || 1) - 1) + 1; }), INSTR: tanpaNull(function (s, a) { return kecil(s).indexOf(kecil(a)) + 1; }),
    SUBSTRING_INDEX: tanpaNull(function (s, p, n) { const b = String(s).split(p); return n > 0 ? b.slice(0, n).join(p) : n < 0 ? b.slice(n).join(p) : ''; }),
    FIELD: function (x) { return x === null ? 0 : [].slice.call(arguments, 1).findIndex(function (y) { return kecil(y) === kecil(x); }) + 1; }, ELT: function (n) { const v = arguments[n]; return n < 1 || v === undefined ? null : v; },
    FIND_IN_SET: tanpaNull(function (x, s) { return s === '' ? 0 : String(s).split(',').indexOf(String(x)) + 1; }), ASCII: tanpaNull(function (s) { return String(s).charCodeAt(0) || 0; }), CHAR: function () { return String.fromCharCode.apply(null, arguments); }, STRCMP: tanpaNull(function (a, b) { a = kecil(a); b = kecil(b); return a < b ? -1 : a > b ? 1 : 0; }),
    FORMAT: tanpaNull(function (x, d) { const s = Math.abs(bulat(x, d)).toFixed(Math.max(0, d)).split('.'); return (x < 0 ? '-' : '') + s[0].replace(/\B(?=(\d{3})+$)/g, ',') + (s[1] ? '.' + s[1] : ''); }),
    HEX: tanpaNull(function (x) { return typeof x === 'number' ? x.toString(16).toUpperCase() : unescape(encodeURIComponent(x)).replace(/[\s\S]/g, function (c) { return c.charCodeAt(0).toString(16).padStart(2, '0').toUpperCase(); }); }), BIN: tanpaNull(function (x) { return Number(x).toString(2); }), CONV: tanpaNull(function (x, a, b) { return parseInt(x, a).toString(b).toUpperCase(); }),
    REGEXP_LIKE: tanpaNull(function (s, p, m) { try { return polaRegex(p, m && /c/.test(m) ? '' : 'i').test(String(s)) ? 1 : 0; } catch (x) { return 0; } }), REGEXP_REPLACE: tanpaNull(function (s, p, g) { return String(s).replace(polaRegex(p, 'gi'), g); }), REGEXP_SUBSTR: tanpaNull(function (s, p) { const m = polaRegex(p, 'i').exec(String(s)); return m ? m[0] : null; }),
    ROUND: function (x, d) { return bulat(x, d); }, TRUNCATE: function (x, d) { return bulat(x, d, true); },
    ABS: tanpaNull(Math.abs), CEIL: tanpaNull(Math.ceil), FLOOR: tanpaNull(Math.floor), SQRT: tanpaNull(function (x) { return x < 0 ? null : Math.sqrt(x); }), POW: tanpaNull(Math.pow), EXP: tanpaNull(Math.exp), LN: tanpaNull(function (x) { return x > 0 ? Math.log(x) : null; }), LOG: tanpaNull(function (a, b) { return b === undefined ? (a > 0 ? Math.log(a) : null) : Math.log(b) / Math.log(a); }), LOG2: tanpaNull(Math.log2), LOG10: tanpaNull(Math.log10), SIGN: tanpaNull(Math.sign),
    MOD: tanpaNull(function (a, b) { return Number(b) === 0 ? null : bulat(Number(a) % Number(b), 10); }), DIV: tanpaNull(function (a, b) { return Number(b) === 0 ? null : Math.trunc(a / b); }), RAND: function () { return Math.random(); }, PI: function () { return Math.PI; }, SIN: tanpaNull(Math.sin), COS: tanpaNull(Math.cos), TAN: tanpaNull(Math.tan), ACOS: tanpaNull(Math.acos), ASIN: tanpaNull(Math.asin), ATAN: tanpaNull(Math.atan), ATAN2: tanpaNull(Math.atan2), RADIANS: tanpaNull(function (x) { return x * Math.PI / 180; }), DEGREES: tanpaNull(function (x) { return x * 180 / Math.PI; }),
    GREATEST: tanpaNull(function () { const a = [].slice.call(arguments); return a.reduce(function (x, y) { return y > x ? y : x; }); }), LEAST: tanpaNull(function () { const a = [].slice.call(arguments); return a.reduce(function (x, y) { return y < x ? y : x; }); }),
    NOW: function () { return S.jam || teksWaktu(kini()); }, CURDATE: function () { return teksTgl(kini()); }, CURTIME: function () { return teksJam(kini()); }, UNIX_TIMESTAMP: function (v) { if (v === undefined) return Math.floor(Date.now() / 1000); const d = bacaWaktu(v); return d ? Math.floor((d.getTime() + new Date().getTimezoneOffset() * 60000) / 1000) : 0; }, FROM_UNIXTIME: tanpaNull(function (n) { return teksWaktu(new Date(n * 1000 - new Date().getTimezoneOffset() * 60000)); }),
    DATE: padaTgl(teksTgl), TIME: function (v) { const d = bacaWaktu(v); return d ? teksJam(d) : v; }, TIMESTAMP: padaTgl(teksWaktu), YEAR: padaTgl(function (d) { return d.getUTCFullYear(); }), MONTH: padaTgl(function (d) { return d.getUTCMonth() + 1; }), DAY: padaTgl(function (d) { return d.getUTCDate(); }), HOUR: function (v) { const m = /(\d+):\d+/.exec(v || ''); return v === null ? null : m ? Number(m[1]) : 0; }, MINUTE: function (v) { const m = /\d+:(\d+)/.exec(v || ''); return v === null ? null : m ? Number(m[1]) : 0; }, SECOND: function (v) { const m = /\d+:\d+:(\d+)/.exec(v || ''); return v === null ? null : m ? Number(m[1]) : 0; },
    DAYOFWEEK: padaTgl(function (d) { return d.getUTCDay() + 1; }), WEEKDAY: padaTgl(function (d) { return (d.getUTCDay() + 6) % 7; }), DAYOFYEAR: padaTgl(function (d) { return Number(format(d, '%j')); }), QUARTER: padaTgl(function (d) { return Math.floor(d.getUTCMonth() / 3) + 1; }), DAYNAME: padaTgl(function (d) { return HARI[d.getUTCDay()]; }), MONTHNAME: padaTgl(function (d) { return BULAN[d.getUTCMonth()]; }),
    WEEK: function (v) { const d = bacaWaktu(v); if (!d) return null; const a = new Date(Date.UTC(d.getUTCFullYear(), 0, 1)); return Math.floor(((d - a) / 864e5 + a.getUTCDay()) / 7); }, LAST_DAY: padaTgl(function (d) { return teksTgl(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0))); }), TO_DAYS: padaTgl(function (d) { return Math.floor(d / 864e5) + 719528; }),
    DATE_FORMAT: tanpaNull(function (v, f) { const d = bacaWaktu(v); return d ? format(d, f) : null; }), DATEDIFF: tanpaNull(function (a, b) { a = bacaWaktu(a); b = bacaWaktu(b); return a && b ? Math.round((Date.parse(teksTgl(a)) - Date.parse(teksTgl(b))) / 864e5) : null; }),
    TIMEDIFF: tanpaNull(function (a, b) { const x = bacaWaktu(a) || bacaWaktu('2000-01-01 ' + a), y = bacaWaktu(b) || bacaWaktu('2000-01-01 ' + b); if (!x || !y) return null; const s = Math.abs(x - y) / 1000; return (x < y ? '-' : '') + dua(Math.floor(s / 3600)) + ':' + dua(Math.floor(s / 60) % 60) + ':' + dua(s % 60); }),
    TIMESTAMPDIFF: tanpaNull(function (s, a, b) {
      a = bacaWaktu(a); b = bacaWaktu(b);
      if (!a || !b) return null;
      const bagi = { SECOND: 1e3, MINUTE: 6e4, HOUR: 36e5, DAY: 864e5, WEEK: 6048e5 }[s];
      if (bagi) return Math.trunc((b - a) / bagi);
      let n = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth();
      if (n > 0 && tambahBulan(a, n) > b) n--; else if (n < 0 && tambahBulan(a, n) < b) n++;
      return Math.trunc(n / { MONTH: 1, QUARTER: 3, YEAR: 12 }[s]);
    }),
    TIMESTAMPADD: function (s, n, v) { return F.__GESER(v, n, s); },
    EXTRACT: function (s, v) { return F[s] ? F[s](v) : null; },
    STR_TO_DATE: tanpaNull(function (s, f) {
      const n = []; const p = f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%(.)/g, function (_, c) { n.push(c); return { Y: '(\\d{4})', M: '([A-Za-z]+)', b: '([A-Za-z]{3})', W: '([A-Za-z]+)' }[c] || '(\\d{1,2})'; });
      const m = new RegExp('^\\s*' + p).exec(s);
      if (!m) return null;
      const h = {}; n.forEach(function (c, i) { h[c] = m[i + 1]; });
      const bln = h.M || h.b ? BULAN.findIndex(function (b) { return kecil(b).startsWith(kecil(h.M || h.b)); }) + 1 : h.m || h.c || 1;
      const d = bacaWaktu((h.Y || 2000) + '-' + dua(+bln) + '-' + dua(+(h.d || h.e || 1)) + ' ' + dua(+(h.H || h.k || h.h || 0)) + ':' + dua(+(h.i || 0)) + ':' + dua(+(h.s || h.S || 0)));
      return d ? (n.some(function (c) { return /[HkhisS]/.test(c); }) ? teksWaktu(d) : teksTgl(d)) : null;
    }),
    __GESER: tanpaNull(function (v, n, s) {
      const d = bacaWaktu(v);
      if (!d) return null;
      n = Number(n);
      const kali = { SECOND: 1e3, MINUTE: 6e4, HOUR: 36e5, DAY: 864e5, WEEK: 6048e5 }[s];
      const x = kali ? new Date(d.getTime() + n * kali) : tambahBulan(d, n * { MONTH: 1, QUARTER: 3, YEAR: 12 }[s]);
      return d.jam || /SECOND|MINUTE|HOUR/.test(s) ? teksWaktu(x) : teksTgl(x);
    }),
    __CAST: function (v, n, p, s) {
      if (v === null) return null;
      if (/INT$/.test(n)) return typeof v === 'number' ? bulat(v, 0) : Math.trunc(parseFloat(v)) || 0;
      if (n === 'DECIMAL') return bulat(parseFloat(v) || 0, s);
      if (/^(FLOAT|DOUBLE)$/.test(n)) return parseFloat(v) || 0;
      if (n === 'DATE') return F.DATE(v);
      if (/^(DATETIME|TIMESTAMP)$/.test(n)) return F.TIMESTAMP(v);
      if (n === 'TIME') return F.TIME(v);
      return p === null || n === 'JSON' ? String(v) : String(v).slice(0, p);
    },
    __SATU: function (n, v) { if (n > 1) { galatFungsi = new G(1242, '21000', 'Subquery returns more than 1 row', 'Subkueri setelah tanda = harus menghasilkan satu nilai. Pakai IN kalau hasilnya bisa banyak.'); throw galatFungsi; } return v; },
    __VAR: function (n) { const v = S.vars[kecil(n)]; return v ? v.v : null; }, __ISI: function (n, v) { S.vars[kecil(n)] = { v: v }; return v; },
    USER: function () { return 'root@localhost'; }, VERSION: function () { return '8.4.3'; }, CONNECTION_ID: function () { return 1; }, FOUND_ROWS: function () { return Math.max(0, S.banyak); }, UUID: function () { return 'xxxxxxxx-xxxx-1xxx-9xxx-xxxxxxxxxxxx'.replace(/x/g, function () { return Math.floor(Math.random() * 16).toString(16); }); }, SLEEP: function () { return 0; },
    INET_ATON: tanpaNull(function (s) { return String(s).split('.').reduce(function (a, b) { return a * 256 + Number(b); }, 0); }), INET_NTOA: tanpaNull(function (n) { return [24, 16, 8, 0].map(function (g) { return Math.floor(n / Math.pow(2, g)) % 256; }).join('.'); }),
    MD5: tanpaNull(function (s) { return md5(String(s)); }), SHA1: tanpaNull(function (s) { return sha(String(s), 1); }), SHA2: tanpaNull(function (s, n) { return n === 256 || n === 0 ? sha(String(s), 256) : null; }), CRC32: tanpaNull(function (s) { let c = -1; for (const x of utf(String(s))) { c ^= x; for (let i = 0; i < 8; i++) c = c >>> 1 ^ (c & 1 ? 0xEDB88320 : 0); } return (c ^ -1) >>> 0; }),
    JSON_OBJECT: function () { const h = []; for (let i = 0; i < arguments.length; i += 2) h.push(JSON.stringify(String(arguments[i])) + ': ' + jsonNilai(arguments[i + 1])); return '{' + h.join(', ') + '}'; }, JSON_ARRAY: function () { return '[' + [].map.call(arguments, jsonNilai).join(', ') + ']'; },
    JSON_EXTRACT: tanpaNull(function (s, p) { let x; try { x = JSON.parse(s); } catch (y) { throw new Error('Invalid JSON text'); } for (const m of String(p).matchAll(/\.("[^"]+"|\w+)|\[(\d+)\]/g)) { if (x === null || typeof x !== 'object') return null; x = x[m[2] === undefined ? m[1].replace(/"/g, '') : Number(m[2])]; } return x === undefined ? null : jsonRapi(x); }),
    JSON_UNQUOTE: tanpaNull(function (s) { try { const x = JSON.parse(s); return typeof x === 'string' ? x : s; } catch (y) { return s; } }), JSON_VALID: function (s) { if (s === null) return null; try { JSON.parse(s); return 1; } catch (y) { return 0; } }, JSON_LENGTH: tanpaNull(function (s) { const x = JSON.parse(s); return x && typeof x === 'object' ? Object.keys(x).length : 1; })
  };
  Object.assign(F, { CHARACTER_LENGTH: F.CHAR_LENGTH, UCASE: F.UPPER, LCASE: F.LOWER, CEILING: F.CEIL, POWER: F.POW, CURRENT_TIMESTAMP: F.NOW, SYSDATE: F.NOW, LOCALTIME: F.NOW, UTC_TIMESTAMP: F.NOW, CURRENT_DATE: F.CURDATE, UTC_DATE: F.CURDATE, CURRENT_TIME: F.CURTIME, DAYOFMONTH: F.DAY, SHA: F.SHA1, CURRENT_USER: F.USER, SESSION_USER: F.USER, TIME_FORMAT: function (v, f) { return F.DATE_FORMAT(/^\d+:/.test(v) ? '2000-01-01 ' + v : v, f); } });
  function jsonNilai(v) { return v === null ? 'null' : typeof v === 'number' ? String(v) : JSON.stringify(v); }
  function jsonRapi(x) { return Array.isArray(x) ? '[' + x.map(jsonRapi).join(', ') + ']' : x && typeof x === 'object' ? '{' + Object.keys(x).map(function (k) { return JSON.stringify(k) + ': ' + jsonRapi(x[k]); }).join(', ') + '}' : JSON.stringify(x); }
  const varian = function (sampel, akar) { return { awal: [], langkah: function (s, v) { if (v !== null) s.push(Number(v)); return s; }, akhir: function (s) { if (s.length < (sampel ? 2 : 1)) return null; const m = s.reduce(function (a, b) { return a + b; }) / s.length; const v = s.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / (s.length - (sampel ? 1 : 0)); return akar ? Math.sqrt(v) : v; } }; };
  const bit = function (awal, f) { return { awal: awal, langkah: function (s, v) { return v === null ? s : f(s, v); }, akhir: function (s) { return s; } }; };
  const A = {
    GROUP_CONCAT: { awal: [], langkah: function (s, v, sep, beda, k1, a1, k2, a2) { s.sep = sep; if (v !== null && !(beda && s.some(function (x) { return x[0] === v; }))) s.push([v, k1, a1, k2, a2]); return s; }, akhir: function (s) { const b = function (x, y) { return x === y ? 0 : x === null ? -1 : y === null ? 1 : x < y ? -1 : 1; }; if (s.length && s[0][2]) s.sort(function (x, y) { return b(x[1], y[1]) * x[2] || (x[4] ? b(x[3], y[3]) * x[4] : 0); }); return s.length ? s.map(function (x) { return x[0]; }).join(s.sep) : null; } },
    STD: varian(false, true), STDDEV: varian(false, true), STDDEV_POP: varian(false, true), STDDEV_SAMP: varian(true, true), VARIANCE: varian(false), VAR_POP: varian(false), VAR_SAMP: varian(true),
    BIT_OR: bit(0, function (a, b) { return a | b; }), BIT_AND: bit(-1, function (a, b) { return a & b; }), BIT_XOR: bit(0, function (a, b) { return a ^ b; }),
    JSON_ARRAYAGG: { awal: [], langkah: function (s, v) { s.push(jsonNilai(v)); return s; }, akhir: function (s) { return '[' + s.join(', ') + ']'; } }, JSON_OBJECTAGG: { awal: [], langkah: function (s, k, v) { s.push(JSON.stringify(String(k)) + ': ' + jsonNilai(v)); return s; }, akhir: function (s) { return '{' + s.join(', ') + '}'; } }
  };
  const utf = function (s) { return Array.from(unescape(encodeURIComponent(s)), function (c) { return c.charCodeAt(0); }); };
  function blokHash(s, besar) { const b = utf(s), n = b.length * 8; b.push(128); while (b.length % 64 !== 56) b.push(0); for (let i = 0; i < 8; i++) { const g = (besar ? 7 - i : i) * 8; b.push(g > 31 ? 0 : n >>> g & 255); } return b; }
  function md5(s) {
    const b = blokHash(s, false), r = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
    let h = [0x67452301, 0xefcdab89 | 0, 0x98badcfe | 0, 0x10325476];
    for (let o = 0; o < b.length; o += 64) {
      const w = []; for (let i = 0; i < 16; i++) w.push(b[o + i * 4] | b[o + i * 4 + 1] << 8 | b[o + i * 4 + 2] << 16 | b[o + i * 4 + 3] << 24);
      let [a, x, c, d] = h;
      for (let i = 0; i < 64; i++) { const f = i < 16 ? x & c | ~x & d : i < 32 ? d & x | ~d & c : i < 48 ? x ^ c ^ d : c ^ (x | ~d); const g = [i, 5 * i + 1, 3 * i + 5, 7 * i][i >> 4] % 16; const y = a + f + (Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) | 0) + w[g] | 0; const z = r[(i >> 4) * 4 + i % 4]; a = d; d = c; c = x; x = x + (y << z | y >>> 32 - z) | 0; }
      h = [h[0] + a | 0, h[1] + x | 0, h[2] + c | 0, h[3] + d | 0];
    }
    return h.map(function (x) { return [0, 8, 16, 24].map(function (g) { return (x >>> g & 255).toString(16).padStart(2, '0'); }).join(''); }).join('');
  }
  function sha(s, jenis) {
    const b = blokHash(s, true), p = []; for (let i = 2; p.length < 64; i++) if (p.every(function (x) { return i % x; })) p.push(i);
    const pecahan = function (x) { return (x - Math.floor(x)) * 4294967296 | 0; }, K = p.map(function (x) { return pecahan(Math.cbrt(x)); });
    let h = jenis === 1 ? [0x67452301, 0xefcdab89 | 0, 0x98badcfe | 0, 0x10325476, 0xc3d2e1f0 | 0] : p.slice(0, 8).map(function (x) { return pecahan(Math.sqrt(x)); });
    const ki = function (x, n) { return x << n | x >>> 32 - n; }, ka = function (x, n) { return x >>> n | x << 32 - n; };
    for (let o = 0; o < b.length; o += 64) {
      const w = []; for (let i = 0; i < 16; i++) w.push(b[o + i * 4] << 24 | b[o + i * 4 + 1] << 16 | b[o + i * 4 + 2] << 8 | b[o + i * 4 + 3]);
      let v = h.slice();
      if (jenis === 1) for (let i = 0; i < 80; i++) { if (i > 15) w.push(ki(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1)); const f = i < 20 ? v[1] & v[2] | ~v[1] & v[3] : i < 40 || i > 59 ? v[1] ^ v[2] ^ v[3] : v[1] & v[2] | v[1] & v[3] | v[2] & v[3]; const t = ki(v[0], 5) + f + v[4] + w[i] + [0x5a827999, 0x6ed9eba1, 0x8f1bbcdc | 0, 0xca62c1d6 | 0][i / 20 | 0] | 0; v = [t, v[0], ki(v[1], 30), v[2], v[3]]; }
      else for (let i = 0; i < 64; i++) { if (i > 15) { const x = w[i - 15], y = w[i - 2]; w.push(w[i - 16] + (ka(x, 7) ^ ka(x, 18) ^ x >>> 3) + w[i - 7] + (ka(y, 17) ^ ka(y, 19) ^ y >>> 10) | 0); } const t = v[7] + (ka(v[4], 6) ^ ka(v[4], 11) ^ ka(v[4], 25)) + (v[4] & v[5] ^ ~v[4] & v[6]) + K[i] + w[i] | 0; const u = (ka(v[0], 2) ^ ka(v[0], 13) ^ ka(v[0], 22)) + (v[0] & v[1] ^ v[0] & v[2] ^ v[1] & v[2]) | 0; v = [t + u | 0, v[0], v[1], v[2], v[3] + t | 0, v[4], v[5], v[6]]; }
      h = h.map(function (x, i) { return x + v[i] | 0; });
    }
    return h.map(function (x) { return (x >>> 0).toString(16).padStart(8, '0'); }).join('');
  }
  let galatFungsi = null;
  /** Daftarkan fungsi ke SQLite saat pertama dipakai; banyaknya argumen ikut di namanya. */
  function pakai(n, banyak, agregat) {
    const nama = 'f_' + n + '_' + banyak;
    if (!S.fungsi[nama]) {
      S.fungsi[nama] = true;
      if (agregat) {
        const a = A[n];
        const langkah = function (s) { return a.langkah.apply(null, [s].concat([].slice.call(arguments, 1))); };
        Object.defineProperty(langkah, 'length', { value: banyak + 1 });
        db.create_aggregate(nama, { init: function () { return Array.isArray(a.awal) ? [] : a.awal; }, step: langkah, finalize: a.akhir });
      } else {
        const f = function () { const h = F[n].apply(null, arguments); return h === undefined ? null : h; };
        Object.defineProperty(f, 'length', { value: banyak });
        db.create_function(nama, f);
      }
    }
    return nama;
  }
  function pakaiRutin(r) {
    const nama = 'r_' + r.db + '_' + r.nama;
    if (S.fungsi[nama] !== r) {
      S.fungsi[nama] = r;
      const f = function () { try { return panggilFungsi(r, [].slice.call(arguments)); } catch (x) { galatFungsi = x; throw new Error('rutin'); } };
      Object.defineProperty(f, 'length', { value: r.args.length });
      db.create_function(nama, f);
    }
    return id(nama);
  }
  function nilaiSistem(n) { const v = { version: '8.4.3', autocommit: 1, sql_mode: 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES', transaction_isolation: 'REPEATABLE-READ', max_connections: 151 }; n = kecil(n); if (S.vars['@@' + n]) return S.vars['@@' + n].v; if (!(n in v)) throw new G(1193, 'HY000', "Unknown system variable '" + n + "'"); return v[n]; }

  /** Hitung nilai ekspresi tanpa tabel. */
  function hitung(e, L) {
    if (e.k === 'angka') return Number(e.v);
    if (e.k === 'teks' || e.k === 'nilai') return e.v;
    if (e.k === 'null') return null;
    return jalankanSql('SELECT ' + cetak(e, L || { sumber: [], cte: {} }))[0][0];
  }
  function jalankanSql(sql, isi) {
    try { return semuaBaris(sql, isi); } catch (x) {
      if (galatFungsi) { const g = galatFungsi; galatFungsi = null; throw g; }
      if (x instanceof G) throw x;
      throw terjemahkan(x);
    }
  }
  function terjemahkan(x) {
    const p = String(x && x.message || x);
    let m;
    if ((m = /no such column: (.*)/.exec(p))) return new G(1054, '42S22', "Unknown column '" + m[1].replace(/`/g, '') + "' in 'field list'");
    if (/sub-select returns (\d+) columns/.test(p)) return new G(1241, '21000', 'Operand should contain 1 column(s)');
    if (/misuse of aggregate|misuse of window/.test(p)) return new G(1111, 'HY000', 'Invalid use of group function');
    return new G(1105, 'HY000', p, 'Perintah ini belum bisa diterjemahkan di sini. Di MySQL sungguhan mungkin jalan.');
  }

  /* ---------- Menyimpan baris ---------- */
  const BATAS_INT = { TINYINT: 8, SMALLINT: 16, MEDIUMINT: 24, INT: 32, BIGINT: 63 };
  /** Sesuaikan nilai dengan tipe kolomnya, atau tolak seperti mode ketat MySQL. */
  function paksa(v, k, no) {
    if (!S.longgar) return paksaKetat(v, k, no);
    try { return paksaKetat(v, k, no); } catch (x) {
      if (!(x instanceof G)) throw x;
      S.peringatan.push(['Warning', x.kode, x.pesan]);
      const t = tipeKolom(k.tipe);
      if (t.j === 'teks') return k.tipe.n === 'ENUM' ? '' : String(v).slice(0, k.tipe.p[0]);
      if (t.j === 'tgl') return '0000-00-00';
      if (t.j === 'waktu') return '0000-00-00 00:00:00';
      return x.kode === 1264 ? (Number(v) < 0 ? (k.tipe.unsigned ? 0 : -Math.pow(2, BATAS_INT[k.tipe.n] - 1)) : Math.pow(2, BATAS_INT[k.tipe.n] - (k.tipe.unsigned ? 0 : 1)) - 1) : parseFloat(v) || 0;
    }
  }
  function paksaKetat(v, k, no) {
    if (v === null || v === undefined) return null;
    const t = k.tipe, di = " for column '" + k.nama + "' at row " + no;
    if (/INT$|^YEAR$|^BIT$|^(DECIMAL|FLOAT|DOUBLE)$/.test(t.n)) {
      let n = typeof v === 'number' ? v : /^\s*[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?\s*$/i.test(v) ? Number(v) : NaN;
      if (Number.isNaN(n)) {
        if (/^\s*[-+]?\d/.test(v)) throw new G(1265, '01000', "Data truncated" + di);
        throw new G(1366, 'HY000', 'Incorrect ' + (/INT|YEAR|BIT/.test(t.n) ? 'integer' : t.n.toLowerCase()) + " value: '" + v + "'" + di, 'Kolom ini berisi angka, sedangkan nilai yang dikirim bukan angka.');
      }
      if (t.n === 'DECIMAL') { n = bulat(n, t.p[1]); if (Math.abs(n) >= Math.pow(10, t.p[0] - t.p[1])) throw new G(1264, '22003', 'Out of range value' + di); } else if (/INT$/.test(t.n)) {
        n = bulat(n, 0);
        const b = Math.pow(2, BATAS_INT[t.n] - (t.unsigned || t.n === 'BIGINT' ? 0 : 1));
        if (n >= b || n < (t.unsigned ? 0 : -b)) throw new G(1264, '22003', 'Out of range value' + di);
      }
      if (t.unsigned && n < 0) throw new G(1264, '22003', 'Out of range value' + di);
      return t.n === 'FLOAT' ? Math.fround(n) : n;
    }
    let s = String(v);
    if (t.n === 'DATE' || /^(DATETIME|TIMESTAMP)$/.test(t.n)) {
      const d = bacaWaktu(s);
      if (!d) throw new G(1292, '22007', 'Incorrect ' + (t.n === 'DATE' ? 'date' : 'datetime') + " value: '" + s + "'" + di, 'Tanggal ditulis TAHUN-BULAN-HARI, misalnya 2026-12-29.');
      return t.n === 'DATE' ? teksTgl(d) : teksWaktu(d);
    }
    if (t.n === 'TIME') { const m = /^(-?\d{1,3}):(\d{2})(?::(\d{2}))?$/.exec(s); if (!m) { const d = bacaWaktu(s); if (d) return teksJam(d); throw new G(1292, '22007', "Incorrect time value: '" + s + "'" + di); } return m[1].padStart(2, '0') + ':' + m[2] + ':' + (m[3] || '00'); }
    if (t.n === 'ENUM') { const x = t.p.find(function (y) { return kecil(y) === kecil(s); }); if (x === undefined) { if (typeof v === 'number' && t.p[v - 1]) return t.p[v - 1]; throw new G(1265, '01000', 'Data truncated' + di, 'Nilainya tidak ada di daftar ENUM: ' + t.p.join(', ') + '.'); } return x; }
    if (t.n === 'JSON') { try { return jsonRapi(JSON.parse(s)); } catch (x) { throw new G(3140, '22032', 'Invalid JSON text: "' + s.slice(0, 40) + '"' + di); } }
    if (/^(CHAR|VARCHAR)$/.test(t.n)) { if (Array.from(s).length > t.p[0]) { if (Array.from(s.replace(/ +$/, '')).length <= t.p[0]) s = s.slice(0, t.p[0]); else throw new G(1406, '22001', 'Data too long' + di, 'Kolom ini hanya muat ' + t.p[0] + ' huruf.'); } if (t.n === 'CHAR') s = s.replace(/ +$/, ''); }
    return s;
  }
  function namaIndeks(t, kolom) {
    const k = t.kunci.find(function (x) { return (x.j === 'pk' || x.j === 'unik') && x.kolom.length === kolom.length && x.kolom.every(function (n, i) { return kecil(n) === kecil(kolom[i]); }); });
    return t.nama + '.' + (k ? (k.j === 'pk' ? 'PRIMARY' : k.nama) : kolom[0]);
  }
  function galatSimpan(x, t, b) {
    const p = String(x && x.message || x);
    const m = /UNIQUE constraint failed: (.*)/.exec(p);
    if (m) {
      const kol = m[1].split(', ').map(function (s) { return s.slice(s.lastIndexOf('.') + 1); });
      const g = new G(1062, '23000', "Duplicate entry '" + kol.map(function (n) { return tampilNilai(b[kolomDari(t, n).nama], tipeKolom(kolomDari(t, n).tipe)); }).join('-') + "' for key '" + namaIndeks(t, kol) + "'");
      g.kolom = kol;
      return g;
    }
    if (/FOREIGN KEY constraint failed/.test(p)) return new G(1452, '23000', 'Cannot add or update a child row: a foreign key constraint fails');
    return galatFungsi || terjemahkan(x);
  }
  const uraiFk = function (t, k) { return '(`' + t.db + '`.`' + t.nama + '`, CONSTRAINT `' + k.nama + '` ' + teksFk(k) + ')'; };
  const teksFk = function (k) { return 'FOREIGN KEY (`' + k.kolomAnak.join('`, `') + '`) REFERENCES `' + k.tabel.nama + '` (`' + k.kolom.join('`, `') + '`)' + (k.hapus && k.hapus !== 'RESTRICT' && k.hapus !== 'NO ACTION' ? ' ON DELETE ' + k.hapus : '') + (k.ubah && k.ubah !== 'RESTRICT' && k.ubah !== 'NO ACTION' ? ' ON UPDATE ' + k.ubah : ''); };
  function periksaInduk(t, b) {
    t.kunci.forEach(function (k) {
      if (k.j !== 'fk' || S.tanpaFk) return;
      const v = k.kolomAnak.map(function (n) { return b[kolomDari(t, n).nama]; });
      if (v.some(function (x) { return x === null; })) return;
      const induk = cariTabel({ db: t.db, nama: k.tabel.nama }, true);
      if (induk === t && k.kolom.every(function (n, i) { return b[kolomDari(t, n).nama] === v[i]; })) return;
      if (!induk || !semuaBaris('SELECT 1 FROM ' + fisik(induk) + ' WHERE ' + k.kolom.map(function (n) { return id(n) + ' = ?'; }).join(' AND ') + ' LIMIT 1', v).length) throw new G(1452, '23000', 'Cannot add or update a child row: a foreign key constraint fails ' + uraiFk(t, k));
    });
  }
  function anakDari(t) {
    const h = [];
    const d = S.dbs[kecil(t.db)];
    Object.keys(d.tabel).forEach(function (n) { d.tabel[n].kunci.forEach(function (k) { if (k.j === 'fk' && kecil(k.tabel.nama) === kecil(t.nama)) h.push({ t: d.tabel[n], k: k }); }); });
    return h;
  }
  function periksaAnak(t, lama, baru) {
    anakDari(t).forEach(function (a) {
      if (S.tanpaFk) return;
      const aksi = baru ? a.k.ubah : a.k.hapus;
      if (/CASCADE|SET NULL/.test(aksi || '')) return;
      const v = a.k.kolom.map(function (n) { return lama[kolomDari(t, n).nama]; });
      if (baru && a.k.kolom.every(function (n, i) { return baru[kolomDari(t, n).nama] === v[i]; })) return;
      if (v.some(function (x) { return x === null; })) return;
      if (semuaBaris('SELECT 1 FROM ' + fisik(a.t) + ' WHERE ' + a.k.kolomAnak.map(function (n) { return id(n) + ' = ?'; }).join(' AND ') + ' LIMIT 1', v).length) throw new G(1451, '23000', 'Cannot delete or update a parent row: a foreign key constraint fails ' + uraiFk(a.t, a.k));
    });
  }
  function periksaCek(t, b) {
    const c = t.kunci.filter(function (k) { return k.j === 'cek'; });
    if (!c.length) return;
    const lama = lokal;
    lokal = { cari: function (n) { const k = kolomDari(t, n); return k ? { v: b[k.nama], tipe: k.tipe } : null; } };
    try { c.forEach(function (k) { if (hitung(k.e) === 0) throw new G(3819, 'HY000', "Check constraint '" + k.nama + "' is violated."); }); } finally { lokal = lama; }
  }
  function hitungKolom(t, b) {
    t.kolom.forEach(function (k) {
      if (!k.hitung) return;
      const lama = lokal;
      lokal = { cari: function (n) { const x = kolomDari(t, n); return x ? { v: b[x.nama], tipe: x.tipe } : null; } };
      try { b[k.nama] = paksa(hitung(k.hitung.e), k, 1); } finally { lokal = lama; }
    });
  }
  function pemicu(t, saat, kejadian, baru, lama) {
    const d = S.dbs[kecil(t.db)];
    Object.keys(d.trigger).forEach(function (n) {
      const g = d.trigger[n];
      if (g.tabel !== t || g.saat !== saat || g.kejadian !== kejadian) return;
      const l = lokal;
      lokal = { NEW: baru, OLD: lama, tabel: t, kejadian: kejadian, saat: saat, isi: [{}], cari: cariLokal };
      const diam = keluar;
      keluar = [];
      try { laksanakan(g.isi); } finally { lokal = l; keluar = diam; }
    });
  }
  function sisipBaris(t, b, no, c) {
    // b: { kolom: nilai }, hanya kolom yang disebut
    const h = {};
    t.kolom.forEach(function (k) {
      if (k.hitung) return;
      let v = b[k.nama];
      if (v === undefined) {
        if (k.otomatis) v = null; else if (k.bawaan) v = hitung(k.bawaan); else if (k.wajib) { if (!punyaPemicu(t, 'INSERT')) throw new G(1364, 'HY000', "Field '" + k.nama + "' doesn't have a default value", 'Kolom ini wajib diisi.'); v = null; } else v = null;
      }
      h[k.nama] = k.otomatis && (v === null || Number(v) === 0) ? null : paksa(v, k, no);
    });
    pemicu(t, 'BEFORE', 'INSERT', h, null);
    t.kolom.forEach(function (k) {
      if (k.otomatis) { if (h[k.nama] === null) { h[k.nama] = t.berikut++; if (!S.idBaru) S.idBaru = h[k.nama]; } else if (h[k.nama] >= t.berikut) t.berikut = h[k.nama] + 1; } else if (h[k.nama] === null && k.wajib && !k.hitung) throw new G(1048, '23000', "Column '" + k.nama + "' cannot be null");
    });
    hitungKolom(t, h);
    periksaCek(t, h);
    periksaInduk(t, h);
    const kol = t.kolom;
    const sql = 'INSERT INTO ' + fisik(t) + ' (' + kol.map(function (k) { return id(k.nama); }).join(',') + ') VALUES (' + kol.map(function () { return '?'; }).join(',') + ')';
    const isi = kol.map(function (k) { return h[k.nama]; });
    let kembar = 1;
    try { db.run(sql, isi); } catch (x) {
      const g = galatSimpan(x, t, h);
      if (g.kode !== 1062 || !(c.ganti || c.kembar || c.abaikan)) throw g;
      if (c.abaikan) { S.peringatan.push(['Warning', g.kode, g.pesan]); return 0; }
      if (c.ganti) {
        let n = 1;
        for (;;) {
          const lama = cariBentrok(t, h);
          if (!lama) break;
          periksaAnak(t, lama.b); db.run('DELETE FROM ' + fisik(t) + ' WHERE rowid = ?', [lama.r]); n++;
        }
        db.run(sql, isi);
        kembar = n;
      } else {
        const lama = cariBentrok(t, h);
        const L = { sumber: [{ alias: t.nama, tabel: t, kolom: t.kolom.map(function (k) { return { nama: k.nama, tipe: tipeKolom(k.tipe) }; }) }], cte: {}, baru: h };
        if (c.aliasBaru) L.sumber.push({ alias: c.aliasBaru, kolom: t.kolom.map(function (k) { return { nama: k.nama, tipe: tipeKolom(k.tipe), samar: true }; }) });
        const baru = Object.assign({}, lama.b);
        c.kembar.forEach(function (s) {
          const k = kolomDari(t, s.kol.nama);
          if (!k) throw new G(1054, '42S22', "Unknown column '" + s.kol.nama + "' in 'field list'");
          const dariBaru = c.aliasBaru ? ', (SELECT ' + t.kolom.map(function (x) { return literal(h[x.nama]) + ' AS ' + id(x.nama); }).join(', ') + ') AS ' + id(c.aliasBaru) : '';
          baru[k.nama] = paksa(jalankanSql('SELECT ' + cetak(s.e, L) + ' FROM ' + fisik(t) + ' AS ' + id(t.nama) + dariBaru + ' WHERE ' + id(t.nama) + '.rowid = ' + lama.r)[0][0], k, no);
        });
        return ubahBaris(t, lama.r, lama.b, baru, no) ? 2 : 0;
      }
    }
    pemicu(t, 'AFTER', 'INSERT', h, null);
    return kembar;
  }
  function punyaPemicu(t, kejadian) { const d = S.dbs[kecil(t.db)].trigger; return Object.keys(d).some(function (n) { return d[n].tabel === t && d[n].kejadian === kejadian && d[n].saat === 'BEFORE'; }); }
  function cariBentrok(t, h) {
    for (const k of t.kunci) {
      if (k.j !== 'pk' && k.j !== 'unik') continue;
      const v = k.kolom.map(function (n) { return h[kolomDari(t, n).nama]; });
      if (v.some(function (x) { return x === null; })) continue;
      const r = semuaBaris('SELECT rowid, ' + t.kolom.map(function (x) { return id(x.nama); }).join(',') + ' FROM ' + fisik(t) + ' WHERE ' + k.kolom.map(function (n) { return id(n) + ' = ?'; }).join(' AND '), v)[0];
      if (r) { const b = {}; t.kolom.forEach(function (x, i) { b[x.nama] = r[i + 1]; }); return { r: r[0], b: b }; }
    }
    return null;
  }
  function ubahBaris(t, r, lama, baru, no) {
    pemicu(t, 'BEFORE', 'UPDATE', baru, lama);
    let beda = t.kolom.some(function (k) { return baru[k.nama] !== lama[k.nama]; });
    if (beda) t.kolom.forEach(function (k) { if (k.saatUbah && baru[k.nama] === lama[k.nama]) baru[k.nama] = paksa(hitung(k.saatUbah), k, no); });
    hitungKolom(t, baru);
    t.kolom.forEach(function (k) { if (baru[k.nama] === null && k.wajib) throw new G(1048, '23000', "Column '" + k.nama + "' cannot be null"); });
    if (beda) {
      periksaCek(t, baru); periksaInduk(t, baru); periksaAnak(t, lama, baru);
      try { db.run('UPDATE ' + fisik(t) + ' SET ' + t.kolom.map(function (k) { return id(k.nama) + ' = ?'; }).join(', ') + ' WHERE rowid = ?', t.kolom.map(function (k) { return baru[k.nama]; }).concat([r])); } catch (x) { throw galatSimpan(x, t, baru); }
    }
    pemicu(t, 'AFTER', 'UPDATE', baru, lama);
    return beda;
  }

  /** View sederhana diarahkan ke tabel aslinya; yang rumit ditolak seperti di MySQL. */
  function tabelDasar(s, apa) {
    const t = cariTabel(s);
    if (!t.q) return t;
    const q = t.q;
    if (q.k !== 'select' || q.grup || q.distinct || q.punya || q.batas || !q.dari || q.dari.k !== 'tabel' || q.isi.some(function (x) { return punyaAgregat(x.e); })) throw new G(apa === 'INSERT' ? 1471 : 1288, 'HY000', 'The target table ' + t.nama + ' of the ' + apa + ' is not ' + (apa === 'INSERT' ? 'insertable-into' : 'updatable'), 'View dari gabungan atau pengelompokan hanya bisa dibaca.');
    return Object.assign(Object.create(dalamDb(t, function () { return tabelDasar(q.dari, apa); })), { lewat: t });
  }
  const asli = function (t) { return t.lewat ? Object.getPrototypeOf(t) : t; };
  function lewatView(t, n) {                       // nama kolom di view -> nama kolom di tabel
    if (!t.lewat) return n;
    const i = kolomView(t.lewat).findIndex(function (k) { return kecil(k.nama) === kecil(n); });
    const x = t.lewat.q.isi[i];
    if (t.lewat.q.isi.length === 1 && t.lewat.q.isi[0].bintang) return n;
    if (i < 0) throw new G(1054, '42S22', "Unknown column '" + n + "' in 'field list'");
    if (!x || x.bintang || buka(x.e).k !== 'kol') throw new G(1348, 'HY000', "Column '" + n + "' is not updatable");
    return buka(x.e).nama;
  }

  /* ---------- Struktur tabel ---------- */
  function teksTipe(t) {
    const n = t.n.toLowerCase();
    if (t.n === 'ENUM' || t.n === 'SET') return n + "('" + t.p.join("','") + "')";
    const p = /^(INT|BIGINT|SMALLINT|MEDIUMINT)$/.test(t.n) || (t.n === 'TINYINT' && t.p[0] !== 1) ? [] : t.p;
    return n + (p.length ? '(' + p.join(',') + ')' : '') + (t.unsigned ? ' unsigned' : '');
  }
  function sqlTabel(t, nama) {
    const urai = t.kolom.map(function (k) {
      const n = k.tipe.n;
      const afin = /INT$|^YEAR$|^BIT$/.test(n) ? 'INT' : n === 'DECIMAL' ? 'NUMERIC' : /^(FLOAT|DOUBLE)$/.test(n) ? 'REAL' : 'TEXT';
      return id(k.nama) + ' ' + afin + (afin === 'TEXT' && !/bin/i.test(k.tipe.set || '') ? ' COLLATE NOCASE' : '');
    });
    t.kunci.forEach(function (k) {
      if (k.j === 'pk' || k.j === 'unik') urai.push('UNIQUE (' + k.kolom.map(id).join(', ') + ')');
      if (k.j === 'fk') urai.push('FOREIGN KEY (' + k.kolomAnak.map(id).join(', ') + ') REFERENCES ' + id(t.db + '.' + k.tabel.nama) + ' (' + k.kolom.map(id).join(', ') + ')' + (k.hapus ? ' ON DELETE ' + k.hapus : '') + (k.ubah ? ' ON UPDATE ' + k.ubah : ''));
    });
    return 'CREATE TABLE ' + nama + ' (' + urai.join(', ') + ')';
  }
  function tambahKunci(t, k) {
    const cek = function (d, tab) { d.forEach(function (n, i) { const x = kolomDari(tab, n); if (!x) throw new G(1072, '42000', "Key column '" + n + "' doesn't exist in table"); d[i] = x.nama; }); };
    const nomor = function (awalan, jenis) { let n = 1; while (t.kunci.some(function (x) { return x.nama === awalan + n; })) n++; return awalan + n; };
    if (k.j === 'pk') {
      if (t.kunci.some(function (x) { return x.j === 'pk'; })) throw new G(1068, '42000', 'Multiple primary key defined', 'Satu tabel hanya punya satu PRIMARY KEY. Untuk kunci gabungan, tulis PRIMARY KEY (a, b).');
      cek(k.kolom, t);
      k.kolom.forEach(function (n) { kolomDari(t, n).wajib = true; });
      t.kunci.unshift(k);
      return;
    }
    if (k.j === 'unik' || k.j === 'indeks') {
      cek(k.kolom, t);
      if (!k.nama) { let n = k.kolom[0], i = 2; while (t.kunci.some(function (x) { return x.nama === n; })) n = k.kolom[0] + '_' + i++; k.nama = n; } else if (t.kunci.some(function (x) { return x.nama && kecil(x.nama) === kecil(k.nama) && x.j !== 'fk'; })) throw new G(1061, '42000', "Duplicate key name '" + k.nama + "'");
    }
    if (k.j === 'cek') { if (!k.nama) k.nama = nomor(t.nama + '_chk_'); }
    if (k.j === 'fk') {
      cek(k.kolomAnak, t);
      if (!k.nama) k.nama = nomor(t.nama + '_ibfk_');
      const induk = kecil(k.tabel.nama) === kecil(t.nama) ? t : cariTabel({ db: k.tabel.db || t.db, nama: k.tabel.nama }, true);
      if (!induk) { if (!S.tanpaFk) throw new G(1824, 'HY000', "Failed to open the referenced table '" + k.tabel.nama + "'", 'Buat dulu tabel induknya, baru tabel yang merujuk.'); } else {
        k.tabel = { db: induk.db, nama: induk.nama };
        k.kolom.forEach(function (n, i) {
          const x = kolomDari(induk, n), y = kolomDari(t, k.kolomAnak[i]);
          if (!x) throw new G(3734, 'HY000', "Failed to add the foreign key constraint. Missing column '" + n + "' for constraint '" + k.nama + "' in the referenced table '" + induk.nama + "'");
          if (tipeKolom(x.tipe).j !== tipeKolom(y.tipe).j || (/INT$/.test(x.tipe.n) && (x.tipe.n !== y.tipe.n || !!x.tipe.unsigned !== !!y.tipe.unsigned))) throw new G(3780, 'HY000', "Referencing column '" + y.nama + "' and referenced column '" + x.nama + "' in foreign key constraint '" + k.nama + "' are incompatible.", 'Tipe kedua kolom harus sama.');
        });
        if (!induk.kunci.some(function (x) { return (x.j === 'pk' || x.j === 'unik') && k.kolom.every(function (n, i) { return x.kolom[i] && kecil(x.kolom[i]) === kecil(n); }); })) throw new G(1822, 'HY000', "Failed to add the foreign key constraint. Missing index for constraint '" + k.nama + "' in the referenced table '" + induk.nama + "'", 'Kolom yang dirujuk harus PRIMARY KEY atau UNIQUE.');
      }
      if (!t.kunci.some(function (x) { return x.kolom && x.j !== 'fk' && k.kolomAnak.every(function (n, i) { return kecil(x.kolom[i] || '') === kecil(n); }); })) t.kunci.push({ j: 'indeks', nama: k.nama, kolom: k.kolomAnak.slice(), fk: true });
    }
    t.kunci.push(k);
  }
  function pasangIndeks(t) {
    t.kunci.forEach(function (k) { if (k.j === 'indeks') db.run('CREATE INDEX IF NOT EXISTS ' + id(t.db + '.' + t.nama + '.' + k.nama) + ' ON ' + fisik(t) + ' (' + k.kolom.map(id).join(', ') + ')'); });
  }
  function periksaKolom(t) {
    const ada = {};
    t.kolom.forEach(function (k) {
      if (ada[kecil(k.nama)]) throw new G(1060, '42S21', "Duplicate column name '" + k.nama + "'");
      ada[kecil(k.nama)] = 1;
      if (!/^((TINY|SMALL|MEDIUM|BIG)?INT|DECIMAL|FLOAT|DOUBLE|BIT|(VAR)?CHAR|(TINY|MEDIUM|LONG)?(TEXT|BLOB)|(VAR)?BINARY|ENUM|SET|DATE|DATETIME|TIMESTAMP|TIME|YEAR|JSON|POINT|GEOMETRY)$/.test(k.tipe.n)) throw salahTulis(k.tipe.n, 0, 1);
      if (k.bawaan && /^(angka|teks)$/.test(k.bawaan.k)) try { paksa(hitung(k.bawaan), k, 1); } catch (x) { throw new G(1067, '42000', "Invalid default value for '" + k.nama + "'"); }
    });
    const oto = t.kolom.filter(function (k) { return k.otomatis; });
    if (oto.length > 1 || (oto.length && !t.kunci.some(function (k) { return k.kolom && k.j !== 'fk' && kecil(k.kolom[0]) === kecil(oto[0].nama); }))) throw new G(1075, '42000', 'Incorrect table definition; there can be only one auto column and it must be defined as a key', 'Kolom AUTO_INCREMENT harus menjadi PRIMARY KEY atau UNIQUE.');
    if (oto.length) oto[0].wajib = true;
  }
  /** Bangun ulang tabel di SQLite setelah strukturnya berubah; peta: kolom baru -> kolom lama. */
  function bangunUlang(lama, t, peta) {
    db.run('PRAGMA foreign_keys = OFF');
    db.run('PRAGMA legacy_alter_table = ON');
    try {
      db.run('SAVEPOINT bangun');
      try {
        const sementara = id('__baru');
        db.run(sqlTabel(t, sementara));
        const baris = semuaBaris('SELECT rowid, ' + lama.kolom.map(function (k) { return id(k.nama); }).join(', ') + ' FROM ' + fisik(lama) + ' ORDER BY rowid');
        const st = db.prepare('INSERT INTO ' + sementara + ' (rowid, ' + t.kolom.map(function (k) { return id(k.nama); }).join(', ') + ') VALUES (?' + ',?'.repeat(t.kolom.length) + ')');
        try {
          baris.forEach(function (b, no) {
            const h = {};
            t.kolom.forEach(function (k) {
              const asal = peta[k.nama] ? lama.kolom.findIndex(function (x) { return x.nama === peta[k.nama]; }) : -1;
              let v = asal >= 0 ? b[asal + 1] : k.bawaan ? hitung(k.bawaan) : k.otomatis ? no + 1 : k.wajib ? ({ int: 0, des: 0, real: 0, tgl: '0000-00-00', waktu: '0000-00-00 00:00:00' }[tipeKolom(k.tipe).j] || (tipeKolom(k.tipe).j === 'teks' ? (k.tipe.n === 'ENUM' ? k.tipe.p[0] : '') : 0)) : null;
              if (asal < 0 && /^0000/.test(v)) { h[k.nama] = v; return; }
              if (v === null && k.wajib && !k.hitung) throw new G(1138, '22004', 'Invalid use of NULL value', 'Masih ada baris yang kolomnya NULL. Isi dulu sebelum menjadikannya NOT NULL.');
              h[k.nama] = paksa(v, k, no + 1);
            });
            hitungKolom(t, h);
            periksaCek(t, h);
            if (t.fkBaru) periksaInduk(t, h);
            try { st.run([b[0]].concat(t.kolom.map(function (k) { return h[k.nama]; }))); } catch (x) { throw galatSimpan(x, t, h); }
            t.kolom.forEach(function (k) { if (k.otomatis && h[k.nama] >= t.berikut) t.berikut = h[k.nama] + 1; });
          });
        } finally { st.free(); }
        db.run('DROP TABLE ' + fisik(lama));
        db.run('ALTER TABLE ' + sementara + ' RENAME TO ' + fisik(t));
        pasangIndeks(t);
        db.run('RELEASE bangun');
      } catch (x) { db.run('ROLLBACK TO bangun'); db.run('RELEASE bangun'); throw x; }
    } finally { db.run('PRAGMA legacy_alter_table = OFF'); db.run('PRAGMA foreign_keys = ' + (S.tanpaFk ? 'OFF' : 'ON')); }
  }
  const salinTabel = function (t) { return Object.assign({}, t, { kolom: t.kolom.map(function (k) { return Object.assign({}, k); }), kunci: t.kunci.map(function (k) { return Object.assign({}, k, k.kolom ? { kolom: k.kolom.slice() } : {}, k.kolomAnak ? { kolomAnak: k.kolomAnak.slice() } : {}); }), fkBaru: false }); };
  function tandaKunci(t, k) {
    const ada = function (j, f) { return t.kunci.some(function (x) { return x.j === j && f(x.kolom || []); }); };
    if (ada('pk', function (d) { return d.indexOf(k.nama) !== -1; })) return 'PRI';
    if (ada('unik', function (d) { return d.length === 1 && d[0] === k.nama; })) return 'UNI';
    return ada('unik', function (d) { return d[0] === k.nama; }) || ada('indeks', function (d) { return d[0] === k.nama; }) ? 'MUL' : '';
  }
  function teksBawaan(k) { return k.bawaan === undefined || k.bawaan.k === 'null' ? null : k.bawaan.k === 'fn' ? (/NOW|CURRENT_TIMESTAMP/.test(k.bawaan.nama) ? 'CURRENT_TIMESTAMP' : k.bawaan.nama.toLowerCase() + '()') : tampilNilai(paksa(hitung(k.bawaan), k, 1), tipeKolom(k.tipe)); }
  function buatUlangTeks(t) {
    const b = t.kolom.map(function (k) {
      const d = teksBawaan(k);
      return '  `' + k.nama + '` ' + teksTipe(k.tipe) + (k.hitung ? ' GENERATED ALWAYS AS (' + k.hitung.teks.trim() + ') ' + (k.simpan ? 'STORED' : 'VIRTUAL') : '') + (k.wajib ? ' NOT NULL' : '') + (k.otomatis ? ' AUTO_INCREMENT' : d === null ? (k.wajib || k.hitung || /TEXT|BLOB|JSON/.test(k.tipe.n) ? '' : ' DEFAULT NULL') : ' DEFAULT ' + (d === 'CURRENT_TIMESTAMP' ? d : "'" + d + "'")) + (k.saatUbah ? ' ON UPDATE CURRENT_TIMESTAMP' : '') + (k.komentar ? " COMMENT '" + k.komentar + "'" : '');
    });
    const pilih = function (j, f) { t.kunci.filter(function (k) { return k.j === j; }).forEach(function (k) { b.push('  ' + f(k)); }); };
    const q = function (d) { return '(`' + d.join('`,`') + '`)'; };
    pilih('pk', function (k) { return 'PRIMARY KEY ' + q(k.kolom); });
    pilih('unik', function (k) { return 'UNIQUE KEY `' + k.nama + '` ' + q(k.kolom); });
    pilih('indeks', function (k) { return 'KEY `' + k.nama + '` ' + q(k.kolom); });
    pilih('fk', function (k) { return 'CONSTRAINT `' + k.nama + '` ' + teksFk(k); });
    pilih('cek', function (k) { return 'CONSTRAINT `' + k.nama + '` CHECK ((' + k.teks.trim() + '))'; });
    return 'CREATE TABLE `' + t.nama + '` (\n' + b.join(',\n') + '\n) ENGINE=InnoDB' + (t.berikut > 1 ? ' AUTO_INCREMENT=' + t.berikut : '') + ' DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci';
  }

  /* ---------- Menampilkan hasil ---------- */
  function tampilNilai(v, t) {
    if (v === null || v === undefined) return 'NULL';
    if (typeof v === 'number') {
      if (t.j === 'des') return bulat(v, t.s).toFixed(t.s);
      if (t.kasar) return String(Number(v.toPrecision(6)));
      if (t.j === 'int') return String(Math.abs(v) < 1e21 ? Math.round(v) : v);
      return String(v);
    }
    return typeof v === 'string' ? v : '0x' + Array.from(v, function (b) { return b.toString(16).padStart(2, '0'); }).join('').toUpperCase();
  }
  const lebar = function (s) { let n = 0; for (const c of s) n += /[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6f\uff00-\uff60]/.test(c) ? 2 : /[\u0300-\u036f]/.test(c) ? 0 : 1; return n; };
  function tabelTeks(kolom, baris) {
    const isi = baris.map(function (b) { return b.map(function (v, i) { return tampilNilai(v, kolom[i].tipe); }); });
    const L = kolom.map(function (k, i) { return Math.max.apply(null, [lebar(k.nama), k.boleh ? 4 : 0].concat(isi.map(function (b) { return b[i].split('\n').reduce(function (n, x) { return Math.max(n, lebar(x)); }, 0); }))); });
    const garis = '+' + L.map(function (n) { return '-'.repeat(n + 2); }).join('+') + '+';
    const satu = function (b, rata) { return '|' + b.map(function (s, i) { const sela = ' '.repeat(Math.max(0, L[i] - lebar(s))); return ' ' + (rata && angka(kolom[i].tipe) ? sela + s : s + sela) + ' '; }).join('|') + '|'; };
    return [garis, satu(kolom.map(function (k) { return k.nama; })), garis].concat(isi.map(function (b) { return satu(b, true); }), [garis]).join('\n');
  }
  function tegakTeks(kolom, baris) {
    const n = Math.max.apply(null, kolom.map(function (k) { return lebar(k.nama); }));
    return baris.map(function (b, i) { return '*'.repeat(27) + ' ' + (i + 1) + '. row ' + '*'.repeat(27) + '\n' + b.map(function (v, j) { return ' '.repeat(n - lebar(kolom[j].nama)) + kolom[j].nama + ': ' + tampilNilai(v, kolom[j].tipe); }).join('\n'); }).join('\n');
  }
  function hasilTabel(kolom, baris) {
    S.banyak = -1;
    if (!baris.length) { keluar.push({ jenis: 'kosong', teks: 'Empty set' }); return; }
    keluar.push({ jenis: 'tabel', teks: (S.tegak ? tegakTeks : tabelTeks)(kolom, baris), kaki: baris.length + (baris.length === 1 ? ' row' : ' rows') + ' in set', kolom: kolom.map(function (k) { return k.nama; }), baris: baris });
  }
  const K = function (d) { return d.split('|').map(function (n) { return { nama: n.replace(/#$/, ''), tipe: /#$/.test(n) ? INT : TEKS }; }); };
  function ok(n, tambahan) { S.banyak = n; if (tambahan && S.peringatan.length) tambahan = tambahan.replace('Warnings: 0', 'Warnings: ' + S.peringatan.length); else if (S.peringatan.length) tambahan = 'Warnings: ' + S.peringatan.length + ' (lihat dengan SHOW WARNINGS)'; keluar.push({ jenis: 'ok', teks: 'Query OK, ' + n + (n === 1 ? ' row' : ' rows') + ' affected' + (tambahan ? '\n' + tambahan : '') }); }

  /* ---------- Menjalankan perintah ---------- */
  function atomik(f) {
    const n = 's' + (++S.titik || (S.titik = 1));
    db.run('SAVEPOINT ' + n);
    try { const h = f(); db.run('RELEASE ' + n); return h; } catch (x) { try { db.run('ROLLBACK TO ' + n); db.run('RELEASE ' + n); } catch (y) { /* transaksinya sudah berakhir */ } throw x; }
  }
  function sahkan() { if (S.transaksi) { db.run('COMMIT'); S.transaksi = false; } }
  function bacaKueri(q) {
    const kolom = kolomHasil(q, null);
    const baris = jalankanSql(cetakQ(q, null));
    return { kolom: kolom, baris: baris };
  }
  function simpanKe(ke, h) {
    if (!h.baris.length) { const g = new G(1329, '02000', 'No data - zero rows fetched, selected, or processed'); g.kosong = true; throw g; }
    if (h.baris.length > 1) throw new G(1172, '42000', 'Result consisted of more than one row');
    if (ke.length !== h.kolom.length) throw new G(1222, '21000', 'The used SELECT statements have a different number of columns');
    ke.forEach(function (s, i) { isiSasaran(s, h.baris[0][i], h.kolom[i].tipe); });
  }
  function isiSasaran(s, v, t) {
    if (s.k === 'var') { S.vars[kecil(s.nama)] = { v: v, t: t }; return; }
    if (s.k === 'sys') { const n = kecil(s.nama); S.vars['@@' + n] = { v: v }; if (n === 'sql_mode') S.longgar = !/STRICT/i.test(String(v)); if (n === 'foreign_key_checks') { S.tanpaFk = !Number(v); db.run('PRAGMA foreign_keys = ' + (S.tanpaFk ? 'OFF' : 'ON')); } if (n === 'autocommit' && !Number(v) && !S.transaksi) { db.run('BEGIN'); S.transaksi = true; } return; }
    if (s.k === 'baru') {
      if (!lokal || !lokal[s.tabel]) throw new G(1193, 'HY000', "Unknown system variable '" + s.nama + "'");
      if (s.tabel === 'OLD') throw new G(1362, 'HY000', 'Updating of OLD row is not allowed in trigger');
      if (lokal.saat === 'AFTER') throw new G(1362, 'HY000', 'Updating of NEW row is not allowed in after trigger');
      const k = kolomDari(lokal.tabel, s.nama);
      if (!k) throw new G(1054, '42S22', "Unknown column '" + s.nama + "' in 'NEW'");
      lokal.NEW[k.nama] = paksa(v, k, 1);
      return;
    }
    const x = lokal && lokal.cari(s.nama);
    if (!x) { if (/^(sql_mode|autocommit|foreign_key_checks|unique_checks|time_zone|cte_max_recursion_depth|group_concat_max_len|max_execution_time|sql_safe_updates|profiling)$/i.test(s.nama)) { isiSasaran({ k: 'sys', nama: s.nama }, v); return; } throw new G(1193, 'HY000', "Unknown system variable '" + s.nama + "'"); }
    x.v = paksa(v, { nama: s.nama, tipe: x.tipe }, 1);
  }

  function laksanakan(c) {
    if (++S.langkah > 200000) throw new G(1317, '70100', 'Query execution was interrupted', 'Perulangannya terlalu banyak, jadi dihentikan.');
    const f = LAKUKAN[c.p];
    if (!f) throw new G(1064, '42000', 'Perintah ini belum didukung di sini.');
    return f(c);
  }
  function cariLokal(n) { for (let i = this.isi.length - 1; i >= 0; i--) { const v = this.isi[i][kecil(n)]; if (v && v.tipe) return v; } return null; }
  function Kembali(v) { this.v = v; }
  function Lompat(label, lanjut) { this.label = label; this.lanjut = lanjut; }
  function denganLokal(f) { const l = lokal; lokal = { isi: [{}], cari: cariLokal }; try { return f(); } finally { lokal = l; } }
  function panggilFungsi(r, nilai) {
    return dalamDb(r, function () {
      return denganLokal(function () {
        r.args.forEach(function (a, i) { lokal.isi[0][kecil(a.nama)] = { v: paksa(nilai[i], a, 1), tipe: a.tipe }; });
        try { laksanakan(r.isi); } catch (x) { if (x instanceof Kembali) return paksa(x.v, { nama: r.nama, tipe: r.hasil }, 1); throw x; }
        throw new G(1321, '2F005', 'FUNCTION ' + r.nama + ' ended without RETURN');
      });
    });
  }
  function jalankanBlok(isi) {
    const penangan = [];
    lokal.isi.push({});
    try {
      for (let i = 0; i < isi.length; i++) {
        const c = isi[i];
        if (c.p === 'penangan') { penangan.push(c); continue; }
        try { laksanakan(c); } catch (x) {
          if (!(x instanceof G)) throw x;
          const h = penangan.find(function (p) { return p.untuk.some(function (u) { return u === x.kode || u === 'S' + x.status || (u === 'NOT FOUND' && x.kosong) || (u === 'SQLEXCEPTION' && !x.kosong); }); });
          if (!h) { if (x.kosong) continue; throw x; }
          lokal.galat = x;
          laksanakan(h.isi);
          if (!h.lanjut) return;
        }
      }
    } finally { lokal.isi.pop(); }
  }
  function putaran(c, sekali) { try { sekali(); return true; } catch (x) { if (x instanceof Lompat && x.label === c.label) return x.lanjut; throw x; } }
  const benar = function (e) { const v = hitung(e); return v !== null && Number(v) !== 0 && !Number.isNaN(Number(v)); };
  const ddl = function (f) { return function (c) { sahkan(); f(c); }; };

  const LAKUKAN = {
    kueri: function (c) {
      const h = bacaKueri(c.q);
      const ke = c.q.ke;
      if (ke) { simpanKe(ke, h); if (!lokal) ok(1); return; }
      hasilTabel(h.kolom, h.baris);
    },
    sisip: function (c) {
      const t = tabelDasar(c.tabel, 'INSERT'), dasar = asli(t);
      const kolom = c.kolom && c.kolom.length ? c.kolom.map(function (n) { const k = kolomDari(dasar, lewatView(t, n)); if (!k) throw new G(1054, '42S22', "Unknown column '" + n + "' in 'field list'"); return k; }) : t.lewat ? kolomView(t.lewat).map(function (k) { return kolomDari(dasar, lewatView(t, k.nama)); }) : dasar.kolom;
      S.idBaru = 0;
      let n = 0, sumber;
      const banyak = atomik(function () {
        if (c.q) {
          sumber = bacaKueri(c.q);
          if (sumber.kolom.length !== kolom.length) throw new G(1136, '21S01', "Column count doesn't match value count at row 1");
          sumber = sumber.baris;
        } else sumber = c.baris;
        sumber.forEach(function (b, i) {
          if (!c.q && b.length !== kolom.length && !(b.length === 0 && (!c.kolom || !c.kolom.length))) throw new G(1136, '21S01', "Column count doesn't match value count at row " + (i + 1));
          const h = {};
          b.forEach(function (e, j) {
            if (c.q) { h[kolom[j].nama] = e; return; }
            if (e.k === 'bawaan') return;
            if (kolom[j].hitung) throw new G(3105, 'HY000', "The value specified for generated column '" + kolom[j].nama + "' in table '" + dasar.nama + "' is not allowed.");
            h[kolom[j].nama] = hitung(e);
          });
          if (!c.abaikan) { n += sisipBaris(dasar, h, i + 1, c); return; }
          // INSERT IGNORE: baris yang bermasalah dilewati, sebabnya dicatat sebagai peringatan.
          const l = S.longgar;
          S.longgar = true;
          try { n += sisipBaris(dasar, h, i + 1, c); } catch (x) { if (!(x instanceof G)) throw x; S.peringatan.push(['Warning', x.kode, x.pesan]); } finally { S.longgar = l; }
        });
        return n;
      });
      if (S.idBaru) S.idTerakhir = S.idBaru;
      const m = sumber.length;
      ok(banyak, m > 1 || c.q ? 'Records: ' + m + '  Duplicates: ' + (c.kembar || c.ganti ? banyak - m : m - banyak) + '  Warnings: 0' : '');
    },
    ubah: function (c) {
      const L = lingkup({ dari: c.dari }, null);
      const tujuan = c.isi.map(function (s) {
        const r = cariKolom(s.kol, L);
        if (!r.sumber || !r.sumber.tabel) throw new G(1288, 'HY000', 'The target table of the UPDATE is not updatable');
        const t = tabelDasar({ db: r.sumber.tabel.db, nama: r.sumber.tabel.nama }, 'UPDATE');
        return { alias: r.sumber.alias, t: t, k: kolomDari(asli(t), lewatView(t, s.kol.nama)), e: s.e };
      });
      let cocok = 0, ganti = 0;
      atomik(function () {
        const alias = tujuan.map(function (x) { return x.alias; }).filter(function (x, i, d) { return d.indexOf(x) === i; });
        const dipakai = {};
        alias.forEach(function (a) {
          const milik = tujuan.filter(function (x) { return x.alias === a; });
          const t = milik[0].t, dasar = asli(t);
          // Penetapan yang memakai kolom yang sudah diubah sebelumnya melihat nilai barunya, seperti di MySQL.
          const sudah = {};
          const e = milik.map(function (x) { const y = gantiKolom(x.e, sudah, a); sudah[kecil(x.k.nama)] = { k: 'kurung', a: y }; return y; });
          barisSasaran(c, L, a, t, e).forEach(function (b, no) {
            const r = b[0];
            if (dipakai[a + r]) return;
            dipakai[a + r] = 1;
            const lama = {}, m = dasar.kolom.length;
            dasar.kolom.forEach(function (k, i) { lama[k.nama] = b[i + 1]; });
            const baru = Object.assign({}, lama);
            milik.forEach(function (x, i) { baru[x.k.nama] = x.e.k === 'bawaan' ? (x.k.bawaan ? hitung(x.k.bawaan) : null) : paksa(b[m + 1 + i], x.k, no + 1); });
            cocok++;
            if (ubahBaris(dasar, r, lama, baru, no + 1)) ganti++;
          });
        });
      });
      ok(ganti, 'Rows matched: ' + cocok + '  Changed: ' + ganti + '  Warnings: 0');
    },
    hapus: function (c) {
      const L = lingkup({ dari: c.dari }, null);
      const alias = c.sasaran || [L.sumber[0].alias];
      let n = 0;
      atomik(function () {
        alias.forEach(function (a) {
          const s = L.sumber.find(function (x) { return kecil(x.alias) === kecil(a); });
          if (!s) throw new G(1109, '42S02', "Unknown table '" + a + "' in MULTI DELETE");
          const t = tabelDasar({ db: s.tabel.db, nama: s.tabel.nama }, 'DELETE'), dasar = asli(t);
          const ada = {};
          barisSasaran(c, L, s.alias, t, []).forEach(function (b) {
            if (ada[b[0]]) return;
            ada[b[0]] = 1;
            const lama = {};
            dasar.kolom.forEach(function (k, i) { lama[k.nama] = b[i + 1]; });
            pemicu(dasar, 'BEFORE', 'DELETE', null, lama);
            periksaAnak(dasar, lama);
            try { db.run('DELETE FROM ' + fisik(dasar) + ' WHERE rowid = ?', [b[0]]); } catch (x) { throw galatSimpan(x, dasar, lama); }
            pemicu(dasar, 'AFTER', 'DELETE', null, lama);
            n++;
          });
        });
      });
      ok(n);
    },
    buatDb: function (c) { sahkan(); if (S.dbs[kecil(c.nama)] || (contoh && contoh[kecil(c.nama)] && !c.ada)) { if (!c.ada) throw new G(1007, 'HY000', "Can't create database '" + c.nama + "'; database exists"); } else S.dbs[kecil(c.nama)] = { nama: c.nama, tabel: {}, view: {}, trigger: {}, rutin: {} }; ok(1); },
    pakai: function (c) { S.db = dbKini(c.db).nama; keluar.push({ jenis: 'ok', teks: 'Database changed' }); },
    buatTabel: ddl(function (c) {
      const d = dbKini(c.tabel.db), n = kecil(c.tabel.nama);
      if (d.tabel[n] || d.view[n]) { if (c.ada) { ok(0); return; } throw new G(1050, '42S01', "Table '" + c.tabel.nama + "' already exists"); }
      const t = { nama: c.tabel.nama, db: d.nama, kolom: c.kolom, kunci: [], berikut: c.mulai || 1 };
      if (c.seperti) { const s = salinTabel(cariTabel(c.seperti)); t.kolom = s.kolom; t.kunci = s.kunci.filter(function (k) { return k.j !== 'fk'; }); }
      let isi = null;
      if (c.q) { isi = bacaKueri(c.q); isi.kolom.forEach(function (k) { if (!kolomDari(t, k.nama)) t.kolom.push({ nama: k.nama, tipe: { int: { n: 'INT', p: [] }, des: { n: 'DECIMAL', p: [30, k.tipe.s] }, real: { n: 'DOUBLE', p: [] }, tgl: { n: 'DATE', p: [] }, waktu: { n: 'DATETIME', p: [] } }[k.tipe.j] || { n: 'VARCHAR', p: [255] } }); }); }
      periksaNamaKolom(t);
      c.kunci.forEach(function (k) { tambahKunci(t, k); });
      periksaKolom(t);
      d.tabel[n] = t;
      try { db.run(sqlTabel(t, fisik(t))); pasangIndeks(t); } catch (x) { delete d.tabel[n]; throw terjemahkan(x); }
      if (isi) { atomik(function () { isi.baris.forEach(function (b, i) { const h = {}; isi.kolom.forEach(function (k, j) { h[k.nama] = b[j]; }); sisipBaris(t, h, i + 1, {}); }); }); ok(isi.baris.length, 'Records: ' + isi.baris.length + '  Duplicates: 0  Warnings: 0'); } else ok(0);
    }),
    buatView: ddl(function (c) {
      const d = dbKini(c.nama.db), n = kecil(c.nama.nama);
      if (d.tabel[n] || (d.view[n] && !c.ganti)) throw new G(1050, '42S01', "Table '" + c.nama.nama + "' already exists", 'Pakai CREATE OR REPLACE VIEW untuk menggantinya.');
      cetakQ(c.q, null);                           // galat di isinya muncul saat dibuat, seperti di MySQL
      const v = { nama: c.nama.nama, db: d.nama, q: c.q, kolom: c.kolom, teks: c.teks };
      const ada = {};
      kolomView(v).forEach(function (k) { if (ada[kecil(k.nama)]) throw new G(1060, '42S21', "Duplicate column name '" + k.nama + "'"); ada[kecil(k.nama)] = 1; });
      d.view[n] = v;
      ok(0);
    }),
    buatTrigger: ddl(function (c) {
      const t = cariTabel(c.tabel), d = S.dbs[kecil(t.db)];
      if (t.q) throw new G(1347, 'HY000', "'" + t.db + '.' + t.nama + "' is not BASE TABLE");
      if (d.trigger[kecil(c.nama)]) throw new G(1359, 'HY000', 'Trigger already exists');
      d.trigger[kecil(c.nama)] = Object.assign({}, c, { tabel: t });
      ok(0);
    }),
    buatRutin: ddl(function (c) { const d = dbKini(); if (d.rutin[kecil(c.nama)]) throw new G(1304, '42000', c.jenis + ' ' + c.nama + ' already exists'); d.rutin[kecil(c.nama)] = Object.assign({}, c, { db: d.nama }); ok(0); }),
    buatAkun: function (c) { c.akun.forEach(function (a) { const n = a.nama + '@' + a.host; if (S.akun[n]) { if (c.ada) return; throw new G(1396, 'HY000', "Operation CREATE USER failed for '" + a.nama + "'@'" + a.host + "'"); } S.akun[n] = { a: a, hak: {} }; }); ok(0); },
    hak: function (c) {
      c.akun.forEach(function (a) {
        const x = S.akun[a.nama + '@' + a.host];
        if (!x) throw c.beri ? new G(1410, '42000', 'You are not allowed to create a user with GRANT', 'Buat dulu akunnya dengan CREATE USER.') : new G(1141, '42000', "There is no such grant defined for user '" + a.nama + "' on host '" + a.host + "'");
        const p = c.pada || '*.*';
        const kini = x.hak[p] || [];
        if (c.beri) { x.hak[p] = c.hak.indexOf('ALL PRIVILEGES') !== -1 ? ['ALL PRIVILEGES'] : kini.concat(c.hak.filter(function (h) { return kini.indexOf(h) === -1; })); if (c.opsi) x.opsi = p; } else if (!kini.length && c.pada) throw new G(1147, '42000', "There is no such grant defined for user '" + a.nama + "' on host '" + a.host + "'"); else if (c.hak[0] === 'ALL PRIVILEGES') { if (c.pada) delete x.hak[p]; else x.hak = {}; } else { x.hak[p] = kini.filter(function (h) { return c.hak.indexOf(h) === -1; }); if (!x.hak[p].length) delete x.hak[p]; }
      });
      ok(0);
    },
    buang: ddl(function (c) {
      const kurang = [];
      c.isi.forEach(function (x) {
        if (c.jenis === 'USER') { const n = x.nama + '@' + x.host; if (S.akun[n]) delete S.akun[n]; else if (!c.ada) throw new G(1396, 'HY000', "Operation DROP USER failed for '" + x.nama + "'@'" + x.host + "'"); return; }
        if (c.jenis === 'DATABASE') {
          const d = S.dbs[kecil(x.nama)];
          if (!d) { if (!c.ada) throw new G(1008, 'HY000', "Can't drop database '" + x.nama + "'; database doesn't exist"); return; }
          db.run('PRAGMA foreign_keys = OFF');
          Object.keys(d.tabel).forEach(function (n) { db.run('DROP TABLE ' + fisik(d.tabel[n])); });
          db.run('PRAGMA foreign_keys = ON');
          delete S.dbs[kecil(x.nama)];
          if (S.db && kecil(S.db) === kecil(x.nama)) S.db = null;
          return;
        }
        const d = dbKini(x.db);
        const laci = { TABLE: d.tabel, VIEW: d.view, TRIGGER: d.trigger, PROCEDURE: d.rutin, FUNCTION: d.rutin }[c.jenis];
        const t = laci[kecil(x.nama)];
        if (!t) { if (c.ada) return; if (c.jenis === 'TRIGGER') throw new G(1360, 'HY000', 'Trigger does not exist'); if (/PROC|FUNC/.test(c.jenis)) throw new G(1305, '42000', c.jenis + ' ' + d.nama + '.' + x.nama + ' does not exist'); kurang.push(d.nama + '.' + x.nama); return; }
        if (c.jenis === 'TABLE') {
          const anak = anakDari(t).find(function (a) { return a.t !== t && !c.isi.some(function (y) { return kecil(y.nama) === kecil(a.t.nama); }); });
          if (anak && !S.tanpaFk) throw new G(3730, 'HY000', "Cannot drop table '" + t.nama + "' referenced by a foreign key constraint '" + anak.k.nama + "' on table '" + anak.t.nama + "'.", 'Hapus dulu tabel yang merujuk ke tabel ini.');
          db.run('PRAGMA foreign_keys = OFF');
          db.run('DROP TABLE ' + fisik(t));
          db.run('PRAGMA foreign_keys = ' + (S.tanpaFk ? 'OFF' : 'ON'));
          Object.keys(d.trigger).forEach(function (n) { if (d.trigger[n].tabel === t) delete d.trigger[n]; });
        }
        delete laci[kecil(x.nama)];
      });
      if (kurang.length) throw new G(1051, '42S02', "Unknown table '" + kurang.join(',') + "'");
      ok(0);
    }),
    alter: ddl(function (c) {
      const lama = cariTabel(c.tabel);
      if (lama.q) throw new G(1347, 'HY000', "'" + lama.db + '.' + lama.nama + "' is not BASE TABLE");
      const t = salinTabel(lama), d = S.dbs[kecil(lama.db)], peta = {};
      lama.kolom.forEach(function (k) { peta[k.nama] = k.nama; });
      const wajibAda = function (n) { const k = kolomDari(t, n); if (!k) throw new G(1054, '42S22', "Unknown column '" + n + "' in '" + t.nama + "'"); return k; };
      const letakkan = function (k, l) { if (!l) return; t.kolom.splice(t.kolom.indexOf(k), 1); if (l.awal) t.kolom.unshift(k); else t.kolom.splice(t.kolom.indexOf(wajibAda(l.setelah)) + 1, 0, k); };
      c.aksi.forEach(function (a) {
        if (a.a === 'tambah') { let l = a.letak; a.banyak.forEach(function (x) { if (kolomDari(t, x.kolom.nama)) throw new G(1060, '42S21', "Duplicate column name '" + x.kolom.nama + "'"); t.kolom.push(x.kolom); x.kunci.forEach(function (k) { tambahKunci(t, k); }); letakkan(x.kolom, l); }); } else if (a.a === 'ganti') {
          const k = wajibAda(a.lama), baru = a.x.kolom, i = t.kolom.indexOf(k);
          if (kecil(baru.nama) !== kecil(k.nama) && kolomDari(t, baru.nama)) throw new G(1060, '42S21', "Duplicate column name '" + baru.nama + "'");
          t.kolom[i] = baru;
          peta[baru.nama] = peta[k.nama];
          if (baru.nama !== k.nama) { delete peta[k.nama]; gantiNama(t, k.nama, baru.nama); }
          if (t.kunci.some(function (x) { return x.j === 'pk' && x.kolom.indexOf(baru.nama) !== -1; })) baru.wajib = true;
          a.x.kunci.forEach(function (x) { tambahKunci(t, x); });
          letakkan(baru, a.letak);
        } else if (a.a === 'namaiKolom') { const k = wajibAda(a.lama), n = k.nama; peta[a.baru] = peta[n]; if (a.baru !== n) delete peta[n]; k.nama = a.baru; gantiNama(t, n, a.baru); } else if (a.a === 'buangKolom') {
          const k = t.kolom.find(function (x) { return kecil(x.nama) === kecil(a.nama); });
          if (!k) throw new G(1091, '42000', "Can't DROP '" + a.nama + "'; check that column/key exists");
          const fk = t.kunci.find(function (x) { return x.j === 'fk' && x.kolomAnak.indexOf(k.nama) !== -1; });
          if (fk) throw new G(1828, 'HY000', "Cannot drop column '" + k.nama + "': needed in a foreign key constraint '" + fk.nama + "'");
          if (t.kolom.length === 1) throw new G(1090, '42000', "You can't delete all columns with ALTER TABLE; use DROP TABLE instead");
          t.kolom.splice(t.kolom.indexOf(k), 1);
          delete peta[k.nama];
          t.kunci = t.kunci.filter(function (x) { if (x.kolom && x.j !== 'fk') { x.kolom = x.kolom.filter(function (n) { return n !== k.nama; }); return x.kolom.length; } return true; });
        } else if (a.a === 'kunci') { if (a.k.j === 'fk') t.fkBaru = true; tambahKunci(t, a.k); } else if (a.a === 'buangPk') { if (!t.kunci.some(function (x) { return x.j === 'pk'; })) throw new G(1091, '42000', "Can't DROP 'PRIMARY'; check that column/key exists"); t.kunci = t.kunci.filter(function (x) { return x.j !== 'pk'; }); } else if (/^buang(Fk|Indeks|Batasan)$/.test(a.a)) {
          const i = t.kunci.findIndex(function (x) { return x.nama && kecil(x.nama) === kecil(a.nama) && (a.a === 'buangFk' ? x.j === 'fk' : a.a === 'buangIndeks' ? x.j === 'indeks' || x.j === 'unik' : true); });
          if (i < 0) throw new G(1091, '42000', "Can't DROP '" + a.nama + "'; check that column/key exists");
          if (a.a === 'buangIndeks') { const pakaiFk = t.kunci.find(function (x) { return x.j === 'fk' && x.kolomAnak.every(function (n, j) { return t.kunci[i].kolom[j] === n; }) && !t.kunci.some(function (y, j) { return j !== i && y.kolom && y.j !== 'fk' && x.kolomAnak.every(function (n, m) { return y.kolom[m] === n; }); }); }); if (pakaiFk) throw new G(1553, 'HY000', "Cannot drop index '" + a.nama + "': needed in a foreign key constraint", 'Hapus dulu FOREIGN KEY-nya.'); }
          t.kunci.splice(i, 1);
        } else if (a.a === 'namaiIndeks') { const k = t.kunci.find(function (x) { return x.nama && kecil(x.nama) === kecil(a.lama); }); if (!k) throw new G(1176, '42000', "Key '" + a.lama + "' doesn't exist in table '" + t.nama + "'"); k.nama = a.baru; } else if (a.a === 'bawaan') { const k = wajibAda(a.nama); if (a.e) k.bawaan = a.e; else delete k.bawaan; } else if (a.a === 'mulai') t.berikut = Math.max(t.berikut, a.n);
        else if (a.a === 'namai') { if (d.tabel[kecil(a.nama)] && kecil(a.nama) !== kecil(t.nama) || d.view[kecil(a.nama)]) throw new G(1050, '42S01', "Table '" + a.nama + "' already exists"); t.nama = a.nama; }
      });
      periksaKolom(t);
      const isi = semuaBaris('SELECT COUNT(*) FROM ' + fisik(lama))[0][0];
      bangunUlang(lama, t, peta);
      // Tabel lain yang merujuk ke sini ikut memakai nama barunya.
      const anak = anakDari(lama).filter(function (a) { return a.t !== lama; });
      const namaLama = lama.nama, kolomLama = lama.kolom;
      delete d.tabel[kecil(lama.nama)];
      Object.keys(lama).forEach(function (k) { delete lama[k]; });
      Object.assign(lama, t);
      d.tabel[kecil(t.nama)] = lama;
      if (namaLama !== t.nama || kolomLama.some(function (k) { return peta[k.nama] !== k.nama; })) anak.forEach(function (a) { const sblm = salinTabel(a.t); a.k.tabel = { db: t.db, nama: t.nama }; a.k.kolom = a.k.kolom.map(function (n) { return Object.keys(peta).find(function (b) { return peta[b] === n; }) || n; }); const p = {}; a.t.kolom.forEach(function (k) { p[k.nama] = k.nama; }); bangunUlang(sblm, a.t, p); });
      const salin = c.aksi.some(function (a) { return a.a === 'ganti'; });
      ok(salin ? isi : 0, 'Records: ' + (salin ? isi : 0) + '  Duplicates: 0  Warnings: 0');
    }),
    kosongkan: ddl(function (c) {
      const t = cariTabel(c.tabel);
      const a = anakDari(t).find(function (x) { return x.t !== t; });
      if (a && !S.tanpaFk) throw new G(1701, '42000', 'Cannot truncate a table referenced in a foreign key constraint (`' + a.t.db + '`.`' + a.t.nama + '`, CONSTRAINT `' + a.k.nama + '`)');
      db.run('DELETE FROM ' + fisik(t));
      t.berikut = 1;
      ok(0);
    }),
    desc: function (c) {
      const t = cariTabel(c.tabel);
      if (t.q) { hasilTabel(K('Field|Type|Null|Key|Default|Extra'), kolomView(t).map(function (k) { return [k.nama, { int: 'int', des: 'decimal(10,' + k.tipe.s + ')', tgl: 'date', waktu: 'datetime', real: 'double' }[k.tipe.j] || 'varchar(255)', 'YES', '', null, '']; })); return; }
      hasilTabel(K('Field|Type|Null|Key|Default|Extra'), t.kolom.map(function (k) {
        return [k.nama, teksTipe(k.tipe), k.wajib ? 'NO' : 'YES', tandaKunci(t, k), teksBawaan(k), k.otomatis ? 'auto_increment' : k.hitung ? (k.simpan ? 'STORED' : 'VIRTUAL') + ' GENERATED' : [k.bawaan && k.bawaan.k === 'fn' ? 'DEFAULT_GENERATED' : '', k.saatUbah ? 'on update CURRENT_TIMESTAMP' : ''].filter(Boolean).join(' ')];
      }));
    },
    tampil: function (c) {
      const saring = function (d) { if (!c.pola) return d; const r = new RegExp('^' + c.pola.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$', 'i'); return d.filter(function (n) { return r.test(n[0]); }); };
      if (c.apa === 'db') hasilTabel(K('Database'), saring(Object.keys(S.dbs).map(function (n) { return S.dbs[n].nama; }).concat(Object.keys(contoh || {}).filter(function (n) { return !S.dbs[n]; }), ['information_schema', 'mysql', 'performance_schema', 'sys']).sort().map(function (n) { return [n]; })));
      else if (c.apa === 'tabel') { const d = dbKini(c.db); hasilTabel(K('Tables_in_' + d.nama + (c.pola ? ' (' + c.pola + ')' : '')), saring(Object.keys(d.tabel).map(function (n) { return [d.tabel[n].nama]; }).concat(Object.keys(d.view).map(function (n) { return [d.view[n].nama]; })).sort())); } else if (c.apa === 'indeks') {
        const t = cariTabel(c.tabel), h = [];
        t.kunci.forEach(function (k) { if (/pk|unik|indeks/.test(k.j)) k.kolom.forEach(function (n, i) { h.push([t.nama, k.j === 'indeks' ? 1 : 0, k.j === 'pk' ? 'PRIMARY' : k.nama, i + 1, n, kolomDari(t, n).wajib ? '' : 'YES', 'BTREE']); }); });
        hasilTabel(K('Table|Non_unique#|Key_name|Seq_in_index#|Column_name|Null|Index_type'), h);
      } else if (c.apa === 'trigger') { const d = dbKini(); hasilTabel(K('Trigger|Event|Table|Timing'), Object.keys(d.trigger).map(function (n) { const g = d.trigger[n]; return [g.nama, g.kejadian, g.tabel.nama, g.saat]; })); } else if (c.apa === 'peringatan') hasilTabel(K('Level|Code#|Message'), S.peringatanLalu);
      else if (c.apa === 'hak') {
        const a = c.akun || { nama: 'root', host: 'localhost' }, x = S.akun[a.nama + '@' + a.host];
        const siapa = '`' + a.nama + '`@`' + a.host + '`';
        if (!x) { if (a.nama === 'root') { hasilTabel(K('Grants for root@localhost'), [['GRANT ALL PRIVILEGES ON *.* TO `root`@`localhost` WITH GRANT OPTION']]); return; } throw new G(1141, '42000', "There is no such grant defined for user '" + a.nama + "' on host '" + a.host + "'"); }
        hasilTabel(K('Grants for ' + a.nama + '@' + a.host), (x.hak['*.*'] ? [] : [['GRANT USAGE ON *.* TO ' + siapa]]).concat(Object.keys(x.hak).map(function (p) { return ['GRANT ' + x.hak[p].join(', ') + ' ON ' + p + ' TO ' + siapa + (x.opsi === p ? ' WITH GRANT OPTION' : '')]; })));
      } else {
        const d = dbKini(c.tabel.db);
        if (c.jenis === 'DATABASE') { const x = dbKini(c.tabel.nama); hasilTabel(K('Database|Create Database'), [[x.nama, 'CREATE DATABASE `' + x.nama + '` /*!40100 DEFAULT CHARACTER SET utf8mb4 */']]); return; }
        if (c.jenis === 'TRIGGER') { const g = d.trigger[kecil(c.tabel.nama)]; if (!g) throw new G(1360, 'HY000', 'Trigger does not exist'); hasilTabel(K('Trigger|SQL Original Statement'), [[g.nama, 'CREATE TRIGGER ' + g.nama + ' ' + g.saat + ' ' + g.kejadian + ' ON ' + g.tabel.nama + ' FOR EACH ROW ' + g.teks]]); return; }
        if (/PROC|FUNC/.test(c.jenis)) throw server();
        const t = cariTabel(c.tabel);
        hasilTabel(K(t.q ? 'View|Create View' : 'Table|Create Table'), [[t.nama, t.q ? 'CREATE VIEW `' + t.nama + '` AS ' + t.teks : buatUlangTeks(t)]]);
      }
    },
    server: function () { throw server(); },
    abaikan: function () { ok(0); },
    rawat: function (c) { const h = [];
      c.tabel.forEach(function (x) { const t = cariTabel(x); (c.histogram || [null]).slice().sort().forEach(function (k) { h.push([t.db + '.' + t.nama, k ? 'histogram' : c.apa, 'status', k ? "Histogram statistics created for column '" + k + "'." : 'OK']); }); });
      hasilTabel(K('Table|Op|Msg_type|Msg_text'), h); },
    jelaskan: function (c) {
      const x = new Baca(c.q).perintah();
      const s = x.p === 'kueri' ? cetakQ(x.q, null) : x.dari ? 'SELECT 1 FROM ' + cetakSumber(x.dari, lingkup({ dari: x.dari }, null)) + (x.di ? ' WHERE ' + cetak(x.di, lingkup({ dari: x.dari }, null)) : '') : null;
      if (!s) throw server();
      keluar.push({ jenis: 'ket', teks: 'Rencana dari SQLite, mesin di balik halaman ini. Bentuk EXPLAIN di MySQL berbeda,\ntetapi bacanya sama: SCAN = membaca semua baris, SEARCH ... USING INDEX = memakai indeks.\n' + semuaBaris('EXPLAIN QUERY PLAN ' + s).map(function (b) { return '  ' + b[3].replace(/sqlite_autoindex_\S+/g, 'kunci').replace(/`?\w+\.(\w+)`?/g, '$1'); }).join('\n') });
    },
    mulai: function () { sahkan(); db.run('BEGIN'); S.transaksi = true; ok(0); },
    sahkan: function () { sahkan(); ok(0); },
    batal: function () { if (S.transaksi) { db.run('ROLLBACK'); S.transaksi = false; } ok(0); },
    titik: function (c) { if (S.transaksi) db.run('SAVEPOINT ' + id('t_' + c.nama)); ok(0); },
    batalKe: function (c) { try { db.run('ROLLBACK TO ' + id('t_' + c.nama)); } catch (x) { throw new G(1305, '42000', 'SAVEPOINT ' + c.nama + ' does not exist'); } ok(0); },
    lepasTitik: function (c) { try { db.run('RELEASE ' + id('t_' + c.nama)); } catch (x) { throw new G(1305, '42000', 'SAVEPOINT ' + c.nama + ' does not exist'); } ok(0); },
    setel: function (c) { c.isi.forEach(function (x) { if ((x.s.k === 'sys' || !lokal) && x.e.k === 'kol') { isiSasaran(x.s, x.e.nama); return; } isiSasaran(x.s, hitung(x.e), tipe(x.e, null)); }); if (!lokal) ok(0); },
    siapkan: function (c) { S.siap[kecil(c.nama)] = String(hitung(c.e)); keluar.push({ jenis: 'ok', teks: 'Query OK, 0 rows affected\nStatement prepared' }); },
    laksanakan: function (c) {
      const s = S.siap[kecil(c.nama)];
      if (s === undefined) throw new G(1243, 'HY000', 'Unknown prepared statement handler (' + c.nama + ') given to EXECUTE');
      const v = c.pakai.map(function (e) { return hitung(e); });
      const b = new Baca(s);
      let n = 0;
      // Tanda ? diganti nilai jadi, bukan teks, sehingga isinya tidak pernah dibaca sebagai perintah.
      const dasar = b.eDasar;
      b.eDasar = function () { if (this.ambil('?')) return { k: 'nilai', v: n < v.length ? v[n++] : null }; return dasar.call(this); };
      const x = b.perintah();
      if (n !== v.length) throw new G(1210, 'HY000', 'Incorrect arguments to EXECUTE');
      laksanakan(x);
    },
    panggil: function (c) {
      const r = dbKini().rutin[kecil(c.nama)];
      if (!r || r.jenis !== 'PROCEDURE') throw new G(1305, '42000', 'PROCEDURE ' + S.db + '.' + c.nama + ' does not exist');
      if (r.args.length !== c.args.length) throw new G(1318, '42000', 'Incorrect number of arguments for PROCEDURE ' + S.db + '.' + r.nama + '; expected ' + r.args.length + ', got ' + c.args.length);
      const nilai = c.args.map(function (e, i) { return r.args[i].arah === 'OUT' ? null : hitung(e); });
      const luar = lokal;
      let hasil;
      denganLokal(function () {
        r.args.forEach(function (a, i) { lokal.isi[0][kecil(a.nama)] = { v: paksa(nilai[i], a, 1), tipe: a.tipe }; });
        const panjang = keluar.length;
        laksanakan(r.isi);
        keluar = keluar.slice(0, panjang).concat(keluar.slice(panjang).filter(function (x) { return x.jenis !== 'ok'; }));
        hasil = lokal.isi[0];
      });
      r.args.forEach(function (a, i) { if (a.arah === 'IN') return; const e = c.args[i]; const l = lokal; lokal = luar; try { isiSasaran(e.k === 'var' ? e : { k: 'lokal', nama: e.nama }, hasil[kecil(a.nama)].v, tipeKolom(a.tipe)); } finally { lokal = l; } });
      if (!lokal) ok(Math.max(0, S.banyak));
    },
    /* Isi trigger, prosedur, dan fungsi */
    blok: function (c) { putaran(c, function () { jalankanBlok(c.isi); }); },
    nyatakan: function (c) { const v = hitung(c.e); c.nama.forEach(function (n) { lokal.isi[lokal.isi.length - 1][kecil(n)] = { v: paksa(v, { nama: n, tipe: c.tipe }, 1), tipe: c.tipe }; }); },
    jika: function (c) { const x = c.cabang.find(function (b) { return benar(b[0]); }); jalankanBlok(x ? x[1] : c.lain); },
    selama: function (c) { while (benar(c.e)) if (!putaran(c, function () { jalankanBlok(c.isi); })) break; },
    ulangi: function (c) { do { if (!putaran(c, function () { jalankanBlok(c.isi); })) break; } while (!benar(c.e)); },
    keluar: function (c) { throw new Lompat(c.label, false); },
    lanjut: function (c) { throw new Lompat(c.label, true); },
    kembali: function (c) { throw new Kembali(hitung(c.e)); },
    kursor: function (c) { lokal.isi[lokal.isi.length - 1]['kursor ' + kecil(c.nama)] = { q: c.q }; },
    buka: function (c) { const k = kursor(c.nama); k.h = bacaKueri(k.q); k.i = 0; },
    tutup: function (c) { const k = kursor(c.nama); if (!k.h) throw new G(1326, '24000', 'Cursor is not open'); k.h = null; },
    petik: function (c) { const k = kursor(c.nama); if (!k.h) throw new G(1326, '24000', 'Cursor is not open'); simpanKe(c.ke, { kolom: k.h.kolom, baris: k.h.baris.slice(k.i, ++k.i) }); },
    tolak: function (c) { if (c.ulang && !c.isi.MESSAGE_TEXT && lokal.galat) throw lokal.galat; throw new G(c.isi.MYSQL_ERRNO ? Number(hitung(c.isi.MYSQL_ERRNO)) : 1644, c.status, c.isi.MESSAGE_TEXT ? String(hitung(c.isi.MESSAGE_TEXT)) : 'Unhandled user-defined exception condition'); }
  };
  function kursor(n) { for (let i = lokal.isi.length - 1; i >= 0; i--) { const k = lokal.isi[i]['kursor ' + kecil(n)]; if (k) return k; } throw new G(1324, '42000', 'Undefined CURSOR: ' + n); }
  function periksaNamaKolom(t) { const ada = {}; t.kolom.forEach(function (k) { if (ada[kecil(k.nama)]) throw new G(1060, '42S21', "Duplicate column name '" + k.nama + "'"); ada[kecil(k.nama)] = 1; }); }
  function gantiNama(t, a, b) { t.kunci.forEach(function (k) { ['kolom', 'kolomAnak'].forEach(function (x) { if (k[x] && !(k.j === 'fk' && x === 'kolom')) k[x] = k[x].map(function (n) { return kecil(n) === kecil(a) ? b : n; }); }); }); }
  function gantiKolom(e, peta, alias) {
    if (!e || typeof e !== 'object') return e;
    if (Array.isArray(e)) return e.map(function (x) { return gantiKolom(x, peta, alias); });
    if (e.k === 'kol') return (!e.tabel || kecil(e.tabel) === kecil(alias)) && peta[kecil(e.nama)] ? peta[kecil(e.nama)] : e;
    const h = {};
    Object.keys(e).forEach(function (k) { h[k] = e[k] && typeof e[k] === 'object' && k !== 'q' ? gantiKolom(e[k], peta, alias) : e[k]; });
    return h;
  }
  /** Baris yang akan diubah atau dihapus: [rowid, ...isi lama, ...nilai baru]. */
  function barisSasaran(c, L, alias, t, e) {
    const dasar = asli(t);
    const di = Object.assign({}, L, { klausa: 'di' });
    let dari = cetakSumber(c.dari, L), kol, r;
    if (t.lewat) {
      // View sederhana: kunci barisnya dicari lagi di tabel aslinya.
      const w = t.lewat.q, Lw = lingkup(w, null), n = w.dari.alias || w.dari.nama;
      const kv = kolomView(t.lewat);
      dari = '(SELECT ' + id(n) + '.rowid AS __r, ' + dasar.kolom.map(function (k, i) { return id(n) + '.' + id(k.nama) + ' AS __a' + i; }).concat(kv.map(function (k) { return id(n) + '.' + id(lewatView(t, k.nama)) + ' AS ' + id(k.nama); })).join(', ') + ' FROM ' + cetakSumber(w.dari, Lw) + (w.di ? ' WHERE ' + cetak(w.di, Lw) : '') + ') AS ' + id(alias);
      r = id(alias) + '.__r';
      kol = dasar.kolom.map(function (_, i) { return id(alias) + '.__a' + i; });
    } else { r = id(alias) + '.rowid'; kol = dasar.kolom.map(function (k) { return id(alias) + '.' + id(k.nama); }); }
    return jalankanSql('SELECT ' + [r].concat(kol, e.map(function (x) { return x.k === 'bawaan' ? 'NULL' : cetak(x, Object.assign({}, L, { tulis: true })); })).join(', ') + ' FROM ' + dari + (c.di ? ' WHERE ' + cetak(c.di, di) : '') +
      (c.urut ? ' ORDER BY ' + c.urut.map(function (u) { return cetak(u.e, L) + (u.turun ? ' DESC' : ''); }).join(', ') : '') + (c.batas ? ' LIMIT ' + cetak(c.batas, L) : '')).filter(function (b) { return b[0] !== null; });
  }

  /* ---------- Pintu masuk ---------- */
  return {
    /** Jalankan skrip; hasilnya [{ perintah, jenis, teks, kaki }], galat tidak menghentikan perintah berikutnya. */
    jalan: function (skrip, tulis) {
      const h = [];
      let daftar;
      try { daftar = pecah(skrip); } catch (x) { daftar = [{ s: skrip }]; }
      daftar.forEach(function (satu) {
        const s = satu.s;
        S.tegak = satu.tegak;
        keluar = [];
        S.langkah = 0;
        if (!/^SHOW\s+(WARNINGS|ERRORS)/i.test(s)) S.peringatan = []; 
        S.peringatanLalu = S.peringatan;
        S.jam = teksWaktu(kini());
        try {
          const b = new Baca(s);
          const c = b.perintah();
          b.selesai();
          laksanakan(c);
        } catch (x) {
          lokal = null;
          if (x instanceof G) {
            const blok = /^CREATE\s+(?:\w+\s+)*(TRIGGER|PROCEDURE|FUNCTION)\b[\s\S]*\bBEGIN\b/i.test(s) && !/END\s*$/i.test(s);
            keluar.push({ jenis: 'galat', teks: x.kode ? String(x) : x.pesan, kode: x.kode, saran: blok && x.kode === 1064 ? 'Isi BEGIN ... END punya titik koma sendiri. Tulis DELIMITER $$ sebelum CREATE dan akhiri dengan END$$.' : x.saran || SARAN[x.kode] || '' });
          } else keluar.push({ jenis: 'galat', teks: String(x && x.message || x), kode: -1, saran: '' });
        }
        keluar.forEach(function (k) { k.perintah = s; h.push(k); if (tulis) tulis(k); });
      });
      return h;
    },
    /** Isi semua database untuk panel samping: [{ db, tabel, kolom, baris }]. */
    isi: function () {
      const h = [];
      Object.keys(S.dbs).forEach(function (d) { const x = S.dbs[d]; Object.keys(x.tabel).forEach(function (n) { const t = x.tabel[n]; h.push({ db: x.nama, nama: t.nama, kolom: t.kolom.map(function (k) { return k.nama; }), baris: semuaBaris('SELECT COUNT(*) FROM ' + fisik(t))[0][0] }); }); });
      return h;
    },
    db: function () { return S.db; },
    dalamTransaksi: function () { return S.transaksi; },
    tutup: function () { db.close(); }
  };
}

/* Database contoh yang disebut di materi. Nama dan isinya karangan. */
intiMySql.CONTOH = {
  akademik: `CREATE TABLE dosen (kode_dosen CHAR(5) NOT NULL PRIMARY KEY, nama_dosen VARCHAR(50) NOT NULL, ruang VARCHAR(10));
    CREATE TABLE mahasiswa (nim CHAR(10) NOT NULL PRIMARY KEY, nama VARCHAR(50) NOT NULL, tanggal_lahir DATE);
    CREATE TABLE mata_kuliah (kode_mk CHAR(6) NOT NULL PRIMARY KEY, nama_mk VARCHAR(50) NOT NULL, sks INT NOT NULL, kode_dosen CHAR(5), FOREIGN KEY (kode_dosen) REFERENCES dosen (kode_dosen));
    CREATE TABLE krs (nim CHAR(10) NOT NULL, kode_mk CHAR(6) NOT NULL, nilai CHAR(1), PRIMARY KEY (nim, kode_mk), FOREIGN KEY (nim) REFERENCES mahasiswa (nim), FOREIGN KEY (kode_mk) REFERENCES mata_kuliah (kode_mk));
    CREATE TABLE pelanggan (id INT AUTO_INCREMENT PRIMARY KEY, nama VARCHAR(30) NOT NULL, email VARCHAR(50));
    CREATE TABLE karyawan (nip CHAR(4) NOT NULL PRIMARY KEY, nama VARCHAR(30) NOT NULL, jabatan VARCHAR(20), gaji INT);
    CREATE TABLE log_nilai (id INT AUTO_INCREMENT PRIMARY KEY, nim CHAR(10), kode_mk CHAR(6), nilai_lama CHAR(1), nilai_baru CHAR(1), waktu DATETIME);
    INSERT INTO dosen VALUES ('D001','Pak Budi','R.205'),('D002','Pak Andi','R.102'),('D003','Bu Sari','R.107');
    INSERT INTO mahasiswa VALUES ('A1B024001','Haikal','2006-03-14'),('A1B024002','Andi','2005-11-02'),('A1B024003','Citra','2006-07-21');
    INSERT INTO mata_kuliah VALUES ('MK001','Basis Data',3,'D001'),('MK002','Algoritma',3,'D002'),('MK003','Jaringan Komputer',2,'D001');
    INSERT INTO krs VALUES ('A1B024001','MK001','A'),('A1B024001','MK002','B'),('A1B024002','MK001','B');
    INSERT INTO karyawan VALUES ('K001','Dewi','Kasir',3200000),('K002','Joko','Gudang',3000000),('K003','Rina','Manajer',6500000);`,
  orderentry: `CREATE TABLE customers (cust_id CHAR(5) NOT NULL PRIMARY KEY, cust_name VARCHAR(50) NOT NULL, cust_address VARCHAR(50), cust_city VARCHAR(30), cust_country VARCHAR(20), cust_email VARCHAR(50));
    CREATE TABLE vendors (vend_id INT NOT NULL PRIMARY KEY, vend_name VARCHAR(50) NOT NULL, vend_city VARCHAR(30));
    CREATE TABLE products (prod_id CHAR(8) NOT NULL PRIMARY KEY, vend_id INT NOT NULL, prod_name VARCHAR(50) NOT NULL, prod_price DECIMAL(8,2) NOT NULL, FOREIGN KEY (vend_id) REFERENCES vendors (vend_id));
    CREATE TABLE orders (order_num INT NOT NULL PRIMARY KEY, order_date DATE NOT NULL, cust_id CHAR(5) NOT NULL, order_quantity INT, FOREIGN KEY (cust_id) REFERENCES customers (cust_id));
    CREATE TABLE krs (nim CHAR(10) NOT NULL, kode_mk CHAR(6) NOT NULL, nilai_angka INT, PRIMARY KEY (nim, kode_mk));
    INSERT INTO customers VALUES ('10001','Andi','Jalan Mawar 3','Pekalongan','Indonesia','andi@contoh.id'),('10003','Budi','Jalan Kenanga 8','Solo','Indonesia','budi@contoh.id'),('10004','Citra',NULL,'Semarang','Indonesia',NULL),('10005','Dewi','Jalan Anggrek 1','Solo','Indonesia','dewi@contoh.id'),('10006','Eko',NULL,'Semarang','Indonesia','eko@contoh.id'),('10007','Ayu','Jalan Dahlia 5','Pekalongan','Indonesia','ayu@contoh.id'),('10008','Gilang',NULL,'Solo','Indonesia',NULL),('10009','Hana','Jalan Teratai 9','Semarang','Indonesia','hana@contoh.id'),('10010','Indra',NULL,'Solo','Indonesia',NULL),('10011','Agus','Jalan Melur 2','Pekalongan','Indonesia','agus@contoh.id');
    INSERT INTO vendors VALUES (1001,'Sumber Jaya','Solo'),(1002,'Maju Lancar','Semarang'),(1003,'Aneka Barang','Pekalongan'),(1006,'Tanpa Produk','Tegal');
    INSERT INTO products VALUES ('ANV01',1001,'Palu kecil',5.99),('ANV02',1001,'Palu besar',9.99),('OL1',1001,'Oli mesin',2.46),('FU1',1002,'Sekring',3.42),('SR1',1002,'Tali tambang',8.57),('SAFE',1003,'Brankas',50.00),('FB',1003,'Tempat minum burung',10.00),('FC',1003,'Pakan burung',2.50),('SLING',1003,'Ketapel',4.49),('TNT1',1003,'Petasan satuan',2.50),('TNT2',1003,'Petasan lima',10.00),('DTNTR',1003,'Pemantik',6.00);
    INSERT INTO orders VALUES (20001,'2004-12-20','10001',2),(20002,'2005-09-03','10003',1),(20003,'2005-10-08','10004',4);
    INSERT INTO krs VALUES ('A1B024001','MK001',85),('A1B024001','MK002',78),('A1B024002','MK001',NULL),('A1B024003','MK002',90);`,
  penjualan_barang: `CREATE TABLE customers (cust_id CHAR(13) NOT NULL PRIMARY KEY, cust_name VARCHAR(30) NOT NULL, cust_address VARCHAR(25), cust_telephone CHAR(12) NOT NULL, cust_work VARCHAR(15));
    CREATE TABLE stuff (stuff_id CHAR(20) NOT NULL PRIMARY KEY, stuff_name VARCHAR(20) NOT NULL, stuff_cost DECIMAL(10,2) NOT NULL, stuff_stock INT NOT NULL DEFAULT 0);
    CREATE TABLE orders (order_num INT NOT NULL AUTO_INCREMENT PRIMARY KEY, order_date DATE NOT NULL, cust_id CHAR(13) NOT NULL, FOREIGN KEY (cust_id) REFERENCES customers (cust_id));
    INSERT INTO customers VALUES ('0001234567890','Haikal','Pekalongan','081234567890','Mahasiswa');
    INSERT INTO stuff VALUES ('BRG-001','Buku tulis',5000,40),('BRG-002','Pulpen',3500,100);
    INSERT INTO orders (order_date, cust_id) VALUES ('2024-09-01','0001234567890'),('2024-09-05','0001234567890'),('2024-09-07','0001234567890'),('2024-09-09','0001234567890'),('2024-09-12','0001234567890');`
};
if (typeof module !== 'undefined') module.exports = intiMySql;
