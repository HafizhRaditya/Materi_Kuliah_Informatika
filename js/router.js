/* ============================================================
   router.js — router MikroTik tiruan untuk halaman Terminal.

   Yang ditiru: cara menulis perintah RouterOS 7, pemeriksaan
   nilainya, dan akibatnya di jaringan kecil ini:

     internet --- ether1 [router] ether2 --- laptop

   Perintah tambahan `uji` memeriksa dari sisi laptop: dapat alamat
   atau tidak, bisa ke internet atau tidak, dan aturan firewall mana
   yang kena. Dimuat setelah js/perintah.js.
   ============================================================ */
const Router = (function () {
  'use strict';
  const kiri = Perintah.kiri, kanan = Perintah.kanan;
  function gagal(s) { const x = new Error(s); x.perintah = true; return x; }

  /* ---------- Alamat IP ---------- */
  function angka(ip) { const p = String(ip).split('.'); return p.length === 4 && p.every(function (x) { return /^\d{1,3}$/.test(x) && x < 256; }) ? p.reduce(function (n, x) { return n * 256 + Number(x); }, 0) : null; }
  function teks(n) { return [24, 16, 8, 0].map(function (g) { return Math.floor(n / Math.pow(2, g)) % 256; }).join('.'); }
  function jaringan(cidr) { const p = String(cidr).split('/'), n = angka(p[0]), m = p[1] === undefined ? 32 : Number(p[1]); if (n === null || !(m >= 0 && m <= 32)) return null; const u = Math.pow(2, 32 - m); return { awal: Math.floor(n / u) * u, akhir: Math.floor(n / u) * u + u - 1, topeng: m, ip: n }; }
  function didalam(ip, cidr) { const j = jaringan(cidr), n = angka(ip); return !!j && n >= j.awal && n <= j.akhir; }

  /* ---------- Susunan menu ----------
     kolom: yang tampil di print. wajib: harus diisi saat add. boleh: nama lain yang diterima. */
  const YA = ['yes', 'no'];
  const RANTAI = 'chain action src-address dst-address protocol src-port dst-port in-interface out-interface connection-state log log-prefix comment disabled src-address-list dst-address-list reject-with to-addresses to-ports address-list limit packet-mark connection-mark new-packet-mark passthrough icmp-options'.split(' ');
  const MENU = {
    'interface': { tetap: true, kolom: ['name', 'type', 'actual-mtu', 'mac-address'], boleh: ['comment', 'disabled', 'mtu'] },
    'interface bridge': { kolom: ['name', 'mtu'], wajib: ['name'], boleh: ['comment', 'disabled'] },
    'interface bridge port': { kolom: ['interface', 'bridge'], wajib: ['interface', 'bridge'], boleh: ['comment', 'disabled'] },
    'interface vlan': { kolom: ['name', 'vlan-id', 'interface'], wajib: ['name', 'vlan-id', 'interface'], boleh: ['comment', 'disabled'] },
    'ip address': { kolom: ['address', 'network', 'interface'], wajib: ['address', 'interface'], boleh: ['comment', 'disabled', 'netmask'] },
    'ip route': { kolom: ['dst-address', 'gateway', 'distance'], wajib: ['gateway'], boleh: ['comment', 'disabled', 'check-gateway', 'scope'], awal: { 'dst-address': '0.0.0.0/0', distance: '1' } },
    'ip pool': { kolom: ['name', 'ranges'], wajib: ['name', 'ranges'], boleh: ['comment', 'next-pool'] },
    'ip dhcp-client': { kolom: ['interface', 'use-peer-dns', 'add-default-route', 'status', 'address'], wajib: ['interface'], boleh: ['comment', 'disabled'], hanyaBaca: ['status', 'address'], awal: { 'use-peer-dns': 'yes', 'add-default-route': 'yes' } },
    'ip dhcp-server': { kolom: ['name', 'interface', 'address-pool', 'lease-time'], wajib: ['name', 'interface'], boleh: ['comment', 'disabled'], awal: { 'address-pool': 'static-only', 'lease-time': '30m', disabled: 'yes' } },
    'ip dhcp-server network': { kolom: ['address', 'gateway', 'dns-server'], wajib: ['address'], boleh: ['comment', 'netmask', 'domain'] },
    'ip dhcp-server lease': { kolom: ['address', 'mac-address', 'host-name', 'server', 'status'], wajib: ['address', 'mac-address'], boleh: ['comment', 'disabled'] },
    'ip dns': { satu: true, isi: { servers: '', 'dynamic-servers': '', 'allow-remote-requests': 'no', 'cache-size': '2048KiB' } },
    'ip dns static': { kolom: ['name', 'address', 'ttl'], wajib: ['address'], boleh: ['comment', 'disabled', 'type'], awal: { ttl: '1d' } },
    'ip firewall filter': { aturan: true, kolom: RANTAI, wajib: ['chain'], awal: { action: 'accept' } },
    'ip firewall nat': { aturan: true, kolom: RANTAI, wajib: ['chain'], awal: { action: 'accept' } },
    'ip firewall mangle': { aturan: true, kolom: RANTAI, wajib: ['chain'], awal: { action: 'accept' } },
    'ip firewall address-list': { kolom: ['list', 'address', 'creation-time'], wajib: ['list', 'address'], boleh: ['comment', 'disabled', 'timeout'] },
    'ip service': { tetap: true, kolom: ['name', 'port', 'address'], boleh: ['disabled'] },
    'queue simple': { aturan: true, kolom: ['name', 'target', 'max-limit', 'limit-at', 'priority', 'burst-limit', 'burst-threshold', 'burst-time', 'comment', 'disabled', 'parent'], wajib: ['target'], awal: { 'limit-at': '0/0', priority: '8/8' } },
    'user': { kolom: ['name', 'group', 'last-logged-in'], wajib: ['name', 'group'], boleh: ['password', 'comment', 'disabled', 'address'] },
    'user group': { kolom: ['name', 'policy'], wajib: ['name'], boleh: ['comment', 'skin'], aturan: true },
    'system identity': { satu: true, isi: { name: 'MikroTik' } },
    'system clock': { satu: true, isi: { 'time-zone-name': 'Asia/Jakarta' } },
    'system resource': { satu: true, baca: true, isi: { uptime: '12m30s', version: '7.20 (stable)', 'free-memory': '184.2MiB', 'total-memory': '256.0MiB', 'cpu-count': '1', 'cpu-load': '3%', 'architecture-name': 'x86_64', 'board-name': 'CHR (tiruan)' } },
    'log': { tetap: true, kolom: ['time', 'topics', 'message'] }
  };
  const FOLDER = {};
  Object.keys(MENU).forEach(function (m) { m.split(' ').forEach(function (_, i, d) { FOLDER[d.slice(0, i + 1).join(' ')] = true; }); });
  ['ip firewall', 'ip', 'system', 'queue', 'tool'].forEach(function (m) { FOLDER[m] = true; });
  const KATA = ['print', 'add', 'set', 'remove', 'enable', 'disable', 'find', 'export', 'move', 'comment', 'reset-configuration', 'reboot', 'edit'];
  const POLIS = 'local,telnet,ssh,ftp,reboot,read,write,policy,test,winbox,password,web,sniff,sensitive,api,romon,rest-api'.split(',');
  const polisi = function (daftar) { return POLIS.map(function (p) { return (daftar === 'semua' || daftar.indexOf(p) !== -1 ? '' : '!') + p; }).join(','); };

  function awal() {
    const d = {};
    Object.keys(MENU).forEach(function (m) { d[m] = MENU[m].satu ? Object.assign({}, MENU[m].isi) : []; });
    [1, 2, 3, 4].forEach(function (n) { d.interface.push({ name: 'ether' + n, type: 'ether', 'actual-mtu': '1500', 'mac-address': '52:54:00:00:88:0' + n, _R: n < 3 }); });
    [['telnet', 23], ['ftp', 21], ['www', 80], ['ssh', 22], ['www-ssl', 443], ['api', 8728], ['winbox', 8291], ['api-ssl', 8729]].forEach(function (x) { d['ip service'].push({ name: x[0], port: String(x[1]), address: '', disabled: x[0] === 'www-ssl' ? 'yes' : 'no' }); });
    d['user group'].push({ name: 'read', policy: polisi(['local', 'telnet', 'ssh', 'reboot', 'read', 'test', 'winbox', 'password', 'web', 'sniff', 'sensitive', 'api', 'romon', 'rest-api']), _tetap: true }, { name: 'write', policy: polisi(['local', 'telnet', 'ssh', 'reboot', 'read', 'write', 'test', 'winbox', 'password', 'web', 'sniff', 'sensitive', 'api', 'romon', 'rest-api']), _tetap: true }, { name: 'full', policy: polisi('semua'), _tetap: true });
    d.user.push({ name: 'admin', group: 'full', 'last-logged-in': 'baru saja' });
    return { data: d, di: '', nomor: null };
  }

  /* ---------- Akibat pengaturan ---------- */
  function hidup(x) { return x.disabled !== 'yes'; }
  /** Isi yang muncul sendiri (D): alamat dari DHCP, rute langsung, sewa DHCP. */
  function turunan(R) {
    const d = R.data, h = { 'ip address': [], 'ip route': [], 'ip dhcp-server lease': [] };
    d['ip dhcp-client'].forEach(function (c) {
      const ok = hidup(c) && c.interface === 'ether1';
      c.status = !hidup(c) ? 'stopped' : ok ? 'bound' : 'searching...';
      c.address = ok ? '192.168.56.15/24' : '';
      if (!ok) return;
      h['ip address'].push({ address: '192.168.56.15/24', network: '192.168.56.0', interface: 'ether1', _D: true });
      if (c['add-default-route'] !== 'no') h['ip route'].push({ 'dst-address': '0.0.0.0/0', gateway: '192.168.56.1', distance: '1', _D: true, _t: 'd', _A: true });
      d['ip dns']['dynamic-servers'] = c['use-peer-dns'] === 'no' ? '' : '192.168.56.1';
    });
    if (!d['ip dhcp-client'].some(function (c) { return c.status === 'bound'; })) d['ip dns']['dynamic-servers'] = '';
    d['ip address'].concat(h['ip address']).filter(hidup).forEach(function (a) { const j = jaringan(a.address); h['ip route'].push({ 'dst-address': teks(j.awal) + '/' + j.topeng, gateway: a.interface, distance: '0', _D: true, _t: 'c', _A: true }); });
    d['ip route'].forEach(function (r) { r._t = 's'; r._A = hidup(r) && h['ip route'].some(function (x) { return x._t === 'c' && didalam(String(r.gateway).split('%')[0], x['dst-address']); }); });
    const l = sewa(R);
    if (l.ip) h['ip dhcp-server lease'].push({ address: l.ip, 'mac-address': '52:54:00:00:77:01', 'host-name': 'laptop', server: l.server, status: 'bound', _D: true });
    return h;
  }
  /** Alamat yang didapat laptop di ether2, atau alasan kenapa tidak dapat. */
  function sewa(R) {
    const d = R.data, s = d['ip dhcp-server'].find(function (x) { return x.interface === 'ether2'; });
    if (!s) return { alasan: 'belum ada DHCP server di ether2' };
    if (!hidup(s)) return { alasan: 'DHCP server ' + s.name + ' masih mati (disabled=yes)' };
    const a = d['ip address'].find(function (x) { return x.interface === 'ether2' && hidup(x); });
    if (!a) return { alasan: 'ether2 belum punya alamat IP' };
    const p = d['ip pool'].find(function (x) { return x.name === s['address-pool']; });
    if (!p) return { alasan: 'DHCP server belum memakai pool alamat' };
    const u = p.ranges.split(',')[0].split('-'), ip = u[1] ? u[1] : u[0].split('/')[0];
    if (!didalam(ip, a.address)) return { alasan: 'isi pool (' + p.ranges + ') di luar jaringan ' + a.address };
    const n = d['ip dhcp-server network'].find(function (x) { return didalam(ip, x.address); });
    return { ip: ip, server: s.name, gerbang: n && n.gateway, dns: n && n['dns-server'], router: a.address.split('/')[0] };
  }
  function ruteKe(R, ip) {
    const t = turunan(R)['ip route'].concat(R.data['ip route']).filter(function (r) { return r._A && didalam(ip, r['dst-address']); });
    return t.sort(function (a, b) { return jaringan(b['dst-address']).topeng - jaringan(a['dst-address']).topeng || a.distance - b.distance; })[0];
  }
  function keluarLewat(R, r) { if (r._t === 'c') return r.gateway; const x = turunan(R)['ip route'].find(function (y) { return y._t === 'c' && didalam(r.gateway, y['dst-address']); }); return x && x.gateway; }
  function cocokPort(a, p) { return !a || String(a).split(',').some(function (x) { const u = x.split('-').map(Number); return u[1] ? p >= u[0] && p <= u[1] : p === u[0]; }); }
  /** Aturan pertama yang cocok dengan paket, dari atas ke bawah. */
  function saring(R, tabel, rantai, k) {
    const bukan = function (v, f) { return v === undefined || v === '' ? true : v[0] === '!' ? !f(v.slice(1)) : f(v); };
    const daftar = function (n, ip) { return R.data['ip firewall address-list'].some(function (x) { return x.list === n && hidup(x) && didalam(ip, x.address); }); };
    return R.data[tabel].find(function (r) {
      const ok = hidup(r) && r.chain === rantai && r.action !== 'log' && r.action !== 'passthrough' && bukan(r['src-address'], function (v) { return didalam(k.asal, v); }) && bukan(r['dst-address'], function (v) { return didalam(k.tujuan, v); }) &&
        bukan(r.protocol, function (v) { return v === k.protokol; }) && bukan(r['in-interface'], function (v) { return v === k.masuk; }) && bukan(r['out-interface'], function (v) { return v === k.keluar; }) &&
        bukan(r['connection-state'], function (v) { return v.split(',').indexOf(k.keadaan || 'new') !== -1; }) && bukan(r['src-address-list'], function (v) { return daftar(v, k.asal); }) && bukan(r['dst-address-list'], function (v) { return daftar(v, k.tujuan); });
      if (!ok || ((r['dst-port'] || r['src-port']) && !k.porta) || !cocokPort(r['dst-port'], k.porta) || r['src-port']) return false;
      r._paket = (r._paket || 0) + 1;
      return true;
    });
  }
  function uji(R) {
    const h = [], ya = function (s) { h.push('\x1b[32m  [ya]    \x1b[0m' + s); }, tidak = function (s, k) { h.push('\x1b[31m  [belum] \x1b[0m' + s + (k ? '\n            sebab: ' + k : '')); };
    const r = ruteKe(R, '8.8.8.8'), keluar = r && keluarLewat(R, r), s = sewa(R);
    if (r && keluar === 'ether1') ya('router tersambung ke internet lewat ether1'); else tidak('router tersambung ke internet', r ? 'rute keluarnya bukan lewat ether1' : 'belum ada rute 0.0.0.0/0; pasang DHCP client di ether1');
    if (!s.ip) { tidak('laptop mendapat alamat IP', s.alasan); return 'Diperiksa dari laptop di ether2:\n' + h.join('\n') + '\n'; }
    ya('laptop mendapat alamat ' + s.ip);
    if (!s.gerbang) { tidak('laptop tahu gerbangnya', 'gateway belum diisi di /ip dhcp-server network'); return 'Diperiksa dari laptop di ether2:\n' + h.join('\n') + '\n'; }
    if (s.gerbang !== s.router) tidak('gerbang laptop adalah alamat router', 'gateway-nya ' + s.gerbang + ', sedangkan router di ' + s.router);
    else [['ping 8.8.8.8', 'icmp', 0], ['membuka situs http (porta 80)', 'tcp', 80], ['membuka situs https (porta 443)', 'tcp', 443]].forEach(function (u) {
      const k = { asal: s.ip, tujuan: '8.8.8.8', protokol: u[1], porta: u[2], masuk: 'ether2', keluar: keluar };
      const a = saring(R, 'ip firewall filter', 'forward', k), n = saring(R, 'ip firewall nat', 'srcnat', k);
      if (!r) tidak('laptop bisa ' + u[0], 'router sendiri belum punya jalan ke internet');
      else if (a && (a.action === 'drop' || a.action === 'reject')) tidak('laptop bisa ' + u[0], 'ditolak aturan filter nomor ' + R.data['ip firewall filter'].indexOf(a) + ' (' + a.action + ')');
      else if (!n || ['masquerade', 'src-nat'].indexOf(n.action) === -1) tidak('laptop bisa ' + u[0], 'alamat laptop belum diterjemahkan; tambahkan NAT srcnat dengan action=masquerade');
      else ya('laptop bisa ' + u[0]);
    });
    if (s.gerbang && !s.dns) tidak('laptop bisa mencari nama situs', 'dns-server belum diisi di /ip dhcp-server network');
    return 'Diperiksa dari laptop di ether2:\n' + h.join('\n') + '\n';
  }

  /* ---------- Membaca perintah ---------- */
  function pecah(s) {
    const h = [];
    let k = '', dalam = '', ada = false, kurung = 0;
    for (const c of s) {
      if (dalam) { if (c === dalam) dalam = ''; else k += c; continue; }
      if (c === '"') { dalam = c; ada = true; continue; }
      if (c === '[') kurung++;
      if (c === ']') kurung--;
      if (/\s/.test(c) && !kurung) { if (k || ada) h.push(k); k = ''; ada = false; continue; }
      k += c;
    }
    if (dalam) throw gagal('expected closing quote (line 1 column ' + (s.length + 1) + ')');
    if (k || ada) h.push(k);
    return h;
  }
  function pasangkan(M, a, kolomKe) {
    const sifat = {}, sisa = [], boleh = (M.kolom || Object.keys(M.isi || {})).concat(M.boleh || []);
    a.forEach(function (x) {
      const m = /^([a-z][\w-]*)=([\s\S]*)$/.exec(x);
      if (!m) { sisa.push(x); return; }
      const n = boleh.indexOf(m[1]) !== -1 ? m[1] : (function (c) { return c.length === 1 ? c[0] : null; })(boleh.filter(function (b) { return b.indexOf(m[1]) === 0; }));
      if (!n || (M.hanyaBaca || []).indexOf(n) !== -1) throw gagal('expected end of command (line 1 column ' + kolomKe(x) + ')');
      sifat[n] = m[2];
    });
    return { sifat: sifat, sisa: sisa };
  }
  const AKSI = 'accept,drop,reject,log,passthrough,masquerade,src-nat,dst-nat,redirect,jump,return,tarpit,fasttrack-connection,add-src-to-address-list,add-dst-to-address-list,mark-packet,mark-connection,mark-routing,netmap'.split(',');
  function periksa(R, menu, s) {
    const d = R.data, salah = function (k) { return gagal('input does not match any value of ' + k); };
    ['interface', 'in-interface', 'out-interface'].forEach(function (k) { const v = s[k]; if (v && menu !== 'interface' && !d.interface.concat(d['interface bridge'], d['interface vlan']).some(function (x) { return x.name === v.replace(/^!/, ''); })) throw salah(k); });
    if (menu === 'ip address' && s.address !== undefined) { if (!jaringan(s.address)) throw gagal('value of address expects range of ip addresses'); s.network = teks(jaringan(s.address).awal); if (s.address.indexOf('/') === -1) s.address += '/32'; }
    ['src-address', 'dst-address', 'target'].forEach(function (k) { const v = s[k]; if (v && !(k === 'target' && /^ether|^bridge/.test(v)) && !v.replace(/^!/, '').split(',').every(function (x) { return jaringan(x) || /^[\d.]+-[\d.]+$/.test(x); })) throw gagal('invalid value for argument ' + k); });
    if (s.ranges !== undefined && !s.ranges.split(',').every(function (x) { const u = x.split('-'); return u.length === 2 ? angka(u[0]) !== null && angka(u[1]) !== null && angka(u[0]) <= angka(u[1]) : !!jaringan(x); })) throw gagal('invalid value for argument ranges');
    ['gateway', 'dns-server', 'servers', 'to-addresses'].forEach(function (k) { const v = s[k]; if (v && !(k === 'gateway' && d.interface.some(function (x) { return x.name === v; })) && !v.split(/[,-]/).every(function (x) { return angka(x) !== null; })) throw gagal('invalid value for argument ' + k); });
    if (s.action && AKSI.indexOf(s.action) === -1) throw salah('action');
    if (s.protocol && 'tcp,udp,icmp,gre,ospf,igmp,ipsec-esp'.split(',').indexOf(s.protocol.replace(/^!/, '')) === -1) throw salah('protocol');
    if ((s['dst-port'] || s['src-port']) && !/^!?(tcp|udp)$/.test(s.protocol || '')) throw gagal('failure: ports can be specified if proto is tcp,udp,udp-lite,dccp,sctp');
    if (s.chain && /^ip firewall/.test(menu)) { const c = menu === 'ip firewall nat' ? ['srcnat', 'dstnat'] : menu === 'ip firewall filter' ? ['input', 'forward', 'output'] : ['prerouting', 'input', 'forward', 'output', 'postrouting']; s._sendiri = c.indexOf(s.chain) === -1; }
    if (menu === 'ip firewall nat' && s.action === 'masquerade' && s.chain !== 'srcnat') throw gagal('failure: masquerade must be in srcnat chain');
    ['disabled', 'log', 'allow-remote-requests', 'use-peer-dns', 'add-default-route'].forEach(function (k) { if (s[k] !== undefined && YA.indexOf(s[k]) === -1) throw gagal('invalid value for argument ' + k); });
    if (menu === 'ip dhcp-server' && s['address-pool'] && s['address-pool'] !== 'static-only' && !d['ip pool'].some(function (p) { return p.name === s['address-pool']; })) throw salah('address-pool');
    if (menu === 'user' && s.group && !d['user group'].some(function (g) { return g.name === s.group; })) throw salah('group');
    if (menu === 'user group' && s.policy !== undefined && s.policy.indexOf('!') === -1) { const p = s.policy.split(','); const x = p.find(function (y) { return POLIS.indexOf(y) === -1; }); if (x) throw salah('policy'); s.policy = polisi(p); }
    if (menu === 'interface bridge port' && s.bridge && !d['interface bridge'].some(function (b) { return b.name === s.bridge; })) throw salah('bridge');
  }

  function isiMenu(R, menu) { const t = turunan(R)[menu] || []; return R.data[menu].concat(t); }
  function bendera(menu, x) { return (x.disabled === 'yes' ? 'X' : x._sendiri ? '' : '') + (x._D ? 'D' : '') + (menu === 'ip route' ? (x._A ? 'A' : '') + (x._t || '') : '') + (x._R ? 'R' : '') + (x._tetap ? '' : ''); }
  /** Kolom sebuah baris, menurut urutan menunya. */
  function urut(menu, x) { const k = MENU[menu].kolom, n = function (y) { const i = k.indexOf(y); return i === -1 ? 99 : i; }; return Object.keys(x).sort(function (a, b) { return n(a) - n(b); }); }
  function cetak(R, menu, a) {
    const M = MENU[menu], rinci = a.indexOf('detail') !== -1, di = a.indexOf('where'), syarat = di === -1 ? [] : a.slice(di + 1).filter(function (x) { return x !== 'and' && x !== '&&'; });
    if (M.satu) { turunan(R); const i = R.data[menu]; if (menu === 'system clock') { const w = new Date(); i.time = Perintah.jam(w) + ':' + Perintah.dua(w.getSeconds()); i.date = w.toISOString().slice(0, 10); } const l = Math.max.apply(null, Object.keys(i).map(function (k) { return k.length; })); return Object.keys(i).map(function (k) { return kanan(k, l + 2) + ': ' + i[k] + '\n'; }).join(''); }
    let h = isiMenu(R, menu);
    R.nomor = h.slice();
    const nomor = h.map(function (_, i) { return i; }), ambil = nomor.filter(function (i) { return syarat.every(function (s) { const m = /^([\w-]+)(!?=|~)"?(.*?)"?$/.exec(s); if (!m) return true; const v = String(h[i][m[1]] === undefined ? '' : h[i][m[1]]); return m[2] === '~' ? v.indexOf(m[3]) !== -1 : m[2] === '=' ? v === m[3] : v !== m[3]; }); });
    if (a.indexOf('count-only') !== -1) return ambil.length + '\n';
    const f = {};
    ambil.forEach(function (i) { bendera(menu, h[i]).split('').forEach(function (c) { f[c] = true; }); });
    const arti = { X: 'X - disabled', D: 'D - dynamic', R: 'R - RUNNING', A: 'A - ACTIVE', c: 'c - CONNECT', s: 's - STATIC', d: 'd - DHCP' };
    let o = Object.keys(f).length ? 'Flags: ' + Object.keys(f).map(function (c) { return arti[c]; }).join(', ') + '\n' : '';
    if (M.aturan || rinci) {
      ambil.forEach(function (i) {
        const x = h[i];
        const isi = urut(menu, x).filter(function (k) { return k[0] !== '_' && k !== 'comment' && k !== 'disabled' && x[k] !== ''; }).map(function (k) { return k + '=' + (/[\s,!]/.test(x[k]) && k !== 'chain' ? '"' + x[k] + '"' : x[k]); });
        let b = kanan(i, 2) + ' ' + kiri(bendera(menu, x), 3) + (x.comment ? ' ;;; ' + x.comment + '\n      ' : ' '), lebar = 6;
        isi.forEach(function (s) { if (lebar + s.length > 78) { b += '\n      '; lebar = 6; } b += s + ' '; lebar += s.length + 1; });
        o += b + '\n' + (a.indexOf('stats') !== -1 ? '      packets=' + (x._paket || 0) + '\n' : '') + (M.aturan ? '\n' : '');
      });
      return o;
    }
    const kol = M.kolom.filter(function (k) { return ambil.some(function (i) { return h[i][k]; }); });
    if (!ambil.length) return o;
    const lebar = kol.map(function (k) { return Math.max.apply(null, [k.length].concat(ambil.map(function (i) { return String(h[i][k] || '').length; }))); }), lb = Math.max(1, Math.max.apply(null, ambil.map(function (i) { return bendera(menu, h[i]).length; })));
    o += 'Columns: ' + kol.map(function (k) { return k.toUpperCase(); }).join(', ') + '\n' + '#'.padEnd(3) + ' '.repeat(lb + 1) + kol.map(function (k, j) { return kiri(k.toUpperCase(), lebar[j]); }).join('  ').trimEnd() + '\n';
    ambil.forEach(function (i) { const x = h[i]; if (x.comment) o += ';;; ' + x.comment + '\n'; o += kiri(i, 3) + kiri(bendera(menu, x), lb + 1) + kol.map(function (k, j) { return kiri(x[k] === undefined ? '' : x[k], lebar[j]); }).join('  ').trimEnd() + '\n'; });
    return o;
  }
  /** Baris yang dimaksud: nomor dari print terakhir, nama, atau [find …]. */
  function pilihBaris(R, menu, s) {
    const h = R.data[menu], m = /^\[\s*find\s*(.*?)\s*\]$/.exec(s);
    if (m) return isiMenu(R, menu).filter(function (x) { return pecah(m[1].replace(/^where\s+/, '')).every(function (y) { const p = /^([\w-]+)(=|~)(.*)$/.exec(y); return !p || (p[2] === '=' ? String(x[p[1]] || '') === p[3] : String(x[p[1]] || '').indexOf(p[3]) !== -1); }); });
    return s.split(',').map(function (y) {
      const x = /^\d+$/.test(y) ? (R.nomor || isiMenu(R, menu))[Number(y)] : h.find(function (z) { return z.name === y; });
      if (!x || isiMenu(R, menu).every(function (z) { return z !== x && !(z._D && x._D && z.address === x.address); })) throw gagal('no such item (4)');
      return x;
    });
  }
  function ekspor(R, menu) {
    let o = '# ' + new Date().toISOString().slice(0, 19).replace('T', ' ') + ' by RouterOS 7.20\n';
    Object.keys(MENU).filter(function (m) { return (!menu || m === menu || m.indexOf(menu + ' ') === 0) && !MENU[m].baca && !MENU[m].tetap; }).forEach(function (m) {
      const i = R.data[m];
      if (MENU[m].satu) { const b = Object.keys(i).filter(function (k) { return i[k] !== MENU[m].isi[k] && !/^(dynamic|time$|date$)/.test(k); }); if (b.length) o += '/' + m + '\nset ' + b.map(function (k) { return k + '=' + i[k]; }).join(' ') + '\n'; return; }
      const x = i.filter(function (y) { return !y._D && !y._tetap && !(m === 'user' && y.name === 'admin'); });
      if (x.length) o += '/' + m + '\n' + x.map(function (y) { return 'add ' + urut(m, y).filter(function (k) { return k[0] !== '_' && y[k] !== '' && ['network', 'status', 'last-logged-in', 'creation-time', 'password'].indexOf(k) === -1 && !(k === 'address' && m === 'ip dhcp-client') && y[k] !== (MENU[m].awal || {})[k] && !(k === 'disabled' && y[k] === 'no' && !(MENU[m].awal || {}).disabled); }).map(function (k) { return k + '=' + (/\s/.test(y[k]) ? '"' + y[k] + '"' : y[k]); }).join(' ') + '\n'; }).join('');
    });
    return o;
  }

  /** Jalankan satu baris. Hasil { o, e, keluar }. */
  async function jalan(R, baris, os) {
    let s = baris.trim();
    if (!s || s[0] === '#') return { o: '', e: '' };
    if (/^(quit|exit|logout)$/.test(s)) return { o: '', e: '', keluar: true };
    if (s === 'uji' || s === '/uji') return { o: uji(R), e: '' };
    if (s === '?' || s === 'help') {
      const di = R.di ? R.di + ' ' : '', anak = Object.keys(FOLDER).filter(function (m) { return m.indexOf(di) === 0 && m.slice(di.length) && m.slice(di.length).indexOf(' ') === -1; }).map(function (m) { return m.slice(di.length); });
      return { o: (anak.length ? 'Menu: ' + anak.join(', ') + '\n' : '') + (MENU[R.di] ? 'Perintah: print, ' + (MENU[R.di].satu ? 'set' : 'add, set, remove, enable, disable') + ', export\n' + (MENU[R.di].wajib ? 'Wajib saat add: ' + MENU[R.di].wajib.join(', ') + '\n' : '') : '') + 'Lainnya: / (ke menu utama), .. (naik), /ping, /export, uji (periksa dari laptop), quit\n', e: '' };
    }
    if (s === '/') { R.di = ''; return { o: '', e: '' }; }
    if (/^(\.\.\s*)+$/.test(s)) { (s.match(/\.\./g) || []).forEach(function () { R.di = R.di.split(' ').slice(0, -1).join(' '); }); return { o: '', e: '' }; }
    const kolomKe = function (x) { const i = baris.indexOf(x); return i < 0 ? baris.length + 1 : i + x.length + 1 - (x.split('=')[1] || '').length - (x.indexOf('=') > 0 ? 1 : 0); };
    try {
      let di = R.di;
      if (s[0] === '/') { di = ''; s = s.slice(1); }
      const m0 = /^(\S+(?:\/\S+)*)/.exec(s);
      if (m0 && m0[1].indexOf('/') !== -1 && m0[1].indexOf('=') === -1) s = m0[1].replace(/\//g, ' ') + s.slice(m0[1].length);
      const a = pecah(s);
      if (a[0] === '..') { di = di.split(' ').slice(0, -1).join(' '); a.shift(); }
      if (a[0] === 'ping' || (a[0] === 'tool' && a[1] === 'ping')) return { o: await ping(R, a.slice(a[0] === 'ping' ? 1 : 2), os), e: '' };
      // Jalan masuk ke menu; singkatan yang tidak rancu diterima, seperti "ip addr".
      while (a.length && !/=/.test(a[0]) && KATA.indexOf(a[0]) === -1) {
        const awalan = di ? di + ' ' : '', c = Object.keys(FOLDER).filter(function (m) { const t = m.slice(awalan.length); return m.indexOf(awalan) === 0 && t && t.indexOf(' ') === -1 && t.indexOf(a[0]) === 0; });
        const t = c.indexOf(awalan + a[0]) !== -1 ? awalan + a[0] : c.length === 1 ? c[0] : null;
        if (!t) { const k = KATA.filter(function (x) { return x.indexOf(a[0]) === 0; }); if (k.length === 1 && MENU[di]) { a[0] = k[0]; break; } throw gagal((c.length > 1 ? 'ambiguous command name' : 'bad command name') + ' ' + a[0] + ' (line 1 column ' + (baris.indexOf(a[0]) + 1) + ')'); }
        di = t;
        a.shift();
      }
      if (!a.length) { R.di = di; R.nomor = null; return { o: '', e: '' }; }
      const kata = a.shift(), M = MENU[di];
      if (kata === 'export') return { o: ekspor(R, di), e: '' };
      if (di === 'system' && kata === 'reset-configuration') { Object.assign(R, awal()); return { o: 'System configuration will be reset!\n(router kembali kosong)\n', e: '' }; }
      if (di === 'system' && kata === 'reboot') return { o: 'Rebooting...\n(router tiruan menyala lagi; pengaturannya tetap ada)\n', e: '' };
      if (!M) throw gagal('bad command name ' + kata + ' (line 1 column ' + (baris.indexOf(kata) + 1) + ')');
      if (kata === 'print') return { o: cetak(R, di, a), e: '' };
      const d = R.data[di];
      if (M.satu) {
        if (kata !== 'set' || M.baca) throw gagal('bad command name ' + kata + ' (line 1 column ' + (baris.indexOf(kata) + 1) + ')');
        const x = pasangkan(M, a, kolomKe).sifat;
        periksa(R, di, x);
        Object.assign(d, x);
        return { o: '', e: '' };
      }
      if (kata === 'add') {
        if (M.tetap) throw gagal('bad command name add (line 1 column ' + (baris.indexOf('add') + 1) + ')');
        const x = pasangkan(M, a, kolomKe);
        if (x.sisa.length) throw gagal('expected end of command (line 1 column ' + (baris.indexOf(x.sisa[0]) + 1) + ')');
        const kurang = (M.wajib || []).filter(function (k) { return x.sifat[k] === undefined; });
        if (kurang.length) throw gagal('missing value(s) of argument(s) ' + kurang.join(' '));
        const b = Object.assign({}, M.awal, x.sifat);
        periksa(R, di, b);
        if (di === 'ip address' && isiMenu(R, di).some(function (y) { return y.address === b.address && y.interface === b.interface; })) throw gagal('failure: already have such address');
        if (b.name && d.some(function (y) { return y.name === b.name; })) throw gagal('failure: already have ' + (di === 'user' ? 'user with this name' : 'such name'));
        if (di === 'ip dhcp-server' && d.some(function (y) { return y.interface === b.interface; })) throw gagal('failure: can not run on slave interface or interface already has a dhcp server');
        if (di === 'ip dhcp-client' && d.some(function (y) { return y.interface === b.interface; })) throw gagal('failure: dhcp-client on that interface already exists');
        if (di === 'user') b['last-logged-in'] = '';
        if (di === 'ip firewall address-list') b['creation-time'] = new Date().toISOString().slice(0, 16).replace('T', ' ');
        d.push(b);
        R.nomor = null;
        return { o: '', e: '' };
      }
      if (kata === 'find') return { o: '', e: '' };
      const x = pasangkan(M, a, kolomKe), sasaran = x.sifat.numbers || x.sisa[0];
      if (!sasaran) throw gagal('missing value(s) of argument(s) numbers');
      const h = pilihBaris(R, di, sasaran);
      for (const y of h) {
        if (y._D) throw gagal('failure: can not change dynamic item');
        if (kata === 'remove') { if (M.tetap || y._tetap) throw gagal('failure: can not remove builtin item'); if (di === 'user' && y.name === 'admin') throw gagal('failure: can not remove last user with full rights'); d.splice(d.indexOf(y), 1); }
        else if (kata === 'enable' || kata === 'disable') y.disabled = kata === 'enable' ? 'no' : 'yes';
        else if (kata === 'set') { const z = Object.assign({}, y, x.sifat); periksa(R, di, z); Object.assign(y, z); }
        else if (kata === 'comment') y.comment = x.sifat.comment || '';
        else if (kata === 'move') { const ke = Number(x.sifat.destination || x.sisa[1]); d.splice(d.indexOf(y), 1); d.splice(ke, 0, y); }
        else throw gagal('bad command name ' + kata + ' (line 1 column ' + (baris.indexOf(kata) + 1) + ')');
      }
      if (kata === 'remove' || kata === 'move') R.nomor = null;
      return { o: '', e: '' };
    } catch (x) { if (!x.perintah) throw x; return { o: '', e: x.message + '\n' }; }
  }

  async function ping(R, a, os) {
    const p = {};
    a.forEach(function (x) { const m = /^([\w-]+)=(.*)$/.exec(x); if (m) p[m[1]] = m[2]; else p.address = x; });
    const n = p.address, kali = Math.min(10, Number(p.count) || 4), nama = n && angka(n) === null, dns = R.data['ip dns'];
    if (!n) throw gagal('missing value(s) of argument(s) address');
    turunan(R);
    if (nama && !dns.servers && !dns['dynamic-servers']) throw gagal('invalid value for argument address:\n    invalid value of mac-address, mac address required\n    failure: dns name does not exist');
    const ip = nama ? '203.0.113.10' : n, r = ruteKe(R, ip), milik = isiMenu(R, 'ip address').some(function (x) { return x.address.split('/')[0] === ip; }), dekat = r && r._t === 'c';
    const sampai = milik || (r && (dekat ? ip === '192.168.56.1' || ip === '192.168.56.10' || ip === '192.168.56.20' || ip === sewa(R).ip : keluarLewat(R, r) === 'ether1'));
    let o = '  SEQ HOST                                     SIZE TTL TIME       STATUS\n', b = 0;
    for (let i = 0; i < kali; i++) {
      const t = milik ? 60 : dekat ? 700 + Math.random() * 300 : 17000 + Math.random() * 3000;
      if (sampai) { b++; o += kanan(i, 5) + ' ' + kiri(ip, 40) + ' ' + kanan(56, 4) + ' ' + kanan(milik || dekat ? 64 : 57, 3) + ' ' + (t < 1000 ? Math.round(t) + 'us' : Math.floor(t / 1000) + 'ms' + Math.round(t % 1000) + 'us') + '\n'; }
      else o += kanan(i, 5) + ' ' + kiri(r ? ip : '', 40) + ' ' + ' '.repeat(20) + (r ? 'timeout' : 'no route to host') + '\n';
    }
    if (os) await Perintah.tidur(300);
    return o + '    sent=' + kali + ' received=' + b + ' packet-loss=' + Math.round((kali - b) / kali * 100) + '%\n';
  }

  return { awal: awal, jalan: jalan, uji: uji, prompt: function (R) { return '[admin@' + R.data['system identity'].name + '] ' + (R.di ? '/' + R.di : '') + '> '; }, MENU: MENU };
})();
Perintah.daftar.mikrotik = async function (a, os) {
  if (!os.router) os.router = Router.awal();
  os.minta = { mode: 'mikrotik' };
  return '\n  MikroTik RouterOS 7.20 (tiruan)\n\n  internet --- ether1 [router] ether2 --- laptop\n\n  Router ini masih kosong. Ketik ? untuk melihat menu,\n  uji untuk memeriksa dari laptop, quit untuk kembali.\n\n';
};
if (typeof module !== 'undefined') module.exports = Router;
