/* ============================================================
   machine-learning.js — materi Machine Learning
   (IF21B11, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - Bishop, Pattern Recognition and Machine Learning
     - Hastie, Tibshirani & Friedman, The Elements of
       Statistical Learning
     - Géron, Hands-On Machine Learning
     - Breiman (2001), "Random Forests"
     - Shalev-Shwartz dkk. (2007), Pegasos (SVM)
     - Arthur & Vassilvitskii (2007), k-means++

   Jaringan saraf, CNN, Naive Bayes, dan K-Means dasar sudah
   dibahas di Kecerdasan Buatan dan Data Mining, jadi di sini
   tidak diulang.

   Semua contoh ditulis dengan Python murni tanpa pustaka, dan
   isi `output` disalin dari hasil eksekusinya. Percobaan di
   "Dari Proyekku" dijalankan ulang untuk catatan ini memakai
   data dari praktikum dan proyek kuliah; percobaan itu bukan
   bagian dari tugas aslinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Validasi Silang, Kebocoran Data & Penjelasan Model
   - Pembelajaran Penguatan: Bandit & Q-Learning
   ============================================================ */

TOPICS.push({
  id: 'ml-generalisasi',
  judul: 'Overfitting, Bias-Varians & Regularisasi',
  kategori: 'ml',
  tag: ['machine learning', 'overfitting', 'underfitting', 'bias', 'varians', 'regularisasi', 'generalisasi'],
  ringkas: 'Model yang baik adalah model yang benar pada data baru; topik ini membahas kenapa galat latih bisa menipu, dan bagaimana data tambahan serta regularisasi mengendalikannya.',

  fungsi: `**Memilih model yang belajar polanya, bukan menghafal contohnya.**

Terpakai di:

- **Prediksi apa pun** — harga, permintaan, risiko, diagnosis
- **Memilih kerumitan model** — derajat polinom, kedalaman pohon, banyak neuron
- **Memutuskan langkah berikutnya** — menambah data, atau mengganti model?
- **Membaca klaim akurasi** — angka 99% dari data yang mana?`,

  feynman: {
    inti: `Dua anak belajar untuk ujian dari lembar soal tahun lalu. Yang pertama menghafal: "nomor 3 jawabannya C". Yang kedua memahami cara mengerjakannya.

Kalau kamu menguji mereka dengan **lembar yang sama**, si penghafal mendapat 100 dan tampak lebih pintar. Begitu soalnya diganti, ia tidak bisa apa-apa.

Mesin juga begitu. Model yang terlalu lentur bisa menghafal semua contoh, termasuk **kesalahan ketik** di dalamnya. Karena itu nilai yang dihitung adalah nilai pada soal yang **belum pernah dilihat**. Kalau si penghafal terlanjur ada, ada dua obat: beri soal latihan jauh lebih banyak, atau batasi seberapa rumit jawabannya boleh dibuat.`,
    istilah: [
      { awam: 'menghafal contoh', teknis: 'overfitting' },
      { awam: 'terlalu sederhana untuk polanya', teknis: 'underfitting (bias tinggi)' },
      { awam: 'jawabannya berubah-ubah kalau contohnya diganti', teknis: 'varians tinggi' },
      { awam: 'denda untuk jawaban yang terlalu rumit', teknis: 'regularisasi' },
      { awam: 'benar pada data yang belum pernah dilihat', teknis: 'generalisasi' }
    ],
    uji: [
      'Kenapa galat latih nol justru patut dicurigai?',
      'Kapan menambah data menolong, dan kapan tidak?',
      'Apa yang dikorbankan saat regularisasi diperbesar?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mendiagnosis apakah sebuah model terlalu sederhana atau terlalu menghafal, lalu memilih perbaikannya.',
    alat: ['Data berlabel', 'Python', 'Tiga bagian data: latih, validasi, uji'],
    langkah: [
      { judul: 'Pisahkan data lebih dulu',
        isi: `Bagi menjadi latih, validasi, dan uji **sebelum** melakukan hal lain. Kalau ada baris yang berkerabat (orang, video, atau pasien yang sama), taruh sekerabat di bagian yang sama.` },
      { judul: 'Buat patokan sederhana',
        isi: `Hitung nilai model paling bodoh, misalnya selalu menebak kelas terbanyak. Model lain harus mengalahkannya.` },
      { judul: 'Bandingkan dua galat',
        isi: `Hitung galat latih dan galat validasi. Keduanya besar berarti terlalu sederhana; latih kecil tetapi validasi besar berarti menghafal.` },
      { judul: 'Perbaiki sesuai diagnosis',
        isi: `Terlalu sederhana: tambah fitur atau pakai model yang lebih lentur. Menghafal: tambah data, perbesar regularisasi, atau sederhanakan modelnya.` },
      { judul: 'Sentuh data uji sekali',
        isi: `Semua pilihan dibuat dengan data validasi. Data uji dibuka satu kali di akhir untuk dilaporkan.` }
    ],
    cek: [
      'Tidak ada baris sekerabat yang terpisah di latih dan uji',
      'Galat latih dan galat validasi dilaporkan berdampingan',
      'Ada patokan sederhana sebagai pembanding',
      'Data uji tidak dipakai untuk memilih model'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa galat latih bukan ukuran keberhasilan',

  konsep: `
**Tiga jenis belajar**

- **Terbimbing** — ada jawabannya; targetnya kelas (klasifikasi) atau angka (regresi)
- **Tak terbimbing** — tanpa jawaban; mencari kelompok atau meringkas dimensi
- **Penguatan** — belajar dari hadiah dan hukuman setelah bertindak

**Asumsi yang menopang semuanya**

Data latih dan data yang akan datang dianggap berasal dari sumber yang sama. Kalau asumsinya runtuh, misalnya kamera diganti atau perilaku pembeli berubah, nilai uji yang bagus tidak menjamin apa-apa.

**Bias dan varians**

Untuk galat kuadrat, galat rata-rata pada data baru bisa diurai:

**galat = bias² + varians + derau**

- **Bias** — seberapa jauh tebakan rata-rata dari kebenaran, karena modelnya terlalu kaku
- **Varians** — seberapa besar tebakan berubah kalau data latihnya diganti
- **Derau** — bagian yang memang tidak bisa ditebak

Melenturkan model biasanya menurunkan bias dan menaikkan varians. Pada jaringan saraf yang sangat besar hubungannya tidak selalu sesederhana ini, tetapi untuk model klasik gambarannya berlaku baik.

**Regularisasi**

Tambahkan denda ke fungsi yang diminimalkan:

- **L2 (ridge)** — denda jumlah kuadrat bobot; semua bobot mengecil
- **L1 (lasso)** — denda jumlah nilai mutlak; sebagian bobot menjadi tepat nol, jadi sekaligus memilih fitur
- **Berhenti dini** — hentikan pelatihan saat galat validasi mulai naik

Kekuatan dendanya, lambda, adalah **hiperparameter**: dipilih dengan data validasi atau validasi silang, tidak dipelajari dari data latih.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Regresi polinom dengan denda L2: tambahkan lambda ke diagonal
A = [[sum(f[i] * f[j] for f in F) + (lam if i == j and i else 0)
      for j in range(m)] for i in range(m)]
#   baris i = 0 (konstanta) sengaja tidak didenda
w = selesaikan(A, [sum(f[i] * y for f, y in zip(F, ys))
                   for i in range(m)])`,
      penjelasan: `
**Bagian 1**: galat latih terus turun, dari 0,363 ke 0,092. Galat ujinya tidak: derajat 3 paling baik (0,234, dekat dengan derau 0,20), sedangkan derajat 12 meledak menjadi 172.184. Titik uji yang jatuh di luar rentang 15 titik latih membuat polinomnya melesat.

**Bagian 2**: model derajat 12 yang sama menjadi baik (0,206) setelah diberi 1.000 data. Set 15 datanya berbeda dari bagian 1, jadi galatnya juga berbeda. Perhatikan galat latihnya **naik** saat data bertambah: menghafal menjadi mustahil.

**Bagian 3**: denda sekecil 0,0001 sudah menjinakkan bobot dari 741.553 menjadi 9. Terlalu besar juga buruk: pada lambda 100 galatnya naik lagi ke 0,771.

**Bagian 4**: derajat 1 bertebak di 0,59 sampai 1,47, padahal jawabannya 0,43: **konsisten salah**, bias tinggi. Derajat 12 mediannya dekat, tetapi rentangnya belasan ribu: varians tinggi.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Overfitting: polinom derajat 1, 3, dan 12
# dicocokkan pada 15 titik yang berderau.
# ============================================
import math
import random


def selesaikan(A, b):
    """Eliminasi Gauss dengan pivot untuk sistem A w = b."""
    n = len(b)
    M = [r[:] + [v] for r, v in zip(A, b)]
    for i in range(n):
        p = max(range(i, n), key=lambda r: abs(M[r][i]))
        M[i], M[p] = M[p], M[i]
        for r in range(i + 1, n):
            f = M[r][i] / M[i][i]
            for c in range(i, n + 1):
                M[r][c] -= f * M[i][c]
    w = [0.0] * n
    for i in reversed(range(n)):
        w[i] = (M[i][n] - sum(M[i][c] * w[c]
                for c in range(i + 1, n))) / M[i][i]
    return w


def latih(xs, ys, derajat, lam=0.0):
    F = [[x ** d for d in range(derajat + 1)] for x in xs]
    m = derajat + 1
    A = [[sum(f[i] * f[j] for f in F) + (lam if i == j and i else 0)
          for j in range(m)] for i in range(m)]
    return selesaikan(A, [sum(f[i] * y for f, y in zip(F, ys))
                          for i in range(m)])


def tebak(w, x):
    return sum(a * x ** d for d, a in enumerate(w))


def rmse(w, xs, ys):
    return math.sqrt(sum((tebak(w, x) - y) ** 2
                         for x, y in zip(xs, ys)) / len(xs))


def data(n, acak):
    xs = [acak.uniform(-1, 1) for _ in range(n)]
    return xs, [math.sin(3 * x) + acak.gauss(0, 0.2) for x in xs]


acak = random.Random(7)
xl, yl = data(15, acak)
xu, yu = data(500, acak)

print("1) Galat latih dan galat uji (derau aslinya 0,20)")
for d in (1, 3, 5, 12):
    w = latih(xl, yl, d)
    print(f"  derajat {d:2}: latih {rmse(w, xl, yl):.3f}"
          f"   uji {rmse(w, xu, yu):8.3f}")

print("\n2) Derajat 12 yang sama, tetapi datanya ditambah")
for n in (15, 30, 100, 1000):
    a = random.Random(5)
    x, y = data(n, a)
    w = latih(x, y, 12)
    print(f"  {n:4} data: latih {rmse(w, x, y):.3f}"
          f"   uji {rmse(w, xu, yu):8.3f}")

print("\n3) Derajat 12, 15 data, dengan regularisasi L2")
for lam in (0, 1e-4, 1e-2, 1, 100):
    w = latih(xl, yl, 12, lam)
    print(f"  lambda {lam:<6}: uji {rmse(w, xu, yu):8.3f}"
          f"   bobot terbesar {max(map(abs, w)):10.1f}")

print("\n4) Bias dan ragam di x = 0,9 dari 300 set data")
for d in (1, 3, 12):
    t = []
    for s in range(300):
        x, y = data(15, random.Random(1000 + s))
        t.append(tebak(latih(x, y, d), 0.9))
    t.sort()
    print(f"  derajat {d:2}: median {t[150]:6.2f}, 90% tebakan di"
          f" {t[15]:7.2f} .. {t[284]:6.2f}")
print(f"  jawaban sebenarnya: {math.sin(2.7):.2f}")`
  },

  output: `1) Galat latih dan galat uji (derau aslinya 0,20)
  derajat  1: latih 0.363   uji    0.478
  derajat  3: latih 0.206   uji    0.234
  derajat  5: latih 0.186   uji    1.809
  derajat 12: latih 0.092   uji 172184.621

2) Derajat 12 yang sama, tetapi datanya ditambah
    15 data: latih 0.052   uji  616.649
    30 data: latih 0.182   uji    0.367
   100 data: latih 0.215   uji    0.213
  1000 data: latih 0.187   uji    0.206

3) Derajat 12, 15 data, dengan regularisasi L2
  lambda 0     : uji 172184.621   bobot terbesar   741553.4
  lambda 0.0001: uji    4.125   bobot terbesar        9.0
  lambda 0.01  : uji    0.480   bobot terbesar        2.3
  lambda 1     : uji    0.482   bobot terbesar        0.8
  lambda 100   : uji    0.771   bobot terbesar        0.2

4) Bias dan ragam di x = 0,9 dari 300 set data
  derajat  1: median   0.97, 90% tebakan di    0.59 ..   1.47
  derajat  3: median   0.40, 90% tebakan di   -0.14 ..   0.78
  derajat 12: median   0.36, 90% tebakan di -15659.12 .. 10640.64
  jawaban sebenarnya: 0.43`,

  proyek: [
    {
      nama: 'Batu-gunting-kertas: 100% yang menipu (data praktikum Kecerdasan Buatan)',
      isi: `Praktikum CNN-ku memakai 2.520 gambar tangan. Nama berkasnya memperlihatkan bahwa setiap kelas terdiri dari **7 seri**, masing-masing 120 bingkai berurutan dari tangan yang sama.

Untuk catatan ini kucoba model paling sederhana, tetangga terdekat (1-NN), pada gambar abu-abu 60 × 60:

| Cara membagi | Benar |
|---|---|
| acak, 20% untuk uji | 100% |
| satu seri penuh disisihkan, rata-rata 7 putaran | 44,6% |
| folder uji resmi (372 gambar) | 40,1% |

Menebak asal menghasilkan 33,3%. Dengan pembagian acak, bingkai nomor 57 ada di data uji sementara bingkai 56 dan 58 ada di data latih, jadi modelnya cukup **mengenali tangan yang sama**, tidak perlu mengenali bentuk "gunting".

Pelajarannya: kalau datanya berasal dari video atau orang yang sama, bagi menurut **serinya**. Folder uji yang terpisah di dataset ini justru melindungi kita dari angka 100% itu.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Melaporkan akurasi pada data latih.',
      kenapa: 'Model yang menghafal mendapat nilai sempurna di sana.',
      benar: 'Laporkan nilai pada data yang tidak pernah dilihat saat melatih.'
    },
    {
      salah: 'Mengacak data yang berkerabat, misalnya bingkai video.',
      kenapa: 'Data uji berisi kembaran data latih, sehingga nilainya melambung.',
      benar: 'Bagi menurut kelompoknya: per orang, per video, per pasien.'
    },
    {
      salah: 'Memilih model berdasarkan data uji.',
      kenapa: 'Setelah puluhan percobaan, yang terpilih adalah yang kebetulan cocok dengan data uji.',
      benar: 'Pilih dengan validasi, buka data uji sekali saja.'
    },
    {
      salah: 'Langsung menambah data saat hasilnya buruk.',
      kenapa: 'Kalau masalahnya bias tinggi, seribu data tambahan tidak menolong.',
      benar: 'Bandingkan galat latih dan validasi dulu, baru tentukan obatnya.'
    }
  ],

  analogi: `Bayangkan **penjahit** yang membuat jas dari ukuran satu pelanggan.

Kalau ia mengikuti setiap lekuk, termasuk dompet di saku dan posisi berdiri yang miring hari itu, jasnya pas sempurna **hanya saat itu**. Besok, tanpa dompet, jasnya aneh. Itulah overfitting.

Kalau ia hanya punya ukuran S, M, dan L, jasnya tidak pernah benar-benar pas: underfitting. Penjahit yang baik mengikuti bentuk badan tetapi mengabaikan dompetnya.`,

  latihan: [
    'Galat latih 2% dan validasi 19%. Sebutkan diagnosisnya dan tiga perbaikan yang mungkin.',
    'Galat latih 24% dan validasi 25%, sementara manusia bisa mencapai 3%. Apa yang sebaiknya dicoba lebih dulu?',
    'Ubah program agar deraunya 0,5. Derajat berapa yang sekarang terbaik?',
    'Kamu punya 5.000 foto rontgen dari 800 pasien. Bagaimana cara membaginya, dan kenapa?'
  ]
});

TOPICS.push({
  id: 'ml-regresi-gradien',
  judul: 'Regresi Linear & Gradient Descent',
  kategori: 'ml',
  tag: ['regresi linear', 'gradient descent', 'laju belajar', 'penskalaan fitur', 'MSE', 'koefisien', 'pencilan'],
  ringkas: 'Gradient descent mencari bobot terbaik dengan melangkah menuruni galat sedikit demi sedikit; laju belajar dan penskalaan fitur menentukan apakah ia sampai, merayap, atau meledak.',

  fungsi: `**Menebak sebuah angka dari beberapa keterangan, dan memahami mesin pelatihan yang juga dipakai jaringan saraf.**

Terpakai di:

- **Prediksi angka** — harga sewa, lama pengiriman, pemakaian listrik
- **Membaca pengaruh** — berapa kenaikan harga untuk setiap meter persegi
- **Dasar deep learning** — jaringan saraf dilatih dengan gagasan yang sama
- **Patokan awal** — model sederhana sebelum mencoba yang rumit`,

  feynman: {
    inti: `Kamu berdiri di lereng gunung yang berkabut tebal dan ingin turun ke lembah. Kamu tidak bisa melihat lembahnya, tetapi kakimu bisa merasakan **ke arah mana tanahnya menurun**.

Jadi kamu melangkah ke arah turun, merasakan lagi, melangkah lagi. Itulah gradient descent. Tinggi tempatmu berdiri adalah besarnya kesalahan tebakan, dan lembahnya adalah tebakan terbaik.

Ukuran langkah menentukan segalanya. Terlalu kecil, malam tiba sebelum kamu sampai. Terlalu besar, kamu **melompati lembah** dan mendarat lebih tinggi di sisi seberang, lalu melompat lebih jauh lagi.`,
    istilah: [
      { awam: 'arah tanah menurun', teknis: 'gradien negatif' },
      { awam: 'ukuran langkah', teknis: 'laju belajar (learning rate)' },
      { awam: 'tinggi tempat berdiri', teknis: 'fungsi rugi (loss), misalnya MSE' },
      { awam: 'menyamakan satuan semua keterangan', teknis: 'penskalaan fitur' },
      { awam: 'satu data yang jauh menyimpang', teknis: 'pencilan (outlier)' }
    ],
    uji: [
      'Apa yang terjadi kalau laju belajarnya terlalu besar?',
      'Kenapa menyamakan skala fitur membuat pelatihan jauh lebih cepat?',
      'Kenapa satu data salah ketik bisa merusak semua koefisien?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa melatih regresi linear dengan gradient descent, memilih laju belajar, dan membaca koefisiennya dengan benar.',
    alat: ['Python', 'Data dengan target berupa angka', 'Grafik galat per langkah'],
    langkah: [
      { judul: 'Gambar datanya dulu',
        isi: `Buat diagram pencar tiap fitur terhadap target. Lihat apakah hubungannya lurus, dan cari titik yang janggal.` },
      { judul: 'Skalakan fitur',
        isi: `Kurangi rata-rata lalu bagi simpangan baku. Hitung keduanya **dari data latih saja**, lalu pakai angka yang sama untuk data uji.` },
      { judul: 'Mulai dari laju 0,1',
        isi: `Untuk fitur yang sudah diskalakan, 0,1 sering cocok sebagai awal. Kalau galatnya naik, bagi 3; kalau turunnya lambat sekali, kali 3.` },
      { judul: 'Pantau galatnya',
        isi: `Catat galat setiap beberapa langkah. Berhenti saat penurunannya sudah tidak berarti.` },
      { judul: 'Kembalikan ke satuan asli',
        isi: `Bagi koefisien dengan simpangan baku fiturnya, supaya bisa dibaca sebagai "per meter persegi".` }
    ],
    cek: [
      'Galat latih turun pada setiap langkah',
      'Rata-rata dan simpangan baku dihitung dari data latih',
      'Koefisien sudah dalam satuan asli sebelum ditafsirkan',
      'Pencilan diperiksa, tidak langsung dihapus'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — menuruni lereng galat',

  konsep: `
**Modelnya**

**tebakan = w₀ + w₁x₁ + w₂x₂ + ...**

Kata "linear" berarti linear terhadap **bobotnya**. Fitur boleh berupa x², log x, atau perkalian dua kolom, dan modelnya tetap regresi linear.

**Fungsi rugi**

MSE merata-ratakan kuadrat selisih. Karena dikuadratkan, satu galat sebesar 10 dihukum sama dengan seratus galat sebesar 1. Itulah sebabnya pencilan sangat berpengaruh. Pilihan yang lebih tahan: galat mutlak (MAE) atau rugi Huber.

**Dua cara mencari bobot**

- **Rumus langsung** (persamaan normal) — sekali hitung, tetapi mahal kalau fiturnya puluhan ribu
- **Gradient descent** — berulang, hemat memori, dan bekerja untuk model lain yang tidak punya rumus langsung

Rumus langsungnya sudah dipakai di Probabilitas dan Statistika serta di program topik sebelumnya.

**Tiga ragam gradient descent**

- **Penuh** — semua data untuk satu langkah
- **Stokastik (SGD)** — satu data per langkah; cepat tetapi goyah
- **Mini-batch** — puluhan sampai ratusan data per langkah; yang lazim di deep learning

**Kenapa skala berpengaruh**

Kalau luas bernilai 6–20 dan jarak 0,1–5, lembahnya berbentuk **parit sempit**: curam di satu arah, landai di arah lain. Laju yang aman untuk arah curam terlalu kecil untuk arah landai. Setelah diskalakan, lembahnya mendekati mangkuk bundar.

**Membaca koefisien**

Koefisien berarti "perubahan tebakan kalau fitur ini naik satu satuan **dan yang lain tetap**". Itu hubungan di dalam data, belum tentu sebab-akibat.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for k in range(langkah):
    galat = [sum(a * b for a, b in zip(w, r)) - t
             for r, t in zip(X, y)]
    for j in range(len(w)):
        g = 2 * sum(e * r[j] for e, r in zip(galat, X)) / n
        w[j] -= laju * g       # melangkah berlawanan arah gradien`,
      penjelasan: `
Datanya dibuat dengan harga = 3 + 0,4·luas − 0,5·jarak, ditambah derau. Satuannya ratus ribu rupiah.

**Bagian 1**: tanpa penskalaan, laju 0,003 setelah 1.000 langkah baru sampai konstanta 0,92, padahal seharusnya sekitar 3. Laju 0,01 sudah **meledak di langkah ke-26**. Ruang antara "terlalu lambat" dan "meledak" sempit sekali.

**Bagian 2**: setelah diskalakan, 30 langkah saja sudah memberi 2,92, 0,41, dan −0,54, dengan MSE 0,149.

**Bagian 3**: satu dari 60 data yang salah ketik memangkas koefisien luas dari 0,41 menjadi 0,20, dan jarak dari −0,54 menjadi −0,18.

**Bagian 4**: satu meter persegi menambah sekitar 41 ribu rupiah, dan satu kilometer mengurangi sekitar 54 ribu.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Regresi linear: rumus langsung, gradient
# descent, laju belajar, dan penskalaan fitur.
# ============================================
import random

acak = random.Random(3)
# harga sewa kos (ratus ribu) = 3 + 0,4*luas - 0,5*jarak + derau
luas = [acak.uniform(6, 20) for _ in range(60)]       # m2
jarak = [acak.uniform(0.1, 5) for _ in range(60)]     # km
harga = [3 + 0.4 * a - 0.5 * b + acak.gauss(0, 0.5)
         for a, b in zip(luas, jarak)]


def turun(X, y, laju, langkah):
    """Gradient descent untuk rata-rata kuadrat galat."""
    w = [0.0] * len(X[0])
    n = len(y)
    for k in range(langkah):
        galat = [sum(a * b for a, b in zip(w, r)) - t
                 for r, t in zip(X, y)]
        for j in range(len(w)):
            g = 2 * sum(e * r[j] for e, r in zip(galat, X)) / n
            w[j] -= laju * g
        if abs(w[0]) > 1e12:
            return w, None, k + 1
    galat = [sum(a * b for a, b in zip(w, r)) - t
             for r, t in zip(X, y)]
    return w, sum(e * e for e in galat) / n, langkah


asli = [[1, a, b] for a, b in zip(luas, jarak)]

print("1) Fitur asli (belum diskalakan)")
for laju in (0.0001, 0.001, 0.003, 0.01):
    w, mse, k = turun(asli, harga, laju, 1000)
    ket = f"meledak di langkah {k}" if mse is None else (
        f"MSE {mse:.3f}  w = " + ", ".join(f"{v:.2f}" for v in w))
    print(f"  laju {laju:<6}: {ket}")


def skala(k):
    m = sum(k) / len(k)
    s = (sum((v - m) ** 2 for v in k) / len(k)) ** 0.5
    return [(v - m) / s for v in k], m, s


zl, ml, sl = skala(luas)
zj, mj, sj = skala(jarak)
baku = [[1, a, b] for a, b in zip(zl, zj)]

print("\n2) Setelah diskalakan (rata-rata 0, simpangan baku 1)")
for langkah in (10, 30, 100):
    w, mse, _ = turun(baku, harga, 0.1, langkah)
    a, b = w[1] / sl, w[2] / sj
    c = w[0] - a * ml - b * mj
    print(f"  laju 0.1, {langkah:3} langkah: MSE {mse:.3f}"
          f"  w asli = {c:.2f}, {a:.2f}, {b:.2f}")

print("\n3) Satu data salah ketik: harga 7 tertulis 70")
rusak = harga[:]
rusak[0] *= 10
w, mse, _ = turun(baku, rusak, 0.1, 200)
print(f"  koefisien luas {w[1] / sl:.2f} (tadinya 0,4),"
      f" jarak {w[2] / sj:.2f} (tadinya -0,5)")

print("\n4) Membaca koefisien")
w, _, _ = turun(baku, harga, 0.1, 200)
print(f"  tambah 1 m2 luas  : {w[1] / sl * 100:+.0f} ribu rupiah")
print(f"  tambah 1 km jarak : {w[2] / sj * 100:+.0f} ribu rupiah")`
  },

  output: `1) Fitur asli (belum diskalakan)
  laju 0.0001: MSE 0.845  w = 0.06, 0.52, -0.09
  laju 0.001 : MSE 0.566  w = 0.35, 0.55, -0.36
  laju 0.003 : MSE 0.401  w = 0.92, 0.52, -0.40
  laju 0.01  : meledak di langkah 26

2) Setelah diskalakan (rata-rata 0, simpangan baku 1)
  laju 0.1,  10 langkah: MSE 0.800  w asli = 2.61, 0.36, -0.47
  laju 0.1,  30 langkah: MSE 0.149  w asli = 2.92, 0.41, -0.54
  laju 0.1, 100 langkah: MSE 0.148  w asli = 2.92, 0.41, -0.54

3) Satu data salah ketik: harga 7 tertulis 70
  koefisien luas 0.20 (tadinya 0,4), jarak -0.18 (tadinya -0,5)

4) Membaca koefisien
  tambah 1 m2 luas  : +41 ribu rupiah
  tambah 1 km jarak : -54 ribu rupiah`,

  proyek: [
    {
      nama: 'Steam: garis lurus yang baru masuk akal setelah dilogaritma (data proyek Data Mining)',
      isi: `Data Steam dari proyek Data Mining memuat 12.393 pengguna, dan 11.350 di antaranya punya catatan jam bermain. Untuk catatan ini kucoba menebak **total jam** dari **banyak game** yang dibeli, dengan 20% pengguna disisihkan untuk uji.

| Model | R² uji | Galat mutlak median |
|---|---|---|
| garis lurus, angka mentah | 0,17 | 202 jam |
| garis lurus, keduanya dilogaritma | 0,37 (pada skala log) | 21 jam |
| selalu menebak median | – | 19 jam |

Kedua R² itu dihitung pada skala yang berbeda, jadi yang adil dibandingkan adalah galat mediannya. Datanya sangat miring: median pengguna punya 2 game dan 19,5 jam, sementara yang terbanyak punya 1.068 game. Membuang 1% pengguna dengan game terbanyak mengubah kemiringan garis mentah dari 9,8 menjadi 18,6 jam per game.

Setelah dilogaritma, polanya masuk akal: kemiringannya sekitar 1,25 di lima pembagian acak. Tetapi untuk **menebak satu orang**, hasilnya tidak lebih baik daripada selalu menebak median. Hubungannya ada, tetapi lemah untuk meramal perorangan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai laju belajar yang sama untuk semua data.',
      kenapa: 'Laju yang aman bergantung pada skala fitur.',
      benar: 'Skalakan dulu, lalu coba 0,3; 0,1; 0,03; dan seterusnya.'
    },
    {
      salah: 'Menghitung rata-rata dan simpangan baku dari seluruh data.',
      kenapa: 'Keterangan dari data uji bocor ke pelatihan.',
      benar: 'Hitung dari data latih, lalu terapkan ke data uji.'
    },
    {
      salah: 'Menafsirkan koefisien sebagai penyebab.',
      kenapa: 'Fitur lain yang tidak tercatat bisa menjadi penyebab sebenarnya.',
      benar: 'Tulis "berkaitan dengan". Sebab-akibat memerlukan percobaan.'
    },
    {
      salah: 'Membandingkan pentingnya fitur dari besar koefisien mentah.',
      kenapa: 'Koefisien per meter dan per kilometer tidak sebanding.',
      benar: 'Bandingkan koefisien dari fitur yang sudah diskalakan.'
    }
  ],

  analogi: `Bayangkan **mengatur air pancuran** yang punya dua keran, panas dan dingin.

Kamu memutar sedikit, merasakan suhunya, lalu memutar lagi ke arah yang membuatnya lebih nyaman. Kalau putaranmu terlalu besar, air berganti-ganti antara mendidih dan membeku. Kalau terlalu kecil, kamu menggigil lama.

Sekarang bayangkan keran panasnya sangat peka sementara keran dinginnya hampir tidak bereaksi. Mengatur keduanya dengan putaran yang sama besar menjadi menyebalkan. Menyamakan kepekaan kedua keran itulah yang dilakukan **penskalaan fitur**.`,

  latihan: [
    'Turunkan rumus gradien MSE terhadap w₁ untuk satu fitur.',
    'Ganti rugi kuadrat dengan galat mutlak pada program, lalu ulangi bagian 3. Seberapa besar pengaruh salah ketiknya sekarang?',
    'Tambahkan denda L2 pada pembaruan bobot. Bobot mana yang tidak perlu didenda?',
    'Ubah menjadi SGD dengan satu data acak per langkah. Bandingkan jalannya galat dengan versi penuh.'
  ]
});

TOPICS.push({
  id: 'ml-regresi-logistik',
  judul: 'Regresi Logistik & Evaluasi Klasifikasi',
  kategori: 'ml',
  tag: ['regresi logistik', 'sigmoid', 'presisi', 'recall', 'F1', 'AUC', 'kelas timpang'],
  ringkas: 'Regresi logistik memberi peluang, lalu sebuah ambang mengubahnya menjadi keputusan; presisi, recall, dan AUC menunjukkan apa yang disembunyikan akurasi ketika kelasnya timpang.',

  fungsi: `**Mengubah keterangan menjadi peluang "ya", lalu memilih kapan peluang itu cukup besar untuk bertindak.**

Terpakai di:

- **Deteksi langka** — penipuan, cacat produksi, penyakit
- **Penyaringan** — spam, komentar kasar, lamaran kerja
- **Peringkat** — siapa yang dihubungi lebih dulu
- **Laporan evaluasi** — setiap model klasifikasi memerlukan ukuran-ukuran ini`,

  feynman: {
    inti: `Alarm asap di dapurmu harus memutuskan: ini kebakaran, atau cuma roti gosong?

Kalau dibuat **sangat peka**, ia tidak pernah melewatkan kebakaran, tetapi berbunyi setiap kali kamu menggoreng. Kalau dibuat **kurang peka**, dapurmu tenang, tetapi suatu hari ia diam saat benar-benar terbakar. Tidak ada setelan yang sempurna; kamu memilih kesalahan mana yang lebih bisa diterima.

Sekarang pertanyaan jebakan: alarm yang **tidak pernah berbunyi** benar berapa persen dari waktunya? Hampir 100%, karena kebakaran jarang terjadi. Itu sebabnya "akurasi 99%" bisa berarti alarmnya mati.`,
    istilah: [
      { awam: 'setelan kepekaan', teknis: 'ambang keputusan (threshold)' },
      { awam: 'dari yang ditandai, berapa yang benar', teknis: 'presisi' },
      { awam: 'dari yang seharusnya ditandai, berapa yang tertangkap', teknis: 'recall' },
      { awam: 'alarm palsu', teknis: 'positif palsu (false positive)' },
      { awam: 'pandai mengurutkan yang mencurigakan', teknis: 'AUC' }
    ],
    uji: [
      'Kenapa akurasi 94% bisa berarti modelnya tidak berguna?',
      'Apa yang terjadi pada presisi dan recall saat ambang diturunkan?',
      'Kenapa AUC tidak bergantung pada ambang?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menilai model klasifikasi pada data timpang dan memilih ambang menurut biaya kesalahannya.',
    alat: ['Python', 'Peluang keluaran model', 'Perkiraan biaya tiap jenis kesalahan'],
    langkah: [
      { judul: 'Hitung patokan',
        isi: `Tulis dulu akurasi model yang selalu menjawab kelas terbanyak. Angka itulah yang harus dikalahkan.` },
      { judul: 'Buat matriks kebingungan',
        isi: `Hitung TP, FP, FN, dan TN. Semua ukuran lain berasal dari empat angka ini.` },
      { judul: 'Tentukan biaya kesalahan',
        isi: `Tanyakan kepada pemakai: mana yang lebih mahal, melewatkan satu kasus atau memeriksa sepuluh kasus palsu?` },
      { judul: 'Pilih ambang di data validasi',
        isi: `Hitung biaya untuk ambang 0,01 sampai 0,99, lalu ambil yang termurah. **Jangan** memilihnya di data uji.` },
      { judul: 'Periksa kalibrasinya',
        isi: `Kelompokkan tebakan berpeluang sekitar 70%. Kalau kira-kira 70% di antaranya memang positif, peluangnya bisa dipercaya.` }
    ],
    cek: [
      'Banyaknya positif dan negatif dituliskan',
      'Presisi dan recall dilaporkan bersama ambangnya',
      'Ambang dipilih di data validasi',
      'Ada perbandingan dengan model "selalu negatif"'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari peluang menuju keputusan',

  konsep: `
**Regresi logistik**

Hitung jumlah berbobot seperti regresi linear, lalu tekan ke rentang 0–1 dengan **sigmoid**:

**p = 1 / (1 + e^(−z))**, dengan z = w₀ + w₁x₁ + ...

Namanya "regresi", tetapi dipakai untuk **klasifikasi**. Fungsi ruginya log loss, yang menghukum keras tebakan yang yakin tetapi salah. Gradiennya sederhana: (p − y) · x.

Batas keputusannya, tempat p = 0,5, berupa **garis lurus**. Satu neuron dengan sigmoid di topik Jaringan Saraf Tiruan adalah model yang sama.

**Empat hasil**

- **TP** — positif, ditandai positif
- **FP** — negatif, ditandai positif (salah tuduh)
- **FN** — positif, terlewat
- **TN** — negatif, dibiarkan

**Ukuran turunannya**

- **Presisi** = TP / (TP + FP)
- **Recall** = TP / (TP + FN)
- **F1** — rata-rata harmonik keduanya; rendah kalau salah satunya rendah
- **AUC** — peluang sebuah positif acak bernilai lebih tinggi daripada sebuah negatif acak; 0,5 berarti menebak asal

**Kelas timpang**

Kalau positifnya sangat jarang, AUC bisa terlihat bagus sementara presisinya tetap rendah. Laporkan juga kurva presisi-recall. Penanganan yang lazim: menggeser ambang, memberi bobot lebih pada kelas langka, atau mengambil sampel ulang **hanya di data latih**.

**Ambang dari biaya**

Kalau peluangnya terkalibrasi, FN berbiaya B, dan FP berbiaya 1, ambang yang paling murah adalah **1 / (1 + B)**.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def sigmoid(z):
    return 1 / (1 + math.exp(-z))

# gradien log loss: (peluang - jawaban) x fitur
e = sigmoid(sum(a * b for a, b in zip(w, r))) - t
for j, v in enumerate(r):
    g[j] += e * v`,
      penjelasan: `
**Bagian 1**: dari 2.000 data uji, 119 positif. Model yang selalu berkata "negatif" sudah mendapat akurasi 94,0% tanpa menemukan satu pun.

**Bagian 2**: pada ambang 0,5 akurasinya 95,3%, cuma 1,3 poin di atas model bodoh tadi, dan **78 dari 119 positif terlewat**. Menurunkan ambang ke 0,05 menangkap 100 di antaranya, dengan 317 salah tuduh. Akurasinya turun, tetapi untuk penyaringan penyakit itu bisa jadi pilihan yang lebih baik.

**Bagian 3**: AUC 0,921 tidak berubah oleh ambang, karena yang dinilai hanya urutannya.

**Bagian 4**: kalau FN 20 kali lebih mahal, ambang termurahnya 0,06 dengan biaya 683, dibandingkan 1.576 pada ambang 0,5. Rumusnya memberi 1/21 ≈ 0,048, tidak jauh berbeda. Di program ini ambang dipilih langsung pada data uji supaya pendek; di pekerjaan nyata, pakai data validasi.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Regresi logistik dan cara menilainya:
# ambang, presisi, recall, F1, dan AUC pada
# data yang timpang (5% positif).
# ============================================
import math
import random

acak = random.Random(11)


def buat(n):
    X, y = [], []
    for _ in range(n):
        k = 1 if acak.random() < 0.05 else 0
        X.append([1, acak.gauss(1.6 * k, 1), acak.gauss(1.2 * k, 1)])
        y.append(k)
    return X, y


def sigmoid(z):
    return 1 / (1 + math.exp(-z))


def latih(X, y, langkah=300, laju=1.0):
    w = [0.0] * len(X[0])
    for _ in range(langkah):
        g = [0.0] * len(w)
        for r, t in zip(X, y):
            e = sigmoid(sum(a * b for a, b in zip(w, r))) - t
            for j, v in enumerate(r):
                g[j] += e * v
        w = [a - laju * b / len(y) for a, b in zip(w, g)]
    return w


def ukur(p, y, ambang):
    tp = sum(a >= ambang and t for a, t in zip(p, y))
    fp = sum(a >= ambang and not t for a, t in zip(p, y))
    fn = sum(y) - tp
    tn = len(y) - tp - fp - fn
    pr = tp / (tp + fp) if tp + fp else 0
    rc = tp / (tp + fn)
    f1 = 2 * pr * rc / (pr + rc) if pr + rc else 0
    return tp, fp, fn, tn, (tp + tn) / len(y), pr, rc, f1


Xl, yl = buat(2000)
Xu, yu = buat(2000)
w = latih(Xl, yl)
p = [sigmoid(sum(a * b for a, b in zip(w, r))) for r in Xu]

print("1) Data uji:", len(yu), "baris,", sum(yu), "positif")
print(f"  model 'selalu negatif': akurasi {1 - sum(yu)/len(yu):.1%},"
      " recall 0%")

print("\n2) Satu model, empat ambang")
print("  ambang   TP   FP   FN  akurasi presisi recall   F1")
for a in (0.5, 0.3, 0.15, 0.05):
    tp, fp, fn, tn, ak, pr, rc, f1 = ukur(p, yu, a)
    print(f"  {a:<6} {tp:4} {fp:4} {fn:4}   {ak:.1%}   {pr:.2f}"
          f"    {rc:.2f}  {f1:.2f}")

print("\n3) AUC: peluang positif bernilai lebih tinggi dari negatif")
pos = [a for a, t in zip(p, yu) if t]
neg = [a for a, t in zip(p, yu) if not t]
menang = sum((a > b) + 0.5 * (a == b) for a in pos for b in neg)
print(f"  {menang / len(pos) / len(neg):.3f}")

print("\n4) Ambang termurah bila melewatkan positif = 20 kali"
      " biaya salah tuduh")
biaya = []
for i in range(1, 100):
    _, fp, fn, *_ = ukur(p, yu, i / 100)
    biaya.append((fp + 20 * fn, i / 100))
print(f"  ambang {min(biaya)[1]}, biaya {min(biaya)[0]};"
      f" ambang 0.5 berbiaya {biaya[49][0]}")`
  },

  output: `1) Data uji: 2000 baris, 119 positif
  model 'selalu negatif': akurasi 94.0%, recall 0%

2) Satu model, empat ambang
  ambang   TP   FP   FN  akurasi presisi recall   F1
  0.5      41   16   78   95.3%   0.72    0.34  0.47
  0.3      62   36   57   95.3%   0.63    0.52  0.57
  0.15     80  119   39   92.1%   0.40    0.67  0.50
  0.05    100  317   19   83.2%   0.24    0.84  0.37

3) AUC: peluang positif bernilai lebih tinggi dari negatif
  0.921

4) Ambang termurah bila melewatkan positif = 20 kali biaya salah tuduh
  ambang 0.06, biaya 683; ambang 0.5 berbiaya 1576`,

  proyek: [
    {
      nama: 'Steam: menebak game yang dibeli tetapi tidak dimainkan (data proyek Data Mining)',
      isi: `Dari 128.804 pasangan pengguna-game yang unik di data Steam, hanya **54,7%** yang punya catatan dimainkan. Untuk catatan ini kulatih regresi logistik untuk menebaknya, dengan 20% **pengguna** disisihkan supaya tidak ada pengguna yang muncul di kedua sisi.

| Fitur | Akurasi | AUC |
|---|---|---|
| menebak kelas terbanyak | 57,6% | 0,5 |
| ukuran koleksi pengguna saja | 54,0% | 0,537 |
| seberapa sering judul itu dimainkan orang lain | 74,9% | 0,836 |
| semuanya | 74,0% | 0,831 |

Jadi yang menentukan adalah **judulnya**, bukan ukuran koleksinya. Menambah fitur koleksi malah sedikit menurunkan hasil.

Peluangnya juga cukup jujur: kelompok yang ditebak rata-rata 71% ternyata 69% dimainkan, dan yang ditebak 90% ternyata 91%. Untuk menandai "tidak akan dimainkan", ambang 0,7 memberi presisi 0,81 dan recall 0,50; ambang 0,3 memberi 0,60 dan 0,88. Mana yang dipilih bergantung pada pemakaiannya.

Catatan: "tidak dimainkan" di sini berarti **tidak ada catatan jamnya** di dataset.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Melaporkan akurasi saja pada data timpang.',
      kenapa: 'Model yang tidak menemukan apa pun bisa mendapat 94%.',
      benar: 'Sertakan presisi, recall, dan patokan kelas terbanyak.'
    },
    {
      salah: 'Menganggap ambang 0,5 sebagai aturan.',
      kenapa: 'Angka itu hanya tepat kalau kedua jenis kesalahan sama mahalnya.',
      benar: 'Pilih ambang dari biaya, memakai data validasi.'
    },
    {
      salah: 'Menggandakan kelas langka sebelum membagi data.',
      kenapa: 'Salinan yang sama masuk ke data latih dan uji.',
      benar: 'Bagi dulu, lalu ambil sampel ulang di data latih saja.'
    },
    {
      salah: 'Membandingkan dua model pada ambang yang berbeda.',
      kenapa: 'Yang satu tampak unggul hanya karena ambangnya lebih longgar.',
      benar: 'Bandingkan recall pada presisi yang sama, atau pakai AUC.'
    }
  ],

  analogi: `Bayangkan **petugas pemeriksa tas** di pintu masuk konser.

Kalau setiap tas dibongkar, tidak ada barang terlarang yang lolos (recall tinggi), tetapi antreannya sejauh satu kilometer dan hampir semua yang dibongkar bersih (presisi rendah). Kalau hanya tas yang sangat mencurigakan yang dibuka, antreannya lancar, tetapi ada yang lolos.

AUC menilai hal lain: seberapa pandai petugas itu **mengurutkan** tas dari yang paling mencurigakan. Petugas yang pandai mengurutkan akan bagus di setelan mana pun.`,

  latihan: [
    'TP 30, FP 20, FN 10, TN 940. Hitung akurasi, presisi, recall, dan F1.',
    'Untuk penyaring spam surel kantor, mana yang lebih penting: presisi atau recall? Jelaskan.',
    'Melewatkan satu penipuan merugikan Rp2.000.000, dan memeriksa satu transaksi berbiaya Rp20.000. Berapa ambang termurahnya?',
    'Beri bobot 10 pada data positif saat melatih. Apa yang terjadi pada AUC dan pada presisi di ambang 0,5?'
  ]
});

