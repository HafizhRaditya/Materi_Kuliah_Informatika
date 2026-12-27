/* ============================================================
   pengenalan-pola.js — materi Pengenalan Pola
   (IF21A04, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - Duda, Hart & Stork, Pattern Classification
     - Bishop, Pattern Recognition and Machine Learning
     - Theodoridis & Koutroumbas, Pattern Recognition
     - Rabiner (1989), tutorial Hidden Markov Model
     - Dalal & Triggs (2005), Histograms of Oriented Gradients

   k-NN, SVM, k-means, PCA, dan validasi silang sudah dibahas di
   Machine Learning; tepi dan ambang gambar di Pengolahan Citra
   Digital; aturan Bayes untuk diagnosis di Sistem Pakar. Di
   sini semuanya tidak diulang.

   Semua contoh ditulis dengan Python murni tanpa pustaka, dan
   isi `output` disalin dari hasil eksekusinya. Percobaan di
   "Dari Proyekku" dijalankan ulang untuk catatan ini memakai
   data praktikum; percobaan itu bukan bagian dari tugas
   aslinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Eigenface, Verifikasi & Menggabungkan Pengklasifikasi
   ============================================================ */

TOPICS.push({
  id: 'pola-keputusan',
  judul: 'Teori Keputusan Bayes & Ambang',
  kategori: 'pola',
  tag: ['keputusan bayes', 'galat bayes', 'ambang', 'FAR FRR', 'EER', 'opsi menolak', 'biaya salah'],
  ringkas: 'Memilih kelas dengan risiko terkecil, bukan sekadar yang paling mirip; termasuk kapan mesin sebaiknya menjawab "tidak yakin".',

  fungsi: `**Menentukan ambang keputusan yang memperhitungkan seberapa sering dan seberapa mahal setiap kesalahan.**

Terpakai di:

- **Sidik jari dan wajah** — ambang kemiripan
- **Pemeriksaan kualitas pabrik** — meloloskan yang rusak atau membuang yang baik
- **Penyaring spam** — surat penting yang ikut terbuang
- **Skrining medis** — kapan harus dirujuk ke dokter`,

  feynman: {
    inti: `Satpam mendengar suara di gudang tengah malam. Bunyinya persis seperti pencuri, tetapi juga persis seperti kucing. Mana yang ia pilih?

Tergantung dua hal di luar bunyinya. **Seberapa sering** pencuri datang dibanding kucing? Dan **apa ruginya** kalau salah? Memeriksa kucing hanya membuang lima menit. Mengabaikan pencuri membuat gudang kosong.

Jadi dua satpam yang pendengarannya sama bagusnya boleh mengambil keputusan berbeda, dan keduanya benar. Bukti hanya sepertiga dari keputusan; dua pertiganya kebiasaan dan akibat.`,
    istilah: [
      { awam: 'seberapa sering kelas itu muncul sebelum melihat bukti', teknis: 'peluang awal (prior)' },
      { awam: 'seberapa cocok bukti dengan kelas itu', teknis: 'likelihood' },
      { awam: 'rata-rata kerugian dari sebuah aturan', teknis: 'risiko' },
      { awam: 'kesalahan yang tidak bisa dihindari siapa pun', teknis: 'galat Bayes' },
      { awam: '"tidak yakin, periksa manual"', teknis: 'opsi menolak (reject option)' }
    ],
    uji: [
      'Kenapa ambangnya bergeser kalau barang rusak makin jarang, padahal alat ukurnya sama?',
      'Bisakah model yang lebih canggih menembus galat Bayes?',
      'Kenapa sistem yang salah cocok 6% tidak layak untuk mencari satu wajah di antara 1.000 orang?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menentukan ambang dari peluang awal dan biaya, serta membaca pasangan FAR dan FRR.',
    alat: ['Skor dari pengklasifikasi', 'Taksiran biaya setiap kesalahan', 'Python'],
    langkah: [
      { judul: 'Tulis tabel biayanya',
        isi: `Berapa ruginya setiap jenis kesalahan? Perbandingannya sudah cukup.` },
      { judul: 'Tentukan peluang awal di lapangan',
        isi: `Bukan perbandingan di data latih, yang sering dibuat seimbang.` },
      { judul: 'Hitung risiko setiap jawaban',
        isi: `Pilih yang terkecil, bukan peluang yang terbesar.` },
      { judul: 'Geser ambangnya dan gambar akibatnya',
        isi: `Untuk setiap ambang, catat kedua jenis kesalahan.` },
      { judul: 'Sediakan jalan ketiga',
        isi: `Kalau peluangnya mendekati seimbang, serahkan ke manusia.` }
    ],
    cek: [
      'Biaya kedua jenis kesalahan dibicarakan dengan pemakainya',
      'Peluang awalnya sesuai lapangan',
      'Kedua jenis kesalahan dilaporkan, bukan hanya akurasi',
      'Ambang ditentukan dari data yang bukan data uji'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — satu alat ukur, empat ambang berbeda',

  konsep: `
**Aturan Bayes**

Peluang akhir kelas k sebanding dengan likelihood × peluang awal. Kalau semua kesalahan sama mahalnya, pilih kelas dengan peluang akhir terbesar. Tidak ada aturan lain yang galatnya lebih kecil.

**Kalau biayanya berbeda**

Pilih jawaban dengan risiko terkecil: jumlah dari biaya × peluang akhir. Untuk dua kelas, ini sama dengan membandingkan **rasio likelihood** dengan sebuah ambang:

jawab kelas 1 kalau p(x dari kelas 1) / p(x dari kelas 2) lebih besar dari (biaya menjawab 1 padahal 2 × peluang awal 2) / (biaya menjawab 2 padahal 1 × peluang awal 1)

Jadi peluang awal dan biaya hanya **menggeser** ambangnya. Bentuk pengukurannya tidak berubah.

**Galat Bayes**

Kalau sebaran dua kelas bertumpuk, ada bagian yang tidak bisa dibedakan siapa pun. Batas ini milik **fiturnya**, bukan modelnya. Satu-satunya cara menurunkannya adalah mengukur hal lain.

**Verifikasi dan identifikasi**

- **FAR** — orang asing yang diterima
- **FRR** — pemilik yang ditolak
- **EER** — titik ketika keduanya sama besar; berguna untuk membandingkan alat, bukan untuk menetapkan ambang

Mencocokkan **satu lawan satu** (membuka ponsel) jauh lebih mudah daripada **satu lawan banyak** (mencari di basis data). Peluang ada yang keliru cocok menjadi 1 - (1 - FAR)^N.

**Opsi menolak**

Jawab hanya kalau peluang akhirnya cukup tinggi. Kesalahannya turun, tetapi ada pekerjaan yang diteruskan ke manusia. Keduanya harus dilaporkan bersama.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def rugi(t):
    lolos = 1 - kumul(t, RUSAK)            # rusak tetapi lolos
    buang = kumul(t, BAIK)                 # baik tetapi dibuang
    return p_rusak * lolos * c_lolos + (1 - p_rusak) * buang * c_buang`,
      penjelasan: `
**Bagian 1**: alat ukurnya sama, ambangnya berpindah dari 6,86 sampai 9,17 mm. Kalau hanya 1% biji yang rusak dan kedua kesalahan sama mahalnya, aturan terbaik **meloloskan 70%** biji rusak, karena membuang yang baik lebih sering merugikan. Begitu meloloskan dianggap 20 kali lebih mahal, yang lolos tinggal 8,3%.

**Bagian 2**: galat terbaik yang mungkin 12,71%, dan simulasi 200.000 biji memberi 12,90%. Selisih kecil itu karena acaknya simulasi.

**Bagian 3**: dengan syarat keyakinan 90%, mesin menjawab 58,6% kasus dan salah 3,15%. Sisanya diperiksa manual.

**Bagian 4**: menaikkan ambang wajah menukar satu kesalahan dengan yang lain. Di ambang 0,55 hanya 6,3% orang asing yang lolos, tetapi untuk 1.000 orang hampir pasti ada yang keliru cocok.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Teori keputusan Bayes: ambang terbaik, biaya
# salah, menolak menjawab, serta FAR dan FRR.
# ============================================
import math
import random

# dua kelas: ukuran biji, mm (angka contoh)
BAIK, RUSAK = (10.0, 1.0), (7.5, 1.2)          # rata-rata, simpangan
padat = lambda x, k: math.exp(-(x - k[0]) ** 2 / (2 * k[1] ** 2)) / (
    k[1] * math.sqrt(2 * math.pi))
kumul = lambda x, k: 0.5 * (1 + math.erf((x - k[0]) / (k[1] * 2 ** .5)))


def ambang(p_rusak, c_lolos=1, c_buang=1):
    """Titik terbaik: di bawahnya dinyatakan rusak."""
    calon = [i / 1000 for i in range(4000, 13000)]

    def rugi(t):
        lolos = 1 - kumul(t, RUSAK)            # rusak tetapi lolos
        buang = kumul(t, BAIK)                 # baik tetapi dibuang
        return p_rusak * lolos * c_lolos + (1 - p_rusak) * buang * c_buang
    t = min(calon, key=rugi)
    return t, rugi(t), 1 - kumul(t, RUSAK), kumul(t, BAIK)


print("1) Ambang bergeser mengikuti peluang awal dan biaya")
print("   rusak   biaya lolos:buang  ambang   lolos   terbuang")
for p, a, b in ((.5, 1, 1), (.1, 1, 1), (.01, 1, 1), (.1, 20, 1)):
    t, r, m, n = ambang(p, a, b)
    print(f"   {p:5.0%}   {a:7}:{b:<9} {t:7.2f} {m:8.1%} {n:9.1%}")

t, bayes, _, _ = ambang(.5)
print(f"\n2) Galat Bayes (batas bawah) 50:50 : {bayes:.2%}")
r = random.Random(1)
d = [(r.gauss(*k), k is RUSAK) for _ in range(100000)
     for k in (BAIK, RUSAK)]
print(f"   simulasi 200.000 biji         :"
      f" {sum((x < t) != y for x, y in d) / len(d):.2%}")

print("\n3) Boleh berkata 'periksa manual'")
for batas in (.5, .7, .9, .99):
    jawab = salah = 0
    for x, y in d:
        a, b = padat(x, BAIK), padat(x, RUSAK)
        p = max(a, b) / (a + b)
        if p >= batas:
            jawab += 1
            salah += (b > a) != y
    print(f"   yakin >= {batas:4.0%}: menjawab {jawab / len(d):6.1%},"
          f" salah {salah / jawab:.2%}")

print("\n4) Pengenal wajah: ambang skor kemiripan")
sah = [r.gauss(.72, .10) for _ in range(5000)]
asing = [r.gauss(.40, .10) for _ in range(5000)]
print("   ambang   orang asing masuk   pemilik ditolak")
for t in (.45, .55, .65, .75):
    print(f"   {t:.2f} {sum(x >= t for x in asing) / 5000:17.2%}"
          f" {sum(x < t for x in sah) / 5000:17.2%}")
eer = min((abs(sum(x >= t for x in asing) - sum(x < t for x in sah)),
           t) for t in (i / 200 for i in range(200)))[1]
print(f"   titik sama besar (EER) di ambang {eer:.3f}:"
      f" {sum(x < eer for x in sah) / 5000:.2%}")
masuk = sum(x >= .55 for x in asing) / 5000
print(f"   1 lawan 1.000 orang di ambang 0,55: peluang ada yang"
      f" keliru cocok {1 - (1 - masuk) ** 1000:.1%}")`
  },

  output: `1) Ambang bergeser mengikuti peluang awal dan biaya
   rusak   biaya lolos:buang  ambang   lolos   terbuang
     50%         1:1            8.78    14.4%     11.1%
     10%         1:1            7.80    40.0%      1.4%
      1%         1:1            6.86    70.2%      0.1%
     10%        20:1            9.17     8.3%     20.2%

2) Galat Bayes (batas bawah) 50:50 : 12.71%
   simulasi 200.000 biji         : 12.90%

3) Boleh berkata 'periksa manual'
   yakin >=  50%: menjawab 100.0%, salah 12.90%
   yakin >=  70%: menjawab  84.6%, salah 7.92%
   yakin >=  90%: menjawab  58.6%, salah 3.15%
   yakin >=  99%: menjawab  18.3%, salah 0.36%

4) Pengenal wajah: ambang skor kemiripan
   ambang   orang asing masuk   pemilik ditolak
   0.45            31.30%             0.44%
   0.55             6.30%             4.08%
   0.65             0.46%            24.50%
   0.75             0.02%            61.60%
   titik sama besar (EER) di ambang 0.560: 5.16%
   1 lawan 1.000 orang di ambang 0,55: peluang ada yang keliru cocok 100.0%`,

  proyek: [
    {
      nama: 'Bunga iris: boleh berkata "tidak yakin" (praktikum Kecerdasan Buatan)',
      isi: `Data iris dari praktikumku berisi 150 bunga dari tiga jenis. Untuk catatan ini kupakai pengklasifikasi Gauss (LDA, dibahas di topik berikutnya), menguji setiap bunga dengan model yang dilatih dari 149 lainnya. Hasilnya 147 benar.

Lalu kutambahkan opsi menolak:

| Syarat keyakinan | Dijawab | Salah |
|---|---|---|
| tanpa syarat | 150 | 3 |
| 70% | 149 | 3 |
| 90% | 139 | 1 |
| 95% | 136 | 0 |

Ketiga bunga yang salah keyakinannya 0,79, 0,82, dan **0,90**. Jadi mesinnya cukup yakin saat keliru, dan syarat 70% tidak menolong sama sekali. Baru di 95% semua kesalahan tersaring, dengan harga 14 bunga harus dilihat manusia, dan 11 di antaranya sebenarnya sudah benar.

Apakah itu sepadan? Untuk bunga, mungkin tidak. Kalau "bunga"-nya hasil pemeriksaan pasien, 14 dari 150 terasa sangat murah. Angkanya sama; yang menentukan adalah tabel biayanya. Satu catatan: hanya ada tiga kesalahan, jadi angka 95% ini jangan dianggap berlaku untuk data lain.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Selalu memakai ambang 0,5.',
      kenapa: 'Itu hanya tepat kalau kedua kesalahan sama mahalnya.',
      benar: 'Hitung ambang dari biayanya.'
    },
    {
      salah: 'Melatih dengan data seimbang lalu memakai peluangnya begitu saja.',
      kenapa: 'Peluang awalnya tidak sesuai lapangan.',
      benar: 'Sesuaikan peluang awal sebelum memutuskan.'
    },
    {
      salah: 'Mengejar akurasi melewati galat Bayes.',
      kenapa: 'Fiturnya memang tidak memuat pembedanya.',
      benar: 'Cari pengukuran baru.'
    },
    {
      salah: 'Memakai FAR satu lawan satu untuk pencarian massal.',
      kenapa: 'Peluang salah cocok menumpuk bersama jumlah orangnya.',
      benar: 'Hitung untuk N yang sesungguhnya.'
    }
  ],

  analogi: `Bayangkan **wasit** yang ragu apakah bola sudah melewati garis.

Matanya melihat hal yang sama di pertandingan persahabatan maupun final. Tetapi di final, ia meminta tayangan ulang, karena salah di sana mahal. Tayangan ulang adalah opsi menolak: bukan tanda wasitnya lemah, melainkan tanda ia tahu **kapan matanya tidak cukup**. Kalau setiap bola diulang, pertandingan tidak pernah selesai.`,

  latihan: [
    'Hitung ambang untuk peluang rusak 1% dengan biaya lolos 100 kali biaya buang.',
    'Untuk FAR 0,1%, berapa orang di basis data sampai peluang salah cocoknya melewati 50%?',
    'Tulis tabel biaya untuk penyaring spam di surelmu sendiri.',
    'Kenapa EER bukan ambang yang tepat untuk pintu ruang penyimpanan uang?'
  ]
});

TOPICS.push({
  id: 'pola-gaussian',
  judul: 'Pengklasifikasi Gauss: LDA & QDA',
  kategori: 'pola',
  tag: ['LDA', 'QDA', 'distribusi gauss', 'mahalanobis', 'kovarians', 'maximum likelihood', 'naive bayes gauss'],
  ringkas: 'Menganggap setiap kelas berbentuk awan elips, menaksir bentuknya dari contoh, lalu memilih awan yang paling cocok; dan kenapa model yang lebih lengkap bisa kalah.',

  fungsi: `**Membuat pengklasifikasi yang cepat, bisa dijelaskan, dan bekerja dengan contoh sedikit.**

Terpakai di:

- **Garis awal pembanding** — sebelum mencoba model yang rumit
- **Pengenalan wajah klasik** — Fisherfaces memakai LDA
- **Deteksi keanehan** — titik yang jaraknya terlalu jauh dari awannya
- **Data medis dan sensor** — contoh sedikit, fitur berkaitan`,

  feynman: {
    inti: `Kamu mengenal dua teman dari jauh lewat tinggi dan berat badan. Setiap orang tidak selalu tepat sama, jadi yang kamu ingat adalah **awan**: pusatnya di mana, melebar ke arah mana.

Awannya miring, karena orang tinggi cenderung lebih berat. Orang yang tinggi **dan** berat masih wajar. Orang tinggi yang sangat ringan aneh, walaupun jaraknya dari pusat sama jauhnya di penggaris.

Jadi "jauh" harus diukur menurut bentuk awannya. Mengingat bentuk butuh contoh. Kalau contohmu hanya tiga orang, lebih aman menganggap semua awan **bentuknya sama**.`,
    istilah: [
      { awam: 'pusat dan bentuk awan', teknis: 'rata-rata dan kovarians' },
      { awam: 'jarak yang memperhitungkan bentuk awan', teknis: 'jarak Mahalanobis' },
      { awam: 'memilih angka yang membuat data paling mungkin terjadi', teknis: 'kemungkinan maksimum (maximum likelihood)' },
      { awam: 'semua kelas dianggap berbentuk sama', teknis: 'LDA' },
      { awam: 'setiap kelas boleh punya bentuk sendiri', teknis: 'QDA' }
    ],
    uji: [
      'Kenapa titik yang lebih dekat menurut penggaris bisa lebih jauh menurut Mahalanobis?',
      'Kenapa QDA kalah dari LDA dengan contoh sedikit, padahal ia lebih umum?',
      'Apa yang diabaikan naive Bayes?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menaksir parameter Gauss, memilih antara LDA dan QDA, dan menjelaskan pertukarannya.',
    alat: ['Data berlabel', 'Python', 'Diagram sebar'],
    langkah: [
      { judul: 'Gambar datanya',
        isi: `Apakah awannya kira-kira elips? Kalau bentuknya bulan sabit, cari cara lain.` },
      { judul: 'Hitung rata-rata dan kovarians tiap kelas',
        isi: `Cukup satu kali melewati data.` },
      { judul: 'Hitung jumlah parameternya',
        isi: `Untuk d fitur, satu kovarians punya d(d+1)/2 angka.` },
      { judul: 'Bandingkan LDA dan QDA pada data yang ditahan',
        isi: `Jangan pada data latih; di sana QDA hampir selalu terlihat lebih baik.` },
      { judul: 'Kalau contohnya sedikit, sederhanakan',
        isi: `LDA, kovarians diagonal, atau campuran keduanya.` }
    ],
    cek: [
      'Banyak contoh per kelas lebih besar dari banyak fitur',
      'Kovarians bisa dibalik',
      'Dibandingkan dengan pembanding sederhana',
      'Bentuk awannya sudah dilihat'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — empat tingkat kepercayaan pada bentuk awan',

  konsep: `
**Fungsi pembedanya**

Untuk kelas dengan rata-rata m dan kovarians C, pilih yang nilainya terkecil:

(x - m)ᵀ C⁻¹ (x - m) + ln |C| - 2 ln P(kelas)

Suku pertama adalah kuadrat jarak Mahalanobis.

**Empat anggapan, dari yang paling sederhana**

| Nama | Anggapan | Batas antarkelas |
|---|---|---|
| titik tengah terdekat | awan bulat, sama besar | garis lurus |
| naive Bayes | fitur tidak berkaitan | lengkung |
| LDA | bentuk sama untuk semua kelas | garis lurus |
| QDA | bentuk bebas | lengkung |

Batas LDA lurus karena suku kuadratnya sama di semua kelas dan saling menghapus.

**Menaksir parameter**

Kemungkinan maksimum memberi rata-rata contoh, dan ragam yang dibagi **n**. Ragam itu terlalu kecil, karena diukur dari rata-rata contoh yang ikut menyesuaikan diri. Dibagi n - 1, biasnya hilang.

**Pertukaran bias dan ragam**

QDA bisa meniru bentuk apa pun yang bisa ditiru LDA, jadi biasnya lebih kecil. Tetapi parameternya lebih banyak, sehingga taksirannya lebih goyah kalau contohnya sedikit. Yang menang bergantung pada jumlah contoh.

**Jalan tengah**

Campur kovarians kelas dengan kovarians gabungan (atau dengan matriks identitas). Ini disebut penyusutan, dan sering lebih baik daripada kedua ujungnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def tebak(P, x):
    h = []
    for m, C in P:
        d, det = jarak(x, m, C)
        h.append(d + math.log(det))
    return h.index(min(h))`,
      penjelasan: `
**Bagian 1**: titik (3, -3) lebih dekat menurut penggaris (4,24 dibanding 5,66), tetapi jarak Mahalanobisnya 3,16 dibanding 1,41. Ia menentang arah awannya.

**Bagian 2**: dengan 3 contoh, ragam yang dibagi n rata-rata hanya 65,7, padahal yang benar 100. Dibagi n - 1 menjadi 98,6. Untuk 100 contoh, bedanya tidak penting lagi.

**Bagian 3**: kedua awan memang berbentuk sama. LDA menang untuk contoh sedikit, dan QDA menyusul ketika contohnya 500. Naive Bayes tertinggal karena kedua fiturnya sangat berkaitan.

**Bagian 4**: bentuknya berbeda, anggapan LDA keliru. Dengan 500 contoh QDA unggul 87,7% dibanding 82,2%. Tetapi dengan 4 contoh, yang terbaik justru **titik tengah terdekat**, cara yang paling sederhana. Anggapan yang salah kadang lebih berguna daripada taksiran yang goyah.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Pengklasifikasi Gauss: menaksir parameter,
# jarak Mahalanobis, LDA lawan QDA.
# ============================================
import math
import random


def taksir(X):
    """Rata-rata dan kovarians 2 x 2 (kemungkinan maksimum)."""
    n = len(X)
    m = [sum(x[i] for x in X) / n for i in (0, 1)]
    return m, [[sum((x[i] - m[i]) * (x[j] - m[j]) for x in X) / n
                for j in (0, 1)] for i in (0, 1)]


def jarak(x, m, C):
    """Kuadrat jarak Mahalanobis, dan determinan kovariansnya."""
    a, b, c = C[0][0], C[0][1], C[1][1]
    det = max(a * c - b * b, 1e-9)
    u, v = x[0] - m[0], x[1] - m[1]
    return (c * u * u - 2 * b * u * v + a * v * v) / det, det


print("1) Jarak yang mengikuti bentuk sebaran")
m, C = [0, 0], [[9, 7.2], [7.2, 9]]
for x in ((4, 4), (3, -3)):
    print(f"  titik {x}: Euclid {math.hypot(*x):.2f},"
          f" Mahalanobis {math.sqrt(jarak(x, m, C)[0]):.2f}")

print("\n2) Menaksir simpangan baku 10 dari contoh kecil")
r = random.Random(1)
for n in (3, 10, 100):
    h = []
    for _ in range(4000):
        x = [r.gauss(0, 10) for _ in range(n)]
        a = sum(x) / n
        h.append(sum((v - a) ** 2 for v in x))
    print(f"  n = {n:3}: ragam dibagi n {sum(h) / 4000 / n:6.1f},"
          f" dibagi n-1 {sum(h) / 4000 / (n - 1):6.1f} (benar 100)")


def titik(k, n, beda):
    """Dua kelas; kalau beda, bentuk kelas 1 berlainan."""
    h = []
    for _ in range(n):
        a, b = r.gauss(0, 1), r.gauss(0, 1)
        if k == 0:
            h.append((2 * a, 1.6 * a + 1.2 * b))
        elif beda:
            h.append((1.5 + a, 1.5 - .8 * a + .6 * b))
        else:
            h.append((2 + 2 * a, -1 + 1.6 * a + 1.2 * b))
    return h


def latih(A, B, cara):
    P = [taksir(A), taksir(B)]
    if cara == "titik tengah":
        return [(m, [[1, 0], [0, 1]]) for m, _ in P]
    if cara == "naive":
        return [(m, [[C[0][0], 0], [0, C[1][1]]]) for m, C in P]
    if cara == "LDA":
        S = [[(P[0][1][i][j] + P[1][1][i][j]) / 2 for j in (0, 1)]
             for i in (0, 1)]
        return [(m, S) for m, _ in P]
    return P


def tebak(P, x):
    h = []
    for m, C in P:
        d, det = jarak(x, m, C)
        h.append(d + math.log(det))
    return h.index(min(h))


CARA = ("titik tengah", "naive", "LDA", "QDA")
for beda in (False, True):
    print(f"\n{4 if beda else 3}) Bentuk kedua kelas"
          f" {'BERBEDA' if beda else 'sama'}: benar pada data baru")
    uji = [(x, k) for k in (0, 1) for x in titik(k, 1000, beda)]
    print("   latih/kelas " + "".join(f"{c:>14}" for c in CARA))
    for n in (4, 20, 500):
        h = dict.fromkeys(CARA, 0)
        for _ in range(20):
            A, B = titik(0, n, beda), titik(1, n, beda)
            for c in CARA:
                P = latih(A, B, c)
                h[c] += sum(tebak(P, x) == k for x, k in uji)
        print(f"   {n:11} " + "".join(f"{h[c] / 40000:14.1%}"
                                     for c in CARA))`
  },

  output: `1) Jarak yang mengikuti bentuk sebaran
  titik (4, 4): Euclid 5.66, Mahalanobis 1.41
  titik (3, -3): Euclid 4.24, Mahalanobis 3.16

2) Menaksir simpangan baku 10 dari contoh kecil
  n =   3: ragam dibagi n   65.7, dibagi n-1   98.6 (benar 100)
  n =  10: ragam dibagi n   90.3, dibagi n-1  100.4 (benar 100)
  n = 100: ragam dibagi n   99.0, dibagi n-1  100.0 (benar 100)

3) Bentuk kedua kelas sama: benar pada data baru
   latih/kelas   titik tengah         naive           LDA           QDA
             4          69.9%         66.6%         85.6%         80.2%
            20          81.1%         78.5%         87.9%         87.7%
           500          83.8%         83.6%         88.5%         88.5%

4) Bentuk kedua kelas BERBEDA: benar pada data baru
   latih/kelas   titik tengah         naive           LDA           QDA
             4          75.1%         71.9%         67.6%         72.8%
            20          80.6%         75.1%         78.2%         86.9%
           500          82.3%         75.6%         82.2%         87.7%`,

  proyek: [
    {
      nama: 'Iris dengan lima contoh per jenis (praktikum Kecerdasan Buatan)',
      isi: `Praktikumku memakai data iris untuk jaringan saraf. Untuk catatan ini kucoba empat pengklasifikasi Gauss pada data yang sama. Pertama, dilatih dengan 149 bunga dan diuji pada satu yang ditahan, bergantian:

| Cara | Benar dari 150 |
|---|---|
| titik tengah terdekat | 138 |
| naive Bayes | 143 |
| QDA | 146 |
| LDA | **147** |

Bedanya tipis, jadi kubuat lebih sulit: contohnya dikurangi, diulang 200 kali dengan pilihan acak.

| Contoh per jenis | Titik tengah | Naive | LDA | QDA |
|---|---|---|---|---|
| 5 | 91,6% | 91,6% | **94,7%** | 75,9% |
| 10 | 91,7% | 94,4% | **96,5%** | 93,9% |
| 30 | 91,8% | 95,4% | **97,6%** | 97,5% |

Dengan 5 contoh, QDA jatuh ke 75,9%. Alasannya bisa dihitung: iris punya 4 fitur, jadi satu kovarians memuat 10 angka, dan QDA harus menaksirnya dari 5 bunga. LDA menggabungkan ketiga jenis, jadi punya 15 bunga untuk 10 angka yang sama.

Ketiga jenis iris sebenarnya **tidak** berbentuk sama; anggapan LDA keliru. Ia tetap menang di sini karena kekeliruannya kecil dan taksirannya kokoh.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai QDA dengan contoh lebih sedikit dari fiturnya.',
      kenapa: 'Kovariansnya tidak bisa dibalik.',
      benar: 'Pakai LDA, diagonal, atau penyusutan.'
    },
    {
      salah: 'Mengukur jarak dengan penggaris pada fitur yang satuannya berbeda.',
      kenapa: 'Fitur bersatuan kecil mendominasi.',
      benar: 'Pakai Mahalanobis atau samakan skalanya.'
    },
    {
      salah: 'Menganggap naive Bayes selalu buruk kalau fiturnya berkaitan.',
      kenapa: 'Peluangnya memang meleset, tetapi pilihan kelasnya sering tetap benar.',
      benar: 'Ukur, jangan menebak.'
    },
    {
      salah: 'Memilih model dari akurasi latih.',
      kenapa: 'Model berparameter banyak selalu terlihat unggul.',
      benar: 'Tahan sebagian data.'
    }
  ],

  analogi: `Bayangkan membuat **cetakan kue** dari beberapa contoh kue.

Kalau contohnya banyak, kamu bisa membuat cetakan khusus untuk setiap jenis. Kalau contohnya hanya dua keping per jenis, cetakan khusus itu ikut meniru remah dan retaknya. Lebih baik satu cetakan bersama dari semua kue, lalu dibedakan menurut **letaknya di loyang**. LDA adalah cetakan bersama itu.`,

  latihan: [
    'Hitung jarak Mahalanobis (2, 0) dari pusat dengan kovarians diagonal 4 dan 1.',
    'Tambahkan penyusutan: C = a × C_kelas + (1 - a) × C_gabungan. Cari a terbaik untuk 4 contoh.',
    'Berapa parameter QDA untuk 3 kelas dan 10 fitur? Bandingkan dengan LDA.',
    'Buat dua kelas yang tidak bisa dipisahkan LDA sama sekali, tetapi mudah bagi QDA.'
  ]
});

