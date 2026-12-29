/* ============================================================
   neuro-fuzzy.js — materi Neuro Fuzzy
   (IF21B09, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - Jang (1993), ANFIS: Adaptive-Network-Based Fuzzy
       Inference System
     - Jang, Sun & Mizutani, Neuro-Fuzzy and Soft Computing
     - Chiu (1994), Fuzzy Model Identification Based on Cluster
       Estimation
     - Wang & Mendel (1992), Generating Fuzzy Rules by Learning
       from Examples
     - Nauck & Kruse, NEFCLASS

   Himpunan fuzzy, Mamdani, Sugeno, dan fuzzy c-means sudah ada
   di Logika Fuzzy; perceptron, backpropagation, dan optimizer
   sudah ada di Jaringan Syaraf Tiruan; di sini tidak diulang.

   Semua contoh ditulis dengan Python murni tanpa pustaka
   tambahan, dan isi `output` disalin dari hasil eksekusinya.
   Percobaan di "Dari Proyekku" dijalankan ulang untuk catatan
   ini memakai data dan kasus praktikum Kecerdasan Buatan;
   percobaan itu bukan bagian dari tugas aslinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Ragam Neuro-Fuzzy: Fuzzy ART, NEFCON, GARIC & Genetik
   ============================================================ */

TOPICS.push({
  id: 'nf-neuron',
  judul: 'Neuron Fuzzy & Jenis Sistem Hibrida',
  kategori: 'nf',
  tag: ['neuro-fuzzy', 'neuron fuzzy', 'sistem hibrida', 't-norm', 'soft computing', 'keterbacaan', 'logika fuzzy'],
  ringkas: 'Neuron yang menghitung DAN dan ATAU alih-alih menjumlah, sehingga setelah dilatih bobotnya bisa dibaca kembali sebagai aturan.',

  fungsi: `**Menggabungkan dua kelebihan: belajar dari data seperti jaringan saraf, dan bisa dibaca seperti sistem fuzzy.**

Terpakai di:

- **Pengendali yang menyesuaikan diri** — suhu, tekanan, kecepatan motor
- **Prediksi yang harus dijelaskan** — alasan di balik keputusan
- **Data sedikit, pakar tersedia** — mulai dari aturan, lalu disetel
- **Memeriksa pengetahuan pakar** — apakah datanya setuju?`,

  feynman: {
    inti: `Ada dua cara mengajari orang memasak. Cara pertama: beri **resep**. Jelas dan bisa dibaca, tetapi "api sedang" itu seberapa? Cara kedua: suruh mencoba seratus kali. Hasilnya enak, tetapi kalau ditanya caranya, ia hanya bisa menjawab "ya begitu saja".

Neuro-fuzzy menggabungkannya. Mulai dari resep, lalu cobalah berkali-kali dan geser sedikit arti "api sedang" sampai hasilnya pas. Di akhir, kamu tetap punya **resep yang bisa dibaca**, dengan takaran yang sudah terbukti.

Supaya itu mungkin, bagian dalamnya tidak boleh sembarang penjumlahan. Setiap bagian harus tetap berarti "jika ini dan itu".`,
    istilah: [
      { awam: 'gabungan jaringan saraf dan logika fuzzy', teknis: 'sistem neuro-fuzzy' },
      { awam: 'neuron yang menghitung DAN atau ATAU', teknis: 'neuron fuzzy (logic neuron)' },
      { awam: 'rumus DAN untuk derajat 0 sampai 1', teknis: 't-norm' },
      { awam: 'rumus ATAU untuk derajat 0 sampai 1', teknis: 's-norm (t-conorm)' },
      { awam: 'keluarga metode yang menerima ketidakpastian', teknis: 'soft computing' }
    ],
    uji: [
      'Kenapa bobot jaringan saraf biasa sulit dibaca sebagai aturan?',
      'Kenapa bobot 0 pada neuron DAN berarti masukannya diabaikan?',
      'Apa bedanya sistem yang bekerja sama dan sistem yang menyatu?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung neuron DAN dan ATAU, membaca bobotnya, dan memilih bentuk hibrida yang cocok.',
    alat: ['Python', 'Data dengan aturan yang bisa ditebak', 'Dasar fuzzy dan jaringan saraf'],
    langkah: [
      { judul: 'Tentukan apa yang harus terbaca',
        isi: `Kalau tidak ada yang perlu dijelaskan, jaringan biasa mungkin cukup.` },
      { judul: 'Pilih rumus DAN dan ATAU yang mulus',
        isi: `Perkalian lebih mudah dilatih daripada nilai terkecil, karena turunannya ada di mana-mana.` },
      { judul: 'Batasi bobotnya di 0 sampai 1',
        isi: `Lewatkan parameter bebas ke fungsi sigmoid.` },
      { judul: 'Latih dari beberapa titik awal',
        isi: `Bentuknya berkelok, jadi satu percobaan bisa macet.` },
      { judul: 'Baca bobotnya',
        isi: `Mendekati 1 berarti syarat, mendekati 0 berarti diabaikan. Yang di tengah berarti belum jelas.` }
    ],
    cek: [
      'Bobot akhir mendekati 0 atau 1',
      'Aturan yang terbaca masuk akal',
      'Diuji pada data baru',
      'Dibandingkan dengan aturan pakar tanpa latihan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — jaringan yang menemukan aturannya sendiri',

  konsep: `
**Kenapa digabung**

| | Sistem fuzzy | Jaringan saraf |
|---|---|---|
| sumber pengetahuan | pakar | data |
| bisa dijelaskan | ya | sulit |
| menyetel diri | tidak | ya |
| butuh data | sedikit | banyak |

**Neuron DAN**

Setiap masukan x dengan bobot w diubah menjadi 1 − w(1 − x), lalu semuanya dikalikan. Kalau w = 1, hasilnya x: masukan itu **wajib**. Kalau w = 0, hasilnya 1: masukan itu tidak berpengaruh.

**Neuron ATAU**

Kebalikannya: 1 dikurangi hasil kali semua (1 − w·x). Satu masukan yang tinggi sudah cukup.

**Tiga tingkat penggabungan**

- **Bergantian (kooperatif)** — jaringan saraf dipakai sekali untuk menentukan himpunan atau aturan, lalu pergi
- **Berjajar (concurrent)** — keduanya jalan bersama, yang satu mengolah masukan atau keluaran yang lain
- **Menyatu (hibrida)** — sistem fuzzy ditulis sebagai jaringan berlapis dan dilatih langsung; ANFIS termasuk di sini

**Apa yang bisa dilatih**

Bentuk himpunan fuzzy, bagian MAKA, bobot aturan, dan susunan aturannya sendiri. Makin banyak yang dilatih, makin cocok dengan data dan makin besar risiko artinya hilang.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def dan(w, x):
    """Bobot 1 = wajib, bobot 0 = diabaikan."""
    return math.prod(1 - a * (1 - b) for a, b in zip(w, x))`,
      penjelasan: `
**Bagian 1**: datanya dibuat dari aturan tersembunyi "(panas DAN lembap) ATAU malam". Jaringan biasa lebih cocok dengan data latih (0,051 dibanding 0,070), tetapi pada data baru neuron fuzzy sedikit lebih baik (0,073 dibanding 0,081) dengan bobot lebih sedikit. Selisihnya kecil; ini bukan bukti bahwa yang satu selalu menang.

**Bagian 2**: bobotnya menjadi 0,92 ke atas atau 0,04 ke bawah, dan aturannya **terbaca tepat**. "Berangin", yang memang tidak dipakai, mendapat bobot hampir nol.

**Bagian 3**: jaringan biasa mempelajari hal yang sama, tetapi angkanya (1,07; 0,62; −0,1) tidak mengatakan apa-apa kepada pembaca.

**Bagian 4**: aturan pakar tanpa latihan sudah mencapai 0,077. Kalau pakarnya benar, latihan hanya memperhalus.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Neuron fuzzy: bobotnya bisa dibaca kembali
# menjadi kalimat aturan.
# ============================================
import math
import random

NAMA = ["panas", "lembap", "malam", "berangin"]


def asli(x):
    """Aturan tersembunyi: (panas DAN lembap) ATAU malam."""
    return max(min(x[0], x[1]), x[2])


def dan(w, x):
    """Bobot 1 = wajib, bobot 0 = diabaikan."""
    return math.prod(1 - a * (1 - b) for a, b in zip(w, x))


def atau(z):
    return 1 - math.prod(1 - v for v in z)


sig = lambda v: 1 / (1 + math.exp(-v))


def fuzzy(P, x):
    return atau([sig(P[8 + j]) * dan([sig(v) for v in P[4 * j:4 * j + 4]], x)
                 for j in (0, 1)])


def saraf(P, x):
    """Jaringan biasa: 2 neuron tersembunyi, 13 bobot."""
    h = [math.tanh(P[5 * j + 4] + sum(P[5 * j + i] * x[i]
                                      for i in range(4))) for j in (0, 1)]
    return sig(P[10] * h[0] + P[11] * h[1] + P[12])


def galat(f, P, D):
    return sum((f(P, x) - y) ** 2 for x, y in D) / len(D)


def latih(f, n, D, putaran=200, seed=0):
    """Turun gradien; turunannya dihitung dengan selisih."""
    r = random.Random(seed)
    P = [r.uniform(-1, 1) for _ in range(n)]
    m, v = [0] * n, [0] * n
    for t in range(1, putaran + 1):
        e = galat(f, P, D)
        g = []
        for i in range(n):
            P[i] += 1e-5
            g.append((galat(f, P, D) - e) / 1e-5)
            P[i] -= 1e-5
        for i in range(n):                      # Adam
            m[i] = .9 * m[i] + .1 * g[i]
            v[i] = .99 * v[i] + .01 * g[i] ** 2
            P[i] -= .1 * (m[i] / (1 - .9 ** t)) / (
                math.sqrt(v[i] / (1 - .99 ** t)) + 1e-9)
    return P


r = random.Random(1)
titik = lambda n: [(x, asli(x)) for x in
                   ([r.random() for _ in range(4)] for _ in range(n))]
D, U = titik(60), titik(500)
print("1) Dua jenis jaringan, data yang sama")
hasil = {}
for nama, f, n in (("fuzzy", fuzzy, 10), ("saraf biasa", saraf, 13)):
    P = min((latih(f, n, D, seed=s) for s in range(2)),
            key=lambda P: galat(f, P, D))
    hasil[nama] = P
    print(f"  {nama:<12}: {n} bobot, galat latih"
          f" {math.sqrt(galat(f, P, D)):.3f}, data baru"
          f" {math.sqrt(galat(f, P, U)):.3f}")

print("\n2) Membaca bobot neuron fuzzy")
P = hasil["fuzzy"]
for j in (0, 1):
    w = [sig(v) for v in P[4 * j:4 * j + 4]]
    syarat = [n for n, v in zip(NAMA, w) if v > .5]
    print(f"  neuron {j + 1}:", {n: round(v, 2) for n, v in zip(NAMA, w)},
          f"kekuatan {sig(P[8 + j]):.2f}")
    print(f"     JIKA {' DAN '.join(syarat)} MAKA nyala")

print("\n3) Bobot jaringan biasa untuk hal yang sama")
P = hasil["saraf biasa"]
for j in (0, 1):
    print(f"  neuron {j + 1}:", [round(v, 2) for v in P[5 * j:5 * j + 5]])

print("\n4) Sebelum dan sesudah melihat data")
awal = [(3 if n in s else -3) for s in (("panas", "lembap"), ("malam",))
        for n in NAMA] + [3, 3]
print(f"  dari aturan pakar, tanpa latihan: galat"
      f" {math.sqrt(galat(fuzzy, awal, U)):.3f}")`
  },

  output: `1) Dua jenis jaringan, data yang sama
  fuzzy       : 10 bobot, galat latih 0.070, data baru 0.073
  saraf biasa : 13 bobot, galat latih 0.051, data baru 0.081

2) Membaca bobot neuron fuzzy
  neuron 1: {'panas': 0.96, 'lembap': 0.92, 'malam': 0.04, 'berangin': 0.04} kekuatan 0.87
     JIKA panas DAN lembap MAKA nyala
  neuron 2: {'panas': 0.02, 'lembap': 0.02, 'malam': 0.98, 'berangin': 0.03} kekuatan 0.96
     JIKA malam MAKA nyala

3) Bobot jaringan biasa untuk hal yang sama
  neuron 1: [1.07, 0.62, -0.1, -0.03, -1.05]
  neuron 2: [-1.5, -0.86, 2.94, -0.01, -1.09]

4) Sebelum dan sesudah melihat data
  dari aturan pakar, tanpa latihan: galat 0.077`,

  proyek: [
    {
      nama: 'Aturan stok barang sebagai neuron fuzzy (praktikum Kecerdasan Buatan)',
      isi: `Di praktikum KB aku membuat sistem fuzzy Mamdani untuk stok barang. Masukannya empat: barang terjual, permintaan, harga, dan profit. Aturannya enam, misalnya "JIKA terjual tinggi DAN permintaan tinggi DAN harga murah DAN profit tinggi MAKA stok banyak".

Dilihat dari topik ini, sistem itu **sudah** berbentuk jaringan. Setiap aturan adalah satu neuron DAN dengan bobot 1 pada empat syaratnya dan 0 pada yang lain. Bobotnya tidak pernah dilatih; aku menulisnya sendiri dari soal.

Untuk catatan ini kuperiksa seberapa banyak ruang masukannya yang dijangkau enam neuron itu, dengan 50.000 masukan acak yang merata. Hasilnya **71%** masukan tidak menyalakan satu aturan pun, jadi keluarannya tidak ada. Empat masukan dengan tiga himpunan punya 81 kombinasi, dan aku hanya menulis enam.

Itu tidak otomatis salah. Masukan acak memuat hal yang aneh, seperti permintaan rendah dengan profit tertinggi, dan soal praktikumnya memang hanya memberi enam aturan. Tetapi itulah alasan kuat untuk belajar dari data: dari contoh yang benar-benar terjadi, kita tahu aturan mana yang **masih kurang**. Tiga topik berikutnya memakai kasus ini lagi.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai jaringan biasa lalu berharap bobotnya terbaca.',
      kenapa: 'Bobot bebas bertanda apa saja tidak berarti "syarat".',
      benar: 'Batasi bobotnya dan pakai neuron DAN/ATAU.'
    },
    {
      salah: 'Menyatakan neuro-fuzzy pasti lebih akurat.',
      kenapa: 'Di banyak data hasilnya setara.',
      benar: 'Pilih karena keterbacaannya, lalu ukur akurasinya.'
    },
    {
      salah: 'Memakai nilai terkecil sebagai DAN saat melatih dengan gradien.',
      kenapa: 'Hanya satu masukan yang mendapat turunan.',
      benar: 'Pakai perkalian, atau versi mulus dari nilai terkecil.'
    },
    {
      salah: 'Membaca bobot 0,5 sebagai aturan.',
      kenapa: 'Artinya jaringan belum memutuskan.',
      benar: 'Latih lagi atau kurangi neuronnya.'
    }
  ],

  analogi: `Bayangkan **papan sakelar berlabel** dibanding segumpal kabel.

Keduanya bisa menyalakan lampu yang sama. Di papan berlabel, setiap sakelar bertuliskan "dapur" atau "teras", dan kamu bisa melihat mana yang sedang menyala. Di gumpalan kabel, listriknya mengalir dengan benar, tetapi kalau ada yang rusak kamu tidak tahu harus memegang yang mana. Neuro-fuzzy memilih papan berlabel sejak awal, supaya **labelnya tidak perlu ditebak** belakangan.`,

  latihan: [
    'Hitung neuron DAN dengan bobot (1; 0,5) dan masukan (0,8; 0,2) dengan tangan.',
    'Ganti aturan tersembunyinya menjadi "panas DAN (lembap ATAU malam)". Masih bisakah dua neuron DAN mempelajarinya?',
    'Tambahkan derau pada data latih. Kapan aturannya berhenti terbaca?',
    'Mulai latihan dari bobot aturan pakar, bukan acak. Apa yang berubah?'
  ],
  kunci: [
    {
      petunjuk: 'Setiap masukan diubah menjadi 1 − w(1 − x), lalu hasilnya dikalikan.',
      jawab: `- Masukan 1: 1 − 1 × (1 − 0,8) = 1 − 0,2 = **0,8**
- Masukan 2: 1 − 0,5 × (1 − 0,2) = 1 − 0,4 = **0,6**
- Hasil: 0,8 × 0,6 = **0,48**`,
      bahasa: 'python',
      kode: `import math
dan = lambda w, x: math.prod(1 - a * (1 - b) for a, b in zip(w, x)); X = (.8, .2)
for w in ((1, .5), (1, 1), (1, 0), (0, 0)): print(f"bobot {w}: {dan(w, X):.2f}")`,
      keluaran: `bobot (1, 0.5): 0.48
bobot (1, 1): 0.16
bobot (1, 0): 0.80
bobot (0, 0): 1.00`,
      catatan: `**Bandingkan keempatnya.** Bobot 1 membuat masukan kedua yang rendah (0,2) menjatuhkan hasilnya menjadi 0,16. Bobot 0 mengabaikannya. Bobot 0,5 ada di tengah.

**Kesalahan yang paling sering** adalah menghitung w × x seperti di neuron biasa. Pada neuron DAN, bobot berarti "seberapa besar masukan ini **boleh menghalangi**".`
    },
    {
      petunjuk: 'Uraikan dulu: panas DAN (lembap ATAU malam) sama dengan dua syarat DAN yang digabung dengan ATAU.',
      jawab: '**Masih bisa,** karena aturannya sama dengan (panas DAN lembap) ATAU (panas DAN malam). Tepat dua neuron DAN.',
      bahasa: 'python',
      kode: `import math, random
NAMA = ["panas", "lembap", "malam", "berangin"]; sig = lambda v: 1 / (1 + math.exp(-v)); dan = lambda w, x: math.prod(1 - a * (1 - b) for a, b in zip(w, x))
def neuron(P, x): return 1 - math.prod(1 - sig(P[8 + j]) * dan([sig(v) for v in P[4 * j:4 * j + 4]], x) for j in (0, 1))
def galat(P, D): return sum((neuron(P, x) - y) ** 2 for x, y in D) / len(D)
def latih(D, seed, putaran=250):
    r = random.Random(seed); P = [r.uniform(-1, 1) for _ in range(10)]; m, v = [0] * 10, [0] * 10
    for t in range(1, putaran + 1):
        e = galat(P, D); g = [(galat(P[:i] + [P[i] + 1e-5] + P[i + 1:], D) - e) / 1e-5 for i in range(10)]
        for i in range(10): m[i] = .9 * m[i] + .1 * g[i]; v[i] = .99 * v[i] + .01 * g[i] ** 2; P[i] -= .1 * (m[i] / (1 - .9 ** t)) / (math.sqrt(v[i] / (1 - .99 ** t)) + 1e-9)
    return P
r = random.Random(1); baru = lambda x: min(x[0], max(x[1], x[2])); titik = lambda n: [(x, baru(x)) for x in ([r.random() for _ in range(4)] for _ in range(n))]
D, U = titik(150), titik(500); P = min((latih(D, s) for s in range(2)), key=lambda P: galat(P, D)); print(f"galat data baru {math.sqrt(galat(P, U)):.3f}")
for j in (0, 1): w = [sig(v) for v in P[4 * j:4 * j + 4]]; print("JIKA", " DAN ".join(n for n, v in zip(NAMA, w) if v > .5), "MAKA nyala |", {n: round(v, 2) for n, v in zip(NAMA, w)})`,
      keluaran: `galat data baru 0.077
JIKA panas DAN lembap MAKA nyala | {'panas': 0.99, 'lembap': 0.86, 'malam': 0.02, 'berangin': 0.03}
JIKA panas DAN malam MAKA nyala | {'panas': 0.98, 'lembap': 0.02, 'malam': 0.76, 'berangin': 0.08}`,
      catatan: `**"Panas" muncul di kedua aturan,** persis seperti hasil penguraiannya.

**Kapan dua neuron tidak cukup?** Kalau setelah diuraikan menjadi "ATAU dari beberapa DAN" jumlah sukunya lebih dari dua. Contohnya (a ATAU b) DAN (c ATAU d), yang menjadi empat suku.

**Yang sama sekali tidak bisa** adalah aturan dengan BUKAN, misalnya "panas DAN BUKAN malam". Untuk itu tambahkan masukan 1 − x.`
    },
    {
      petunjuk: 'Tambahkan derau pada **jawabannya**, naikkan sedikit demi sedikit, dan lihat bobotnya, bukan hanya galatnya.',
      bahasa: 'python',
      kode: `import math, random
NAMA = ["panas", "lembap", "malam", "berangin"]; sig = lambda v: 1 / (1 + math.exp(-v)); asli = lambda x: max(min(x[0], x[1]), x[2]); BENAR = {("panas", "lembap"), ("malam",)}
def latih(D, seed, putaran=200):
    r = random.Random(seed); P = [r.uniform(-1, 1) for _ in range(10)]; m, v = [0] * 10, [0] * 10
    for t in range(1, putaran + 1):
        W = [sig(p) for p in P]; g = [0] * 10; rugi = 0
        for x, y in D:                                                # turunannya ditulis langsung supaya cepat
            F = [[1 - W[4 * j + i] * (1 - x[i]) for i in range(4)] for j in (0, 1)]; A = [W[8 + j] * math.prod(F[j]) for j in (0, 1)]; e = 1 - (1 - A[0]) * (1 - A[1]) - y; rugi += e * e
            for j in (0, 1):
                d = 2 * e * (1 - A[1 - j]) * A[j] / len(D); g[8 + j] += d * (1 - W[8 + j])
                for i in range(4): g[4 * j + i] -= d * (1 - x[i]) / F[j][i] * W[4 * j + i] * (1 - W[4 * j + i])
        for i in range(10): m[i] = .9 * m[i] + .1 * g[i]; v[i] = .99 * v[i] + .01 * g[i] ** 2; P[i] -= .1 * (m[i] / (1 - .9 ** t)) / (math.sqrt(v[i] / (1 - .99 ** t)) + 1e-9)
    return rugi, P
for derau in (0, .1, .2, .4, .8):
    tepat, ragu, contoh = 0, 0, None
    for ulang in range(10):
        r = random.Random(ulang); D = [(x, asli(x) + r.gauss(0, derau)) for x in ([r.random() for _ in range(4)] for _ in range(60))]; P = min(latih(D, s) for s in range(3))[1]; ragu += sum(.2 < sig(p) < .8 for p in P[:8]) / 8
        A = {tuple(n for n, v in zip(NAMA, P[4 * j:4 * j + 4]) if v > 0) for j in (0, 1)}; tepat += A == BENAR; contoh = contoh or [" DAN ".join(a) or "(selalu)" for a in sorted(A)]
    print(f"derau {derau}: terbaca tepat {tepat:>2} dari 10, bobot yang ragu (0,2-0,8) {ragu / 10:.0%} | contoh: {' ATAU '.join(contoh)}")`,
      keluaran: `derau 0: terbaca tepat 10 dari 10, bobot yang ragu (0,2-0,8) 5% | contoh: malam ATAU panas DAN lembap
derau 0.1: terbaca tepat 10 dari 10, bobot yang ragu (0,2-0,8) 9% | contoh: malam ATAU panas DAN lembap
derau 0.2: terbaca tepat  6 dari 10, bobot yang ragu (0,2-0,8) 14% | contoh: lembap ATAU malam
derau 0.4: terbaca tepat  4 dari 10, bobot yang ragu (0,2-0,8) 16% | contoh: lembap DAN berangin ATAU malam
derau 0.8: terbaca tepat  1 dari 10, bobot yang ragu (0,2-0,8) 19% | contoh: berangin ATAU malam`,
      catatan: `**Bobot yang tadinya mendekati 1 dan 0 bergerak ke tengah,** lalu garis batas 0,5 memutuskan secara kebetulan. Kolom "ragu" adalah tanda peringatannya: ia bisa dibaca tanpa tahu aturan yang benar.

**Tiga cara menahannya:** tambah datanya, beri hukuman pada bobot yang ada di tengah supaya memilih 0 atau 1, atau mulai dari aturan pakar (soal berikutnya).`
    },
    {
      petunjuk: 'Bobot +3 berarti "wajib", −3 berarti "abaikan". Bandingkan galatnya pada putaran awal.',
      bahasa: 'python',
      kode: `import math, random
sig = lambda v: 1 / (1 + math.exp(-v)); dan = lambda w, x: math.prod(1 - a * (1 - b) for a, b in zip(w, x))
def neuron(P, x): return 1 - math.prod(1 - sig(P[8 + j]) * dan([sig(v) for v in P[4 * j:4 * j + 4]], x) for j in (0, 1))
def galat(P, D): return sum((neuron(P, x) - y) ** 2 for x, y in D) / len(D)
def latih(P, D, U, catat=(0, 10, 50, 200)):
    m, v, h = [0] * 10, [0] * 10, []
    for t in range(1, 202):
        if t - 1 in catat: h.append(math.sqrt(galat(P, U)))
        e = galat(P, D); g = [(galat(P[:i] + [P[i] + 1e-5] + P[i + 1:], D) - e) / 1e-5 for i in range(10)]; P = P[:]
        for i in range(10): m[i] = .9 * m[i] + .1 * g[i]; v[i] = .99 * v[i] + .01 * g[i] ** 2; P[i] -= .1 * (m[i] / (1 - .9 ** t)) / (math.sqrt(v[i] / (1 - .99 ** t)) + 1e-9)
    return h
asli = lambda x: max(min(x[0], x[1]), x[2]); r = random.Random(1); titik = lambda n, s: [(x, asli(x) + r.gauss(0, s)) for x in ([r.random() for _ in range(4)] for _ in range(n))]; U = titik(400, 0)
PAKAR = [3, 3, -3, -3, -3, -3, 3, -3, 3, 3]; KELIRU = [3, -3, -3, 3, -3, -3, 3, -3, 3, 3]; q = random.Random(0); ACAK = [q.uniform(-1, 1) for _ in range(10)]
for n, s in ((60, 0), (10, .2)):
    D = titik(n, s); print(f"{n} data, derau {s}: galat data baru pada putaran 0, 10, 50, 200")
    for nama, P in (("acak", ACAK), ("aturan pakar", PAKAR), ("pakar yang keliru", KELIRU)): print(f"   {nama:<18}", " ".join(f"{h:.3f}" for h in latih(P, D, U)))`,
      keluaran: `60 data, derau 0: galat data baru pada putaran 0, 10, 50, 200
   acak               0.364 0.192 0.127 0.076
   aturan pakar       0.074 0.070 0.067 0.067
   pakar yang keliru  0.153 0.134 0.078 0.067
10 data, derau 0.2: galat data baru pada putaran 0, 10, 50, 200
   acak               0.364 0.194 0.168 0.167
   aturan pakar       0.074 0.085 0.179 0.165
   pakar yang keliru  0.153 0.157 0.192 0.185`,
      catatan: `**Aturan pakar sudah baik sejak putaran 0,** jadi latihannya hanya menyempurnakan.

**Dengan 60 data yang bersih,** ketiganya berakhir di tempat yang hampir sama. Pakar yang keliru (ia mengira "berangin", bukan "lembap") pun diperbaiki oleh datanya. Yang dihemat hanyalah waktu latihannya.

**Dengan 10 data berderau, ceritanya lain:** aturan pakar paling baik justru **sebelum** dilatih. Setelah 50 putaran, pengetahuannya sudah rusak oleh derau.

**Jadi semakin sedikit datanya, semakin sedikit latihannya.** Berhentilah lebih awal, atau beri hukuman kalau bobotnya terlalu jauh dari aturan pakar.`
    }
  ]
});

TOPICS.push({
  id: 'nf-anfis',
  judul: 'ANFIS: Sistem Sugeno sebagai Jaringan Lima Lapis',
  kategori: 'nf',
  tag: ['ANFIS', 'sugeno', 'lima lapis', 'kuadrat terkecil', 'fungsi lonceng', 'premis', 'konsekuen'],
  ringkas: 'Menulis sistem fuzzy Sugeno sebagai jaringan lima lapis, dan kenapa bagian MAKA-nya bisa dicari sekali hitung tanpa latihan berulang.',

  fungsi: `**Meniru hubungan yang tidak diketahui rumusnya dari contoh, dengan beberapa aturan sederhana yang disambung mulus.**

Terpakai di:

- **Peramalan** — beban listrik, curah hujan, permintaan
- **Kendali** — meniru operator berpengalaman
- **Kalibrasi sensor** — mengoreksi pembacaan yang tidak lurus
- **MATLAB Fuzzy Logic Toolbox** — tersedia sebagai fungsi siap pakai`,

  feynman: {
    inti: `Coba gambarkan bukit hanya dengan penggaris. Satu garis lurus tidak akan mirip. Tetapi kalau bukitnya dibagi beberapa daerah, dan setiap daerah diberi **satu garis miring sendiri**, hasilnya sudah mendekati.

Masalahnya di sambungan. Kalau berpindah mendadak dari satu garis ke garis berikutnya, ada patahan. Jadi di perbatasan, keduanya dicampur: 70% garis kiri, 30% garis kanan, lalu berubah pelan-pelan.

Itulah ANFIS. "Daerah" adalah bagian JIKA. "Garis miring" adalah bagian MAKA. Dan "persen campuran" adalah kuatnya aturan setelah dibagi jumlahnya.`,
    istilah: [
      { awam: 'angka yang membentuk himpunan fuzzy', teknis: 'parameter premis' },
      { awam: 'angka di bagian MAKA', teknis: 'parameter konsekuen' },
      { awam: 'kuatnya aturan dibagi jumlah semuanya', teknis: 'firing strength ternormalisasi' },
      { awam: 'mencari angka dengan jumlah kuadrat galat terkecil', teknis: 'kuadrat terkecil (least squares)' },
      { awam: 'MAKA berupa rumus garis, bukan himpunan', teknis: 'Sugeno orde satu' }
    ],
    uji: [
      'Kenapa bagian MAKA bisa dicari dengan kuadrat terkecil, tetapi bagian JIKA tidak?',
      'Apa gunanya lapis ketiga?',
      'Apa yang terjadi kalau masukannya jauh di luar data latihan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung kelima lapis dengan tangan dan mencari bagian MAKA dari data.',
    alat: ['Python', 'Data masukan dan keluaran', 'Topik Sugeno di Logika Fuzzy'],
    langkah: [
      { judul: 'Pilih banyak himpunan per masukan',
        isi: `Dua atau tiga dulu. Banyaknya aturan adalah hasil kalinya.` },
      { judul: 'Sebar himpunannya merata',
        isi: `Pusatnya berjarak sama, dan tetangganya saling tumpang tindih.` },
      { judul: 'Hitung kuat aturan setiap data',
        isi: `Lapis satu sampai tiga.` },
      { judul: 'Cari bagian MAKA',
        isi: `Satu sistem persamaan linear untuk semua aturan sekaligus.` },
      { judul: 'Uji pada data baru',
        isi: `Termasuk di tepi rentangnya.` }
    ],
    cek: [
      'Jumlah kuat aturan ternormalisasi selalu 1',
      'Banyak data jauh lebih besar dari banyak angka MAKA',
      'Galat data baru dilaporkan, bukan hanya galat latih',
      'Rentang masukan yang sah tertulis'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — lima lapis untuk x = (3, 7)',

  konsep: `
**Kelima lapis**

| Lapis | Tugas | Dilatih |
|---|---|---|
| 1 | derajat keanggotaan | ya (premis) |
| 2 | kuat aturan: hasil kali | tidak |
| 3 | dibagi jumlahnya | tidak |
| 4 | dikalikan rumus garisnya | ya (konsekuen) |
| 5 | dijumlahkan | tidak |

**Fungsi lonceng**

1 / (1 + |(x − c)/a|^2b). Pusatnya c, lebarnya a, dan b mengatur curamnya sisi. Fungsi ini mulus di mana-mana, jadi mudah dilatih. Fungsi Gauss juga lazim.

**Kenapa bagian MAKA mudah**

Kalau bagian JIKA tetap, lapis tiga hanyalah angka yang sudah diketahui. Keluarannya menjadi jumlahan dari (angka diketahui × parameter), alias **linear** terhadap parameter MAKA. Soal seperti itu punya satu jawaban terbaik yang dihitung langsung, tanpa laju belajar dan tanpa macet.

**Banyak parameter**

Dengan n masukan dan m himpunan per masukan: m^n aturan, masing-masing n + 1 angka MAKA. Dua masukan dengan tiga himpunan: 9 aturan, 27 angka.

**Hubungan dengan metode lain**

Kalau fungsi keanggotaannya Gauss dan bagian MAKA-nya tetap, ANFIS setara dengan jaringan fungsi basis radial (RBF) yang dinormalkan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`w = [a * b for a in m[0] for b in m[1]]     # lapis 2: kuat aturan
t = sum(w)
n = [v / t for v in w]                      # lapis 3: jumlahnya 1`,
      penjelasan: `
**Bagian 1**: untuk x = (3, 7), aturan kedua paling kuat (0,657), jadi keluarannya, 6,315, paling banyak ditentukan garis aturan itu.

**Bagian 2**: satu aturan saja sama dengan satu garis lurus, galatnya 2,10. Empat aturan sudah 0,27. Setelah itu perbaikannya melambat: 0,20 lalu 0,13, sementara banyak angkanya naik dari 12 ke 48.

**Bagian 3**: setiap aturan benar-benar rumus setempat. Koefisien y selalu +0,30, persis seperti di fungsi aslinya. Koefisien x berubah dari +1,91 ke −0,08 mengikuti lengkungan sinus.

**Bagian 4**: di dalam daerah latihan, 4,67 dibanding 4,49. Di x = 16 jawabannya −2,92, padahal yang benar **6,45**. ANFIS tidak memberi peringatan apa pun; ia hanya meneruskan garis terakhirnya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# ANFIS: lima lapis dihitung satu per satu, lalu
# bagian MAKA dicari dengan kuadrat terkecil.
# ============================================
import math
import random


def lonceng(x, a, b, c):
    return 1 / (1 + abs((x - c) / a) ** (2 * b))


def lapis(x, MF, K=None):
    """Lapis 1-5 untuk aturan Sugeno orde satu."""
    m = [[lonceng(v, *p) for p in F] for v, F in zip(x, MF)]    # 1
    w = [a * b for a in m[0] for b in m[1]]                     # 2
    t = sum(w)
    n = [v / t for v in w]                                      # 3
    if K is None:
        return m, w, n
    f = [n[i] * (K[3 * i] * x[0] + K[3 * i + 1] * x[1] + K[3 * i + 2])
         for i in range(len(n))]                                # 4
    return m, w, n, f, sum(f)                                   # 5


def pecahkan(A, b):
    """Eliminasi Gauss dengan pertukaran baris."""
    n = len(b)
    M = [r[:] + [v] for r, v in zip(A, b)]
    for i in range(n):
        p = max(range(i, n), key=lambda k: abs(M[k][i]))
        M[i], M[p] = M[p], M[i]
        for k in range(i + 1, n):
            f = M[k][i] / M[i][i]
            for j in range(i, n + 1):
                M[k][j] -= f * M[i][j]
    x = [0] * n
    for i in range(n - 1, -1, -1):
        x[i] = (M[i][n] - sum(M[i][j] * x[j]
                              for j in range(i + 1, n))) / M[i][i]
    return x


def maka(D, MF, redam=1e-6):
    """Kuadrat terkecil untuk semua bagian MAKA sekaligus."""
    B = []
    for x, y in D:
        n = lapis(x, MF)[2]
        B.append([v * u for v in n for u in (x[0], x[1], 1)])
    k = len(B[0])
    A = [[sum(b[i] * b[j] for b in B) + (redam if i == j else 0)
          for j in range(k)] for i in range(k)]
    return pecahkan(A, [sum(b[i] * y for b, (_, y) in zip(B, D))
                        for i in range(k)])


print("1) Contoh dua aturan per masukan, x = (3, 7)")
MF = [[(5, 2, 0), (5, 2, 10)]] * 2
K = [1, 0, 0,  0, 1, 0,  1, 1, -5,  .5, .5, 2]
m, w, n, f, y = lapis((3, 7), MF, K)
bulat = lambda v: [round(a, 3) for a in v]
print("  lapis 1 keanggotaan :", bulat(m[0]), bulat(m[1]))
print("  lapis 2 kuat aturan :", bulat(w))
print("  lapis 3 dinormalkan :", bulat(n), "jumlah", round(sum(n), 3))
print("  lapis 4 sumbangan   :", bulat(f))
print("  lapis 5 keluaran    :", round(y, 3))

print("\n2) Meniru fungsi dari 121 contoh")
g = lambda x: math.sin(x[0] / 2) * 5 + x[1] * .3
D = [((a, b), g((a, b))) for a in range(11) for b in range(11)]
r = random.Random(1)
U = [(x, g(x)) for x in ((r.uniform(0, 10), r.uniform(0, 10))
                         for _ in range(300))]
galat = lambda D, MF, K: math.sqrt(sum((lapis(x, MF, K)[4] - y) ** 2
                                       for x, y in D) / len(D))
for n in (1, 2, 3, 4):
    l = 10 / max(1, n - 1) / 2
    MF = [[(l, 2, 10 * i / max(1, n - 1)) for i in range(n)]] * 2
    K = maka(D, MF)
    print(f"  {n} fungsi per masukan: {n * n:2} aturan,"
          f" {len(K):2} angka MAKA, galat data baru {galat(U, MF, K):.4f}")

print("\n3) Bagian MAKA adalah garis setempat (4 fungsi, 16 aturan)")
for i in (0, 5, 15):
    a, b, c = K[3 * i:3 * i + 3]
    print(f"  aturan {i + 1:2}: JIKA x dekat {10 * (i // 4) / 3:.1f} DAN"
          f" y dekat {10 * (i % 4) / 3:.1f} MAKA"
          f" {a:+.2f}x {b:+.2f}y {c:+.2f}")

print("\n4) Di luar daerah latihan")
for x in ((5, 5), (12, 5), (16, 5)):
    print(f"  x = {x}: ANFIS {lapis(x, MF, K)[4]:7.2f},"
          f" benar {g(x):6.2f}")`
  },

  output: `1) Contoh dua aturan per masukan, x = (3, 7)
  lapis 1 keanggotaan : [0.885, 0.207] [0.207, 0.885]
  lapis 2 kuat aturan : [0.183, 0.784, 0.043, 0.183]
  lapis 3 dinormalkan : [0.153, 0.657, 0.036, 0.153] jumlah 1.0
  lapis 4 sumbangan   : [0.46, 4.602, 0.179, 1.074]
  lapis 5 keluaran    : 6.315

2) Meniru fungsi dari 121 contoh
  1 fungsi per masukan:  1 aturan,  3 angka MAKA, galat data baru 2.1038
  2 fungsi per masukan:  4 aturan, 12 angka MAKA, galat data baru 0.2742
  3 fungsi per masukan:  9 aturan, 27 angka MAKA, galat data baru 0.2022
  4 fungsi per masukan: 16 aturan, 48 angka MAKA, galat data baru 0.1318

3) Bagian MAKA adalah garis setempat (4 fungsi, 16 aturan)
  aturan  1: JIKA x dekat 0.0 DAN y dekat 0.0 MAKA +1.91x +0.30y -0.28
  aturan  6: JIKA x dekat 3.3 DAN y dekat 3.3 MAKA -0.08x +0.30y +4.97
  aturan 16: JIKA x dekat 10.0 DAN y dekat 10.0 MAKA +0.23x +0.30y -7.06

4) Di luar daerah latihan
  x = (5, 5): ANFIS    4.67, benar   4.49
  x = (12, 5): ANFIS   -2.86, benar   0.10
  x = (16, 5): ANFIS   -2.92, benar   6.45`,

  proyek: [
    {
      nama: 'ANFIS meniru sistem fuzzy stok barang (praktikum Kecerdasan Buatan)',
      isi: `Sistem Mamdani stok barang dari praktikum KB butuh menghitung titik berat di setiap jawaban. Bisakah ANFIS meniru keluarannya hanya dari contoh? Untuk catatan ini kucoba di bagian yang aturannya lengkap: permintaan 255 dan harga 25.000 dibuat tetap, sedangkan barang terjual dan profit berubah.

Kubuat 300 contoh dari sistem asliku, lalu kuuji pada 3.000 contoh lain. Keluarannya berkisar 260 sampai 740.

| Aturan ANFIS | Angka MAKA | Galat data baru |
|---|---|---|
| 4 | 12 | 39,0 |
| 9 | 27 | 14,5 |
| 16 | 48 | 10,2 |
| 36 | 108 | 6,9 |

Dengan sembilan aturan, tiruannya rata-rata meleset sekitar 3% dari rentang keluaran. Cukup baik, dan jauh lebih murah dihitung.

Tetapi ada yang hilang. Aturan asliku berbunyi "stok banyak". Aturan ANFIS berbunyi "stok = sekian kali terjual ditambah sekian kali profit ditambah sekian". Bagian JIKA-nya masih terbaca, bagian MAKA-nya **tidak lagi seperti kalimat orang**. Itulah pertukaran antara Mamdani dan Sugeno yang sudah kucatat di topik Sugeno, sekarang dengan angkanya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai ANFIS di luar rentang data latihannya.',
      kenapa: 'Jawabannya meluncur mengikuti garis terakhir.',
      benar: 'Tolak atau tandai masukan di luar rentang.'
    },
    {
      salah: 'Menambah himpunan karena galat latihnya turun.',
      kenapa: 'Angka MAKA bertambah pesat dan mulai menghafal.',
      benar: 'Pilih menurut galat data validasi.'
    },
    {
      salah: 'Lupa menormalkan masukan yang satuannya jauh berbeda.',
      kenapa: 'Sistem persamaannya sulit dipecahkan dengan teliti.',
      benar: 'Ubah semua masukan ke rentang serupa.'
    },
    {
      salah: 'Mengira ANFIS bisa meniru sistem Mamdani apa adanya.',
      kenapa: 'ANFIS berbentuk Sugeno; bagian MAKA-nya rumus.',
      benar: 'Latih ulang dari contoh keluarannya.'
    }
  ],

  analogi: `Bayangkan **lima penasihat daerah** yang masing-masing hanya paham wilayahnya.

Penasihat pantai punya rumus sederhana untuk pantai, penasihat gunung untuk gunung. Kalau kamu berdiri di pantai, suara penasihat pantai dihitung 95%. Di kaki bukit, keduanya dihitung separuh-separuh. Tidak satu pun dari mereka paham seluruh pulau, tetapi gabungannya memberi jawaban di mana saja. Kecuali kalau kamu **berlayar ke laut lepas**: mereka tetap menjawab dengan yakin, dan tidak ada yang tahu.`,

  latihan: [
    'Hitung lapis 2 sampai 5 untuk x = (5, 5) pada bagian 1 dengan tangan.',
    'Ganti fungsi lonceng dengan segitiga. Apa yang terjadi pada galatnya?',
    'Kenapa satu aturan memberi hasil yang sama dengan regresi linear?',
    'Tambahkan pemeriksaan yang menolak masukan di luar rentang latihan.'
  ],
  kunci: [
    {
      petunjuk: 'Di (5, 5), setiap himpunan berada tepat di titik setengahnya.',
      jawab: `**Lapis 1:** pusatnya 0 dan 10, lebarnya 5. Jarak ke keduanya 5, jadi 1 / (1 + 1⁴) = **0,5** untuk semuanya.

**Lapis 2:** 0,5 × 0,5 = **0,25** untuk keempat aturan.

**Lapis 3:** jumlahnya 1, jadi tetap **0,25**.

**Lapis 4:**

- Aturan 1: 0,25 × (x) = 0,25 × 5 = 1,25
- Aturan 2: 0,25 × (y) = 0,25 × 5 = 1,25
- Aturan 3: 0,25 × (x + y − 5) = 0,25 × 5 = 1,25
- Aturan 4: 0,25 × (0,5x + 0,5y + 2) = 0,25 × 7 = 1,75

**Lapis 5:** 1,25 + 1,25 + 1,25 + 1,75 = **5,5**`,
      bahasa: 'python',
      kode: `L = lambda x, c: 1 / (1 + abs((x - c) / 5) ** 4); K = [(1, 0, 0), (0, 1, 0), (1, 1, -5), (.5, .5, 2)]
def anfis(x, y): w = [L(x, a) * L(y, b) for a in (0, 10) for b in (0, 10)]; n = [v / sum(w) for v in w]; f = [v * (p * x + q * y + r) for v, (p, q, r) in zip(n, K)]; return w, n, f, sum(f)
for nama, v in zip(("lapis 2", "lapis 3", "lapis 4", "lapis 5"), anfis(5, 5)): print(nama, v)`,
      keluaran: `lapis 2 [0.25, 0.25, 0.25, 0.25]
lapis 3 [0.25, 0.25, 0.25, 0.25]
lapis 4 [1.25, 1.25, 1.25, 1.75]
lapis 5 5.5`,
      catatan: '**Di titik tengah, keempat aturan bersuara sama kuat,** jadi jawabannya tepat rata-rata dari keempat garis: (5 + 5 + 5 + 7) / 4 = 5,5.'
    },
    {
      petunjuk: 'Segitiga yang rapi jumlahnya selalu tepat 1. Tetapi apa yang terjadi di luar ujungnya?',
      bahasa: 'python',
      kode: `import math, random
def ls(B, y, d=1e-6):                                                 # kuadrat terkecil
    n = len(B[0]); M = [[sum(b[i] * b[j] for b in B) + d * (i == j) for j in range(n)] + [sum(b[i] * v for b, v in zip(B, y))] for i in range(n)]
    for i in range(n):
        p = max(range(i, n), key=lambda k: abs(M[k][i])); M[i], M[p] = M[p], M[i]
        for k in range(n):
            if k != i: f = M[k][i] / M[i][i]; M[k] = [a - f * c for a, c in zip(M[k], M[i])]
    return [M[i][n] / M[i][i] for i in range(n)]
lonceng = lambda x, c, a: 1 / (1 + abs((x - c) / (a / 2)) ** 4); segitiga = lambda x, c, a: max(0, 1 - abs(x - c) / a)
def baris(x, n, mf): a = 10 / (n - 1); m = [[mf(v, i * a, a) for i in range(n)] for v in x]; w = [p * q for p in m[0] for q in m[1]]; t = sum(w); return [v / t * u for v in w for u in (*x, 1)] if t else None
g = lambda x: math.sin(x[0] / 2) * 5 + x[1] * .3; D = [((a, b), g((a, b))) for a in range(11) for b in range(11)]; r = random.Random(1); U = [(x, g(x)) for x in ((r.uniform(0, 10), r.uniform(0, 10)) for _ in range(300))]
print("fungsi per masukan   lonceng   segitiga")
for n in (2, 3, 4):
    h = []
    for mf in (lonceng, segitiga): K = ls([baris(x, n, mf) for x, _ in D], [y for _, y in D]); h.append(math.sqrt(sum((sum(a * b for a, b in zip(baris(x, n, mf), K)) - y) ** 2 for x, y in U) / len(U)))
    print(f"{n:>18}   {h[0]:>7.4f}   {h[1]:>8.4f}")
for x in ((12, 5), (16, 5)): print(f"di luar rentang {x}:", "lonceng", "dijawab" if baris(x, 3, lonceng) else "-", "| segitiga", "dijawab" if baris(x, 3, segitiga) else "tidak ada aturan yang menyala")`,
      keluaran: `fungsi per masukan   lonceng   segitiga
                 2    0.2742     1.2319
                 3    0.2022     0.1813
                 4    0.1318     0.0666
di luar rentang (12, 5): lonceng dijawab | segitiga dijawab
di luar rentang (16, 5): lonceng dijawab | segitiga tidak ada aturan yang menyala`,
      catatan: `**Dengan dua himpunan, segitiga jauh lebih buruk.** Dua segitiga selebar seluruh rentang hanyalah dua garis lurus, jadi tidak ada lengkungan yang bisa ditiru. **Mulai tiga himpunan, segitiga justru sedikit lebih baik,** karena aturan yang jauh sama sekali tidak ikut campur.

**Tiga perbedaan yang lain:**

1. Cukup jauh di luar rentang, semua segitiga bernilai nol, sehingga pembaginya nol. Programnya harus memeriksa ini. Di sisi lain, itu lebih jujur daripada lonceng yang selalu menjawab
2. Kurvanya patah di setiap puncak, karena turunannya melompat
3. Turunan yang melompat itu juga menyulitkan saat bagian JIKA dilatih dengan turun gradien`
    },
    {
      petunjuk: 'Kalau aturannya hanya satu, berapa hasil lapis 3, berapa pun masukannya?',
      jawab: `**Selalu 1.** Lapis 3 membagi kuat aturan dengan jumlahnya, dan jumlahnya adalah dirinya sendiri: w / w = 1.

Jadi keluarannya menjadi 1 × (ax + by + c), tanpa ada bagian fuzzy yang tersisa. Mencari a, b, c dengan kuadrat terkecil **adalah** regresi linear.`,
      bahasa: 'python',
      kode: `import math
def ls(B, y, d=1e-6):                                                 # kuadrat terkecil
    n = len(B[0]); M = [[sum(b[i] * b[j] for b in B) + d * (i == j) for j in range(n)] + [sum(b[i] * v for b, v in zip(B, y))] for i in range(n)]
    for i in range(n):
        p = max(range(i, n), key=lambda k: abs(M[k][i])); M[i], M[p] = M[p], M[i]
        for k in range(n):
            if k != i: f = M[k][i] / M[i][i]; M[k] = [a - f * c for a, c in zip(M[k], M[i])]
    return [M[i][n] / M[i][i] for i in range(n)]
g = lambda x: math.sin(x[0] / 2) * 5 + x[1] * .3; D = [((a, b), g((a, b))) for a in range(11) for b in range(11)]; Y = [y for _, y in D]
def satu(x, c=5, a=5): w = 1 / (1 + abs((x[0] - c) / a) ** 4) / (1 + abs((x[1] - c) / a) ** 4); n = w / w; return [n * x[0], n * x[1], n]
print("ANFIS satu aturan:", [round(v, 4) for v in ls([satu(x) for x, _ in D], Y)]); print("regresi linear   :", [round(v, 4) for v in ls([[*x, 1] for x, _ in D], Y)])`,
      keluaran: `ANFIS satu aturan: [-0.8583, 0.3, 4.711]
regresi linear   : [-0.8583, 0.3, 4.711]`,
      catatan: `**Bentuk fungsi keanggotaannya sama sekali tidak berpengaruh,** karena sudah tercoret.

**Gunanya tahu ini:** satu aturan adalah **pembanding** yang baik. Kalau ANFIS dengan 16 aturan hanya sedikit lebih baik dari satu aturan, datamu memang linear, dan pakailah yang sederhana.`
    },
    {
      petunjuk: 'Simpan nilai terkecil dan terbesar setiap masukan saat melatih. Periksa sebelum menghitung.',
      bahasa: 'python',
      kode: `import math
class Terjaga:
    def __init__(s, model, X, longgar=.05): s.model = model; s.batas = [(min(k) - longgar * (max(k) - min(k)), max(k) + longgar * (max(k) - min(k))) for k in zip(*X)]; s.X = X
    def __call__(s, x, nama=("suhu", "beban")):
        for v, (a, b), n in zip(x, s.batas, nama):
            if not isinstance(v, (int, float)) or math.isnan(v): return None, f"{n} bukan angka"
            if not a <= v <= b: return None, f"{n} = {v} di luar rentang latihan {a:.1f} sampai {b:.1f}"
        d = min(math.dist(x, p) for p in s.X); return (None, f"tidak ada contoh yang dekat (terdekat {d:.1f})") if d > 2 else (round(s.model(x), 2), "")
X = [(a, b) for a in range(11) for b in range(11) if a + b <= 12]                      # tidak pernah panas dan berat bersamaan
f = Terjaga(lambda x: math.sin(x[0] / 2) * 5 + x[1] * .3, X)
for x in ((5, 5), (10.3, 1), (12, 5), (9, 9), (float("nan"), 1)): y, sebab = f(x); print(f"{x}: {y if y is not None else 'DITOLAK, ' + sebab}")`,
      keluaran: `(5, 5): 4.49
(10.3, 1): -4.23
(12, 5): DITOLAK, suhu = 12 di luar rentang latihan -0.5 sampai 10.5
(9, 9): DITOLAK, tidak ada contoh yang dekat (terdekat 4.2)
(nan, 1): DITOLAK, suhu bukan angka`,
      catatan: `**Pemeriksaan rentang saja belum cukup.** Titik (9, 9) lolos di masing-masing masukan, tetapi gabungannya tidak pernah ada di data latihan. Karena itu ada pemeriksaan kedua: jarak ke contoh terdekat.

**Setelah ditolak, sistemnya harus melakukan apa?** Untuk pengendali: kembali ke aturan aman yang sederhana, misalnya matikan pemanas, dan beri tahu orangnya. Diam bukan pilihan.

**Bandingkan dengan keluaran di halaman ini:** untuk x = 16, ANFIS menjawab −2,92 dengan yakin, padahal yang benar 6,45.`
    }
  ]
});

TOPICS.push({
  id: 'nf-latih',
  judul: 'Melatih ANFIS: Algoritma Hibrida & Belajar Daring',
  kategori: 'nf',
  tag: ['pelatihan hibrida', 'gradient descent', 'kuadrat terkecil', 'RLS', 'early stopping', 'faktor lupa', 'ANFIS'],
  ringkas: 'Dua langkah bergantian yang membuat ANFIS cepat dilatih, tanda-tanda ia mulai menghafal, dan cara tetap belajar ketika alatnya berubah.',

  fungsi: `**Menyetel bentuk himpunan fuzzy dan bagian MAKA tanpa menunggu ribuan putaran.**

Terpakai di:

- **Menyetel sistem dari pakar** — himpunan awal dari orang, lalu diperhalus data
- **Kendali adaptif** — mesin yang menua, beban yang berubah
- **Peramalan yang diperbarui tiap hari** — tanpa melatih dari nol
- **Perangkat kecil** — pembaruan rekursif hanya butuh sedikit memori`,

  feynman: {
    inti: `Kamu menyetel dua hal pada radio tua: **tombol pencari gelombang** dan **tombol volume**. Kalau keduanya diputar sedikit-sedikit bersamaan, lama sekali baru enak didengar.

Untungnya, volume punya jawaban langsung: untuk gelombang mana pun, kamu segera tahu volume terbaiknya. Jadi caranya: geser gelombang sedikit, setel volume **sekali jadi**, geser lagi, setel lagi.

ANFIS dilatih persis begitu. Bagian MAKA dihitung langsung. Bagian JIKA digeser sedikit demi sedikit. Setiap putaran, yang bisa dihitung tidak perlu dicari.`,
    istilah: [
      { awam: 'hitung MAKA langsung, geser JIKA pelan-pelan', teknis: 'pelatihan hibrida' },
      { awam: 'geser sedikit ke arah galat yang turun', teknis: 'turun gradien' },
      { awam: 'kuadrat terkecil yang diperbarui per data', teknis: 'recursive least squares (RLS)' },
      { awam: 'data lama makin lama makin tidak dianggap', teknis: 'faktor lupa (forgetting factor)' },
      { awam: 'berhenti saat galat validasi mulai naik', teknis: 'early stopping' }
    ],
    uji: [
      'Kenapa kedua kelompok parameter dilatih dengan cara berbeda?',
      'Kenapa galat latih yang terus turun bukan kabar baik?',
      'Apa risikonya kalau faktor lupa terlalu kecil?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis satu putaran pelatihan hibrida, tahu kapan berhenti, dan memilih faktor lupa.',
    alat: ['Python', 'Data latih dan validasi', 'Topik ANFIS sebelumnya'],
    langkah: [
      { judul: 'Mulai dari himpunan yang merata',
        isi: `Atau dari himpunan buatan pakar. Hindari titik awal acak.` },
      { judul: 'Langkah maju: hitung MAKA',
        isi: `Kuadrat terkecil dengan himpunan yang sekarang.` },
      { judul: 'Langkah mundur: geser JIKA',
        isi: `Satu langkah gradien untuk pusat dan lebar.` },
      { judul: 'Periksa galat validasi',
        isi: `Simpan parameter terbaik sejauh ini.` },
      { judul: 'Periksa bentuk himpunannya',
        isi: `Apakah urutannya masih rendah, sedang, tinggi?` }
    ],
    cek: [
      'Ada data validasi terpisah',
      'Lebar himpunan dijaga tidak mengecil ke nol',
      'Urutan himpunan tidak bertukar',
      'Dibandingkan dengan putaran ke-0'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — seribu putaran lawan satu hitungan',

  konsep: `
**Satu putaran hibrida**

| Langkah | Tetap | Dicari | Cara |
|---|---|---|---|
| maju | JIKA | MAKA | kuadrat terkecil |
| mundur | MAKA | JIKA | turun gradien |

**Kenapa lebih cepat**

Turun gradien untuk semua parameter harus menyeimbangkan dua kelompok yang sifatnya berbeda. Dengan menghitung MAKA langsung, ruang pencariannya menyusut menjadi parameter JIKA saja, biasanya jauh lebih sedikit.

**Turunan untuk bagian JIKA**

Aturan berantai: galat, ke keluaran, ke kuat aturan ternormalisasi, ke derajat keanggotaan, ke pusat dan lebarnya. Sama seperti backpropagation, hanya fungsinya berbeda.

**Menjaga arti**

Latihan tidak peduli pada nama himpunan. Tanpa batas, "sedang" bisa bergeser melewati "tinggi", atau dua himpunan menjadi hampir sama. Batas yang lazim:

- Urutan pusat dijaga
- Tetangga tetap saling tumpang tindih
- Lebarnya punya batas bawah

**Belajar daring**

RLS memperbarui bagian MAKA setiap data datang, tanpa menyimpan data lama. Faktor lupa λ sedikit di bawah 1 memberi bobot λ^k untuk data k langkah yang lalu. Ingatan efektifnya kira-kira 1/(1 − λ): untuk 0,95 sekitar 20 data.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for t in range(putaran):
    K = maka(D, P)                           # maju: MAKA dihitung langsung
    P, K = gradien(D, P, K, .05, False)      # mundur: JIKA digeser`,
      penjelasan: `
**Bagian 1**: gradien saja mulai dari 1,25 dan setelah 200 putaran mencapai 0,086. Hibrida **mulai** dari 0,165, lalu berakhir di 0,0065 setelah 1.000 putaran, lima kali lebih kecil. Perhatikan juga putaran ke-200: di situ hibrida justru tertinggal (0,152). Awal yang bagus tidak berarti selalu di depan.

**Bagian 2**: himpunan tengah bergeser dari 0,0 ke −0,4 dan menyempit dari 1,00 ke 0,42. Himpunan kanan juga menyempit, sehingga perbatasan keduanya jatuh di sekitar 0,7: tepat di tempat fungsinya menanjak tajam.

**Bagian 3**: dengan 25 data berderau dan 8 aturan, galat latih turun terus dari 0,180 ke 0,154, tetapi galat data baru **naik** dari 0,377 ke 0,444. Di sini berhenti terbaik adalah sebelum mulai: bagian MAKA saja sudah cukup.

**Bagian 4**: alat berubah di langkah ke-300. Tanpa lupa, galatnya masih 0,375 di akhir karena data lama terus diingat. Dengan faktor 0,95, galatnya turun ke 0,050. Harganya kecil: sebelum perubahan, 0,108 dibanding 0,097.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Melatih ANFIS: hibrida lawan gradien saja,
# bentuk yang rusak, dan belajar sambil jalan.
# ============================================
import math
import random


def pecahkan(A, b):
    n = len(b)
    M = [r[:] + [v] for r, v in zip(A, b)]
    for i in range(n):
        p = max(range(i, n), key=lambda k: abs(M[k][i]))
        M[i], M[p] = M[p], M[i]
        for k in range(i + 1, n):
            f = M[k][i] / M[i][i]
            for j in range(i, n + 1):
                M[k][j] -= f * M[i][j]
    x = [0] * n
    for i in range(n - 1, -1, -1):
        x[i] = (M[i][n] - sum(M[i][j] * x[j]
                              for j in range(i + 1, n))) / M[i][i]
    return x


def bobot(x, P):
    """P = [(pusat, lebar), ...]; kuat aturan yang dinormalkan."""
    w = [math.exp(-((x - c) / s) ** 2 / 2) + 1e-12 for c, s in P]
    t = sum(w)
    return [v / t for v in w]


def keluar(x, P, K):
    return sum(v * (K[2 * i] * x + K[2 * i + 1])
               for i, v in enumerate(bobot(x, P)))


def galat(D, P, K):
    return math.sqrt(sum((keluar(x, P, K) - y) ** 2 for x, y in D)
                     / len(D))


def maka(D, P):
    B = [[v * u for v in bobot(x, P) for u in (x, 1)] for x, _ in D]
    k = len(B[0])
    A = [[sum(b[i] * b[j] for b in B) + (1e-6 if i == j else 0)
          for j in range(k)] for i in range(k)]
    return pecahkan(A, [sum(b[i] * y for b, (_, y) in zip(B, D))
                        for i in range(k)])


def gradien(D, P, K, laju, juga_maka):
    """Satu langkah turun gradien, turunannya ditulis lengkap."""
    gP, gK = [[0, 0] for _ in P], [0] * len(K)
    for x, y in D:
        w = bobot(x, P)
        f = [K[2 * i] * x + K[2 * i + 1] for i in range(len(P))]
        o = sum(a * b for a, b in zip(w, f))
        e = 2 * (o - y) / len(D)
        for i, (c, s) in enumerate(P):
            d = e * (f[i] - o) * w[i]
            gP[i][0] += d * (x - c) / s ** 2
            gP[i][1] += d * (x - c) ** 2 / s ** 3
            gK[2 * i] += e * w[i] * x
            gK[2 * i + 1] += e * w[i]
    P = [(c - laju * a, max(.05, s - laju * b))
         for (c, s), (a, b) in zip(P, gP)]
    if juga_maka:
        K = [k - laju * g for k, g in zip(K, gK)]
    return P, K


f = lambda x: math.tanh(6 * (x - .7)) + .3 * x
D = [(i / 20, f(i / 20)) for i in range(-40, 41)]
AWAL = [(-2, 1), (0, 1), (2, 1)]
print("1) Galat setelah sekian putaran (3 aturan)")
print("   putaran           ", *(f"{n:>7}" for n in (0, 20, 200, 1000)))
for nama, hibrida in (("gradien saja", False), ("hibrida", True)):
    P, K, h = AWAL, [0.0] * 6, []
    if hibrida:
        K = maka(D, P)
    for t in range(1001):
        if t in (0, 20, 200, 1000):
            h.append(galat(D, P, K))
        P, K = gradien(D, P, K, .05, not hibrida)
        if hibrida:
            K = maka(D, P)
    print(f"   {nama:<18}", *(f"{v:7.4f}" for v in h))
    A = P

print("\n2) Apa yang terjadi pada fungsi keanggotaannya?")
print("   sebelum:", [f"{c:.1f}/{s:.2f}" for c, s in AWAL])
print("   sesudah:", [f"{c:.1f}/{s:.2f}" for c, s in A],
      "(pusat/lebar)")

print("\n3) Data sedikit dan berderau: kapan berhenti?")
r = random.Random(2)
kotor = lambda n: [(x, f(x) + r.gauss(0, .3)) for x in
                   (r.uniform(-2, 2) for _ in range(n))]
L, V = kotor(25), kotor(200)
P = [(-2 + 4 * i / 7, .35) for i in range(8)]
K = maka(L, P)
for t in range(301):
    if t in (0, 20, 100, 300):
        print(f"   putaran {t:3}: latih {galat(L, P, K):.3f},"
              f" data baru {galat(V, P, K):.3f}")
    P, _ = gradien(L, P, K, .02, False)
    K = maka(L, P)

print("\n4) Belajar sambil jalan: alatnya aus di langkah ke-300")


def berjalan(lupa):
    """Kuadrat terkecil rekursif dengan faktor lupa."""
    n = 6
    K, S = [0.0] * n, [[1e3 * (i == j) for j in range(n)]
                       for i in range(n)]
    q, h = random.Random(4), []
    for t in range(600):
        x = q.uniform(-2, 2)
        y = f(x) * (1 if t < 300 else .4)
        b = [v * u for v in bobot(x, AWAL) for u in (x, 1)]
        e = y - sum(k * v for k, v in zip(K, b))
        h.append(abs(e))
        g = [sum(s * v for s, v in zip(R, b)) for R in S]
        d = lupa + sum(a * v for a, v in zip(g, b))
        K = [k + a * e / d for k, a in zip(K, g)]
        S = [[(S[i][j] - g[i] * g[j] / d) / lupa for j in range(n)]
             for i in range(n)]
    rata = lambda a, b: sum(h[a:b]) / (b - a)
    return rata(200, 300), rata(300, 350), rata(500, 600)


for l in (1.0, .95):
    print(f"   faktor lupa {l:.2f}: sebelum {{:.3f}}, sesaat setelah aus"
          " {:.3f}, akhirnya {:.3f}".format(*berjalan(l)))`
  },

  output: `1) Galat setelah sekian putaran (3 aturan)
   putaran                  0      20     200    1000
   gradien saja        1.2539  0.5204  0.0859  0.0338
   hibrida             0.1647  0.1636  0.1524  0.0065

2) Apa yang terjadi pada fungsi keanggotaannya?
   sebelum: ['-2.0/1.00', '0.0/1.00', '2.0/1.00']
   sesudah: ['-2.0/0.91', '-0.4/0.42', '1.8/0.44'] (pusat/lebar)

3) Data sedikit dan berderau: kapan berhenti?
   putaran   0: latih 0.180, data baru 0.377
   putaran  20: latih 0.177, data baru 0.384
   putaran 100: latih 0.162, data baru 0.420
   putaran 300: latih 0.154, data baru 0.444

4) Belajar sambil jalan: alatnya aus di langkah ke-300
   faktor lupa 1.00: sebelum 0.097, sesaat setelah aus 0.611, akhirnya 0.375
   faktor lupa 0.95: sebelum 0.108, sesaat setelah aus 0.274, akhirnya 0.050`,

  proyek: [
    {
      nama: 'Perlukah himpunan stok barang dilatih? (praktikum Kecerdasan Buatan)',
      isi: `Himpunan fuzzy di praktikum stok barangku berasal dari soal: "terjual rendah" sampai 40, "sedang" memuncak di 50, "tinggi" mulai 70. Seandainya ada catatan stok sungguhan, haruskah himpunannya dilatih?

Percobaan peniruan di topik ANFIS memberi petunjuk. Di sana kubiarkan himpunannya **merata dan tidak pernah kulatih**; hanya bagian MAKA yang dihitung. Hasilnya sudah meleset 14,5 dari rentang 480 dengan sembilan aturan. Jadi urutan kerjaku adalah:

- Pertama, pakai himpunan dari soal atau dari pakar, dan hitung bagian MAKA saja
- Kedua, ukur galatnya pada data yang disisihkan
- Ketiga, latih himpunannya hanya kalau galat itu belum cukup, dan hanya kalau datanya banyak

Alasannya terlihat di bagian 3 contoh di atas: dengan data sedikit, melatih himpunan bisa membuat hasilnya lebih buruk.

Ada alasan kedua yang bukan soal angka. "Terjual tinggi mulai dari 70" adalah pernyataan yang bisa diperiksa pemilik toko. Kalau latihan menggesernya menjadi 58,3, seseorang harus bisa menjelaskan **kenapa**, atau setidaknya setuju bahwa itu masih pantas disebut tinggi.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Melatih semua parameter dengan gradien dari titik acak.',
      kenapa: 'Lambat dan sering macet di hasil buruk.',
      benar: 'Hitung bagian MAKA langsung, mulai dari himpunan yang wajar.'
    },
    {
      salah: 'Melatih sampai galat latih tidak turun lagi.',
      kenapa: 'Pada data sedikit, itu berarti menghafal derau.',
      benar: 'Berhenti menurut data validasi.'
    },
    {
      salah: 'Membiarkan lebar himpunan mengecil bebas.',
      kenapa: 'Satu himpunan menempel pada satu titik data.',
      benar: 'Beri batas bawah.'
    },
    {
      salah: 'Memakai faktor lupa saat datanya jarang berubah.',
      kenapa: 'Pengetahuan lama yang masih benar ikut hilang.',
      benar: 'Pakai 1, atau turunkan hanya saat perubahan terdeteksi.'
    }
  ],

  analogi: `Bayangkan memasang **rak dinding** dengan siku yang bisa digeser dan papan di atasnya.

Untuk posisi siku mana pun, papannya tinggal diletakkan: langsung pas, tidak perlu dicoba-coba. Yang perlu dicoba hanya posisi sikunya. Orang yang mencoba menggeser siku dan papan sekaligus, masing-masing satu milimeter, akan menghabiskan sore hanya untuk hal yang **separuhnya sudah pasti jawabannya**.`,

  latihan: [
    'Tambahkan early stopping ke bagian 3 dan laporkan putaran yang dipilihnya.',
    'Coba faktor lupa 0,99 dan 0,8. Bandingkan galat sebelum dan sesudah perubahan.',
    'Ubah laju belajarnya menjadi sepuluh kali lipat. Apa yang rusak lebih dulu?',
    'Tambahkan aturan yang menolak langkah kalau dua pusat bertukar urutan.'
  ],
  kunci: [
    {
      petunjuk: 'Sisihkan sebagian data untuk memantau. Simpan parameter yang terbaik, dan berhenti kalau lama tidak membaik.',
      bahasa: 'python',
      kode: `import math, random
def ls(B, y, d=1e-6):                                                 # kuadrat terkecil
    n = len(B[0]); M = [[sum(b[i] * b[j] for b in B) + d * (i == j) for j in range(n)] + [sum(b[i] * v for b, v in zip(B, y))] for i in range(n)]
    for i in range(n):
        p = max(range(i, n), key=lambda k: abs(M[k][i])); M[i], M[p] = M[p], M[i]
        for k in range(n):
            if k != i: f = M[k][i] / M[i][i]; M[k] = [a - f * c for a, c in zip(M[k], M[i])]
    return [M[i][n] / M[i][i] for i in range(n)]
def bobot(x, P): w = [math.exp(-((x - c) / s) ** 2 / 2) + 1e-12 for c, s in P]; t = sum(w); return [v / t for v in w]
def maka(D, P): return ls([[v * u for v in bobot(x, P) for u in (x, 1)] for x, _ in D], [y for _, y in D])
def galat(D, P, K): return math.sqrt(sum((sum(v * (K[2 * i] * x + K[2 * i + 1]) for i, v in enumerate(bobot(x, P))) - y) ** 2 for x, y in D) / len(D))
def langkah(D, P, K, laju):                                           # turun gradien untuk pusat dan lebar
    G = [[0, 0] for _ in P]
    for x, y in D:
        w = bobot(x, P); f = [K[2 * i] * x + K[2 * i + 1] for i in range(len(P))]; o = sum(a * b for a, b in zip(w, f))
        for i, (c, s) in enumerate(P): d = 2 * (o - y) / len(D) * (f[i] - o) * w[i]; G[i][0] += d * (x - c) / s ** 2; G[i][1] += d * (x - c) ** 2 / s ** 3
    return [(c - laju * a, max(.05, s - laju * b)) for (c, s), (a, b) in zip(P, G)]
f = lambda x: math.tanh(6 * (x - .7)) + .3 * x
r = random.Random(2); kotor = lambda n: [(x, f(x) + r.gauss(0, .3)) for x in (r.uniform(-2, 2) for _ in range(n))]; L, V, U = kotor(25), kotor(20), kotor(300)
def latih(n, lebar, sabar=60, maks=400, laju=.05):
    P = [(-2 + 4 * i / (n - 1), lebar) for i in range(n)]; K = maka(L, P); terbaik = (galat(V, P, K), 0, P, K)
    for t in range(1, maks + 1):
        P = langkah(L, P, K, laju); K = maka(L, P); g = galat(V, P, K)
        if g < terbaik[0]: terbaik = (g, t, P, K)
        if t - terbaik[1] >= sabar: break
    return t, terbaik, (P, K)
for n, l in ((8, .35), (3, 1)): t, (g, p, P, K), akhir = latih(n, l); print(f"{n} aturan: berhenti di putaran {t}, dipilih putaran {p} | latih {galat(L, P, K):.3f}, pantau {g:.3f}, data baru {galat(U, P, K):.3f} | kalau diteruskan sampai berhenti {galat(U, *akhir):.3f}")`,
      keluaran: `8 aturan: berhenti di putaran 60, dipilih putaran 0 | latih 0.180, pantau 0.376, data baru 0.369 | kalau diteruskan sampai berhenti 0.411
3 aturan: berhenti di putaran 400, dipilih putaran 400 | latih 0.268, pantau 0.306, data baru 0.324 | kalau diteruskan sampai berhenti 0.324`,
      catatan: `**Untuk 8 aturan, yang dipilih adalah putaran yang sangat awal.** Bagian MAKA-nya sudah menghafal sejak putaran 0, dan setiap putaran memperburuknya.

**Jadi early stopping di sini memberi kabar lain:** masalahnya bukan lamanya latihan, melainkan **terlalu banyak aturan** untuk 25 data. Dengan 3 aturan, hasil pada data baru lebih baik.

**Data pantau yang hanya 20 titik juga goyah.** Kalau datanya sesedikit ini, lebih baik memakai validasi silang.`
    },
    {
      petunjuk: 'Ingatan efektifnya kira-kira 1 / (1 − λ). Berapa untuk 0,99 dan 0,8?',
      jawab: '0,99 mengingat sekitar **100** data; 0,8 hanya sekitar **5** data, padahal parameternya enam.',
      bahasa: 'python',
      kode: `import math, random
f = lambda x: math.tanh(6 * (x - .7)) + .3 * x; AWAL = [(-2, 1), (0, 1), (2, 1)]
def bobot(x): w = [math.exp(-((x - c) / s) ** 2 / 2) for c, s in AWAL]; t = sum(w); return [v / t * u for v in w for u in (x, 1)]
def berjalan(lupa, derau):
    K, S, q, h = [0.0] * 6, [[1e3 * (i == j) for j in range(6)] for i in range(6)], random.Random(4), []
    for t in range(600):
        x = q.uniform(-2, 2); benar = f(x) * (1 if t < 300 else .4); b = bobot(x); o = sum(k * v for k, v in zip(K, b)); h.append(abs(o - benar)); e = benar + q.gauss(0, derau) - o
        g = [sum(s * v for s, v in zip(R, b)) for R in S]; d = lupa + sum(a * v for a, v in zip(g, b)); K = [k + a * e / d for k, a in zip(K, g)]; S = [[(S[i][j] - g[i] * g[j] / d) / lupa for j in range(6)] for i in range(6)]
    return [sum(h[a:b]) / (b - a) for a, b in ((200, 300), (300, 350), (500, 600))]
for derau in (0, .2):
    print(f"derau {derau}:   sebelum aus   50 langkah pertama sesudahnya   akhirnya")
    for l in (1, .99, .95, .8): a, b, c = berjalan(l, derau); print(f"  lupa {l:<5}{a:>11.3f}{b:>25.3f}{c:>22.3f}")`,
      keluaran: `derau 0:   sebelum aus   50 langkah pertama sesudahnya   akhirnya
  lupa 1          0.122                    0.674                 0.370
  lupa 0.99       0.123                    0.573                 0.084
  lupa 0.95       0.128                    0.294                 0.049
  lupa 0.8        0.163                    0.140                 0.061
derau 0.2:   sebelum aus   50 langkah pertama sesudahnya   akhirnya
  lupa 1          0.122                    0.672                 0.379
  lupa 0.99       0.122                    0.584                 0.104
  lupa 0.95       0.141                    0.321                 0.088
  lupa 0.8        0.222                    0.230                 0.163`,
      catatan: `**0,8 paling cepat mengikuti perubahan.** Dalam 50 langkah pertama galatnya paling kecil, dengan atau tanpa derau.

**Harganya terlihat saat keadaannya tenang.** Dengan derau, galatnya sebelum aus hampir dua kali yang lain, karena setiap pengukuran yang meleset langsung diikuti.

**0,99 sebaliknya:** tenang, tetapi lama sadar. Yang terbaik di akhir, di kedua keadaan, adalah **0,95**.

**Pilih dari dua pertanyaan:** seberapa sering keadaannya berubah, dan seberapa berderau sensornya. Untuk alat yang aus perlahan dengan sensor biasa, 0,95 sampai 0,99 masuk akal.`
    },
    {
      petunjuk: 'Naikkan dari 0,05 menjadi 0,5. Catat tiga hal: apakah galatnya masih selalu turun, apakah urutan pusatnya terjaga, dan apakah angkanya meledak.',
      bahasa: 'python',
      kode: `import math
def ls(B, y, d=1e-6):                                                 # kuadrat terkecil
    n = len(B[0]); M = [[sum(b[i] * b[j] for b in B) + d * (i == j) for j in range(n)] + [sum(b[i] * v for b, v in zip(B, y))] for i in range(n)]
    for i in range(n):
        p = max(range(i, n), key=lambda k: abs(M[k][i])); M[i], M[p] = M[p], M[i]
        for k in range(n):
            if k != i: f = M[k][i] / M[i][i]; M[k] = [a - f * c for a, c in zip(M[k], M[i])]
    return [M[i][n] / M[i][i] for i in range(n)]
def bobot(x, P): w = [math.exp(-((x - c) / s) ** 2 / 2) + 1e-12 for c, s in P]; t = sum(w); return [v / t for v in w]
def maka(D, P): return ls([[v * u for v in bobot(x, P) for u in (x, 1)] for x, _ in D], [y for _, y in D])
def galat(D, P, K): return math.sqrt(sum((sum(v * (K[2 * i] * x + K[2 * i + 1]) for i, v in enumerate(bobot(x, P))) - y) ** 2 for x, y in D) / len(D))
def langkah(D, P, K, laju):                                           # turun gradien untuk pusat dan lebar
    G = [[0, 0] for _ in P]
    for x, y in D:
        w = bobot(x, P); f = [K[2 * i] * x + K[2 * i + 1] for i in range(len(P))]; o = sum(a * b for a, b in zip(w, f))
        for i, (c, s) in enumerate(P): d = 2 * (o - y) / len(D) * (f[i] - o) * w[i]; G[i][0] += d * (x - c) / s ** 2; G[i][1] += d * (x - c) ** 2 / s ** 3
    return [(c - laju * a, max(.05, s - laju * b)) for (c, s), (a, b) in zip(P, G)]
f = lambda x: math.tanh(6 * (x - .7)) + .3 * x
D = [(i / 10, f(i / 10)) for i in range(-20, 21)]
def coba(laju, hibrida=True, n=400):
    P, K = [(-2, 1), (0, 1), (2, 1)], [0.0] * 6; K = maka(D, P) if hibrida else K; g = [galat(D, P, K)]; naik = tukar = None
    for t in range(1, n + 1):
        Q = langkah(D, P, K, laju)
        if hibrida: K = maka(D, Q)
        else:
            G = [0] * 6
            for x, y in D: b = [v * u for v in bobot(x, P) for u in (x, 1)]; e = 2 * (sum(k * v for k, v in zip(K, b)) - y) / len(D); G = [a + e * v for a, v in zip(G, b)]
            K = [k - laju * a for k, a in zip(K, G)]
        P = Q; g.append(galat(D, P, K))
        if naik is None and g[-1] > g[-2] * 1.0001: naik = t
        if tukar is None and any(a[0] > b[0] for a, b in zip(P, P[1:])): tukar = t
        if g[-1] > 1e6: return f"MELEDAK di putaran {t}"
    return f"galat akhir {g[-1]:.4f} | pertama kali naik di putaran {naik or '-'} | pusat bertukar di putaran {tukar or '-'}"
for l in (.05, .5, 5): print(f"hibrida, laju {l:<4}: {coba(l)}")
for l in (.05, .5, 5): print(f"gradien saja, laju {l:<4}: {coba(l, False)}")`,
      berubah: 'laju 5 .*',
      keluaran: `hibrida, laju 0.05: galat akhir 0.1312 | pertama kali naik di putaran - | pusat bertukar di putaran -
hibrida, laju 0.5 : galat akhir 0.0207 | pertama kali naik di putaran 150 | pusat bertukar di putaran -
hibrida, laju 5   : galat akhir 0.1399 | pertama kali naik di putaran 8 | pusat bertukar di putaran 57
gradien saja, laju 0.05: galat akhir 0.0598 | pertama kali naik di putaran - | pusat bertukar di putaran -
gradien saja, laju 0.5 : galat akhir 0.1242 | pertama kali naik di putaran 25 | pusat bertukar di putaran -
gradien saja, laju 5   : MELEDAK di putaran 10`,
      catatan: `**Yang rusak lebih dulu adalah turunnya galat yang teratur.** Dengan laju sepuluh kali lipat, latihannya memang jauh lebih cepat, tetapi galatnya mulai bergoyang naik-turun.

**Dengan laju seratus kali lipat, artinya ikut rusak:** pusat himpunannya bertukar tempat, sehingga "rendah" berada di kanan "sedang".

**Cara hibrida lebih tahan,** karena bagian MAKA-nya dihitung langsung dan tidak pernah meledak.

**Kebiasaan yang baik:** simpan parameter terbaik yang pernah dicapai, bukan yang terakhir.

**Angkamu bisa berbeda di baris laju 5.** Latihan yang tidak stabil memperbesar beda pembulatan antar-komputer. Kesimpulannya tetap sama.`
    },
    {
      petunjuk: 'Setelah setiap langkah, periksa urutannya. Kalau rusak, kembalikan dan perkecil langkahnya.',
      bahasa: 'python',
      kode: `import math
def ls(B, y, d=1e-6):                                                 # kuadrat terkecil
    n = len(B[0]); M = [[sum(b[i] * b[j] for b in B) + d * (i == j) for j in range(n)] + [sum(b[i] * v for b, v in zip(B, y))] for i in range(n)]
    for i in range(n):
        p = max(range(i, n), key=lambda k: abs(M[k][i])); M[i], M[p] = M[p], M[i]
        for k in range(n):
            if k != i: f = M[k][i] / M[i][i]; M[k] = [a - f * c for a, c in zip(M[k], M[i])]
    return [M[i][n] / M[i][i] for i in range(n)]
def bobot(x, P): w = [math.exp(-((x - c) / s) ** 2 / 2) + 1e-12 for c, s in P]; t = sum(w); return [v / t for v in w]
def maka(D, P): return ls([[v * u for v in bobot(x, P) for u in (x, 1)] for x, _ in D], [y for _, y in D])
def galat(D, P, K): return math.sqrt(sum((sum(v * (K[2 * i] * x + K[2 * i + 1]) for i, v in enumerate(bobot(x, P))) - y) ** 2 for x, y in D) / len(D))
def langkah(D, P, K, laju):                                           # turun gradien untuk pusat dan lebar
    G = [[0, 0] for _ in P]
    for x, y in D:
        w = bobot(x, P); f = [K[2 * i] * x + K[2 * i + 1] for i in range(len(P))]; o = sum(a * b for a, b in zip(w, f))
        for i, (c, s) in enumerate(P): d = 2 * (o - y) / len(D) * (f[i] - o) * w[i]; G[i][0] += d * (x - c) / s ** 2; G[i][1] += d * (x - c) ** 2 / s ** 3
    return [(c - laju * a, max(.05, s - laju * b)) for (c, s), (a, b) in zip(P, G)]
f = lambda x: math.tanh(6 * (x - .7)) + .3 * x
D = [(i / 10, f(i / 10)) for i in range(-20, 21)]
def sah(P, jarak=.3): return all(b[0] - a[0] >= jarak for a, b in zip(P, P[1:])) and all(-2.5 <= c <= 2.5 and .15 <= s <= 2 for c, s in P)
def latih(laju, jaga, n=300):
    P = [(-2, 1), (0, 1), (2, 1)]; K = maka(D, P); tolak = 0
    for _ in range(n):
        Q = langkah(D, P, K, laju); M = maka(D, Q)
        if jaga and (not sah(Q) or galat(D, Q, M) > galat(D, P, K)): tolak += 1; laju /= 2; continue
        P, K = Q, M
    return P, galat(D, P, K), tolak, laju
for jaga in (False, True): P, g, t, l = latih(5, jaga); print("dengan penjaga" if jaga else "tanpa penjaga ", f"| galat {g:.4f} | ditolak {t} kali, laju akhir {l:.3g} |", " ".join(f"{n}:{c:.2f}/{s:.2f}" for n, (c, s) in zip(("rendah", "sedang", "tinggi"), P)))`,
      berubah: 'tanpa penjaga .*',
      keluaran: `tanpa penjaga  | galat 0.0777 | ditolak 0 kali, laju akhir 5 | rendah:-0.89/0.94 sedang:-0.77/0.85 tinggi:1.35/0.36
dengan penjaga | galat 0.0022 | ditolak 4 kali, laju akhir 0.312 | rendah:-2.02/0.90 sedang:-0.52/0.44 tinggi:1.74/0.40`,
      catatan: `**Tanpa penjaga,** "rendah" dan "sedang" hampir bertumpuk (−0,89 dan −0,77). Dua nama untuk satu hal yang sama, dan aturannya tidak bisa lagi dibacakan ke siapa pun. Galatnya pun jauh lebih besar.

**Dengan penjaga, dua hal didapat sekaligus:** artinya terjaga, dan laju belajarnya menyesuaikan diri. Laju yang terlalu besar dibagi dua sampai langkahnya bisa diterima.

**Syarat jaraknya harus lebih besar dari nol.** Kalau hanya "tidak boleh bertukar", dua pusat bisa menempel, dan dua himpunan dengan nama berbeda menjadi sama.

**Angkamu bisa berbeda di baris tanpa penjaga.** Di komputer lain, "sedang" malah melewati "rendah". Latihan yang tidak stabil memperbesar beda pembulatan yang sangat kecil.`
    }
  ]
});

TOPICS.push({
  id: 'nf-struktur',
  judul: 'Menentukan Banyaknya Aturan: Kisi atau Kelompok',
  kategori: 'nf',
  tag: ['identifikasi struktur', 'ledakan aturan', 'subtractive clustering', 'grid partition', 'ANFIS', 'kutukan dimensi', 'radius'],
  ringkas: 'Kenapa membuat semua kombinasi aturan cepat menjadi mustahil, dan bagaimana kepadatan data menunjukkan tempat aturan yang benar-benar perlu.',

  fungsi: `**Memilih sedikit aturan di tempat datanya berada, bukan di semua tempat yang mungkin.**

Terpakai di:

- **Data dengan banyak masukan** — sensor, rekam medis, keuangan
- **Titik awal pelatihan** — pusat kelompok menjadi himpunan awal
- **Sistem yang harus ringkas** — lima aturan bisa dibaca, 729 tidak
- **Mengetahui kekosongan** — kombinasi yang belum pernah terjadi`,

  feynman: {
    inti: `Kota mana yang perlu halte? Cara pertama: pasang halte di **setiap perempatan**. Pasti lengkap, tetapi sebagian besar tidak pernah didatangi orang.

Cara kedua: lihat di mana orang berkumpul. Pasang halte pertama di tempat paling ramai. Lalu anggap orang di sekitar situ sudah terlayani, dan cari tempat ramai berikutnya. Berhenti ketika yang tersisa tinggal sedikit.

Aturan fuzzy sama. Membuat semua kombinasi berarti memasang halte di setiap perempatan, dan jumlah perempatannya berlipat tiga setiap kali ada masukan baru.`,
    istilah: [
      { awam: 'semua kombinasi himpunan dijadikan aturan', teknis: 'partisi kisi (grid partition)' },
      { awam: 'titik terpadat dipilih, sekitarnya diredam', teknis: 'pengelompokan subtraktif' },
      { awam: 'jarak yang dianggap satu kelompok', teknis: 'radius pengaruh' },
      { awam: 'memilih banyaknya dan letak aturan', teknis: 'identifikasi struktur' },
      { awam: 'menyetel angka di dalamnya', teknis: 'identifikasi parameter' }
    ],
    uji: [
      'Kenapa menambah satu masukan bisa melipatgandakan banyaknya aturan?',
      'Kenapa sekitar titik yang terpilih harus diredam?',
      'Kapan partisi kisi tetap pilihan yang lebih baik?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menaksir banyak aturan, menjalankan pengelompokan subtraktif, dan memilih radiusnya.',
    alat: ['Python', 'Data yang sudah dinormalkan', 'Topik Fuzzy C-Means'],
    langkah: [
      { judul: 'Normalkan semua masukan',
        isi: `Radius hanya berarti kalau skalanya sama.` },
      { judul: 'Hitung kepadatan setiap titik',
        isi: `Banyaknya tetangga, ditimbang jaraknya.` },
      { judul: 'Pilih yang terpadat, redam sekitarnya',
        isi: `Radius peredamnya lebih besar supaya pusat berikutnya tidak menempel.` },
      { judul: 'Ulangi sampai sisanya kecil',
        isi: `Misalnya 15% dari kepadatan awal.` },
      { judul: 'Bandingkan beberapa radius',
        isi: `Pilih menurut galat validasi, lalu menurut ringkasnya.` }
    ],
    cek: [
      'Banyak angka MAKA lebih kecil dari banyak data',
      'Setiap aturan dikunjungi cukup data',
      'Radius dipilih dengan data validasi',
      'Hasilnya dibandingkan dengan kisi kecil'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — empat aturan lawan dua puluh tujuh',

  konsep: `
**Ledakan aturan**

Banyak aturan kisi adalah m^n. Tiga himpunan dengan 10 masukan: 59.049 aturan. Tidak ada data yang cukup untuk mengisi semuanya, dan tidak ada orang yang sanggup membacanya.

**Pengelompokan subtraktif**

Setiap titik diberi nilai kepadatan: jumlah exp(−4d²/ra²) ke semua titik lain. Titik terpadat menjadi pusat. Lalu kepadatan semua titik dikurangi menurut jaraknya ke pusat itu, dengan radius 1,5 kali lebih besar. Banyak kelompoknya **tidak perlu ditentukan**, berbeda dengan fuzzy c-means.

**Dari pusat ke aturan**

Satu pusat menjadi satu aturan. Koordinatnya menjadi pusat himpunan di setiap masukan, dan lebarnya ra/√8. Bagian MAKA dicari dengan kuadrat terkecil.

**Membandingkan**

| | Kisi | Kelompok |
|---|---|---|
| banyak aturan | m^n | sesuai data |
| himpunan dipakai bersama | ya | tidak |
| mudah dibaca | ya, kalau sedikit | himpunannya bisa mirip-mirip |
| cakupan | seluruh ruang | hanya dekat data |

**Cara lain**

- **Pohon keputusan** — daunnya menjadi aturan
- **Partisi sebar** — kotak dibelah hanya di tempat galatnya besar
- **Algoritma genetika** — memilih himpunan bagian aturan
- **Tumbuh dan pangkas** — aturan ditambah saat ada data yang tidak tertangani
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`while True:
    m = max(P)
    if m < henti * awal:
        return C
    c = X[P.index(m)]        # titik terpadat menjadi pusat`,
      penjelasan: `
**Bagian 1**: dari 2 ke 10 masukan, aturannya naik dari 9 ke 59.049.

**Bagian 2**: 80 contoh dari empat kelompok. Kisi butuh 108 angka MAKA, **lebih banyak dari datanya**. Galat latihnya kecil (0,147), galat data barunya 0,225. Empat aturan subtraktif: 0,176 dan 0,167, lebih baik pada data baru dengan 16 angka.

**Bagian 3**: keempat pusat yang ditemukan sangat dekat dengan pusat sebenarnya, misalnya (0,47; 0,83; 0,48) untuk (0,5; 0,8; 0,5).

**Bagian 4**: radius kecil menghasilkan 7 aturan dan galat terbaik, 0,117. Radius besar menghasilkan satu aturan dan galat 0,497. Pilihannya bukan hanya soal galat: 4 aturan dengan 0,126 mungkin lebih berharga daripada 7 aturan.

**Bagian 5**: sembilan dari 27 kotak kisi tidak pernah dikunjungi satu data pun.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Berapa aturan, dan di mana? Kisi penuh lawan
# pengelompokan subtraktif.
# ============================================
import math
import random

print("1) Aturan kalau semua kombinasi dibuat (3 himpunan)")
for n in (2, 4, 6, 10):
    print(f"   {n:2} masukan: {3 ** n:6} aturan,"
          f" {3 ** n * (n + 1):7} angka MAKA")

r = random.Random(3)
PUSAT = [(.2, .2, .8), (.8, .3, .2), (.5, .8, .5), (.2, .8, .2)]


def contoh(n):
    h = []
    for _ in range(n):
        k = r.randrange(4)
        x = [min(1, max(0, r.gauss(c, .07))) for c in PUSAT[k]]
        h.append((x, [1, 4, 2, 5][k] + (x[0] - x[1]) * 2
                  + r.gauss(0, .1)))
    return h


def subtraktif(X, ra=.5, henti=.15):
    """Titik terpadat menjadi pusat, lalu sekitarnya diredam."""
    j = lambda a, b: sum((p - q) ** 2 for p, q in zip(a, b))
    P = [sum(math.exp(-4 * j(a, b) / ra ** 2) for b in X) for a in X]
    awal, C = max(P), []
    while True:
        m = max(P)
        if m < henti * awal:
            return C
        c = X[P.index(m)]
        C.append(c)
        P = [p - m * math.exp(-4 * j(x, c) / (1.5 * ra) ** 2)
             for p, x in zip(P, X)]


def pecahkan(A, b):
    n = len(b)
    M = [v[:] + [w] for v, w in zip(A, b)]
    for i in range(n):
        p = max(range(i, n), key=lambda k: abs(M[k][i]))
        M[i], M[p] = M[p], M[i]
        for k in range(i + 1, n):
            f = M[k][i] / M[i][i]
            if f:
                M[k] = [a - f * c for a, c in zip(M[k], M[i])]
    x = [0] * n
    for i in range(n - 1, -1, -1):
        x[i] = (M[i][n] - sum(M[i][j] * x[j]
                              for j in range(i + 1, n))) / M[i][i]
    return x


def baris(x, C, s):
    w = [math.exp(-sum((a - b) ** 2 for a, b in zip(x, c)) / (2 * s * s))
         + 1e-12 for c in C]
    t = sum(w)
    return [v / t * u for v in w for u in (*x, 1)]


def latih(D, C, s, redam=1e-4):
    B = [baris(x, C, s) for x, _ in D]
    k = len(B[0])
    A = [[sum(b[i] * b[j] for b in B) + redam * (i == j)
          for j in range(k)] for i in range(k)]
    return pecahkan(A, [sum(b[i] * y for b, (_, y) in zip(B, D))
                        for i in range(k)])


def galat(D, C, s, K):
    return math.sqrt(sum((sum(a * b for a, b in zip(baris(x, C, s), K))
                          - y) ** 2 for x, y in D) / len(D))


L, U = contoh(80), contoh(400)
print("\n2) Tiga masukan, 80 contoh: dua cara menaruh aturan")
kisi = [(a, b, c) for a in (0, .5, 1) for b in (0, .5, 1)
        for c in (0, .5, 1)]
C = subtraktif([x for x, _ in L])
for nama, P, s in (("kisi 3 x 3 x 3", kisi, .21), ("subtraktif", C, .18)):
    K = latih(L, P, s)
    print(f"   {nama:<15}: {len(P):2} aturan, {len(K):3} angka, latih"
          f" {galat(L, P, s, K):.3f}, data baru {galat(U, P, s, K):.3f}")

print("\n3) Pusat yang ditemukan")
for c in C:
    print("  ", [round(v, 2) for v in c])

print("\n4) Radius menentukan banyak aturan")
for ra in (.2, .35, .5, .8, 1.5):
    P = subtraktif([x for x, _ in L], ra)
    s = ra / math.sqrt(8)
    K = latih(L, P, s)
    print(f"   radius {ra:<4}: {len(P):2} aturan, latih"
          f" {galat(L, P, s, K):.3f}, data baru {galat(U, P, s, K):.3f}")

print("\n5) Kotak kisi yang tidak pernah dikunjungi data")
isi = {tuple(round(v * 2) for v in x) for x, _ in L}
print(f"   terisi {len(isi)} dari 27")`
  },

  output: `1) Aturan kalau semua kombinasi dibuat (3 himpunan)
    2 masukan:      9 aturan,      27 angka MAKA
    4 masukan:     81 aturan,     405 angka MAKA
    6 masukan:    729 aturan,    5103 angka MAKA
   10 masukan:  59049 aturan,  649539 angka MAKA

2) Tiga masukan, 80 contoh: dua cara menaruh aturan
   kisi 3 x 3 x 3 : 27 aturan, 108 angka, latih 0.147, data baru 0.225
   subtraktif     :  4 aturan,  16 angka, latih 0.176, data baru 0.167

3) Pusat yang ditemukan
   [0.47, 0.83, 0.48]
   [0.19, 0.18, 0.8]
   [0.86, 0.29, 0.19]
   [0.21, 0.78, 0.18]

4) Radius menentukan banyak aturan
   radius 0.2 :  7 aturan, latih 0.072, data baru 0.117
   radius 0.35:  4 aturan, latih 0.107, data baru 0.126
   radius 0.5 :  4 aturan, latih 0.173, data baru 0.165
   radius 0.8 :  3 aturan, latih 0.427, data baru 0.330
   radius 1.5 :  1 aturan, latih 0.529, data baru 0.497

5) Kotak kisi yang tidak pernah dikunjungi data
   terisi 18 dari 27`,

  proyek: [
    {
      nama: '81 aturan atau 3 aturan untuk bunga iris (praktikum Kecerdasan Buatan)',
      isi: `Praktikum KB-ku memakai data iris: 150 bunga, empat ukuran, tiga jenis. Untuk catatan ini kubandingkan dua cara menaruh aturan ANFIS, dengan validasi silang 10 lipatan:

| Cara | Aturan | Angka MAKA | Benar dari 150 |
|---|---|---|---|
| kisi, 2 himpunan | 16 | 240 | 143 |
| kisi, 3 himpunan | 81 | 1.215 | 142 |
| kelompok, radius 0,5 | 3 | 45 | 144 |
| kelompok, radius 0,8 | 2 | 30 | **147** |

Dengan 81 aturan ada 1.215 angka untuk 135 bunga latihan. Persamaannya hanya bisa dipecahkan karena diberi sedikit peredam, dan pada data latih hasilnya 99,5% benar. Pada bunga baru, tidak lebih baik dari yang lain.

Dua hal yang perlu jujur. Selisih 142 sampai 147 hanya lima bunga, jadi urutannya bisa berubah kalau lipatannya diacak ulang. Radiusnya juga kucoba empat kali pada data yang sama, sehingga angka 147 sedikit terlalu optimis. Yang bisa disimpulkan dengan aman: **dua atau tiga aturan sudah setara dengan 81**.

Kasus stok barang bernasib sama. Kisi penuhnya 81 aturan, dan soal praktikumnya memberi enam.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai kisi penuh untuk banyak masukan.',
      kenapa: 'Aturannya lebih banyak dari datanya.',
      benar: 'Kelompokkan datanya atau pilih fiturnya dulu.'
    },
    {
      salah: 'Mengelompokkan tanpa menormalkan.',
      kenapa: 'Masukan dengan angka besar menentukan segalanya.',
      benar: 'Ubah ke rentang yang sama.'
    },
    {
      salah: 'Memilih radius dari galat latih.',
      kenapa: 'Radius terkecil selalu tampak menang.',
      benar: 'Pakai data validasi.'
    },
    {
      salah: 'Menganggap daerah tanpa aturan aman.',
      kenapa: 'Sistemnya tetap menjawab di sana, tanpa dasar.',
      benar: 'Tandai masukan yang jauh dari semua pusat.'
    }
  ],

  analogi: `Bayangkan menyiapkan **buku frasa untuk turis**.

Kamu bisa mencetak semua kombinasi kata kerja, benda, dan tempat: jutaan kalimat, hampir semuanya tidak pernah diucapkan. Atau kamu mendengarkan turis selama seminggu dan mencatat dua puluh kalimat yang paling sering keluar. Buku kedua tidak bisa menjawab segalanya, tetapi muat di saku. Yang penting, kamu tahu ada kalimat yang **belum tercantum**, bukan pura-pura lengkap.`,

  latihan: [
    'Untuk 5 masukan dengan 2 himpunan, berapa aturan dan berapa angka MAKA?',
    'Tambahkan satu data pencilan. Apakah ia menjadi pusat sendiri?',
    'Bandingkan dengan fuzzy c-means untuk 4 kelompok pada data yang sama.',
    'Hitung jarak masukan baru ke pusat terdekat, dan tentukan kapan sistem harus berkata "tidak tahu".'
  ],
  kunci: [
    {
      petunjuk: 'Aturannya 2 pangkat 5. Setiap aturan orde satu punya satu angka untuk setiap masukan, ditambah satu tetapan.',
      jawab: `- **Aturan:** 2⁵ = **32**
- **Angka MAKA per aturan:** 5 + 1 = 6
- **Jumlahnya:** 32 × 6 = **192**`,
      bahasa: 'python',
      kode: `print("masukan   aturan   angka MAKA   angka JIKA (pusat, lebar)")
for n in (2, 5, 8, 10): print(f"{n:>7}{2 ** n:>9,}{2 ** n * (n + 1):>13,}{2 * n * 2:>13}")`,
      keluaran: `masukan   aturan   angka MAKA   angka JIKA (pusat, lebar)
      2        4           12            8
      5       32          192           20
      8      256        2,304           32
     10    1,024       11,264           40`,
      catatan: `**Sebagai pegangan,** sediakan sedikitnya beberapa data untuk setiap angka yang dicari. Untuk 192 angka, itu berarti sekitar seribu data yang tersebar merata di semua kombinasi.

**Angka JIKA-nya hanya 20,** karena himpunannya dipakai bersama oleh semua aturan. Yang meledak hanya bagian MAKA.

**Kalau data tidak cukup,** pakai konsekuen tetap (orde nol): cukup 32 angka.`
    },
    {
      petunjuk: 'Satu titik yang sendirian punya sedikit tetangga. Berapa kepadatannya dibanding pusat yang ramai?',
      bahasa: 'python',
      kode: `import math, random
r = random.Random(3); PUSAT = [(.2, .2, .8), (.8, .3, .2), (.5, .8, .5), (.2, .8, .2)]; X = [[min(1, max(0, r.gauss(c, .07))) for c in PUSAT[r.randrange(4)]] for _ in range(80)]; ANEH = [1.0, 1.0, 1.0]
def subtraktif(X, ra=.5, henti=.15):
    j = lambda a, b: math.dist(a, b) ** 2; P = [sum(math.exp(-4 * j(a, b) / ra ** 2) for b in X) for a in X]; awal, C = max(P), []; A = P[:]
    while max(P) >= henti * awal: m = max(P); c = X[P.index(m)]; C.append(c); P = [p - m * math.exp(-4 * j(x, c) / (1.5 * ra) ** 2) for p, x in zip(P, X)]
    return C, A, awal
for nama, D in (("tanpa pencilan", X), ("satu pencilan", X + [ANEH]), ("lima di tempat yang sama", X + [ANEH] * 5)):
    C, A, awal = subtraktif(D); print(f"{nama:<25}: {len(C)} pusat, pencilan menjadi pusat: {ANEH in C}", f"| kepadatannya {A[-1] / awal:.0%} dari yang terpadat" if ANEH in D else "")
C, *_ = subtraktif(X + [ANEH], henti=.02); print(f"batas henti 0,02         : {len(C)} pusat, pencilan menjadi pusat: {ANEH in C}")`,
      keluaran: `tanpa pencilan           : 4 pusat, pencilan menjadi pusat: False 
satu pencilan            : 4 pusat, pencilan menjadi pusat: False | kepadatannya 5% dari yang terpadat
lima di tempat yang sama : 5 pusat, pencilan menjadi pusat: True | kepadatannya 23% dari yang terpadat
batas henti 0,02         : 7 pusat, pencilan menjadi pusat: True`,
      catatan: `**Satu pencilan tidak menjadi pusat,** karena kepadatannya jauh di bawah batas henti 15%.

**Yang menentukan adalah batas henti itu.** Kalau diturunkan sampai 2%, titik yang sendirian pun mendapat aturan sendiri.

**Baris ketiga adalah peringatannya:** lima catatan yang salah di tempat yang sama sudah cukup untuk membuat pusat baru. Sensor yang macet di satu angka menghasilkan persis itu. Buang data kembar sebelum mengelompokkan.`
    },
    {
      petunjuk: 'Fuzzy c-means harus diberi tahu jumlah kelompoknya, dan pusatnya adalah rata-rata tertimbang, bukan salah satu titik data.',
      bahasa: 'python',
      kode: `import math, random
r = random.Random(3); PUSAT = [(.2, .2, .8), (.8, .3, .2), (.5, .8, .5), (.2, .8, .2)]; X = [[min(1, max(0, r.gauss(c, .07))) for c in PUSAT[r.randrange(4)]] for _ in range(80)]
def subtraktif(ra=.5, henti=.15):
    P = [sum(math.exp(-4 * math.dist(a, b) ** 2 / ra ** 2) for b in X) for a in X]; awal, C = max(P), []
    while max(P) >= henti * awal: m = max(P); c = X[P.index(m)]; C.append(c); P = [p - m * math.exp(-4 * math.dist(x, c) ** 2 / (1.5 * ra) ** 2) for p, x in zip(P, X)]
    return C
def fcm(C, putaran=60):
    for _ in range(putaran):
        U = [[1 / sum((max(math.dist(x, c), 1e-9) / max(math.dist(x, d), 1e-9)) ** 2 for d in C) for c in C] for x in X]; C = [[sum(u[k] ** 2 * x[i] for u, x in zip(U, X)) / sum(u[k] ** 2 for u in U) for i in range(3)] for k in range(len(C))]
    return C
meleset = lambda C: sum(min(math.dist(p, c) for c in C) for p in PUSAT) / 4; S = subtraktif(); print("subtraktif:", [[round(v, 2) for v in c] for c in S], f"meleset {meleset(S):.3f}"); F = fcm(S); print("fcm       :", [[round(v, 2) for v in c] for c in F], f"meleset {meleset(F):.3f}")
A = [fcm([random.Random(s).choice(X) for _ in range(1)] + random.Random(s + 99).sample(X, 3)) for s in range(20)]; print(f"fcm dari 20 awal acak: {sum(meleset(c) < .05 for c in A)} menemukan keempat pusat"); print("fcm diberi 3 pusat   :", [[round(v, 2) for v in c] for c in fcm(S[:3])])`,
      keluaran: `subtraktif: [[0.18, 0.19, 0.75], [0.21, 0.83, 0.21], [0.53, 0.82, 0.54], [0.75, 0.3, 0.18]] meleset 0.048
fcm       : [[0.2, 0.2, 0.79], [0.18, 0.81, 0.18], [0.47, 0.81, 0.52], [0.78, 0.32, 0.17]] meleset 0.028
fcm dari 20 awal acak: 19 menemukan keempat pusat
fcm diberi 3 pusat   : [[0.21, 0.2, 0.78], [0.21, 0.8, 0.19], [0.54, 0.71, 0.45]]`,
      catatan: `**Pusat fcm sedikit lebih tepat,** karena ia merata-ratakan. Subtraktif hanya boleh memilih salah satu titik data.

**Tetapi fcm butuh dua hal yang disediakan subtraktif:** jumlah kelompoknya, dan titik awalnya. Karena itu keduanya sering dipakai **berurutan**: subtraktif mencari berapa dan di mana, lalu fcm merapikan.

**Kalau diberi jumlah yang salah,** fcm tidak mengeluh. Dengan tiga pusat, kelompok (0,8; 0,3; 0,2) tidak punya wakil sama sekali. Tandanya hanya samar: pusat ketiga tertarik menjauh dari (0,5; 0,8; 0,5) menjadi (0,54; 0,71; 0,45).`
    },
    {
      petunjuk: 'Ukur dulu jarak data latih ke pusat terdekatnya. Batas yang wajar sedikit di atas yang terjauh.',
      bahasa: 'python',
      kode: `import math, random
r = random.Random(3); PUSAT = [(.2, .2, .8), (.8, .3, .2), (.5, .8, .5), (.2, .8, .2)]; acak = lambda: [min(1, max(0, r.gauss(c, .07))) for c in PUSAT[r.randrange(4)]]; X, UJI = [acak() for _ in range(80)], [acak() for _ in range(2000)]
C = [[.47, .83, .48], [.19, .18, .8], [.86, .29, .19], [.21, .78, .18]]; dekat = lambda x: min(math.dist(x, c) for c in C); J = sorted(map(dekat, X)); ASING = [[r.random() for _ in range(3)] for _ in range(2000)]
print("jarak data latih: separuhnya di bawah", round(J[40], 3), "| 95% di bawah", round(J[76], 3), "| terjauh", round(J[-1], 3))
for b in (J[76], J[-1], 1.5 * J[-1]): print(f"batas {b:.3f}: data biasa ditolak {sum(dekat(x) > b for x in UJI) / 2000:>5.1%}, titik sembarang ditolak {sum(dekat(x) > b for x in ASING) / 2000:.1%}")
for x in ([.5, .8, .5], [.5, .5, .5], [1, 1, 1]): print(x, f"jarak {dekat(x):.2f} |", *(f"batas {b:.2f}: {'dijawab' if dekat(x) <= b else 'tidak tahu'} " for b in (J[-1], 1.5 * J[-1])))`,
      keluaran: `jarak data latih: separuhnya di bawah 0.112 | 95% di bawah 0.208 | terjauh 0.239
batas 0.208: data biasa ditolak  4.6%, titik sembarang ditolak 84.5%
batas 0.239: data biasa ditolak  1.1%, titik sembarang ditolak 77.9%
batas 0.359: data biasa ditolak  0.0%, titik sembarang ditolak 50.3%
[0.5, 0.8, 0.5] jarak 0.05 | batas 0.24: dijawab  batas 0.36: dijawab 
[0.5, 0.5, 0.5] jarak 0.33 | batas 0.24: tidak tahu  batas 0.36: dijawab 
[1, 1, 1] jarak 0.76 | batas 0.24: tidak tahu  batas 0.36: tidak tahu`,
      catatan: `**Batasnya pilihan, bukan rumus.** Batas ketat menolak sebagian data yang wajar. Batas longgar menjawab beberapa yang seharusnya tidak.

**Pilih menurut akibatnya:** kalau jawaban yang salah berbahaya, pakai yang ketat, dan teruskan yang ditolak ke manusia.

**Titik (0,5; 0,5; 0,5) adalah contoh yang bagus.** Ia ada di tengah-tengah rentang setiap masukan, jadi pemeriksaan rentang meloloskannya, padahal tidak ada data di sekitarnya. Batas yang ketat menolaknya, batas yang longgar menjawabnya.

**Catat yang ditolak.** Kalau sering muncul di tempat yang sama, itulah tempat aturan baru dibutuhkan.`
    }
  ]
});

TOPICS.push({
  id: 'nf-wang-mendel',
  judul: 'Menyusun Aturan dari Data (Wang-Mendel)',
  kategori: 'nf',
  tag: ['wang-mendel', 'ekstraksi aturan', 'basis aturan', 'aturan bentrok', 'aturan fuzzy dari data', 'mamdani', 'kelengkapan'],
  ringkas: 'Mengubah tabel data menjadi daftar aturan fuzzy dalam satu kali baca, menangani aturan yang bentrok, dan menemukan bagian yang belum punya aturan.',

  fungsi: `**Mendapat aturan fuzzy yang bisa dibaca ketika ada catatan data tetapi tidak ada pakar yang bisa diwawancarai.**

Terpakai di:

- **Meniru operator** — catat tindakannya, susun aturannya
- **Peramalan deret waktu** — contoh asli di makalahnya
- **Titik awal neuro-fuzzy** — aturan dari data, lalu himpunannya dilatih
- **Memeriksa aturan pakar** — apakah catatannya setuju?`,

  feynman: {
    inti: `Kamu mengamati pelayan warung selama sebulan. Setiap kejadian ditulis: "panas, ramai, ia menyalakan kipas kencang". Setiap catatan **sudah berbentuk aturan**. Tinggal dibaca.

Lalu ada dua catatan yang bertentangan. Panas dan ramai, tetapi kipasnya pelan. Mana yang dipakai? Lihat mana yang lebih **meyakinkan**: kejadian saat benar-benar panas dan benar-benar ramai lebih berharga daripada yang tanggung.

Yang tersisa adalah kejadian yang tidak pernah kamu lihat. Untuk itu, catatanmu diam. Diam bukan jawaban "pelan"; diam berarti belum tahu.`,
    istilah: [
      { awam: 'seberapa cocok satu data dengan aturannya', teknis: 'derajat aturan' },
      { awam: 'JIKA-nya sama, MAKA-nya berbeda', teknis: 'aturan bentrok' },
      { awam: 'kotak kombinasi yang belum punya aturan', teknis: 'basis aturan tidak lengkap' },
      { awam: 'aturan dari pakar dan dari data digabung', teknis: 'basis aturan gabungan' },
      { awam: 'satu kali membaca data, tanpa mengulang', teknis: 'metode satu lintasan' }
    ],
    uji: [
      'Kenapa derajat aturan dihitung sebagai hasil kali?',
      'Kenapa satu catatan salah tulis bisa merusak banyak?',
      'Kenapa menambah himpunan bisa membuat sistem tidak punya jawaban?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun aturan dari tabel data, menyelesaikan bentrok, dan menghitung cakupannya.',
    alat: ['Python', 'Tabel masukan dan keluaran', 'Himpunan fuzzy untuk setiap kolom'],
    langkah: [
      { judul: 'Bagi setiap kolom menjadi himpunan',
        isi: `Tiga atau lima, merata dulu.` },
      { judul: 'Ubah setiap baris menjadi aturan',
        isi: `Ambil himpunan dengan derajat terbesar di setiap kolom.` },
      { judul: 'Hitung derajat aturannya',
        isi: `Hasil kali semua derajat, termasuk keluarannya.` },
      { judul: 'Selesaikan yang bentrok',
        isi: `Ambil derajat terbesar, atau lakukan pemungutan suara.` },
      { judul: 'Periksa kotak yang kosong',
        isi: `Isi dari pakar, atau biarkan sistem mengaku tidak tahu.` }
    ],
    cek: [
      'Banyaknya bentrok dilaporkan',
      'Kotak kosong diketahui jumlahnya',
      'Diuji pada data baru',
      'Aturannya dibaca ulang oleh orang yang paham'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — sembilan aturan kipas dari 200 catatan',

  konsep: `
**Lima langkah Wang-Mendel**

Bagi ruang menjadi himpunan, buat aturan dari setiap data, beri derajat, pilih pemenang di setiap bentrok, lalu pakai untuk menjawab. Semuanya sekali jalan, tanpa laju belajar.

**Banyaknya aturan**

Paling banyak satu aturan per kotak, dan tidak pernah lebih dari banyaknya data. Ini berbeda dengan kisi penuh: kotak yang tidak pernah terjadi tidak dibuatkan aturan.

**Menangani bentrok**

| Cara | Kelebihan | Kelemahan |
|---|---|---|
| derajat terbesar | sederhana | satu data salah bisa menang |
| pemungutan suara tertimbang | tahan salah tulis | kejadian langka kalah |
| simpan keduanya dengan bobot | tidak ada yang hilang | aturannya lebih sulit dibaca |

**Himpunan sedikit atau banyak**

- **Sedikit** — cepat lengkap, kasar
- **Banyak** — halus, tetapi butuh data jauh lebih banyak dan mudah bolong

**Menggabungkan dengan pakar**

Aturan pakar bisa dimasukkan ke tabel yang sama dengan derajatnya sendiri. Di kotak yang datanya kosong, aturan pakar mengisi. Di kotak yang bertentangan, perbedaannya layak **dibicarakan**, bukan sekadar dihitung.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`kuat = math.prod(a for _, a in J) * d        # derajat aturan
if s in R and R[s][0] != k:
    bentrok += 1
if s not in R or kuat > R[s][1]:             # yang terkuat menang
    R[s] = (k, kuat)`,
      penjelasan: `
**Bagian 1**: dari 200 catatan muncul 9 aturan yang masuk akal. "Suhu kecil" selalu berakhir di "kecil", berapa pun lembapnya. Ada 23 catatan yang bertentangan dengan aturan yang sedang berlaku saat dibaca, biasanya di perbatasan dua himpunan.

**Bagian 2**: menambah himpunan tanpa menambah data tidak gratis. Dengan 15 himpunan dan 30 catatan, 57,6% masukan **tidak punya jawaban**, dan galat 0,047 di baris itu hanya dihitung dari yang terjawab. Dengan 3 himpunan, dari 200 ke 2.000 catatan galatnya tetap 0,056: batasnya ada di kasarnya himpunan, bukan di data.

**Bagian 3**: satu catatan salah tulis yang kebetulan tepat di pusat himpunan mendapat derajat 1, menang mutlak, dan jawaban di (0,5; 0,5) menjadi **0,00** alih-alih 0,47. Pemungutan suara mengembalikannya ke 0,50.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Wang-Mendel: menyusun aturan fuzzy langsung
# dari tabel data, tanpa pelatihan berulang.
# ============================================
import math
import random


def nama_himpunan(n):
    return {3: ["kecil", "sedang", "besar"],
            5: ["SK", "K", "S", "B", "SB"]}.get(n, [str(i) for i in
                                                    range(n)])


def anggota(v, n):
    """Segitiga merata di 0..1: (himpunan, derajat) terbesar."""
    k = min(n - 1, max(0, round(v * (n - 1))))
    return k, 1 - abs(v * (n - 1) - k)


def derajat(v, k, n):
    return max(0.0, 1 - abs(v * (n - 1) - k))


def susun(D, n):
    """Satu data, satu aturan; yang bentrok, terkuat yang menang."""
    R, bentrok = {}, 0
    for x, y in D:
        J = [anggota(v, n) for v in x]
        k, d = anggota(y, n)
        kuat = math.prod(a for _, a in J) * d
        s = tuple(a for a, _ in J)
        if s in R and R[s][0] != k:
            bentrok += 1
        if s not in R or kuat > R[s][1]:
            R[s] = (k, kuat)
    return R, bentrok


def hitung(R, x, n):
    a = b = 0
    for s, (k, _) in R.items():
        w = math.prod(derajat(v, i, n) for v, i in zip(x, s))
        a += w * k / (n - 1)
        b += w
    return a / b if b else None


r = random.Random(1)
kipas = lambda s, l: min(1, max(0, .7 * s + .5 * s * l))


def contoh(n, derau=.03):
    h = []
    for _ in range(n):
        x = (r.random(), r.random())
        h.append((x, min(1, max(0, kipas(*x) + r.gauss(0, derau)))))
    return h


L, U = contoh(200), contoh(1000, 0)
print("1) Aturan kipas dari 200 catatan (suhu, lembap -> putaran)")
R, b = susun(L, 3)
N = nama_himpunan(3)
for (s, l), (k, d) in sorted(R.items()):
    print(f"   JIKA suhu {N[s]:<6} DAN lembap {N[l]:<6} MAKA"
          f" {N[k]:<6} ({d:.2f})")
print(f"   {len(R)} aturan dari 9; data yang bentrok: {b}")


def nilai(R, U, n):
    h = [(hitung(R, x, n), y) for x, y in U]
    ada = [(a, y) for a, y in h if a is not None]
    return (math.sqrt(sum((a - y) ** 2 for a, y in ada) / len(ada)),
            1 - len(ada) / len(h))


print("\n2) Banyak himpunan, banyak contoh")
print("   himpunan  contoh  aturan   galat   tanpa jawaban")
for n in (3, 5, 9, 15):
    for m in (30, 200, 2000):
        R, _ = susun(contoh(m), n)
        g, k = nilai(R, U, n)
        print(f"   {n:8} {m:7} {len(R):7} {g:7.3f} {k:10.1%}")

print("\n3) Satu catatan salah tulis")
bersih = [(x, kipas(*x)) for x, _ in L]
R, _ = susun(bersih, 5)
print(f"   tanpa salah tulis: galat {nilai(R, U, 5)[0]:.3f}")
R, _ = susun(bersih + [((.5, .5), 0.0)], 5)
print(f"   satu salah tulis : galat {nilai(R, U, 5)[0]:.3f},"
      f" di (0.5, 0.5) = {hitung(R, (.5, .5), 5):.2f}"
      f" (benar {kipas(.5, .5):.2f})")


def suara(D, n):
    """Perbaikan: semua data memilih, ditimbang derajatnya."""
    H = {}
    for x, y in D:
        J = [anggota(v, n) for v in x]
        s = tuple(a for a, _ in J)
        k, d = anggota(y, n)
        w = math.prod(a for _, a in J) * d
        H.setdefault(s, {}).setdefault(k, 0)
        H[s][k] += w
    return {s: (max(h, key=h.get), 1) for s, h in H.items()}


R = suara(bersih + [((.5, .5), 0.0)], 5)
print(f"   dengan pemungutan suara: galat {nilai(R, U, 5)[0]:.3f},"
      f" di (0.5, 0.5) = {hitung(R, (.5, .5), 5):.2f}")`
  },

  output: `1) Aturan kipas dari 200 catatan (suhu, lembap -> putaran)
   JIKA suhu kecil  DAN lembap kecil  MAKA kecil  (0.94)
   JIKA suhu kecil  DAN lembap sedang MAKA kecil  (0.65)
   JIKA suhu kecil  DAN lembap besar  MAKA kecil  (0.59)
   JIKA suhu sedang DAN lembap kecil  MAKA sedang (0.70)
   JIKA suhu sedang DAN lembap sedang MAKA sedang (0.93)
   JIKA suhu sedang DAN lembap besar  MAKA sedang (0.79)
   JIKA suhu besar  DAN lembap kecil  MAKA sedang (0.58)
   JIKA suhu besar  DAN lembap sedang MAKA besar  (0.76)
   JIKA suhu besar  DAN lembap besar  MAKA besar  (0.78)
   9 aturan dari 9; data yang bentrok: 23

2) Banyak himpunan, banyak contoh
   himpunan  contoh  aturan   galat   tanpa jawaban
          3      30       8   0.095       0.0%
          3     200       9   0.056       0.0%
          3    2000       9   0.056       0.0%
          5      30      14   0.095       0.0%
          5     200      25   0.051       0.0%
          5    2000      25   0.037       0.0%
          9      30      22   0.091      28.3%
          9     200      73   0.033       0.0%
          9    2000      81   0.026       0.0%
         15      30      28   0.047      57.6%
         15     200     125   0.043       5.2%
         15    2000     224   0.022       0.0%

3) Satu catatan salah tulis
   tanpa salah tulis: galat 0.037
   satu salah tulis : galat 0.088, di (0.5, 0.5) = 0.00 (benar 0.47)
   dengan pemungutan suara: galat 0.041, di (0.5, 0.5) = 0.50`,

  proyek: [
    {
      nama: 'Bisakah enam aturan stok ditemukan dari datanya? (praktikum Kecerdasan Buatan)',
      isi: `Di praktikum KB aku menulis enam aturan stok barang dari soal. Untuk catatan ini kubalik: kubuat data dari sistem itu, lalu Wang-Mendel kuminta menemukan aturannya tanpa diberi tahu.

| Contoh | Aturan ditemukan | Aturan asli yang ketemu | Tambahan |
|---|---|---|---|
| 200 | 52 | 6 dari 6 | 46 |
| 1.000 | 64 | 6 dari 6 | 58 |
| 5.000 | 66 | 6 dari 6 | 60 |

Keenamnya ditemukan, dan semuanya dengan jawaban yang benar. Tetapi ia juga menulis **60 aturan** yang tidak pernah kubuat. Dari mana?

Himpunan fuzzy saling tumpang tindih. Barang terjual 60 paling cocok disebut "sedang", tetapi angka 28 masih sedikit "sedang" walau lebih cocok disebut "rendah". Aturan "terjual sedang" menyala lemah di sana dan menghasilkan jawaban. Wang-Mendel melihat jawaban itu, memilih nama yang paling cocok ("rendah"), lalu menuliskan aturan baru untuk kotak itu.

Aturan tambahannya tidak salah; ia menggambarkan perilaku sistem di pinggiran. Tetapi kalau tujuannya memahami, enam aturan jauh lebih berguna daripada 66. Itu sebabnya aturan dari data hampir selalu perlu **dipangkas**, topik berikutnya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menerima semua aturan hasil data begitu saja.',
      kenapa: 'Aturan dari satu catatan yang keliru ikut masuk.',
      benar: 'Lihat banyaknya data pendukung setiap aturan.'
    },
    {
      salah: 'Memakai banyak himpunan dengan data sedikit.',
      kenapa: 'Banyak masukan tidak punya jawaban.',
      benar: 'Mulai dari tiga himpunan.'
    },
    {
      salah: 'Menjawab nol ketika tidak ada aturan yang menyala.',
      kenapa: 'Nol dibaca sebagai keputusan.',
      benar: 'Kembalikan "tidak tahu" dan tangani terpisah.'
    },
    {
      salah: 'Melaporkan galat tanpa menyebut masukan yang tak terjawab.',
      kenapa: 'Sistem yang bolong tampak akurat.',
      benar: 'Laporkan keduanya.'
    }
  ],

  analogi: `Bayangkan menyusun **peta jalan setapak** dari jejak kaki.

Kamu tidak bertanya kepada siapa pun; cukup menandai tempat yang diinjak. Jejak yang dalam lebih dipercaya daripada yang samar. Hasilnya cepat dan jujur, dengan dua kelemahan: orang tersesat pun meninggalkan jejak, dan tempat yang **tidak pernah diinjak** tampak kosong di peta, entah karena berbahaya atau karena belum ada yang sempat ke sana.`,

  latihan: [
    'Susun aturan dengan tangan dari lima baris data dan tiga himpunan.',
    'Tambahkan syarat: aturan hanya dipakai kalau didukung sedikitnya tiga data. Bagaimana cakupannya?',
    'Ubah nama_himpunan menjadi kata yang wajar untuk lima tingkat suhu.',
    'Tambahkan dua aturan pakar untuk kotak yang kosong pada kasus 30 catatan.'
  ],
  kunci: [
    {
      petunjuk: 'Untuk setiap angka, cari himpunan yang derajatnya paling tinggi. Kalikan ketiga derajatnya menjadi kekuatan aturannya.',
      jawab: `Puncak himpunannya: kecil = 0, sedang = 0,5, besar = 1.

| Suhu | Lembap | Putaran | Aturan | Derajat |
|---|---|---|---|---|
| 0,10 | 0,20 | 0,10 | kecil, kecil → **kecil** | 0,8 × 0,6 × 0,8 = 0,384 |
| 0,60 | 0,40 | 0,50 | sedang, sedang → **sedang** | 0,8 × 0,8 × 1,0 = 0,640 |
| 0,90 | 0,90 | 1,00 | besar, besar → **besar** | 0,8 × 0,8 × 1,0 = 0,640 |
| 0,35 | 0,60 | 0,80 | sedang, sedang → besar | 0,7 × 0,8 × 0,6 = 0,336 |
| 0,80 | 0,10 | 0,70 | besar, kecil → **sedang** | 0,6 × 0,8 × 0,6 = 0,288 |

**Baris kedua dan keempat bentrok:** syaratnya sama, kesimpulannya berbeda. Yang derajatnya lebih besar menang, jadi "sedang".`,
      bahasa: 'python',
      kode: `N = ["kecil", "sedang", "besar"]; D = [((.10, .20), .10), ((.60, .40), .50), ((.90, .90), 1.0), ((.35, .60), .80), ((.80, .10), .70)]; R = {}
def anggota(v): k = min(2, max(0, round(v * 2))); return k, 1 - abs(v * 2 - k)
for (a, b), y in D: (i, p), (j, q), (k, t) = map(anggota, (a, b, y)); w = p * q * t; menang = (i, j) not in R or w > R[i, j][1]; print(f"{N[i]:<6} {N[j]:<6} -> {N[k]:<6} {w:.3f}", "" if menang else "(kalah)"); R[i, j] = (k, w) if menang else R[i, j]
print(len(R), "aturan dari 9 kotak:", {f"{N[i]}, {N[j]}": N[k] for (i, j), (k, _) in R.items()})`,
      keluaran: `kecil  kecil  -> kecil  0.384 
sedang sedang -> sedang 0.640 
besar  besar  -> besar  0.640 
sedang sedang -> besar  0.336 (kalah)
besar  kecil  -> sedang 0.288 
4 aturan dari 9 kotak: {'kecil, kecil': 'kecil', 'sedang, sedang': 'sedang', 'besar, besar': 'besar', 'besar, kecil': 'sedang'}`,
      catatan: '**Lima kotak lain kosong,** karena keadaannya tidak pernah tercatat. Sistemnya tidak mengarang; ia diam.'
    },
    {
      petunjuk: 'Hitung berapa data yang jatuh di setiap kotak, lalu buang aturan yang pendukungnya kurang dari tiga.',
      bahasa: 'python',
      kode: `import math, random
r = random.Random(1); kipas = lambda s, l: min(1, max(0, .7 * s + .5 * s * l)); contoh = lambda n, d: [(x, min(1, max(0, kipas(*x) + r.gauss(0, d)))) for x in ((r.random(), r.random()) for _ in range(n))]
def anggota(v, n): k = min(n - 1, max(0, round(v * (n - 1)))); return k, 1 - abs(v * (n - 1) - k)
def susun(D, n):
    R = {}
    for x, y in D:
        J = [anggota(v, n) for v in x]; k, d = anggota(y, n); s = tuple(a for a, _ in J); w = math.prod(a for _, a in J) * d; m = R.setdefault(s, [k, 0, 0]); m[2] += 1
        if w > m[1]: m[0], m[1] = k, w
    return R
def nilai(R, U, n):
    g, kosong = [], 0
    for x, y in U: B = [(math.prod(max(0, 1 - abs(v * (n - 1) - i)) for v, i in zip(x, s)), k / (n - 1)) for s, (k, *_) in R.items()]; t = sum(w for w, _ in B); kosong += t == 0; g += [(sum(w * k for w, k in B) / t - y) ** 2] if t else []
    return f"{len(R):>2} aturan, galat {math.sqrt(sum(g) / len(g)):.3f}, tanpa jawaban {kosong / len(U):.1%}" if g else " 0 aturan, semua masukan tanpa jawaban"
U = contoh(1000, 0)
for m in (30, 200):
    D = contoh(m, .03)
    for n in (5, 9): R = susun(D, n); print(f"{m:>3} data, {n} himpunan | semua: {nilai(R, U, n)} | didukung >= 3: {nilai({s: v for s, v in R.items() if v[2] >= 3}, U, n)}")`,
      keluaran: ` 30 data, 5 himpunan | semua: 15 aturan, galat 0.116, tanpa jawaban 0.0% | didukung >= 3:  4 aturan, galat 0.193, tanpa jawaban 31.0%
 30 data, 9 himpunan | semua: 25 aturan, galat 0.071, tanpa jawaban 15.8% | didukung >= 3:  0 aturan, semua masukan tanpa jawaban
200 data, 5 himpunan | semua: 25 aturan, galat 0.058, tanpa jawaban 0.0% | didukung >= 3: 22 aturan, galat 0.069, tanpa jawaban 0.0%
200 data, 9 himpunan | semua: 71 aturan, galat 0.039, tanpa jawaban 0.0% | didukung >= 3: 33 aturan, galat 0.055, tanpa jawaban 10.8%`,
      catatan: `**Dengan 200 data dan 5 himpunan, hampir tidak ada ruginya.** Setiap kotak punya cukup pendukung.

**Dengan 30 data, syarat ini terlalu berat.** Dari 15 aturan tersisa 4, dan hampir sepertiga masukan tidak terjawab. Dengan 9 himpunan, tidak ada satu aturan pun yang lolos.

**Yang didapat sebagai gantinya:** satu catatan yang salah tulis tidak bisa lagi membuat aturan sendirian.

**Jalan tengah:** jangan dibuang, tetapi beri tanda "didukung satu data", lalu tanyakan ke pakar.`
    },
    {
      petunjuk: 'Nama yang baik dipakai orang sehari-hari, urutannya jelas, dan artinya tidak bergantung pada nama himpunan lain.',
      jawab: '**Suhu:** dingin, sejuk, nyaman, hangat, panas.',
      bahasa: 'python',
      kode: `NAMA = {"suhu": ["dingin", "sejuk", "nyaman", "hangat", "panas"], "lembap": ["sangat kering", "kering", "biasa", "lembap", "sangat lembap"], "kipas": ["mati", "pelan", "sedang", "kencang", "penuh"]}; BATAS = {"suhu": (18, 34, "°C"), "lembap": (30, 90, "%")}
def nama_himpunan(n, apa): return NAMA[apa] if n == 5 else [f"{apa} tingkat {i + 1}" for i in range(n)]
def arti(apa, k, n=5): a, b, s = BATAS[apa]; return f"{nama_himpunan(n, apa)[k]} (sekitar {a + (b - a) * k / (n - 1):.0f}{s})"
for s, l, k in ((0, 2, 0), (2, 4, 2), (4, 1, 3), (4, 4, 4)): print(f"JIKA suhunya {arti('suhu', s)} DAN udaranya {arti('lembap', l)} MAKA kipas {NAMA['kipas'][k]}")`,
      keluaran: `JIKA suhunya dingin (sekitar 18°C) DAN udaranya biasa (sekitar 60%) MAKA kipas mati
JIKA suhunya nyaman (sekitar 26°C) DAN udaranya sangat lembap (sekitar 90%) MAKA kipas sedang
JIKA suhunya panas (sekitar 34°C) DAN udaranya kering (sekitar 45%) MAKA kipas kencang
JIKA suhunya panas (sekitar 34°C) DAN udaranya sangat lembap (sekitar 90%) MAKA kipas penuh`,
      catatan: `**Kenapa bukan "SK, K, S, B, SB":** orang yang memeriksa aturannya harus mengingat dulu bahwa K berarti kecil, dan "suhu kecil" bukan ungkapan yang dipakai siapa pun.

**Sertakan angkanya.** "Hangat" untuk orang pegunungan berbeda dengan orang pesisir. Dengan "sekitar 30°C", tidak ada yang salah paham.

**Kalau butuh lebih dari tujuh nama,** itu tanda himpunannya terlalu banyak untuk dibaca manusia.`
    },
    {
      petunjuk: 'Daftar dulu kotak yang kosong, lalu pilih dua yang paling sering dikunjungi atau paling berbahaya kalau salah.',
      bahasa: 'python',
      kode: `import math, random
r = random.Random(4); n = 5; kipas = lambda s, l: min(1, max(0, .7 * s + .5 * s * l)); contoh = lambda m, d: [(x, min(1, max(0, kipas(*x) + r.gauss(0, d)))) for x in ((r.random(), r.random()) for _ in range(m))]
S, L, K = ["dingin", "sejuk", "nyaman", "hangat", "panas"], ["sangat kering", "kering", "biasa", "lembap", "sangat lembap"], ["mati", "pelan", "sedang", "kencang", "penuh"]
def anggota(v): k = min(n - 1, max(0, round(v * (n - 1)))); return k, 1 - abs(v * (n - 1) - k)
R = {}
for x, y in contoh(30, .03):
    J = [anggota(v) for v in x]; k, d = anggota(y); s = (J[0][0], J[1][0]); w = J[0][1] * J[1][1] * d
    if s not in R or w > R[s][1]: R[s] = (k, w)
def hitung(R, x): B = [(max(0, 1 - abs(x[0] * 4 - a)) * max(0, 1 - abs(x[1] * 4 - b)), k / 4) for (a, b), (k, _) in R.items()]; t = sum(w for w, _ in B); return sum(w * k for w, k in B) / t if t else None
U = contoh(2000, 0)
def nilai(ket, R): h = [(hitung(R, x), y) for x, y in U]; ada = [(a, y) for a, y in h if a is not None]; print(f"{ket:<22}: {len(R)} aturan, galat {math.sqrt(sum((a - y) ** 2 for a, y in ada) / len(ada)):.3f}, tanpa jawaban {1 - len(ada) / 2000:.1%}")
kosong = [(a, b) for a in range(5) for b in range(5) if (a, b) not in R]; print("kosong:", "; ".join(f"{S[a]} & {L[b]}" for a, b in kosong)); nilai("dari data", R)
tepi = sorted(kosong, key=lambda s: (-s[0], -s[1]))[:2]; PAKAR = {s: (min(4, round(kipas(s[0] / 4, s[1] / 4) * 4)), .5) for s in tepi}
for (a, b), (k, _) in PAKAR.items(): print(f"pakar: JIKA {S[a]} DAN {L[b]} MAKA {K[k]}")
nilai("ditambah dua aturan", {**PAKAR, **R})`,
      keluaran: `kosong: dingin & sangat kering; dingin & sangat lembap; sejuk & sangat lembap; nyaman & lembap; hangat & biasa
dari data             : 20 aturan, galat 0.086, tanpa jawaban 0.0%
pakar: JIKA hangat DAN biasa MAKA kencang
pakar: JIKA nyaman DAN lembap MAKA sedang
ditambah dua aturan   : 22 aturan, galat 0.055, tanpa jawaban 0.0%`,
      catatan: `**Yang didahulukan adalah kotak yang panas,** karena di situlah kipas yang salah paling terasa. Kotak "dingin" boleh dibiarkan: jawabannya hampir pasti "mati".

**\`{**PAKAR, **R}\` berarti aturan dari data menang** kalau keduanya mengisi kotak yang sama. Balik urutannya kalau pakarnya lebih dipercaya.

**Catat asalnya.** Enam bulan lagi, orang yang membaca tabel ini harus tahu mana yang dari data dan mana yang dari pendapat.`
    }
  ]
});

TOPICS.push({
  id: 'nf-klasifikasi',
  judul: 'Klasifikasi Neuro-Fuzzy & Memangkas Aturan',
  kategori: 'nf',
  tag: ['NEFCLASS', 'klasifikasi fuzzy', 'pemangkasan aturan', 'keterbacaan', 'seleksi fitur', 'akurasi', 'neuro-fuzzy'],
  ringkas: 'Pengklasifikasi yang alasannya bisa dibaca: memilih aturan terbaik, menyetel himpunannya dengan batas, dan membuang yang tidak perlu.',

  fungsi: `**Menggolongkan data dengan aturan yang bisa diperiksa orang, lalu membuatnya sependek mungkin tanpa kehilangan ketepatan.**

Terpakai di:

- **Dukungan diagnosis** — dokter harus bisa membantah alasannya
- **Kelayakan kredit** — penolakan perlu penjelasan
- **Pemeriksaan mutu** — operator memahami kapan alarm berbunyi
- **Penemuan pengetahuan** — aturannya sendiri adalah hasilnya`,

  feynman: {
    inti: `Seorang guru senior ditanya bagaimana ia tahu murid mana yang butuh bantuan. Ia memberi 27 aturan. Kepalamu pusing.

Kamu periksa satu per satu. Ternyata semua aturan yang menyebut "jam tidur" bisa dihapus tanpa mengubah hasilnya. Tersisa sembilan, dan semuanya hanya tentang **nilai** dan **kehadiran**.

Yang mengejutkan: hasilnya malah **lebih tepat**. Aturan tentang tidur itu dulu hanya kebetulan cocok dengan murid yang kebetulan ia ingat.`,
    istilah: [
      { awam: 'pengklasifikasi neuro-fuzzy berbasis aturan', teknis: 'NEFCLASS' },
      { awam: 'membuang aturan dan syarat yang tidak perlu', teknis: 'pemangkasan (pruning)' },
      { awam: 'mudah dipahami orang', teknis: 'keterbacaan (interpretability)' },
      { awam: 'himpunan berurutan, tidak saling menelan', teknis: 'kendala semantik' },
      { awam: 'nilai benar dikurangi nilai salah sebuah aturan', teknis: 'skor kinerja aturan' }
    ],
    uji: [
      'Kenapa aturan yang lebih sedikit bisa lebih tepat pada data baru?',
      'Kenapa himpunan "sedang" tidak boleh bergeser melewati "tinggi"?',
      'Bagaimana cara tahu sebuah fitur tidak diperlukan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih aturan menurut skornya, menyetel himpunan dengan batas, dan memangkas fitur dengan data validasi.',
    alat: ['Python', 'Data berlabel', 'Data validasi terpisah'],
    langkah: [
      { judul: 'Buat calon aturan dari data',
        isi: `Setiap data mengusulkan satu kombinasi.` },
      { judul: 'Beri skor',
        isi: `Jumlah derajat untuk kelas yang benar dikurangi untuk kelas lain.` },
      { judul: 'Simpan yang terbaik',
        isi: `Pastikan setiap kelas punya wakil.` },
      { judul: 'Setel himpunannya dengan batas',
        isi: `Urutan dan jarak minimum dijaga.` },
      { judul: 'Pangkas dengan data validasi',
        isi: `Coba buang satu fitur, lalu satu aturan. Kembalikan kalau memburuk.` }
    ],
    cek: [
      'Setiap kelas punya sedikitnya satu aturan',
      'Data tanpa aturan yang menyala dihitung',
      'Pemangkasan memakai validasi, bukan data uji',
      'Orang lain bisa membaca aturannya tanpa penjelasan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari 27 aturan menjadi 9',

  konsep: `
**Cara menjawab**

Setiap aturan menyala sekuat syaratnya yang terlemah. Setiap kelas mengambil aturan terkuatnya. Kelas dengan nilai terbesar menang. Tidak ada titik berat, karena keluarannya nama, bukan angka.

**Melatih tanpa merusak arti**

Pembaruan ala NEFCLASS sederhana: kalau jawabannya salah, himpunan pada aturan yang keliru dipersempit sedikit, dan pada aturan yang benar diperlebar. Contoh di sini memakai cara yang lebih sederhana lagi: geser acak, simpan kalau tidak memburuk.

**Memangkas**

- **Menurut korelasi** — buang fitur yang tidak berhubungan dengan kelasnya
- **Menurut frekuensi** — buang aturan yang jarang menentukan jawaban
- **Menurut duplikasi** — gabungkan aturan yang tinggal sama
- **Menurut kekaburan** — buang syarat yang himpunannya hampir selalu menyala

**Ukuran keterbacaan**

| Ukuran | Pegangan umum |
|---|---|
| banyak aturan | puluhan masih terbaca, ratusan tidak |
| syarat per aturan | paling banyak sekitar tiga |
| himpunan per fitur | paling banyak sekitar tujuh |

**Akurasi atau keterbacaan**

Keduanya sering bertukar, tetapi tidak selalu. Kalau fitur pengganggunya banyak, model yang lebih sederhana menang di keduanya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for x, y in D:
    for s, n in calon.items():
        n[y] += min(mu(v, f, k) for v, f, k in zip(x, F, s))
# skor = nilai kelas terbesar dikurangi nilai kelas lainnya`,
      penjelasan: `
**Bagian 1**: tiga aturan terbaik hanya benar 30%, karena ketiganya tidak mewakili semua kelas. Dengan 27 aturan, 78,9% pada data baru.

**Bagian 2**: menyetel himpunan menaikkan data latih dari 82,0% ke 86,7%, tetapi data baru justru **turun sedikit** ke 77,7%. Versi tanpa batas mirip saja (78,2%). Di sini penyetelan tidak membantu, dan itu hasil yang wajar untuk 150 data.

**Bagian 3**: inilah yang membantu. Tanpa fitur "tidur", aturannya turun dari 27 ke 9 dan data baru **naik** ke 82,5%. Datanya memang kubuat hanya bergantung pada nilai dan kehadiran, dan validasi menemukannya sendiri.

**Bagian 4**: kesembilan aturannya bisa dibaca sekali duduk, dan urutannya masuk akal: makin rendah nilai dan kehadiran, makin berbahaya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Klasifikasi neuro-fuzzy (gaya NEFCLASS): cari
# aturan, setel himpunannya, jaga tetap terbaca.
# ============================================
import math
import random

r = random.Random(6)
ARTI = ["rendah", "sedang", "tinggi"]
FITUR = ["nilai", "hadir", "tidur"]
KELAS = ["aman", "waspada", "bahaya"]


def contoh(n):
    """Kelas ditentukan nilai dan kehadiran; tidur hanya pengalih."""
    h = []
    for _ in range(n):
        x = [r.random() for _ in range(3)]
        s = x[0] + x[1] + r.gauss(0, .08)
        h.append((x, 0 if s > 1.2 else 1 if s > .75 else 2))
    return h


def mu(v, F, k):
    """Segitiga dengan bahu di kedua ujung. F = tiga puncak."""
    if k == 0:
        return 1.0 if v <= F[0] else max(0, (F[1] - v) / (F[1] - F[0]))
    if k == 2:
        return 1.0 if v >= F[2] else max(0, (v - F[1]) / (F[2] - F[1]))
    if v <= F[1]:
        return max(0, (v - F[0]) / (F[1] - F[0]))
    return max(0, (F[2] - v) / (F[2] - F[1]))


def cari_aturan(D, F, banyak):
    """Setiap data mengusulkan; dinilai benar dikurangi salah."""
    calon = {}
    for x, _ in D:
        s = tuple(max(range(3), key=lambda k: mu(v, f, k))
                  for v, f in zip(x, F))
        calon[s] = [0, 0, 0]
    for x, y in D:
        for s, n in calon.items():
            n[y] += min(mu(v, f, k) for v, f, k in zip(x, F, s))
    R = []
    for s, n in calon.items():
        k = n.index(max(n))
        R.append((2 * n[k] - sum(n), s, k))
    R.sort(reverse=True)
    return [(s, k) for _, s, k in R[:banyak]]


def tebak(x, R, F):
    a = [0, 0, 0]
    for s, k in R:
        a[k] = max(a[k], min(
            mu(v, f, i) for v, f, i in zip(x, F, s)))
    return a.index(max(a)) if max(a) > 0 else None


def benar(D, R, F):
    return sum(tebak(x, R, F) == y for x, y in D) / len(D)


L, V, U = contoh(150), contoh(150), contoh(1000)
F0 = [[.15, .5, .85]] * 3
print("1) Memilih aturan terbaik")
for n in (3, 6, 12, 27):
    R = cari_aturan(L, F0, n)
    print(f"   {len(R):2} aturan: latih {benar(L, R, F0):.1%}, data baru"
          f" {benar(U, R, F0):.1%}")


def setel(R, F, D, terikat, putaran=100):
    """Geser puncak sedikit; simpan kalau latihannya membaik."""
    q = random.Random(1)
    F = [f[:] for f in F]
    b = benar(D, R, F)
    for _ in range(putaran):
        G = [f[:] for f in F]
        i, k = q.randrange(len(F)), q.randrange(3)
        G[i][k] += q.gauss(0, .08)
        jarak = .1 if terikat else .001
        if any(f[1] - f[0] < jarak or f[2] - f[1] < jarak for f in G):
            continue
        if terikat and not (0 <= G[i][0] and G[i][2] <= 1):
            continue
        c = benar(D, R, G)
        if c >= b:
            F, b = G, c
    return F


R = cari_aturan(L, F0, 27)
print("\n2) Menyetel himpunan fuzzy")
for t in (True, False):
    F = setel(R, F0, L, t)
    print(f"   {'dengan' if t else 'tanpa '} batas: latih"
          f" {benar(L, R, F):.1%}, data baru {benar(U, R, F):.1%}")
    print("     ", {n: [round(v, 2) for v in f]
                    for n, f in zip(FITUR, F)})
    if t:
        S = F


print("\n3) Fitur mana yang sebenarnya diperlukan?")
hasil = []
for pakai in ((0, 1, 2), (0, 1), (0, 2), (1, 2)):
    D, W, B = ([([x[i] for i in pakai], y) for x, y in A]
               for A in (L, V, U))
    R = cari_aturan(D, [F0[0]] * len(pakai), 27)
    F = setel(R, [F0[0]] * len(pakai), D, True)
    hasil.append((benar(W, R, F), pakai, R, F))
    print(f"   {' + '.join(FITUR[i] for i in pakai):<22}: {len(R):2}"
          f" aturan, validasi {hasil[-1][0]:.1%}, data baru"
          f" {benar(B, R, F):.1%}")

_, pakai, R, F = max(hasil)
print("\n4) Aturan yang tersisa")
for s, k in sorted(R, key=lambda t: t[1]):
    print("   JIKA", " DAN ".join(f"{FITUR[i]} {ARTI[v]}"
                                  for i, v in zip(pakai, s)),
          "MAKA", KELAS[k])`
  },

  output: `1) Memilih aturan terbaik
    3 aturan: latih 32.0%, data baru 30.1%
    6 aturan: latih 58.7%, data baru 53.9%
   12 aturan: latih 79.3%, data baru 70.1%
   27 aturan: latih 82.0%, data baru 78.9%

2) Menyetel himpunan fuzzy
   dengan batas: latih 86.7%, data baru 77.7%
      {'nilai': [0.08, 0.52, 0.88], 'hadir': [0.05, 0.44, 0.91], 'tidur': [0.33, 0.5, 0.84]}
   tanpa  batas: latih 86.7%, data baru 78.2%
      {'nilai': [0.08, 0.52, 0.94], 'hadir': [0.05, 0.46, 0.97], 'tidur': [0.42, 0.69, 0.94]}

3) Fitur mana yang sebenarnya diperlukan?
   nilai + hadir + tidur : 27 aturan, validasi 81.3%, data baru 77.7%
   nilai + hadir         :  9 aturan, validasi 86.0%, data baru 82.5%
   nilai + tidur         :  9 aturan, validasi 53.3%, data baru 54.8%
   hadir + tidur         :  9 aturan, validasi 48.7%, data baru 53.1%

4) Aturan yang tersisa
   JIKA nilai tinggi DAN hadir tinggi MAKA aman
   JIKA nilai tinggi DAN hadir sedang MAKA aman
   JIKA nilai sedang DAN hadir tinggi MAKA aman
   JIKA nilai sedang DAN hadir sedang MAKA waspada
   JIKA nilai rendah DAN hadir tinggi MAKA waspada
   JIKA nilai tinggi DAN hadir rendah MAKA waspada
   JIKA nilai rendah DAN hadir rendah MAKA bahaya
   JIKA nilai sedang DAN hadir rendah MAKA bahaya
   JIKA nilai rendah DAN hadir sedang MAKA bahaya`,

  proyek: [
    {
      nama: 'Lima aturan untuk tiga jenis iris (praktikum Kecerdasan Buatan)',
      isi: `Untuk catatan ini kubuat pengklasifikasi fuzzy untuk data iris dari praktikum KB, dengan tiga himpunan per fitur dan validasi silang 10 lipatan. Himpunannya merata dan tidak dilatih.

| Fitur | Rata-rata aturan | Benar dari 150 |
|---|---|---|
| keempatnya | 15,1 | 138 |
| panjang dan lebar mahkota | **5,0** | **138** |
| panjang mahkota saja | 3,0 | 128 |

Membuang dua ukuran kelopak memotong aturannya menjadi sepertiga tanpa kehilangan satu bunga pun. Lima aturan itu, dari seluruh data:

| Panjang mahkota | Lebar mahkota | Jenis |
|---|---|---|
| kecil | kecil | setosa |
| sedang | sedang | versicolor |
| sedang | besar | virginica |
| besar | sedang | virginica |
| besar | besar | virginica |

Bisa dihafal. ANFIS di topik Menentukan Banyaknya Aturan mencapai 147, jadi harga untuk keterbacaan penuh adalah **sembilan bunga** dari 150. Dengan lima himpunan per fitur, selisihnya mengecil menjadi empat bunga, tetapi aturannya sekitar 13.

Mana yang lebih baik? Untuk menggolongkan bunga secara otomatis, 147. Untuk menjelaskan ke teman bagaimana membedakannya, lima baris di atas.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyimpan aturan terbaik tanpa melihat kelasnya.',
      kenapa: 'Kelas yang kecil tidak punya aturan sama sekali.',
      benar: 'Ambil beberapa yang terbaik per kelas.'
    },
    {
      salah: 'Memangkas dengan melihat data uji.',
      kenapa: 'Hasil akhirnya terlalu optimis.',
      benar: 'Pakai data validasi terpisah.'
    },
    {
      salah: 'Melatih himpunan tanpa batas lalu menyebutnya terbaca.',
      kenapa: '"Rendah" dan "sedang" bisa hampir berimpit.',
      benar: 'Jaga urutan dan jaraknya.'
    },
    {
      salah: 'Menukar akurasi demi keterbacaan tanpa mengukurnya.',
      kenapa: 'Tidak ada yang tahu berapa harganya.',
      benar: 'Laporkan keduanya berdampingan.'
    }
  ],

  analogi: `Bayangkan **koki yang menyederhanakan resep neneknya**.

Resep aslinya 27 langkah. Ia menghilangkan satu langkah, memasak, dan meminta keluarganya mencicipi tanpa diberi tahu. Kalau tidak ada yang sadar, langkah itu dibuang. Akhirnya tersisa sembilan. Yang penting, yang mencicipi **bukan ia sendiri**: orang yang memangkas selalu merasa resepnya tetap enak. Itulah tugas data validasi.`,

  latihan: [
    'Ubah pemilihan aturan supaya mengambil tiga terbaik per kelas. Berapa ketepatannya dengan sembilan aturan?',
    'Dari bagian 4, apakah ada dua aturan yang bisa digabung?',
    'Tambahkan fitur pengganggu kedua. Apakah validasi tetap menemukannya?',
    'Tunjukkan satu data yang salah digolongkan dan aturan mana yang menyebabkannya.'
  ],
  kunci: [
    {
      petunjuk: 'Sekarang aturan dipilih dari satu daftar gabungan. Kelompokkan dulu menurut kelasnya, baru ambil tiga dari masing-masing.',
      bahasa: 'python',
      kode: `import random
r = random.Random(6); F = [.15, .5, .85]; ARTI = ["rendah", "sedang", "tinggi"]; KELAS = ["aman", "waspada", "bahaya"]
def contoh(n):
    h = []
    for _ in range(n): x = [r.random() for _ in range(3)]; s = x[0] + x[1] + r.gauss(0, .08); h.append((x, 0 if s > 1.2 else 1 if s > .75 else 2))
    return h
mu = lambda v, k: (1.0 if v <= F[0] else max(0, (F[1] - v) / .35)) if k == 0 else (1.0 if v >= F[2] else max(0, (v - F[1]) / .35)) if k == 2 else max(0, 1 - abs(v - F[1]) / .35)
def semua(D):
    C = {tuple(max(range(3), key=lambda k: mu(v, k)) for v in x): [0, 0, 0] for x, _ in D}
    for x, y in D:
        for s, n in C.items(): n[y] += min(mu(v, k) for v, k in zip(x, s))
    return sorted(((2 * max(n) - sum(n), s, n.index(max(n))) for s, n in C.items()), reverse=True)
def benar(D, R): return sum((a := [max((min(mu(v, i) for v, i in zip(x, s)) for _, s, k in R if k == c), default=0) for c in range(3)]) and max(a) > 0 and a.index(max(a)) == y for x, y in D) / len(D)
L, V, U = contoh(150), contoh(150), contoh(1000); A = semua(L); P = [a for c in range(3) for a in [a for a in A if a[2] == c][:3]]
for nama, R in (("9 terbaik gabungan", A[:9]), ("3 terbaik per kelas", P), ("semua", A)): print(f"{nama:<20}: {len(R):>2} aturan, per kelas {[sum(a[2] == c for a in R) for c in range(3)]}, latih {benar(L, R):.1%}, data baru {benar(U, R):.1%}")`,
      keluaran: `9 terbaik gabungan  :  9 aturan, per kelas [4, 2, 3], latih 67.3%, data baru 60.9%
3 terbaik per kelas :  9 aturan, per kelas [3, 3, 3], latih 68.7%, data baru 61.9%
semua               : 27 aturan, per kelas [9, 11, 7], latih 82.0%, data baru 78.9%`,
      catatan: `**Daftar gabungan bisa pilih kasih.** Di sini "waspada", yang terjepit di tengah, hanya mendapat dua aturan, sedangkan "aman" mendapat empat. Kalau kelasnya sangat jarang, ia bisa tidak mendapat satu pun.

**Dengan jatah per kelas, setiap kelas punya suara.** Selisih tepatnya hanya sekitar satu persen di sini, tetapi jaminannya penting untuk kelas yang jarang dan berbahaya.

**Sembilan aturan masih kalah dari 27,** karena fitur "tidur" yang tidak berguna membuat setiap aturan hanya menutup sepertiga ruangnya. Menghapus fitur itu lebih menolong daripada menambah aturan.`
    },
    {
      petunjuk: 'Cari dua aturan dengan kesimpulan sama yang hanya berbeda di satu syarat.',
      jawab: `**Ada, bahkan beberapa:**

| Digabung | Menjadi |
|---|---|
| nilai tinggi & hadir tinggi → aman; nilai tinggi & hadir sedang → aman | nilai tinggi & hadir **bukan rendah** → aman |
| nilai rendah & hadir rendah → bahaya; nilai sedang & hadir rendah → bahaya | nilai **bukan tinggi** & hadir rendah → bahaya |`,
      bahasa: 'python',
      kode: `import random
r = random.Random(6); mu = lambda v, k: (1.0 if v <= .15 else max(0, (.5 - v) / .35)) if k == 0 else (1.0 if v >= .85 else max(0, (v - .5) / .35)) if k == 2 else max(0, 1 - abs(v - .5) / .35)
R9 = [((2,), (2,), 0), ((2,), (1,), 0), ((1,), (2,), 0), ((1,), (1,), 1), ((0,), (2,), 1), ((2,), (0,), 1), ((0,), (0,), 2), ((1,), (0,), 2), ((0,), (1,), 2)]
R7 = [((2,), (1, 2), 0), ((1,), (2,), 0), ((1,), (1,), 1), ((0,), (2,), 1), ((2,), (0,), 1), ((0, 1), (0,), 2), ((0,), (1,), 2)]
def tebak(R, x): a = [max(min(max(mu(x[0], i) for i in p), max(mu(x[1], j) for j in q)) for p, q, k in R if k == c) for c in range(3)]; return a.index(max(a))
D = []
for _ in range(5000): x = (r.random(), r.random()); s = sum(x) + r.gauss(0, .08); D.append((x, 0 if s > 1.2 else 1 if s > .75 else 2))
print(f"9 aturan: {sum(tebak(R9, x) == y for x, y in D) / 5000:.1%} | 7 aturan: {sum(tebak(R7, x) == y for x, y in D) / 5000:.1%} | jawaban yang berbeda: {sum(tebak(R9, x) != tebak(R7, x) for x, _ in D)}")`,
      keluaran: '9 aturan: 82.8% | 7 aturan: 82.8% | jawaban yang berbeda: 0',
      catatan: `**Tidak ada jawaban yang berubah.** Untuk pemilihan dengan min dan max, "aturan A ATAU aturan B" sama persis dengan menggabungkan syaratnya.

**Ukuran "bukan rendah" di sini** adalah yang terbesar dari sedang dan tinggi, bukan 1 − rendah. Untuk himpunan ini nilainya sedikit berbeda.

**Tujuh aturan lebih mudah diingat,** dan kalimatnya lebih mirip cara orang bicara: "nilainya bagus dan tidak sering bolos, aman".`
    },
    {
      petunjuk: 'Tambahkan kolom acak kedua, misalnya "nomor sepatu". Coba semua pasangan fitur dengan data validasi.',
      bahasa: 'python',
      kode: `import random
from itertools import combinations
r = random.Random(6); NAMA = ["nilai", "hadir", "tidur", "sepatu"]; mu = lambda v, k: (1.0 if v <= .15 else max(0, (.5 - v) / .35)) if k == 0 else (1.0 if v >= .85 else max(0, (v - .5) / .35)) if k == 2 else max(0, 1 - abs(v - .5) / .35)
def contoh(n):
    h = []
    for _ in range(n): x = [r.random() for _ in range(4)]; s = x[0] + x[1] + r.gauss(0, .08); h.append(([[mu(v, k) for k in range(3)] for v in x], 0 if s > 1.2 else 1 if s > .75 else 2))
    return h
def aturan(D, f):
    C = {tuple(x[i].index(max(x[i])) for i in f): [0, 0, 0] for x, _ in D}
    for x, y in D:
        for s, n in C.items(): n[y] += min(x[i][k] for i, k in zip(f, s))
    return {s: n.index(max(n)) for s, n in C.items()}
def benar(D, R, f):
    b = 0
    for x, y in D:
        a = [0, 0, 0]
        for s, k in R.items(): a[k] = max(a[k], min(x[i][j] for i, j in zip(f, s)))
        b += max(a) > 0 and a.index(max(a)) == y
    return b / len(D)
L, V, U = contoh(150), contoh(150), contoh(500); h = []
for f in [f for n in (2, 3, 4) for f in combinations(range(4), n)]: R = aturan(L, f); h.append((benar(V, R, f), f, len(R), benar(L, R, f), benar(U, R, f)))
for v, f, n, l, u in sorted(h, reverse=True): print(f"{' + '.join(NAMA[i] for i in f):<30} {n:>2} aturan | latih {l:.1%} | validasi {v:.1%} | data baru {u:.1%}")`,
      keluaran: `nilai + hadir                   9 aturan | latih 81.3% | validasi 80.7% | data baru 83.8%
nilai + hadir + tidur          26 aturan | latih 81.3% | validasi 80.0% | data baru 80.6%
nilai + hadir + sepatu         27 aturan | latih 82.0% | validasi 76.7% | data baru 79.0%
nilai + hadir + tidur + sepatu 68 aturan | latih 84.0% | validasi 73.3% | data baru 77.2%
hadir + sepatu                  9 aturan | latih 58.0% | validasi 56.0% | data baru 52.0%
hadir + tidur                   9 aturan | latih 55.3% | validasi 52.0% | data baru 54.8%
hadir + tidur + sepatu         27 aturan | latih 63.3% | validasi 48.7% | data baru 51.8%
nilai + sepatu                  9 aturan | latih 56.0% | validasi 46.7% | data baru 48.0%
nilai + tidur                   9 aturan | latih 56.0% | validasi 46.7% | data baru 47.0%
nilai + tidur + sepatu         27 aturan | latih 58.0% | validasi 45.3% | data baru 51.0%
tidur + sepatu                  9 aturan | latih 44.7% | validasi 34.0% | data baru 33.0%`,
      catatan: `**Validasi tetap menemukan nilai + hadir, tetapi nyaris tidak.** Selisihnya dari gabungan yang memuat "tidur" hanya 0,7 persen, yaitu satu baris dari 150.

**Lihat kolom latih:** gabungan keempat fitur justru yang tertinggi. Kalau memilih dari angka latih, kedua pengganggunya ikut terpakai, dan data barunya turun lebih dari enam persen.

**Kalau hasilnya hampir seri, pilih yang fiturnya paling sedikit.** Aturannya juga lebih mudah dibaca: 9, bukan 68.

**Semakin banyak pengganggu, semakin besar peluang satu di antaranya tampak berguna secara kebetulan.** Dengan 4 fitur ada 11 gabungan. Dengan 20 fitur ada lebih dari sejuta, dan data validasi 150 baris tidak lagi cukup.`
    },
    {
      petunjuk: 'Cetak tebakan yang salah beserta kekuatan setiap aturannya. Yang terkuat adalah yang bertanggung jawab.',
      bahasa: 'python',
      kode: `import random
r = random.Random(6); A = ["rendah", "sedang", "tinggi"]; K = ["aman", "waspada", "bahaya"]; mu = lambda v, k: (1.0 if v <= .15 else max(0, (.5 - v) / .35)) if k == 0 else (1.0 if v >= .85 else max(0, (v - .5) / .35)) if k == 2 else max(0, 1 - abs(v - .5) / .35)
R = [(2, 2, 0), (2, 1, 0), (1, 2, 0), (1, 1, 1), (0, 2, 1), (2, 0, 1), (0, 0, 2), (1, 0, 2), (0, 1, 2)]; salah, siapa = [], {}
for _ in range(2000):
    x = (r.random(), r.random()); s = sum(x) + r.gauss(0, .08); y = 0 if s > 1.2 else 1 if s > .75 else 2; W = sorted(((min(mu(x[0], a), mu(x[1], b)), a, b, k) for a, b, k in R), reverse=True)
    if W[0][3] != y: salah.append((x, sum(x), y, W)); t = f"nilai {A[W[0][1]]} & hadir {A[W[0][2]]} -> {K[W[0][3]]}"; siapa[t] = siapa.get(t, 0) + 1
x, s, y, W = salah[0]; print(f"nilai {x[0]:.2f}, hadir {x[1]:.2f} (jumlah {s:.2f}), sebenarnya {K[y]}")
for w, a, b, k in W[:3]: print(f"   {w:.2f}  nilai {A[a]} & hadir {A[b]} -> {K[k]}")
print(f"\\n{len(salah)} salah dari 2000. Aturan yang paling sering bertanggung jawab:"); [print(f"   {n:>3}  {t}") for t, n in sorted(siapa.items(), key=lambda t: -t[1])[:4]]`,
      keluaran: `nilai 0.47, hadir 0.76 (jumlah 1.23), sebenarnya waspada
   0.74  nilai sedang & hadir tinggi -> aman
   0.26  nilai sedang & hadir sedang -> waspada
   0.08  nilai rendah & hadir tinggi -> waspada

355 salah dari 2000. Aturan yang paling sering bertanggung jawab:
    79  nilai sedang & hadir rendah -> bahaya
    56  nilai rendah & hadir sedang -> bahaya
    53  nilai tinggi & hadir sedang -> aman
    49  nilai sedang & hadir sedang -> waspada`,
      catatan: `**Inilah kelebihan yang tidak dimiliki jaringan saraf biasa:** setiap kesalahan punya nama aturan.

**Cara membacanya:** di sini kesalahannya tersebar, yang teratas hanya 79 dari 355. Seandainya satu aturan bertanggung jawab atas sebagian besar kesalahan, perbaiki aturan itu saja, misalnya dengan menggeser puncak himpunannya, atau memecahnya menjadi dua.

**Sebagian kesalahan memang tidak bisa dihilangkan.** Datanya dibuat dengan derau, jadi mahasiswa yang jumlahnya tepat di batas bisa jatuh ke kelas mana pun.`
    }
  ]
});

TOPICS.push({
  id: 'nf-ragam',
  judul: 'Ragam Neuro-Fuzzy: Fuzzy ART, NEFCON, GARIC & Genetik',
  kategori: 'nf',
  tag: [
    'fuzzy ART',
    'ARTMAP',
    'NEFCON',
    'GARIC',
    'FALCON',
    'genetic fuzzy system',
    'pengendali fuzzy',
    'penguatan'
  ],
  ringkas: 'Yang bisa dilakukan saat tidak ada data berlabel, atau saat hanya ada nilai baik dan buruk.',
  fungsi: `**ANFIS butuh jawaban benar untuk setiap contoh. Dunia sering tidak memberikannya.**

Terpakai di:

- **Pengendali** — tahu suhunya terlalu panas, tetapi tidak tahu putaran kipas yang "benar"
- **Data yang terus datang** — jenis baru muncul setelah sistem dipasang
- **Aturan yang tidak bisa diturunkan** — dicari dengan algoritma genetika`,
  feynman: {
    inti: `**ANFIS**: guru memberi soal **dan** kuncinya.

**NEFCON**: guru hanya berkata "terlalu panas". Kamu mundur dan bertanya, "aturan mana yang tadi paling keras bersuara? Kurangi sedikit."

**GARIC**: ada dua orang. Yang satu bertindak, yang satu mengomentari. Komentatornya juga belajar.

**Fuzzy ART**: tidak ada guru. Kamu menata barang ke kotak, dan membuat kotak baru kalau tidak ada yang cocok. Kotaknya **membesar**, tidak pernah menyusut.

**Genetik**: buat seratus buku aturan, uji semuanya, kawinkan yang terbaik.`,
    istilah: [
      {
        awam: 'hanya berkata "terlalu panas"',
        teknis: 'galat fuzzy'
      },
      {
        awam: 'aturan yang paling keras bersuara',
        teknis: 'firing strength'
      },
      {
        awam: 'komentator',
        teknis: 'critic'
      },
      {
        awam: 'kotak yang membesar',
        teknis: 'hyperbox'
      },
      {
        awam: 'seratus buku aturan',
        teknis: 'populasi sistem fuzzy'
      }
    ],
    uji: [
      'Kenapa ANFIS tidak bisa dilatih langsung untuk pengendali?',
      'Apa peran komplemen (1 − x) di Fuzzy ART?',
      'Apa untungnya menyetel aturan dengan genetika dibanding gradien?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa memilih jenis neuro-fuzzy dari bentuk umpan baliknya, dan menjalankan dua di antaranya.',
    alat: [
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Tentukan umpan baliknya',
        isi: 'Ada jawaban benar? Hanya nilai? Atau tidak ada sama sekali?'
      },
      {
        judul: 'Buat model tiruan sistemnya',
        isi: 'Suhu ruang yang dipengaruhi pemanas dan udara luar.'
      },
      {
        judul: 'Mulai dari aturan kosong',
        isi: 'Semua keluarannya nol. Lihat suhunya tidak terkendali.'
      },
      {
        judul: 'Betulkan aturan yang bersuara',
        isi: 'Sebanding dengan kekuatannya dan besarnya galat.'
      },
      {
        judul: 'Pasang batas',
        isi: 'Aturan "terlalu dingin" tidak boleh memerintahkan pendinginan.'
      },
      {
        judul: 'Kelompokkan tanpa label',
        isi: 'Jalankan Fuzzy ART dengan dua nilai vigilance.'
      }
    ],
    cek: [
      'Suhu mendekati target setelah beberapa putaran',
      'Aturan akhirnya masuk akal dibaca manusia',
      'Jumlah kotak bertambah saat vigilance naik'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `| Sistem | Umpan balik | Aturan | Untuk |
|---|---|---|---|
| ANFIS | jawaban benar | Sugeno | regresi |
| NEFCLASS | kelas benar | fuzzy | klasifikasi |
| NEFCON | galat fuzzy | Mamdani | pengendali |
| GARIC | hadiah, lewat komentator | Mamdani | pengendali |
| FALCON | jawaban benar, dua tahap | Mamdani | umum |
| Fuzzy ART | tidak ada | kotak | pengelompokan |
| Fuzzy ARTMAP | kelas benar | kotak | klasifikasi bertahap |

**Fuzzy ART**

- Masukan dilengkapi komplemennya: I = (x, 1 − x)
- Pilih kotak: T = |I ∧ w| / (α + |w|), dengan ∧ berarti min
- Uji: |I ∧ w| / |I| ≥ ρ
- Belajar: w = β(I ∧ w) + (1 − β)w

Tanpa komplemen, bobotnya terus mengecil dan kotak baru tercipta tanpa henti.

**Genetic fuzzy system**

- **Pittsburgh**: satu kromosom = satu buku aturan lengkap
- **Michigan**: satu kromosom = satu aturan, dan populasinya adalah bukunya
- Tidak butuh turunan, jadi fungsi keanggotaan segitiga dan aturan ya/tidak bisa ikut dicari
- Mahal: setiap penilaian berarti satu simulasi penuh

**Menjaga keterbacaan**

Setelah dilatih, dua himpunan bisa hampir bertumpuk, atau "dingin" bergeser melewati "panas". Batasi: urutannya tetap, tumpang tindihnya wajar, dan jumlah aturannya sedikit. Kalau aturannya tidak bisa dibaca, kelebihan fuzzy hilang.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def komplemen(x): return x + [round(1 - v, 2) for v in x]
def irisan(a, b): return [min(p, q) for p, q in zip(a, b)]

w = komplemen([0.2, 0.3])
for x in ([0.3, 0.3], [0.9, 0.8]):
    i = komplemen(x)
    print(x, "kecocokan %.2f" % (sum(irisan(i, w)) / sum(i)), "| kotak jadi", irisan(i, w))`,
      penjelasan: `Dua angka pertama adalah **sudut bawah** kotak, dua terakhir adalah satu dikurangi **sudut atas**. Jadi [0,2; 0,3; 0,7; 0,7] berarti kotak dari (0,2; 0,3) sampai (0,3; 0,3).

Jumlah |I| selalu sama dengan banyaknya ciri, karena x + (1 − x) = 1. Itulah yang menormalkan masukannya tanpa membuang besarannya.

Titik kedua akan memperbesar kotak sangat lebar. Kecocokannya rendah, sehingga dengan vigilance yang wajar ia mendapat kotak sendiri.`
    }
  ],
  kode: {
    python: String.raw`import random

# ---------- 1. NEFCON sederhana: belajar mengatur pemanas ----------
TARGET, LUAR = 24.0, 10.0
HIMP = {"dingin": (-99, -6, 0), "pas": (-6, 0, 6), "panas": (0, 6, 99)}      # galat = suhu - target
def anggota(nama, e):
    a, b, c = HIMP[nama]
    if nama == "dingin" and e <= b or nama == "panas" and e >= b: return 1.0
    return max(0.0, (e - a) / (b - a) if e <= b else (c - e) / (c - b))
def jalankan(aturan, belajar, langkah=200, laju=0.6, luar=LUAR):
    suhu, jejak = luar, []
    for _ in range(langkah):
        e = suhu - TARGET
        f = {k: anggota(k, e) for k in HIMP}
        daya = sum(f[k] * aturan[k] for k in HIMP) / sum(f.values())
        suhu += 0.1 * (luar - suhu) + 0.05 * daya
        if belajar:
            for k in HIMP:                                                # yang bersuara, yang dibetulkan
                aturan[k] = min(100, max(0, aturan[k] - laju * f[k] * (suhu - TARGET)))
        jejak.append(suhu)
    return sum(abs(s - TARGET) for s in jejak[-50:]) / 50, jejak[-1]
aturan = dict.fromkeys(HIMP, 0.0)
print("== Pengendali tanpa contoh jawaban ==")
print("aturan kosong  : meleset %.1f derajat" % jalankan(dict(aturan), False)[0])
for p in range(5): jalankan(aturan, True)
print("setelah belajar: meleset %.1f derajat" % jalankan(dict(aturan), False)[0])
for k in HIMP: print("  jika ruang %-6s maka daya pemanas %.0f%%" % (k, aturan[k]))
print("saat luar 2 derajat: meleset %.1f derajat" % jalankan(dict(aturan), False, luar=2.0)[0])

# ---------- 2. Fuzzy ART ----------
random.seed(3)
PUSAT = [(0.2, 0.2), (0.75, 0.25), (0.5, 0.8)]
data = [(i, [min(1, max(0, c + random.gauss(0, 0.05))) for c in PUSAT[i]]) for i in range(3) for _ in range(30)]
random.shuffle(data)
def fuzzy_art(rho, alfa=0.01):
    kotak, isi = [], []
    for asal, x in data:
        I = x + [1 - v for v in x]
        iris = [[min(a, b) for a, b in zip(I, w)] for w in kotak]
        for j in sorted(range(len(kotak)), key=lambda j: -sum(iris[j]) / (alfa + sum(kotak[j]))):
            if sum(iris[j]) / len(x) >= rho: kotak[j] = iris[j]; isi[j].append(asal); break
        else: kotak.append(I); isi.append([asal])
    return kotak, isi
print("\n== Fuzzy ART: 90 titik dari 3 kelompok ==")
for rho in (0.3, 0.7, 0.9):
    kotak, isi = fuzzy_art(rho)
    campur = sum(len(set(s)) > 1 for s in isi)
    print("vigilance %.1f: %2d kotak, %d di antaranya bercampur" % (rho, len(kotak), campur))
for w, s in zip(*fuzzy_art(0.7)):
    print("  kotak (%.2f, %.2f) sampai (%.2f, %.2f) berisi %d titik" % (w[0], w[1], 1 - w[2], 1 - w[3], len(s)))

# ---------- 3. Genetik mencari aturan yang sama ----------
random.seed(1)
nilai = lambda g: jalankan(dict(zip(HIMP, g)), False, 120)[0] + jalankan(dict(zip(HIMP, g)), False, 120, luar=2.0)[0]
P = [[random.uniform(0, 100) for _ in HIMP] for _ in range(20)]
for _ in range(15):
    P.sort(key=nilai)
    P = P[:6] + [[min(100, max(0, random.choice(p) + random.gauss(0, 8))) for p in zip(*random.sample(P[:6], 2))] for _ in range(14)]
g = min(P, key=nilai)
print("\n== Genetik, dinilai pada dua cuaca sekaligus ==")
print("aturan:", dict(zip(HIMP, map(round, g))), "| meleset total %.1f derajat" % nilai(g))`
  },
  output: `== Pengendali tanpa contoh jawaban ==
aturan kosong  : meleset 14.0 derajat
setelah belajar: meleset 0.0 derajat
  jika ruang dingin maka daya pemanas 100%
  jika ruang pas    maka daya pemanas 28%
  jika ruang panas  maka daya pemanas 0%
saat luar 2 derajat: meleset 1.1 derajat

== Fuzzy ART: 90 titik dari 3 kelompok ==
vigilance 0.3:  2 kotak, 2 di antaranya bercampur
vigilance 0.7:  3 kotak, 0 di antaranya bercampur
vigilance 0.9: 13 kotak, 0 di antaranya bercampur
  kotak (0.09, 0.08) sampai (0.30, 0.26) berisi 30 titik
  kotak (0.43, 0.69) sampai (0.54, 0.86) berisi 30 titik
  kotak (0.57, 0.13) sampai (0.85, 0.37) berisi 30 titik

== Genetik, dinilai pada dua cuaca sekaligus ==
aturan: {'dingin': 100, 'pas': 28, 'panas': 15} | meleset total 1.2 derajat`,
  proyek: [
    {
      nama: 'Tiga cara, satu pemanas (percobaan untuk catatan ini)',
      isi: `Aku tidak pernah memberi tahu programnya berapa daya pemanas yang benar. Yang kuberi hanya "sekarang terlalu dingin" atau "terlalu panas", dan ternyata itu cukup.

Kelemahannya juga terlihat: aturan yang dipelajari di satu cuaca meleset di cuaca lain, karena sistem hanya menyetel dirinya untuk keadaan yang pernah ia alami. Itulah gunanya menilai di dua cuaca sekaligus.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memakai ANFIS untuk pengendali tanpa data dari operator ahli.',
      kenapa: 'Tidak ada kolom "jawaban benar" untuk dilatih.',
      benar: 'Pakai NEFCON, pembelajaran penguatan, atau rekam operatornya dulu.'
    },
    {
      salah: 'Membiarkan pelatihan menggeser himpunan tanpa batas.',
      kenapa: '"Dingin" bisa berakhir di sebelah kanan "panas".',
      benar: 'Jaga urutan dan tumpang tindihnya setiap kali memperbarui.'
    },
    {
      salah: 'Melatih pengendali langsung di alat sungguhan.',
      kenapa: 'Percobaan awal hampir pasti buruk dan bisa merusak.',
      benar: 'Latih di simulasi, beri batas aman, baru sesuaikan di alat.'
    }
  ],
  analogi: `Belajar menyetel keran air panas.

**ANFIS**: ada stiker "38 derajat = putar segini". **NEFCON**: tidak ada stiker. Kamu hanya merasakan "aduh, panas", lalu memutar sedikit. **GARIC**: adikmu berkomentar dari luar, dan komentarnya makin tepat. **Genetik**: seratus orang mencoba seratus putaran, lalu yang paling nyaman ditiru.`,
  latihan: [
    'Hitung kecocokan Fuzzy ART untuk x = (0,4; 0,6) dengan bobot (0,3; 0,5; 0,5; 0,4).',
    'Ubah laju belajar pemanas menjadi 5. Apa yang terjadi?',
    'Pilih sistem yang tepat: mengelompokkan suara mesin tanpa label, dan menyetel lampu otomatis dari keluhan penghuni.',
    'Tambahkan himpunan "sangat dingin". Apakah hasilnya lebih baik atau hanya lebih rumit?'
  ],
  kunci: [
    {
      petunjuk: 'Lengkapi dulu masukannya dengan 1 − x, lalu ambil yang terkecil di setiap tempat.',
      jawab: `1. **Dilengkapi:** I = (0,4; 0,6; 0,6; 0,4), jumlahnya 2
2. **I ∧ w:** min dengan (0,3; 0,5; 0,5; 0,4) = (0,3; 0,5; 0,5; 0,4), jumlahnya **1,7**
3. **Kecocokan:** 1,7 / 2 = **0,85**
4. **Pilihan:** T = 1,7 / (0,01 + 1,7) = 0,994`,
      bahasa: 'python',
      kode: `x, w = (.4, .6), (.3, .5, .5, .4); I = (*x, *(1 - v for v in x)); m = [min(a, b) for a, b in zip(I, w)]
print("I =", [round(v, 2) for v in I], "| I ^ w =", m, "| cocok", round(sum(m) / sum(I), 3), "| T", round(sum(m) / (.01 + sum(w)), 3)); print(f"kotaknya: ({w[0]}, {w[1]}) sampai ({1 - w[2]}, {1 - w[3]})")
for rho in (.7, .85, .9): print(f"vigilance {rho}:", "masuk ke kotak ini" if sum(m) / sum(I) >= rho - 1e-9 else "ditolak, buat kotak baru")`,
      keluaran: `I = [0.4, 0.6, 0.6, 0.4] | I ^ w = [0.3, 0.5, 0.5, 0.4] | cocok 0.85 | T 0.994
kotaknya: (0.3, 0.5) sampai (0.5, 0.6)
vigilance 0.7: masuk ke kotak ini
vigilance 0.85: masuk ke kotak ini
vigilance 0.9: ditolak, buat kotak baru`,
      catatan: `**I ∧ w sama persis dengan w,** artinya titiknya sudah berada **di dalam** kotak itu. Bobotnya tidak berubah kalau ia masuk.

**Jumlah I selalu 2,** berapa pun x-nya, karena x + (1 − x) = 1 untuk setiap fitur. Itulah gunanya pelengkap: semua masukan sama panjang.

**Dengan vigilance 0,9, titik ini ditolak walaupun ada di dalam kotaknya.** Kotaknya sendiri sudah terlalu besar untuk ketelitian itu.`
    },
    {
      petunjuk: 'Laju 5 berarti setiap kesalahan satu derajat mengubah aturan 5%. Lihat apakah suhunya menetap atau bergoyang.',
      bahasa: 'python',
      kode: `TARGET = 24.0; H = {"dingin": lambda e: 1.0 if e <= -6 else max(0, -e / 6), "pas": lambda e: max(0, 1 - abs(e) / 6), "panas": lambda e: 1.0 if e >= 6 else max(0, e / 6)}
def jalan(A, laju, telat, n=200, luar=10.0):
    J = [luar]
    for t in range(n):
        lihat = J[max(0, t - telat)]; f = {k: m(lihat - TARGET) for k, m in H.items()}; J.append(J[-1] + .1 * (luar - J[-1]) + .05 * sum(f[k] * A[k] for k in H) / sum(f.values()))
        for k in H: A[k] = min(100, max(0, A[k] - laju * f[k] * (J[max(0, t + 1 - telat)] - TARGET)))
    return J
for telat in (0, 3):
    print(f"sensor terlambat {telat} langkah")
    for laju in (.05, .6, 5):
        A = dict.fromkeys(H, 0.0); P = [jalan(A, laju, telat) for _ in range(5)]; J = P[-1][-50:]; uji = jalan(dict(A), 0, telat)[-50:]
        print(f"   laju {laju:<4}: puncak putaran 1 {max(P[0]):.1f}, saat belajar bergoyang {max(J) - min(J):.2f}, setelah selesai meleset {sum(abs(v - TARGET) for v in uji) / 50:.2f} | " + ", ".join(f"{k} {v:.0f}%" for k, v in A.items()))`,
      keluaran: `sensor terlambat 0 langkah
   laju 0.05: puncak putaran 1 21.4, saat belajar bergoyang 0.00, setelah selesai meleset 0.00 | dingin 53%, pas 28%, panas 0%
   laju 0.6 : puncak putaran 1 24.0, saat belajar bergoyang 0.00, setelah selesai meleset 0.00 | dingin 100%, pas 28%, panas 0%
   laju 5   : puncak putaran 1 24.0, saat belajar bergoyang 0.00, setelah selesai meleset 0.00 | dingin 100%, pas 28%, panas 0%
sensor terlambat 3 langkah
   laju 0.05: puncak putaran 1 21.4, saat belajar bergoyang 0.01, setelah selesai meleset 0.03 | dingin 61%, pas 28%, panas 0%
   laju 0.6 : puncak putaran 1 27.9, saat belajar bergoyang 1.75, setelah selesai meleset 0.28 | dingin 100%, pas 26%, panas 0%
   laju 5   : puncak putaran 1 32.4, saat belajar bergoyang 9.59, setelah selesai meleset 2.13 | dingin 100%, pas 50%, panas 0%`,
      catatan: `**Di program halaman ini, laju 5 ternyata tidak merusak apa pun.** Hasil akhirnya sama persis dengan 0,6, dan target dicapai lebih cepat. Sebabnya: sensornya langsung tahu akibat setiap tindakan, jadi yang disalahkan selalu aturan yang benar.

**Beri keterlambatan tiga langkah, dan ceritanya berubah.** Dengan laju 5, ruangannya sempat menembus 32 derajat, terus bergoyang hampir sepuluh derajat, dan aturan "pas" berakhir keliru: 50%, padahal seharusnya 28%. Suhu yang terbaca sekarang adalah akibat dari daya beberapa langkah lalu, tetapi yang disalahkan adalah aturan yang bersuara sekarang.

**Ruangan sungguhan selalu terlambat,** jadi percobaan tanpa keterlambatan memberi rasa aman yang palsu.

**Cara memilihnya:** mulai dari yang kecil, naikkan sampai mulai bergoyang, lalu mundur ke sepertiganya. Atau perkecil lajunya seiring waktu.`
    },
    {
      petunjuk: 'Tanyakan umpan balik apa yang tersedia: tidak ada sama sekali, arah kesalahannya, atau hanya senang dan tidak senang?',
      jawab: `**Suara mesin tanpa label → Fuzzy ART.** Tidak ada jawaban yang bisa dipakai untuk melatih. Fuzzy ART membuat kelompok sendiri, dan kalau suatu hari muncul bunyi baru, ia membuat kelompok baru tanpa merusak yang lama. Bunyi baru itulah yang dicari: mungkin tanda kerusakan.

**Lampu otomatis dari keluhan → NEFCON.** Keluhan "terlalu terang" atau "terlalu gelap" memberi **arah** kesalahannya, walaupun tidak memberi angka yang benar. Itu persis galat fuzzy yang dibutuhkan NEFCON.

| Umpan balik yang ada | Pilih |
|---|---|
| angka yang benar | ANFIS |
| nama kelas yang benar | NEFCLASS, Fuzzy ARTMAP |
| arah: terlalu besar atau terlalu kecil | **NEFCON** |
| hanya baik atau buruk, sering terlambat | GARIC |
| tidak ada | **Fuzzy ART** |

**Kalau penghuninya hanya menekan tombol "tidak nyaman",** arahnya hilang, dan pilihannya bergeser ke GARIC.

**Satu jebakan pada keluhan:** orang yang nyaman tidak mengeluh. Diam harus dihitung sebagai "sudah pas", bukan sebagai data yang hilang. Dan jangan menyimpulkan dari satu orang yang paling rajin mengeluh.`
    },
    {
      petunjuk: 'Pecah "dingin" menjadi dua: sangat dingin mulai dari −12, dingin di sekitar −6. Ukur di beberapa cuaca.',
      bahasa: 'python',
      kode: `TARGET = 24.0
def buat(P):                                                          # P: nama -> puncak galat, berurutan
    N, c = list(P), list(P.values())
    def f(e):
        if e <= c[0]: return {N[0]: 1.0}
        if e >= c[-1]: return {N[-1]: 1.0}
        i = next(i for i in range(len(c) - 1) if c[i] <= e <= c[i + 1]); u = (e - c[i]) / (c[i + 1] - c[i]); return {N[i]: 1 - u, N[i + 1]: u}
    return f
def jalan(f, A, laju, luar, n=200):
    t, J = luar, []
    for _ in range(n):
        w = f(t - TARGET); t += .1 * (luar - t) + .05 * sum(v * A[k] for k, v in w.items())
        for k, v in w.items(): A[k] = min(100, max(0, A[k] - laju * v * (t - TARGET)))
        J.append(t)
    return next((i for i, v in enumerate(J) if v >= 23), "-"), sum(abs(v - TARGET) for v in J[-50:]) / 50
for nama, P in (("3 himpunan", {"dingin": -6, "pas": 0, "panas": 6}), ("4 himpunan", {"sangat dingin": -12, "dingin": -6, "pas": 0, "panas": 6})):
    f, A = buat(P), dict.fromkeys(P, 0.0); [jalan(f, A, .6, 10.0) for _ in range(8)]; print(nama, {k: round(v) for k, v in A.items()})
    for luar in (10, 5, 2): m, g = jalan(f, dict(A), 0, luar); print(f"   luar {luar:>2} derajat: mencapai 23 derajat pada langkah {m}, akhirnya meleset {g:.2f}")`,
      keluaran: `3 himpunan {'dingin': 100, 'pas': 28, 'panas': 0}
   luar 10 derajat: mencapai 23 derajat pada langkah 3, akhirnya meleset 0.00
   luar  5 derajat: mencapai 23 derajat pada langkah 5, akhirnya meleset 0.71
   luar  2 derajat: mencapai 23 derajat pada langkah -, akhirnya meleset 1.14
4 himpunan {'sangat dingin': 100, 'dingin': 83, 'pas': 28, 'panas': 0}
   luar 10 derajat: mencapai 23 derajat pada langkah 3, akhirnya meleset 0.00
   luar  5 derajat: mencapai 23 derajat pada langkah 7, akhirnya meleset 0.89
   luar  2 derajat: mencapai 23 derajat pada langkah -, akhirnya meleset 1.43`,
      catatan: `**Hanya lebih rumit.** Pemanasnya sudah 100% saat "dingin", jadi "sangat dingin" tidak bisa meminta lebih. Himpunan keempat itu tidak menambah pilihan apa pun. Hasilnya malah sedikit lebih buruk: "dingin" sekarang hanya 83%, jadi di cuaca 5 dan 2 derajat melesetnya bertambah.

**Kapan ia berguna?** Kalau tindakannya memang berbeda, misalnya ada pemanas cadangan yang hanya dinyalakan saat sangat dingin.

**Yang lebih dibutuhkan di sini** adalah masukan kedua. Meleset saat cuaca lebih dingin terjadi karena sistemnya tidak tahu suhu **luar**, bukan karena himpunannya kurang.`
    }
  ]
});

TOPICS.push({
  id: 'nf-fam-regresi',
  judul: 'FAM, Fuzzy LVQ & Regresi Fuzzy',
  kategori: 'nf',
  tag: [
    'FAM',
    'fuzzy associative memory',
    'FLVQ',
    'learning vector quantization',
    'regresi fuzzy',
    'Tanaka',
    'max-min',
    'prototipe',
    'Kosko'
  ],
  ringkas: 'Tiga pertemuan lain antara fuzzy dan pembelajaran: ingatan yang menyimpan aturan dalam matriks, prototipe yang belajar bersama, dan garis regresi yang punya lebar.',
  fungsi: `**ANFIS bukan satu-satunya cara menggabungkan fuzzy dan pembelajaran.**

Terpakai di:

- **Kendali fuzzy** — tabel aturan yang disebut matriks FAM
- **Mengelompokkan data** — FLVQ menghindari pusat yang tidak pernah belajar
- **Data sedikit dan samar** — regresi fuzzy memberi rentang, bukan satu angka
- **Silabus Neuro Fuzzy** — ketiganya disebut di sana`,
  feynman: {
    inti: `Tiga gagasan, tiga cerita.

**Ingatan.** Kamu mencium bau tanah basah, dan langsung teringat hujan. Satu hal memanggil hal lain. **FAM** menyimpan pasangan seperti itu untuk himpunan fuzzy: "agak panas" memanggil "kipas agak kencang".

**Belajar bersama.** Beberapa pemandu wisata menunggu rombongan. Kalau hanya yang **terdekat** yang selalu bergerak, pemandu yang jauh akan berdiri selamanya. Di **FLVQ**, semuanya ikut bergeser, yang dekat lebih banyak.

**Garis yang gemuk.** Garis biasa bilang "besok 30 derajat". Orang bijak bilang "antara 28 dan 32". **Regresi fuzzy** menggambar garis yang punya lebar, supaya semua data termuat di dalamnya.`,
    istilah: [
      {
        awam: 'bau memanggil kenangan',
        teknis: 'memori asosiatif'
      },
      {
        awam: 'tabel "kalau ini maka itu"',
        teknis: 'matriks FAM'
      },
      {
        awam: 'pemandu wisata',
        teknis: 'prototipe'
      },
      {
        awam: 'semua pemandu ikut bergeser',
        teknis: 'pembaruan menurut derajat keanggotaan'
      },
      {
        awam: 'garis yang gemuk',
        teknis: 'koefisien fuzzy (pusat dan lebar)'
      }
    ],
    uji: [
      'Kenapa hasil panggilan FAM bisa lebih rendah daripada yang disimpan?',
      'Apa beda LVQ yang hanya menggeser pemenang dan FLVQ?',
      'Kenapa satu data aneh merusak regresi Tanaka?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung matriks FAM dengan tangan, menjelaskan pembaruan FLVQ, dan membaca hasil regresi fuzzy.',
    alat: [
      'Kertas',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Tulis dua himpunan fuzzy',
        isi: 'A = (0,3; 0,7; 1,0; 0,5) dan B = (0,2; 0,4; 0,9).'
      },
      {
        judul: 'Isi matriksnya',
        isi: 'Setiap sel min(a, b).'
      },
      {
        judul: 'Panggil dengan A',
        isi: 'Untuk setiap kolom, ambil maksimum dari min(a, sel).'
      },
      {
        judul: 'Bandingkan dengan B',
        isi: 'Lalu coba panggil dengan A yang puncaknya lebih rendah.'
      },
      {
        judul: 'Gambar lima titik dan garis yang gemuk',
        isi: 'Lebarkan sampai semuanya masuk.'
      }
    ],
    cek: [
      'Panggilan dengan A mengembalikan B secara tepat',
      'Kamu bisa menunjuk titik yang menentukan lebar garisnya'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**1. Fuzzy Associative Memory (Kosko)**

Menyimpan satu aturan "jika A maka B" sebagai matriks:

- **Korelasi minimum**: m_ij = min(a_i, b_j)
- **Korelasi hasil kali**: m_ij = a_i × b_j

**Memanggil** dengan komposisi max-min: b_j = max_i min(a_i, m_ij)

Kalau puncak A minimal setinggi puncak B, B kembali dengan tepat. Kalau A' lebih rendah, hasilnya terpotong setinggi puncak A'.

Beberapa aturan sebaiknya disimpan di **matriks terpisah**, lalu hasilnya digabung. Kalau ditumpuk menjadi satu matriks, aturannya saling mengganggu.

Istilah "matriks FAM" juga dipakai untuk **tabel aturan** kendali fuzzy: baris dan kolomnya masukan, selnya keluaran.

**2. Fuzzy LVQ (Bezdek dan Pal)**

| | LVQ tanpa pengawas biasa | FLVQ |
|---|---|---|
| Yang digeser | hanya pemenang | semua prototipe |
| Besarnya | laju belajar | u^m, dari derajat keanggotaan |
| Titik awal yang jauh | bisa tidak pernah bergerak | tetap ikut bergerak |
| Urutan data | berpengaruh | tidak, karena dihitung sekaligus |

Setiap putaran: hitung keanggotaan seperti FCM, lalu pusat baru = Σ u^m x / Σ u^m. Bedanya dari FCM, nilai **m berubah** di setiap putaran, misalnya turun dari 3 ke 1,1. Awalnya semua belajar bersama, lama-lama semakin tegas.

**3. Regresi fuzzy (Tanaka)**

y = A₀ + A₁x, dan setiap koefisien punya **pusat** a dan **lebar** c.

- Yang diperkecil: jumlah seluruh lebarnya, Σ (c₀ + c₁|x|)
- Syaratnya: setiap data termuat pada tingkat h, yaitu y berada di dalam pusat ± (1 − h) × lebar

Ini persoalan **pemrograman linear**. h yang lebih besar membuat pitanya lebih lebar.

| | Kuadrat terkecil | Regresi fuzzy |
|---|---|---|
| Sumber ketidakpastian | galat acak | hubungannya sendiri samar |
| Hasil | satu garis | pita |
| Data aneh | berpengaruh | sangat berpengaruh, karena harus termuat |

Lebar pitanya **bukan** selang kepercayaan. Tidak ada peluang 95 persen di sini.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def simpan(A, B): return [[min(a, b) for b in B] for a in A]
def panggil(A, M): return [max(min(a, r[j]) for a, r in zip(A, M)) for j in range(len(M[0]))]

A, B = [0.3, 0.7, 1.0, 0.5], [0.2, 0.4, 0.9]
M = simpan(A, B)
for r in M: print(r)
print("dipanggil dengan A     :", panggil(A, M))
print("dipanggil dengan 0.6*A :", panggil([round(0.6 * a, 2) for a in A], M))`,
      penjelasan: `Dengan A yang asli, B kembali persis. Dengan masukan yang puncaknya hanya 0,6, bagian B yang tadinya 0,9 terpotong menjadi 0,6.

Artinya masuk akal: kalau keadaannya kurang cocok dengan syarat aturannya, kesimpulannya juga kurang yakin.`
    },
    {
      bahasa: 'python',
      kode: `DATA = [1.0, 1.2, 0.9, 5.0, 5.2, 4.8]

def pemenang(v, laju=0.3, putaran=30):
    v = list(v)
    for _ in range(putaran):
        for x in DATA:
            i = min(range(2), key=lambda k: abs(x - v[k])); v[i] += laju * (x - v[i])
    return v
def flvq(v, putaran=30):
    v = list(v)
    for t in range(putaran):
        m = 3 - 1.9 * t / (putaran - 1)
        d = [[max((x - c) ** 2, 1e-12) for c in v] for x in DATA]
        u = [[1 / sum((r[i] / r[k]) ** (1 / (m - 1)) for k in range(2)) for i in range(2)] for r in d]
        v = [sum(r[i] ** m * x for r, x in zip(u, DATA)) / sum(r[i] ** m for r in u) for i in range(2)]
    return v
print("hanya pemenang:", [round(c, 2) for c in pemenang((3, 40))])
print("FLVQ          :", [round(c, 2) for c in flvq((3, 40))])`,
      penjelasan: `Prototipe kedua sengaja diletakkan di 40, jauh dari semua data. Dengan aturan "hanya pemenang", ia tidak pernah menang, jadi tetap di 40. Prototipe pertama terseret bolak-balik antara dua kelompok.

FLVQ menemukan keduanya, di sekitar 1 dan 5.`
    }
  ],
  kode: {
    python: `from itertools import combinations

def selesaikan(M, r):
    n, A = len(r), [list(map(float, b)) + [float(c)] for b, c in zip(M, r)]
    for i in range(n):
        p = max(range(i, n), key=lambda k: abs(A[k][i]))
        if abs(A[p][i]) < 1e-9: return None
        A[i], A[p] = A[p], A[i]
        for k in range(n):
            if k != i:
                f = A[k][i] / A[i][i]
                A[k] = [a - f * b for a, b in zip(A[k], A[i])]
    return [A[i][n] / A[i][i] for i in range(n)]

def tanaka(X, Y, h=0.0):
    """Variabel a0, a1, c0, c1. Periksa semua titik sudut daerah yang memenuhi syarat."""
    s = 1 - h
    G = [([1, x, s, s * x], y) for x, y in zip(X, Y)] + [([-1, -x, s, s * x], -y) for x, y in zip(X, Y)]
    G += [([0, 0, 1, 0], 0), ([0, 0, 0, 1], 0)]                 # setiap syarat: baris . v >= kanan
    terbaik = None
    for pilih in combinations(G, 4):
        v = selesaikan([g for g, _ in pilih], [b for _, b in pilih])
        if v and all(sum(p * q for p, q in zip(g, v)) >= b - 1e-7 for g, b in G):
            lebar = sum(v[2] + v[3] * x for x in X)
            if terbaik is None or lebar < terbaik[0] - 1e-9: terbaik = (lebar, v)
    return terbaik[1]

X, Y = [1, 2, 3, 4, 5, 6], [2.1, 3.9, 6.4, 7.8, 10.5, 11.7]
for nama, y, h in (("h = 0", Y, 0), ("h = 0,5", Y, 0.5), ("satu data aneh", Y[:3] + [14.0] + Y[4:], 0)):
    a0, a1, c0, c1 = tanaka(X, y, h)
    p, l = a0 + a1 * 7, c0 + c1 * 7
    print(f"{nama:<15} pusat {a0:+.2f} {a1:+.2f}x, lebar {c0:.2f} + {c1:.2f}x -> x = 7: {p - l:.2f} sampai {p + l:.2f}")

n, mx, my = 6, sum(X) / 6, sum(Y) / 6
b = sum((x - mx) * (y - my) for x, y in zip(X, Y)) / sum((x - mx) ** 2 for x in X)
print(f"kuadrat terkecil: {my - b * mx:+.2f} {b:+.2f}x -> x = 7: {my + b * (7 - mx):.2f}")`
  },
  output: `h = 0           pusat +0.13 +2.00x, lebar 0.13 + 0.05x -> x = 7: 13.65 sampai 14.60
h = 0,5         pusat +0.13 +2.00x, lebar 0.25 + 0.10x -> x = 7: 13.18 sampai 15.07
satu data aneh  pusat +0.00 +2.72x, lebar 0.00 + 0.78x -> x = 7: 13.65 sampai 24.50
kuadrat terkecil: +0.15 +1.98x -> x = 7: 13.99`,
  proyek: [
    {
      nama: 'Satu angka salah ketik melebarkan semuanya (percobaan untuk catatan ini)',
      isi: `Di contoh kode, satu data diubah dari 7,8 menjadi 14. Pita ramalannya untuk x = 7 melebar jauh, karena regresi Tanaka **wajib memuat setiap data**, termasuk yang salah ketik.

Itu bisa menjadi kelemahan, bisa juga menjadi alat pemeriksaan. Kalau pitanya mendadak lebar, cari dulu data mana yang memaksanya. Pada kuadrat terkecil, data yang sama hanya menggeser garisnya, dan orang lebih mudah melewatkannya.

Penyelesai di sini memeriksa semua titik sudut, jadi hanya cocok untuk data kecil. Untuk data sungguhan, pakai pustaka pemrograman linear.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menumpuk semua aturan ke satu matriks FAM.',
      kenapa: 'Isi satu aturan menutupi yang lain, dan panggilannya tercampur.',
      benar: 'Simpan setiap aturan terpisah, lalu gabungkan keluarannya.'
    },
    {
      salah: 'Menyebut pita regresi fuzzy sebagai selang kepercayaan 95 persen.',
      kenapa: 'Pita itu berasal dari syarat memuat data, bukan dari peluang.',
      benar: 'Sebutkan tingkat h dan arti pitanya.'
    },
    {
      salah: 'Memakai m tetap, lalu menyebutnya FLVQ.',
      kenapa: 'Dengan m tetap, itu sama dengan FCM.',
      benar: 'Turunkan m di setiap putaran dan laporkan nilai awal serta akhirnya.'
    }
  ],
  analogi: `Tiga juru masak yang tidak mengukur dengan gram.

Yang pertama **mengingat pasangan**: kalau dagingnya sebegini alot, apinya sebegini kecil. Yang kedua mengajar murid-muridnya **bersama-sama**, jadi tidak ada yang tertinggal di pojok. Yang ketiga, kalau ditanya berapa lama, menjawab "antara 40 dan 50 menit", dan ia tidak pernah salah karena rentangnya memang cukup lebar.`,
  latihan: [
    'Hitung matriks FAM korelasi minimum untuk A = (0,2; 0,8) dan B = (0,5; 1,0). Apakah B kembali dengan tepat kalau dipanggil dengan A? Kenapa?',
    'Ulangi soal pertama dengan korelasi hasil kali, lalu bandingkan panggilannya.',
    'Jelaskan kenapa prototipe yang jauh bisa mati pada aturan hanya pemenang.',
    'Pita regresi fuzzy pada h = 0 punya lebar 2. Berapa lebarnya pada h = 0,5, dan kenapa?',
    'Kapan kamu memilih regresi fuzzy dibanding kuadrat terkecil? Sebutkan dua keadaan.'
  ],
  kunci: [
    {
      petunjuk: 'm_ij = min(a_i, b_j). Lalu panggil dengan b_j = yang terbesar dari min(a_i, m_ij).',
      jawab: `**Matriksnya:**

| | b₁ = 0,5 | b₂ = 1,0 |
|---|---|---|
| a₁ = 0,2 | 0,2 | 0,2 |
| a₂ = 0,8 | 0,5 | 0,8 |

**Dipanggil dengan A:**

- b₁ = maks(min(0,2; 0,2), min(0,8; 0,5)) = maks(0,2; 0,5) = **0,5**
- b₂ = maks(min(0,2; 0,2), min(0,8; 0,8)) = maks(0,2; 0,8) = **0,8**

**Tidak tepat:** seharusnya (0,5; 1,0), yang kembali (0,5; 0,8).`,
      bahasa: 'python',
      kode: `def simpan(A, B): return [[min(a, b) for b in B] for a in A]
def panggil(A, M): return [max(min(a, m[j]) for a, m in zip(A, M)) for j in range(len(M[0]))]
B = (.5, 1.0)
for A in ((.2, .8), (.2, 1.0), (.2, .4)): print("A =", A, "-> matriks", simpan(A, B), "-> kembali", panggil(A, simpan(A, B)))`,
      keluaran: `A = (0.2, 0.8) -> matriks [[0.2, 0.2], [0.5, 0.8]] -> kembali [0.5, 0.8]
A = (0.2, 1.0) -> matriks [[0.2, 0.2], [0.5, 1.0]] -> kembali [0.5, 1.0]
A = (0.2, 0.4) -> matriks [[0.2, 0.2], [0.4, 0.4]] -> kembali [0.4, 0.4]`,
      catatan: `**Kenapa:** puncak A hanya 0,8, sedangkan puncak B 1,0. Tidak ada angka di matriks yang lebih besar dari 0,8, jadi 1,0 tidak bisa disimpan. Hasilnya **terpotong** setinggi puncak A.

**Kalau puncak A 1,0,** B kembali utuh. Karena itu himpunan yang disimpan biasanya dinormalkan dulu supaya puncaknya 1.`
    },
    {
      petunjuk: 'm_ij = a_i × b_j. Coba dua cara memanggil: maks-min, dan maks-kali.',
      jawab: '**Matriksnya:** (0,2 × 0,5; 0,2 × 1,0) = (0,1; 0,2), dan (0,8 × 0,5; 0,8 × 1,0) = (0,4; 0,8).',
      bahasa: 'python',
      kode: `A, B = (.2, .8), (.5, 1.0); minimum = [[min(a, b) for b in B] for a in A]; kali = [[round(a * b, 2) for b in B] for a in A]
def panggil(A, M, op): return [round(max(op(a, m[j]) for a, m in zip(A, M)), 2) for j in range(2)]
print("asli                       ", list(B), "perbandingan", B[0] / B[1])
for nama, M, op in (("minimum,  dipanggil maks-min ", minimum, min), ("hasil kali, dipanggil maks-min", kali, min), ("hasil kali, dipanggil maks-kali", kali, lambda a, b: a * b)): h = panggil(A, M, op); print(f"{nama:<32}", h, "perbandingan", round(h[0] / h[1], 3))`,
      keluaran: `asli                        [0.5, 1.0] perbandingan 0.5
minimum,  dipanggil maks-min     [0.5, 0.8] perbandingan 0.625
hasil kali, dipanggil maks-min   [0.4, 0.8] perbandingan 0.5
hasil kali, dipanggil maks-kali  [0.32, 0.64] perbandingan 0.5`,
      catatan: `**Yang satu memotong, yang lain memperkecil.**

- **Minimum** memberi (0,5; 0,8). Puncaknya terpotong datar, jadi bentuknya berubah: perbandingannya 0,625, bukan 0,5
- **Hasil kali** memberi (0,4; 0,8). Semuanya mengecil dengan perbandingan yang sama, jadi **bentuknya terjaga**

**Mana yang dipilih?** Kalau yang penting bentuknya, misalnya karena setelah ini dicari titik beratnya, pakai hasil kali. Titik beratnya tidak berubah walaupun semua nilainya mengecil.`
    },
    {
      petunjuk: 'Kalau hanya pemenang yang bergeser, apa yang terjadi pada prototipe yang tidak pernah menang?',
      jawab: '**Ia tidak pernah bergerak, jadi tidak pernah menjadi dekat, jadi tidak pernah menang.** Lingkarannya tertutup.',
      bahasa: 'python',
      kode: `import random
r = random.Random(1); X = [r.gauss(0, .5) for _ in range(40)] + [r.gauss(5, .5) for _ in range(40)]; r.shuffle(X)
def pemenang(P, putaran=30):
    P = P[:]; n = [0] * len(P)
    for t in range(putaran):
        for x in X: k = min(range(len(P)), key=lambda k: abs(x - P[k])); P[k] += .1 * (1 - t / putaran) * (x - P[k]); n[k] += 1
    return [round(p, 2) for p in P], n
def flvq(P, putaran=30):
    for t in range(putaran):
        m = 3 - 1.9 * t / (putaran - 1); U = [[1 / sum((max(abs(x - p), 1e-9) / max(abs(x - q), 1e-9)) ** (2 / (m - 1)) for q in P) ** m for p in P] for x in X]; P = [sum(u[k] * x for u, x in zip(U, X)) / sum(u[k] for u in U) for k in range(len(P))]
    return [round(p, 2) for p in P]
for awal in ([1.0, 4.0], [2.0, 50.0]): P, n = pemenang(awal); print(f"awal {awal}: hanya pemenang {P}, menang {n} kali | FLVQ {flvq(awal)}")`,
      keluaran: `awal [1.0, 4.0]: hanya pemenang [0.06, 4.97], menang [1200, 1200] kali | FLVQ [0.06, 4.97]
awal [2.0, 50.0]: hanya pemenang [2.54, 50.0], menang [2400, 0] kali | FLVQ [0.06, 4.97]`,
      catatan: `**Lihat awal kedua:** prototipe di 50 tidak pernah menang satu kali pun. Akibatnya bukan hanya ia terbuang: prototipe satunya harus mewakili **kedua** kelompok sendirian, lalu berhenti di tengah-tengah.

**FLVQ menyelamatkannya** karena setiap prototipe mendapat bagian dari setiap data, sekecil apa pun. Bagian kecil itu cukup untuk menariknya mendekat.

**Cara lain untuk pemenang tunggal:** mulai dari titik data sungguhan, atau beri "rasa bersalah" pada yang terlalu sering menang, supaya yang lain mendapat giliran.`
    },
    {
      petunjuk: 'Data harus berada di dalam (1 − h) × lebar. Kalau h naik, bagaimana lebarnya harus menyesuaikan?',
      jawab: `**Lebarnya menjadi 2 / (1 − 0,5) = 4.**

Pada h = 0, data boleh berada sampai di tepi pita. Pada h = 0,5, data harus berada di **separuh bagian dalam** pita. Datanya tidak berubah, jadi pitanya yang harus dua kali lebih lebar supaya separuhnya masih memuat semuanya.`,
      bahasa: 'python',
      kode: `print("h     lebar"); [print(f"{h:<5} {2 / (1 - h):.2f}") for h in (0, .25, .5, .75, .9)]
print("keluaran di halaman ini: 0,13 + 0,05x menjadi 0,25 + 0,10x ->", round(.25 / .125, 2), "kali")`,
      keluaran: `h     lebar
0     2.00
0.25  2.67
0.5   4.00
0.75  8.00
0.9   20.00
keluaran di halaman ini: 0,13 + 0,05x menjadi 0,25 + 0,10x -> 2.0 kali`,
      catatan: `**Yang tidak berubah adalah pusat garisnya.** Hanya lebarnya yang dikalikan 1 / (1 − h).

**Semakin mendekati 1, lebarnya menuju tak hingga.** Pita yang memuat segalanya tidak memberi keterangan apa pun.

**Arti h:** seberapa yakin kamu ingin setiap data termuat. Biasanya dipilih antara 0 dan 0,5. Kalau datanya sedikit dan kamu curiga data baru bisa lebih menyimpang, pilih yang lebih besar.`
    },
    {
      petunjuk: 'Kuadrat terkecil menganggap ada satu garis yang benar, dan penyimpangannya acak. Kapan anggapan itu tidak masuk akal?',
      jawab: `**1. Datanya sangat sedikit dan berasal dari penilaian orang.** Misalnya enam taksiran biaya proyek dari pakar. Tidak ada galat acak yang bisa dihitung sebarannya, dan yang dibutuhkan justru rentangnya: "antara 13,6 dan 14,6", bukan satu angka.

**2. Hubungannya sendiri memang samar,** bukan satu garis yang tertutup derau. Misalnya "semakin luas rumahnya, semakin mahal": untuk luas yang sama, harga yang wajar memang sebuah rentang. Pita di sini menggambarkan semua yang mungkin.

**Kapan jangan memakainya:**

| Keadaan | Kenapa |
|---|---|
| Ada data yang mungkin salah ketik | Setiap data **harus** termuat, jadi satu yang aneh melebarkan pita untuk semua. Di halaman ini lebar di x = 7 naik dari 0,95 menjadi 10,85 |
| Datanya banyak dan galatnya acak | Kuadrat terkecil memberi selang kepercayaan yang punya arti peluang |
| Hasilnya akan disebut "95% yakin" | Pita fuzzy tidak punya arti peluang sama sekali |

**Pemeriksaan sebelum memakainya:** gambar datanya dulu. Kalau ada satu titik yang jauh sendirian, selesaikan urusannya sebelum menghitung.`
    }
  ]
});
