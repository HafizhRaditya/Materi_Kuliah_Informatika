/* ============================================================
   jaringan-syaraf.js — materi Jaringan Syaraf Tiruan
   (IF21A08, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - Fausett, Fundamentals of Neural Networks
     - Haykin, Neural Networks and Learning Machines
     - Goodfellow, Bengio & Courville, Deep Learning
     - Glorot & Bengio (2010); He dkk. (2015)
     - Kingma & Ba (2015), Adam
     - Hopfield (1982); Kohonen, Self-Organizing Maps
     - Hochreiter & Schmidhuber (1997), LSTM

   Neuron, perceptron, backpropagation, dan CNN dasar sudah
   dibahas di Kecerdasan Buatan (kb-jst, kb-backpropagation,
   kb-cnn), jadi di sini tidak diulang.

   Semua contoh ditulis dengan Python murni tanpa pustaka, dan
   isi `output` disalin dari hasil eksekusinya. Percobaan di
   "Dari Proyekku" dijalankan ulang untuk catatan ini memakai
   kode dan data praktikum (sebagian dengan NumPy); percobaan
   itu bukan bagian dari tugas aslinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - RBF, BAM & ART
   - Dropout, Batch Norm, Autoencoder, GAN & Transfer
   ============================================================ */

TOPICS.push({
  id: 'jst-aturan-belajar',
  judul: 'Aturan Hebb, Perceptron & Adaline',
  kategori: 'jst',
  tag: ['hebb', 'perceptron', 'adaline', 'delta rule', 'LMS', 'bipolar', 'aturan belajar'],
  ringkas: 'Tiga aturan belajar awal untuk satu neuron: Hebb yang tidak melihat kesalahan, Perceptron yang belajar hanya saat salah, dan Adaline yang mengukur besar kesalahannya.',

  fungsi: `**Memahami dari mana ide "mengubah bobot menurut kesalahan" berasal.**

Terpakai di:

- **Dasar backpropagation** — Adaline adalah gradient descent pertama untuk neuron
- **Penapis adaptif** — peredam gema telepon memakai aturan LMS yang sama
- **Klasifikasi sederhana** — data yang bisa dipisah satu garis
- **Jaringan Hopfield** — bobotnya diisi dengan aturan Hebb`,

  feynman: {
    inti: `Tiga guru mengajar anak melempar bola ke keranjang.

**Guru pertama** hanya berkata "lakukan seperti ini", tanpa pernah melihat hasil lemparannya. **Guru kedua** melihat, dan hanya berkomentar kalau bolanya **meleset**. Begitu masuk, ia diam, walaupun bolanya nyaris memantul keluar. **Guru ketiga** selalu berkata "kurang sepuluh senti ke kiri", bahkan ketika bolanya masuk.

Guru ketiga membuat lemparan makin ke tengah. Itulah Adaline, dan gagasannya, mengoreksi **sebesar kesalahannya**, dipakai sampai jaringan saraf sekarang.`,
    istilah: [
      { awam: 'yang menyala bersama saling menguatkan', teknis: 'aturan Hebb' },
      { awam: 'bobot diubah hanya saat jawabannya salah', teknis: 'aturan Perceptron' },
      { awam: 'bobot diubah sebesar selisihnya', teknis: 'delta rule (LMS)' },
      { awam: 'masukan memakai -1 dan 1', teknis: 'bipolar' },
      { awam: 'bisa dipisah satu garis lurus', teknis: 'terpisah linear' }
    ],
    uji: [
      'Kenapa Hebb gagal belajar AND dengan masukan 0 dan 1?',
      'Apa bedanya kesalahan yang dipakai Perceptron dan Adaline?',
      'Kenapa ketiganya gagal pada XOR?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menjalankan ketiga aturan dengan tangan untuk satu epoch dan menjelaskan perbedaan hasilnya.',
    alat: ['Tabel data latih', 'Kalkulator atau Python', 'Kertas untuk mencatat bobot'],
    langkah: [
      { judul: 'Ubah ke bipolar',
        isi: `Ganti 0 dengan -1 pada masukan dan target. Masukan 0 membuat bobotnya tidak berubah sama sekali.` },
      { judul: 'Tambahkan bias',
        isi: `Anggap ada satu masukan tambahan yang selalu bernilai 1.` },
      { judul: 'Hitung masukan bersih',
        isi: `Jumlahkan bobot kali masukan. Perceptron melihat tandanya, Adaline melihat nilainya.` },
      { judul: 'Ubah bobotnya',
        isi: `Hebb: tambah x·t. Perceptron: tambah laju·t·x hanya kalau salah. Adaline: tambah laju·(t - y)·x.` },
      { judul: 'Tentukan kapan berhenti',
        isi: `Perceptron berhenti saat satu epoch tanpa salah. Adaline berhenti saat perubahan bobotnya kecil.` }
    ],
    cek: [
      'Masukan dan target memakai -1 dan 1',
      'Bias ikut diperbarui',
      'Ada batas epoch untuk data yang tidak terpisah linear',
      'Laju Adaline diuji supaya bobotnya tidak meledak'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kesalahan sebelum dan sesudah ambang',

  konsep: `
**Aturan Hebb (1949)**

w baru = w lama + x·t. Tidak ada kesalahan yang dihitung, cukup sekali lewat. Ia bekerja baik kalau pola masukannya saling tegak lurus, dan sering gagal kalau tidak.

**Perceptron (Rosenblatt, 1958)**

Keluarannya tanda dari masukan bersih. Kalau salah, bobotnya digeser ke arah jawaban yang benar.

**Teorema konvergensi**: kalau datanya terpisah linear, Perceptron pasti berhenti dalam jumlah langkah terbatas. Kalau tidak, bobotnya akan **berayun selamanya**.

**Adaline (Widrow & Hoff, 1960)**

Kesalahan dihitung dari masukan bersih, **sebelum** diberi ambang: t - y. Karena itu fungsinya mulus dan bisa diturunkan, dan aturannya persis gradient descent pada galat kuadrat.

- Ia terus memperbaiki walaupun tandanya sudah benar
- Ia tetap menuju jawaban galat kuadrat terkecil walaupun datanya tidak terpisah
- Lajunya punya batas atas; lewat dari situ bobotnya meledak

**Batas bersama**

Ketiganya menarik satu garis lurus (atau bidang). XOR membutuhkan lapis tersembunyi, yang dibahas di topik Backpropagation.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Perceptron: belajar hanya kalau tandanya salah
if tanda(net(w, x)) != y:
    w = [a + laju * y * b for a, b in zip(w, (1, *x))]

# Adaline: selalu belajar, sebesar selisihnya
g = y - net(w, x)              # galat SEBELUM ambang
w = [a + laju * g * b for a, b in zip(w, (1, *x))]`,
      penjelasan: `
**Bagian 1**: AND dan OR dipelajari ketiganya. Hebb cukup satu lewat. Perceptron berhenti di epoch 3, sedangkan Adaline mendekati bobot 0,5 yang meminimalkan galat kuadrat. Pada XOR tidak ada yang bisa: bobotnya berakhir di sekitar nol dan benar 2 dari 4.

**Bagian 2**: AND dengan masukan 0/1 dan target 0/1 membuat Hebb hanya belajar dari satu baris (1,1). Baris lain dikali nol, jadi hasilnya benar 1 dari 4.

**Bagian 3**: pada data yang terpisah, Adaline sedikit lebih baik di titik baru (98,7% dibanding 98,3%), dan kasus terburuknya juga lebih baik. Perceptron berhenti di garis pertama yang kebetulan benar.

**Bagian 4**: laju 0,8 membuat bobotnya 47,8 miliar setelah 30 epoch. Laju 0,5 sudah menyimpang dari 0,5 yang benar.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Hebb, Perceptron, dan Adaline: tiga aturan
# belajar untuk satu neuron.
# ============================================
import random

X = [(1, 1), (1, -1), (-1, 1), (-1, -1)]
T = {"AND": (1, -1, -1, -1), "OR": (1, 1, 1, -1),
     "XOR": (-1, 1, 1, -1)}
net = lambda w, x: w[0] + sum(a * b for a, b in zip(w[1:], x))
tanda = lambda v: 1 if v >= 0 else -1


def hebb(X, t):
    w = [0.0] * (len(X[0]) + 1)
    for x, y in zip(X, t):
        w = [a + y * b for a, b in zip(w, (1, *x))]
    return w, 1


def perceptron(X, t, laju=0.1, maks=100):
    w = [0.0] * (len(X[0]) + 1)
    for e in range(1, maks + 1):
        salah = 0
        for x, y in zip(X, t):
            if tanda(net(w, x)) != y:
                salah += 1
                w = [a + laju * y * b for a, b in zip(w, (1, *x))]
        if not salah:
            return w, e
    return w, maks


def adaline(X, t, laju=0.05, maks=100):
    w = [0.0] * (len(X[0]) + 1)
    for _ in range(maks):
        for x, y in zip(X, t):
            g = y - net(w, x)              # galat SEBELUM ambang
            w = [a + laju * g * b for a, b in zip(w, (1, *x))]
    return w, maks


benar = lambda w, X, t: sum(tanda(net(w, x)) == y
                            for x, y in zip(X, t))
print("1) Gerbang logika bipolar")
for g, t in T.items():
    for n, f in (("Hebb", hebb), ("Perceptron", perceptron),
                 ("Adaline", adaline)):
        w, e = f(X, t)
        print(f"  {g:<4}{n:<11}: {benar(w, X, t)}/4 benar, epoch"
              f" {e:3}, w = {[round(v, 2) for v in w]}")

print("\n2) Hebb dengan masukan 0/1 gagal pada AND")
X01 = [(1, 1), (1, 0), (0, 1), (0, 0)]
w, _ = hebb(X01, (1, 0, 0, 0))
print(f"  target 0/1: w = {w}, benar"
      f" {sum((net(w, x) > 0) == bool(y) for x, y in zip(X01, (1, 0, 0, 0)))}/4")

print("\n3) Letak garis pemisah: data terpisah, 200 titik uji")
r = random.Random(3)


def titik(n):
    d = []
    while len(d) < n:
        x = (r.uniform(-1, 1), r.uniform(-1, 1))
        if abs(x[0] + x[1]) > 0.3:
            d.append((x, tanda(x[0] + x[1])))
    return d


hp, ha = [], []
for _ in range(50):
    d, u = titik(20), titik(200)
    A, t = zip(*d)
    U, tu = zip(*u)
    hp.append(benar(perceptron(A, t)[0], U, tu) / 200)
    ha.append(benar(adaline(A, t)[0], U, tu) / 200)
print(f"  Perceptron {sum(hp) / 50:.1%} (terburuk {min(hp):.1%})")
print(f"  Adaline    {sum(ha) / 50:.1%} (terburuk {min(ha):.1%})")

print("\n4) Laju Adaline terlalu besar")
for a in (0.05, 0.2, 0.5, 0.8):
    w, _ = adaline(X, T["OR"], a, 30)
    print(f"  laju {a:<4}: bobot terbesar {max(map(abs, w)):.3g}")`
  },

  output: `1) Gerbang logika bipolar
  AND Hebb       : 4/4 benar, epoch   1, w = [-2.0, 2.0, 2.0]
  AND Perceptron : 4/4 benar, epoch   3, w = [-0.1, 0.1, 0.1]
  AND Adaline    : 4/4 benar, epoch 100, w = [-0.5, 0.49, 0.47]
  OR  Hebb       : 4/4 benar, epoch   1, w = [2.0, 2.0, 2.0]
  OR  Perceptron : 4/4 benar, epoch   3, w = [0.1, 0.1, 0.1]
  OR  Adaline    : 4/4 benar, epoch 100, w = [0.5, 0.51, 0.53]
  XOR Hebb       : 2/4 benar, epoch   1, w = [0.0, 0.0, 0.0]
  XOR Perceptron : 2/4 benar, epoch 100, w = [0.0, 0.0, 0.0]
  XOR Adaline    : 2/4 benar, epoch 100, w = [-0.0, 0.03, 0.05]

2) Hebb dengan masukan 0/1 gagal pada AND
  target 0/1: w = [1.0, 1.0, 1.0], benar 1/4

3) Letak garis pemisah: data terpisah, 200 titik uji
  Perceptron 98.3% (terburuk 91.0%)
  Adaline    98.7% (terburuk 92.5%)

4) Laju Adaline terlalu besar
  laju 0.05: bobot terbesar 0.526
  laju 0.2 : bobot terbesar 0.643
  laju 0.5 : bobot terbesar 1.5
  laju 0.8 : bobot terbesar 4.78e+10`,

  proyek: [
    {
      nama: 'Perceptron dan Adaline pada data iris (praktikum Kecerdasan Buatan)',
      isi: `Praktikum iris-ku langsung memakai jaringan empat lapis. Untuk catatan ini kucoba satu neuron saja, dengan 80 data latih dan 20 data uji per pasangan jenis, 20 pembagian acak, paling lama 100 epoch:

| Pasangan | Perceptron | Adaline |
|---|---|---|
| setosa dan versicolor | 99,8% | 100% |
| versicolor dan virginica | 93,2% (terburuk 70%) | 95,5% (terburuk 85%) |

Untuk pasangan pertama, Perceptron selesai dalam 2 sampai 3 epoch: kedua jenisnya memang terpisah oleh garis lurus.

Untuk pasangan kedua, median epoch-nya 100, artinya ia **tidak pernah berhenti sendiri**. Bobotnya masih berayun ketika kupaksa berhenti, jadi hasil akhirnya bergantung pada kapan dihentikan. Itu sebabnya terburuknya 70%. Adaline lebih tenang karena ia menuju satu titik.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai masukan 0 dan 1 untuk Hebb.',
      kenapa: 'Bobot untuk masukan bernilai 0 tidak pernah berubah.',
      benar: 'Ubah ke bipolar.'
    },
    {
      salah: 'Menunggu Perceptron berhenti pada data yang tumpang tindih.',
      kenapa: 'Bobotnya berayun tanpa akhir.',
      benar: 'Beri batas epoch, atau simpan bobot terbaik (algoritma saku).'
    },
    {
      salah: 'Menghitung galat Adaline sesudah ambang.',
      kenapa: 'Itu kembali menjadi Perceptron.',
      benar: 'Pakai selisih target dengan masukan bersihnya.'
    },
    {
      salah: 'Menyalahkan laju belajar saat XOR gagal.',
      kenapa: 'Tidak ada garis lurus yang memisahkannya, berapa pun lajunya.',
      benar: 'Tambah lapis tersembunyi.'
    }
  ],

  analogi: `Bayangkan **menyetel gitar**.

Hebb seperti memutar kunci menurut catatan lama tanpa mendengarkan. Perceptron mendengarkan, tetapi hanya memutar kalau nadanya terdengar sumbang, lalu berhenti begitu "cukup enak". Adaline memakai alat penala dengan **jarum**: ia terus memutar sedikit demi sedikit sampai jarumnya tepat di tengah. Kalau putarannya terlalu besar, jarumnya bolak-balik dan senarnya bisa putus.`,

  latihan: [
    'Kerjakan satu epoch Perceptron untuk gerbang NAND bipolar dengan bobot awal nol dan laju 1.',
    'Cari laju Adaline terbesar yang masih stabil untuk gerbang OR, dengan ketelitian 0,05.',
    'Tambahkan algoritma saku pada Perceptron, lalu uji pada data yang tumpang tindih.',
    'Tunjukkan dengan empat pertidaksamaan bahwa XOR tidak punya garis pemisah.'
  ],
  kunci: [
    {
      petunjuk: 'NAND bernilai −1 hanya saat kedua masukannya 1. Setiap kali salah, tambahkan target × masukan ke bobotnya.',
      jawab: `Urutan bobotnya (bias, w₁, w₂). Masukan bersih nol dianggap +1.

| Masukan | Target | Bersih | Keluaran | Bobot baru |
|---|---|---|---|---|
| (1, 1) | −1 | 0 | +1, salah | (−1, −1, −1) |
| (1, −1) | 1 | −1 | −1, salah | (0, 0, −2) |
| (−1, 1) | 1 | −2 | −1, salah | (1, −1, −1) |
| (−1, −1) | 1 | 3 | +1, benar | (1, −1, −1) |`,
      bahasa: 'python',
      kode: `X = [(1, 1), (1, -1), (-1, 1), (-1, -1)]; T = [-1, 1, 1, 1]; w = [0, 0, 0]
for epoch in (1, 2):
    salah = 0
    for x, t in zip(X, T):
        n = w[0] + w[1] * x[0] + w[2] * x[1]
        if (1 if n >= 0 else -1) != t: salah += 1; w = [w[0] + t, w[1] + t * x[0], w[2] + t * x[1]]
    print(f"epoch {epoch}: {salah} kesalahan, bobot {w}")`,
      keluaran: `epoch 1: 3 kesalahan, bobot [1, -1, -1]
epoch 2: 0 kesalahan, bobot [1, -1, -1]`,
      catatan: `**Setelah satu epoch, bobotnya sudah benar.** Epoch kedua hanya memastikan tidak ada lagi yang salah.

**Periksa artinya:** 1 − x₁ − x₂. Hasilnya negatif hanya kalau keduanya 1. Bobotnya kebalikan dari AND, dan itu masuk akal.`
    },
    {
      petunjuk: 'Naikkan lajunya sedikit demi sedikit. Yang tidak stabil terlihat dari bobot yang terus membesar.',
      bahasa: 'python',
      kode: `X = [(1, 1, 1), (1, 1, -1), (1, -1, 1), (1, -1, -1)]; T = [1, 1, 1, -1]        # angka pertama untuk bias
def adaline(laju, epoch=300):
    w = [0.0] * 3
    for _ in range(epoch):
        for x, t in zip(X, T):
            g = t - sum(a * b for a, b in zip(w, x)); w = [a + laju * g * b for a, b in zip(w, x)]
            if max(map(abs, w)) > 1e6: return None, w
    return sum((1 if sum(a * b for a, b in zip(w, x)) >= 0 else -1) == t for x, t in zip(X, T)), w
stabil = 0
for k in range(1, 21):
    benar, w = adaline(k * .05)
    if benar is not None: stabil = k * .05
    if k in (1, 4, 8, 12, 13, 14, 16): print(f"laju {k * .05:.2f}: " + ("meledak" if benar is None else f"stabil, {benar}/4 benar, bobot {[round(v, 2) for v in w]}"))
print(f"terbesar yang masih stabil: {stabil:.2f} | batas teorinya 2/|x|^2 = {2 / 3:.3f}")`,
      keluaran: `laju 0.05: stabil, 4/4 benar, bobot [0.5, 0.51, 0.53]
laju 0.20: stabil, 4/4 benar, bobot [0.5, 0.57, 0.64]
laju 0.40: stabil, 4/4 benar, bobot [0.5, 0.75, 1.0]
laju 0.60: stabil, 3/4 benar, bobot [0.5, 2.0, 3.5]
laju 0.65: stabil, 3/4 benar, bobot [0.5, 7.0, 13.5]
laju 0.70: meledak
laju 0.80: meledak
terbesar yang masih stabil: 0.65 | batas teorinya 2/|x|^2 = 0.667`,
      catatan: `**Dari mana batasnya:** satu langkah mengubah galat sebuah data menjadi (1 − laju × |x|²) kalinya. Di sini |x|² = 1 + 1 + 1 = 3. Supaya tidak membesar, laju × 3 harus kurang dari 2, jadi lajunya di bawah 0,667.

**Stabil belum tentu baik.** Pada laju besar, bobotnya bergoyang jauh dari jawaban terbaik (0,5; 0,5; 0,5), karena setiap data menariknya kuat-kuat ke arahnya sendiri. Pada 0,6 bahkan satu dari empat jawabannya salah. Pilihan yang wajar jauh di bawah batas itu.`
    },
    {
      petunjuk: 'Simpan bobot terbaik yang pernah ditemui di "saku". Bobot yang sedang dilatih boleh terus berayun.',
      bahasa: 'python',
      kode: `import random
r = random.Random(1)
def data(n): return [((1, r.gauss(k * .8, 1), r.gauss(k * .8, 1)), k) for k in (r.choice((-1, 1)) for _ in range(n))]
latih, uji = data(100), data(2000); tanda = lambda w, x: 1 if sum(a * b for a, b in zip(w, x)) >= 0 else -1
benar = lambda w, D: sum(tanda(w, x) == t for x, t in D) / len(D)
w = [0.0] * 3; saku, nilai = w, 0; jejak = []
for epoch in range(60):
    for x, t in latih:
        if tanda(w, x) != t: w = [a + .1 * t * b for a, b in zip(w, x)]
    if benar(w, latih) > nilai: saku, nilai = w[:], benar(w, latih)
    jejak.append(benar(w, latih))
print("Perceptron, ketepatan latih di 10 epoch terakhir:", [f"{v:.0%}" for v in jejak[-10:]])
print(f"bobot terakhir: latih {benar(w, latih):.0%}, uji {benar(w, uji):.1%}"); print(f"bobot di saku : latih {nilai:.0%}, uji {benar(saku, uji):.1%}")`,
      keluaran: `Perceptron, ketepatan latih di 10 epoch terakhir: ['90%', '88%', '72%', '73%', '74%', '77%', '79%', '79%', '87%', '88%']
bobot terakhir: latih 88%, uji 84.4%
bobot di saku : latih 90%, uji 86.2%`,
      catatan: `**Baris pertama menunjukkan masalahnya:** pada data yang tumpang tindih, Perceptron tidak pernah berhenti. Berhenti di epoch 57 atau 58 bisa memberi hasil yang berbeda jauh.

**Saku tidak mengubah cara belajarnya.** Ia hanya mengingat yang terbaik. Biayanya: satu kali pemeriksaan seluruh data latih setiap epoch.

**Prinsip yang sama dipakai di jaringan besar:** simpan bobot dengan galat **validasi** terbaik, bukan yang terakhir.`
    },
    {
      petunjuk: 'Tulis syarat untuk keempat titiknya. Lalu jumlahkan dua yang harus positif, dan dua yang harus negatif.',
      jawab: `Untuk XOR bipolar, bobot b, w₁, w₂ harus memenuhi:

| Titik | Target | Syarat |
|---|---|---|
| (1, 1) | −1 | b + w₁ + w₂ < 0 |
| (−1, −1) | −1 | b − w₁ − w₂ < 0 |
| (1, −1) | +1 | b + w₁ − w₂ ≥ 0 |
| (−1, 1) | +1 | b − w₁ + w₂ ≥ 0 |

1. Jumlahkan dua yang pertama: 2b < 0, jadi **b negatif**
2. Jumlahkan dua yang terakhir: 2b ≥ 0, jadi **b tidak negatif**

Keduanya tidak mungkin benar bersamaan. **Tidak ada bobot yang memenuhi keempatnya.** ∎

**Kenapa pembuktian ini lebih kuat daripada mencoba:** melatih 100 epoch dan gagal hanya menunjukkan bahwa pelatihannya gagal. Ini menunjukkan bahwa bobotnya **memang tidak ada**.

**Jalan keluarnya: tambahkan masukan ketiga, x₁ × x₂.** Dengan itu, bobot (0, 0, 0, −1) langsung benar. Lapis tersembunyi mempelajari masukan tambahan seperti itu sendiri.`
    }
  ]
});

TOPICS.push({
  id: 'jst-inisialisasi',
  judul: 'Fungsi Aktivasi & Inisialisasi Bobot',
  kategori: 'jst',
  tag: ['inisialisasi', 'xavier', 'he', 'relu', 'vanishing gradient', 'sigmoid', 'simetri'],
  ringkas: 'Sinyal yang melewati banyak lapis bisa padam atau meledak; topik ini membahas aktivasi, inisialisasi Xavier dan He, serta kenapa bobot awal tidak boleh sama.',

  fungsi: `**Membuat jaringan dalam bisa mulai belajar.**

Terpakai di:

- **Jaringan banyak lapis** — tanpa ini lapis depan nyaris tidak berubah
- **Mendiagnosis pelatihan yang diam** — ruginya tidak turun sejak awal
- **Memilih aktivasi** — ReLU, tanh, atau sigmoid
- **Memahami pengaturan bawaan pustaka** — kenapa ada "glorot" dan "he"`,

  feynman: {
    inti: `Sepuluh orang berbaris dan membisikkan pesan. Kalau setiap orang mengulang **separuh lebih pelan**, orang kesepuluh tidak mendengar apa-apa. Kalau setiap orang **dua kali lebih keras**, ujungnya jeritan yang pecah.

Agar pesannya sampai, setiap orang harus mengulang dengan kekuatan yang **kira-kira sama**.

Di jaringan saraf, kekuatan itu ditentukan oleh besar bobot awal. Ada satu syarat lagi: orang-orangnya harus **berbeda sejak awal**. Kalau semua bobot sama persis, semua neuron belajar hal yang sama selamanya, dan tiga neuron tidak lebih berguna daripada satu.`,
    istilah: [
      { awam: 'koreksi mengecil sampai hampir nol', teknis: 'vanishing gradient' },
      { awam: 'koreksi membesar tak terkendali', teknis: 'exploding gradient' },
      { awam: 'bobot awal bervarians 1/n', teknis: 'inisialisasi Xavier (Glorot)' },
      { awam: 'bobot awal bervarians 2/n untuk ReLU', teknis: 'inisialisasi He' },
      { awam: 'semua neuron identik karena awalnya sama', teknis: 'masalah simetri' }
    ],
    uji: [
      'Kenapa sigmoid membuat lapis depan sulit belajar walau sinyal majunya terlihat baik?',
      'Kenapa ReLU membutuhkan varians dua kali lipat?',
      'Apa akibatnya kalau semua bobot awal diisi 0,5?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih pasangan aktivasi dan inisialisasi, lalu memeriksa apakah sinyal dan gradiennya sehat.',
    alat: ['Jaringan beberapa lapis', 'Python', 'Catatan simpangan baku tiap lapis'],
    langkah: [
      { judul: 'Pilih aktivasi lapis tersembunyi',
        isi: `ReLU sebagai titik awal. Tanh untuk jaringan kecil atau berulang. Hindari sigmoid di lapis tersembunyi yang dalam.` },
      { judul: 'Pasangkan inisialisasinya',
        isi: `ReLU dengan He, tanh dengan Xavier.` },
      { judul: 'Pilih aktivasi keluaran menurut tugasnya',
        isi: `Sigmoid untuk ya/tidak, softmax untuk banyak kelas, tanpa aktivasi untuk angka.` },
      { judul: 'Ukur satu kali lewat',
        isi: `Sebelum melatih, hitung simpangan baku keluaran tiap lapis. Seharusnya tidak menyusut atau membesar ribuan kali.` },
      { judul: 'Ukur gradiennya',
        isi: `Lakukan hal sama untuk gradien. Lapis pertama jangan jutaan kali lebih kecil daripada lapis terakhir.` }
    ],
    cek: [
      'Bobot awal acak, bukan nol atau sama',
      'Bias boleh nol',
      'Inisialisasi cocok dengan aktivasinya',
      'Simpangan baku tiap lapis tetap dalam satu atau dua orde'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — sinyal maju dan gradien mundur di jaringan sepuluh lapis',

  konsep: `
**Kenapa gradien memudar**

Saat mundur, gradien di setiap lapis dikali turunan aktivasi dan bobotnya. Turunan sigmoid paling besar 0,25, jadi sepuluh lapis mengalikannya dengan paling banyak 0,25¹⁰, kira-kira sepersejuta.

**Aktivasi**

- **Sigmoid** — keluaran 0 sampai 1; gradiennya mudah memudar; bagus untuk keluaran ya/tidak
- **Tanh** — keluaran -1 sampai 1, berpusat di nol; tetap bisa jenuh
- **ReLU** — max(0, x); turunannya 1 di sisi positif; murah. Kelemahannya: neuron yang selalu negatif mati dan tidak belajar lagi
- **Leaky ReLU, GELU** — varian yang tidak benar-benar nol di sisi negatif

**Menjaga varians**

Kalau satu neuron menjumlahkan n masukan dengan bobot bervarians s², varians keluarannya kira-kira n·s² kali varians masukan. Supaya tetap, s² = 1/n. Itulah gagasan Xavier; rumus lengkapnya memakai 2/(n masuk + n keluar).

ReLU membuang separuh sinyalnya, jadi variansnya digandakan: s² = 2/n. Itulah He.

**Obat tambahan**

- **Normalisasi batch atau lapis** — menyamakan sebaran tiap lapis selama pelatihan
- **Sambungan pintas (ResNet)** — memberi jalan langsung bagi gradien
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for akt, nama, s in (
        ("tanh", "Xavier", math.sqrt(1 / N)),
        ("relu", "He", math.sqrt(2 / N))):
    w = [[r.gauss(0, s) for _ in range(N)] for _ in range(N)]`,
      penjelasan: `
**Bagian 2**, sinyal melewati 10 lapis:

- **tanh, bobot 0,01**: sinyalnya tinggal 10⁻¹². Jaringannya bisu
- **tanh, bobot 1**: sinyal majunya penuh, tetapi gradiennya membesar menjadi 160
- **tanh, Xavier**: sinyal 0,20 dan gradien 0,29. Sehat
- **sigmoid, Xavier**: sinyal majunya **terlihat baik** (0,12), tetapi gradiennya 5,8 × 10⁻⁷. Lapis pertama nyaris tidak belajar
- **relu, Xavier**: menyusut menjadi 0,018; dengan **He** bertahan di 0,59

Baris sigmoid menunjukkan kenapa keduanya perlu diukur. Kalau hanya melihat sinyal maju, masalahnya tidak ketahuan.

**Bagian 3**: dengan semua bobot awal 0,5, ketiga neuron tersembunyi tetap **persis sama** setelah 3.000 epoch. Jaringannya bekerja seperti satu neuron, dan (1,1) dijawab 0,66 padahal seharusnya 0. Dengan bobot acak XOR selesai.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Aktivasi dan inisialisasi: sinyal yang mati
# atau meledak di jaringan 10 lapis.
# ============================================
import math
import random

N, LAPIS = 40, 10
f = {"sigmoid": lambda v: 1 / (1 + math.exp(-max(-60, min(60, v)))),
     "tanh": math.tanh, "relu": lambda v: max(0.0, v)}
turunan = {"sigmoid": lambda y: y * (1 - y),
           "tanh": lambda y: 1 - y * y,
           "relu": lambda y: 1.0 if y > 0 else 0.0}


def simpangan(v):
    m = sum(v) / len(v)
    return math.sqrt(sum((a - m) ** 2 for a in v) / len(v))


def jalan(akt, s, seed=1):
    """Sinyal maju, lalu gradien mundur; bobot ~ N(0, s^2)."""
    r = random.Random(seed)
    x = [r.gauss(0, 1) for _ in range(N)]
    W, H = [], []
    for _ in range(LAPIS):
        w = [[r.gauss(0, s) for _ in range(N)] for _ in range(N)]
        x = [f[akt](sum(a * b for a, b in zip(k, x))) for k in w]
        W.append(w)
        H.append(x)
    g = [r.gauss(0, 1) for _ in range(N)]
    for w, h in zip(reversed(W), reversed(H)):
        d = [a * turunan[akt](b) for a, b in zip(g, h)]
        g = [sum(w[i][j] * d[i] for i in range(N)) for j in range(N)]
    return simpangan(H[0]), simpangan(H[-1]), simpangan(g)


print("1) Turunan terbesar tiap aktivasi, dan pangkat 10-nya")
for n, m in (("sigmoid", 0.25), ("tanh", 1.0), ("relu", 1.0)):
    print(f"  {n:<8}: {m}  -> {m ** 10:.1e}")

print("\n2) Sebaran keluaran lapis 1 dan 10, serta gradien di lapis 1")
print("  aktivasi  bobot awal     lapis 1    lapis 10   gradien")
for akt, nama, s in (
        ("tanh", "0,01", 0.01), ("tanh", "1", 1.0),
        ("tanh", "Xavier", math.sqrt(1 / N)),
        ("sigmoid", "Xavier", math.sqrt(1 / N)),
        ("relu", "Xavier", math.sqrt(1 / N)),
        ("relu", "He", math.sqrt(2 / N))):
    h = [jalan(akt, s, k) for k in range(5)]
    a, b, g = (sorted(v)[2] for v in zip(*h))
    print(f"  {akt:<9} {nama:<11} {a:10.1e} {b:10.1e} {g:10.1e}")

print("\n3) Semua bobot awal sama: neuron tidak pernah berbeda")
D = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)]
sig = f["sigmoid"]


def xor(awal, seed, tersembunyi=3, epoch=3000, laju=1.0):
    r = random.Random(seed)
    a = lambda: r.uniform(-1, 1) if awal == "acak" else 0.5
    W = [[a() for _ in range(3)] for _ in range(tersembunyi)]
    V = [a() for _ in range(tersembunyi + 1)]
    for _ in range(epoch):
        for x, t in D:
            x = (*x, 1)
            h = [sig(sum(p * q for p, q in zip(w, x))) for w in W]
            y = sig(sum(p * q for p, q in zip(V, h + [1])))
            dy = (t - y) * y * (1 - y)
            for i, w in enumerate(W):
                dh = dy * V[i] * h[i] * (1 - h[i])
                W[i] = [p + laju * dh * q for p, q in zip(w, x)]
            V = [p + laju * dy * q for p, q in zip(V, h + [1])]
    o = []
    for x, t in D:
        h = [sig(sum(p * q for p, q in zip(w, (*x, 1)))) for w in W]
        o.append(sig(sum(p * q for p, q in zip(V, h + [1]))))
    return o, W


o, W = xor("sama", 0)
print("  sama  :", [round(v, 2) for v in o],
      " ketiga neuron identik:", W[0] == W[1] == W[2])
o, W = xor("acak", 0)
print("  acak  :", [round(v, 2) for v in o])`
  },

  output: `1) Turunan terbesar tiap aktivasi, dan pangkat 10-nya
  sigmoid : 0.25  -> 9.5e-07
  tanh    : 1.0  -> 1.0e+00
  relu    : 1.0  -> 1.0e+00

2) Sebaran keluaran lapis 1 dan 10, serta gradien di lapis 1
  aktivasi  bobot awal     lapis 1    lapis 10   gradien
  tanh      0,01           6.2e-02    1.0e-12    1.2e-12
  tanh      1              9.3e-01    9.1e-01    1.6e+02
  tanh      Xavier         6.2e-01    2.0e-01    2.9e-01
  sigmoid   Xavier         2.1e-01    1.2e-01    5.8e-07
  relu      Xavier         5.8e-01    1.8e-02    2.1e-02
  relu      He             8.2e-01    5.9e-01    6.7e-01

3) Semua bobot awal sama: neuron tidak pernah berbeda
  sama  : [0.04, 0.66, 0.66, 0.66]  ketiga neuron identik: True
  acak  : [0.03, 0.98, 0.98, 0.02]`,

  proyek: [
    {
      nama: 'Bobot awal XOR: acak dari mana? (praktikum Kecerdasan Buatan)',
      isi: `Kelas backpropagation praktikumku mengisi bobot awal dengan np.random.rand, yang menghasilkan angka **0 sampai 1**. Semuanya positif. Aku penasaran apakah rentang simetris -1 sampai 1 lebih baik.

Untuk catatan ini kujalankan 100 titik awal per baris, dengan laju 0,1, paling lama 1.000 epoch, dan berhenti saat jumlah galat kuadrat di bawah 0,01:

| Neuron tersembunyi | Awal 0 sampai 1 | Awal -1 sampai 1 |
|---|---|---|
| 2 (seperti praktikum) | 87 berhasil | 60 berhasil |
| 3 | 95 | 99 |
| 4 | 77 | 96 |

Dugaanku salah untuk jaringan praktikum: dengan 2 neuron, awal yang semuanya positif justru **lebih sering berhasil**. Baru mulai 3 neuron rentang simetris menang. Semua bobot 0,5 gagal, seperti pada contoh di atas.

Dua hal yang kuambil: aturan umum tetap perlu diuji pada jaringan sekecil ini, dan menambah satu neuron tersembunyi, dari 2 menjadi 3, menolong pada kedua rentang.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengisi semua bobot dengan nol.',
      kenapa: 'Semua neuron mendapat gradien yang sama, atau tidak mendapat gradien sama sekali.',
      benar: 'Isi acak; hanya bias yang boleh nol.'
    },
    {
      salah: 'Memakai sigmoid di semua lapis jaringan dalam.',
      kenapa: 'Gradien lapis depan memudar jutaan kali.',
      benar: 'Pakai ReLU, sigmoid hanya di keluaran.'
    },
    {
      salah: 'Memakai Xavier untuk ReLU.',
      kenapa: 'Sinyalnya menyusut di setiap lapis.',
      benar: 'Pakai He.'
    },
    {
      salah: 'Menganggap pelatihan yang diam berarti laju belajarnya kurang besar.',
      kenapa: 'Penyebabnya bisa inisialisasi atau aktivasi.',
      benar: 'Ukur sinyal dan gradien tiap lapis dulu.'
    }
  ],

  analogi: `Bayangkan **pipa air** yang melewati sepuluh rumah.

Kalau setiap sambungan bocor sedikit, rumah terakhir kering. Kalau setiap sambungan memasang pompa, pipa ujungnya pecah. Tukang yang baik memilih diameter supaya tekanan yang keluar **sama dengan yang masuk**. Dan di setiap rumah, keran-kerannya diarahkan ke tempat berbeda, sebab tiga keran di atas satu ember sama gunanya dengan satu keran.`,

  latihan: [
    'Hitung varians bobot He untuk lapis dengan 256 masukan, lalu simpangan bakunya.',
    'Tambahkan leaky ReLU (kemiringan 0,1) ke program. Inisialisasi mana yang paling cocok?',
    'Ubah LAPIS menjadi 30 untuk tanh dan Xavier. Berapa gradien di lapis pertama?',
    'Isi semua bobot 0,5 lalu tambahkan derau sangat kecil, 0,001. Apakah simetrinya pecah?'
  ],
  kunci: [
    {
      petunjuk: 'Varians He = 2 / banyak masukan. Simpangan baku adalah akarnya.',
      jawab: `- Varians = 2 / 256 = **0,0078**
- Simpangan baku = √0,0078125 = **0,088**`,
      bahasa: 'python',
      kode: `import math, random
r = random.Random(1); s = math.sqrt(2 / 256); x = [r.gauss(0, 1) for _ in range(256)]
h = [sum(r.gauss(0, s) * v for v in x) for _ in range(4000)]; relu = [max(0, v) for v in h]
print(f"simpangan baku {s:.4f} | rata-rata kuadrat sebelum {sum(v * v for v in x) / 256:.2f}, sesudah ReLU {sum(v * v for v in relu) / 4000:.2f}")`,
      keluaran: 'simpangan baku 0.0884 | rata-rata kuadrat sebelum 0.95, sesudah ReLU 0.99',
      catatan: `**Rata-rata kuadratnya hampir tetap,** dan itulah tujuannya: sinyal tidak mengecil dan tidak membesar.

**Makin banyak masukannya, makin kecil bobotnya.** Menjumlahkan 256 angka acak menghasilkan sesuatu yang besar, jadi setiap bobotnya harus dikecilkan.`
    },
    {
      petunjuk: 'ReLU membuang separuh sinyal. Leaky ReLU membiarkan sedikit yang negatif lewat. Jadi pengalinya sedikit di bawah 2.',
      jawab: 'Varians yang tepat: **2 / ((1 + 0,1²) × n)** = 1,98 / n. Hampir sama dengan He.',
      bahasa: 'python',
      kode: `import math, random
N, LAPIS = 40, 10
def jalan(akt, s, seed):
    r = random.Random(seed); x = [r.gauss(0, 1) for _ in range(N)]; W, H = [], []
    f = (lambda v: max(0.0, v)) if akt == "relu" else (lambda v: v if v > 0 else .1 * v); d = 0 if akt == "relu" else .1
    for _ in range(LAPIS): w = [[r.gauss(0, s) for _ in range(N)] for _ in range(N)]; x = [f(sum(a * b for a, b in zip(k, x))) for k in w]; W.append(w); H.append(x)
    g = [r.gauss(0, 1) for _ in range(N)]
    for w, h in zip(W[::-1], H[::-1]): e = [a * (1 if b > 0 else d) for a, b in zip(g, h)]; g = [sum(w[i][j] * e[i] for i in range(N)) for j in range(N)]
    rms = lambda v: math.sqrt(sum(a * a for a in v) / N); return rms(H[-1]), rms(g), sum(v == 0 for v in H[-1]) / N
for akt in ("relu", "leaky"):
    for nama, c in (("Xavier 1/n", 1), ("He 2/n", 2), ("1,98/n", 1.98)):
        h = [jalan(akt, math.sqrt(c / N), k) for k in range(15)]; a, b, m = (sorted(v)[7] for v in zip(*h)); print(f"{akt:<6} {nama:<11}: keluaran lapis 10 {a:.3f}, gradien lapis 1 {b:.3f}, neuron yang diam {m:.0%}")`,
      keluaran: `relu   Xavier 1/n : keluaran lapis 10 0.022, gradien lapis 1 0.020, neuron yang diam 45%
relu   He 2/n     : keluaran lapis 10 0.720, gradien lapis 1 0.639, neuron yang diam 45%
relu   1,98/n     : keluaran lapis 10 0.684, gradien lapis 1 0.608, neuron yang diam 45%
leaky  Xavier 1/n : keluaran lapis 10 0.025, gradien lapis 1 0.023, neuron yang diam 0%
leaky  He 2/n     : keluaran lapis 10 0.794, gradien lapis 1 0.730, neuron yang diam 0%
leaky  1,98/n     : keluaran lapis 10 0.755, gradien lapis 1 0.694, neuron yang diam 0%`,
      catatan: `**He, atau 1,98/n, paling cocok.** Bedanya dengan He biasa tidak terasa.

**Keuntungan leaky ada di kolom terakhir:** tidak ada neuron yang benar-benar diam. Pada ReLU, sekitar separuhnya bernilai nol untuk satu masukan, dan kalau sebuah neuron nol untuk **semua** masukan, ia tidak akan pernah belajar lagi.

**Kalau kemiringannya bukan 0,1,** pakai rumus umumnya: 2 / ((1 + a²) n). Di PyTorch, \`kaiming_normal_(w, a=0.1)\`.`
    },
    {
      petunjuk: 'Setiap lapis mengecilkan gradiennya sedikit. Pada 10 lapis tersisa 0,29. Bagaimana pada 30?',
      bahasa: 'python',
      kode: `import math, random
def jalan(L, seed, N=40):
    r = random.Random(seed); s = math.sqrt(1 / N); x = [r.gauss(0, 1) for _ in range(N)]; W, H = [], []
    for _ in range(L): w = [[r.gauss(0, s) for _ in range(N)] for _ in range(N)]; x = [math.tanh(sum(a * b for a, b in zip(k, x))) for k in w]; W.append(w); H.append(x)
    g = [r.gauss(0, 1) for _ in range(N)]
    for w, h in zip(W[::-1], H[::-1]): d = [a * (1 - b * b) for a, b in zip(g, h)]; g = [sum(w[i][j] * d[i] for i in range(N)) for j in range(N)]
    q = lambda v: math.sqrt(sum(a * a for a in v) / N); return q(H[-1]), q(g)
for L in (5, 10, 30, 60): h = [jalan(L, k) for k in range(9)]; a, g = (sorted(v)[4] for v in zip(*h)); print(f"{L:>2} lapis: keluaran {a:.3f}, gradien di lapis pertama {g:.3f}")`,
      keluaran: ` 5 lapis: keluaran 0.319, gradien di lapis pertama 0.303
10 lapis: keluaran 0.217, gradien di lapis pertama 0.288
30 lapis: keluaran 0.152, gradien di lapis pertama 0.086
60 lapis: keluaran 0.089, gradien di lapis pertama 0.032`,
      catatan: `**Mengecil, tetapi tidak hilang.** Bandingkan dengan sigmoid, yang pada sepuluh lapis saja sudah tinggal sepersejuta.

**Kenapa tetap mengecil walaupun memakai Xavier:** Xavier menganggap tanh berperilaku seperti garis lurus. Padahal turunannya selalu sedikit di bawah 1. Kekurangan kecil itu dikalikan 30 kali.

**Kenapa tidak lebih buruk:** makin dalam, sinyalnya makin kecil, dan di dekat nol tanh hampir lurus. Jadi pengecilannya makin lama makin lambat.

**Untuk jaringan yang jauh lebih dalam,** inisialisasi saja tidak cukup. Yang dipakai: sambungan pintas dan normalisasi.`
    },
    {
      petunjuk: 'Perbedaan sekecil apa pun membuat gradien setiap neuron sedikit berbeda. Apakah perbedaan itu membesar atau menghilang?',
      bahasa: 'python',
      kode: `import math, random
D = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)]; sig = lambda v: 1 / (1 + math.exp(-v))
def xor(derau, epoch, laju=1.0, seed=3, catat=()):
    r = random.Random(seed); a = lambda: .5 + r.uniform(-derau, derau); W = [[a() for _ in range(3)] for _ in range(3)]; V = [a() for _ in range(4)]
    for e in range(epoch + 1):
        if e in catat: print(f"  epoch {e:>5}: beda terbesar antarneuron {max(abs(p - q) for u in W for v in W for p, q in zip(u, v)):.4f}, keluaran {[round(maju(W, V, x)[1], 2) for x, _ in D]}")
        for x, t in D:
            h, y = maju(W, V, x); d = (y - t) * y * (1 - y); g = [d * V[i] * h[i] * (1 - h[i]) for i in range(3)]
            V = [v - laju * d * k for v, k in zip(V, h + [1])]; W = [[w - laju * g[i] * k for w, k in zip(W[i], (*x, 1))] for i in range(3)]
def maju(W, V, x): h = [sig(sum(w * k for w, k in zip(b, (*x, 1)))) for b in W]; return h, sig(sum(v * k for v, k in zip(V, h + [1])))
print("derau 0"); xor(0, 10_000, catat=(0, 10_000)); print("derau 0,001"); xor(.001, 10_000, catat=(0, 1000, 10_000)); print("derau 0,1"); xor(.1, 3000, catat=(0, 1000, 3000))`,
      keluaran: `derau 0
  epoch     0: beda terbesar antarneuron 0.0000, keluaran [0.81, 0.83, 0.83, 0.85]
  epoch 10000: beda terbesar antarneuron 0.0000, keluaran [0.02, 0.66, 0.66, 0.66]
derau 0,001
  epoch     0: beda terbesar antarneuron 0.0012, keluaran [0.81, 0.83, 0.83, 0.85]
  epoch  1000: beda terbesar antarneuron 0.0759, keluaran [0.13, 0.64, 0.64, 0.68]
  epoch 10000: beda terbesar antarneuron 0.5311, keluaran [0.02, 0.66, 0.66, 0.66]
derau 0,1
  epoch     0: beda terbesar antarneuron 0.1182, keluaran [0.82, 0.84, 0.84, 0.86]
  epoch  1000: beda terbesar antarneuron 3.6258, keluaran [0.13, 0.61, 0.69, 0.6]
  epoch  3000: beda terbesar antarneuron 5.4511, keluaran [0.02, 0.98, 0.98, 0.03]`,
      catatan: `**Pecah, tetapi tidak berguna.** Bedanya memang tumbuh, dari 0,001 menjadi 0,5. Namun setelah 10.000 epoch keluarannya masih sama buruknya dengan derau 0: tiga masukan dijawab 0,66.

**Kenapa:** selama bedanya masih kecil, ketiga neuron bergerak bersama ke dataran yang sama. Di dataran itu gradiennya hampir nol, jadi beda yang kecil tidak sempat berkembang menjadi tugas yang berbeda. Aku lanjutkan sampai 40.000 epoch pun hasilnya tetap.

**Dengan derau 0,1, soalnya langsung selesai.** Jadi syaratnya bukan sekadar "tidak persis sama". Bobot awalnya harus **cukup** berbeda, dan itulah alasan ukuran acaknya diatur dengan rumus seperti Xavier dan He.`
    }
  ]
});