TOPICS.push({
  id: 'pola-fitur',
  judul: 'Ekstraksi & Pemilihan Fitur',
  kategori: 'pola',
  tag: ['ekstraksi fitur', 'pemilihan fitur', 'rasio fisher', 'kutukan dimensi', 'HOG', 'seleksi maju', 'diskriminan'],
  ringkas: 'Mengubah data mentah menjadi angka yang bermakna, memilih yang berguna, dan kenapa menambah fitur bisa membuat hasilnya memburuk.',

  fungsi: `**Memberi pengklasifikasi masukan yang memuat pembeda dan membuang yang mengganggu.**

Terpakai di:

- **Pengenalan gambar** — arah tepi alih-alih piksel mentah
- **Pengenalan suara** — spektrum alih-alih gelombang mentah
- **Data survei dan sensor** — puluhan kolom, sedikit yang berguna
- **Model yang harus dijelaskan** — lima fitur lebih mudah daripada lima puluh`,

  feynman: {
    inti: `Kamu ingin membedakan apel dan jeruk. Kamu bisa mencatat 3.600 angka warna setiap titik di fotonya. Atau kamu bisa mencatat dua hal: **warnanya** dan **kasar tidaknya kulit**. Dua angka itu lebih berguna daripada 3.600.

Memilih fitur terbaik satu per satu kelihatannya masuk akal. Tetapi ada fitur yang tidak berguna sendirian dan sangat berguna **berdua**, seperti tinggi dan berat: masing-masing tidak mengatakan apakah seseorang kurus, tetapi keduanya bersama-sama mengatakannya.

Dan jangan menambah asal-asalan. Setiap fitur yang tidak berguna adalah suara bising, dan mesin tidak tahu suara mana yang harus diabaikan.`,
    istilah: [
      { awam: 'angka yang diturunkan dari data mentah', teknis: 'fitur' },
      { awam: 'jarak antarkelas dibanding sebaran di dalam kelas', teknis: 'rasio Fisher' },
      { awam: 'semua titik menjadi sama jauhnya', teknis: 'kutukan dimensi' },
      { awam: 'menambah fitur satu per satu selama membantu', teknis: 'seleksi maju' },
      { awam: 'histogram arah tepi per petak gambar', teknis: 'HOG' }
    ],
    uji: [
      'Kenapa dua fitur dengan rasio Fisher hampir nol bisa memisahkan kelas dengan baik?',
      'Kenapa jarak kehilangan arti di dimensi tinggi?',
      'Kenapa pemilihan fitur harus memakai data yang berbeda dari data uji?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menilai fitur sendirian dan bersama, memilihnya dengan validasi, dan merancang fitur yang tahan gangguan.',
    alat: ['Data berlabel', 'Python', 'Data validasi terpisah'],
    langkah: [
      { judul: 'Tulis apa yang membedakan kelasnya bagi manusia',
        isi: `Lalu cari angka yang mengukurnya.` },
      { judul: 'Tulis apa yang tidak boleh berpengaruh',
        isi: `Terang, posisi, ukuran. Rancang fiturnya supaya tidak berubah karena itu.` },
      { judul: 'Nilai satu per satu',
        isi: `Rasio Fisher cepat dan murah, tetapi jangan membuang hanya karenanya.` },
      { judul: 'Nilai bersama-sama',
        isi: `Seleksi maju dengan data validasi.` },
      { judul: 'Berhenti saat tidak membaik lagi',
        isi: `Lalu ukur sekali di data uji.` }
    ],
    cek: [
      'Pemilihan dilakukan tanpa melihat data uji',
      'Pasangan fitur ikut dicoba',
      'Skalanya disamakan kalau memakai jarak',
      'Banyak fitur sebanding dengan banyak contoh'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dua fitur lemah yang menjadi pasangan terkuat',

  konsep: `
**Memilih dan membuat**

- **Pemilihan** — ambil sebagian kolom yang ada; tetap bisa dijelaskan
- **Ekstraksi** — buat kolom baru dari gabungan; PCA dan LDA termasuk di sini

PCA mencari arah dengan sebaran terbesar dan **tidak melihat label**. LDA mencari arah yang paling memisahkan kelas. Keduanya bisa memberi arah yang sangat berbeda.

**Arah Fisher**

Untuk dua kelas: w = S⁻¹ (m1 - m0), dengan S sebaran di dalam kelas. Untuk K kelas, ada paling banyak K - 1 arah.

**Tiga cara memilih**

- **Saringan** — nilai setiap fitur sendiri; cepat, buta terhadap pasangan
- **Pembungkus** — coba kombinasi dengan pengklasifikasinya; mahal
- **Tertanam** — pemilihan terjadi saat pelatihan, misalnya penalti L1 atau pohon keputusan

**Kutukan dimensi**

Di dimensi tinggi, titik terdekat dan terjauh hampir sama jauhnya, dan data menjadi jarang: untuk mengisi 10 petak per sumbu di 6 dimensi, dibutuhkan sejuta petak. Yang menyelamatkan kita di dunia nyata: data biasanya menempati permukaan berdimensi rendah di dalam ruang itu.

**HOG**

Bagi gambar menjadi petak. Di setiap petak, buat histogram **arah** tepi dengan bobot kekuatannya, lalu normalkan. Terangnya gambar hilang karena yang dihitung selisih; pergeseran kecil hilang karena petaknya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def fisher(a, b):
    """Jarak rata-rata dibanding sebaran di dalam kelas."""
    ma, mb = sum(a) / len(a), sum(b) / len(b)
    va = sum((x - ma) ** 2 for x in a) / len(a)
    vb = sum((x - mb) ** 2 for x in b) / len(b)
    return (ma - mb) ** 2 / (va + vb)`,
      penjelasan: `
**Bagian 1**: menurut rasio Fisher, A terbaik (2,08), sedangkan C (0,01) tidak berbeda dari derau.

**Bagian 2**: C sendirian 47,5%, seperti menebak. D 51,7%. Tetapi **C dan D bersama 90,2%**, jauh di atas A yang "terbaik". Yang membedakan adalah selisihnya.

**Bagian 3**: seleksi maju mengambil A, lalu B, lalu derau1, baru D dan C. Ia tertipu sesaat karena data validasinya hanya 80. Puncak validasinya di lima fitur (88,8%, uji 90,2%). Semua fitur sekaligus turun ke 83,2%. Kalau hanya memilih A, C, dan D, ujinya 94,0%: seleksi maju tidak menjamin yang terbaik.

**Bagian 4**: di dua dimensi, titik terjauh 50 kali lebih jauh dari yang terdekat. Di 1.000 dimensi hanya 1,11 kali.

**Bagian 5**: arah Fisher menemukan "D dikurangi C" sendiri, dan rasionya melonjak menjadi 4,53.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Memilih dan membuat fitur: rasio Fisher,
# kutukan dimensi, dan arah pemisah terbaik.
# ============================================
import math
import random

r = random.Random(4)


def fisher(a, b):
    """Jarak rata-rata dibanding sebaran di dalam kelas."""
    ma, mb = sum(a) / len(a), sum(b) / len(b)
    va = sum((x - ma) ** 2 for x in a) / len(a)
    vb = sum((x - mb) ** 2 for x in b) / len(b)
    return (ma - mb) ** 2 / (va + vb)


def data(n, derau):
    """Dua fitur berguna, satu pasangan, sisanya derau."""
    d = []
    for i in range(n):
        k = i % 2
        s = r.gauss(0, 3)
        x = [k * 2 + r.gauss(0, 1), k * 1 + r.gauss(0, 1),
             s, s + (k - .5) * 1.6 + r.gauss(0, .5)]
        d.append((x + [r.gauss(0, 1) for _ in range(derau)], k))
    return d


def nn(latih, uji, f):
    """Ketepatan 1-NN dengan fitur f saja."""
    b = 0
    for x, k in uji:
        t = min(latih, key=lambda t: sum((x[i] - t[0][i]) ** 2
                                         for i in f))
        b += t[1] == k
    return b / len(uji)


L, U = data(200, 6), data(400, 6)
NAMA = ["A", "B", "C", "D"] + [f"derau{i}" for i in range(1, 7)]
print("1) Rasio Fisher tiap fitur")
s = [fisher([x[i] for x, k in L if k], [x[i] for x, k in L if not k])
     for i in range(10)]
print("  ", {n: round(v, 2) for n, v in zip(NAMA, s)})

print("\n2) Fitur yang lemah sendirian, kuat berdua (1-NN)")
for f in ((2,), (3,), (2, 3), (0,), (0, 2, 3)):
    print(f"   {'+'.join(NAMA[i] for i in f):<6}: {nn(L, U, f):.1%}")

print("\n3) Pemilihan maju dengan validasi")
La, V = L[:120], L[120:]
pilih = []
while len(pilih) < 10:
    v, i = max((nn(La, V, pilih + [i]), -i) for i in range(10)
               if i not in pilih)
    pilih.append(-i)
    print(f"   + {NAMA[-i]:<7} validasi {v:.1%}, uji"
          f" {nn(L, U, pilih):.1%}")

print("\n4) Kutukan dimensi: jarak menjadi seragam")
for d in (2, 10, 100, 1000):
    X = [[r.random() for _ in range(d)] for _ in range(200)]
    q = [r.random() for _ in range(d)]
    j = [math.dist(q, x) for x in X]
    print(f"   {d:4} dimensi: terjauh / terdekat = {max(j) / min(j):6.2f}")

print("\n5) Arah Fisher (LDA) untuk C dan D")
P = [[x[2:4] for x, k in L if k == c] for c in (0, 1)]
m = [[sum(v[i] for v in p) / len(p) for i in (0, 1)] for p in P]
W = [[sum((v[i] - c[i]) * (v[j] - c[j]) for p, c in zip(P, m)
          for v in p) for j in (0, 1)] for i in (0, 1)]
det = W[0][0] * W[1][1] - W[0][1] ** 2
b = [m[1][i] - m[0][i] for i in (0, 1)]
w = [(W[1][1] * b[0] - W[0][1] * b[1]) / det,
     (W[0][0] * b[1] - W[0][1] * b[0]) / det]
n = math.hypot(*w)
w = [v / n for v in w]
pro = [[sum(a * c for a, c in zip(w, v)) for v in p] for p in P]
print(f"   arah ({w[0]:.2f}, {w[1]:.2f}): rasio Fisher {s[2]:.2f} dan"
      f" {s[3]:.2f} menjadi {fisher(*pro):.2f}")`
  },

  output: `1) Rasio Fisher tiap fitur
   {'A': 2.08, 'B': 0.55, 'C': 0.01, 'D': 0.21, 'derau1': 0.01, 'derau2': 0.01, 'derau3': 0.0, 'derau4': 0.01, 'derau5': 0.0, 'derau6': 0.01}

2) Fitur yang lemah sendirian, kuat berdua (1-NN)
   C     : 47.5%
   D     : 51.7%
   C+D   : 90.2%
   A     : 73.8%
   A+C+D : 94.0%

3) Pemilihan maju dengan validasi
   + A       validasi 78.8%, uji 73.8%
   + B       validasi 86.2%, uji 78.5%
   + derau1  validasi 87.5%, uji 79.8%
   + D       validasi 82.5%, uji 82.5%
   + C       validasi 88.8%, uji 90.2%
   + derau5  validasi 83.8%, uji 86.5%
   + derau4  validasi 83.8%, uji 87.5%
   + derau3  validasi 80.0%, uji 84.8%
   + derau2  validasi 78.8%, uji 85.2%
   + derau6  validasi 76.2%, uji 83.2%

4) Kutukan dimensi: jarak menjadi seragam
      2 dimensi: terjauh / terdekat =  50.59
     10 dimensi: terjauh / terdekat =   2.66
    100 dimensi: terjauh / terdekat =   1.35
   1000 dimensi: terjauh / terdekat =   1.11

5) Arah Fisher (LDA) untuk C dan D
   arah (-0.70, 0.71): rasio Fisher 0.01 dan 0.21 menjadi 4.53`,

  proyek: [
    {
      nama: 'Batu, gunting, kertas: 81 angka mengalahkan 3.600 (praktikum Kecerdasan Buatan)',
      isi: `Dataset gambar tangan di praktikumku berisi 2.520 foto latih yang tersusun dalam 7 rangkaian per bentuk; foto dalam satu rangkaian hampir sama. Karena itu untuk catatan ini setiap rangkaian diuji dengan model yang belum pernah melihatnya. Gambarnya dikecilkan menjadi 60 × 60, dan pengklasifikasinya selalu 1-tetangga terdekat. Yang diganti **hanya fiturnya**:

| Fitur | Banyak angka | Ketepatan |
|---|---|---|
| piksel mentah | 3.600 | 44,6% |
| piksel, dikecilkan 10 × 10 | 100 | 47,0% |
| HOG, petak 5 piksel | 1.296 | 85,4% |
| HOG, petak 10 piksel | 324 | 89,3% |
| HOG, petak 20 piksel | **81** | **93,7%** |

Dengan fitur yang tepat, pengklasifikasi paling sederhana naik dari sedikit di atas menebak (33%) menjadi 93,7%. Petak yang lebih besar menang, karena jari tidak selalu berada di tempat yang sama, dan petak besar memaafkan pergeseran itu.

Catatan jujur: ukuran petaknya kubandingkan di data yang sama dengan yang kulaporkan, jadi 93,7% agak terlalu manis. Latar fotonya juga polos; di latar ramai, arah tepi akan tercampur dengan benda lain. Dan jaringan konvolusi belajar fitur seperti ini **sendiri**, asalkan contohnya cukup.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membuang fitur karena lemah sendirian.',
      kenapa: 'Ia bisa menjadi separuh dari pasangan terbaik.',
      benar: 'Uji bersama fitur lain.'
    },
    {
      salah: 'Memilih fitur memakai seluruh data, lalu validasi silang.',
      kenapa: 'Data ujinya sudah ikut memilih, jadi hasilnya terlalu bagus.',
      benar: 'Lakukan pemilihan di dalam setiap lipatan.'
    },
    {
      salah: 'Menambah fitur karena "siapa tahu berguna".',
      kenapa: 'Setiap derau mengaburkan jarak.',
      benar: 'Tambahkan hanya kalau validasinya membaik.'
    },
    {
      salah: 'Memakai PCA dengan harapan memisahkan kelas.',
      kenapa: 'PCA tidak pernah melihat label.',
      benar: 'Pakai LDA, atau periksa hasilnya.'
    }
  ],

  analogi: `Bayangkan menggambarkan seseorang kepada **polisi pembuat sketsa**.

Menyebut warna setiap titik di wajahnya tidak menolong siapa pun. "Alis tebal, bekas luka di dagu" langsung berguna, dan tetap benar walau ia dilihat di bawah lampu redup. Kalau kamu menambahkan "hari itu mendung, ada kucing lewat, bajunya lima kancing", sketsanya malah **meleset**, karena polisinya tidak tahu mana yang penting.`,

  latihan: [
    'Tambahkan fitur baru "D - C" pada data program. Berapa rasio Fishernya?',
    'Jalankan seleksi mundur: mulai dari semua fitur, buang satu per satu. Bandingkan hasilnya.',
    'Kalau jumlah contoh latih dinaikkan 10 kali, apakah semua fitur masih merugikan?',
    'Tulis tiga fitur untuk membedakan tulisan tangan angka 1 dan 7. Apa yang tidak boleh memengaruhinya?'
  ]
});

TOPICS.push({
  id: 'pola-templat',
  judul: 'Pencocokan Templat & DTW',
  kategori: 'pola',
  tag: ['template matching', 'korelasi ternormalisasi', 'DTW', 'dynamic time warping', 'deret waktu', 'NCC', 'pengenalan gerakan'],
  ringkas: 'Mengenali dengan membandingkan langsung terhadap contoh, sambil mengabaikan perbedaan terang, posisi, dan kecepatan.',

  fungsi: `**Menemukan pola yang bentuknya sudah diketahui, tanpa pelatihan.**

Terpakai di:

- **Pemeriksaan papan sirkuit** — apakah komponennya ada di tempatnya?
- **Pelacakan benda di video** — cari potongan yang sama di bingkai berikutnya
- **Pengenalan ucapan klasik** — kata yang diucapkan cepat atau lambat
- **Gerakan dan tanda tangan** — bentuknya sama, temponya berbeda`,

  feynman: {
    inti: `Untuk mencari sepotong puzzle di gambar kotaknya, kamu menggeser potongan itu di atas gambar sampai **cocok**. Itulah pencocokan templat.

Masalahnya, gambar kotaknya dicetak lebih terang. Kalau kamu membandingkan warna apa adanya, tidak ada yang cocok. Yang harus dibandingkan adalah **polanya**: di mana lebih terang, di mana lebih gelap.

Untuk rekaman gerakan ada masalah lain: hari ini kamu melambai cepat, kemarin pelan. Bayangkan rekamannya dicetak di pita karet. Kamu boleh menarik dan mengerutkan pita itu supaya puncaknya bertemu puncak, asal urutannya tidak ditukar.`,
    istilah: [
      { awam: 'contoh yang dijadikan acuan', teknis: 'templat' },
      { awam: 'kemiripan pola setelah terang dan kontrasnya disamakan', teknis: 'korelasi silang ternormalisasi (NCC)' },
      { awam: 'menyelaraskan dua urutan yang temponya berbeda', teknis: 'dynamic time warping (DTW)' },
      { awam: 'batas seberapa jauh waktunya boleh ditarik', teknis: 'lebar jendela (Sakoe-Chiba)' },
      { awam: 'puncak kemiripan yang salah tempat', teknis: 'cocok palsu' }
    ],
    uji: [
      'Kenapa korelasi biasa selalu tertarik ke bagian yang terang?',
      'Kenapa DTW tidak boleh menukar urutan?',
      'Apa yang terjadi kalau waktunya boleh ditarik tanpa batas?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menemukan templat dalam gambar dengan ukuran kemiripan yang tepat, dan membandingkan deret waktu yang temponya berbeda.',
    alat: ['Contoh acuan', 'Python', 'Beberapa gambar uji dengan gangguan'],
    langkah: [
      { judul: 'Tentukan apa yang boleh berubah',
        isi: `Terang? Posisi? Ukuran? Kecepatan? Setiap jawaban menentukan alatnya.` },
      { judul: 'Pilih ukuran kemiripannya',
        isi: `NCC kalau terangnya berubah. Selisih kuadrat hanya kalau pencahayaannya terkendali.` },
      { judul: 'Geser dan cari puncaknya',
        isi: `Catat juga puncak kedua. Kalau hampir sama tinggi, hasilnya meragukan.` },
      { judul: 'Untuk urutan, isi tabel DTW',
        isi: `Persis seperti jarak sunting, tetapi isinya selisih angka.` },
      { judul: 'Batasi kebebasannya',
        isi: `Jendela yang sempit mencegah penyelarasan yang mengada-ada dan mempercepat hitungan.` }
    ],
    cek: [
      'Diuji dengan terang dan kontras berbeda',
      'Ada batas skor untuk "tidak ditemukan"',
      'Lebar jendela DTW ditentukan dari data validasi',
      'Lebih dari satu contoh per kelas'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kotak terang yang menipu dua dari tiga cara',

  konsep: `
**Tiga ukuran kemiripan**

- **Korelasi biasa** — jumlah hasil kali; bagian terang selalu menang
- **Selisih kuadrat** — peka terhadap terang dan kontras
- **NCC** — kurangi rata-rata, bagi dengan panjangnya; hasilnya -1 sampai 1. Tidak berubah kalau gambar diterangkan atau kontrasnya dikali

NCC tetap tidak tahan terhadap **putaran** dan **perubahan ukuran**. Untuk itu, coba beberapa versi templat, atau pakai fitur seperti SIFT dan ORB.

**DTW**

D[i][j] = selisih a[i] dan b[j], ditambah yang terkecil dari D[i-1][j], D[i][j-1], D[i-1][j-1].

Bentuknya sama dengan jarak sunting di mata kuliah Analisis Algoritma. Syaratnya: awal bertemu awal, akhir bertemu akhir, dan tidak pernah mundur.

**Jendela**

Hanya izinkan i dan j berbeda paling banyak w. Hitungannya turun dari n² menjadi kira-kira 2nw, dan penyelarasan aneh, misalnya satu titik dipasangkan dengan separuh urutan, tidak mungkin terjadi.

DTW bukan jarak metrik: ketaksamaan segitiga bisa dilanggar, sehingga beberapa struktur pencarian cepat tidak bisa dipakai langsung.

**Kapan templat cukup**

Kalau benda, kamera, dan jaraknya tetap, seperti di pabrik. Kalau bendanya bervariasi, ia akan kalah dari pengklasifikasi yang belajar dari banyak contoh.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`D[i][j] = abs(a[i - 1] - b[j - 1]) + min(
    D[i - 1][j], D[i][j - 1], D[i - 1][j - 1])`,
      penjelasan: `
**Bagian 1**: ada kotak terang sebagai pengalih. Korelasi biasa tertarik ke sana **setiap kali**, bahkan di keadaan paling mudah. Selisih kuadrat benar hanya kalau terangnya sama. NCC benar 20 dari 20 di keempat keadaan.

**Bagian 2**: gerakan yang sama tetapi lebih lambat jaraknya 8 kalau dibandingkan titik per titik, lebih jauh daripada gerakan **lain** (5). Dengan DTW menjadi 0 dan 4: urutannya terbalik menjadi benar.

**Bagian 3**: dengan dua contoh per gerakan, ketepatannya naik dari 70,6% menjadi 91,1%. Membatasi jendelanya menjadi 8 tidak mengubah ketepatan, tetapi mengurangi sel dari 1.600 menjadi 608.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Mencocokkan templat: korelasi ternormalisasi
# untuk gambar, dan DTW untuk deret waktu.
# ============================================
import math
import random

r = random.Random(5)
T = [[0, 9, 9, 9, 0], [0, 0, 0, 9, 0], [0, 0, 9, 0, 0],
     [0, 9, 0, 0, 0], [0, 9, 9, 9, 0]]          # huruf Z


def gambar(terang, kontras, derau):
    G = [[terang + r.gauss(0, derau) for _ in range(24)]
         for _ in range(16)]
    for i in range(5):
        for j in range(5):
            G[8 + i][13 + j] += T[i][j] * kontras
    for i in range(5):                          # pengalih: kotak terang
        for j in range(5):
            G[2 + i][3 + j] += 9 * 1.5
    return G


def ssd(P):
    return -sum((P[i][j] - T[i][j]) ** 2 for i in range(5)
                for j in range(5))


def silang(P):
    return sum(P[i][j] * T[i][j] for i in range(5) for j in range(5))


def ncc(P):
    a = [v for b in P for v in b]
    b = [v for q in T for v in q]
    ma, mb = sum(a) / 25, sum(b) / 25
    u = sum((x - ma) * (y - mb) for x, y in zip(a, b))
    d = math.sqrt(sum((x - ma) ** 2 for x in a)
                  * sum((y - mb) ** 2 for y in b))
    return u / d if d else 0


def cari(G, skor):
    return max(((skor([b[j:j + 5] for b in G[i:i + 5]]), i, j)
                for i in range(12) for j in range(20)))


print("1) Letak templat ditemukan (benar: baris 8, kolom 13)")
for nama, c, k, d in (("sama terang", 0, 1, .5), ("lebih terang", 20, 1, .5),
                      ("kontras rendah", 20, .3, .5),
                      ("berderau", 20, 1, 4)):
    b = {n: 0 for n in ("korelasi biasa", "selisih kuadrat",
                        "ternormalisasi")}
    for _ in range(20):
        G = gambar(c, k, d)
        for n, f in zip(b, (silang, ssd, ncc)):
            b[n] += cari(G, f)[1:] == (8, 13)
    print(f"  {nama:<15}", {n: f"{v}/20" for n, v in b.items()})


def dtw(a, b, lebar=None):
    """Jarak dengan waktu yang boleh mulur dan mengerut."""
    n, m = len(a), len(b)
    w = max(lebar or max(n, m), abs(n - m))
    D = [[math.inf] * (m + 1) for _ in range(n + 1)]
    D[0][0], sel = 0, 0
    for i in range(1, n + 1):
        for j in range(max(1, i - w), min(m, i + w) + 1):
            sel += 1
            D[i][j] = abs(a[i - 1] - b[j - 1]) + min(
                D[i - 1][j], D[i][j - 1], D[i - 1][j - 1])
    return D[n][m], sel


print("\n2) Gerakan yang sama, kecepatan berbeda")
a = [0, 0, 1, 2, 3, 2, 1, 0, 0, 0]
b = [0, 1, 1, 2, 2, 3, 3, 2, 1, 0]
c = [0, 0, 1, 1, 1, 1, 1, 1, 0, 0]
for nama, x in (("gerakan sama, lebih lambat", b), ("gerakan lain", c)):
    print(f"  {nama:<27}: titik per titik"
          f" {sum(abs(p - q) for p, q in zip(a, x))}, DTW {dtw(a, x)[0]}")


def gerak(k):
    """Tiga gerakan utuh, dengan tempo yang tidak rata."""
    n = 40
    tempo = r.choice((r.uniform(.4, .8), r.uniform(1.3, 2.5)))
    h = []
    for i in range(n):
        t = (i / (n - 1)) ** tempo              # cepat di awal atau akhir
        y = math.sin((k + 2) * math.pi * t) ** 2  # 2, 3, 4 ayunan
        h.append(y + r.gauss(0, .15))
    return h


print("\n3) Mengenali tiga gerakan, 2 contoh per gerakan")
L = [(gerak(k), k) for k in range(3) for _ in range(2)]
U = [(gerak(k), k) for k in range(3) for _ in range(60)]
euclid = lambda a, b: sum(abs(p - q) for p, q in zip(a, b))
for nama, f in (("titik per titik", euclid),
                ("DTW bebas", lambda a, b: dtw(a, b)[0]),
                ("DTW, lebar 8", lambda a, b: dtw(a, b, 8)[0])):
    b = sum(min(L, key=lambda t: f(x, t[0]))[1] == k for x, k in U)
    print(f"  {nama:<16}: {b / len(U):.1%}")
print("  sel yang dihitung: bebas", dtw(L[0][0], L[1][0])[1],
      "| lebar 8:", dtw(L[0][0], L[1][0], 8)[1])`
  },

  output: `1) Letak templat ditemukan (benar: baris 8, kolom 13)
  sama terang     {'korelasi biasa': '0/20', 'selisih kuadrat': '20/20', 'ternormalisasi': '20/20'}
  lebih terang    {'korelasi biasa': '0/20', 'selisih kuadrat': '0/20', 'ternormalisasi': '20/20'}
  kontras rendah  {'korelasi biasa': '0/20', 'selisih kuadrat': '0/20', 'ternormalisasi': '20/20'}
  berderau        {'korelasi biasa': '0/20', 'selisih kuadrat': '0/20', 'ternormalisasi': '20/20'}

2) Gerakan yang sama, kecepatan berbeda
  gerakan sama, lebih lambat : titik per titik 8, DTW 0
  gerakan lain               : titik per titik 5, DTW 4

3) Mengenali tiga gerakan, 2 contoh per gerakan
  titik per titik : 70.6%
  DTW bebas       : 91.1%
  DTW, lebar 8    : 91.1%
  sel yang dihitung: bebas 1600 | lebar 8: 608`,

  proyek: [
    {
      nama: 'Templat rata-rata untuk bentuk tangan (praktikum Kecerdasan Buatan)',
      isi: `Untuk gambar batu, gunting, kertas dari praktikumku, templat paling sederhana adalah **gambar rata-rata** setiap bentuk. Untuk catatan ini kucoba dengan NCC. Rangkaian foto yang diuji tidak ikut dalam rata-ratanya, dan templatnya boleh digeser beberapa piksel dari gambar 60 × 60:

| Boleh digeser | Ketepatan |
|---|---|
| tidak | 49,4% |
| sampai 4 piksel | **60,8%** |
| sampai 8 piksel | 56,7% |
| sampai 16 piksel | 56,4% |

Sedikit kebebasan menolong, karena tangannya tidak selalu di tempat yang sama. Tetapi kebebasan berlebih malah **merugikan**: makin jauh gambarnya boleh digeser, makin besar peluang templat yang salah menemukan posisi yang kebetulan cocok. Alasan yang sama membuat DTW butuh jendela.

Pada percobaan yang sama, 1-tetangga terdekat dengan 2.160 foto piksel hanya mencapai 44,6%. Tiga gambar rata-rata mengalahkannya, dan jauh lebih cepat. Meski begitu keduanya kalah telak dari HOG di topik sebelumnya (93,7%).

Kesimpulanku: tangan terlalu bervariasi untuk satu templat. Pencocokan templat cocok untuk benda yang bentuknya **tetap**, misalnya logo atau tombol di layar.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai korelasi tanpa normalisasi.',
      kenapa: 'Bagian paling terang selalu menang.',
      benar: 'Kurangi rata-rata dan bagi dengan panjangnya.'
    },
    {
      salah: 'Selalu melaporkan posisi terbaik.',
      kenapa: 'Selalu ada yang terbaik, walau bendanya tidak ada.',
      benar: 'Tetapkan skor minimum.'
    },
    {
      salah: 'Membiarkan DTW tanpa jendela.',
      kenapa: 'Dua urutan berbeda bisa dipaksa mirip.',
      benar: 'Batasi, lalu pilih lebarnya dengan validasi.'
    },
    {
      salah: 'Memakai DTW pada data yang temponya bermakna.',
      kenapa: 'Detak jantung cepat dan lambat dianggap sama.',
      benar: 'Simpan kecepatannya sebagai fitur tersendiri.'
    }
  ],

  analogi: `Bayangkan dua orang menyanyikan lagu yang sama, yang satu **terburu-buru di bait kedua**.

Kalau kamu membandingkan detik demi detik, mereka terdengar menyanyikan lagu berbeda. Kalau kamu mengikuti liriknya, kata demi kata, lagunya jelas sama. DTW mengikuti lirik. Tetapi kalau kamu mengizinkan satu suku kata diregangkan **sepanjang satu lagu**, semua lagu akan terdengar sama.`,

  latihan: [
    'Putar templat Z 90 derajat di dalam gambar. Apakah NCC masih menemukannya?',
    'Tambahkan skor minimum supaya program bisa menjawab "tidak ada".',
    'Hitung tabel DTW dengan tangan untuk [1,2,3] dan [1,1,2,3].',
    'Coba lebar jendela 2, 4, dan 16. Gambar ketepatan dan banyak selnya.'
  ]
});

TOPICS.push({
  id: 'pola-hmm',
  judul: 'Hidden Markov Model',
  kategori: 'pola',
  tag: ['HMM', 'hidden markov model', 'viterbi', 'baum-welch', 'algoritma maju', 'rantai markov', 'urutan'],
  ringkas: 'Menebak urutan keadaan yang tidak terlihat dari urutan yang terlihat, dengan memanfaatkan kenyataan bahwa keadaan jarang berganti.',

  fungsi: `**Mengenali pola yang berkembang dari waktu ke waktu, ketika satu pengamatan saja tidak cukup.**

Terpakai di:

- **Pengenalan ucapan** — bunyi yang terlihat, fonem yang tersembunyi
- **Penandaan kelas kata** — "bisa" sebagai racun atau mampu
- **Bioinformatika** — mencari gen di untaian DNA
- **Pengenalan kegiatan** — berjalan, duduk, naik tangga dari sensor ponsel`,

  feynman: {
    inti: `Temanmu tinggal di kota lain. Setiap hari ia hanya bercerita apakah ia **membawa payung**. Kamu tidak pernah melihat cuacanya, tetapi kamu bisa menebak.

Satu hari dengan payung belum berarti hujan; mungkin ia hanya berjaga-jaga. Tetapi payung **lima hari berturut-turut** hampir pasti musim hujan, sebab cuaca cenderung bertahan. Hari keenam tanpa payung? Mungkin lupa.

Kamu menggabungkan dua pengetahuan: seberapa sering payung dibawa saat hujan, dan seberapa sering cuaca **berganti**. HMM melakukannya dengan angka.`,
    istilah: [
      { awam: 'keadaan yang tidak bisa dilihat langsung', teknis: 'keadaan tersembunyi' },
      { awam: 'peluang pindah dari satu keadaan ke keadaan lain', teknis: 'matriks transisi' },
      { awam: 'peluang setiap pengamatan di suatu keadaan', teknis: 'matriks emisi' },
      { awam: 'mencari urutan keadaan yang paling mungkin', teknis: 'algoritma Viterbi' },
      { awam: 'belajar parameternya tanpa jawaban', teknis: 'Baum-Welch (EM)' }
    ],
    uji: [
      'Kenapa menebak setiap lemparan sendiri-sendiri lebih buruk daripada melihat urutannya?',
      'Kenapa peluangnya harus diskalakan atau diambil logaritmanya?',
      'Apa yang diharapkan HMM tentang masa lalu, dan kapan harapan itu salah?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun HMM, menghitung peluang urutan, dan mencari jalan terbaik dengan Viterbi.',
    alat: ['Urutan pengamatan', 'Python', 'Tabel transisi dan emisi'],
    langkah: [
      { judul: 'Tentukan keadaannya',
        isi: `Apa yang tersembunyi? Mulai dengan sedikit, dua atau tiga.` },
      { judul: 'Isi tabelnya',
        isi: `Kalau ada data berlabel, cukup menghitung. Kalau tidak, pakai Baum-Welch.` },
      { judul: 'Pilih pertanyaannya',
        isi: `Seberapa mungkin urutan ini (maju)? Apa urutan keadaannya (Viterbi)?` },
      { judul: 'Bekerja dengan logaritma',
        isi: `Hasil kali ratusan peluang akan menjadi nol.` },
      { judul: 'Bandingkan dengan tebakan tanpa urutan',
        isi: `Kalau tidak lebih baik, urutannya mungkin tidak memuat informasi.` }
    ],
    cek: [
      'Setiap baris transisi dan emisi berjumlah 1',
      'Tidak ada peluang nol yang tidak disengaja',
      'Memakai log atau skala',
      'Dibandingkan dengan pembanding sederhana'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dadu yang ditukar diam-diam',

  konsep: `
**Tiga bagian**

- **Peluang awal** — keadaan pertama
- **Transisi A** — baris menjumlah 1; angka besar di diagonal berarti keadaannya bertahan lama. Lama bertahan rata-rata = 1 / (1 - peluang tetap)
- **Emisi B** — pengamatan untuk setiap keadaan

**Dua anggapan**

- Keadaan berikutnya hanya bergantung pada keadaan **sekarang**
- Pengamatan hanya bergantung pada keadaan saat itu

**Tiga pertanyaan**

| Pertanyaan | Algoritma | Cara |
|---|---|---|
| seberapa mungkin urutan ini? | maju | jumlahkan semua jalan |
| jalan mana yang terbaik? | Viterbi | ambil yang terbesar |
| parameter apa yang cocok? | Baum-Welch | EM berulang |

Banyak jalan adalah K^T, tetapi ketiganya cukup sebanding dengan T × K², karena semua jalan yang sampai di keadaan yang sama bisa digabung. Ini dynamic programming lagi.

**Viterbi bukan satu-satunya jawaban**

Viterbi memberi **satu jalan** terbaik. Kalau yang diinginkan adalah keadaan paling mungkin di setiap waktu, pakai gabungan maju-mundur. Jawabannya bisa berbeda.

**Memakainya sebagai pengklasifikasi**

Latih satu HMM untuk setiap kata atau gerakan. Untuk urutan baru, hitung peluangnya di setiap model dan pilih yang terbesar.

**Keterbatasannya**

Anggapan Markov membuatnya lupa masa lalu yang jauh. Untuk hubungan jarak jauh, jaringan rekuren dan transformer biasanya lebih baik, dengan harga data yang lebih banyak.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for o in O[1:]:
    b, e = {}, {}
    for s in A:
        q = max(A, key=lambda q: d[q] + math.log(A[q][s]))
        b[s], e[s] = q, d[q] + math.log(A[q][s] * B[s][o])
    asal.append(b)
    d = e`,
      penjelasan: `
**Bagian 1**: menjumlahkan 64 jalan memberi angka yang sama dengan algoritma maju. Untuk 60 lemparan, jalannya sudah lebih dari 10^18.

**Bagian 2**: J jujur, C curang. Viterbi menemukan pertukaran pertama tepat pada lemparan ke-21, terlambat tiga lemparan pada yang kedua, dan melewatkan dua lemparan terakhir. Pertukaran singkat memang sulit dibedakan dari kebetulan.

**Bagian 3**: menebak "angka 6 berarti curang" benar 72,0%. Dengan melihat urutannya, Viterbi 77,8%. Tidak sempurna, dan tidak bisa sempurna: dadu curang pun separuh lemparannya bukan 6.

**Bagian 4**: tanpa pernah diberi tahu dadu mana yang dipakai, Baum-Welch menemukan dadu yang sering 6 (0,47, benarnya 0,50) dan peluang bertahannya. Dadu jujurnya meleset, 0,11 alih-alih 0,17. Peluang datanya tidak pernah turun, tetapi yang paling cocok dengan **data ini** belum tentu sama dengan yang sebenarnya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Hidden Markov Model: menebak keadaan yang
# tidak terlihat dari urutan yang terlihat.
# ============================================
import math
import random
from itertools import product

# dadu jujur (J) atau curang (C); pemain menukarnya diam-diam
A = {"J": {"J": .95, "C": .05}, "C": {"J": .10, "C": .90}}
B = {"J": [1 / 6] * 6, "C": [.1] * 5 + [.5]}
P = {"J": .5, "C": .5}


def maju(O, A=A, B=B, P=P):
    """Peluang seluruh urutan; diskalakan supaya tidak menjadi nol."""
    a, L, h = None, 0.0, []
    for o in O:
        a = {s: (P[s] if a is None else sum(a[q] * A[q][s] for q in a))
             * B[s][o] for s in A}
        t = sum(a.values())
        a = {s: v / t for s, v in a.items()}
        L += math.log(t)
        h.append((a, t))
    return L, h


def viterbi(O):
    d = {s: math.log(P[s] * B[s][O[0]]) for s in A}
    asal = []
    for o in O[1:]:
        b, e = {}, {}
        for s in A:
            q = max(A, key=lambda q: d[q] + math.log(A[q][s]))
            b[s], e[s] = q, d[q] + math.log(A[q][s] * B[s][o])
        asal.append(b)
        d = e
    s = max(d, key=d.get)
    jalan = [s]
    for b in reversed(asal):
        s = b[s]
        jalan.append(s)
    return "".join(reversed(jalan))


print("1) Maju lawan menjumlahkan semua jalan")
O = [5, 5, 0, 5, 2, 5]
kasar = 0
for j in product("JC", repeat=len(O)):
    p = P[j[0]] * B[j[0]][O[0]]
    for q, s, o in zip(j, j[1:], O[1:]):
        p *= A[q][s] * B[s][o]
    kasar += p
print(f"  semua {2 ** len(O)} jalan: {kasar:.6e}")
print(f"  algoritma maju: {math.exp(maju(O)[0]):.6e}")

r = random.Random(12)


def main(n):
    s, S, O = r.choice("JC"), "", []
    for _ in range(n):
        S += s
        O.append(r.choices(range(6), B[s])[0])
        s = r.choices("JC", [A[s]["J"], A[s]["C"]])[0]
    return S, O


print("\n2) Menebak kapan dadunya ditukar")
S, O = main(60)
V = viterbi(O)
print("  lemparan  :", "".join(str(o + 1) for o in O))
print("  asli      :", S)
print("  Viterbi   :", V)

n, h = 4000, {"selalu J": 0, "angka 6 = C": 0, "Viterbi": 0}
S, O = main(n)
for s, o, v in zip(S, O, viterbi(O)):
    h["selalu J"] += s == "J"
    h["angka 6 = C"] += s == ("C" if o == 5 else "J")
    h["Viterbi"] += s == v
print("\n3) Ketepatan pada 4.000 lemparan")
for k, v in h.items():
    print(f"  {k:<12}: {v / n:.1%}")


def baum_welch(O, putaran):
    """Belajar tanpa pernah diberi tahu dadunya yang mana."""
    A = {"J": {"J": .8, "C": .2}, "C": {"J": .2, "C": .8}}
    B = {"J": [.18, .18, .18, .18, .18, .10],
         "C": [.15, .15, .15, .15, .15, .25]}
    L = []
    for _ in range(putaran):
        l, F = maju(O, A, B)
        L.append(l)
        b = {"J": 1.0, "C": 1.0}
        G = {s: [0.0] * 6 for s in A}
        X = {s: {q: 1e-9 for q in A} for s in A}
        for i in range(len(O) - 1, -1, -1):
            a, _ = F[i]
            for s in A:
                G[s][O[i]] += a[s] * b[s]
            if i:
                w, t = F[i - 1][0], F[i][1]
                for s in A:
                    for q in A:
                        X[s][q] += w[s] * A[s][q] * B[q][O[i]] * b[q] / t
                b = {s: sum(A[s][q] * B[q][O[i]] * b[q] for q in A) / t
                     for s in A}
        A = {s: {q: X[s][q] / sum(X[s].values()) for q in A} for s in A}
        B = {s: [v / sum(G[s]) for v in G[s]] for s in A}
    return A, B, L


print("\n4) Baum-Welch: belajar tanpa kunci jawaban")
A2, B2, L = baum_welch(O, 250)
print(f"  log-peluang {L[0]:.0f} -> {L[-1]:.0f}, tidak pernah turun:",
      all(b >= a - 1e-6 for a, b in zip(L, L[1:])))
print(f"  peluang angka 6: jujur {B2['J'][5]:.2f} (benar 0.17),"
      f" curang {B2['C'][5]:.2f} (benar 0.50)")
print(f"  tetap jujur {A2['J']['J']:.2f} (0.95),"
      f" tetap curang {A2['C']['C']:.2f} (0.90)")`
  },

  output: `1) Maju lawan menjumlahkan semua jalan
  semua 64 jalan: 2.446610e-04
  algoritma maju: 2.446610e-04

2) Menebak kapan dadunya ditukar
  lemparan  : 346661646661635666664341563235315251344352523666342636566624
  asli      : CCCCCCCCCCCCCCCCCCCCJJJJJJJJJJJJJJJJJJJJJJCCCCCCCCCCCCCCCCJJ
  Viterbi   : CCCCCCCCCCCCCCCCCCCCJJJJJJJJJJJJJJJJJJJJJJJJJCCCCCCCCCCCCCCC

3) Ketepatan pada 4.000 lemparan
  selalu J    : 63.1%
  angka 6 = C : 72.0%
  Viterbi     : 77.8%

4) Baum-Welch: belajar tanpa kunci jawaban
  log-peluang -7101 -> -6933, tidak pernah turun: True
  peluang angka 6: jujur 0.11 (benar 0.17), curang 0.47 (benar 0.50)
  tetap jujur 0.91 (0.95), tetap curang 0.91 (0.90)`,

  proyek: [
    {
      nama: 'Meratakan tebakan bingkai demi bingkai (praktikum Kecerdasan Buatan)',
      isi: `Foto batu, gunting, kertas di praktikumku tersusun seperti potongan video: bentuk tangannya bertahan lama. Jadi tebakan per bingkai seharusnya bisa diperbaiki dengan HMM. Untuk catatan ini kurangkai 30 urutan, masing-masing 12 potongan × 25 bingkai, dengan tebakan dari fitur HOG petak 10 piksel:

| Cara | Bingkai benar |
|---|---|
| tebakan apa adanya | 89,3% |
| suara terbanyak dari 15 bingkai | 89,4% |
| Viterbi | **90,2%** |

Aku mengharapkan lompatan besar. Yang didapat kurang dari satu persen, padahal tabel emisinya bahkan kuhitung dari tebakan pada foto yang sama, jadi angkanya cenderung **menguntungkan** Viterbi.

Sebabnya terlihat setelah kesalahannya kuurai per rangkaian. Dari 21 rangkaian, sembilan benar semuanya, sedangkan dua yang terburuk hanya benar 60 dari 120 bingkai. Kesalahannya tidak tersebar acak, melainkan **berderet panjang**: untuk tangan tertentu, mesinnya salah terus.

HMM memperbaiki kesalahan yang sesekali muncul lalu hilang. Kesalahan yang bertahan sepuluh bingkai terlihat persis seperti keadaan sungguhan. Untuk yang seperti itu, obatnya data latih yang lebih beragam, bukan perataan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengalikan ratusan peluang tanpa logaritma.',
      kenapa: 'Hasilnya menjadi nol di komputer.',
      benar: 'Jumlahkan log, atau skalakan setiap langkah.'
    },
    {
      salah: 'Membiarkan peluang nol di tabel.',
      kenapa: 'Satu pengamatan langka membuat semua jalan mustahil.',
      benar: 'Tambahkan hitungan kecil ke setiap sel.'
    },
    {
      salah: 'Memakai HMM untuk data tanpa urutan.',
      kenapa: 'Transisinya tidak memuat informasi.',
      benar: 'Bandingkan dengan pengklasifikasi biasa.'
    },
    {
      salah: 'Menganggap keadaan hasil Baum-Welch punya nama.',
      kenapa: 'Keadaan 1 belum tentu "hujan"; bisa tertukar.',
      benar: 'Beri nama setelah melihat emisinya.'
    }
  ],

  analogi: `Bayangkan menebak suasana hati teman **hanya dari pesan singkatnya**.

Satu balasan "ok" tidak berarti apa-apa. Tiga hari balasan pendek mulai berarti. Kamu juga tahu suasana hati jarang berubah setiap lima menit, jadi satu emoji ceria di tengahnya tidak langsung kamu percaya. Tetapi kalau temanmu memang **selalu** menulis pendek walaupun senang, kebiasaanmu membaca urutan itu tidak menolong; yang salah adalah tabel emisimu.`,

  latihan: [
    'Hitung algoritma maju dengan tangan untuk tiga lemparan: 6, 6, 1.',
    'Ubah peluang tetap curang menjadi 0,5. Apa yang terjadi pada hasil Viterbi, dan kenapa?',
    'Tulis versi maju-mundur dan bandingkan ketepatannya dengan Viterbi.',
    'Rancang HMM untuk tidur dan bangun dari sensor gerak ponsel. Apa emisinya?'
  ]
});

