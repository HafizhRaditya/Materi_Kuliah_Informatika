/* ============================================================
   citra-digital.js — materi Pengolahan Citra Digital
   (IF21A03, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - Gonzalez & Woods, Digital Image Processing
     - Szeliski, Computer Vision: Algorithms and Applications
     - Otsu (1979), "A Threshold Selection Method from
       Gray-Level Histograms"
     - Canny (1986), "A Computational Approach to Edge
       Detection"

   Ruang warna, format berkas, dan kompresi (DCT, PSNR) sudah
   dibahas di Teknologi Multimedia; CNN di Kecerdasan Buatan.

   Semua contoh ditulis dengan Python murni pada gambar kecil
   buatan, supaya bisa dijalankan tanpa memasang pustaka. Isi
   `output` disalin dari hasil eksekusinya. Percobaan di "Dari
   Proyekku" dijalankan untuk catatan ini memakai dataset
   batu-gunting-kertas dari praktikum Kecerdasan Buatan yang
   diperkecil dan dijadikan abu-abu; percobaan itu bukan bagian
   dari tugas aslinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Transformasi Geometri, Interpolasi & Hough
   - Tekstur GLCM, Watershed & Wavelet
   ============================================================ */

TOPICS.push({
  id: 'citra-histogram',
  judul: 'Operasi Titik & Histogram',
  kategori: 'citra',
  tag: ['histogram', 'kontras', 'ekualisasi', 'gamma', 'abu-abu', 'persentil', 'operasi titik'],
  ringkas: 'Histogram menghitung berapa banyak piksel di setiap tingkat terang; dari situ kontras bisa diperbaiki dengan peregangan, ekualisasi, atau gamma, masing-masing dengan akibatnya sendiri.',

  fungsi: `**Memperbaiki terang dan kontras gambar dengan mengubah setiap piksel menurut satu tabel.**

Terpakai di:

- **Foto berkabut atau gelap** — memperjelas sebelum dibaca manusia
- **Rontgen dan citra satelit** — detail yang tersembunyi di rentang sempit
- **Praproses** — menyamakan pencahayaan sebelum dikenali mesin
- **Kamera** — histogram di layar untuk memeriksa pencahayaan`,

  feynman: {
    inti: `Bayangkan sebuah gedung bertingkat 256 lantai. Lantai 0 gelap total, lantai 255 terang benderang. Setiap piksel menghuni satu lantai.

Pada foto berkabut, semua penghuni **berdesakan di lantai 90 sampai 150**, dan sisanya kosong. Mereka sulit dibedakan karena terlalu dekat.

**Peregangan** menyebarkan mereka: penghuni terendah turun ke lantai 0, tertinggi naik ke 255, sisanya mengikuti dengan jarak yang sama. **Ekualisasi** lebih adil terhadap keramaian: lantai yang penuh diberi ruang lebih luas. Tidak ada penghuni baru yang datang, jadi keterangannya tidak bertambah; hanya lebih mudah dilihat.`,
    istilah: [
      { awam: 'jumlah penghuni tiap lantai', teknis: 'histogram' },
      { awam: 'menyebarkan dengan jarak yang sama', teknis: 'peregangan kontras' },
      { awam: 'memberi ruang lebih untuk lantai yang ramai', teknis: 'ekualisasi histogram' },
      { awam: 'menerangkan bagian gelap tanpa menggeser hitam dan putih', teknis: 'koreksi gamma' },
      { awam: 'satu tabel untuk semua piksel', teknis: 'operasi titik (lookup table)' }
    ],
    uji: [
      'Kenapa ekualisasi tidak menambah keterangan pada gambar?',
      'Kenapa satu piksel hitam bisa menggagalkan peregangan?',
      'Kenapa hijau terlihat lebih terang daripada biru?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membaca histogram dan memilih perbaikan kontras yang sesuai.',
    alat: ['Python', 'OpenCV atau Pillow untuk pekerjaan nyata', 'Beberapa foto gelap dan berkabut'],
    langkah: [
      { judul: 'Ubah ke abu-abu',
        isi: `Pakai bobot 0,299 merah, 0,587 hijau, dan 0,114 biru, tidak dirata-ratakan biasa.` },
      { judul: 'Gambar histogramnya',
        isi: `Menumpuk di kiri berarti gelap, di kanan berarti terang, dan sempit berarti kontrasnya rendah.` },
      { judul: 'Regangkan dengan persentil',
        isi: `Pakai persentil 1 dan 99 sebagai batas, supaya beberapa piksel rusak tidak menentukan hasilnya.` },
      { judul: 'Coba ekualisasi lokal',
        isi: `Untuk foto dengan bagian gelap dan terang sekaligus, CLAHE bekerja per petak dan membatasi penguatannya.` },
      { judul: 'Bandingkan berdampingan',
        isi: `Periksa derau dan pita-pita warna yang muncul. Kontras yang tinggi belum tentu gambar yang baik.` }
    ],
    cek: [
      'Histogram sebelum dan sesudah dibandingkan',
      'Nilai di luar 0–255 dipotong, tidak berputar',
      'Batas peregangan memakai persentil',
      'Tabel yang sama dipakai untuk semua gambar yang akan dibandingkan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — satu tabel untuk semua piksel',

  konsep: `
**Citra digital**

Kisi angka hasil dua pembulatan: **pencuplikan** (berapa banyak piksel) dan **kuantisasi** (berapa banyak tingkat terang). Citra abu-abu 8 bit punya 256 tingkat.

**Operasi titik**

Nilai baru hanya bergantung pada nilai lama piksel itu sendiri, tidak pada tetangganya. Karena cuma ada 256 masukan yang mungkin, hasilnya cukup dihitung sekali dalam **tabel** berisi 256 angka.

- **Negatif** — 255 − v
- **Peregangan** — (v − min) · 255 / (maks − min)
- **Gamma** — 255 · (v / 255)^γ; γ kurang dari 1 menerangkan bagian gelap
- **Ambang** — 0 atau 255

**Ekualisasi histogram**

Nilai baru = 255 × bagian piksel yang nilainya **sama atau lebih gelap**. Tabelnya adalah histogram kumulatif. Hasilnya mendekati rata, tetapi tidak persis, karena satu tingkat tidak bisa dipecah menjadi dua.

**Kapan ekualisasi merugikan**

Kalau sebagian besar gambar adalah latar polos, latar itu menguasai histogram. Ruang yang tersisa untuk objeknya menjadi sempit. Derau di daerah polos juga ikut diperkuat.

**Terang menurut mata**

Mata paling peka terhadap hijau dan paling kurang peka terhadap biru. Itulah sebabnya bobot abu-abunya tidak sama.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`h, kum, tabel = histogram(citra), 0, []
for v in range(256):
    kum += h[v]                          # piksel <= v
    tabel.append(round(255 * kum / (T * L)))
hasil = [[tabel[v] for v in baris] for baris in citra]`,
      penjelasan: `
**Bagian 1**: kontras (simpangan baku) naik dari 10,9 menjadi 46,4 dengan peregangan dan 73,6 dengan ekualisasi. Tetapi **entropinya tidak naik**: 5,47 tetap 5,47, dan ekualisasi malah turun ke 5,44 karena 60 tingkat bergabung menjadi 52. Keterangannya tidak bertambah.

**Bagian 2**: dengan dua piksel rusak bernilai 0 dan 255, peregangan min–maks tidak melakukan apa-apa; kontrasnya tetap 11,3. Dengan persentil, hasilnya 57,7.

**Bagian 3**: gamma 0,5 menaikkan nilai gelap 64 menjadi 128, sedangkan nilai terang 192 hanya naik ke 221.

**Bagian 4**: dengan rata-rata biasa, hijau dan biru murni sama-sama menjadi 85. Dengan bobot, hijau 150 dan biru 29, sesuai dengan yang dilihat mata.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Operasi titik: histogram, peregangan kontras,
# ekualisasi histogram, dan gamma.
# ============================================
import math
import random

acak = random.Random(2)
T, L = 64, 64
# foto berkabut: semua nilai berdesakan di 90..150
citra = [[min(255, max(0, round(120 + 22 * math.sin(x / 9)
          * math.cos(y / 11) + acak.gauss(0, 4))))
          for x in range(L)] for y in range(T)]


def histogram(c):
    h = [0] * 256
    for baris in c:
        for v in baris:
            h[v] += 1
    return h


def ringkas(nama, c):
    p = sorted(v for b in c for v in b)
    n = len(p)
    r = sum(p) / n
    s = math.sqrt(sum((v - r) ** 2 for v in p) / n)
    h = histogram(c)
    e = -sum(k / n * math.log2(k / n) for k in h if k)
    print(f"  {nama:<18}: {p[0]:3}..{p[-1]:3}  rata {r:5.1f}"
          f"  kontras {s:4.1f}  tingkat {sum(k > 0 for k in h):3}"
          f"  entropi {e:.2f}")


def terapkan(c, tabel):
    return [[tabel[v] for v in b] for b in c]


print("1) Sebelum dan sesudah")
ringkas("asli", citra)
semua = [v for b in citra for v in b]
lo, hi = min(semua), max(semua)
regang = [min(255, max(0, round((v - lo) * 255 / (hi - lo))))
          for v in range(256)]
ringkas("peregangan", terapkan(citra, regang))
h, kum, tabel = histogram(citra), 0, []
for v in range(256):
    kum += h[v]
    tabel.append(round(255 * kum / (T * L)))
ringkas("ekualisasi", terapkan(citra, tabel))

print("\n2) Satu piksel rusak menggagalkan peregangan")
rusak = [b[:] for b in citra]
rusak[0][0], rusak[0][1] = 0, 255
p = sorted(v for b in rusak for v in b)
for nama, a, b in (("min..maks", p[0], p[-1]),
                   ("persentil 1..99", p[len(p) // 100],
                    p[-len(p) // 100])):
    t = [min(255, max(0, round((v - a) * 255 / (b - a))))
         for v in range(256)]
    ringkas(nama, terapkan(rusak, t))

print("\n3) Gamma: nilai 64 (gelap) dan 192 (terang) menjadi")
for g in (0.5, 1.0, 2.2):
    f = lambda v: round(255 * (v / 255) ** g)
    print(f"  gamma {g}: {f(64):3} dan {f(192):3}")

print("\n4) Abu-abu dari warna: rata-rata atau berbobot?")
for nama, (r, g, b) in (("hijau", (0, 255, 0)), ("biru", (0, 0, 255)),
                        ("kuning", (255, 255, 0))):
    print(f"  {nama:<6}: rata-rata {round((r + g + b) / 3):3},"
          f" berbobot {round(0.299 * r + 0.587 * g + 0.114 * b):3}")`
  },

  output: `1) Sebelum dan sesudah
  asli              :  91..151  rata 119.9  kontras 10.9  tingkat  60  entropi 5.47
  peregangan        :   0..255  rata 122.8  kontras 46.4  tingkat  60  entropi 5.47
  ekualisasi        :   1..255  rata 130.7  kontras 73.6  tingkat  52  entropi 5.44

2) Satu piksel rusak menggagalkan peregangan
  min..maks         :   0..255  rata 119.9  kontras 11.3  tingkat  62  entropi 5.47
  persentil 1..99   :   0..255  rata 126.9  kontras 57.7  tingkat  49  entropi 5.42

3) Gamma: nilai 64 (gelap) dan 192 (terang) menjadi
  gamma 0.5: 128 dan 221
  gamma 1.0:  64 dan 192
  gamma 2.2:  12 dan 137

4) Abu-abu dari warna: rata-rata atau berbobot?
  hijau : rata-rata  85, berbobot 150
  biru  : rata-rata  85, berbobot  29
  kuning: rata-rata 170, berbobot 226`,

  proyek: [
    {
      nama: 'Gambar tangan: ekualisasi yang justru merusak (dataset praktikum Kecerdasan Buatan)',
      isi: `Gambar di dataset praktikumku punya latar hampir putih: rata-rata 48–60% pikselnya bernilai 250 ke atas. Untuk catatan ini kucoba ekualisasi pada satu gambar gunting:

| | Sebelum | Sesudah |
|---|---|---|
| kontras seluruh gambar | 26,6 | 80,6 |
| rentang tangan (persentil 5–95) | 149–213 | 3–49 |
| lebar rentang tangan | 64 tingkat | 46 tingkat |

Kontras keseluruhan naik tiga kali lipat, tetapi tangannya menjadi **hampir hitam**, dan detail di dalamnya malah menyempit. Latar yang luas memakan sebagian besar ruang.

Satu angka "kontras" untuk seluruh gambar bisa menipu. Untuk gambar seperti ini, lebih baik memisahkan tangannya dulu (topik Segmentasi), lalu memperbaiki kontras di dalamnya saja.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap ekualisasi selalu memperbaiki gambar.',
      kenapa: 'Latar yang luas menguasai histogram, dan derau ikut diperkuat.',
      benar: 'Coba peregangan persentil atau CLAHE, lalu bandingkan.'
    },
    {
      salah: 'Menambah kecerahan tanpa memotong nilainya.',
      kenapa: 'Pada tipe 8 bit, 250 + 10 bisa berputar menjadi 4 sehingga putih menjadi hitam.',
      benar: 'Hitung di tipe yang lebih lebar, lalu batasi ke 0–255.'
    },
    {
      salah: 'Mengekualisasi kanal merah, hijau, dan biru sendiri-sendiri.',
      kenapa: 'Perbandingan warnanya berubah, sehingga kulit bisa menjadi kehijauan.',
      benar: 'Ubah ke YCbCr atau HSV, lalu ekualisasi kanal terangnya saja.'
    },
    {
      salah: 'Menilai gambar dari simpangan bakunya saja.',
      kenapa: 'Angka itu mencakup latar yang tidak penting.',
      benar: 'Ukur di daerah objeknya.'
    }
  ],

  analogi: `Bayangkan **menyetel volume rekaman** yang suaranya terlalu pelan.

Memutar volume sama dengan peregangan: semuanya membesar dengan perbandingan yang sama, termasuk desis. Kalau di rekaman itu ada satu ketukan meja yang keras, volumenya tidak bisa dinaikkan jauh karena ketukan itu sudah mentok. Itulah "piksel rusak".

Menyetel ulang supaya bagian pelan dan keras sama-sama terdengar jelas mirip dengan ekualisasi: enak untuk mendengar kata-kata, tetapi rasa aslinya berubah.`,

  latihan: [
    'Citra bernilai 50–100 diregangkan ke 0–255. Menjadi berapa nilai 75?',
    'Citra 8 piksel bernilai 1, 1, 1, 1, 2, 2, 3, 7 dengan 8 tingkat (0–7). Hitung hasil ekualisasinya.',
    'Buat tabel gamma 0,4 dan 2,5. Mana yang cocok untuk foto yang terlalu terang?',
    'Ubah program menjadi ekualisasi per petak 16 × 16. Masalah apa yang terlihat di batas petaknya?'
  ],
  kunci: [
    {
      petunjuk: 'Geser dulu supaya nilai terkecilnya menjadi 0, lalu regangkan rentangnya.',
      jawab: `(75 − 50) × 255 / (100 − 50) = 25 × 5,1 = 127,5 → **128** (dibulatkan)

**Masuk akal:** 75 tepat di tengah 50 dan 100, jadi hasilnya juga tepat di tengah 0 dan 255.

**Yang tidak bertambah: banyaknya tingkat.** Semula ada paling banyak 51 nilai berbeda. Setelah diregangkan tetap 51, hanya jaraknya sekarang sekitar 5. Peregangan membuat perbedaannya terlihat, tetapi tidak menciptakan detail baru.`
    },
    {
      petunjuk: 'Untuk setiap nilai, hitung berapa bagian piksel yang nilainya sama atau lebih kecil. Kalikan dengan 7.',
      jawab: `| Nilai | Banyak | Kumulatif | Bagian × 7 | Menjadi |
|---|---|---|---|---|
| 1 | 4 | 4 | 3,5 | 4 |
| 2 | 2 | 6 | 5,25 | 5 |
| 3 | 1 | 7 | 6,125 | 6 |
| 7 | 1 | 8 | 7 | 7 |

Hasilnya: **4, 4, 4, 4, 5, 5, 6, 7**`,
      bahasa: 'python',
      kode: `from collections import Counter
p = [1, 1, 1, 1, 2, 2, 3, 7]; h = Counter(p); k = 0; tabel = {}
for v in sorted(h): k += h[v]; tabel[v] = int(k / len(p) * 7 + .5)
print("tabel", tabel, "| hasil", [tabel[v] for v in p])`,
      keluaran: 'tabel {1: 4, 2: 5, 3: 6, 7: 7} | hasil [4, 4, 4, 4, 5, 5, 6, 7]',
      catatan: `**Yang terjadi:** nilai 3 dan 7 yang semula berjauhan kini bersebelahan, karena pikselnya sedikit. Tempatnya diberikan ke nilai yang banyak penghuninya.

**Kenapa tidak benar-benar rata:** empat piksel bernilai 1 tidak bisa dipisah. Semuanya harus menjadi nilai yang sama.

**Hati-hati dengan pembulatan 3,5.** Di Python, \`round(3.5)\` menjadi 4, tetapi \`round(2.5)\` menjadi 2. Buku teks biasanya selalu membulatkan ke atas.`
    },
    {
      petunjuk: 'Coba untuk satu nilai terang, misalnya 200. Gamma mana yang membuatnya lebih gelap?',
      bahasa: 'python',
      kode: `print("masuk   gamma 0,4   gamma 2,5")
for v in (0, 32, 64, 128, 192, 224, 255): print(f"{v:>5} {255 * (v / 255) ** .4:>11.0f} {255 * (v / 255) ** 2.5:>11.0f}")
for g in (.4, 2.5): f = lambda v: 255 * (v / 255) ** g; print(f"gamma {g}: rentang 192-255 menjadi selebar {f(255) - f(192):.0f}, rentang 0-64 menjadi selebar {f(64) - f(0):.0f}")`,
      keluaran: `masuk   gamma 0,4   gamma 2,5
    0           0           0
   32         111           1
   64         147           8
  128         194          46
  192         228         125
  224         242         184
  255         255         255
gamma 0.4: rentang 192-255 menjadi selebar 27, rentang 0-64 menjadi selebar 147
gamma 2.5: rentang 192-255 menjadi selebar 130, rentang 0-64 menjadi selebar 8`,
      catatan: `**Untuk foto yang terlalu terang: gamma 2,5.**

Nilai 192–255 yang semula berdesakan dalam 63 tingkat kini tersebar dalam lebih dari 100 tingkat. Awan yang tadinya putih semua mulai terlihat bentuknya. Bayarannya, daerah gelap hampir hitam semua.

**Gamma 0,4 kebalikannya,** cocok untuk foto yang diambil di dalam ruangan gelap.

**Yang tidak bisa diselamatkan:** piksel yang sudah 255 di mana-mana. Kalau langitnya benar-benar putih di berkas aslinya, tidak ada gamma yang bisa mengembalikan awannya.`
    },
    {
      petunjuk: 'Dua piksel yang bersebelahan dan sama terangnya, tetapi di petak yang berbeda. Apakah hasilnya sama?',
      bahasa: 'python',
      kode: `import math, random
r = random.Random(2); N = 64; P = 16
citra = [[min(255, max(0, round(60 + 1.8 * x + 12 * math.sin(y / 5) + r.gauss(0, 3)))) for x in range(N)] for y in range(N)]
def tabel(nilai):
    h = [0] * 256
    for v in nilai: h[v] += 1
    k, t = 0, []
    for j in h: k += j; t.append(round(255 * k / len(nilai)))
    return t
def petak(c):
    h = [[0] * N for _ in range(N)]
    for a in range(0, N, P):
        for b in range(0, N, P):
            t = tabel([c[y][x] for y in range(a, a + P) for x in range(b, b + P)])
            for y in range(a, a + P):
                for x in range(b, b + P): h[y][x] = t[c[y][x]]
    return h
T = tabel([v for b in citra for v in b]); utuh = [[T[v] for v in b] for b in citra]
def lompat(c, batas): d = [abs(c[y][x] - c[y][x - 1]) for y in range(N) for x in range(1, N) if (x % P == 0) == batas]; return sum(d) / len(d)
for nama, c in (("asli", citra), ("ekualisasi seluruhnya", utuh), ("ekualisasi per petak", petak(citra))):
    print(f"{nama:<22}: beda dengan tetangga kiri {lompat(c, False):5.1f} di dalam petak, {lompat(c, True):5.1f} di batas petak")`,
      keluaran: `asli                  : beda dengan tetangga kiri   3.7 di dalam petak,   3.4 di batas petak
ekualisasi seluruhnya : beda dengan tetangga kiri   7.4 di dalam petak,   7.6 di batas petak
ekualisasi per petak  : beda dengan tetangga kiri  26.9 di dalam petak, 197.5 di batas petak`,
      catatan: `**Muncul garis kotak-kotak.** Di batas petak, bedanya melonjak, padahal di gambar aslinya tidak ada apa-apa di sana.

**Sebabnya:** setiap petak punya tabel sendiri. Nilai 100 bisa menjadi 250 di petak yang gelap dan 5 di petak sebelahnya yang terang.

**Dua perbaikan yang dipakai bersama di CLAHE:**

1. **Interpolasi:** setiap piksel memakai campuran tabel dari empat petak terdekat, menurut jaraknya. Batasnya menjadi mulus
2. **Pembatasan kontras:** histogram yang terlalu tinggi dipotong, supaya derau di daerah polos tidak ikut membesar

Di OpenCV: \`cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))\`.`
    }
  ]
});

TOPICS.push({
  id: 'citra-filter',
  judul: 'Penapisan Spasial & Derau',
  kategori: 'citra',
  tag: ['konvolusi', 'filter', 'median', 'gaussian blur', 'derau', 'penajaman', 'PSNR'],
  ringkas: 'Tapis spasial menghitung piksel baru dari tetangganya; rata-rata menghaluskan tetapi mengaburkan tepi, sedangkan median membuang bintik tanpa merusaknya.',

  fungsi: `**Membersihkan derau dan mengatur ketajaman gambar.**

Terpakai di:

- **Foto malam** — meredam bintik sensor
- **Pindaian dokumen** — membuang titik hitam dan putih
- **Praproses** — penghalusan sebelum mencari tepi
- **Efek foto** — latar kabur, penajaman`,

  feynman: {
    inti: `Kamu bertanya kepada sembilan orang, "Berapa harga bakso di sini?" Delapan orang menjawab sekitar 15 ribu. Satu orang bercanda, "Satu juta."

Kalau kamu **merata-ratakan**, hasilnya lebih dari seratus ribu. Satu jawaban ngawur merusak semuanya. Kalau kamu mengurutkan jawabannya dan mengambil yang **di tengah**, hasilnya tetap 15 ribu.

Tapis gambar melakukan hal yang sama untuk setiap piksel: bertanya kepada sembilan piksel di sekitarnya. Rata-rata cocok kalau semua jawaban meleset sedikit. Nilai tengah, atau **median**, cocok kalau ada yang ngawur sekali.`,
    istilah: [
      { awam: 'bertanya ke piksel sekitar', teknis: 'operasi ketetanggaan' },
      { awam: 'daftar bobot untuk tiap tetangga', teknis: 'kernel (inti konvolusi)' },
      { awam: 'ambil nilai tengahnya', teknis: 'tapis median' },
      { awam: 'bintik hitam dan putih acak', teknis: 'derau garam-lada' },
      { awam: 'asli ditambah selisihnya dengan versi kabur', teknis: 'unsharp masking' }
    ],
    uji: [
      'Kenapa median menjaga tepi, sedangkan rata-rata tidak?',
      'Kenapa jendela yang lebih besar tidak selalu lebih baik?',
      'Kenapa penajaman ikut memperkuat derau?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih tapis yang sesuai dengan jenis deraunya.',
    alat: ['Python', 'OpenCV untuk pekerjaan nyata', 'Gambar bersih sebagai pembanding'],
    langkah: [
      { judul: 'Kenali deraunya',
        isi: `Perbesar daerah yang seharusnya polos. Bintik ekstrem berarti garam-lada; butiran halus berarti derau Gauss.` },
      { judul: 'Pilih tapisnya',
        isi: `Median untuk bintik ekstrem, Gauss untuk butiran halus, bilateral kalau tepinya harus terjaga.` },
      { judul: 'Mulai dari jendela terkecil',
        isi: `Coba 3 × 3 dulu. Perbesar hanya kalau deraunya masih terlihat.` },
      { judul: 'Tentukan perlakuan di pinggir',
        isi: `Ulangi piksel terdekat atau cerminkan. Mengisi dengan nol membuat bingkai gelap.` },
      { judul: 'Ukur hasilnya',
        isi: `Kalau ada gambar bersihnya, hitung PSNR atau SSIM. Kalau tidak, periksa tepi dan tulisan kecil.` }
    ],
    cek: [
      'Jenis derau diketahui sebelum memilih tapis',
      'Ukuran jendela ganjil',
      'Pinggir gambar tidak menjadi gelap',
      'Tepi dan tulisan kecil masih terbaca'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — bertanya kepada tetangga',

  konsep: `
**Konvolusi**

Geser sebuah kernel ke seluruh gambar. Di setiap posisi, kalikan bobot dengan piksel di bawahnya, lalu jumlahkan. Cara menghitungnya dengan tangan ada di topik CNN. Bedanya: di sini bobotnya **kita tentukan**, di CNN bobotnya **dipelajari**.

Pustaka sering menghitung **korelasi**, yaitu tanpa membalik kernelnya. Untuk kernel simetris hasilnya sama.

**Tapis penghalus**

- **Rata-rata** — semua bobot sama; murah, tetapi meninggalkan pola kotak
- **Gauss** — bobot mengecil menurut jarak; hasilnya lebih alami
- **Median** — tidak linear, jadi **bukan** konvolusi
- **Bilateral** — seperti Gauss, tetapi tetangga yang warnanya jauh berbeda diabaikan

Jumlah bobot tapis penghalus harus 1. Kalau tidak, gambarnya menjadi lebih terang atau lebih gelap.

**Kenapa rata-rata mengurangi derau**

Merata-ratakan n nilai dengan derau bebas mengecilkan simpangan bakunya sebesar akar n. Jendela 3 × 3 mengecilkannya tiga kali. Harganya: tepi yang semula satu langkah menjadi landai.

**Penajaman**

**tajam = asli + k × (asli − kabur)**

Selisihnya berisi tepi dan detail. Kalau k terlalu besar, muncul lingkaran terang dan gelap (halo) di sekitar tepi.

**Tapis terpisah**

Kernel Gauss k × k bisa dipecah menjadi satu lintasan mendatar dan satu tegak. Perkaliannya turun dari k² menjadi 2k per piksel.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def median(c, r=1):
    return [[sorted(tetangga(c, y, x, r))[(2 * r + 1) ** 2 // 2]
             for x in range(N)] for y in range(N)]

def inti_gauss(s, r):
    k = [math.exp(-(a * a + b * b) / (2 * s * s))
         for a in range(-r, r + 1) for b in range(-r, r + 1)]
    return [v / sum(k) for v in k]      # jumlahnya harus 1`,
      penjelasan: `
**Garam-lada**: median menaikkan PSNR dari 14,7 ke 28,1 dB. Rata-rata 3 × 3 hanya sampai 21,1, karena bintiknya disebarkan, tidak dibuang.

**Derau Gauss**: median juga menang di sini (27,7 dibandingkan 25,4), karena gambarnya cuma kotak polos bertepi tajam, dan menjaga tepi memberi keuntungan besar. Pada foto yang penuh tekstur, Gauss sering lebih baik.

**Rata-rata 7 × 7** (21,4) malah lebih buruk daripada **tidak ditapis** (22,3). Baris potongannya memperlihatkan sebabnya: tepi 60 → 200 berubah menjadi tangga 80, 100, 120, 140, 160, 180.

**Penajaman** membuat sisi gelap turun ke 18 dan sisi terang naik ke 242. Mata melihatnya sebagai tepi yang lebih tajam, padahal nilai itu tidak ada di gambar aslinya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Penapisan spasial: rata-rata, Gaussian, dan
# median melawan dua jenis derau.
# ============================================
import math
import random

N = 48
bersih = [[200 if 12 <= x < 36 and 12 <= y < 36 else 60
           for x in range(N)] for y in range(N)]
acak = random.Random(8)
batas = lambda v: min(255, max(0, round(v)))
gauss = [[batas(v + acak.gauss(0, 20)) for v in b] for b in bersih]
garam = [[(0 if r < 0.05 else 255 if r > 0.95 else v)
          for v in b for r in [acak.random()]] for b in bersih]


def tetangga(c, y, x, r):
    return [c[min(N - 1, max(0, y + a))][min(N - 1, max(0, x + b))]
            for a in range(-r, r + 1) for b in range(-r, r + 1)]


def konvolusi(c, inti):
    r = int(math.sqrt(len(inti))) // 2
    return [[batas(sum(p * q for p, q in
             zip(tetangga(c, y, x, r), inti)))
             for x in range(N)] for y in range(N)]


def median(c, r=1):
    return [[sorted(tetangga(c, y, x, r))[(2 * r + 1) ** 2 // 2]
             for x in range(N)] for y in range(N)]


def inti_gauss(s, r):
    k = [math.exp(-(a * a + b * b) / (2 * s * s))
         for a in range(-r, r + 1) for b in range(-r, r + 1)]
    return [v / sum(k) for v in k]


def psnr(c):
    m = sum((p - q) ** 2 for a, b in zip(c, bersih)
            for p, q in zip(a, b)) / N / N
    return 10 * math.log10(255 ** 2 / m) if m else float("inf")


tapis = (("tanpa tapis", lambda c: c),
         ("rata-rata 3x3", lambda c: konvolusi(c, [1 / 9] * 9)),
         ("rata-rata 7x7", lambda c: konvolusi(c, [1 / 49] * 49)),
         ("Gauss s=1, 5x5", lambda c: konvolusi(c, inti_gauss(1, 2))),
         ("median 3x3", median))
print("PSNR (dB), makin tinggi makin mirip aslinya")
print(f"  {'tapis':<16}{'derau Gauss':>12}{'garam-lada':>12}")
for nama, f in tapis:
    print(f"  {nama:<16}{psnr(f(gauss)):12.1f}{psnr(f(garam)):12.1f}")

print("\nPotongan baris 24 di tepi kiri kotak (x = 9..14)")
for nama, f in tapis:
    print(f"  {nama:<16}", f(bersih)[24][9:15])

print("\nPenajaman: asli + 1,0 x (asli - kabur)")
kabur = konvolusi(bersih, inti_gauss(1, 2))
tajam = [[batas(2 * p - q) for p, q in zip(a, b)]
         for a, b in zip(bersih, kabur)]
print(f"  {'hasil':<16}", tajam[24][9:15])

print("\nTapis Gauss terpisah: 2D k x k menjadi 2 kali 1D")
for k in (3, 7, 15, 31):
    print(f"  {k:2} x {k:<2}: {k * k:3} perkalian -> {2 * k:2}")`
  },

  output: `PSNR (dB), makin tinggi makin mirip aslinya
  tapis            derau Gauss  garam-lada
  tanpa tapis             22.3        14.7
  rata-rata 3x3           24.5        21.1
  rata-rata 7x7           21.4        20.3
  Gauss s=1, 5x5          25.4        21.8
  median 3x3              27.7        28.1

Potongan baris 24 di tepi kiri kotak (x = 9..14)
  tanpa tapis      [60, 60, 60, 200, 200, 200]
  rata-rata 3x3    [60, 60, 107, 153, 200, 200]
  rata-rata 7x7    [80, 100, 120, 140, 160, 180]
  Gauss s=1, 5x5   [60, 68, 102, 158, 192, 200]
  median 3x3       [60, 60, 60, 200, 200, 200]

Penajaman: asli + 1,0 x (asli - kabur)
  hasil            [60, 52, 18, 242, 208, 200]

Tapis Gauss terpisah: 2D k x k menjadi 2 kali 1D
   3 x 3 :   9 perkalian ->  6
   7 x 7 :  49 perkalian -> 14
  15 x 15: 225 perkalian -> 30
  31 x 31: 961 perkalian -> 62`,

  proyek: [
    {
      nama: 'Gambar gunting berbintik: 13 menjadi 40 dB (dataset praktikum Kecerdasan Buatan)',
      isi: `Untuk catatan ini kuambil satu gambar gunting dari dataset praktikum (150 × 150, abu-abu), lalu 10% pikselnya kurusak menjadi hitam atau putih:

| Perlakuan | PSNR | Tangan yang terpisah (IoU) |
|---|---|---|
| dibiarkan berbintik | 13,4 dB | 0,04 |
| rata-rata 3 × 3 | 21,4 dB | 0,65 |
| median 3 × 3 | 40,5 dB | 0,99 |

Kolom terakhir mengukur seberapa tepat tangan bisa dipisahkan dari latar dengan ambang Otsu, dibandingkan dengan hasil pada gambar bersih. Tanpa penapisan, ambangnya terkecoh oleh bintik hitam dan tangannya **hampir seluruhnya hilang**. Dengan median, hasilnya nyaris sama seperti tidak pernah rusak.

Satu tapis kecil di awal menentukan apakah semua tahap sesudahnya berhasil.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai rata-rata untuk bintik hitam-putih.',
      kenapa: 'Nilai ekstrem ikut dihitung dan menyebar ke tetangganya.',
      benar: 'Pakai median.'
    },
    {
      salah: 'Memperbesar jendela sampai deraunya hilang total.',
      kenapa: 'Tepi dan tulisan ikut hilang sebelum itu.',
      benar: 'Berhenti di ukuran terkecil yang cukup.'
    },
    {
      salah: 'Kernel penghalus yang jumlah bobotnya tidak 1.',
      kenapa: 'Terang gambar berubah.',
      benar: 'Bagi setiap bobot dengan jumlahnya.'
    },
    {
      salah: 'Menajamkan sebelum membersihkan derau.',
      kenapa: 'Derau juga perubahan tajam, sehingga ikut diperkuat.',
      benar: 'Bersihkan dulu, baru tajamkan.'
    }
  ],

  analogi: `Bayangkan **juri lomba** yang memberi nilai, dan salah satunya memihak temannya.

Kalau nilainya dirata-ratakan, juri curang itu menggeser hasilnya. Karena itu di banyak lomba nilai tertinggi dan terendah dibuang dulu. Median adalah bentuk paling tegas dari aturan itu: semua dibuang kecuali yang di tengah.

Penajaman lain lagi. Itu seperti **karikatur**: ciri yang berbeda dari wajah rata-rata sengaja dilebih-lebihkan supaya mudah dikenali.`,

  latihan: [
    'Jendela berisi 10, 12, 11, 255, 13, 12, 10, 0, 11. Hitung rata-rata dan mediannya.',
    'Tunjukkan bahwa kernel [1, 2, 1] tegak dikalikan [1, 2, 1] mendatar menghasilkan kernel 3 × 3. Berapa pembaginya?',
    'Naikkan garam-lada menjadi 40%. Apakah median 3 × 3 masih cukup? Coba dijalankan dua kali.',
    'Buat tapis bilateral sederhana, lalu bandingkan PSNR-nya pada derau Gauss.'
  ],
  kunci: [
    {
      petunjuk: 'Urutkan dulu untuk mencari mediannya. Untuk rata-rata, dua nilai ekstrem ikut dihitung.',
      jawab: `- **Rata-rata:** (10 + 12 + 11 + 255 + 13 + 12 + 10 + 0 + 11) / 9 = 334 / 9 = **37,1**
- **Median:** 0, 10, 10, 11, **11**, 12, 12, 13, 255 → **11**

**Tujuh dari sembilan pikselnya bernilai 10–13.** Rata-ratanya 37, nilai yang tidak dimiliki siapa pun. Mediannya 11, tepat seperti lingkungannya.

**Karena itu median cocok untuk garam-lada:** nilai rusaknya selalu di ujung urutan, jadi tidak pernah terpilih selama jumlahnya kurang dari separuh jendela.`
    },
    {
      petunjuk: 'Kalikan setiap angka tegak dengan setiap angka mendatar. Lalu jumlahkan semuanya untuk mendapat pembaginya.',
      jawab: `| | 1 | 2 | 1 |
|---|---|---|---|
| **1** | 1 | 2 | 1 |
| **2** | 2 | 4 | 2 |
| **1** | 1 | 2 | 1 |

**Pembaginya 16,** yaitu 4 × 4. Jumlah satu sisi 1 + 2 + 1 = 4.`,
      bahasa: 'python',
      kode: `import random
r = random.Random(1); c = [[r.randrange(256) for _ in range(8)] for _ in range(8)]; k = [1, 2, 1]
langsung = [[sum(k[a] * k[b] * c[y + a - 1][x + b - 1] for a in range(3) for b in range(3)) / 16 for x in range(1, 7)] for y in range(1, 7)]
datar = [[sum(k[b] * c[y][x + b - 1] for b in range(3)) / 4 for x in range(1, 7)] for y in range(8)]
dua = [[sum(k[a] * datar[y + a - 1][x] for a in range(3)) / 4 for x in range(6)] for y in range(1, 7)]
print("sama persis:", langsung == dua, "| perkalian per piksel: 9 lawan 6")`,
      keluaran: 'sama persis: True | perkalian per piksel: 9 lawan 6',
      catatan: `**Gunanya:** untuk kernel 3 × 3, penghematannya kecil. Untuk 31 × 31, dari 961 perkalian menjadi 62.

**Tidak semua kernel bisa dipecah.** Syaratnya: setiap barisnya kelipatan dari baris yang lain. Kernel Laplacian [0 1 0], [1 −4 1], [0 1 0] tidak memenuhinya.`
    },
    {
      petunjuk: 'Dalam jendela berisi 9 piksel, median gagal kalau 5 atau lebih rusak ke arah yang sama.',
      bahasa: 'python',
      kode: `import math, random
N = 48; r = random.Random(8)
bersih = [[200 if 12 <= x < 36 and 12 <= y < 36 else 60 for x in range(N)] for y in range(N)]
def rusak(p): return [[(0 if (q := r.random()) < p / 2 else 255 if q > 1 - p / 2 else v) for v in b] for b in bersih]
def median(c, s=1): return [[sorted(c[min(N - 1, max(0, y + a))][min(N - 1, max(0, x + b))] for a in range(-s, s + 1) for b in range(-s, s + 1))[(2 * s + 1) ** 2 // 2] for x in range(N)] for y in range(N)]
def psnr(c): return 10 * math.log10(255 ** 2 / (sum((a - b) ** 2 for p, q in zip(c, bersih) for a, b in zip(p, q)) / N ** 2))
def sisa(c): return sum(v in (0, 255) for b in c for v in b)
print("rusak   tanpa tapis   3x3 sekali   3x3 dua kali   5x5 sekali   (dB, lalu piksel hitam/putih tersisa)")
for p in (.1, .4, .6):
    c = rusak(p); m = median(c); h = (c, m, median(m), median(c, 2))
    print(f"{p:>4.0%}  " + "".join(f"{psnr(a):>8.1f} ({sisa(a):>4})" for a in h))`,
      keluaran: `rusak   tanpa tapis   3x3 sekali   3x3 dua kali   5x5 sekali   (dB, lalu piksel hitam/putih tersisa)
 10%      14.5 ( 234)    29.3 (   0)    30.4 (   0)    27.7 (   0)
 40%       8.7 ( 939)    15.9 ( 147)    19.2 (  34)    20.1 (  10)
 60%       7.0 (1420)    10.6 ( 552)    12.6 ( 305)    13.8 ( 183)`,
      catatan: `**Pada 40%, sekali tidak cukup.** Masih ada lebih dari seratus bintik yang lolos. Setelah dua kali, tinggal 34: jauh lebih baik, tetapi belum bersih.

**Median 5 × 5 lebih kuat lagi,** karena dari 25 piksel, lebih kecil peluangnya 13 rusak ke arah yang sama. Bayarannya: sudut kotaknya menjadi tumpul.

**Cara yang lebih baik untuk kerusakan berat: median adaptif.** Piksel yang bernilai 0 atau 255 saja yang diganti, dan jendelanya diperbesar hanya di tempat yang membutuhkan. Piksel yang sehat tidak disentuh.`
    },
    {
      petunjuk: 'Bobot setiap tetangga dikali dengan bobot kedua: seberapa mirip terangnya dengan piksel tengah.',
      bahasa: 'python',
      kode: `import math, random
N = 48; r = random.Random(8)
bersih = [[200 if 12 <= x < 36 and 12 <= y < 36 else 60 for x in range(N)] for y in range(N)]
derau = [[min(255, max(0, round(v + r.gauss(0, 20)))) for v in b] for b in bersih]
def saring(c, s_jarak, s_terang=None, R=2):
    h = [[0] * N for _ in range(N)]
    for y in range(N):
        for x in range(N):
            w = t = 0
            for a in range(-R, R + 1):
                for b in range(-R, R + 1):
                    v = c[min(N - 1, max(0, y + a))][min(N - 1, max(0, x + b))]
                    k = math.exp(-(a * a + b * b) / (2 * s_jarak ** 2)) * (math.exp(-(v - c[y][x]) ** 2 / (2 * s_terang ** 2)) if s_terang else 1)
                    w += k; t += k * v
            h[y][x] = t / w
    return h
def psnr(c): return 10 * math.log10(255 ** 2 / (sum((a - b) ** 2 for p, q in zip(c, bersih) for a, b in zip(p, q)) / N ** 2))
print(f"tanpa tapis {psnr(derau):.1f} dB | Gauss s=1 {psnr(saring(derau, 1)):.1f} | Gauss s=2 {psnr(saring(derau, 2)):.1f}")
for t in (10, 30, 60, 120): print(f"bilateral, toleransi terang {t:>3}: {psnr(saring(derau, 2, t)):.1f} dB")
h = saring(derau, 2, 60); print("melintasi tepi kiri kotak, rata-rata 20 baris:", [round(sum(h[y][x] for y in range(14, 34)) / 20) for x in range(9, 15)])`,
      keluaran: `tanpa tapis 22.3 dB | Gauss s=1 25.4 | Gauss s=2 23.5
bilateral, toleransi terang  10: 23.4 dB
bilateral, toleransi terang  30: 29.6 dB
bilateral, toleransi terang  60: 32.3 dB
bilateral, toleransi terang 120: 27.3 dB
melintasi tepi kiri kotak, rata-rata 20 baris: [62, 63, 67, 191, 197, 199]`,
      catatan: `**Bilateral dengan toleransi yang tepat mengalahkan keduanya,** karena tepinya tetap tajam: dari 67 langsung ke 191.

**Toleransinya menentukan segalanya:**

- **10** (lebih kecil dari deraunya): hampir tidak ada tetangga yang dianggap mirip, jadi tidak menghaluskan
- **60** (tiga kali deraunya): derau dirata-ratakan, tepinya aman
- **120** (mendekati tinggi tepinya): kembali menjadi tapis Gauss biasa

**Kelemahannya: lambat.** Bobotnya berbeda di setiap piksel, jadi tidak bisa dipecah menjadi dua lintasan.`
    }
  ]
});

TOPICS.push({
  id: 'citra-tepi',
  judul: 'Deteksi Tepi: Sobel & Canny',
  kategori: 'citra',
  tag: ['deteksi tepi', 'sobel', 'canny', 'gradien', 'histeresis', 'non-maximum suppression', 'arah gradien'],
  ringkas: 'Tepi adalah tempat terang berubah mendadak; Sobel mengukur perubahan itu, lalu gagasan Canny menipiskannya menjadi garis dan memakai dua ambang supaya garis lemah yang tersambung tidak hilang.',

  fungsi: `**Menemukan garis batas benda dari perubahan terang.**

Terpakai di:

- **Pemindai dokumen** — mencari pinggir kertas
- **Jalur kendaraan** — garis marka
- **Pemeriksaan pabrik** — retak dan ukuran benda
- **Ciri bentuk** — masukan untuk pengenalan objek`,

  feynman: {
    inti: `Kamu berjalan di atas gambar dengan mata tertutup. Terang adalah ketinggian. Di daerah polos, jalannya datar. Di batas benda, tiba-tiba ada **tanjakan curam**.

Sobel adalah alat pengukur kemiringan: ia bertanya, "seberapa curam di sini, dan menghadap ke mana?" Masalahnya, tanjakan punya lebar, jadi garisnya tebal.

Canny merapikannya. Pertama, simpan **puncak kecuramannya saja**. Kedua, pakai dua batas: yang sangat curam pasti tepi, yang agak curam hanya diterima kalau **tersambung** ke yang pasti. Persis seperti menelusuri jalan setapak: bagian yang samar tetap kamu percayai kalau menyambung ke jalan yang jelas.`,
    istilah: [
      { awam: 'seberapa curam', teknis: 'besar gradien' },
      { awam: 'menghadap ke mana', teknis: 'arah gradien' },
      { awam: 'simpan puncaknya saja', teknis: 'non-maximum suppression' },
      { awam: 'dua batas, lalu ikuti sambungannya', teknis: 'histeresis' },
      { awam: 'menghaluskan dulu supaya bintik tidak dianggap tepi', teknis: 'penghalusan Gauss' }
    ],
    uji: [
      'Kenapa hasil Sobel tebal, dan bagaimana ditipiskan?',
      'Kenapa dua ambang lebih baik daripada satu?',
      'Kenapa arah gradien tegak lurus terhadap garis tepinya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mencari tepi, memahami setiap tahap Canny, dan mengatur ambangnya.',
    alat: ['Python', 'cv2.Canny untuk pekerjaan nyata', 'Gambar dengan benda terang dan redup'],
    langkah: [
      { judul: 'Haluskan dulu',
        isi: `Tapis Gauss kecil, misalnya sigma 1. Tanpanya, derau menjadi tepi palsu.` },
      { judul: 'Hitung gradien',
        isi: `Sobel arah mendatar dan tegak, lalu besar dan arahnya.` },
      { judul: 'Tipiskan',
        isi: `Bandingkan setiap piksel dengan dua tetangga **di sepanjang arah gradien**. Buang kalau bukan yang terbesar.` },
      { judul: 'Pasang ambang tinggi dan rendah',
        isi: `Mulai dengan perbandingan 2 : 1 atau 3 : 1. Naikkan ambang tinggi kalau tepi palsunya banyak.` },
      { judul: 'Periksa sambungannya',
        isi: `Garis yang terputus berarti ambang rendahnya terlalu tinggi.` }
    ],
    cek: [
      'Gambar dihaluskan sebelum gradien dihitung',
      'Garis tepinya setebal satu piksel',
      'Benda yang redup tidak hilang',
      'Ambang diuji pada beberapa gambar, tidak hanya satu'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari tanjakan menjadi garis',

  konsep: `
**Gradien**

Turunan mendatar gx dan tegak gy menyusun satu anak panah:

- **besar** = √(gx² + gy²)
- **arah** = atan2(gy, gx)

Anak panahnya menunjuk ke arah terang naik paling cepat, jadi selalu **tegak lurus** terhadap garis tepi.

**Kernel Sobel**

Untuk gx: [−1 0 1], [−2 0 2], [−1 0 1]. Kolom kiri dan kanan mengukur perubahan, sedangkan bobot 1-2-1 menghaluskan sedikit di arah lain. Prewitt memakai 1-1-1. Untuk tepi tegak setinggi d, hasilnya 4d.

**Laplacian**

Turunan kedua. Tepi berada di tempat nilainya melintasi nol. Ia tidak memberi arah dan sangat peka terhadap derau, sehingga biasanya dipakai setelah penghalusan Gauss (LoG).

**Empat tahap Canny**

1. Haluskan dengan Gauss
2. Hitung besar dan arah gradien
3. Tipiskan dengan non-maximum suppression
4. Ambang ganda dan penelusuran sambungan (histeresis)

**Yang tidak bisa dilakukan**

Tepi menandai **perubahan terang**, tidak selalu batas benda. Bayangan, tulisan di baju, dan pantulan juga menghasilkan tepi. Sebaliknya, benda yang seterang latarnya tidak punya tepi sama sekali.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def tipiskan(m, a):
    """Pertahankan hanya puncak di sepanjang arah gradien."""
    ...
    dy, dx = ((0, 1), (1, 1), (1, 0), (1, -1))[
        round(a[y][x] / 45) % 4]
    if (m[y][x] >= at(m, y + dy, x + dx)
            and m[y][x] > at(m, y - dy, x - dx)):
        h[y][x] = m[y][x]`,
      penjelasan: `
Gambarnya berisi cakram terang (170) dan kotak redup (95) di latar 60. Demi ringkasnya, tahap penghalusan dilewati karena deraunya kecil.

**Bagian 1 dan 2**: Sobel menandai 146 piksel dengan garis setebal dua piksel. Setelah ditipiskan tersisa 64, dan bentuk keduanya tetap terbaca.

**Bagian 3**: ambang tunggal 300 hanya menyisakan cakram. Kotak redup beda terangnya 35, jadi gradiennya sekitar 4 × 35 = 140, jauh di bawah 300.

**Bagian 4**: menurunkan ambang rendah ke 90 dengan ambang tinggi 300 **tidak** mengembalikan kotak itu, karena tidak ada satu pun bagiannya yang "pasti". Ambang tinggi 120 baru menangkapnya. Ambang rendah 20 menambah 5 piksel yang tersambung.

**Bagian 5**: sisi tegak kotak punya arah gradien 176°, yaitu mendatar, dan sisi mendatarnya 86°, yaitu tegak.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Deteksi tepi: Sobel, penipisan, dan ambang
# ganda (gagasan utama Canny).
# ============================================
import math
import random

T, L = 14, 30
acak = random.Random(6)
citra = [[(170 if (x - 9) ** 2 + ((y - 7) * 1.6) ** 2 < 60 else
           95 if x >= 21 and 3 <= y <= 10 else 60)
          + acak.gauss(0, 4) for x in range(L)] for y in range(T)]
at = lambda c, y, x: c[min(T - 1, max(0, y))][min(L - 1, max(0, x))]
SX = ((-1, 0, 1), (-2, 0, 2), (-1, 0, 1))


def sobel(c):
    besar = [[0.0] * L for _ in range(T)]
    arah = [[0.0] * L for _ in range(T)]
    for y in range(T):
        for x in range(L):
            gx = sum(SX[a][b] * at(c, y + a - 1, x + b - 1)
                     for a in range(3) for b in range(3))
            gy = sum(SX[b][a] * at(c, y + a - 1, x + b - 1)
                     for a in range(3) for b in range(3))
            besar[y][x] = math.hypot(gx, gy)
            arah[y][x] = math.degrees(math.atan2(gy, gx)) % 180
    return besar, arah


def tipiskan(m, a):
    """Pertahankan hanya puncak di sepanjang arah gradien."""
    h = [[0.0] * L for _ in range(T)]
    for y in range(T):
        for x in range(L):
            dy, dx = ((0, 1), (1, 1), (1, 0), (1, -1))[
                round(a[y][x] / 45) % 4]
            if (m[y][x] >= at(m, y + dy, x + dx)
                    and m[y][x] > at(m, y - dy, x - dx)):
                h[y][x] = m[y][x]
    return h


def ambang_ganda(m, rendah, tinggi):
    ya = {(y, x) for y in range(T) for x in range(L)
          if m[y][x] >= tinggi}
    antre = list(ya)
    while antre:
        y, x = antre.pop()
        for a in (-1, 0, 1):
            for b in (-1, 0, 1):
                q = (y + a, x + b)
                if (q not in ya and 0 <= q[0] < T and 0 <= q[1] < L
                        and m[q[0]][q[1]] >= rendah):
                    ya.add(q)
                    antre.append(q)
    return ya


def gambar(judul, ya):
    print(f"{judul} ({len(ya)} piksel)")
    for y in range(T):
        print("  " + "".join("#" if (y, x) in ya else "."
                             for x in range(L)))


m, a = sobel(citra)
pilih = lambda c, t: {(y, x) for y in range(T) for x in range(L)
                      if c[y][x] >= t}
gambar("1) Sobel, ambang 90", pilih(m, 90))
tipis = tipiskan(m, a)
gambar("\n2) Setelah ditipiskan, ambang 90", pilih(tipis, 90))
gambar("\n3) Ambang tunggal 300 kehilangan kotak redup",
       pilih(tipis, 300))
print("\n4) Banyak piksel tepi menurut ambang ganda")
for r, t in ((300, 300), (90, 300), (90, 120), (20, 120)):
    print(f"  rendah {r:3}, tinggi {t}: {len(ambang_ganda(tipis, r, t))}")
print("\n5) Arah gradien: tepi tegak dan mendatar pada kotak redup")
print(f"  sisi kiri kotak (6,21): {a[6][21]:5.1f} derajat")
print(f"  sisi atas kotak (3,25): {a[3][25]:5.1f} derajat")`
  },

  output: `1) Sobel, ambang 90 (146 piksel)
  ..............................
  ..............................
  ....###########......#########
  ..###############...##########
  .#####.......#####..##........
  .###...........###..##........
  .##.............##..##........
  .##.............##..##........
  .##.............##..##........
  .###...........###..##........
  .#####.......#####..##########
  ..###############....#########
  ....###########...............
  ..............................

2) Setelah ditipiskan, ambang 90 (64 piksel)
  ..............................
  ..............................
  ......#...###.................
  ....##.###...##......#########
  ..##...........##....#........
  ..#.............#....#........
  .#..............#...#.........
  ..#.............#...#.........
  ..#.............#....#........
  ..#.............#....#........
  ..##...........##....#####.###
  ....##.#####.##...........#...
  ......#.....#.................
  ..............................

3) Ambang tunggal 300 kehilangan kotak redup (40 piksel)
  ..............................
  ..............................
  ......#...###.................
  ....##.###...##...............
  ..##...........##.............
  ..#.............#.............
  .#..............#.............
  ..#.............#.............
  ..#.............#.............
  ..#.............#.............
  ..##...........##.............
  ....##.#####.##...............
  ......#.....#.................
  ..............................

4) Banyak piksel tepi menurut ambang ganda
  rendah 300, tinggi 300: 40
  rendah  90, tinggi 300: 40
  rendah  90, tinggi 120: 64
  rendah  20, tinggi 120: 69

5) Arah gradien: tepi tegak dan mendatar pada kotak redup
  sisi kiri kotak (6,21): 176.4 derajat
  sisi atas kotak (3,25):  86.1 derajat`,

  proyek: [
    {
      nama: 'Garis luar tangan dengan empat ambang (dataset praktikum Kecerdasan Buatan)',
      isi: `Pada satu gambar gunting berukuran 150 × 150, hasil Sobel kubandingkan dengan garis luar tangan yang didapat dari segmentasi:

| Ambang | Ditandai tepi | Berada di dekat garis luar | Garis luar tertangkap |
|---|---|---|---|
| 50 | 8,0% | 75% | 85% |
| 100 | 4,6% | 94% | 83% |
| 200 | 2,6% | 100% | 71% |
| 300 | 1,2% | 100% | 43% |

Ambang rendah menangkap lebih banyak garis luar, tetapi seperempat tandanya berada di **tempat lain**. Ambang tinggi bersih, tetapi separuh lebih garisnya hilang. Ini tawar-menawar presisi dan recall yang sama dengan topik Regresi Logistik di Machine Learning.

Ambang 100 paling seimbang di gambar ini. Bahkan ambang terendah pun tidak menangkap semuanya: kemungkinan karena bagian tangan yang terang hampir menyatu dengan latar putih.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mencari tepi pada gambar berderau tanpa menghaluskan.',
      kenapa: 'Setiap bintik adalah perubahan terang yang tajam.',
      benar: 'Haluskan dengan Gauss dulu.'
    },
    {
      salah: 'Memakai satu ambang untuk semua gambar.',
      kenapa: 'Gambar yang lebih gelap punya gradien lebih kecil.',
      benar: 'Sesuaikan dengan persentil gradien, atau pakai ambang ganda.'
    },
    {
      salah: 'Menganggap tepi sama dengan batas benda.',
      kenapa: 'Bayangan dan tekstur juga menghasilkan tepi.',
      benar: 'Gabungkan dengan segmentasi atau pengetahuan tentang bentuknya.'
    },
    {
      salah: 'Menghitung gradien dalam tipe 8 bit tanpa tanda.',
      kenapa: 'Tepi dari terang ke gelap bernilai negatif dan terpotong menjadi nol.',
      benar: 'Pakai tipe bertanda atau pecahan, baru ambil besarnya.'
    }
  ],

  analogi: `Bayangkan **menelusuri sungai di peta kabur**.

Beberapa ruas tergambar biru tua: itu pasti sungai. Ruas lain biru muda, bisa sungai, bisa noda kopi. Kamu tidak menerima semua biru muda, dan juga tidak membuang semuanya. Kamu menerima yang **menyambung** ke biru tua.

Noda kopi di tengah sawah tidak menyambung ke mana-mana, jadi kamu abaikan. Itulah histeresis.`,

  latihan: [
    'Hitung gx dan gy Sobel untuk jendela [10 10 80], [10 10 80], [10 10 80]. Berapa besar dan arahnya?',
    'Hapus penipisan dari program. Apa yang terjadi pada hasil ambang ganda?',
    'Tambahkan derau bersimpangan baku 20, lalu bandingkan hasil dengan dan tanpa penghalusan.',
    'Bagaimana cara memilih ambang tinggi secara otomatis dari sebaran gradien?'
  ],
  kunci: [
    {
      petunjuk: 'Kernel gx mengurangi kolom kiri dari kolom kanan. Baris atas dan bawahnya sama, jadi berapa gy?',
      jawab: `- **gx** = (80 − 10) × 1 + (80 − 10) × 2 + (80 − 10) × 1 = **280**
- **gy** = (10 + 2×10 + 80) − (10 + 2×10 + 80) = **0**
- **Besar** = √(280² + 0²) = **280**
- **Arah** = atan2(0, 280) = **0°**

**Membacanya:** terangnya naik ke kanan. Garis tepinya sendiri **tegak**, yaitu tegak lurus terhadap arah gradien.

**Periksa dengan rumus di halaman ini:** tepi tegak setinggi 70 memberi 4 × 70 = 280.`
    },
    {
      petunjuk: 'Tepi hasil Sobel tebalnya tiga atau empat piksel. Siapa yang biasanya merampingkannya?',
      jawab: '**Tepinya tetap tebal.** Ambang ganda hanya memilih piksel yang cukup kuat atau yang tersambung ke yang kuat. Ia tidak memeriksa apakah piksel itu berada di puncaknya.',
      bahasa: 'python',
      kode: `import math, random
T, L = 14, 30; r = random.Random(6)
citra = [[(170 if (x - 9) ** 2 + ((y - 7) * 1.6) ** 2 < 60 else 95 if x >= 21 and 3 <= y <= 10 else 60) + r.gauss(0, 4) for x in range(L)] for y in range(T)]
at = lambda c, y, x: c[min(T - 1, max(0, y))][min(L - 1, max(0, x))]
K = ((-1, 0, 1), (-2, 0, 2), (-1, 0, 1)); M = [[0] * L for _ in range(T)]; A = [[0] * L for _ in range(T)]
for y in range(T):
    for x in range(L):
        gx, gy = (sum(K[a][b] * at(citra, y + (a if d else b) - 1, x + (b if d else a) - 1) for a in range(3) for b in range(3)) for d in (1, 0))
        M[y][x], A[y][x] = math.hypot(gx, gy), math.degrees(math.atan2(gy, gx)) % 180
def tipis():
    h = [[0] * L for _ in range(T)]
    for y in range(T):
        for x in range(L):
            dy, dx = [(0, 1), (1, 1), (1, 0), (1, -1)][round(A[y][x] / 45) % 4]
            if M[y][x] >= at(M, y + dy, x + dx) and M[y][x] > at(M, y - dy, x - dx): h[y][x] = M[y][x]
    return h
def ganda(m, rendah=60, tinggi=200):
    antre = [(y, x) for y in range(T) for x in range(L) if m[y][x] >= tinggi]; s = set(antre)
    while antre:
        y, x = antre.pop()
        for p in ((y + a, x + b) for a in (-1, 0, 1) for b in (-1, 0, 1)):
            if p not in s and 0 <= p[0] < T and 0 <= p[1] < L and m[p[0]][p[1]] >= rendah: s.add(p); antre.append(p)
    return s
a, b = ganda(tipis()), ganda(M)
print(f"dengan penipisan {len(a)} piksel, tanpa penipisan {len(b)} piksel")
for y in range(2, 12): print("".join(".#"[(y, x) in a] for x in range(20)), "  ", "".join(".#"[(y, x) in b] for x in range(20)))`,
      keluaran: `dengan penipisan 40 piksel, tanpa penipisan 96 piksel
......#...###.......    ....###########.....
....##.###...##.....    ..###############...
..##...........##...    .#####.......#####..
..#.............#...    .###...........###..
.#..............#...    .##.............##..
..#.............#...    .##.............##..
..#.............#...    .##.............##..
..#.............#...    .###...........###..
..##...........##...    .#####.......#####..
....##.#####.##.....    ..###############...`,
      catatan: `**Akibat lainnya:** letak tepinya menjadi kabur. Kalau garis ini dipakai untuk mengukur lebar sebuah baut, kesalahannya bisa beberapa piksel di setiap sisi.

**Kebocoran juga lebih mudah terjadi.** Pita yang tebal lebih gampang menyentuh pita tetangganya, sehingga dua benda bisa tersambung.`
    },
    {
      petunjuk: 'Derau yang besar membuat perbedaan antarpiksel di daerah yang rata. Apa yang dilihat Sobel di sana?',
      bahasa: 'python',
      kode: `import math, random
N = 40
bersih = [[100 if 12 <= x < 28 and 12 <= y < 28 else 60 for x in range(N)] for y in range(N)]
r = random.Random(3); kotor = [[v + r.gauss(0, 20) for v in b] for b in bersih]
at = lambda c, y, x: c[min(N - 1, max(0, y))][min(N - 1, max(0, x))]
def gauss(c, s):
    R = math.ceil(2 * s); k = [math.exp(-i * i / (2 * s * s)) for i in range(-R, R + 1)]; j = sum(k)
    c = [[sum(w * at(c, y, x + i - R) for i, w in enumerate(k)) / j for x in range(N)] for y in range(N)]
    return [[sum(w * at(c, y + i - R, x) for i, w in enumerate(k)) / j for x in range(N)] for y in range(N)]
def sobel(c):
    K = ((-1, 0, 1), (-2, 0, 2), (-1, 0, 1))
    return [[math.hypot(sum(K[a][b] * at(c, y + a - 1, x + b - 1) for a in range(3) for b in range(3)), sum(K[b][a] * at(c, y + a - 1, x + b - 1) for a in range(3) for b in range(3))) for x in range(N)] for y in range(N)]
S = sobel(bersih); benar = {(y, x) for y in range(N) for x in range(N) if S[y][x] > 60}
print("banyak piksel tepi diambil sama dengan kunci:", len(benar))
for nama, c in (("tanpa derau", bersih), ("derau, langsung Sobel", kotor), ("derau, Gauss 1", gauss(kotor, 1)), ("derau, Gauss 2", gauss(kotor, 2)), ("derau, Gauss 4", gauss(kotor, 4))):
    m = sobel(c); t = sorted((m[y][x] for y in range(N) for x in range(N)), reverse=True)[len(benar) - 1]
    h = {(y, x) for y in range(N) for x in range(N) if m[y][x] >= t}
    datar = [m[y][x] for y in range(N) for x in range(N) if (y, x) not in benar]
    print(f"{nama:<22}: tepat {len(h & benar) / len(h):4.0%} | gradien di daerah polos, rata-rata {sum(datar) / len(datar):5.1f}")`,
      keluaran: `banyak piksel tepi diambil sama dengan kunci: 124
tanpa derau           : tepat 100% | gradien di daerah polos, rata-rata   0.2
derau, langsung Sobel : tepat  41% | gradien di daerah polos, rata-rata  85.0
derau, Gauss 1        : tepat  77% | gradien di daerah polos, rata-rata  32.8
derau, Gauss 2        : tepat  72% | gradien di daerah polos, rata-rata  16.4
derau, Gauss 4        : tepat  57% | gradien di daerah polos, rata-rata  11.4`,
      catatan: `**Derau membuat gradien di daerah yang seharusnya nol.** Penghalusan mengecilkannya lebih banyak daripada mengecilkan tepi yang sebenarnya.

**Ada titik terbaiknya.** Gauss 1 atau 2 menolong. Gauss 4 terlalu kuat: tepinya melebar dan bergeser, terutama di sudut-sudutnya.

**Karena itu Canny selalu dimulai dengan penghalusan,** dan besarnya menjadi pengaturan pertama yang dicari.`
    },
    {
      petunjuk: 'Sebagian besar piksel bukan tepi. Kira-kira berapa persen piksel yang memang tepi?',
      jawab: `**Dua cara yang umum:**

1. **Persentil.** Anggap sekitar 80% piksel bukan tepi, lalu pakai persentil ke-80 dari besar gradiennya sebagai ambang tinggi. Ambang rendahnya 40% dari ambang tinggi. MATLAB memakai cara yang mirip
2. **Otsu pada gradiennya.** Biarkan Otsu memisahkan gradien menjadi dua kelompok`,
      bahasa: 'python',
      kode: `import math, random
r = random.Random(1)
def sebaran(kuat, porsi=.06): return [abs(r.gauss(kuat, kuat * .2)) if r.random() < porsi else abs(r.gauss(0, 12)) for _ in range(5000)]
def otsu(d):
    h = [0] * 512
    for v in d: h[min(511, int(v))] += 1
    n, total, w, s, best = len(d), sum(i * k for i, k in enumerate(h)), 0, 0, (-1, 0)
    for t, k in enumerate(h):
        w += k; s += t * k
        if 0 < w < n: best = max(best, (w * (n - w) * (s / w - (total - s) / (n - w)) ** 2, t))
    return best[1]
for kuat in (80, 200, 400):
    d = sebaran(kuat); p = sorted(d)[int(.94 * len(d))]
    print(f"tepi sekuat {kuat}: persentil 80 = {sorted(d)[4000]:3.0f}, persentil 94 = {p:3.0f}, Otsu = {otsu(d)}")`,
      keluaran: `tepi sekuat 80: persentil 80 =  17, persentil 94 =  55, Otsu = 45
tepi sekuat 200: persentil 80 =  17, persentil 94 =  38, Otsu = 113
tepi sekuat 400: persentil 80 =  17, persentil 94 = 273, Otsu = 225`,
      catatan: `**Yang terlihat:** persentil 80 selalu jatuh di dalam derau, karena di sini tepinya hanya 6%. Persentil 94 pas untuk dua di antaranya dan meleset untuk yang tengah, karena porsi tepinya kebetulan sedikit di bawah 6%. Padahal di sini kita **sudah tahu** porsinya. Otsu mengikuti kekuatan tepinya sendiri.

**Tidak ada yang selalu benar.** Foto langit punya sedikit tepi, foto dedaunan banyak. Uji pada beberapa puluh gambar dari sumber yang sama, lalu lihat hasilnya dengan mata.`
    }
  ]
});

TOPICS.push({
  id: 'citra-segmentasi',
  judul: 'Segmentasi: Otsu & Komponen Terhubung',
  kategori: 'citra',
  tag: ['segmentasi', 'otsu', 'ambang adaptif', 'komponen terhubung', 'IoU', 'latar', 'pelabelan'],
  ringkas: 'Segmentasi memisahkan benda dari latar; Otsu mencari ambangnya sendiri dari histogram, ambang lokal mengatasi bayangan, dan pelabelan komponen menghitung bendanya.',

  fungsi: `**Memisahkan "benda" dari "latar", lalu menghitung dan mengukurnya.**

Terpakai di:

- **Menghitung sel, butir beras, atau pil**
- **OCR** — memisahkan huruf dari kertas
- **Pemeriksaan pabrik** — ada bagian yang hilang atau tidak
- **Potong latar** — sebelum gambar dikenali mesin`,

  feynman: {
    inti: `Kamu menaburkan kancing hitam di kertas putih dan ingin menghitungnya. Langkah pertama: tentukan **seberapa gelap** sesuatu harus dianggap kancing. Langkah kedua: hitung **gumpalan** gelapnya.

Otsu menentukan batas gelap itu sendiri. Ia mencoba semua batas yang mungkin dan memilih yang membuat kedua kelompok, gelap dan terang, paling berjauhan.

Lalu ada yang berdiri menghalangi lampu, dan separuh kertas tertutup bayangan. Kertas di dalam bayangan sekarang segelap kancing. Satu batas untuk semua tidak lagi bekerja. Solusinya: jangan tanya "apakah ini gelap?", tanyakan "apakah ini **lebih gelap daripada sekitarnya**?"`,
    istilah: [
      { awam: 'batas gelap yang dicari otomatis', teknis: 'ambang Otsu' },
      { awam: 'lebih gelap daripada sekitarnya', teknis: 'ambang lokal (adaptif)' },
      { awam: 'satu gumpalan piksel yang bersentuhan', teknis: 'komponen terhubung' },
      { awam: 'irisan dibagi gabungan dengan jawaban benar', teknis: 'IoU' },
      { awam: 'bersentuhan lewat sisi, atau juga lewat sudut', teknis: 'ketetanggaan-4 dan ketetanggaan-8' }
    ],
    uji: [
      'Kapan Otsu gagal, walaupun bendanya jelas terlihat?',
      'Kenapa dua kancing yang menempel terhitung satu?',
      'Apa beda ketetanggaan-4 dan ketetanggaan-8?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memisahkan benda dari latar, menghitungnya, dan mengukur ketepatannya.',
    alat: ['Python', 'OpenCV untuk pekerjaan nyata', 'Foto benda dengan jawaban yang ditandai manual'],
    langkah: [
      { judul: 'Lihat histogramnya',
        isi: `Dua gundukan yang terpisah berarti Otsu cocok. Satu gundukan lebar berarti ada bayangan atau beda terangnya terlalu kecil.` },
      { judul: 'Bersihkan derau',
        isi: `Median 3 × 3 sebelum mencari ambang.` },
      { judul: 'Pilih ambang',
        isi: `Cahaya rata: Otsu. Ada bayangan: ambang lokal dengan jendela **lebih besar daripada bendanya**.` },
      { judul: 'Labeli dan saring',
        isi: `Beri nomor tiap komponen, lalu buang yang terlalu kecil.` },
      { judul: 'Ukur dengan IoU',
        isi: `Bandingkan dengan beberapa gambar yang kamu tandai sendiri. Jangan hanya mengandalkan mata.` }
    ],
    cek: [
      'Pencahayaan diperiksa sebelum memilih metode',
      'Jendela ambang lokal lebih besar daripada benda',
      'Komponen kecil disaring dengan batas yang jelas alasannya',
      'Hasil dibandingkan dengan jawaban manual'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — satu batas atau batas yang ikut menyesuaikan',

  konsep: `
**Ambang global**

Piksel dengan nilai di bawah t adalah benda, sisanya latar. Seluruh masalahnya adalah memilih t.

**Metode Otsu**

Untuk setiap t, bagi piksel menjadi dua kelompok dan hitung **ragam antarkelompok**:

**w₀ · w₁ · (μ₀ − μ₁)²**

w adalah banyak piksel tiap kelompok dan μ rata-ratanya. Pilih t yang terbesar. Ini sama dengan mencari pembagian yang membuat isi setiap kelompok paling seragam. Cukup satu lintasan pada 256 tingkat.

Otsu bekerja baik kalau histogramnya bergunduk dua dan ukurannya tidak terlalu timpang.

**Ambang lokal**

Bandingkan setiap piksel dengan **rata-rata di jendelanya**, dikurangi sedikit selisih. Selisih itu mencegah derau di daerah polos ditandai sebagai benda. Dengan tabel jumlah kumulatif (integral image), biayanya tetap berapa pun besar jendelanya.

**Pelabelan komponen terhubung**

Telusuri gambar. Setiap menemukan piksel benda yang belum bernomor, beri nomor baru dan sebarkan ke semua yang tersambung. Itu **BFS atau DFS** pada kisi, seperti di Struktur Data.

**Benda yang menempel**

Komponennya menjadi satu. Cara memisahkannya: erosi (topik berikutnya) atau **watershed**.

**Segmentasi masa kini**

U-Net dan model sejenis memberi label untuk setiap piksel dan bisa membedakan jenis benda. Untuk kertas putih dengan benda gelap, Otsu masih cukup, jauh lebih cepat, dan tidak memerlukan data latih.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for t in range(256):
    w += h[t]                  # piksel sampai tingkat t
    s += t * h[t]
    if 0 < w < n:
        selisih = s / w - (total - s) / (n - w)
        terbaik = max(terbaik, (w * (n - w) * selisih ** 2, t))`,
      penjelasan: `
**Bagian 1**: dengan cahaya rata, Otsu memilih 176 dan hasilnya sempurna (IoU 1,00): empat benda dengan luas 69, 24, 72, dan 15 piksel. Penomorannya mengikuti urutan ditemukan dari atas.

**Bagian 2**: pada bayangan 60, Otsu masih benar. Pada 120, IoU-nya turun ke 0,60, dan pada 160 ke 0,45, karena kertas di kanan sudah segelap benda di kiri. Ambang lokal bertahan di 0,97.

**Bagian 3**: selisih yang terlalu kecil (4) membuat derau ikut ditandai: 9 komponen. Menyaring komponen di bawah 8 piksel mengembalikannya menjadi 4.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Segmentasi: ambang Otsu, ambang lokal, dan
# pelabelan komponen terhubung.
# ============================================
import random

T, L = 16, 44
acak = random.Random(12)
benda = [[(x - 7) ** 2 + (y - 7) ** 2 <= 20
          or (17 <= x <= 25 and 4 <= y <= 11)
          or (33 <= x <= 40 and 3 <= y <= 5)
          or (35 <= x <= 37 and 9 <= y <= 13)
          for x in range(L)] for y in range(T)]


def foto(bayangan):
    """Benda gelap di kertas terang; kanan makin gelap."""
    return [[max(0, min(255, round((90 if benda[y][x] else 200)
             - bayangan * x / L + acak.gauss(0, 8))))
             for x in range(L)] for y in range(T)]


def otsu(c):
    h = [0] * 256
    for b in c:
        for v in b:
            h[v] += 1
    n, total = T * L, sum(i * k for i, k in enumerate(h))
    w = s = 0
    terbaik = (-1, 0)
    for t in range(256):
        w += h[t]
        s += t * h[t]
        if 0 < w < n:
            selisih = s / w - (total - s) / (n - w)
            terbaik = max(terbaik, (w * (n - w) * selisih ** 2, t))
    return terbaik[1]


def lokal(c, r, c0):
    h = []
    for y in range(T):
        b = []
        for x in range(L):
            j = [c[p][q] for p in range(max(0, y - r), min(T, y + r + 1))
                 for q in range(max(0, x - r), min(L, x + r + 1))]
            b.append(c[y][x] < sum(j) / len(j) - c0)
        h.append(b)
    return h


def label(b):
    lab, ukuran = {}, []
    for y in range(T):
        for x in range(L):
            if b[y][x] and (y, x) not in lab:
                ukuran.append(0)
                antre = [(y, x)]
                lab[y, x] = len(ukuran)
                while antre:
                    p, q = antre.pop()
                    ukuran[-1] += 1
                    for r, s in ((p+1, q), (p-1, q), (p, q+1), (p, q-1)):
                        if (0 <= r < T and 0 <= s < L and b[r][s]
                                and (r, s) not in lab):
                            lab[r, s] = len(ukuran)
                            antre.append((r, s))
    return lab, ukuran


def iou(b):
    i = sum(p and q for a, d in zip(b, benda) for p, q in zip(a, d))
    g = sum(p or q for a, d in zip(b, benda) for p, q in zip(a, d))
    return i / g


rata = foto(0)
t = otsu(rata)
b = [[v <= t for v in r] for r in rata]
lab, uk = label(b)
print(f"1) Cahaya rata: ambang Otsu {t}, IoU {iou(b):.2f},"
      f" {len(uk)} benda, luas {uk}")
for y in range(T):
    print("  " + "".join(str(lab.get((y, x), ".")) for x in range(L)))

print("\n2) Sisi kanan tertutup bayangan")
for g in (60, 120, 160):
    c = foto(g)
    t = otsu(c)
    o = [[v <= t for v in r] for r in c]
    k = lokal(c, 7, 12)
    print(f"  bayangan {g:3}: Otsu {t:3} IoU {iou(o):.2f}"
          f"   ambang lokal IoU {iou(k):.2f}")

print("\n3) Menghitung benda setelah membuang komponen < 8 piksel")
for c0 in (12, 4):
    _, uk = label(lokal(foto(120), 7, c0))
    print(f"  selisih {c0:2}: mentah {len(uk):2} komponen, disaring"
          f" {sum(u >= 8 for u in uk)}")`
  },

  output: `1) Cahaya rata: ambang Otsu 176, IoU 1.00, 4 benda, luas [69, 24, 72, 15]
  ............................................
  ............................................
  ............................................
  .....11111.......................22222222...
  ....1111111......333333333.......22222222...
  ...111111111.....333333333.......22222222...
  ...111111111.....333333333..................
  ...111111111.....333333333..................
  ...111111111.....333333333..................
  ...111111111.....333333333.........444......
  ....1111111......333333333.........444......
  .....11111.......333333333.........444......
  ...................................444......
  ...................................444......
  ............................................
  ............................................

2) Sisi kanan tertutup bayangan
  bayangan  60: Otsu 126 IoU 1.00   ambang lokal IoU 1.00
  bayangan 120: Otsu 107 IoU 0.60   ambang lokal IoU 0.99
  bayangan 160: Otsu 103 IoU 0.45   ambang lokal IoU 0.97

3) Menghitung benda setelah membuang komponen < 8 piksel
  selisih 12: mentah  4 komponen, disaring 4
  selisih  4: mentah  9 komponen, disaring 4`,

  proyek: [
    {
      nama: 'Tangan di bawah bayangan buatan (dataset praktikum Kecerdasan Buatan)',
      isi: `Gambar di dataset praktikumku punya latar putih yang rata, sehingga Otsu bekerja baik. Pada satu gambar gunting, ambangnya 218 dan hasilnya **satu** komponen utuh seluas 4.534 piksel.

Lalu kutambahkan bayangan buatan yang makin gelap ke arah kanan:

| Bayangan di tepi kanan | IoU Otsu | IoU ambang lokal |
|---|---|---|
| 60 tingkat | 0,42 | 0,82 |
| 120 tingkat | 0,38 | 0,77 |
| 160 tingkat | 0,38 | 0,75 |

Bayangan ringan saja sudah merusak Otsu, karena beda antara tangan (median 192) dan latar (254) cuma sekitar 60 tingkat. Itu persis sebesar bayangannya.

Ambang lokal jauh lebih tahan, tetapi tidak sempurna. Ini juga peringatan untuk model yang dilatih pada gambar berlatar putih bersih: foto kamar sungguhan hampir selalu berbayangan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai Otsu pada foto dengan bayangan.',
      kenapa: 'Satu ambang tidak bisa membedakan latar gelap dari benda.',
      benar: 'Pakai ambang lokal, atau ratakan pencahayaannya dulu.'
    },
    {
      salah: 'Jendela ambang lokal lebih kecil daripada bendanya.',
      kenapa: 'Di tengah benda, sekitarnya juga benda, sehingga bagian tengahnya berlubang.',
      benar: 'Pilih jendela yang lebih besar daripada benda terbesar.'
    },
    {
      salah: 'Menghitung komponen tanpa menyaring.',
      kenapa: 'Setiap bintik dihitung sebagai benda.',
      benar: 'Buang komponen yang terlalu kecil.'
    },
    {
      salah: 'Menilai segmentasi dengan akurasi piksel.',
      kenapa: 'Kalau bendanya hanya 5% dari gambar, "semua latar" sudah benar 95%.',
      benar: 'Pakai IoU.'
    }
  ],

  analogi: `Bayangkan **menyortir murid menurut tinggi** menjadi "tinggi" dan "pendek", tanpa penggaris.

Otsu menjajarkan semuanya, lalu mencari celah yang membuat kedua kelompok paling berbeda. Cara itu berhasil kalau mereka memang terdiri dari dua kelompok, misalnya kelas 1 dan kelas 6.

Sekarang sebagian murid berdiri di tanah yang miring. Yang di atas tampak tinggi semua. Lebih adil membandingkan setiap murid dengan **teman di sebelahnya**.`,

  latihan: [
    'Piksel: 10, 12, 11, 200, 210, 205. Hitung ragam antarkelompok untuk t = 12 dan t = 200.',
    'Ganti ketetanggaan-4 dengan ketetanggaan-8. Gambar seperti apa yang hasilnya berbeda?',
    'Pada bagian 2, kecilkan jendela lokal menjadi r = 2. Apa yang terjadi pada kotak besarnya?',
    'Rancang cara menghitung koin yang saling menempel di sebuah foto.'
  ],
  kunci: [
    {
      petunjuk: 'Piksel yang sama dengan t atau lebih kecil masuk kelompok pertama. Pakai w₀ · w₁ · (μ₀ − μ₁)².',
      jawab: `**t = 12:** kelompok pertama {10, 12, 11}, kelompok kedua {200, 210, 205}

3 × 3 × (11 − 205)² = 9 × 37.636 = **338.724**

**t = 200:** kelompok pertama {10, 12, 11, 200}, kelompok kedua {210, 205}

μ₀ = 58,25 dan μ₁ = 207,5 → 4 × 2 × (149,25)² = 8 × 22.275,6 = **178.204,5**

**t = 12 menang,** sesuai dengan mata: tiga piksel gelap dan tiga piksel terang.

**Kenapa hasilnya sama untuk t = 12 sampai 199:** pembagiannya tidak berubah di sepanjang rentang itu. Pustaka biasanya mengembalikan yang pertama. Nilai di tengah rentang (sekitar 106) lebih aman kalau gambar berikutnya sedikit berbeda terangnya.`
    },
    {
      petunjuk: 'Dengan ketetanggaan-8, piksel yang bersentuhan di sudutnya juga dianggap tersambung.',
      bahasa: 'python',
      kode: `teks = """
#......##..
.#.....##..
..#......##
...#.....##
.......#...
......#.#..
.......#...""".strip().split("\\n")
def hitung(arah, isi="#"):
    s = {(y, x) for y, b in enumerate(teks) for x, c in enumerate(b) if c == isi}; ukuran = []
    while s:
        antre = [s.pop()]; n = 0
        while antre:
            y, x = antre.pop(); n += 1
            for p in ((y + a, x + b) for a, b in arah):
                if p in s: s.remove(p); antre.append(p)
        ukuran.append(n)
    return len(ukuran), sorted(ukuran, reverse=True)
E4 = [(0, 1), (0, -1), (1, 0), (-1, 0)]; E8 = E4 + [(1, 1), (1, -1), (-1, 1), (-1, -1)]
print("ketetanggaan-4:", hitung(E4)); print("ketetanggaan-8:", hitung(E8))
print("latar dengan ketetanggaan-4:", hitung(E4, ".")[0], "daerah | dengan ketetanggaan-8:", hitung(E8, ".")[0])`,
      keluaran: `ketetanggaan-4: (10, [4, 4, 1, 1, 1, 1, 1, 1, 1, 1])
ketetanggaan-8: (3, [8, 4, 4])
latar dengan ketetanggaan-4: 3 daerah | dengan ketetanggaan-8: 1`,
      catatan: `**Gambar yang hasilnya berbeda:**

- **Garis miring setebal satu piksel:** satu garis, atau empat titik terpisah
- **Dua kotak yang bersentuhan di sudut:** satu benda, atau dua
- **Belah ketupat kecil:** satu cincin, atau empat titik

**Aturan yang menjaga hasilnya masuk akal: pakai yang berlawanan untuk benda dan latarnya.** Kalau bendanya 8, latarnya 4. Dengan begitu, cincin belah ketupat tadi benar-benar mengurung satu piksel di dalamnya.`
    },
    {
      petunjuk: 'Bayangkan jendela 5 × 5 yang seluruhnya berada di dalam kotak besar. Berapa rata-ratanya dibanding piksel tengahnya?',
      bahasa: 'python',
      kode: `import random
T, L = 16, 24; r = random.Random(12)
benda = [[4 <= x <= 14 and 2 <= y <= 12 for x in range(L)] for y in range(T)]
foto = [[(90 if benda[y][x] else 200) - 60 * x / L + r.gauss(0, 6) for x in range(L)] for y in range(T)]
def lokal(R, c0=12):
    h = []
    for y in range(T):
        b = []
        for x in range(L):
            w = [foto[p][q] for p in range(max(0, y - R), min(T, y + R + 1)) for q in range(max(0, x - R), min(L, x + R + 1))]
            b.append(foto[y][x] < sum(w) / len(w) - c0)
        h.append(b)
    return h
for R in (2, 5, 12):
    h = lokal(R); isi = sum(a and b for p, q in zip(h, benda) for a, b in zip(p, q)); gab = sum(a or b for p, q in zip(h, benda) for a, b in zip(p, q))
    print(f"r = {R:>2}: {isi} dari {sum(map(sum, benda))} piksel kotak ditemukan, IoU {isi / gab:.2f}")
for b in lokal(2)[1:14]: print("  " + "".join(".#"[v] for v in b))`,
      keluaran: `r =  2: 73 dari 121 piksel kotak ditemukan, IoU 0.58
r =  5: 117 dari 121 piksel kotak ditemukan, IoU 0.93
r = 12: 121 dari 121 piksel kotak ditemukan, IoU 1.00
  .......................#
  ....###########.........
  ....###########..#......
  ....##.......##.........
  ....##....#..##.........
  ....##.......##.........
  ....##.......##.........
  ....##.......##.........
  ....##.......##.........
  ....##.......##.........
  ....###########.........
  ....###########.......##
  ........................`,
      catatan: `**Kotaknya menjadi berlubang.** Hanya bingkainya yang tersisa.

**Sebabnya:** di tengah kotak, semua tetangganya sama gelapnya. Rata-rata jendelanya sama dengan pikselnya sendiri, jadi tidak ada yang "lebih gelap daripada sekitarnya".

**Aturannya:** jendelanya harus lebih lebar daripada bagian tertebal dari benda yang dicari. Untuk tulisan, lebih lebar daripada tebal goresannya. Karena itu cara ini cocok untuk teks dan kurang cocok untuk benda besar.`
    },
    {
      petunjuk: 'Dua koin yang menempel berbentuk seperti angka 8. Di bagian mana jarak ke latarnya paling besar?',
      jawab: `**Rancangannya, memakai jarak ke latar:**

1. Ambang dengan Otsu, lalu tutup lubang kecil akibat pantulan cahaya
2. Hitung jarak setiap piksel koin ke latar terdekat. Bagian tengah setiap koin menjadi puncaknya, dan bagian yang menempel menjadi lembah
3. Ambil piksel yang jaraknya lebih dari sekitar 60% jarak terbesar. Koin-koinnya menjadi terpisah
4. Hitung komponennya`,
      bahasa: 'python',
      kode: `import math
T, L = 22, 50; pusat = [(8, 9, 6), (19, 10, 6), (29, 12, 5), (40, 10, 6)]
g = {(y, x) for y in range(T) for x in range(L) if any((x - a) ** 2 + (y - b) ** 2 <= r * r for a, b, r in pusat)}
latar = [(y, x) for y in range(T) for x in range(L) if (y, x) not in g]
jarak = {p: min(math.dist(p, q) for q in latar) for p in g}
def komponen(s):
    s, n = set(s), 0
    while s:
        antre = [s.pop()]; n += 1
        while antre:
            y, x = antre.pop()
            for p in ((y + a, x + b) for a in (-1, 0, 1) for b in (-1, 0, 1)):
                if p in s: s.remove(p); antre.append(p)
    return n
print("koin sebenarnya", len(pusat), "| komponen langsung", komponen(g))
for f in (.2, .4, .6, .9): print(f"inti di atas {f:.0%} jarak terbesar: {komponen(p for p in g if jarak[p] > f * max(jarak.values()))} koin")`,
      keluaran: `koin sebenarnya 4 | komponen langsung 1
inti di atas 20% jarak terbesar: 2 koin
inti di atas 40% jarak terbesar: 2 koin
inti di atas 60% jarak terbesar: 4 koin
inti di atas 90% jarak terbesar: 3 koin`,
      catatan: `**Kelemahannya terlihat di baris terakhir:** pada ambang 90%, koin yang lebih kecil hilang. Kalau ukurannya sangat berbeda, tidak ada satu ambang yang cocok untuk semua. Pakai **puncak setempat** sebagai penanda, lalu watershed.

**Pemeriksaan sederhana yang sering cukup:** kalau semua koinnya sejenis, bagi luas setiap gumpalan dengan luas satu koin.

**Kalau boleh mengatur fotonya, itu lebih murah daripada semua program:** goyangkan nampannya supaya koinnya terpisah.`
    }
  ]
});

TOPICS.push({
  id: 'citra-morfologi',
  judul: 'Morfologi & Ciri Bentuk',
  kategori: 'citra',
  tag: ['morfologi', 'erosi', 'dilasi', 'opening', 'closing', 'kebulatan', 'ciri bentuk'],
  ringkas: 'Erosi mengikis dan dilasi menebalkan; gabungannya membersihkan hasil segmentasi, lalu ciri seperti luas dan kebulatan merangkum bentuk benda menjadi beberapa angka.',

  fungsi: `**Merapikan gambar hitam-putih hasil segmentasi, lalu mengukur bentuknya.**

Terpakai di:

- **Membersihkan bintik dan lubang** setelah ambang
- **Memisahkan benda yang menempel tipis**
- **OCR** — menyambung huruf yang putus
- **Mengenali bentuk** — bundar, memanjang, atau berlekuk`,

  feynman: {
    inti: `Bayangkan sebuah pulau di peta. **Erosi** adalah air laut yang naik: pantainya mundur, tanjung tipis hilang, dan pulau-pulau kecil tenggelam. **Dilasi** adalah air yang surut: pantainya melebar, danau kecil mengering, dan pulau yang berdekatan menyatu.

Kalau air naik lalu surut lagi, pulau besar kembali ke ukuran semula, tetapi pulau kecil yang sudah tenggelam **tidak muncul lagi**. Itu cara membuang bintik.

Kalau dibalik, surut dulu baru naik, danau kecil tertutup dan pulau besarnya tetap. Itu cara menambal lubang. Urutannya menentukan apa yang hilang.`,
    istilah: [
      { awam: 'air naik, pantai mundur', teknis: 'erosi' },
      { awam: 'air surut, pantai melebar', teknis: 'dilasi' },
      { awam: 'naik lalu surut: bintik hilang', teknis: 'pembukaan (opening)' },
      { awam: 'surut lalu naik: lubang tertutup', teknis: 'penutupan (closing)' },
      { awam: 'bentuk alat pengikisnya', teknis: 'elemen penstruktur' }
    ],
    uji: [
      'Kenapa pembukaan membuang bintik tetapi tidak mengecilkan benda besar?',
      'Kapan penutupan justru merugikan?',
      'Kenapa kebulatan bisa membedakan kepalan dari telapak yang terbuka?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membersihkan hasil segmentasi dan menghitung ciri bentuk yang tidak bergantung pada ukuran.',
    alat: ['Python', 'OpenCV untuk pekerjaan nyata', 'Citra hitam-putih hasil segmentasi'],
    langkah: [
      { judul: 'Tentukan mana benda',
        isi: `Pastikan benda bernilai 1 dan latar 0. Kalau terbalik, erosi menjadi dilasi.` },
      { judul: 'Ukur gangguannya',
        isi: `Lihat ukuran bintik dan lubang yang terbesar. Elemen penstruktur harus **sedikit lebih besar** daripada itu dan lebih kecil daripada bagian benda yang penting.` },
      { judul: 'Buka, lalu tutup',
        isi: `Bintik dibuang dulu. Kalau ditutup dulu, bintik bisa menempel ke benda.` },
      { judul: 'Hitung cirinya',
        isi: `Luas, keliling, kebulatan, kepadatan, dan perbandingan sisi untuk setiap komponen.` },
      { judul: 'Uji ketahanannya',
        isi: `Putar dan perbesar gambarnya. Ciri yang baik hampir tidak berubah.` }
    ],
    cek: [
      'Nilai 1 memang mewakili benda',
      'Bagian tipis yang penting tidak ikut terkikis',
      'Ciri yang dipakai tidak bergantung pada ukuran',
      'Benda yang menyentuh pinggir gambar ditangani terpisah'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — air naik, air surut',

  konsep: `
**Dua operasi dasar**

Pasang elemen penstruktur E di setiap piksel:

- **Erosi** — piksel bertahan kalau **seluruh** E berada di dalam benda
- **Dilasi** — piksel menyala kalau E menyentuh **sedikitnya satu** piksel benda

Keduanya berpasangan: mengikis benda sama dengan menebalkan latar.

**Gabungannya**

- **Pembukaan** = erosi lalu dilasi. Membuang bintik dan jembatan tipis.
- **Penutupan** = dilasi lalu erosi. Menutup lubang dan celah sempit.
- **Gradien morfologi** = dilasi − erosi, atau asli − erosi. Memberi garis tepi.

Pembukaan dan penutupan bersifat **idempoten**: dilakukan dua kali hasilnya sama dengan sekali.

**Ciri bentuk**

- **Luas** — banyak piksel
- **Kebulatan** — 4π · luas / keliling²; lingkaran sempurna bernilai 1
- **Kepadatan** — luas dibagi luas selubung cembungnya; jari yang terbuka membuatnya turun
- **Isi kotak** — luas dibagi kotak pembatasnya
- **Perbandingan sisi** — tinggi dibagi lebar

Kecuali luas, semuanya tidak berubah kalau bendanya diperbesar. Momen Hu juga tahan terhadap putaran.

**Hati-hati dengan keliling**

Menghitung sisi piksel membuat garis miring menjadi tangga yang lebih panjang daripada sebenarnya. Kebulatan dari cara ini tidak bisa dibandingkan dengan angka dari buku, tetapi masih bisa dipakai untuk **membandingkan antarbenda**.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`erosi = lambda s, e: {(y, x) for y, x in s
                      if all((y + a, x + b) in s for a, b in e)}
dilasi = lambda s, e: {(y + a, x + b) for y, x in s for a, b in e}
buka = lambda s, e: dilasi(erosi(s, e), e)
tutup = lambda s, e: erosi(dilasi(s, e), e)`,
      penjelasan: `
**Bagian 1**: ada dua benda, tetapi terhitung 5 komponen karena ada bintik. Kedua bendanya juga tersambung oleh jembatan setebal satu piksel.

**Bagian 2**: pembukaan membuang semua bintik **dan** memutus jembatannya: tepat 2 komponen. Harganya, lubang di benda kiri melebar dan benda kanan kehilangan sebagian sisinya.

**Bagian 3**: penutupan menambal lubang, tetapi jembatannya dipertahankan, dan satu bintik di kanan malah menempel. Dua komponennya bukan dua benda: yang satu gabungan keduanya, yang lain bintik di kiri. **Hitungan yang benar bisa muncul dari hasil yang salah.**

**Bagian 5**: cakram berisi 1.257 piksel hanya mendapat kebulatan 0,59, kalah dari persegi (0,79), akibat keliling bertangga tadi. Batang tetap jelas berbeda: 0,17.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Morfologi: erosi, dilasi, buka, tutup, lalu
# mengukur bentuk.
# ============================================
import math

teks = """
..............................
..#....######.......####......
......########.....######..#..
......###..###.....######.....
......########.....######.....
...#..##############.####.....
......########.....######.....
......########.....######.....
.......######.......####......
.............#................
..............................""".strip().split("\n")
A = {(y, x) for y, b in enumerate(teks) for x, c in enumerate(b)
     if c == "#"}
T, L = len(teks), len(teks[0])
SILANG = [(0, 0), (0, 1), (0, -1), (1, 0), (-1, 0)]
KOTAK = [(a, b) for a in (-1, 0, 1) for b in (-1, 0, 1)]

erosi = lambda s, e: {(y, x) for y, x in s
                      if all((y + a, x + b) in s for a, b in e)}
dilasi = lambda s, e: {(y + a, x + b) for y, x in s for a, b in e}
buka = lambda s, e: dilasi(erosi(s, e), e)
tutup = lambda s, e: erosi(dilasi(s, e), e)


def komponen(s):
    s, k = set(s), []
    while s:
        antre, g = [s.pop()], set()
        while antre:
            y, x = antre.pop()
            g.add((y, x))
            for a, b in SILANG[1:]:
                if (y + a, x + b) in s:
                    s.remove((y + a, x + b))
                    antre.append((y + a, x + b))
        k.append(g)
    return sorted(k, key=len, reverse=True)


def gambar(judul, s):
    print(f"{judul}: {len(s)} piksel, {len(komponen(s))} komponen")
    for y in range(T):
        print("  " + "".join("#" if (y, x) in s else "."
                             for x in range(L)))


gambar("1) Asli", A)
B = buka(A, KOTAK)
gambar("\n2) Dibuka (erosi lalu dilasi)", B)
C = tutup(A, KOTAK)
gambar("\n3) Ditutup (dilasi lalu erosi)", C)
D = tutup(B, KOTAK)
print(f"\n4) Buka lalu tutup: {len(D)} piksel,"
      f" {len(komponen(D))} komponen")
print("   dibuka dua kali sama dengan sekali:",
      buka(B, KOTAK) == B)
print("   garis tepi (asli - erosi):",
      len(D - erosi(D, SILANG)), "piksel")


def ukur(s):
    luas = len(s)
    keliling = sum((y + a, x + b) not in s
                   for y, x in s for a, b in SILANG[1:])
    ys, xs = [p[0] for p in s], [p[1] for p in s]
    kotak = (max(ys) - min(ys) + 1) * (max(xs) - min(xs) + 1)
    return luas, keliling, 4 * math.pi * luas / keliling ** 2,\
        luas / kotak


print("\n5) Ciri bentuk")
batang = {(0, x) for x in range(16)}
persegi = {(y, x) for y in range(20) for x in range(20)}
cakram = {(y, x) for y in range(-20, 21) for x in range(-20, 21)
          if y * y + x * x <= 400}
print("  bentuk    luas keliling kebulatan isi kotak")
for n, s in (("batang", batang), ("persegi", persegi),
             ("cakram", cakram), ("benda 1", komponen(D)[0]),
             ("benda 2", komponen(D)[1])):
    print("  {:<8}{:6}{:9}{:10.2f}{:10.2f}".format(n, *ukur(s)))`
  },

  output: `1) Asli: 110 piksel, 5 komponen
  ..............................
  ..#....######.......####......
  ......########.....######..#..
  ......###..###.....######.....
  ......########.....######.....
  ...#..##############.####.....
  ......########.....######.....
  ......########.....######.....
  .......######.......####......
  .............#................
  ..............................

2) Dibuka (erosi lalu dilasi): 90 piksel, 2 komponen
  ..............................
  ....................####......
  ......###..###.....######.....
  ......###..###.....######.....
  ......########.....######.....
  ......########.......####.....
  ......########......#####.....
  ......########......#####.....
  .......######.......####......
  ..............................
  ..............................

3) Ditutup (dilasi lalu erosi): 118 piksel, 2 komponen
  ..............................
  ..#....######.......####......
  ......########.....#########..
  ......########.....######.....
  ......########.....######.....
  ...######################.....
  ......########.....######.....
  ......########.....######.....
  .......#######......####......
  .............#................
  ..............................

4) Buka lalu tutup: 95 piksel, 2 komponen
   dibuka dua kali sama dengan sekali: True
   garis tepi (asli - erosi): 44 piksel

5) Ciri bentuk
  bentuk    luas keliling kebulatan isi kotak
  batang      16       34      0.17      1.00
  persegi    400       80      0.79      1.00
  cakram    1257      164      0.59      0.75
  benda 1     54       30      0.75      0.96
  benda 2     41       28      0.66      0.85`,

  proyek: [
    {
      nama: 'Satu angka bentuk melawan 3.600 piksel (dataset praktikum Kecerdasan Buatan)',
      isi: `Di topik Overfitting (Machine Learning), tetangga terdekat yang membandingkan piksel hanya benar 44,6% pada seri tangan yang belum pernah dilihat. Untuk catatan ini kupisahkan tangannya dengan Otsu, lalu kuhitung ciri bentuknya. Setiap gambar digolongkan ke kelas yang rata-rata cirinya paling dekat.

| Ciri | Seri tangan disisihkan | Folder uji resmi |
|---|---|---|
| luas | 34,8% | 26,3% |
| kepadatan | 57,4% | 40,3% |
| **kebulatan** | **77,6%** | **70,4%** |
| empat ciri sekaligus | 72,1% | 64,0% |

Rata-rata kebulatan batu 0,32, gunting 0,18, dan kertas 0,13. Kepalan memang bundar, sedangkan jari yang terbuka memperpanjang keliling.

Satu angka yang dipilih dengan **memahami masalahnya** mengalahkan 3.600 piksel, dan menambah ciri lain malah menurunkan hasil. Catatan: aku mencoba beberapa ciri lalu melaporkan semuanya, dan percobaannya memakai seperenam gambar latih serta separuh gambar uji.`
    },
    {
      nama: 'Bintik 10%: morfologi saja tidak cukup (dataset praktikum Kecerdasan Buatan)',
      isi: `Pada gambar gunting yang 10% pikselnya dirusak, pembukaan justru **menghapus seluruh tangan** (IoU 0,00). Ambang Otsu sudah lebih dulu terkecoh, sehingga yang tersisa hanyalah bintik-bintik yang memang akan dibuang.

Setelah diberi median 3 × 3 sebelum ambang, IoU-nya 0,99, dan pembukaan maupun penutupan tidak memperbaiki apa pun lagi. Morfologi merapikan hasil yang **sudah hampir benar**; ia tidak bisa menyelamatkan segmentasi yang gagal.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menutup dulu, baru membuka.',
      kenapa: 'Bintik yang dekat dengan benda menempel dan tidak bisa dibuang lagi.',
      benar: 'Umumnya buka dulu. Uji keduanya kalau lubangnya lebih besar daripada bintiknya.'
    },
    {
      salah: 'Elemen penstruktur terlalu besar.',
      kenapa: 'Jari atau kaki huruf ikut hilang.',
      benar: 'Ukur bagian terpenting yang paling tipis, lalu pilih yang lebih kecil.'
    },
    {
      salah: 'Memakai luas sebagai ciri pengenal.',
      kenapa: 'Benda yang sama terlihat lebih besar kalau kameranya mendekat.',
      benar: 'Pakai ciri tanpa satuan seperti kebulatan.'
    },
    {
      salah: 'Percaya pada jumlah komponen tanpa melihat gambarnya.',
      kenapa: 'Dua benda bisa menyatu sementara satu bintik tersisa, dan jumlahnya tetap dua.',
      benar: 'Periksa luas setiap komponen.'
    }
  ],

  analogi: `Bayangkan **merapikan rumput** di sekitar batu besar.

Memangkas sampai pendek lalu membiarkannya tumbuh setinggi semula: petak rumput besar pulih, tetapi rumput liar yang cuma sehelai sudah mati. Itu pembukaan.

Membiarkannya tumbuh lebat lalu memangkas ke tinggi semula: celah kecil di tengah petak sudah tertutup dan tidak terbuka lagi. Itu penutupan.`,

  latihan: [
    'Kerjakan erosi dan dilasi dengan tangan pada persegi 4 × 4, memakai elemen 3 × 3.',
    'Buktikan dengan contoh bahwa erosi lalu dilasi tidak selalu mengembalikan bentuk semula.',
    'Hitung kebulatan persegi panjang 1 × 16 dan 4 × 4. Kenapa berbeda padahal luasnya sama?',
    'Ciri apa yang bisa membedakan huruf O dari huruf C, dan dari angka 8?'
  ],
  kunci: [
    {
      petunjuk: 'Erosi: piksel bertahan hanya kalau seluruh tetangganya juga benda. Dilasi: setiap piksel menyalakan seluruh tetangganya.',
      jawab: `- **Erosi:** 4 × 4 menjadi **2 × 2**. Satu lapis dikikis dari setiap sisi
- **Dilasi:** 4 × 4 menjadi **6 × 6**. Satu lapis ditambahkan di setiap sisi`,
      bahasa: 'python',
      kode: `E = [(a, b) for a in (-1, 0, 1) for b in (-1, 0, 1)]
A = {(y, x) for y in range(2, 6) for x in range(2, 6)}
erosi = lambda s: {p for p in s if all((p[0] + a, p[1] + b) in s for a, b in E)}
dilasi = lambda s: {(y + a, x + b) for y, x in s for a, b in E}
for y in range(8): print("   ".join("".join(".#"[(y, x) in s] for x in range(8)) for s in (A, erosi(A), dilasi(A))))
print("luas:", len(A), len(erosi(A)), len(dilasi(A)))`,
      keluaran: `........   ........   ........
........   ........   .######.
..####..   ........   .######.
..####..   ...##...   .######.
..####..   ...##...   .######.
..####..   ........   .######.
........   ........   .######.
........   ........   ........
luas: 16 4 36`,
      catatan: `**Rumus cepatnya** untuk persegi n × n dengan elemen 3 × 3: erosi menjadi (n − 2)², dilasi menjadi (n + 2)².

**Persegi 2 × 2 lenyap sama sekali saat dierosi.** Sifat itulah yang dipakai untuk membuang bintik.`
    },
    {
      petunjuk: 'Cari bentuk yang punya bagian setipis satu piksel.',
      bahasa: 'python',
      kode: `teks = """
...........
.####......
.####......
.########..
.####......
.####...#..
...........""".strip().split("\\n")
E = [(a, b) for a in (-1, 0, 1) for b in (-1, 0, 1)]
A = {(y, x) for y, b in enumerate(teks) for x, c in enumerate(b) if c == "#"}
erosi = lambda s: {p for p in s if all((p[0] + a, p[1] + b) in s for a, b in E)}
dilasi = lambda s: {(y + a, x + b) for y, x in s for a, b in E}
B = dilasi(erosi(A)); C = erosi(dilasi(A))
for y in range(7): print("   ".join("".join(".#"[(y, x) in s] for x in range(11)) for s in (A, B, C)))
print(f"asli {len(A)}, dibuka {len(B)}, ditutup {len(C)} | dibuka dua kali sama saja: {dilasi(erosi(B)) == B}")`,
      keluaran: `...........   ...........   ...........
.####......   .####......   .####......
.####......   .####......   .####......
.########..   .####......   .########..
.####......   .####......   .####...#..
.####...#..   .####......   .####...#..
...........   ...........   ...........
asli 25, dibuka 20, ditutup 26 | dibuka dua kali sama saja: True`,
      catatan: `**Tangkai yang tipis dan bintiknya hilang untuk selamanya** (gambar tengah). Erosi menghapusnya sampai habis, dan dilasi tidak punya apa-apa lagi untuk ditebalkan.

**Badannya kembali utuh,** karena masih ada sisa untuk ditumbuhkan lagi.

**Ini bukan cacat, melainkan gunanya.** Kalau erosi lalu dilasi selalu mengembalikan bentuk semula, pembukaan tidak akan berguna sama sekali.`
    },
    {
      petunjuk: 'Kebulatan = 4π × luas / keliling². Luasnya sama-sama 16. Berapa kelilingnya?',
      jawab: `| Bentuk | Luas | Keliling | Kebulatan |
|---|---|---|---|
| 1 × 16 | 16 | 34 | 4π × 16 / 1.156 = **0,17** |
| 4 × 4 | 16 | 16 | 4π × 16 / 256 = **0,79** |

**Kenapa berbeda:** kebulatan mengukur seberapa **hemat** sebuah bentuk memakai kelilingnya. Bentuk yang memanjang butuh pagar dua kali lebih panjang untuk luas yang sama.

**Lingkaran paling hemat,** jadi nilainya 1. Tidak ada bentuk yang lebih tinggi.

**Dipakai untuk apa:** membedakan kerikil dari ranting, sel darah normal dari sel sabit, atau mur dari baut. Satu angka, tidak peduli ukuran dan arahnya.`
    },
    {
      petunjuk: 'Hitung lubangnya. O punya berapa, C berapa, 8 berapa?',
      jawab: `**Banyaknya lubang** (bilangan Euler = banyak benda − banyak lubang).

| Huruf | Lubang | Bilangan Euler |
|---|---|---|
| C | 0 | 1 |
| O | 1 | 0 |
| 8 | 2 | −1 |`,
      bahasa: 'python',
      kode: `huruf = {"C": ["#####", "#....", "#....", "#....", "#####"], "O": ["#####", "#...#", "#...#", "#...#", "#####"], "8": ["#####", "#...#", "#####", "#...#", "#####"], "O putus": ["#####", "#...#", "#....", "#...#", "#####"]}
def lubang(g):
    g = ["." * 7] + ["." + b + "." for b in g] + ["." * 7]; s = {(y, x) for y in range(7) for x in range(7) if g[y][x] == "."}; n = 0
    while s:
        antre = [s.pop()]; n += 1
        while antre:
            y, x = antre.pop()
            for p in ((y, x + 1), (y, x - 1), (y + 1, x), (y - 1, x)):
                if p in s: s.remove(p); antre.append(p)
    return n - 1                                          # latar luar tidak dihitung
for n, g in huruf.items(): print(f"{n:<8}: {lubang(g)} lubang")`,
      keluaran: `C       : 0 lubang
O       : 1 lubang
8       : 2 lubang
O putus : 0 lubang`,
      catatan: `**Kelebihannya:** tidak berubah walaupun hurufnya diputar, diperbesar, atau dimiringkan.

**Kelemahannya ada di baris terakhir:** satu piksel yang hilang di pinggir O mengubahnya menjadi C. Tutup dulu celah kecilnya dengan penutupan.

**Ciri ini tidak cukup sendirian:** A, D, O, P, dan R sama-sama punya satu lubang. Gabungkan dengan letak lubangnya dan perbandingan sisinya.`
    }
  ]
});

TOPICS.push({
  id: 'citra-frekuensi',
  judul: 'Ranah Frekuensi & Transformasi Fourier',
  kategori: 'citra',
  tag: ['fourier', 'frekuensi', 'DFT', 'low-pass', 'aliasing', 'teorema konvolusi', 'ringing'],
  ringkas: 'Transformasi Fourier menguraikan gambar menjadi jumlahan gelombang; di ranah itu, gangguan berpola menjadi beberapa titik yang mudah dihapus, dan sebab aliasing menjadi terlihat.',

  fungsi: `**Melihat gambar sebagai campuran pola halus dan kasar, lalu mengatur masing-masing.**

Terpakai di:

- **Membuang garis gangguan** — pemindaian, layar, listrik
- **Memperkecil gambar dengan benar** — mencegah moiré
- **Kompresi** — JPEG memakai kerabatnya, DCT
- **Konvolusi besar** — lebih cepat lewat FFT`,

  feynman: {
    inti: `Kamu mendengar sebuah akor piano. Telingamu mendengar satu bunyi, tetapi pemusik bisa berkata, "Itu do, mi, dan sol." Bunyi yang rumit ternyata **jumlahan nada-nada sederhana**.

Gambar juga bisa diuraikan. "Nada rendah"-nya adalah perubahan terang yang pelan, seperti langit. "Nada tinggi"-nya adalah detail dan tepi yang tajam. Transformasi Fourier menuliskan seberapa keras setiap nada dimainkan.

Gunanya terasa saat ada **dengung**. Garis-garis gangguan yang menutupi seluruh gambar ternyata hanya satu nada. Di daftar nada, kamu cukup mencoret satu baris, lalu menyusun kembali gambarnya. Di gambar aslinya, kamu harus memperbaiki ribuan piksel.`,
    istilah: [
      { awam: 'perubahan terang yang pelan', teknis: 'frekuensi rendah' },
      { awam: 'tepi dan detail halus', teknis: 'frekuensi tinggi' },
      { awam: 'daftar kekuatan setiap nada', teknis: 'spektrum' },
      { awam: 'membuang nada tinggi', teknis: 'tapis lolos rendah' },
      { awam: 'pola palsu karena mengambil contoh terlalu jarang', teknis: 'aliasing' }
    ],
    uji: [
      'Kenapa garis gangguan lebih mudah dihapus di ranah frekuensi?',
      'Kenapa roda di film kadang terlihat berputar mundur?',
      'Kenapa memotong frekuensi secara tajam menimbulkan riak?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membaca spektrum, menghapus gangguan berpola, dan memperkecil gambar tanpa aliasing.',
    alat: ['Python', 'numpy.fft untuk pekerjaan nyata', 'Gambar dengan garis-garis gangguan'],
    langkah: [
      { judul: 'Hitung spektrumnya',
        isi: `Transformasikan gambar, lalu tampilkan **logaritma** besarnya. Tanpa logaritma, hanya titik tengahnya yang terlihat.` },
      { judul: 'Cari puncak yang janggal',
        isi: `Gangguan berpola muncul sebagai pasangan titik terang yang simetris terhadap pusat.` },
      { judul: 'Hapus pasangannya',
        isi: `Nolkan titik itu **dan** pasangannya. Kalau hanya satu, hasilnya menjadi bilangan kompleks.` },
      { judul: 'Kembalikan',
        isi: `Transformasi balik, lalu ambil bagian realnya.` },
      { judul: 'Haluskan sebelum memperkecil',
        isi: `Tapis lolos rendah dulu, baru buang pikselnya.` }
    ],
    cek: [
      'Spektrum ditampilkan dalam skala logaritma',
      'Titik dihapus berpasangan',
      'Tidak ada riak baru di sekitar tepi',
      'Gambar dihaluskan sebelum diperkecil'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — gambar sebagai jumlahan gelombang',

  konsep: `
**DFT**

Untuk N contoh, setiap koefisien F[k] mengukur seberapa cocok datanya dengan gelombang yang berulang k kali:

**F[k] = Σ x[t] · e^(−2πi·k·t / N)**

F[0] adalah jumlah semua nilai, yang sebanding dengan rata-rata terangnya. Besarnya menunjukkan kekuatan, sudutnya menunjukkan **letak** gelombangnya. Untuk masukan real, F[k] dan F[N − k] selalu berpasangan.

**Dua dimensi**

Transformasikan setiap baris, lalu setiap kolom. Titik (u, v) mewakili garis-garis dengan arah dan kerapatan tertentu.

**FFT**

Menghitung DFT langsung memerlukan N² langkah; FFT memerlukan N log N dengan cara membagi dua (lihat Notasi Big-O). Untuk sejuta contoh, itu satu triliun dibandingkan sekitar 20 juta.

**Teorema konvolusi**

Konvolusi di ranah ruang sama dengan **perkalian** di ranah frekuensi. Untuk kernel yang besar, cara memutar ini jauh lebih cepat. Pinggir gambarnya dianggap menyambung ke sisi seberang.

**Tapis**

- **Lolos rendah** — menghaluskan
- **Lolos tinggi** — menonjolkan tepi
- **Takik (notch)** — membuang satu frekuensi

Potongan yang tajam menimbulkan **riak** (ringing) di sekitar tepi. Tapis Gauss turun perlahan, sehingga tidak beriak.

**Aliasing**

Pola yang berulang lebih dari setengah laju pencuplikan (batas Nyquist) tidak hilang. Ia **menyamar** menjadi pola yang lebih jarang.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`G = dft2(ganggu)
# gangguan 8 gelombang mendatar: satu pasang titik saja
G[0][8] = G[0][N - 8] = 0
pulih = [[v.real for v in b] for b in dft2(G, True)]`,
      penjelasan: `
**Bagian 1**: dari 32 nilai piksel, spektrumnya hanya berisi tiga angka: rata-rata 100, pola 3 gelombang berkekuatan 40, dan pola 10 gelombang berkekuatan 15. Persis seperti saat dibuat.

**Bagian 2**: gangguannya muncul di (0, 8) dan (0, 24), sebuah pasangan. Setelah dinolkan, PSNR melonjak ke 295,6 dB, yang berarti sama persis kecuali sisa pembulatan. Sesempurna itu karena kotak selebar 16 kebetulan tidak punya isi sama sekali di frekuensi 8. Pada foto nyata, sedikit isi asli ikut terbuang.

**Bagian 3**: dengan frekuensi berjari-jari 2, nilainya merentang dari 53 sampai 212, melewati nilai asli 70–180. Itulah **riak**.

**Bagian 5**: pola 13 gelombang diambil tiap piksel ke-4, sehingga tersisa 16 contoh. Hasilnya tampak sebagai pola **3 gelombang** yang sama kuatnya, padahal pola itu tidak pernah ada. Merata-ratakan dulu melemahkannya dari 100 ke 23.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Ranah frekuensi: DFT, tapis lolos rendah,
# teorema konvolusi, dan aliasing.
# ============================================
import cmath
import math
import random


def dft(x, balik=False):
    n, s = len(x), 1 if balik else -1
    h = [sum(v * cmath.exp(s * 2j * math.pi * k * t / n)
             for t, v in enumerate(x)) for k in range(n)]
    return [v / n for v in h] if balik else h


def dft2(c, balik=False):
    a = [dft(b, balik) for b in c]
    return [list(b) for b in zip(*[dft(k, balik) for k in zip(*a)])]


N = 32
print("1) Satu baris piksel: pola 3 dan 10 gelombang")
baris = [100 + 40 * math.cos(2 * math.pi * 3 * t / N)
         + 15 * math.cos(2 * math.pi * 10 * t / N) for t in range(N)]
F = dft(baris)
print("  frekuensi kuat:", {k: round(abs(F[k]) * (1 if k == 0 else 2)
      / N, 1) for k in range(N // 2 + 1) if abs(F[k]) > 1e-6})

print("\n2) Garis-garis gangguan dibuang di ranah frekuensi")
acak = random.Random(1)
asli = [[180 if 8 <= x < 24 and 8 <= y < 24 else 70
         for x in range(N)] for y in range(N)]
ganggu = [[v + 30 * math.sin(2 * math.pi * 8 * x / N)
           for x, v in enumerate(b)] for b in asli]
psnr = lambda a: 10 * math.log10(255 ** 2 / (sum((p - q) ** 2
       for r, s in zip(a, asli) for p, q in zip(r, s)) / N / N))
G = dft2(ganggu)
puncak = sorted(((abs(G[v][u]), v, u) for v in range(N)
                 for u in range(N) if (v, u) != (0, 0)),
                reverse=True)[:6]
print("  puncak (v, u):", [(v, u) for _, v, u in puncak])
G[0][8] = G[0][N - 8] = 0
pulih = [[v.real for v in b] for b in dft2(G, True)]
print(f"  PSNR sebelum {psnr(ganggu):.1f} dB, sesudah"
      f" {psnr(pulih):.1f} dB")

print("\n3) Menyimpan frekuensi rendah saja")
A = dft2(asli)
f = lambda k: min(k, N - k)
for r in (2, 4, 8, 16):
    K = [[A[v][u] if math.hypot(f(u), f(v)) <= r else 0
          for u in range(N)] for v in range(N)]
    n = sum(v != 0 for b in K for v in b)
    p = [[v.real for v in b] for b in dft2(K, True)]
    print(f"  jari-jari {r:2}: PSNR {psnr(p):4.1f} dB, nilai"
          f" {min(map(min, p)):4.0f}..{max(map(max, p)):4.0f}")

print("\n4) Teorema konvolusi")
g = [1, 4, 6, 4, 1] + [0] * (N - 5)
langsung = [sum(baris[(t - k) % N] * g[k] for k in range(N))
            for t in range(N)]
lewat = dft([a * b for a, b in zip(dft(baris), dft(g))], True)
print("  selisih terbesar:", f"{max(abs(a - b.real) for a, b in zip(langsung, lewat)):.0e}")

print("\n5) Aliasing: 64 piksel diperkecil menjadi 16")
halus = [128 + 100 * math.cos(2 * math.pi * 13 * t / 64)
         for t in range(64)]
buang = halus[::4]
rata = [sum(halus[i:i + 4]) / 4 for i in range(0, 64, 4)]
for nama, x in (("ambil tiap piksel ke-4", buang),
                ("rata-ratakan dulu", rata)):
    X = dft(x)
    k = max(range(1, 9), key=lambda i: abs(X[i]))
    print(f"  {nama:<23}: muncul pola {k} gelombang,"
          f" kuatnya {abs(X[k]) * 2 / 16:.0f}")`
  },

  output: `1) Satu baris piksel: pola 3 dan 10 gelombang
  frekuensi kuat: {0: 100.0, 3: 40.0, 10: 15.0}

2) Garis-garis gangguan dibuang di ranah frekuensi
  puncak (v, u): [(0, 1), (1, 0), (31, 0), (0, 31), (0, 8), (0, 24)]
  PSNR sebelum 21.6 dB, sesudah 295.6 dB

3) Menyimpan frekuensi rendah saja
  jari-jari  2: PSNR 20.8 dB, nilai   53.. 212
  jari-jari  4: PSNR 23.6 dB, nilai   56.. 201
  jari-jari  8: PSNR 27.3 dB, nilai   60.. 196
  jari-jari 16: PSNR 48.9 dB, nilai   65.. 182

4) Teorema konvolusi
  selisih terbesar: 1e-11

5) Aliasing: 64 piksel diperkecil menjadi 16
  ambil tiap piksel ke-4 : muncul pola 3 gelombang, kuatnya 100
  rata-ratakan dulu      : muncul pola 3 gelombang, kuatnya 23`,

  proyek: [
    {
      nama: 'Gambar gunting: 1,4% koefisien menyimpan 88% energi (dataset praktikum Kecerdasan Buatan)',
      isi: `Satu gambar gunting 150 × 150 kutransformasikan, lalu kusimpan frekuensi rendahnya saja:

| Jari-jari | Koefisien disimpan | Energi (tanpa rata-rata) | PSNR |
|---|---|---|---|
| 3 | 0,1% | 58,1% | 23,4 dB |
| 5 | 0,4% | 69,2% | 24,8 dB |
| 10 | 1,4% | 87,7% | 28,7 dB |
| 20 | 5,6% | 94,8% | 32,5 dB |
| 40 | 22,3% | 98,7% | 38,4 dB |

Energinya menumpuk di frekuensi rendah. Itulah alasan JPEG bisa membuang banyak hal tanpa terlihat, seperti yang dibahas di Teknologi Multimedia.

Tetapi 88% energi belum tentu berarti 88% **kegunaan**. Yang terbuang adalah tepi, padahal garis luar jari itulah yang membedakan gunting dari kertas.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memperkecil gambar dengan membuang piksel saja.',
      kenapa: 'Pola halus menyamar menjadi pola kasar yang palsu.',
      benar: 'Haluskan dulu, atau pakai mode area saat mengubah ukuran.'
    },
    {
      salah: 'Menghapus satu titik spektrum tanpa pasangannya.',
      kenapa: 'Hasil baliknya tidak lagi real dan gangguannya hanya hilang separuh.',
      benar: 'Hapus titik (u, v) beserta (−u, −v).'
    },
    {
      salah: 'Memotong frekuensi dengan lingkaran tajam.',
      kenapa: 'Muncul riak di sekitar tepi.',
      benar: 'Pakai tapis Gauss atau Butterworth.'
    },
    {
      salah: 'Hanya melihat besar spektrum dan mengabaikan sudutnya.',
      kenapa: 'Letak benda tersimpan di sudut fase, bukan di besarnya.',
      benar: 'Pertahankan nilai kompleks lengkapnya saat mengolah.'
    }
  ],

  analogi: `Bayangkan **resep** dan **kue yang sudah jadi**.

Kue adalah gambar: semuanya tercampur. Transformasi Fourier mengembalikan daftar bahannya: sekian gram gula, sekian gram garam. Kalau kuenya terlalu asin, sulit memungut garam dari kuenya, tetapi mudah mengubah angka di resep, lalu memanggang ulang.

Transformasinya bisa dibalik tanpa kehilangan apa pun, jadi "memanggang ulang" selalu menghasilkan kue yang sama kalau resepnya tidak diubah.`,

  latihan: [
    'Hitung DFT dari [1, 0, −1, 0] dengan tangan. Frekuensi mana yang kuat?',
    'Pola 20 gelombang dicuplik 32 kali. Pola berapa yang terlihat?',
    'Ganti potongan tajam di bagian 3 dengan bobot Gauss. Apakah nilainya masih melewati 70–180?',
    'Tambahkan dua gangguan dengan arah berbeda, lalu temukan dan hapus keduanya secara otomatis.'
  ],
  kunci: [
    {
      petunjuk: 'F[k] = Σ x[t] · e^(−2πi·k·t/4). Untuk N = 4, faktornya hanya 1, −i, −1, atau i.',
      jawab: `- F[0] = 1 + 0 − 1 + 0 = **0**
- F[1] = 1·1 + 0·(−i) + (−1)·(−1) + 0·(i) = **2**
- F[2] = 1·1 + 0·(−1) + (−1)·(1) + 0·(−1) = **0**
- F[3] = 1·1 + 0·(i) + (−1)·(−1) + 0·(−i) = **2**

**Yang kuat: frekuensi 1** (dan pasangannya, 3). Datanya memang satu gelombang kosinus penuh: 1, 0, −1, 0.`,
      bahasa: 'python',
      kode: `import cmath, math
x = [1, 0, -1, 0]
for k in range(4): F = sum(v * cmath.exp(-2j * math.pi * k * t / 4) for t, v in enumerate(x)); print(f"F[{k}] = {F.real:.0f}, besarnya {abs(F):.0f}")`,
      keluaran: `F[0] = 0, besarnya 0
F[1] = 2, besarnya 2
F[2] = 0, besarnya 0
F[3] = 2, besarnya 2`,
      catatan: `**F[0] = 0** berarti rata-ratanya nol.

**F[3] bukan frekuensi baru.** Untuk data biasa (bukan bilangan kompleks), F[N − k] selalu cermin dari F[k]. Yang perlu dilihat hanya separuh pertamanya.`
    },
    {
      petunjuk: 'Batas Nyquist-nya 32 / 2 = 16. Yang melebihinya terlipat kembali.',
      jawab: '32 − 20 = **12 gelombang**',
      bahasa: 'python',
      kode: `import math
a = [math.cos(2 * math.pi * 20 * t / 32) for t in range(32)]; b = [math.cos(2 * math.pi * 12 * t / 32) for t in range(32)]
print("selisih terbesar antara pola 20 dan pola 12:", round(max(abs(p - q) for p, q in zip(a, b)), 9))
for f in (10, 16, 20, 31, 32, 33): m = f % 32; print(f"{f} gelombang terlihat sebagai {min(m, 32 - m)}")`,
      keluaran: `selisih terbesar antara pola 20 dan pola 12: 0.0
10 gelombang terlihat sebagai 10
16 gelombang terlihat sebagai 16
20 gelombang terlihat sebagai 12
31 gelombang terlihat sebagai 1
32 gelombang terlihat sebagai 0
33 gelombang terlihat sebagai 1`,
      catatan: `**Ke-32 cuplikannya sama persis.** Dari angkanya saja, tidak ada cara apa pun untuk membedakan keduanya.

**Pada 32 gelombang, yang terlihat 0:** polanya hilang sama sekali. Itulah sebabnya roda mobil di film kadang terlihat diam.

**Karena itu penghalusan harus dilakukan sebelum pencuplikan,** bukan sesudahnya. Setelah menyamar, polanya tidak bisa dipisahkan lagi dari pola yang asli.`
    },
    {
      petunjuk: 'Riak muncul karena potongannya mendadak. Bobot Gauss turun perlahan.',
      bahasa: 'python',
      kode: `import cmath, math
N = 32; W = [cmath.exp(-2j * math.pi * k / N) for k in range(N)]
dft = lambda x: [sum(v * W[k * t % N] for t, v in enumerate(x)) for k in range(N)]
def dft2(c): a = [dft(b) for b in c]; return [list(b) for b in zip(*[dft(k) for k in zip(*a)])]
def balik(F): h = dft2([[v.conjugate() for v in b] for b in F]); return [[v.real / N ** 2 for v in b] for b in h]
asli = [[180 if 8 <= x < 24 and 8 <= y < 24 else 70 for x in range(N)] for y in range(N)]; F = dft2(asli)
def saring(bobot): return balik([[v * bobot(math.hypot(min(y, N - y), min(x, N - x))) for x, v in enumerate(b)] for y, b in enumerate(F)])
def psnr(c): return 10 * math.log10(255 ** 2 / (sum((p - q) ** 2 for a, b in zip(c, asli) for p, q in zip(a, b)) / N ** 2))
for R in (4, 8):
    for nama, w in (("tajam", lambda d: d <= R), ("Gauss", lambda d: math.exp(-d * d / (2 * R * R)))):
        h = saring(w); s = [v for b in h for v in b]; print(f"jari-jari {R}, {nama}: PSNR {psnr(h):.1f} dB, nilai {min(s):6.1f} .. {max(s):6.1f}")`,
      keluaran: `jari-jari 4, tajam: PSNR 23.6 dB, nilai   56.1 ..  200.6
jari-jari 4, Gauss: PSNR 25.1 dB, nilai   70.0 ..  180.0
jari-jari 8, tajam: PSNR 27.3 dB, nilai   59.9 ..  196.5
jari-jari 8, Gauss: PSNR 30.2 dB, nilai   69.7 ..  180.6`,
      catatan: `**Dengan bobot Gauss, nilainya praktis tetap di 70–180.** Tidak ada riak di sekitar tepinya. Kelebihan 0,6 pada jari-jari 8 muncul karena bobotnya terpotong di batas Nyquist sebelum sempat habis.

**Kenapa:** menyaring dengan Gauss sama dengan merata-ratakan tetangga dengan bobot yang semuanya positif. Rata-rata seperti itu tidak mungkin melebihi nilai terbesarnya.

Potongan tajam setara dengan bobot yang bergelombang, sebagian **negatif**. Bobot negatif itulah yang membuat hasilnya bisa lebih gelap dari 70 dan lebih terang dari 180.`
    },
    {
      petunjuk: 'Gangguan yang berulang menjadi puncak yang tajam di ranah frekuensi. Bagaimana membedakannya dari isi gambar?',
      jawab: '**Caranya:** bandingkan setiap frekuensi dengan **tetangganya**. Isi gambar berubah perlahan, sedangkan gangguan berupa satu titik yang menonjol sendirian.',
      bahasa: 'python',
      kode: `import cmath, math
N = 32; W = [cmath.exp(-2j * math.pi * k / N) for k in range(N)]
dft = lambda x: [sum(v * W[k * t % N] for t, v in enumerate(x)) for k in range(N)]
def dft2(c): a = [dft(b) for b in c]; return [list(b) for b in zip(*[dft(k) for k in zip(*a)])]
def balik(F): h = dft2([[v.conjugate() for v in b] for b in F]); return [[v.real / N ** 2 for v in b] for b in h]
asli = [[180 if 8 <= x < 24 and 8 <= y < 24 else 70 for x in range(N)] for y in range(N)]
ganggu = [[v + 30 * math.sin(2 * math.pi * 9 * x / N) + 20 * math.cos(2 * math.pi * (5 * x + 7 * y) / N) for x, v in enumerate(b)] for y, b in enumerate(asli)]
F = dft2(ganggu); besar = [[abs(v) for v in b] for b in F]; temuan = []
jauh = lambda v, u: math.hypot(min(v, N - v), min(u, N - u)) > 3
batas = .3 * max(besar[v][u] for v in range(N) for u in range(N) if jauh(v, u))
for v in range(N):
    for u in range(N):
        t = sorted(besar[(v + a) % N][(u + b) % N] for a in range(-2, 3) for b in range(-2, 3) if a or b)
        if jauh(v, u) and besar[v][u] > max(batas, 5 * t[12]): temuan.append((v, u))
print("puncak yang menonjol (tegak, mendatar):", temuan)
for v, u in temuan: F[v][u] = (F[v - 1][u] + F[(v + 1) % N][u]) / 2
def psnr(c): return 10 * math.log10(255 ** 2 / (sum((p - q) ** 2 for a, b in zip(c, asli) for p, q in zip(a, b)) / N ** 2))
print(f"PSNR sebelum {psnr(ganggu):.1f} dB, sesudah {psnr(balik(F)):.1f} dB")`,
      keluaran: `puncak yang menonjol (tegak, mendatar): [(0, 9), (0, 23), (7, 5), (25, 27)]
PSNR sebelum 20.0 dB, sesudah 33.9 dB`,
      catatan: `**Yang ditemukan empat titik, bukan dua.** Setiap gangguan selalu berpasangan dengan cerminnya, dan keduanya harus dibuang. Kalau hanya satu, hasilnya bukan bilangan biasa lagi.

**Bagian tengah dilewati** (jarak ≤ 3), karena di sanalah isi utama gambarnya. Puncak di situ bukan gangguan.

**Kapan cara ini gagal:** kalau gambarnya sendiri berisi pola berulang, misalnya kemeja bergaris atau pagar. Programnya tidak bisa tahu mana yang diinginkan.`
    }
  ]
});

/* ============================================================
   TAMBAHAN 26 Desember 2026 — menutup celah terhadap deskripsi
   resmi Kurikulum 2021: restorasi, rekonstruksi, dan klasifikasi
   citra tersupervisi. Rujukan: Gonzalez & Woods, Digital Image
   Processing; Kak & Slaney, Principles of Computerized
   Tomographic Imaging; Richards, Remote Sensing Digital Image
   Analysis. Semua citra di contoh dibuat oleh programnya.
   ============================================================ */

TOPICS.push({
  id: 'citra-restorasi',
  judul: 'Restorasi & Rekonstruksi Citra',
  kategori: 'citra',
  tag: ['restorasi citra', 'dekonvolusi', 'filter wiener', 'filter invers', 'rekonstruksi', 'proyeksi balik', 'CT scan'],
  ringkas: 'Restorasi membalik kerusakan yang diketahui bentuknya. Rekonstruksi membangun gambar yang tidak pernah difoto, dari bayangan-bayangannya.',

  fungsi: `**Memperoleh gambar yang lebih mendekati kenyataan, dengan memakai pengetahuan tentang cara gambarnya rusak.**

Terpakai di:

- **Foto kabur** — kamera goyang atau tidak fokus
- **Teleskop dan mikroskop** — kaburnya lensa diketahui dengan tepat
- **CT scan** — irisan tubuh dari ratusan sinar-X
- **Foto lama** — goresan dan derau`,

  feynman: {
    inti: `Kamu menumpahkan kopi di atas surat. Kalau kamu tahu **persis** bagaimana kopi menyebar di kertas, kamu bisa menghitung mundur di mana tinta aslinya.

Tetapi ada huruf yang sudah pudar sampai hampir tidak terlihat. Kalau kamu bersikeras menguatkannya, yang ikut menguat adalah **bintik-bintik kertasnya**, dan surat itu makin tidak terbaca.

Restorasi yang baik tahu kapan harus berhenti. Bagian yang masih jelas dikembalikan; bagian yang sudah kalah oleh bintik dibiarkan.`,
    istilah: [
      { awam: 'bentuk sebaran satu titik karena kabur', teknis: 'PSF (point spread function)' },
      { awam: 'membagi dengan penyebab kaburnya', teknis: 'filter invers' },
      { awam: 'membagi, tetapi hati-hati pada yang lemah', teknis: 'filter Wiener' },
      { awam: 'bayangan benda dari satu sudut', teknis: 'proyeksi' },
      { awam: 'menyebarkan bayangan kembali ke gambar', teknis: 'proyeksi balik (backprojection)' }
    ],
    uji: [
      'Kenapa membalik kabur sempurna tanpa derau, tetapi hancur dengan sedikit derau?',
      'Apa yang diatur oleh K pada filter Wiener?',
      'Kenapa proyeksi balik perlu disaring dulu?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membalik kabur dengan filter Wiener, memilih K, dan menjelaskan cara kerja CT scan.',
    alat: ['`skimage.restoration`', 'OpenCV', 'Python'],
    langkah: [
      { judul: 'Kenali kerusakannya',
        isi: `Kabur gerak, tidak fokus, atau derau?` },
      { judul: 'Perkirakan PSF-nya',
        isi: `Dari titik terang atau tepi tajam di foto.` },
      { judul: 'Coba Wiener',
        isi: `Mulai dari K besar, turunkan pelan-pelan.` },
      { judul: 'Berhenti saat bintik muncul',
        isi: `Itu tanda derau mulai menang.` },
      { judul: 'Bandingkan dengan yang asli',
        isi: `Atau dengan foto lain dari benda yang sama.` }
    ],
    cek: [
      'PSF-nya punya alasan, bukan tebakan',
      'K dipilih dengan mencoba beberapa nilai',
      'Tidak ada pinggiran bergelombang yang mencurigakan',
      'Hasilnya tidak dipakai sebagai bukti tanpa keterangan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — derau 0,001 yang menjadi 24',

  konsep: `
**Bedanya dengan perbaikan citra**

Perbaikan (histogram, penajaman) membuat gambar **enak dilihat**. Restorasi berusaha membuatnya **benar**, dan karena itu butuh model kerusakannya.

**Kabur di ranah frekuensi**

Mengaburkan sama dengan mengalikan setiap frekuensi dengan H. Membaliknya tinggal membagi dengan H. Masalahnya, untuk detail halus nilai H hampir nol, dan membagi dengan hampir nol membesarkan derau di sana ratusan ribu kali.

**Filter Wiener**

Gantilah 1/H dengan H* / (|H|² + K). Kalau |H| besar, hasilnya hampir 1/H. Kalau |H| kecil, hasilnya mendekati nol: frekuensi itu **dilepaskan**. K mewakili perbandingan derau terhadap isi gambarnya.

**Rekonstruksi**

| Langkah | Yang terjadi |
|---|---|
| tembak dari satu sudut | dapat jumlah sepanjang setiap garis |
| ulangi dari banyak sudut | dapat sinogram |
| saring setiap bayangan | detail halus dikuatkan |
| sebarkan kembali dan jumlahkan | bendanya muncul di perpotongannya |

Tanpa penyaringan, setiap titik dikelilingi kabut, karena bagian tengah menerima bayangan dari semua sudut.

**Restorasi bukan sulap**

Informasi yang hilang tidak bisa dihitung kembali. Alat berbasis AI yang "menajamkan" wajah buram sebenarnya **mengarang** wajah yang masuk akal. Untuk hiburan tidak masalah. Untuk bukti atau diagnosis, itu berbahaya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`balik = G / H                          # invers
wiener = G * conj(H) / (abs(H) ** 2 + K)`,
      penjelasan: `
**Bagian 1**: tanpa derau, gambar kembali sempurna. Dengan derau 0,001, yang tidak terlihat oleh mata, galatnya **24**, jauh lebih buruk daripada gambar kaburnya, 0,186.

**Bagian 2**: K terlalu kecil sama dengan invers. K terlalu besar menghapus semuanya. Yang terbaik di sini 0,01, dengan galat 0,131, dibanding 0,185 sebelum diperbaiki.

**Bagian 3**: mengira kaburnya 2,0 padahal 1,6 masih menolong. Mengiranya 2,6 membuat hasilnya **lebih buruk** daripada tidak melakukan apa-apa.

**Bagian 4**: tanpa saringan, menambah sudut berhenti menolong di sekitar 0,82. Dengan saringan, naik ke 0,97, dan bulatan serta kotaknya terlihat. Dengan dua sudut saja, tidak ada saringan yang bisa menolong.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Restorasi (membalik kabur) dan rekonstruksi
# (gambar dari bayangannya, seperti CT scan).
# ============================================
import cmath
import math
import random

r = random.Random(2)
N = 64
asli = [1.0 if 10 <= i < 22 or 30 <= i < 33 or 44 <= i < 58 else 0.0
        for i in range(N)]            # satu baris gambar


def dft(x, tanda=-1):
    n = len(x)
    w = [cmath.exp(tanda * 2j * math.pi * k / n) for k in range(n)]
    h = [sum(x[t] * w[k * t % n] for t in range(n)) for k in range(n)]
    return h if tanda < 0 else [v / n for v in h]


inti = [math.exp(-min(i, N - i) ** 2 / (2 * 1.6 ** 2)) for i in range(N)]
j = sum(inti)
H = dft([v / j for v in inti])        # cara lensa mengaburkan
F = dft(asli)


def galat(x):
    return math.sqrt(sum((a - b) ** 2 for a, b in zip(asli, x)) / N)


print("1) Membalik kabur")
for derau in (0, .001, .02):
    g = [v.real + r.gauss(0, derau) for v in
         dft([a * b for a, b in zip(F, H)], 1)]
    G = dft(g)
    balik = [v.real for v in dft([a / b for a, b in zip(G, H)], 1)]
    print(f"   derau {derau:<5}: kabur {galat(g):.3f},"
          f" dibagi H {galat(balik):.3g}")
print(f"   sebabnya: |H| terkecil {min(map(abs, H)):.1e},"
      f" derau di situ dikali {1 / min(map(abs, H)):.0e}")

print("\n2) Wiener: jangan percaya frekuensi yang lemah")
for K in (1e-9, 1e-4, 1e-3, 1e-2, 1):
    x = [v.real for v in dft(
        [a * b.conjugate() / (abs(b) ** 2 + K) for a, b in zip(G, H)], 1)]
    print(f"   K = {K:<6g}: galat {galat(x):.3f}")

print("\n3) Salah menebak bentuk kaburnya")
for s in (1.2, 1.6, 2.0, 2.6):
    k = [math.exp(-min(i, N - i) ** 2 / (2 * s ** 2)) for i in range(N)]
    Q = dft([v / sum(k) for v in k])
    x = [v.real for v in dft(
        [a * b.conjugate() / (abs(b) ** 2 + 1e-2) for a, b in zip(G, Q)], 1)]
    print(f"   dikira {s}, sebenarnya 1.6: galat {galat(x):.3f}")

M = 25                                # gambar M x M berisi dua benda
c = M // 2
gbr = [[1.0 if math.hypot(x - 8, y - 9) < 4 or
        (15 <= x < 20 and 13 <= y < 19) else 0.0 for x in range(M)]
       for y in range(M)]


def tembak(sudut):
    """Jumlahkan gambar sepanjang garis, seperti sinar-X."""
    co, si, b = math.cos(sudut), math.sin(sudut), [0.0] * (2 * M)
    for y in range(M):
        for x in range(M):
            p = (x - c) * co + (y - c) * si + M
            i = int(p)
            b[i] += gbr[y][x] * (1 - p + i)
            b[i + 1] += gbr[y][x] * (p - i)
    return b


def saring(b):                        # penapis Ram-Lak
    def h(n):
        return .25 if n == 0 else 0 if n % 2 == 0 else -1 / (math.pi * n) ** 2
    return [sum(b[k] * h(i - k) for k in range(len(b)))
            for i in range(len(b))]


def bangun(n, pakai_saring):
    h = [[0.0] * M for _ in range(M)]
    for a in range(n):
        s = math.pi * a / n
        b = tembak(s)
        b = saring(b) if pakai_saring else b
        co, si = math.cos(s), math.sin(s)
        for y in range(M):
            for x in range(M):
                p = (x - c) * co + (y - c) * si + M
                i = int(p)
                h[y][x] += (b[i] * (1 - p + i) + b[i + 1] * (p - i)) \
                    * math.pi / n
    return h


def mirip(h):
    a = [v for q in gbr for v in q]
    b = [v for q in h for v in q]
    ma, mb = sum(a) / len(a), sum(b) / len(b)
    return sum((x - ma) * (y - mb) for x, y in zip(a, b)) / math.sqrt(
        sum((x - ma) ** 2 for x in a) * sum((y - mb) ** 2 for y in b))


print("\n4) Gambar dari bayangannya (1 = sempurna)")
for n in (2, 6, 18, 60):
    print(f"   {n:2} sudut: tanpa saringan {mirip(bangun(n, False)):.2f},"
          f" disaring {mirip(bangun(n, True)):.2f}")
h = bangun(60, True)
print("   irisan hasil 60 sudut:")
for y in range(4, 21, 3):
    print("   ", "".join("#" if v > .5 else "." for v in h[y]))`
  },

  output: `1) Membalik kabur
   derau 0    : kabur 0.185, dibagi H 7.31e-12
   derau 0.001: kabur 0.186, dibagi H 24.3
   derau 0.02 : kabur 0.185, dibagi H 395
   sebabnya: |H| terkecil 6.5e-06, derau di situ dikali 2e+05

2) Wiener: jangan percaya frekuensi yang lemah
   K = 1e-09 : galat 71.704
   K = 0.0001: galat 0.415
   K = 0.001 : galat 0.174
   K = 0.01  : galat 0.131
   K = 1     : galat 0.393

3) Salah menebak bentuk kaburnya
   dikira 1.2, sebenarnya 1.6: galat 0.156
   dikira 1.6, sebenarnya 1.6: galat 0.131
   dikira 2.0, sebenarnya 1.6: galat 0.148
   dikira 2.6, sebenarnya 1.6: galat 0.239

4) Gambar dari bayangannya (1 = sempurna)
    2 sudut: tanpa saringan 0.53, disaring 0.39
    6 sudut: tanpa saringan 0.81, disaring 0.79
   18 sudut: tanpa saringan 0.83, disaring 0.97
   60 sudut: tanpa saringan 0.82, disaring 0.97
   irisan hasil 60 sudut:
    .........................
    .....#######.............
    .....#######.............
    ...............#####.....
    ...............#####.....
    .........................`,

  proyek: [
    {
      nama: 'Mengaburkan foto tangan, lalu mencoba menyelamatkannya (dataset gambar tangan, praktikum Kecerdasan Buatan)',
      isi: `Untuk catatan ini, satu gambar gunting berukuran 150 × 150 kukaburkan dengan PSF yang kuketahui, kutambah derau 0,02, lalu kucoba kembalikan. Mutunya dalam desibel, makin tinggi makin baik:

| Cara | Mutu |
|---|---|
| dibiarkan kabur | 26,6 dB |
| filter invers | **3,8 dB** |
| Wiener, K = 0,001 | 22,3 dB |
| Wiener, K = 0,01 | 28,2 dB |
| Wiener, K = 0,1 | 21,0 dB |

Dari lima baris itu, **hanya satu** yang mengalahkan "dibiarkan saja", dan selisihnya hanya 1,6 dB. Itu pun aku curang: PSF-nya kuketahui persis, dan nilai K-nya kupilih dengan melihat gambar aslinya. Pada foto sungguhan, keduanya tidak ada.

Sebelum mencoba, kukira restorasi adalah tombol "perbaiki". Sekarang aku melihatnya sebagai tawar-menawar, dan pertanyaan pertamanya adalah apakah foto itu bisa **diambil ulang**.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membagi langsung dengan H',
      kenapa: 'Derau di frekuensi lemah meledak.',
      benar: 'Pakai Wiener atau cara lain yang membatasinya.'
    },
    {
      salah: 'Menebak PSF asal-asalan',
      kenapa: 'Hasilnya bisa lebih buruk dari foto kaburnya.',
      benar: 'Ukur dari titik terang atau tepi di foto itu.'
    },
    {
      salah: 'Menganggap hasil AI sebagai restorasi',
      kenapa: 'Detailnya dikarang supaya masuk akal.',
      benar: 'Beri keterangan, dan jangan jadikan bukti.'
    },
    {
      salah: 'Menilai rekonstruksi dari jumlah sudut saja',
      kenapa: 'Tanpa saringan, menambah sudut tidak menolong.',
      benar: 'Saring setiap proyeksinya.'
    }
  ],

  analogi: `Menebak isi kado tanpa membukanya. Kamu menyorotnya dengan senter dari kiri, melihat bayangannya di dinding, lalu dari kanan, lalu dari atas. Setiap bayangan sendirian menyesatkan. Digabung dari cukup banyak sudut, bentuk isinya terlihat.`,

  latihan: [
    'Ubah bentuk kabur menjadi kotak selebar 7. Di frekuensi mana H bernilai nol?',
    'Cari K terbaik saat deraunya 0,05.',
    'Hapus sudut antara 60° dan 120° pada Bagian 4. Bagian benda mana yang rusak?',
    'Jelaskan kenapa CT scan lebih banyak radiasinya daripada satu foto sinar-X.'
  ],
  kunci: [
    {
      petunjuk: 'Kotak selebar 7 pada 64 piksel. H-nya nol saat gelombangnya muat tepat beberapa kali di dalam kotak itu.',
      jawab: '**H bernilai nol di k = 64/7, 2 × 64/7, dan 3 × 64/7,** yaitu sekitar 9,1; 18,3; dan 27,4. Tidak ada yang bulat, jadi pada frekuensi yang benar-benar dihitung, H hanya **mendekati** nol.',
      bahasa: 'python',
      kode: `import cmath, math
N = 64
def H(lebar): return [abs(sum(cmath.exp(-2j * math.pi * k * t / N) for t in range(-(lebar // 2), lebar - lebar // 2)) / lebar) for k in range(N // 2 + 1)]
for lebar in (7, 8):
    h = H(lebar); print(f"kotak {lebar}: terkecil di k =", [(k, round(h[k], 3)) for k in range(1, 32) if h[k] < h[k - 1] and h[k] < h[k + 1]])`,
      keluaran: `kotak 7: terkecil di k = [(9, 0.016), (18, 0.018), (27, 0.022)]
kotak 8: terkecil di k = [(8, 0.0), (16, 0.0), (24, 0.0)]`,
      catatan: `**Kotak selebar 8 lebih buruk:** 64 habis dibagi 8, jadi nolnya jatuh tepat di k = 8, 16, 24. Frekuensi itu hilang seluruhnya, dan membagi dengan nol tidak mungkin.

**Kenapa nol:** gelombang yang muat tepat satu kali di dalam kotak punya bagian atas dan bawah yang sama besar. Rata-ratanya nol.

**Bedanya dengan kabur Gauss:** kabur Gauss mengecil terus tanpa pernah menyentuh nol. Kabur karena goyangan tangan berbentuk kotak, dan meninggalkan garis-garis gelap di spektrumnya. Dari jarak antargaris itu, panjang goyangannya bisa dihitung.`
    },
    {
      petunjuk: 'Coba banyak nilai K, lalu ukur galatnya. Apakah K terbaiknya lebih besar atau lebih kecil daripada untuk derau 0,02?',
      bahasa: 'python',
      kode: `import cmath, math, random
N = 64; asli = [1.0 if 10 <= i < 22 or 30 <= i < 33 or 44 <= i < 58 else 0.0 for i in range(N)]
def dft(x, tanda=-1):
    w = [cmath.exp(tanda * 2j * math.pi * k / N) for k in range(N)]; h = [sum(x[t] * w[k * t % N] for t in range(N)) for k in range(N)]
    return h if tanda < 0 else [v / N for v in h]
inti = [math.exp(-min(i, N - i) ** 2 / (2 * 1.6 ** 2)) for i in range(N)]; H = dft([v / sum(inti) for v in inti]); F = dft(asli)
galat = lambda x: math.sqrt(sum((a - b) ** 2 for a, b in zip(asli, x)) / N)
def rata(derau, K):
    t = 0
    for s in range(20):
        r = random.Random(s); G = dft([v.real + r.gauss(0, derau) for v in dft([a * b for a, b in zip(F, H)], 1)])
        t += galat([v.real for v in dft([a * b.conjugate() / (abs(b) ** 2 + K) for a, b in zip(G, H)], 1)]) / 20
    return t
NILAI = [.0001, .0003, .001, .003, .01, .03, .1, .3]
for d in (.005, .02, .05, .15):
    h = [rata(d, K) for K in NILAI]; print(f"derau {d:<5}: K terbaik {NILAI[h.index(min(h))]:<6} galat {min(h):.3f} | " + " ".join(f"{v:.2f}" for v in h))`,
      keluaran: `derau 0.005: K terbaik 0.001  galat 0.113 | 0.13 0.12 0.11 0.12 0.13 0.14 0.18 0.25
derau 0.02 : K terbaik 0.01   galat 0.132 | 0.38 0.24 0.16 0.14 0.13 0.14 0.18 0.25
derau 0.05 : K terbaik 0.03   galat 0.157 | 0.92 0.55 0.32 0.22 0.16 0.16 0.18 0.25
derau 0.15 : K terbaik 0.1    galat 0.215 | 2.74 1.62 0.92 0.56 0.35 0.25 0.21 0.26`,
      catatan: `**Untuk derau 0,05, K terbaiknya sekitar 0,03.** Lebih besar daripada untuk derau 0,02.

**Polanya:** makin besar deraunya, makin besar K, dan makin banyak detail yang dilepaskan. Galat terbaiknya pun ikut naik.

**Dasar teorinya:** K = kekuatan derau / kekuatan isi gambar, pada setiap frekuensi. Karena isi gambar tidak diketahui, orang memakai satu angka untuk semuanya.

**Di dunia nyata tidak ada aslinya untuk dibandingkan.** Deraunya ditaksir dari daerah yang seharusnya polos, misalnya langit atau dinding.`
    },
    {
      petunjuk: 'Sudut 60° sampai 120° melihat bendanya dari arah mana? Tepi yang mana yang hanya terlihat dari sana?',
      bahasa: 'python',
      kode: `import math
M = 25; c = M // 2
gbr = [[1.0 if math.hypot(x - 8, y - 9) < 4 or (15 <= x < 20 and 13 <= y < 19) else 0.0 for x in range(M)] for y in range(M)]
def tembak(s):
    b = [0.0] * (2 * M)
    for y in range(M):
        for x in range(M): p = (x - c) * math.cos(s) + (y - c) * math.sin(s) + M; i = int(p); b[i] += gbr[y][x] * (1 - p + i); b[i + 1] += gbr[y][x] * (p - i)
    return b
h = lambda n: .25 if n == 0 else 0 if n % 2 == 0 else -1 / (math.pi * n) ** 2
def bangun(sudut):
    g = [[0.0] * M for _ in range(M)]
    for d in sudut:
        s = math.radians(d); b = tembak(s); b = [sum(b[k] * h(i - k) for k in range(2 * M)) for i in range(2 * M)]
        for y in range(M):
            for x in range(M): p = (x - c) * math.cos(s) + (y - c) * math.sin(s) + M; i = int(p); g[y][x] += (b[i] * (1 - p + i) + b[i + 1] * (p - i)) * math.pi / 60
    return g
penuh, kurang = bangun(range(0, 180, 3)), bangun(d for d in range(0, 180, 3) if not 60 <= d <= 120)
print("semua sudut                tanpa 60-120")
for y in range(4, 21): print("".join("#" if v > .5 else "." for v in penuh[y]), " ", "".join("#" if v > .5 else "." for v in kurang[y]))
tajam = lambda g, tegak: max(abs(g[y][17] - g[y - 1][17]) for y in range(11, 16)) if tegak else max(abs(g[16][x] - g[16][x - 1]) for x in range(13, 18))
for nama, g in (("semua sudut", penuh), ("tanpa 60-120", kurang)): print(f"{nama:<13}: ketajaman sisi kiri kotak {tajam(g, False):.2f}, sisi atas kotak {tajam(g, True):.2f}")`,
      keluaran: `semua sudut                tanpa 60-120
.........................   .........................
.........................   .........................
......#####..............   ......#####..............
.....#######.............   ......#####..............
.....#######.............   .....#######.............
.....#######.............   ......######.............
.....#######.............   ......######.............
.....#######.............   ......#####..............
......#####..............   .........................
...............#####.....   .........................
...............#####.....   ...............####......
...............#####.....   ...............#####.....
...............#####.....   ...............#####.....
...............#####.....   ...............#####.....
...............#####.....   ...............####......
.........................   .........................
.........................   .........................
semua sudut  : ketajaman sisi kiri kotak 0.75, sisi atas kotak 0.61
tanpa 60-120 : ketajaman sisi kiri kotak 0.72, sisi atas kotak 0.20`,
      catatan: `**Yang rusak: tepi yang mendatar,** yaitu sisi atas dan bawah bendanya. Sisi kiri dan kanannya hampir tidak berubah.

**Kenapa:** sebuah tepi hanya terlihat tajam kalau sinarnya berjalan **sejajar** dengannya. Pada sudut 90° di program ini, bayangannya dijumlahkan sepanjang arah mendatar. Itulah satu-satunya arah yang melihat sisi atas dan bawah dengan jelas, dan arah itu yang dihapus.

**Kejadian nyatanya:** mamografi 3D dan pemeriksaan gigi hanya bisa berputar sebagian. Dokternya tahu ke arah mana gambarnya kabur, dan tidak mempercayai ukuran di arah itu.`
    },
    {
      petunjuk: 'Berapa kali satu irisan ditembak? Lalu berapa banyak irisan dalam satu pemeriksaan?',
      jawab: `**Karena satu gambar CT dibuat dari ratusan bayangan.** Dari contoh di halaman ini, dua sudut tidak cukup. Alat yang sebenarnya memakai sekitar seribu arah untuk setiap putaran, dan seluruh dada terdiri dari banyak irisan.

**Alasan kedua: deraunya diperkuat.** Penyaringan sebelum disebarkan kembali menguatkan detail halus, termasuk deraunya. Supaya hasilnya masih terbaca, setiap tembakannya tidak boleh terlalu lemah.

**Perkiraan besarnya:**

| Pemeriksaan | Dosis kira-kira | Setara radiasi alam selama |
|---|---|---|
| Foto dada satu arah | 0,02–0,1 mSv | beberapa hari |
| CT dada | sekitar 5–7 mSv | sekitar 2 tahun |

Angkanya berbeda-beda menurut alat dan pengaturannya.

**Cara menguranginya:** jumlah sudut dan tegangannya dikurangi, lalu gambarnya dibangun dengan cara berulang (*iterative reconstruction*) yang tidak membesarkan derau sebanyak penyaringan biasa.

**Ini bukan alasan untuk menolak CT.** Kalau dokter memang membutuhkannya, manfaatnya jauh lebih besar. Yang dihindari adalah mengulanginya tanpa alasan.`
    }
  ]
});

TOPICS.push({
  id: 'citra-klasifikasi',
  judul: 'Klasifikasi Citra Tersupervisi',
  kategori: 'citra',
  tag: ['klasifikasi citra', 'supervised classification', 'tutupan lahan', 'ekstraksi ciri', 'matriks kebingungan', 'jalan pintas', 'penginderaan jauh'],
  ringkas: 'Beri contoh yang sudah dilabeli, dan biarkan program mencari batasnya. Ciri yang tepat sering lebih berharga daripada contoh yang banyak.',

  fungsi: `**Memberi nama pada gambar, atau pada setiap pikselnya, berdasarkan contoh yang sudah dilabeli.**

Terpakai di:

- **Citra satelit** — sawah, air, atau bangunan?
- **Pabrik** — barang baik atau cacat
- **Medis** — jaringan sehat atau tidak
- **Ponsel** — mengelompokkan foto menurut isinya`,

  feynman: {
    inti: `Kamu mengajari adikmu membedakan apel dan jeruk dengan lima foto. Ia langsung bisa, karena kamu berkata: "lihat **kulitnya**."

Sekarang bayangkan kamu tidak bilang apa-apa dan hanya menunjukkan foto. Kebetulan semua foto apelmu diambil di dapur. Adikmu menyimpulkan: apel adalah yang **berlatar keramik**. Pada foto berikutnya, jeruk di dapur ia sebut apel.

Program belajar seperti adik yang kedua. Ia memakai petunjuk apa pun yang membedakan contohnya, dan tidak akan memberitahumu petunjuk apa itu.`,
    istilah: [
      { awam: 'contoh yang sudah diberi nama', teknis: 'data latih berlabel' },
      { awam: 'angka ringkas yang menggambarkan bentuk', teknis: 'ciri (feature)' },
      { awam: 'tabel siapa dikira siapa', teknis: 'matriks kebingungan' },
      { awam: 'kelas permukaan bumi', teknis: 'tutupan lahan (land cover)' },
      { awam: 'petunjuk yang benar hanya di data latih', teknis: 'jalan pintas (shortcut)' }
    ],
    uji: [
      'Kenapa tiga angka bisa mengalahkan 400 piksel?',
      'Kenapa ketepatan 82% bisa tidak berarti apa-apa?',
      'Kenapa bertanya kepada piksel tetangga memperbaiki peta?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih ciri yang tahan pergeseran, membaca matriks kebingungan, dan membuat peta tutupan lahan sederhana.',
    alat: ['scikit-learn', 'QGIS untuk citra satelit', 'Python'],
    langkah: [
      { judul: 'Tentukan kelasnya',
        isi: `Dan apa yang dilakukan kalau tidak masuk ke mana pun.` },
      { judul: 'Kumpulkan contoh yang beragam',
        isi: `Tempat, cahaya, dan kamera yang berbeda.` },
      { judul: 'Pilih ciri',
        isi: `Yang tidak berubah saat benda bergeser atau lebih gelap.` },
      { judul: 'Latih yang sederhana dulu',
        isi: `Sebagai pembanding.` },
      { judul: 'Uji di keadaan baru',
        isi: `Bukan foto dari hari dan tempat yang sama.` }
    ],
    cek: [
      'Data uji berasal dari tempat atau waktu lain',
      'Matriks kebingungan dilihat, bukan hanya persennya',
      'Label diperiksa oleh lebih dari satu orang',
      'Ada pembanding yang sederhana'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kotak yang dikenali dari terangnya, bukan sudutnya',

  konsep: `
**Piksel dan ciri**

Kalau lingkaran bergeser tiga piksel, hampir semua dari 400 angkanya berubah, padahal bendanya sama. Ciri seperti "luas dibagi kotak pembungkus" tidak peduli letak. Pengetahuan itu dimasukkan **manusia**, sehingga contohnya tidak perlu banyak.

Jaringan konvolusi mempelajari cirinya sendiri, dengan bayaran data yang jauh lebih banyak.

**Dua macam keluaran**

| | Satu label per gambar | Satu label per piksel |
|---|---|---|
| contoh | ini kucing | peta sawah dan bangunan |
| contoh latih | gambar berlabel | piksel atau daerah berlabel |
| kesalahan khas | jalan pintas dari latar | bintik-bintik salah |

**Tutupan lahan**

Satelit merekam lebih dari merah, hijau, dan biru. Tumbuhan memantulkan **inframerah dekat** dengan kuat, sedangkan air menyerapnya, sehingga keduanya mudah dipisahkan. Klasifikasi peluang terbesar memakai rata-rata dan sebaran tiap kelas; dasarnya ada di Pengklasifikasi Gauss di Pengenalan Pola.

**Tetangga**

Sawah tidak berukuran satu piksel. Suara terbanyak dari sekitarnya membuang bintik, dengan bayaran jalan sempit dan parit ikut hilang.

**Menilai**

Persentase total bisa menutupi satu kelas yang selalu salah. Kalau 90% wilayahnya sawah, peta yang seluruhnya "sawah" sudah benar 90%.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`ciri = [luas / kotak_pembungkus,
        keliling ** 2 / luas / 20,
        letak_titik_berat]`,
      penjelasan: `
**Bagian 1**: dengan 40 contoh, 400 piksel mencapai 63% dan tiga ciri **98%**. Dengan 5 contoh, keduanya masih lemah, karena pencariannya memakai lima tetangga dan contohnya hanya lima per bentuk.

**Bagian 2**: hanya dua dari 120 yang keliru: satu lingkaran dan satu segitiga, keduanya dikira kotak.

**Bagian 3**: semua kotak latihannya kebetulan difoto lebih terang. Diuji dengan cahaya yang sama, 82%. Setelah cahayanya diacak, **44%**, mendekati menebak di antara tiga. Angka 82% tadi mengukur lampunya.

**Bagian 4**: dari sedikitnya 15 piksel contoh per kelas, peta sudah benar 92,6%. Setelah bertanya kepada tetangga, 98,8%.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Klasifikasi citra tersupervisi: per gambar
# (dari ciri) dan per piksel (tutupan lahan).
# ============================================
import math
import random
from collections import Counter

r = random.Random(5)
S = 20


def gambar(jenis, terang=None):
    a = r.uniform(4, 6.5)             # ukuran, letak, dan terang acak
    cx, cy = (r.uniform(a + 1, S - a - 1) for _ in range(2))
    t = terang or r.uniform(.4, 1)
    G = []
    for y in range(S):
        for x in range(S):
            dx, dy = x - cx, y - cy
            isi = (math.hypot(dx, dy) < a if jenis == 0 else
                   max(abs(dx), abs(dy)) < a * .9 if jenis == 1 else
                   abs(dy) < a and abs(dx) < (dy + a) / 2)
            G.append((t if isi else 0) + r.gauss(0, .08))
    return G


def piksel(G):
    return G


def ciri(G):
    m = max(G)
    B = [v > m / 2 for v in G]
    P = [(i % S, i // S) for i, v in enumerate(B) if v]
    luas = len(P)
    X, Y = [p[0] for p in P], [p[1] for p in P]
    kotak = (max(X) - min(X) + 1) * (max(Y) - min(Y) + 1)
    tepi = sum(1 for x, y in P for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))
               if not (0 <= x + a < S and 0 <= y + b < S
                       and B[(y + b) * S + x + a]))
    tengah = (sum(Y) / luas - min(Y)) / (max(Y) - min(Y) + 1)
    return [luas / kotak, tepi ** 2 / luas / 20, tengah]


def tetangga(D, x, k=5):
    d = sorted((sum((a - b) ** 2 for a, b in zip(x, y)), c) for y, c in D)
    return Counter(c for _, c in d[:k]).most_common(1)[0][0]


NAMA = ("lingkaran", "kotak", "segitiga")
latih = [(gambar(k), k) for k in range(3) for _ in range(40)]
uji = [(gambar(k), k) for k in range(3) for _ in range(40)]
print("1) Tiga bentuk, letak dan terang berubah-ubah")
for nama, f in (("400 piksel", piksel), ("3 ciri", ciri)):
    for n in (5, 40):
        D = [(f(G), k) for k in range(3) for G, c in latih if c == k]
        D = [d for k in range(3) for d in [q for q in D if q[1] == k][:n]]
        b = sum(tetangga(D, f(G)) == k for G, k in uji) / len(uji)
        print(f"   {nama:<11} {n:2} contoh per bentuk: {b:.0%}")

print("\n2) Matriks kebingungan (3 ciri)")
D = [(ciri(G), k) for G, k in latih]
C = Counter((k, tetangga(D, ciri(G))) for G, k in uji)
for k in range(3):
    print(f"   {NAMA[k]:<10}", [C[k, j] for j in range(3)])

print("\n3) Jalan pintas: semua kotak difoto lebih terang")


def rata(G):
    return [sum(G) / len(G), max(G)]


T = (.5, .95, .5)
D = [(rata(gambar(k, T[k])), k) for k in range(3) for _ in range(40)]
for nama, tt in (("cahaya sama seperti latihan", T),
                 ("cahaya diacak", (None,) * 3)):
    b = sum(tetangga(D, rata(gambar(k, tt[k]))) == k
            for k in range(3) for _ in range(40)) / 120
    print(f"   {nama:<28}: {b:.0%}")

print("\n4) Tutupan lahan dari dua warna satelit")
LAHAN = {"air": (.08, .04, .02), "sawah": (.10, .45, .10),
         "kota": (.30, .28, .10)}     # merah, inframerah, sebaran
n = 40
peta = [["air" if x < 8 + 3 * math.sin(y / 5) else
         "kota" if (x - 28) ** 2 + (y - 14) ** 2 < 90 else "sawah"
         for x in range(n)] for y in range(n)]
citra = [[tuple(r.gauss(LAHAN[p][i], LAHAN[p][2]) for i in (0, 1))
          for p in b] for b in peta]
contoh = {k: [] for k in LAHAN}       # 15 piksel yang diberi label
while min(map(len, contoh.values())) < 15:
    y, x = r.randrange(n), r.randrange(n)
    contoh[peta[y][x]].append(citra[y][x])
G = {}
for k, P in contoh.items():
    m = [sum(p[i] for p in P) / len(P) for i in (0, 1)]
    G[k] = m, [sum((p[i] - m[i]) ** 2 for p in P) / len(P) for i in (0, 1)]


def jarak(p):
    return min(G, key=lambda k: sum((a - b) ** 2
                                    for a, b in zip(p, G[k][0])))


def peluang(p):
    return max(G, key=lambda k: sum(-(a - m) ** 2 / (2 * v)
               - math.log(v) / 2 for a, m, v in zip(p, *G[k])))


def nilai(H):
    return sum(H[y][x] == peta[y][x] for y in range(n) for x in range(n)) \
        / n ** 2


for nama, f in (("rata-rata terdekat", jarak), ("peluang terbesar", peluang)):
    H = [[f(p) for p in b] for b in citra]
    print(f"   {nama:<20}: {nilai(H):.1%}")
halus = [[Counter(H[b][a] for b in range(max(0, y - 1), min(n, y + 2))
                  for a in range(max(0, x - 1), min(n, x + 2)))
          .most_common(1)[0][0] for x in range(n)] for y in range(n)]
print(f"   {'+ suara tetangga':<20}: {nilai(halus):.1%}")`
  },

  output: `1) Tiga bentuk, letak dan terang berubah-ubah
   400 piksel   5 contoh per bentuk: 45%
   400 piksel  40 contoh per bentuk: 63%
   3 ciri       5 contoh per bentuk: 59%
   3 ciri      40 contoh per bentuk: 98%

2) Matriks kebingungan (3 ciri)
   lingkaran  [39, 1, 0]
   kotak      [0, 40, 0]
   segitiga   [0, 1, 39]

3) Jalan pintas: semua kotak difoto lebih terang
   cahaya sama seperti latihan : 82%
   cahaya diacak               : 44%

4) Tutupan lahan dari dua warna satelit
   rata-rata terdekat  : 91.2%
   peluang terbesar    : 92.6%
   + suara tetangga    : 98.8%`,

  proyek: [
    {
      nama: 'Kertas yang dikira batu (dataset gambar tangan, praktikum Kecerdasan Buatan)',
      isi: `Di topik MLOps aku melaporkan model gambar tangan satu lapis dengan ketepatan 64,8%. Satu angka itu tidak memberitahuku apa yang harus diperbaiki. Matriks kebingungannya memberitahu:

| Sebenarnya | dikira kertas | dikira batu | dikira gunting |
|---|---|---|---|
| kertas | 76 | **48** | 0 |
| batu | 26 | 81 | 17 |
| gunting | 2 | 38 | 84 |

Kertas dan gunting hampir tidak pernah tertukar. Semua kekacauannya lewat **batu**. Masuk akal: pada gambar 24 × 24, batu adalah gumpalan di tengah, dan telapak yang terbuka pun punya gumpalan di tengah.

Jadi menambah contoh gunting tidak akan banyak menolong. Yang kurang adalah ciri yang menggambarkan **jari**: keliling dibanding luas, misalnya, seperti ciri kedua di contoh kode. Kepalan punya keliling pendek, telapak terbuka punya keliling panjang.

Aku belum mencobanya. Tetapi sekarang aku tahu apa yang mau dicoba, dan itu yang tidak pernah diberikan oleh angka 64,8%.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membagi data uji secara acak dari sesi foto yang sama',
      kenapa: 'Latar dan cahayanya bocor.',
      benar: 'Pisahkan menurut tempat, orang, atau hari.'
    },
    {
      salah: 'Hanya melaporkan ketepatan total',
      kenapa: 'Kelas yang selalu salah tidak terlihat.',
      benar: 'Tampilkan matriks kebingungannya.'
    },
    {
      salah: 'Menambah data sebelum melihat kesalahannya',
      kenapa: 'Bisa jadi yang kurang adalah cirinya.',
      benar: 'Lihat dua puluh gambar yang salah lebih dulu.'
    },
    {
      salah: 'Memaksa setiap gambar masuk ke satu kelas',
      kenapa: 'Foto kucing pun akan diberi label batu.',
      benar: 'Sediakan jawaban "tidak yakin".'
    }
  ],

  analogi: `Mengenali teman dari jauh. Kamu tidak menghafal letak setiap helai rambutnya. Kamu memakai sedikit ciri: cara berjalan, tinggi, dan tasnya. Kalau ia berganti tas dan kamu tidak mengenalinya, berarti selama ini yang kamu kenali tasnya.`,

  latihan: [
    'Tambahkan bentuk keempat, bintang. Ciri mana yang membedakannya?',
    'Buat latar bergradasi. Berapa ketepatan tiga ciri sekarang?',
    'Hitung ketepatan per kelas dari matriks di "Dari Proyekku".',
    'Ubah jendela tetangga menjadi 7 × 7. Apa yang hilang dari peta?'
  ],
  kunci: [
    {
      petunjuk: 'Lihat tiga cirinya: isi kotak, keliling kuadrat dibagi luas, dan letak titik tengah. Bintang punya keliling yang panjang.',
      bahasa: 'python',
      kode: `import math, random
from collections import Counter
r = random.Random(5); S = 20; NAMA = ("lingkaran", "kotak", "segitiga", "bintang")
def gambar(j):
    a = r.uniform(4.5, 6.5); cx, cy = (r.uniform(a + 1, S - a - 1) for _ in range(2)); t = r.uniform(.4, 1); G = []
    for y in range(S):
        for x in range(S):
            dx, dy = x - cx, y - cy; sudut = (math.atan2(dx, -dy) % (2 * math.pi / 5)) / (2 * math.pi / 5)
            isi = (math.hypot(dx, dy) < a, max(abs(dx), abs(dy)) < a * .9, abs(dy) < a and abs(dx) < (dy + a) / 2, math.hypot(dx, dy) < a * (.4 + .75 * abs(2 * sudut - 1)))[j]
            G.append((t if isi else 0) + r.gauss(0, .06))
    return G
def ciri(G):
    m = max(G); P = {(i % S, i // S) for i, v in enumerate(G) if v > m / 2}; X, Y = [p[0] for p in P], [p[1] for p in P]; lb, tg = max(X) - min(X) + 1, max(Y) - min(Y) + 1
    tepi = sum((x + a, y + b) not in P for x, y in P for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)))
    return [len(P) / lb / tg, tepi ** 2 / len(P) / 20, (sum(Y) / len(P) - min(Y)) / tg]
latih = [(ciri(gambar(k)), k) for k in range(4) for _ in range(40)]; uji = [(ciri(gambar(k)), k) for k in range(4) for _ in range(40)]
print("rata-rata      isi kotak   keliling²/luas   letak tengah")
for k in range(4): m = [sum(f[i] for f, c in latih if c == k) / 40 for i in range(3)]; print(f"{NAMA[k]:<11} {m[0]:>12.2f} {m[1]:>16.2f} {m[2]:>14.2f}")
tebak = lambda x: Counter(c for _, c in sorted((sum((a - b) ** 2 for a, b in zip(x, y)), c) for y, c in latih)[:5]).most_common(1)[0][0]
C = Counter((k, tebak(f)) for f, k in uji); print("ketepatan:", f"{sum(C[k, k] for k in range(4)) / 160:.0%}", "| bintang dijawab:", [C[3, j] for j in range(4)])`,
      keluaran: `rata-rata      isi kotak   keliling²/luas   letak tengah
lingkaran           0.79             1.06           0.45
kotak               1.00             0.83           0.45
segitiga            0.55             1.47           0.60
bintang             0.47             2.58           0.50
ketepatan: 98% | bintang dijawab: [0, 0, 0, 40]`,
      catatan: `**Yang paling membedakan: keliling² dibagi luas.** Lekukan di antara lengannya membuat keliling bintang jauh lebih panjang untuk luas yang sama. Isi kotaknya juga paling kecil.

**Ciri lain yang bisa ditambahkan:** kepadatan, yaitu luas dibagi luas selubung cembungnya. Untuk tiga bentuk yang pertama nilainya mendekati 1, karena tidak ada lekukannya. Untuk bintang jauh di bawah 1.

**Inilah kelemahan ciri buatan tangan:** setiap ada bentuk baru, manusia harus memikirkan ciri baru.`
    },
    {
      petunjuk: 'Program menganggap benda adalah piksel yang lebih terang dari separuh nilai terbesar. Bagaimana kalau latarnya sendiri terang di satu sisi?',
      bahasa: 'python',
      kode: `import math, random
from collections import Counter
r = random.Random(5); S = 20
def gambar(j, gradasi):
    a = r.uniform(4, 6.5); cx, cy = (r.uniform(a + 1, S - a - 1) for _ in range(2)); t = r.uniform(.4, 1); G = []
    for y in range(S):
        for x in range(S):
            dx, dy = x - cx, y - cy
            isi = (math.hypot(dx, dy) < a, max(abs(dx), abs(dy)) < a * .9, abs(dy) < a and abs(dx) < (dy + a) / 2)[j]
            G.append((t if isi else 0) + gradasi * x / S + r.gauss(0, .06))
    return G
def ratakan(G):                                           # kurangi garis lurus yang ditaksir dari pinggir gambar
    kiri = sorted(G[y * S] for y in range(S))[S // 2]; kanan = sorted(G[y * S + S - 1] for y in range(S))[S // 2]
    return [v - kiri - (kanan - kiri) * (i % S) / (S - 1) for i, v in enumerate(G)]
def ciri(G):
    m = max(G); P = {(i % S, i // S) for i, v in enumerate(G) if v > m / 2}; X, Y = [p[0] for p in P], [p[1] for p in P]; lb, tg = max(X) - min(X) + 1, max(Y) - min(Y) + 1
    tepi = sum((x + a, y + b) not in P for x, y in P for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)))
    return [len(P) / lb / tg, tepi ** 2 / len(P) / 20, (sum(Y) / len(P) - min(Y)) / tg]
latih = [(ciri(gambar(k, 0)), k) for k in range(3) for _ in range(40)]
tebak = lambda x: Counter(c for _, c in sorted((sum((a - b) ** 2 for a, b in zip(x, y)), c) for y, c in latih)[:5]).most_common(1)[0][0]
for g in (0, .2, .5, .8):
    U = [(gambar(k, g), k) for k in range(3) for _ in range(40)]
    print(f"gradasi {g}: apa adanya {sum(tebak(ciri(G)) == k for G, k in U) / 120:4.0%}, latarnya diratakan dulu {sum(tebak(ciri(ratakan(G))) == k for G, k in U) / 120:4.0%}")`,
      keluaran: `gradasi 0: apa adanya  99%, latarnya diratakan dulu  99%
gradasi 0.2: apa adanya  97%, latarnya diratakan dulu  97%
gradasi 0.5: apa adanya  63%, latarnya diratakan dulu  94%
gradasi 0.8: apa adanya  35%, latarnya diratakan dulu  97%`,
      catatan: `**Ketepatannya jatuh** begitu latarnya lebih terang daripada separuh nilai bendanya. Sisi kanan gambar ikut dianggap benda, dan ketiga cirinya mengukur bentuk yang salah.

**Yang rusak bukan pengklasifikasinya, melainkan langkah sebelumnya.** Meratakan latarnya lebih dulu mengembalikan hampir semua ketepatannya, tanpa contoh latih baru.

**Cara lainnya:** ambang lokal, atau membagi gambarnya dengan foto latar kosong yang diambil dengan lampu yang sama.`
    },
    {
      petunjuk: 'Untuk setiap baris: yang benar dibagi jumlah barisnya.',
      jawab: `| Kelas | Hitungan | Recall |
|---|---|---|
| Kertas | 76 / 124 | **61%** |
| Batu | 81 / 124 | **65%** |
| Gunting | 84 / 124 | **68%** |`,
      bahasa: 'python',
      kode: `M = {"kertas": [76, 48, 0], "batu": [26, 81, 17], "gunting": [2, 38, 84]}
nama = list(M); kolom = list(zip(*M.values()))
for i, k in enumerate(nama):
    r, p = M[k][i] / sum(M[k]), M[k][i] / sum(kolom[i]); print(f"{k:<8}: recall {r:.0%}, presisi {p:.0%}, F1 {2 * r * p / (r + p):.0%}")
print(f"keseluruhan: {sum(M[k][i] for i, k in enumerate(nama)) / sum(map(sum, M.values())):.1%}")`,
      keluaran: `kertas  : recall 61%, presisi 73%, F1 67%
batu    : recall 65%, presisi 49%, F1 56%
gunting : recall 68%, presisi 83%, F1 75%
keseluruhan: 64.8%`,
      catatan: `**Recall-nya hampir sama untuk ketiganya, sekitar dua pertiga.** Dari sini saja tidak terlihat ada yang aneh.

**Presisinya yang bercerita.** Kalau modelnya menjawab "batu", hanya separuh yang benar. Kalau menjawab "gunting", lebih dari 80% benar.

**Batu menjadi jawaban cadangannya:** setiap kali ragu, model menjawab batu. Persoalan seperti ini tidak pernah terlihat dari ketepatan per baris saja.`
    },
    {
      petunjuk: 'Suara 49 tetangga lebih kuat daripada suara 9 tetangga. Apa yang terjadi pada benda yang lebarnya tiga piksel?',
      bahasa: 'python',
      kode: `import random
from collections import Counter
r = random.Random(5); n = 40
peta = [["J" if 19 <= x <= 20 else "P" if (x - 8) ** 2 + (y - 9) ** 2 <= 5 else "A" if y > 30 else "S" for x in range(n)] for y in range(n)]
kotor = [[c if r.random() > .12 else r.choice("JPAS") for c in b] for b in peta]
def suara(c, s): return [[Counter(c[b][a] for b in range(max(0, y - s), min(n, y + s + 1)) for a in range(max(0, x - s), min(n, x + s + 1))).most_common(1)[0][0] for x in range(n)] for y in range(n)]
NAMA = {"S": "sawah", "A": "air", "J": "jalan selebar 2", "P": "pulau kecil"}
print("tetap benar          " + "".join(f"{v:>17}" for v in NAMA.values()) + "   keseluruhan")
for nama, h in (("tanpa tetangga", kotor), ("jendela 3 x 3", suara(kotor, 1)), ("jendela 7 x 7", suara(kotor, 3))):
    b = {k: [h[y][x] == k for y in range(n) for x in range(n) if peta[y][x] == k] for k in NAMA}
    print(f"{nama:<21}" + "".join(f"{sum(v) / len(v):>17.0%}" for v in b.values()) + f"{sum(map(sum, b.values())) / n / n:>14.1%}")`,
      keluaran: `tetap benar                      sawah              air  jalan selebar 2      pulau kecil   keseluruhan
tanpa tetangga                     91%              89%              89%              86%         90.2%
jendela 3 x 3                     100%              99%              98%              76%         99.2%
jendela 7 x 7                     100%             100%               0%               0%         93.7%`,
      catatan: `**Yang hilang: jalan dan pulau kecilnya.** Di jendela 7 × 7, jalan selebar 2 piksel hanya punya 14 suara dari 49. Ia selalu kalah.

**Angka keseluruhannya menyembunyikan itu.** Daerah yang luas menjadi hampir sempurna, sehingga nilai totalnya tetap terlihat baik, sementara satu kelas lenyap dari peta.

**Aturannya:** separuh lebar jendelanya harus lebih kecil daripada lebar benda terkecil yang masih penting. Kalau jalan penting, periksa ketepatan jalan, bukan ketepatan total.`
    }
  ]
});

TOPICS.push({
  id: 'citra-geometri',
  judul: 'Transformasi Geometri, Interpolasi & Hough',
  kategori: 'citra',
  tag: [
    'transformasi geometri',
    'rotasi',
    'skala',
    'interpolasi bilinear',
    'homografi',
    'transformasi Hough',
    'affine'
  ],
  ringkas: 'Memutar dan memperbesar gambar tanpa meninggalkan lubang, dan menemukan garis lurus di antara titik-titik tepi.',
  fungsi: `**Dua kemampuan dasar yang dipakai setiap kali ponselmu memindai dokumen.**

Pertama menemukan empat sisi kertasnya (Hough), lalu meluruskannya (transformasi).

Terpakai di:

- **Pemindai dokumen** — meluruskan foto miring
- **Mobil otonom** — menemukan garis jalan
- **Augmentasi data** — memutar dan menggeser gambar latih
- **Menggabungkan foto** — panorama`,
  feynman: {
    inti: `**Memutar gambar**: jangan memindahkan setiap piksel ke tempat barunya, karena hasilnya berlubang. Lakukan **terbalik**: untuk setiap petak kosong di gambar baru, tanyakan "aku dulu berasal dari mana?"

**Interpolasi**: jawabannya sering jatuh di **antara** empat piksel. Ambil campurannya. Yang lebih dekat, lebih banyak pengaruhnya.

**Hough**: setiap titik tepi adalah saksi. Kamu bertanya, "garis mana saja yang mungkin melewatimu?" Setiap saksi menyebut banyak garis. Garis yang disebut **paling banyak saksi** itulah garis sesungguhnya, walaupun ada saksi yang ngawur.`,
    istilah: [
      {
        awam: 'bertanya "aku berasal dari mana"',
        teknis: 'pemetaan balik'
      },
      {
        awam: 'campuran empat tetangga',
        teknis: 'interpolasi bilinear'
      },
      {
        awam: 'saksi yang menyebut garis',
        teknis: 'pemungutan suara'
      },
      {
        awam: 'kotak penghitung suara',
        teknis: 'akumulator Hough'
      },
      {
        awam: 'meluruskan foto miring',
        teknis: 'transformasi perspektif'
      }
    ],
    uji: [
      'Kenapa pemetaan maju menghasilkan lubang?',
      'Kenapa garis di Hough ditulis dengan sudut dan jarak, bukan y = mx + c?',
      'Berapa titik yang dibutuhkan untuk menentukan transformasi perspektif?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa memutar gambar kecil dengan benar, dan menemukan sebuah garis dengan pemungutan suara.',
    alat: [
      'Python 3',
      'OpenCV untuk proyek sungguhan (opsional)'
    ],
    langkah: [
      {
        judul: 'Putar dengan cara yang salah dulu',
        isi: 'Pindahkan tiap piksel, lalu hitung lubangnya.'
      },
      {
        judul: 'Putar dengan pemetaan balik',
        isi: 'Pakai sudut **negatif** untuk mencari asalnya.'
      },
      {
        judul: 'Hitung satu interpolasi',
        isi: 'Empat tetangga bernilai 10, 20, 30, 40, di titik (0,25; 0,5).'
      },
      {
        judul: 'Buat akumulator',
        isi: 'Untuk setiap titik dan setiap sudut, hitung ρ, lalu tambah satu suara.'
      },
      {
        judul: 'Tambahkan titik pengganggu',
        isi: 'Pastikan garisnya tetap menang.'
      },
      {
        judul: 'Coba pada foto',
        isi: '`cv2.HoughLinesP` lalu `cv2.warpPerspective`.'
      }
    ],
    cek: [
      'Tidak ada lubang di hasil pemetaan balik',
      'Interpolasi tanganmu menghasilkan 22,5',
      'Puncak akumulator cocok dengan garis yang kamu gambar'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Matriks transformasi** (koordinat homogen, supaya geser juga bisa ditulis sebagai perkalian)

| Jenis | Derajat bebas | Yang terjaga |
|---|---|---|
| Geser + putar (kaku) | 3 | jarak dan sudut |
| + skala seragam (serupa) | 4 | sudut |
| Affine | 6 | garis sejajar tetap sejajar |
| Perspektif (homografi) | 8 | garis lurus tetap lurus |

Setiap pasangan titik memberi dua persamaan. Jadi affine butuh 3 titik, perspektif butuh **4 titik**.

**Interpolasi**

| Cara | Tetangga | Hasil |
|---|---|---|
| Terdekat | 1 | cepat, bergerigi; wajib untuk **gambar label** |
| Bilinear | 4 | halus, sedikit kabur |
| Bikubik | 16 | lebih tajam, lebih lambat |

**Hough untuk garis**

\`ρ = x·cos θ + y·sin θ\`

Bentuk y = mx + c gagal pada garis tegak, karena kemiringannya tak hingga. Dengan ρ dan θ, semua garis punya nilai terbatas.

Satu titik di gambar menjadi satu **kurva sinus** di ruang (ρ, θ). Titik-titik segaris menghasilkan kurva yang berpotongan di satu tempat.

Untuk lingkaran, akumulatornya tiga dimensi: x pusat, y pusat, dan jari-jari.

Saat **mengecilkan** gambar, haluskan dulu. Kalau tidak, muncul pola palsu (*aliasing*).`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def bilinear(a, b, c, d, dx, dy):
    atas = a * (1 - dx) + b * dx
    bawah = c * (1 - dx) + d * dx
    return atas * (1 - dy) + bawah * dy

print(bilinear(10, 20, 30, 40, 0.25, 0.5))
print(bilinear(10, 20, 30, 40, 0, 0), bilinear(10, 20, 30, 40, 1, 1))`,
      penjelasan: `Tiga campuran sederhana: dua mendatar, satu tegak. Urutannya boleh dibalik, hasilnya sama.

Baris kedua adalah pemeriksaan murah. Tepat di sudut, hasilnya harus sama dengan piksel di sudut itu. Kalau tidak, dx dan dy tertukar.

Untuk gambar **label** (0 = latar, 1 = kucing, 2 = anjing), jangan pakai cara ini. Rata-rata latar dan anjing adalah kucing.`
    }
  ],
  kode: {
    python: String.raw`import math
import random
random.seed(1)

# ---------- 1. Memutar: maju lawan balik ----------
N = 15
asal = [[1 if 3 <= b <= 11 and (3 <= k <= 5 or 9 <= b and k <= 11 and k >= 3) else 0 for k in range(N)] for b in range(N)]
S, t = math.radians(30), (N - 1) / 2
c, s = math.cos(S), math.sin(S)
maju = [[0] * N for _ in range(N)]
for b in range(N):
    for k in range(N):
        if asal[b][k]:
            y, x = b - t, k - t
            B, K = round(t + x * s + y * c), round(t + x * c - y * s)
            if 0 <= B < N and 0 <= K < N: maju[B][K] = 1
balik = [[0] * N for _ in range(N)]
for b in range(N):
    for k in range(N):
        y, x = b - t, k - t
        B, K = round(t - x * s + y * c), round(t + x * c + y * s)
        if 0 <= B < N and 0 <= K < N: balik[b][k] = asal[B][K]
print("asal             maju             balik")
for a, m, h in zip(asal, maju, balik):
    print("  ".join("".join(".#"[v] for v in r) for r in (a, m, h)))
print("piksel hilang pada cara maju:", sum(map(sum, balik)) - sum(map(sum, maju)))

# ---------- 2. Hough ----------
titik = [(x, round(20 - 0.5 * x)) for x in range(0, 40, 2)]          # garis y = 20 - x/2
titik += [(random.randrange(40), random.randrange(40)) for _ in range(30)]
suara = {}
for x, y in titik:
    for d in range(180):
        r = round(x * math.cos(math.radians(d)) + y * math.sin(math.radians(d)))
        suara[r, d] = suara.get((r, d), 0) + 1
(r, d), n = max(suara.items(), key=lambda i: i[1])
print("\n20 titik segaris + 30 titik acak")
print("pemenang: rho", r, "theta", d, "derajat, suara", n)
print("sebagai y = %.2f x + %.1f" % (-1 / math.tan(math.radians(d)), r / math.sin(math.radians(d))))
lain = max(v for (a, b), v in suara.items() if abs(b - d) > 15)
print("calon lain yang arahnya jauh berbeda: suara", lain)`
  },
  output: `asal             maju             balik
...............  ...............  ...............
...............  ...............  ...............
...............  .....##........  .....###.......
...###.........  .....###.......  .....###.......
...###.........  ....###........  ....###........
...###.........  ....###........  ...####........
...###.........  ...###.........  ...###.........
...###.........  ...#.#.........  ..####.........
...###.........  ..####.........  ..####.........
...#########...  ..######.......  ..######.......
...#########...  ....###.##.....  ....######.....
...#########...  ......####.....  .....#####.....
...............  ........##.....  .......###.....
...............  ...............  ...............
...............  ...............  ...............
piksel hilang pada cara maju: 7

20 titik segaris + 30 titik acak
pemenang: rho 18 theta 63 derajat, suara 20
sebagai y = -0.51 x + 20.2
calon lain yang arahnya jauh berbeda: suara 6`,
  proyek: [
    {
      nama: 'Satu matriks, tiga mata kuliah (UTS Aljabar Linear)',
      isi: `Matriks rotasi 2 × 2 di sini sama dengan yang kupelajari di Aljabar Linear dan yang dipakai memutar kubus di Pemrograman Game. Bedanya satu: di citra, yang dipakai justru **inversnya**.

Untuk rotasi, inversnya gratis. Matriksnya ortogonal, jadi inversnya cukup dengan menukar tanda sinusnya. Di kode, dua blok perulangan itu hanya berbeda di dua tanda.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memutar gambar dengan memindahkan piksel satu per satu ke depan.',
      kenapa: 'Pembulatan membuat dua piksel jatuh di petak yang sama, dan petak lain kosong.',
      benar: 'Pakai pemetaan balik.'
    },
    {
      salah: 'Memutar mask segmentasi dengan interpolasi bilinear.',
      kenapa: 'Nomor kelas ikut dirata-rata dan menghasilkan kelas yang tidak ada di sana.',
      benar: 'Pakai tetangga terdekat untuk label.'
    },
    {
      salah: 'Menjalankan Hough langsung pada foto asli.',
      kenapa: 'Hampir semua piksel ikut memilih, sehingga pemenangnya tidak berarti.',
      benar: 'Jalankan deteksi tepi dulu, baru Hough.'
    }
  ],
  analogi: `**Pemetaan balik** seperti mengisi kursi bioskop. Kalau penonton memilih sendiri, ada kursi rebutan dan ada yang kosong. Kalau petugas berjalan dari kursi ke kursi sambil bertanya "siapa pemilik nomor ini?", semua kursi terisi benar.

**Hough** seperti pemilihan ketua kelas dengan banyak nama. Tidak perlu semua orang setuju, dan beberapa suara asal-asalan tidak mengubah pemenangnya.`,
  latihan: [
    'Hitung interpolasi bilinear di (0,5; 0,5) untuk 100, 100, 200, 200.',
    'Tulis matriks untuk memutar 90 derajat terhadap titik (5, 5), bukan titik nol.',
    'Apa yang terjadi pada akumulator kalau dua garis sejajar?',
    'Ubah programnya supaya mencari lingkaran dengan jari-jari yang sudah diketahui.'
  ],
  kunci: [
    {
      petunjuk: 'Di (0,5; 0,5) keempat tetangganya sama jauhnya. Jadi berapa bobot setiap tetangga?',
      jawab: `Bobot masing-masing 0,5 × 0,5 = 0,25.

0,25 × 100 + 0,25 × 100 + 0,25 × 200 + 0,25 × 200 = **150**`,
      bahasa: 'python',
      kode: `def bilinear(a, b, c, d, x, y): return (a * (1 - x) + b * x) * (1 - y) + (c * (1 - x) + d * x) * y
for x, y in ((.5, .5), (0, 0), (.5, .25), (.9, .9)): print(f"({x}; {y}) = {bilinear(100, 100, 200, 200, x, y):.0f}")`,
      keluaran: `(0.5; 0.5) = 150
(0; 0) = 100
(0.5; 0.25) = 125
(0.9; 0.9) = 190`,
      catatan: `**Cara menghitungnya bertahap:** gabungkan dua yang atas menurut x (100), gabungkan dua yang bawah menurut x (200), lalu gabungkan keduanya menurut y (150).

**Di sini x tidak berpengaruh,** karena kiri dan kanannya sama. Nilainya hanya berubah kalau bergerak ke bawah.

**Untuk gambar label, 150 adalah bencana.** Kalau 100 berarti "sawah" dan 200 berarti "jalan", lalu apa arti 150? Pakai tetangga terdekat.`
    },
    {
      petunjuk: 'Geser titik (5, 5) ke titik nol, putar, lalu geser kembali.',
      jawab: `M = Geser(5, 5) × Putar(90°) × Geser(−5, −5)

Dengan cos 90° = 0 dan sin 90° = 1:

| | | |
|---|---|---|
| 0 | −1 | **10** |
| 1 | 0 | **0** |
| 0 | 0 | 1 |`,
      bahasa: 'python',
      kode: `def kali(A, B): return [[sum(a * b for a, b in zip(r, k)) for k in zip(*B)] for r in A]
geser = lambda x, y: [[1, 0, x], [0, 1, y], [0, 0, 1]]; putar = [[0, -1, 0], [1, 0, 0], [0, 0, 1]]
M = kali(geser(5, 5), kali(putar, geser(-5, -5))); print("M =", M)
pakai = lambda M, x, y: tuple(sum(a * b for a, b in zip(r, (x, y, 1))) for r in M[:2])
for p in ((5, 5), (7, 5), (5, 8)): print(p, "->", pakai(M, *p))
print("urutannya dibalik:", (5, 5), "->", pakai(kali(geser(-5, -5), kali(putar, geser(5, 5))), 5, 5))`,
      keluaran: `M = [[0, -1, 10], [1, 0, 0], [0, 0, 1]]
(5, 5) -> (5, 5)
(7, 5) -> (5, 7)
(5, 8) -> (2, 5)
urutannya dibalik: (5, 5) -> (-15, 5)`,
      catatan: `**Pemeriksaan pertama:** titik (5, 5) harus tetap di (5, 5). Itu ciri titik pusatnya.

**Dibaca dari kanan ke kiri.** Yang paling kanan dikerjakan lebih dulu. Kalau urutannya dibalik, pusatnya menjadi titik yang salah.

**Arah putarnya:** pada gambar, y bertambah ke **bawah**. Jadi 90° yang di buku matematika berlawanan arah jarum jam akan terlihat **searah** jarum jam di layar.`
    },
    {
      petunjuk: 'Dua garis sejajar punya θ yang sama. Yang berbeda apanya?',
      jawab: '**Muncul dua puncak pada θ yang sama, dengan ρ yang berbeda.** Selisih ρ-nya adalah **jarak** antara kedua garis.',
      bahasa: 'python',
      kode: `import math
from collections import Counter
titik = [(x, 10 + x) for x in range(30)] + [(x, 24 + x) for x in range(30)] + [(x, 50 - 2 * x) for x in range(20)]
A = Counter((round(x * math.cos(math.radians(t)) + y * math.sin(math.radians(t))), t) for x, y in titik for t in range(180))
hasil = []
for (rho, t), n in A.most_common():
    if all(abs(rho - a) > 3 or abs(t - b) > 8 for a, b, _ in hasil): hasil.append((rho, t, n))
    if len(hasil) == 3: break
for rho, t, n in hasil: print(f"rho {rho:>3}, theta {t:>3} derajat, {n} suara")
print("jarak sebenarnya antara y = x + 10 dan y = x + 24:", round(14 / math.sqrt(2), 1))`,
      keluaran: `rho   7, theta 135 derajat, 30 suara
rho  17, theta 135 derajat, 30 suara
rho  22, theta  26 derajat, 21 suara
jarak sebenarnya antara y = x + 10 dan y = x + 24: 9.9`,
      catatan: `**Gunanya:** mencari pasangan garis sejajar. Tepi jalan, rel, pinggir kertas, dan batang tulangan semuanya muncul sebagai puncak yang berjajar pada θ yang sama.

**Yang perlu dijaga:** penekanan puncak di sekitarnya jangan terlalu lebar. Kalau ρ dalam jarak 15 dibuang semua, garis keduanya ikut hilang.`
    },
    {
      petunjuk: 'Untuk setiap titik tepi, pusatnya pasti berjarak r darinya. Jadi setiap titik memberi suara di sepanjang sebuah lingkaran.',
      bahasa: 'python',
      kode: `import math, random
from collections import Counter
r = random.Random(3); R = 8; pusat = [(15, 14), (34, 20)]
titik = {(round(a + R * math.cos(t / 20 * math.pi)), round(b + R * math.sin(t / 20 * math.pi))) for a, b in pusat for t in range(0, 40)}
titik = {p for p in titik if r.random() > .3} | {(r.randrange(50), r.randrange(35)) for _ in range(60)}   # 30% hilang, 60 titik asal
def cari(titik, R, n):
    A = Counter()
    for x, y in titik: A.update({(round(x - R * math.cos(math.radians(t))), round(y - R * math.sin(math.radians(t)))) for t in range(0, 360, 4)})
    hasil = []
    for p, s in A.most_common():
        if all(math.dist(p, q) > R / 2 for q, _ in hasil): hasil.append((p, s))
        if len(hasil) == n: return hasil
print("pusat sebenarnya", pusat, "| titik tepi", len(titik))
for p, s in cari(titik, R, 3): print(f"  ditemukan {p}, {s} suara")
print("jari-jarinya salah tebak (6):", [s for _, s in cari(titik, 6, 3)], "suara")`,
      keluaran: `pusat sebenarnya [(15, 14), (34, 20)] | titik tepi 116
  ditemukan (34, 20), 33 suara
  ditemukan (15, 14), 30 suara
  ditemukan (31, 14), 13 suara
jari-jarinya salah tebak (6): [10, 10, 10] suara`,
      catatan: `**Dua puncak pertamanya tepat, atau meleset paling banyak satu piksel,** walaupun 30% tepinya hilang dan ada 60 titik pengganggu. Suara yang ketiga jauh lebih sedikit, jadi bukan lingkaran.

**Kalau jari-jarinya tidak diketahui,** ulangi untuk setiap kemungkinan dan ambil suara terbanyak. Akumulatornya menjadi tiga dimensi, dan jauh lebih lambat.

**Penghematan besarnya: pakai arah gradien.** Di tepi lingkaran, gradiennya menunjuk ke pusat. Jadi setiap titik cukup memberi suara di dua tempat, bukan di seluruh lingkaran. OpenCV memakai cara itu di \`HoughCircles\`.`
    }
  ]
});

TOPICS.push({
  id: 'citra-tekstur',
  judul: 'Tekstur GLCM, Watershed & Wavelet',
  kategori: 'citra',
  tag: [
    'tekstur',
    'GLCM',
    'region growing',
    'watershed',
    'wavelet',
    'Haar',
    'multiresolusi'
  ],
  ringkas: 'Mengukur kasar-halusnya permukaan, memisahkan benda yang menempel, dan melihat gambar di beberapa skala sekaligus.',
  fungsi: `**Tiga alat untuk keadaan ketika warna saja tidak cukup.**

Terpakai di:

- **Pertanian** — membedakan daun sehat dan sakit dari permukaannya
- **Medis** — menghitung sel yang saling menempel
- **Penginderaan jauh** — hutan dan kebun sama-sama hijau, tetapi polanya beda
- **JPEG 2000** — kompresinya memakai wavelet`,
  feynman: {
    inti: `**GLCM**: tutup mata dan raba. Kain halus: di sebelah gelap ada gelap juga. Karpet kasar: di sebelah gelap ada terang. Jadi hitung saja **pasangan tetangga**.

**Region growing**: tumpahkan setetes tinta di satu titik. Ia merembes ke tetangga yang warnanya mirip, dan berhenti di pagar.

**Watershed**: bayangkan gambar sebagai pegunungan. Tuang air dari tiap lembah. Saat dua danau hampir bertemu, bangun bendungan. Bendungan itulah batas antarbenda.

**Wavelet**: lihat foto dari jauh untuk bentuknya, lalu dekati untuk detailnya. Simpan keduanya terpisah.`,
    istilah: [
      {
        awam: 'menghitung pasangan tetangga',
        teknis: 'GLCM'
      },
      {
        awam: 'tetes tinta',
        teknis: 'benih (seed)'
      },
      {
        awam: 'bendungan antardanau',
        teknis: 'garis watershed'
      },
      {
        awam: 'peta jarak ke tepi',
        teknis: 'distance transform'
      },
      {
        awam: 'lihat jauh lalu dekat',
        teknis: 'multiresolusi'
      }
    ],
    uji: [
      'Kenapa histogram biasa tidak bisa membedakan papan catur dan setengah hitam setengah putih?',
      'Kenapa watershed langsung pada gradien menghasilkan terlalu banyak potongan?',
      'Apa keunggulan wavelet dibanding Fourier?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung GLCM kecil dengan tangan, dan memisahkan dua lingkaran yang bertumpuk.',
    alat: [
      'Python 3',
      'scikit-image (opsional)'
    ],
    langkah: [
      {
        judul: 'Buat dua gambar dengan histogram sama',
        isi: 'Papan catur, dan belah dua. Hitung GLCM keduanya.'
      },
      {
        judul: 'Hitung kontras dan homogenitas',
        isi: 'Pakai tabel di bawah.'
      },
      {
        judul: 'Tumbuhkan satu wilayah',
        isi: 'Mulai dari satu benih, dengan toleransi 10. Lalu coba 40.'
      },
      {
        judul: 'Gambar dua lingkaran yang bertumpuk',
        isi: 'Komponen terhubung akan menghitungnya sebagai satu.'
      },
      {
        judul: 'Hitung jarak ke latar',
        isi: 'Setiap lingkaran punya satu puncak. Puncak itulah benihnya.'
      },
      {
        judul: 'Pecah deretan angka dengan Haar',
        isi: 'Rata-rata dan selisih. Balikkan, dan pastikan sama.'
      }
    ],
    cek: [
      'Papan catur punya kontras jauh lebih tinggi',
      'Dua lingkaran menempel terhitung dua',
      'Haar bisa dibalik tanpa kehilangan'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: String.raw`**Ciri dari GLCM** (P adalah peluang pasangan i dan j)

| Ciri | Rumus | Tinggi kalau |
|---|---|---|
| Kontras | Σ P·(i − j)² | tetangganya sangat berbeda |
| Homogenitas | Σ P / (1 + selisih i dan j) | tetangganya mirip |
| Energi | akar dari Σ P² | polanya teratur |
| Korelasi | hubungan linear i dan j | berubah pelan dan searah |

GLCM bergantung pada **arah** dan **jarak**. Biasanya dihitung untuk 0°, 45°, 90°, dan 135°, lalu dirata-rata. Kurangi dulu tingkat abu-abunya menjadi 8 atau 16. Alternatif yang murah: **LBP**.

**Watershed dengan penanda**

- Ambang, lalu bersihkan
- Hitung jarak tiap piksel ke latar
- Puncak jarak menjadi penanda
- Banjiri dari penanda saja

Tanpa penanda, setiap lembah kecil akibat derau menjadi danau sendiri (*over-segmentation*).

**Wavelet Haar**

- Rata-rata = (a + b)/2, detail = (a − b)/2
- Balik: a = rata + detail, b = rata − detail

Pada gambar dilakukan mendatar dan tegak, menghasilkan empat bagian: LL (versi kecil), LH, HL, dan HH (detail). LL dipecah lagi, dan seterusnya.

Fourier tahu **frekuensi apa** yang ada, tetapi tidak **di mana**. Wavelet tahu keduanya.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def haar(x):
    return [(a + b) / 2 for a, b in zip(x[::2], x[1::2])], [(a - b) / 2 for a, b in zip(x[::2], x[1::2])]

x = [10, 10, 10, 10, 80, 90, 80, 80]
r, d = haar(x)
print("rata", r, "| detail", d)
print("dibalik:", [v for a, b in zip(r, d) for v in (a + b, a - b)] == x)`,
      penjelasan: `Dari empat detail, hanya satu yang bukan nol. Bagian datar tidak menghasilkan detail.

Itulah kunci kompresi: nol yang banyak bisa disimpan sangat ringkas. Buang detail yang kecil, dan gambarnya hampir tidak berubah.

Lompatan dari 10 ke 80 tidak muncul di tingkat ini, karena jatuh di antara dua pasangan. Letaknya persis di tengah data, jadi ia baru muncul setelah rata-ratanya dipecah **dua kali lagi**.`
    }
  ],
  kode: {
    python: String.raw`from collections import deque

# ---------- 1. GLCM ----------
def glcm(g, L=2, dx=1):
    P, n = [[0] * L for _ in range(L)], 0
    for b in g:
        for i, j in zip(b, b[dx:]):
            P[i][j] += 1; P[j][i] += 1; n += 2
    P = [[v / n for v in r] for r in P]
    sel = [(i, j, P[i][j]) for i in range(L) for j in range(L)]
    return (sum(p * (i - j) ** 2 for i, j, p in sel), sum(p / (1 + abs(i - j)) for i, j, p in sel),
            sum(p * p for *_, p in sel) ** 0.5)
catur = [[(b + k) % 2 for k in range(8)] for b in range(8)]
belah = [[int(k >= 4) for k in range(8)] for b in range(8)]
print("== Dua gambar, histogram sama:", sum(map(sum, catur)), "dan", sum(map(sum, belah)), "piksel putih ==")
for nama, g in (("papan catur", catur), ("belah dua", belah)):
    print("%-12s kontras %.2f  homogenitas %.2f  energi %.2f" % ((nama,) + glcm(g)))

# ---------- 2. Dua lingkaran menempel ----------
T, L = 13, 30
g = [[int((k - 9) ** 2 + (b - 6) ** 2 <= 30 or (k - 18) ** 2 + (b - 6) ** 2 <= 30) for k in range(L)] for b in range(T)]
TETANGGA = ((0, 1), (1, 0), (0, -1), (-1, 0))
def banjir(benih, boleh, urut=None):
    """Meluap dari beberapa benih; label mengikuti yang tiba lebih dulu."""
    lab = {p: i + 1 for i, p in enumerate(benih)}
    q = deque(benih)
    while q:
        b, k = q.popleft()
        for db, dk in TETANGGA:
            p = (b + db, k + dk)
            if p in boleh and p not in lab:
                lab[p] = lab[b, k]; q.append(p)
    return lab
isi = {(b, k) for b in range(T) for k in range(L) if g[b][k]}
sisa, komponen = set(isi), 0
while sisa:
    sisa -= set(banjir([next(iter(sisa))], sisa)); komponen += 1
latar = [(b, k) for b in range(T) for k in range(L) if not g[b][k]]
jarak = {p: min((p[0] - b) ** 2 + (p[1] - k) ** 2 for b, k in latar) ** 0.5 for p in isi}
puncak = []
for p in sorted(isi, key=lambda p: -jarak[p]):                 # puncak yang saling berjauhan
    if jarak[p] > 0.7 * max(jarak.values()) and all((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 > 25 for q in puncak):
        puncak.append(p)
print("\n== Benda menempel ==")
print("komponen terhubung:", komponen, "| puncak jarak:", len(puncak), "di", sorted(puncak))
lab = banjir(sorted(puncak), isi)
for b in range(T):
    print("".join(str(lab[b, k]) if (b, k) in lab else "." for k in range(L)))

# ---------- 3. Haar bertingkat, buang detail kecil ----------
x = [12, 14, 13, 11, 60, 62, 61, 59, 60, 61, 20, 21, 19, 20, 22, 20]
r, tingkat = x, []
while len(r) > 1:
    d = [(a - b) / 2 for a, b in zip(r[::2], r[1::2])]
    r = [(a + b) / 2 for a, b in zip(r[::2], r[1::2])]
    tingkat.append(d)
total = sum(map(len, tingkat)) + 1
simpan = [[v if abs(v) > 2 else 0 for v in d] for d in tingkat]
for d in reversed(simpan):
    r = [v for a, b in zip(r, d) for v in (a + b, a - b)]
ada = sum(v != 0 for d in simpan for v in d) + 1
print("\n== Haar ==\nangka disimpan: %d dari %d | selisih terbesar: %.1f" % (ada, total, max(abs(a - b) for a, b in zip(x, r))))`
  },
  output: `== Dua gambar, histogram sama: 32 dan 32 piksel putih ==
papan catur  kontras 1.00  homogenitas 0.50  energi 0.71
belah dua    kontras 0.14  homogenitas 0.93  energi 0.61

== Benda menempel ==
komponen terhubung: 1 | puncak jarak: 2 di [(6, 9), (6, 18)]
..............................
.......11111....22222.........
......1111111..2222222........
.....111111111222222222.......
....11111111112222222222......
....11111111112222222222......
....11111111112222222222......
....11111111112222222222......
....11111111112222222222......
.....111111111222222222.......
......1111111..2222222........
.......11111....22222.........
..............................

== Haar ==
angka disimpan: 5 dari 16 | selisih terbesar: 1.8`,
  proyek: [
    {
      nama: 'Daun yang sama-sama hijau (percobaan untuk catatan ini)',
      isi: `Aku membuat dua gambar yang jumlah piksel putihnya persis sama. Bagi histogram, keduanya kembar. Bagi GLCM, kontrasnya berbeda jauh.

Ini menjelaskan kenapa penelitian penyakit daun hampir selalu menambahkan ciri tekstur di samping warna. Bercak dan daun kering bisa punya rata-rata warna yang sama, tetapi susunan pikselnya tidak.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menghitung GLCM dari gambar 256 tingkat abu-abu.',
      kenapa: 'Tabelnya 65.536 sel dan hampir semuanya kosong, sehingga cirinya tidak stabil.',
      benar: 'Kurangi menjadi 8, 16, atau 32 tingkat dulu.'
    },
    {
      salah: 'Memakai watershed tanpa penanda.',
      kenapa: 'Setiap riak derau menjadi wilayah sendiri.',
      benar: 'Cari penanda dari peta jarak, atau tandai dengan tangan.'
    },
    {
      salah: 'Memakai toleransi region growing yang besar.',
      kenapa: 'Wilayahnya bocor lewat satu celah sempit lalu memenuhi seluruh gambar.',
      benar: 'Haluskan dulu, bandingkan dengan rata-rata wilayah, dan batasi ukurannya.'
    }
  ],
  analogi: `Bayangkan dua kue serabi yang menempel di wajan.

Dilihat dari atas, itu satu benda. Tetapi **bagian tengahnya** paling tebal, dan ada dua yang tebal. Mulai dari kedua titik tertebal itu, bergerak ke luar bersamaan. Tempat bertemunya adalah garis potong yang tepat. Itulah watershed dengan peta jarak.`,
  latihan: [
    'Hitung GLCM mendatar untuk [[0,0,1],[1,1,0]].',
    'Tambahkan lingkaran ketiga. Apakah hasilnya tiga?',
    'Pecah terus hasil rata-rata pada contoh Haar kecil sampai tersisa satu angka. Di tingkat berapa lompatan 10 ke 80 muncul?',
    'Kapan region growing lebih cocok daripada Otsu?'
  ],
  kunci: [
    {
      petunjuk: 'Daftar semua pasangan bersebelahan, lalu hitung dua arah: (i, j) dan (j, i).',
      jawab: `Pasangan mendatar: baris pertama (0,0), (0,1). Baris kedua (1,1), (1,0).

Dihitung dua arah, jadi 8 pasangan:

| | 0 | 1 |
|---|---|---|
| **0** | 2 | 2 |
| **1** | 2 | 2 |

Dibagi 8, setiap selnya **0,25**.`,
      bahasa: 'python',
      kode: `g = [[0, 0, 1], [1, 1, 0]]; P = [[0, 0], [0, 0]]
for b in g:
    for i, j in zip(b, b[1:]): P[i][j] += 1; P[j][i] += 1
n = sum(map(sum, P)); P = [[v / n for v in b] for b in P]; print(P)
print("kontras", sum(P[i][j] * (i - j) ** 2 for i in (0, 1) for j in (0, 1)), "| homogenitas", sum(P[i][j] / (1 + abs(i - j)) for i in (0, 1) for j in (0, 1)), "| energi", sum(v * v for b in P for v in b) ** .5)`,
      keluaran: `[[0.25, 0.25], [0.25, 0.25]]
kontras 0.5 | homogenitas 0.75 | energi 0.5`,
      catatan: '**Semua selnya sama besar** berarti mengetahui satu piksel tidak membantu menebak tetangganya. Energinya pun yang terendah untuk dua tingkat, yaitu 0,5.'
    },
    {
      petunjuk: 'Penandanya berasal dari puncak jarak. Apakah lingkaran ketiga menghasilkan puncak sendiri?',
      bahasa: 'python',
      kode: `from collections import deque
T, L = 13, 40; E = ((0, 1), (1, 0), (0, -1), (-1, 0))
def watershed(pusat):
    g = [[any((k - a) ** 2 + (b - c) ** 2 <= q for a, c, q in pusat) for k in range(L)] for b in range(T)]
    def banjir(benih, boleh, urut=False):
        h = dict(benih); antre = deque(h)
        while antre:
            b, k = antre.popleft()
            for p in ((b + y, k + x) for y, x in E):
                if 0 <= p[0] < T and 0 <= p[1] < L and p not in h and boleh(p): h[p] = h[(b, k)] + (0 if urut else 1); antre.append(p)
        return h
    J = banjir({(b, k): 0 for b in range(T) for k in range(L) if not g[b][k]}, lambda p: g[p[0]][p[1]])
    sisa = {p for p, v in J.items() if v > 0 and all(J.get((p[0] + y, p[1] + x), 0) <= v for y in (-2, -1, 0, 1, 2) for x in (-2, -1, 0, 1, 2))}; tanda = {}; n = 0
    while sisa:                                           # puncak yang bersentuhan menjadi satu penanda
        n += 1; antre = [min(sisa, key=lambda p: p[1])]; sisa.remove(antre[0])
        while antre:
            b, k = antre.pop(); tanda[b, k] = n
            for p in [q for q in sisa if abs(q[0] - b) <= 1 and abs(q[1] - k) <= 1]: sisa.remove(p); antre.append(p)
    return n, banjir(tanda, lambda p: g[p[0]][p[1]], True)
for nama, pusat in (("ketiganya sama besar", [(8, 6, 30), (17, 6, 30), (26, 6, 30)]), ("yang ketiga hampir tertelan", [(8, 6, 30), (17, 6, 30), (22, 6, 12)])):
    n, h = watershed(pusat); print(f"{nama}: {n} bagian")
    for b in range(1, 12, 2): print("  " + "".join(str(h.get((b, k), ".")) for k in range(34)))`,
      keluaran: `ketiganya sama besar: 3 bagian
  ......11111....22222....33333.....
  ....111111111222222222333333333...
  ...11111111112222222223333333333..
  ...11111111112222222223333333333..
  ....111111111222222222333333333...
  ......11111....22222....33333.....
yang ketiga hampir tertelan: 2 bagian
  ......11111....22222..............
  ....11111111122222222222..........
  ...11111111112222222222222........
  ...11111111112222222222222........
  ....11111111122222222222..........
  ......11111....22222..............`,
      catatan: `**Ya, tiga,** selama setiap lingkaran punya puncak jaraknya sendiri.

**Yang kedua gagal.** Lingkaran kecil itu sebagian besar tertelan tetangganya. Jarak ke latar tidak punya puncak baru di sana, jadi tidak ada penandanya, dan ia dianggap bagian dari yang kedua.

**Watershed tidak menemukan benda.** Ia hanya membagi daerah menurut penanda yang diberikan. Kalau penandanya salah, hasilnya salah.`
    },
    {
      petunjuk: 'Rata-rata tingkat pertamanya empat angka. Pasangkan lagi dan lihat selisihnya.',
      bahasa: 'python',
      kode: `def haar(x): return [(a + b) / 2 for a, b in zip(x[::2], x[1::2])], [(a - b) / 2 for a, b in zip(x[::2], x[1::2])]
x = [10, 10, 10, 10, 80, 90, 80, 80]; tingkat = 0
while len(x) > 1: x, d = haar(x); tingkat += 1; print(f"tingkat {tingkat}: rata {x} | detail {d}")`,
      keluaran: `tingkat 1: rata [10.0, 10.0, 85.0, 80.0] | detail [0.0, 0.0, -5.0, 0.0]
tingkat 2: rata [10.0, 82.5] | detail [0.0, 2.5]
tingkat 3: rata [46.25] | detail [-36.25]`,
      catatan: `**Di tingkat ketiga,** bukan di tingkat kedua. Detailnya −36,25: separuh kiri rata-ratanya 10, separuh kanan 82,5.

**Kenapa baru sejauh itu:** di tingkat kedua, pasangannya adalah (10, 10) dan (85, 80). Lompatannya jatuh tepat di antara dua pasangan lagi, karena letaknya persis di tengah data.

**Ini kelemahan Haar:** besar detailnya bergantung pada letak lompatannya. Kalau datanya digeser satu piksel saja, lompatan yang sama muncul di tingkat pertama. Wavelet yang lebih panjang mengurangi masalah itu.`
    },
    {
      petunjuk: 'Otsu melihat terangnya saja. Region growing juga melihat apakah pikselnya tersambung.',
      jawab: `**Pakai region growing kalau:**

- Hanya **satu** benda yang dicari, dan letaknya bisa ditunjuk. Misalnya dokter mengeklik satu tumor
- Benda lain punya terang yang sama, tetapi tidak tersambung
- Terangnya berubah perlahan di dalam benda, sehingga satu ambang untuk seluruh gambar tidak cocok`,
      bahasa: 'python',
      kode: `import random
r = random.Random(1); T, L = 11, 36
def nilai(y, x): return 100 + 2 * x if (y - 5) ** 2 + (x - 9) ** 2 <= 16 else 130 if (y - 5) ** 2 + (x - 26) ** 2 <= 16 else 30
g = [[nilai(y, x) + r.gauss(0, 3) for x in range(L)] for y in range(T)]
def tumbuh(benih, toleransi):
    s, antre = {benih}, [benih]
    while antre:
        y, x = antre.pop()
        for p in ((y, x + 1), (y, x - 1), (y + 1, x), (y - 1, x)):
            if p not in s and 0 <= p[0] < T and 0 <= p[1] < L and abs(g[p[0]][p[1]] - g[y][x]) < toleransi: s.add(p); antre.append(p)
    return s
s = tumbuh((5, 9), 20)
print("ambang 80 (seperti Otsu)               tumbuh dari titik (5, 9)")
for y in range(1, 10): print("".join(".#"[v > 80] for v in g[y]), " ", "".join(".#"[(y, x) in s] for x in range(L)))
print("toleransi 90:", len(tumbuh((5, 9), 90)), "piksel dari", T * L, "- bocor ke mana-mana" if len(tumbuh((5, 9), 90)) > 200 else "")`,
      keluaran: `ambang 80 (seperti Otsu)               tumbuh dari titik (5, 9)
.........#................#.........   .........#..........................
.......#####............#####.......   .......#####........................
......#######..........#######......   ......#######.......................
......#######..........#######......   ......#######.......................
.....#########........#########.....   .....#########......................
......#######..........#######......   ......#######.......................
......#######..........#######......   ......#######.......................
.......#####............#####.......   .......#####........................
.........#................#.........   .........#..........................
toleransi 90: 347 piksel dari 396 - bocor ke mana-mana`,
      catatan: `**Tetap pakai Otsu kalau** semua benda ingin ditemukan sekaligus dan tidak ada yang menunjuk titik awalnya.

**Bahaya region growing: bocor.** Satu celah kecil di tepinya sudah cukup untuk mengalir ke seluruh gambar. Batasi luasnya, dan periksa hasilnya kalau terlalu besar.`
    }
  ]
});
