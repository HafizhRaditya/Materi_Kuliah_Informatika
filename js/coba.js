/* ============================================================
   coba.js — halaman "Coba kode": menulis dan menjalankan kode
   semua bahasa tanpa memasang apa pun.

     #/coba                  bahasa yang terakhir dipakai
     #/coba/python           lembar kosong satu bahasa
     #/coba/t/queue/python   contoh kode dari sebuah topik
     #/coba/k/queue/3        kunci jawaban latihan nomor 3

   Yang diketik tersimpan otomatis di peramban. Mesinnya di
   js/mesin.js. Dimuat saat dibutuhkan oleh Muat.modul('coba').
   ============================================================ */
const Coba = (function () {
  'use strict';
  const KUNCI = 'asprak:kode';                     // { alamat: { isi: { bahasa: kode }, masukan, waktu } }
  const KUNCI_BAHASA = 'asprak:coba-bahasa';
  const BATAS_DRAF = 80;
  const WEB = ['html', 'css', 'js'];
  const URUTAN = ['python', 'c', 'cpp', 'java', 'csharp', 'js', 'ts', 'html', 'php', 'sql', 'bash', 'kotlin', 'dart', 'go', 'rust'];

  /** Lembar awal tiap bahasa: pendek, langsung jalan, dan menunjukkan cara membaca masukan. */
  const AWAL = {
    python: { kode: 'nama = input("Siapa namamu? ")\nprint(f"Halo, {nama}!")\n\nfor i in range(1, 6):\n    print(i, "kuadratnya", i ** 2)\n', masukan: 'Budi' },
    c: { kode: '#include <stdio.h>\n\nint main(void) {\n    int n;\n    scanf("%d", &n);\n\n    for (int i = 1; i <= n; i++) {\n        printf("%d kuadratnya %d\\n", i, i * i);\n    }\n    return 0;\n}\n', masukan: '5' },
    cpp: { kode: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nilai = {80, 75, 92};\n    int jumlah = 0;\n\n    for (int n : nilai) jumlah += n;\n    cout << "Rata-rata: " << double(jumlah) / nilai.size() << endl;\n}\n' },
    java: { kode: 'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> nama = List.of("Ani", "Budi", "Citra");\n\n        for (String n : nama) {\n            System.out.println("Halo, " + n + "!");\n        }\n    }\n}\n' },
    csharp: { kode: 'using System;\nusing System.Linq;\n\nclass Program {\n    static void Main() {\n        int[] nilai = { 80, 75, 92 };\n\n        Console.WriteLine($"Tertinggi: {nilai.Max()}");\n        Console.WriteLine($"Rata-rata: {nilai.Average():F2}");\n    }\n}\n' },
    js: { kode: 'const nilai = [80, 75, 92];\nconst rata = nilai.reduce((a, b) => a + b) / nilai.length;\n\nconsole.log("Rata-rata:", rata.toFixed(2));\nconsole.log("Lulus:", nilai.filter(n => n >= 80));\n' },
    ts: { kode: 'interface Mahasiswa {\n  nama: string;\n  ipk: number;\n}\n\nfunction sapa(m: Mahasiswa): string {\n  return `${m.nama} punya IPK ${m.ipk.toFixed(2)}`;\n}\n\nconsole.log(sapa({ nama: "Budi", ipk: 3.5 }));\n' },
    html: { isi: {
      html: '<h1>Halo!</h1>\n<p>Klik tombolnya.</p>\n<button id="tombol">Sudah 0 kali</button>\n',
      css: 'body { font-family: system-ui, sans-serif; }\n\nbutton {\n  padding: 10px 18px;\n  border: 0;\n  border-radius: 8px;\n  background: #0b7558;\n  color: white;\n}\n',
      js: 'let n = 0;\nconst tombol = document.querySelector("#tombol");\n\ntombol.addEventListener("click", () => {\n  n++;\n  tombol.textContent = "Sudah " + n + " kali";\n  console.log("diklik", n);\n});\n' } },
    php: { kode: '<?php\n$nama = $_GET["nama"] ?? "";\n?>\n<form>\n  <label>Nama <input name="nama" value="<?= htmlspecialchars($nama) ?>"></label>\n  <button>Kirim</button>\n</form>\n\n<?php if ($nama !== ""): ?>\n  <p>Halo, <strong><?= htmlspecialchars($nama) ?></strong>!</p>\n<?php endif; ?>\n' },
    sql: { kode: 'USE akademik;\nSHOW TABLES;\n\nSELECT m.nama, mk.nama_mk, k.nilai\nFROM krs k\nJOIN mahasiswa m ON m.nim = k.nim\nJOIN mata_kuliah mk ON mk.kode_mk = k.kode_mk\nORDER BY m.nama;\n' },
    bash: { kode: '#!/bin/bash\n\nmkdir -p latihan\nfor i in 1 2 3; do\n  echo "baris $i" >> latihan/catatan.txt\ndone\n\nls -l latihan\ncat latihan/catatan.txt | wc -l\n' },
    kotlin: { kode: 'data class Mahasiswa(val nama: String, val ipk: Double)\n\nfun main() {\n    val daftar = listOf(Mahasiswa("Ani", 3.8), Mahasiswa("Budi", 3.2))\n\n    daftar.filter { it.ipk >= 3.5 }\n        .forEach { println("${it.nama} cumlaude") }\n}\n' },
    dart: { kode: 'class Mahasiswa {\n  final String nama;\n  final double ipk;\n  Mahasiswa(this.nama, this.ipk);\n}\n\nvoid main() {\n  final daftar = [Mahasiswa("Ani", 3.8), Mahasiswa("Budi", 3.2)];\n\n  for (final m in daftar) {\n    print("${m.nama}: ${m.ipk}");\n  }\n}\n' },
    go: { kode: 'package main\n\nimport "fmt"\n\nfunc main() {\n\tnilai := []int{80, 75, 92}\n\tjumlah := 0\n\n\tfor _, n := range nilai {\n\t\tjumlah += n\n\t}\n\tfmt.Printf("Rata-rata: %.2f\\n", float64(jumlah)/float64(len(nilai)))\n}\n' },
    rust: { kode: 'fn main() {\n    let nilai = vec![80, 75, 92];\n    let jumlah: i32 = nilai.iter().sum();\n\n    println!("Rata-rata: {:.2}", jumlah as f64 / nilai.len() as f64);\n}\n' }
  };

  let A = null;                                    // alat dari app.js
  let kini = null;                                 // { alamat, bahasa, web, berkas, asli, aktif, masukan, asliMasukan }
  let jamSimpan = 0;

  /* ---------- Draf ---------- */
  function draf() { return A.ambil(KUNCI, {}); }
  function simpanDraf() {
    clearTimeout(jamSimpan);
    if (!kini) return;
    const d = draf();
    const sama = Object.keys(kini.asli).every(function (b) { return kini.asli[b] === kini.berkas[b]; }) && kini.masukan === kini.asliMasukan;
    if (sama) delete d[kini.alamat];
    else d[kini.alamat] = { isi: kini.berkas, masukan: kini.masukan, waktu: Date.now() };
    const urut = Object.keys(d).sort(function (a, b) { return d[b].waktu - d[a].waktu; });
    urut.slice(BATAS_DRAF).forEach(function (k) { delete d[k]; });
    A.simpan(KUNCI, d);
  }

  /* ---------- Menyusun isi dari alamat ---------- */
  /** { judul, kembali, bahasa, daftarBahasa, isi, masukan, harap } atau null; butuh topik yang sudah termuat. */
  function bahan(h) {
    const p = h.replace(/^#\/coba\/?/, '').split('/');
    if (p[0] === 't' || p[0] === 'k') {
      const t = A.topik(p[1]);
      if (!t) return null;
      if (t.belum) return { muat: t };
      if (p[0] === 'k') {
        const k = (t.kunci || {})[p[2] - 1];
        if (!k || !k.kode || !LANGS[k.bahasa]) return null;
        return { judul: 'Kunci latihan ' + p[2] + ': ' + t.judul, topik: t, bahasa: k.bahasa, isi: satu(k.bahasa, k.kode), masukan: k.masukan || '', harap: k.keluaran, awal: t.kunciData };
      }
      const ada = URUTAN_BAHASA.filter(function (b) { return t.kode[b]; });
      const b = ada.indexOf(p[2]) !== -1 ? p[2] : ada[0];
      const web = t.kode.html && !/<\?/.test(t.kode.html) && WEB.indexOf(b) !== -1 && (b !== 'js' || /\b(document|window)\./.test(t.kode.js));
      const isi = {};
      if (web) WEB.forEach(function (x) { isi[x] = t.kode[x] || ''; }); else isi[b] = t.kode[b];
      return { judul: t.judul, topik: t, bahasa: b, daftarBahasa: ada, isi: isi, masukan: (t.masukan || {})[b] || '', harap: t.output };
    }
    const b = p[0] || A.ambil(KUNCI_BAHASA, 'python');
    if (b === 'css') return bahan('#/coba/html');
    const a = AWAL[b];
    if (!a) return p[0] ? null : bahan('#/coba/python');
    return { judul: 'Coba kode', bebas: true, bahasa: b, isi: a.isi || satu(b, a.kode), masukan: a.masukan || '' };
  }
  function satu(b, kode) {
    if (b === 'html' || b === 'css') { const o = { html: '', css: '', js: '' }; o[b] = kode; return o; }
    const o = {}; o[b] = kode; return o;
  }

  function namaBerkas(b) { return b === 'html' ? 'index.html' : b === 'css' && kini.web ? 'gaya.css' : b === 'js' && kini.web ? 'skrip.js' : b === 'php' ? 'index.php' : LANGS[b].file; }

  /* ---------- Halaman ---------- */
  function halaman(h) {
    const x = bahan(h);
    if (!x || x.muat) return x;
    const alamat = x.bebas ? x.bahasa : h.replace(/^#\/coba\//, '').split('/').slice(0, 2).join('/') + '/' + (h.indexOf('#/coba/k/') === 0 ? h.split('/')[4] : x.bahasa);
    if (x.bebas) A.simpan(KUNCI_BAHASA, x.bahasa);
    const lama = draf()[alamat];
    const web = 'html' in x.isi;
    kini = {
      alamat: alamat, bahasa: web ? 'html' : x.bahasa, web: web, asli: x.isi, aktif: web && x.isi[x.bahasa] ? x.bahasa : Object.keys(x.isi)[0],
      berkas: Object.assign({}, x.isi, lama && lama.isi), asliMasukan: x.masukan, masukan: lama ? lama.masukan || '' : x.masukan, awal: x.awal
    };
    const b = kini.bahasa;
    const tab = (x.bebas ? URUTAN : x.daftarBahasa || []).map(function (y) {
      const alamatTab = x.bebas ? '#/coba/' + y : '#/coba/t/' + x.topik.id + '/' + y;
      const pilih = y === (x.bebas ? b : x.bahasa);
      return '<a class="lang-tab" href="' + alamatTab + '"' + (pilih ? ' aria-current="page"' : '') + '>' + esc(x.bebas && y === 'html' ? 'HTML, CSS, JS' : LANGS[y].nama) + '</a>';
    }).join('');
    const larangan = Jalankan.halangan(b, kini.berkas[b] || '');

    return {
      judul: x.bebas ? 'Coba ' + (web ? 'HTML' : LANGS[b].nama) : 'Coba: ' + x.judul,
      html: '<div class="coba"><header class="coba-kepala">' +
        A.remah(x.topik ? [[x.topik.judul, '#/t/' + x.topik.id], ['Coba kode']] : [['Coba kode']]) +
        '<h1>' + esc(x.judul) + '</h1></header>' +
        (tab ? '<nav class="lang-tabs" aria-label="Bahasa">' + tab + '</nav>' : '') +
        '<div class="coba-alat"><button type="button" class="btn btn-utama" data-coba="jalan" title="Ctrl + Enter">' + ikon('jalan') + 'Jalankan</button>' +
          '<button type="button" class="btn" data-coba="henti" hidden>' + ikon('henti') + 'Hentikan</button>' +
          '<button type="button" class="btn" data-coba="ulang">' + ikon('ulang') + 'Kembalikan</button>' +
          '<button type="button" class="btn" data-coba="salin">' + ikon('salin') + 'Salin</button>' +
          '<button type="button" class="btn" data-coba="unduh">' + ikon('unduh') + 'Unduh</button>' +
          '<span class="coba-ket" id="cobaMesin"></span></div>' +
        '<div class="coba-isi"><section class="coba-kiri" aria-label="Kode">' +
          '<div class="coba-berkas" role="tablist" aria-label="Berkas">' + Object.keys(kini.berkas).map(function (y) {
            return '<button type="button" role="tab" data-berkas="' + y + '" aria-selected="' + (y === kini.aktif) + '">' + esc(namaBerkas(y)) + '</button>';
          }).join('') + '</div>' +
          '<div class="sunting"><pre class="sunting-no" aria-hidden="true"></pre><div class="sunting-isi"><pre class="sunting-warna" aria-hidden="true"><code></code></pre>' +
            '<textarea spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" aria-label="Kode. Ctrl dan Enter untuk menjalankan. Tekan Esc lalu Tab untuk keluar dari kotak ini."></textarea></div></div>' +
          '<div class="coba-masukan" id="cobaMasukan"' + (Jalankan.butuhMasukan(b, kini.berkas[b] || '') || kini.masukan ? '' : ' hidden') + '><label for="masukanKode">Masukan program, satu jawaban per baris</label>' +
            '<textarea id="masukanKode" rows="3" spellcheck="false" autocapitalize="off">' + esc(kini.masukan) + '</textarea></div>' +
        '</section><section class="coba-kanan" aria-label="Hasil"><div class="coba-berkas"><span>Hasil</span><span class="coba-status" role="status"></span></div>' +
          '<div class="coba-hasil" id="cobaHasil"><p class="coba-kosong">' + (larangan ? esc(larangan) + ' Kamu tetap bisa mengubah dan menyalinnya.' : 'Klik <strong>Jalankan</strong> untuk melihat hasilnya di sini.') + '</p></div></section></div>' +
        (x.harap ? '<details class="bantu"><summary>Contoh keluaran dari materi</summary><div class="bantu-isi"><pre class="out">' + esc(x.harap) + '</pre></div></details>' : '') +
        (x.bebas ? contohMateri(b) : '') + '</div>'
    };
  }

  /** Pilihan contoh dari materi yang punya kode bahasa ini, dikelompokkan per mata kuliah. */
  function contohMateri(b) {
    const cari = b === 'html' ? 'html' : b;
    const grup = KATEGORI.map(function (k) {
      const isi = A.topikKategori(k.id).filter(function (t) { return A.bahasaTopik(t).indexOf(cari) !== -1; });
      return isi.length ? '<optgroup label="' + esc(Jurusan.kat(k.id).nama) + '">' + isi.map(function (t) { return '<option value="' + t.id + '">' + esc(t.judul) + '</option>'; }).join('') + '</optgroup>' : '';
    }).join('');
    return grup ? '<div class="coba-contoh"><label for="contohKode">Buka contoh ' + esc(LANGS[cari].nama) + ' dari materi</label>' +
      '<select id="contohKode" data-bahasa="' + cari + '"><option value="">Pilih topik…</option>' + grup + '</select></div>' : '';
  }

  /* ---------- Editor ---------- */
  const $ = function (s) { return A.main.querySelector(s); };
  function kotak() { return $('.sunting textarea'); }

  function warnai() {
    const ta = kotak();
    // Baris kosong di ujung ditambahkan supaya tinggi lapisan warnanya sama dengan kotak ketik.
    $('.sunting-warna code').innerHTML = hl(ta.value, kini.aktif) + '\n';
    const n = ta.value.split('\n').length;
    const no = $('.sunting-no');
    if (Number(no.dataset.n) !== n) {
      no.dataset.n = n;
      no.textContent = Array.from({ length: n }, function (_, i) { return i + 1; }).join('\n');
    }
  }
  function geser() {
    const ta = kotak();
    $('.sunting-warna').style.transform = 'translate(' + -ta.scrollLeft + 'px,' + -ta.scrollTop + 'px)';
    $('.sunting-no').style.transform = 'translateY(' + -ta.scrollTop + 'px)';
  }
  function bukaBerkas(b) {
    kini.aktif = b;
    A.main.querySelectorAll('[data-berkas]').forEach(function (x) { x.setAttribute('aria-selected', String(x.dataset.berkas === b)); });
    const ta = kotak();
    ta.value = kini.berkas[b];
    ta.scrollTop = ta.scrollLeft = 0;
    warnai();
    geser();
  }

  /** Sisipkan teks seperti diketik, supaya Ctrl+Z tetap bekerja. */
  function ketik(teks) { if (!document.execCommand('insertText', false, teks)) { const ta = kotak(); ta.setRangeText(teks, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input', { bubbles: true })); } }

  let lepasTab = false;                            // Esc lalu Tab: keluar dari editor lewat papan ketik
  function tombol(e) {
    const ta = e.target;
    if (!ta.closest || !ta.closest('.sunting')) return;
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); jalan(); return; }
    if (e.key === 'Escape') { lepasTab = true; return; }
    if (e.key === 'Tab' && !lepasTab) {
      e.preventDefault();
      const satuan = kini.aktif === 'go' ? '\t' : WEB.indexOf(kini.aktif) !== -1 || kini.aktif === 'ts' || kini.aktif === 'dart' ? '  ' : '    ';
      const awal = ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1;
      if (ta.selectionStart === ta.selectionEnd && !e.shiftKey) { ketik(satuan); return; }
      let akhir = ta.value.indexOf('\n', ta.selectionEnd - (ta.selectionEnd > ta.selectionStart ? 1 : 0));
      if (akhir === -1) akhir = ta.value.length;
      const baru = ta.value.slice(awal, akhir).split('\n').map(function (b) {
        return e.shiftKey ? b.replace(new RegExp('^(\\t| {1,' + Math.max(satuan.length, 2) + '})'), '') : b ? satuan + b : b;
      }).join('\n');
      ta.setSelectionRange(awal, akhir);
      ketik(baru);
      ta.setSelectionRange(awal, awal + baru.length);
      return;
    }
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      const awal = ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1;
      const baris = ta.value.slice(awal, ta.selectionStart);
      const inden = /^[ \t]*/.exec(baris)[0];
      const naik = /[{([]\s*$/.test(baris) || (kini.aktif === 'python' && /:\s*(#.*)?$/.test(baris)) || (kini.aktif === 'bash' && /\b(then|do|else)\s*$/.test(baris));
      if (inden || naik) { e.preventDefault(); ketik('\n' + inden + (naik ? (/\t/.test(inden) || kini.aktif === 'go' ? '\t' : WEB.indexOf(kini.aktif) !== -1 || kini.aktif === 'ts' || kini.aktif === 'dart' ? '  ' : '    ') : '')); }
    }
    if (e.key !== 'Shift') lepasTab = false;
  }

  /* ---------- Menjalankan ---------- */
  function status(s) { const el = $('.coba-status'); if (el) el.textContent = s; }
  function sibuk(ya) {
    const j = $('[data-coba="jalan"]');
    if (!j) return;
    j.hidden = ya;
    $('[data-coba="henti"]').hidden = !ya;
  }

  /** Skrip kecil di dalam bingkai: meneruskan console, galat, dan (untuk PHP) formulir ke halaman ini. */
  function pengantar(php) {
    return '<script>(function(){var k=function(o){parent.postMessage(Object.assign({coba:1},o),"*")};' +
      'var r=function(x){try{return typeof x==="string"?x:x instanceof Error?String(x):x instanceof Node?"<"+x.nodeName.toLowerCase()+">":JSON.stringify(x)===undefined?String(x):JSON.stringify(x)}catch(e){return String(x)}};' +
      '["log","info","warn","error","debug"].forEach(function(n){var a=console[n];console[n]=function(){a.apply(console,arguments);k({log:Array.prototype.map.call(arguments,r).join(" "),jenis:n})}});' +
      'addEventListener("error",function(e){k({log:e.message+(e.lineno?"":""),jenis:"error"})});addEventListener("unhandledrejection",function(e){k({log:String(e.reason),jenis:"error"})});' +
      (php ? 'addEventListener("submit",function(e){e.preventDefault();var f=e.target,d=new FormData(f);if(e.submitter&&e.submitter.name)d.append(e.submitter.name,e.submitter.value);' +
        'var q=new URLSearchParams();d.forEach(function(v,n){if(typeof v==="string")q.append(n,v)});var u=(f.getAttribute("action")||"").split("?")[1]||"";k({cara:(f.getAttribute("method")||"get").toUpperCase(),isi:q.toString(),tanya:u})});' +
        'addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href");if(/^#/.test(h))return;e.preventDefault();if(/^(\\?|(\\.\\/|\\/)?(index\\.php)?(\\?|$))/.test(h))k({cara:"GET",isi:h.split("?")[1]||""})});'
        : 'addEventListener("submit",function(e){e.preventDefault()});') + '})();</scr' + 'ipt>';
  }
  function bingkai(isi, php) {
    const f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-scripts allow-forms allow-modals');
    f.title = 'Hasil halaman';
    f.srcdoc = pengantar(php) + isi;
    return f;
  }

  function wadah() {
    const h = $('#cobaHasil');
    h.innerHTML = '<pre class="out" tabindex="0" aria-label="Keluaran" hidden></pre>';
    const pre = h.firstChild;
    const tambah = function (teks, kelas) {
      pre.hidden = false;
      const diBawah = pre.scrollHeight - pre.scrollTop - pre.clientHeight < 40;
      if (kelas) { const s = document.createElement('span'); s.className = kelas; s.textContent = teks; pre.append(s); } else pre.append(teks);
      if (diBawah) pre.scrollTop = pre.scrollHeight;
    };
    return { h: h, pre: pre, tambah: tambah };
  }

  function jalan(permintaan) {
    simpanDraf();
    const b = kini.bahasa;
    const w = wadah();
    const awal = performance.now();
    // Di layar sempit hasilnya ada di bawah editor.
    if (w.h.getBoundingClientRect().top > innerHeight - 160) $('.coba-kanan').scrollIntoView({ block: 'start', behavior: A.bolehGerak() ? 'smooth' : 'auto' });

    if (kini.web) {
      Jalankan.hentikan();
      w.h.prepend(bingkai(Jalankan.dokumen(kini.berkas)));
      w.pre.classList.add('konsol');
      status('');
      return;
    }
    const kode = kini.berkas[b];
    let gagal = false;
    let html = '';
    sibuk(true);
    status('Menyiapkan…');
    const selesai = function () {
      sibuk(false);
      if (b === 'php') tampilPhp(w, html);
      const ms = Math.round(performance.now() - awal);
      status(gagal ? 'Berhenti karena galat' : 'Selesai dalam ' + (ms < 1000 ? ms + ' ms' : (ms / 1000).toFixed(1).replace('.', ',') + ' detik'));
      if (w.pre.hidden && b !== 'php') w.tambah('Program selesai tanpa menampilkan apa pun.', 'coba-redup');
    };
    Muat.modul('mesin').then(function () {
      const ket = $('#cobaMesin');
      if (ket) ket.textContent = Mesin.ket(b, kode);
      return Mesin.jalan(Object.assign({ bahasa: b, kode: kode, masukan: kini.masukan, awal: kini.awal }, permintaan && permintaan.cara ? permintaan : {}), {
        status: status,
        teks: function (s) { if (b === 'php') html += s; else w.tambah(s); },
        galat: function (s) { gagal = true; w.tambah(s + '\n', 'jalan-galat'); },
        catatan: function (s, rapat) { w.tambah((rapat ? '' : '\n') + s + '\n', 'coba-redup'); },
        berhenti: function () { sibuk(false); },
        alihkan: function (tanya, lompat) { jalan({ cara: 'GET', isi: tanya, lompat: lompat }); },
        tabel: function (d) { tampilTabel(w.h, d); }
      });
    }).then(function (h) { if (!h || !h.dialihkan) selesai(); }, function (e) {
      if (e && e.name === 'AbortError') return;
      gagal = true;
      w.tambah(e.message, 'jalan-galat');
      sibuk(false);
      status('Belum bisa dijalankan');
    });
  }

  /** Keluaran PHP: halaman jadinya, dan teks mentahnya kalau diminta. */
  function tampilPhp(w, html) {
    if (!/<[a-z!][^>]*>/i.test(html)) { if (html) w.pre.prepend(html), w.pre.hidden = false; else if (w.pre.hidden) w.tambah('Program selesai tanpa menampilkan apa pun.', 'coba-redup'); return; }
    const gaya = '<style>body{font-family:system-ui,sans-serif;margin:16px;background:#fff;color:#243037}</style>';
    const f = bingkai(gaya + html, true);
    const mentah = document.createElement('details');
    mentah.className = 'coba-mentah';
    mentah.innerHTML = '<summary>Lihat HTML yang dikirim PHP</summary><pre class="out">' + hl(html, 'html') + '</pre>';
    w.h.prepend(f);
    w.h.append(mentah);
  }

  /** Isi database setelah skripnya selesai, supaya nama tabel dan kolomnya mudah dilihat. */
  function tampilTabel(h, d) {
    const milik = d.isi.filter(function (t) { return t.db === d.db; });
    if (!milik.length) return;
    const el = document.createElement('details');
    el.className = 'coba-mentah';
    el.innerHTML = '<summary>Isi database ' + esc(d.db) + ': ' + milik.length + ' tabel</summary><div class="coba-tabel">' +
      milik.map(function (t) { return '<p><strong>' + esc(t.nama) + '</strong>, ' + t.baris + ' baris<br><code>' + esc(t.kolom.join(', ')) + '</code></p>'; }).join('') + '</div>';
    h.append(el);
  }

  function henti() {
    if (typeof Mesin !== 'undefined') Mesin.henti(); else Jalankan.hentikan();
    sibuk(false);
    status('Dihentikan');
  }

  /* ---------- Kejadian ---------- */
  function klik(e) {
    const bk = e.target.closest('[data-berkas]');
    if (bk) { bukaBerkas(bk.dataset.berkas); return; }
    const t = e.target.closest('[data-coba]');
    if (!t || !kini) return;
    const apa = t.dataset.coba;
    if (apa === 'jalan') jalan();
    else if (apa === 'henti') henti();
    else if (apa === 'salin') A.salin(kini.berkas[kini.aktif]);
    else if (apa === 'unduh') {
      const nama = namaBerkas(kini.aktif);
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([kini.berkas[kini.aktif]], { type: 'text/plain' }));
      a.download = nama;
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
      A.pesan('Diunduh: ' + nama);
    } else if (apa === 'ulang') {
      const beda = kini.berkas[kini.aktif] !== kini.asli[kini.aktif];
      if (!beda) { A.pesan('Kodenya belum kamu ubah'); return; }
      kotak().focus();
      kotak().select();
      ketik(kini.asli[kini.aktif]);                // lewat ketikan, jadi masih bisa dibatalkan dengan Ctrl+Z
      A.pesan('Kode dikembalikan. Tekan Ctrl+Z kalau ingin membatalkan.');
    }
  }

  function masuk(e) {
    if (!kini) return;
    if (e.target.id === 'masukanKode') kini.masukan = e.target.value;
    else if (e.target.closest('.sunting')) {
      kini.berkas[kini.aktif] = e.target.value;
      warnai();
      geser();
      if (!kini.web && Jalankan.butuhMasukan(kini.bahasa, e.target.value)) $('#cobaMasukan').hidden = false;
    } else return;
    clearTimeout(jamSimpan);
    jamSimpan = setTimeout(simpanDraf, 500);
  }

  return {
    KUNCI: KUNCI, halaman: halaman, AWAL: AWAL,
    /** Dipanggil setelah halamannya digambar. */
    siap: function () {
      const x = kini;
      bukaBerkas(kini.aktif);
      kotak().addEventListener('scroll', geser);
      // Tempat jalannya ditulis sebelum tombol Jalankan ditekan: sebagian bahasa dikirim ke server.
      if (!kini.web) Muat.modul('mesin').then(function () { if (kini === x) $('#cobaMesin').textContent = Mesin.ket(x.bahasa, x.berkas[x.bahasa]); }, function () {});
    },
    tinggalkan: function () {
      if (!kini) return;
      simpanDraf();
      if (typeof Mesin !== 'undefined') Mesin.henti();
      kini = null;
    },
    pasang: function (alat) {
      A = alat;
      A.main.addEventListener('click', klik);
      A.main.addEventListener('input', masuk);
      A.main.addEventListener('keydown', tombol);
      A.main.addEventListener('change', function (e) {
        if (e.target.id === 'contohKode' && e.target.value) location.hash = '#/coba/t/' + e.target.value + '/' + e.target.dataset.bahasa;
      });
      window.addEventListener('pagehide', simpanDraf);
      window.addEventListener('message', function (e) {
        const f = kini && $('#cobaHasil iframe');
        if (!f || e.source !== f.contentWindow || !e.data || !e.data.coba) return;
        const d = e.data;
        if (d.log !== undefined) {
          const pre = $('#cobaHasil pre.out');
          pre.hidden = false;
          const s = document.createElement('span');
          if (d.jenis === 'error') s.className = 'jalan-galat';
          s.textContent = String(d.log).slice(0, 5000) + '\n';
          if (pre.childNodes.length < 1000) pre.append(s);
          pre.scrollTop = pre.scrollHeight;
        } else if (kini.bahasa === 'php' && (d.cara === 'GET' || d.cara === 'POST')) jalan({ cara: d.cara, isi: String(d.isi || ''), tanya: String(d.tanya || '') });
      });
    }
  };
})();