TOPICS.push({
  id: 'jst-pengoptimal',
  judul: 'Pengoptimal: Momentum, Adam & Berhenti Dini',
  kategori: 'jst',
  tag: ['SGD', 'momentum', 'adam', 'rmsprop', 'laju belajar', 'early stopping', 'batch'],
  ringkas: 'Cara melangkah menuruni galat memengaruhi kecepatan belajar; topik ini membandingkan SGD, momentum, RMSProp, dan Adam, lalu membahas kapan pelatihan harus dihentikan.',

  fungsi: `**Melatih jaringan lebih cepat dan berhenti sebelum ia menghafal.**

Terpakai di:

- **Semua pelatihan jaringan saraf** — setiap pustaka meminta pilihan pengoptimal
- **Menyetel laju belajar** — angka pertama yang patut dicoba
- **Menghemat waktu** — berhenti saat validasi tidak membaik
- **Membaca kurva pelatihan** — latih turun, validasi naik`,

  feynman: {
    inti: `Kamu menuruni parit yang **curam di kiri-kanan** tetapi **landai ke depan**. Kalau melangkah mengikuti kemiringan, kamu bolak-balik menabrak dinding dan hampir tidak maju.

**Momentum** seperti bola yang menggelinding: gerakan kiri-kanan saling menghapus, sedangkan gerakan ke depan menumpuk. **Adam** seperti memakai langkah berbeda untuk tiap arah: pendek di arah yang curam, panjang di arah yang landai.

Setelah sampai di bawah, ada pertanyaan lain: kapan **berhenti**? Belajar terlalu lama membuat jaringan menghafal goresan di lantai paritnya.`,
    istilah: [
      { awam: 'turun menurut kemiringan saat ini', teknis: 'SGD' },
      { awam: 'kecepatan yang menumpuk dari langkah sebelumnya', teknis: 'momentum' },
      { awam: 'langkah disesuaikan untuk tiap bobot', teknis: 'laju adaptif (RMSProp, Adam)' },
      { awam: 'berhenti saat nilai validasi tidak membaik', teknis: 'early stopping' },
      { awam: 'banyak contoh yang dipakai per langkah', teknis: 'ukuran batch' }
    ],
    uji: [
      'Kenapa SGD lambat di parit yang sempit?',
      'Apa yang diingat momentum, dan apa yang diingat RMSProp?',
      'Kenapa bobot terbaik harus disimpan, bukan bobot terakhir?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih pengoptimal, menyetel lajunya, dan memasang berhenti dini dengan benar.',
    alat: ['Data latih dan validasi', 'Python', 'Grafik galat per epoch'],
    langkah: [
      { judul: 'Mulai dari Adam',
        isi: `Laju 0,001 adalah titik awal yang umum untuk jaringan besar. Untuk jaringan kecil sering perlu lebih besar.` },
      { judul: 'Coba laju berkelipatan sepuluh',
        isi: `0,1, 0,01, dan 0,001. Ambil yang terbesar yang masih stabil.` },
      { judul: 'Catat dua kurva',
        isi: `Simpan galat latih dan validasi di setiap epoch.` },
      { judul: 'Pasang berhenti dini',
        isi: `Simpan bobot setiap kali validasi membaik. Berhenti kalau tidak membaik selama beberapa epoch.` },
      { judul: 'Kembalikan bobot terbaik',
        isi: `Pakai bobot yang disimpan, lalu ukur sekali pada data uji.` }
    ],
    cek: [
      'Beberapa laju belajar dibandingkan',
      'Kurva latih dan validasi digambar bersama',
      'Bobot terbaik dikembalikan setelah berhenti',
      'Data uji tidak dipakai untuk menentukan kapan berhenti'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — empat cara melangkah di parit yang sama',

  konsep: `
**SGD**

w = w - laju × gradien. Laju dibatasi oleh arah yang **paling curam**; akibatnya arah yang landai bergerak sangat lambat. Perbandingan kecuraman itu disebut bilangan kondisi.

**Momentum**

Simpan kecepatan m = 0,9·m + gradien, lalu melangkah menurut m. Arah yang konsisten dipercepat sampai kira-kira 10 kali lipat; arah yang berganti tanda saling meniadakan.

**RMSProp**

Simpan rata-rata kuadrat gradien tiap bobot, lalu bagi langkahnya dengan akarnya. Panjang langkah jadi mirip di semua arah. Karena itu langkahnya **tidak mengecil sendiri** di dekat dasar.

**Adam**

Gabungan keduanya, ditambah koreksi untuk langkah-langkah awal saat rata-ratanya masih mendekati nol.

**Ukuran batch**

Batch besar memberi gradien lebih tenang, dengan derau mengecil menurut akar ukurannya, tetapi langkah per epoch-nya lebih sedikit.

**Regularisasi**

- **Berhenti dini** — paling murah
- **Dropout** — matikan sebagian neuron secara acak saat melatih, sehingga tidak ada yang bisa diandalkan sendirian
- **Peluruhan bobot** — bobot ditarik ke nol sedikit demi sedikit
- **Augmentasi** — buat variasi data latih
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Adam: arah yang konsisten (m) dibagi besar goyangannya (v)
m[i] = 0.9 * m[i] + 0.1 * g
v[i] = 0.999 * v[i] + 0.001 * g * g
w[i] -= laju * m[i] / (1 - 0.9 ** t) / (
    math.sqrt(v[i] / (1 - 0.999 ** t)) + 1e-8)`,
      penjelasan: `
**Bagian 1**: parit yang 100 kali lebih curam di satu arah.

- **SGD** baru sampai pada laju 0,019, setelah 283 langkah. Sedikit lebih besar, 0,021, langsung meledak
- **Momentum** dengan laju 0,01 cukup 94 langkah
- **RMSProp** dengan laju tetap tidak pernah sampai: langkahnya tidak mengecil, jadi ia berputar di sekitar dasar. Lajunya perlu diturunkan seiring waktu
- **Adam** paling cepat di sini, 80 langkah dengan laju 0,5. Dengan 0,1 butuh 234

**Bagian 2**: hanya 12 data latih. Galat latih turun terus sampai 0,043, tetapi galat validasi terendah ada di epoch 320 lalu naik menjadi 0,296. Bobot yang disimpan di epoch 320 memberi galat uji 0,121, **separuh** dari 0,245 di akhir.

**Bagian 3**: batch 32 menghasilkan 313 langkah per epoch, dan derau gradiennya kira-kira seperenam dari batch 1.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Pengoptimal: SGD, momentum, RMSProp, Adam;
# lalu berhenti dini pada data berderau.
# ============================================
import math
import random


def lembah(w):
    """Parit sempit: 100 kali lebih curam di arah kedua."""
    return 0.5 * (w[0] ** 2 + 100 * w[1] ** 2)


grad = lambda w: [w[0], 100 * w[1]]


def optimasi(cara, laju, langkah=300, awal=(10.0, 1.0)):
    w, m, v = list(awal), [0.0, 0.0], [0.0, 0.0]
    for t in range(1, langkah + 1):
        for i, g in enumerate(grad(w)):
            if cara == "SGD":
                w[i] -= laju * g
            elif cara == "momentum":
                m[i] = 0.9 * m[i] + g
                w[i] -= laju * m[i]
            elif cara == "RMSProp":
                v[i] = 0.9 * v[i] + 0.1 * g * g
                w[i] -= laju * g / (math.sqrt(v[i]) + 1e-8)
            else:
                m[i] = 0.9 * m[i] + 0.1 * g
                v[i] = 0.999 * v[i] + 0.001 * g * g
                w[i] -= laju * m[i] / (1 - 0.9 ** t) / (
                    math.sqrt(v[i] / (1 - 0.999 ** t)) + 1e-8)
        if lembah(w) < 1e-3:
            return t, lembah(w)
        if abs(w[1]) > 1e6:
            return None, float("inf")
    return None, lembah(w)


print("1) Langkah sampai rugi < 0,001 (maks 300)")
for c, L in (("SGD", (0.001, 0.01, 0.019, 0.021)),
             ("momentum", (0.001, 0.01)),
             ("RMSProp", (0.1, 0.5)), ("Adam", (0.1, 0.5))):
    for a in L:
        t, r = optimasi(c, a)
        ket = f"{t} langkah" if t else (
            "meledak" if r == float("inf") else f"belum, rugi {r:.3g}")
        print(f"  {c:<9} laju {a:<6}: {ket}")


def data(n, r):
    d = []
    for _ in range(n):
        x = r.uniform(-1, 1)
        d.append((x, math.sin(3 * x) + r.gauss(0, 0.3)))
    return d


r = random.Random(5)
latih, val, uji = data(12, r), data(60, r), data(500, r)
H = 20
A = [r.gauss(0, 3) for _ in range(H)]
B = [r.gauss(0, 2) for _ in range(H)]
V = [r.gauss(0, 0.1) for _ in range(H)]


def maju(x):
    h = [math.tanh(a * x + b) for a, b in zip(A, B)]
    return h, sum(v * k for v, k in zip(V, h))


mse = lambda d: sum((maju(x)[1] - y) ** 2 for x, y in d) / len(d)
print("\n2) 20 neuron, 12 data latih: kapan berhenti?")
print("  epoch   latih  validasi")
catat, terbaik = [], (9, 0, None)
for e in range(1, 6001):
    for x, y in latih:
        h, o = maju(x)
        g = 0.02 * (y - o)
        for i in range(H):
            d = g * V[i] * (1 - h[i] ** 2)
            V[i] += g * h[i]
            A[i] += d * x
            B[i] += d
    if e % 10 == 0:
        m = mse(val)
        if m < terbaik[0]:
            terbaik = (m, e, (A[:], B[:], V[:]))
    if e in (10, 50, 200, 1000, 6000):
        print(f"  {e:5}  {mse(latih):.3f}    {mse(val):.3f}")
akhir = mse(uji)
A, B, V = terbaik[2]
print(f"  terbaik di epoch {terbaik[1]}: uji {mse(uji):.3f};"
      f" di epoch 6000: uji {akhir:.3f}")

print("\n3) Ukuran batch: langkah per epoch untuk 10.000 data")
for b in (1, 32, 256, 10000):
    print(f"  batch {b:5}: {math.ceil(10000 / b):5} langkah,"
          f" derau gradien 1/{math.sqrt(b):.0f}")`
  },

  output: `1) Langkah sampai rugi < 0,001 (maks 300)
  SGD       laju 0.001 : belum, rugi 27.4
  SGD       laju 0.01  : belum, rugi 0.12
  SGD       laju 0.019 : 283 langkah
  SGD       laju 0.021 : meledak
  momentum  laju 0.001 : belum, rugi 0.0773
  momentum  laju 0.01  : 94 langkah
  RMSProp   laju 0.1   : belum, rugi 0.126
  RMSProp   laju 0.5   : belum, rugi 3.16
  Adam      laju 0.1   : 234 langkah
  Adam      laju 0.5   : 80 langkah

2) 20 neuron, 12 data latih: kapan berhenti?
  epoch   latih  validasi
     10  0.153    0.149
     50  0.104    0.113
    200  0.090    0.093
   1000  0.071    0.112
   6000  0.043    0.296
  terbaik di epoch 320: uji 0.121; di epoch 6000: uji 0.245

3) Ukuran batch: langkah per epoch untuk 10.000 data
  batch     1: 10000 langkah, derau gradien 1/1
  batch    32:   313 langkah, derau gradien 1/6
  batch   256:    40 langkah, derau gradien 1/16
  batch 10000:     1 langkah, derau gradien 1/100`,

  proyek: [
    {
      nama: 'Iris: apakah perlu 656.703 bobot? (praktikum Kecerdasan Buatan)',
      isi: `Jaringan iris praktikumku berlapis 1000-500-300-3 dan dilatih dengan Adam 50 epoch untuk 150 bunga. Untuk catatan ini kutulis ulang jaringannya dengan NumPy dan kubandingkan dengan dua jaringan kecil. Data distandarkan, batch 16, 10 pembagian acak yang sama:

| Jaringan | Bobot | Benar, rata-rata |
|---|---|---|
| tanpa lapis tersembunyi | 15 | 92,7% |
| 8 neuron tersembunyi | 67 | 96,0% |
| 1000-500-300 | 656.703 | 95,3% |

Dengan 30 bunga uji, selisih 96,0% dan 95,3% kurang dari satu bunga, jadi keduanya **setara**. Yang jelas: hampir sepuluh ribu kali lebih banyak bobot tidak memberi keuntungan.

Lajunya lebih berpengaruh. Untuk jaringan 8 neuron, rata-rata 20 pembagian setelah 50 epoch:

- Adam 0,01: 96,3%; Adam 0,001: 82,0%
- SGD 0,1: 95,7%; SGD 0,001: 50,2%

Adam dengan laju bawaan 0,001 belum selesai belajar dalam 50 epoch pada jaringan sekecil ini. Jaringan yang besar menutupi kekurangan itu, dan mungkin karena itulah praktikumnya tetap berhasil.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai laju bawaan tanpa mencoba yang lain.',
      kenapa: 'Bisa belum selesai belajar, atau malah meledak.',
      benar: 'Coba tiga nilai berkelipatan sepuluh.'
    },
    {
      salah: 'Menghentikan dini tetapi memakai bobot terakhir.',
      kenapa: 'Bobot terakhir sudah melewati titik terbaiknya.',
      benar: 'Simpan dan kembalikan bobot terbaik.'
    },
    {
      salah: 'Menentukan kapan berhenti dengan data uji.',
      kenapa: 'Nilai ujinya menjadi terlalu optimistis.',
      benar: 'Pakai data validasi yang terpisah.'
    },
    {
      salah: 'Menambah lapis saat hasilnya kurang bagus.',
      kenapa: 'Masalahnya sering ada di laju atau data.',
      benar: 'Mulai dari jaringan kecil dan perbesar kalau galat latihnya masih tinggi.'
    }
  ],

  analogi: `Bayangkan **belajar naik sepeda** menuruni gang sempit.

Pemula membelokkan setang setiap kali mendekati tembok, jadi jalannya zig-zag. Setelah punya **kecepatan**, sepedanya lebih lurus sendiri: itulah momentum. Pesepeda yang mahir membelokkan setang sedikit di gang sempit dan bebas di jalan lebar: itulah laju yang menyesuaikan. Dan semua orang perlu tahu kapan harus **mengerem**.`,

  latihan: [
    'Turunkan laju RMSProp menjadi 0,1 / akar(t). Apakah sekarang ia sampai?',
    'Hitung dengan tangan dua langkah momentum untuk f(w) = w², w awal 1, laju 0,1.',
    'Tambahkan peluruhan bobot 0,001 pada bagian 2. Apakah galat validasi di epoch 6000 membaik?',
    'Kurva validasimu naik-turun tajam setiap epoch. Sebutkan dua penyebab dan cara memeriksanya.'
  ],
  kunci: [
    {
      petunjuk: 'Langkah RMSProp panjangnya hampir tetap, sebesar lajunya. Kalau lajunya mengecil, langkahnya ikut mengecil.',
      bahasa: 'python',
      kode: `import math
def rmsprop(laju, langkah=300, awal=(10.0, 1.0)):
    w, v = list(awal), [0.0, 0.0]; rugi = lambda: .5 * (w[0] ** 2 + 100 * w[1] ** 2); capai = None
    for t in range(1, langkah + 1):
        for i, g in enumerate((w[0], 100 * w[1])): v[i] = .9 * v[i] + .1 * g * g; w[i] -= laju(t) * g / (math.sqrt(v[i]) + 1e-8)
        if rugi() < 1e-3 and capai is None: capai = t
    return capai, rugi(), w
for nama, f in (("0,1 tetap", lambda t: .1), ("0,1 / akar(t)", lambda t: .1 / math.sqrt(t)), ("0,5 / akar(t)", lambda t: .5 / math.sqrt(t)), ("1 / akar(t)", lambda t: 1 / math.sqrt(t))):
    for n in (300, 5000): c, r, w = rmsprop(f, n); print(f"{nama:<14} {n:>4} langkah: rugi akhir {r:.2g}, posisi {[round(x, 3) for x in w]}, " + (f"mencapai < 0,001 di langkah {c}" if c else "belum sampai"))`,
      keluaran: `0,1 tetap       300 langkah: rugi akhir 0.13, posisi [0.05, 0.05], belum sampai
0,1 tetap      5000 langkah: rugi akhir 0.13, posisi [0.05, 0.05], belum sampai
0,1 / akar(t)   300 langkah: rugi akhir 19, posisi [6.207, -0.003], belum sampai
0,1 / akar(t)  5000 langkah: rugi akhir 2.5e-05, posisi [0.001, -0.001], mencapai < 0,001 di langkah 2371
0,5 / akar(t)   300 langkah: rugi akhir 0.01, posisi [0.014, 0.014], belum sampai
0,5 / akar(t)  5000 langkah: rugi akhir 0.00063, posisi [0.004, 0.004], mencapai < 0,001 di langkah 3147
1 / akar(t)     300 langkah: rugi akhir 0.041, posisi [-0.028, -0.028], mencapai < 0,001 di langkah 42
1 / akar(t)    5000 langkah: rugi akhir 0.0025, posisi [-0.007, -0.007], mencapai < 0,001 di langkah 42`,
      catatan: `**Sampai, tetapi baru di langkah 2.371.** Dalam 300 langkah belum: jarak yang bisa ditempuh hanya sekitar 0,1 × 2√300 = 3,5, padahal titik awalnya berjarak 10.

**Awal yang lebih besar lebih cepat melintasi dasar,** misalnya 1 / √t di langkah 42. Namun sesudah itu ia masih melompat-lompat, dan ruginya baru turun pelan bersama lajunya.

**Yang diselesaikan oleh penurunan laju adalah goyangannya.** Dengan laju tetap 0,1, posisinya terus melompat di sekitar dasar dan ruginya tidak pernah menjadi kecil, berapa pun langkahnya.

**Dua hal yang harus seimbang:** jumlah semua langkah harus cukup untuk sampai, dan langkah terakhirnya harus cukup kecil untuk berhenti.`
    },
    {
      petunjuk: 'Gradiennya 2w. Kecepatan baru = 0,9 × kecepatan lama + gradien.',
      jawab: `| Langkah | Gradien 2w | Kecepatan m | w baru |
|---|---|---|---|
| mulai | | 0 | 1 |
| 1 | 2 | 0,9 × 0 + 2 = 2 | 1 − 0,1 × 2 = **0,8** |
| 2 | 1,6 | 0,9 × 2 + 1,6 = 3,4 | 0,8 − 0,1 × 3,4 = **0,46** |`,
      bahasa: 'python',
      kode: `w, m, b = 1.0, 0.0, 1.0; A, B = [], []
for _ in range(30): m = .9 * m + 2 * w; w -= .1 * m; b -= .1 * 2 * b; A.append(round(w, 2)); B.append(round(b, 2))
print("momentum :", A[:12]); print("tanpa    :", B[:12]); print("setelah 30 langkah:", A[-1], "lawan", B[-1])`,
      keluaran: `momentum : [0.8, 0.46, 0.06, -0.31, -0.58, -0.71, -0.68, -0.52, -0.27, 0.0, 0.25, 0.43]
tanpa    : [0.8, 0.64, 0.51, 0.41, 0.33, 0.26, 0.21, 0.17, 0.13, 0.11, 0.09, 0.07]
setelah 30 langkah: 0.04 lawan 0.0`,
      catatan: `**Tanpa momentum, langkah kedua hanya sampai 0,64.** Momentum sudah membawanya ke 0,46.

**Lalu lihat baris pertama seterusnya:** ia melewati nol, sampai ke nilai negatif, lalu berbalik. Seperti bola yang menggelinding ke dasar mangkuk, ia tidak langsung berhenti.

**Pada mangkuk yang bulat, momentum tidak menolong.** Kegunaannya baru terasa di parit yang sempit dan panjang, tempat langkah biasa hanya memantul dari dinding ke dinding.`
    },
    {
      petunjuk: 'Setiap langkah, kurangi bobotnya sedikit ke arah nol. Tambahkan 0,001 × bobot ke gradiennya.',
      bahasa: 'python',
      kode: `import math, random
r = random.Random(5); data = lambda n: [(x, math.sin(3 * x) + r.gauss(0, .3)) for x in (r.uniform(-1, 1) for _ in range(n))]
latih, val, uji = data(12), data(60), data(500); H = 20
AWAL = [r.gauss(0, 3) for _ in range(H)], [r.gauss(0, 2) for _ in range(H)], [r.gauss(0, .1) for _ in range(H)]
def latihan(decay, epoch=6000, laju=.02):
    A, B, V = (v[:] for v in AWAL); q = random.Random(1); hasil = {}; urut = latih[:]
    def maju(x): h = [math.tanh(a * x + b) for a, b in zip(A, B)]; return h, sum(v * k for v, k in zip(V, h))
    for e in range(1, epoch + 1):
        q.shuffle(urut)
        for x, y in urut:
            h, p = maju(x); g = p - y
            for i in range(H): d = g * V[i] * (1 - h[i] ** 2); V[i] -= laju * (g * h[i] + decay * V[i]); A[i] -= laju * (d * x + decay * A[i]); B[i] -= laju * (d + decay * B[i])
        if e in (200, 1000, 6000): hasil[e] = [round(sum((maju(x)[1] - y) ** 2 for x, y in D) / len(D), 3) for D in (latih, val)]
    return hasil, math.sqrt(sum(v * v for k in (A, B, V) for v in k))
for d in (0, .001, .01): h, b = latihan(d); print(f"peluruhan {d:<5}: " + ", ".join(f"epoch {e} latih {a:.3f} validasi {c:.3f}" for e, (a, c) in h.items()) + f" | besar bobot {b:.1f}")`,
      keluaran: `peluruhan 0    : epoch 200 latih 0.081 validasi 0.100, epoch 1000 latih 0.070 validasi 0.115, epoch 6000 latih 0.040 validasi 0.359 | besar bobot 19.4
peluruhan 0.001: epoch 200 latih 0.082 validasi 0.100, epoch 1000 latih 0.075 validasi 0.097, epoch 6000 latih 0.078 validasi 0.105 | besar bobot 6.7
peluruhan 0.01 : epoch 200 latih 0.092 validasi 0.108, epoch 1000 latih 0.140 validasi 0.134, epoch 6000 latih 0.140 validasi 0.122 | besar bobot 3.2`,
      catatan: `**Bandingkan kolom validasi di epoch 6000.** Dengan peluruhan, kenaikannya lebih kecil atau hilang. Galat latihnya sedikit lebih besar, dan memang itu harganya.

**Kenapa bekerja:** lekukan yang tajam butuh bobot yang besar. Kalau bobotnya terus ditarik ke nol, lekukan yang hanya mengikuti derau tidak sepadan lagi.

**Berhenti dini tetap lebih murah.** Validasi terbaiknya ada di sekitar epoch 200–400, tanpa perlu peluruhan. Keduanya bisa dipakai bersama.

**Biasanya bias tidak diluruhkan.** Di sini ikut diluruhkan supaya programnya pendek.`
    },
    {
      petunjuk: 'Naik-turun bisa berasal dari pelatihannya, atau dari pengukurannya.',
      jawab: `**1. Laju belajar terlalu besar.** Bobotnya melompat bolak-balik di atas dasar lembah.

- *Memeriksanya:* bagi lajunya dengan 10. Kalau kurvanya menjadi halus, itu sebabnya
- *Tanda lainnya:* galat **latih** juga naik-turun

**2. Data validasinya terlalu sedikit.** Dengan 50 contoh, satu jawaban yang berubah menggeser akurasinya 2%.

- *Memeriksanya:* ukur dua kali dengan bobot yang **sama**, pada dua bagian validasi yang berbeda. Kalau hasilnya jauh berbeda, pengukurannya yang goyah
- *Tanda lainnya:* galat latihnya turun mulus

**Dua kemungkinan lain:**

- **Batch terlalu kecil**, sehingga gradiennya berisik. Perbesar batch-nya, lalu lihat
- **Masih ada yang acak saat validasi.** Lupa \`model.eval()\`, sehingga dropout tetap menyala. Jalankan validasi dua kali tanpa melatih: hasilnya harus **persis** sama

**Mulai dari yang terakhir,** karena paling cepat diperiksa dan paling sering terjadi.`
    }
  ]
});

TOPICS.push({
  id: 'jst-kohonen',
  judul: 'Jaringan Bersaing: SOM Kohonen & LVQ',
  kategori: 'jst',
  tag: ['SOM', 'kohonen', 'LVQ', 'kompetitif', 'peta fitur', 'topologi', 'prototipe'],
  ringkas: 'Neuron yang bersaing mewakili data tanpa backpropagation; topik ini membahas peta Kohonen untuk melihat struktur data dan LVQ untuk klasifikasi dengan contoh wakil.',

  fungsi: `**Memetakan data berdimensi banyak ke bidang datar, atau mewakilinya dengan sedikit contoh.**

Terpakai di:

- **Segmentasi pelanggan** — melihat kelompok yang berdekatan
- **Peta warna dan tekstur** — menyusun yang mirip berdampingan
- **Pemantauan mesin** — keadaan normal dan menyimpang di peta yang sama
- **Klasifikasi di perangkat kecil** — LVQ hanya menyimpan beberapa wakil`,

  feynman: {
    inti: `Di sebuah pasar malam kosong, para pedagang boleh memilih tempat. Datang pembeli yang mencari jagung. Pedagang yang dagangannya **paling mirip** jagung maju, lalu mengubah dagangannya agar lebih mirip lagi. Tetangga lapaknya ikut menyesuaikan sedikit.

Setelah ribuan pembeli, tanpa ada yang mengatur, pasarnya rapi: makanan di satu sudut, mainan di sudut lain, dan di antaranya permen berbentuk mainan.

Itulah SOM. Pemenangnya belajar, **tetangganya ikut belajar**, dan karena itulah yang mirip berakhir berdekatan.`,
    istilah: [
      { awam: 'neuron yang paling mirip dengan masukan', teknis: 'best matching unit (BMU)' },
      { awam: 'tetangga pemenang ikut berubah', teknis: 'fungsi ketetanggaan' },
      { awam: 'yang mirip berdekatan di peta', teknis: 'pelestarian topologi' },
      { awam: 'wakil berlabel yang ditarik atau didorong', teknis: 'learning vector quantization (LVQ)' },
      { awam: 'neuron yang tidak pernah menang', teknis: 'neuron mati' }
    ],
    uji: [
      'Apa jadinya SOM kalau tetangganya tidak ikut belajar?',
      'Kenapa jangkauan tetangga dibuat besar dulu, lalu mengecil?',
      'Apa beda SOM dan LVQ dalam memakai label?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa melatih SOM kecil, membaca petanya, dan memilih banyak wakil untuk LVQ.',
    alat: ['Data yang sudah diskalakan', 'Python', 'Kisi neuron dua dimensi'],
    langkah: [
      { judul: 'Samakan skala fitur',
        isi: `Pemenang ditentukan oleh jarak, jadi fitur berangka besar akan mendominasi.` },
      { judul: 'Tentukan ukuran kisi',
        isi: `Mulai dari kisi kecil, misalnya 8 × 8. Terlalu kecil memaksa hal berbeda berbagi tempat.` },
      { judul: 'Latih dengan jangkauan yang mengecil',
        isi: `Awalnya separuh kisi ikut berubah, akhirnya hampir hanya pemenangnya.` },
      { judul: 'Tandai petanya',
        isi: `Letakkan contoh yang kamu kenal, lalu lihat siapa berdekatan dengan siapa.` },
      { judul: 'Lanjutkan dengan LVQ kalau ada label',
        isi: `Beri label pada wakilnya, lalu haluskan batasnya dengan aturan tarik dan dorong.` }
    ],
    cek: [
      'Fitur sudah berskala sama',
      'Beda bobot antartetangga mengecil setelah dilatih',
      'Banyak wakil LVQ cukup untuk bentuk kelasnya',
      'Hasil dibandingkan dengan cara sederhana seperti tetangga terdekat'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — pemenang menarik tetangganya, wakil yang salah didorong menjauh',

  konsep: `
**Belajar kompetitif**

Tidak ada galat yang disebar mundur. Untuk setiap masukan, dicari neuron dengan bobot paling dekat, lalu bobot itu digeser mendekati masukannya.

**SOM (Kohonen)**

w = w + laju × h × (x - w), dengan h bernilai 1 di pemenang dan mengecil menurut jarak **di kisi**, bukan jarak di data.

- **Fase penataan** — jangkauan dan laju besar; peta disusun kasar
- **Fase penghalusan** — jangkauan kecil; setiap neuron menyesuaikan diri

Kalau h hanya untuk pemenang, SOM berubah menjadi k-means yang belajar satu per satu, dan letak di kisi tidak punya arti.

**Membaca peta dengan hati-hati**

Posisi mutlak tidak bermakna: dilatih ulang, petanya bisa terbalik atau terputar. Yang bermakna adalah siapa bertetangga dengan siapa. Jarak di kisi juga tidak sebanding dengan jarak di data; untuk itu gambar beda bobot antartetangga (**U-matrix**).

**LVQ**

Setiap wakil punya label. Wakil terdekat **ditarik** kalau labelnya benar, dan **didorong** kalau salah. Hasilnya klasifikasi tetangga terdekat dengan sedikit sekali contoh yang disimpan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# LVQ: tarik wakil yang labelnya benar, dorong yang salah
i = min(range(len(W)), key=lambda i: jarak(W[i][0], x))
w, k = W[i]
s = a if k == y else -a
W[i] = ([p + s * (q - p) for p, q in zip(w, x)], k)`,
      penjelasan: `
**Bagian 1**: sebelum dilatih, neuron bertetangga berbeda rata-rata 0,672; sesudahnya 0,152. Lihat petanya: kuning, jingga, dan merah berjajar di baris bawah; biru dan toska berdekatan di atas; putih dan hitam di sisi yang berseberangan. Tidak ada yang memberi tahu bahwa jingga berada di antara merah dan kuning.

**Bagian 2**: setiap kelas terdiri dari **dua gumpalan** yang bersilangan, seperti XOR.

- **1 wakil per kelas** gagal: 51,6%, sama dengan menebak. Satu titik tidak bisa mewakili dua tempat
- **2 wakil** naik dari 74,3% menjadi 97,7%
- **4 wakil** tidak lebih baik lagi: 97,4%

Banyak wakil harus mengikuti bentuk kelasnya, bukan sebanyak mungkin.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Jaringan bersaing: peta Kohonen (SOM) dan LVQ.
# ============================================
import math
import random

r = random.Random(2)
WARNA = {"merah": (1, 0, 0), "jingga": (1, .5, 0),
         "kuning": (1, 1, 0), "hijau": (0, 1, 0),
         "toska": (0, 1, 1), "biru": (0, 0, 1),
         "ungu": (.6, 0, 1), "putih": (1, 1, 1), "hitam": (0, 0, 0)}
S = 8
jarak = lambda a, b: sum((p - q) ** 2 for p, q in zip(a, b))
peta = {(i, j): [r.random() for _ in range(3)]
        for i in range(S) for j in range(S)}
menang = lambda x: min(peta, key=lambda k: jarak(peta[k], x))


def topologi():
    """Rata-rata beda bobot antarneuron yang bersebelahan."""
    d = [math.sqrt(jarak(peta[i, j], peta[i + a, j + b]))
         for i, j in peta for a, b in ((0, 1), (1, 0))
         if (i + a, j + b) in peta]
    return sum(d) / len(d)


print("1) SOM 8 x 8 belajar dari warna acak")
print(f"  beda antartetangga sebelum: {topologi():.3f}")
LANGKAH = 3000
for t in range(LANGKAH):
    x = [r.random() for _ in range(3)]
    laju = 0.5 * (1 - t / LANGKAH) + 0.01
    sig = 4 * (1 - t / LANGKAH) + 0.5
    c = menang(x)
    for k, w in peta.items():
        h = math.exp(-((k[0] - c[0]) ** 2 + (k[1] - c[1]) ** 2)
                     / (2 * sig * sig))
        if h > 0.01:
            peta[k] = [a + laju * h * (b - a) for a, b in zip(w, x)]
print(f"  beda antartetangga sesudah: {topologi():.3f}")
letak = {n: menang(v) for n, v in WARNA.items()}
for i in range(S):
    b = ["."] * S
    for n, (p, q) in letak.items():
        if p == i:
            b[q] = n[:3]
    print("  " + " ".join(f"{v:<3}" for v in b))


def lvq(data, awal, laju=0.1, epoch=30):
    W = [(list(w), k) for w, k in awal]
    for e in range(epoch):
        a = laju * (1 - e / epoch)
        for x, y in data:
            i = min(range(len(W)), key=lambda i: jarak(W[i][0], x))
            w, k = W[i]
            s = a if k == y else -a       # tarik atau dorong
            W[i] = ([p + s * (q - p) for p, q in zip(w, x)], k)
    return W


def data(n):
    d = []
    for _ in range(n):
        k = r.randrange(2)
        c = r.choice([(0, 0), (4, 4)] if k else [(4, 0), (0, 4)])
        d.append(((r.gauss(c[0], .9), r.gauss(c[1], .9)), k))
    return d


latih, uji = data(200), data(1000)
print("\n2) LVQ: dua kelas, masing-masing dua gumpalan")
for m in (1, 2, 4):
    awal = []
    for k in (0, 1):
        c = [x for x, y in latih if y == k]
        awal += [(x, k) for x in c[:m]]
    h = []
    for W in (awal, lvq(latih, awal)):
        h.append(sum(min(W, key=lambda w: jarak(w[0], x))[1] == y
                     for x, y in uji) / 1000)
    print(f"  {m} vektor per kelas: awal {h[0]:.1%} -> {h[1]:.1%}")`
  },

  output: `1) SOM 8 x 8 belajar dari warna acak
  beda antartetangga sebelum: 0.672
  beda antartetangga sesudah: 0.152
  bir .   .   tos .   .   .   hij
  .   .   .   .   .   .   .   .  
  ung .   .   .   .   .   .   .  
  .   .   .   .   .   .   .   .  
  .   .   .   .   .   .   .   hit
  put .   .   .   .   .   .   .  
  .   .   .   .   .   .   .   .  
  .   .   kun .   jin .   mer .  

2) LVQ: dua kelas, masing-masing dua gumpalan
  1 vektor per kelas: awal 54.1% -> 51.6%
  2 vektor per kelas: awal 74.3% -> 97.7%
  4 vektor per kelas: awal 95.4% -> 97.4%`,

  proyek: [
    {
      nama: 'LVQ untuk iris: 48 angka (praktikum Kecerdasan Buatan)',
      isi: `Jaringan iris praktikumku menyimpan 656.703 bobot. LVQ hanya menyimpan beberapa **bunga wakil**, masing-masing 4 angka. Untuk catatan ini kucoba pada data yang sama, rata-rata 10 pembagian acak:

| Wakil per jenis | Angka yang disimpan | Sebelum dilatih | Sesudah |
|---|---|---|---|
| 1 | 12 | 76,3% | 84,7% |
| 2 | 24 | 78,3% | 92,0% |
| 4 | 48 | 87,3% | 95,7% |

Dengan 48 angka hasilnya sudah setara dengan jaringan besarnya, yang mencapai 95,3% pada pembagian yang sama.

Yang kusukai dari LVQ: keputusannya bisa **ditunjukkan**. "Bunga ini versicolor karena paling mirip wakil nomor 6", dan wakil itu berupa ukuran kelopak yang bisa dibaca orang.

Tentu iris adalah soal mudah. Untuk gambar mentah, jarak antarpiksel bukan ukuran kemiripan yang baik, dan di sanalah CNN unggul.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Membaca posisi mutlak di peta SOM.',
      kenapa: 'Pelatihan ulang bisa memutar atau mencerminkan petanya.',
      benar: 'Baca hubungan antartetangga.'
    },
    {
      salah: 'Memakai fitur dengan skala berbeda-beda.',
      kenapa: 'Jarak dikuasai satu fitur.',
      benar: 'Standarkan dulu.'
    },
    {
      salah: 'Memakai satu wakil LVQ untuk kelas yang terpencar.',
      kenapa: 'Wakilnya jatuh di tengah-tengah, di tempat yang tidak ada datanya.',
      benar: 'Tambah wakil, mulai dari contoh di tiap gumpalan.'
    },
    {
      salah: 'Mengecilkan jangkauan terlalu cepat.',
      kenapa: 'Peta terlipat: dua daerah yang mirip berjauhan.',
      benar: 'Mulai dari separuh lebar kisi dan kecilkan pelan-pelan.'
    }
  ],

  analogi: `Bayangkan menata **rak bumbu** bersama teman-teman serumah.

Setiap kali seseorang mencari bumbu, botol yang paling mirip digeser mendekati tempat ia mencari, dan botol di sebelahnya ikut tergeser. Setelah berbulan-bulan, kayu manis berada di dekat cengkih dan garam di dekat merica, tanpa pernah ada rapat. LVQ adalah versi yang **diberi label**: botol yang salah diambil dengan sengaja digeser menjauh.`,

  latihan: [
    'Buat jangkauan tetangga nol sejak awal. Berapa beda antartetangga sesudah pelatihan?',
    'Latih SOM dengan benih berbeda dan bandingkan petanya. Apa yang tetap sama?',
    'Gambar U-matrix dari bobot akhirnya dengan karakter terang dan gelap.',
    'Kelasmu berbentuk cincin yang mengelilingi kelas lain. Berapa wakil yang kira-kira diperlukan tiap kelas?'
  ],
  kunci: [
    {
      petunjuk: 'Tanpa tetangga, hanya pemenangnya yang digeser. Apa yang masih membuat neuron bersebelahan menjadi mirip?',
      bahasa: 'python',
      kode: `import math, random
S = 8; jarak = lambda a, b: sum((p - q) ** 2 for p, q in zip(a, b))
def latih(tetangga, seed=2, langkah=3000):
    r = random.Random(seed); peta = {(i, j): [r.random() for _ in range(3)] for i in range(S) for j in range(S)}
    for t in range(langkah):
        x = [r.random() for _ in range(3)]; laju = .5 * (1 - t / langkah) + .01; sig = 4 * (1 - t / langkah) + .5
        c = min(peta, key=lambda k: jarak(peta[k], x))
        for k, w in peta.items():
            h = math.exp(-((k[0] - c[0]) ** 2 + (k[1] - c[1]) ** 2) / (2 * sig * sig)) if tetangga else float(k == c)
            if h > .01: peta[k] = [a + laju * h * (b - a) for a, b in zip(w, x)]
    beda = [math.sqrt(jarak(peta[i, j], peta[i + a, j + b])) for i, j in peta for a, b in ((0, 1), (1, 0)) if (i + a, j + b) in peta]
    uji = [[r.random() for _ in range(3)] for _ in range(500)]
    return sum(beda) / len(beda), sum(math.sqrt(min(jarak(w, x) for w in peta.values())) for x in uji) / 500
for nama, t in (("dengan tetangga", True), ("tanpa tetangga", False)): b, g = latih(t); print(f"{nama:<16}: beda antartetangga {b:.3f}, jarak warna ke wakil terdekat {g:.3f}")`,
      keluaran: `dengan tetangga : beda antartetangga 0.152, jarak warna ke wakil terdekat 0.163
tanpa tetangga  : beda antartetangga 0.665, jarak warna ke wakil terdekat 0.125`,
      catatan: `**Beda antartetangganya hampir tidak turun** dari 0,672 di awal. Neuron yang bersebelahan di kisi tidak punya hubungan apa pun.

**Namun kolom kedua justru lebih baik.** Tanpa tetangga, setiap neuron bebas mencari tempatnya sendiri, dan itu persis k-means yang belajar satu per satu.

**Jadi tetangga bukan untuk ketelitian.** Ia mengorbankan sedikit ketelitian supaya petanya bisa **dibaca**.`
    },
    {
      petunjuk: 'Bandingkan jaraknya di kisi, bukan letak mutlaknya.',
      bahasa: 'python',
      kode: `import math, random
S = 8; WARNA = {"merah": (1, 0, 0), "jingga": (1, .5, 0), "hijau": (0, 1, 0), "toska": (0, 1, 1), "biru": (0, 0, 1), "putih": (1, 1, 1), "hitam": (0, 0, 0)}
jarak = lambda a, b: sum((p - q) ** 2 for p, q in zip(a, b))
def latih(seed, langkah=3000):
    r = random.Random(seed); peta = {(i, j): [r.random() for _ in range(3)] for i in range(S) for j in range(S)}
    for t in range(langkah):
        x = [r.random() for _ in range(3)]; laju = .5 * (1 - t / langkah) + .01; sig = 4 * (1 - t / langkah) + .5; c = min(peta, key=lambda k: jarak(peta[k], x))
        for k, w in peta.items():
            h = math.exp(-((k[0] - c[0]) ** 2 + (k[1] - c[1]) ** 2) / (2 * sig * sig))
            if h > .01: peta[k] = [a + laju * h * (b - a) for a, b in zip(w, x)]
    return {n: min(peta, key=lambda k: jarak(peta[k], v)) for n, v in WARNA.items()}
for s in (1, 2, 3):
    L = latih(s); d = lambda a, b: math.dist(L[a], L[b])
    print(f"benih {s}: merah di {L['merah']}, putih di {L['putih']} | jarak kisi merah-jingga {d('merah', 'jingga'):.1f}, hijau-toska {d('hijau', 'toska'):.1f}, merah-toska {d('merah', 'toska'):.1f}, putih-hitam {d('putih', 'hitam'):.1f}")`,
      keluaran: `benih 1: merah di (7, 7), putih di (7, 0) | jarak kisi merah-jingga 2.0, hijau-toska 4.0, merah-toska 7.6, putih-hitam 8.1
benih 2: merah di (7, 6), putih di (5, 0) | jarak kisi merah-jingga 2.0, hijau-toska 4.0, merah-toska 7.6, putih-hitam 7.1
benih 3: merah di (0, 4), putih di (7, 0) | jarak kisi merah-jingga 1.0, hijau-toska 3.0, merah-toska 7.0, putih-hitam 7.6`,
      catatan: `**Yang berubah: letaknya.** Merah bisa ada di tepi mana saja.

**Yang tetap: siapa dekat dengan siapa.** Merah selalu dekat jingga dan jauh dari toska, warna yang berlawanan dengannya. Putih dan hitam pun selalu berjauhan.

**Akibatnya saat menulis laporan:** jangan menulis "kelompok A ada di kiri atas" sebagai temuan. Tulis "kelompok A bersebelahan dengan B dan jauh dari C", lalu periksa apakah itu bertahan di beberapa benih.`
    },
    {
      petunjuk: 'Untuk setiap neuron, hitung rata-rata beda bobotnya dengan tetangganya. Beda besar berarti ada batas kelompok.',
      jawab: 'Warna acak menyebar rata, jadi U-matrix-nya tidak punya batas yang jelas. Supaya terlihat gunanya, contoh ini memakai **tiga kelompok**.',
      bahasa: 'python',
      kode: `import math, random
r = random.Random(4); S = 10; PUSAT = [(.15, .15, .2), (.85, .2, .8), (.4, .9, .4)]
jarak = lambda a, b: sum((p - q) ** 2 for p, q in zip(a, b)); titik = lambda k: [r.gauss(v, .06) for v in PUSAT[k]]
peta = {(i, j): [r.random() for _ in range(3)] for i in range(S) for j in range(S)}; N = 3000
for t in range(N):
    x = titik(r.randrange(3)); laju = .5 * (1 - t / N) + .01; sig = 4 * (1 - t / N) + .5; c = min(peta, key=lambda k: jarak(peta[k], x))
    for k, w in peta.items():
        h = math.exp(-((k[0] - c[0]) ** 2 + (k[1] - c[1]) ** 2) / (2 * sig * sig))
        if h > .01: peta[k] = [a + laju * h * (b - a) for a, b in zip(w, x)]
def u(i, j): d = [math.sqrt(jarak(peta[i, j], peta[q])) for q in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)) if q in peta]; return sum(d) / len(d)
U = {k: u(*k) for k in peta}; atas = max(U.values()); siapa = lambda k: "ABC"[min(range(3), key=lambda q: jarak(PUSAT[q], peta[k]))]
print("U-matrix (gelap = batas)   kelompok terdekat")
for i in range(S): print(" ".join(" .:*#"[min(4, int(5 * U[i, j] / atas))] for j in range(S)), "      ", " ".join(siapa((i, j)) for j in range(S)))`,
      keluaran: `U-matrix (gelap = batas)   kelompok terdekat
                           A A A A A A A A A A
: . .                      A A A A A A A A A A
# # * : .   . . . :        A A A A A A A A A A
* * # # * . : * * #        B B B A A A A A A A
  . : # # # * * : :        B B B B A A C C C C
      . # # : .            B B B B B C C C C C
      . * * .              B B B B B C C C C C
      . * * .              B B B B B C C C C C
      . * : .              B B B B B C C C C C
      . # * .              B B B B B C C C C C`,
      catatan: `**Cara membacanya:** daerah kosong adalah satu kelompok, dan garis gelap adalah tebing di antaranya. Letak tebingnya cocok dengan pergantian huruf di sebelah kanan.

**Kenapa ini lebih jujur daripada petanya saja:** di kisi, dua neuron yang bersebelahan selalu berjarak satu. U-matrix menunjukkan mana tetangga yang benar-benar mirip dan mana yang hanya bersebelahan.`
    },
    {
      petunjuk: 'Satu wakil cukup untuk yang di tengah. Untuk cincinnya, bayangkan garis batas yang terbentuk di antara wakil tengah dan wakil-wakil cincin.',
      bahasa: 'python',
      kode: `import math, random
r = random.Random(3)
def titik(k): a = r.uniform(0, 2 * math.pi); j = r.uniform(2, 3) if k else 1.3 * math.sqrt(r.random()); return (j * math.cos(a), j * math.sin(a)), k
latih, uji = [titik(r.randrange(2)) for _ in range(400)], [titik(r.randrange(2)) for _ in range(2000)]
def lvq(W, laju=.1, epoch=30):
    W = [(list(w), k) for w, k in W]
    for e in range(epoch):
        for x, y in latih:
            i = min(range(len(W)), key=lambda i: math.dist(W[i][0], x)); w, k = W[i]; s = laju * (1 - e / epoch) * (1 if k == y else -1); W[i] = ([p + s * (q - p) for p, q in zip(w, x)], k)
    return W
benar = lambda W: sum(min(W, key=lambda w: math.dist(w[0], x))[1] == y for x, y in uji) / len(uji)
for n in (1, 2, 3, 4, 6, 8, 12):
    rata = [((0, 0), 0)] + [((2.5 * math.cos(2 * math.pi * i / n), 2.5 * math.sin(2 * math.pi * i / n)), 1) for i in range(n)]
    acak = sorted(benar(lvq([((.1, 0), 0)] + r.sample([d for d in latih if d[1]], n))) for _ in range(5)); print(f"1 wakil tengah + {n:>2} wakil cincin: disebar rata {benar(rata):.1%}, dilatih LVQ dari titik acak {acak[2]:.1%}")`,
      keluaran: `1 wakil tengah +  1 wakil cincin: disebar rata 64.6%, dilatih LVQ dari titik acak 52.4%
1 wakil tengah +  2 wakil cincin: disebar rata 81.3%, dilatih LVQ dari titik acak 80.8%
1 wakil tengah +  3 wakil cincin: disebar rata 97.9%, dilatih LVQ dari titik acak 95.5%
1 wakil tengah +  4 wakil cincin: disebar rata 99.4%, dilatih LVQ dari titik acak 96.5%
1 wakil tengah +  6 wakil cincin: disebar rata 98.7%, dilatih LVQ dari titik acak 98.1%
1 wakil tengah +  8 wakil cincin: disebar rata 98.8%, dilatih LVQ dari titik acak 98.5%
1 wakil tengah + 12 wakil cincin: disebar rata 97.7%, dilatih LVQ dari titik acak 98.5%`,
      catatan: `**Kira-kira 1 untuk yang di tengah, dan 4 untuk cincinnya** kalau letaknya rapi. Kalau titik awalnya acak, 6 sampai 8 lebih aman.

**Kenapa tidak bisa 1 lawan 1:** dua wakil hanya menghasilkan satu garis lurus, dan cincin tidak bisa dipisahkan dengan garis lurus. Setiap wakil tambahan menambah satu sisi, sehingga batasnya menjadi segi banyak yang mengurung bagian tengah.

**Lebih banyak tidak selalu lebih baik.** Dengan 12 wakil yang rapi, batasnya hampir berupa lingkaran berjari-jari 1,25, yaitu separuh dari letak wakilnya. Bagian tengahnya berjari-jari 1,3, jadi tepinya sedikit terpotong. Pada LVQ, wakilnya bisa bergeser untuk memperbaiki itu.`
    }
  ]
});

TOPICS.push({
  id: 'jst-hopfield',
  judul: 'Jaringan Hopfield & Memori Asosiatif',
  kategori: 'jst',
  tag: ['hopfield', 'memori asosiatif', 'energi', 'hebb', 'kapasitas', 'pola palsu', 'attractor'],
  ringkas: 'Jaringan yang mengingat pola utuh dan memanggilnya dari potongan yang rusak; topik ini membahas energi, kapasitas, dan pola palsu.',

  fungsi: `**Memanggil ingatan yang lengkap dari petunjuk yang tidak lengkap.**

Terpakai di:

- **Memulihkan pola rusak** — huruf, gambar biner kecil
- **Memahami energi** — gagasan yang dipakai Boltzmann machine
- **Optimasi kombinatorial** — soal ditulis sebagai fungsi energi
- **Mengenal attention** — Hopfield modern punya bentuk yang serupa`,

  feynman: {
    inti: `Kamu mendengar tiga nada pertama sebuah lagu, dan seluruh lagunya muncul di kepala. Komputer biasa tidak begitu: ia perlu **alamat** yang tepat untuk mengambil sesuatu.

Bayangkan permukaan tanah berlekuk. Setiap lekuk adalah satu ingatan. Taruh bola di lereng mana pun, ia akan menggelinding ke **lekuk terdekat**. Bola di lereng adalah ingatan yang rusak; dasar lekuk adalah ingatan yang utuh.

Belajar berarti menggali lekuknya. Kalau terlalu banyak lekuk digali berdekatan, dindingnya runtuh, dan bola berakhir di tempat yang tidak pernah kamu gali.`,
    istilah: [
      { awam: 'dipanggil dengan isinya, bukan alamatnya', teknis: 'memori asosiatif' },
      { awam: 'keadaan yang dituju jaringan', teknis: 'attractor' },
      { awam: 'angka yang tidak pernah naik selama pemanggilan', teknis: 'fungsi energi' },
      { awam: 'lekuk yang tidak pernah diajarkan', teknis: 'pola palsu (spurious state)' },
      { awam: 'neuron diperbarui satu per satu', teknis: 'pembaruan asinkron' }
    ],
    uji: [
      'Kenapa pemanggilan pasti berhenti?',
      'Kenapa kebalikan sebuah pola juga menjadi ingatan yang stabil?',
      'Apa yang terjadi kalau pola yang disimpan saling mirip?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyimpan beberapa pola, memanggilnya dari versi rusak, dan memperkirakan kapan ingatannya akan kacau.',
    alat: ['Pola bipolar', 'Python', 'Kertas berpetak'],
    langkah: [
      { judul: 'Ubah pola ke bipolar',
        isi: `Titik hitam menjadi 1, putih menjadi -1.` },
      { judul: 'Isi bobot dengan aturan Hebb',
        isi: `w antara dua neuron adalah rata-rata hasil kali keduanya pada semua pola. Diagonalnya nol.` },
      { judul: 'Periksa polanya stabil',
        isi: `Panggil setiap pola asli. Kalau berubah, polanya terlalu banyak atau terlalu mirip.` },
      { judul: 'Panggil dari versi rusak',
        isi: `Perbarui neuron satu per satu dalam urutan acak sampai tidak ada yang berubah.` },
      { judul: 'Hitung batas kapasitas',
        isi: `Bandingkan banyak pola dengan 0,138 kali banyak neuron.` }
    ],
    cek: [
      'Bobotnya simetris dan diagonalnya nol',
      'Energi tidak pernah naik',
      'Semua pola asli stabil',
      'Kemiripan antarpola dihitung sebelum disimpan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — energi turun sampai bertemu ingatan terdekat',

  konsep: `
**Susunannya**

Setiap neuron terhubung ke semua neuron lain, tidak ke dirinya sendiri, dan bobotnya **simetris**. Tidak ada lapis masukan atau keluaran: masukannya adalah keadaan awal, keluarannya keadaan akhir.

**Energi**

E = -½ × jumlah dari w(i,j) × s(i) × s(j). Setiap pembaruan asinkron membuat E turun atau tetap. Karena banyak keadaan terbatas, prosesnya **pasti berhenti**. Kalau semua neuron diperbarui serentak, jaminan itu hilang dan ia bisa bolak-balik antara dua keadaan.

**Kapasitas**

Untuk pola acak dengan aturan Hebb, batasnya kira-kira **0,138 × N**. Untuk 100 neuron, sekitar 13 pola. Lewat dari itu ingatannya runtuh hampir bersamaan.

**Pola palsu**

- **Kebalikan pola** — energinya sama persis, jadi juga stabil
- **Campuran** — gabungan beberapa pola

**Pola yang mirip**

Aturan Hebb menganggap polanya hampir tegak lurus. Kalau tidak, gangguan antarpola menenggelamkan ingatannya. **Aturan proyeksi** (pseudo-invers) menghilangkan gangguan itu dengan bayaran perhitungan yang tidak lagi lokal.

**Hopfield modern**

Versi baru dengan energi eksponensial bisa menyimpan jauh lebih banyak pola, dan satu langkah pembaruannya setara dengan mekanisme **attention** di Transformer.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def latih(P):
    """Neuron yang menyala bersama saling menguatkan."""
    n = len(P[0])
    return [[0 if i == j else sum(p[i] * p[j] for p in P) / n
             for j in range(n)] for i in range(n)]`,
      penjelasan: `
**Bagian 1**: huruf A dengan 6 piksel salah dipulihkan sempurna. Energinya turun dari -4,57 ke -15,23 lalu tidak berubah, tanda sudah sampai di dasar.

**Bagian 2**: 3 piksel rusak selalu pulih. Dengan 6 piksel sekitar 95%, 9 piksel sekitar 75%, dan 12 dari 30 piksel di bawah 40%. Kerusakannya pelan-pelan, tidak mendadak.

**Bagian 3**: kapasitasnya justru mendadak. Sampai 8 pola (0,13 N) semuanya pulih; pada 12 pola tinggal 48%, dan pada 20 pola 14%. Batas teorinya 0,138 × 60, kira-kira 8 pola.

**Bagian 4**: huruf T dengan hitam dan putih ditukar juga stabil, padahal tidak pernah diajarkan.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Hopfield: ingatan yang dipanggil dari
# potongan yang rusak.
# ============================================
import random

HURUF = {
    "A": "..#.. .#.#. #...# ##### #...# #...#",
    "T": "##### ..#.. ..#.. ..#.. ..#.. ..#..",
    "L": "#.... #.... #.... #.... #.... #####",
}
pola = {k: [1 if c == "#" else -1 for c in v.replace(" ", "")]
        for k, v in HURUF.items()}
N = 30


def latih(P):
    """Aturan Hebb: neuron yang menyala bersama saling menguatkan."""
    n = len(P[0])
    return [[0 if i == j else sum(p[i] * p[j] for p in P) / n
             for j in range(n)] for i in range(n)]


def energi(W, s):
    return -0.5 * sum(W[i][j] * s[i] * s[j]
                      for i in range(len(s)) for j in range(len(s)))


def panggil(W, s, r):
    s, E = s[:], [energi(W, s)]
    while True:
        ubah = False
        for i in r.sample(range(len(s)), len(s)):
            v = 1 if sum(a * b for a, b in zip(W[i], s)) >= 0 else -1
            if v != s[i]:
                s[i], ubah = v, True
        E.append(energi(W, s))
        if not ubah:
            return s, E


def rusak(p, k, r):
    s = p[:]
    for i in r.sample(range(len(p)), k):
        s[i] *= -1
    return s


r = random.Random(3)
W = latih(list(pola.values()))
s = rusak(pola["A"], 6, r)
h, E = panggil(W, s, r)
print("1) Huruf A dengan 6 dari 30 piksel dibalik")
for y in range(6):
    print("  " + "   ".join("".join("#" if v > 0 else "."
          for v in q[y * 5:y * 5 + 5]) for q in (s, h)))
print("  energi:", [round(e, 2) for e in E])

print("\n2) Berhasil dipulihkan, dari 200 kali per huruf")
for k in (3, 6, 9, 12):
    b = {n: sum(panggil(W, rusak(p, k, r), r)[0] == p
                for _ in range(200)) for n, p in pola.items()}
    print(f"  {k:2} piksel rusak:", b)

print("\n3) Kapasitas: 60 neuron, pola acak, 5% dirusak")
for m in (2, 5, 8, 12, 20):
    b = t = 0
    for _ in range(5):
        P = [[r.choice((-1, 1)) for _ in range(60)] for _ in range(m)]
        Q = latih(P)
        for p in P:
            h = panggil(Q, rusak(p, 3, r), r)[0]
            b += sum(x == y for x, y in zip(h, p)) >= 57
            t += 1
    print(f"  {m:2} pola ({m / 60:.2f} N): {b / t:.0%} pulih")

print("\n4) Ingatan palsu: kebalikan pola juga stabil")
k = [-v for v in pola["T"]]
print("  kebalikan T tetap:", panggil(W, k, r)[0] == k)`
  },

  output: `1) Huruf A dengan 6 dari 30 piksel dibalik
  ..#.#   ..#..
  .###.   .#.#.
  ##..#   #...#
  ##...   #####
  #...#   #...#
  #...#   #...#
  energi: [-4.57, -15.23, -15.23]

2) Berhasil dipulihkan, dari 200 kali per huruf
   3 piksel rusak: {'A': 200, 'T': 200, 'L': 200}
   6 piksel rusak: {'A': 188, 'T': 191, 'L': 190}
   9 piksel rusak: {'A': 147, 'T': 150, 'L': 154}
  12 piksel rusak: {'A': 76, 'T': 70, 'L': 77}

3) Kapasitas: 60 neuron, pola acak, 5% dirusak
   2 pola (0.03 N): 100% pulih
   5 pola (0.08 N): 100% pulih
   8 pola (0.13 N): 100% pulih
  12 pola (0.20 N): 48% pulih
  20 pola (0.33 N): 14% pulih

4) Ingatan palsu: kebalikan pola juga stabil
  kebalikan T tetap: True`,

  proyek: [
    {
      nama: 'Mengingat bentuk batu, gunting, kertas (data praktikum Kecerdasan Buatan)',
      isi: `Untuk catatan ini kucoba menyimpan tiga bentuk tangan dari data praktikum CNN. Setiap foto kukecilkan menjadi 15 × 15 titik hitam-putih, lalu kuambil bentuk rata-rata tiap kelas sebagai pola. Jaringannya 225 neuron untuk 3 pola, jauh di bawah batas kapasitas.

Dengan aturan Hebb hasilnya **gagal total**: ketiga pola aslinya saja tidak stabil. Penyebabnya, ketiga bentuk itu sangat mirip, dengan kemiripan 0,83 sampai 0,87, karena sebagian besar gambarnya latar kosong yang sama.

Kuganti bobotnya dengan aturan proyeksi:

- ketiga pola menjadi stabil
- pola yang 20% titiknya dirusak acak pulih 59 dari 60 kali
- tetapi **foto sungguhan** hanya kembali ke kelas yang benar 64 dari 126 kali; menebak asal menghasilkan sekitar 42

Memilih pola terdekat secara langsung, tanpa jaringan, memberi 70 dari 126. Jadi Hopfield bagus untuk memulihkan titik yang rusak acak, bukan untuk mengenali tangan yang posisinya berbeda. Batas kapasitas pun hanya berlaku untuk pola yang tidak saling mirip.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyimpan pola lebih dari kapasitasnya.',
      kenapa: 'Ingatan lama dan baru rusak bersamaan.',
      benar: 'Hitung 0,138 N, dan sisakan ruang.'
    },
    {
      salah: 'Memperbarui semua neuron serentak.',
      kenapa: 'Bisa bolak-balik antara dua keadaan tanpa berhenti.',
      benar: 'Perbarui satu per satu.'
    },
    {
      salah: 'Lupa mengosongkan diagonal bobot.',
      kenapa: 'Neuron memperkuat dirinya sendiri, sehingga pola rusak ikut dianggap stabil.',
      benar: 'Isi diagonal dengan nol.'
    },
    {
      salah: 'Memakai pola mentah yang latarnya sama.',
      kenapa: 'Polanya terlalu mirip dan saling mengganggu.',
      benar: 'Buang latar bersama, atau pakai aturan proyeksi.'
    }
  ],

  analogi: `Bayangkan **kawasan pegunungan dengan beberapa danau**.

Hujan jatuh di mana pun akan mengalir ke danau terdekat; air tidak perlu tahu alamat danaunya. Kalau danaunya sedikit dan berjauhan, setiap tetes punya tujuan yang jelas. Kalau terlalu banyak danau digali berdempetan, dindingnya jebol dan muncullah **rawa** di tempat yang tidak ada di peta. Rawa itulah pola palsu.`,

  latihan: [
    'Hitung bobot Hebb untuk pola (1,-1,1,-1) dan (1,1,-1,-1), lalu panggil dari (1,-1,1,1).',
    'Tambahkan huruf I pada program. Apakah T masih bisa dipulihkan? Jelaskan dengan kemiripan polanya.',
    'Ubah pembaruannya menjadi serentak dan cari keadaan awal yang membuatnya bolak-balik.',
    'Berapa neuron yang diperlukan untuk menyimpan 50 pola acak?'
  ],
  kunci: [
    {
      petunjuk: 'w(i,j) = jumlah pᵢpⱼ dari kedua pola, dibagi 4. Diagonalnya nol. Coba perbarui neuron dengan dua urutan yang berbeda.',
      jawab: `| Pasangan | Pola 1 | Pola 2 | Jumlah / 4 |
|---|---|---|---|
| 1–2 | −1 | 1 | 0 |
| 1–3 | 1 | −1 | 0 |
| 1–4 | −1 | −1 | **−0,5** |
| 2–3 | −1 | −1 | **−0,5** |
| 2–4 | 1 | −1 | 0 |
| 3–4 | −1 | 1 | 0 |

Artinya: neuron 1 dan 4 harus berlawanan, dan neuron 2 dan 3 harus berlawanan.`,
      bahasa: 'python',
      kode: `P = [(1, -1, 1, -1), (1, 1, -1, -1)]; W = [[0 if i == j else sum(p[i] * p[j] for p in P) / 4 for j in range(4)] for i in range(4)]
def panggil(s, urutan):
    s = list(s)
    for _ in range(3):
        for i in urutan:
            h = sum(a * b for a, b in zip(W[i], s)); s[i] = 1 if h > 0 else -1 if h < 0 else s[i]
    return tuple(s)
for u in ((0, 1, 2, 3), (3, 2, 1, 0)): h = panggil((1, -1, 1, 1), u); print("mulai dari neuron", u[0] + 1, "->", h, "= pola 1" if h == P[0] else "= kebalikan pola 2" if h == tuple(-v for v in P[1]) else "")`,
      keluaran: `mulai dari neuron 1 -> (-1, -1, 1, 1) = kebalikan pola 2
mulai dari neuron 4 -> (1, -1, 1, -1) = pola 1`,
      catatan: `**Hasilnya bergantung pada urutan.** Keadaan (1, −1, 1, 1) berjarak satu angka dari pola 1, dan juga satu angka dari **kebalikan** pola 2. Neuron mana yang diperbarui lebih dulu menentukan lembah mana yang dimasuki.

**Empat neuron untuk dua pola sudah terlalu penuh.** Pada jaringan yang longgar, satu angka yang rusak hampir selalu kembali ke pola yang benar.`
    },
    {
      petunjuk: 'Hitung berapa piksel yang sama antara I dan T. Aturan Hebb menganggap polanya tidak mirip.',
      bahasa: 'python',
      kode: `import random
HURUF = {"A": "..#.. .#.#. #...# ##### #...# #...#", "T": "##### ..#.. ..#.. ..#.. ..#.. ..#..", "L": "#.... #.... #.... #.... #.... #####", "I": "##### ..#.. ..#.. ..#.. ..#.. #####"}
pola = {k: [1 if c == "#" else -1 for c in v.replace(" ", "")] for k, v in HURUF.items()}; r = random.Random(3)
def latih(P): return [[0 if i == j else sum(p[i] * p[j] for p in P) / 30 for j in range(30)] for i in range(30)]
def panggil(W, s):
    s = s[:]
    while True:
        ubah = False
        for i in r.sample(range(30), 30):
            v = 1 if sum(a * b for a, b in zip(W[i], s)) >= 0 else -1; ubah |= v != s[i]; s[i] = v
        if not ubah: return s
def rusak(p, k): s = p[:]; [s.__setitem__(i, -s[i]) for i in r.sample(range(30), k)]; return s
print("kemiripan dengan T (1 = sama):", {k: round(sum(a * b for a, b in zip(p, pola["T"])) / 30, 2) for k, p in pola.items()})
for nama in ("ATL", "ATLI"):
    W = latih([pola[k] for k in nama]); print(f"menyimpan {nama:<4}: T utuh tetap T: {panggil(W, pola['T']) == pola['T']} | T rusak 3 piksel pulih {sum(panggil(W, rusak(pola['T'], 3)) == pola['T'] for _ in range(200))}/200, I {sum(panggil(W, rusak(pola['I'], 3)) == pola['I'] for _ in range(200))}/200")
h = panggil(latih(list(pola.values())), pola["T"]); print("T utuh berakhir sebagai:"); [print("  " + "".join("#" if v > 0 else "." for v in h[y * 5:y * 5 + 5])) for y in range(6)]`,
      keluaran: `kemiripan dengan T (1 = sama): {'A': -0.33, 'T': 1.0, 'L': -0.07, 'I': 0.73}
menyimpan ATL : T utuh tetap T: True | T rusak 3 piksel pulih 200/200, I 0/200
menyimpan ATLI: T utuh tetap T: False | T rusak 3 piksel pulih 0/200, I 130/200
T utuh berakhir sebagai:
  #####
  ..#..
  ..#..
  ..#..
  ..#..
  .###.`,
      catatan: `**T dan I hanya berbeda 4 piksel dari 30,** semuanya di baris bawah. Keduanya saling menarik ke lembah yang sama.

**T berubah menjadi campuran,** bukan T dan bukan I: dua piksel bawahnya ikut menyala. Di sana dorongan dari I (0,73) hampir menyamai dorongan dari T sendiri (1). A, yang berlawanan dengan T, memberi sisa dorongannya.

**Obatnya:** aturan proyeksi, yang menghitung dulu kemiripan antarpola lalu menguranginya.`
    },
    {
      petunjuk: 'Dua neuron yang saling menguatkan sudah cukup. Mulai dari dua nilai yang berlawanan.',
      jawab: '**Contoh terkecil:** dua neuron dengan w = 1, mulai dari (1, −1). Masing-masing meniru yang lain **secara bersamaan**, jadi hasilnya (−1, 1), lalu (1, −1), dan seterusnya. Kalau bergantian, neuron pertama meniru dulu, lalu keduanya sama dan berhenti.',
      bahasa: 'python',
      kode: `import random
H = ("..#.. .#.#. #...# ##### #...# #...#", "##### ..#.. ..#.. ..#.. ..#.. ..#..", "#.... #.... #.... #.... #.... #####"); P = [[1 if c == "#" else -1 for c in v.replace(" ", "")] for v in H]
W = [[0 if i == j else sum(p[i] * p[j] for p in P) / 30 for j in range(30)] for i in range(30)]; E = lambda s: -.5 * sum(W[i][j] * s[i] * s[j] for i in range(30) for j in range(30))
serentak = lambda s: tuple(1 if sum(a * b for a, b in zip(k, s)) >= 0 else -1 for k in W)
r = random.Random(1); ayun, contoh = 0, None
for _ in range(500):
    s = tuple(r.choice((-1, 1)) for _ in range(30))
    for _ in range(30): lama, s = s, serentak(s)
    if s != lama: ayun += 1; contoh = contoh or (lama, s)
print(f"dari 500 awal acak, {ayun} berakhir bolak-balik")
a, b = contoh; print("contoh: beda", sum(x != y for x, y in zip(a, b)), "piksel di setiap langkah, dan kembali ke semula setelah dua langkah:", serentak(b) == a); print(f"energinya {E(a):.2f} lalu {E(b):.2f}")`,
      keluaran: `dari 500 awal acak, 12 berakhir bolak-balik
contoh: beda 30 piksel di setiap langkah, dan kembali ke semula setelah dua langkah: True
energinya 1.50 lalu 1.50`,
      catatan: `Pada contoh ini, **semua** piksel berbalik setiap langkah.

**Yang hilang adalah jaminan energi turun.** Pembuktiannya mengandaikan hanya satu neuron yang berubah setiap kali.

**Ayunannya paling panjang dua langkah.** Untuk bobot simetris, itu bisa dibuktikan. Jadi cara mendeteksinya mudah: bandingkan dengan keadaan dua langkah sebelumnya.`
    },
    {
      petunjuk: 'Kapasitasnya kira-kira 0,138 × N. Selesaikan untuk N, lalu beri ruang lebih.',
      jawab: 'N = 50 / 0,138 = 362,3, jadi paling sedikit **363 neuron**.',
      bahasa: 'python',
      kode: `import random
r = random.Random(2)
def coba(N, m=50, uji=12):
    P = [[r.choice((-1, 1)) for _ in range(N)] for _ in range(m)]; pulih = 0
    for p in P[:uji]:
        s = p[:]; [s.__setitem__(i, -s[i]) for i in r.sample(range(N), N // 20)]; D = [sum(a * b for a, b in zip(q, s)) for q in P]
        for _ in range(12):
            ubah = False
            for i in r.sample(range(N), N):
                v = 1 if sum(q[i] * d for q, d in zip(P, D)) - m * s[i] >= 0 else -1
                if v != s[i]: s[i] = v; ubah = True; D = [d + 2 * v * q[i] for q, d in zip(P, D)]
            if not ubah: break
        pulih += sum(a == b for a, b in zip(s, p)) >= .95 * N
    return pulih / uji
for N in (200, 300, 363, 450, 600): print(f"{N} neuron ({50 / N:.3f} N): {coba(N):.0%} pola pulih, {N * (N - 1) // 2:,} bobot")`,
      keluaran: `200 neuron (0.250 N): 17% pola pulih, 19,900 bobot
300 neuron (0.167 N): 92% pola pulih, 44,850 bobot
363 neuron (0.138 N): 100% pola pulih, 65,703 bobot
450 neuron (0.111 N): 100% pola pulih, 101,025 bobot
600 neuron (0.083 N): 100% pola pulih, 179,700 bobot`,
      catatan: `**363 adalah batasnya, bukan ukuran yang nyaman.** Pada 300 neuron ingatannya mulai bocor, dan pada 200 hampir semuanya hilang. Ambil 450 sampai 600 supaya aman.

**Harganya mahal.** Menyimpan 50 pola × 363 bit = 18.150 bit membutuhkan sekitar 65 ribu bobot. Yang dibeli dengan harga itu adalah kemampuan memanggil dari potongan yang rusak.

**Angka 0,138 hanya untuk pola acak.** Pola yang saling mirip, seperti huruf, kapasitasnya jauh lebih kecil.`
    }
  ]
});

TOPICS.push({
  id: 'jst-rnn',
  judul: 'Jaringan Berulang: RNN, LSTM & Attention',
  kategori: 'jst',
  tag: ['RNN', 'LSTM', 'GRU', 'BPTT', 'vanishing gradient', 'attention', 'data berurutan'],
  ringkas: 'Untuk data yang datang berurutan, jaringan perlu ingatan; topik ini membahas RNN, kenapa ingatannya memudar, dan bagaimana gerbang LSTM serta attention mengatasinya.',

  fungsi: `**Mengolah data yang maknanya bergantung pada urutan.**

Terpakai di:

- **Teks** — menebak kata berikutnya, menerjemahkan
- **Deret waktu** — beban listrik, penjualan harian
- **Suara** — mengenali ucapan
- **Sinyal sensor** — gerakan, detak, getaran mesin`,

  feynman: {
    inti: `Kamu membaca novel sambil hanya boleh menyimpan **satu lembar catatan**. Di setiap halaman, catatan lama ditulis ulang bersama hal baru. Setelah seratus halaman, nama tokoh dari bab satu sudah hilang, karena setiap penulisan ulang mengaburkannya sedikit.

Itulah RNN biasa.

LSTM memberi aturan pada catatan itu: ada kolom yang **disalin apa adanya** kecuali kamu sengaja menghapusnya. Attention lebih longgar lagi: kamu boleh **membuka kembali** halaman mana pun yang terasa relevan, jadi tidak perlu mengingat semuanya.`,
    istilah: [
      { awam: 'ringkasan dari semua yang sudah dibaca', teknis: 'hidden state' },
      { awam: 'menyebarkan galat mundur menurut waktu', teknis: 'backpropagation through time (BPTT)' },
      { awam: 'pintu yang mengatur simpan, hapus, dan pakai', teknis: 'gerbang (gate)' },
      { awam: 'gradien dibatasi panjangnya', teknis: 'gradient clipping' },
      { awam: 'melihat kembali bagian yang relevan', teknis: 'attention' }
    ],
    uji: [
      'Kenapa gradien yang menempuh 100 langkah cenderung hilang?',
      'Apa yang dilakukan gerbang lupa ketika nilainya 1?',
      'Kenapa attention tidak perlu mengingat semuanya dalam satu vektor?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menjelaskan kapan RNN gagal mengingat dan memilih obatnya.',
    alat: ['Data berurutan', 'Python', 'Contoh pendek yang jawabannya diketahui'],
    langkah: [
      { judul: 'Tentukan bentuk tugasnya',
        isi: `Banyak ke satu (sentimen), satu ke banyak (keterangan gambar), atau banyak ke banyak (terjemahan).` },
      { judul: 'Coba pembanding tanpa ingatan',
        isi: `Untuk deret waktu, "besok sama dengan hari ini" sering sulit dikalahkan.` },
      { judul: 'Pakai GRU atau LSTM',
        isi: `RNN biasa cukup untuk urutan pendek; untuk yang lebih panjang mulai dari GRU atau LSTM.` },
      { judul: 'Potong gradiennya',
        isi: `Batasi panjang gradien, misalnya paling besar 1, supaya tidak meledak.` },
      { judul: 'Uji dengan panjang yang berbeda',
        isi: `Latih pada urutan pendek, uji pada yang lebih panjang. Di situ terlihat apakah aturannya dipelajari.` }
    ],
    cek: [
      'Ada pembanding tanpa ingatan',
      'Gradien dipotong',
      'Data deret waktu dibagi menurut waktu, bukan diacak',
      'Diuji pada panjang urutan yang tidak dilatih'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — satu bobot yang dipakai berulang di setiap langkah',

  konsep: `
**RNN**

h baru = tanh(U·x + W·h lama). Bobot yang **sama** dipakai di setiap langkah, jadi panjang urutannya bebas.

**BPTT dan gradien yang memudar**

Jaringan "dibentangkan" menurut waktu lalu dilatih seperti jaringan yang sangat dalam. Gradien yang mundur T langkah dikali W sebanyak T kali: kalau kurang dari 1 ia menghilang, kalau lebih dari 1 ia meledak.

- **Meledak** — potong gradiennya
- **Menghilang** — perlu perubahan susunan, bukan sekadar pemotongan

**LSTM**

Menambahkan jalur ingatan c yang diperbarui dengan **penjumlahan**:

c baru = lupa × c lama + masuk × isi baru

- **Gerbang lupa** — seberapa banyak ingatan lama dipertahankan
- **Gerbang masuk** — seberapa banyak isi baru ditulis
- **Gerbang keluar** — bagian mana yang dipakai sekarang

Kalau gerbang lupa mendekati 1, ingatannya disalin hampir utuh, dan gradiennya pun lewat hampir utuh. **GRU** adalah versi yang lebih ringkas dengan dua gerbang.

**Attention**

Alih-alih memadatkan semuanya ke satu vektor, setiap langkah menghitung kecocokan dengan **semua** posisi, lalu mengambil rata-rata berbobot:

bobot = softmax(kueri · kunci / √d), hasil = jumlah bobot × nilai

**Transformer** membuang pengulangan dan hanya memakai attention. Semua posisi bisa dihitung bersamaan, dengan biaya yang tumbuh menurut kuadrat panjangnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# BPTT: gradien mundur langkah demi langkah lewat W yang sama
for x, lama, b in reversed(jejak):
    d = [g[i] * (1 - b[i] ** 2) for i in H]
    ...
    g = [sum(d[i] * self.W[i][j] for i in H) for j in H]`,
      penjelasan: `
**Bagian 1**: dikali 0,8 seratus kali tersisa 2 × 10⁻¹⁰; dikali 1,2 menjadi 83 juta. Hanya angka 1 yang bertahan.

**Bagian 2**: tugasnya mudah diucapkan: sebutkan bit pertama, abaikan sisanya. Dengan bobot berulang awal yang kecil, RNN bisa untuk panjang 3 tetapi **menebak asal** pada panjang 10 (48,7%). Dengan bobot awal dekat identitas (0,9), panjang 25 pun 100%. Jaringannya sama; yang berbeda hanya apakah ingatannya dipertahankan di awal pelatihan.

**Bagian 3**: itulah gagasan LSTM. Gerbang lupa 0,9 menyisakan 0,5% setelah 50 langkah, 0,99 menyisakan 60%. Karena itu bias gerbang lupa sering diawali dengan nilai positif.

**Bagian 4**: LSTM punya empat kali parameter RNN, GRU tiga kali.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Jaringan berulang: RNN belajar mengingat, dan
# kenapa ingatan panjang memudar.
# ============================================
import math
import random

print("1) Gradien yang menempuh T langkah (dikali w setiap langkah)")
for w in (0.8, 1.0, 1.2):
    print(f"  w = {w}:", {T: f"{w ** T:.1e}" for T in (5, 20, 100)})


class RNN:
    def __init__(self, masuk, H, seed, dekat):
        r = random.Random(seed)
        g = lambda s: r.gauss(0, s)
        self.H = H
        self.U = [[g(.5) for _ in range(masuk)] for _ in range(H)]
        self.W = [[g(.1) + (i == j) * dekat for j in range(H)]
                  for i in range(H)]
        self.V = [g(.5) for _ in range(H)]
        self.c = 0.0

    def maju(self, xs):
        h, jejak = [0.0] * self.H, []
        for x in xs:
            b = [math.tanh(sum(p * q for p, q in zip(self.U[i], x))
                 + sum(p * q for p, q in zip(self.W[i], h)))
                 for i in range(self.H)]
            jejak.append((x, h, b))
            h = b
        z = sum(p * q for p, q in zip(self.V, h)) + self.c
        return 1 / (1 + math.exp(-max(-50, min(50, z)))), jejak

    def latih(self, xs, t, laju):
        y, jejak = self.maju(xs)
        e = y - t
        h = jejak[-1][2]
        g = [e * v for v in self.V]
        H = range(self.H)
        dU = [[0.0] * len(xs[0]) for _ in H]
        dW = [[0.0] * self.H for _ in H]
        for x, lama, b in reversed(jejak):          # BPTT
            d = [g[i] * (1 - b[i] ** 2) for i in H]
            for i in H:
                for j, v in enumerate(x):
                    dU[i][j] += d[i] * v
                for j, v in enumerate(lama):
                    dW[i][j] += d[i] * v
            g = [sum(d[i] * self.W[i][j] for i in H) for j in H]
        n = math.sqrt(sum(v * v for m in (dU, dW) for b in m
                          for v in b))
        laju2 = laju * min(1, 1 / (n + 1e-9))       # pemotongan
        for i in H:
            self.U[i] = [a - laju2 * b for a, b in zip(self.U[i], dU[i])]
            self.W[i] = [a - laju2 * b for a, b in zip(self.W[i], dW[i])]
            self.V[i] -= laju * e * h[i]
        self.c -= laju * e


def ingat_awal(T, r):
    """Jawabannya bit pertama; sisanya pengecoh."""
    b = [r.randint(0, 1) for _ in range(T)]
    return [(2 * v - 1, 1.0 if i == 0 else 0.0)
            for i, v in enumerate(b)], b[0]


def uji(T, seed, dekat, langkah=1500):
    r = random.Random(seed)
    m = RNN(2, 6, seed, dekat)
    for _ in range(langkah):
        m.latih(*ingat_awal(T, r), 0.1)
    return sum((m.maju(x)[0] > .5) == t
               for x, t in (ingat_awal(T, r) for _ in range(300))) / 300


print("\n2) Mengingat bit pertama, median 3 kali latih")
print("  panjang  bobot awal kecil  bobot awal dekat identitas")
for T in (3, 10, 25):
    a, b = (sorted(uji(T, s, d) for s in range(3))[1]
            for d in (0.0, 0.9))
    print(f"  {T:7} {a:17.1%} {b:27.1%}")

print("\n3) Gerbang: isi ingatan disalin, tidak dikali")
for lupa in (0.5, 0.9, 0.99, 1.0):
    print(f"  gerbang lupa {lupa:<4}: sisa setelah 50 langkah"
          f" {lupa ** 50:.3f}")

print("\n4) Banyak parameter untuk masukan 50, tersembunyi 100")
a = 100 * (50 + 100 + 1)
for n, k in (("RNN", 1), ("GRU", 3), ("LSTM", 4)):
    print(f"  {n:<5}: {a * k:,}".replace(",", "."))`
  },

  output: `1) Gradien yang menempuh T langkah (dikali w setiap langkah)
  w = 0.8: {5: '3.3e-01', 20: '1.2e-02', 100: '2.0e-10'}
  w = 1.0: {5: '1.0e+00', 20: '1.0e+00', 100: '1.0e+00'}
  w = 1.2: {5: '2.5e+00', 20: '3.8e+01', 100: '8.3e+07'}

2) Mengingat bit pertama, median 3 kali latih
  panjang  bobot awal kecil  bobot awal dekat identitas
        3            100.0%                      100.0%
       10             48.7%                      100.0%
       25             48.3%                      100.0%

3) Gerbang: isi ingatan disalin, tidak dikali
  gerbang lupa 0.5 : sisa setelah 50 langkah 0.000
  gerbang lupa 0.9 : sisa setelah 50 langkah 0.005
  gerbang lupa 0.99: sisa setelah 50 langkah 0.605
  gerbang lupa 1.0 : sisa setelah 50 langkah 1.000

4) Banyak parameter untuk masukan 50, tersembunyi 100
  RNN  : 15.100
  GRU  : 45.300
  LSTM : 60.400`,

  proyek: [
    {
      nama: 'XOR dibaca satu per satu (praktikum Kecerdasan Buatan)',
      isi: `Di praktikum, XOR diberikan sebagai dua masukan sekaligus. Untuk catatan ini kuberikan bitnya **satu per satu** ke RNN 8 neuron (89 parameter). Untuk dua bit itu persis XOR; untuk lebih banyak bit namanya paritas: apakah banyak angka 1-nya ganjil?

Setiap panjang dilatih dari 5 titik awal, 4.000 langkah dengan Adam:

| Panjang latihan | Berhasil | Kalau diuji pada panjang 20 |
|---|---|---|
| 2 (XOR) | 5 dari 5 | sekitar 50%, menebak |
| 4 | 5 dari 5 | sekitar 50%, menebak |
| 8 | 1 dari 5 | yang berhasil itu 99,7% |

Dua hal menarik. Jaringan yang sempurna pada 2 dan 4 bit ternyata **tidak memahami aturannya**; ia menemukan jalan pintas yang hanya berlaku untuk panjang itu. Sebaliknya, satu-satunya yang berhasil pada 8 bit benar-benar menemukan aturan "balik setiap bertemu 1", sehingga berlaku juga untuk 20 bit.

Nilai 100% pada data yang bentuknya sama belum membuktikan aturannya dipelajari.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengacak deret waktu sebelum membagi latih dan uji.',
      kenapa: 'Masa depan bocor ke data latih.',
      benar: 'Latih pada masa lalu, uji pada masa sesudahnya.'
    },
    {
      salah: 'Mengatasi gradien yang menghilang dengan pemotongan.',
      kenapa: 'Pemotongan hanya menolong gradien yang meledak.',
      benar: 'Pakai gerbang, atau bobot awal dekat identitas.'
    },
    {
      salah: 'Memakai LSTM tanpa pembanding sederhana.',
      kenapa: 'Untuk banyak deret waktu, nilai kemarin sudah sulit dikalahkan.',
      benar: 'Hitung galat pembandingnya dulu.'
    },
    {
      salah: 'Menganggap attention selalu lebih murah.',
      kenapa: 'Biayanya tumbuh menurut kuadrat panjang urutan.',
      benar: 'Untuk urutan sangat panjang, periksa memori dan pertimbangkan varian lain.'
    }
  ],

  analogi: `Bayangkan **menyampaikan resep** lewat sepuluh orang.

Kalau setiap orang menceritakan ulang dengan kata-katanya sendiri, takaran garamnya berubah di tengah jalan: itulah RNN. Kalau resepnya ditulis di kartu yang dioper, dan setiap orang hanya boleh **menambah atau mencoret** dengan sengaja, takarannya sampai utuh: itulah LSTM. Kalau semua orang boleh kapan saja **bertanya langsung** kepada penulis resepnya, itulah attention.`,

  latihan: [
    'Hitung sisa ingatan setelah 200 langkah untuk gerbang lupa 0,99 dan 0,999.',
    'Ubah bobot awal dekat identitas menjadi 1,2. Apa yang terjadi, dan apakah pemotongan gradien menolong?',
    'Hitung attention dengan tangan: kueri (1,0), kunci (1,0) dan (0,1), nilai 10 dan 20, tanpa pembagian √d.',
    'Untuk menebak suhu besok, tulis pembanding tanpa ingatan dan cara membagi datanya.'
  ],
  kunci: [
    {
      petunjuk: 'Sisa ingatan = gerbang lupa pangkat banyak langkah.',
      jawab: `- 0,99²⁰⁰ = **0,134**: tinggal 13%
- 0,999²⁰⁰ = **0,819**: masih 82%`,
      bahasa: 'python',
      kode: `import math
for f in (.9, .99, .999): print(f"gerbang lupa {f}: sisa setelah 200 langkah {f ** 200:.2g}, tinggal separuh setelah {math.log(.5) / math.log(f):.0f} langkah")`,
      keluaran: `gerbang lupa 0.9: sisa setelah 200 langkah 7.1e-10, tinggal separuh setelah 7 langkah
gerbang lupa 0.99: sisa setelah 200 langkah 0.13, tinggal separuh setelah 69 langkah
gerbang lupa 0.999: sisa setelah 200 langkah 0.82, tinggal separuh setelah 693 langkah`,
      catatan: `**Selisih 0,009 mengubah segalanya,** karena dikalikan 200 kali. Umur ingatannya kira-kira 1 / (1 − f): 100 langkah untuk 0,99, dan 1.000 langkah untuk 0,999.

**Karena itu bias gerbang lupa biasanya diisi angka positif di awal pelatihan.** Gerbangnya mulai dalam keadaan hampir terbuka, sehingga ingatannya panjang sejak awal.`
    },
    {
      petunjuk: 'Perkirakan dulu: 1,2²⁰ = 38. Lihat gradien terbesarnya, lalu bandingkan hasil dengan dan tanpa pemotongan.',
      bahasa: 'python',
      kode: `import math, random
def jalan(dekat, potong, T, seed, langkah=600, H=6, laju=.1):
    r = random.Random(seed); g = lambda s: r.gauss(0, s); U = [[g(.5), g(.5)] for _ in range(H)]; W = [[g(.1) + (i == j) * dekat for j in range(H)] for i in range(H)]; V = [g(.5) for _ in range(H)]; c = 0; besar = 0
    def maju(b):
        h, jejak = [0.0] * H, []
        for i, v in enumerate(b): x = (2 * v - 1, float(i == 0)); n = [math.tanh(U[k][0] * x[0] + U[k][1] * x[1] + sum(p * q for p, q in zip(W[k], h))) for k in range(H)]; jejak.append((x, h, n)); h = n
        return 1 / (1 + math.exp(-max(-50, min(50, sum(p * q for p, q in zip(V, h)) + c)))), jejak
    for _ in range(langkah):
        b = [r.randint(0, 1) for _ in range(T)]; y, jejak = maju(b); e = y - b[0]; d = [e * v for v in V]; dU = [[0, 0] for _ in range(H)]; dW = [[0] * H for _ in range(H)]
        for x, lama, n in reversed(jejak):
            q = [d[i] * (1 - n[i] ** 2) for i in range(H)]
            for i in range(H): dU[i][0] += q[i] * x[0]; dU[i][1] += q[i] * x[1]; dW[i] = [a + q[i] * v for a, v in zip(dW[i], lama)]
            d = [sum(q[i] * W[i][j] for i in range(H)) for j in range(H)]
        norma = math.sqrt(sum(v * v for m in (dU, dW) for k in m for v in k)); besar = max(besar, norma); L = laju * (min(1, 1 / (norma + 1e-9)) if potong else 1); h = jejak[-1][2]
        for i in range(H): U[i] = [a - L * k for a, k in zip(U[i], dU[i])]; W[i] = [a - L * k for a, k in zip(W[i], dW[i])]; V[i] -= laju * e * h[i]
        c -= laju * e
    U2 = [[r.randint(0, 1) for _ in range(T)] for _ in range(200)]; return sum((maju(b)[0] > .5) == b[0] for b in U2) / 200, besar
for dekat in (.9, 1.2):
    for potong in (True, False): h = [jalan(dekat, potong, 20, s) for s in range(5)]; print(f"awal {dekat}, {'dipotong' if potong else 'tidak dipotong':<14}: benar {[f'{a:.0%}' for a, _ in h]}, gradien terbesar {max(b for _, b in h):.1f}")`,
      berubah: 'benar \\[.*',
      keluaran: `awal 0.9, dipotong      : benar ['100%', '88%', '85%', '98%', '92%'], gradien terbesar 407.4
awal 0.9, tidak dipotong: benar ['84%', '82%', '86%', '48%', '54%'], gradien terbesar 19.1
awal 1.2, dipotong      : benar ['86%', '90%', '93%', '88%', '91%'], gradien terbesar 2234.6
awal 1.2, tidak dipotong: benar ['48%', '94%', '100%', '61%', '52%'], gradien terbesar 451.8`,
      catatan: `**Gradiennya memang meledak,** sampai ratusan dan ribuan. Satu langkah sebesar itu melempar bobotnya jauh dari tempat yang sudah baik.

**Pemotongan menolong.** Dengan pemotongan, kelima latihannya berhasil. Tanpa pemotongan hasilnya untung-untungan: ada yang 100%, ada yang 48%, sama saja dengan menebak.

**Bobot awal 1,2 sendiri tidak merusak di soal ini.** Karena tanh membatasi nilainya, keadaannya mengunci di dekat 1 atau −1, dan itu cara yang baik untuk mengingat satu bit. Yang berbahaya adalah gradiennya.

**Pemotongan hanya mengatasi ledakan.** Ia tidak membantu gradien yang menghilang: memperbesar angka yang hampir nol hanya memperbesar deraunya.

**Angkamu bisa berbeda di komputer lain,** misalnya 100% di tempat yang di sini 48%. Pembulatan yang sangat kecil membesar setiap kali gradiennya meledak. Itu bukti lain bahwa hasilnya untung-untungan.`
    },
    {
      petunjuk: 'Hitung kecocokan kueri dengan tiap kunci, ubah menjadi bobot dengan softmax, lalu rata-ratakan nilainya.',
      jawab: `1. Kecocokan: (1,0)·(1,0) = **1**, dan (1,0)·(0,1) = **0**
2. Softmax: e¹ / (e¹ + e⁰) = 2,718 / 3,718 = **0,731**. Sisanya **0,269**
3. Hasil: 0,731 × 10 + 0,269 × 20 = 7,31 + 5,38 = **12,69**`,
      bahasa: 'python',
      kode: `import math
def attention(q, K, V): s = [math.exp(sum(a * b for a, b in zip(q, k))) for k in K]; return [round(v / sum(s), 3) for v in s], round(sum(a * v for a, v in zip(s, V)) / sum(s), 2)
for q in ((1, 0), (5, 0), (0, 1), (1, 1), (0, 0)): print("kueri", q, "->", *attention(q, [(1, 0), (0, 1)], [10, 20]))`,
      keluaran: `kueri (1, 0) -> [0.731, 0.269] 12.69
kueri (5, 0) -> [0.993, 0.007] 10.07
kueri (0, 1) -> [0.269, 0.731] 17.31
kueri (1, 1) -> [0.5, 0.5] 15.0
kueri (0, 0) -> [0.5, 0.5] 15.0`,
      catatan: `**Hasilnya bukan 10,** walaupun kuncinya cocok persis. Attention mengambil **campuran**, bukan memilih satu.

**Kueri yang lebih panjang membuatnya lebih tegas.** Dengan (5, 0), hampir semua bobotnya jatuh ke yang pertama. Itulah alasan pembagian √d: pada dimensi besar, kecocokannya cenderung besar, softmax-nya menjadi terlalu tegas, dan gradiennya hilang.`
    },
    {
      petunjuk: 'Pembandingnya: besok sama dengan hari ini. Bagi datanya menurut waktu, bukan diacak.',
      jawab: `**Dua pembanding yang wajib:**

- **Besok = hari ini.** Tidak perlu belajar apa pun, dan sulit dikalahkan
- **Rata-rata tanggal itu di tahun-tahun sebelumnya.** Mengenal musim, tetapi tidak mengenal keadaan minggu ini`,
      bahasa: 'python',
      kode: `import math, random
r = random.Random(4); hari = 365 * 5; a = 0; suhu = []                          # data buatan: musim + cuaca yang bertahan beberapa hari
for t in range(hari): a = .8 * a + r.gauss(0, 1); suhu.append(27 + 3 * math.sin(2 * math.pi * t / 365) + a)
latih, uji = range(1, 365 * 4), range(365 * 4, hari); galat = lambda f, H: sum(abs(f(t) - suhu[t]) for t in H) / len(H)
rapat = [sum(suhu[(k + d) % (365 * 4)] for k in range(h, 365 * 4, 365) for d in range(-10, 11)) / 84 for h in range(365)]; musim = lambda t: rapat[t % 365]     # 4 tahun, 21 hari di sekitarnya
print(f"besok = hari ini {galat(lambda t: suhu[t - 1], uji):.2f} | rata-rata tanggal itu {galat(musim, uji):.2f} | gabungan musim + 0,8 x simpangan kemarin {galat(lambda t: musim(t) + .8 * (suhu[t - 1] - musim(t - 1)), uji):.2f} derajat")
acak = set(r.sample(range(1, hari - 1), 365)); curang = lambda t: (suhu[t - 1] + suhu[t + 1]) / 2            # tetangga hari uji ada di data latih
print(f"dibagi acak, model bisa mengintip hari sesudahnya: {galat(curang, sorted(acak)):.2f} derajat, terlihat hebat tetapi palsu")`,
      keluaran: `besok = hari ini 0.83 | rata-rata tanggal itu 1.32 | gabungan musim + 0,8 x simpangan kemarin 0.78 derajat
dibagi acak, model bisa mengintip hari sesudahnya: 0.64 derajat, terlihat hebat tetapi palsu`,
      catatan: `**Cara membagi:** latih di tahun 1–3, validasi di tahun 4, uji di tahun 5. Selalu yang lama untuk belajar dan yang baru untuk menguji. (Di contoh ini tidak ada yang disetel, jadi tahun 4 ikut dipakai belajar.)

**Kenapa tidak boleh diacak:** hari ke-100 di data uji diapit hari ke-99 dan ke-101 di data latih. Modelnya cukup mengambil tengahnya, padahal saat dipakai sungguhan, hari esok belum terjadi.

**Dua kebocoran yang halus:** menghitung rata-rata dan simpangan baku untuk normalisasi dari **seluruh** data, dan jendela masukan yang melewati batas latih dan uji.

**Kalau RNN-mu tidak mengalahkan "besok = hari ini",** ia belum belajar apa-apa yang berguna.`
    }
  ]
});

/* ============================================================
   TAMBAHAN 26 Desember 2026 — mesin Boltzmann dan teori harmoni
   disebut di deskripsi resmi Kurikulum 2021. Rujukan: Ackley,
   Hinton & Sejnowski (1985); Smolensky (1986), harmony theory;
   Hinton (2002), contrastive divergence; Hinton (2010), A
   Practical Guide to Training Restricted Boltzmann Machines.
   ============================================================ */

TOPICS.push({
  id: 'jst-boltzmann',
  judul: 'Mesin Boltzmann & RBM',
  kategori: 'jst',
  tag: ['mesin boltzmann', 'RBM', 'contrastive divergence', 'simulated annealing', 'model energi', 'teori harmoni', 'model generatif'],
  ringkas: 'Jaringan Hopfield yang diberi dadu: kadang bergerak ke arah yang lebih buruk, supaya bisa keluar dari jebakan, dan akhirnya bisa membayangkan contoh baru.',

  fungsi: `**Mempelajari sebaran data, sehingga jaringan bisa melengkapi dan membuat contoh sendiri.**

Terpakai di:

- **Sejarah deep learning** — RBM ditumpuk untuk memulai jaringan dalam sekitar 2006
- **Rekomendasi** — dipakai di lomba Netflix
- **Optimasi** — simulated annealing memakai gagasan yang sama
- **Fisika** — menggambarkan keadaan banyak partikel`,

  feynman: {
    inti: `Kamu menggoyang kotak berisi kelereng di atas permukaan berlubang-lubang. Tanpa digoyang, kelereng berhenti di **lubang pertama** yang ditemuinya, walaupun ada lubang yang lebih dalam di sebelahnya.

Goyang kuat-kuat, dan kelereng meloncat ke mana saja. Lalu kurangi goyangannya **pelan-pelan**. Kelereng cenderung berakhir di lubang yang dalam, karena dari sana paling sulit keluar.

Mesin Boltzmann bekerja seperti itu. Lubang yang dalam adalah pola yang masuk akal, dan belajar berarti **menggali lubang** di tempat contohnya berada.`,
    istilah: [
      { awam: 'seberapa tidak nyaman sebuah keadaan', teknis: 'energi' },
      { awam: 'besarnya goyangan', teknis: 'suhu' },
      { awam: 'jaringan yang nyalanya diundi', teknis: 'unit stokastik' },
      { awam: 'versi tanpa sambungan di dalam satu lapis', teknis: 'RBM (Restricted Boltzmann Machine)' },
      { awam: 'belajar dari satu kali bolak-balik', teknis: 'contrastive divergence (CD-1)' }
    ],
    uji: [
      'Kenapa sesekali bergerak ke arah yang lebih buruk justru menolong?',
      'Apa yang "dibatasi" pada RBM, dan apa keuntungannya?',
      'Kenapa menghitung peluang yang tepat mustahil untuk jaringan besar?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung peluang dari energi, menjalankan pengambilan contoh Gibbs, dan melatih RBM kecil.',
    alat: ['`sklearn.neural_network.BernoulliRBM`', 'Python'],
    langkah: [
      { judul: 'Tulis fungsi energinya',
        isi: `Sambungan positif suka menyala bersama.` },
      { judul: 'Undi satu per satu',
        isi: `Peluang menyala mengikuti dorongan dari tetangganya.` },
      { judul: 'Batasi sambungannya',
        isi: `Lapis terlihat hanya tersambung ke lapis tersembunyi.` },
      { judul: 'Latih dengan CD-1',
        isi: `Dekati data, jauhi khayalannya.` },
      { judul: 'Periksa khayalannya',
        isi: `Biarkan ia menggambar sendiri dan lihat.` }
    ],
    cek: [
      'Hasil undian cocok dengan rumus pada jaringan kecil',
      'Peluang pada data naik selama latihan',
      'Khayalannya beragam, bukan satu gambar saja',
      'Dibandingkan dengan tebakan rata-rata'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — empat belas gambar yang digali dari 512',

  konsep: `
**Dari energi ke peluang**

Peluang sebuah keadaan sebanding dengan e pangkat minus energinya. Energi rendah berarti sering dikunjungi. Untuk mendapat peluang sebenarnya, semuanya harus dibagi jumlah dari **seluruh** keadaan (Z). Tiga unit punya 8 keadaan; seratus unit punya lebih dari 10³⁰, jadi Z tidak pernah dihitung.

**Hopfield yang diberi dadu**

Hopfield selalu turun, dan berhenti di lembah terdekat. Mesin Boltzmann menyala dengan peluang sigmoid dari dorongannya dibagi suhu. Suhu nol mengembalikannya menjadi Hopfield.

**Terbatas**

Pada RBM, unit di lapis yang sama tidak saling tersambung. Akibatnya, kalau lapis terlihat sudah diketahui, semua unit tersembunyi bisa diundi **sekaligus**.

**Belajar**

Aturannya: naikkan sambungan yang sering menyala bersama saat melihat **data**, turunkan yang sering menyala bersama saat ia **berkhayal**. Khayalan yang tepat butuh undian yang sangat lama. Hinton menunjukkan bahwa satu kali bolak-balik biasanya sudah cukup baik.

**Teori harmoni**

Smolensky mengusulkan model yang hampir sama pada 1986 dengan nama harmonium dan tanda terbalik: ia mencari **harmoni** terbesar, bukan energi terkecil. RBM adalah nama yang kemudian menang.

**Sekarang**

RBM jarang dipakai lagi; lapis ReLU, normalisasi, dan data besar membuat jaringan dalam bisa dilatih langsung. Tetapi gagasannya, belajar sebaran lalu menghasilkan contoh, hidup di model difusi dan model berbasis energi. Hopfield dan Hinton menerima Nobel Fisika 2024 atas dasar ini.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`w[i][j] += laju * (data_v[i] * data_h[j]
                   - khayal_v[i] * khayal_h[j])`,
      penjelasan: `
**Bagian 1**: peluang dari rumus dan dari 60.000 undian berdekatan: 0,364 dan 0,378 untuk keadaan paling nyaman.

**Bagian 2**: selalu turun mencapai dasar 63% waktu. Selalu panas hanya 9%, karena terus meloncat keluar. Didinginkan pelan **73%**. Lebih baik, tetapi bukan jaminan.

**Bagian 3**: hanya 14 dari 512 gambar yang berupa garis penuh. Setelah 3.000 contoh, separuh khayalannya berupa garis; setelah 12.000, **93%**.

**Bagian 4**: baris atas penuh dan sebagian baris kedua kosong. Hampir semua lanjutannya adalah pola garis yang sah, dan ada dua jawaban yang sama-sama masuk akal. Ia tidak memilih satu; ia memberi peluang untuk keduanya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Mesin Boltzmann: jaringan yang bermain dadu,
# dan versi terbatasnya (RBM).
# ============================================
import math
import random
from collections import Counter
from itertools import product

r = random.Random(1)


def sig(x):
    return 1 / (1 + math.exp(min(700, -x)))


W = {(0, 1): 2.0, (1, 2): -1.5, (0, 2): .5}
B = [-.5, 0, .3]


def energi(s):
    return -sum(w * s[i] * s[j] for (i, j), w in W.items()) \
        - sum(b * v for b, v in zip(B, s))


def dorongan(i, s):
    return B[i] + sum(w * s[a + b - i] for (a, b), w in W.items()
                      if i in (a, b))


print("1) Energi menentukan peluang")
S = list(product((0, 1), repeat=3))
Z = sum(math.exp(-energi(s)) for s in S)
s, C = [0, 0, 0], Counter()
for _ in range(60000):
    i = r.randrange(3)
    s[i] = int(r.random() < sig(dorongan(i, s)))
    C[tuple(s)] += 1
for q in sorted(S, key=energi)[:4]:
    print(f"   {q} energi {energi(q):+.1f}: rumus"
          f" {math.exp(-energi(q)) / Z:.3f}, bermain dadu {C[q] / 60000:.3f}")

print("\n2) Keluar dari lembah yang salah")
n = 12
J = [[0] * n for _ in range(n)]
for a in range(n):
    for b in range(a):
        J[a][b] = J[b][a] = r.choice((-1, 1)) * r.random()


def E2(s):
    return -sum(J[a][b] * s[a] * s[b] for a in range(n) for b in range(a))


terbaik = min(E2(s) for s in product((-1, 1), repeat=n))


def cari(suhu):
    s = [r.choice((-1, 1)) for _ in range(n)]
    for t in suhu:
        for i in range(n):
            h = sum(J[i][k] * s[k] for k in range(n))
            s[i] = (1 if h > 0 else -1) if t == 0 else \
                (1 if r.random() < sig(2 * h / t) else -1)
    return E2(s) < terbaik + 1e-9


for nama, T in (("selalu turun (Hopfield)", [0] * 40),
                ("selalu panas", [2] * 40),
                ("didinginkan pelan", [3 * .87 ** k for k in range(36)]
                 + [0] * 4)):
    print(f"   {nama:<24}: mencapai dasar"
          f" {sum(cari(T) for _ in range(300)) / 300:.0%}")

print("\n3) RBM belajar pola garis 3 x 3")
POLA = {tuple(int(a >> k & 1) for k in range(3) for _ in range(3))
        for a in range(8)}
POLA |= {tuple(int(a >> k & 1) for _ in range(3) for k in range(3))
         for a in range(8)}
POLA = sorted(POLA)
V, H = 9, 12
w = [[r.gauss(0, .1) for _ in range(H)] for _ in range(V)]
bv, bh = [0.0] * V, [0.0] * H


def ke_h(v):
    return [sig(bh[j] + sum(w[i][j] for i in range(V) if v[i]))
            for j in range(H)]


def ke_v(h):
    return [sig(bv[i] + sum(w[i][j] for j in range(H) if h[j]))
            for i in range(V)]


def dadu(p):
    return [int(r.random() < q) for q in p]


def bebas(v):                         # energi bebas, h sudah dijumlahkan
    return -sum(b * x for b, x in zip(bv, v)) - sum(
        math.log1p(math.exp(bh[j] + sum(w[i][j] for i in range(V) if v[i])))
        for j in range(H))


def jatah():
    L = [math.exp(-bebas(v)) for v in product((0, 1), repeat=V)]
    return sum(math.exp(-bebas(v)) for v in POLA) / sum(L)


print(f"   {len(POLA)} pola garis dari 512 gambar; menebak acak"
      f" {len(POLA) / 512:.1%}")
for putaran in range(1, 12001):
    v = r.choice(POLA)
    p0 = ke_h(v)
    v1 = dadu(ke_v(dadu(p0)))
    p1 = ke_h(v1)                     # CD-1: satu langkah bolak-balik
    for i in range(V):
        for j in range(H):
            w[i][j] += .1 * (v[i] * p0[j] - v1[i] * p1[j])
        bv[i] += .1 * (v[i] - v1[i])
    for j in range(H):
        bh[j] += .1 * (p0[j] - p1[j])
    if putaran in (100, 3000, 12000):
        print(f"   {putaran:5} contoh: peluang pada pola garis {jatah():.0%}")

print("\n4) Melengkapi gambar yang separuhnya hilang")
C = Counter()
for _ in range(400):
    v = [1, 1, 1, 0, 0] + dadu([.5] * 4)
    for _ in range(20):
        v = [1, 1, 1, 0, 0] + dadu(ke_v(dadu(ke_h(v))))[5:]
    C["".join(map(str, v))] += 1
for g, k in C.most_common(3):
    print(f"   {g[:3]}/{g[3:6]}/{g[6:]}: {k / 400:.0%}",
          "<- pola garis" if tuple(map(int, g)) in POLA else "")`
  },

  output: `1) Energi menentukan peluang
   (1, 1, 0) energi -1.5: rumus 0.364, bermain dadu 0.378
   (1, 1, 1) energi -0.8: rumus 0.181, bermain dadu 0.181
   (0, 0, 1) energi -0.3: rumus 0.110, bermain dadu 0.106
   (1, 0, 1) energi -0.3: rumus 0.110, bermain dadu 0.104

2) Keluar dari lembah yang salah
   selalu turun (Hopfield) : mencapai dasar 63%
   selalu panas            : mencapai dasar 9%
   didinginkan pelan       : mencapai dasar 73%

3) RBM belajar pola garis 3 x 3
   14 pola garis dari 512 gambar; menebak acak 2.7%
     100 contoh: peluang pada pola garis 3%
    3000 contoh: peluang pada pola garis 49%
   12000 contoh: peluang pada pola garis 93%

4) Melengkapi gambar yang separuhnya hilang
   111/000/111: 69% <- pola garis
   111/000/000: 24% <- pola garis
   111/000/110: 4%`,

  proyek: [
    {
      nama: 'Melengkapi separuh tangan, dan gagal (dataset gambar tangan, praktikum Kecerdasan Buatan)',
      isi: `Contoh garis 3 × 3 terlihat meyakinkan. Untuk catatan ini kucoba yang lebih sulit: gambar tangan dari praktikum dijadikan hitam putih 16 × 16, RBM dilatih dengan 96 unit tersembunyi, lalu separuh **kanan** gambar uji ditutup dan ia diminta melengkapinya.

| Cara melengkapi | Piksel yang benar |
|---|---|
| menebak gambar rata-rata | **85,2%** |
| RBM | 84,8% |
| menyalin contoh yang separuh kirinya paling mirip | 81,0% |

RBM-ku tidak lebih baik daripada menebak rata-rata. Angka 84,8% terdengar bagus sampai baris pertama ada di sebelahnya: sebagian besar gambarnya latar, dan latar mudah ditebak.

Mungkin latihannya kurang lama, atau unitnya kurang banyak. Mungkin juga ukurannya salah, karena jari yang bergeser satu piksel dihitung salah dua kali. Aku tidak tahu yang mana, dan itu kutulis apa adanya.

Yang pasti, tanpa pembanding yang bodoh, tabel ini akan berjudul "RBM melengkapi gambar dengan ketepatan 84,8%".`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mendinginkan terlalu cepat',
      kenapa: 'Terjebak seperti Hopfield biasa.',
      benar: 'Turunkan pelan, dan ulangi dari awal yang berbeda.'
    },
    {
      salah: 'Menilai RBM dari galat penyusunan ulang saja',
      kenapa: 'Galatnya bisa turun walaupun khayalannya buruk.',
      benar: 'Lihat contoh yang ia hasilkan sendiri.'
    },
    {
      salah: 'Menyambungkan unit di lapis yang sama',
      kenapa: 'Tidak bisa diundi sekaligus lagi.',
      benar: 'Pertahankan batasannya, atau terima biayanya.'
    },
    {
      salah: 'Melaporkan ketepatan tanpa pembanding',
      kenapa: 'Latar yang luas membuat angka apa pun tampak tinggi.',
      benar: 'Sertakan tebakan rata-rata.'
    }
  ],

  analogi: `Penari di pesta. Saat musiknya kencang, semua orang bergerak ke mana saja. Musiknya melambat, dan orang mulai mendekati teman yang mereka sukai. Saat musik berhenti, kelompok yang terbentuk hampir selalu yang paling nyaman, **asalkan musiknya tidak dimatikan mendadak**.`,

  latihan: [
    'Hitung energi keadaan (1, 0, 0) dengan tangan dari bobot di contoh.',
    'Ubah laju pendinginan dari 0,87 menjadi 0,5. Berapa persen yang berhasil?',
    'Kurangi unit tersembunyi menjadi 4. Berapa peluang pada pola garis?',
    'Beri masukan baris atas 1 0 1. Apa yang dibayangkan RBM, dan kenapa?'
  ],
  kunci: [
    {
      petunjuk: 'Hanya unit 1 yang menyala, jadi tidak ada sambungan yang ikut dihitung. Sisanya hanya biasnya, dengan tanda dibalik.',
      jawab: `E = −(jumlah w × sᵢ × sⱼ) − (jumlah b × s)

- Sambungan: 2·1·0 + (−1,5)·0·0 + 0,5·1·0 = 0
- Bias: −0,5 × 1 = −0,5
- E = −0 − (−0,5) = **+0,5**`,
      bahasa: 'python',
      kode: `import math
from itertools import product
W = {(0, 1): 2.0, (1, 2): -1.5, (0, 2): .5}; B = [-.5, 0, .3]
E = lambda s: -sum(w * s[i] * s[j] for (i, j), w in W.items()) - sum(b * v for b, v in zip(B, s)); S = list(product((0, 1), repeat=3)); Z = sum(math.exp(-E(s)) for s in S)
for s in sorted(S, key=E): print(s, f"energi {E(s):+.1f}, peluang {math.exp(-E(s)) / Z:.3f}")`,
      keluaran: `(1, 1, 0) energi -1.5, peluang 0.364
(1, 1, 1) energi -0.8, peluang 0.181
(0, 0, 1) energi -0.3, peluang 0.110
(1, 0, 1) energi -0.3, peluang 0.110
(0, 0, 0) energi -0.0, peluang 0.081
(0, 1, 0) energi -0.0, peluang 0.081
(1, 0, 0) energi +0.5, peluang 0.049
(0, 1, 1) energi +1.2, peluang 0.024`,
      catatan: `**Keadaan ini termasuk yang paling jarang.** Unit 1 enggan menyala sendirian (biasnya negatif), tetapi mau menyala kalau unit 2 ikut menyala, karena sambungannya 2.

**Perhatikan (1, 1, 0):** energinya −1,5, padahal hanya berbeda satu unit. Itulah arti sambungan yang kuat.`
    },
    {
      petunjuk: 'Pendinginan yang terlalu cepat hampir sama dengan tidak pernah panas. Bandingkan pada banyak soal, bukan satu saja.',
      jawab: 'Hasil satu soal sangat bergantung pada bobot acaknya, jadi di sini dipakai 40 soal berbeda.',
      bahasa: 'python',
      kode: `import math, random
from itertools import product
r = random.Random(1); n = 10; sig = lambda x: 1 / (1 + math.exp(-x)) if x > -500 else 0.0
def soal():
    J = [[0] * n for _ in range(n)]
    for a in range(n):
        for b in range(a): J[a][b] = J[b][a] = r.choice((-1, 1)) * r.random()
    E = lambda s: -sum(J[a][b] * s[a] * s[b] for a in range(n) for b in range(a)); return J, E, min(E(s) for s in product((-1, 1), repeat=n) if s[0] == 1)
SOAL = [soal() for _ in range(40)]
def cari(J, E, dasar, suhu):
    s = [r.choice((-1, 1)) for _ in range(n)]
    for t in suhu:
        for i in range(n): h = sum(J[i][k] * s[k] for k in range(n)); s[i] = (1 if h > 0 else -1) if t < 1e-3 else 1 if r.random() < sig(2 * h / t) else -1
    return E(s) < dasar + 1e-9
for nama, T in (("tanpa panas", [0] * 40), ("laju 0,5", [3 * .5 ** k for k in range(40)]), ("laju 0,87", [3 * .87 ** k for k in range(40)]), ("laju 0,95, 120 putaran", [3 * .95 ** k for k in range(120)])): print(f"{nama:<23}: mencapai dasar {sum(cari(*q, T) for q in SOAL for _ in range(40)) / 1600:.0%}")`,
      keluaran: `tanpa panas            : mencapai dasar 54%
laju 0,5               : mencapai dasar 66%
laju 0,87              : mencapai dasar 77%
laju 0,95, 120 putaran : mencapai dasar 80%`,
      catatan: `**Laju 0,5 berada di antara keduanya.** Suhunya turun dari 3 menjadi di bawah 0,1 hanya dalam lima putaran, jadi waktu untuk keluar dari lembah yang salah sangat sedikit.

**Pada program di halaman ini,** mengganti 0,87 menjadi 0,5 memberi 64%, sedangkan 0,87 memberi 73% dan tanpa panas 63%. Jadi pendinginan secepat itu hampir tidak ada gunanya.

**Aturan praktisnya:** habiskan sebagian besar waktunya di suhu tengah, saat jaringannya sudah condong ke lembah yang dalam tetapi masih bisa pindah.`
    },
    {
      petunjuk: 'Empat unit tersembunyi hanya punya 16 gabungan, padahal ada 14 pola yang harus diwakili.',
      bahasa: 'python',
      kode: `import math, random
from itertools import product
sig = lambda x: 1 / (1 + math.exp(-x)); V = 9
POLA = sorted({tuple(a >> k & 1 for k in range(3) for _ in range(3)) for a in range(8)} | {tuple(a >> k & 1 for _ in range(3) for k in range(3)) for a in range(8)})
def rbm(H, seed, putaran=12000):
    r = random.Random(seed); w = [[r.gauss(0, .1) for _ in range(H)] for _ in range(V)]; bv, bh = [0.0] * V, [0.0] * H
    ke_h = lambda v: [sig(bh[j] + sum(w[i][j] for i in range(V) if v[i])) for j in range(H)]; ke_v = lambda h: [sig(bv[i] + sum(w[i][j] for j in range(H) if h[j])) for i in range(V)]; dadu = lambda p: [int(r.random() < q) for q in p]
    for _ in range(putaran):
        v = r.choice(POLA); p0 = ke_h(v); v1 = dadu(ke_v(dadu(p0))); p1 = ke_h(v1)
        for i in range(V):
            for j in range(H): w[i][j] += .1 * (v[i] * p0[j] - v1[i] * p1[j])
            bv[i] += .1 * (v[i] - v1[i])
        for j in range(H): bh[j] += .1 * (p0[j] - p1[j])
    bobot = lambda v: math.exp(sum(b * x for b, x in zip(bv, v)) + sum(math.log1p(math.exp(bh[j] + sum(w[i][j] for i in range(V) if v[i]))) for j in range(H)))
    Z = sum(bobot(v) for v in product((0, 1), repeat=V)); return sum(bobot(v) for v in POLA) / Z
for H in (4, 12): h = sorted(rbm(H, s) for s in range(3)); print(f"{H:>2} unit tersembunyi: peluang pada pola garis {h[1]:.0%} (3 benih: {', '.join(f'{v:.0%}' for v in h)})")`,
      keluaran: ` 4 unit tersembunyi: peluang pada pola garis 51% (3 benih: 46%, 51%, 73%)
12 unit tersembunyi: peluang pada pola garis 95% (3 benih: 94%, 95%, 95%)`,
      catatan: `**Dengan 4 unit, peluangnya hanya sekitar separuh** dari yang dicapai 12 unit, dan hasilnya jauh lebih bergantung pada benihnya.

**Kenapa tidak cukup, padahal 16 gabungan lebih banyak dari 14 pola:** unit-unitnya tidak bebas dipasangkan dengan pola. Setiap unit menambahkan dorongan yang **tetap** ke setiap piksel. Garis mendatar dan garis tegak membutuhkan dorongan yang saling bertentangan, jadi perlu unit tambahan untuk memisahkannya.

**Menambah unit terus juga ada batasnya.** Pada data sungguhan, unit yang terlalu banyak mulai menghafal.`
    },
    {
      petunjuk: 'Pola garis mendatar selalu punya baris yang seragam. Apakah 1 0 1 seragam?',
      jawab: '**Yang diharapkan: 101 / 101 / 101,** yaitu garis tegak di kolom 1 dan 3. Baris 1 0 1 tidak seragam, jadi semua pola mendatar gugur. Dari 14 pola, hanya satu yang tersisa.',
      bahasa: 'python',
      kode: `import math, random
from collections import Counter
r = random.Random(1); sig = lambda x: 1 / (1 + math.exp(-x)); V, H = 9, 12; dadu = lambda p: [int(r.random() < q) for q in p]
POLA = sorted({tuple(a >> k & 1 for k in range(3) for _ in range(3)) for a in range(8)} | {tuple(a >> k & 1 for _ in range(3) for k in range(3)) for a in range(8)})
w = [[r.gauss(0, .1) for _ in range(H)] for _ in range(V)]; bv, bh = [0.0] * V, [0.0] * H
ke_h = lambda v: [sig(bh[j] + sum(w[i][j] for i in range(V) if v[i])) for j in range(H)]; ke_v = lambda h: [sig(bv[i] + sum(w[i][j] for j in range(H) if h[j])) for i in range(V)]
for _ in range(12000):
    v = r.choice(POLA); p0 = ke_h(v); v1 = dadu(ke_v(dadu(p0))); p1 = ke_h(v1)
    for i in range(V):
        for j in range(H): w[i][j] += .1 * (v[i] * p0[j] - v1[i] * p1[j])
        bv[i] += .1 * (v[i] - v1[i])
    for j in range(H): bh[j] += .1 * (p0[j] - p1[j])
for atas in ([1, 0, 1], [1, 1, 1], [0, 0, 0]):
    C = Counter()
    for _ in range(400):
        v = atas + dadu([.5] * 6)
        for _ in range(30): v = atas + dadu(ke_v(dadu(ke_h(v))))[3:]
        C["".join(map(str, v))] += 1
    print("baris atas", *atas, "->", ", ".join(f"{g[:3]}/{g[3:6]}/{g[6:]} {k / 400:.0%}" for g, k in C.most_common(4)))`,
      keluaran: `baris atas 1 0 1 -> 101/101/101 80%, 101/000/111 8%, 101/111/000 3%, 101/000/000 2%
baris atas 1 1 1 -> 111/111/000 28%, 111/000/111 27%, 111/000/000 24%, 111/111/111 12%
baris atas 0 0 0 -> 000/111/111 52%, 000/000/111 22%, 000/111/000 15%, 000/000/000 5%`,
      catatan: `**Bandingkan dengan 1 1 1.** Baris itu cocok dengan empat pola mendatar (dua baris di bawahnya bebas), jadi khayalannya terbagi-bagi. Makin sedikit pola yang cocok, makin yakin RBM-nya.

**Tidak pernah 100%,** karena RBM bermain dadu, dan pelatihannya menyisakan sedikit peluang untuk gambar yang bukan pola.`
    }
  ]
});

TOPICS.push({
  id: 'jst-rbf-bam-art',
  judul: 'RBF, BAM & ART',
  kategori: 'jst',
  tag: [
    'RBF',
    'radial basis function',
    'BAM',
    'bidirectional associative memory',
    'ART',
    'adaptive resonance',
    'vigilance',
    'plastisitas'
  ],
  ringkas: 'Tiga jaringan klasik: yang menilai kedekatan, yang mengingat pasangan dua arah, dan yang membuat kelas baru saat perlu.',
  fungsi: `**Melengkapi jaringan klasik yang sering ada di silabus JST tetapi jarang dijelaskan dengan contoh.**

Terpakai di:

- **RBF** — peramalan dan pengendali, karena cepat dilatih
- **BAM** — mengingat pasangan, misalnya wajah dan nama
- **ART** — mengelompokkan data yang terus berdatangan tanpa melupakan yang lama
- **Ujian** — hitungan BAM dan ART1 sering keluar`,
  feynman: {
    inti: `**RBF**: beberapa pos ronda di kampung. Setiap pos berteriak makin keras kalau kejadiannya makin **dekat**. Dari kerasnya teriakan, kamu tahu kejadiannya di mana.

**BAM**: dengar lagu, ingat orangnya. Lihat orangnya, ingat lagunya. **Dua arah**, memakai ingatan yang sama.

**ART**: anak kecil melihat hewan. "Itu kucing." Hewan berikutnya agak mirip: tetap kucing. Lalu datang sapi. Terlalu berbeda, jadi ia membuat kotak baru: "sapi". Seberapa cerewet ia dalam membedakan, itulah **vigilance**.`,
    istilah: [
      {
        awam: 'pos ronda',
        teknis: 'pusat (center)'
      },
      {
        awam: 'jangkauan teriakan',
        teknis: 'sebaran (sigma)'
      },
      {
        awam: 'ingatan dua arah',
        teknis: 'BAM'
      },
      {
        awam: 'kotak baru',
        teknis: 'kategori baru'
      },
      {
        awam: 'tingkat kecerewetan',
        teknis: 'vigilance (rho)'
      },
      {
        awam: 'belajar yang baru tanpa lupa yang lama',
        teknis: 'dilema stabilitas-plastisitas'
      }
    ],
    uji: [
      'Kenapa RBF bisa menyelesaikan XOR dengan satu lapisan bobot yang dilatih?',
      'Berapa kira-kira pasangan yang bisa diingat BAM?',
      'Apa yang terjadi kalau vigilance ART dinaikkan mendekati 1?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung bobot BAM dengan tangan, menjalankan ART1, dan menyelesaikan XOR dengan RBF.',
    alat: [
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Selesaikan XOR dengan RBF',
        isi: 'Dua pusat di (0,0) dan (1,1). Hitung jarak keempat titik ke keduanya.'
      },
      {
        judul: 'Gambar hasilnya',
        isi: 'Di ruang baru, keempat titik bisa dipisah satu garis.'
      },
      {
        judul: 'Hitung bobot BAM',
        isi: 'Untuk dua pasangan bipolar, jumlahkan xᵀy.'
      },
      {
        judul: 'Panggil ke dua arah',
        isi: 'x ke y, lalu y ke x. Coba dengan satu bit rusak.'
      },
      {
        judul: 'Jalankan ART1',
        isi: 'Satu per satu, dengan vigilance 0,5. Catat kategori yang dibuat.'
      },
      {
        judul: 'Naikkan vigilance',
        isi: 'Ulangi dengan 0,8. Hitung kategorinya.'
      }
    ],
    cek: [
      'XOR benar di keempat titik',
      'BAM memulihkan pasangan walau satu bit rusak',
      'Vigilance tinggi menghasilkan kategori lebih banyak'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**RBF**

\`φ(x) = exp(−‖x − c‖² / 2σ²)\` lalu \`y = Σ w·φ\`

- Tahap 1: pusat dipilih, biasanya dengan k-means
- Tahap 2: bobot dihitung langsung dengan kuadrat terkecil

| | MLP | RBF |
|---|---|---|
| Neuron tersembunyi | membagi ruang dengan garis | menyala di sekitar satu titik |
| Pelatihan | backpropagation, lama | dua tahap, cepat |
| Jauh dari data latih | bisa menebak sembarangan dengan yakin | mendekati nol |
| Dimensi tinggi | lebih tahan | butuh pusat sangat banyak |

**BAM (Kosko)**

- Bobot: W = Σ xᵀy, dengan nilai bipolar (−1, 1)
- Maju: y = tanda(x·W). Balik: x = tanda(y·Wᵀ)
- Bolak-balik sampai tidak berubah
- Kapasitasnya paling banyak sekitar min(n, m), dan praktiknya lebih kecil

**ART1** (masukan biner)

- Pilih kategori yang paling cocok
- Uji: \`|x ∧ w| / |x| ≥ ρ\`
- Lolos: pola kategori menjadi x ∧ w. Gagal: coba kategori berikutnya. Semua gagal: buat baru.

ART2 untuk angka kontinu. **Fuzzy ART** mengganti ∧ dengan min.

**Dilema stabilitas-plastisitas**: jaringan biasa yang dilatih data baru bisa melupakan yang lama (*catastrophic forgetting*). ART menjawabnya dengan membuat kategori baru, bukan menimpa.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `import math

pusat = [(0, 0), (1, 1)]
for p, benar in (((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)):
    f = [math.exp(-math.dist(p, c) ** 2) for c in pusat]
    print(p, "->", [round(v, 2) for v in f], "jumlah %.2f" % sum(f), "| XOR", benar)`,
      penjelasan: `Di ruang asli, XOR tidak bisa dipisah satu garis. Setelah diganti menjadi "seberapa dekat dengan pusat", titik (0,1) dan (1,0) jatuh di tempat **yang sama**.

Sekarang satu ambang cukup: jumlah di bawah 1 berarti 1, di atasnya berarti 0.

Trik ini sama dengan **kernel RBF** pada SVM: ubah ruangnya, lalu pakai garis lurus.`
    }
  ],
  kode: {
    python: String.raw`import math
import random

# ---------- 1. RBF menebak sinus ----------
def selesaikan(A, b):                                  # eliminasi Gauss
    n = len(b); M = [r[:] + [v] for r, v in zip(A, b)]
    for i in range(n):
        p = max(range(i, n), key=lambda r: abs(M[r][i])); M[i], M[p] = M[p], M[i]
        for r in range(n):
            if r != i:
                f = M[r][i] / M[i][i]; M[r] = [a - f * c for a, c in zip(M[r], M[i])]
    return [M[i][n] / M[i][i] for i in range(n)]
random.seed(2)
X = [i * 2 * math.pi / 40 for i in range(41)]
Y = [math.sin(x) + random.gauss(0, 0.1) for x in X]
def latih(pusat, s):
    F = [[math.exp(-(x - c) ** 2 / (2 * s * s)) for c in pusat] for x in X]
    n = len(pusat)
    A = [[sum(f[i] * f[j] for f in F) + (1e-6 if i == j else 0) for j in range(n)] for i in range(n)]
    w = selesaikan(A, [sum(f[i] * y for f, y in zip(F, Y)) for i in range(n)])
    return lambda x: sum(a * math.exp(-(x - c) ** 2 / (2 * s * s)) for a, c in zip(w, pusat))
print("== RBF, 6 pusat ==")
pusat = [i * 2 * math.pi / 5 for i in range(6)]
for s in (0.1, 1.0):
    f = latih(pusat, s)
    print("sebaran %.1f: galat rata-rata %.3f" % (s, sum(abs(f(x) - math.sin(x)) for x in X) / len(X)))
print("jauh di luar data, x = 20: %.3f" % f(20))

# ---------- 2. BAM ----------
tanda = lambda v, lama: [1 if a > 0 else -1 if a < 0 else b for a, b in zip(v, lama)]
PASANG = [([1, 1, 1, -1, -1, -1], [1, 1, -1, -1]), ([1, -1, 1, -1, 1, -1], [1, -1, 1, -1])]
W = [[sum(x[i] * y[j] for x, y in PASANG) for j in range(4)] for i in range(6)]
def ingat(x):
    y = [1] * 4
    for _ in range(10):
        y2 = tanda([sum(x[i] * W[i][j] for i in range(6)) for j in range(4)], y)
        x2 = tanda([sum(W[i][j] * y2[j] for j in range(4)) for i in range(6)], x)
        if (x2, y2) == (x, y): break
        x, y = x2, y2
    return x, y
print("\n== BAM ==\nbobot:", *W, sep="\n  ")
for x, y in PASANG:
    rusak = [-x[0]] + x[1:]
    a, b = ingat(rusak)
    print("bit pertama rusak -> x pulih:", a == x, "| pasangannya benar:", b == y)

# ---------- 3. ART1 ----------
DATA = {"A": "11110000", "B": "11100000", "C": "00001111", "D": "00000111", "E": "11000011", "F": "11110001"}
def art(rho):
    kat = []
    for nama, s in DATA.items():
        x = {i for i, c in enumerate(s) if c == "1"}
        for k in sorted(kat, key=lambda k: -len(x & k[0]) / (0.5 + len(k[0]))):
            if len(x & k[0]) / len(x) >= rho:
                k[0] &= x; k[1].append(nama); break
        else:
            kat.append([set(x), [nama]])
    return ["".join(k[1]) for k in kat]
print("\n== ART1 ==")
for r in (0.3, 0.6, 0.9):
    print("vigilance", r, "->", art(r))`
  },
  output: `== RBF, 6 pusat ==
sebaran 0.1: galat rata-rata 0.519
sebaran 1.0: galat rata-rata 0.048
jauh di luar data, x = 20: 0.000

== BAM ==
bobot:
  [2, 0, 0, -2]
  [0, 2, -2, 0]
  [2, 0, 0, -2]
  [-2, 0, 0, 2]
  [0, -2, 2, 0]
  [-2, 0, 0, 2]
bit pertama rusak -> x pulih: True | pasangannya benar: True
bit pertama rusak -> x pulih: True | pasangannya benar: True

== ART1 ==
vigilance 0.3 -> ['ABEF', 'CD']
vigilance 0.6 -> ['ABF', 'CD', 'E']
vigilance 0.9 -> ['AB', 'CD', 'E', 'F']`,
  proyek: [
    {
      nama: 'Aturan Hebb yang muncul lagi (percobaan untuk catatan ini)',
      isi: `Bobot BAM kuhitung dengan menjumlahkan hasil kali pasangan. Itu persis aturan Hebb di halaman sebelumnya, dan persis cara jaringan Hopfield menyimpan pola. BAM hanyalah Hopfield yang masukan dan keluarannya dipisah.

Setelah melihat ketiganya memakai satu rumus, aku tidak lagi menghafalnya sebagai tiga bab.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memakai nilai 0 dan 1 untuk BAM.',
      kenapa: 'Nol tidak menyumbang apa pun ke bobot, sehingga ingatannya jauh lebih lemah.',
      benar: 'Ubah menjadi −1 dan 1.'
    },
    {
      salah: 'Memilih sebaran RBF sembarangan.',
      kenapa: 'Terlalu sempit membuat celah antarpusat, terlalu lebar membuat semua neuron menyala sama.',
      benar: 'Mulai dari jarak rata-rata antarpusat, lalu setel dengan data validasi.'
    },
    {
      salah: 'Menganggap urutan data tidak berpengaruh di ART.',
      kenapa: 'Kategori dibentuk oleh yang datang lebih dulu, lalu menyusut.',
      benar: 'Coba beberapa urutan, dan laporkan seberapa berubah hasilnya.'
    }
  ],
  analogi: `Tiga cara menata lemari buku.

**RBF**: beberapa rak punya tema. Buku baru ditimbang kedekatannya ke setiap tema. **BAM**: setiap buku punya kembaran di lemari seberang. Tunjuk salah satu, yang lain ketemu. **ART**: penjaga yang cerewet. Buku yang tidak cukup mirip dengan rak mana pun mendapat rak baru, dan rak lama tidak pernah dibongkar.`,
  latihan: [
    'Hitung bobot BAM untuk satu pasangan x = (1, −1, 1), y = (1, −1).',
    'Tambahkan pasangan ketiga ke BAM. Apakah semuanya masih teringat?',
    'Jalankan ART dengan urutan terbalik. Apakah kategorinya sama?',
    'Kenapa keluaran RBF mendekati nol di tempat yang jauh dari data, dan kapan itu menguntungkan?'
  ],
  kunci: [
    {
      petunjuk: 'W(i, j) = x(i) × y(j).',
      jawab: `| | y₁ = 1 | y₂ = −1 |
|---|---|---|
| x₁ = 1 | 1 | −1 |
| x₂ = −1 | −1 | 1 |
| x₃ = 1 | 1 | −1 |`,
      bahasa: 'python',
      kode: `x, y = (1, -1, 1), (1, -1); W = [[a * b for b in y] for a in x]; t = lambda v: tuple(1 if a > 0 else -1 for a in v)
maju = lambda x: tuple(sum(x[i] * W[i][j] for i in range(3)) for j in range(2)); balik = lambda y: tuple(sum(W[i][j] * y[j] for j in range(2)) for i in range(3))
print("W =", W); print("maju dari x:", maju(x), "->", t(maju(x)), "| balik dari y:", balik(y), "->", t(balik(y)))
s = (-1, -1, 1); print("x rusak satu angka", s, "->", t(maju(s)), "->", t(balik(t(maju(s))))); s = (-1, 1, 1); print("x rusak dua angka ", s, "->", t(maju(s)), "->", t(balik(t(maju(s)))))`,
      keluaran: `W = [[1, -1], [-1, 1], [1, -1]]
maju dari x: (3, -3) -> (1, -1) | balik dari y: (2, -2, 2) -> (1, -1, 1)
x rusak satu angka (-1, -1, 1) -> (1, -1) -> (1, -1, 1)
x rusak dua angka  (-1, 1, 1) -> (-1, 1) -> (-1, 1, -1)`,
      catatan: `**Satu angka yang rusak masih pulih.** Hasil majunya (1, −1): tandanya tetap benar, hanya lebih lemah.

**Dua angka yang rusak berbalik ke kebalikannya,** (−1, 1, −1). Seperti Hopfield, kebalikan setiap pasangan juga ikut teringat tanpa diminta.`
    },
    {
      petunjuk: 'Kapasitasnya paling banyak sekitar min(6, 4), dan biasanya kurang. Coba semua kemungkinan pasangan ketiga.',
      bahasa: 'python',
      kode: `from itertools import product
t = lambda v, lama: tuple(1 if a > 0 else -1 if a < 0 else b for a, b in zip(v, lama))
DUA = [((1, 1, 1, -1, -1, -1), (1, 1, -1, -1)), ((1, -1, 1, -1, 1, -1), (1, -1, 1, -1))]
def teringat(P):
    W = [[sum(x[i] * y[j] for x, y in P) for j in range(4)] for i in range(6)]
    return [t([sum(x[i] * W[i][j] for i in range(6)) for j in range(4)], y) == y and t([sum(W[i][j] * y[j] for j in range(4)) for i in range(6)], x) == x for x, y in P]
def pulih(P):                                                          # berapa dari 6 kerusakan satu angka yang kembali
    W = [[sum(x[i] * y[j] for x, y in P) for j in range(4)] for i in range(6)]; hasil = []
    for x, y in P:
        n = 0
        for k in range(6):
            a, b = tuple(-v if i == k else v for i, v in enumerate(x)), (1,) * 4
            for _ in range(6): b = t([sum(a[i] * W[i][j] for i in range(6)) for j in range(4)], b); a = t([sum(W[i][j] * b[j] for j in range(4)) for i in range(6)], a)
            n += (a, b) == (x, y)
        hasil.append(f"{n}/6")
    return hasil
ada = {x for x, _ in DUA} | {tuple(-v for v in x) for x, _ in DUA}; semua = [(x, y) for x in product((1, -1), repeat=6) if x not in ada for y in product((1, -1), repeat=4)]
hasil = {p: teringat(DUA + [p]) for p in semua}; print(f"dari {len(semua)} pasangan ketiga yang mungkin, {sum(map(all, hasil.values()))} ({sum(map(all, hasil.values())) / len(semua):.0%}) membuat ketiganya teringat")
print("dua pasangan saja      : pulih dari satu angka rusak", pulih(DUA))
for n, p in (("x dan y serba berbeda  ", ((1, 1, -1, -1, 1, 1), (1, -1, -1, 1))), ("x mirip, y berkebalikan", ((1, 1, 1, -1, -1, 1), (-1, -1, 1, 1))), ("x mirip kedua x lama   ", ((1, 1, 1, -1, 1, -1), (-1, 1, 1, 1)))): print(f"{n}: teringat {hasil[p]}, pulih {pulih(DUA + [p])}")`,
      keluaran: `dari 960 pasangan ketiga yang mungkin, 912 (95%) membuat ketiganya teringat
dua pasangan saja      : pulih dari satu angka rusak ['4/6', '4/6']
x dan y serba berbeda  : teringat [True, True, True], pulih ['4/6', '4/6', '4/6']
x mirip, y berkebalikan: teringat [True, True, True], pulih ['0/6', '6/6', '0/6']
x mirip kedua x lama   : teringat [True, True, False], pulih ['4/6', '4/6', '0/6']`,
      catatan: `**Hampir selalu masih teringat,** kalau masukannya utuh. Yang gagal adalah x yang mirip **kedua** x lama sekaligus, dan yang terlupakan justru pasangan barunya.

**Namun ingatan gunanya untuk masukan yang rusak, dan di situlah bedanya terlihat.** Baris "x mirip, y berkebalikan" teringat semua, tetapi pasangan pertama dan ketiga tidak pernah pulih dari satu angka yang rusak. Keduanya hampir saling menghapus di dalam bobotnya.

**Bedanya dengan basis data:** menambah satu baris tidak pernah merusak baris lama. Di BAM, semua ingatan berbagi bobot yang sama.`
    },
    {
      petunjuk: 'ART memproses satu per satu, dan pola kategorinya berubah setiap kali ada anggota baru. Coba beberapa urutan.',
      bahasa: 'python',
      kode: `import random
DATA = {"A": "11110000", "B": "11100000", "C": "00001111", "D": "00000111", "E": "11000011", "F": "11110001"}
def art(rho, urutan):
    kat = []
    for nama in urutan:
        x = {i for i, c in enumerate(DATA[nama]) if c == "1"}
        for k in sorted(kat, key=lambda k: -len(x & k[0]) / (.5 + len(k[0]))):
            if len(x & k[0]) / len(x) >= rho: k[0] &= x; k[1].append(nama); break
        else: kat.append([set(x), [nama]])
    return sorted("".join(sorted(k[1])) for k in kat)
r = random.Random(1)
for rho in (.3, .6, .9): beda = {tuple(art(rho, r.sample("ABCDEF", 6))) for _ in range(200)}; print(f"vigilance {rho}: urutan asli {art(rho, 'ABCDEF')}, terbalik {art(rho, 'FEDCBA')} | dari 200 urutan acak ada {len(beda)} hasil berbeda")`,
      keluaran: `vigilance 0.3: urutan asli ['ABEF', 'CD'], terbalik ['AB', 'C', 'DEF'] | dari 200 urutan acak ada 4 hasil berbeda
vigilance 0.6: urutan asli ['ABF', 'CD', 'E'], terbalik ['A', 'BEF', 'CD'] | dari 200 urutan acak ada 5 hasil berbeda
vigilance 0.9: urutan asli ['AB', 'CD', 'E', 'F'], terbalik ['A', 'BF', 'C', 'D', 'E'] | dari 200 urutan acak ada 10 hasil berbeda`,
      catatan: `**Tidak sama, di ketiga vigilance.** Pola kategori hanya bisa **menyusut** (irisan), jadi siapa yang datang lebih dulu menentukan bentuk awalnya, dan siapa yang masih boleh masuk.

**Akibatnya untuk pemakaian:** jangan menyimpulkan apa pun dari satu urutan. Jalankan beberapa urutan, lalu percayai kelompok yang selalu muncul.

**Keuntungannya tetap ada:** ia bisa menerima data baru kapan saja tanpa melatih ulang semuanya.`
    },
    {
      petunjuk: 'Lihat rumusnya: apa yang terjadi pada exp(−jarak²) saat jaraknya besar?',
      jawab: '**Kenapa nol:** setiap neuron hanya menyala di sekitar pusatnya. Jauh dari semua pusat, semuanya padam, dan jumlah dari angka-angka nol adalah nol, berapa pun bobotnya.',
      bahasa: 'python',
      kode: `import math
pusat = [i * 2 * math.pi / 5 for i in range(6)]; nyala = lambda x: max(math.exp(-(x - c) ** 2 / 2) for c in pusat)
for x in (1, 3, 6.3, 8, 10, 20): print(f"x = {x:<4}: nyala terkuat {nyala(x):.4f} -> {'jawab' if nyala(x) > .3 else 'katakan TIDAK TAHU'}")`,
      keluaran: `x = 1   : nyala terkuat 0.9676 -> jawab
x = 3   : nyala terkuat 0.8883 -> jawab
x = 6.3 : nyala terkuat 0.9999 -> jawab
x = 8   : nyala terkuat 0.2291 -> katakan TIDAK TAHU
x = 10  : nyala terkuat 0.0010 -> katakan TIDAK TAHU
x = 20  : nyala terkuat 0.0000 -> katakan TIDAK TAHU`,
      catatan: `**Menguntungkan ketika lebih baik diam daripada salah:**

- **Mendeteksi data asing.** Nyala terkuatnya menjadi ukuran "pernah melihat yang seperti ini atau belum"
- **Kendali mesin.** Di luar daerah yang dikenal, keluaran nol lebih aman daripada perintah besar yang asal

**Merugikan ketika polanya berlanjut di luar data.** Harga yang terus naik akan ditebak nol di tahun depan. Untuk itu, pakai model yang bisa meneruskan garisnya.

**Ingat:** nol bukan berarti "jawabannya nol". Tanpa memeriksa nyalanya, keduanya tidak bisa dibedakan.`
    }
  ]
});

TOPICS.push({
  id: 'jst-autoencoder',
  judul: 'Dropout, Batch Norm, Autoencoder, GAN & Transfer',
  kategori: 'jst',
  tag: [
    'dropout',
    'batch normalization',
    'autoencoder',
    'GAN',
    'transfer learning',
    'fine-tuning',
    'regularisasi',
    'model generatif'
  ],
  ringkas: 'Teknik yang membuat jaringan dalam bisa dilatih, dan jaringan yang membuat data baru.',
  fungsi: `**Yang memisahkan jaringan saraf tahun 1990-an dari yang sekarang.**

Terpakai di:

- **Skripsi klasifikasi gambar** — hampir semua memakai transfer learning
- **Deteksi keanehan** — autoencoder yang bingung berarti datanya tidak biasa
- **Membuat gambar** — GAN, lalu model difusi
- **Melatih jaringan dalam** — dropout dan normalisasi`,
  feynman: {
    inti: `**Dropout**: latihan tim bola dengan beberapa pemain sengaja diliburkan acak. Tidak ada yang boleh bergantung pada satu bintang.

**Batch norm**: sebelum setiap lapisan, nilainya disamakan dulu skalanya. Seperti menyetel gitar sebelum setiap lagu.

**Autoencoder**: ceritakan film dua jam dalam satu kalimat, lalu temanmu menceritakannya kembali. Kalau ceritanya mirip, kalimatmu berhasil menangkap intinya.

**GAN**: pemalsu lukisan melawan polisi. Keduanya makin pintar karena satu sama lain.

**Transfer**: orang yang sudah bisa naik motor belajar mobil lebih cepat. Rambu dan jalannya sudah ia kenal.`,
    istilah: [
      {
        awam: 'pemain diliburkan acak',
        teknis: 'dropout'
      },
      {
        awam: 'menyetel gitar',
        teknis: 'normalisasi batch'
      },
      {
        awam: 'satu kalimat ringkasan',
        teknis: 'kode laten (bottleneck)'
      },
      {
        awam: 'pemalsu',
        teknis: 'generator'
      },
      {
        awam: 'polisi',
        teknis: 'diskriminator'
      },
      {
        awam: 'memakai kepandaian lama',
        teknis: 'transfer learning'
      }
    ],
    uji: [
      'Kenapa dropout dimatikan saat dipakai menebak?',
      'Apa yang terjadi kalau bottleneck autoencoder sama besar dengan masukannya?',
      'Kapan lapisan awal dibekukan, dan kapan ikut dilatih?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menjelaskan kelima teknik dengan satu kalimat, dan melatih autoencoder kecil untuk mendeteksi data aneh.',
    alat: [
      'Python 3',
      'PyTorch atau Keras untuk proyek sungguhan (opsional)'
    ],
    langkah: [
      {
        judul: 'Hitung dropout dengan tangan',
        isi: 'Empat angka, peluang mati 0,5. Yang selamat dikalikan dua.'
      },
      {
        judul: 'Normalkan satu batch',
        isi: 'Kurangi rata-rata, bagi simpangan baku.'
      },
      {
        judul: 'Latih autoencoder',
        isi: 'Empat masukan, dua di tengah, empat keluaran.'
      },
      {
        judul: 'Beri data aneh',
        isi: 'Lihat galat rekonstruksinya. Tentukan ambang dari data normal.'
      },
      {
        judul: 'Ambil model pralatih',
        isi: 'Bekukan semua, ganti lapisan terakhir, dan latih itu saja.'
      },
      {
        judul: 'Cairkan pelan-pelan',
        isi: 'Lapisan akhir ikut dilatih, dengan laju belajar sangat kecil.'
      }
    ],
    cek: [
      'Rata-rata sebelum dan sesudah dropout kira-kira sama',
      'Data aneh menghasilkan galat jauh lebih besar',
      'Ukuran masukan dan cara penskalaannya sama dengan model pralatih'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Mencegah overfitting dan menstabilkan**

| Teknik | Saat latihan | Saat dipakai |
|---|---|---|
| Dropout | matikan acak, kalikan yang selamat 1/(1 − p) | semua menyala |
| Batch norm | rata-rata dari batch ini | rata-rata berjalan yang disimpan |
| Layer norm | per contoh, dipakai transformer | sama |
| Augmentasi | gambar diputar dan digeser | tidak ada |
| Sambungan pintas (ResNet) | keluaran = F(x) + x | sama |

Lupa memindahkan model ke mode evaluasi (\`model.eval()\` di PyTorch) adalah kesalahan yang sangat umum.

**Autoencoder**

- Encoder → kode kecil → decoder. Labelnya adalah masukannya sendiri.
- *Denoising*: masukan diberi derau, targetnya yang bersih
- **VAE**: kodenya berupa sebaran, sehingga bisa diambil contoh baru
- Autoencoder linear mempelajari ruang yang sama dengan **PCA**

**GAN**

- Generator: derau menjadi data palsu
- Diskriminator: asli atau palsu?
- Masalahnya: *mode collapse* (hanya membuat satu jenis) dan pelatihan yang tidak stabil

Untuk gambar, model **difusi** kini lebih umum karena lebih stabil dilatih.

**Transfer learning**

| Datamu | Mirip data asal | Lakukan |
|---|---|---|
| Sedikit | ya | bekukan, latih lapisan akhir |
| Sedikit | tidak | bekukan sebagian, tambah augmentasi |
| Banyak | ya | cairkan semua, laju kecil |
| Banyak | tidak | cairkan semua, atau latih dari awal |`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `import random
random.seed(5)

x = [2.0, 4.0, 6.0, 8.0]
def dropout(x, p):
    return [0 if random.random() < p else v / (1 - p) for v in x]

print("satu kali :", dropout(x, 0.5))
n = 20000
rata = [sum(k) / n for k in zip(*(dropout(x, 0.5) for _ in range(n)))]
print("rata-rata :", [round(v, 1) for v in rata])`,
      penjelasan: `Setiap kali berbeda, tetapi **rata-ratanya sama** dengan aslinya. Pembagian 1 − p yang menjaganya.

Karena itu, saat dipakai menebak, dropout cukup dimatikan tanpa penyesuaian apa pun. Cara ini disebut *inverted dropout*.

Kalau lupa mematikannya, jawaban model berubah setiap kali ditanya dengan masukan yang sama.`
    }
  ],
  kode: {
    python: String.raw`import math
import random
random.seed(4)

# Data normal: 4 sensor yang sebenarnya diatur oleh 2 hal (beban dan suhu)
def normal():
    a, b = random.uniform(-1, 1), random.uniform(-1, 1)
    return [v + random.gauss(0, 0.03) for v in (a, b, 0.5 * a + 0.5 * b, a - b)]
latih = [normal() for _ in range(300)]

def buat(n_kode, putaran=60, laju=0.05):
    E = [[random.gauss(0, 0.3) for _ in range(4)] for _ in range(n_kode)]
    D = [[random.gauss(0, 0.3) for _ in range(n_kode)] for _ in range(4)]
    def maju(x):
        h = [sum(w * v for w, v in zip(r, x)) for r in E]
        return h, [sum(w * v for w, v in zip(r, h)) for r in D]
    for _ in range(putaran):
        random.shuffle(latih)
        for x in latih:
            h, y = maju(x)
            g = [a - b for a, b in zip(y, x)]
            gh = [sum(g[i] * D[i][j] for i in range(4)) for j in range(n_kode)]
            for i in range(4):
                for j in range(n_kode): D[i][j] -= laju * g[i] * h[j]
            for j in range(n_kode):
                for i in range(4): E[j][i] -= laju * gh[j] * x[i]
    return lambda x: math.sqrt(sum((a - b) ** 2 for a, b in zip(maju(x)[1], x)) / 4)

uji = [normal() for _ in range(200)]
aneh = [0.5, 0.5, -0.5, 0.0]                 # tiap angka wajar, gabungannya tidak mungkin
print("== Autoencoder: 4 sensor -> kode -> 4 sensor ==")
print("kode  galat data normal  galat data aneh")
for k in (1, 2, 4):
    galat = buat(k)
    g = sum(map(galat, uji)) / 200
    print("%4d %14.3f %17.3f  (%.0f kali)" % (k, g, galat(aneh), galat(aneh) / g))
    if k == 2:
        ambang = max(map(galat, latih)); dua = galat
print("ambang dari data normal: %.3f -> data aneh ditandai: %s" % (ambang, dua(aneh) > ambang))
print("salah menandai data normal: %d dari 200" % sum(dua(u) > ambang for u in uji))

# ---------- Normalisasi batch ----------
batch = [1200, 1500, 900, 1800]
m = sum(batch) / 4; s = math.sqrt(sum((v - m) ** 2 for v in batch) / 4)
print("\nbatch", batch, "->", [round((v - m) / s, 2) for v in batch])`
  },
  output: `== Autoencoder: 4 sensor -> kode -> 4 sensor ==
kode  galat data normal  galat data aneh
   1          0.293             0.434  (1 kali)
   2          0.019             0.414  (22 kali)
   4          0.011             0.249  (23 kali)
ambang dari data normal: 0.053 -> data aneh ditandai: True
salah menandai data normal: 0 dari 200

batch [1200, 1500, 900, 1800] -> [-0.45, 0.45, -1.34, 1.34]`,
  proyek: [
    {
      nama: 'Sensor yang wajar satu per satu (percobaan untuk catatan ini)',
      isi: `Aku menyiapkan satu data aneh yang setiap angkanya berada di rentang normal. Pemeriksaan "nilai minimum dan maksimum" tidak akan pernah menangkapnya. Autoencoder menangkapnya, karena ia belajar **hubungan** antarsensor, bukan rentangnya.

Baris terakhir memberi peringatan. Dengan kode sebesar masukannya, galat data aneh **turun**, karena tidak ada lagi yang memaksanya meringkas. Makin lama dilatih, makin dekat ia menjadi tukang fotokopi yang menyalin apa saja, termasuk yang aneh. Kemampuan itu datang dari **penyempitannya**.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menebak dengan model yang masih dalam mode latihan.',
      kenapa: 'Dropout tetap mematikan neuron, dan batch norm memakai rata-rata batch yang sedang lewat.',
      benar: 'Panggil mode evaluasi sebelum mengukur dan sebelum dipakai.'
    },
    {
      salah: 'Mencairkan semua lapisan model pralatih dengan laju belajar biasa.',
      kenapa: 'Lapisan akhir yang masih acak mengirim gradien besar dan merusak kepandaian lama.',
      benar: 'Latih lapisan akhir dulu, lalu cairkan dengan laju 10 sampai 100 kali lebih kecil.'
    },
    {
      salah: 'Memakai GAN untuk "menambah data" lalu menguji dengan data buatan itu.',
      kenapa: 'Data buatannya hanya mengulang yang sudah ada di data latih.',
      benar: 'Uji selalu dengan data asli yang dipisahkan sejak awal.'
    }
  ],
  analogi: `Bayangkan sekolah memasak.

**Dropout**: setiap hari satu alat disembunyikan, supaya murid tidak bergantung pada blender. **Autoencoder**: tulis resep di kartu sekecil perangko, lalu orang lain memasaknya. **GAN**: murid membuat rendang tiruan, juri mencoba membedakannya dari rendang asli. **Transfer**: koki masakan Padang belajar masakan Thailand dalam seminggu, karena menumis dan menakar bumbu sudah ia kuasai.`,
  latihan: [
    'Hitung dropout p = 0,2 untuk [10, 20, 30] kalau hanya angka kedua yang mati.',
    'Kenapa batch norm bermasalah kalau ukuran batch-nya 1?',
    'Ubah data aneh menjadi (0,5; 0,5; 0,5; 0). Apakah masih ditandai? Kenapa?',
    'Kamu punya 400 foto daun untuk 4 penyakit. Susun rencana transfer learning-nya.'
  ],
  kunci: [
    {
      petunjuk: 'Yang selamat dibagi dengan (1 − p), supaya jumlah rata-ratanya tetap.',
      jawab: 'Pengalinya 1 / (1 − 0,2) = 1,25. Hasilnya **[12,5; 0; 37,5]**.',
      bahasa: 'python',
      kode: `import random
r = random.Random(1); x = [10, 20, 30]; n = 100_000; jumlah = [0, 0, 0]
for _ in range(n): jumlah = [a + (v / .8 if r.random() >= .2 else 0) for a, v in zip(jumlah, x)]
print("rata-rata dari 100.000 kali dropout:", [round(a / n, 1) for a in jumlah])`,
      keluaran: 'rata-rata dari 100.000 kali dropout: [10.0, 20.0, 29.9]',
      catatan: `**Rata-ratanya kembali ke [10, 20, 30].** Itulah gunanya pengali: lapis berikutnya menerima besar sinyal yang sama saat dilatih dan saat dipakai.

**Tanpa pengali,** sinyal saat dipakai menjadi 25% lebih besar daripada saat dilatih, dan jaringannya menerima angka yang tidak pernah dilihatnya.`
    },
    {
      petunjuk: 'Hitung rata-rata dan simpangan baku dari satu angka. Lalu kurangkan dan bagikan.',
      bahasa: 'python',
      kode: `import math
def batch_norm(b, eps=1e-5): m = sum(b) / len(b); v = sum((x - m) ** 2 for x in b) / len(b); return [round((x - m) / math.sqrt(v + eps), 2) for x in b]
print("batch 1:", batch_norm([1200]), batch_norm([7]), batch_norm([-300])); print("batch 2:", batch_norm([1200, 1500]), batch_norm([7, 900])); print("batch 4:", batch_norm([1200, 1500, 900, 1800]))`,
      keluaran: `batch 1: [0.0] [0.0] [0.0]
batch 2: [-1.0, 1.0] [-1.0, 1.0]
batch 4: [-0.45, 0.45, -1.34, 1.34]`,
      catatan: `**Batch 1: semua masukan menjadi 0.** Angka dikurangi dirinya sendiri selalu nol, jadi informasinya hilang seluruhnya.

**Batch 2 pun hampir sama buruknya:** hasilnya selalu −1 dan 1, berapa pun angkanya. Yang tersisa hanya urutannya.

**Yang membingungkan:** saat dipakai (\`eval\`), ia memakai rata-rata berjalan, sehingga hasilnya terlihat wajar. Jadi galat latih buruk, tetapi penyebabnya tidak terlihat.

**Jalan keluarnya:**

- **Layer norm** atau **group norm**, yang menghitung per contoh
- Batch yang lebih besar
- Pada transfer learning, **bekukan** batch norm-nya dan pakai statistik dari data asal`
    },
    {
      petunjuk: 'Periksa kedua aturannya: angka ketiga = 0,5a + 0,5b, dan angka keempat = a − b.',
      jawab: 'Dengan a = 0,5 dan b = 0,5: angka ketiga seharusnya 0,5, dan angka keempat seharusnya 0. **Keduanya cocok**, jadi ini data normal.',
      bahasa: 'python',
      kode: `import math, random
random.seed(4)
def normal(): a, b = random.uniform(-1, 1), random.uniform(-1, 1); return [v + random.gauss(0, .03) for v in (a, b, .5 * a + .5 * b, a - b)]
latih = [normal() for _ in range(300)]; K = range(2); E = [[random.gauss(0, .3) for _ in range(4)] for _ in K]; D = [[random.gauss(0, .3) for _ in K] for _ in range(4)]
def maju(x): h = [sum(w * v for w, v in zip(r, x)) for r in E]; return h, [sum(w * v for w, v in zip(r, h)) for r in D]
for _ in range(60):
    random.shuffle(latih)
    for x in latih:
        h, y = maju(x); g = [a - b for a, b in zip(y, x)]; gh = [sum(g[i] * D[i][j] for i in range(4)) for j in K]
        for i in range(4):
            for j in K: D[i][j] -= .05 * g[i] * h[j]; E[j][i] -= .05 * gh[j] * x[i]
galat = lambda x: math.sqrt(sum((a - b) ** 2 for a, b in zip(maju(x)[1], x)) / 4); ambang = max(map(galat, latih)); print(f"ambang {ambang:.3f}")
for x in ([.5, .5, -.5, 0], [.5, .5, .5, 0], [.5, .5, .5, .3], [3, 3, 3, 0]): print(x, f"galat {galat(x):.3f} ->", "DITANDAI" if galat(x) > ambang else "lolos")`,
      keluaran: `ambang 0.050
[0.5, 0.5, -0.5, 0] galat 0.411 -> DITANDAI
[0.5, 0.5, 0.5, 0] galat 0.001 -> lolos
[0.5, 0.5, 0.5, 0.3] galat 0.088 -> DITANDAI
[3, 3, 3, 0] galat 0.004 -> lolos`,
      catatan: `**Tidak ditandai, dan itu benar.** Yang diperiksa autoencoder bukan besar tiap angkanya, melainkan apakah **gabungannya** mengikuti aturan yang dipelajari.

**Perhatikan baris terakhir.** Angka 3 jauh di luar kebiasaan (paling besar 1), tetapi lolos karena gabungannya tetap cocok. Autoencoder linear tidak menangkap yang seperti ini.

**Karena itu pasangkan dengan pemeriksaan sederhana:** setiap sensor harus berada di batas wajarnya sendiri.`
    },
    {
      petunjuk: '100 foto per kelas itu sedikit. Mulai dari model yang sudah dilatih, lalu ubah sesedikit mungkin.',
      jawab: `**1. Bagi datanya dulu.** 280 latih, 60 validasi, 60 uji, dengan perbandingan penyakit yang sama. Foto dari **daun atau tanaman yang sama** harus berada di satu bagian. Kalau tidak, nilainya palsu.

**2. Tentukan pembandingnya.** Menebak acak: 25%. Tambahkan satu yang sederhana, misalnya rata-rata warna dengan tetangga terdekat.

**3. Model kecil yang sudah dilatih di ImageNet,** misalnya MobileNet atau EfficientNet-B0. Fotonya mirip foto biasa, jadi fitur tepi dan teksturnya bisa langsung dipakai.

**4. Tahap A: bekukan semuanya, ganti lapis terakhir** menjadi 4 keluaran. Laju 0,001, sekitar 10 epoch.

**5. Tahap B: cairkan satu atau dua blok terakhir,** dengan laju 100 kali lebih kecil. Berhenti dini menurut validasi. Biarkan batch norm tetap beku.

**6. Augmentasi yang masuk akal:** balik, putar, potong acak, dan sedikit perubahan terang. **Hati-hati mengubah warna:** kuning dan cokelat justru tanda penyakitnya.

**7. Nilai per penyakit,** bukan hanya akurasinya. Lihat matriks kebingungan: penyakit mana yang tertukar?

**8. Periksa apa yang dilihatnya.** Kalau semua foto penyakit A diambil di meja yang sama, modelnya bisa mengenali mejanya. Uji dengan foto dari tempat lain, dan sediakan jawaban "tidak yakin".

**Kalau hasilnya masih kurang,** 100 foto tambahan hampir selalu lebih berguna daripada model yang lebih besar.`
    }
  ]
});