TOPICS.push({
  id: 'ml-ensemble',
  judul: 'Pohon Keputusan, Random Forest & Boosting',
  kategori: 'ml',
  tag: ['decision tree', 'random forest', 'bagging', 'boosting', 'gini', 'ensemble', 'pruning'],
  ringkas: 'Satu pohon keputusan mudah dibaca tetapi mudah menghafal; menggabungkan banyak pohon yang berbeda-beda menghasilkan tebakan yang lebih stabil.',

  fungsi: `**Membuat keputusan dari data tabel, lalu memperkuatnya dengan suara banyak pohon.**

Terpakai di:

- **Data tabel** — kredit, penjualan, rekam akademik
- **Aturan yang harus bisa dijelaskan** — satu pohon dangkal
- **Nilai terbaik di data tabel** — random forest dan gradient boosting masih sangat kuat
- **Mencari fitur penting** — kolom mana yang paling berpengaruh`,

  feynman: {
    inti: `Kamu ingin menebak berat seekor sapi di pasar malam. Satu orang bisa meleset jauh. Tetapi rata-rata tebakan **ratusan orang** sering kali dekat sekali, karena yang terlalu tinggi dan yang terlalu rendah saling menghapus.

Syaratnya: mereka harus menebak **sendiri-sendiri**. Kalau semua menyontek orang pertama, seratus tebakan sama saja dengan satu.

Random forest membuat ratusan pohon keputusan dan sengaja membuatnya berbeda: masing-masing melihat contoh yang diacak dan hanya boleh bertanya tentang sebagian keterangan. Setiap pohon ceroboh dengan caranya sendiri, tetapi suara bersamanya lebih tenang.`,
    istilah: [
      { awam: 'serangkaian pertanyaan ya/tidak', teknis: 'pohon keputusan' },
      { awam: 'mengambil contoh acak dengan pengembalian', teknis: 'bootstrap' },
      { awam: 'suara banyak model yang dilatih terpisah', teknis: 'bagging' },
      { awam: 'model baru memperbaiki kesalahan yang lama', teknis: 'boosting' },
      { awam: 'seberapa tercampur isi satu kelompok', teknis: 'indeks Gini' }
    ],
    uji: [
      'Kenapa pohon-pohonnya harus dibuat berbeda?',
      'Apa beda cara kerja random forest dan boosting?',
      'Kapan satu pohon dangkal lebih baik dipilih daripada hutan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa melatih pohon dan hutan, mengatur kerumitannya, dan memilih antara keterbacaan dan ketepatan.',
    alat: ['Python', 'scikit-learn untuk pekerjaan nyata', 'Data tabel berlabel'],
    langkah: [
      { judul: 'Mulai dari pohon dangkal',
        isi: `Latih pohon berkedalaman 2–3 dan **baca aturannya**. Aturan yang aneh sering menunjukkan data yang salah atau kebocoran.` },
      { judul: 'Cari kedalaman yang pas',
        isi: `Naikkan kedalaman dan catat nilai validasinya. Berhenti saat nilainya tidak naik lagi.` },
      { judul: 'Latih hutannya',
        isi: `Mulai dengan 100–300 pohon. Menambah pohon tidak membuat hutan menghafal, hanya lebih lambat.` },
      { judul: 'Pakai data yang tidak terambil',
        isi: `Setiap pohon melewatkan sekitar 37% data latih. Data itu bisa dipakai untuk menilai tanpa validasi terpisah (skor out-of-bag).` },
      { judul: 'Coba boosting terakhir',
        isi: `Gradient boosting sering sedikit lebih tepat, tetapi lebih banyak setelannya dan bisa menghafal.` }
    ],
    cek: [
      'Nilai hutan dibandingkan dengan satu pohon',
      'Kedalaman dipilih dengan data validasi',
      'Kebocoran diperiksa lewat fitur yang paling berpengaruh',
      'Benih acaknya dicatat'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari satu pohon ke sebuah hutan',

  konsep: `
**Cara pohon memilih pertanyaan**

Untuk setiap fitur dan setiap titik potong, hitung seberapa murni kedua sisinya. Ukuran yang dipakai di sini **Gini**: 1 − jumlah kuadrat proporsi kelas. Nilainya 0 kalau isinya satu kelas saja. Entropi, yang dibahas di Data Mining, biasanya memberi pohon yang hampir sama.

Pemilihannya **rakus**: yang terbaik saat ini, tanpa melihat ke depan.

**Sifat pohon**

- Tidak perlu penskalaan fitur, karena yang dipakai hanya urutannya
- Bisa menangkap hubungan yang tidak lurus dan interaksi antarkolom
- Tidak bisa meramal di luar rentang data latihnya
- **Tidak stabil**: sedikit perubahan data bisa mengubah susunannya

**Bagging dan random forest**

Kalau ada B model dengan varians σ² dan korelasi antarmodel ρ, varians rata-ratanya:

**ρσ² + (1 − ρ)σ² / B**

Suku kedua hilang kalau B diperbesar, tetapi suku pertama tidak. Karena itu random forest menurunkan ρ dengan membatasi fitur yang boleh dipilih di setiap percabangan.

**Boosting**

Pohon-pohon kecil dibuat **berurutan**, masing-masing memperbaiki sisa galat gabungan sebelumnya. Sumbangannya dikalikan laju kecil, misalnya 0,1. XGBoost, LightGBM, dan CatBoost termasuk keluarga ini.

- **Bagging** terutama menurunkan varians
- **Boosting** terutama menurunkan bias, dan bisa menghafal kalau terlalu lama

**Pentingnya fitur**

Ukuran bawaan berbasis Gini cenderung memihak kolom yang punya banyak nilai berbeda. Pilihan yang lebih aman: acak satu kolom di data validasi, lalu lihat seberapa jauh nilainya turun.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`hutan = []
for _ in range(100):
    contoh = [rng.choice(latih) for _ in latih]    # bootstrap
    hutan.append(pohon(contoh, 30, 1, rng))        # 1 fitur acak
                                                   # per cabang
# suara terbanyak
tebakan = int(sum(tebak(p, x) for p in hutan) * 2 > len(hutan))`,
      penjelasan: `
Datanya dua kelas dengan batas berbentuk lingkaran, dan 10% labelnya dibalik. Artinya, model sempurna pun hanya bisa mendapat sekitar 90%.

**Bagian 1**: pohon yang dibiarkan tumbuh penuh punya 62 daun dan benar 100% di data latih, tetapi hanya 78,9% di data uji. Kedalaman 4 dengan 11 daun lebih baik: 84,5%. Pohon penuh itu **menghafal label yang dibalik**.

**Bagian 2**: satu pohon dari hutan (77,6%) lebih buruk daripada pohon biasa, karena datanya diacak dan fiturnya dibatasi. Namun suara 100 pohon mencapai 85,8%, tanpa perlu mencari kedalaman yang pas.

**Bagian 3**: membuang 5 dari 300 data mengubah 5,7% tebakan. Inilah ketidakstabilan yang diredam oleh hutan.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Pohon keputusan dan random forest dari nol.
# Data: dua kelas, batasnya lingkaran, 10%
# labelnya sengaja dibalik.
# ============================================
import random
from collections import Counter

acak = random.Random(5)


def buat(n):
    d = []
    for _ in range(n):
        x = [acak.uniform(-1, 1), acak.uniform(-1, 1)]
        k = int(x[0] ** 2 + x[1] ** 2 < 0.5)
        if acak.random() < 0.10:
            k = 1 - k
        d.append((x, k))
    return d


def gini(c, n):
    return 1 - sum((v / n) ** 2 for v in c.values())


def pohon(d, dalam, fitur_acak=None, rng=None):
    c = Counter(k for _, k in d)
    if dalam == 0 or len(c) == 1:
        return c.most_common(1)[0][0]
    fitur = [0, 1]
    if fitur_acak:
        fitur = rng.sample(fitur, fitur_acak)
    terbaik = None
    for f in fitur:
        s = sorted(d, key=lambda t: t[0][f])
        kiri, kanan = Counter(), Counter(c)
        for i in range(len(s) - 1):
            kiri[s[i][1]] += 1
            kanan[s[i][1]] -= 1
            if s[i][0][f] == s[i + 1][0][f]:
                continue
            a, b = i + 1, len(s) - i - 1
            g = (a * gini(kiri, a) + b * gini(kanan, b)) / len(s)
            if terbaik is None or g < terbaik[0]:
                terbaik = (g, f, (s[i][0][f] + s[i + 1][0][f]) / 2)
    if terbaik is None:
        return c.most_common(1)[0][0]
    _, f, t = terbaik
    return (f, t,
            pohon([e for e in d if e[0][f] <= t], dalam - 1,
                  fitur_acak, rng),
            pohon([e for e in d if e[0][f] > t], dalam - 1,
                  fitur_acak, rng))


def tebak(p, x):
    while isinstance(p, tuple):
        p = p[2] if x[p[0]] <= p[1] else p[3]
    return p


def daun(p):
    return daun(p[2]) + daun(p[3]) if isinstance(p, tuple) else 1


def akurasi(f, d):
    return sum(f(x) == k for x, k in d) / len(d)


latih, uji = buat(300), buat(2000)
print("1) Satu pohon, makin dalam")
for m in (1, 2, 4, 6, 30):
    p = pohon(latih, m)
    print(f"  dalam maks {m:2}: {daun(p):3} daun, latih"
          f" {akurasi(lambda x: tebak(p, x), latih):.1%}, uji"
          f" {akurasi(lambda x: tebak(p, x), uji):.1%}")

print("\n2) Hutan: tiap pohon dalam, data dan fiturnya diacak")
rng = random.Random(1)
hutan = []
for i in range(1, 101):
    contoh = [rng.choice(latih) for _ in latih]
    hutan.append(pohon(contoh, 30, 1, rng))
    if i in (1, 5, 25, 100):
        f = lambda x: int(sum(tebak(p, x) for p in hutan) * 2
                          > len(hutan))
        print(f"  {i:3} pohon: uji {akurasi(f, uji):.1%}")

print("\n3) Pohon tidak stabil: buang 5 dari 300 data")
beda = []
p0 = pohon(latih, 30)
for s in range(20):
    r = random.Random(s)
    p1 = pohon(r.sample(latih, 295), 30)
    beda.append(sum(tebak(p0, x) != tebak(p1, x) for x, _ in uji))
print(f"  rata-rata {sum(beda) / 20 / len(uji):.1%} tebakan berubah")
print("\nBatas atas yang wajar: 90%, karena 10% label dibalik.")`
  },

  output: `1) Satu pohon, makin dalam
  dalam maks  1:   2 daun, latih 62.3%, uji 58.6%
  dalam maks  2:   4 daun, latih 70.0%, uji 65.5%
  dalam maks  4:  11 daun, latih 89.3%, uji 84.5%
  dalam maks  6:  22 daun, latih 91.0%, uji 83.3%
  dalam maks 30:  62 daun, latih 100.0%, uji 78.9%

2) Hutan: tiap pohon dalam, data dan fiturnya diacak
    1 pohon: uji 77.6%
    5 pohon: uji 82.2%
   25 pohon: uji 84.2%
  100 pohon: uji 85.8%

3) Pohon tidak stabil: buang 5 dari 300 data
  rata-rata 5.7% tebakan berubah

Batas atas yang wajar: 90%, karena 10% label dibalik.`,

  proyek: [
    {
      nama: 'Iris: ketika hutan tidak menolong (data praktikum Kecerdasan Buatan)',
      isi: `Di praktikum, bunga iris kuklasifikasi dengan jaringan saraf berlapis 1000-500-300 neuron. Untuk catatan ini kucoba pohon keputusan pada data yang sama, diulang untuk 100 pembagian acak 80/20:

| Model | Rata-rata benar | Terendah–tertinggi |
|---|---|---|
| pohon kedalaman 1 | 61,7% | 36,7–73,3% |
| pohon kedalaman 2 | 92,8% | 83,3–100% |
| pohon kedalaman 3 | 94,1% | 83,3–100% |
| pohon penuh (5–10 daun) | 93,5% | 83,3–100% |
| hutan 30 pohon | 94,2% | 83,3–100% |

Dua pertanyaan saja sudah hampir menyamai yang lain. Pertanyaan pertamanya juga masuk akal: di 73 dari 100 pembagian, bunyinya "apakah panjang mahkota paling besar 2,45 cm?", yang memisahkan seluruh setosa.

Hutannya **tidak memberi keuntungan berarti** di sini, karena datanya kecil, bersih, dan polanya sederhana. Untuk kasus seperti ini, pohon tiga tingkat yang bisa dibaca manusia adalah pilihan yang lebih baik.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membiarkan satu pohon tumbuh tanpa batas.',
      kenapa: 'Ia akan menghafal sampai ke label yang salah.',
      benar: 'Batasi kedalaman atau banyak data per daun, dipilih dengan validasi.'
    },
    {
      salah: 'Menambah jumlah pohon untuk mengobati overfitting.',
      kenapa: 'Banyak pohon hanya mengurangi keacakan; batasnya ditentukan oleh korelasi antarpohon.',
      benar: 'Batasi kedalaman, perbesar daun, atau kurangi fitur per cabang.'
    },
    {
      salah: 'Percaya begitu saja pada daftar fitur penting.',
      kenapa: 'Kolom seperti nomor ID bisa tampak penting karena punya banyak nilai.',
      benar: 'Pakai pentingnya fitur dengan pengacakan di data validasi.'
    },
    {
      salah: 'Memakai pohon untuk meramal tren naik.',
      kenapa: 'Pohon hanya bisa menjawab nilai yang pernah dilihat di data latih.',
      benar: 'Pakai regresi, atau ramalkan perubahannya.'
    }
  ],

  analogi: `Bayangkan **bertanya arah** di kota asing.

Satu orang memberi petunjuk yang rinci, tetapi mungkin ia salah ingat satu belokan. Kamu bertanya kepada lima belas orang lain yang datang dari jalan berbeda, lalu mengikuti jawaban yang paling sering muncul.

Itu **random forest**. Kalau kelima belas orang itu satu rombongan, jawabannya akan sama-sama salah.

**Boosting** berbeda: kamu mengikuti petunjuk orang pertama, tersesat sedikit, lalu bertanya kepada orang kedua, "Dari sini, apa yang harus kuperbaiki?"`,

  latihan: [
    'Hitung Gini untuk kelompok berisi 8 A dan 2 B, lalu untuk 5 A dan 5 B.',
    'Kenapa sekitar 37% data tidak terambil saat bootstrap? Petunjuk: (1 − 1/n)ⁿ.',
    'Ubah program supaya hutannya boleh memakai kedua fitur di setiap cabang. Apakah hasilnya membaik?',
    'Buat boosting sederhana untuk regresi: setiap pohon berkedalaman 1 menebak sisa galat, dikali 0,1.'
  ]
});