TOPICS.push({
  id: 'pola-gmm',
  judul: 'Campuran Gauss, EM & Jendela Parzen',
  kategori: 'pola',
  tag: ['GMM', 'expectation maximization', 'EM', 'jendela parzen', 'estimasi kepadatan', 'BIC', 'klasterisasi lunak'],
  ringkas: 'Menaksir sebaran data tanpa label: sebagai campuran beberapa awan Gauss, atau langsung dari titik-titiknya; dan cara memilih banyaknya awan.',

  fungsi: `**Menemukan kelompok yang boleh saling tumpang tindih, dan menaksir seberapa wajar sebuah data.**

Terpakai di:

- **Segmentasi pelanggan** — sebagian orang berada di antara dua kelompok
- **Deteksi keanehan** — data di daerah berpeluang sangat kecil
- **Pengenalan penutur** — sebaran suara setiap orang
- **Pemisahan latar video** — setiap piksel punya beberapa warna biasa`,

  feynman: {
    inti: `Di pesta ada dua kelompok, tinggi dan pendek, tetapi tidak ada yang memakai tanda. Kamu ingin tahu rata-rata tinggi setiap kelompok.

Kalau tahu **siapa di kelompok mana**, menghitung rata-ratanya mudah. Kalau tahu rata-ratanya, menentukan kelompok setiap orang mudah. Kamu tidak tahu keduanya. Ayam dan telur.

Jadi mulailah dengan tebakan ngawur. Berdasarkan tebakan itu, bagi orangnya, dan yang di tengah boleh dibagi: 60% di sini, 40% di sana. Hitung ulang rata-ratanya. Bagi lagi. Setiap putaran tidak pernah lebih buruk, dan akhirnya berhenti berubah.`,
    istilah: [
      { awam: 'sebaran yang tersusun dari beberapa Gauss', teknis: 'campuran Gauss (GMM)' },
      { awam: 'menebak keanggotaan, lalu menghitung ulang, berulang', teknis: 'expectation-maximization (EM)' },
      { awam: '60% di sini, 40% di sana', teknis: 'keanggotaan lunak (responsibilities)' },
      { awam: 'satu gundukan kecil di atas setiap titik data', teknis: 'jendela Parzen (KDE)' },
      { awam: 'nilai yang menghukum parameter berlebih', teknis: 'BIC' }
    ],
    uji: [
      'Apa beda EM untuk GMM dengan k-means?',
      'Kenapa log-peluang latih selalu naik kalau awannya ditambah?',
      'Kenapa satu awan bisa menyusut menjadi satu titik?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menjalankan EM, memilih banyak awan dengan BIC, dan tahu kapan memakai Parzen.',
    alat: ['Data tanpa label', 'Python', 'Data baru untuk memeriksa'],
    langkah: [
      { judul: 'Lihat histogramnya',
        isi: `Berapa puncaknya? Itu tebakan awal.` },
      { judul: 'Mulai dari beberapa titik awal',
        isi: `EM bisa berhenti di jawaban setempat. Ambil yang log-peluangnya terbesar.` },
      { judul: 'Batasi simpangannya dari bawah',
        isi: `Supaya tidak ada awan yang runtuh ke satu titik.` },
      { judul: 'Bandingkan beberapa K dengan BIC',
        isi: `Pilih yang terkecil, lalu periksa apakah masuk akal.` },
      { judul: 'Kalau bentuknya aneh, coba Parzen',
        isi: `Pilih lebar jendelanya dengan data yang ditahan.` }
    ],
    cek: [
      'Dijalankan dari beberapa titik awal',
      'Ada batas bawah simpangan',
      'K dipilih tanpa memakai log-peluang latih saja',
      'Kelompoknya tidak langsung dianggap kelas sungguhan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dua kelompok tanpa tanda pengenal',

  konsep: `
**Campuran Gauss**

p(x) = jumlah dari bobot_k × Gauss(x; m_k, C_k), dengan semua bobot berjumlah 1.

**EM**

- **E** — untuk setiap titik, hitung peluang ia milik setiap awan
- **M** — hitung ulang bobot, rata-rata, dan kovarians dengan peluang itu sebagai timbangan

Log-peluangnya dijamin tidak pernah turun, tetapi bisa berhenti di puncak setempat.

**Hubungannya dengan k-means**

k-means adalah EM yang disederhanakan: keanggotaannya keras, dan semua awan bulat berukuran sama. Karena itu k-means kesulitan dengan kelompok yang memanjang, sedangkan GMM tidak.

**Memilih K**

- **BIC** = p × ln n - 2 × log-peluang, dengan p banyak parameter; pilih yang terkecil
- **AIC** = 2p - 2 × log-peluang; hukumannya lebih ringan
- Log-peluang pada data yang ditahan

**Runtuh**

Kalau satu awan memusat di satu titik dan simpangannya menuju nol, puncaknya menuju tak hingga, dan log-peluangnya naik terus. Secara angka itu "terbaik", secara arti tidak berguna. Batas bawah simpangan mencegahnya.

**Jendela Parzen**

Letakkan satu Gauss kecil di setiap titik data, lalu rata-ratakan. Tidak ada anggapan bentuk, tidak ada pelatihan; tetapi semua data harus disimpan, dan lebar jendelanya sangat menentukan. Di dimensi tinggi butuh sangat banyak data.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for k in range(K):                      # M: hitung ulang
    n = sum(b[k] for b in R) + 1e-12
    m = sum(b[k] * x for b, x in zip(R, X)) / n
    v = sum(b[k] * (x - m) ** 2 for b, x in zip(R, X)) / n
    G.append((n / len(X), m, max(lantai, math.sqrt(v))))`,
      penjelasan: `
**Bagian 1**: dari 600 tinggi badan tanpa label, EM menemukan rata-rata 160,2 dan 178,4 (benarnya 160 dan 178) dalam 48 putaran.

**Bagian 2**: 155 cm pasti kelompok pertama. Untuk 171 cm jawabannya 38%, jujur bahwa ia berada di tengah.

**Bagian 3**: log-peluang latih naik terus sampai K = 5, tetapi BIC paling kecil di **K = 2**, sesuai cara datanya dibuat. Pada data baru, K = 3 sedikit lebih baik dari K = 2 (selisih 0,7), terlalu kecil untuk dianggap berarti.

**Bagian 4**: jendela 0,2 terlalu tajam dan jendela 15 meratakan semuanya. Lebar 1 terbaik di antara yang dicoba, tetapi tetap di bawah GMM, karena datanya memang campuran Gauss.

**Bagian 5**: tanpa batas bawah, satu awan runtuh ke simpangan sepersejuta. Log-peluangnya bagus, dan awannya hanya menjelaskan satu orang.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Menaksir sebaran tanpa label: campuran Gauss
# (EM), jendela Parzen, dan memilih K.
# ============================================
import math
import random

r = random.Random(3)
padat = lambda x, m, s: math.exp(-(x - m) ** 2 / (2 * s * s)) / (
    s * math.sqrt(2 * math.pi))
ASLI = [(.6, 160, 6), (.4, 178, 5)]             # bobot, rata, simpangan


def ambil(n):
    h = []
    for _ in range(n):
        _, m, s = r.choices(ASLI, [a[0] for a in ASLI])[0]
        h.append(r.gauss(m, s))
    return h


def em(X, K, putaran=200, seed=0, lantai=.5):
    q = random.Random(seed)
    M = sorted(q.sample(X, K))
    G = [(1 / K, m, 8.0) for m in M]
    L = []
    for _ in range(putaran):
        R, l = [], 0.0
        for x in X:                             # E: siapa pemiliknya?
            p = [w * padat(x, m, s) + 1e-300 for w, m, s in G]
            t = sum(p)
            l += math.log(t)
            R.append([v / t for v in p])
        L.append(l)
        G = []
        for k in range(K):                      # M: hitung ulang
            n = sum(b[k] for b in R) + 1e-12
            m = sum(b[k] * x for b, x in zip(R, X)) / n
            v = sum(b[k] * (x - m) ** 2 for b, x in zip(R, X)) / n
            G.append((n / len(X), m, max(lantai, math.sqrt(v))))
        if len(L) > 1 and L[-1] - L[-2] < 1e-6:
            break
    return G, L


X = ambil(600)
print("1) EM memisahkan dua kelompok tinggi badan")
G, L = em(X, 2)
for (w, m, s), a in zip(sorted(G, key=lambda t: t[1]), ASLI):
    print(f"  bobot {w:.2f} ({a[0]}), rata {m:.1f} ({a[1]}),"
          f" simpangan {s:.1f} ({a[2]})")
print(f"  {len(L)} putaran, log-peluang tidak pernah turun:",
      all(b >= a - 1e-9 for a, b in zip(L, L[1:])))

print("\n2) Keanggotaan lunak")
for x in (155, 168, 171, 185):
    p = [w * padat(x, m, s) for w, m, s in sorted(G, key=lambda t: t[1])]
    print(f"  {x} cm: kelompok pertama {p[0] / sum(p):.0%}")

print("\n3) Berapa kelompok? BIC terkecil yang dipilih")
baru = ambil(600)
for K in (1, 2, 3, 5):
    G, L = max((em(X, K, 100, s) for s in range(3)),
               key=lambda t: t[1][-1])
    bic = (3 * K - 1) * math.log(len(X)) - 2 * L[-1]
    u = sum(math.log(sum(w * padat(x, m, s) for w, m, s in G))
            for x in baru)
    print(f"  K = {K}: log-peluang latih {L[-1]:.1f},"
          f" data baru {u:.1f}, BIC {bic:.1f}")

print("\n4) Jendela Parzen: tanpa menganggap bentuknya Gauss")
for h in (.2, 1, 3, 15):
    u = sum(math.log(sum(padat(x, y, h) for y in X) / len(X) + 1e-300)
            for x in baru)
    print(f"  lebar {h:<4}: log-peluang data baru {u:.1f}")
u = sum(math.log(sum(w * padat(x, m, s) for w, m, s in ASLI))
        for x in baru)
print(f"  sebaran asli : {u:.1f}")

print("\n5) Tanpa lantai simpangan, EM bisa runtuh")
G, L = em(X[:12], 5, 300, 1, 1e-6)
print("  simpangan terkecil:", f"{min(s for _, _, s in G):.1e},",
      f"log-peluang {L[-1]:.0f}")`
  },

  output: `1) EM memisahkan dua kelompok tinggi badan
  bobot 0.59 (0.6), rata 160.2 (160), simpangan 5.6 (6)
  bobot 0.41 (0.4), rata 178.4 (178), simpangan 4.9 (5)
  48 putaran, log-peluang tidak pernah turun: True

2) Keanggotaan lunak
  155 cm: kelompok pertama 100%
  168 cm: kelompok pertama 82%
  171 cm: kelompok pertama 38%
  185 cm: kelompok pertama 0%

3) Berapa kelompok? BIC terkecil yang dipilih
  K = 1: log-peluang latih -2257.1, data baru -2246.3, BIC 4527.0
  K = 2: log-peluang latih -2193.0, data baru -2184.6, BIC 4418.0
  K = 3: log-peluang latih -2191.6, data baru -2183.9, BIC 4434.4
  K = 5: log-peluang latih -2191.1, data baru -2185.9, BIC 4471.8

4) Jendela Parzen: tanpa menganggap bentuknya Gauss
  lebar 0.2 : log-peluang data baru -2234.9
  lebar 1   : log-peluang data baru -2187.3
  lebar 3   : log-peluang data baru -2194.8
  lebar 15  : log-peluang data baru -2392.2
  sebaran asli : -2182.4

5) Tanpa lantai simpangan, EM bisa runtuh
  simpangan terkecil: 1.0e-06, log-peluang -26`,

  proyek: [
    {
      nama: 'Tiga jenis iris tanpa melihat labelnya (praktikum Kecerdasan Buatan)',
      isi: `Bisakah tiga jenis iris ditemukan tanpa label? Untuk catatan ini kujalankan k-means dan GMM pada 150 bunga dari praktikumku, masing-masing dari 20 titik awal, lalu kucocokkan dengan jenis aslinya:

| Cara, 3 kelompok | Cocok dengan jenis asli |
|---|---|
| k-means | 134 dari 150 |
| GMM | **145 dari 150** |

GMM unggul karena kelompok iris memanjang dan miring, dan k-means hanya mengenal kelompok bulat.

Tetapi ada pertanyaan yang lebih penting: dari mana aku tahu kelompoknya **tiga**? Kutanyakan ke BIC:

| Banyak kelompok | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| BIC | 829,4 | **576,0** | 583,2 | 620,0 |

BIC memilih **dua**. Isinya: satu kelompok persis 50 bunga setosa, dan satu lagi gabungan versicolor dan virginica. Itu bukan kesalahan; pada empat ukuran ini, dua jenis itu memang bertumpuk.

Yang kucatat: kelompok yang ditemukan mesin adalah kelompok menurut **bentuk datanya**, bukan menurut nama yang kita punya. Kalau aku tidak tahu ahli botani membedakan tiga jenis, dua adalah jawaban yang wajar.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memilih K dari log-peluang latih.',
      kenapa: 'Nilainya hampir selalu naik kalau K ditambah.',
      benar: 'Pakai BIC atau data yang ditahan.'
    },
    {
      salah: 'Menjalankan EM sekali saja.',
      kenapa: 'Bisa berhenti di jawaban setempat yang buruk.',
      benar: 'Ulangi dari beberapa titik awal.'
    },
    {
      salah: 'Menyebut setiap kelompok sebagai kelas nyata.',
      kenapa: 'Kelompok adalah bentuk data, bukan fakta dunia.',
      benar: 'Periksa dengan orang yang memahami datanya.'
    },
    {
      salah: 'Membiarkan simpangan menuju nol.',
      kenapa: 'Log-peluangnya melambung tanpa arti.',
      benar: 'Beri batas bawah atau tambahkan sedikit pada diagonal kovarians.'
    }
  ],

  analogi: `Bayangkan dua **pengeras suara** di ruangan gelap, dan kamu berjalan sambil mencatat kerasnya bunyi.

Kamu tidak tahu letaknya. Tebak dulu, lalu untuk setiap catatan, perkirakan berapa bagian bunyinya datang dari pengeras kiri dan kanan. Dari pembagian itu, perbaiki tebakan letaknya. Ulangi. Kalau kamu menganggap ada **sepuluh** pengeras, kamu selalu bisa menjelaskan catatanmu lebih rapi, termasuk batuk seseorang yang kamu anggap pengeras kesebelas.`,

  latihan: [
    'Mulai EM dengan kedua rata-rata sama persis. Apa yang terjadi, dan kenapa?',
    'Hitung BIC untuk K = 2 dengan tangan dari log-peluang di keluaran program.',
    'Pakai GMM program untuk menandai tinggi yang tidak wajar. Berapa ambangmu?',
    'Pilih lebar jendela Parzen dengan membagi data latih menjadi dua.'
  ]
});

/* ============================================================
   TAMBAHAN 26 Desember 2026 — pendekatan sintaktik, graf, dan
   pemetaan asosiatif linear disebut di deskripsi resmi
   Kurikulum 2021 tetapi belum ada di sini. Rujukan: K. S. Fu,
   Syntactic Pattern Recognition and Applications; Schalkoff,
   Pattern Recognition: Statistical, Structural and Neural
   Approaches. Tata bahasa dan pengurai dibahas lebih dalam di
   Teori Bahasa dan Otomata.
   ============================================================ */

TOPICS.push({
  id: 'pola-sintaktik',
  judul: 'Pengenalan Pola Sintaktik & Struktural',
  kategori: 'pola',
  tag: ['sintaktik', 'struktural', 'tata bahasa', 'kode rantai', 'CYK', 'pencocokan graf', 'pemetaan asosiatif linear'],
  ringkas: 'Sebagian pola tidak dikenali dari angka-angkanya, melainkan dari susunannya. Bentuk dibaca sebagai kalimat, benda dibaca sebagai graf.',

  fungsi: `**Mengenali pola yang maknanya ada pada susunan bagian-bagiannya.**

Terpakai di:

- **Sinyal jantung** — gelombang harus muncul dalam urutan tertentu
- **Tulisan dan rumus** — huruf dan simbol yang tersusun
- **Molekul** — atom sebagai simpul, ikatan sebagai garis
- **Diagram** — membaca bagan alir dari gambar`,

  feynman: {
    inti: `Kata "kasur rusak" dan "rusak kasur" terdiri dari huruf yang sama. Kalau kamu hanya **menghitung** hurufnya, keduanya kembar. Yang membedakan adalah urutannya.

Pengenalan pola statistis menghitung: seberapa panjang, seberapa gelap, berapa rata-ratanya. Pengenalan sintaktik bertanya: **bagian apa menyambung ke bagian apa?**

Rumah punya atap di atas dinding. Kalau dindingnya di atas atap, semua bagiannya lengkap, tetapi itu bukan rumah.`,
    istilah: [
      { awam: 'potongan terkecil penyusun pola', teknis: 'primitif' },
      { awam: 'aturan menyusun potongan menjadi pola', teknis: 'tata bahasa (grammar)' },
      { awam: 'arah garis tepi yang ditulis berurutan', teknis: 'kode rantai (chain code)' },
      { awam: 'mencari pasangan simpul yang paling cocok', teknis: 'pencocokan graf' },
      { awam: 'menyimpan pasangan dalam satu matriks', teknis: 'pemetaan asosiatif linear' }
    ],
    uji: [
      'Kapan menghitung ciri tidak cukup dan susunannya perlu dibaca?',
      'Bagaimana mengenali pola yang sedikit rusak?',
      'Kenapa masukan yang mirip mengacaukan pemetaan asosiatif?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengubah kontur menjadi kata, memeriksanya dengan tata bahasa, dan membandingkan dua bentuk sebagai graf.',
    alat: ['NetworkX untuk graf', 'Kertas untuk menulis tata bahasa', 'Python'],
    langkah: [
      { judul: 'Pilih primitifnya',
        isi: `Garis lurus, belokan, puncak, atau simpul.` },
      { judul: 'Ubah pola menjadi kata atau graf',
        isi: `Mulai dari titik yang disepakati.` },
      { judul: 'Tulis aturannya',
        isi: `Dari contoh yang benar dan yang salah.` },
      { judul: 'Uraikan',
        isi: `Diterima atau ditolak, dan di bagian mana.` },
      { judul: 'Beri kelonggaran',
        isi: `Hitung perbaikan paling sedikit untuk pola yang rusak.` }
    ],
    cek: [
      'Titik awal kontur selalu ditentukan dengan cara sama',
      'Ada contoh yang harus ditolak',
      'Pola rusak mendapat jawaban terdekat, bukan galat',
      'Tata bahasanya tidak menerima segalanya'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — detak jantung yang kehilangan satu gelombang',

  konsep: `
**Empat pendekatan**

| Pendekatan | Pola dianggap sebagai |
|---|---|
| statistis | titik di ruang ciri |
| sintaktik | kalimat dari sebuah tata bahasa |
| jaringan saraf | masukan yang dipetakan ke jawaban |
| logika samar | anggota dengan derajat tertentu |

Yang pertama dibahas di topik-topik lain mata kuliah ini, yang ketiga di Jaringan Syaraf Tiruan, yang keempat di Neuro Fuzzy.

**Dari bentuk ke kata**

Kode rantai berjalan menyusuri tepi dan mencatat arahnya. Kotak berukuran apa pun menjadi "kanan sekian, bawah sekian, kiri sekian, atas sekian". Ukurannya berubah, **bentuk kalimatnya** tetap.

**Menguraikan**

Algoritma CYK memeriksa semua cara memotong kata, dari yang pendek ke yang panjang, dan mencatat bagian mana yang bisa dibentuk oleh aturan mana. Kelebihannya dibanding pengklasifikasi biasa: saat ditolak, kamu bisa melihat **di mana** kalimatnya patah.

**Pola yang rusak**

Tata bahasa itu kaku: satu primitif salah, langsung ditolak. Obatnya menghitung jumlah perbaikan paling sedikit (jarak sunting), atau memberi peluang pada setiap aturan.

**Graf**

Huruf H tetap H walaupun diputar, karena yang dibandingkan adalah siapa tersambung ke siapa. Mencocokkan graf secara persis mahal: contoh di sini mencoba semua urutan simpul, dan itu hanya masuk akal untuk graf kecil.

**Pemetaan asosiatif linear**

Ini jaringan saraf paling sederhana untuk mengingat pasangan: jumlahkan y·xᵀ dari semua pasangan ke dalam satu matriks W, lalu ingat dengan W·x. Sempurna kalau masukannya saling tegak lurus; kalau mirip, ingatannya bercampur. Versi yang bisa memperbaiki dirinya ada di Jaringan Hopfield.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for A, L in ATURAN.items():
    if any(B in kiri and C in kanan for B, C in L):
        T[i][p - 1].add(A)`,
      penjelasan: `
**Bagian 1**: kotak 3 × 2 dan 5 × 2 menghasilkan kata yang berbeda panjangnya tetapi sama susunannya. "kkbkbiiiaa" jumlah hurufnya sama dengan kotak, tetapi ditolak.

**Bagian 2**: tiga detak normal diterima. Detak kedua yang **kehilangan gelombang P** ditolak, begitu juga gelombang tajam yang muncul dua kali. Menghitung jumlah detaknya saja tidak akan menemukan keduanya.

**Bagian 3**: bentuk yang meleset satu langkah tetap dikenali. Perhatikan baris kedua: huruf L dan tangga sama-sama berjarak 1. Jawabannya L hanya karena ia diperiksa lebih dulu, dan program yang jujur seharusnya berkata "ragu".

**Bagian 4**: H yang simpulnya diberi nomor lain berjarak **0** dari H. Tanpa palang, jaraknya 1, masih yang terdekat.

**Bagian 5**: masukan tegak lurus diingat sempurna. Masukan yang mirip membuat jawaban pertama bocor 0,8 ke jawaban kedua.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Pengenalan pola sintaktik: bentuk dibaca
# sebagai kalimat, benda dibaca sebagai graf.
# ============================================
from itertools import permutations

ARAH = {(1, 0): "k", (0, 1): "b", (-1, 0): "i", (0, -1): "a"}


def baca(titik):
    """Kontur menjadi kata: kanan, bawah, kiri, atas."""
    return "".join(ARAH[c - a, d - b] for (a, b), (c, d) in
                   zip(titik, titik[1:] + titik[:1]))


def keliling(w, h):
    return ([(x, 0) for x in range(w)] + [(w, y) for y in range(h)]
            + [(x, h) for x in range(w, 0, -1)]
            + [(0, y) for y in range(h, 0, -1)])


print("1) Kontur sebagai kata")
print("   kotak 3 x 2:", baca(keliling(3, 2)))
print("   kotak 5 x 2:", baca(keliling(5, 2)))


def kotak(s):                         # k^n b^m i^n a^m
    n = len(s) - len(s.lstrip("k"))
    m = len(s) // 2 - n
    return m > 0 < n and s == "k" * n + "b" * m + "i" * n + "a" * m


for s in ("kkkbbiiiaa", "kkbkbiiiaa"):
    print(f"   {s}: {'kotak' if kotak(s) else 'bukan kotak'}")

# Tata bahasa detak: (naik turun)-kecil, lalu tajam, lalu lebar.
ATURAN = {"Detak": [("P", "Sisa")], "Sisa": [("QRS", "T")],
          "P": [("n", "t")], "QRS": [("N", "J")], "T": [("n2", "t2")],
          "n2": [("n", "n")], "t2": [("t", "t")],
          "Irama": [("Detak", "Irama"), ("P", "Sisa")]}
AKHIR = {"n": "n", "t": "t", "N": "N", "J": "J"}


def cyk(s, awal="Irama"):
    n = len(s)
    T = [[{k for k, v in AKHIR.items() if v == s[i]} if j == 0 else set()
          for j in range(n)] for i in range(n)]
    for p in range(2, n + 1):
        for i in range(n - p + 1):
            for q in range(1, p):
                for A, L in ATURAN.items():
                    if any(B in T[i][q - 1] and C in T[i + q][p - q - 1]
                           for B, C in L):
                        T[i][p - 1].add(A)
    return awal in T[0][n - 1]


print("\n2) Tata bahasa detak (n t kecil, N J tajam)")
for nama, s in (("satu detak", "ntNJnntt"), ("tiga detak", "ntNJnntt" * 3),
                ("P hilang", "ntNJnntt" + "NJnntt"),
                ("tajam ganda", "ntNJNJnntt")):
    print(f"   {nama:<12}: {'sah' if cyk(s) else 'DITOLAK'}")


def sunting(a, b):
    L = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        K = [i]
        for j, y in enumerate(b, 1):
            K.append(min(L[j] + 1, K[-1] + 1, L[j - 1] + (x != y)))
        L = K
    return L[-1]


print("\n3) Bentuk yang sedikit rusak: kesalahan paling sedikit")
CONTOH = {"kotak": "kkkbbbiiiaaa", "huruf L": "kbbkkbiiiaaa",
          "tangga": "kbkbkbiiiaaa"}
for s in ("kkkbbiiiaaa", "kbbkbiiiaaa", "kbkbkbiiaaa"):
    J = {k: sunting(s, v) for k, v in CONTOH.items()}
    print(f"   {s:<12} -> {min(J, key=J.get):<8}", J)

print("\n4) Huruf sebagai graf (simpul dan garis)")
HURUF = {"A": "12 13 24 35 23".split(),
         "H": "12 23 45 56 25".split(),
         "E": "12 23 14 25 36".split()}


def beda(a, b):
    """Garis yang tidak berpasangan pada pencocokan terbaik."""
    n = max(int(c) for e in a + b for c in e)
    B = {frozenset(map(int, e)) for e in b}
    return min(len({frozenset(p[int(c) - 1] for c in e) for e in a} ^ B)
               for p in permutations(range(1, n + 1)))


diputar = "65 54 32 21 52".split()    # H dengan simpul diberi nomor lain
rusak = "12 23 45 56".split()         # H tanpa palang
for nama, g in (("H diputar", diputar), ("H tanpa palang", rusak)):
    print(f"   {nama:<15}", {k: beda(g, v) for k, v in HURUF.items()})

print("\n5) Pemetaan asosiatif linear: W = jumlah y x^T")


def ingat(P):
    W = [[sum(y[i] * x[j] for x, y in P) for j in range(4)]
         for i in range(2)]
    return [[round(sum(w * v for w, v in zip(b, x)), 2) for b in W]
            for x, _ in P]


print("   masukan tegak lurus:", ingat([((1, 0, 0, 0), (1, 0)),
                                       ((0, 1, 0, 0), (0, 1))]))
print("   masukan mirip      :", ingat([((1, 0, 0, 0), (1, 0)),
                                       ((.8, .6, 0, 0), (0, 1))]))`
  },

  output: `1) Kontur sebagai kata
   kotak 3 x 2: kkkbbiiiaa
   kotak 5 x 2: kkkkkbbiiiiiaa
   kkkbbiiiaa: kotak
   kkbkbiiiaa: bukan kotak

2) Tata bahasa detak (n t kecil, N J tajam)
   satu detak  : sah
   tiga detak  : sah
   P hilang    : DITOLAK
   tajam ganda : DITOLAK

3) Bentuk yang sedikit rusak: kesalahan paling sedikit
   kkkbbiiiaaa  -> kotak    {'kotak': 1, 'huruf L': 3, 'tangga': 2}
   kbbkbiiiaaa  -> huruf L  {'kotak': 3, 'huruf L': 1, 'tangga': 1}
   kbkbkbiiaaa  -> tangga   {'kotak': 3, 'huruf L': 3, 'tangga': 1}

4) Huruf sebagai graf (simpul dan garis)
   H diputar       {'A': 2, 'H': 0, 'E': 2}
   H tanpa palang  {'A': 3, 'H': 1, 'E': 3}

5) Pemetaan asosiatif linear: W = jumlah y x^T
   masukan tegak lurus: [[1, 0], [0, 1]]
   masukan mirip      : [[1.0, 0.8], [0.8, 1.0]]`,

  proyek: [
    {
      nama: 'Pemformat situs ini adalah pengurai kecil',
      isi: `Teks yang kamu baca ditulis dengan tanda sederhana, lalu diubah menjadi HTML oleh satu fungsi di situs ini. Setelah belajar topik ini, aku melihatnya dengan cara lain: ia **mengenali pola sintaktik** pada setiap blok teks.

Aturannya hanya lima: kalau semua baris diawali tanda hubung, itu daftar; kalau diawali angka dan titik, daftar bernomor; kalau baris keduanya garis pemisah, tabel; di luar itu paragraf; dan di dalamnya ada tebal, miring, serta kode.

Untuk catatan ini kuhitung apa saja yang ia kenali di penjelasan 415 topik:

| Pola | Banyaknya |
|---|---|
| paragraf | 18.467 |
| daftar | 1.711 |
| tabel | 624 |
| daftar bernomor | 50 |

Kelemahannya persis seperti Bagian 2, tetapi terbalik. Tata bahasa yang baik **menolak** kalimat yang rusak. Pemformatku tidak pernah menolak: tabel yang garis pemisahnya salah ketik diam-diam menjadi paragraf penuh garis tegak.

Karena itu ada program pemeriksa terpisah yang mencari sisa tanda di hasilnya. Sekarang aku paham kenapa program itu perlu ada: ia mengerjakan bagian "ditolak" yang tidak dimiliki pengurainya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai tata bahasa untuk pola yang berisik',
      kenapa: 'Satu primitif salah, semuanya ditolak.',
      benar: 'Izinkan perbaikan, atau pakai peluang.'
    },
    {
      salah: 'Lupa menyamakan titik awal kontur',
      kenapa: 'Bentuk yang sama menghasilkan kata berbeda.',
      benar: 'Mulai dari sudut kiri atas, atau pilih putaran terkecil.'
    },
    {
      salah: 'Menulis aturan yang terlalu longgar',
      kenapa: 'Semuanya diterima.',
      benar: 'Uji dengan contoh yang harus ditolak.'
    },
    {
      salah: 'Mencocokkan graf besar dengan mencoba semua urutan',
      kenapa: 'Sepuluh simpul saja sudah 3,6 juta kemungkinan.',
      benar: 'Pakai ciri simpul untuk memangkas, atau cara hampiran.'
    }
  ],

  analogi: `Resep dan daftar belanja memuat bahan yang sama. Dari daftar belanja kamu tahu **apa** saja; dari resep kamu tahu **urutannya**. Tepung yang dituang setelah kuenya matang bukan kue.`,

  latihan: [
    'Tulis kata untuk segitiga siku-siku dengan arah serong ditambahkan.',
    'Tambahkan aturan yang menerima detak tanpa T, lalu uji akibatnya.',
    'Gambar huruf F dan P sebagai graf. Berapa bedanya?',
    'Hitung W untuk pasangan (1,1)→1 dan (1,−1)→−1, lalu coba ingat keduanya.'
  ]
});

