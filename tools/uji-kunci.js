/* Menjalankan ulang kode di kunci jawaban latihan (Python, C, C++, Java, JavaScript, PHP) dan
   membandingkannya dengan keluaran yang tertulis. Kode SQL dijalankan saat
   ditulis dan tidak diulang di sini karena butuh server MySQL. Bash juga
   dilewati, begitu juga contoh HTML dan CSS yang tidak punya keluaran teks.
   Kode PHP dilewati kalau php tidak ada di PATH.
   Program yang hasilnya memang berubah tiap dijalankan diberi field berubah:
   'urutan' (hanya urutan barisnya), atau regex untuk bagian yang berubah.
   Semua kode berjalan di folder sementara, jadi berkas yang ditulisnya tidak
   tertinggal di repo.
   Jalankan: node tools/uji-kunci.js */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile, spawnSync } = require('child_process');
const { TOPICS } = require('./berkas-data.js').semua();

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'uji-kunci-'));
const BAHASA = ['python', 'c', 'cpp', 'java', 'js'].concat(spawnSync('php', ['-v']).status === 0 ? 'php' : []);
const tugas = [];
let dilewati = 0;
TOPICS.forEach(t => (t.kunci || []).forEach((k, i) => {
  if (!k.kode) return;
  if (!k.belumDijalankan && BAHASA.includes(k.bahasa)) tugas.push({ nama: t.id + ' no. ' + (i + 1), k, berkas: path.join(dir, 'k' + tugas.length) });
  else dilewati++;
}));

/** Bentuk yang dibandingkan: apa adanya, kecuali kunci bertanda berubah. */
function bentuk(teks, berubah) {
  if (!berubah) return teks.trimEnd();
  if (berubah === 'urutan') return teks.trimEnd().split('\n').sort().join('\n');
  return teks.trimEnd().replace(new RegExp(berubah, 'g'), '(berubah)');
}

const jalan = (cmd, arg) => new Promise(r => execFile(cmd, arg, { timeout: 60000, cwd: dir, env: { ...process.env, PYTHONIOENCODING: 'utf-8' } },
  (e, out, err) => r({ gagal: e || err ? String(err || e.message) : '', out: out.replace(/\r/g, '').trimEnd() })));

async function uji({ nama, k, berkas }) {
  let h;
  if (k.bahasa === 'python') {
    fs.writeFileSync(berkas + '.py', k.kode);
    h = await jalan('python', ['-I', berkas + '.py']);
  } else if (['java', 'js', 'php'].includes(k.bahasa)) {
    fs.writeFileSync(berkas + '.' + k.bahasa, k.kode);
    h = await jalan(k.bahasa === 'js' ? process.execPath : k.bahasa, [berkas + '.' + k.bahasa]);
    h.out = h.out.split(berkas + '.php').join('contoh.php');
  } else {
    fs.writeFileSync(berkas + '.' + k.bahasa, k.kode);
    h = await jalan(k.bahasa === 'c' ? 'gcc' : 'g++', ['-Wall', '-Wextra', '-O1', berkas + '.' + k.bahasa, '-o', berkas + '.exe']);
    if (!h.gagal) h = await jalan(berkas + '.exe', []);
  }
  if (h.gagal) return nama + ': ' + h.gagal.slice(0, 300);
  if (bentuk(h.out, k.berubah) !== bentuk(k.keluaran, k.berubah)) return nama + ': keluaran berbeda\n' + h.out;
}

(async function () {
  const salah = [];
  const antre = tugas.slice();
  await Promise.all(Array.from({ length: Math.max(2, Math.floor(os.cpus().length * 0.75)) }, async () => { while (antre.length) { const s = await uji(antre.shift()); if (s) salah.push(s); } }));
  fs.rmSync(dir, { recursive: true, force: true });
  salah.forEach(s => console.log('! ' + s));
  console.log(tugas.length + ' kode dijalankan ulang, ' + dilewati + ' dilewati (SQL, bash, HTML, CSS, dan yang bertanda belum dijalankan).');
  console.log(salah.length ? 'GAGAL: ' + salah.length : 'BERSIH');
  process.exit(salah.length ? 1 : 0);
})();