TOPICS.push({
  id: 'ml-knn-svm',
  judul: 'k-NN, SVM & Trik Kernel',
  kategori: 'ml',
  tag: ['k-NN', 'SVM', 'margin', 'kernel', 'support vector', 'jarak', 'penskalaan'],
  ringkas: 'k-NN menjawab dengan melihat tetangga terdekat, SVM mencari jalan pemisah selebar mungkin; keduanya bergantung pada cara kita mengukur jarak.',

  fungsi: `**Mengelompokkan data baru berdasarkan kedekatannya, atau berdasarkan jalan pemisah yang paling lebar.**

Terpakai di:

- **Pencarian serupa** — "gambar yang mirip ini", rekomendasi
- **Data sedikit, fitur banyak** — SVM sering kuat di teks dan data gen
- **Patokan cepat** — k-NN tidak memerlukan pelatihan
- **Data yang batasnya melengkung** — dengan kernel`,

  feynman: {
    inti: `Dua kampung di sebuah lembah ingin batas yang jelas. **k-NN** tidak menggambar batas sama sekali: kalau ada rumah baru, lihat lima tetangga terdekatnya, lalu ikuti kampung terbanyak.

**SVM** memilih cara lain: ia membangun **jalan selebar mungkin** di antara keduanya. Lebar jalan itu hanya ditentukan oleh beberapa rumah di tepi. Rumah di tengah kampung boleh pindah ke mana saja tanpa mengubah jalannya.

Kalau kampung yang satu berada di tengah dan yang lain mengelilinginya, tidak ada jalan lurus yang bisa memisahkan. Triknya: angkat kampung tengah ke atas bukit. Dilihat dari samping, sekarang ada garis datar di antara keduanya.`,
    istilah: [
      { awam: 'ikuti tetangga terdekat', teknis: 'k-nearest neighbors' },
      { awam: 'lebar jalan pemisah', teknis: 'margin' },
      { awam: 'rumah di tepi jalan', teknis: 'support vector' },
      { awam: 'mengangkat data ke dimensi baru', teknis: 'pemetaan fitur' },
      { awam: 'menghitung hasilnya tanpa benar-benar mengangkat', teknis: 'trik kernel' }
    ],
    uji: [
      'Kenapa k-NN rusak kalau satu kolom bersatuan rupiah?',
      'Kenapa data yang jauh dari batas tidak memengaruhi SVM?',
      'Apa yang dihemat oleh trik kernel?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memakai k-NN dan SVM dengan penskalaan yang benar, serta memilih k, C, dan kernel.',
    alat: ['Python', 'scikit-learn untuk pekerjaan nyata', 'Data latih yang sudah diskalakan'],
    langkah: [
      { judul: 'Tentukan arti "dekat"',
        isi: `Euclidean untuk ukuran fisik, kosinus untuk teks. Pilihan ini sering lebih penting daripada modelnya.` },
      { judul: 'Skalakan setiap kolom',
        isi: `Hitung rata-rata dan simpangan baku dari data latih. Kalau semua kolom sudah bersatuan sama dan sebanding, coba juga tanpa penskalaan.` },
      { judul: 'Pilih k dengan validasi',
        isi: `Coba 1, 5, 15, 45. Untuk dua kelas, pilih k ganjil supaya tidak seri.` },
      { judul: 'Mulai SVM dari yang linear',
        isi: `Untuk fitur yang sangat banyak, linear sering cukup. Kalau kurang, coba kernel RBF.` },
      { judul: 'Cari C dan gamma bersama-sama',
        isi: `Uji kelipatan 10, misalnya C = 0,1 sampai 100. Keduanya saling memengaruhi.` }
    ],
    cek: [
      'Penskalaan dihitung dari data latih',
      'Nilai k atau C dipilih dengan validasi silang',
      'SVM linear dicoba sebelum kernel',
      'Waktu menjawab k-NN diukur pada data sebenarnya'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — jarak, margin, dan kernel',

  konsep: `
**k-NN**

Tidak ada pelatihan; seluruh data disimpan. Untuk menjawab, cari k data terdekat, lalu ambil suara terbanyak.

- **k kecil** — lentur, peka terhadap derau
- **k besar** — halus, dan pada akhirnya selalu menjawab kelas terbanyak

Biayanya ada saat **menjawab**: setiap pertanyaan dibandingkan dengan semua data. Untuk data besar dipakai indeks tetangga terdekat hampiran (ANN), yang juga menjadi dasar pencarian vektor.

**Kutukan dimensi**

Di dimensi tinggi, jarak ke tetangga terdekat dan terjauh menjadi hampir sama, sehingga "dekat" kehilangan arti. Karena itu fitur yang tidak berguna sebaiknya dibuang atau diringkas dulu.

**SVM**

Untuk kelas y = ±1, SVM mencari w yang memenuhi y(w·x) ≥ 1 dengan |w| sekecil mungkin. Lebar marginnya **2 / |w|**, jadi bobot kecil berarti jalan lebar.

Karena data nyata jarang terpisah sempurna, pelanggaran dibolehkan dengan denda:

**λ/2 · |w|² + rata-rata max(0, 1 − y(w·x))**

Suku kedua disebut **rugi engsel** (hinge loss): nol untuk data yang sudah aman di luar jalan. Pustaka biasanya memakai C, yang berbanding terbalik dengan λ. C besar berarti pelanggaran dihukum berat dan jalannya menyempit.

**Trik kernel**

SVM bisa ditulis hanya dengan perkalian titik antardata. Ganti perkalian titik itu dengan fungsi **kernel**, dan hasilnya setara dengan bekerja di ruang fitur yang lebih besar:

- **Linear** — a·b
- **Polinom** — (a·b + c)ᵈ
- **RBF** — e^(−γ|a − b|²); setara dengan fitur yang jumlahnya tak hingga
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Pegasos: SVM linear dengan penurunan subgradien
e = 1 / (lam * t)                       # langkah makin kecil
jarak = y * sum(a * b for a, b in zip(w, x))
w = [a * (1 - e * lam) for a in w]      # tarik ke margin lebar
if jarak < 1:                           # di dalam jalan? perbaiki
    w = [a + e * y * b for a, b in zip(w, x)]`,
      penjelasan: `
**Bagian 1**: tanpa penskalaan, k-NN hanya benar 51,0%, sama dengan melempar koin. Selisih seribu rupiah saja sudah mengalahkan selisih IPK sebesar apa pun. Setelah diskalakan: 95,0%. Datanya buatan.

**Bagian 2**: k = 1 mengikuti label yang dibalik (71,2%), k = 5 paling baik (80,5%), dan k = 299 dari 300 data praktis selalu menjawab kelas terbanyak (47,8%).

**Bagian 3**: garis lurus tidak bisa memisahkan lingkaran (59,0%). Dengan tambahan x₁² dan x₂², batasnya menjadi lurus di ruang yang baru, dan hasilnya 100%. Titik di sekitar batas memang dibuang saat membuat data.

**Bagian 4**: perkalian titik dari 9 fitur sama persis dengan (a·b)², yaitu 25. Untuk 1.000 kolom, cara pertama memerlukan sejuta fitur, sedangkan cara kedua tetap 1.000 perkalian.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# k-NN dan SVM: jarak, penskalaan, margin,
# dan trik kernel.
# ============================================
import math
import random
from collections import Counter

acak = random.Random(9)


def knn(latih, x, k):
    d = sorted(latih, key=lambda t: sum((a - b) ** 2
               for a, b in zip(t[0], x)))[:k]
    return Counter(t[1] for t in d).most_common(1)[0][0]


def akurasi(f, uji):
    return sum(f(x) == y for x, y in uji) / len(uji)


print("1) k-NN: IPK (0-4) dan penghasilan (rupiah)")
d = []
for _ in range(400):
    y = acak.choice([-1, 1])
    d.append(([3 + 0.35 * y + acak.gauss(0, 0.2),
               acak.gauss(4_000_000, 1_500_000)], y))
latih, uji = d[:200], d[200:]
print(f"  tanpa skala : {akurasi(lambda x: knn(latih, x, 5), uji):.1%}")
m = [sum(x[j] for x, _ in latih) / 200 for j in (0, 1)]
s = [math.sqrt(sum((x[j] - m[j]) ** 2 for x, _ in latih) / 200)
     for j in (0, 1)]
sk = lambda x: [(x[j] - m[j]) / s[j] for j in (0, 1)]
lz = [(sk(x), y) for x, y in latih]
print(f"  diskalakan  : {akurasi(lambda x: knn(lz, sk(x), 5), uji):.1%}")

print("\n2) k-NN: memilih k (15% label dibalik)")
d = []
for _ in range(900):
    x = [acak.uniform(-1, 1), acak.uniform(-1, 1)]
    y = 1 if x[1] > math.sin(3 * x[0]) / 2 else -1
    d.append((x, -y if acak.random() < 0.15 else y))
latih, uji = d[:300], d[300:]
for k in (1, 5, 25, 101, 299):
    print(f"  k = {k:3}: {akurasi(lambda x: knn(latih, x, k), uji):.1%}")


def svm(data, lam=0.01, putaran=60):
    """SVM linear dengan Pegasos (penurunan subgradien)."""
    w, t, r = [0.0] * len(data[0][0]), 0, random.Random(2)
    for _ in range(putaran):
        for x, y in r.sample(data, len(data)):
            t += 1
            e = 1 / (lam * t)
            jarak = y * sum(a * b for a, b in zip(w, x))
            w = [a * (1 - e * lam) for a in w]
            if jarak < 1:
                w = [a + e * y * b for a, b in zip(w, x)]
    return w


print("\n3) SVM linear pada data yang batasnya lingkaran")
d = []
while len(d) < 600:
    x = [acak.uniform(-1, 1), acak.uniform(-1, 1)]
    r = math.hypot(*x)
    if abs(r - 0.7) > 0.05:
        d.append((x, 1 if r < 0.7 else -1))
latih, uji = d[:300], d[300:]
for nama, f in (("x1, x2 saja        ", lambda x: [1, x[0], x[1]]),
                ("ditambah x1^2, x2^2", lambda x: [1, x[0], x[1],
                                         x[0] ** 2, x[1] ** 2])):
    w = svm([(f(x), y) for x, y in latih])
    a = akurasi(lambda x: 1 if sum(p * q for p, q in
                zip(w, f(x))) > 0 else -1, uji)
    print(f"  fitur {nama}: {a:.1%}")
dekat = sum(y * sum(p * q for p, q in zip(w, f(x))) <= 1
            for x, y in latih)
print(f"  titik di dalam atau di tepi margin: {dekat} dari 300")

print("\n4) Trik kernel: hasil sama, tanpa membuat fiturnya")
a, b = [1, 2, 3], [2, 0, 1]
fitur = lambda v: [p * q for p in v for q in v]
print("  lewat 9 fitur     :", sum(p * q for p, q in
      zip(fitur(a), fitur(b))))
print("  lewat (a . b)^2   :", sum(p * q for p, q in zip(a, b)) ** 2)`
  },

  output: `1) k-NN: IPK (0-4) dan penghasilan (rupiah)
  tanpa skala : 51.0%
  diskalakan  : 95.0%

2) k-NN: memilih k (15% label dibalik)
  k =   1: 71.2%
  k =   5: 80.5%
  k =  25: 77.7%
  k = 101: 75.5%
  k = 299: 47.8%

3) SVM linear pada data yang batasnya lingkaran
  fitur x1, x2 saja        : 59.0%
  fitur ditambah x1^2, x2^2: 100.0%
  titik di dalam atau di tepi margin: 120 dari 300

4) Trik kernel: hasil sama, tanpa membuat fiturnya
  lewat 9 fitur     : 25
  lewat (a . b)^2   : 25`,

  proyek: [
    {
      nama: 'Iris: menyamakan skala malah menurunkan nilai (data praktikum Kecerdasan Buatan)',
      isi: `Aturan "selalu skalakan sebelum k-NN" kuuji pada data iris, dengan 100 pembagian acak 80/20:

| k | Data asli (cm) | Diskalakan |
|---|---|---|
| 1 | 95,2% | 93,7% |
| 5 | 95,8% | 94,3% |
| 15 | 96,6% | 94,9% |
| 45 | 92,0% | 86,4% |

Di sini penskalaan justru **sedikit merugikan**. Keempat kolomnya sudah bersatuan sama, yaitu sentimeter, dan panjang mahkota yang paling membedakan juga yang paling besar sebarannya. Menyamakan skala mengecilkan pengaruh kolom yang paling berguna.

Tetapi begitu satu kolom saja kuubah ke milimeter, hasil 1-NN turun dari 95,2% ke 86,3%, padahal bunganya sama. Jadi yang perlu ditanyakan: **apakah satuan kolom-kolomnya memang sebanding?** Kalau tidak, skalakan. Kalau ya, uji keduanya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai k-NN pada kolom dengan satuan yang berbeda-beda.',
      kenapa: 'Kolom dengan angka terbesar menguasai jaraknya.',
      benar: 'Skalakan, atau tentukan bobot tiap kolom dengan sengaja.'
    },
    {
      salah: 'Memilih k = 1 karena galat latihnya nol.',
      kenapa: 'Setiap data adalah tetangga terdekat dirinya sendiri, jadi angka itu tidak berarti.',
      benar: 'Pilih k dengan validasi silang.'
    },
    {
      salah: 'Langsung memakai kernel RBF dengan setelan bawaan.',
      kenapa: 'Gamma dan C yang tidak cocok bisa membuatnya menghafal atau tidak belajar sama sekali.',
      benar: 'Mulai dari linear, lalu cari C dan gamma bersama-sama.'
    },
    {
      salah: 'Membaca keluaran SVM sebagai peluang.',
      kenapa: 'Nilainya adalah jarak bertanda ke batas, tidak dibatasi 0–1.',
      benar: 'Kalibrasi dulu, atau pakai regresi logistik.'
    }
  ],

  analogi: `Bayangkan **memisahkan dua kelompok anak** di lapangan dengan seutas tali.

Tali mana pun yang lewat di antaranya memang memisahkan. Tetapi guru yang bijak memasang tali **tepat di tengah celah terlebar**, supaya anak yang bergeser sedikit tidak langsung menyeberang. Yang menentukan letaknya hanya anak-anak yang berdiri paling dekat dengan tali.

Itulah SVM. k-NN tidak memakai tali: setiap anak baru cukup ditanya, "Kamu berdiri dekat siapa?"`,

  latihan: [
    'Titik A(1, 1) dan B(2, 2) kelas +, C(4, 4) dan D(5, 5) kelas −. Data mana yang menjadi support vector, dan di mana batasnya?',
    'Tunjukkan bahwa (a·b + 1)² untuk dua dimensi setara dengan enam fitur. Sebutkan fiturnya.',
    'Tambahkan 20 kolom acak ke data bagian 2, lalu ulangi k-NN. Apa yang terjadi?',
    'Ubah lam menjadi 1 dan 0,0001 pada bagian 3. Bagaimana banyak titik di dalam margin berubah?'
  ]
});

TOPICS.push({
  id: 'ml-tanpa-label',
  judul: 'Klasterisasi & Reduksi Dimensi (PCA)',
  kategori: 'ml',
  tag: ['k-means++', 'siluet', 'PCA', 'klasterisasi', 'reduksi dimensi', 'unsupervised', 'ragam'],
  ringkas: 'Tanpa label pun data bisa diringkas: klasterisasi mengelompokkan baris yang mirip, PCA meringkas kolom yang berulang, dan keduanya perlu diperiksa apakah hasilnya memang bermakna.',

  fungsi: `**Menemukan kelompok dan menyederhanakan kolom ketika tidak ada jawaban yang bisa ditiru.**

Terpakai di:

- **Segmentasi pelanggan** — kelompok dengan kebiasaan serupa
- **Memampatkan fitur** — ribuan kolom menjadi puluhan
- **Menggambar data** — meratakan banyak dimensi ke dua
- **Menemukan yang janggal** — titik yang jauh dari semua kelompok`,

  feynman: {
    inti: `Kamu memotret sebuah **teko** dan hanya boleh menyimpan satu foto. Dari atas, bentuknya cuma lingkaran. Dari samping, terlihat cerat dan gagangnya. Foto dari samping menyimpan lebih banyak keterangan, padahal keduanya sama-sama datar.

PCA mencari **sudut foto terbaik** untuk data: arah yang membuat titik-titiknya paling menyebar. Data dengan lima kolom sering kali bisa "difoto" dari dua arah tanpa kehilangan banyak.

Klasterisasi menjawab hal lain: benda mana yang berkumpul bersama. Hati-hati, algoritmanya **selalu** memberi kelompok, termasuk ketika sebenarnya tidak ada. Tugasmu memeriksa apakah kelompoknya nyata.`,
    istilah: [
      { awam: 'sudut foto terbaik', teknis: 'komponen utama (principal component)' },
      { awam: 'banyaknya keterangan yang terselamatkan', teknis: 'ragam yang dijelaskan' },
      { awam: 'seberapa pas sebuah titik di kelompoknya', teknis: 'skor siluet' },
      { awam: 'memilih titik awal yang saling berjauhan', teknis: 'k-means++' },
      { awam: 'jumlah jarak kuadrat ke pusat kelompok', teknis: 'inersia' }
    ],
    uji: [
      'Kenapa inersia selalu turun saat k ditambah?',
      'Kenapa kolom perlu diskalakan sebelum PCA?',
      'Bagaimana cara memeriksa bahwa sebuah klaster memang nyata?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih banyak klaster, meringkas dimensi dengan PCA, dan menilai apakah hasilnya berguna.',
    alat: ['Python', 'Data angka yang sudah diskalakan', 'Diagram pencar dua dimensi'],
    langkah: [
      { judul: 'Skalakan kolomnya',
        isi: `K-Means dan PCA sama-sama memakai jarak. Kolom bersatuan besar akan menguasai keduanya.` },
      { judul: 'Lihat dulu dengan PCA',
        isi: `Gambar dua komponen pertama. Kalau tidak ada gumpalan sama sekali, klaster mungkin memang tidak ada.` },
      { judul: 'Coba beberapa k',
        isi: `Jalankan 10 kali untuk setiap k, ambil inersia terendah, lalu bandingkan skor siluetnya.` },
      { judul: 'Uji kestabilannya',
        isi: `Ulangi pada separuh data yang diacak. Klaster yang nyata muncul lagi.` },
      { judul: 'Beri nama setelah melihat isinya',
        isi: `Hitung rata-rata kolom asli di setiap klaster. Kalau kamu tidak bisa menjelaskan bedanya, klaster itu tidak berguna.` }
    ],
    cek: [
      'Data sudah diskalakan',
      'Setiap k dijalankan dengan beberapa titik awal',
      'Siluet dilaporkan, tidak hanya inersia',
      'PCA dihitung dari data latih saja kalau dipakai untuk klasifikasi'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — meringkas baris dan meringkas kolom',

  konsep: `
**Memilih k**

K-Means dasar sudah dibahas di Data Mining. Yang ditambahkan di sini: cara menilainya.

- **Inersia** selalu turun saat k bertambah, sampai nol ketika setiap titik menjadi klasternya sendiri. Yang dicari adalah "siku" tempat penurunannya melambat.
- **Siluet** membandingkan jarak rata-rata ke klaster sendiri (a) dan ke klaster tetangga (b): **(b − a) / max(a, b)**. Mendekati 1 berarti pas, sekitar 0 berarti di perbatasan, negatif berarti mungkin salah tempat.

**Titik awal**

K-Means bisa terjebak di pembagian yang buruk. **k-means++** memilih pusat berikutnya dengan peluang sebanding kuadrat jaraknya ke pusat terdekat, sehingga pusat awal tersebar.

**Batas K-Means**

Ia menganggap klaster kira-kira bundar dan seukuran. Untuk bentuk memanjang atau data berderau ada **DBSCAN** (berbasis kepadatan) dan **klasterisasi hierarkis**.

**PCA**

1. Kurangi setiap kolom dengan rata-ratanya.
2. Hitung matriks kovarians.
3. Cari vektor eigennya. Vektor dengan nilai eigen terbesar adalah komponen pertama.

Nilai eigen dibagi jumlahnya adalah **bagian ragam** yang dijelaskan. Vektor eigen sudah dibahas di Aljabar Linear; program di bawah mencarinya dengan **iterasi pangkat**: kalikan vektor dengan matriksnya berulang kali sampai arahnya tetap.

**Yang perlu diingat**

PCA mencari arah dengan ragam terbesar, dan arah itu **belum tentu** yang membedakan kelas. Komponennya juga campuran semua kolom, jadi sulit dijelaskan kepada orang awam.

Untuk menggambar data berdimensi tinggi ada juga t-SNE dan UMAP. Jarak antargumpalan pada gambarnya tidak boleh dibaca sebagai jarak sebenarnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Iterasi pangkat: vektor eigen terbesar dari matriks kovarians
for _ in range(500):
    u = [sum(a * b for a, b in zip(r, v)) for r in C]
    z = math.sqrt(sum(a * a for a in u))    # menuju nilai eigen
    v = [a / z for a in u]
# buang komponen ini, lalu cari yang berikutnya
C = [[C[i][j] - z * v[i] * v[j] for j in range(5)] for i in range(5)]`,
      penjelasan: `
**Bagian 1**: inersianya terus turun, tetapi penurunannya tajam sampai k = 3 (1.491 ke 354) lalu melandai. Siluetnya juga tertinggi di k = 3 (0,700), sesuai dengan cara datanya dibuat.

**Bagian 2**: pada data yang mudah ini, titik awal acak terjebak 6 dari 200 kali dan k-means++ 2 dari 200. Selisihnya kecil karena klasternya cuma tiga. Menjalankan beberapa kali lalu mengambil yang terbaik tetap diperlukan.

**Bagian 3**: lima kolom ternyata cukup diwakili **dua** komponen, dengan 99,95% ragam. Memang begitu datanya dibuat: semua kolom berasal dari dua sumber ditambah sedikit derau.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Tanpa label: k-means++ dengan siluet, dan
# PCA lewat iterasi pangkat.
# ============================================
import math
import random

acak = random.Random(4)
pusat = [(0, 0), (6, 1), (3, 6)]
data = [[acak.gauss(a, 1), acak.gauss(b, 1)]
        for a, b in pusat for _ in range(60)]
jarak2 = lambda a, b: sum((p - q) ** 2 for p, q in zip(a, b))


def kmeans(d, k, rng, plus=True):
    c = [rng.choice(d)]
    while len(c) < k:
        if plus:
            b = [min(jarak2(x, z) for z in c) for x in d]
            c.append(rng.choices(d, b)[0])
        else:
            c.append(rng.choice(d))
    while True:
        lab = [min(range(k), key=lambda j: jarak2(x, c[j]))
               for x in d]
        baru = []
        for j in range(k):
            g = [x for x, l in zip(d, lab) if l == j]
            baru.append([sum(v) / len(g) for v in zip(*g)]
                        if g else c[j])
        if baru == c:
            return lab, sum(jarak2(x, c[l]) for x, l in zip(d, lab))
        c = baru


def siluet(d, lab, k):
    t = 0
    for i, x in enumerate(d):
        r = []
        for j in range(k):
            g = [math.sqrt(jarak2(x, y)) for m, (y, l) in
                 enumerate(zip(d, lab)) if l == j and m != i]
            r.append(sum(g) / len(g) if g else 0)
        a = r[lab[i]]
        b = min(v for j, v in enumerate(r) if j != lab[i])
        t += (b - a) / max(a, b)
    return t / len(d)


print("1) Memilih k (datanya dibuat dari 3 kelompok)")
for k in (2, 3, 4, 5, 6):
    lab, j = min((kmeans(data, k, random.Random(s))
                  for s in range(10)), key=lambda t: t[1])
    print(f"  k = {k}: inersia {j:7.1f}   siluet"
          f" {siluet(data, lab, k):.3f}")

print("\n2) 200 kali mulai, k = 3: berapa yang terjebak?")
baik = min(kmeans(data, 3, random.Random(s))[1] for s in range(20))
for nama, plus in (("acak biasa", False), ("k-means++ ", True)):
    g = sum(kmeans(data, 3, random.Random(s), plus)[1] > baik * 1.05
            for s in range(200))
    print(f"  {nama}: {g} dari 200")

print("\n3) PCA: 5 kolom yang sebenarnya berasal dari 2 sumber")
B = []
for _ in range(300):
    a, b = acak.gauss(0, 3), acak.gauss(0, 1)
    B.append([a, 2 * a, b, a + b, -b])
B = [[v + acak.gauss(0, 0.1) for v in r] for r in B]
m = [sum(k) / 300 for k in zip(*B)]
B = [[v - q for v, q in zip(r, m)] for r in B]
C = [[sum(r[i] * r[j] for r in B) / 300 for j in range(5)]
     for i in range(5)]
total = sum(C[i][i] for i in range(5))
kum = 0
for ke in range(1, 4):
    v = [1.0, 0.5, 0.3, 0.2, 0.1]
    for _ in range(500):
        u = [sum(a * b for a, b in zip(r, v)) for r in C]
        z = math.sqrt(sum(a * a for a in u))
        v = [a / z for a in u]
    kum += z
    print(f"  komponen {ke}: {z / total:6.2%} ragam,"
          f" kumulatif {kum / total:.2%}")
    C = [[C[i][j] - z * v[i] * v[j] for j in range(5)]
         for i in range(5)]`
  },

  output: `1) Memilih k (datanya dibuat dari 3 kelompok)
  k = 2: inersia  1491.0   siluet 0.488
  k = 3: inersia   354.3   siluet 0.700
  k = 4: inersia   305.7   siluet 0.560
  k = 5: inersia   263.1   siluet 0.443
  k = 6: inersia   223.3   siluet 0.469

2) 200 kali mulai, k = 3: berapa yang terjebak?
  acak biasa: 6 dari 200
  k-means++ : 2 dari 200

3) PCA: 5 kolom yang sebenarnya berasal dari 2 sumber
  komponen 1: 94.50% ragam, kumulatif 94.50%
  komponen 2:  5.44% ragam, kumulatif 99.95%
  komponen 3:  0.02% ragam, kumulatif 99.97%`,

  proyek: [
    {
      nama: 'Gambar tangan: 3.600 piksel menjadi 91 angka (data praktikum Kecerdasan Buatan)',
      isi: `PCA kucoba pada 2.520 gambar batu-gunting-kertas berukuran 60 × 60, jadi setiap gambar punya 3.600 kolom:

| Komponen | Ragam tersimpan |
|---|---|
| 4 | 50% |
| 20 | 80% |
| 47 | 90% |
| 91 | 95% |
| 261 | 99% |

Dengan 30 komponen saja, tetangga terdekat memberi hasil yang hampir sama dengan memakai semua piksel: 43,6% dibandingkan 44,6% ketika satu seri tangan disisihkan. Datanya **120 kali lebih kecil**.

Tetapi PCA tidak memperbaiki kemampuan mengenali tangan baru. PCA hanya mencari arah dengan ragam terbesar, dan arah itu belum tentu yang membedakan gunting dari kertas. Di topik Morfologi (Pengolahan Citra Digital), **satu** ciri bentuk yang dipilih dengan sengaja mengalahkan ratusan komponen ini.`
    },
    {
      nama: 'Steam: klaster yang tidak begitu nyata (data proyek Data Mining)',
      isi: `Kukelompokkan 1.500 pengguna acak berdasarkan banyak game dan total jam, keduanya dilogaritma dan diskalakan. Siluetnya:

| k | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|
| siluet | 0,496 | 0,434 | 0,416 | 0,390 | 0,404 | 0,416 |

Tidak ada puncak yang meyakinkan setelah k = 2. Penggunanya membentuk **rentang yang menyambung** dari jarang sampai sering bermain, tanpa kelompok yang terpisah jelas. Segmen seperti "santai" dan "berat" tetap boleh dibuat untuk keperluan praktis, asalkan disebut sebagai **pembagian yang kita pilih**, tidak sebagai penemuan dari data.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memilih k dari inersia terendah.',
      kenapa: 'Inersia selalu turun kalau k ditambah.',
      benar: 'Lihat siku dan siluetnya, lalu pertimbangkan apakah klasternya berguna.'
    },
    {
      salah: 'Menganggap setiap hasil klasterisasi sebagai kelompok nyata.',
      kenapa: 'K-Means membagi data apa pun, termasuk data acak yang rata.',
      benar: 'Periksa siluet, kestabilan, dan arti tiap klaster.'
    },
    {
      salah: 'Menjalankan PCA pada seluruh data sebelum membagi latih dan uji.',
      kenapa: 'Keterangan data uji ikut menentukan arahnya.',
      benar: 'Hitung komponen dari data latih, lalu proyeksikan data uji.'
    },
    {
      salah: 'Membuang komponen bernilai kecil karena dianggap derau.',
      kenapa: 'Pembeda kelas bisa berada di arah yang ragamnya kecil.',
      benar: 'Periksa pengaruhnya pada tugas akhir, tidak hanya persen ragamnya.'
    }
  ],

  analogi: `Bayangkan **merapikan lemari** tanpa daftar isi.

Klasterisasi: kamu menumpuk benda yang mirip. Tidak ada tumpukan yang "benar"; dipilah menurut warna atau menurut musim sama-sama boleh. Yang penting, tumpukannya memudahkanmu mencari.

PCA: kamu menyadari bahwa label "ukuran baju", "panjang lengan", dan "lingkar dada" selalu naik bersama. Cukup satu label, "besarnya", dan sedikit catatan untuk yang tidak biasa.`,

  latihan: [
    'Sebuah titik berjarak rata-rata 2 dari klasternya dan 5 dari klaster tetangga. Hitung siluetnya.',
    'Buat 180 titik acak yang rata, lalu jalankan bagian 1. Berapa siluet tertingginya, dan apa kesimpulanmu?',
    'Kalikan satu kolom di bagian 3 dengan 100. Apa yang terjadi pada komponen pertama?',
    'Rancang data dua kelas yang gagal dipisahkan oleh komponen pertama PCA.'
  ]
});

