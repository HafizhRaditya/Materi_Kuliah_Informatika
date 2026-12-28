/* ============================================================
   algoritma-genetika.js — materi Algoritma Genetika
   (IF21B10, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - Goldberg, Genetic Algorithms in Search, Optimization,
       and Machine Learning
     - Eiben & Smith, Introduction to Evolutionary Computing
     - Mitchell, An Introduction to Genetic Algorithms
     - Deb dkk. (2002), NSGA-II
     - Wolpert & Macready (1997), No Free Lunch Theorems

   Dasar kromosom, fitness, dan alur GA sudah dibahas di
   Kecerdasan Buatan (kb-algoritma-genetika), jadi di sini
   tidak diulang.

   Semua contoh ditulis dengan Python murni tanpa pustaka, dan
   isi `output` disalin dari hasil eksekusinya. Percobaan di
   "Dari Proyekku" dijalankan ulang untuk catatan ini memakai
   kode dan data praktikum; percobaan itu bukan bagian dari
   tugas aslinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Semut, Burung & Pendinginan: ACO, PSO, SA, DE
   - Teorema Skema & Pemrograman Genetik
   ============================================================ */

TOPICS.push({
  id: 'ga-seleksi',
  judul: 'Seleksi, Tekanan Seleksi & Elitisme',
  kategori: 'ga',
  tag: ['seleksi', 'roulette wheel', 'tournament', 'elitisme', 'tekanan seleksi', 'takeover', 'ranking'],
  ringkas: 'Cara memilih induk menentukan seberapa cepat populasi menjadi seragam; topik ini membandingkan roulette, peringkat, dan turnamen, serta peran elitisme.',

  fungsi: `**Mengatur keseimbangan antara memakai solusi bagus dan terus mencari yang baru.**

Terpakai di:

- **Algoritma genetika apa pun** — langkah seleksi selalu ada
- **Mendiagnosis GA yang macet** — populasinya seragam terlalu cepat?
- **Menyetel ukuran turnamen** — satu angka yang mengatur tekanan
- **Menjaga hasil terbaik** — supaya tidak hilang di generasi berikutnya`,

  feynman: {
    inti: `Bayangkan lomba memasak yang pemenangnya boleh mengajar murid baru.

Kalau **hanya juara satu** yang mengajar, minggu depan semua murid memasak hal yang sama persis. Cepat pandai, tetapi tidak akan ada resep baru. Kalau **semua peserta** boleh mengajar tanpa melihat nilai, resepnya beragam, tetapi tidak pernah membaik.

Seleksi mencari titik tengahnya: yang bagus lebih sering mengajar, yang lain masih kebagian. Lalu ada satu aturan kecil yang murah: **simpan resep juara di lemari**. Kalau murid baru gagal semua, resep terbaiknya tidak ikut hilang. Itu namanya elitisme.`,
    istilah: [
      { awam: 'seberapa besar keuntungan yang unggul', teknis: 'tekanan seleksi' },
      { awam: 'satu solusi memenuhi seluruh populasi', teknis: 'takeover' },
      { awam: 'macet karena semua sudah mirip', teknis: 'konvergensi prematur' },
      { awam: 'yang terbaik disalin langsung', teknis: 'elitisme' },
      { awam: 'ambil beberapa acak, pilih yang terbaik', teknis: 'tournament selection' }
    ],
    uji: [
      'Kenapa roulette nyaris tidak memilih saat fitness-nya 1001 sampai 1005?',
      'Apa akibatnya kalau turnamen dibuat terlalu besar?',
      'Kenapa satu individu elit sudah cukup menolong?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih cara seleksi dan jumlah elit, lalu memeriksa apakah populasimu terlalu cepat seragam.',
    alat: ['Fungsi fitness', 'Python', 'Catatan keragaman populasi per generasi'],
    langkah: [
      { judul: 'Mulai dari turnamen kecil',
        isi: `Pakai turnamen dengan k = 2 atau 3. Ia tidak peduli skala fitness dan bekerja juga untuk nilai negatif.` },
      { judul: 'Tambahkan satu atau dua elit',
        isi: `Salin individu terbaik tanpa diubah. Pastikan salinannya tidak ikut dimutasi.` },
      { judul: 'Catat keragaman',
        isi: `Hitung banyak kromosom berbeda di setiap generasi, bukan hanya fitness terbaiknya.` },
      { judul: 'Baca gejalanya',
        isi: `Keragaman habis di awal berarti tekanannya terlalu besar atau mutasinya terlalu kecil. Fitness tidak naik padahal beragam berarti tekanannya terlalu kecil.` },
      { judul: 'Ubah satu hal saja',
        isi: `Ganti k, jumlah elit, atau laju mutasi satu per satu, masing-masing dengan puluhan ulangan.` }
    ],
    cek: [
      'Fitness terbaik tidak pernah turun antargenerasi',
      'Keragaman populasi dicatat',
      'Cara seleksi tidak rusak kalau semua fitness ditambah 1000',
      'Fitness nol atau negatif tidak membuat program gagal'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa skala fitness mengacaukan roulette',

  konsep: `
**Tiga cara memilih induk**

- **Roulette wheel** — peluang sebanding dengan fitness. Sederhana, tetapi bergantung pada skala dan tidak bisa menerima fitness negatif
- **Peringkat** — peluang bergantung pada urutan, bukan nilainya
- **Turnamen** — ambil k individu acak, pilih yang terbaik; k mengatur tekanannya

**Dua penyakit roulette**

- **Individu super** — satu fitness yang jauh lebih besar dipilih terus dan memenuhi populasi
- **Tekanan menguap** — menjelang akhir semua fitness berdekatan, sehingga pilihannya hampir acak

Peringkat dan turnamen kebal terhadap keduanya, karena hanya urutannya yang dipakai.

**Waktu takeover**

Kalau hanya ada seleksi, tanpa crossover dan mutasi, berapa generasi sampai satu individu memenuhi populasi? Makin singkat, makin besar tekanan seleksinya. Pada turnamen, waktunya kira-kira sebanding dengan log(ukuran populasi) dan mengecil saat k membesar.

**Elitisme**

Crossover dan mutasi bisa merusak solusi terbaik. Elitisme menyalin beberapa yang terbaik tanpa perubahan, sehingga nilai terbaik **tidak pernah turun**. Elit yang terlalu banyak menyisakan sedikit tempat untuk anak baru, jadi ada harganya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Turnamen: hanya urutan yang penting, jadi skala tak berpengaruh
def turnamen(k):
    return lambda f, r: max(r.choices(range(len(f)), k=k),
                            key=lambda i: f[i])

baru = [x[:] for x in p[:elit]]    # elit disalin tanpa mutasi`,
      penjelasan: `
**Bagian 1**: satu individu berfitness 90 mengambil 90% jatah roulette. Dengan peringkat, ia tetap paling sering dipilih tetapi hanya 33%.

**Bagian 2**: fitness 1001 sampai 1005 punya urutan yang sama jelasnya, namun roulette membagi rata sekitar 0,2 untuk semua. Peringkat dan turnamen memberi angka yang persis sama dengan bagian 1, karena urutannya tidak berubah.

**Bagian 3**: turnamen k = 5 menguasai 100 tempat dalam 4,3 generasi, k = 2 dalam 9,7, dan roulette 101,7. Roulette lambat di sini karena fitness 99 dan 100 hampir tidak dibedakan.

**Bagian 4**: tanpa elit, nilai terbaik **menurun** rata-rata 12,6 kali selama 60 generasi dan berakhir di 57,1. Satu elit menghapus penurunan itu dan mencapai 59,6. Menambahnya dari 2 menjadi 20 tidak memberi keuntungan lagi pada soal ini.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Seleksi: seberapa cepat yang unggul menguasai
# populasi (takeover), dan peran elitisme.
# ============================================
import random


def roulette(f, r):
    return r.choices(range(len(f)), f)[0]


def peringkat(f, r):
    u = sorted(range(len(f)), key=lambda i: f[i])
    return r.choices(u, range(1, len(f) + 1))[0]


def turnamen(k):
    return lambda f, r: max(r.choices(range(len(f)), k=k),
                            key=lambda i: f[i])


CARA = {"roulette": roulette, "peringkat": peringkat,
        "turnamen k=2": turnamen(2), "turnamen k=5": turnamen(5)}

print("1) Peluang terpilih untuk fitness 1, 2, 3, 4, 90")
f = [1, 2, 3, 4, 90]
for n, c in CARA.items():
    r = random.Random(1)
    h = [0] * 5
    for _ in range(50000):
        h[c(f, r)] += 1
    print(f"  {n:<13}", [round(x / 50000, 2) for x in h])

print("\n2) Fitness 1001..1005: selisihnya nyaris hilang")
f = [1001, 1002, 1003, 1004, 1005]
for n, c in list(CARA.items())[:3]:
    r = random.Random(1)
    h = [0] * 5
    for _ in range(50000):
        h[c(f, r)] += 1
    print(f"  {n:<13}", [round(x / 50000, 2) for x in h])

print("\n3) Generasi sampai satu individu menguasai 100 tempat"
      " (hanya seleksi)")
for n, c in CARA.items():
    t = []
    for s in range(30):
        r = random.Random(s)
        p = list(range(1, 101))
        g = 0
        while len(set(p)) > 1:
            p = [p[c(p, r)] for _ in p]
            g += 1
        t.append(g)
    print(f"  {n:<13}: rata-rata {sum(t) / 30:5.1f} generasi")


def ga(elit, seed, n=40, gen=60, pm=0.02):
    """OneMax: banyak angka 1 dari 60 gen."""
    r = random.Random(seed)
    p = [[r.randint(0, 1) for _ in range(60)] for _ in range(n)]
    catat, turun = [], 0
    for _ in range(gen):
        p.sort(key=sum, reverse=True)
        if catat and sum(p[0]) < catat[-1]:
            turun += 1
        catat.append(sum(p[0]))
        f = [sum(x) for x in p]
        baru = [x[:] for x in p[:elit]]
        while len(baru) < n:
            a, b = p[turnamen(2)(f, r)], p[turnamen(2)(f, r)]
            t = r.randrange(1, 60)
            baru.append([1 - g if r.random() < pm else g
                         for g in a[:t] + b[t:]])
        p = baru
    return max(map(sum, p)), turun


print("\n4) Elitisme pada OneMax 60 gen (rata-rata 30 kali)")
for e in (0, 1, 2, 20):
    h = [ga(e, s) for s in range(30)]
    print(f"  elit {e:2}: akhir {sum(x[0] for x in h) / 30:.1f}/60,"
          f" yang terbaik menurun {sum(x[1] for x in h) / 30:.1f} kali")`
  },

  output: `1) Peluang terpilih untuk fitness 1, 2, 3, 4, 90
  roulette      [0.01, 0.02, 0.03, 0.04, 0.9]
  peringkat     [0.07, 0.13, 0.2, 0.27, 0.33]
  turnamen k=2  [0.04, 0.12, 0.2, 0.28, 0.36]
  turnamen k=5  [0.0, 0.01, 0.07, 0.25, 0.68]

2) Fitness 1001..1005: selisihnya nyaris hilang
  roulette      [0.2, 0.2, 0.2, 0.19, 0.2]
  peringkat     [0.07, 0.13, 0.2, 0.27, 0.33]
  turnamen k=2  [0.04, 0.12, 0.2, 0.28, 0.36]

3) Generasi sampai satu individu menguasai 100 tempat (hanya seleksi)
  roulette     : rata-rata 101.7 generasi
  peringkat    : rata-rata   9.2 generasi
  turnamen k=2 : rata-rata   9.7 generasi
  turnamen k=5 : rata-rata   4.3 generasi

4) Elitisme pada OneMax 60 gen (rata-rata 30 kali)
  elit  0: akhir 57.1/60, yang terbaik menurun 12.6 kali
  elit  1: akhir 59.6/60, yang terbaik menurun 0.0 kali
  elit  2: akhir 59.9/60, yang terbaik menurun 0.0 kali
  elit 20: akhir 59.9/60, yang terbaik menurun 0.0 kali`,

  proyek: [
    {
      nama: 'Knapsack 9 barang: populasinya kehabisan ragam (praktikum Kecerdasan Buatan)',
      isi: `Praktikum pertemuan 9 memakai 9 barang dengan kapasitas 50, populasi 20, 50 generasi, seleksi roulette, crossover satu titik (peluang 0,5), dan mutasi tukar (peluang 0,1). Tidak ada elitisme.

Untuk catatan ini kujalankan ulang 1.000 kali dengan fungsi-fungsi praktikumnya. Jawaban terbaiknya bernilai 334:

| Susunan | Menemukan 334 | Kromosom berbeda di akhir |
|---|---|---|
| seperti praktikum | 38,3% | 4,3 dari 20 |
| turnamen k = 3, sisanya sama | 36,2% | 2,1 dari 20 |
| roulette, mutasi bit semua anak, 1 elit | 93,3% | 15,8 dari 20 |

Mengganti roulette dengan turnamen saja **tidak menolong**: tekanannya naik, ragamnya makin habis. Yang menolong adalah memberi mutasi yang cukup, lalu melindungi yang terbaik dengan elit.

Jadi masalah susunan awalnya bukan pada cara memilih, melainkan pada **bahan baru yang terlalu sedikit** untuk dipilih.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai roulette pada fitness yang bisa negatif.',
      kenapa: 'Peluang negatif tidak punya arti, dan programnya bisa memilih yang salah tanpa peringatan.',
      benar: 'Pakai turnamen atau peringkat.'
    },
    {
      salah: 'Mengira tekanan seleksi yang besar selalu lebih cepat.',
      kenapa: 'Populasi seragam sebelum wilayah yang baik ditemukan.',
      benar: 'Naikkan tekanan hanya kalau ragamnya masih banyak.'
    },
    {
      salah: 'Memutasi individu elit.',
      kenapa: 'Salinan terbaiknya bisa rusak, sehingga elitismenya tidak ada gunanya.',
      benar: 'Salin elit langsung ke generasi baru.'
    },
    {
      salah: 'Hanya melihat grafik fitness terbaik.',
      kenapa: 'Grafik datar bisa berarti sudah optimum atau sudah macet.',
      benar: 'Gambar juga keragaman populasinya.'
    }
  ],

  analogi: `Bayangkan **perpustakaan** yang menambah koleksi berdasarkan buku yang sering dipinjam.

Kalau hanya buku terlaris yang dibeli lagi, setahun kemudian raknya berisi satu judul. Kalau dibeli asal, raknya penuh buku yang tidak dibaca. Petugas yang baik membeli lebih banyak judul laris, tetap menyisihkan anggaran untuk judul lain, dan **tidak pernah membuang** satu eksemplar terakhir buku terbaiknya.`,

  latihan: [
    'Ubah k menjadi 10 pada bagian 3. Berapa generasi sampai takeover?',
    'Hitung peluang individu terbaik terpilih pada turnamen k = 2 dengan 5 individu, lalu bandingkan dengan keluaran program.',
    'Ubah pm menjadi 0 pada bagian 4 dan jelaskan hasilnya.',
    'Fitness-mu adalah rugi yang harus diminimalkan. Tulis dua cara memakainya dalam seleksi.'
  ],
  kunci: [
    {
      petunjuk: 'Turnamen dengan k lebih besar lebih sering memuat individu terbaik. Waktu takeover-nya kira-kira log(100) dibagi log(k).',
      bahasa: 'python',
      kode: `import math, random
def takeover(k, n=100):
    t = []
    for s in range(30):
        r = random.Random(s); p = list(range(1, n + 1)); g = 0
        while len(set(p)) > 1: p = [max(r.choices(p, k=k)) for _ in p]; g += 1
        t.append(g)
    return sum(t) / 30
for k in (2, 5, 10, 50): print(f"k = {k:>2}: {takeover(k):4.1f} generasi | log(100)/log(k) = {math.log(100) / math.log(k):.1f}")`,
      keluaran: `k =  2:  9.7 generasi | log(100)/log(k) = 6.6
k =  5:  4.3 generasi | log(100)/log(k) = 2.9
k = 10:  3.1 generasi | log(100)/log(k) = 2.0
k = 50:  2.0 generasi | log(100)/log(k) = 1.2`,
      catatan: `**Dengan k = 10, sekitar tiga generasi.** Setelah itu seluruh populasi berisi salinan satu individu.

**Terlalu cepat untuk kebanyakan soal.** Tiga generasi tidak cukup untuk menggabungkan potongan bagus dari induk yang berbeda. Yang menang hanyalah yang kebetulan paling baik di awal.

**Karena itu k = 2 atau 3 paling sering dipakai.** Naikkan kalau kemajuannya terlalu lambat, bukan sejak awal.`
    },
    {
      petunjuk: 'Lebih mudah menghitung kebalikannya: peluang individu terbaik **tidak** terambil dalam dua undian.',
      jawab: `Setiap undian: peluang bukan yang terbaik = 4/5. Dua undian (boleh terambil dua kali): (4/5)² = 0,64.

Peluang terbaik terpilih = 1 − 0,64 = **0,36**

**Cocok dengan keluaran programnya:** 0,36 pada baris "turnamen k=2".`,
      bahasa: 'python',
      kode: 'for k in (2, 5): print(f"k = {k}:", [round((i / 5) ** k - ((i - 1) / 5) ** k, 2) for i in range(1, 6)])',
      keluaran: `k = 2: [0.04, 0.12, 0.2, 0.28, 0.36]
k = 5: [0.0, 0.01, 0.07, 0.25, 0.67]`,
      catatan: `**Rumus umumnya** untuk peringkat ke-i dari n (1 = terburuk): (i/n)ᵏ − ((i−1)/n)ᵏ. Fitness-nya sendiri tidak muncul di rumus itu. Itulah sebabnya turnamen tidak peduli apakah nilainya 90 atau 1.005.

**Kalau undiannya tanpa pengembalian,** peluangnya sedikit berbeda: 2/5 = 0,40.`
    },
    {
      petunjuk: 'Tanpa mutasi, dari mana datangnya angka 1 di sebuah posisi kalau seluruh populasi sudah berisi 0 di sana?',
      bahasa: 'python',
      kode: `import random
def ga(elit, seed, pm, n=40, gen=60):
    r = random.Random(seed); p = [[r.randint(0, 1) for _ in range(60)] for _ in range(n)]
    for _ in range(gen):
        p.sort(key=sum, reverse=True); baru = [x[:] for x in p[:elit]]
        while len(baru) < n:
            a, b = (max(r.choices(p, k=2), key=sum) for _ in "ab"); t = r.randrange(1, 60)
            baru.append([1 - g if r.random() < pm else g for g in a[:t] + b[t:]])
        p = baru
    return max(map(sum, p)), len({tuple(x) for x in p}), sum(not any(k) for k in zip(*p))
for pm in (.02, 0):
    for e in (0, 2): h = [ga(e, s, pm) for s in range(30)]; print(f"pm {pm:<4} elit {e}: akhir {sum(x[0] for x in h) / 30:.1f}/60, individu berbeda {sum(x[1] for x in h) / 30:4.1f}, posisi yang angka 1-nya punah {sum(x[2] for x in h) / 30:.1f}")`,
      keluaran: `pm 0.02 elit 0: akhir 57.1/60, individu berbeda 39.6, posisi yang angka 1-nya punah 0.0
pm 0.02 elit 2: akhir 59.9/60, individu berbeda 36.6, posisi yang angka 1-nya punah 0.0
pm 0    elit 0: akhir 51.8/60, individu berbeda  1.0, posisi yang angka 1-nya punah 8.2
pm 0    elit 2: akhir 50.6/60, individu berbeda  1.0, posisi yang angka 1-nya punah 9.4`,
      catatan: `**Hasilnya berhenti di bawah 60 dan tidak pernah naik lagi,** walaupun ditambah generasi.

**Sebabnya:** crossover hanya **menyusun ulang** yang sudah ada. Kalau angka 1 di posisi ke-17 hilang dari seluruh populasi, tidak ada crossover yang bisa membuatnya lagi. Kolom terakhir menghitung posisi seperti itu.

**Akhirnya semua individunya sama,** dan crossover dari dua induk yang sama menghasilkan induk itu sendiri.

**Mutasi adalah satu-satunya sumber hal baru.** Kecil saja cukup, tetapi tidak boleh nol.`
    },
    {
      petunjuk: 'Cara pertama: balik pembandingnya. Cara kedua: ubah ruginya menjadi angka yang besar untuk yang baik.',
      jawab: `**1. Turnamen atau peringkat dengan \`min\`.** Tidak ada yang perlu diubah pada nilainya.

**2. Ubah menjadi fitness positif** untuk roulette: \`1 / (1 + rugi)\`, atau \`rugi terbesar − rugi\`.`,
      bahasa: 'python',
      kode: `import random
rugi = [12.0, 3.5, 40.0, 7.2, 3.4]
r = random.Random(1); N = 50_000
turnamen = [min(r.choices(range(5), k=2), key=lambda i: rugi[i]) for _ in range(N)]
def roda(f): return r.choices(range(5), f, k=N)
for nama, h in (("turnamen, min", turnamen), ("roda, 1/(1+rugi)", roda([1 / (1 + x) for x in rugi])), ("roda, terbesar - rugi", roda([max(rugi) - x for x in rugi]))): print(f"{nama:<22}", [round(h.count(i) / N, 2) for i in range(5)])`,
      keluaran: `turnamen, min          [0.12, 0.28, 0.04, 0.2, 0.36]
roda, 1/(1+rugi)       [0.11, 0.33, 0.04, 0.18, 0.34]
roda, terbesar - rugi  [0.21, 0.27, 0.0, 0.25, 0.27]`,
      catatan: `**Pakai cara pertama kalau bisa.** Cara kedua punya kelemahan roulette: hasilnya bergantung pada bentuk rumusnya. Pada \`terbesar − rugi\`, yang terburuk tidak pernah terpilih, dan selisih 3,4 dengan 7,2 hampir tidak terasa.

**Yang salah tetapi sering terjadi:** memakai \`−rugi\` pada roulette. Peluang tidak bisa negatif.`
    }
  ]
});

TOPICS.push({
  id: 'ga-permutasi',
  judul: 'Kromosom Urutan: TSP & Order Crossover',
  kategori: 'ga',
  tag: ['TSP', 'permutasi', 'order crossover', 'rute', 'inversi', '2-opt', 'penjadwalan'],
  ringkas: 'Untuk soal yang jawabannya berupa urutan, crossover biasa merusak kromosom; topik ini membahas order crossover, mutasi pembalikan, dan pembanding 2-opt.',

  fungsi: `**Memakai GA untuk mencari urutan terbaik tanpa menghasilkan jawaban yang tidak sah.**

Terpakai di:

- **Rute pengantaran** — urutan alamat yang dikunjungi
- **Penjadwalan mesin** — urutan pekerjaan
- **Pengeboran papan sirkuit** — urutan lubang
- **Penyusunan jadwal ujian** — urutan sesi`,

  feynman: {
    inti: `Kamu punya dua daftar urutan belanja: A-B-C-D dan D-C-B-A. Ambil separuh depan yang pertama, lalu separuh belakang yang kedua: **A-B-B-A**. Toko C dan D hilang, sedangkan A dan B dikunjungi dua kali.

Jadi urutan tidak boleh dipotong lalu ditempel begitu saja. Cara yang benar: ambil sepotong dari daftar pertama, lalu isi sisanya dengan toko yang **belum ada**, mengikuti urutan daftar kedua.

Hasilnya selalu sah, dan masih membawa kebiasaan dari kedua induknya.`,
    istilah: [
      { awam: 'jawabannya berupa urutan', teknis: 'permutasi' },
      { awam: 'rute terpendek yang mengunjungi semua kota sekali', teknis: 'travelling salesman problem (TSP)' },
      { awam: 'salin satu ruas, sisanya menurut induk lain', teknis: 'order crossover (OX)' },
      { awam: 'membalik satu ruas rute', teknis: 'mutasi inversi' },
      { awam: 'perbaikan dengan membalik ruas selama masih menolong', teknis: '2-opt' }
    ],
    uji: [
      'Kenapa crossover satu titik hampir selalu merusak rute?',
      'Kenapa membalik ruas lebih cocok untuk rute daripada menukar dua kota?',
      'Apa gunanya membandingkan GA dengan 2-opt?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang GA untuk soal urutan yang semua anaknya sah, lalu menilai hasilnya terhadap cara sederhana.',
    alat: ['Daftar lokasi atau pekerjaan', 'Matriks jarak', 'Python'],
    langkah: [
      { judul: 'Tulis jawaban sebagai urutan',
        isi: `Satu kromosom berisi setiap kota tepat sekali. Rute berputar dianggap kembali ke kota pertama.` },
      { judul: 'Hitung matriks jarak sekali',
        isi: `Simpan jarak semua pasangan di awal, karena fungsi panjang rute dipanggil puluhan ribu kali.` },
      { judul: 'Pakai crossover yang sah',
        isi: `Order crossover atau PMX. Uji dengan seribu pasangan acak bahwa tidak ada kota yang hilang.` },
      { judul: 'Pilih mutasi yang cocok',
        isi: `Untuk rute berjarak dua arah sama, pembalikan ruas hanya mengganti dua sambungan.` },
      { judul: 'Bandingkan dengan 2-opt',
        isi: `Jalankan 2-opt dari beberapa titik awal acak. Kalau GA kalah, periksa setelannya sebelum dipakai.` }
    ],
    cek: [
      'Semua anak berisi setiap kota tepat sekali',
      'Panjang rute menghitung jalan pulang',
      'Ada pembanding tetangga terdekat dan 2-opt',
      'Hasil dilaporkan dari beberapa kali jalan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — order crossover menjaga setiap kota muncul tepat sekali',

  konsep: `
**Kenapa perlu operator khusus**

Kromosom biner bebas dipotong di mana saja. Pada permutasi ada syarat: setiap unsur muncul tepat sekali. Operator biasa melanggarnya hampir selalu.

**Crossover untuk urutan**

- **OX (order)** — salin satu ruas dari induk pertama; isi sisanya menurut urutan induk kedua
- **PMX (partially mapped)** — salin ruas, lalu pakai pemetaan untuk menghindari kembar; menjaga **posisi**
- **ERX (edge recombination)** — menjaga **sambungan** antarkota, cocok untuk TSP

Pilih menurut apa yang bermakna: pada rute yang penting adalah siapa bertetangga dengan siapa; pada jadwal mungkin posisinya.

**Mutasi untuk urutan**

- **Tukar** — dua kota bertukar tempat; mengganti sampai empat sambungan
- **Balik** — satu ruas dibalik; hanya mengganti dua sambungan kalau jaraknya sama untuk dua arah
- **Sisip** — satu unsur dipindah; cocok untuk penjadwalan

**Algoritma memetik**

GA digabung dengan perbaikan lokal: setiap anak dirapikan dengan 2-opt sebelum dinilai. GA menjelajah, 2-opt merapikan. Untuk TSP, gabungan seperti ini biasanya jauh lebih kuat daripada GA sendirian.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def ox(a, b, r):
    """Order crossover: salin satu ruas, sisanya ikut urutan b."""
    i, j = sorted(r.sample(range(len(a) + 1), 2))
    ruas = a[i:j]
    sisa = [k for k in b if k not in ruas]
    return sisa[:i] + ruas + sisa[i:]`,
      penjelasan: `
**Bagian 1**: crossover satu titik merusak 994 dari 1.000 anak; OX tidak merusak satu pun. Pada contoh, ruas DE berasal dari induk pertama dan sisanya mengikuti induk kedua yang terbalik.

**Bagian 2**: rute terpendek yang ditemukan semua cara adalah 337,6. OX dengan mutasi balik rata-rata 338,7, hampir selalu sampai di sana. Dengan mutasi tukar rata-ratanya 369,5, padahal crossover-nya sama: **pilihan mutasi lebih berpengaruh** di soal ini.

Mutasi balik saja, tanpa crossover, sudah mencapai 344,7, dan 2-opt dari rute acak 345,1. Jadi GA memang menang, tetapi tipis dan dengan evaluasi jauh lebih banyak.

**Bagian 3**: 6,08 × 10¹⁶ rute berbeda. Mencoba satu miliar rute per detik pun butuh hampir dua tahun.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kromosom urutan: TSP 20 kota dengan crossover
# yang menjaga urutan tetap sah.
# ============================================
import math
import random

acak = random.Random(6)
N = 20
kota = [(acak.random() * 100, acak.random() * 100) for _ in range(N)]
D = [[math.dist(a, b) for b in kota] for a in kota]


def panjang(r):
    return sum(D[r[i - 1]][r[i]] for i in range(N))


def satu_titik(a, b, r):
    t = r.randrange(1, len(a))
    return a[:t] + b[t:]


def ox(a, b, r):
    """Order crossover: salin satu ruas, sisanya ikut urutan b."""
    i, j = sorted(r.sample(range(len(a) + 1), 2))
    ruas = a[i:j]
    sisa = [k for k in b if k not in ruas]
    return sisa[:i] + ruas + sisa[i:]


print("1) Crossover biasa merusak rute")
r = random.Random(1)
rusak = sum(len(set(satu_titik(r.sample(range(N), N),
            r.sample(range(N), N), r))) < N for _ in range(1000))
print(f"  satu titik: {rusak} dari 1000 anak tidak sah")
rusak = sum(len(set(ox(r.sample(range(N), N),
            r.sample(range(N), N), r))) < N for _ in range(1000))
print(f"  OX        : {rusak} dari 1000 anak tidak sah")
print("  contoh OX :", ox(list("ABCDEFGH"), list("HGFEDCBA"),
                         random.Random(4)))


def tukar(x, r):
    i, j = r.sample(range(N), 2)
    x[i], x[j] = x[j], x[i]


def balik(x, r):
    i, j = sorted(r.sample(range(N + 1), 2))
    x[i:j] = x[i:j][::-1]


def ga(mutasi, seed, n=60, gen=200, pakai_ox=True):
    r = random.Random(seed)
    p = [r.sample(range(N), N) for _ in range(n)]
    for _ in range(gen):
        p.sort(key=panjang)
        baru = [p[0][:], p[1][:]]
        while len(baru) < n:
            a, b = (min(r.sample(p, 3), key=panjang) for _ in "ab")
            x = ox(a, b, r) if pakai_ox else a[:]
            if r.random() < 0.4:
                mutasi(x, r)
            baru.append(x)
        p = baru
    return min(p, key=panjang)


def dua_opt(x):
    x, maju = x[:], True
    while maju:
        maju = False
        for i in range(N - 1):
            for j in range(i + 2, N + 1):
                y = x[:i] + x[i:j][::-1] + x[j:]
                if panjang(y) < panjang(x) - 1e-9:
                    x, maju = y, True
    return x


print("\n2) Panjang rute, rata-rata (terbaik) dari 8 kali")
hasil = {}
for n, f in (("OX + tukar", lambda s: ga(tukar, s)),
             ("OX + balik", lambda s: ga(balik, s)),
             ("balik saja", lambda s: ga(balik, s, pakai_ox=False)),
             ("2-opt dari acak", lambda s: dua_opt(
                 random.Random(s).sample(range(N), N)))):
    h = [panjang(f(s)) for s in range(8)]
    hasil[n] = h
    print(f"  {n:<16}: {sum(h) / 8:6.1f}  ({min(h):.1f})")

tamak, sisa = [0], set(range(1, N))
while sisa:
    k = min(sisa, key=lambda c: D[tamak[-1]][c])
    tamak.append(k)
    sisa.remove(k)
print(f"  {'tetangga terdekat':<16}: {panjang(tamak):5.1f}")
print(f"  {'acak':<16}: {panjang(list(range(N))):6.1f}")
print(f"\n3) Banyak rute berbeda untuk 20 kota:"
      f" {math.factorial(19) // 2:.2e}")`
  },

  output: `1) Crossover biasa merusak rute
  satu titik: 994 dari 1000 anak tidak sah
  OX        : 0 dari 1000 anak tidak sah
  contoh OX : ['H', 'G', 'F', 'D', 'E', 'C', 'B', 'A']

2) Panjang rute, rata-rata (terbaik) dari 8 kali
  OX + tukar      :  369.5  (337.6)
  OX + balik      :  338.7  (337.6)
  balik saja      :  344.7  (337.6)
  2-opt dari acak :  345.1  (337.6)
  tetangga terdekat: 406.8
  acak            : 1020.5

3) Banyak rute berbeda untuk 20 kota: 6.08e+16`,

  proyek: [
    {
      nama: 'Operator praktikum kalau dipakai untuk urutan (praktikum Kecerdasan Buatan)',
      isi: `Modul GA praktikumku punya tiga crossover dan tiga mutasi, semuanya dipakai untuk knapsack yang kromosomnya 0 dan 1. Untuk catatan ini kucoba fungsi-fungsi itu pada **urutan** 9 unsur, 20.000 pasangan acak:

| Fungsi | Anak yang sah |
|---|---|
| one_point_crossover | 3,87% |
| two_point_crossover | 5,37% |
| uniform_crossover | 2,13% |
| swap_mutation dan inversion_mutation | semuanya |

Ketiga crossover itu tidak salah; mereka dibuat untuk kromosom biner. Sebaliknya, mutasi tukar dan inversi memang lebih cocok untuk urutan: pada knapsack keduanya hanya **memindahkan** angka 1, tidak pernah menambah atau menguranginya.

Kalau kodenya mau dipakai ulang untuk menyusun jadwal, mutasinya bisa dibawa, tetapi crossover-nya harus diganti OX.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai crossover biner untuk rute lalu membuang anak yang rusak.',
      kenapa: 'Lebih dari 99% anak terbuang, jadi GA-nya hampir tidak bekerja.',
      benar: 'Pakai OX, PMX, atau ERX.'
    },
    {
      salah: 'Lupa menghitung jalan pulang ke kota pertama.',
      kenapa: 'Rute yang dianggap pendek ternyata berujung jauh dari awal.',
      benar: 'Jumlahkan juga jarak kota terakhir ke pertama.'
    },
    {
      salah: 'Memakai pembalikan ruas untuk jalan satu arah.',
      kenapa: 'Semua sambungan di dalam ruas berubah arah, jadi panjangnya tidak hanya berubah di dua tempat.',
      benar: 'Untuk jarak tak simetris, pertimbangkan mutasi sisip.'
    },
    {
      salah: 'Menyimpulkan GA bagus karena lebih baik daripada rute acak.',
      kenapa: 'Hampir semua cara lebih baik daripada rute acak.',
      benar: 'Bandingkan dengan 2-opt atau tetangga terdekat.'
    }
  ],

  analogi: `Bayangkan menggabungkan **dua susunan tempat duduk** untuk kelas yang sama.

Kamu tidak bisa mengambil baris depan dari denah pertama dan baris belakang dari denah kedua, karena Rani bisa mendapat dua kursi sementara Dito berdiri. Yang bisa dilakukan: pertahankan satu baris dari denah pertama, lalu persilakan **siswa yang belum duduk** mengisi kursi sisanya menurut urutan denah kedua.`,

  latihan: [
    'Kerjakan OX dengan tangan untuk A-B-C-D-E-F dan C-F-A-E-B-D dengan ruas posisi 3 sampai 4.',
    'Terapkan 2-opt pada hasil akhir GA. Apakah rata-ratanya membaik?',
    'Ubah jumlah kota menjadi 40 dan bandingkan lagi OX + balik dengan 2-opt.',
    'Kota pertama harus selalu gudang. Bagian mana dari program yang perlu diubah?'
  ],
  kunci: [
    {
      petunjuk: 'Salin ruas dari induk pertama. Lalu isi tempat kosong dengan kota yang belum ada, menurut urutan induk kedua.',
      jawab: `Induk 1: A B **C D** E F. Induk 2: C F A E B D.

1. Ruas posisi 3–4 dari induk 1: \`_ _ C D _ _\`
2. Induk 2 tanpa C dan D: F, A, E, B
3. Isi dari kiri: **F A C D E B**`,
      bahasa: 'python',
      kode: `def ox(a, b, i, j): ruas = a[i:j]; sisa = [k for k in b if k not in ruas]; return sisa[:i] + ruas + sisa[i:]
def ox_buku(a, b, i, j):                                  # mengisi mulai sesudah ruas, lalu berputar ke depan
    n = len(a); sisa = [k for k in b[j:] + b[:j] if k not in a[i:j]]; h = [None] * n; h[i:j] = a[i:j]
    for t, k in zip([*range(j, n), *range(i)], sisa): h[t] = k
    return h
a, b = list("ABCDEF"), list("CFAEBD")
print("versi halaman ini :", "-".join(ox(a, b, 2, 4))); print("versi buku (Davis):", "-".join(ox_buku(a, b, 2, 4)))`,
      keluaran: `versi halaman ini : F-A-C-D-E-B
versi buku (Davis): A-E-C-D-B-F`,
      catatan: `**Ada dua versi OX, dan keduanya benar.** Banyak buku mengisi mulai **sesudah** ruasnya, lalu berputar ke depan. Hasilnya berbeda, tetapi sifatnya sama: setiap kota tepat sekali, dan urutannya mengikuti induk kedua. Kalau jawabanmu A-E-C-D-B-F, kamu memakai versi itu.

**Periksa dengan cepat:** hitung hurufnya. Harus enam, dan tidak ada yang kembar.`
    },
    {
      petunjuk: 'Bandingkan rata-rata sebelum dan sesudah. Kalau GA sudah menemukan yang terbaik, tidak ada lagi yang bisa diperbaiki.',
      bahasa: 'python',
      kode: `import math, random
A = random.Random(6); N = 20; kota = [(A.random() * 100, A.random() * 100) for _ in range(N)]; D = [[math.dist(a, b) for b in kota] for a in kota]
panjang = lambda r: sum(D[r[i - 1]][r[i]] for i in range(N))
def ox(a, b, r): i, j = sorted(r.sample(range(N + 1), 2)); s = [k for k in b if k not in a[i:j]]; return s[:i] + a[i:j] + s[i:]
def tukar(x, r): i, j = r.sample(range(N), 2); x[i], x[j] = x[j], x[i]
def balik(x, r): i, j = sorted(r.sample(range(N + 1), 2)); x[i:j] = x[i:j][::-1]
def ga(mutasi, seed, n=60, gen=200):
    r = random.Random(seed); p = [r.sample(range(N), N) for _ in range(n)]
    for _ in range(gen):
        p.sort(key=panjang); baru = [p[0][:], p[1][:]]
        while len(baru) < n:
            x = ox(*(min(r.sample(p, 3), key=panjang) for _ in "ab"), r)
            if r.random() < .4: mutasi(x, r)
            baru.append(x)
        p = baru
    return min(p, key=panjang)
def dua_opt(x):
    maju = True
    while maju:
        maju = False
        for i in range(N - 1):
            for j in range(i + 2, N + 1):
                y = x[:i] + x[i:j][::-1] + x[j:]
                if panjang(y) < panjang(x) - 1e-9: x, maju = y, True
    return x
for nama, m in (("OX + tukar", tukar), ("OX + balik", balik)):
    h = [ga(m, s) for s in range(8)]; a, b = [panjang(x) for x in h], [panjang(dua_opt(x)) for x in h]
    print(f"{nama}: rata-rata {sum(a) / 8:.1f} -> {sum(b) / 8:.1f} setelah 2-opt | {sum(q < p - 1e-6 for p, q in zip(a, b))} dari 8 membaik")`,
      keluaran: `OX + tukar: rata-rata 369.5 -> 355.4 setelah 2-opt | 3 dari 8 membaik
OX + balik: rata-rata 338.7 -> 338.7 setelah 2-opt | 0 dari 8 membaik`,
      catatan: `**Ya, terutama untuk mutasi tukar.** 2-opt melepas garis yang bersilangan, dan mutasi tukar meninggalkan banyak silangan.

**Untuk OX + balik, hampir tidak ada yang bisa diperbaiki.** Membalik satu ruas **adalah** langkah 2-opt. GA-nya sudah melakukan hal yang sama selama 200 generasi.

**Yang lebih baik lagi: pasang 2-opt di dalam GA,** pada setiap anak. Itulah algoritma memetik. Generasinya cukup belasan.`
    },
    {
      petunjuk: 'Ruang pencariannya membesar luar biasa, tetapi anggaran GA-nya sama. Siapa yang lebih terganggu?',
      bahasa: 'python',
      kode: `import math, random
def soal(N, seed=6): A = random.Random(seed); k = [(A.random() * 100, A.random() * 100) for _ in range(N)]; return [[math.dist(a, b) for b in k] for a in k]
def ga(D, seed, n=60, gen=200):
    N = len(D); r = random.Random(seed); P = lambda x: sum(D[x[i - 1]][x[i]] for i in range(N)); p = [(P(x), x) for x in (r.sample(range(N), N) for _ in range(n))]
    for _ in range(gen):
        p.sort(); baru = p[:2]
        while len(baru) < n:
            a, b = (min(r.sample(p, 3))[1] for _ in "ab"); i, j = sorted(r.sample(range(N + 1), 2)); s = [k for k in b if k not in a[i:j]]; x = s[:i] + a[i:j] + s[i:]
            if r.random() < .4: i, j = sorted(r.sample(range(N + 1), 2)); x[i:j] = x[i:j][::-1]
            baru.append((P(x), x))
        p = baru
    return min(p)[0], n * gen
def dua_opt(D, seed):
    N = len(D); x = random.Random(seed).sample(range(N), N); maju = True; hitung = 0
    while maju:
        maju = False
        for i in range(N - 1):
            for j in range(i + 2, N + 1):
                a, b, c, d = x[i - 1], x[i], x[j - 1], x[j % N]; hitung += 1
                if a != c and D[a][c] + D[b][d] < D[a][b] + D[c][d] - 1e-9: x[i:j] = x[i:j][::-1]; maju = True
    return sum(D[x[i - 1]][x[i]] for i in range(N)), hitung
def ulang(D, seed):                                       # 2-opt diulang sampai jatahnya sama dengan GA
    h, k = [], 0
    while k < 12_000: p, n = dua_opt(D, seed * 100 + len(h)); h.append(p); k += n
    return min(h), k
for N in (20, 40):
    D = soal(N)
    for nama, f in (("OX + balik", ga), ("2-opt sekali", dua_opt), ("2-opt diulang", ulang)): h = [f(D, s) for s in range(8)]; print(f"{N} kota, {nama:<16}: rata-rata {sum(x for x, _ in h) / 8:6.1f}, terbaik {min(h)[0]:6.1f}, rute dinilai sekitar {round(sum(k for _, k in h) / 8, -2):,.0f}")`,
      keluaran: `20 kota, OX + balik      : rata-rata  338.7, terbaik  337.6, rute dinilai sekitar 12,000
20 kota, 2-opt sekali    : rata-rata  345.1, terbaik  337.6, rute dinilai sekitar 600
20 kota, 2-opt diulang   : rata-rata  337.6, terbaik  337.6, rute dinilai sekitar 12,400
40 kota, OX + balik      : rata-rata  572.5, terbaik  538.8, rute dinilai sekitar 12,000
40 kota, 2-opt sekali    : rata-rata  575.1, terbaik  526.9, rute dinilai sekitar 3,200
40 kota, 2-opt diulang   : rata-rata  540.4, terbaik  523.8, rute dinilai sekitar 13,600`,
      catatan: `**Sekali jalan, 2-opt setara dengan GA pada 40 kota,** dengan penilaian yang jauh lebih sedikit. **Dengan jatah yang sama, 2-opt yang diulang dari titik acak lebih baik di kedua ukuran.**

**Kenapa GA tertinggal:** kemungkinannya naik dari 10¹⁶ menjadi sekitar 10⁴⁶, tetapi jatahnya tetap 12.000 rute.

**2-opt juga menghemat dengan cara lain:** ia hanya menghitung empat sisi yang berubah, bukan panjang seluruh rutenya.

**Kesimpulan yang jujur:** untuk TSP, GA polos bukan pilihan terbaik. Ia berguna saat soalnya punya aturan aneh yang tidak bisa ditangani 2-opt, atau saat digabung dengannya.`
    },
    {
      petunjuk: 'Kota yang tidak pernah berpindah tidak perlu ada di kromosom.',
      jawab: `**Keluarkan gudang dari kromosomnya.** Kromosom hanya berisi 19 kota lainnya. Gudangnya ditambahkan saat panjangnya dihitung.

| Bagian | Berubah? |
|---|---|
| Populasi awal | ya: acak kota 1–19 saja |
| \`panjang\` | ya: gudang ditambahkan di depan dan di belakang |
| OX, tukar, balik | **tidak** |
| Seleksi | tidak |`,
      bahasa: 'python',
      kode: `import math, random
A = random.Random(6); kota = [(A.random() * 100, A.random() * 100) for _ in range(8)]
def panjang(x): r = [0] + list(x) + [0]; return sum(math.dist(kota[a], kota[b]) for a, b in zip(r, r[1:]))
from itertools import permutations
x = min(permutations(range(1, 8)), key=panjang); print("rute:", [0, *x, 0], round(panjang(x), 1), "| kromosomnya hanya", list(x))`,
      keluaran: 'rute: [0, 6, 1, 2, 5, 4, 3, 7, 0] 223.3 | kromosomnya hanya [6, 1, 2, 5, 4, 3, 7]',
      catatan: `**Kalau rutenya kembali ke gudang,** sebenarnya tidak ada yang perlu diubah sama sekali. Rutenya melingkar, jadi hasilnya tinggal diputar sampai gudang berada di depan.

**Kalau tidak kembali,** perubahan ini wajib. Rute yang dimulai dari kota lain mempunyai panjang yang berbeda.

**Pelajarannya:** aturan yang selalu berlaku lebih baik dimasukkan ke dalam representasinya daripada dijaga dengan denda.`
    }
  ]
});

TOPICS.push({
  id: 'ga-kendala',
  judul: 'Menangani Kendala: Penalti & Perbaikan',
  kategori: 'ga',
  tag: ['kendala', 'penalti', 'repair', 'knapsack', 'solusi layak', 'fitness', 'optimasi terkendala'],
  ringkas: 'Banyak soal nyata punya batas yang tidak boleh dilanggar; topik ini membandingkan pembuangan, penalti, dan perbaikan solusi pada knapsack 30 barang.',

  fungsi: `**Membuat GA mencari jawaban yang bukan hanya bagus, tetapi juga boleh dipakai.**

Terpakai di:

- **Muatan dan anggaran** — tidak boleh melebihi kapasitas
- **Jadwal** — satu ruang tidak boleh dipakai dua kelas
- **Penugasan** — jam kerja maksimum per orang
- **Desain teknik** — batas berat, tegangan, atau suhu`,

  feynman: {
    inti: `Kamu mengemas koper dengan batas 20 kilo, dan isinya ternyata 23 kilo. Ada tiga sikap.

Yang pertama: **"gagal, ulangi dari nol."** Padahal isinya tinggal dikurangi satu sepatu. Yang kedua: **"boleh, tapi bayar denda per kilo."** Kalau dendanya murah, orang akan sengaja melanggar. Yang ketiga: **"keluarkan barang yang paling berat untuk gunanya, sampai muat."**

Sikap ketiga biasanya paling berhasil, asal kamu tahu barang mana yang pantas dikeluarkan.`,
    istilah: [
      { awam: 'jawaban yang melanggar batas', teknis: 'solusi tak layak (infeasible)' },
      { awam: 'nilai dikurangi sesuai besar pelanggaran', teknis: 'fungsi penalti' },
      { awam: 'diubah sampai memenuhi batas', teknis: 'repair (perbaikan)' },
      { awam: 'pelanggaran langsung bernilai nol', teknis: 'death penalty' },
      { awam: 'nilai yang dihitung GA untuk memilih', teknis: 'fungsi fitness' }
    ],
    uji: [
      'Kenapa memberi nilai nol pada semua pelanggar membuang informasi?',
      'Apa yang terjadi kalau dendanya terlalu kecil?',
      'Kenapa perbaikan memerlukan pengetahuan tentang soalnya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih cara menangani kendala dan membuktikan bahwa jawaban akhirnya benar-benar layak.',
    alat: ['Daftar kendala', 'Fungsi pemeriksa kelayakan', 'Python'],
    langkah: [
      { judul: 'Ukur seberapa sempit wilayahnya',
        isi: `Bangkitkan 100.000 solusi acak dan hitung berapa persen yang layak. Kalau di bawah 1%, membuang pelanggar hampir pasti buruk.` },
      { judul: 'Coba bentuk kromosom yang selalu layak',
        isi: `Kadang kendala bisa dihapus dengan mengganti representasi, misalnya memakai urutan.` },
      { judul: 'Tulis perbaikan kalau bisa',
        isi: `Buang barang dengan nilai per berat terkecil sampai muat.` },
      { judul: 'Kalau memakai penalti, hitung besarnya',
        isi: `Denda per unit harus lebih mahal daripada keuntungan terbesar dari melanggar satu unit.` },
      { judul: 'Periksa jawaban akhir terpisah',
        isi: `Jalankan pemeriksa kelayakan sekali lagi pada jawaban yang akan dipakai.` }
    ],
    cek: [
      'Persentase solusi acak yang layak diketahui',
      'Jawaban yang dilaporkan lolos pemeriksa kelayakan',
      'Denda dihitung dari data, bukan ditebak',
      'Ada pembanding cara rakus'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — empat perlakuan untuk koper yang kelebihan muatan',

  konsep: `
**Empat cara**

- **Buang (death penalty)** — pelanggar bernilai nol. Mudah, tetapi yang melanggar 1 kilo dan 100 kilo dianggap sama
- **Penalti** — kurangi fitness sebanding pelanggarannya, sehingga ada petunjuk ke arah yang benar
- **Perbaikan** — ubah pelanggar menjadi layak dengan aturan khusus soal itu
- **Representasi yang selalu layak** — rancang kromosom sehingga pelanggaran tidak mungkin

**Menentukan besar penalti**

Misalkan barang paling hemat bernilai v untuk berat b. Melanggar satu unit bisa memberi keuntungan sampai v/b. Kalau denda per unit lebih kecil dari itu, melanggar **menguntungkan**, dan GA akan menemukannya.

Denda yang terlalu besar tidak membuat hasilnya salah, tetapi makin menyerupai cara pertama.

**Perbaikan: disimpan atau tidak?**

- **Lamarckian** — kromosomnya diganti dengan hasil perbaikan
- **Baldwinian** — hanya nilainya yang memakai hasil perbaikan; kromosomnya tetap

Program di bawah memakai cara pertama.

**Aturan Deb**

Cara tanpa angka denda: layak selalu mengalahkan tak layak; dua yang layak dibandingkan nilainya; dua yang tak layak dibandingkan besar pelanggarannya. Cocok dipasangkan dengan seleksi turnamen.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def perbaiki(x):
    """Buang barang paling tidak hemat sampai muat."""
    x, b = x[:], berat(x)
    for i in hemat:            # urut dari nilai/berat terkecil
        if b <= KAP:
            break
        if x[i]:
            x[i] = 0
            b -= B[i][1]
    return x`,
      penjelasan: `
Hanya **0,68%** solusi acak yang muat. Karena itu populasi awal hampir seluruhnya pelanggar.

- **Nol**: 98,4% dari optimum, tepat di optimum 4 dari 30 kali
- **Penalti 2 per unit**: hanya 72,8%, dan populasi akhirnya 0% muat. Dendanya lebih murah daripada nilai barangnya, jadi GA belajar melanggar
- **Penalti 20 per unit**: 99,2%, lebih baik daripada nol secara rata-rata
- **Perbaikan**: 99,9%, tepat di optimum 26 dari 30 kali

Angka "populasi akhir muat" pada perbaikan hanya 57% karena dihitung sesudah crossover dan mutasi terakhir, sebelum diperbaiki lagi.

Baris terakhir penting: cara rakus satu kali jalan sudah mencapai 99,1%. GA tanpa perbaikan hampir tidak lebih baik daripada itu.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kendala: knapsack 30 barang dengan empat cara
# menangani solusi yang kelebihan muatan.
# ============================================
import random

acak = random.Random(8)
B = [(acak.randint(10, 100), acak.randint(5, 40)) for _ in range(30)]
KAP = sum(b for _, b in B) // 4
nilai = lambda x: sum(v for (v, _), g in zip(B, x) if g)
berat = lambda x: sum(b for (_, b), g in zip(B, x) if g)

# jawaban pasti dengan pemrograman dinamis
dp = [0] * (KAP + 1)
for v, b in B:
    for k in range(KAP, b - 1, -1):
        dp[k] = max(dp[k], dp[k - b] + v)
OPT = dp[KAP]
print(f"30 barang, kapasitas {KAP}, optimum {OPT}")
r = random.Random(0)
muat = sum(berat([r.randint(0, 1) for _ in B]) <= KAP
           for _ in range(100000))
print(f"solusi acak yang muat: {muat / 1000:.2f}%")

hemat = sorted(range(30), key=lambda i: B[i][0] / B[i][1])


def perbaiki(x):
    """Buang barang paling tidak hemat sampai muat."""
    x, b = x[:], berat(x)
    for i in hemat:
        if b <= KAP:
            break
        if x[i]:
            x[i] = 0
            b -= B[i][1]
    return x


def nol(x):
    return nilai(x) if berat(x) <= KAP else 0


def lunak(x):
    return nilai(x) - 2 * max(0, berat(x) - KAP)


def keras(x):
    return nilai(x) - 20 * max(0, berat(x) - KAP)


def ga(fit, seed, betul=False, n=50, gen=80):
    r = random.Random(seed)
    p = [[r.randint(0, 1) for _ in B] for _ in range(n)]
    terbaik = 0
    for _ in range(gen):
        if betul:
            p = [perbaiki(x) for x in p]
        for x in p:
            if berat(x) <= KAP:
                terbaik = max(terbaik, nilai(x))
        f = [fit(x) for x in p]
        i = max(range(n), key=lambda i: f[i])
        baru = [p[i][:]]
        while len(baru) < n:
            a, b = (p[max(r.sample(range(n), 2),
                          key=lambda i: f[i])] for _ in "ab")
            baru.append([(1 - g if r.random() < 1 / 30 else g)
                         for g in (r.choice(q) for q in zip(a, b))])
        p = baru
    akhir = sum(berat(x) <= KAP for x in p) / n
    return terbaik, akhir


print("\ncara           rata-rata  optimum  populasi akhir muat")
for nama, f, bt in (("nol", nol, False),
                    ("penalti 2/unit", lunak, False),
                    ("penalti 20/unit", keras, False),
                    ("perbaikan", nilai, True)):
    h = [ga(f, s, bt) for s in range(30)]
    print(f"{nama:<16}{sum(x[0] for x in h) / 30 / OPT:7.1%}"
          f"{sum(x[0] == OPT for x in h):6}/30"
          f"{sum(x[1] for x in h) / 30:13.0%}")

x = [0] * 30
for i in reversed(hemat):
    if berat(x) + B[i][1] <= KAP:
        x[i] = 1
print(f"\npembanding: ambil yang paling hemat dulu ->"
      f" {nilai(x) / OPT:.1%} dari optimum")`
  },

  output: `30 barang, kapasitas 162, optimum 846
solusi acak yang muat: 0.68%

cara           rata-rata  optimum  populasi akhir muat
nol               98.4%     4/30          60%
penalti 2/unit    72.8%     0/30           0%
penalti 20/unit   99.2%     3/30          55%
perbaikan         99.9%    26/30          57%

pembanding: ambil yang paling hemat dulu -> 99.1% dari optimum`,

  proyek: [
    {
      nama: 'Fitness nol untuk koper yang kelebihan (praktikum Kecerdasan Buatan)',
      isi: `Fungsi fitness praktikumku mengembalikan 0 begitu total berat melewati kapasitas. Pada soal 9 barang dengan kapasitas 50, dari 512 kombinasi hanya **143 yang muat**. Jadi sekitar 72% kombinasi bernilai sama: nol.

Untuk catatan ini kutambahkan perbaikan yang sama seperti di atas, tanpa mengubah hal lain. Mutasinya di sini inversi, 1.000 kali jalan:

| Fitness | Menemukan 334 | Rata-rata hasil |
|---|---|---|
| nol untuk pelanggar | 20,6% | 317,1 |
| diperbaiki dulu | 63,6% | 331,3 |

Memberi nilai nol tidak salah, dan jawabannya tetap selalu layak. Tetapi kombinasi berbobot 51 dan 132 menjadi tidak bisa dibedakan, padahal yang pertama hampir benar.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menebak besar denda.',
      kenapa: 'Kalau lebih murah daripada keuntungannya, GA sengaja melanggar.',
      benar: 'Hitung dari nilai per unit terbesar, lalu uji.'
    },
    {
      salah: 'Melaporkan individu dengan fitness tertinggi tanpa memeriksanya.',
      kenapa: 'Dengan penalti, individu itu bisa saja tidak layak.',
      benar: 'Simpan terpisah solusi layak terbaik.'
    },
    {
      salah: 'Memakai fitness nol saat hampir tidak ada solusi layak.',
      kenapa: 'Semua individu bernilai sama, sehingga seleksinya acak.',
      benar: 'Pakai penalti atau perbaikan.'
    },
    {
      salah: 'Memperbaiki dengan membuang barang secara acak.',
      kenapa: 'Barang berharga ikut terbuang.',
      benar: 'Buang mulai dari yang paling tidak hemat.'
    }
  ],

  analogi: `Bayangkan guru menilai **esai yang dibatasi 500 kata**.

Memberi nol untuk 501 kata sama kerasnya dengan memberi nol untuk 5.000 kata, dan murid tidak tahu ia sudah dekat. Memotong satu poin per seratus kata terlalu murah, jadi murid akan menulis sesukanya. Guru yang membantu akan menunjukkan **kalimat mana yang paling tidak penting** untuk dihapus, sampai panjangnya pas.`,

  latihan: [
    'Hitung nilai per berat terbesar dari 30 barang itu. Berapa denda minimum yang membuat melanggar tidak pernah untung?',
    'Terapkan aturan Deb pada turnamen, lalu bandingkan dengan penalti 20.',
    'Tambahkan kendala kedua: paling banyak 8 barang. Bagaimana perbaikannya?',
    'Buat kapasitasnya separuh dari total berat. Cara mana yang paling diuntungkan, dan kenapa?'
  ],
  kunci: [
    {
      petunjuk: 'Denda per unit berat harus melebihi keuntungan terbesar dari membawa satu unit berat tambahan.',
      bahasa: 'python',
      kode: `import random
A = random.Random(8); B = [(A.randint(10, 100), A.randint(5, 40)) for _ in range(30)]; KAP = sum(b for _, b in B) // 4
u = sorted(((round(v / b, 2), v, b) for v, b in B), reverse=True); print("tiga teratas (nilai per berat, nilai, berat):", u[:3])
OPT = [0] * (sum(b for _, b in B) + 1)                   # nilai terbaik untuk setiap berat total
for v, b in B:
    for k in range(len(OPT) - 1, b - 1, -1): OPT[k] = max(OPT[k], OPT[k - b] + v)
for d in (2, 4, 6, 10, 16): t = max(range(len(OPT)), key=lambda k: (OPT[k] - d * max(0, k - KAP), -k)); print(f"denda {d:>2}: jawaban dengan skor tertinggi beratnya {t} dari {KAP}, {'melanggar ' + str(t - KAP) if t > KAP else 'muat'}")`,
      keluaran: `tiga teratas (nilai per berat, nilai, berat): [(15.33, 92, 6), (11.29, 79, 7), (9.8, 98, 10)]
denda  2: jawaban dengan skor tertinggi beratnya 317 dari 162, melanggar 155
denda  4: jawaban dengan skor tertinggi beratnya 162 dari 162, muat
denda  6: jawaban dengan skor tertinggi beratnya 162 dari 162, muat
denda 10: jawaban dengan skor tertinggi beratnya 162 dari 162, muat
denda 16: jawaban dengan skor tertinggi beratnya 162 dari 162, muat`,
      catatan: `**Denda yang pasti aman: lebih besar daripada nilai per berat tertinggi,** yaitu angka pertama di keluaran.

**Sebenarnya denda yang lebih kecil pun sudah cukup di sini.** Barang-barang terbaik sudah pasti dibawa. Yang menggoda untuk melanggar adalah barang **berikutnya**, yang nilai per beratnya lebih rendah. Tetapi batas itu baru diketahui setelah soalnya diselesaikan, jadi pakai yang pasti aman.

**Jangan langsung memakai sejuta.** Dengan denda sebesar itu, yang melanggar 1 kilo dan 100 kilo sama-sama terlihat sangat buruk, dan petunjuk arahnya hilang.`
    },
    {
      petunjuk: 'Tiga aturan: yang layak menang atas yang tidak, sesama layak dibandingkan nilainya, sesama tak layak dibandingkan pelanggarannya.',
      bahasa: 'python',
      kode: `import random
A = random.Random(8); B = [(A.randint(10, 100), A.randint(5, 40)) for _ in range(30)]; KAP = sum(b for _, b in B) // 4
nilai = lambda x: sum(v for (v, _), g in zip(B, x) if g); berat = lambda x: sum(b for (_, b), g in zip(B, x) if g)
dp = [0] * (KAP + 1)
for v, b in B:
    for k in range(KAP, b - 1, -1): dp[k] = max(dp[k], dp[k - b] + v)
OPT = dp[KAP]
deb = lambda x: (1, nilai(x)) if berat(x) <= KAP else (0, KAP - berat(x))     # dibandingkan sebagai pasangan
denda = lambda d: lambda x: nilai(x) - d * max(0, berat(x) - KAP)
def ga(fit, seed, n=50, gen=80):
    r = random.Random(seed); p = [[r.randint(0, 1) for _ in B] for _ in range(n)]; terbaik = 0; pertama = None
    for g in range(gen):
        muat = [nilai(x) for x in p if berat(x) <= KAP]
        if muat: terbaik = max(terbaik, *muat); pertama = g if pertama is None else pertama
        f = [fit(x) for x in p]; baru = [p[max(range(n), key=lambda i: f[i])][:]]
        while len(baru) < n:
            a, b = (p[max(r.sample(range(n), 2), key=lambda i: f[i])] for _ in "ab"); baru.append([1 - q if r.random() < 1 / 30 else q for q in map(r.choice, zip(a, b))])
        p = baru
    return terbaik, pertama
for nama, f in (("aturan Deb", deb), ("penalti 20", denda(20)), ("penalti 8", denda(8))):
    h = [ga(f, s) for s in range(16)]; print(f"{nama:<11}: rata-rata {sum(x for x, _ in h) / 16 / OPT:.1%} dari optimum, tepat optimum {sum(x == OPT for x, _ in h)}/16, solusi muat pertama di generasi {sum(g for _, g in h) / 16:.1f}")`,
      keluaran: `aturan Deb : rata-rata 99.1% dari optimum, tepat optimum 5/16, solusi muat pertama di generasi 1.1
penalti 20 : rata-rata 99.3% dari optimum, tepat optimum 2/16, solusi muat pertama di generasi 1.1
penalti 8  : rata-rata 99.4% dari optimum, tepat optimum 6/16, solusi muat pertama di generasi 1.2`,
      catatan: `**Hasilnya setara,** dan aturan Deb **tidak butuh angka denda sama sekali**. Itulah keuntungannya: satu hal lebih sedikit untuk disetel.

**Kelemahannya:** yang tidak layak selalu kalah, betapa pun dekatnya. Padahal jawaban terbaik biasanya berada tepat di tepi batasnya, dan solusi yang melanggar 1 kilo adalah tetangganya. Penalti yang sedang membiarkan pencarian berjalan di kedua sisi tepi itu.

**Di Python, aturannya cukup satu baris:** pasangan dibandingkan dari unsur pertamanya.`
    },
    {
      petunjuk: 'Setelah beratnya muat, hitung barangnya. Kalau lebih dari 8, mana yang dibuang?',
      bahasa: 'python',
      kode: `import random
A = random.Random(8); B = [(A.randint(10, 100), A.randint(5, 40)) for _ in range(30)]; KAP = sum(b for _, b in B) // 4; MAKS = 8
nilai = lambda s: sum(B[i][0] for i in s); berat = lambda s: sum(B[i][1] for i in s)
def perbaiki(s):
    s = set(s)
    while berat(s) > KAP: s.remove(min(s, key=lambda i: B[i][0] / B[i][1]))      # yang paling tidak hemat berat
    while len(s) > MAKS: s.remove(min(s, key=lambda i: B[i][0]))                 # tempat terbatas: yang nilainya terkecil
    for i in sorted(set(range(30)) - s, key=lambda i: -B[i][0]):                 # isi lagi sisa ruangnya
        if len(s) < MAKS and berat(s) + B[i][1] <= KAP: s.add(i)
    return s
dp = [[0] * (KAP + 1) for _ in range(MAKS + 1)]
for v, b in B:
    for c in range(MAKS, 0, -1):
        for k in range(KAP, b - 1, -1): dp[c][k] = max(dp[c][k], dp[c - 1][k - b] + v)
r = random.Random(1); h = [perbaiki(i for i in range(30) if r.random() < .5) for _ in range(300)]
print("semua muat:", all(berat(s) <= KAP and len(s) <= MAKS for s in h), "| optimum", dp[MAKS][KAP], "| perbaikan 300 solusi acak: terbaik", max(map(nilai, h)), "rata-rata", round(sum(map(nilai, h)) / 300))`,
      keluaran: 'semua muat: True | optimum 662 | perbaikan 300 solusi acak: terbaik 661 rata-rata 557',
      catatan: `**Ukuran "tidak hemat" berbeda untuk setiap kendala.** Kalau yang habis berat, buang yang nilai per **beratnya** kecil. Kalau yang habis tempat, buang yang **nilainya** kecil.

**Urutan langkahnya berpengaruh.** Setelah barang dibuang karena jumlahnya, sisa beratnya bisa cukup untuk barang lain. Karena itu ada langkah pengisian ulang di akhir.

**Makin banyak kendala, makin rumit perbaikannya.** Untuk lima kendala yang saling bertabrakan, aturan Deb atau pustaka khusus (misalnya OR-Tools) lebih masuk akal.`
    },
    {
      petunjuk: 'Berapa peluang solusi acak muat sekarang? Bandingkan dengan 0,68% di halaman ini.',
      bahasa: 'python',
      kode: `import random
A = random.Random(8); B = [(A.randint(10, 100), A.randint(5, 40)) for _ in range(30)]; TOTAL = sum(b for _, b in B)
nilai = lambda x: sum(v for (v, _), g in zip(B, x) if g); berat = lambda x: sum(b for (_, b), g in zip(B, x) if g); hemat = sorted(range(30), key=lambda i: B[i][0] / B[i][1])
def uji(KAP):
    dp = [0] * (KAP + 1)
    for v, b in B:
        for k in range(KAP, b - 1, -1): dp[k] = max(dp[k], dp[k - b] + v)
    def betul(x):
        b = berat(x)
        for i in hemat:
            if b <= KAP: break
            if x[i]: x[i] = 0; b -= B[i][1]
        return x
    CARA = {"nol": (lambda x: nilai(x) if berat(x) <= KAP else 0, False), "penalti 20": (lambda x: nilai(x) - 20 * max(0, berat(x) - KAP), False), "perbaikan": (nilai, True)}
    def ga(fit, bt, seed, n=50, gen=80):
        r = random.Random(seed); p = [[r.randint(0, 1) for _ in B] for _ in range(n)]; top = 0
        for _ in range(gen):
            if bt: p = [betul(x) for x in p]
            top = max([top] + [nilai(x) for x in p if berat(x) <= KAP]); f = [fit(x) for x in p]; baru = [p[max(range(n), key=lambda i: f[i])][:]]
            while len(baru) < n: a, b = (p[max(r.sample(range(n), 2), key=lambda i: f[i])] for _ in "ab"); baru.append([1 - q if r.random() < 1 / 30 else q for q in map(r.choice, zip(a, b))])
            p = baru
        return top / dp[KAP]
    r = random.Random(0); muat = sum(berat([r.randint(0, 1) for _ in B]) <= KAP for _ in range(20000)) / 20000
    return muat, {k: sum(ga(*c, s) for s in range(8)) / 8 for k, c in CARA.items()}
for bagi in (6, 4, 2): m, h = uji(TOTAL // bagi); print(f"kapasitas 1/{bagi} dari total: solusi acak muat {m:6.2%} | " + ", ".join(f"{k} {v:.1%}" for k, v in h.items()))`,
      keluaran: `kapasitas 1/6 dari total: solusi acak muat  0.03% | nol 50.1%, penalti 20 99.2%, perbaikan 100.0%
kapasitas 1/4 dari total: solusi acak muat  0.65% | nol 98.7%, penalti 20 99.3%, perbaikan 99.8%
kapasitas 1/2 dari total: solusi acak muat 50.84% | nol 98.6%, penalti 20 99.3%, perbaikan 100.0%`,
      catatan: `**Yang paling diuntungkan: "nol".** Pada kapasitas separuh, sekitar separuh solusi acaknya sudah muat. Populasi awalnya penuh dengan solusi yang bernilai, jadi seleksinya langsung bekerja.

**Pada kapasitas seperenam, "nol" paling menderita.** Hampir semua individunya bernilai nol, sehingga pada awalnya tidak ada yang bisa dipilih.

**Perbaikan hampir tidak terpengaruh.** Ia selalu menghasilkan solusi yang muat, berapa pun ketatnya batas itu.

**Jadi sebelum memilih caranya, ukur dulu porsi yang layak.** Cukup beberapa baris program, dan jawabannya langsung mengarahkan pilihanmu.`
    }
  ]
});

TOPICS.push({
  id: 'ga-kontinu',
  judul: 'Kromosom Real & Evolution Strategy',
  kategori: 'ga',
  tag: ['kromosom real', 'gray code', 'rastrigin', 'evolution strategy', 'mutasi gaussian', 'optimasi kontinu', 'representasi'],
  ringkas: 'Kalau jawabannya bilangan pecahan, representasi sangat menentukan; topik ini membandingkan kode biner, Gray, dan kromosom real pada fungsi Rastrigin.',

  fungsi: `**Mencari angka terbaik untuk parameter ketika turunannya tidak tersedia.**

Terpakai di:

- **Menyetel pengendali** — konstanta PID, ambang sensor
- **Menyetel hiperparameter** — laju belajar, kekuatan regularisasi
- **Desain bentuk** — sayap, antena, struktur
- **Menyetel fungsi keanggotaan fuzzy** — titik sudut segitiganya`,

  feynman: {
    inti: `Kamu menyetel volume radio lama dengan delapan **sakelar** alih-alih satu kenop. Untuk naik sedikit, dari 7 ke 8, empat sakelar harus dibalik bersamaan. Kalau hanya tiga yang berubah, volumenya melompat ke mana-mana.

Itulah masalah menyimpan angka sebagai deretan bit: dua angka yang bertetangga bisa sangat berbeda susunan bitnya.

Lebih wajar memakai **kenop**: simpan angkanya langsung, dan mutasi berarti memutarnya sedikit. Pertanyaannya tinggal satu: seberapa jauh diputar? Terlalu kecil membuatmu terjebak di lembah terdekat, terlalu besar membuatmu tidak pernah tepat.`,
    istilah: [
      { awam: 'dua angka berdekatan yang susunan bitnya jauh', teknis: 'tebing Hamming' },
      { awam: 'kode bit yang tetangganya beda satu bit saja', teknis: 'kode Gray' },
      { awam: 'geser angka sedikit secara acak', teknis: 'mutasi Gaussian' },
      { awam: 'seberapa jauh geserannya', teknis: 'ukuran langkah (sigma)' },
      { awam: 'anak diambil di sekitar kedua induk', teknis: 'blend crossover (BLX)' }
    ],
    uji: [
      'Kenapa 7 ke 8 sulit untuk kode biner?',
      'Apa akibat sigma yang terlalu kecil pada fungsi berlembah banyak?',
      'Kenapa mengecilkan sigma dari awal belum tentu menolong?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih representasi dan ukuran langkah untuk optimasi bilangan pecahan.',
    alat: ['Fungsi yang ingin diminimalkan', 'Batas bawah dan atas tiap parameter', 'Python'],
    langkah: [
      { judul: 'Tulis rentang tiap parameter',
        isi: `Kalau skalanya sangat berbeda, ubah semuanya ke 0 sampai 1 atau pakai skala logaritma.` },
      { judul: 'Pakai kromosom real',
        isi: `Simpan angkanya langsung. Pakai biner hanya kalau memang ada alasannya.` },
      { judul: 'Tentukan sigma awal',
        isi: `Mulai dari kira-kira sepersepuluh rentang, lalu coba yang lebih besar dan lebih kecil.` },
      { judul: 'Jaga di dalam batas',
        isi: `Potong nilai yang keluar rentang, atau pantulkan kembali.` },
      { judul: 'Rapikan di akhir',
        isi: `Setelah GA menemukan lembahnya, lanjutkan dengan pencarian lokal yang langkahnya kecil.` }
    ],
    cek: [
      'Semua parameter berada di dalam rentangnya',
      'Beberapa nilai sigma dibandingkan',
      'Hasil terburuk ikut dilaporkan, bukan hanya mediannya',
      'Fungsi uji yang minimumnya diketahui dicoba lebih dulu'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari sakelar bit ke kenop bilangan real',

  konsep: `
**Representasi biner**

Rentang dibagi menjadi 2^b langkah. Ketelitiannya terbatas oleh banyak bit, dan ada tebing Hamming: 7 = 0111 dan 8 = 1000 berbeda di keempat bitnya.

**Kode Gray** memastikan angka bertetangga berbeda tepat satu bit. Ia menghapus tebing itu, tetapi tidak membuat setiap perubahan bit menjadi langkah kecil: bit paling depan tetap melompat jauh.

**Representasi real**

- **Crossover BLX** — anak diambil acak dari rentang di antara kedua induk, sedikit dilebarkan
- **Mutasi Gaussian** — tambahkan angka acak dari distribusi normal dengan simpangan sigma

**Evolution Strategy (ES)**

Keluarga yang lahir untuk bilangan real. Ciri khasnya: **sigma ikut berevolusi**.

- **(mu + lambda)** — induk dan anak bersaing bersama, otomatis elitis
- **(mu, lambda)** — hanya anak yang bertahan; lebih mudah keluar dari jebakan
- **Aturan seperlima** — kalau lebih dari 1/5 mutasi berhasil, perbesar sigma; kalau kurang, perkecil
- **CMA-ES** — mempelajari arah langkah yang baik, salah satu yang terkuat untuk optimasi tanpa turunan

**Fungsi Rastrigin**

Fungsi uji dengan minimum 0 di titik nol, dikelilingi banyak lembah palsu berjarak sekitar 1. Karena itu langkah yang jauh lebih kecil dari 1 sulit melompat ke lembah sebelah.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Mutasi Gaussian: geser sedikit, jaga di dalam rentang
[min(HI, max(LO, v + r.gauss(0, sigma(t))))
 if r.random() < 1 / DIM else v
 for v in x]`,
      penjelasan: `
**Bagian 1**: dari 7 ke 8, kode biner mengubah empat bit, Gray hanya satu (0100 ke 1100).

**Bagian 2**: dengan 8 bit langkah terkecilnya 0,04; dengan 16 bit 0,00016.

**Bagian 3**, hasil yang tidak seluruhnya sesuai dugaanku:

- **Biner dan Gray** berakhir di 2,80 dan 2,49. Gray sedikit lebih baik, tidak drastis
- **Sigma 1,0** terbaik, median 0,09. Langkahnya sebesar jarak antarlembah, jadi bisa melompat
- **Sigma 0,01** terburuk, median 4,48: terkunci di lembah pertama
- **Sigma mengecil** dari 1 ke 0,001 ternyata hanya 1,99. Langkahnya menyusut sebelum lembah yang benar ditemukan

Jadwal yang mengecil bukan ide buruk, tetapi laju pengecilannya harus dicoba juga.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Bilangan pecahan: biner, Gray, dan kromosom
# real, pada fungsi Rastrigin.
# ============================================
import math
import random

DIM, LO, HI = 5, -5.12, 5.12


def rastrigin(x):
    return 10 * len(x) + sum(v * v - 10 * math.cos(2 * math.pi * v)
                             for v in x)


print("1) Tebing Hamming: 7 ke 8")
gray = lambda n: n ^ (n >> 1)
for a in (7, 8):
    print(f"  {a}: biner {a:04b}, Gray {gray(a):04b}")

print("\n2) Ketelitian biner di rentang 10,24")
for b in (8, 12, 16):
    print(f"  {b:2} bit: langkah {(HI - LO) / (2 ** b - 1):.5f}")


def dari_biner(g, bit, pakai_gray):
    x = []
    for i in range(0, len(g), bit):
        n = int("".join(map(str, g[i:i + bit])), 2)
        if pakai_gray:
            m = n
            while m:
                m >>= 1
                n ^= m
        x.append(LO + (HI - LO) * n / (2 ** bit - 1))
    return x


def evolusi(p, nilai, silang, mutasi, r, gen=150):
    for g in range(gen):
        p.sort(key=nilai)
        baru = [p[0], p[1]]
        while len(baru) < len(p):
            a, b = (min(r.sample(p, 3), key=nilai) for _ in "ab")
            baru.append(mutasi(silang(a, b), g / gen))
        p = baru
    return nilai(min(p, key=nilai))


def ga_bit(seed, pakai_gray, bit=16):
    r = random.Random(seed)
    p = [[r.randint(0, 1) for _ in range(DIM * bit)]
         for _ in range(40)]
    return evolusi(
        p, lambda g: rastrigin(dari_biner(g, bit, pakai_gray)),
        lambda a, b: [r.choice(q) for q in zip(a, b)],
        lambda g, _: [1 - v if r.random() < 1 / len(g) else v
                      for v in g], r)


def ga_real(seed, sigma):
    r = random.Random(seed)
    p = [[r.uniform(LO, HI) for _ in range(DIM)] for _ in range(40)]

    def blx(a, b):
        h = []
        for u, v in zip(a, b):
            d = abs(u - v) * 0.3
            h.append(min(HI, max(LO, r.uniform(min(u, v) - d,
                                               max(u, v) + d))))
        return h
    return evolusi(p, rastrigin, blx, lambda x, t: [
        min(HI, max(LO, v + r.gauss(0, sigma(t))))
        if r.random() < 1 / DIM else v for v in x], r)


print("\n3) Rastrigin 5 dimensi (minimum 0), 12 kali")
for n, f in (("biner 16 bit", lambda s: ga_bit(s, False)),
             ("Gray 16 bit", lambda s: ga_bit(s, True)),
             ("real, sigma 1,0", lambda s: ga_real(s, lambda t: 1)),
             ("real, sigma 0,01",
              lambda s: ga_real(s, lambda t: 0.01)),
             ("real, 1,0 -> 0,001",
              lambda s: ga_real(s, lambda t: 10 ** (-3 * t)))):
    h = sorted(f(s) for s in range(12))
    print(f"  {n:<19}: median {(h[5] + h[6]) / 2:8.5f}"
          f"   terburuk {h[-1]:8.5f}")`
  },

  output: `1) Tebing Hamming: 7 ke 8
  7: biner 0111, Gray 0100
  8: biner 1000, Gray 1100

2) Ketelitian biner di rentang 10,24
   8 bit: langkah 0.04016
  12 bit: langkah 0.00250
  16 bit: langkah 0.00016

3) Rastrigin 5 dimensi (minimum 0), 12 kali
  biner 16 bit       : median  2.79508   terburuk  9.14615
  Gray 16 bit        : median  2.48806   terburuk  5.96975
  real, sigma 1,0    : median  0.09290   terburuk  1.01659
  real, sigma 0,01   : median  4.47732   terburuk 16.91428
  real, 1,0 -> 0,001 : median  1.98992   terburuk  6.96471`,

  proyek: [
    {
      nama: 'GA sebagai pengganti backpropagation untuk XOR (praktikum Kecerdasan Buatan)',
      isi: `Praktikum backpropagation-ku melatih jaringan 2-2-1 untuk XOR. Jaringan itu hanya punya **9 angka**: 6 di lapis tersembunyi dan 3 di keluaran. Sembilan bilangan pecahan adalah kromosom real yang wajar.

Untuk catatan ini kucari kesembilan angka itu dengan GA: 40 individu, crossover campuran, mutasi Gaussian sigma 0,5, paling lama 300 generasi, dan berhenti saat jumlah galat kuadrat di bawah 0,01.

- GA berhasil pada **79 dari 100** titik awal, dengan median 1.520 jaringan yang dinilai
- Backpropagation dengan batas galat yang sama, laju 0,1, dan paling lama 1.000 epoch berhasil pada 87 dari 100, median 525 epoch

GA sama sekali tidak memakai turunan, jadi ia tetap jalan untuk fungsi yang tidak bisa diturunkan. Tetapi pada 9 bobot saja ia sudah tidak lebih baik. Pada jaringan iris praktikum yang punya 656.703 bobot, menebak arah secara acak akan jauh lebih mahal daripada mengikuti gradiennya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyimpan parameter pecahan sebagai biner karena begitulah contoh di buku.',
      kenapa: 'Ada tebing Hamming dan ketelitiannya terbatas.',
      benar: 'Simpan sebagai bilangan real.'
    },
    {
      salah: 'Memakai satu sigma untuk semua parameter.',
      kenapa: 'Langkah 1,0 besar untuk laju belajar, tetapi kecil untuk jumlah neuron.',
      benar: 'Samakan skalanya dulu atau beri sigma per parameter.'
    },
    {
      salah: 'Memilih sigma sekali tanpa membandingkan.',
      kenapa: 'Perbedaannya bisa puluhan kali lipat.',
      benar: 'Coba beberapa nilai dengan ulangan yang cukup.'
    },
    {
      salah: 'Memakai GA saat gradiennya tersedia dan mulus.',
      kenapa: 'Pencarian acak jauh lebih boros, apalagi berdimensi banyak.',
      benar: 'Pakai metode gradien; simpan GA untuk fungsi yang kasar atau tak terturunkan.'
    }
  ],

  analogi: `Bayangkan mencari **titik terendah di padang berbukit** dengan mata tertutup.

Melangkah sejengkal demi sejengkal membuatmu cepat sampai di dasar cekungan terdekat, lalu diam selamanya. Melompat dua meter membuatmu bisa keluar dari cekungan kecil, walau sulit berdiri tepat di titik terendah. Pencari yang berpengalaman melompat dulu untuk menemukan **lembah yang benar**, baru kemudian melangkah pelan, dan ia tidak buru-buru memendekkan langkahnya.`,

  latihan: [
    'Tulis kode Gray untuk 0 sampai 7 dan periksa bahwa setiap tetangga berbeda satu bit.',
    'Coba sigma 0,3 dan 3,0. Apakah 1,0 masih terbaik?',
    'Ubah jadwalnya supaya sigma tetap 1,0 selama separuh pertama, baru mengecil. Bandingkan mediannya.',
    'Terapkan aturan seperlima pada satu individu (1+1)-ES untuk Rastrigin 2 dimensi.'
  ],
  kunci: [
    {
      petunjuk: 'Kode Gray dari n adalah n XOR (n digeser satu ke kanan).',
      jawab: `| n | Biner | Gray |
|---|---|---|
| 0 | 000 | 000 |
| 1 | 001 | 001 |
| 2 | 010 | 011 |
| 3 | 011 | 010 |
| 4 | 100 | 110 |
| 5 | 101 | 111 |
| 6 | 110 | 101 |
| 7 | 111 | 100 |`,
      bahasa: 'python',
      kode: `gray = lambda n: n ^ (n >> 1); beda = lambda a, b: bin(a ^ b).count("1")
print("beda bit antartetangga, biner:", [beda(n, n + 1) for n in range(7)]); print("beda bit antartetangga, Gray :", [beda(gray(n), gray(n + 1)) for n in range(7)])
print("7 kembali ke 0, Gray:", beda(gray(7), gray(0)), "bit")
print("tetapi satu bit yang berubah bisa melompat jauh: dari 0 ke", sorted(n for n in range(8) if beda(gray(n), gray(0)) == 1))`,
      keluaran: `beda bit antartetangga, biner: [1, 2, 1, 3, 1, 2, 1]
beda bit antartetangga, Gray : [1, 1, 1, 1, 1, 1, 1]
7 kembali ke 0, Gray: 1 bit
tetapi satu bit yang berubah bisa melompat jauh: dari 0 ke [1, 3, 7]`,
      catatan: `**Setiap langkah berbeda tepat satu bit,** termasuk dari 7 kembali ke 0.

**Baris terakhir adalah batasnya.** Gray menjamin langkah kecil **bisa** dilakukan dengan satu bit. Ia tidak menjamin satu bit selalu berarti langkah kecil: dari 0, satu bit bisa membawa ke 7.

**Dipakai juga di luar GA:** pada piringan sensor putaran. Saat jarumnya tepat di perbatasan, paling banyak satu bit yang salah dibaca.`
    },
    {
      petunjuk: 'Lembahnya berjarak sekitar 1. Sigma 0,3 terlalu kecil untuk melompat, sigma 3,0 terlalu besar untuk merapikan.',
      bahasa: 'python',
      kode: `import math, random
DIM, HI = 5, 5.12
ras = lambda x: 10 * len(x) + sum(v * v - 10 * math.cos(2 * math.pi * v) for v in x); jepit = lambda v: min(HI, max(-HI, v))
def ga(seed, sigma, gen=150):
    r = random.Random(seed); p = [(ras(x), x) for x in ([r.uniform(-HI, HI) for _ in range(DIM)] for _ in range(40))]
    for g in range(gen):
        p.sort(); baru = p[:2]
        while len(baru) < 40:
            a, b = (min(r.sample(p, 3))[1] for _ in "ab"); x = [jepit(r.uniform(min(u, v) - .3 * abs(u - v), max(u, v) + .3 * abs(u - v))) for u, v in zip(a, b)]
            x = [jepit(v + r.gauss(0, sigma)) if r.random() < 1 / DIM else v for v in x]; baru.append((ras(x), x))
        p = baru
    return min(p)[0]
for s in (.01, .1, .3, 1.0, 3.0): h = sorted(ga(i, s) for i in range(12)); print(f"sigma {s:<4}: median {(h[5] + h[6]) / 2:7.4f}, terburuk {h[-1]:7.4f}")`,
      keluaran: `sigma 0.01: median  4.4773, terburuk 16.9143
sigma 0.1 : median  2.9849, terburuk  8.9546
sigma 0.3 : median  1.5929, terburuk  4.9751
sigma 1.0 : median  0.0929, terburuk  1.0166
sigma 3.0 : median  1.1149, terburuk  4.4520`,
      catatan: `**Bandingkan mediannya, lalu yang terburuknya.** Sigma yang terlalu kecil terjebak di lembah palsu. Sigma yang terlalu besar melompat ke mana-mana, tetapi jarang mendarat tepat di dasar.

**Kenapa sigma besar masih lumayan di sini:** crossover BLX mengerjakan perapiannya. Setelah populasinya mengumpul, jarak antarinduk mengecil, dan anaknya jatuh di antara mereka.

**Nilai terbaiknya milik soal ini.** Kalau rentangnya 0 sampai 1.000, sigma 1,0 terlalu kecil. Karena itu sigma sering ditulis sebagai persentase dari rentangnya.`
    },
    {
      petunjuk: 'Pertahankan sigma besar selama masih mencari lembah yang benar. Kecilkan hanya setelah lembahnya ditemukan.',
      bahasa: 'python',
      kode: `import math, random
DIM, HI = 5, 5.12
ras = lambda x: 10 * len(x) + sum(v * v - 10 * math.cos(2 * math.pi * v) for v in x); jepit = lambda v: min(HI, max(-HI, v))
def ga(seed, jadwal, gen=150):
    r = random.Random(seed); p = [(ras(x), x) for x in ([r.uniform(-HI, HI) for _ in range(DIM)] for _ in range(40))]
    for g in range(gen):
        p.sort(); baru = p[:2]; s = jadwal(g / gen)
        while len(baru) < 40:
            a, b = (min(r.sample(p, 3))[1] for _ in "ab"); x = [jepit(r.uniform(min(u, v) - .3 * abs(u - v), max(u, v) + .3 * abs(u - v))) for u, v in zip(a, b)]
            x = [jepit(v + r.gauss(0, s)) if r.random() < 1 / DIM else v for v in x]; baru.append((ras(x), x))
        p = baru
    return min(p)[0]
JADWAL = {"tetap 1,0": lambda t: 1, "mengecil sejak awal": lambda t: 10 ** (-3 * t), "1,0 separuh, lalu mengecil": lambda t: 1 if t < .5 else 10 ** (-6 * (t - .5))}
for n, j in JADWAL.items(): h = sorted(ga(i, j) for i in range(24)); print(f"{n:<27}: median {(h[11] + h[12]) / 2:.1e}, menemukan lembah yang benar {sum(v < .5 for v in h)}/24, terbaik {h[0]:.1e}")`,
      keluaran: `tetap 1,0                  : median 2.8e-02, menemukan lembah yang benar 20/24, terbaik 1.0e-03
mengecil sejak awal        : median 2.0e+00, menemukan lembah yang benar 2/24, terbaik 3.1e-07
1,0 separuh, lalu mengecil : median 2.9e-06, menemukan lembah yang benar 16/24, terbaik 1.0e-07`,
      catatan: `**Jadwal ketiga mengambil kelebihan keduanya:** lembah yang benar lebih sering ditemukan daripada kalau mengecil sejak awal, dan dasarnya dicapai lebih tepat daripada kalau tetap 1,0.

**Yang tetap 1,0 masih paling sering menemukan lembahnya,** karena menjelajah sampai akhir. Bayarannya, dasarnya tidak pernah tercapai dengan tepat.

**Kesalahan jadwal kedua:** pada sepertiga waktu, sigmanya sudah 0,1. Yang belum menemukan lembah yang benar tidak akan pernah keluar lagi.

**Kelemahan semua jadwal:** titik "separuh" itu tebakan. Pada soal lain, separuh bisa terlalu cepat atau terlalu lama. Karena itu Evolution Strategy membiarkan sigmanya berubah sendiri menurut keadaannya.`
    },
    {
      petunjuk: 'Hitung berapa mutasi yang berhasil dalam 20 percobaan terakhir. Lebih dari 4: besarkan. Kurang dari 4: kecilkan.',
      bahasa: 'python',
      kode: `import math, random
ras = lambda x: 10 * len(x) + sum(v * v - 10 * math.cos(2 * math.pi * v) for v in x)
def es(seed, sigma, adaptif=True, langkah=2000, catat=False):
    r = random.Random(seed); x = [r.uniform(-5.12, 5.12) for _ in range(2)]; f = ras(x); berhasil = 0
    for i in range(1, langkah + 1):
        y = [v + r.gauss(0, sigma) for v in x]; g = ras(y)
        if g < f: x, f = y, g; berhasil += 1
        if i % 20 == 0:
            if adaptif: sigma *= 1.22 if berhasil > 4 else .82 if berhasil < 4 else 1
            if catat and i in (20, 100, 200, 400, 1000): print(f"  langkah {i:>4}: f = {f:.6f}, berhasil {berhasil}/20, sigma menjadi {sigma:.5f}")
            berhasil = 0
    return f
print("satu perjalanan:"); es(3, 1.0, catat=True)
for nama, a in (("seperlima", True), ("sigma tetap 1,0", False)): h = sorted(es(s, 1.0, a) for s in range(40)); print(f"{nama:<16}: lembah yang benar {sum(v < .5 for v in h)}/40, median {h[20]:.2e}, terbaik {h[0]:.1e}")`,
      keluaran: `satu perjalanan:
  langkah   20: f = 5.790466, berhasil 5/20, sigma menjadi 1.22000
  langkah  100: f = 3.072295, berhasil 0/20, sigma menjadi 0.55159
  langkah  200: f = 2.080200, berhasil 1/20, sigma menjadi 0.20450
  langkah  400: f = 2.000607, berhasil 0/20, sigma menjadi 0.02811
  langkah 1000: f = 1.989918, berhasil 0/20, sigma menjadi 0.00007
seperlima       : lembah yang benar 2/40, median 1.99e+00, terbaik 0.0e+00
sigma tetap 1,0 : lembah yang benar 29/40, median 1.94e-01, terbaik 5.2e-03`,
      catatan: `**Aturannya membuat sigma mengecil sendiri,** dan ketepatannya mencapai banyak angka di belakang koma. Sigma tetap tidak akan pernah setepat itu.

**Bayarannya terlihat di kolom lembah.** Aturan seperlima hanya tahu "apakah langkahku berhasil". Di dasar lembah **palsu** pun langkah besar selalu gagal, jadi sigmanya mengecil dan ia terkunci di sana.

**Kenapa seperlima:** pada bentuk mangkuk sederhana, kemajuan tercepat terjadi saat kira-kira satu dari lima langkah berhasil. Rastrigin bukan mangkuk sederhana.

**Perbaikannya:** mulai ulang dari titik lain setiap kali sigmanya sudah sangat kecil, lalu simpan yang terbaik.`
    }
  ]
});

TOPICS.push({
  id: 'ga-multi-objektif',
  judul: 'Optimasi Multi-Objektif & NSGA-II',
  kategori: 'ga',
  tag: ['multi-objektif', 'pareto', 'NSGA-II', 'crowding distance', 'trade-off', 'bobot', 'knee point'],
  ringkas: 'Kalau ada dua tujuan yang saling bertentangan, jawabannya bukan satu melainkan sekumpulan pilihan; topik ini membahas garis depan Pareto dan gagasan NSGA-II.',

  fungsi: `**Menunjukkan pilihan-pilihan terbaik ketika tujuannya saling tarik-menarik.**

Terpakai di:

- **Untung dan risiko** — memilih kumpulan proyek
- **Biaya dan mutu** — desain produk
- **Kecepatan dan hemat daya** — perangkat bergerak
- **Akurasi dan ukuran model** — sistem yang ditanam di alat kecil`,

  feynman: {
    inti: `Kamu mencari kos: ingin **murah** dan **dekat kampus**. Kos A lebih murah dan lebih dekat daripada kos B. Kos B langsung dicoret, tidak perlu dipikirkan.

Tetapi kos C murah dan jauh, sedangkan kos D mahal dan dekat. Mana yang terbaik? **Tidak ada jawabannya** tanpa tahu seberapa kamu benci berjalan kaki.

Komputer bisa membantu sampai di situ: mencoret semua yang jelas kalah, lalu menyodorkan sisanya. Memilih satu dari sisa itu tetap urusanmu.`,
    istilah: [
      { awam: 'kalah di satu hal dan tidak menang di hal lain', teknis: 'terdominasi' },
      { awam: 'semua pilihan yang tidak dikalahkan siapa pun', teknis: 'garis depan Pareto' },
      { awam: 'menjumlahkan tujuan dengan bobot', teknis: 'weighted sum' },
      { awam: 'seberapa sepi sekitar sebuah titik', teknis: 'crowding distance' },
      { awam: 'titik setelah itu tambahannya jadi mahal', teknis: 'titik lutut (knee point)' }
    ],
    uji: [
      'Kapan sebuah pilihan boleh dicoret tanpa bertanya kepada siapa pun?',
      'Kenapa menjumlahkan dengan bobot bisa melewatkan pilihan yang baik?',
      'Kenapa NSGA-II lebih menyukai titik yang terpencil?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyajikan beberapa pilihan yang tak terkalahkan beserta harga pertukarannya, bukan satu jawaban dengan bobot tersembunyi.',
    alat: ['Dua tujuan yang bisa dihitung', 'Daftar pilihan atau GA', 'Grafik sebar'],
    langkah: [
      { judul: 'Tulis arah tiap tujuan',
        isi: `Tentukan mana yang dimaksimalkan dan mana yang diminimalkan, lengkap dengan satuannya.` },
      { judul: 'Coret yang terdominasi',
        isi: `Buang setiap pilihan yang kalah di satu tujuan dan tidak menang di tujuan lain.` },
      { judul: 'Gambar sisanya',
        isi: `Taruh satu tujuan di tiap sumbu. Bentuk garisnya memperlihatkan harga pertukarannya.` },
      { judul: 'Tandai titik lututnya',
        isi: `Cari tempat tambahan keuntungan mulai menuntut pengorbanan besar.` },
      { judul: 'Serahkan pilihannya',
        isi: `Tunjukkan tiga sampai lima titik kepada pengambil keputusan, dengan kalimat "tambah sekian, bayar sekian".` }
    ],
    cek: [
      'Tidak ada titik yang disajikan dan ternyata terdominasi',
      'Kedua ujung garis depan ikut ditampilkan',
      'Bobot, kalau dipakai, disebutkan terang-terangan',
      'Hasil GA dibandingkan dengan hitungan pasti pada soal kecil'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — lapisan tak-terdominasi dan jarak kerumunan',

  konsep: `
**Dominasi**

A mendominasi B kalau A tidak lebih buruk di semua tujuan dan lebih baik di sedikitnya satu. Titik-titik yang tidak didominasi siapa pun membentuk **garis depan Pareto**.

**Jumlah berbobot**

Cara paling mudah: gabungkan menjadi satu angka, w × untung - (1 - w) × risiko. Kelemahannya:

- Bobotnya harus dipilih **sebelum** melihat pilihannya
- Titik di bagian garis depan yang melekuk ke dalam **tidak akan pernah** ditemukan, berapa pun bobotnya

**NSGA-II**

GA yang mencari seluruh garis depan dalam sekali jalan:

1. Gabungkan induk dan anak, sehingga otomatis elitis
2. Kelompokkan menjadi lapisan: lapisan 0 tak terdominasi, lapisan 1 tak terdominasi kalau lapisan 0 dibuang, dan seterusnya
3. Isi populasi baru dari lapisan 0
4. Kalau satu lapisan tidak muat, dahulukan titik yang **terpencil** menurut jarak kerumunan

Langkah ke-4 menjaga jawabannya tersebar di sepanjang garis, tidak menumpuk di satu tempat.

**Lebih dari tiga tujuan**

Hampir semua titik menjadi tak terdominasi, sehingga lapisannya kehilangan guna. Kalau bisa, ubah sebagian tujuan menjadi batas: "risiko paling banyak 100".
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def renggang(F, idx):
    """Jarak kerumunan: yang terpencil lebih berharga."""
    d = dict.fromkeys(idx, 0.0)
    for m in (0, 1):
        u = sorted(idx, key=lambda i: F[i][m])
        d[u[0]] = d[u[-1]] = float("inf")   # ujung selalu disimpan
        s = F[u[-1]][m] - F[u[0]][m] or 1
        for a, b, c in zip(u, u[1:], u[2:]):
            d[b] += (F[c][m] - F[a][m]) / s
    return d`,
      penjelasan: `
**Bagian 1**: dari 16.384 kombinasi 14 proyek, hanya **45** yang tak terkalahkan. Sisanya bisa dicoret tanpa perdebatan.

**Bagian 2**: 201 bobot berbeda hanya menemukan 15 dari 45. Tiga puluh pilihan lain tidak kelihatan oleh cara berbobot ini.

**Bagian 3**: NSGA-II dengan hanya 20 individu. Dengan jarak kerumunan, 16 titiknya tepat di garis depan dan untungnya merentang 20 sampai 485. Tanpa itu, ada 20 titik yang tepat, tetapi rentangnya lebih sempit, hanya sampai 442. Jadi jarak kerumunan menukar sedikit ketepatan dengan **sebaran**.

**Bagian 4**: titik lututnya memberi 65% untung maksimum dengan 34% risikonya. Itu usulan yang baik untuk dibahas, bukan keputusan.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Dua tujuan sekaligus: garis depan Pareto dan
# gagasan NSGA-II pada pemilihan proyek.
# ============================================
import random

acak = random.Random(5)
N = 14
P = [(acak.randint(5, 60), acak.randint(3, 40)) for _ in range(N)]
# tujuan: untung sebesar mungkin, risiko sekecil mungkin
nilai = lambda x: (sum(p[0] for p, g in zip(P, x) if g),
                   sum(p[1] for p, g in zip(P, x) if g))
unggul = lambda a, b: a[0] >= b[0] and a[1] <= b[1] and a != b


def depan(titik):
    h, batas = [], -1
    for u, r in sorted(set(titik), key=lambda t: (t[1], -t[0])):
        if u > batas:
            h.append((u, r))
            batas = u
    return h


semua = [nilai([(k >> i) & 1 for i in range(N)])
         for k in range(2 ** N)]
pasti = depan(semua)
print(f"1) {2 ** N} pilihan, {len(pasti)} di garis depan Pareto")
print("  contoh (untung, risiko):", pasti[1::11])

bobot = {max(semua, key=lambda t: w / 200 * t[0]
             - (1 - w / 200) * t[1]) for w in range(201)}
print(f"\n2) Jumlah berbobot dengan 201 bobot menemukan"
      f" {len(bobot)} di antaranya")


def lapisan(F):
    """Urutan tak-terdominasi: lapisan 0 adalah garis depan."""
    n = len(F)
    kalah = [sum(unggul(F[j], F[i]) for j in range(n))
             for i in range(n)]
    r, sisa, k = [0] * n, set(range(n)), 0
    while sisa:
        kini = [i for i in sisa if kalah[i] == 0]
        for i in kini:
            r[i] = k
            sisa.remove(i)
            for j in sisa:
                kalah[j] -= unggul(F[i], F[j])
        k += 1
    return r


def renggang(F, idx):
    """Jarak kerumunan: yang terpencil lebih berharga."""
    d = dict.fromkeys(idx, 0.0)
    for m in (0, 1):
        u = sorted(idx, key=lambda i: F[i][m])
        d[u[0]] = d[u[-1]] = float("inf")
        s = F[u[-1]][m] - F[u[0]][m] or 1
        for a, b, c in zip(u, u[1:], u[2:]):
            d[b] += (F[c][m] - F[a][m]) / s
    return d


def nsga2(seed, n=20, gen=60, pakai_renggang=True):
    r = random.Random(seed)
    p = [tuple(r.randint(0, 1) for _ in P) for _ in range(n)]
    for _ in range(gen):
        anak = []
        for _ in range(n):
            a, b = r.sample(p, 2)
            anak.append(tuple(1 - g if r.random() < 1 / N else g
                              for g in map(r.choice, zip(a, b))))
        g = list(dict.fromkeys(p + anak))
        F = [nilai(x) for x in g]
        L = lapisan(F)
        p, k = [], 0
        while len(p) < min(n, len(g)):
            idx = [i for i in range(len(g)) if L[i] == k]
            if pakai_renggang:
                d = renggang(F, idx)
                idx.sort(key=lambda i: -d[i])
            p += [g[i] for i in idx][:n - len(p)]
            k += 1
    return {nilai(x) for x in p}


print("\n3) Satu kali NSGA-II, 20 individu, 60 generasi")
for nama, k in (("dengan jarak kerumunan", True), ("tanpa", False)):
    h = nsga2(1, pakai_renggang=k)
    kena = h & set(pasti)
    print(f"  {nama:<23}: {len(kena)} titik tepat di garis depan,"
          f" untung {min(h)[0]}..{max(h)[0]}")
print(f"  garis depan sebenarnya : untung {pasti[0][0]}"
      f"..{pasti[-1][0]}")

print("\n4) Titik lutut: tambahan untung per risiko mulai anjlok")
a, z = pasti[0], pasti[-1]
lutut = max(pasti, key=lambda t: (t[0] - a[0]) / (z[0] - a[0])
            - (t[1] - a[1]) / (z[1] - a[1]))
print(f"  untung {lutut[0]} ({lutut[0] / z[0]:.0%}) dengan risiko"
      f" {lutut[1]} ({lutut[1] / z[1]:.0%})")`
  },

  output: `1) 16384 pilihan, 45 di garis depan Pareto
  contoh (untung, risiko): [(20, 3), (160, 42), (283, 86), (413, 161)]

2) Jumlah berbobot dengan 201 bobot menemukan 15 di antaranya

3) Satu kali NSGA-II, 20 individu, 60 generasi
  dengan jarak kerumunan : 16 titik tepat di garis depan, untung 20..485
  tanpa                  : 20 titik tepat di garis depan, untung 20..442
  garis depan sebenarnya : untung 0..502

4) Titik lutut: tambahan untung per risiko mulai anjlok
  untung 327 (65%) dengan risiko 105 (34%)`,

  proyek: [
    {
      nama: 'Knapsack tanpa menetapkan kapasitas (praktikum Kecerdasan Buatan)',
      isi: `Soal praktikum menetapkan kapasitas 50 lalu mencari nilai terbesar. Untuk catatan ini kubalik pertanyaannya: bagaimana kalau berat dijadikan tujuan kedua yang ingin diperkecil?

Dari 512 kombinasi, **41** berada di garis depan. Beberapa di sekitar kapasitas 50:

| Berat | Nilai terbaik |
|---|---|
| 43 | 314 |
| 47 | 325 |
| 48 | 334 |
| 52 | 345 |
| 58 | 394 |

Jawaban praktikum, 334, ternyata hanya memakai 48. Yang baru kelihatan: menambah kapasitas dari 50 ke 58 menaikkan nilainya 60, sekitar 7,5 per unit, sedangkan dari 48 ke 52 hanya 11, kurang dari 3 per unit.

Kalau aku yang harus memutuskan ukuran tasnya, tabel ini jauh lebih berguna daripada satu angka 334. Cara berbobot hanya menemukan 10 dari 41 titik itu.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menetapkan bobot diam-diam lalu menyebut hasilnya "optimal".',
      kenapa: 'Hasilnya optimal menurut selera si pembuat, dan orang lain tidak tahu.',
      benar: 'Sajikan garis depannya, atau sebutkan bobotnya.'
    },
    {
      salah: 'Menjumlahkan tujuan yang satuannya berbeda tanpa disamakan.',
      kenapa: 'Rupiah yang jutaan menenggelamkan risiko yang puluhan.',
      benar: 'Normalkan dulu, atau pakai dominasi.'
    },
    {
      salah: 'Mengira semua titik Pareto sama baiknya untuk siapa pun.',
      kenapa: 'Ujung-ujungnya sering tidak masuk akal, misalnya tidak memilih apa pun.',
      benar: 'Tunjukkan titik lutut dan beberapa titik tengah.'
    },
    {
      salah: 'Memakai NSGA-II untuk soal yang bisa dihitung habis.',
      kenapa: 'Hasilnya hanya perkiraan dari jawaban yang sebenarnya bisa pasti.',
      benar: 'Hitung semua kombinasi kalau jumlahnya masih kecil.'
    }
  ],

  analogi: `Bayangkan memilih **menu makan siang** dengan dua keinginan: kenyang dan hemat.

Warung menawarkan tiga puluh menu. Menu yang lebih mahal dan lebih sedikit daripada menu lain langsung dicoret. Tersisa enam: dari gorengan murah sampai nasi komplit. Pelayan yang baik tidak menentukan pilihanmu. Ia menunjuk satu: "**sampai yang ini**, tambah sedikit uang dapat banyak nasi. Setelahnya, bayarnya lebih banyak untuk tambahan sedikit."`,

  latihan: [
    'Diberikan titik (untung, risiko): (10,5), (12,9), (9,6), (15,9), (15,14). Mana yang terdominasi?',
    'Ubah populasi NSGA-II menjadi 60. Apakah jarak kerumunan masih berpengaruh besar?',
    'Gambar 45 titik garis depan itu dan tandai 15 titik yang ditemukan cara berbobot.',
    'Ambil keputusan dari hidupmu yang punya dua tujuan. Tulis tiga pilihan yang tak terdominasi.'
  ],
  kunci: [
    {
      petunjuk: 'Sebuah titik terdominasi kalau ada titik lain yang untungnya tidak lebih kecil dan risikonya tidak lebih besar.',
      jawab: `- (9, 6) kalah dari (10, 5): untung lebih besar, risiko lebih kecil
- (12, 9) kalah dari (15, 9): risikonya sama, untungnya lebih besar
- (15, 14) kalah dari (15, 9): untungnya sama, risikonya lebih kecil

**Yang terdominasi: (9, 6), (12, 9), dan (15, 14).** Garis depannya tinggal **(10, 5) dan (15, 9)**.`,
      bahasa: 'python',
      kode: `T = [(10, 5), (12, 9), (9, 6), (15, 9), (15, 14)]
unggul = lambda a, b: a[0] >= b[0] and a[1] <= b[1] and a != b
for t in T: k = [s for s in T if unggul(s, t)]; print(t, "terdominasi oleh " + str(k) if k else "di garis depan")`,
      keluaran: `(10, 5) di garis depan
(12, 9) terdominasi oleh [(15, 9)]
(9, 6) terdominasi oleh [(10, 5)]
(15, 9) di garis depan
(15, 14) terdominasi oleh [(15, 9)]`,
      catatan: `**Perhatikan yang seri.** Cukup sama di satu tujuan dan lebih baik di tujuan lain untuk mendominasi.

**Antara (10, 5) dan (15, 9) tidak ada yang menang.** Tambahan untung 5 dibayar dengan tambahan risiko 4. Itu keputusan manusia, bukan hitungan.`
    },
    {
      petunjuk: 'Garis depannya punya 45 titik. Dengan 20 individu, tidak semuanya muat. Bagaimana dengan 60?',
      bahasa: 'python',
      kode: `import random
A = random.Random(5); N = 14; P = [(A.randint(5, 60), A.randint(3, 40)) for _ in range(N)]
nilai = lambda x: (sum(p[0] for p, g in zip(P, x) if g), sum(p[1] for p, g in zip(P, x) if g)); unggul = lambda a, b: a[0] >= b[0] and a[1] <= b[1] and a != b
def depan(T):
    h, m = [], -1
    for u, r in sorted(set(T), key=lambda t: (t[1], -t[0])):
        if u > m: h.append((u, r)); m = u
    return h
pasti = set(depan(nilai([(k >> i) & 1 for i in range(N)]) for k in range(2 ** N)))
def nsga2(seed, n, pakai, gen=60):
    r = random.Random(seed); p = [tuple(r.randint(0, 1) for _ in P) for _ in range(n)]
    for _ in range(gen):
        g = list(dict.fromkeys(p + [tuple(1 - q if r.random() < 1 / N else q for q in map(r.choice, zip(*r.sample(p, 2)))) for _ in range(n)])); F = {x: nilai(x) for x in g}; p = []; sisa = g
        while sisa and len(p) < n:
            D = set(depan(F[x] for x in sisa)); L = [x for x in sisa if F[x] in D]; sisa = [x for x in sisa if F[x] not in D]
            if pakai:
                d = dict.fromkeys(L, 0.0)
                for m in (0, 1):
                    u = sorted(L, key=lambda x: F[x][m]); d[u[0]] = d[u[-1]] = 9e9; s = F[u[-1]][m] - F[u[0]][m] or 1
                    for a, b, c in zip(u, u[1:], u[2:]): d[b] += (F[c][m] - F[a][m]) / s
                L.sort(key=lambda x: -d[x])
            p += L[:n - len(p)]
    h = {nilai(x) for x in p}; return len(h & pasti), max(h)[0] - min(h)[0]
print(f"garis depan: {len(pasti)} titik, rentang untung {max(pasti)[0]}")
for n in (20, 60):
    for pakai in (True, False): h = [nsga2(s, n, pakai) for s in range(8)]; print(f"populasi {n}, {'dengan' if pakai else 'tanpa '} jarak kerumunan: {sum(a for a, _ in h) / 8:4.1f} titik tepat, rentang untung {sum(b for _, b in h) / 8:.0f}")`,
      keluaran: `garis depan: 45 titik, rentang untung 502
populasi 20, dengan jarak kerumunan: 16.9 titik tepat, rentang untung 465
populasi 20, tanpa  jarak kerumunan: 19.6 titik tepat, rentang untung 370
populasi 60, dengan jarak kerumunan: 43.9 titik tepat, rentang untung 498
populasi 60, tanpa  jarak kerumunan: 43.4 titik tepat, rentang untung 492`,
      catatan: `**Pengaruhnya mengecil.** Dengan 60 tempat untuk 45 titik, hampir semua anggota garis depan muat. Tidak ada yang perlu dibuang, jadi hampir tidak ada yang perlu dipilih.

**Jarak kerumunan berguna saat tempatnya kurang:** ia menentukan **siapa yang disisihkan**. Tanpa itu, populasi 20 memang mendapat lebih banyak titik yang tepat, tetapi titiknya berdekatan dan ujung-ujungnya hilang: rentangnya 370, bukan 465.

**Aturan praktisnya:** populasi sekitar dua kali banyak titik yang ingin ditampilkan. Untuk ditunjukkan ke orang, 5 sampai 10 pilihan sudah cukup.`
    },
    {
      petunjuk: 'Sumbu mendatar untuk risiko, sumbu tegak untuk untung. Tandai yang ditemukan bobot dengan huruf lain.',
      bahasa: 'python',
      kode: `import random
A = random.Random(5); N = 14; P = [(A.randint(5, 60), A.randint(3, 40)) for _ in range(N)]
semua = [(sum(p[0] for i, p in enumerate(P) if k >> i & 1), sum(p[1] for i, p in enumerate(P) if k >> i & 1)) for k in range(2 ** N)]
depan, m = [], -1
for u, r in sorted(set(semua), key=lambda t: (t[1], -t[0])):
    if u > m: depan.append((u, r)); m = u
bobot = {max(semua, key=lambda t: w / 200 * t[0] - (1 - w / 200) * t[1]) for w in range(201)}
R, U = 70, 22; G = [[" "] * (R + 1) for _ in range(U + 1)]
for u, r in depan: G[U - round(u / depan[-1][0] * U)][round(r / depan[-1][1] * R)] = "B" if (u, r) in bobot else "."
print("untung"); [print("|" + "".join(b).rstrip()) for b in G]; print("+" + "-" * R + " risiko")
print(f"B = ditemukan jumlah berbobot ({len(bobot & set(depan))}), titik = hanya ditemukan cara Pareto ({len(set(depan) - bobot)})")`,
      keluaran: `untung
|                                                             . B      B
|                                                    . B
|                                              B.
|                                      B     .
|                                    B
|                                . .
|                            B .
|                          .
|                        B
|                    . ..
|                  B.
|                ..
|              B .
|            ..
|          . .
|         .
|      B .
|     ..
|    ..
|  B
| B
| .
|B
+---------------------------------------------------------------------- risiko
B = ditemukan jumlah berbobot (15), titik = hanya ditemukan cara Pareto (30)`,
      catatan: `**Semua B berada di sudut-sudut yang menonjol keluar,** seperti paku yang menahan karet gelang yang diregangkan. Titik-titik lainnya berada sedikit di **dalam** karet itu.

**Jumlah berbobot adalah garis lurus yang digeser** dari kiri atas sampai menyentuh titik pertama. Yang disentuh selalu titik yang menonjol. Titik di cekungan tidak akan pernah tersentuh, dengan bobot berapa pun.

**Padahal titik di cekungan itu pilihan yang sah.** Tidak ada yang lebih baik darinya di kedua tujuan sekaligus.`
    },
    {
      petunjuk: 'Pilih keputusan yang benar-benar pernah kamu hadapi. Tulis dua angkanya, lalu periksa apakah ada pilihan yang kalah di keduanya.',
      jawab: `**Contoh: memilih tempat kos.** Dua tujuannya: sewa semurah mungkin, dan jarak ke kampus sedekat mungkin.

| Kos | Sewa per bulan | Jalan kaki | Status |
|---|---|---|---|
| A | Rp450.000 | 25 menit | di garis depan |
| B | Rp650.000 | 12 menit | di garis depan |
| C | Rp1.100.000 | 3 menit | di garis depan |
| D | Rp800.000 | 15 menit | **kalah dari B** di keduanya |

**D langsung dicoret,** tanpa perlu memutuskan mana yang lebih penting. Itu gunanya langkah ini.

**Untuk A, B, dan C, hitung harga pertukarannya:**

- A ke B: tambah Rp200.000, hemat 13 menit sekali jalan. Sekitar Rp15.000 per menit
- B ke C: tambah Rp450.000, hemat 9 menit. Sekitar Rp50.000 per menit

B terlihat seperti titik lututnya. Setelah itu, setiap menit menjadi tiga kali lebih mahal.

**Periksa punyamu dengan dua pertanyaan:**

1. Adakah pilihan yang kalah di kedua tujuan? Coret
2. Adakah tujuan ketiga yang diam-diam menentukan, misalnya keamanan? Jadikan **batas**: "harus aman", lalu bandingkan sisanya`
    }
  ]
});

TOPICS.push({
  id: 'ga-evaluasi',
  judul: 'Menilai GA dengan Jujur & Penyetelan Parameter',
  kategori: 'ga',
  tag: ['evaluasi', 'hill climbing', 'random search', 'no free lunch', 'parameter', 'laju mutasi', 'ulangan'],
  ringkas: 'GA sering dipakai tanpa pembanding; topik ini menyamakan jumlah evaluasi, membandingkan dengan tebakan acak dan pendakian bukit, serta menghitung ulangan yang diperlukan.',

  fungsi: `**Memastikan GA memang diperlukan, dan hasilnya bukan keberuntungan.**

Terpakai di:

- **Skripsi dan artikel** — klaim "GA lebih baik" butuh bukti
- **Memilih algoritma** — kadang cara sederhana sudah cukup
- **Menyetel laju mutasi** — dengan data, bukan kebiasaan
- **Menentukan banyak ulangan** — berapa kali jalan supaya yakin?`,

  feynman: {
    inti: `Seorang teman membanggakan pancingnya yang mahal: "dapat sepuluh ikan!" Kamu bertanya dua hal: **berapa jam** memancingnya, dan **berapa ikan** yang didapat orang di sebelahnya dengan pancing bambu.

Kalau ia memancing sepuluh jam dan tetangganya mendapat dua belas, pancing mahal itu tidak terbukti apa-apa.

GA pun begitu. Yang dihitung bukan detik atau generasi, melainkan **berapa kali ia menilai jawaban**. Beri semua cara jatah yang sama, ulangi berkali-kali, baru bandingkan.`,
    istilah: [
      { awam: 'berapa kali jawaban dinilai', teknis: 'anggaran evaluasi' },
      { awam: 'naik ke tetangga yang lebih baik sampai buntu, lalu ulang', teknis: 'random-restart hill climbing' },
      { awam: 'tidak ada cara yang terbaik untuk semua soal', teknis: 'teorema no free lunch' },
      { awam: 'soal yang petunjuknya menyesatkan', teknis: 'fungsi jebakan (deceptive)' },
      { awam: 'persentase jalan yang mencapai target', teknis: 'success rate' }
    ],
    uji: [
      'Kenapa "50 generasi" bukan ukuran usaha yang adil?',
      'Kapan pendakian bukit mengalahkan GA?',
      'Kenapa satu kali jalan tidak membuktikan apa pun?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang perbandingan yang adil untuk GA dan melaporkan peluang keberhasilannya.',
    alat: ['Penghitung evaluasi', 'Dua pembanding sederhana', 'Python'],
    langkah: [
      { judul: 'Pasang penghitung',
        isi: `Bungkus fungsi fitness sehingga setiap panggilannya dihitung dan berhenti di batas yang sama.` },
      { judul: 'Hitung ruang jawabannya',
        isi: `Kalau seluruh kombinasi lebih sedikit daripada anggarannya, hitung habis saja.` },
      { judul: 'Jalankan dua pembanding',
        isi: `Tebakan acak dan pendakian bukit yang diulang dari titik acak. Keduanya hanya belasan baris.` },
      { judul: 'Ulangi dengan benih berbeda',
        isi: `Paling sedikit 30 kali. Laporkan median, rentang, dan tingkat keberhasilan.` },
      { judul: 'Setel di soal lain',
        isi: `Kalau parameternya disetel pada soal A, laporkan hasilnya pada soal B yang sejenis.` }
    ],
    cek: [
      'Semua cara memakai jumlah evaluasi yang sama',
      'Ada tebakan acak dan pendakian bukit sebagai pembanding',
      'Jumlah ulangan dan benihnya dicatat',
      'Ukuran ruang jawaban disebutkan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — satu jatah evaluasi untuk semua cara',

  konsep: `
**Ukuran usaha**

Pada soal nyata, menilai satu jawaban (simulasi, pelatihan model) jauh lebih mahal daripada operator GA. Karena itu usaha diukur dengan **banyak evaluasi fitness**: populasi × generasi.

**Pembanding wajib**

- **Tebakan acak** — kalau GA tidak menang, ada yang salah
- **Pendakian bukit berulang** — kuat pada soal yang petunjuknya jujur
- **Cara khusus** — pemrograman dinamis untuk knapsack, 2-opt untuk TSP

**No free lunch**

Dirata-ratakan atas **semua** soal yang mungkin, setiap algoritma pencarian sama baiknya. Artinya GA unggul hanya kalau strukturnya cocok dengan soal: potongan jawaban yang baik bisa digabung menjadi jawaban yang lebih baik.

**Parameter yang sering ditanyakan**

- **Laju mutasi** — titik awal yang umum untuk kromosom biner adalah 1/panjang, kira-kira satu gen per anak
- **Peluang crossover** — biasanya 0,6 sampai 0,9
- **Populasi** — terlalu kecil cepat seragam; terlalu besar menghabiskan anggaran di sedikit generasi

Peluang mutasi per **gen** berbeda dari per **anak**. Angka 0,1 pada keduanya berarti hal yang sangat berlainan.

**Berapa kali mengulang?**

Kalau satu jalan berhasil dengan peluang p, peluang semua n jalan gagal adalah (1 - p)^n. Untuk 99% yakin, n = log(0,01) / log(1 - p), dibulatkan ke atas.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`class Soal:
    """Menghitung setiap evaluasi dan menghentikan di batas."""

    def __call__(self, x):
        self.pakai += 1
        if self.pakai > ANGGARAN:
            raise StopIteration
        v = self.f(x)
        self.top = max(self.top, v)
        return v`,
      penjelasan: `
**OneMax** (menghitung angka 1) punya petunjuk yang jujur: setiap bit yang benar menaikkan nilai. Pendakian bukit dan GA sama-sama 40 dari 40, jadi GA **tidak punya kelebihan** di sini. Mutasi sepuluh kali lipat merusaknya menjadi 33, hampir sama dengan tebakan acak yang 31.

**Fungsi jebakan** menipu: di setiap blok, mengurangi angka 1 menaikkan nilai, padahal jawaban terbaiknya semua 1. Pendakian bukit berhenti di median 34. GA mencapai 36, dan tanpa crossover 35. Keunggulannya ada tetapi kecil, dan **tidak satu pun** mencapai 40 dengan 3.000 evaluasi.

**Bagian terakhir**: cara yang berhasil separuh waktu perlu diulang 7 kali; yang berhasil 10% perlu 44 kali. Peluang keberhasilan lebih berguna dilaporkan daripada hasil terbaik.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Menilai GA dengan jujur: anggaran evaluasi
# sama, pembanding sederhana, banyak ulangan.
# ============================================
import math
import random

ANGGARAN = 3000


class Soal:
    """Menghitung setiap evaluasi dan menghentikan di batas."""

    def __init__(self, f, n):
        self.f, self.n, self.pakai, self.top = f, n, 0, -1

    def __call__(self, x):
        self.pakai += 1
        if self.pakai > ANGGARAN:
            raise StopIteration
        v = self.f(x)
        self.top = max(self.top, v)
        return v


def acak_murni(s, r):
    while True:
        s([r.randint(0, 1) for _ in range(s.n)])


def mendaki(s, r):
    """Balik satu bit; mulai lagi kalau buntu."""
    while True:
        x = [r.randint(0, 1) for _ in range(s.n)]
        v, maju = s(x), True
        while maju:
            maju = False
            for i in r.sample(range(s.n), s.n):
                x[i] ^= 1
                w = s(x)
                if w > v:
                    v, maju = w, True
                else:
                    x[i] ^= 1


def ga(silang=True, pm=1.0, n=50):
    def jalan(s, r):
        p = [[r.randint(0, 1) for _ in range(s.n)] for _ in range(n)]
        p = [(s(x), x) for x in p]
        while True:
            baru = [max(p)]
            while len(baru) < n:
                a, b = (max(r.sample(p, 3))[1] for _ in "ab")
                if silang:
                    i, j = sorted(r.sample(range(s.n + 1), 2))
                    a = a[:i] + b[i:j] + a[j:]
                x = [g ^ (r.random() < pm / s.n) for g in a]
                baru.append((s(x), x))
            p = baru
    return jalan


onemax = sum


def jebakan(x):
    """Blok 4 bit: 0000 bernilai 3, 1111 bernilai 4."""
    t = 0
    for i in range(0, len(x), 4):
        k = sum(x[i:i + 4])
        t += 4 if k == 4 else 3 - k
    return t


CARA = (("acak murni", acak_murni), ("mendaki", mendaki),
        ("GA", ga()), ("GA tanpa crossover", ga(False)),
        ("GA mutasi 10x", ga(pm=10)))
for nama, f, n, opt in (("OneMax 40 bit", onemax, 40, 40),
                        ("Jebakan 10 blok", jebakan, 40, 40)):
    print(f"{nama} (optimum {opt}), {ANGGARAN} evaluasi, 40 kali")
    for c, g in CARA:
        h = []
        for seed in range(40):
            s = Soal(f, n)
            try:
                g(s, random.Random(seed))
            except StopIteration:
                pass
            h.append(s.top)
        h.sort()
        print(f"  {c:<19}: median {h[20]:3}  rentang {h[0]}-{h[-1]}"
              f"  optimum {sum(v == opt for v in h):2}/40")
    print()

print("Berapa kali harus diulang supaya 99% yakin menemukan optimum?")
for p in (0.9, 0.5, 0.1):
    print(f"  peluang sukses {p:.0%}: "
          f"{math.ceil(math.log(0.01) / math.log(1 - p))} kali")`
  },

  output: `OneMax 40 bit (optimum 40), 3000 evaluasi, 40 kali
  acak murni         : median  31  rentang 29-35  optimum  0/40
  mendaki            : median  40  rentang 40-40  optimum 40/40
  GA                 : median  40  rentang 40-40  optimum 40/40
  GA tanpa crossover : median  40  rentang 40-40  optimum 40/40
  GA mutasi 10x      : median  33  rentang 31-35  optimum  0/40

Jebakan 10 blok (optimum 40), 3000 evaluasi, 40 kali
  acak murni         : median  27  rentang 24-29  optimum  0/40
  mendaki            : median  34  rentang 33-36  optimum  0/40
  GA                 : median  36  rentang 33-39  optimum  0/40
  GA tanpa crossover : median  35  rentang 31-38  optimum  0/40
  GA mutasi 10x      : median  28  rentang 25-32  optimum  0/40

Berapa kali harus diulang supaya 99% yakin menemukan optimum?
  peluang sukses 90%: 2 kali
  peluang sukses 50%: 7 kali
  peluang sukses 10%: 44 kali`,

  proyek: [
    {
      nama: 'GA praktikum melawan tebakan acak (praktikum Kecerdasan Buatan)',
      isi: `Pertanyaan yang tidak kuajukan waktu praktikum: apakah GA-nya memang menolong?

Susunannya 20 individu × 50 generasi = **1.000 evaluasi**. Kromosomnya 9 bit, jadi hanya ada **512** kombinasi. Untuk catatan ini kubandingkan masing-masing 1.000 kali:

| Cara | Menemukan 334 |
|---|---|
| hitung habis, 512 evaluasi | selalu |
| GA mutasi bit semua anak, 1 elit | 93,3% |
| 1.000 tebakan acak | 87,2% |
| GA seperti praktikum | 38,3% |

Jadi GA praktikumku **kalah dari menebak asal**. Penyebabnya sudah terlihat di topik seleksi: populasinya cepat seragam, lalu ratusan evaluasi dihabiskan untuk menilai kromosom yang sama berulang kali.

Ini tidak membuat praktikumnya sia-sia. Soal kecil memang dipilih supaya jawabannya bisa diperiksa. Tetapi untuk membuktikan GA berguna, soalnya harus terlalu besar untuk dihitung habis, dan pembandingnya harus ikut dijalankan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membandingkan GA 10.000 evaluasi dengan cara lain 100 evaluasi.',
      kenapa: 'Yang diuji adalah anggarannya, bukan algoritmanya.',
      benar: 'Beri jatah evaluasi yang sama.'
    },
    {
      salah: 'Melaporkan hasil terbaik dari 30 kali jalan saja.',
      kenapa: 'Pembaca mengira hasil itu biasa terjadi.',
      benar: 'Laporkan median, rentang, dan tingkat keberhasilan.'
    },
    {
      salah: 'Memakai GA untuk ruang jawaban yang kecil.',
      kenapa: 'Menghitung habis lebih cepat dan hasilnya pasti.',
      benar: 'Hitung dulu banyak kombinasinya.'
    },
    {
      salah: 'Menyalin parameter dari contoh tanpa mencoba.',
      kenapa: 'Laju 0,1 per anak dan 0,1 per gen sangat berbeda akibatnya.',
      benar: 'Uji beberapa nilai pada soalmu sendiri.'
    }
  ],

  analogi: `Bayangkan menguji **obat batuk** baru.

"Delapan dari sepuluh pasien sembuh dalam seminggu" terdengar hebat, sampai kamu tahu bahwa tanpa obat pun delapan dari sepuluh orang sembuh dalam seminggu. Karena itu selalu ada kelompok yang diberi pil kosong. Tebakan acak adalah **pil kosong** untuk algoritma pencarian: murah, membosankan, dan tanpa itu kamu tidak tahu apa-apa.`,

  latihan: [
    'GA-mu berhasil pada 12 dari 40 percobaan. Berapa kali harus dijalankan supaya 95% yakin?',
    'Naikkan ANGGARAN menjadi 10.000 pada fungsi jebakan. Cara mana yang pertama mencapai 40?',
    'Ubah laju mutasi menjadi 0,1 / 1 / 3 per kromosom dan buat tabel hasilnya.',
    'Cari satu artikel yang memakai GA. Apakah pembanding dan jumlah ulangannya disebutkan?'
  ],
  kunci: [
    {
      petunjuk: 'Peluang satu kali berhasil 12/40 = 0,3. Cari n supaya peluang gagal semuanya paling banyak 5%.',
      jawab: '0,7ⁿ ≤ 0,05 → n ≥ ln 0,05 / ln 0,7 = 8,4 → **9 kali**',
      bahasa: 'python',
      kode: `import math
p = 12 / 40
for yakin in (.9, .95, .99): n = math.ceil(math.log(1 - yakin) / math.log(1 - p)); print(f"{yakin:.0%} yakin: {n} kali, peluang gagal semua {(1 - p) ** n:.1%}")
s = 1.96 * math.sqrt(p * (1 - p) / 40)
for q in (p - s, p + s): print(f"kalau peluang sebenarnya {q:.0%}: perlu {math.ceil(math.log(.05) / math.log(1 - q))} kali")`,
      keluaran: `90% yakin: 7 kali, peluang gagal semua 8.2%
95% yakin: 9 kali, peluang gagal semua 4.0%
99% yakin: 13 kali, peluang gagal semua 1.0%
kalau peluang sebenarnya 16%: perlu 18 kali
kalau peluang sebenarnya 44%: perlu 6 kali`,
      catatan: `**Dua baris terakhir penting.** Angka 30% itu sendiri hanya taksiran dari 40 percobaan. Nilai sebenarnya bisa saja 16%. Untuk aman, pakai batas bawahnya.

**Gunakan juga untuk membandingkan.** Yang adil bukan "berapa peluang berhasilnya", melainkan "berapa total evaluasi sampai 95% yakin". GA yang berhasil 30% dengan 1.000 evaluasi (9 × 1.000) lebih hemat daripada yang berhasil 60% dengan 5.000 evaluasi (4 × 5.000).`
    },
    {
      petunjuk: 'Yang perlu ditemukan adalah blok 1111. Petunjuk di dalam setiap blok mengarah ke 0000.',
      bahasa: 'python',
      kode: `import random
def jebakan(x): return sum(4 if (k := sum(x[i:i + 4])) == 4 else 3 - k for i in range(0, 40, 4))
def mendaki(seed, anggaran):
    r = random.Random(seed); pakai = top = 0
    while pakai < anggaran:
        x = [r.randint(0, 1) for _ in range(40)]; v, maju = jebakan(x), True
        while maju:
            maju = False
            for i in r.sample(range(40), 40):
                x[i] ^= 1; w = jebakan(x); pakai += 1
                if w > v: v, maju = w, True
                else: x[i] ^= 1
        top = max(top, v)
    return top
def ga(n, silang):
    def jalan(seed, anggaran):
        r = random.Random(seed); p = [(jebakan(x), x) for x in ([r.randint(0, 1) for _ in range(40)] for _ in range(n))]
        for _ in range(anggaran // n - 1):
            baru = [max(p)]
            while len(baru) < n:
                a, b = (max(r.sample(p, 3))[1] for _ in "ab")
                if silang: i, j = sorted(r.sample(range(41), 2)); a = a[:i] + b[i:j] + a[j:]
                x = [g ^ (r.random() < 1 / 40) for g in a]; baru.append((jebakan(x), x))
            p = baru
        return max(p)[0]
    return jalan
for nama, f in (("mendaki", mendaki), ("GA, populasi 50", ga(50, True)), ("GA, populasi 400", ga(400, True)), ("tanpa crossover, 400", ga(400, False))):
    print(f"{nama:<21}", end="")
    for a in (3000, 10_000): h = sorted(f(s, a) for s in range(10)); print(f" | {a:>6} evaluasi: median {h[5]}, mencapai 40 {sum(v == 40 for v in h)}/10", end="")
    print()`,
      keluaran: `mendaki               |   3000 evaluasi: median 34, mencapai 40 0/10 |  10000 evaluasi: median 35, mencapai 40 0/10
GA, populasi 50       |   3000 evaluasi: median 37, mencapai 40 0/10 |  10000 evaluasi: median 37, mencapai 40 0/10
GA, populasi 400      |   3000 evaluasi: median 33, mencapai 40 0/10 |  10000 evaluasi: median 40, mencapai 40 7/10
tanpa crossover, 400  |   3000 evaluasi: median 31, mencapai 40 0/10 |  10000 evaluasi: median 37, mencapai 40 1/10`,
      catatan: `**Dengan pengaturan di halaman ini, tidak ada yang mencapai 40.** Anggaran tiga kali lipat hampir tidak menolong GA berpopulasi 50, karena individunya sudah hampir seragam jauh sebelum anggarannya habis.

**Yang pertama mencapai 40 adalah GA dengan crossover, setelah populasinya diperbesar menjadi 400.** Anggaran tambahannya baru berguna kalau dipakai untuk keragaman, bukan untuk generasi yang lebih banyak.

**Kenapa crossover menolong di sini:** satu individu menemukan 1111 di blok ketiga, individu lain di blok ketujuh. Crossover bisa **menggabungkan** keduanya dalam satu langkah. Tanpa crossover, setiap individu harus menemukan kesepuluh bloknya sendiri.

**Mendaki tidak tertolong oleh anggaran berapa pun.** Setiap kali mulai lagi, ia tergelincir ke 0000 di hampir semua bloknya.

**Perhatikan kolom 3.000:** dengan anggaran kecil, populasi 400 justru lebih buruk. Ia baru sempat menjalani tujuh generasi.`
    },
    {
      petunjuk: 'Laju per kromosom dibagi 40 untuk mendapat peluang setiap gen.',
      bahasa: 'python',
      kode: `import random
def jebakan(x): return sum(4 if (k := sum(x[i:i + 4])) == 4 else 3 - k for i in range(0, 40, 4))
def ga(f, pm, seed, n=50, gen=60):
    r = random.Random(seed); p = [(f(x), x) for x in ([r.randint(0, 1) for _ in range(40)] for _ in range(n))]
    for _ in range(gen - 1):
        baru = [max(p)]
        while len(baru) < n:
            a, b = (max(r.sample(p, 3))[1] for _ in "ab"); i, j = sorted(r.sample(range(41), 2)); x = [g ^ (r.random() < pm / 40) for g in a[:i] + b[i:j] + a[j:]]; baru.append((f(x), x))
        p = baru
    return max(p)[0], len({tuple(x) for _, x in p})
print("mutasi per kromosom   OneMax: median, optimum   Jebakan: median, terbaik   individu berbeda di akhir")
for pm in (.1, 1, 3, 10):
    a = sorted(ga(sum, pm, s)[0] for s in range(20)); b = sorted(ga(jebakan, pm, s) for s in range(20))
    print(f"{pm:>10} {a[10]:>21} {sum(v == 40 for v in a):>7}/20 {b[10][0]:>17} {b[-1][0]:>8} {sum(k for _, k in b) / 20:>21.0f} dari 50")`,
      keluaran: `mutasi per kromosom   OneMax: median, optimum   Jebakan: median, terbaik   individu berbeda di akhir
       0.1                    40      20/20                36       39                     5 dari 50
         1                    40      20/20                36       39                    38 dari 50
         3                    39       6/20                35       37                    50 dari 50
        10                    33       0/20                28       32                    50 dari 50`,
      catatan: `**0,1 dan 1 sama baiknya di sini, dan yang di atasnya merusak.** Aturan 1/panjang, yaitu laju 1, tetap pilihan awal yang baik.

- **0,1:** populasinya cepat seragam. Di akhir hanya tersisa lima individu yang berbeda, jadi menambah generasi tidak akan mengubah apa-apa
- **1:** hasilnya sama, tetapi populasinya masih beragam
- **3:** setiap anak dirusak di tiga tempat. Mendekati akhir, hampir semua anak lebih buruk daripada induknya
- **10:** hampir seperti menebak acak

**Cara melaporkannya:** tulis laju per gen **dan** panjang kromosomnya. "Mutasi 0,1" tanpa keterangan bisa berarti 0,1 per kromosom atau 4 gen per anak. Bedanya 40 kali lipat.`
    },
    {
      petunjuk: 'Cari di bagian metode dan hasilnya. Tidak disebutkan juga merupakan jawaban.',
      jawab: `**Artikelnya kamu cari sendiri,** misalnya dari jurnal kampus atau Google Scholar dengan kata "algoritma genetika penjadwalan". Baca bagian metode dan hasilnya dengan daftar ini:

| Yang dicari | Kalau tidak ada, artinya |
|---|---|
| Banyak ulangan (minimal 30) | hasilnya mungkin satu kali yang kebetulan bagus |
| Pembanding sederhana, misalnya acak atau mendaki | tidak diketahui apakah GA-nya memang berguna |
| Anggaran evaluasi yang sama | pembandingnya mungkin diberi waktu lebih sedikit |
| Median atau rata-rata **dan** sebarannya | "terbaik" saja tidak menggambarkan apa-apa |
| Cara memilih parameternya | mungkin disetel di data yang sama dengan ujiannya |
| Jawaban optimum, kalau diketahui | tidak diketahui seberapa jauh sisanya |

**Kalimat yang perlu dicurigai:** "GA menghasilkan solusi optimal". GA tidak pernah bisa membuktikan bahwa jawabannya optimal. Yang boleh dikatakan: "tidak ada pelanggaran", atau "sama dengan optimum yang diketahui".

**Tulis hasilnya tiga baris saja:** apa yang disebutkan, apa yang tidak, dan apakah kamu percaya kesimpulannya. Lalu periksa tugasmu sendiri dengan daftar yang sama.`
    }
  ]
});

TOPICS.push({
  id: 'ga-kawanan',
  judul: 'Semut, Burung & Pendinginan: ACO, PSO, SA, DE',
  kategori: 'ga',
  tag: [
    'ACO',
    'ant colony',
    'PSO',
    'particle swarm',
    'simulated annealing',
    'differential evolution',
    'metaheuristik',
    'swarm intelligence'
  ],
  ringkas: 'Empat saudara algoritma genetika, dan kapan masing-masing lebih cocok.',
  fungsi: `**Algoritma genetika bukan satu-satunya cara meniru alam.**

Semuanya disebut **metaheuristik**: cara mencari yang tidak menjamin terbaik, tetapi bisa dipakai saat rumus tidak ada.

Terpakai di:

- **ACO** — rute pengiriman dan jaringan
- **PSO** — menyetel parameter pengendali dan jaringan saraf
- **Simulated annealing** — tata letak cip dan jadwal
- **Differential evolution** — angka riil dengan banyak lembah`,
  feynman: {
    inti: `**Semut**: setiap semut meninggalkan bau. Jalan pendek lebih cepat dilalui bolak-balik, jadi baunya lebih kuat, jadi makin banyak yang ikut. Bau lama menguap, supaya jalan buruk terlupakan.

**Burung**: kawanan mencari makanan. Setiap burung menimbang tiga hal: arah terbangnya sekarang, tempat terbaik yang pernah **ia** lihat, dan tempat terbaik yang dilihat **kawanannya**.

**Pendinginan**: orang mencari titik terendah sambil matanya tertutup. Awalnya ia bersemangat, mau saja memanjat. Makin lelah, makin hanya mau turun.

**Evolusi diferensial**: ambil selisih dua orang, tambahkan ke orang ketiga. Kalau hasilnya lebih baik, gantikan.`,
    istilah: [
      {
        awam: 'bau di jalan',
        teknis: 'feromon'
      },
      {
        awam: 'bau yang menguap',
        teknis: 'evaporasi'
      },
      {
        awam: 'tempat terbaikku',
        teknis: 'pbest'
      },
      {
        awam: 'tempat terbaik kawanan',
        teknis: 'gbest'
      },
      {
        awam: 'tingkat semangat',
        teknis: 'suhu'
      },
      {
        awam: 'selisih dua orang',
        teknis: 'vektor mutasi'
      }
    ],
    uji: [
      'Apa yang terjadi pada ACO kalau feromonnya tidak pernah menguap?',
      'Kenapa simulated annealing mau menerima langkah yang lebih buruk?',
      'Mana dari keempatnya yang alami untuk masalah urutan, dan mana untuk angka riil?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menjalankan keempatnya, membandingkannya secara adil, dan memilih sesuai bentuk masalah.',
    alat: [
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Tentukan bentuk jawabannya',
        isi: 'Urutan, pilihan ya/tidak, atau deretan angka riil?'
      },
      {
        judul: 'Hitung satu keputusan semut',
        isi: 'Dua jalan dengan feromon 1 dan 2, panjang 5 dan 10. Hitung peluangnya.'
      },
      {
        judul: 'Hitung satu gerakan burung',
        isi: 'Kecepatan 1, posisi 4, pbest 6, gbest 10.'
      },
      {
        judul: 'Hitung peluang menerima yang buruk',
        isi: 'Selisih 5 pada suhu 10, lalu pada suhu 1.'
      },
      {
        judul: 'Samakan jatahnya',
        isi: 'Bandingkan dengan **jumlah penilaian** yang sama, bukan jumlah generasi.'
      },
      {
        judul: 'Ulangi minimal 20 kali',
        isi: 'Laporkan rata-rata dan yang terburuk.'
      }
    ],
    cek: [
      'Jatah penilaian semua metode sama',
      'Ada pembanding pencarian acak',
      'Kamu bisa menjelaskan satu kenop terpenting di tiap metode'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**ACO**

- Peluang memilih jalan ∝ feromon^α × (1/jarak)^β
- Setelah semua tiba: feromon × (1 − ρ), lalu ditambah Q/panjang

**PSO**

\`v = w·v + c1·r1·(pbest − x) + c2·r2·(gbest − x)\`, lalu \`x = x + v\`

- w besar: menjelajah. w kecil: mempertajam. Nilai umum: w = 0,72 dan c1 = c2 = 1,49.

**Simulated annealing**

- Terima yang lebih buruk dengan peluang e^(−Δ/T)
- T turun pelan, misalnya dikali 0,995 tiap langkah

**Differential evolution**

- Mutan = a + F·(b − c)
- Campur dengan yang lama memakai peluang CR, lalu ambil yang lebih baik
- Langkahnya mengecil sendiri saat populasi mengumpul

| | Alami untuk | Kenop terpenting |
|---|---|---|
| GA | apa saja, asal punya kromosom | tekanan seleksi, mutasi |
| ACO | urutan dan graf | penguapan |
| PSO | angka riil | w |
| SA | apa saja, satu jawaban | jadwal pendinginan |
| DE | angka riil | F dan CR |

**Teorema *no free lunch***: kalau dirata-rata untuk semua masalah yang mungkin, tidak ada yang menang. Jadi klaim "metode X terbaik" selalu butuh "untuk masalah apa".`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `import math

for T in (10, 5, 1):
    print("suhu %2d: peluang menerima jawaban 5 lebih buruk = %.3f" % (T, math.exp(-5 / T)))`,
      penjelasan: `Pada suhu tinggi, langkah buruk masih sering diterima. Pada suhu 1, hampir tidak pernah.

Itulah peralihan dari menjelajah ke mempertajam, dalam satu rumus.

Kesalahan yang umum: suhu awal dipilih tanpa melihat besarnya selisih nilai. Kalau selisihnya biasanya 5000, suhu 10 sudah sama dengan beku sejak awal.`
    }
  ],
  kode: {
    python: String.raw`import math
import random

def rastrigin(x):                                   # banyak lembah, terendah 0 di titik nol
    return sum(v * v - 10 * math.cos(2 * math.pi * v) + 10 for v in x)
D, B, JATAH = 5, 5.12, 6000
jepit = lambda v: max(-B, min(B, v))
baru = lambda: [random.uniform(-B, B) for _ in range(D)]

def acak():
    return min(rastrigin(baru()) for _ in range(JATAH))

def sa():
    x = baru(); fx = terbaik = rastrigin(x)
    for i in range(JATAH - 1):
        T = 20 * 0.001 ** (i / JATAH)
        y = [jepit(v + random.gauss(0, 0.5)) if random.random() < 0.4 else v for v in x]
        fy = rastrigin(y)
        if fy < fx or random.random() < math.exp((fx - fy) / T):
            x, fx = y, fy; terbaik = min(terbaik, fx)
    return terbaik

def pso(n=30):
    X = [baru() for _ in range(n)]; V = [[0.0] * D for _ in X]
    P = [x[:] for x in X]; fp = [rastrigin(x) for x in X]; g = min(range(n), key=fp.__getitem__)
    for _ in range(JATAH // n - 1):
        for i in range(n):
            for d in range(D):
                V[i][d] = 0.72 * V[i][d] + 1.49 * random.random() * (P[i][d] - X[i][d]) + 1.49 * random.random() * (P[g][d] - X[i][d])
                X[i][d] = jepit(X[i][d] + V[i][d])
            f = rastrigin(X[i])
            if f < fp[i]:
                P[i], fp[i] = X[i][:], f
                if f < fp[g]: g = i
    return fp[g]

def de(n=30, F=0.5, CR=0.3):
    X = [baru() for _ in range(n)]; f = [rastrigin(x) for x in X]
    for _ in range(JATAH // n - 1):
        for i in range(n):
            a, b, c = random.sample([j for j in range(n) if j != i], 3)
            w = random.randrange(D)
            u = [jepit(X[a][d] + F * (X[b][d] - X[c][d])) if d == w or random.random() < CR else X[i][d] for d in range(D)]
            fu = rastrigin(u)
            if fu <= f[i]: X[i], f[i] = u, fu
    return min(f)

print("== Rastrigin 5 dimensi, %d penilaian, 20 ulangan (0 = sempurna) ==" % JATAH)
for nama, m in (("acak", acak), ("SA", sa), ("PSO", pso), ("DE", de)):
    random.seed(4)
    h = sorted(m() for _ in range(20))
    print("%-5s rata-rata %6.2f  terbaik %6.2f  terburuk %6.2f" % (nama, sum(h) / 20, h[0], h[-1]))

# ---------- ACO untuk rute keliling ----------
random.seed(6)
N = 14
kota = [(random.random() * 100, random.random() * 100) for _ in range(N)]
J = [[math.dist(a, b) or 1e-9 for b in kota] for a in kota]
panjang = lambda r: sum(J[a][b] for a, b in zip(r, r[1:] + r[:1]))
def aco(uap, putaran=60, semut=14):
    F = [[1.0] * N for _ in range(N)]; terbaik = None
    for _ in range(putaran):
        rute = []
        for _ in range(semut):
            r = [random.randrange(N)]
            while len(r) < N:
                sisa = [k for k in range(N) if k not in r]
                r.append(random.choices(sisa, [F[r[-1]][k] * J[r[-1]][k] ** -3 for k in sisa])[0])
            rute.append(r)
        F = [[v * (1 - uap) for v in b] for b in F]
        for r in rute:
            for a, b in zip(r, r[1:] + r[:1]):
                F[a][b] += 100 / panjang(r); F[b][a] = F[a][b]
        terbaik = min(rute + ([terbaik] if terbaik else []), key=panjang)
    return panjang(terbaik)
print("\n== Rute 14 kota ==")
print("acak 840 rute      : %.0f" % min(panjang(random.sample(range(N), N)) for _ in range(840)))
print("semut, 840 rute    : %.0f" % aco(0.3))`
  },
  output: `== Rastrigin 5 dimensi, 6000 penilaian, 20 ulangan (0 = sempurna) ==
acak  rata-rata  18.97  terbaik   8.92  terburuk  26.72
SA    rata-rata   0.11  terbaik   0.02  terburuk   0.53
PSO   rata-rata   1.59  terbaik   0.00  terburuk   4.97
DE    rata-rata   0.00  terbaik   0.00  terburuk   0.00

== Rute 14 kota ==
acak 840 rute      : 416
semut, 840 rute    : 257`,
  proyek: [
    {
      nama: 'Memilih metode untuk rute kunjungan (percobaan untuk catatan ini)',
      isi: `Aku menjalankan empat metode dengan jatah penilaian yang persis sama. Sebelumnya aku hampir membandingkan "200 generasi PSO" dengan "200 langkah SA", padahal satu generasi PSO berisi 30 penilaian. Dengan cara itu PSO akan terlihat menang telak hanya karena bekerja 30 kali lebih banyak.

Rute 14 kota tetap paling enak dikerjakan semut, karena jawabannya memang urutan, bukan angka.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Membandingkan metode dengan jumlah iterasi yang sama.',
      kenapa: 'Satu iterasi tiap metode berisi jumlah penilaian yang berbeda.',
      benar: 'Samakan jumlah pemanggilan fungsi tujuannya.'
    },
    {
      salah: 'Menamai metode baru dari hewan baru lalu menyebutnya terobosan.',
      kenapa: 'Banyak yang ternyata hanya PSO atau evolusi dengan istilah lain.',
      benar: 'Bandingkan dengan metode lama yang disetel dengan baik.'
    },
    {
      salah: 'Memakai PSO untuk urutan kota tanpa menyesuaikannya.',
      kenapa: '"Setengah jalan antara dua urutan" tidak punya arti.',
      benar: 'Pakai ACO atau GA dengan operator permutasi.'
    }
  ],
  analogi: `Mencari tempat parkir di mal.

**Semut**: ikut jalur yang terlihat paling sering dipakai orang. **Burung**: rombongan beberapa mobil saling menelepon. **Pendinginan**: awalnya mau berputar ke mana saja, lama-lama ambil yang terdekat. **Acak**: masuk lantai mana pun, dan sering kali tidak seburuk yang dikira kalau malnya kecil.`,
  latihan: [
    'Hitung peluang semut memilih jalan pertama: feromon 1 dan 2, panjang 5 dan 10, α = 1, β = 2.',
    'Ubah penguapan ACO menjadi 0 dan 0,9. Apa yang terjadi?',
    'Kenapa SA hanya butuh memori untuk satu jawaban, sedangkan PSO tidak?',
    'Untuk menyetel dua angka pada pengendali suhu, mana yang kamu pilih, dan kenapa?'
  ],
  kunci: [
    {
      petunjuk: 'Nilai setiap jalan = feromon^α × (1/panjang)^β. Lalu bagi dengan jumlahnya.',
      jawab: `- Jalan pertama: 1¹ × (1/5)² = 0,04
- Jalan kedua: 2¹ × (1/10)² = 0,02

Peluang jalan pertama = 0,04 / (0,04 + 0,02) = **66,7%**`,
      bahasa: 'python',
      kode: `def peluang(F, J, a, b): w = [f ** a * (1 / j) ** b for f, j in zip(F, J)]; return [round(x / sum(w), 3) for x in w]
for a, b in ((1, 2), (1, 0), (2, 1), (0, 2)): print(f"alfa {a}, beta {b}: {peluang([1, 2], [5, 10], a, b)}")`,
      keluaran: `alfa 1, beta 2: [0.667, 0.333]
alfa 1, beta 0: [0.333, 0.667]
alfa 2, beta 1: [0.333, 0.667]
alfa 0, beta 2: [0.8, 0.2]`,
      catatan: `**Jalan kedua feromonnya dua kali lebih banyak, tetapi jalan pertama tetap lebih disukai,** karena β = 2 membuat jarak lebih berpengaruh.

**β = 0:** semut buta terhadap jarak, hanya mengikuti jejak. **α = 0:** semut tidak belajar apa pun, hanya memilih yang dekat.`
    },
    {
      petunjuk: 'Penguapan 0 berarti jejak tidak pernah hilang. Penguapan 0,9 berarti hampir semuanya hilang setiap putaran.',
      bahasa: 'python',
      kode: `import math, random
def aco(N, uap, seed, putaran=60, semut=14):
    r = random.Random(6); kota = [(r.random() * 100, r.random() * 100) for _ in range(N)]; J = [[math.dist(a, b) or 1e-9 for b in kota] for a in kota]
    panjang = lambda x: sum(J[a][b] for a, b in zip(x, x[1:] + x[:1])); r = random.Random(seed); F = [[1.0] * N for _ in range(N)]; top = 9e9; beda = 0
    for p in range(putaran):
        rute = []
        for _ in range(semut):
            x = [r.randrange(N)]; sisa = set(range(N)) - set(x)
            while sisa: k = sorted(sisa); x.append(r.choices(k, [F[x[-1]][c] / J[x[-1]][c] ** 3 for c in k])[0]); sisa.discard(x[-1])
            rute.append(x)
        F = [[v * (1 - uap) for v in b] for b in F]
        for x in rute:
            for a, b in zip(x, x[1:] + x[:1]): F[a][b] += 100 / panjang(x); F[b][a] = F[a][b]
        top = min(top, *map(panjang, rute))
        if p >= putaran - 10: beda += len({round(panjang(x), 6) for x in rute}) / 10
    return top, beda
for N in (14, 35):
    for u in (0, .3, .9): h = [aco(N, u, s) for s in range(8)]; print(f"{N} kota, penguapan {u:<3}: rata-rata {sum(a for a, _ in h) / 8:.1f}, terbaik {min(h)[0]:.1f}, terburuk {max(h)[0]:.1f} | rute berbeda per putaran di akhir {sum(b for _, b in h) / 8:.1f} dari 14")`,
      keluaran: `14 kota, penguapan 0  : rata-rata 257.4, terbaik 257.4, terburuk 257.4 | rute berbeda per putaran di akhir 9.5 dari 14
14 kota, penguapan 0.3: rata-rata 257.4, terbaik 257.4, terburuk 257.4 | rute berbeda per putaran di akhir 5.0 dari 14
14 kota, penguapan 0.9: rata-rata 257.7, terbaik 257.4, terburuk 259.3 | rute berbeda per putaran di akhir 1.4 dari 14
35 kota, penguapan 0  : rata-rata 479.9, terbaik 467.4, terburuk 495.5 | rute berbeda per putaran di akhir 14.0 dari 14
35 kota, penguapan 0.3: rata-rata 469.5, terbaik 463.2, terburuk 478.0 | rute berbeda per putaran di akhir 14.0 dari 14
35 kota, penguapan 0.9: rata-rata 478.8, terbaik 464.8, terburuk 500.5 | rute berbeda per putaran di akhir 13.9 dari 14`,
      catatan: `**Pada 14 kota, hasil akhirnya hampir sama,** karena soalnya terlalu mudah. Yang berbeda adalah perilakunya, di kolom terakhir. Pada 35 kota, kedua ujungnya terlihat lebih buruk daripada 0,3.

**Penguapan 0:** jejak lama menumpuk selamanya. Temuan baru yang lebih baik hampir tidak terdengar di antara tumpukan itu, dan semutnya terus berjalan ke mana-mana tanpa pernah sepakat.

**Penguapan 0,9:** yang diingat hanya putaran terakhir. Seluruh kawanan cepat sepakat pada rute yang kebetulan bagus di awal, lalu berhenti mencari. Hasilnya paling bergantung pada nasib: lihat jarak antara yang terbaik dan yang terburuk.

**Penguapan adalah cara melupakan.** Terlalu sedikit membuat tidak pernah belajar, terlalu banyak membuat terburu-buru. Nilai 0,1 sampai 0,5 biasanya aman.`
    },
    {
      petunjuk: 'Apa saja yang harus diingat setiap metode dari satu langkah ke langkah berikutnya?',
      jawab: `**SA hanya punya satu pejalan.** Setiap langkah: buat satu tetangga, lalu pilih yang lama atau yang baru. Yang tidak dipilih langsung dibuang. Yang disimpan: jawaban sekarang, jawaban terbaik sejauh ini, dan suhunya.

**PSO butuh kawanan,** karena rumusnya menyebut mereka. Setiap partikel harus tahu:

- posisinya sendiri
- **kecepatannya**, yang dibawa dari langkah sebelumnya
- tempat terbaik yang pernah **ia** datangi
- tempat terbaik milik **seluruh kawanan**

Untuk 30 partikel dan D angka, itu sekitar 30 × 3 × D angka. SA cukup 2 × D.

**Akibatnya:**

- **SA** cocok kalau satu jawabannya besar, misalnya tata letak sejuta komponen di sebuah chip
- **PSO** bisa menilai 30 partikel sekaligus di 30 inti prosesor. SA pada dasarnya berurutan

**Bayaran SA:** kalau jalannya terjebak di daerah yang buruk, tidak ada teman yang bisa menariknya keluar. Karena itu ia mengandalkan suhu.`
    },
    {
      petunjuk: 'Dua angka pecahan, tidak ada urutan. Berapa mahal satu kali penilaiannya?',
      jawab: `**Aku memilih differential evolution,** kalau pengendalinya bisa disimulasikan.

- Kedua angkanya pecahan, dan itu yang alami untuk DE dan PSO. ACO dibuat untuk urutan, GA biner perlu diubah dulu
- DE hampir tidak punya kenop yang perlu disetel, dan langkahnya mengecil sendiri`,
      bahasa: 'python',
      kode: `import random
def simulasi(kp, ki):                                     # memanaskan ruangan dari 20 ke 60 derajat
    T, I, galat = 20.0, 0.0, 0.0
    for t in range(400): e = 60 - T; I = max(-200, min(200, I + e)); daya = max(0, min(100, kp * e + ki * I)); T += .05 * daya - .04 * (T - 20); galat += abs(e) + (5 * max(0, T - 61))
    return galat / 400
r = random.Random(2); n = 12; X = [[r.uniform(0, 20), r.uniform(0, 2)] for _ in range(n)]; f = [simulasi(*x) for x in X]; hitung = n
for g in range(25):
    for i in range(n):
        a, b, c = r.sample([x for j, x in enumerate(X) if j != i], 3); u = [max(0, a[d] + .6 * (b[d] - c[d])) if r.random() < .8 else X[i][d] for d in (0, 1)]; v = simulasi(*u); hitung += 1
        if v <= f[i]: X[i], f[i] = u, v
x = X[f.index(min(f))]; print(f"DE, {hitung} simulasi: Kp {x[0]:.1f}, Ki {x[1]:.2f}, galat rata-rata {min(f):.2f} derajat")
kisi = min((simulasi(a, b / 10), a, b / 10) for a in range(0, 21, 2) for b in range(0, 21, 2)); print(f"kisi 11 x 11 = 121 simulasi: Kp {kisi[1]}, Ki {kisi[2]}, galat rata-rata {kisi[0]:.2f} derajat")`,
      keluaran: `DE, 312 simulasi: Kp 19.6, Ki 0.16, galat rata-rata 0.49 derajat
kisi 11 x 11 = 121 simulasi: Kp 20, Ki 0.2, galat rata-rata 0.58 derajat`,
      catatan: `**Lihat baris keduanya.** Untuk **dua** angka, mencoba semua kombinasi pada kisi kasar sudah hampir sama baiknya, dan hasilnya bisa digambar. Kalau kisinya cukup, tidak perlu DE.

**Kalau tidak ada simulasinya,** setiap penilaian berarti memanaskan ruangan sungguhan selama setengah jam. Ratusan percobaan tidak mungkin. Pakai aturan penyetelan yang sudah ada (misalnya Ziegler–Nichols), lalu rapikan dengan tangan.`
    }
  ]
});

TOPICS.push({
  id: 'ga-skema-gp',
  judul: 'Teorema Skema & Pemrograman Genetik',
  kategori: 'ga',
  tag: [
    'teorema skema',
    'building block',
    'Holland',
    'pemrograman genetik',
    'genetic programming',
    'pohon ekspresi',
    'symbolic regression',
    'bloat'
  ],
  ringkas: 'Penjelasan klasik kenapa algoritma genetika bekerja, dan versi yang mengevolusikan rumus, bukan angka.',
  fungsi: `**Menjawab "kenapa bisa berhasil?", lalu memperluasnya dari angka ke program.**

Terpakai di:

- **Ujian Algoritma Genetika** — hitungan orde dan panjang skema sangat sering keluar
- **Mencari rumus dari data** — *symbolic regression*, hasilnya bisa dibaca manusia
- **Merancang operator** — tahu kenapa gen yang berhubungan sebaiknya berdekatan`,
  feynman: {
    inti: `**Skema** itu pola dengan tempat kosong, seperti teka-teki silang: \`1**0\`. Tanda bintang berarti boleh apa saja.

Bayangkan resep. Potongan "bawang ditumis dulu" muncul di banyak masakan enak. Kamu tidak pernah menilai potongan itu sendiri, tetapi karena masakan yang memuatnya sering dipilih, potongannya ikut menyebar.

Potongan yang **pendek** lebih mudah selamat saat resep digunting dan disambung. Potongan yang langkah pertamanya di awal dan langkah keduanya di akhir hampir pasti terpotong.

**Pemrograman genetik**: yang digunting dan disambung bukan daftar, melainkan **pohon rumus**. Hasilnya bisa kamu baca: \`x*x + 3\`.`,
    istilah: [
      {
        awam: 'tempat kosong',
        teknis: `simbol * (don't care)`
      },
      {
        awam: 'banyaknya huruf yang sudah pasti',
        teknis: 'orde'
      },
      {
        awam: 'jarak huruf pasti pertama ke terakhir',
        teknis: 'panjang definisi'
      },
      {
        awam: 'potongan resep yang bagus',
        teknis: 'building block'
      },
      {
        awam: 'rumus yang makin gemuk tanpa makin baik',
        teknis: 'bloat'
      }
    ],
    uji: [
      'Berapa orde dan panjang definisi dari `*1**0*1*`?',
      'Kenapa skema pendek berorde rendah lebih sering bertahan?',
      'Kenapa ukuran pohon harus dibatasi dalam pemrograman genetik?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung batas bawah teorema skema, dan mengevolusikan rumus sederhana dari data.',
    alat: [
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Hitung orde dan panjangnya',
        isi: 'Untuk lima skema. Orde menghitung huruf pasti, panjang menghitung jaraknya.'
      },
      {
        judul: 'Hitung peluang selamat dari crossover',
        isi: '1 − pc × δ/(L − 1).'
      },
      {
        judul: 'Masukkan ke teorema',
        isi: 'Kalikan dengan rasio nilai skema terhadap rata-rata.'
      },
      {
        judul: 'Gambar satu rumus sebagai pohon',
        isi: '(x + 2) × x. Tukar satu cabang dengan pohon lain.'
      },
      {
        judul: 'Evolusikan rumus',
        isi: 'Jalankan contoh kode. Baca rumus yang ditemukan.'
      },
      {
        judul: 'Uji di luar rentang',
        isi: 'Coba rumusnya pada x yang belum pernah dilihat.'
      }
    ],
    cek: [
      '`*1**0*1*` memberi orde 3 dan panjang 5',
      'Simulasi tidak lebih rendah dari batas teoremanya',
      'Rumus hasil evolusi kamu sederhanakan dengan tangan'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Skema H pada kromosom sepanjang L**

- **Orde o(H)**: banyaknya posisi pasti
- **Panjang definisi δ(H)**: posisi pasti terakhir dikurangi yang pertama
- H mewakili 2^(L − o) kromosom

**Teorema skema (Holland, 1975)**

\`E[m(H, t+1)] ≥ m(H, t) · f(H)/f̄ · [1 − pc·δ(H)/(L−1) − o(H)·pm]\`

| Bagian | Arti |
|---|---|
| f(H)/f̄ | yang di atas rata-rata bertambah |
| pc·δ/(L−1) | terpotong oleh crossover |
| o·pm | rusak oleh mutasi |

Kesimpulannya: skema **pendek, berorde rendah, di atas rata-rata** bertambah cepat. Itulah *building block*.

**Batasnya.** Ini pertidaksamaan untuk **satu** generasi berikutnya, dan f̄ serta f(H) terus berubah. Jadi teorema ini tidak membuktikan GA akan menemukan yang terbaik. Ada juga masalah yang sengaja **menipu**: potongan yang bagus mengarah ke jawaban yang salah.

**Pemrograman genetik (Koza)**

- **Fungsi**: +, −, ×, dan pembagian yang dilindungi dari nol
- **Terminal**: x dan angka
- **Crossover**: tukar cabang
- **Mutasi**: ganti satu cabang dengan pohon baru

**Bloat**: pohon membesar tanpa perbaikan. Atasi dengan batas kedalaman, atau kurangi nilai menurut ukurannya (*parsimony pressure*).`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def orde_panjang(h):
    p = [i for i, c in enumerate(h) if c != "*"]
    return len(p), p[-1] - p[0]

for h in ("*1**0*1*", "11******", "1******1"):
    o, d = orde_panjang(h)
    print(h, "orde", o, "panjang", d, "peluang terpotong %.2f" % (d / (len(h) - 1)))`,
      penjelasan: `Dua skema terakhir punya orde yang sama. Yang satu hampir selalu selamat dari pemotongan, yang lain **pasti** terpotong.

Bedanya hanya letak gennya. Karena itu, saat merancang kromosom, taruh gen yang saling bergantung **berdekatan**, atau pakai *uniform crossover* yang tidak mengenal letak.

Terpotong tidak selalu berarti hilang. Kalau pasangannya kebetulan punya huruf yang sama, skemanya tetap utuh. Itu sebabnya teoremanya berupa batas bawah.`
    }
  ],
  kode: {
    python: String.raw`import math
import random

# ---------- 1. Teorema skema lawan simulasi ----------
random.seed(1)
L, N, PC, PM = 10, 100, 0.8, 0.01
nilai = lambda k: 1 + int(k, 2) / 1023                 # makin besar angkanya makin baik
punya = lambda k, h: all(a in ("*", b) for a, b in zip(h, k))
populasi = ["".join(random.choice("01") for _ in range(L)) for _ in range(N)]
def generasi(P):
    bobot, anak = [nilai(k) for k in P], []
    while len(anak) < N:
        a, b = random.choices(P, bobot, k=2)
        if random.random() < PC:
            t = random.randrange(1, L); a, b = a[:t] + b[t:], b[:t] + a[t:]
        anak += ["".join(str(1 - int(c)) if random.random() < PM else c for c in k) for k in (a, b)]
    return anak
rata = sum(map(nilai, populasi)) / N
print("== Skema setelah satu generasi (rata-rata 1500 ulangan) ==")
print("skema       awal  batas teorema  simulasi")
hasil = [generasi(populasi) for _ in range(1500)]
for h in ("11********", "1********1", "00********"):
    m = [k for k in populasi if punya(k, h)]
    p = [i for i, c in enumerate(h) if c != "*"]
    batas = len(m) * (sum(map(nilai, m)) / len(m)) / rata * (1 - PC * (p[-1] - p[0]) / (L - 1) - len(p) * PM)
    print("%s %4d %10.1f %12.1f" % (h, len(m), batas, sum(sum(punya(k, h) for k in g) for g in hasil) / 1500))

# ---------- 2. Pemrograman genetik ----------
random.seed(3)
def pohon(d):
    if d == 0 or random.random() < 0.25:
        return "x" if random.random() < 0.6 else random.randint(-4, 4)
    return (random.choice("+-*"), pohon(d - 1), pohon(d - 1))
def hitung(p, x):
    if p == "x": return x
    if not isinstance(p, tuple): return p
    a, b = hitung(p[1], x), hitung(p[2], x)
    return a + b if p[0] == "+" else a - b if p[0] == "-" else a * b
def tulis(p):
    return str(p) if not isinstance(p, tuple) else "(" + tulis(p[1]) + p[0] + tulis(p[2]) + ")"
ukuran = lambda p: 1 + ukuran(p[1]) + ukuran(p[2]) if isinstance(p, tuple) else 1
def cabang(p, jalan=()):
    yield jalan, p
    if isinstance(p, tuple):
        yield from cabang(p[1], jalan + (1,)); yield from cabang(p[2], jalan + (2,))
def ganti(p, jalan, baru):
    if not jalan: return baru
    q = list(p); q[jalan[0]] = ganti(p[jalan[0]], jalan[1:], baru); return tuple(q)
DATA = [(x, 2 * x * x - 3 * x + 1) for x in range(-5, 6)]
galat = lambda p: sum(abs(hitung(p, x) - y) for x, y in DATA)
skor = lambda p: galat(p) + 0.1 * ukuran(p)             # hukuman kecil untuk rumus gemuk
P = [pohon(3) for _ in range(300)]
print("\n== Mencari rumus dari 11 titik ==")
for g in range(41):
    P.sort(key=skor)
    if g in (0, 5, 10, 20, 40) or galat(P[0]) == 0:
        print("generasi %2d galat %3d  %s" % (g, galat(P[0]), tulis(P[0])))
        if galat(P[0]) == 0: break
    turnamen = lambda: min(random.sample(P, 4), key=skor)
    baru = P[:10]
    while len(baru) < 300:
        a, b = turnamen(), turnamen()
        j = random.choice(list(cabang(a)))[0]
        sisip = random.choice(list(cabang(b)))[1] if random.random() < 0.85 else pohon(2)
        c = ganti(a, j, sisip)
        if ukuran(c) <= 31: baru.append(c)
    P = baru
print("di luar data, x = 20:", hitung(P[0], 20), "| seharusnya", 2 * 400 - 60 + 1)`
  },
  output: `== Skema setelah satu generasi (rata-rata 1500 ulangan) ==
skema       awal  batas teorema  simulasi
11********   14       16.0         18.8
1********1   26        5.4         29.2
00********   25       17.4         20.3

== Mencari rumus dari 11 titik ==
generasi  0 galat  31  (((x*x)-x)+(x*(x-1)))
generasi  5 galat   0  (((x+x)*(-1+x))-(x-1))
di luar data, x = 20: 741 | seharusnya 741`,
  proyek: [
    {
      nama: 'Rumus yang bisa dibaca (percobaan untuk catatan ini)',
      isi: `Aku memberi program sebelas titik dari sebuah persamaan kuadrat tanpa menyebutkan rumusnya. Yang keluar bukan bobot angka seperti jaringan saraf, melainkan **rumus** yang bisa kubongkar dengan aljabar SMA.

Itu yang paling menarik bagiku: jawabannya bisa kuperiksa. Kalau rumusnya benar, ia tetap benar jauh di luar titik yang pernah dilihat.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menyimpulkan bahwa teorema skema membuktikan GA pasti berhasil.',
      kenapa: 'Ia hanya batas bawah untuk satu generasi, dan peluang serta rata-ratanya berubah terus.',
      benar: 'Sebut sebagai penjelasan tentang kecenderungan, bukan jaminan.'
    },
    {
      salah: 'Meletakkan gen yang saling bergantung di kedua ujung kromosom.',
      kenapa: 'Crossover satu titik hampir selalu memisahkannya.',
      benar: 'Dekatkan, atau pakai uniform crossover.'
    },
    {
      salah: 'Membiarkan pohon tumbuh tanpa batas.',
      kenapa: 'Rumusnya menghafal data, lambat dihitung, dan tidak terbaca.',
      benar: 'Batasi ukurannya dan beri hukuman kecil.'
    }
  ],
  analogi: `**Skema** seperti pantun yang diwariskan dari mulut ke mulut. Dua baris pendek yang enak didengar bertahan ratusan tahun. Cerita panjang yang hanya masuk akal kalau awal dan akhirnya lengkap cepat rusak di perjalanan.

**Pemrograman genetik** seperti menyambung-nyambung balok Lego menjadi mesin. Setiap potongan bisa dipasang ke mesin lain, dan sesekali hasilnya benar-benar berjalan.`,
  latihan: [
    'Hitung orde, panjang, dan jumlah kromosom untuk `1*0**1`.',
    'Hitung batas teorema untuk m = 8, rasio nilai 1,25, pc = 0,7, pm = 0, δ = 2, L = 8.',
    'Sederhanakan rumus yang ditemukan program dengan tangan.',
    'Tambahkan pembagian yang aman terhadap nol ke daftar fungsinya.'
  ],
  kunci: [
    {
      petunjuk: 'Orde: hitung angka pastinya. Panjang: jarak dari angka pasti pertama ke yang terakhir. Banyaknya: 2 pangkat jumlah bintang.',
      jawab: `Skema \`1*0**1\`, posisi 1 sampai 6:

- **Orde** = 3 (posisi 1, 3, dan 6)
- **Panjang** = 6 − 1 = **5**
- **Banyak kromosom** = 2³ = **8**`,
      bahasa: 'python',
      kode: `from itertools import product
h = "1*0**1"; p = [i for i, c in enumerate(h, 1) if c != "*"]
cocok = ["".join(k) for k in product("01", repeat=len(h)) if all(a in ("*", b) for a, b in zip(h, k))]
print("orde", len(p), "| panjang", p[-1] - p[0], "| kromosom", len(cocok), cocok)`,
      keluaran: `orde 3 | panjang 5 | kromosom 8 ['100001', '100011', '100101', '100111', '110001', '110011', '110101', '110111']`,
      catatan: '**Panjangnya 5 dari kemungkinan terbesar 5.** Crossover satu titik di mana pun akan memotong di tengahnya. Skema seperti ini hampir selalu terpotong, walaupun ordenya hanya 3.'
    },
    {
      petunjuk: 'm × rasio × (1 − pc × δ / (L − 1) − o × pm). Mutasinya nol, jadi suku terakhir hilang.',
      jawab: `8 × 1,25 × (1 − 0,7 × 2/7 − 0) = 10 × (1 − 0,2) = **8,0**

**Artinya:** paling sedikit 8 di generasi berikutnya. Seleksi ingin menambahnya menjadi 10, crossover mengambil 2.`,
      bahasa: 'python',
      kode: `def batas(m, rasio, pc, pm, d, o, L): return m * rasio * (1 - pc * d / (L - 1) - o * pm)
for d in (1, 2, 4, 7): print(f"panjang {d}: batas {batas(8, 1.25, .7, 0, d, 2, 8):.1f}")`,
      keluaran: `panjang 1: batas 9.0
panjang 2: batas 8.0
panjang 4: batas 6.0
panjang 7: batas 3.0`,
      catatan: `**Skema yang sama bagusnya bisa bertambah atau berkurang,** tergantung panjangnya saja. Panjang 1 bertambah, panjang 2 bertahan, panjang 7 terus menyusut.

**Ini batas bawah.** Yang sebenarnya biasanya lebih banyak, karena skema yang terpotong bisa terbentuk lagi dari induk yang lain.`
    },
    {
      petunjuk: 'Rumusnya (((x+x)*(-1+x))-(x-1)). Cari faktor yang sama.',
      jawab: `1. x + x = 2x
2. −1 + x = x − 1
3. Jadi: 2x(x − 1) − (x − 1)
4. Keluarkan (x − 1): **(x − 1)(2x − 1)**
5. Dijabarkan: 2x² − x − 2x + 1 = **2x² − 3x + 1**

Sama persis dengan rumus aslinya.`,
      bahasa: 'python',
      kode: `f = lambda x: ((x + x) * (-1 + x)) - (x - 1)
print("sama di semua titik uji:", all(f(x) == 2 * x * x - 3 * x + 1 for x in range(-100, 101)))
print("nilainya nol di x =", [x / 2 for x in range(-10, 11) if f(x / 2) == 0])`,
      keluaran: `sama di semua titik uji: True
nilainya nol di x = [0.5, 1.0]`,
      catatan: `**Program tidak menemukan "2x² − 3x + 1".** Ia menemukan rumus lain yang **nilainya sama**. Pohonnya bahkan memuat potongan yang berguna, yaitu (x − 1), dua kali.

**Dua polinom derajat 2 yang sama di tiga titik pasti sama di mana-mana.** Di sini cocok di 201 titik, jadi ini pembuktian, bukan sekadar pengujian.`
    },
    {
      petunjuk: 'Kalau pembaginya nol, kembalikan nilai yang disepakati, misalnya 1. Lalu tambahkan simbolnya di dua tempat.',
      jawab: `**Tiga tempat yang berubah:** daftar fungsi di \`pohon\`, cabang baru di \`hitung\`, dan kisaran datanya.`,
      bahasa: 'python',
      kode: `import random
r = random.Random(5)
def pohon(d):
    if d == 0 or r.random() < .25: return "x" if r.random() < .6 else r.randint(-4, 4)
    return (r.choice("+-*/"), pohon(d - 1), pohon(d - 1))
def hitung(p, x):
    if p == "x": return x
    if not isinstance(p, tuple): return p
    a, b = hitung(p[1], x), hitung(p[2], x)
    if p[0] == "/": return a / b if abs(b) > 1e-6 else 1.0        # aman terhadap nol
    return a + b if p[0] == "+" else a - b if p[0] == "-" else a * b
tulis = lambda p: str(p) if not isinstance(p, tuple) else f"({tulis(p[1])}{p[0]}{tulis(p[2])})"
ukuran = lambda p: 1 + ukuran(p[1]) + ukuran(p[2]) if isinstance(p, tuple) else 1
def cabang(p, j=()):
    yield j, p
    if isinstance(p, tuple): yield from cabang(p[1], j + (1,)); yield from cabang(p[2], j + (2,))
def ganti(p, j, b):
    if not j: return b
    q = list(p); q[j[0]] = ganti(p[j[0]], j[1:], b); return tuple(q)
DATA = [(x, (x + 3) / (x * x + 1)) for x in range(-5, 6)]
galat = lambda p: sum(abs(hitung(p, x) - y) for x, y in DATA); skor = lambda p: galat(p) + .02 * ukuran(p)
P = [pohon(3) for _ in range(400)]
for g in range(61):
    P.sort(key=skor)
    if g in (0, 5, 15, 30, 60) or galat(P[0]) < 1e-9: print(f"generasi {g:>2}: galat {galat(P[0]):.3f}  {tulis(P[0])}")
    if galat(P[0]) < 1e-9: break
    T = lambda: min(r.sample(P, 4), key=skor); baru = P[:10]
    while len(baru) < 400:
        a, b = T(), T(); c = ganti(a, r.choice(list(cabang(a)))[0], r.choice(list(cabang(b)))[1] if r.random() < .8 else pohon(2))
        if ukuran(c) <= 31: baru.append(c)
    P = baru
print("0/0 dan 5/0 menjadi", hitung(("/", 0, 0), 9), "dan", hitung(("/", 5, 0), 9))`,
      keluaran: `generasi  0: galat 5.716  (((x--3)/1)/((x+0)*4))
generasi  5: galat 3.122  (((x--3)/1)/((x+x)*x))
generasi 15: galat 1.861  (((-1/(((((1-x)*(x-3))+(x*-2))/-4)-(x+x)))/x)*(2+1))
generasi 22: galat 0.000  (((-1/((1/(x/-1))-x))/x)*(2+(1+x)))
0/0 dan 5/0 menjadi 1.0 dan 1.0`,
      catatan: `**Rumus yang dicari: (x + 3) / (x² + 1).** Tanpa pembagian, bentuk itu hanya bisa didekati di beberapa titik, tidak bisa ditemukan.

**Sederhanakan yang ditemukan:** −1 / (−1/x − x) = x / (x² + 1). Dibagi x menjadi 1 / (x² + 1), lalu dikali (3 + x). Tepat rumus yang dicari.

**Tetapi lihat x = 0.** Rumus itu memuat 1 / (x / −1), yang di x = 0 berarti dibagi nol. Hasilnya tetap benar hanya karena aturan "aman" kita kebetulan mengembalikan 1. Kalau aturannya mengembalikan 0, rumus ini salah di satu titik itu.

**Itu bahaya pembagian yang dilindungi:** GP bisa memanfaatkan aturan buatan kita untuk mencocokkan data. Tulis ulang rumusnya dengan tangan sebelum dipakai di program lain.`
    }
  ]
});
