/* ============================================================
   suricata.js — Suricata tiruan untuk halaman Terminal.

   Rule benar-benar diurai dan dicocokkan dengan lalu lintas yang
   dibuat di terminal ini (curl, ping, nmap). Hasilnya ditulis ke
   /var/log/suricata/fast.log dan eve.json, seperti aslinya.

   Yang didukung: alert, pass, drop, reject; protokol http, tcp,
   udp, icmp, ip; content dan modifiernya, pcre, sticky buffer
   http.*, flags, itype, threshold. Dimuat setelah js/perintah.js.
   ============================================================ */
(function (P) {
  'use strict';
  const YAML = '/etc/suricata/suricata.yaml', LOG = '/var/log/suricata/', LOKAL = '/etc/suricata/rules/local.rules', BAWAAN = '/var/lib/suricata/rules/suricata.rules';
  const KATA = 'msg sid rev gid classtype priority reference metadata flow flowbits content nocase distance within depth offset fast_pattern pcre threshold detection_filter dsize flags itype icode ttl http.uri http.uri.raw http.method http.request_body http.user_agent http.host http.header http.cookie http.stat_code http.response_body http_uri http_method http_client_body http_user_agent http_header http_host http_cookie startswith endswith bsize noalert target app-layer-protocol'.split(' ');
  const LAMA = { http_uri: 'uri', http_method: 'cara', http_client_body: 'badan', http_user_agent: 'agen', http_header: 'kepala', http_host: 'host', http_cookie: 'kue' };
  const BUFFER = { 'http.uri': 'uri', 'http.uri.raw': 'mentah', 'http.method': 'cara', 'http.request_body': 'badan', 'http.user_agent': 'agen', 'http.header': 'kepala', 'http.host': 'host', 'http.cookie': 'kue' };
  const KELAS = { 'web-application-attack': ['Web Application Attack', 1], 'attempted-recon': ['Attempted Information Leak', 2], 'attempted-dos': ['Attempted Denial of Service', 2], 'attempted-admin': ['Attempted Administrator Privilege Gain', 1], 'misc-activity': ['Misc activity', 3], 'bad-unknown': ['Potentially Bad Traffic', 2], 'policy-violation': ['Potential Corporate Privacy Violation', 1], 'trojan-activity': ['A Network Trojan was detected', 1], 'network-scan': ['Detection of a Network Scan', 3] };

  P.pasangSuricata = async function (os, fs) {
    fs = fs.dasar || fs;
    await fs.writeFile(YAML, '%YAML 1.1\n---\nvars:\n  address-groups:\n    HOME_NET: "[192.168.56.0/24]"\n    EXTERNAL_NET: "any"\n\naf-packet:\n  - interface: eth0\n\ndefault-log-dir: /var/log/suricata/\noutputs:\n  - fast:\n      enabled: yes\n      filename: fast.log\n  - eve-log:\n      enabled: yes\n      filename: eve.json\n\ndefault-rule-path: /var/lib/suricata/rules\nrule-files:\n  - suricata.rules\n');
    await fs.writeFile(LOKAL, '# Rule buatan sendiri. Pakai sid 1000000 sampai 1999999.\n# Daftarkan berkas ini di bagian rule-files pada ' + YAML + '\n');
    await fs.writeFile(LOG + 'fast.log', '');
    await fs.writeFile(LOG + 'eve.json', '');
    os.suricata = { sejak: 0, rule: [], hitung: {} };
    os.pantau = function (k, fs) { return pantau(os, fs.dasar || fs, k); };
  };

  /* ---------- Mengurai rule ---------- */
  function salah(s) { return new Error(s); }
  function urai(b) {
    const m = /^(alert|pass|drop|reject)\s+(\S+)\s+(\S+)\s+(\S+)\s+(->|<>)\s+(\S+)\s+(\S+)\s+\((.*)\)\s*$/.exec(b.trim());
    if (!m) throw salah(/^\w+/.test(b) && !/^(alert|pass|drop|reject)\b/.test(b) ? 'detect-parse: An invalid action "' + b.split(/\s/)[0] + '" was given' : /\)\s*$/.test(b) ? 'detect-parse: no rule options or invalid rule header' : 'detect-parse: rule is missing its closing parenthesis');
    if (['http', 'tcp', 'udp', 'icmp', 'ip', 'dns', 'tls', 'ssh', 'smtp', 'ftp'].indexOf(m[2]) === -1) throw salah('detect-parse: protocol "' + m[2] + '" cannot be used in a signature');
    const r = { aksi: m[1], proto: m[2], asal: m[3], pAsal: m[4], arah: m[5], tuju: m[6], pTuju: m[7], msg: '(null)', sid: 0, rev: 0, cocok: [] };
    const isi = m[8].trim();
    if (!/;$/.test(isi)) throw salah('detect-parse: no terminating ";" found');
    let buf = 'semua', akhir = null;
    (isi.match(/(?:"(?:\\.|[^"\\])*"|[^;"])+;/g) || []).forEach(function (x) {
      const n = /^\s*([\w.-]+)\s*(?::\s*([\s\S]*?))?\s*;$/.exec(x);
      if (!n) throw salah('detect-parse: bad option value formatting: ' + x.trim());
      const k = n[1], v = n[2] || '', polos = v.replace(/^!?"([\s\S]*)"$/, '$1');
      if (KATA.indexOf(k) === -1) throw salah("detect-parse: unknown rule keyword '" + k + "'.");
      if (k === 'msg') { if (!/^".*"$/.test(v)) throw salah('detect-msg: msg needs double quotes'); r.msg = polos; }
      else if (k === 'sid' || k === 'rev' || k === 'priority') { if (!/^\d+$/.test(v)) throw salah('detect-' + k + ': invalid value "' + v + '"'); r[k] = Number(v); }
      else if (k === 'classtype') r.kelas = v;
      else if (BUFFER[k]) buf = BUFFER[k];
      else if (k === 'content') {
        if (!/^!?"[\s\S]*"$/.test(v)) throw salah('detect-parse: content keyword argument must be in double quotes');
        akhir = { buf: buf, bukan: v[0] === '!', teks: polos.replace(/\|([\da-fA-F\s]+)\|/g, function (_, h) { return h.trim().split(/\s+/).map(function (y) { return String.fromCharCode(parseInt(y, 16)); }).join(''); }).replace(/\\([;:"\\])/g, '$1') };
        r.cocok.push(akhir);
      } else if (k === 'pcre') {
        const p = /^!?"\/([\s\S]*)\/([a-zA-Z]*)"$/.exec(v);
        if (!p) throw salah('detect-pcre: pcre parse error: ' + v);
        try { r.cocok.push({ buf: /U/.test(p[2]) ? 'uri' : /P/.test(p[2]) ? 'badan' : buf, bukan: v[0] === '!', re: new RegExp(p[1], p[2].replace(/[^ims]/g, '')) }); } catch (y) { throw salah('detect-pcre: pcre compile failed: ' + p[1]); }
      } else if (LAMA[k] || /^(nocase|distance|within|depth|offset|startswith|endswith)$/.test(k)) {
        if (!akhir) throw salah('detect-' + k + ': ' + k + ' needs a preceding content option');
        if (LAMA[k]) akhir.buf = LAMA[k]; else akhir[k] = v === '' ? true : Number(v);
      } else if (k === 'threshold' || k === 'detection_filter') {
        const o = {};
        v.split(',').forEach(function (y) { const z = y.trim().split(/\s+/); o[z[0]] = z[1]; });
        if (!o.track || !o.count || !o.seconds || (k === 'threshold' && ['threshold', 'limit', 'both'].indexOf(o.type) === -1)) throw salah('detect-' + k + ': pcre_match parse error: ' + v);
        r.ambang = { type: o.type || 'filter', track: o.track, count: Number(o.count), seconds: Number(o.seconds) };
      } else if (k === 'flags') r.flags = v; else if (k === 'itype') r.itype = Number(v);
    });
    if (!r.sid) throw salah('detect-parse: signature missing required value "sid".');
    return r;
  }
  async function muat(fs) {
    const y = await fs.readFile(YAML).catch(function () { throw salah('conf-yaml-loader: failed to open file: ' + YAML + ': No such file or directory'); });
    if (/\t/.test(y)) throw salah('conf-yaml-loader: Failed to parse configuration file at line ' + (y.slice(0, y.indexOf('\t')).split('\n').length) + ': found character that cannot start any token');
    const dasar = (/^default-rule-path:\s*(\S+)/m.exec(y) || ['', '/var/lib/suricata/rules'])[1], daftar = (/^rule-files:\s*\n((?:\s*(?:-|#)[^\n]*\n?)*)/m.exec(y) || ['', ''])[1];
    const h = { rule: [], galat: [], berkas: 0, rumah: (/HOME_NET:\s*"?([^"\n]*)/.exec(y) || ['', 'any'])[1] }, sid = {};
    for (const b of daftar.split('\n')) {
      const m = /^\s*-\s*["']?([^\s"'#]+)/.exec(b);
      if (!m) continue;
      const p = m[1][0] === '/' ? m[1] : dasar + '/' + m[1], isi = await fs.readFile(p).catch(function () { return null; });
      if (isi === null) { h.galat.push('Warning: detect: No rule files match the pattern ' + p); continue; }
      h.berkas++;
      isi.replace(/\\\n\s*/g, ' ').split('\n').forEach(function (r, i) {
        if (!r.trim() || r.trim()[0] === '#') return;
        try { const x = urai(r); if (sid[x.sid]) throw salah('detect-parse: Duplicate signature "' + r.trim() + '"'); sid[x.sid] = true; h.rule.push(x); }
        catch (e) { h.galat.push('Error: ' + e.message + '\nError: detect: error parsing signature "' + r.trim() + '" from file ' + p + ' at line ' + (i + 1)); }
      });
    }
    if (!h.rule.length && !h.galat.length) h.galat.push('Warning: detect: 1 rule files specified, but no rules were loaded!');
    return h;
  }

  /* ---------- Mencocokkan ---------- */
  function angka(ip) { return ip.split('.').reduce(function (n, x) { return n * 256 + Number(x); }, 0); }
  function alamatCocok(pola, ip, rumah) {
    pola = pola.replace(/^\$HOME_NET$/, rumah).replace(/^\$EXTERNAL_NET$/, 'any').replace(/^!\$HOME_NET$/, '!' + rumah);
    if (pola === 'any') return true;
    if (pola[0] === '!') return !alamatCocok(pola.slice(1), ip, rumah);
    return pola.replace(/^\[|\]$/g, '').split(',').some(function (x) { const p = x.trim().split('/'), u = Math.pow(2, 32 - (p[1] === undefined ? 32 : Number(p[1]))); return Math.floor(angka(p[0]) / u) === Math.floor(angka(ip) / u); });
  }
  function portaCocok(pola, p) {
    if (/^(any|\$\w+)$/.test(pola) && pola !== '$HTTP_PORTS') return true;
    if (pola[0] === '!') return !portaCocok(pola.slice(1), p);
    return pola.replace('$HTTP_PORTS', '80').replace(/^\[|\]$/g, '').split(',').some(function (x) { const u = x.split(':'); return u.length > 1 ? p >= Number(u[0] || 0) && p <= Number(u[1] || 65535) : Number(x) === p; });
  }
  function isiCocok(r, k) {
    let lama = '', pos = 0;
    return r.cocok.every(function (c) {
      let t = k.buf[c.buf];
      if (t === undefined) return !!c.bukan;
      if (c.re) return c.re.test(t) !== c.bukan;
      let cari = c.teks;
      if (c.nocase) { t = t.toLowerCase(); cari = cari.toLowerCase(); }
      if (c.buf !== lama) pos = 0;
      const dari = c.startswith ? 0 : c.distance !== undefined ? pos + Number(c.distance) : c.within !== undefined ? pos : Number(c.offset || 0);
      const i = t.indexOf(cari, Math.max(0, dari));
      const ada = i !== -1 && !(c.startswith && i !== 0) && !(c.endswith && t.slice(-cari.length) !== cari) && !(c.depth !== undefined && i + cari.length > dari + c.depth) && !(c.within !== undefined && i + cari.length > pos + Number(c.distance || 0) + c.within);
      if (ada) { pos = i + cari.length; lama = c.buf; }
      return ada !== c.bukan;
    });
  }
  function kena(r, k, rumah) {
    if (r.proto !== 'ip' && r.proto !== k.proto && !(r.proto === 'tcp' && k.proto === 'http')) return false;
    const cocok = function (a, pa, b, pb) { return alamatCocok(r.asal, a, rumah) && alamatCocok(r.tuju, b, rumah) && (k.proto === 'icmp' || (portaCocok(r.pAsal, pa) && portaCocok(r.pTuju, pb))); };
    if (!cocok(k.asal, k.pAsal, k.tuju, k.pTuju) && !(r.arah === '<>' && cocok(k.tuju, k.pTuju, k.asal, k.pAsal))) return false;
    if (r.itype !== undefined && k.itype !== r.itype) return false;
    if (r.flags && k.proto === 'tcp' && !/S/.test(r.flags)) return false;
    return isiCocok(r, k);
  }
  function lewatAmbang(S, r, k) {
    if (!r.ambang) return true;
    const a = r.ambang, n = r.sid + '|' + (a.track === 'by_dst' ? k.tuju : k.asal), w = Date.now() / 1000;
    let c = S.hitung[n];
    if (!c || w - c.sejak >= a.seconds) c = S.hitung[n] = { sejak: w, n: 0 };
    c.n++;
    return a.type === 'limit' ? c.n <= a.count : a.type === 'both' ? c.n === a.count : a.type === 'threshold' ? c.n % a.count === 0 : c.n > a.count;
  }
  async function pantau(os, fs, k) {
    const l = os.layanan.suricata, S = os.suricata;
    if (!l || !l.aktif) return;
    if (S.sejak !== l.sejak) { const m = await muat(fs).catch(function () { return { rule: [], rumah: 'any' }; }); S.sejak = l.sejak; S.rule = m.rule; S.rumah = m.rumah; S.hitung = {}; }
    k = Object.assign({ asal: '192.168.56.10', tuju: '192.168.56.10', pAsal: 40000 + Math.floor(Math.random() * 20000), pTuju: 0, proto: 'tcp', buf: {} }, k);
    let cepat = '', eve = '';
    const d = new Date(), dua = P.dua;
    for (let i = 0; i < (k.kali || 1); i++) {
      const h = S.rule.filter(function (r) { return kena(r, k, S.rumah); });
      if (h.some(function (r) { return r.aksi === 'pass'; })) continue;
      h.forEach(function (r) {
        if (!lewatAmbang(S, r, k)) return;
        const c = KELAS[r.kelas] || ['(null)', 3], pr = r.priority || c[1], mikro = String(d.getMilliseconds() * 1000 + i % 1000).padStart(6, '0');
        cepat += dua(d.getMonth() + 1) + '/' + dua(d.getDate()) + '/' + d.getFullYear() + '-' + P.jam(d) + ':' + dua(d.getSeconds()) + '.' + mikro + '  ' + (r.aksi === 'alert' ? '' : '[wDrop] ') + '[**] [1:' + r.sid + ':' + r.rev + '] ' + r.msg + ' [**] [Classification: ' + c[0] + '] [Priority: ' + pr + '] {' + (k.proto === 'http' ? 'TCP' : k.proto.toUpperCase()) + '} ' + k.asal + ':' + (k.proto === 'icmp' ? k.itype || 8 : k.pAsal) + ' -> ' + k.tuju + ':' + (k.proto === 'icmp' ? 0 : k.pTuju) + '\n';
        eve += JSON.stringify({ timestamp: d.toISOString().replace('Z', '000+0000'), flow_id: 1e15 + k.pAsal * 7919, event_type: 'alert', src_ip: k.asal, src_port: k.pAsal, dest_ip: k.tuju, dest_port: k.pTuju, proto: k.proto === 'http' ? 'TCP' : k.proto.toUpperCase(), alert: { action: 'allowed', gid: 1, signature_id: r.sid, rev: r.rev, signature: r.msg, category: c[0] === '(null)' ? '' : c[0], severity: pr }, http: k.proto === 'http' ? { hostname: k.buf.host, url: k.buf.mentah, http_method: k.buf.cara } : undefined }) + '\n';
      });
    }
    if (k.proto === 'http') eve += JSON.stringify({ timestamp: d.toISOString().replace('Z', '000+0000'), flow_id: 1e15 + k.pAsal * 7919, event_type: 'http', src_ip: k.asal, dest_ip: k.tuju, dest_port: k.pTuju, http: { hostname: k.buf.host, url: k.buf.mentah, http_method: k.buf.cara } }) + '\n';
    if (cepat) await fs.appendFile(LOG + 'fast.log', cepat);
    if (eve) await fs.appendFile(LOG + 'eve.json', eve);
  }

  /* ---------- Perintahnya ---------- */
  function perlu(os) { if (!os.paket.has('suricata')) throw P.gagal("Command 'suricata' not found, but can be installed with:\nsudo apt install suricata", 127); }
  P.daftar.suricata = async function (a, os, ctx) {
    perlu(os);
    if (a.indexOf('-V') !== -1) return 'This is Suricata version 7.0.3 RELEASE\n';
    if (a.indexOf('-T') === -1) throw P.gagal('Di sini Suricata dijalankan sebagai layanan:\n  sudo systemctl restart suricata\nUntuk memeriksa rule tanpa menjalankannya:\n  sudo suricata -T -c ' + YAML + ' -v');
    if (os.user !== 'root') throw P.gagal('Error: logging: failed to open /var/log/suricata/suricata.log: Permission denied\n(tambahkan sudo di depannya)');
    let h;
    try { h = await muat(ctx.fs); } catch (e) { throw P.gagal('Error: ' + e.message); }
    const rusak = h.galat.filter(function (g) { return /^Error/.test(g); }).length;
    let o = 'Notice: suricata: This is Suricata version 7.0.3 RELEASE running in SYSTEM mode\n' + h.galat.map(function (g) { return g + '\n'; }).join('');
    if (a.indexOf('-v') !== -1 || rusak) o += 'Info: detect: ' + h.berkas + ' rule files processed. ' + h.rule.length + ' rules successfully loaded, ' + rusak + ' rules failed\n';
    if (rusak) return { o: '', e: o + 'Error: suricata: Loading signatures failed.\n', k: 1 };
    return o + 'Notice: suricata: Configuration provided was successfully loaded. Exiting.\n';
  };
  P.daftar['suricata-update'] = async function (a, os, ctx) {
    perlu(os);
    if (os.user !== 'root') throw P.gagal('Error: failed to acquire lock: /var/lib/suricata/update: Permission denied\n(tambahkan sudo di depannya)');
    await P.tidur(500);
    await ctx.fs.writeFile(BAWAAN, 'alert icmp any any -> $HOME_NET any (msg:"ET INFO ICMP Echo ke jaringan sendiri (contoh)"; itype:8; threshold:type limit, track by_src, count 1, seconds 60; classtype:misc-activity; sid:2100366; rev:8;)\nalert http any any -> $HOME_NET any (msg:"ET SCAN Alat pemindai sqlmap (contoh)"; http.user_agent; content:"sqlmap"; nocase; classtype:attempted-recon; sid:2008538; rev:9;)\nalert tcp any any -> $HOME_NET any (msg:"ET SCAN Pemindaian porta (contoh)"; flags:S; threshold:type both, track by_src, count 100, seconds 10; classtype:network-scan; sid:2010937; rev:3;)\n');
    return 'Info: suricata-update: Loading /etc/suricata/suricata.yaml\nInfo: suricata-update: Fetching ruleset ET Open\nInfo: suricata-update: Writing rules to ' + BAWAAN + ': total: 3; enabled: 3\nInfo: suricata-update: Testing with suricata -T.\nInfo: suricata-update: Done.\n(ruleset aslinya berisi puluhan ribu rule; di sini tiga contoh saja)\n';
  };
})(Perintah);