TOPICS.push({
  id: 'ml-alur-kerja',
  judul: 'Validasi Silang, Kebocoran Data & Penjelasan Model',
  kategori: 'ml',
  tag: [
    'validasi silang',
    'cross-validation',
    'kebocoran data',
    'data leakage',
    'hyperparameter',
    'permutation importance',
    'SHAP',
    'pipeline'
  ],
  ringkas: 'Urutan kerja yang membuat angka akurasimu bisa dipercaya, dari membagi data sampai menjelaskan hasilnya.',
  fungsi: `**Menjaga supaya nilai bagus di laptop tidak berubah menjadi kegagalan saat dipakai.**

Memilih algoritma itu bagian yang mudah. Yang sering salah adalah cara menilainya.

Terpakai di:

- **Skripsi dan lomba data** — penguji hampir selalu bertanya bagaimana datamu dibagi
- **Kerja di industri** — kebocoran data adalah penyebab umum model yang "tiba-tiba bodoh"
- **Membaca jurnal** — akurasi 99% yang terlalu indah patut dicurigai`,
  feynman: {
    inti: `Kamu belajar dari buku soal, lalu diuji dengan soal **yang sama**. Nilaimu 100, tetapi belum tentu kamu paham.

**Data uji** adalah soal yang disimpan di amplop tertutup dan baru dibuka sekali, di akhir.

**Validasi silang**: buku soalnya dibagi lima. Empat bagian untuk belajar, satu untuk latihan ujian, lalu bergantian. Nilaimu diambil dari rata-rata lima latihan, jadi tidak tergantung keberuntungan.

**Kebocoran** terjadi saat kunci jawaban ikut terselip di buku soal. Kamu tidak merasa menyontek, tetapi nilainya tetap palsu.`,
    istilah: [
      {
        awam: 'amplop tertutup',
        teknis: 'data uji'
      },
      {
        awam: 'latihan ujian bergantian',
        teknis: 'validasi silang k lipatan'
      },
      {
        awam: 'kunci jawaban terselip',
        teknis: 'kebocoran data'
      },
      {
        awam: 'kenop yang disetel sebelum belajar',
        teknis: 'hyperparameter'
      },
      {
        awam: 'mengacak satu kolom lalu melihat nilainya turun',
        teknis: 'permutation importance'
      }
    ],
    uji: [
      'Kenapa pemilihan fitur harus dilakukan di dalam setiap lipatan?',
      'Apa bedanya parameter dan hyperparameter?',
      'Kenapa data deret waktu tidak boleh dibagi acak?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menyusun evaluasi yang bebas kebocoran, dan menjelaskan fitur mana yang dipakai model.',
    alat: [
      'Python 3',
      'scikit-learn untuk proyek sungguhan (opsional)'
    ],
    langkah: [
      {
        judul: 'Pisahkan data uji sekarang juga',
        isi: 'Sebelum melihat grafik apa pun. Simpan, jangan disentuh.'
      },
      {
        judul: 'Pasang pembanding bodoh',
        isi: 'Selalu menebak kelas terbanyak. Modelmu harus mengalahkannya.'
      },
      {
        judul: 'Bungkus semua olahan ke dalam pipeline',
        isi: 'Penskalaan, pengisian nilai kosong, dan pemilihan fitur dihitung dari data latih saja.'
      },
      {
        judul: 'Setel hyperparameter dengan validasi silang',
        isi: 'Coba beberapa nilai, dan pilih dari rata-rata lipatannya.'
      },
      {
        judul: 'Buka amplopnya sekali',
        isi: 'Laporkan angka itu, walaupun lebih rendah dari latihan.'
      },
      {
        judul: 'Jelaskan',
        isi: 'Acak satu kolom, lihat penurunannya. Kolom yang aneh di peringkat atas sering berarti kebocoran.'
      }
    ],
    cek: [
      'Tidak ada langkah yang memakai data uji untuk memutuskan sesuatu',
      'Ada pembanding sederhana di tabel hasil',
      'Simpangan antarlipatan ikut dilaporkan'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Cara membagi**

| Cara | Dipakai saat |
|---|---|
| Hold-out | data sangat banyak |
| K-fold (5 atau 10) | umum |
| Stratified | kelasnya timpang |
| Group | satu orang punya banyak baris |
| Time series split | data berurutan waktu |

**Kebocoran yang sering terjadi**

- Menskalakan atau memilih fitur **sebelum** membagi data
- Foto pasien yang sama ada di latih dan uji
- Kolom yang baru terisi **setelah** kejadiannya, misalnya "tanggal pelunasan" untuk menebak kredit macet
- Baris kembar
- Menggandakan data kelas kecil sebelum membagi

**Mencari hyperparameter**

- *Grid search*: semua gabungan
- *Random search*: acak, biasanya lebih hemat kalau hanya sedikit kenop yang penting
- *Bayesian optimization*: menebak berdasarkan percobaan sebelumnya

Kalau pemilihannya memakai validasi silang yang sama dengan pelaporannya, angkanya sedikit terlalu bagus. **Validasi silang bersarang** memisahkan keduanya.

**Menjelaskan model**

- **Permutation importance**: seluruh model, mudah
- **SHAP**: sumbangan tiap fitur untuk **satu** tebakan, berdasarkan nilai Shapley dari teori permainan
- **LIME**: meniru model rumit dengan model sederhana di sekitar satu titik

Penjelasan ini menunjukkan apa yang dipakai **model**, bukan apa yang menyebabkan kejadiannya.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `data = [2, 4, 6, 8, 100]                     # 100 adalah satu-satunya data uji
latih, uji = data[:4], data[4]
rata_bocor = sum(data) / len(data)
rata_benar = sum(latih) / len(latih)
print("rata-rata bocor", rata_bocor, "| benar", rata_benar)`,
      penjelasan: `Angka 100 ada di amplop tertutup, tetapi rata-rata yang bocor sudah "tahu" tentangnya.

Di sini akibatnya besar karena datanya sedikit. Pada data ribuan baris, kebocoran dari penskalaan sering kecil. Tetapi kebocoran dari **pemilihan fitur** tetap besar, seperti yang terlihat di contoh utama.

Di scikit-learn, bungkus dengan \`make_pipeline(...)\` lalu serahkan ke \`cross_val_score\`. Urutannya dijaga otomatis.`
    }
  ],
  kode: {
    python: String.raw`import random
random.seed(3)

def buat(n, fitur, sinyal=0):
    X, y = [], []
    for _ in range(n):
        k = random.randrange(2)
        X.append([random.gauss(k * 1.5 if j < sinyal else 0, 1) for j in range(fitur)])
        y.append(k)
    return X, y

def pusat(X, y, pakai):
    return {k: [sum(x[j] for x, t in zip(X, y) if t == k) / max(1, y.count(k)) for j in pakai] for k in (0, 1)}

def tebak(m, x, pakai):
    return min(m, key=lambda k: sum((x[j] - c) ** 2 for j, c in zip(pakai, m[k])))

def pilih(X, y, n):
    m = pusat(X, y, range(len(X[0])))
    return sorted(range(len(X[0])), key=lambda j: -abs(m[0][j] - m[1][j]))[:n]

def silang(X, y, n_fitur, bocor, k=5):
    semua = pilih(X, y, n_fitur) if bocor else None
    nilai = []
    for f in range(k):
        la = [i for i in range(len(X)) if i % k != f]
        te = [i for i in range(len(X)) if i % k == f]
        Xl, yl = [X[i] for i in la], [y[i] for i in la]
        pakai = semua or pilih(Xl, yl, n_fitur)
        m = pusat(Xl, yl, pakai)
        nilai.append(sum(tebak(m, X[i], pakai) == y[i] for i in te) / len(te))
    return sum(nilai) / k, min(nilai), max(nilai)

print("== Data MURNI ACAK: 60 baris, 1000 fitur, tidak ada pola sama sekali ==")
X, y = buat(60, 1000)
print("pilih fitur di luar lipatan (bocor): %.0f%%" % (silang(X, y, 10, True)[0] * 100))
print("pilih fitur di dalam lipatan       : %.0f%%" % (silang(X, y, 10, False)[0] * 100))
Xb, yb = [], []
for _ in range(600):
    a, b = buat(1, 1000); Xb += a; yb += b
p = pilih(X, y, 10); m = pusat(X, y, p)
print("data baru yang sesungguhnya        : %.0f%%" % (sum(tebak(m, a, p) == b for a, b in zip(Xb, yb)) / 6))

print("\n== Data dengan 2 fitur berguna dari 6 ==")
X, y = buat(300, 6, sinyal=2)
print("validasi silang: rata-rata %.2f, terendah %.2f, tertinggi %.2f" % silang(X, y, 6, False))
Xu, yu = buat(400, 6, sinyal=2)
semua = list(range(6)); m = pusat(X, y, semua)
dasar = sum(tebak(m, a, semua) == b for a, b in zip(Xu, yu)) / 400
print("amplop dibuka: %.2f" % dasar)
print("\n== Kolom diacak, akurasi turun berapa? ==")
for j in range(6):
    kolom = [a[j] for a in Xu]; random.shuffle(kolom)
    Xa = [a[:j] + [v] + a[j + 1:] for a, v in zip(Xu, kolom)]
    turun = dasar - sum(tebak(m, a, semua) == b for a, b in zip(Xa, yu)) / 400
    print("fitur", j, "%6.3f" % turun, "#" * round(max(0, turun) * 100))`
  },
  output: `== Data MURNI ACAK: 60 baris, 1000 fitur, tidak ada pola sama sekali ==
pilih fitur di luar lipatan (bocor): 85%
pilih fitur di dalam lipatan       : 60%
data baru yang sesungguhnya        : 51%

== Data dengan 2 fitur berguna dari 6 ==
validasi silang: rata-rata 0.84, terendah 0.78, tertinggi 0.87
amplop dibuka: 0.85

== Kolom diacak, akurasi turun berapa? ==
fitur 0  0.193 ###################
fitur 1  0.170 #################
fitur 2  0.005 #
fitur 3  0.013 #
fitur 4 -0.002 
fitur 5 -0.002`,
  proyek: [
    {
      nama: 'Akurasi yang harus dicurigai dulu (percobaan untuk catatan ini)',
      isi: `Aku membuat data yang benar-benar acak: labelnya hasil lempar koin, seribu kolomnya angka acak. Tidak ada yang bisa dipelajari. Dengan memilih fitur memakai seluruh data lalu melakukan validasi silang, akurasinya tetap terlihat sangat bagus.

Validasi silangnya sendiri tidak salah. Yang salah adalah satu langkah **sebelumnya**. Kalau suatu hari skripsiku mendapat angka yang mengagumkan, pertanyaan pertamaku adalah: "di baris mana data uji sempat terlihat?"`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menskalakan seluruh data, baru membaginya.',
      kenapa: 'Rata-rata dan rentangnya sudah dihitung bersama data uji.',
      benar: 'Hitung dari data latih, lalu terapkan ke data uji.'
    },
    {
      salah: 'Mencoba dua puluh model di data uji lalu melaporkan yang terbaik.',
      kenapa: 'Data uji berubah menjadi data latih. Yang menang bisa jadi hanya beruntung.',
      benar: 'Pilih dengan validasi silang. Data uji dipakai sekali.'
    },
    {
      salah: 'Membaca fitur penting sebagai penyebab.',
      kenapa: 'Model hanya melihat hubungan. Penjualan es krim bisa "penting" untuk menebak kasus tenggelam.',
      benar: 'Tulis "fitur ini dipakai model", bukan "fitur ini menyebabkan".'
    }
  ],
  analogi: `Bayangkan juru masak yang ingin membuka warung.

Ia mencicipi sendiri terus-menerus: itu **data latih**. Lima temannya bergantian menilai: **validasi silang**. Pelanggan pertama di hari pembukaan: **data uji**. Kalau pelanggan itu ternyata sudah membocorkan makanan kesukaannya seminggu sebelumnya, pujiannya tidak membuktikan apa-apa.`,
  latihan: [
    'Cari kebocorannya: "Kami mengisi nilai kosong dengan rata-rata kolom, lalu membagi data 80:20."',
    'Bagaimana membagi data rekaman suara dari 20 orang, masing-masing 50 rekaman?',
    'Ulangi contoh pertama dengan 50 fitur, bukan 1000. Apa yang berubah dan kenapa?',
    'Buat pembanding bodoh untuk data dengan 90% kelas "tidak".'
  ]
});

TOPICS.push({
  id: 'ml-penguatan',
  judul: 'Pembelajaran Penguatan: Bandit & Q-Learning',
  kategori: 'ml',
  tag: [
    'reinforcement learning',
    'Q-learning',
    'multi-armed bandit',
    'MDP',
    'epsilon-greedy',
    'Bellman',
    'eksplorasi'
  ],
  ringkas: 'Belajar dari hadiah dan hukuman, tanpa pernah diberi tahu jawaban yang benar.',
  fungsi: `**Cabang ketiga pembelajaran mesin, setelah yang punya label dan yang tidak.**

Terpakai di:

- **Permainan** — AlphaGo dan pemain Atari buatan DeepMind
- **Robot** — belajar berjalan dari ribuan kali jatuh
- **Iklan dan rekomendasi** — memilih mana yang ditampilkan berikutnya
- **Model bahasa** — tahap penyelarasan dengan penilaian manusia`,
  feynman: {
    inti: `Anak kucing tidak pernah membaca buku tentang pintu. Ia mencoba sana-sini. Yang menghasilkan makanan diulang, yang menghasilkan air dingin dihindari.

Sulitnya ada dua:

**Hadiahnya terlambat.** Kamu menang catur di langkah ke-40. Langkah mana yang berjasa?

**Coba baru atau ulang yang lama?** Warung langgananmu enak. Kalau tidak pernah mencoba yang lain, kamu tidak akan tahu ada yang lebih enak. Kalau selalu mencoba yang baru, kamu sering makan yang tidak enak.`,
    istilah: [
      {
        awam: 'anak kucing',
        teknis: 'agen'
      },
      {
        awam: 'rumah dan pintunya',
        teknis: 'lingkungan'
      },
      {
        awam: 'makanan atau air dingin',
        teknis: 'hadiah (reward)'
      },
      {
        awam: 'kebiasaan memilih',
        teknis: 'kebijakan (policy)'
      },
      {
        awam: 'mencoba warung baru',
        teknis: 'eksplorasi'
      },
      {
        awam: 'ke warung langganan',
        teknis: 'eksploitasi'
      }
    ],
    uji: [
      'Apa bedanya dengan pembelajaran terawasi?',
      'Apa akibatnya kalau epsilon selalu nol?',
      'Kenapa hadiah masa depan dikalikan angka di bawah satu?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung satu pembaruan Q dengan tangan, lalu melatih agen kecil menemukan jalan.',
    alat: [
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Tulis masalahnya sebagai MDP',
        isi: 'Keadaan apa saja, tindakan apa saja, hadiahnya berapa, kapan selesai.'
      },
      {
        judul: 'Mulai dari bandit',
        isi: 'Tiga mesin dengan peluang menang berbeda. Coba tanpa eksplorasi, lalu dengan 10%.'
      },
      {
        judul: 'Hitung satu pembaruan',
        isi: 'Q lama 0, hadiah −1, Q terbaik berikutnya 5, α 0,5, γ 0,9.'
      },
      {
        judul: 'Buat peta kecil',
        isi: 'Beri titik awal, tujuan, dan jurang.'
      },
      {
        judul: 'Latih dan gambar kebijakannya',
        isi: 'Cetak panah terbaik di setiap petak.'
      },
      {
        judul: 'Ubah hadiahnya',
        isi: 'Hilangkan hukuman per langkah. Apakah agennya masih mencari jalan pendek?'
      }
    ],
    cek: [
      'Pembaruan tanganmu menghasilkan 1,75',
      'Panah di peta membawa ke tujuan',
      'Kamu bisa menyebut satu perilaku aneh akibat hadiah yang salah rancang'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Proses keputusan Markov (MDP)**: keadaan S, tindakan A, peluang pindah P, hadiah R, dan potongan γ. Sifat Markov: yang akan datang hanya bergantung pada keadaan **sekarang**.

**Pembaruan Q-learning**

\`Q(s,a) ← Q(s,a) + α · [ r + γ · maks Q(s′,·) − Q(s,a) ]\`

- \`r + γ · maks Q\` adalah perkiraan baru
- Selisihnya disebut **galat TD**
- α menentukan seberapa cepat percaya pada pengalaman terbaru

Hadiah di tujuan **merambat mundur** satu petak setiap kali dilewati. Itulah jawaban atas "langkah mana yang berjasa".

| Metode | Ciri |
|---|---|
| Q-learning | belajar dari tindakan terbaik, walau yang dilakukan berbeda (*off-policy*) |
| SARSA | belajar dari tindakan yang benar-benar dilakukan (*on-policy*), lebih hati-hati |
| DQN | tabel Q diganti jaringan saraf |
| Policy gradient, PPO | langsung menyetel kebijakannya |

**Bandit** adalah versi paling sederhana: satu keadaan saja. Caranya: ε-greedy, UCB, atau Thompson sampling.

**Bahaya merancang hadiah.** Agen mengejar **angkanya**, bukan maksudmu. Penyapu debu yang diberi hadiah per debu yang tersedot bisa belajar menumpahkan debu lalu menyedotnya lagi.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `alfa, gama = 0.5, 0.9
q, hadiah, q_berikut = 0, -1, 5
target = hadiah + gama * q_berikut
print("target", target, "| galat TD", target - q, "| Q baru", q + alfa * (target - q))`,
      penjelasan: `Q yang baru berhenti di **tengah jalan** antara tebakan lama dan targetnya, karena α = 0,5.

Kalau α = 1, agen langsung percaya pada pengalaman terakhir. Itu boleh di dunia yang pasti, tetapi di dunia yang acak tebakannya akan melompat-lompat.

Targetnya sendiri memakai tebakan lain (\`q_berikut\`). Belajar dari tebakan ini disebut *bootstrapping*.`
    }
  ],
  kode: {
    python: String.raw`import random
random.seed(7)

# ---------- 1. Bandit ----------
PELUANG = [0.30, 0.50, 0.65]
def bandit(eps, langkah=1000):
    n, nilai, menang = [0] * 3, [0.0] * 3, 0
    for _ in range(langkah):
        a = random.randrange(3) if random.random() < eps else max(range(3), key=lambda i: nilai[i])
        r = random.random() < PELUANG[a]
        n[a] += 1; nilai[a] += (r - nilai[a]) / n[a]; menang += r
    return menang
print("== Tiga mesin, 1000 tarikan, rata-rata 200 ulangan ==")
for e in (0, 0.1, 1):
    print("eksplorasi %3d%% -> menang %.0f" % (e * 100, sum(bandit(e) for _ in range(200)) / 200))
print("kalau sudah tahu yang terbaik -> 650")

# ---------- 2. Q-learning di tepi jurang ----------
PETA = ["........",
        "........",
        "........",
        "AJJJJJJT"]
ARAH = {"^": (-1, 0), "v": (1, 0), "<": (0, -1), ">": (0, 1)}
def langkah(s, a):
    b = min(3, max(0, s[0] + ARAH[a][0])); k = min(7, max(0, s[1] + ARAH[a][1]))
    if PETA[b][k] == "J":
        return (3, 0), -100, False                        # jatuh, ulang dari awal
    return (b, k), -1, PETA[b][k] == "T"

def latih(sarsa, episode=3000, eps=0.1, alfa=0.2, gama=1.0):
    Q = {((b, k), a): 0.0 for b in range(4) for k in range(8) for a in ARAH}
    terbaik = lambda s: max(ARAH, key=lambda a: Q[s, a])
    pilih = lambda s: random.choice(list(ARAH)) if random.random() < eps else terbaik(s)
    skor = []
    for _ in range(episode):
        s, a, total, tamat = (3, 0), None, 0, False
        a = pilih(s)
        while not tamat:
            s2, r, tamat = langkah(s, a)
            a2 = pilih(s2)
            depan = 0 if tamat else Q[s2, a2] if sarsa else Q[s2, terbaik(s2)]
            Q[s, a] += alfa * (r + gama * depan - Q[s, a])
            s, a, total = s2, a2, total + r
        skor.append(total)
    jalur, s = {}, (3, 0)
    while s not in jalur and PETA[s[0]][s[1]] != "T":
        jalur[s] = terbaik(s); s = langkah(s, jalur[s])[0]
    return jalur, skor
for nama, m in (("Q-learning", False), ("SARSA", True)):
    jalur, skor = latih(m)
    print("\n== %s: %d langkah, skor selama latihan %.0f ==" % (nama, len(jalur), sum(skor[-1000:]) / 1000))
    for b in range(4):
        print("".join(jalur.get((b, k), PETA[b][k]) for k in range(8)))`
  },
  output: `== Tiga mesin, 1000 tarikan, rata-rata 200 ulangan ==
eksplorasi   0% -> menang 301
eksplorasi  10% -> menang 613
eksplorasi 100% -> menang 484
kalau sudah tahu yang terbaik -> 650

== Q-learning: 9 langkah, skor selama latihan -31 ==
........
........
>>>>>>>v
^JJJJJJT

== SARSA: 13 langkah, skor selama latihan -17 ==
..>>>>>v
>>^....v
^......v
^JJJJJJT`,
  proyek: [
    {
      nama: 'Ular yang belajar sendiri (gagasan dari game ular, PBO)',
      isi: `Game ularku cocok sekali menjadi MDP. Keadaannya: arah apel dan apakah ada tembok atau badan di kiri, depan, dan kanan. Tindakannya: belok kiri, lurus, belok kanan. Hadiahnya: +10 makan apel, −10 mati.

Kalau hanya itu hadiahnya, ular bisa belajar **berputar-putar selamanya**, karena berputar tidak pernah dihukum. Hukuman kecil per langkah, seperti di contoh, mencegahnya. Ini gagasan percobaan, belum kukerjakan.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Tidak pernah mengeksplorasi.',
      kenapa: 'Mesin pertama yang kebetulan menang akan dipilih selamanya.',
      benar: 'Sisakan beberapa persen untuk mencoba, dan kurangi pelan-pelan.'
    },
    {
      salah: 'Memberi hadiah untuk hal yang mudah diukur, bukan yang diinginkan.',
      kenapa: 'Agen akan menemukan jalan pintas yang tidak kamu bayangkan.',
      benar: 'Hadiahi hasil akhirnya, lalu tonton perilakunya, bukan hanya skornya.'
    },
    {
      salah: 'Memakai pembelajaran penguatan untuk masalah yang sudah punya label.',
      kenapa: 'Butuh percobaan jauh lebih banyak untuk hasil yang sama.',
      benar: 'Pakai pembelajaran terawasi. Penguatan dipakai saat tindakan sekarang memengaruhi keadaan nanti.'
    }
  ],
  analogi: `Belajar naik sepeda. Tidak ada yang memberi tahu "miringkan badan 3,2 derajat". Yang kamu dapat hanya jatuh atau tidak jatuh. Setelah puluhan kali, badanmu tahu.

Di tepi parit, ada dua gaya. Yang satu mengambil jalan terpendek persis di bibir parit, karena ia menghitung seolah-olah tidak akan pernah oleng (**Q-learning**). Yang lain mengambil jalan agak jauh, karena ia tahu dirinya kadang oleng (**SARSA**).`,
  latihan: [
    'Hitung pembaruan Q dengan α = 0,1, γ = 0,9, Q lama 2, hadiah 10, dan Q berikutnya 0.',
    'Ubah ε menjadi 0 setelah latihan. Mana yang lebih baik sekarang, dan kenapa?',
    'Rancang keadaan, tindakan, dan hadiah untuk lampu lalu lintas.',
    'Kenapa tabel Q tidak bisa dipakai untuk catur?'
  ]
});