TOPICS.push({
  id: 'pola-eigenface',
  judul: 'Eigenface, Verifikasi & Menggabungkan Pengklasifikasi',
  kategori: 'pola',
  tag: [
    'eigenface',
    'PCA',
    'pengenalan wajah',
    'biometrik',
    'verifikasi',
    'identifikasi',
    'kurva DET',
    'fusi',
    'voting'
  ],
  ringkas: 'Mengenali pola berdimensi besar lewat beberapa angka saja, dan menggabungkan beberapa penilai yang lemah.',
  fungsi: `**Merangkai semua bagian mata kuliah ini menjadi satu sistem utuh.**

Terpakai di:

- **Membuka ponsel dengan wajah atau jari**
- **Presensi** — satu orang di antara ratusan
- **Pemeriksaan mutu** — bandingkan dengan "bentuk normal"
- **Skripsi** — PCA ditambah tetangga terdekat adalah pembanding klasik`,
  feynman: {
    inti: `Menggambarkan wajah teman tidak butuh sejuta titik. Cukup: "seperti **wajah rata-rata**, hanya hidungnya lebih mancung sedikit dan dahinya lebih lebar."

**Eigenface** adalah daftar "perbedaan yang paling sering ada" itu. Setiap wajah menjadi beberapa angka: berapa banyak dari perbedaan pertama, kedua, dan seterusnya.

**Verifikasi**: "Aku Budi." Benarkah? Bandingkan dengan satu orang. **Identifikasi**: "Siapa ini?" Bandingkan dengan **semua** orang, dan peluang salahnya ikut berlipat.`,
    istilah: [
      {
        awam: 'wajah rata-rata',
        teknis: 'mean face'
      },
      {
        awam: 'perbedaan yang paling sering ada',
        teknis: 'komponen utama (eigenface)'
      },
      {
        awam: 'beberapa angka per wajah',
        teknis: 'bobot proyeksi'
      },
      {
        awam: '"benarkah kamu Budi?"',
        teknis: 'verifikasi 1:1'
      },
      {
        awam: '"siapa ini?"',
        teknis: 'identifikasi 1:N'
      },
      {
        awam: 'beberapa juri memilih',
        teknis: 'fusi keputusan'
      }
    ],
    uji: [
      'Kenapa identifikasi jauh lebih sulit daripada verifikasi?',
      'Kenapa tiga penilai yang selalu salah di tempat yang sama tidak menolong?',
      'Apa yang dilakukan sistem kalau wajahnya tidak ada di daftar?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung komponen utama tanpa pustaka, dan menjelaskan kenapa peluang salah naik bersama jumlah orang.',
    alat: [
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Kumpulkan beberapa gambar per orang',
        isi: 'Pencahayaan dan sudut berbeda. Pisahkan sebagian untuk uji.'
      },
      {
        judul: 'Kurangi rata-ratanya',
        isi: 'Semua perhitungan dilakukan pada selisihnya.'
      },
      {
        judul: 'Cari komponen utamanya',
        isi: 'Pakai iterasi pangkat: kalikan berulang dan normalkan.'
      },
      {
        judul: 'Proyeksikan',
        isi: 'Setiap gambar menjadi beberapa angka.'
      },
      {
        judul: 'Cari tetangga terdekat',
        isi: 'Beri ambang, supaya orang asing ditolak.'
      },
      {
        judul: 'Hitung peluang salah untuk 1:N',
        isi: '1 − (1 − FAR)ᴺ.'
      },
      {
        judul: 'Gabungkan tiga penilai',
        isi: 'Bandingkan yang saling bebas dan yang saling meniru.'
      }
    ],
    cek: [
      'Rekonstruksi dari beberapa komponen masih dikenali',
      'Orang asing ditolak',
      'Penilai gabungan lebih baik hanya kalau salahnya berbeda-beda'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Rangkaian sistem pengenalan pola**

- Akuisisi → praproses → ekstraksi ciri → klasifikasi → keputusan (terima, tolak, atau tanya manusia)

**Eigenface (Turk dan Pentland, 1991)**

- Gambar 100 × 100 adalah titik di ruang berdimensi 10.000
- Dengan 50 foto, hanya ada paling banyak 49 komponen yang berarti
- **Triknya**: hitung matriks 50 × 50 (AAᵀ), bukan 10.000 × 10.000

Kelemahannya: perbedaan terbesar sering berasal dari **cahaya**, bukan orangnya. **Fisherface** (LDA) mencari arah yang memisahkan orang. Sekarang dipakai jaringan saraf yang mengubah wajah menjadi vektor (*embedding*), tetapi langkah sesudahnya sama: bandingkan jarak.

**Mengukur biometrik**

| Ukuran | Arti |
|---|---|
| FAR | orang salah diterima |
| FRR | orang benar ditolak |
| EER | titik saat keduanya sama |
| FTE | gagal didaftarkan, misalnya sidik jari aus |

**Dari 1:1 ke 1:N**: dengan FAR 0,1% dan 1000 orang, peluang ada yang salah cocok sekitar 63%.

**Menggabungkan**

- Di tingkat **ciri**, **skor**, atau **keputusan**
- Suara terbanyak menolong kalau setiap penilai lebih baik dari asal tebak **dan** kesalahannya berbeda

**Etika**: data biometrik termasuk data pribadi **spesifik** di UU PDP (UU 27/2022). Wajah yang bocor tidak bisa diganti seperti kata sandi. Simpan templatnya, bukan fotonya, dan sediakan pilihan lain.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `far = 0.001
for n in (1, 100, 1000, 10000):
    print("%6d orang: peluang ada yang salah cocok %.1f%%" % (n, (1 - (1 - far) ** n) * 100))`,
      penjelasan: `Sistem yang sama, dengan ketelitian yang sama. Sebagai kunci ponsel ia sangat baik, sebagai pencari orang di kota ia hampir selalu menemukan "seseorang".

Rumusnya menganggap setiap perbandingan saling bebas. Kenyataannya tidak persis begitu, tetapi arahnya tetap benar.

Karena itu hasil identifikasi harus diperlakukan sebagai **daftar kandidat** untuk diperiksa manusia, bukan bukti.`
    }
  ],
  kode: {
    python: String.raw`import math
import random
random.seed(11)

# ---------- "Wajah" 12 x 8 buatan ----------
B, K = 8, 12
def wajah(orang, derau=0.25):
    lebar, mata, mulut, alis = orang
    cahaya = random.uniform(-0.3, 0.3); g = []
    for b in range(B):
        for k in range(K):
            v = 1.0 if ((k - 5.5) / lebar) ** 2 + ((b - 3.5) / 4) ** 2 <= 1 else 0.0
            if b == 3 and abs(abs(k - 5.5) - mata) < 0.6: v = -1.0
            if b == 6 and abs(k - 5.5) < mulut: v = -1.0
            if b == 1 and abs(abs(k - 5.5) - mata) < alis: v = -0.6
            g.append(v + cahaya + random.gauss(0, derau))
    return g
ORANG = {"P": (5.5, 2, 1, 1), "Q": (4.0, 2, 2, 0.6), "R": (5.5, 3, 2, 0.6), "S": (4.5, 1, 1, 1.2), "T": (6.0, 2, 3, 0.2)}
latih = [(n, wajah(o)) for n, o in ORANG.items() for _ in range(5)]
uji = [(n, wajah(o)) for n, o in ORANG.items() for _ in range(40)]
D = B * K
rata = [sum(g[i] for _, g in latih) / len(latih) for i in range(D)]
A = [[v - m for v, m in zip(g, rata)] for _, g in latih]
dot = lambda a, b: sum(x * y for x, y in zip(a, b))

# ---------- Komponen utama lewat matriks kecil 25 x 25 ----------
S = [[dot(a, b) for b in A] for a in A]
total, U, ragam = sum(S[i][i] for i in range(len(S))), [], []
for _ in range(8):
    v = [random.random() for _ in S]
    for _ in range(300):
        v = [dot(r, v) for r in S]; n = math.sqrt(dot(v, v)); v = [x / n for x in v]
    l = dot(v, [dot(r, v) for r in S])
    S = [[s - l * v[i] * v[j] for j, s in enumerate(r)] for i, r in enumerate(S)]
    u = [sum(v[i] * A[i][d] for i in range(len(A))) for d in range(D)]
    n = math.sqrt(dot(u, u)); U.append([x / n for x in u]); ragam.append(l / total)
kode = lambda g, k: [dot([v - m for v, m in zip(g, rata)], u) for u in U[:k]]

print("== Dari %d piksel menjadi beberapa angka ==" % D)
print("komponen  ragam terkumpul  benar dikenali")
for k in (1, 2, 4, 8):
    DB = [(n, kode(g, k)) for n, g in latih]
    benar = sum(min(DB, key=lambda t: math.dist(t[1], c))[0] == n for n, c in ((n, kode(g, k)) for n, g in uji))
    print("%8d %15.0f%% %14.0f%%" % (k, sum(ragam[:k]) * 100, benar / len(uji) * 100))

# ---------- Orang asing ----------
def sisa(g):                                            # seberapa jauh dari "ruang wajah" yang dikenal
    c = kode(g, 8); d = [v - m for v, m in zip(g, rata)]
    return math.sqrt(max(0, dot(d, d) - dot(c, c)))
def skor(g): return min(math.dist(kode(g, 8), t) for t in (kode(x, 8) for _, x in latih)) + sisa(g)
asing = [wajah((3.0, 1, 3, 2.0)) for _ in range(40)]
batas = sorted(skor(g) for _, g in uji[::2])[95]
print("\nambang dari orang terdaftar: %.2f | orang asing ditolak: %d dari 40" % (batas, sum(skor(g) > batas for g in asing)))
print("orang terdaftar yang ikut tertolak: %d dari 100" % sum(skor(g) > batas for _, g in uji[1::2]))

# ---------- Tiga juri ----------
def gabung(ikut, n=20000):
    """Tiap juri benar 80%. 'ikut' = peluang juri 2 dan 3 sekadar meniru juri 1."""
    b = 0
    for _ in range(n):
        j = [random.random() < 0.8]
        j += [j[0] if random.random() < ikut else random.random() < 0.8 for _ in range(2)]
        b += sum(j) >= 2
    return b / n * 100
print("\n== Suara terbanyak dari tiga juri yang masing-masing 80% benar ==")
for i in (0, 0.5, 1): print("meniru %3d%%: %.1f%%" % (i * 100, gabung(i)))`
  },
  output: `== Dari 96 piksel menjadi beberapa angka ==
komponen  ragam terkumpul  benar dikenali
       1              34%             63%
       2              57%             88%
       4              78%            100%
       8              89%            100%

ambang dari orang terdaftar: 4.60 | orang asing ditolak: 40 dari 40
orang terdaftar yang ikut tertolak: 12 dari 100

== Suara terbanyak dari tiga juri yang masing-masing 80% benar ==
meniru   0%: 89.3%
meniru  50%: 82.5%
meniru 100%: 80.2%`,
  proyek: [
    {
      nama: 'Sembilan puluh enam menjadi delapan (percobaan untuk catatan ini)',
      isi: `Aku membuat "wajah" 12 × 8 piksel buatan supaya tidak perlu memakai foto siapa pun. Itu keputusan sadar: foto teman untuk percobaan tetaplah data biometrik mereka.

Bagian yang paling mengubah cara pikirku adalah juri. Tiga penilai yang bebas jelas lebih baik daripada satu. Tetapi kalau dua di antaranya hanya meniru, hasilnya kembali seperti satu orang. Itu juga berlaku untuk kelompok tugas.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Selalu mengembalikan nama terdekat.',
      kenapa: 'Orang asing pun punya tetangga terdekat.',
      benar: 'Beri ambang dan jawaban "tidak dikenal".'
    },
    {
      salah: 'Menguji dengan foto dari sesi pemotretan yang sama.',
      kenapa: 'Yang dikenali bisa jadi cahaya dan latarnya.',
      benar: 'Uji dengan hari, tempat, dan kamera yang berbeda.'
    },
    {
      salah: 'Menggabungkan tiga model yang dilatih dengan data dan ciri yang sama.',
      kenapa: 'Mereka salah di tempat yang sama.',
      benar: 'Bedakan cirinya, datanya, atau jenis modelnya.'
    }
  ],
  analogi: `Tukang jahit yang berpengalaman tidak mencatat bentuk badanmu titik demi titik. Ia punya pola ukuran M di kepala, lalu mencatat "bahu tambah dua, lengan kurang satu". Itulah proyeksi ke eigenface.

Kalau ia ditanya "apakah ini celana Pak Tono?", ia hampir pasti benar. Kalau ditanya "celana siapa ini, dari seluruh kota?", ia akan menemukan banyak yang cocok.`,
  latihan: [
    'Hitung FAR yang dibutuhkan supaya peluang salah cocok di antara 10.000 orang di bawah 1%.',
    'Hitung peluang suara terbanyak benar untuk tiga juri 80% yang bebas, dengan tangan.',
    'Buang komponen pertama lalu ukur lagi. Kapan itu justru menolong?',
    'Rancang jalan keluar untuk orang yang sidik jarinya tidak terbaca.'
  ]
});
