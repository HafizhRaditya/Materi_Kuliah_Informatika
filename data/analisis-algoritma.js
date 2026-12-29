/* ============================================================
   analisis-algoritma.js — materi Analisis Algoritma
   (IF21A01, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (3 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari pokok bahasan yang
   lazim dan dari rujukan:

     - Cormen, Leiserson, Rivest & Stein, Introduction to
       Algorithms
     - Kleinberg & Tardos, Algorithm Design
     - Sedgewick & Wayne, Algorithms
     - Garey & Johnson, Computers and Intractability
     - Tarjan (1975), union-find

   Dasar Big-O, merge sort, quick sort, dynamic programming,
   dan Dijkstra sudah dibahas di Materi Pelengkap, sedangkan
   induksi dan rekurens ada di Matematika Diskrit, jadi di sini
   tidak diulang.

   Semua contoh ditulis dengan Python murni tanpa pustaka, dan
   isi `output` disalin dari hasil eksekusinya. Yang dihitung
   adalah banyaknya langkah, bukan detik, supaya hasilnya sama
   di komputer mana pun. Percobaan di "Dari Proyekku" dijalankan
   ulang untuk catatan ini memakai kode dan data tugas kuliah;
   percobaan itu bukan bagian dari tugas aslinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Mencari Pola: KMP, Rabin-Karp & Trie
   - Bellman-Ford, Floyd-Warshall, Aliran Maksimum &
   Topologis
   - Algoritma Acak, Urut Tanpa Banding & Geometri
   ============================================================ */

TOPICS.push({
  id: 'aa-rekurensi',
  judul: 'Teorema Master & Batas Bawah',
  kategori: 'aa',
  tag: ['teorema master', 'rekurensi', 'divide and conquer', 'karatsuba', 'strassen', 'batas bawah', 'notasi theta'],
  ringkas: 'Menghitung biaya algoritma bagi-dan-taklukkan tanpa menjabarkannya satu per satu, lalu membuktikan bahwa pengurutan dengan perbandingan tidak bisa lebih cepat dari n log n.',

  fungsi: `**Menaksir biaya algoritma rekursif dari tiga angka, dan mengetahui kapan sebuah algoritma sudah tidak bisa diperbaiki.**

Terpakai di:

- **Merge sort, pencarian biner** — bentuk rekurensinya sama
- **Perkalian bilangan besar** — dipakai di kriptografi
- **Perkalian matriks** — Strassen dan turunannya
- **Memutuskan berhenti mengoptimalkan** — batas bawah sudah tercapai`,

  feynman: {
    inti: `Seorang manajer membagi pekerjaan ke dua bawahan, masing-masing membaginya lagi ke dua orang, dan seterusnya. Setiap kali membagi, ada **rapat** untuk menggabungkan hasilnya.

Biaya totalnya ditentukan oleh siapa yang lebih banyak menghabiskan waktu. Kalau rapat di puncak yang paling lama, biaya totalnya kira-kira rapat itu saja. Kalau orang di lapis terbawah yang terlalu banyak, merekalah biayanya. Kalau setiap lapis sama beratnya, kalikan saja dengan **banyak lapisnya**.

Teorema Master hanyalah cara cepat menentukan mana dari tiga keadaan itu yang terjadi.`,
    istilah: [
      { awam: 'biaya yang ditulis memakai biaya ukuran lebih kecil', teknis: 'relasi rekurensi' },
      { awam: 'pohon yang menggambarkan semua pemanggilan', teknis: 'pohon rekursi' },
      { awam: 'paling banyak tumbuh secepat ini', teknis: 'notasi O' },
      { awam: 'paling sedikit tumbuh secepat ini', teknis: 'notasi Omega' },
      { awam: 'tumbuh tepat secepat ini, atas dan bawah', teknis: 'notasi Theta' }
    ],
    uji: [
      'Kenapa mengurangi empat perkalian menjadi tiga mengubah pangkatnya, bukan sekadar menghemat seperempat?',
      'Apa bedanya "algoritma ini O(n log n)" dan "masalah ini Omega(n log n)"?',
      'Kapan biaya menggabungkan menjadi satu-satunya yang penting?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis rekurensi sebuah algoritma rekursif, menyelesaikannya dengan Teorema Master, dan memeriksanya dengan hitungan.',
    alat: ['Kode rekursif', 'Kertas untuk pohon rekursi', 'Python untuk memeriksa'],
    langkah: [
      { judul: 'Hitung tiga angka',
        isi: `a adalah banyak pemanggilan ulang, b pembagi ukurannya, dan d pangkat biaya di luar pemanggilan.` },
      { judul: 'Bandingkan d dengan log_b(a)',
        isi: `Lebih besar: biayanya n^d. Lebih kecil: n^(log_b a). Sama: n^d log n.` },
      { judul: 'Pastikan syaratnya terpenuhi',
        isi: `Semua bagian harus berukuran sama dan jumlahnya tetap. Kalau tidak, gambar pohon rekursinya.` },
      { judul: 'Periksa dengan rasio',
        isi: `Hitung T(2n) / T(n). Untuk n^p, hasilnya mendekati 2^p.` },
      { judul: 'Cari batas bawahnya',
        isi: `Tanyakan apakah ada alasan mendasar yang membuat masalahnya tidak bisa lebih cepat.` }
    ],
    cek: [
      'a, b, dan d dibaca dari kode, bukan ditebak',
      'Biaya memotong atau menyalin larik ikut dihitung',
      'Hasilnya cocok dengan rasio T(2n) / T(n)',
      'O, Omega, dan Theta tidak tertukar'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — tiga angka yang menentukan biaya rekursi',

  konsep: `
**Bentuk umumnya**

T(n) = a·T(n/b) + n^d

Pada kedalaman k ada a^k bagian berukuran n/b^k. Biaya tiap lapis menjadi deret ukur dengan rasio a/b^d, dan dari situlah tiga kasusnya:

- **a < b^d** — biaya mengecil ke bawah; puncak yang menentukan: Theta(n^d)
- **a = b^d** — setiap lapis sama: Theta(n^d log n)
- **a > b^d** — biaya membesar ke bawah; daun yang menentukan: Theta(n^(log_b a))

**Tiga notasi**

- **O** — batas atas. Bubble sort juga O(n³): benar, tetapi tidak berguna
- **Omega** — batas bawah
- **Theta** — keduanya sekaligus

Ketiganya tidak sama dengan kasus terburuk, terbaik, dan rata-rata. Kasus terbaik sebuah algoritma pun punya batas atas dan bawahnya sendiri.

**Karatsuba**

Mengalikan (a·10^m + b) dengan (c·10^m + d) butuh ac, ad, bc, dan bd. Karatsuba memperhatikan bahwa ad + bc = (a + b)(c + d) - ac - bd, jadi cukup **tiga** perkalian. Pangkatnya turun dari 2 menjadi 1,585.

**Batas bawah pengurutan**

Setiap perbandingan menjawab ya atau tidak. Ada n! susunan yang mungkin, jadi pohon keputusannya butuh sedikitnya n! daun, dan tingginya sedikitnya log2(n!), kira-kira n log2 n - 1,44n.

Batas ini berlaku untuk **semua** pengurutan yang hanya membandingkan. Radix sort dan counting sort lolos karena tidak membandingkan, melainkan memakai nilainya langsung.

**Strassen: gagasan yang sama untuk matriks**

Mengalikan dua matriks yang dibagi menjadi empat blok biasanya butuh 8 perkalian blok, jadi T(n) = 8T(n/2) + O(n²) = O(n³). Strassen menemukan cara dengan **7** perkalian dan lebih banyak penjumlahan.

T(n) = 7T(n/2) + O(n²), dan teorema Master memberi O(n^log₂ 7), sekitar **O(n^2,81)**.

Untuk matriks kecil, cara biasa tetap lebih cepat karena penjumlahan tambahannya. Pustaka yang memakai Strassen beralih ke cara biasa begitu bloknya cukup kecil.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def master(a, b, d):
    """T(n) = a T(n/b) + n^d"""
    p = math.log(a, b)
    if abs(p - d) < 1e-9:
        return f"n^{d} log n" if d else "log n"
    return f"n^{d}" if d > p else f"n^{p:.3f}"`,
      penjelasan: `
**Bagian 1**: pencarian biner, merge sort, dan "akar yang berat" menempati kasus yang berbeda. Yang terakhir membagi dua seperti merge sort, tetapi biaya gabungnya n², jadi puncaknya yang menentukan.

**Bagian 2**: rasionya 4,000 untuk n² dan 3,002 untuk Karatsuba (2^1,585 = 3). Merge sort 2,125, sedikit di atas 2 karena faktor log.

**Bagian 3**: untuk 8 angka, Karatsuba hanya menghemat sepertiga. Untuk 512 angka, 32.941 dibanding 262.144, kira-kira delapan kali lebih sedikit. Yang dihitung hanya perkalian; penjumlahannya bertambah, sehingga untuk bilangan pendek cara sekolah tetap lebih cepat.

**Bagian 4**: untuk 1.000 data, tidak ada pengurutan berbasis perbandingan yang menjamin kurang dari 8.530. Merge sort memakai 8.756 pada yang terburuk dari 200 percobaan acak, hanya 3% di atas batas itu. Bubble sort 499.500.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Rekurensi & Teorema Master, plus batas bawah
# pengurutan. Semua angka dihitung, bukan waktu.
# ============================================
import math
import random
from functools import lru_cache


def master(a, b, d):
    """T(n) = a T(n/b) + n^d"""
    p = math.log(a, b)
    if abs(p - d) < 1e-9:
        return f"n^{d} log n" if d else "log n"
    return f"n^{d}" if d > p else f"n^{p:.3f}".rstrip("0").rstrip(".")


print("1) Teorema Master")
for nama, a, b, d in (("pencarian biner", 1, 2, 0),
                      ("merge sort", 2, 2, 1),
                      ("perkalian biasa, dibagi 4", 4, 2, 1),
                      ("Karatsuba", 3, 2, 1),
                      ("Strassen", 7, 2, 2),
                      ("akar yang berat", 2, 2, 2)):
    print(f"  {nama:<26} {a}T(n/{b}) + n^{d} -> {master(a, b, d)}")


@lru_cache(None)
def T(a, n, d):
    return 1 if n <= 1 else a * T(a, n // 2, d) + n ** d


print("\n2) Dicek dengan menghitung: T(2n) / T(n) di n = 2^15")
n = 2 ** 15
for nama, a, d in (("merge sort", 2, 1), ("perkalian biasa", 4, 1),
                   ("Karatsuba", 3, 1)):
    print(f"  {nama:<16}: {T(a, 2 * n, d) / T(a, n, d):.3f}")


def biasa(x, y):
    """Banyak perkalian satu angka cara sekolah."""
    return len(str(x)) * len(str(y))


kali = 0


def karatsuba(x, y):
    global kali
    if x < 10 or y < 10:
        kali += len(str(x)) * len(str(y))
        return x * y
    m = 10 ** (max(len(str(x)), len(str(y))) // 2)
    a, b = divmod(x, m)
    c, d = divmod(y, m)
    ac, bd = karatsuba(a, c), karatsuba(b, d)
    tengah = karatsuba(a + b, c + d) - ac - bd
    return ac * m * m + tengah * m + bd


print("\n3) Perkalian satu angka yang dilakukan")
r = random.Random(1)
for d in (8, 32, 128, 512):
    x, y = (r.randrange(10 ** (d - 1), 10 ** d) for _ in "xy")
    kali = 0
    assert karatsuba(x, y) == x * y
    print(f"  {d:3} angka: sekolah {biasa(x, y):7}, Karatsuba {kali:6}")

print("\n4) Batas bawah: log2(n!) perbandingan")


def gabung(a):
    if len(a) < 2:
        return a, 0
    m = len(a) // 2
    (x, p), (y, q) = gabung(a[:m]), gabung(a[m:])
    h, i, j, c = [], 0, 0, p + q
    while i < len(x) and j < len(y):
        c += 1
        if x[i] <= y[j]:
            h.append(x[i])
            i += 1
        else:
            h.append(y[j])
            j += 1
    return h + x[i:] + y[j:], c


for n in (5, 10, 100, 1000):
    c = max(gabung(r.sample(range(n), n))[1] for _ in range(200))
    print(f"  n = {n:4}: batas {math.ceil(math.lgamma(n + 1) / math.log(2)):5}"
          f", merge sort terburuk dari 200 acak {c:5},"
          f" bubble {n * (n - 1) // 2:6}")`
  },

  output: `1) Teorema Master
  pencarian biner            1T(n/2) + n^0 -> log n
  merge sort                 2T(n/2) + n^1 -> n^1 log n
  perkalian biasa, dibagi 4  4T(n/2) + n^1 -> n^2
  Karatsuba                  3T(n/2) + n^1 -> n^1.585
  Strassen                   7T(n/2) + n^2 -> n^2.807
  akar yang berat            2T(n/2) + n^2 -> n^2

2) Dicek dengan menghitung: T(2n) / T(n) di n = 2^15
  merge sort      : 2.125
  perkalian biasa : 4.000
  Karatsuba       : 3.002

3) Perkalian satu angka yang dilakukan
    8 angka: sekolah      64, Karatsuba     43
   32 angka: sekolah    1024, Karatsuba    396
  128 angka: sekolah   16384, Karatsuba   3673
  512 angka: sekolah  262144, Karatsuba  32941

4) Batas bawah: log2(n!) perbandingan
  n =    5: batas     7, merge sort terburuk dari 200 acak     8, bubble     10
  n =   10: batas    22, merge sort terburuk dari 200 acak    25, bubble     45
  n =  100: batas   525, merge sort terburuk dari 200 acak   556, bubble   4950
  n = 1000: batas  8530, merge sort terburuk dari 200 acak  8756, bubble 499500`,

  proyek: [
    {
      nama: 'Tabel bubble sort di laporanku (Praktikum Struktur Data)',
      isi: `Di praktikum, aku menuliskan setiap langkah bubble sort untuk 10 angka: 10 2 4 1 6 5 8 7 3 9. Data yang sama sudah dipakai di topik Heap untuk mengambil tiga nilai terkecil. Kali ini yang kulihat adalah pertukarannya, dihitung ulang untuk catatan ini:

| Putaran | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| Pertukaran | 9 | 4 | 2 | 1 | 1 | 1 | 0 | 0 | 0 |

Jumlahnya 18, dan itu bukan kebetulan. Data itu punya tepat **18 pasangan yang terbalik**, dan setiap pertukaran tetangga hanya membetulkan satu pasangan. Jadi 18 adalah batas bawah untuk cara apa pun yang hanya menukar tetangga.

Untuk perbandingannya: bubble sort 45, merge sort 25 pada data yang sama, dan batas bawah untuk 10 data adalah **22**. Merge sort sudah hampir menyentuhnya.

Dengan 10 angka, selisihnya hanya 20 perbandingan. Tetapi kedua batas itu menjelaskan sesuatu yang tidak terlihat waktu praktikum: bubble sort boros bukan karena kodenya kurang rapi, melainkan karena ia hanya boleh menukar tetangga.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengabaikan biaya memotong larik.',
      kenapa: 'Pencarian biner yang menyalin separuh larik menjadi O(n), bukan O(log n).',
      benar: 'Kirim batas indeks, atau hitung biaya salinannya.'
    },
    {
      salah: 'Memakai Teorema Master untuk bagian yang tidak sama besar.',
      kenapa: 'Quick sort terburuk membagi menjadi n-1 dan 0; rumusnya tidak berlaku.',
      benar: 'Gambar pohon rekursinya, atau jumlahkan langsung.'
    },
    {
      salah: 'Menyebut kasus terburuk sebagai O dan kasus terbaik sebagai Omega.',
      kenapa: 'Keduanya hal yang berbeda: yang satu masukan, yang lain batas.',
      benar: 'Sebutkan kasusnya, lalu batasnya.'
    },
    {
      salah: 'Mencari pengurutan berbasis perbandingan yang lebih cepat dari n log n.',
      kenapa: 'Sudah terbukti tidak ada.',
      benar: 'Kalau datanya bilangan kecil, pakai cara yang tidak membandingkan.'
    }
  ],

  analogi: `Bayangkan **silsilah keluarga** yang setiap anggotanya menulis surat.

Kalau setiap orang punya satu anak, banyak surat hanya bergantung pada berapa generasi. Kalau setiap orang punya tiga anak, generasi terakhir menulis hampir semua surat. Teorema Master menghitung mana yang menang: **suratnya makin pendek** di setiap generasi, atau **penulisnya makin banyak**.`,

  latihan: [
    'Selesaikan T(n) = 8T(n/2) + n² dan T(n) = T(n/2) + n, lalu periksa dengan program.',
    'Berapa a, b, dan d untuk menghitung pangkat dengan cara membagi dua eksponennya?',
    'Kenapa menukar tetangga saja butuh paling sedikit sebanyak pasangan yang terbalik?',
    'Ada 8 koin dan satu lebih berat. Dengan timbangan dua lengan (tiga jawaban), berapa batas bawah banyak penimbangannya?'
  ],
  kunci: [
    {
      petunjuk: 'Bandingkan a dengan b^d. Untuk yang pertama: 8 dengan 2² = 4.',
      jawab: `| Rekurensi | a | b^d | Yang menentukan | Hasil |
|---|---|---|---|---|
| 8T(n/2) + n² | 8 | 4 | daun (a lebih besar) | **Θ(n³)**, karena log₂8 = 3 |
| T(n/2) + n | 1 | 2 | puncak (a lebih kecil) | **Θ(n)** |`,
      bahasa: 'python',
      kode: `from functools import lru_cache
@lru_cache(None)
def T(a, n, d): return 1 if n <= 1 else a * T(a, n // 2, d) + n ** d
for nama, a, d in (("8T(n/2) + n^2", 8, 2), ("T(n/2) + n", 1, 1)): print(f"{nama:<14}: T(2n)/T(n) =", [round(T(a, 2 ** (k + 1), d) / T(a, 2 ** k, d), 3) for k in (3, 6, 12, 20)])`,
      keluaran: `8T(n/2) + n^2 : T(2n)/T(n) = [8.267, 8.031, 8.0, 8.0]
T(n/2) + n    : T(2n)/T(n) = [2.067, 2.008, 2.0, 2.0]`,
      catatan: `**Cara membacanya:** kalau n digandakan dan kerjanya menjadi 8 kali, pangkatnya 3 (2³ = 8). Kalau menjadi 2 kali, pangkatnya 1.

**Rekurensi pertama adalah perkalian matriks biasa** yang dibagi empat blok. Membaginya saja tidak mempercepat apa pun. Yang mempercepat adalah mengurangi angka 8 itu, seperti yang dilakukan Strassen.

**Rekurensi kedua muncul di quickselect:** n + n/2 + n/4 + … tidak pernah melewati 2n.`
    },
    {
      petunjuk: 'Untuk xⁿ, berapa masalah yang lebih kecil yang harus dikerjakan: satu atau dua?',
      jawab: '**a = 1, b = 2, d = 0.** Setiap langkah hanya menghitung **satu** pangkat separuh, lalu mengalikan satu atau dua kali. Karena a = b^d = 1, hasilnya **Θ(log n)**.',
      bahasa: 'python',
      kode: `def pintar(x, n):
    if n == 0: return 1, 0
    h, c = pintar(x, n // 2); return (h * h * x, c + 2) if n % 2 else (h * h, c + 1)
def boros(x, n):                                                      # separuhnya dihitung DUA kali
    if n == 0: return 1, 0
    if n == 1: return x, 0
    a, c = boros(x, n // 2); b, d = boros(x, n - n // 2); return a * b, c + d + 1
for n in (10, 1000, 100_000): p, q = pintar(3, n), boros(3, n); print(f"n = {n:>6}: sekali {p[1]:>3} perkalian, dihitung dua kali {q[1]:>6}, hasil sama: {p[0] == q[0]}")`,
      keluaran: `n =     10: sekali   6 perkalian, dihitung dua kali      9, hasil sama: True
n =   1000: sekali  16 perkalian, dihitung dua kali    999, hasil sama: True
n = 100000: sekali  23 perkalian, dihitung dua kali  99999, hasil sama: True`,
      catatan: `**Satu baris yang mengubah segalanya:** \`h * h\`, bukan memanggil fungsinya dua kali. Dengan dua panggilan, a menjadi 2 dan waktunya kembali Θ(n).

**Dipakai di mana:** RSA menghitung pangkat dengan eksponen ratusan angka. Tanpa cara ini, perhitungannya tidak akan pernah selesai.`
    },
    {
      petunjuk: 'Lihat apa yang terjadi pada banyaknya pasangan terbalik kalau dua tetangga ditukar.',
      jawab: `**Pembuktiannya:**

1. Sebut pasangan **terbalik** kalau yang di depan lebih besar dari yang di belakang. Larik yang urut punya nol pasangan terbalik
2. Menukar dua tetangga hanya mengubah urutan **dua unsur itu**. Letak mereka terhadap semua unsur lain tidak berubah
3. Jadi satu pertukaran mengurangi pasangan terbalik **paling banyak satu**
4. Dari k pasangan ke nol butuh sedikitnya **k** pertukaran ∎`,
      bahasa: 'python',
      kode: `import random
r = random.Random(1)
def terbalik(a): return sum(a[i] > a[j] for i in range(len(a)) for j in range(i + 1, len(a)))
def bubble(a):
    a, n = a[:], 0
    for _ in a:
        for i in range(len(a) - 1):
            if a[i] > a[i + 1]: a[i], a[i + 1] = a[i + 1], a[i]; n += 1
    return n
print("bubble sort selalu tepat sebanyak itu:", all(terbalik(a) == bubble(a) for a in (r.sample(range(30), 30) for _ in range(300))))
print("larik terbalik penuh, n = 30:", bubble(list(range(30, 0, -1))), "= 30 x 29 / 2")`,
      keluaran: `bubble sort selalu tepat sebanyak itu: True
larik terbalik penuh, n = 30: 435 = 30 x 29 / 2`,
      catatan: `**Akibatnya:** rata-rata ada n(n − 1)/4 pasangan terbalik. Jadi **setiap** algoritma yang hanya menukar tetangga pasti Θ(n²), secerdik apa pun.

**Untuk lebih cepat, unsurnya harus melompat jauh.** Satu pertukaran jarak jauh bisa membereskan banyak pasangan sekaligus, dan itulah yang dilakukan quicksort dan heapsort.`
    },
    {
      petunjuk: 'Satu penimbangan punya tiga hasil: kiri, kanan, atau seimbang. Berapa kemungkinan yang bisa dibedakan oleh k penimbangan?',
      jawab: `k penimbangan membedakan paling banyak 3^k kemungkinan. Ada 8 kemungkinan, jadi 3^k ≥ 8, dan k ≥ log₃8 = 1,89. **Batas bawahnya 2.**

**Dan 2 memang cukup:**

1. Timbang {1, 2, 3} dengan {4, 5, 6}
2. Kalau miring ke satu sisi, timbang dua dari tiga koin itu. Kalau seimbang, timbang 7 dengan 8`,
      bahasa: 'python',
      kode: `def timbang(kiri, kanan, berat): return (berat in kiri) - (berat in kanan)
def cari(berat):
    h = timbang({1, 2, 3}, {4, 5, 6}, berat); a, b, c = {1: (1, 2, 3), -1: (4, 5, 6), 0: (7, 8, None)}[h]
    return {1: a, -1: b, 0: c}[timbang({a}, {b}, berat)]
print("semua 8 koin ketemu dalam 2 kali:", all(cari(k) == k for k in range(1, 9)))
import math
for n in (3, 8, 9, 10, 27, 28): print(f"{n} koin: paling sedikit {next(k for k in range(9) if 3 ** k >= n)} kali")`,
      keluaran: `semua 8 koin ketemu dalam 2 kali: True
3 koin: paling sedikit 1 kali
8 koin: paling sedikit 2 kali
9 koin: paling sedikit 2 kali
10 koin: paling sedikit 3 kali
27 koin: paling sedikit 3 kali
28 koin: paling sedikit 4 kali`,
      catatan: `**Dengan jawaban ya atau tidak, batasnya 3** (2³ = 8). Jawaban yang lebih kaya mengurangi banyaknya pertanyaan.

**Batas bawah belum tentu tercapai.** Ia hanya berkata "tidak mungkin kurang dari ini". Untuk membuktikan bahwa 2 cukup, caranya harus ditunjukkan.`
    }
  ]
});

TOPICS.push({
  id: 'aa-amortisasi',
  judul: 'Analisis Amortisasi & Union-Find',
  kategori: 'aa',
  tag: ['amortisasi', 'larik dinamis', 'union-find', 'metode potensial', 'pemadatan jalur', 'append', 'struktur data'],
  ringkas: 'Satu operasi bisa mahal, tetapi rata-ratanya tetap murah; topik ini membahas larik yang membesar sendiri, pencacah biner, dan union-find.',

  fungsi: `**Menghitung biaya sesungguhnya dari serangkaian operasi, bukan dari satu operasi terburuk.**

Terpakai di:

- **list di Python, vector di C++, ArrayList di Java** — semuanya larik dinamis
- **Tabel hash** — memperbesar tabel sesekali
- **Kruskal dan komponen terhubung** — memakai union-find
- **Penulisan berkas dan log** — menulis ulang atau menambah saja?`,

  feynman: {
    inti: `Setiap hari kamu memasukkan uang koin ke celengan. Suatu hari celengannya penuh, dan kamu harus membeli yang lebih besar lalu **memindahkan semua koin**. Hari itu melelahkan.

Kalau celengan barunya hanya muat **satu koin lebih banyak**, besok kamu harus pindah lagi, dan besoknya lagi. Kalau ukurannya **dua kali lipat**, hari pindahan makin jarang: tepat ketika pindahannya makin berat, jaraknya makin jauh.

Dibagi rata ke semua hari, bebannya hanya beberapa koin per hari. Itulah biaya amortisasi: bukan keberuntungan, melainkan **jaminan** setelah dijumlahkan.`,
    istilah: [
      { awam: 'biaya total dibagi banyak operasi', teknis: 'biaya amortisasi' },
      { awam: 'menabung biaya di operasi murah', teknis: 'metode akuntansi (bankir)' },
      { awam: 'fungsi yang mengukur tabungan', teknis: 'metode potensial' },
      { awam: 'pengelompokan yang bisa disatukan cepat', teknis: 'union-find (disjoint set)' },
      { awam: 'semua yang dilewati langsung menunjuk akar', teknis: 'pemadatan jalur' }
    ],
    uji: [
      'Apa beda biaya amortisasi dan biaya rata-rata?',
      'Kenapa menambah 1.000 tempat setiap kali tetap buruk untuk data besar?',
      'Kenapa larik jangan disusutkan tepat saat setengah kosong?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung biaya amortisasi sebuah struktur data dan mengenali pola tumbuh yang diam-diam kuadratik.',
    alat: ['Penghitung salinan', 'Urutan operasi terburuk', 'Python'],
    langkah: [
      { judul: 'Tulis operasinya',
        isi: `Tentukan operasi murah dan operasi yang sesekali mahal.` },
      { judul: 'Hitung total untuk n operasi',
        isi: `Jumlahkan biaya mahalnya. Untuk penggandaan: 1 + 2 + 4 + ... kurang dari 2n.` },
      { judul: 'Bagi dengan n',
        isi: `Hasilnya biaya amortisasi per operasi.` },
      { judul: 'Cari urutan yang jahat',
        isi: `Coba tambah dan hapus bergantian tepat di batas ukurannya.` },
      { judul: 'Putuskan apakah amortisasi cukup',
        isi: `Untuk animasi atau kendali mesin, satu operasi yang lama tetap terasa. Mungkin perlu cara lain.` }
    ],
    cek: [
      'Totalnya dihitung untuk urutan terburuk',
      'Ukuran tumbuh dengan kelipatan, bukan penambahan tetap',
      'Batas menyusut berjauhan dengan batas membesar',
      'Operasi termahal ikut disebutkan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — hari pindahan yang makin jarang',

  konsep: `
**Bukan rata-rata biasa**

Kasus rata-rata bergantung pada anggapan tentang masukannya. Amortisasi tidak memakai peluang: jaminannya berlaku untuk **setiap** urutan operasi.

**Tiga cara menghitungnya**

- **Agregat** — jumlahkan semuanya, lalu bagi n
- **Akuntansi** — setiap append membayar 3: satu untuk dirinya, satu untuk pindahannya kelak, satu untuk memindahkan unsur lama
- **Potensial** — tetapkan fungsi "energi tersimpan"; biaya amortisasi = biaya nyata + perubahan potensial

**Larik dinamis**

- Tumbuh dengan **kelipatan** (1,5 atau 2 kali): O(1) amortisasi per append
- Tumbuh dengan **penambahan tetap** c: n²/(2c) salinan, tetap kuadratik seberapa besar pun c

Kelipatan yang lebih kecil menghemat ruang kosong, tetapi lebih sering menyalin.

**Menyusut**

Kalau batas menyusutnya sama dengan batas membesarnya, urutan tambah-hapus-tambah-hapus di titik itu membuat setiap operasi menyalin semuanya. Karena itu menyusutnya baru saat **seperempat**.

**Union-find**

Setiap kelompok adalah pohon yang menunjuk ke akarnya. Dua perbaikan kecil:

- **Menurut ukuran** — pohon kecil digantung ke pohon besar; tingginya paling banyak log2 n
- **Pemadatan jalur** — setelah mencari, semua yang dilewati langsung menunjuk akar

Digabung, biaya amortisasinya fungsi invers Ackermann, yang untuk ukuran apa pun di dunia nyata tidak lebih dari 4.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def cari(self, x):
    akar = x
    while self.induk[akar] != akar:
        akar = self.induk[akar]
    while self.padat and self.induk[x] != akar:
        self.induk[x], x = akar, self.induk[x]    # padatkan
    return akar`,
      penjelasan: `
**Bagian 1**: untuk 100.000 append, menambah satu tempat setiap kali menghasilkan **hampir 5 miliar** salinan. Menambah 1.000 menurunkannya menjadi 49,5 per append, tetapi angka itu masih tumbuh bersama datanya. Penggandaan hanya 1,31 per append. Satu append termahalnya tetap 65.536 salinan, jadi operasi yang lama itu tidak hilang, hanya jarang.

**Bagian 2**: menaikkan pencacah biner rata-rata mengubah 2 bit, walaupun sekali waktu mengubah 11 sekaligus.

**Bagian 3**: menyusut saat setengah kosong menghasilkan 1.024.000 salinan untuk 1.000 operasi bolak-balik. Dengan batas seperempat hanya 1.024.

**Bagian 4**: pada penggabungan berantai tanpa perbaikan, 20.000 pencarian menempuh 40,9 juta langkah. Salah satu perbaikan saja menurunkannya ke kisaran 20.000-an. Pada penggabungan model turnamen, mengurutkan menurut ukuran tidak menolong karena semua pohon sama besar, dan **pemadatan jalur** yang menurunkannya dari 120.081 ke 24.045.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Analisis amortisasi: larik dinamis, pencacah
# biner, dan union-find.
# ============================================
import random


def tambah(n, besar):
    """Banyak salinan saat n kali append."""
    kap = isi = salin = puncak = 0
    for _ in range(n):
        if isi == kap:
            salin += isi
            puncak = max(puncak, isi)
            kap = besar(kap)
        isi += 1
    return salin, puncak, kap - isi


print("1) 100.000 kali append")
print("   cara tumbuh   salinan total  per append  termahal  kosong")
for nama, f in (("tambah 1", lambda k: k + 1),
                ("tambah 1000", lambda k: k + 1000),
                ("kali 1,5", lambda k: max(k + 1, k * 3 // 2)),
                ("kali 2", lambda k: max(1, k * 2))):
    s, p, k = tambah(100000, f)
    print(f"   {nama:<13}{s:14} {s / 100000:11.2f} {p:9} {k:7}")

print("\n2) Pencacah biner: bit yang berubah")
total = terbanyak = 0
for i in range(1, 1025):
    b = bin(i ^ (i - 1)).count("1")
    total += b
    terbanyak = max(terbanyak, b)
print(f"   1024 kenaikan: total {total}, rata-rata"
      f" {total / 1024:.2f}, terbanyak sekali {terbanyak}")

print("\n3) Larik yang juga menyusut")


def bolak_balik(batas, n=1000):
    """Isi penuh, lalu hapus dan tambah bergantian."""
    kap = isi = 1024
    kerja = 0
    for i in range(n):
        if i % 2 == 0:
            if isi == kap:
                kerja += isi
                kap *= 2
            isi += 1
        else:
            isi -= 1
            if isi <= kap * batas:
                kerja += isi
                kap //= 2
    return kerja


print(f"   susutkan saat setengah kosong : {bolak_balik(1 / 2):7} salinan")
print(f"   susutkan saat sisa seperempat : {bolak_balik(1 / 4):7} salinan")


class Kelompok:
    def __init__(self, n, peringkat, padat):
        self.induk, self.besar = list(range(n)), [1] * n
        self.peringkat, self.padat, self.langkah = peringkat, padat, 0

    def cari(self, x):
        akar = x
        while self.induk[akar] != akar:
            akar = self.induk[akar]
            self.langkah += 1
        while self.padat and self.induk[x] != akar:
            self.induk[x], x = akar, self.induk[x]
        return akar

    def satukan(self, a, b):
        a, b = self.cari(a), self.cari(b)
        if a == b:
            return
        if self.peringkat and self.besar[a] > self.besar[b]:
            a, b = b, a
        self.induk[a] = b
        self.besar[b] += self.besar[a]


print("\n4) Union-find: 4.096 unsur, lalu 20.000 pencarian")
rantai = [(0, i) for i in range(1, 4096)]
turnamen = [(i, i + d) for d in (2 ** k for k in range(12))
            for i in range(0, 4096, 2 * d)]
print("   langkah pencarian saja    rantai    turnamen")
for nama, p, d in (("polos", False, False),
                   ("menurut ukuran", True, False),
                   ("pemadatan jalur", False, True),
                   ("keduanya", True, True)):
    h = []
    for urutan in (rantai, turnamen):
        k, r = Kelompok(4096, p, d), random.Random(1)
        for a, b in urutan:
            k.satukan(a, b)
        a = k.langkah
        for _ in range(20000):
            k.cari(r.randrange(4096))
        h.append(k.langkah - a)
    print(f"   {nama:<20} {h[0]:11} {h[1]:11}")`
  },

  output: `1) 100.000 kali append
   cara tumbuh   salinan total  per append  termahal  kosong
   tambah 1         4999950000    49999.50     99999       0
   tambah 1000         4950000       49.50     99000       0
   kali 1,5             276521        2.77     92170   38255
   kali 2               131071        1.31     65536   31072

2) Pencacah biner: bit yang berubah
   1024 kenaikan: total 2047, rata-rata 2.00, terbanyak sekali 11

3) Larik yang juga menyusut
   susutkan saat setengah kosong : 1024000 salinan
   susutkan saat sisa seperempat :    1024 salinan

4) Union-find: 4.096 unsur, lalu 20.000 pencarian
   langkah pencarian saja    rantai    turnamen
   polos                   40938498      120081
   menurut ukuran             19995      120081
   pemadatan jalur            24090       24045
   keduanya                   19995       24045`,

  proyek: [
    {
      nama: 'Berkas ledger yang ditulis ulang setiap kali (proyek Blockchain, Keamanan Informasi)',
      isi: `Aplikasi verifikasi sertifikatku menyimpan rantai bloknya di satu berkas JSON. Setiap kali sertifikat baru diterbitkan, fungsi simpannya menulis ulang **seluruh** rantai, bukan hanya blok barunya.

Itu persis larik yang tumbuh satu tempat setiap kali. Untuk catatan ini kuhitung berapa banyak yang ditulis ke disk, dengan ukuran blok kira-kira 335 byte:

| Sertifikat | Ukuran berkas akhir | Total yang ditulis |
|---|---|---|
| 100 | 34 KB | 1,7 MB |
| 1.000 | 335 KB | 168 MB |
| 5.000 | 1,7 MB | 4,2 GB |

Lima kali lebih banyak sertifikat, dua puluh lima kali lebih banyak tulisan. Kalau setiap blok cukup **ditambahkan** sebagai satu baris baru di akhir berkas, 5.000 sertifikat hanya menulis 1,7 MB.

Untuk demo dengan belasan sertifikat, cara lama tidak terasa sama sekali, dan kodenya lebih pendek. Tetapi ledger memang ditakdirkan hanya bertambah, jadi berkas yang juga hanya bertambah lebih cocok dengan sifatnya. Ada untung lain: kalau listrik mati di tengah penulisan, blok-blok lama tidak ikut rusak.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira amortisasi berarti setiap operasi cepat.',
      kenapa: 'Sesekali ada operasi yang menyalin semuanya.',
      benar: 'Sebutkan juga biaya terburuk satu operasi.'
    },
    {
      salah: 'Menambah kapasitas dengan jumlah tetap.',
      kenapa: 'Totalnya kuadratik, hanya dengan pembagi yang lebih besar.',
      benar: 'Kalikan kapasitasnya.'
    },
    {
      salah: 'Membangun teks panjang dengan menyambung sedikit demi sedikit.',
      kenapa: 'Di banyak bahasa setiap sambungan menyalin semuanya.',
      benar: 'Kumpulkan dalam list, lalu gabungkan sekali.'
    },
    {
      salah: 'Memakai union-find tanpa perbaikan apa pun.',
      kenapa: 'Pohonnya bisa menjadi rantai panjang.',
      benar: 'Tambahkan pemadatan jalur; hanya dua baris.'
    }
  ],

  analogi: `Bayangkan **membayar pajak kendaraan**.

Kalau kamu hanya melihat bulan pembayarannya, pengeluaranmu mengerikan. Kalau disisihkan setiap bulan, bebannya kecil dan tetap, dan uangnya **pasti cukup** saat tagihannya datang. Metode akuntansi melakukan hal yang sama: setiap operasi murah menyisihkan sedikit untuk membayar operasi mahal yang sudah pasti akan datang.`,

  latihan: [
    'Hitung biaya amortisasi append kalau kapasitasnya tumbuh tiga kali lipat. Apa kerugiannya?',
    'Tumpukan punya operasi "buang k teratas". Tunjukkan biayanya tetap O(1) amortisasi.',
    'Tambahkan operasi turun pada pencacah biner. Cari urutan yang membuat setiap operasi mahal.',
    'Ubah penyimpanan ledger menjadi satu blok per baris. Apa yang harus berubah di fungsi muatnya?'
  ],
  kunci: [
    {
      petunjuk: 'Jumlahkan salinannya: 1 + 3 + 9 + … Lalu hitung ruang kosong sesaat setelah membesar.',
      jawab: 'Salinannya 1 + 3 + 9 + … + 3^k = (3^(k+1) − 1) / 2, kira-kira **1,5 kali** kapasitas terakhir yang penuh. Jadi paling banyak **1,5 salinan per append**, ditambah 1 untuk menulis unsurnya.',
      bahasa: 'python',
      kode: `def tumbuh(n, kali):
    kap, isi, salin, boros, terburuk = 1, 0, 0, 0, 0
    for _ in range(n):
        if isi == kap: salin += isi; kap = max(kap + 1, int(kap * kali)); terburuk = max(terburuk, salin / (isi + 1)); boros = max(boros, 1 - (isi + 1) / kap) if kap > 50 else boros
        isi += 1
    return salin, terburuk, boros
for k in (1.5, 2, 3, 10): s, t, b = tumbuh(1_000_000, k); print(f"kali {k:<3}: salinan per append paling buruk {t:.2f}, ruang kosong paling buruk {b:.0%}")`,
      keluaran: `kali 1.5: salinan per append paling buruk 3.00, ruang kosong paling buruk 33%
kali 2  : salinan per append paling buruk 2.00, ruang kosong paling buruk 50%
kali 3  : salinan per append paling buruk 1.50, ruang kosong paling buruk 67%
kali 10 : salinan per append paling buruk 1.11, ruang kosong paling buruk 90%`,
      catatan: `**Kerugiannya ruang.** Sesaat setelah membesar, dua pertiga tempatnya kosong. Dengan 1 GB data, bisa ada 2 GB yang menganggur.

**Kerugian kedua:** kapasitas baru selalu lebih besar daripada semua ruang lama digabung, jadi memori bekas larik lama tidak pernah bisa dipakai lagi. Dengan 1,5 kali, bisa. Itu salah satu alasan beberapa pustaka memilih 1,5.`
    },
    {
      petunjuk: 'Setiap unsur hanya bisa dibuang satu kali. Berapa banyak yang pernah dimasukkan?',
      jawab: `**Cara agregat:** setiap unsur masuk sekali dan keluar paling banyak sekali. Untuk n operasi, paling banyak n unsur pernah masuk, jadi seluruh pembuangannya paling banyak n. Jumlah kerjanya ≤ 2n, atau **O(1) per operasi**.

**Cara akuntansi:** setiap push membayar 2. Satu untuk masuk, satu ditabung untuk keluarnya kelak. "Buang k teratas" dibayar dari tabungan, jadi biayanya 0.`,
      bahasa: 'python',
      kode: `import random
r = random.Random(1)
def jalankan(n, pilih):
    isi = kerja = mahal = 0
    for i in range(n):
        if pilih(i, isi): isi += 1; k = 1
        else: k = min(r.randint(1, 1000), isi); isi -= k
        kerja += k; mahal = max(mahal, k)
    return kerja / n, mahal
for nama, f in (("acak, 90% push", lambda i, s: r.random() < .9), ("menumpuk lalu dibuang", lambda i, s: i % 1000 != 999), ("selang-seling", lambda i, s: i % 2 == 0)): a, m = jalankan(100_000, f); print(f"{nama:<22}: rata-rata {a:.2f} per operasi, termahal {m}")`,
      keluaran: `acak, 90% push        : rata-rata 1.80 per operasi, termahal 80
menumpuk lalu dibuang : rata-rata 1.44 per operasi, termahal 992
selang-seling         : rata-rata 1.00 per operasi, termahal 1`,
      catatan: `**Satu operasi bisa seharga ratusan, tetapi tidak bisa sering.** Untuk membuang 500, harus ada 500 push yang murah lebih dulu.

**Ini berlaku untuk urutan apa pun,** bukan hanya rata-rata. Tidak ada peluang di dalam pembuktiannya.`
    },
    {
      petunjuk: 'Cari angka yang dengan +1 mengubah semua bitnya, dan dengan −1 mengubah semuanya kembali.',
      jawab: '**Angkanya 0111…1.** Tambah satu menjadi 1000…0: semua bit berubah. Kurangi satu, kembali lagi: semua bit berubah.',
      bahasa: 'python',
      kode: `def jalan(mulai, langkah):
    n, total = mulai, 0
    for d in langkah: total += bin(n ^ (n + d)).count("1"); n += d
    return total / len(langkah)
for bit in (8, 16, 32): print(f"{bit} bit: naik terus {jalan(0, [1] * 1000):.2f} bit per operasi, naik-turun di tempat terburuk {jalan(2 ** (bit - 1) - 1, [1, -1] * 500):.0f}")`,
      keluaran: `8 bit: naik terus 1.99 bit per operasi, naik-turun di tempat terburuk 8
16 bit: naik terus 1.99 bit per operasi, naik-turun di tempat terburuk 16
32 bit: naik terus 1.99 bit per operasi, naik-turun di tempat terburuk 32`,
      catatan: `**Biaya amortisasinya berubah dari O(1) menjadi O(k),** dengan k banyak bit.

**Yang rusak adalah tabungannya.** Dengan hanya naik, setiap 1 yang dihapus pernah dibayar saat ditulis. Dengan naik-turun, deretan angka yang sama muncul dan hilang berulang-ulang tanpa sempat menabung.

**Polanya sama dengan larik yang menyusut terlalu cepat.** Dua operasi yang saling membatalkan di titik mahal selalu berbahaya. Obatnya juga sama: beri jarak. Misalnya, simpan dua pencacah, satu untuk naik dan satu untuk turun.`
    },
    {
      petunjuk: 'Dulu satu berkas adalah satu nilai JSON. Sekarang setiap baris adalah satu JSON sendiri.',
      jawab: `**Yang berubah di fungsi muat:** \`json.load(berkas)\` diganti dengan membaca baris demi baris, lalu \`json.loads(baris)\` untuk masing-masing. Dan karena menulisnya bisa terputus di tengah, **baris terakhir yang rusak harus ditangani**.`,
      bahasa: 'python',
      kode: `import json, os, tempfile
nama = os.path.join(tempfile.mkdtemp(), "ledger.jsonl")
def simpan(blok):
    with open(nama, "a", encoding="utf-8") as f: f.write(json.dumps(blok) + "\\n"); f.flush(); os.fsync(f.fileno())
def muat():
    rantai = []
    with open(nama, encoding="utf-8") as f:
        for i, baris in enumerate(f, 1):
            try: b = json.loads(baris)
            except ValueError: print(f"  baris {i} terpotong, diabaikan"); break
            if rantai and b["sebelum"] != rantai[-1]["sidik"]: raise ValueError(f"rantai putus di baris {i}")
            rantai.append(b)
    return rantai
for i in range(3): simpan({"no": i, "sebelum": f"s{i - 1}", "sidik": f"s{i}"})
print("dimuat:", len(muat()), "blok")
with open(nama, "a", encoding="utf-8") as f: f.write('{"no": 3, "sebelum": "s2", "si')                    # listrik mati di tengah penulisan
print("setelah listrik mati:", len(muat()), "blok")`,
      keluaran: `dimuat: 3 blok
  baris 4 terpotong, diabaikan
setelah listrik mati: 3 blok`,
      catatan: `**Untungnya jelas:** satu blok yang rusak tidak merusak yang lain. Dengan satu JSON besar, satu kurung yang hilang membuat seluruh rantainya tidak terbaca.

**Satu langkah yang mudah terlewat:** sebelum menambah blok berikutnya, potong dulu baris yang rusak itu. Kalau tidak, blok baru menempel di belakangnya dan ikut rusak.

**Memuatnya tetap O(n),** karena seluruh rantai harus diperiksa. Yang menjadi murah hanya penyimpanannya.`
    }
  ]
});

TOPICS.push({
  id: 'aa-greedy',
  judul: 'Algoritma Greedy & Pembuktiannya',
  kategori: 'aa',
  tag: ['greedy', 'huffman', 'kruskal', 'interval scheduling', 'pohon rentang minimum', 'argumen pertukaran', 'uang kembalian'],
  ringkas: 'Mengambil pilihan terbaik saat ini kadang menghasilkan jawaban terbaik, kadang tidak; topik ini membahas cara membedakannya, dengan jadwal, Huffman, dan pohon rentang minimum.',

  fungsi: `**Menyelesaikan masalah optimasi dengan cepat ketika pilihan setempat terbukti aman.**

Terpakai di:

- **Kompresi** — Huffman ada di dalam ZIP, JPEG, dan MP3
- **Jaringan kabel** — pohon rentang minimum
- **Penjadwalan ruang** — memuat acara sebanyak mungkin
- **Jawaban hampiran** — saat jawaban pasti terlalu mahal`,

  feynman: {
    inti: `Kamu di prasmanan dengan piring kecil. Cara rakus: ambil yang paling kamu suka, lalu berikutnya, sampai penuh. Untuk makanan itu sering berhasil.

Sekarang coba uang kembalian. Koinnya 1, 3, dan 4, dan kamu harus mengembalikan 6. Cara rakus mengambil 4 dulu, lalu terpaksa 1 dan 1: tiga keping. Padahal **3 dan 3** cukup dua.

Jadi "ambil yang terbaik sekarang" tidak salah dan tidak benar dengan sendirinya. Ia perlu **bukti** untuk masalah tertentu. Kalau tidak ada bukti, yang kamu punya hanya tebakan yang cepat.`,
    istilah: [
      { awam: 'pilihan terbaik saat ini tidak pernah disesali', teknis: 'sifat pilihan greedy' },
      { awam: 'jawaban besar tersusun dari jawaban kecil', teknis: 'substruktur optimal' },
      { awam: 'menukar jawaban lain sedikit demi sedikit menjadi jawabanmu', teknis: 'argumen pertukaran' },
      { awam: 'menghubungkan semua titik dengan biaya terkecil', teknis: 'pohon rentang minimum' },
      { awam: 'kode pendek untuk yang sering muncul', teknis: 'kode Huffman' }
    ],
    uji: [
      'Kenapa satu contoh gagal cukup untuk menggugurkan greedy, tetapi seribu contoh berhasil belum membuktikannya?',
      'Kenapa memilih acara yang selesai paling awal selalu aman?',
      'Apa yang membuat kode Huffman bisa dibaca tanpa pemisah?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merumuskan aturan greedy, mencari contoh penggugurnya, dan membuktikannya dengan argumen pertukaran.',
    alat: ['Soal kecil yang bisa dihitung habis', 'Python', 'Kertas untuk pembuktian'],
    langkah: [
      { judul: 'Tulis aturannya dengan tegas',
        isi: `"Pilih yang selesai paling awal dan tidak bentrok", bukan "pilih yang bagus".` },
      { judul: 'Uji lawan jawaban pasti',
        isi: `Bangkitkan ratusan soal kecil acak dan bandingkan dengan cara mencoba semua.` },
      { judul: 'Kalau gagal, simpan contohnya',
        isi: `Contoh penggugur yang kecil menjelaskan kenapa aturannya salah.` },
      { judul: 'Kalau selalu berhasil, buktikan',
        isi: `Ambil jawaban optimal mana pun, tukar pilihan pertamanya dengan pilihan greedy, lalu tunjukkan hasilnya tidak memburuk.` },
      { judul: 'Kalau tidak terbukti, turunkan klaimnya',
        isi: `Sebut sebagai hampiran, dan laporkan seberapa jauh dari optimum.` }
    ],
    cek: [
      'Aturan greedy ditulis dalam satu kalimat',
      'Sudah diuji terhadap jawaban pasti',
      'Ada bukti, atau disebut terang-terangan sebagai hampiran',
      'Kasus seri ditangani dengan sengaja'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — aturan yang selamat dari 200 soal acak',

  konsep: `
**Dua syarat**

- **Sifat pilihan greedy** — ada jawaban optimal yang memuat pilihan pertama kita
- **Substruktur optimal** — setelah memilih, sisanya masalah sejenis yang lebih kecil

Dynamic programming hanya memerlukan syarat kedua. Karena itu ia lebih umum, tetapi lebih mahal.

**Argumen pertukaran: jadwal acara**

Misalkan S jadwal optimal, dan g acara yang selesai paling awal dari semuanya. Ganti acara pertama S dengan g. Karena g selesai tidak lebih lambat, acara berikutnya tetap muat. Banyak acaranya sama, jadi jadwal yang memuat g juga optimal. Ulangi untuk sisanya.

**Huffman**

Gabungkan dua simbol paling jarang menjadi satu, lalu ulangi. Simbol yang jarang berakhir di tempat dalam. Hasilnya **kode awalan**: tidak ada kode yang menjadi awalan kode lain, sehingga bisa dibaca tanpa pemisah. Optimal di antara semua kode yang memberi setiap simbol bit bulat.

**Pohon rentang minimum**

- **Kruskal** — urutkan sisi; ambil yang termurah selama tidak membentuk lingkaran. Memakai union-find
- **Prim** — tumbuhkan satu pohon, selalu ambil sisi termurah yang keluar darinya

Keduanya benar karena **sifat potongan**: untuk pembagian titik menjadi dua kelompok, sisi termurah yang menyeberanginya selalu aman diambil.

**Struktur di baliknya**

Kalau pilihan yang sah membentuk **matroid**, greedy selalu benar. Hutan di dalam graf adalah contohnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Aturan greedy hanya berbeda di kunci pengurutannya
for nama, k in (("mulai paling awal", lambda t: t),
                ("paling singkat", lambda t: (t[1] - t[0], t)),
                ("selesai paling awal", lambda t: (t[1], t))):
    b = sum(jadwal(a, k) == o for a, o in zip(soal, opt))`,
      penjelasan: `
**Bagian 1**: untuk koin 1, 5, 10, 25 cara rakus tepat. Untuk koin 1, 3, 4 dan 1, 7, 10 ia gagal, yang terakhir 5 keping dibanding 2.

**Bagian 2**: tiga aturan yang terdengar masuk akal, diuji pada 200 soal. "Paling singkat dulu" benar 187 kali, cukup sering untuk menipu kita kalau hanya mencoba lima contoh. Hanya "selesai paling awal" yang benar 200 kali, dan ia pula yang bisa dibuktikan.

**Bagian 3**: Huffman memakai 124 bit, dibanding 144 dengan kode 4 bit yang panjangnya tetap dan 288 dengan ASCII. Huruf "a" yang sering muncul mendapat 2 bit; "g" yang jarang 5 bit. Tabel kodenya sendiri juga harus disimpan, dan itu belum dihitung.

**Bagian 4**: Kruskal cocok dengan pemeriksaan habis pada 50 graf acak. Itu menguatkan, tetapi yang menjamin adalah sifat potongan.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Greedy: kapan pilihan terbaik saat ini memang
# berujung pada jawaban terbaik.
# ============================================
import heapq
import random
from itertools import combinations

print("1) Uang kembalian: rakus lawan optimum")


def rakus(koin, n):
    h = []
    for k in sorted(koin, reverse=True):
        while n >= k:
            h.append(k)
            n -= k
    return h


def optimum(koin, n):
    dp = [[]] + [None] * n
    for i in range(1, n + 1):
        c = [dp[i - k] + [k] for k in koin if k <= i
             and dp[i - k] is not None]
        dp[i] = min(c, key=len) if c else None
    return dp[n]


for koin, n in (((1, 5, 10, 25), 63), ((1, 3, 4), 6),
                ((1, 7, 10), 14)):
    print(f"  koin {koin}, {n}: rakus {len(rakus(koin, n))} keping,"
          f" optimum {len(optimum(koin, n))} {optimum(koin, n)}")

print("\n2) Jadwal: memuat acara sebanyak mungkin (200 soal acak)")


def jadwal(a, kunci):
    h, akhir = 0, 0
    pilih = []
    for s, e in sorted(a, key=kunci):
        if all(e <= x or s >= y for x, y in pilih):
            pilih.append((s, e))
    return len(pilih)


def terbaik(a):
    for k in range(len(a), 0, -1):
        for c in combinations(sorted(a), k):
            if all(c[i][1] <= c[i + 1][0] for i in range(k - 1)):
                return k


r = random.Random(2)
soal = []
for _ in range(200):
    soal.append([(s, s + r.randint(1, 8))
                 for s in (r.randint(0, 20) for _ in range(9))])
opt = [terbaik(a) for a in soal]
for nama, k in (("mulai paling awal", lambda t: t),
                ("paling singkat", lambda t: (t[1] - t[0], t)),
                ("selesai paling awal", lambda t: (t[1], t))):
    b = sum(jadwal(a, k) == o for a, o in zip(soal, opt))
    print(f"  {nama:<20}: optimum {b}/200")

print("\n3) Huffman")
teks = "analisis algoritma adalah alat bantu"
f = {c: teks.count(c) for c in sorted(set(teks))}
h = [(n, i, c) for i, (c, n) in enumerate(f.items())]
heapq.heapify(h)
i = len(h)
while len(h) > 1:
    a, b = heapq.heappop(h), heapq.heappop(h)
    heapq.heappush(h, (a[0] + b[0], i, (a[2], b[2])))
    i += 1


def kode(t, awalan=""):
    if isinstance(t, str):
        return {t: awalan or "0"}
    return {**kode(t[0], awalan + "0"), **kode(t[1], awalan + "1")}


K = kode(h[0][2])
bit = sum(f[c] * len(K[c]) for c in f)
print(f"  {len(teks)} huruf, {len(f)} jenis: ASCII {len(teks) * 8} bit,"
      f" panjang tetap {len(teks) * 4} bit, Huffman {bit} bit")
print("  'a' ->", K["a"], "| 'g' ->", K["g"])
awal = any(x != y and y.startswith(x)
           for x in K.values() for y in K.values())
print("  ada kode yang menjadi awalan kode lain:", awal)

print("\n4) Pohon rentang minimum (Kruskal), diperiksa habis")
cocok = 0
for _ in range(50):
    E = [(r.randint(1, 30), a, b) for a, b in combinations(range(6), 2)]
    E = r.sample(E, 10)

    def pohon(sisi):
        p = list(range(6))
        w = n = 0

        def cari(x):
            while p[x] != x:
                x = p[x]
            return x
        for c, a, b in sisi:
            a, b = cari(a), cari(b)
            if a != b:
                p[a] = b
                w += c
                n += 1
        return w if n == 5 else None
    k = pohon(sorted(E))
    semua = [w for w in map(pohon, combinations(E, 5)) if w]
    cocok += (min(semua) if semua else None) == k
print(f"  Kruskal sama dengan jawaban pasti: {cocok}/50")`
  },

  output: `1) Uang kembalian: rakus lawan optimum
  koin (1, 5, 10, 25), 63: rakus 6 keping, optimum 6 [25, 25, 10, 1, 1, 1]
  koin (1, 3, 4), 6: rakus 3 keping, optimum 2 [3, 3]
  koin (1, 7, 10), 14: rakus 5 keping, optimum 2 [7, 7]

2) Jadwal: memuat acara sebanyak mungkin (200 soal acak)
  mulai paling awal   : optimum 144/200
  paling singkat      : optimum 187/200
  selesai paling awal : optimum 200/200

3) Huffman
  36 huruf, 15 jenis: ASCII 288 bit, panjang tetap 144 bit, Huffman 124 bit
  'a' -> 10 | 'g' -> 01110
  ada kode yang menjadi awalan kode lain: False

4) Pohon rentang minimum (Kruskal), diperiksa habis
  Kruskal sama dengan jawaban pasti: 50/50`,

  proyek: [
    {
      nama: 'Knapsack: greedy yang meleset 20 (praktikum Kecerdasan Buatan)',
      isi: `Soal knapsack praktikumku punya 9 barang dengan kapasitas 50, dan nilai terbaiknya 334. Waktu itu diselesaikan dengan algoritma genetika. Untuk catatan ini kucoba tiga aturan greedy, masing-masing hanya sekali jalan:

| Aturan | Nilai | Berat |
|---|---|---|
| nilai terbesar dulu | 220 | 50 |
| paling ringan dulu | 314 | 43 |
| nilai per berat terbesar dulu | 314 | 43 |

Dua aturan terakhir memilih barang yang sama dan mencapai 94% dari optimum. Lihat kenapa berhenti di sana: masih ada sisa 7, tetapi barang berikutnya beratnya 15. Jawaban terbaik membuang barang 1 (berat 10) dan mengambil barang 7 (berat 15), sehingga terpakai 48.

Greedy tidak pernah menyesali pilihannya, dan di situlah ia kalah. Kalau barangnya **boleh dipotong**, aturan nilai per berat terbukti optimal. Begitu barangnya harus utuh, buktinya runtuh.

Hasil greedy ini tidak terbuang: ia menjadi titik awal yang baik untuk branch and bound di topik berikutnya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap greedy benar karena lolos beberapa contoh.',
      kenapa: 'Aturan yang salah pun bisa benar di 187 dari 200 soal.',
      benar: 'Bandingkan dengan jawaban pasti, lalu buktikan.'
    },
    {
      salah: 'Memakai greedy untuk knapsack barang utuh.',
      kenapa: 'Sisa ruang yang tidak terpakai tidak pernah diperhitungkan.',
      benar: 'Pakai dynamic programming atau branch and bound.'
    },
    {
      salah: 'Lupa memeriksa lingkaran di Kruskal.',
      kenapa: 'Hasilnya bukan pohon, dan biayanya berlebih.',
      benar: 'Pakai union-find untuk memeriksa kedua ujung sisi.'
    },
    {
      salah: 'Memakai Huffman untuk data yang simbolnya sama sering.',
      kenapa: 'Hampir tidak ada yang bisa dihemat, malah ditambah tabel kode.',
      benar: 'Periksa sebaran frekuensinya dulu.'
    }
  ],

  analogi: `Bayangkan **mendaki dalam kabut** dengan aturan "selalu ambil jalan yang menanjak".

Kalau gunungnya hanya punya satu puncak, aturan itu pasti membawamu ke atas, dan kamu tidak perlu peta. Kalau ada bukit-bukit kecil, kamu bisa berdiri bangga di puncak yang salah. Pembuktian greedy pada dasarnya adalah **pemeriksaan bentuk gunungnya** sebelum kamu mulai berjalan.`,

  latihan: [
    'Cari sistem koin lain yang membuat cara rakus gagal, dengan bantuan program.',
    'Buat contoh tiga acara yang menggugurkan aturan "paling singkat dulu".',
    'Kerjakan Huffman dengan tangan untuk frekuensi a:5, b:2, c:1, d:1.',
    'Tulis argumen pertukaran untuk aturan: layani pelanggan dengan waktu layanan terpendek dulu supaya total waktu tunggunya terkecil.'
  ],
  kunci: [
    {
      petunjuk: 'Coba semua sistem tiga koin yang kecil. Bandingkan cara rakus dengan cara pasti untuk setiap jumlah.',
      bahasa: 'python',
      kode: `def rakus(koin, n):
    c = 0
    for k in sorted(koin, reverse=True): c += n // k; n %= k
    return c
def gagal(koin, sampai=60):
    dp = [0]
    for n in range(1, sampai): dp.append(1 + min(dp[n - k] for k in koin if k <= n))
    return next((n for n in range(1, sampai) if rakus(koin, n) > dp[n]), None)
S = [(1, a, b) for b in range(3, 13) for a in range(2, b)]; buruk = [(k, gagal(k)) for k in S if gagal(k)]
print(f"dari {len(S)} sistem, {len(buruk)} membuat cara rakus gagal"); print("contoh (koin, jumlah pertama yang gagal):", buruk[:6]); print("uang sungguhan (100, 200, 500, 1000 dibagi 100):", gagal((1, 2, 5, 10)))`,
      keluaran: `dari 55 sistem, 28 membuat cara rakus gagal
contoh (koin, jumlah pertama yang gagal): [((1, 3, 4), 6), ((1, 4, 5), 8), ((1, 4, 6), 8), ((1, 5, 6), 10), ((1, 5, 7), 10), ((1, 6, 7), 12)]
uang sungguhan (100, 200, 500, 1000 dibagi 100): None`,
      catatan: `**Sekitar separuh sistem membuatnya gagal.** Jadi yang membuat cara rakus benar adalah pilihan pecahan uangnya, bukan aturannya.

**Cara mengira-ngira tanpa program:** kalau koin besar **sedikit kurang** dari dua kali koin tengah, curigai. Pada (1, 3, 4), dua keping 3 mengalahkan 4 + 1 + 1.

**Untuk koin yang diawali 1,** kegagalan pertamanya, kalau ada, selalu di bawah jumlah dua koin terbesar. Jadi memeriksanya tidak perlu sampai tak hingga.`
    },
    {
      petunjuk: 'Taruh acara yang singkat tepat di atas sambungan dua acara lain.',
      jawab: `**Contohnya:** A = 1–5, B = 4–7, C = 6–10.

- **Paling singkat dulu:** B (3 jam). Lalu A dan C sama-sama bertabrakan dengannya. Hasilnya **1 acara**
- **Selesai paling awal dulu:** A, lalu C. Hasilnya **2 acara**`,
      bahasa: 'python',
      kode: `A = {"A": (1, 5), "B": (4, 7), "C": (6, 10)}
def pilih(kunci):
    h = []
    for n in sorted(A, key=lambda n: kunci(*A[n])):
        if all(A[n][1] <= A[m][0] or A[n][0] >= A[m][1] for m in h): h.append(n)
    return h
print("paling singkat     :", pilih(lambda s, e: e - s)); print("selesai paling awal:", pilih(lambda s, e: e)); print("mulai paling awal  :", pilih(lambda s, e: s))`,
      keluaran: `paling singkat     : ['B']
selesai paling awal: ['A', 'C']
mulai paling awal  : ['A', 'C']`,
      catatan: `**Satu contoh sudah cukup untuk menggugurkan sebuah aturan greedy.** Sebaliknya, seribu contoh yang berhasil tidak membuktikan apa pun.

**Aturan "mulai paling awal" kebetulan benar di sini.** Untuk menggugurkannya, buat satu acara yang mulai paling pagi dan berlangsung sepanjang hari.`
    },
    {
      petunjuk: 'Gabungkan dua yang paling jarang, berulang-ulang. Huruf yang jarang berakhir di tempat paling dalam.',
      jawab: `1. c (1) + d (1) → cd (2)
2. b (2) + cd (2) → bcd (4)
3. a (5) + bcd (4) → semuanya (9)

| Huruf | Frekuensi | Kode | Bit |
|---|---|---|---|
| a | 5 | 0 | 5 |
| b | 2 | 10 | 4 |
| c | 1 | 110 | 3 |
| d | 1 | 111 | 3 |

**Jumlahnya 15 bit,** dibandingkan 18 bit dengan kode panjang tetap (2 bit × 9 huruf).`,
      bahasa: 'python',
      kode: `import heapq, math
f = {"a": 5, "b": 2, "c": 1, "d": 1}; h = [(n, c) for c, n in f.items()]; heapq.heapify(h); total = 0
while len(h) > 1: x, y = heapq.heappop(h), heapq.heappop(h); total += x[0] + y[0]; heapq.heappush(h, (x[0] + y[0], x[1] + y[1])); print("gabung", x, "+", y)
print("total bit:", total, "| batas entropi:", round(-sum(n * math.log2(n / 9) for n in f.values()), 2))
K = {"0": "a", "10": "b", "110": "c", "111": "d"}; k = h_ = ""
for b in "0100110":
    k += b
    if k in K: h_ += K[k]; k = ""
print("0100110 dibaca:", h_)`,
      keluaran: `gabung (1, 'c') + (1, 'd')
gabung (2, 'b') + (2, 'cd')
gabung (4, 'bcd') + (5, 'a')
total bit: 15 | batas entropi: 14.92
0100110 dibaca: abac`,
      catatan: `**Jalan pintas menghitung totalnya:** jumlahkan setiap hasil gabungan, 2 + 4 + 9 = 15.

**Tidak perlu pemisah,** karena tidak ada kode yang menjadi awalan kode lain. Begitu cocok, langsung ditulis.

**Kode 0 dan 1 boleh ditukar** di setiap cabang. Bentuk kodenya berbeda, tetapi totalnya tetap 15.`
    },
    {
      petunjuk: 'Ambil jadwal terbaik yang melanggar aturan. Pasti ada dua tetangga yang terbalik. Tukar, lalu hitung selisihnya.',
      jawab: `**Argumennya:**

1. Misalkan ada jadwal terbaik yang **tidak** urut dari yang terpendek. Maka ada dua pelanggan bersebelahan, X lalu Y, dengan waktu layanan x > y
2. Tukar keduanya. Pelanggan lain tidak terpengaruh: jumlah waktu X dan Y tetap sama
3. Dulu Y menunggu X (tambahan x). Sekarang X menunggu Y (tambahan y)
4. Total tunggunya berubah sebesar y − x, yang **negatif**. Jadwalnya menjadi lebih baik
5. Itu bertentangan dengan anggapan bahwa jadwal tadi terbaik. Jadi jadwal terbaik pasti urut dari yang terpendek ∎`,
      bahasa: 'python',
      kode: `from itertools import permutations
import random
r = random.Random(2); tunggu = lambda u: sum(sum(u[:i]) for i in range(len(u)))
print("cocok dengan coba semua, 200 soal:", all(tunggu(sorted(s)) == min(map(tunggu, permutations(s))) for s in ([r.randint(1, 20) for _ in range(6)] for _ in range(200))))
u = [30, 2, 5, 3]; print("urutan datang:", tunggu(u), "menit | terpendek dulu:", tunggu(sorted(u)), "menit")`,
      keluaran: `cocok dengan coba semua, 200 soal: True
urutan datang: 99 menit | terpendek dulu: 17 menit`,
      catatan: '**Kelemahannya di dunia nyata:** pelanggan yang lama bisa terus digeser kalau yang singkat berdatangan. Karena itu banyak sistem menambahkan "umur": makin lama menunggu, makin didahulukan.'
    }
  ]
});

TOPICS.push({
  id: 'aa-dp-urutan',
  judul: 'DP pada Urutan: Jarak Sunting & LCS',
  kategori: 'aa',
  tag: ['jarak sunting', 'levenshtein', 'LCS', 'knapsack', 'pseudo-polinomial', 'diff', 'salah ketik'],
  ringkas: 'Dynamic programming dua dimensi untuk membandingkan teks, dan kenapa DP untuk knapsack bisa cepat di satu soal tetapi mustahil di soal lain.',

  fungsi: `**Mengukur seberapa mirip dua urutan, dan mengenali batas kecepatan dynamic programming.**

Terpakai di:

- **Pembetul salah ketik** — kata terdekat di kamus
- **git diff** — baris yang sama di dua versi
- **Penyejajaran DNA** — mutasi, sisipan, dan penghapusan
- **Deteksi kemiripan dokumen** — bagian yang disalin`,

  feynman: {
    inti: `Kamu ingin mengubah kata "algortima" menjadi "algoritma" dengan perubahan sesedikit mungkin. Ada sangat banyak urutan perubahan yang bisa dicoba.

Rahasianya: lihat **huruf terakhirnya saja**. Kalau sama, abaikan keduanya. Kalau berbeda, ada tiga pilihan: ganti, hapus, atau sisipkan. Masing-masing menyisakan soal yang sama dengan kata yang lebih pendek satu huruf.

Soal-soal pendek itu berulang terus. Jadi tulis jawabannya di **tabel**: baris untuk potongan kata pertama, kolom untuk potongan kata kedua. Setiap kotak hanya perlu mengintip tiga tetangganya.`,
    istilah: [
      { awam: 'banyak ganti, sisip, dan hapus paling sedikit', teknis: 'jarak sunting (Levenshtein)' },
      { awam: 'bagian yang sama berurutan, boleh tidak bersambung', teknis: 'longest common subsequence (LCS)' },
      { awam: 'menelusuri tabel dari akhir untuk mendapat langkahnya', teknis: 'runut balik (traceback)' },
      { awam: 'biaya bergantung pada besarnya angka, bukan banyaknya data', teknis: 'pseudo-polinomial' },
      { awam: 'isi satu kotak tabel', teknis: 'keadaan (state)' }
    ],
    uji: [
      'Kenapa setiap kotak cukup melihat tiga tetangga?',
      'Kenapa "algortima" dan "algoritma" berjarak 2, padahal salahnya hanya satu?',
      'Kenapa mengalikan semua berat dengan 1.000 membuat DP knapsack 1.000 kali lebih lama?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun tabel DP untuk dua urutan, menelusuri langkahnya, dan menaksir biayanya sebelum menulis kode.',
    alat: ['Kertas berpetak', 'Dua kata pendek', 'Python'],
    langkah: [
      { judul: 'Definisikan satu kotak dengan kalimat',
        isi: `"D[i][j] adalah jarak antara i huruf pertama a dan j huruf pertama b." Kalau kalimatnya belum jelas, jangan menulis kode dulu.` },
      { judul: 'Tulis kasus dasarnya',
        isi: `Mengubah kata kosong menjadi j huruf butuh j sisipan.` },
      { judul: 'Tulis aturan pindahnya',
        isi: `Pilih yang terkecil dari hapus, sisip, dan ganti.` },
      { judul: 'Isi tabel menurut ketergantungan',
        isi: `Baris demi baris, supaya ketiga tetangganya sudah terisi.` },
      { judul: 'Hemat ruang kalau perlu',
        isi: `Kalau hanya butuh angkanya, simpan dua baris terakhir. Kalau butuh langkahnya, simpan semuanya.` }
    ],
    cek: [
      'Arti satu kotak bisa diucapkan dalam satu kalimat',
      'Baris dan kolom nol terisi benar',
      'Hasilnya cocok dengan rekursi polos pada kata pendek',
      'Banyak kotak ditaksir sebelum dijalankan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — satu kotak, tiga tetangga',

  konsep: `
**Empat pertanyaan untuk setiap DP**

- Apa arti satu kotak?
- Dari kotak mana saja ia dihitung?
- Apa kasus dasarnya?
- Di mana jawabannya?

Biayanya = banyak kotak × kerja per kotak.

**Jarak sunting**

D[i][j] = terkecil dari:

- D[i-1][j] + 1 (hapus)
- D[i][j-1] + 1 (sisip)
- D[i-1][j-1] + 0 atau 1 (sama atau ganti)

Menukar dua huruf bersebelahan dihitung 2. Varian **Damerau-Levenshtein** menghitungnya 1, dan itu lebih cocok untuk salah ketik.

**LCS**

Kalau huruf terakhirnya sama, pakai; kalau tidak, ambil yang lebih baik dari membuang salah satunya. Perintah diff menampilkan yang **bukan** anggota LCS sebagai baris yang ditambah atau dihapus.

**Pseudo-polinomial**

DP knapsack memakai n × kapasitas kotak. Kelihatannya polinomial, tetapi kapasitas adalah **angka**, dan menulis angka itu hanya butuh log2(kapasitas) bit. Menambah tiga angka nol ke kapasitas menambah sedikit panjang masukannya, tetapi melipatkan kerjanya seribu kali. Karena itu knapsack tetap termasuk masalah sulit, walau DP-nya terlihat cepat.

**Kapan DP tidak menolong**

Kalau bagian soalnya tidak pernah berulang, atau keadaannya harus mengingat seluruh riwayat, tabelnya sama besarnya dengan mencoba semua.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`D[i][j] = min(D[i - 1][j] + 1,                       # hapus
              D[i][j - 1] + 1,                       # sisip
              D[i - 1][j - 1] + (a[i - 1] != b[j - 1]))  # ganti`,
      penjelasan: `
**Bagian 1**: jaraknya 2, dengan dua penggantian. Kotak paling kanan di baris terakhir adalah jawabannya.

**Bagian 2**: untuk dua kata sepanjang 8 huruf, rekursi polos memanggil dirinya 398.593 kali, sedangkan tabelnya hanya 81 kotak. Setiap tambahan dua huruf melipatkan rekursi hampir 30 kali.

**Bagian 3**: "prakti" adalah bagian bersama dari praktikum dan praktis. Untuk contoh kedua hasilnya GTAB, huruf-hurufnya berurutan tetapi tidak bersambung.

**Bagian 4**: 16 barang yang sama, hanya beratnya dikalikan. Pada skala asli, tabelnya 1.904 kotak, jauh di bawah 65.536 kombinasi. Dikali 1.000, tabelnya menjadi hampir 2 juta: **lebih mahal** daripada mencoba semua. Dikali sejuta, lebih dari 2 miliar.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Dynamic programming pada urutan: jarak sunting,
# LCS, dan knapsack yang "semu polinomial".
# ============================================
import random
from itertools import combinations


def sunting(a, b):
    """Tabel jarak Levenshtein + langkah-langkahnya."""
    D = [[i + j if i * j == 0 else 0 for j in range(len(b) + 1)]
         for i in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            D[i][j] = min(D[i - 1][j] + 1, D[i][j - 1] + 1,
                          D[i - 1][j - 1] + (a[i - 1] != b[j - 1]))
    i, j, L = len(a), len(b), []
    while i or j:
        if i and j and D[i][j] == D[i - 1][j - 1] + (a[i - 1] != b[j - 1]):
            if a[i - 1] != b[j - 1]:
                L.append(f"ganti {a[i - 1]}->{b[j - 1]}")
            i, j = i - 1, j - 1
        elif i and D[i][j] == D[i - 1][j] + 1:
            L.append(f"hapus {a[i - 1]}")
            i -= 1
        else:
            L.append(f"sisip {b[j - 1]}")
            j -= 1
    return D, L[::-1]


print("1) Jarak sunting 'algortima' -> 'algoritma'")
D, L = sunting("algortima", "algoritma")
print(f"  jarak {D[-1][-1]}: {', '.join(L)}")
print("  baris terakhir tabel:", D[-1])

panggil = 0


def polos(a, b):
    global panggil
    panggil += 1
    if not a or not b:
        return len(a) + len(b)
    return min(polos(a[1:], b) + 1, polos(a, b[1:]) + 1,
               polos(a[1:], b[1:]) + (a[0] != b[0]))


print("\n2) Rekursi polos lawan tabel")
for n in (4, 6, 8):
    panggil = 0
    polos("a" * n, "b" * n)
    print(f"  panjang {n}: {panggil:7} pemanggilan, tabel"
          f" {(n + 1) ** 2} sel")


def lcs(a, b):
    T = [[""] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i, x in enumerate(a, 1):
        for j, y in enumerate(b, 1):
            T[i][j] = (T[i - 1][j - 1] + x if x == y
                       else max(T[i - 1][j], T[i][j - 1], key=len))
    return T[-1][-1]


print("\n3) Barisan bersama terpanjang (dasar perintah diff)")
print("  'praktikum' & 'praktis'    :", lcs("praktikum", "praktis"))
print("  'AGGTAB' & 'GXTXAYB'       :", lcs("AGGTAB", "GXTXAYB"))


def knapsack(B, kap):
    dp = [0] * (kap + 1)
    for v, w in B:
        for k in range(kap, w - 1, -1):
            dp[k] = max(dp[k], dp[k - w] + v)
    return dp[kap], len(B) * (kap + 1)


print("\n4) Knapsack: tabel menang selama kapasitasnya kecil")
r = random.Random(4)
for skala in (1, 1000, 10 ** 6):
    B = [(r.randint(10, 99), r.randint(5, 40) * skala)
         for _ in range(16)]
    kap = sum(w for _, w in B) // 3
    if skala < 10 ** 5:
        v, sel = knapsack(B, kap)
        pasti = max(sum(v for v, _ in c) for k in range(17)
                    for c in combinations(B, k)
                    if sum(w for _, w in c) <= kap)
        ket = f"sama dengan coba semua: {v == pasti}"
    else:
        sel, ket = 16 * (kap + 1), "tidak dijalankan"
    print(f"  berat x {skala:<8}: {sel:12} sel, coba semua"
          f" {2 ** 16}  ({ket})")`
  },

  output: `1) Jarak sunting 'algortima' -> 'algoritma'
  jarak 2: ganti t->i, ganti i->t
  baris terakhir tabel: [9, 8, 7, 6, 5, 4, 3, 3, 3, 2]

2) Rekursi polos lawan tabel
  panjang 4:     481 pemanggilan, tabel 25 sel
  panjang 6:   13483 pemanggilan, tabel 49 sel
  panjang 8:  398593 pemanggilan, tabel 81 sel

3) Barisan bersama terpanjang (dasar perintah diff)
  'praktikum' & 'praktis'    : prakti
  'AGGTAB' & 'GXTXAYB'       : GTAB

4) Knapsack: tabel menang selama kapasitasnya kecil
  berat x 1       :         1904 sel, coba semua 65536  (sama dengan coba semua: True)
  berat x 1000    :      1978672 sel, coba semua 65536  (sama dengan coba semua: True)
  berat x 1000000 :   2229333344 sel, coba semua 65536  (tidak dijalankan)`,

  proyek: [
    {
      nama: 'Salah ketik di kotak pencarian situs ini',
      isi: `Kotak pencarian situs catatan ini mengenali kata yang salah ketik dengan jarak sunting. Kosakata situs saat ini kuukur berisi 16.201 kata, dan setiap ketikan yang tidak dikenal dibandingkan dengan semuanya.

Kalau tabelnya diisi penuh, itu sekitar satu juta kotak per kata. Dua penghematan kecil memangkasnya:

- Kata yang **panjangnya** berbeda lebih dari batas langsung dilewati; jaraknya pasti terlalu jauh
- Kalau **seluruh satu baris** sudah melewati batas, pengisian dihentikan, sebab nilai terkecil tiap baris tidak pernah turun lagi

| Ketikan | Kotak kalau penuh | Kotak yang dihitung | Ditemukan |
|---|---|---|---|
| algortima | 1.100.511 | 229.430 | algoritma |
| genetka | 855.953 | 101.535 | genetika |
| rekrusi | 855.953 | 99.281 | rekursi |

Kerjanya turun menjadi seperlima sampai seperdelapan, dan selesai dalam hitungan milidetik.

Satu keputusan lain yang berpengaruh: "algortima" dan "rekrusi" adalah huruf yang **tertukar**. Dengan jarak biasa nilainya 2, sama jauhnya dengan banyak kata lain. Programnya memakai varian yang menghitung pertukaran sebagai 1, sehingga kata yang benar langsung menjadi yang terdekat.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menulis kode sebelum arti kotaknya jelas.',
      kenapa: 'Indeksnya meleset satu dan sulit dilacak.',
      benar: 'Tulis satu kalimat definisi di atas tabelnya.'
    },
    {
      salah: 'Menyebut DP knapsack polinomial.',
      kenapa: 'Biayanya bergantung pada nilai kapasitas, bukan panjang masukannya.',
      benar: 'Sebut pseudo-polinomial, dan periksa besar angkanya.'
    },
    {
      salah: 'Mengisi tabel penuh padahal hanya butuh jarak kecil.',
      kenapa: 'Sebagian besar kotaknya tidak mungkin menjadi jawaban.',
      benar: 'Hentikan lebih awal atau batasi di sekitar diagonal.'
    },
    {
      salah: 'Membuang tabel lalu ingin tahu langkah-langkahnya.',
      kenapa: 'Dua baris terakhir tidak cukup untuk runut balik.',
      benar: 'Simpan seluruh tabel, atau pakai cara Hirschberg.'
    }
  ],

  analogi: `Bayangkan dua orang membandingkan **catatan perjalanan** yang sama dari ingatan masing-masing.

Mereka menelusurinya dari akhir: "Terakhir kita ke pantai." Sama, coret. "Sebelumnya ke pasar." "Tidak, ke museum." Salah satu keliru, atau salah satu lupa menyebut. Daripada berdebat ulang dari nol setiap kali, mereka menulis kesepakatan untuk setiap potongan cerita di **kertas berkotak**, dan melihat kembali kotak itu saat potongannya muncul lagi.`,

  latihan: [
    'Isi tabel jarak sunting dengan tangan untuk "makan" dan "malam".',
    'Ubah program supaya menukar dua huruf bersebelahan dihitung 1.',
    'Tulis DP untuk mencari potongan bersama terpanjang yang harus bersambung. Apa yang berubah dari LCS?',
    'Untuk knapsack 40 barang dengan kapasitas 10^12, cara mana yang kamu pilih, dan kenapa bukan DP?'
  ],
  kunci: [
    {
      petunjuk: 'Baris dan kolom pertama berisi 0, 1, 2, … Lalu isi dari kiri atas.',
      jawab: `| | | m | a | l | a | m |
|---|---|---|---|---|---|---|
| | 0 | 1 | 2 | 3 | 4 | 5 |
| **m** | 1 | 0 | 1 | 2 | 3 | 4 |
| **a** | 2 | 1 | 0 | 1 | 2 | 3 |
| **k** | 3 | 2 | 1 | 1 | 2 | 3 |
| **a** | 4 | 3 | 2 | 2 | 1 | 2 |
| **n** | 5 | 4 | 3 | 3 | 2 | **2** |

Jaraknya **2**: ganti k → l, dan ganti n → m.`,
      bahasa: 'python',
      kode: `def tabel(a, b):
    D = [[i + j if i * j == 0 else 0 for j in range(len(b) + 1)] for i in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1): D[i][j] = min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] != b[j - 1]))
    return D
for h, b in zip(" makan", tabel("makan", "malam")): print(h, *b)`,
      keluaran: `  0 1 2 3 4 5
m 1 0 1 2 3 4
a 2 1 0 1 2 3
k 3 2 1 1 2 3
a 4 3 2 2 1 2
n 5 4 3 3 2 2`,
      catatan: `**Periksa satu kotak:** baris k, kolom l. Di atasnya 1, di kirinya 1, dan di serongnya 0. Karena k ≠ l, hasilnya min(1 + 1, 1 + 1, 0 + 1) = 1.

**Perhatikan deretan 0 di awal:** dua huruf pertama sama, jadi belum ada biaya sama sekali.`
    },
    {
      petunjuk: 'Tambahkan pilihan keempat: kalau dua huruf terakhirnya saling bertukar tempat, ambil dari D[i−2][j−2] + 1.',
      bahasa: 'python',
      kode: `def jarak(a, b, tukar):
    D = [[i + j if i * j == 0 else 0 for j in range(len(b) + 1)] for i in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            D[i][j] = min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] != b[j - 1]))
            if tukar and i > 1 and j > 1 and a[i - 1] == b[j - 2] and a[i - 2] == b[j - 1]: D[i][j] = min(D[i][j], D[i - 2][j - 2] + 1)
    return D[-1][-1]
for a, b in (("algortima", "algoritma"), ("maakn", "makan"), ("ca", "abc")): print(f"{a} -> {b}: biasa {jarak(a, b, False)}, dengan tukar {jarak(a, b, True)}")`,
      keluaran: `algortima -> algoritma: biasa 2, dengan tukar 1
maakn -> makan: biasa 2, dengan tukar 1
ca -> abc: biasa 3, dengan tukar 3`,
      catatan: `**Lebih cocok untuk salah ketik.** Jari yang terlalu cepat sering menukar dua huruf, dan itu satu kesalahan, bukan dua.

**Baris terakhir menunjukkan batasnya.** Dari "ca" ke "abc" sebenarnya cukup 2 langkah: tukar menjadi "ac", lalu sisipkan b di tengahnya. Versi sederhana ini memberi 3, karena huruf yang sudah ditukar tidak boleh disunting lagi. Versi lengkapnya lebih rumit, dan jarang diperlukan.`
    },
    {
      petunjuk: 'Kalau hurufnya berbeda, potongannya putus. Berapa nilai kotaknya, dan di mana jawabannya dicari?',
      bahasa: 'python',
      kode: `def potongan(a, b):
    D = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]; top = (0, 0)
    for i, x in enumerate(a, 1):
        for j, y in enumerate(b, 1):
            if x == y: D[i][j] = D[i - 1][j - 1] + 1; top = max(top, (D[i][j], i))
    return a[top[1] - top[0]:top[1]]
def lcs(a, b):
    T = [[""] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i, x in enumerate(a, 1):
        for j, y in enumerate(b, 1): T[i][j] = T[i - 1][j - 1] + x if x == y else max(T[i - 1][j], T[i][j - 1], key=len)
    return T[-1][-1]
for a, b in (("pemrograman", "program"), ("AGGTAB", "GXTXAYB"), ("belajar bareng", "ajaran baru")): print(f"{a!r} & {b!r}: bersambung {potongan(a, b)!r}, boleh terpisah {lcs(a, b)!r}")`,
      keluaran: `'pemrograman' & 'program': bersambung 'rogram', boleh terpisah 'program'
'AGGTAB' & 'GXTXAYB': bersambung 'B', boleh terpisah 'GTAB'
'belajar bareng' & 'ajaran baru': bersambung ' bar', boleh terpisah 'ajar bar'`,
      catatan: `| | LCS | Bersambung |
|---|---|---|
| Arti kotak | terpanjang **sampai** i dan j | terpanjang yang **berakhir tepat** di i dan j |
| Huruf berbeda | ambil yang terbaik dari dua tetangga | **0** |
| Letak jawaban | pojok kanan bawah | **nilai terbesar di mana saja** |

**Satu kata yang berubah di arti kotaknya mengubah tiga hal di programnya.** Karena itu, tulis arti kotaknya lebih dulu, sebelum menulis rumusnya.

**Kapan dipakai:** mencari kalimat yang disalin mentah-mentah. Untuk melihat perubahan antara dua versi berkas, pakai LCS.`
    },
    {
      petunjuk: 'Hitung banyak kotak tabelnya: 40 × 10¹². Lalu ingat bahwa 40 barang bisa dibagi dua.',
      jawab: `**DP tidak mungkin:** 40 × 10¹² kotak. Dengan 100 juta kotak per detik pun butuh lebih dari 4 hari, dan satu baris tabelnya saja memerlukan sekitar 8 terabyte.

**Pilihanku: bertemu di tengah.** Bagi menjadi dua kelompok 20 barang. Masing-masing punya 2²⁰, sekitar sejuta gabungan. Urutkan satu sisi, lalu pasangkan dengan sisi lain. Gabungan yang lebih berat tetapi tidak lebih berharga dibuang, jadi yang tersisa jauh lebih sedikit.`,
      bahasa: 'python',
      kode: `import bisect, random
from itertools import combinations
def separuh(B):
    S = [(0, 0)]
    for v, w in B: S += [(b + w, n + v) for b, n in S]
    S.sort(); h = []
    for b, n in S:
        if not h or n > h[-1][1]: h.append((b, n))                    # buang yang lebih berat tetapi tidak lebih berharga
    return h
def tengah(B, kap):
    x, y = separuh(B[::2]), separuh(B[1::2]); berat = [b for b, _ in y]
    return max(n + y[bisect.bisect_right(berat, kap - b) - 1][1] for b, n in x if b <= kap), len(x) + len(y)
r = random.Random(4); soal = lambda n: [(r.randint(10, 99), r.randint(10 ** 10, 8 * 10 ** 10)) for _ in range(n)]
B = soal(14); kap = sum(w for _, w in B) // 3; print("14 barang sama dengan coba semua:", tengah(B, kap)[0] == max(sum(v for v, _ in c) for k in range(15) for c in combinations(B, k) if sum(w for _, w in c) <= kap))
B = soal(30); v, n = tengah(B, sum(w for _, w in B) // 3); print(f"30 barang, berat puluhan miliar: nilai {v}, hanya {n:,} gabungan yang disimpan dari {2 ** 30:,}")`,
      keluaran: `14 barang sama dengan coba semua: True
30 barang, berat puluhan miliar: nilai 889, hanya 180 gabungan yang disimpan dari 1,073,741,824`,
      catatan: `**Kapasitasnya tidak berpengaruh sama sekali.** Yang menentukan hanya banyak barangnya.

**Pilihan lain: branch and bound,** yang biasanya lebih cepat lagi, tetapi tanpa jaminan. Kalau nilainya kecil (bukan beratnya), DP menurut **nilai** juga bisa dipakai.

| Keadaan | Pilih |
|---|---|
| Kapasitas sampai jutaan | DP |
| Barang sampai 40, kapasitas besar | bertemu di tengah |
| Barang ratusan, kapasitas besar | branch and bound, atau hampiran |`
    }
  ]
});

TOPICS.push({
  id: 'aa-backtracking',
  judul: 'Backtracking & Branch and Bound',
  kategori: 'aa',
  tag: ['backtracking', 'branch and bound', 'n-queens', 'pemangkasan', 'batas atas', 'ruang pencarian', 'subset sum'],
  ringkas: 'Menelusuri semua kemungkinan tanpa mengunjungi semuanya: berhenti begitu sebuah jalan pasti gagal atau pasti kalah.',

  fungsi: `**Mendapat jawaban pasti untuk masalah sulit dengan memotong cabang yang tidak mungkin.**

Terpakai di:

- **Sudoku dan teka-teki silang** — isi, periksa, mundur
- **Penjadwalan** — batasan yang banyak
- **Pemilihan proyek atau muatan** — knapsack
- **Pemecah SAT** — inti alat verifikasi perangkat keras`,

  feynman: {
    inti: `Kamu di labirin dan ingin mencoba **semua** jalan. Tetapi kamu tidak bodoh: kalau sebuah lorong sudah jelas tertutup, kamu tidak menyusurinya sampai menabrak tembok. Kamu mundur ke persimpangan terakhir dan mencoba lorong lain. Itulah backtracking.

Sekarang labirinnya berisi harta, dan kamu sudah menemukan peti berisi 100 keping. Di mulut sebuah lorong tertulis: "**paling banyak** 80 keping di dalam". Kamu tidak perlu masuk.

Tulisan itu tidak menyebut isi tepatnya. Cukup menjanjikan batas atas yang **tidak pernah terlalu rendah**. Itulah branch and bound.`,
    istilah: [
      { awam: 'semua pilihan digambar bercabang', teknis: 'pohon ruang keadaan' },
      { awam: 'mundur dan mencoba pilihan lain', teknis: 'backtracking' },
      { awam: 'cabang yang pasti gagal dibuang', teknis: 'pemangkasan (pruning)' },
      { awam: 'janji nilai terbaik yang mungkin di suatu cabang', teknis: 'batas (bound)' },
      { awam: 'jawaban terbaik sejauh ini', teknis: 'incumbent' }
    ],
    uji: [
      'Apa beda alasan memotong di backtracking dan di branch and bound?',
      'Kenapa batas atas yang terlalu rendah berbahaya?',
      'Kenapa menemukan jawaban bagus lebih awal mempercepat pencarian?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis pencarian yang memangkas, menghitung simpulnya, dan mengenali soal yang membuat pemangkasannya tidak berguna.',
    alat: ['Fungsi pemeriksa sebagian jawaban', 'Fungsi batas', 'Penghitung simpul'],
    langkah: [
      { judul: 'Susun jawaban sedikit demi sedikit',
        isi: `Tentukan keputusan di setiap kedalaman: ratu di baris ke-i, barang ke-i diambil atau tidak.` },
      { judul: 'Periksa sedini mungkin',
        isi: `Jangan menunggu jawabannya lengkap. Periksa setiap kali satu bagian ditambahkan.` },
      { judul: 'Rancang batasnya',
        isi: `Longgarkan aturannya supaya mudah dihitung, misalnya barang boleh dipotong.` },
      { judul: 'Urutkan pilihannya',
        isi: `Dahulukan yang menjanjikan, supaya jawaban bagus ditemukan lebih awal.` },
      { judul: 'Hitung simpulnya',
        isi: `Bandingkan dengan pohon penuh. Kalau tidak jauh berbeda, batasnya kurang baik.` }
    ],
    cek: [
      'Jawaban sama dengan coba semua pada soal kecil',
      'Batas atas tidak pernah lebih rendah dari nilai sebenarnya',
      'Perubahan dikembalikan saat mundur',
      'Banyak simpul dicatat'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — berhenti di depan lorong, bukan di ujungnya',

  konsep: `
**Backtracking**

Kerangkanya selalu sama:

- Kalau jawabannya lengkap, catat
- Untuk setiap pilihan yang masih mungkin: pasang, turun, **lepas**

Langkah "lepas" sering terlupa, dan akibatnya sisa pilihan lama ikut terbawa.

**Branch and bound**

Untuk masalah optimasi. Di setiap simpul dihitung batas atas (untuk memaksimalkan). Kalau batas itu tidak lebih baik dari jawaban terbaik sejauh ini, cabangnya dibuang.

Batas yang baik:

- **Aman** — tidak pernah terlalu rendah
- **Ketat** — sedekat mungkin dengan nilai sebenarnya
- **Murah** — dihitung di setiap simpul

Batas biasanya datang dari **relaksasi**: soal yang sama dengan aturan yang dilonggarkan. Untuk knapsack, barang boleh dipotong; jawabannya didapat dengan greedy nilai per berat.

**Urutan penelusuran**

- **Ke dalam dulu** — hemat memori, cepat mendapat jawaban
- **Batas terbaik dulu** — simpul lebih sedikit, memori lebih banyak

**Kasus terburuk tetap eksponensial**

Pemangkasan tidak mengubah kelas masalahnya. Selalu ada soal yang membuat batasnya tidak bisa membedakan cabang mana pun.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def turun(i, w, v):
    top = max(top, v)
    if i == len(B) or atas(i, w, v) <= top:
        return                       # tidak mungkin mengalahkan top
    if B[i][1] <= w:
        turun(i + 1, w - B[i][1], v + B[i][0])   # diambil
    turun(i + 1, w, v)                           # dilewati`,
      penjelasan: `
**Bagian 1**: untuk 8 ratu, memeriksa setiap kali satu ratu ditaruh hanya mengunjungi 2.057 simpul dari 19 juta, dan menemukan 92 jawaban.

**Bagian 2**: semua bilangannya genap dan targetnya ganjil, jadi mustahil. Pemangkasan menurunkan 524.287 simpul menjadi 54.055, tetapi tidak melihat apa yang langsung dilihat manusia: genap ditambah genap tidak pernah ganjil. Pengetahuan tentang soalnya bisa mengalahkan pemangkasan apa pun.

**Bagian 3**: di sini batasnya luar biasa berguna. 18 barang cukup 41 simpul dari 262.144 kombinasi, dan 40 barang, yang kombinasinya lebih dari satu triliun, cukup **207**.

**Bagian 4**: soal yang sengaja dibuat jahat. Nilai sama dengan berat, jadi batas atas semua cabang sama. Hanya 16 barang, tetapi 35.392 simpul. Banyak barang bukan ukuran kesulitannya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Backtracking & branch and bound: menelusuri
# semua kemungkinan tanpa mengunjungi semuanya.
# ============================================
import math
import random


def ratu(n, pangkas=True):
    simpul = jawab = 0
    contoh = None

    def turun(p):
        nonlocal simpul, jawab, contoh
        simpul += 1
        if len(p) == n:
            if pangkas or aman_semua(p):
                jawab += 1
                contoh = contoh or p[:]
            return
        for k in range(n):
            if not pangkas or all(
                    k != c and abs(k - c) != len(p) - b
                    for b, c in enumerate(p)):
                p.append(k)
                turun(p)
                p.pop()

    def aman_semua(p):
        return all(p[i] != p[j] and abs(p[i] - p[j]) != j - i
                   for j in range(n) for i in range(j))
    turun([])
    return jawab, simpul, contoh


print("1) N ratu")
for n in (4, 6, 8):
    j, s, c = ratu(n)
    kasar = ratu(n, False)[1] if n <= 6 else (n ** (n + 1) - 1) // (n - 1)
    print(f"  n = {n}: {j:3} jawaban, {s:5} simpul dari {kasar}")
for b in ratu(6)[2]:
    print("   ", " ".join("R" if i == b else "." for i in range(6)))


def jumlah(A, target, potong):
    """Himpunan bagian yang jumlahnya tepat target."""
    A = sorted(A, reverse=True)
    sisa = [sum(A[i:]) for i in range(len(A) + 1)]
    simpul = 0

    def turun(i, t):
        nonlocal simpul
        simpul += 1
        if t == 0:
            return True
        if i == len(A) or potong and (t < 0 or t > sisa[i]):
            return False
        return turun(i + 1, t - A[i]) or turun(i + 1, t)
    return turun(0, target), simpul


print("\n2) Jumlah himpunan bagian, 18 bilangan, target mustahil")
r = random.Random(3)
A = [2 * r.randint(20, 200) for _ in range(18)]
for p in (False, True):
    print(f"  pangkas {str(p):<5}: {jumlah(A, sum(A) // 2 | 1, p)}")


def knapsack(B, kap, batas):
    B = sorted(B, key=lambda t: -t[0] / t[1])
    top = simpul = 0

    def atas(i, w, v):
        """Batas atas: sisanya boleh dipotong pecahan."""
        for x, y in B[i:]:
            if y > w:
                return v + x * w / y
            w, v = w - y, v + x
        return v

    def turun(i, w, v):
        nonlocal top, simpul
        simpul += 1
        top = max(top, v)
        if i == len(B) or batas and atas(i, w, v) <= top:
            return
        if B[i][1] <= w:
            turun(i + 1, w - B[i][1], v + B[i][0])
        turun(i + 1, w, v)
    turun(0, kap, 0)
    return top, simpul


print("\n3) Knapsack dengan batas atas")
for n in (10, 15, 18, 40):
    B = [(r.randint(10, 100), r.randint(5, 40)) for _ in range(n)]
    kap = sum(w for _, w in B) // 3
    v, s = knapsack(B, kap, True)
    t = knapsack(B, kap, False) if n <= 18 else (v, None)
    assert t[0] == v
    print(f"  {n} barang: {s:5} simpul, tanpa batas {t[1] or '-'},"
          f" semua {2 ** n}")

print("\n4) Soal yang membuat batasnya tidak berguna")
B = [(w, w) for w in (2 * r.randint(100, 200) for _ in range(16))]
v, s = knapsack(B, sum(w for _, w in B) // 2 | 1, True)
print(f"  nilai = berat, 16 barang: {s} simpul dari {2 ** 17 - 1}")`
  },

  output: `1) N ratu
  n = 4:   2 jawaban,    17 simpul dari 341
  n = 6:   4 jawaban,   153 simpul dari 55987
  n = 8:  92 jawaban,  2057 simpul dari 19173961
    . R . . . .
    . . . R . .
    . . . . . R
    R . . . . .
    . . R . . .
    . . . . R .

2) Jumlah himpunan bagian, 18 bilangan, target mustahil
  pangkas False: (False, 524287)
  pangkas True : (False, 54055)

3) Knapsack dengan batas atas
  10 barang:    17 simpul, tanpa batas 585, semua 1024
  15 barang:    43 simpul, tanpa batas 13130, semua 32768
  18 barang:    41 simpul, tanpa batas 95511, semua 262144
  40 barang:   207 simpul, tanpa batas -, semua 1099511627776

4) Soal yang membuat batasnya tidak berguna
  nilai = berat, 16 barang: 35392 simpul dari 131071`,

  proyek: [
    {
      nama: 'Knapsack praktikum: 37 simpul (praktikum Kecerdasan Buatan)',
      isi: `Knapsack 9 barang dari praktikumku sekarang bisa dibandingkan lengkap. Semuanya menemukan 334, kecuali disebut lain. Kuhitung untuk catatan ini:

| Cara | Kerja |
|---|---|
| branch and bound | **37 simpul** |
| tabel dynamic programming | 459 kotak |
| backtracking, hanya memeriksa kapasitas | 479 simpul |
| coba semua | 512 kombinasi |
| algoritma genetika praktikum | 1.000 evaluasi, dan hanya 38% berhasil |

Hitungannya tidak persis setara: satu simpul branch and bound juga menghitung batas, yang perlu beberapa langkah. Tetapi jaraknya cukup jauh.

Yang membuatnya secepat itu adalah urutannya. Barang diurutkan menurut nilai per berat, jadi jalan pertama yang ditelusuri persis jawaban greedy, 314. Sejak saat itu setiap cabang yang menjanjikan 314 atau kurang langsung dibuang, dan sisanya hampir habis.

Bukan berarti algoritma genetika tidak berguna. Ia masih bisa dipakai saat tidak ada batas yang baik, atau saat fungsi nilainya tidak punya rumus. Untuk knapsack kecil, ada alat yang lebih tepat.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Lupa melepas pilihan saat mundur.',
      kenapa: 'Cabang berikutnya mewarisi pilihan yang seharusnya sudah dibatalkan.',
      benar: 'Pasangkan setiap pasang dengan lepas.'
    },
    {
      salah: 'Memakai batas yang kadang terlalu rendah.',
      kenapa: 'Jawaban optimal bisa ikut terbuang tanpa peringatan.',
      benar: 'Pakai relaksasi, yang pasti tidak lebih buruk.'
    },
    {
      salah: 'Memeriksa setelah jawabannya lengkap.',
      kenapa: 'Seluruh pohon tetap dikunjungi.',
      benar: 'Periksa setiap kali satu keputusan ditambahkan.'
    },
    {
      salah: 'Menyimpulkan cepat dari satu soal.',
      kenapa: 'Soal lain yang lebih kecil bisa jauh lebih lama.',
      benar: 'Uji pada soal yang nilai dan beratnya berkaitan erat.'
    }
  ],

  analogi: `Bayangkan mencari **tiket pesawat termurah** dengan membuka situs satu per satu.

Kamu sudah menemukan tiket 900 ribu. Sebuah maskapai menulis "mulai dari 1,1 juta" di halaman depannya. Kamu tidak perlu mengisi formulirnya untuk tahu bahwa tidak ada yang lebih murah di dalam. Makin cepat kamu menemukan tiket yang bagus, makin banyak halaman yang bisa **ditutup tanpa dibaca**. Tetapi kalau halaman depannya berbohong, kamu bisa melewatkan yang termurah.`,

  latihan: [
    'Tulis pemecah sudoku 4 × 4 dan hitung simpulnya. Bagaimana kalau kotak dengan pilihan tersedikit diisi lebih dulu?',
    'Pada bagian 2, tambahkan pemeriksaan ganjil-genap. Berapa simpulnya sekarang?',
    'Ganti batas knapsack menjadi "jumlah semua nilai yang tersisa". Bandingkan simpulnya.',
    'Untuk TSP, apa yang bisa dipakai sebagai batas bawah panjang rute?'
  ],
  kunci: [
    {
      petunjuk: 'Pilih kotak kosong, coba setiap angka yang masih boleh, turun, lalu lepas. Untuk yang kedua, pilih kotak yang pilihannya paling sedikit.',
      bahasa: 'python',
      kode: `from itertools import product
def pecahkan(papan, tersedikit):
    P = [list(b) for b in papan]; simpul = 0; hasil = []
    def boleh(b, k): return [a for a in "1234" if a not in P[b] and all(P[i][k] != a for i in range(4)) and all(P[i][j] != a for i in range(b // 2 * 2, b // 2 * 2 + 2) for j in range(k // 2 * 2, k // 2 * 2 + 2))]
    def turun():
        nonlocal simpul; simpul += 1; kosong = [(b, k) for b, k in product(range(4), repeat=2) if P[b][k] == "."]
        if not kosong: hasil.append(["".join(x) for x in P]); return
        b, k = min(kosong, key=lambda q: len(boleh(*q))) if tersedikit else kosong[0]
        for a in boleh(b, k): P[b][k] = a; turun(); P[b][k] = "."
    turun(); return hasil, simpul
for papan in ((".2..", "...1", "4...", "..3."), ("....", "..1.", ".4..", "...2"), ("....",) * 4): a, b = pecahkan(papan, False), pecahkan(papan, True); print(f"{'/'.join(papan)}: {len(a[0])} jawaban, urut kiri atas {a[1]} simpul, tersedikit dulu {b[1]} simpul")
print(*pecahkan((".2..", "...1", "4...", "..3."), True)[0][0], sep="\\n")`,
      keluaran: `.2../...1/4.../..3.: 1 jawaban, urut kiri atas 16 simpul, tersedikit dulu 13 simpul
..../..1./.4../...2: 3 jawaban, urut kiri atas 87 simpul, tersedikit dulu 26 simpul
..../..../..../....: 288 jawaban, urut kiri atas 2753 simpul, tersedikit dulu 2273 simpul
1243
3421
4312
2134`,
      catatan: `**Simpulnya berkurang,** karena kotak dengan satu pilihan tidak pernah bercabang. Kotak dengan **nol** pilihan langsung ketahuan buntu, jauh sebelum gilirannya.

**Selisihnya kecil di papan 4 × 4.** Di papan 9 × 9 yang sulit, selisihnya jauh lebih besar.

**Yang sering terlupa adalah \`P[b][k] = "."\`** di akhir. Tanpa itu, angka dari percobaan yang gagal tetap tertinggal.

**Papan kosong punya 288 jawaban,** dan memang begitulah banyaknya sudoku 4 × 4 yang sah.`
    },
    {
      petunjuk: 'Semua bilangannya genap, dan targetnya ganjil. Apa yang bisa disimpulkan sebelum mulai?',
      bahasa: 'python',
      kode: `import random
r = random.Random(3); A = [2 * r.randint(20, 200) for _ in range(18)]
def jumlah(A, target, ganjil):
    A = sorted(A, reverse=True); n = len(A); sisa = [sum(A[i:]) for i in range(n + 1)]; genap = [all(x % 2 == 0 for x in A[i:]) for i in range(n + 1)]; simpul = 0
    def turun(i, t):
        nonlocal simpul; simpul += 1
        if t == 0: return True
        if i == n or t < 0 or t > sisa[i] or ganjil and genap[i] and t % 2: return False
        return turun(i + 1, t - A[i]) or turun(i + 1, t)
    return turun(0, target), simpul
t = sum(A) // 2 | 1; print("semua genap, target ganjil :", jumlah(A, t, False), "->", jumlah(A, t, True))
B = A[:-1] + [41]; t = sum(B) // 2 // 2 * 2; print("satu ganjil, target genap  :", jumlah(B, t, False), "->", jumlah(B, t, True))
C = A[:-1] + [41, 43]; t = sum(C) // 2 // 4 * 4 + 1; print("dua ganjil, target ganjil  :", jumlah(C, t, False), "->", jumlah(C, t, True))`,
      keluaran: `semua genap, target ganjil : (False, 54055) -> (False, 1)
satu ganjil, target genap  : (True, 370) -> (True, 370)
dua ganjil, target ganjil  : (True, 622) -> (True, 622)`,
      catatan: `**Dari 54.055 simpul menjadi 1.** Jumlah bilangan genap selalu genap, jadi jawabannya langsung diketahui di simpul pertama.

**Pemangkasan terbaik datang dari memahami soalnya,** bukan dari kode yang lebih cepat. Bagian tentang genap itu hanya satu baris.

**Batas dari pemeriksaan ini:** begitu bilangannya bercampur, ia jarang menolong. Lihat baris-baris berikutnya. Bentuk umumnya: kalau semua sisa bilangan habis dibagi g, targetnya juga harus habis dibagi g.`
    },
    {
      petunjuk: 'Jumlah semua nilai yang tersisa mengabaikan beratnya. Batas itu aman, tetapi apakah ketat?',
      bahasa: 'python',
      kode: `import random
def knapsack(B, kap, atas):
    B = sorted(B, key=lambda t: -t[0] / t[1]); top = simpul = 0
    def turun(i, w, v):
        nonlocal top, simpul; simpul += 1; top = max(top, v)
        if i == len(B) or atas(B, i, w, v) <= top: return
        if B[i][1] <= w: turun(i + 1, w - B[i][1], v + B[i][0])
        turun(i + 1, w, v)
    turun(0, kap, 0); return top, simpul
def pecahan(B, i, w, v):
    for x, y in B[i:]:
        if y > w: return v + x * w / y
        w, v = w - y, v + x
    return v
r = random.Random(1); CARA = {"tanpa batas": lambda *_: 10 ** 9, "jumlah sisa": lambda B, i, w, v: v + sum(x for x, _ in B[i:]), "boleh dipotong": pecahan}
for n in (10, 14, 18):
    B = [(r.randint(10, 100), r.randint(5, 40)) for _ in range(n)]; h = {k: knapsack(B, sum(w for _, w in B) // 3, f) for k, f in CARA.items()}; print(n, "barang:", {k: v[1] for k, v in h.items()}, "| nilai sama:", len({v[0] for v in h.values()}) == 1)`,
      keluaran: `10 barang: {'tanpa batas': 707, 'jumlah sisa': 386, 'boleh dipotong': 45} | nilai sama: True
14 barang: {'tanpa batas': 7916, 'jumlah sisa': 1137, 'boleh dipotong': 69} | nilai sama: True
18 barang: {'tanpa batas': 80682, 'jumlah sisa': 7786, 'boleh dipotong': 40} | nilai sama: True`,
      catatan: `**Jawabannya tetap benar,** karena batasnya tidak pernah terlalu rendah. Tetapi simpulnya jauh lebih banyak.

**Kenapa lemah:** ia menjanjikan "semua sisanya masih bisa masuk", walaupun tasnya hampir penuh. Janji sebesar itu jarang bisa dibantah, jadi cabangnya jarang dibuang.

**Aturan umumnya:** batas yang lebih ketat hampir selalu sepadan, walaupun menghitungnya lebih lama. Simpulnya berkurang berlipat-lipat, sedangkan biaya per simpulnya hanya bertambah sedikit.`
    },
    {
      petunjuk: 'Setiap rute melewati setiap kota tepat dua kali: masuk dan keluar. Dan kalau satu sisinya dibuang, sisanya menjadi pohon.',
      jawab: `**Tiga batas bawah yang aman:**

- **Pohon rentang minimum (MST).** Rute tanpa satu sisi adalah pohon rentang, jadi panjangnya tidak mungkin kurang dari MST
- **Dua sisi terpendek per kota, dijumlahkan, lalu dibagi dua.** Setiap kota butuh dua sisi, dan setiap sisi dipakai dua kota
- **1-tree:** MST untuk semua kota kecuali satu, ditambah dua sisi terpendek dari kota itu`,
      bahasa: 'python',
      kode: `import math, random
from itertools import permutations
r = random.Random(3)
def mst(K, d):
    masuk, h = {K[0]}, 0
    while len(masuk) < len(K): w, b = min((d(a, b), b) for a in masuk for b in K if b not in masuk); masuk.add(b); h += w
    return h
R = {"pohon rentang": [], "dua sisi terpendek": [], "1-tree": []}
for _ in range(30):
    T = [(r.random(), r.random()) for _ in range(8)]; d = lambda a, b: math.dist(T[a], T[b]); K = list(range(8)); terbaik = min(sum(d(a, b) for a, b in zip((0, *p), (*p, 0))) for p in permutations(range(1, 8)) if p[0] < p[-1])
    dua = lambda a: sum(sorted(d(a, b) for b in K if b != a)[:2]); R["pohon rentang"].append(mst(K, d) / terbaik); R["dua sisi terpendek"].append(sum(map(dua, K)) / 2 / terbaik); R["1-tree"].append((mst(K[1:], d) + dua(0)) / terbaik)
for n, h in R.items(): print(f"{n:<19}: rata-rata {sum(h) / 30:.0%} dari rute terbaik, tidak pernah lewat: {max(h) <= 1 + 1e-9}")`,
      keluaran: `pohon rentang      : rata-rata 69% dari rute terbaik, tidak pernah lewat: True
dua sisi terpendek : rata-rata 82% dari rute terbaik, tidak pernah lewat: True
1-tree             : rata-rata 83% dari rute terbaik, tidak pernah lewat: True`,
      catatan: `**Untuk branch and bound,** hitung batas ini untuk kota yang **belum** dikunjungi, lalu tambahkan panjang yang sudah ditempuh dan sambungannya.

**Makin dekat ke 100%, makin banyak cabang yang dibuang.** Pemecah TSP sungguhan memperbaiki 1-tree terus-menerus (batas Held-Karp), sampai sekitar 99% dari jawabannya.`
    }
  ]
});

TOPICS.push({
  id: 'aa-np',
  judul: 'P, NP & Algoritma Hampiran',
  kategori: 'aa',
  tag: ['P vs NP', 'NP-complete', 'reduksi', '3-SAT', 'vertex cover', 'algoritma hampiran', 'kompleksitas masalah'],
  ringkas: 'Sebagian masalah mudah diperiksa tetapi sulit dicari jawabannya; topik ini membahas P, NP, reduksi, dan apa yang bisa dilakukan setelah tahu masalahnya sulit.',

  fungsi: `**Mengenali masalah yang kemungkinan tidak punya algoritma cepat, lalu memilih jalan keluarnya.**

Terpakai di:

- **Memutuskan strategi** — mencari algoritma pasti, atau menerima hampiran?
- **Penjadwalan dan rute** — hampir semuanya NP-hard
- **Kriptografi** — bergantung pada masalah yang diyakini sulit
- **Membaca klaim** — "algoritma cepat untuk TSP" patut dicurigai`,

  feynman: {
    inti: `Teka-teki gambar 1.000 keping butuh berhari-hari untuk disusun. Tetapi kalau temanmu menunjukkan yang **sudah jadi**, kamu bisa memeriksanya dalam sekejap.

Ada banyak masalah seperti itu: memeriksa mudah, mencari sulit. Pertanyaan terbesar di ilmu komputer: apakah semua yang mudah **diperiksa** sebenarnya juga mudah **dicari**, hanya kita belum tahu caranya? Hampir semua orang menduga tidak. Belum ada yang membuktikannya.

Yang sudah diketahui: ribuan masalah sulit itu saling terikat. Kalau **satu** saja punya cara cepat, semuanya punya.`,
    istilah: [
      { awam: 'bisa dicari jawabannya dengan cepat', teknis: 'kelas P' },
      { awam: 'bisa diperiksa jawabannya dengan cepat', teknis: 'kelas NP' },
      { awam: 'yang tersulit di NP; semua NP bisa diubah menjadi ini', teknis: 'NP-complete' },
      { awam: 'mengubah soal A menjadi soal B', teknis: 'reduksi' },
      { awam: 'dijamin tidak lebih dari sekian kali optimum', teknis: 'rasio hampiran' }
    ],
    uji: [
      'Apakah NP berarti "tidak polinomial"?',
      'Kalau A bisa direduksi ke B dan A sulit, apa yang diketahui tentang B?',
      'Apa yang bisa dilakukan setelah tahu masalahmu NP-hard?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengenali masalah NP-hard, menyebutkan reduksinya, dan memilih cara menanganinya.',
    alat: ['Daftar masalah NP-complete yang dikenal', 'Contoh soal kecil', 'Python'],
    langkah: [
      { judul: 'Ubah menjadi pertanyaan ya atau tidak',
        isi: `"Adakah rute dengan panjang paling banyak 100?"` },
      { judul: 'Tanyakan apakah jawabannya mudah diperiksa',
        isi: `Kalau ya, masalahnya ada di NP.` },
      { judul: 'Cari kembarannya',
        isi: `Bandingkan dengan yang sudah dikenal: 3-SAT, clique, vertex cover, knapsack, TSP, pewarnaan graf.` },
      { judul: 'Periksa kasus khususnya',
        isi: `Mungkin soalmu lebih sempit. Pewarnaan graf sulit, tetapi untuk dua warna mudah.` },
      { judul: 'Pilih jalan keluar',
        isi: `Ukuran kecil: branch and bound. Butuh jaminan: algoritma hampiran. Selain itu: heuristik, dengan pembanding.` }
    ],
    cek: [
      'Pertanyaannya berbentuk ya atau tidak',
      'Arah reduksinya benar',
      'Kasus khusus sudah diperiksa',
      'Hampiran disertai jaminan atau pengukuran'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — memeriksa 204 langkah, mencari 65.536 tebakan',

  konsep: `
**Kelas-kelasnya**

- **P** — bisa diselesaikan dalam waktu polinomial
- **NP** — jawaban "ya" punya bukti yang bisa diperiksa dalam waktu polinomial. Singkatan dari *nondeterministic polynomial*, bukan "non-polinomial". Semua P termasuk di dalamnya
- **NP-hard** — sedikitnya sesulit semua masalah NP
- **NP-complete** — NP-hard dan ada di NP

**Reduksi**

Kalau setiap soal A bisa diubah dengan cepat menjadi soal B dengan jawaban yang sama, maka B **sedikitnya sesulit** A. Jadi untuk membuktikan masalahmu sulit, reduksikan masalah yang sudah diketahui sulit **ke** masalahmu, bukan sebaliknya.

Cook dan Levin membuktikan SAT NP-complete pada awal 1970-an. Karp menyusul dengan 21 masalah lewat reduksi.

**3-SAT ke clique**

Buat satu titik untuk setiap literal di setiap klausa. Hubungkan dua titik kalau berasal dari klausa berbeda dan tidak saling bertentangan. Rumus dengan k klausa bisa dipenuhi tepat ketika grafnya punya clique berukuran k.

**Setelah tahu sulit**

- **Algoritma pasti yang memangkas** — untuk ukuran sedang
- **Hampiran** — vertex cover: ambil kedua ujung setiap sisi yang belum tertutup. Dijamin paling banyak 2 kali optimum, karena jawaban mana pun harus memuat sedikitnya satu dari tiap pasangan
- **Heuristik** — tanpa jaminan, sering bagus
- **Parameter kecil** — cepat kalau suatu besaran, misalnya ukuran jawabannya, kecil

**Mesin yang lebih cepat tidak menolong**

Untuk 2^n, komputer 1.000 kali lebih cepat hanya menambah sekitar 10 pada ukuran yang terjangkau.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# Vertex cover: ambil kedua ujung. Paling banyak 2 x optimum
def pasangan(E):
    c = set()
    for a, b in E:
        if a not in c and b not in c:
            c |= {a, b}
    return len(c)`,
      penjelasan: `
**Bagian 1**: soal dengan 16 peubah ternyata tidak punya jawaban, dan memastikannya butuh **semua** 65.536 tebakan. Memeriksa satu tebakan hanya 204 langkah. Soal 12 peubah selesai setelah 18 tebakan: kesulitannya tidak rata. Untuk jawaban "tidak ada", kita juga tidak punya bukti singkat untuk ditunjukkan.

**Bagian 2**: 60 rumus diubah menjadi graf, dan jawabannya selalu sama, baik yang bisa dipenuhi (47) maupun yang tidak (13).

**Bagian 3**: cara "pasangan" rata-rata 1,56 kali optimum dan terburuknya tepat 2,00, sesuai jaminannya. Cara "derajat terbesar" jauh lebih baik di sini, 1,03, tetapi **tidak punya jaminan tetap**: ada keluarga graf yang membuat rasionya terus membesar.

**Bagian 4**: mesin 1.000 kali lebih cepat menaikkan ukuran untuk n² sekitar 32 kali, tetapi untuk 2^n hanya dari 41 ke 51.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# P dan NP: memeriksa itu mudah, mencari itu
# sulit; reduksi; dan jawaban hampiran.
# ============================================
import random
from itertools import combinations, product

r = random.Random(7)


def benar(rumus, x):
    """Pemeriksa 3-SAT: satu kali baca."""
    return all(any(x[abs(v) - 1] == (v > 0) for v in k) for k in rumus)


def acak(n, m):
    return [tuple(v * r.choice((-1, 1)) for v in
            r.sample(range(1, n + 1), 3)) for _ in range(m)]


print("1) 3-SAT: memeriksa lawan mencari")
for n in (8, 12, 16):
    F = acak(n, int(4.3 * n))
    coba = 0
    jawab = None
    for x in product((False, True), repeat=n):
        coba += 1
        if benar(F, x):
            jawab = x
            break
    print(f"  {n} peubah, {len(F)} klausa: {coba:6} tebakan dicoba,"
          f" {'ada' if jawab else 'tidak ada'} jawaban;"
          f" memeriksa satu: {len(F) * 3} langkah")

print("\n2) Reduksi 3-SAT ke clique")


def ke_graf(F):
    S = [(i, v) for i, k in enumerate(F) for v in k]
    E = {(a, b) for a, b in combinations(range(len(S)), 2)
         if S[a][0] != S[b][0] and S[a][1] != -S[b][1]}
    return S, E


def clique(E, S, k):
    calon = [[i for i, s in enumerate(S) if s[0] == j]
             for j in range(k)]
    return any(all((a, b) in E for a, b in combinations(c, 2))
               for c in product(*calon))


SEMUA = [(a, 2 * b, 3 * c) for a, b, c in product((1, -1), repeat=3)]
cocok = ada = 0
for _ in range(60):
    F = r.sample(SEMUA, r.choice((6, 7, 8)))
    a = any(benar(F, x) for x in product((False, True), repeat=3))
    S, E = ke_graf(F)
    cocok += a == clique(E, S, len(F))
    ada += a
print(f"  60 rumus: jawaban keduanya sama {cocok} kali"
      f" ({ada} bisa dipenuhi)")

print("\n3) Vertex cover: hampiran 2 kali lipat")


def pasti(n, E):
    for k in range(n + 1):
        for c in combinations(range(n), k):
            if all(a in c or b in c for a, b in E):
                return k


def pasangan(E):
    c = set()
    for a, b in E:
        if a not in c and b not in c:
            c |= {a, b}
    return len(c)


def derajat(n, E):
    E, k = list(E), 0
    while E:
        d = [sum(v in e for e in E) for v in range(n)]
        v = d.index(max(d))
        E = [e for e in E if v not in e]
        k += 1
    return k


R = {"pasangan": [], "derajat terbesar": []}
for _ in range(100):
    E = r.sample(list(combinations(range(12), 2)), 18)
    o = pasti(12, E)
    R["pasangan"].append(pasangan(E) / o)
    R["derajat terbesar"].append(derajat(12, E) / o)
for n, h in R.items():
    print(f"  {n:<17}: rata-rata {sum(h) / 100:.2f} x optimum,"
          f" terburuk {max(h):.2f} x")

print("\n4) Umur komputer: ukuran yang selesai dalam satu jam")
for nama, f in (("n^2", lambda n: n ** 2), ("n^3", lambda n: n ** 3),
                ("2^n", lambda n: 2 ** n)):
    h = []
    for cepat in (10 ** 9, 10 ** 12):
        lo, hi = 1, 10 ** 9
        while lo < hi:
            m = (lo + hi + 1) // 2
            if (m if nama != "2^n" or m < 200 else 200) and \
                    (nama != "2^n" or m < 200) and f(m) <= 3600 * cepat:
                lo = m
            else:
                hi = m - 1
        h.append(lo)
    print(f"  {nama}: {h[0]:>9} -> {h[1]:>9} dengan mesin 1000x")`
  },

  output: `1) 3-SAT: memeriksa lawan mencari
  8 peubah, 34 klausa:    137 tebakan dicoba, ada jawaban; memeriksa satu: 102 langkah
  12 peubah, 51 klausa:     18 tebakan dicoba, ada jawaban; memeriksa satu: 153 langkah
  16 peubah, 68 klausa:  65536 tebakan dicoba, tidak ada jawaban; memeriksa satu: 204 langkah

2) Reduksi 3-SAT ke clique
  60 rumus: jawaban keduanya sama 60 kali (47 bisa dipenuhi)

3) Vertex cover: hampiran 2 kali lipat
  pasangan         : rata-rata 1.56 x optimum, terburuk 2.00 x
  derajat terbesar : rata-rata 1.03 x optimum, terburuk 1.20 x

4) Umur komputer: ukuran yang selesai dalam satu jam
  n^2:   1897366 ->  60000000 dengan mesin 1000x
  n^3:     15326 ->    153261 dengan mesin 1000x
  2^n:        41 ->        51 dengan mesin 1000x`,

  proyek: [
    {
      nama: 'Berapa gejala yang cukup untuk membedakan 23 penyakit? (praktikum Kecerdasan Buatan)',
      isi: `Sistem pakar THT di praktikumku punya 37 gejala. Kalau formulirnya harus **tetap**, gejala mana saja yang wajib ada supaya setiap dua penyakit bisa dibedakan? Ini bernama *test cover*, dan termasuk NP-hard.

Ada 253 pasangan penyakit, dan setiap gejala membedakan sebagian. Untuk catatan ini kucoba dua cara:

- **Greedy** — ambil gejala yang membedakan pasangan terbanyak, ulangi: **12 gejala**
- **Pencarian pasti dengan pemangkasan** — membuktikan 11 tidak cukup: optimumnya juga **12**, setelah 834 simpul

Jadi 25 dari 37 gejala tidak diperlukan untuk *membedakan*, walaupun tetap berguna untuk meyakinkan. Mencoba semua kombinasi 11 dari 37 gejala secara buta berarti memeriksa lebih dari 850 juta susunan.

Dua hal yang kucatat. Greedy kebetulan tepat di sini, tetapi aku baru **tahu** itu setelah pencarian pastinya selesai. Dan NP-hard tidak berarti setiap soal mustahil: soal ini kecil dan strukturnya membantu.

Bandingkan dengan topik Pertanyaan & Penjelasan di Sistem Pakar: kalau pertanyaannya boleh menyesuaikan jawaban sebelumnya, rata-rata cukup 4,8.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengartikan NP sebagai "tidak bisa diselesaikan".',
      kenapa: 'Semua masalah NP bisa diselesaikan; yang diragukan kecepatannya.',
      benar: 'Sebut "belum diketahui algoritma polinomialnya".'
    },
    {
      salah: 'Membalik arah reduksi.',
      kenapa: 'Mengubah masalahmu menjadi SAT tidak membuktikan masalahmu sulit.',
      benar: 'Ubah masalah yang sulit menjadi masalahmu.'
    },
    {
      salah: 'Menyerah begitu tahu NP-hard.',
      kenapa: 'Soal nyata sering kecil atau berstruktur khusus.',
      benar: 'Coba pemangkasan, kasus khusus, atau hampiran.'
    },
    {
      salah: 'Mengklaim P tidak sama dengan NP sudah terbukti.',
      kenapa: 'Itu masih dugaan.',
      benar: 'Tulis "diyakini" atau "kalau P tidak sama dengan NP".'
    }
  ],

  analogi: `Bayangkan **kunci kombinasi** pada koper.

Kalau seseorang membisikkan angkanya, kamu tahu dalam dua detik apakah ia benar. Tanpa bisikan, kamu mencoba satu per satu. NP adalah kumpulan koper yang mudah **dites**. NP-complete adalah koper-koper istimewa: kalau kamu menemukan trik membuka salah satunya tanpa bisikan, trik itu bisa diubah untuk membuka semuanya. Selama ini belum ada yang menemukan, dan belum ada yang membuktikan triknya tidak ada.`,

  latihan: [
    'Ubah masalah "independent set" menjadi "vertex cover" dalam satu kalimat.',
    'Tunjukkan 2-pewarnaan graf ada di P dengan menulis algoritmanya.',
    'Buat graf yang membuat cara "pasangan" tepat dua kali optimum.',
    'Pilih satu masalah dari kampusmu, misalnya menyusun jadwal ujian. Tulis versi ya-atau-tidaknya dan tebak kelasnya.'
  ],
  kunci: [
    {
      petunjuk: 'Kalau titik-titik di S tidak saling bertetangga, setiap sisi pasti punya ujung di mana?',
      jawab: `**Satu kalimat:** "Graf G punya independent set berukuran k **tepat ketika** G punya vertex cover berukuran n − k, yaitu semua titik yang tidak dipilih."

**Alasannya:** S tidak punya sisi di dalamnya, jadi setiap sisi punya sedikitnya satu ujung **di luar** S. Itu persis arti vertex cover.`,
      bahasa: 'python',
      kode: `import random
from itertools import combinations
r = random.Random(1); n = 9; cocok = 0
for _ in range(200):
    E = r.sample(list(combinations(range(n), 2)), r.randint(3, 20))
    bebas = max(k for k in range(n + 1) for S in combinations(range(n), k) if not any(a in S and b in S for a, b in E)); tutup = next(k for k in range(n + 1) for S in combinations(range(n), k) if all(a in S or b in S for a, b in E)); cocok += bebas + tutup == n
print(f"{cocok} dari 200 graf: independent set terbesar + vertex cover terkecil = banyak titik")`,
      keluaran: '200 dari 200 graf: independent set terbesar + vertex cover terkecil = banyak titik',
      catatan: `**Reduksinya sangat murah:** grafnya sama, hanya angka k yang diganti menjadi n − k.

**Jebakannya: hampirannya tidak ikut berpindah.** Untuk vertex cover ada cara yang dijamin paling buruk 2 kali optimum. Untuk independent set, jaminan seperti itu tidak ada. Kalau vertex cover terkecilnya 45 dari 100 dan hampirannya memberi 90, sisanya tinggal 10, padahal yang terbaik 55.`
    },
    {
      petunjuk: 'Warnai satu titik, lalu semua tetangganya harus warna yang lain. Teruskan dengan BFS sampai habis atau bertabrakan.',
      bahasa: 'python',
      kode: `from collections import deque
def dua_warna(n, E):
    T = [[] for _ in range(n)]; [(T[a].append(b), T[b].append(a)) for a, b in E]; W = [None] * n; kerja = 0
    for s in range(n):
        if W[s] is None:
            W[s] = 0; q = deque([s])
            while q:
                u = q.popleft()
                for v in T[u]:
                    kerja += 1
                    if W[v] is None: W[v] = 1 - W[u]; q.append(v)
                    elif W[v] == W[u]: return None, kerja
    return W, kerja
print("persegi          :", dua_warna(4, [(0, 1), (1, 2), (2, 3), (3, 0)])); print("segitiga         :", dua_warna(3, [(0, 1), (1, 2), (2, 0)])); print("dua bagian lepas :", dua_warna(5, [(0, 1), (2, 3), (3, 4)]))
n = 100_000; print("cincin 100.000   : berhasil", dua_warna(n, [(i, (i + 1) % n) for i in range(n)])[0] is not None, "| kerja", dua_warna(n, [(i, (i + 1) % n) for i in range(n)])[1], "langkah")`,
      keluaran: `persegi          : ([0, 1, 0, 1], 8)
segitiga         : (None, 4)
dua bagian lepas : ([0, 1, 0, 1, 0], 6)
cincin 100.000   : berhasil True | kerja 200000 langkah`,
      catatan: `**Setiap titik dan sisi hanya dilihat tetap banyaknya,** jadi waktunya O(V + E). Itu polinomial, jadi masalahnya ada di **P**.

**Kenapa tidak perlu mencoba-coba:** begitu satu titik diwarnai, semua yang lain **terpaksa**. Tidak ada pilihan, jadi tidak ada percabangan.

**Dengan tiga warna, paksaan itu hilang.** Tetangga boleh memilih satu dari dua warna, dan masalahnya langsung menjadi NP-complete. Beda satu angka, beda kelas.`
    },
    {
      petunjuk: 'Carilah graf yang optimumnya hanya mengambil **satu** ujung dari setiap pasangan yang diambil cara itu.',
      jawab: '**Contoh paling sederhana:** beberapa sisi yang saling lepas. Tiga sisi: optimumnya 3 titik (satu ujung tiap sisi), cara "pasangan" mengambil 6.',
      bahasa: 'python',
      kode: `from itertools import combinations, product
def pasti(n, E): return next(k for k in range(n + 1) for c in combinations(range(n), k) if all(a in c or b in c for a, b in E))
def pasangan(E):
    c = set()
    for a, b in E:
        if a not in c and b not in c: c |= {a, b}
    return len(c)
for nama, n, E in (("3 sisi lepas", 6, [(0, 1), (2, 3), (4, 5)]), ("dua kubu 4 lawan 4", 8, list(product(range(4), range(4, 8)))), ("bintang 6 daun", 7, [(0, i) for i in range(1, 7)])): print(f"{nama:<19}: optimum {pasti(n, E)}, pasangan {pasangan(E)}, {pasangan(E) / pasti(n, E):.0f} kali")`,
      keluaran: `3 sisi lepas       : optimum 3, pasangan 6, 2 kali
dua kubu 4 lawan 4 : optimum 4, pasangan 8, 2 kali
bintang 6 daun     : optimum 1, pasangan 2, 2 kali`,
      catatan: `**Baris kedua lebih meyakinkan:** grafnya tersambung penuh, dan bisa dibuat sebesar apa pun. Optimumnya cukup satu kubu.

**Artinya jaminan "paling banyak 2 kali" tidak bisa diperketat** untuk cara ini. Analisisnya sudah tepat; yang harus diganti adalah caranya.`
    },
    {
      petunjuk: 'Ubah "cari jadwal terbaik" menjadi pertanyaan dengan jawaban ya atau tidak, dengan satu angka sebagai batas.',
      jawab: `**Masalahnya:** menyusun jadwal ujian supaya tidak ada mahasiswa dengan dua ujian di waktu yang sama.

**Versi ya-atau-tidak:** "Diberikan daftar peserta tiap mata kuliah dan angka k, **adakah** jadwal dengan paling banyak k sesi tanpa bentrok?"

**Tebakan: NP-complete.** Dua syaratnya:

- **Ada di NP:** kalau seseorang memberi jadwalnya, memeriksanya mudah. Lihat setiap mahasiswa, apakah ada sesi yang rangkap
- **Sulit:** mata kuliah adalah titik, dan dua mata kuliah dengan peserta yang sama dihubungkan sisi. Sesi adalah warna. Ini persis **pewarnaan graf**, yang NP-complete untuk k ≥ 3`,
      bahasa: 'python',
      kode: `import random
from itertools import combinations
r = random.Random(3); MK = 14; ambil = [r.sample(range(MK), 4) for _ in range(9)]; bentrok = {frozenset(p) for m in ambil for p in combinations(m, 2)}
def rakus(urut):
    s = {}
    for m in urut: s[m] = next(k for k in range(MK) if all(s.get(x) != k for x in range(MK) if frozenset((m, x)) in bentrok))
    return max(s.values()) + 1
def bisa(k, s=()):
    if len(s) == MK: return True
    m = len(s); return any(all(not (s[x] == w and frozenset((m, x)) in bentrok) for x in range(m)) and bisa(k, s + (w,)) for w in range(min(k, max(s, default=-1) + 2)))
sibuk = sorted(range(MK), key=lambda m: -sum(m in b for b in bentrok)); print(f"{MK} mata kuliah, {len(bentrok)} pasangan bentrok"); print("rakus menurut nomor:", rakus(range(MK)), "sesi | yang paling banyak bentrok dulu:", rakus(sibuk), "sesi | pasti:", next(k for k in range(1, MK) if bisa(k)), "sesi")`,
      keluaran: `14 mata kuliah, 45 pasangan bentrok
rakus menurut nomor: 6 sesi | yang paling banyak bentrok dulu: 6 sesi | pasti: 6 sesi`,
      catatan: `**Setelah tahu sulit, jangan menyerah.** Dengan puluhan mata kuliah, cara rakus biasanya sudah cukup baik, dan hasilnya bisa diperbaiki dengan tabu search atau algoritma genetika.

**Kalau k = 2,** masalahnya kembali mudah: lihat soal nomor 2.`
    }
  ]
});

TOPICS.push({
  id: 'aa-string',
  judul: 'Mencari Pola: KMP, Rabin-Karp & Trie',
  kategori: 'aa',
  tag: [
    'KMP',
    'Knuth-Morris-Pratt',
    'Rabin-Karp',
    'rolling hash',
    'Boyer-Moore',
    'trie',
    'pencocokan string',
    'fungsi awalan'
  ],
  ringkas: 'Menemukan sebuah kata di dalam teks panjang tanpa membandingkan ulang yang sudah diketahui.',
  fungsi: `**Yang terjadi setiap kali kamu menekan Ctrl+F.**

Terpakai di:

- **Editor dan peramban** — pencarian teks
- **Deteksi plagiarisme** — mencari banyak potongan sekaligus
- **Bioinformatika** — mencari urutan DNA
- **Saran kata** — trie menyelesaikan awalan yang kamu ketik
- **IDS** — mencocokkan ribuan tanda serangan sekaligus`,
  feynman: {
    inti: `**Cara polos**: menggeser cetakan satu langkah, lalu memeriksa dari awal lagi. Setiap gagal, semua yang sudah kamu baca dilupakan.

**KMP**: kamu mencari "ABABC" dan sudah cocok "ABAB", lalu gagal. Kamu **ingat** dua huruf terakhir tadi "AB", dan itu juga awal pola. Jadi lanjutkan dari sana. Mata tidak pernah mundur.

**Rabin-Karp**: jangan membandingkan huruf. Bandingkan **berat** potongannya. Saat bergeser satu huruf, berat baru dihitung dari berat lama: kurangi yang keluar, tambah yang masuk.

**Trie**: pohon keluarga kata. "Makan" dan "makanan" memakai jalan yang sama sampai huruf kelima.`,
    istilah: [
      {
        awam: 'ingat awal pola yang sudah terlihat',
        teknis: 'fungsi awalan (failure function)'
      },
      {
        awam: 'berat potongan',
        teknis: 'nilai hash'
      },
      {
        awam: 'berat baru dari berat lama',
        teknis: 'rolling hash'
      },
      {
        awam: 'berat sama tetapi isinya beda',
        teknis: 'tabrakan hash'
      },
      {
        awam: 'pohon keluarga kata',
        teknis: 'trie'
      }
    ],
    uji: [
      'Kenapa indeks teks pada KMP tidak pernah mundur?',
      'Kapan cara polos menjadi O(nm)?',
      'Kenapa Rabin-Karp tetap harus membandingkan hurufnya setelah hash cocok?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung fungsi awalan dengan tangan, dan memilih algoritma sesuai keadaan.',
    alat: [
      'Python 3',
      'Kertas berpetak'
    ],
    langkah: [
      {
        judul: 'Jalankan cara polos',
        isi: 'Teks "AAAAAAB", pola "AAB". Hitung perbandingannya.'
      },
      {
        judul: 'Hitung fungsi awalan',
        isi: 'Untuk ABABC: berapa panjang awalan yang juga menjadi akhiran, di setiap posisi?'
      },
      {
        judul: 'Jalankan KMP',
        isi: 'Tulis posisi teks dan pola di setiap langkah.'
      },
      {
        judul: 'Hitung rolling hash',
        isi: 'Pakai basis 10 dan angka saja: cari 315 di 723159.'
      },
      {
        judul: 'Buat trie',
        isi: 'Masukkan: makan, makanan, main, minum. Tandai akhir kata.'
      },
      {
        judul: 'Bandingkan jumlah langkahnya',
        isi: 'Pada teks biasa dan pada teks yang berulang.'
      }
    ],
    cek: [
      'Fungsi awalan ABABC adalah 0 0 1 2 0',
      'Hasil ketiga cara sama',
      'Kamu bisa menyebut masukan yang membuat cara polos lambat'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `| Algoritma | Persiapan | Pencarian | Unggul saat |
|---|---|---|---|
| Polos | — | O(nm) terburuk, sering dekat O(n) | teks biasa, pola pendek |
| KMP | O(m) | O(n) pasti | teks berulang, aliran data |
| Rabin-Karp | O(m) | O(n + m) rata-rata, O(nm) terburuk | **banyak pola** sepanjang sama |
| Boyer-Moore | O(m + alfabet) | bisa lebih cepat dari O(n) | pola panjang, alfabet besar |
| Aho-Corasick | O(total pola) | O(n + jumlah temuan) | ribuan pola berbeda panjang |

**Fungsi awalan** π[i]: panjang awalan terpanjang dari pola[0..i] yang juga akhirannya, dan bukan dirinya sendiri.

| Pola | A | B | A | B | C |
|---|---|---|---|---|---|
| π | 0 | 0 | 1 | 2 | 0 |

**Rolling hash**

\`baru = (lama − keluar × bᵐ⁻¹) × b + masuk (mod p)\`

**Boyer-Moore** membandingkan dari **belakang**. Kalau huruf yang ditemui tidak ada di pola, lompat sejauh panjang pola.

**Trie**: mencari kata sepanjang m butuh O(m), tidak peduli ada sejuta kata. Bayarannya memori. **Suffix array** dan **suffix tree** menyimpan semua akhiran, sehingga teks yang sama bisa dicari berkali-kali dengan cepat.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def awalan(p):
    pi, k = [0] * len(p), 0
    for i in range(1, len(p)):
        while k and p[i] != p[k]:
            k = pi[k - 1]
        k += p[i] == p[k]
        pi[i] = k
    return pi

for p in ("ABABC", "AAAA", "ABCD"):
    print(p, awalan(p))`,
      penjelasan: `Baris \`k = pi[k - 1]\` adalah inti KMP: kalau gagal, jangan kembali ke nol. Mundurlah ke awalan **berikutnya yang lebih pendek** yang masih cocok.

Ada perulangan di dalam perulangan, tetapi totalnya tetap O(m). Alasannya: k hanya naik paling banyak satu per putaran, jadi tidak mungkin turun lebih banyak daripada naiknya. Ini **analisis amortisasi**.

"ABCD" semuanya nol: tidak ada pengulangan, sehingga KMP tidak menghemat apa pun dibanding cara polos.`
    }
  ],
  kode: {
    python: String.raw`import random

def polos(t, p):
    n, hasil = 0, []
    for i in range(len(t) - len(p) + 1):
        j = 0
        while j < len(p):
            n += 1
            if t[i + j] != p[j]: break
            j += 1
        if j == len(p): hasil.append(i)
    return hasil, n

def kmp(t, p):
    pi, k = [0] * len(p), 0
    for i in range(1, len(p)):
        while k and p[i] != p[k]: k = pi[k - 1]
        k += p[i] == p[k]; pi[i] = k
    n, k, hasil = 0, 0, []
    for i, c in enumerate(t):
        while True:
            n += 1
            if c == p[k]: k += 1; break
            if k == 0: break
            k = pi[k - 1]
        if k == len(p): hasil.append(i - k + 1); k = pi[k - 1]
    return hasil, n

def horspool(t, p):                                      # Boyer-Moore yang disederhanakan
    m, n, i, hasil = len(p), 0, 0, []
    geser = {c: m - 1 - j for j, c in enumerate(p[:-1])}
    while i <= len(t) - m:
        j = m - 1
        while j >= 0:
            n += 1
            if t[i + j] != p[j]: break
            j -= 1
        if j < 0: hasil.append(i)
        i += geser.get(t[i + m - 1], m)
    return hasil, n

def rabin_karp(t, p, b=256, q=101):
    m, hasil, palsu = len(p), [], 0
    hp = ht = 0
    for i in range(m): hp, ht = (hp * b + ord(p[i])) % q, (ht * b + ord(t[i])) % q
    pangkat = pow(b, m - 1, q)
    for i in range(len(t) - m + 1):
        if hp == ht:
            if t[i:i + m] == p: hasil.append(i)
            else: palsu += 1
        if i < len(t) - m:
            ht = ((ht - ord(t[i]) * pangkat) * b + ord(t[i + m])) % q
    return hasil, palsu

random.seed(1)
KATA = "saya kamu makan minum belajar algoritma teks panjang mencari pola cepat sekali di dalam buku".split()
biasa = " ".join(random.choice(KATA) for _ in range(3000)) + " analisis algoritma"
ulang = "A" * 20000 + "B"
for nama, t, p in (("teks biasa", biasa, "analisis algoritma"), ("teks berulang", ulang, "A" * 50 + "B")):
    h, a = polos(t, p); h2, b = kmp(t, p); h3, c = horspool(t, p); h4, palsu = rabin_karp(t, p)
    print("== %s: %d huruf, pola %d huruf ==" % (nama, len(t), len(p)))
    print("polos %d | KMP %d | Horspool %d perbandingan" % (a, b, c))
    print("semua sepakat:", h == h2 == h3 == h4, "| hash cocok tetapi isinya beda:", palsu)

# ---------- Trie ----------
akar = {}
for w in ("makan", "makanan", "makna", "main", "minum"):
    s = akar
    for c in w: s = s.setdefault(c, {})
    s["$"] = True
def saran(aw):
    s = akar
    for c in aw:
        if c not in s: return []
        s = s[c]
    def turun(s, w):
        for c in sorted(s):
            if c == "$": yield w
            else: yield from turun(s[c], w + c)
    return list(turun(s, aw))
print("\n== Trie ==\nmak ->", saran("mak"), "\nmi  ->", saran("mi"), "\nz   ->", saran("z"))`
  },
  output: `== teks biasa: 18607 huruf, pola 18 huruf ==
polos 22498 | KMP 21957 | Horspool 3746 perbandingan
semua sepakat: True | hash cocok tetapi isinya beda: 172
== teks berulang: 20001 huruf, pola 51 huruf ==
polos 1017501 | KMP 39951 | Horspool 20001 perbandingan
semua sepakat: True | hash cocok tetapi isinya beda: 0

== Trie ==
mak -> ['makan', 'makanan', 'makna'] 
mi  -> ['minum'] 
z   -> []`,
  proyek: [
    {
      nama: 'Aturan Suricata dan ribuan pola (tugas Keamanan Informasi)',
      isi: `Di tugas IDS, setiap paket jaringan diperiksa terhadap banyak aturan, dan tiap aturan berisi potongan teks yang dicari. Memeriksanya satu per satu dengan cara polos tidak mungkin mengejar kecepatan jaringan.

Karena itu mesin semacam ini memakai pencocokan **banyak pola sekaligus**, keluarga Aho-Corasick: gabungan trie dan fungsi awalan KMP. Dua hal yang kupelajari terpisah di halaman ini ternyata digabung untuk pekerjaan yang nyata.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menulis KMP sendiri untuk mencari kata di aplikasi.',
      kenapa: 'Fungsi bawaan bahasa sudah ditulis dengan C dan dioptimalkan untuk teks biasa.',
      benar: 'Pakai `in` atau `find`. Pahami KMP untuk aliran data dan ujian.'
    },
    {
      salah: 'Percaya hash yang sama berarti teksnya sama.',
      kenapa: 'Dua potongan berbeda bisa punya hash yang sama.',
      benar: 'Bandingkan hurufnya setelah hash cocok.'
    },
    {
      salah: 'Mengulang teks dari awal setelah gagal pada KMP.',
      kenapa: 'Kalau begitu, seluruh keuntungannya hilang.',
      benar: 'Hanya posisi pola yang mundur, lewat fungsi awalan.'
    }
  ],
  analogi: `Mencari potongan lagu di radio yang terus berjalan. Radio tidak bisa diputar mundur.

Pendengar **polos** berkata "tunggu, ulangi dari tadi". **KMP** tidak perlu, karena ia ingat nada terakhir yang ia dengar dan tahu nada itu juga awal lagunya. **Rabin-Karp** tidak mendengar nadanya, hanya mengukur keras-lembutnya, lalu mendengarkan sungguh-sungguh kalau ukurannya cocok.`,
  latihan: [
    'Hitung fungsi awalan untuk ABACABA dan AABAAAB.',
    'Jalankan KMP dengan tangan: teks ABABABC, pola ABABC.',
    'Hitung semua nilai rolling hash untuk mencari 26 di 3141592653589793 dengan modulo 11. Di mana tabrakannya?',
    'Bagaimana Rabin-Karp dipakai mencari 100 pola sekaligus dalam satu kali jalan?'
  ],
  kunci: [
    {
      petunjuk: 'Untuk setiap huruf, tanyakan: berapa panjang awalan terpanjang yang juga menjadi akhirannya sampai di sini?',
      jawab: `| ABACABA | A | B | A | C | A | B | A |
|---|---|---|---|---|---|---|---|
| π | 0 | 0 | 1 | 0 | 1 | 2 | **3** |

| AABAAAB | A | A | B | A | A | A | B |
|---|---|---|---|---|---|---|---|
| π | 0 | 1 | 0 | 1 | 2 | 2 | **3** |`,
      bahasa: 'python',
      kode: `def awalan(p):
    pi, k = [0] * len(p), 0
    for i in range(1, len(p)):
        while k and p[i] != p[k]: k = pi[k - 1]
        k += p[i] == p[k]; pi[i] = k
    return pi
langsung = lambda p: [max(k for k in range(i + 1) if p[:k] == p[i + 1 - k:i + 1]) for i in range(len(p))]
for p in ("ABACABA", "AABAAAB"): print(p, awalan(p), "| sama dengan definisinya:", awalan(p) == langsung(p))`,
      keluaran: `ABACABA [0, 0, 1, 0, 1, 2, 3] | sama dengan definisinya: True
AABAAAB [0, 1, 0, 1, 2, 2, 3] | sama dengan definisinya: True`,
      catatan: `**Titik yang sering salah:** huruf keenam pada AABAAAB. Sebelumnya cocok 2 (AA). Huruf berikutnya A, sedangkan yang diharapkan B. Jangan langsung nol: mundur dulu ke π[1] = 1, lalu A cocok dengan huruf kedua, jadi hasilnya **2**.

**Kegunaan lain:** kalau panjang − π terakhir membagi habis panjangnya, polanya berulang. Untuk ABABAB: 6 − 4 = 2, jadi ia adalah AB diulang tiga kali.`
    },
    {
      petunjuk: 'Fungsi awalan ABABC adalah 0 0 1 2 0. Saat gagal, polanya yang bergeser; penunjuk teksnya tidak pernah mundur.',
      bahasa: 'python',
      kode: `t, p, pi, k = "ABABABC", "ABABC", [0, 0, 1, 2, 0], 0
for i, c in enumerate(t):
    catatan = []
    while k and c != p[k]: catatan.append(f"{c} bukan {p[k]}, cocok {k} -> {pi[k - 1]}"); k = pi[k - 1]
    if c == p[k]: k += 1
    print(f"teks[{i}] = {c}: {'; '.join(catatan) + '; ' if catatan else ''}cocok {k}", "<- KETEMU mulai indeks " + str(i - k + 1) if k == len(p) else "")
    if k == len(p): k = pi[k - 1]`,
      keluaran: `teks[0] = A: cocok 1 
teks[1] = B: cocok 2 
teks[2] = A: cocok 3 
teks[3] = B: cocok 4 
teks[4] = A: A bukan C, cocok 4 -> 2; cocok 3 
teks[5] = B: cocok 4 
teks[6] = C: cocok 5 <- KETEMU mulai indeks 2`,
      catatan: `**Kejadian pentingnya di indeks 4.** Empat huruf sudah cocok (ABAB), lalu datang A padahal yang ditunggu C. Cara polos akan mengulang dari indeks 1. KMP tahu bahwa **AB** terakhir di teks bisa dipakai sebagai awal pola yang baru, jadi cukup melanjutkan dari 2.

**Penunjuk teksnya hanya maju.** Karena itu KMP cocok untuk data yang mengalir dan tidak bisa diputar ulang.`
    },
    {
      petunjuk: '26 mod 11 = 4. Cari jendela dua angka yang sisanya 4, lalu periksa isinya.',
      bahasa: 'python',
      kode: `t, p, q = "3141592653589793", "26", 11; h = int(t[:2]) % q; sasaran = int(p) % q; baris = []
for i in range(len(t) - 1):
    baris.append((t[i:i + 2], h))
    if i + 2 < len(t): h = ((h - int(t[i]) * 10) * 10 + int(t[i + 2])) % q
print("sasaran:", sasaran); print(" ".join(f"{a}:{b}" for a, b in baris)); print("hash cocok:", [f"{a} di {i}" + (" BENAR" if a == p else " palsu") for i, (a, b) in enumerate(baris) if b == sasaran])`,
      keluaran: `sasaran: 4
31:9 14:3 41:8 15:4 59:4 92:4 26:4 65:10 53:9 35:2 58:3 89:1 97:9 79:2 93:5
hash cocok: ['15 di 3 palsu', '59 di 4 palsu', '92 di 5 palsu', '26 di 6 BENAR']`,
      catatan: `**Tabrakannya tiga kali:** 15, 59, dan 92. Sisanya sama-sama 4, padahal bukan 26. Karena itu isinya harus selalu diperiksa setelah hash-nya cocok.

**Satu langkah dihitung tangan:** dari 31 (sisa 9) ke 14. Buang angka 3: 9 − 3 × 10 = −21. Geser: −210. Tambah 4: −206. Sisanya dengan 11 adalah **3**, dan memang 14 mod 11 = 3.

**Modulo 11 terlalu kecil.** Kira-kira 1 dari 11 jendela akan cocok secara kebetulan. Dengan bilangan prima sekitar satu miliar, hampir tidak pernah.`
    },
    {
      petunjuk: 'Hash jendela teksnya hanya dihitung sekali. Bandingkan dengan apa, supaya 100 pola terjawab sekaligus?',
      jawab: '**Simpan hash semua pola di dalam satu himpunan.** Untuk setiap jendela teks, tanyakan "apakah hash ini ada di himpunan?" Itu O(1), berapa pun banyak polanya.',
      bahasa: 'python',
      kode: `import random
def cari(t, pola, b=256, q=(1 << 61) - 1):
    hasil, m = {}, len(pola[0]); assert all(len(p) == m for p in pola)
    def H(s):
        h = 0
        for c in s: h = (h * b + ord(c)) % q
        return h
    P = {}; [P.setdefault(H(p), []).append(p) for p in pola]; h, atas = H(t[:m]), pow(b, m - 1, q)
    for i in range(len(t) - m + 1):
        for p in P.get(h, ()):
            if t[i:i + m] == p: hasil.setdefault(p, []).append(i)
        if i + m < len(t): h = ((h - ord(t[i]) * atas) * b + ord(t[i + m])) % q
    return hasil
r = random.Random(1); teks = "".join(r.choice("abcd") for _ in range(20_000)); pola = list({"".join(r.choice("abcd") for _ in range(8)) for _ in range(100)}); h = cari(teks, pola)
print(len(pola), "pola,", len(teks) - 7, "jendela, satu kali jalan:", sum(map(len, h.values())), "temuan"); print("sama dengan mencari satu per satu:", all(h.get(p, []) == [i for i in range(len(teks) - 7) if teks.startswith(p, i)] for p in pola))`,
      keluaran: `100 pola, 19993 jendela, satu kali jalan: 28 temuan
sama dengan mencari satu per satu: True`,
      catatan: `**Syaratnya: semua pola sama panjang.** Kalau tidak, kelompokkan menurut panjangnya, dan jalankan satu hash bergulir untuk setiap panjang.

**Dipakai untuk mencari jiplakan:** potong dokumen lama menjadi potongan 8 kata, simpan semua hash-nya, lalu jalankan dokumen baru satu kali.

**Untuk ribuan pola dengan panjang yang beragam,** Aho-Corasick lebih cocok: gabungan trie dan fungsi awalan KMP.`
    }
  ]
});

TOPICS.push({
  id: 'aa-aliran-jalur',
  judul: 'Bellman-Ford, Floyd-Warshall, Aliran Maksimum & Topologis',
  kategori: 'aa',
  tag: [
    'Bellman-Ford',
    'Floyd-Warshall',
    'aliran maksimum',
    'Ford-Fulkerson',
    'Edmonds-Karp',
    'potongan minimum',
    'urutan topologis',
    'bobot negatif'
  ],
  ringkas: 'Jalur terpendek saat ada bobot negatif, untuk semua pasangan, dan berapa banyak yang bisa mengalir lewat jaringan.',
  fungsi: `**Yang dilakukan setelah Dijkstra tidak lagi cukup.**

Terpakai di:

- **Kurs mata uang** — siklus negatif berarti peluang untung berputar
- **Protokol routing** — RIP adalah Bellman-Ford yang tersebar
- **Penugasan** — memasangkan orang dan pekerjaan adalah aliran maksimum
- **Prasyarat mata kuliah** — urutan topologis`,
  feynman: {
    inti: `**Bellman-Ford**: kabar harga termurah disebarkan dari mulut ke mulut. Setelah n − 1 putaran, semua orang tahu. Kalau di putaran berikutnya harganya **masih turun**, ada yang tidak beres: jalan berputar yang selalu menguntungkan.

**Floyd-Warshall**: untuk setiap kota, tanyakan "kalau boleh transit di sini, adakah yang jadi lebih dekat?" Setelah semua kota mendapat giliran, semua jarak sudah benar.

**Aliran maksimum**: pipa air. Air yang sampai ditentukan oleh **bagian tersempit**, bukan pipa terbesar.

**Topologis**: kaus kaki sebelum sepatu.`,
    istilah: [
      {
        awam: 'masih turun setelah n − 1 putaran',
        teknis: 'siklus negatif'
      },
      {
        awam: 'boleh transit di sini',
        teknis: 'simpul perantara'
      },
      {
        awam: 'bagian tersempit',
        teknis: 'potongan minimum (min cut)'
      },
      {
        awam: 'mengembalikan air yang sudah dikirim',
        teknis: 'sisi balik (residual)'
      },
      {
        awam: 'kaus kaki sebelum sepatu',
        teknis: 'urutan topologis'
      }
    ],
    uji: [
      'Kenapa Dijkstra bisa salah kalau ada bobot negatif?',
      'Kenapa sisi balik diperlukan dalam aliran maksimum?',
      'Kapan sebuah graf tidak punya urutan topologis?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa memilih algoritma dari bentuk soalnya, dan mengerjakan keempatnya pada graf kecil.',
    alat: [
      'Python 3',
      'Kertas'
    ],
    langkah: [
      {
        judul: 'Tanyakan tiga hal',
        isi: 'Satu sumber atau semua pasangan? Ada bobot negatif? Yang dicari jarak atau jumlah aliran?'
      },
      {
        judul: 'Kerjakan Bellman-Ford',
        isi: 'Empat simpul. Tulis tabel jarak tiap putaran.'
      },
      {
        judul: 'Kerjakan Floyd-Warshall',
        isi: 'Tiga simpul, tiga tabel.'
      },
      {
        judul: 'Cari satu jalur penambah',
        isi: 'Di jaringan pipa kecil, kirim sebanyak sisi tersempitnya.'
      },
      {
        judul: 'Perbarui sisanya',
        isi: 'Kurangi sisi maju, tambah sisi balik.'
      },
      {
        judul: 'Potong jaringannya',
        isi: 'Setelah tidak ada jalur lagi, lihat simpul mana yang masih terjangkau. Sisi yang menyeberang adalah potongan minimum.'
      }
    ],
    cek: [
      'Besar aliran sama dengan jumlah kapasitas potongannya',
      'Siklus negatif terdeteksi',
      'Semua prasyarat muncul lebih dulu'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `| Algoritma | Menjawab | Bobot negatif | Waktu |
|---|---|---|---|
| BFS | satu sumber, tanpa bobot | — | O(V + E) |
| Dijkstra | satu sumber | tidak boleh | O((V + E) log V) |
| Bellman-Ford | satu sumber | boleh, siklusnya terdeteksi | O(VE) |
| Floyd-Warshall | semua pasangan | boleh, tanpa siklus negatif | O(V³) |
| Topologis + DP | satu sumber di graf tanpa siklus | boleh | O(V + E) |

**Floyd-Warshall adalah pemrograman dinamis**

\`d[i][j] = min(d[i][j], d[i][k] + d[k][j])\`

Urutan perulangannya **harus** k di luar. Artinya "boleh transit di simpul 1 sampai k".

**Aliran maksimum**

- Cari jalur dari sumber ke muara yang masih punya sisa
- Kirim sebanyak sisi tersempitnya
- Catat **sisi balik**, supaya keputusan yang salah bisa dibatalkan
- Berhenti saat tidak ada jalur

Ford-Fulkerson memilih jalur bebas. **Edmonds-Karp** memakai BFS, dan waktunya O(VE²).

**Teorema aliran maksimum = potongan minimum.** Besar aliran terbanyak tepat sama dengan kapasitas terkecil yang harus dipotong untuk memisahkan sumber dan muara.

**Urutan topologis** (Kahn): ambil simpul tanpa prasyarat, hapus, ulangi. Kalau ada yang tersisa, berarti ada siklus.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `import math

INF = math.inf
def floyd(urut):
    d = [[0, INF, INF, 1], [1, 0, INF, INF], [INF, 1, 0, INF], [INF, INF, 1, 0]]
    n = range(4)
    for a in n:
        for b in n:
            for c in n:
                i, j, k = (b, c, a) if urut == "k di luar" else (a, b, c)
                d[i][j] = min(d[i][j], d[i][k] + d[k][j])
    return d

for u in ("k di luar", "k di dalam"):
    print(u, "-> jarak 0 ke 1:", floyd(u)[0][1])`,
      penjelasan: `Rumusnya sama, hanya urutan perulangannya berbeda, dan yang kedua memberi jawaban yang salah.

Kalau k di dalam, pasangan (0, 1) diperiksa **sekali saja**, ketika jalur menuju simpul perantaranya belum ditemukan. Ia tidak pernah diperiksa lagi.

Kesalahan ini berbahaya karena pada banyak graf kecil kedua urutan kebetulan memberi hasil yang sama.`
    }
  ],
  kode: {
    python: String.raw`import heapq
import math
from collections import deque

# ---------- 1. Bobot negatif ----------
S = [("A", "B", 4), ("A", "C", 5), ("C", "B", -3), ("B", "D", 2)]
def dijkstra(sisi, s):
    d, beres, q = {s: 0}, set(), [(0, s)]
    while q:
        j, u = heapq.heappop(q)
        if u in beres: continue
        beres.add(u)
        for a, b, w in sisi:
            if a == u and b not in beres and j + w < d.get(b, math.inf):
                d[b] = j + w; heapq.heappush(q, (d[b], b))
    return d
def bellman(sisi, s):
    simpul = {x for a, b, _ in sisi for x in (a, b)}
    d = {x: math.inf for x in simpul}; d[s] = 0
    for _ in range(len(simpul) - 1):
        for a, b, w in sisi: d[b] = min(d[b], d[a] + w)
    siklus = any(d[a] + w < d[b] for a, b, w in sisi)
    return dict(sorted(d.items())), siklus
print("== Bobot negatif ==")
print("Dijkstra    :", dict(sorted(dijkstra(S, "A").items())))
print("Bellman-Ford:", *bellman(S, "A"))
print("tambah B->C bobot 1, siklus negatif?", bellman(S + [("B", "C", 1)], "A")[1])

# ---------- 2. Untung berputar di penukaran uang ----------
KURS = {("X", "Y"): 0.90, ("Y", "Z"): 1.30, ("Z", "X"): 0.88, ("Y", "X"): 1.08, ("Z", "Y"): 0.75, ("X", "Z"): 1.10}
print("\nada putaran yang untung?", bellman([(a, b, -math.log(k)) for (a, b), k in KURS.items()], "X")[1],
      "| X->Y->Z->X = %.4f" % (0.90 * 1.30 * 0.88))

# ---------- 3. Aliran maksimum (Edmonds-Karp) ----------
def aliran(kap, s, t):
    sisa = {}
    for (a, b), c in kap.items():
        sisa[a, b] = sisa.get((a, b), 0) + c; sisa.setdefault((b, a), 0)
    simpul = {x for e in kap for x in e}; total = 0; jejak = []
    while True:
        dari, q = {s: None}, deque([s])
        while q:
            u = q.popleft()
            for v in sorted(simpul):
                if v not in dari and sisa.get((u, v), 0) > 0: dari[v] = u; q.append(v)
        if t not in dari:
            return total, jejak, [e for e in kap if e[0] in dari and e[1] not in dari]
        j = [t]
        while dari[j[-1]] is not None: j.append(dari[j[-1]])
        j = j[::-1]; f = min(sisa[e] for e in zip(j, j[1:]))
        for a, b in zip(j, j[1:]): sisa[a, b] -= f; sisa[b, a] += f
        total += f; jejak.append("-".join(j) + ":" + str(f))
PIPA = {("S", "A"): 10, ("S", "B"): 8, ("A", "B"): 5, ("A", "C"): 4, ("B", "C"): 9, ("B", "D"): 3, ("C", "T"): 7, ("D", "T"): 6}
total, jejak, potong = aliran(PIPA, "S", "T")
print("\n== Aliran ==\n" + "  ".join(jejak))
print("terbanyak", total, "| potongan minimum", potong, "=", sum(PIPA[e] for e in potong))

# memasangkan asisten dan kelas = aliran dengan kapasitas 1
BISA = {"asisten1": ["alpro", "basdat"], "asisten2": ["alpro"], "asisten3": ["basdat", "jarkom"]}
k = {("S", a): 1 for a in BISA} | {(a, m): 1 for a, l in BISA.items() for m in l} | {(m, "T"): 1 for m in ("alpro", "basdat", "jarkom")}
print("asisten yang mendapat kelas:", aliran(k, "S", "T")[0], "dari 3")

# ---------- 4. Urutan topologis ----------
SYARAT = {"Struktur Data": ["Alpro"], "Basis Data": ["Alpro"], "Kecerdasan Buatan": ["Struktur Data", "Statistika"], "Machine Learning": ["Kecerdasan Buatan"], "Alpro": [], "Statistika": []}
def topologis(sy):
    sisa, urut = {k: set(v) for k, v in sy.items()}, []
    while siap := sorted(k for k, v in sisa.items() if not v):
        urut += siap
        for k in siap: del sisa[k]
        for v in sisa.values(): v -= set(siap)
    return urut, sorted(sisa)
print("\n== Prasyarat ==\n" + " -> ".join(topologis(SYARAT)[0]))
print("kalau Alpro mensyaratkan ML, yang terjebak:", len(topologis({**SYARAT, "Alpro": ["Machine Learning"]})[1]), "mata kuliah")`
  },
  output: `== Bobot negatif ==
Dijkstra    : {'A': 0, 'B': 4, 'C': 5, 'D': 6}
Bellman-Ford: {'A': 0, 'B': 2, 'C': 5, 'D': 4} False
tambah B->C bobot 1, siklus negatif? True

ada putaran yang untung? True | X->Y->Z->X = 1.0296

== Aliran ==
S-A-C-T:4  S-B-C-T:3  S-B-D-T:3
terbanyak 10 | potongan minimum [('B', 'D'), ('C', 'T')] = 10
asisten yang mendapat kelas: 3 dari 3

== Prasyarat ==
Alpro -> Statistika -> Basis Data -> Struktur Data -> Kecerdasan Buatan -> Machine Learning
kalau Alpro mensyaratkan ML, yang terjebak: 5 mata kuliah`,
  proyek: [
    {
      nama: 'Biaya yang selalu positif (game ular, PBO)',
      isi: `Di halaman Dijkstra, ular mencari jalan aman dengan biaya 1 untuk petak biasa dan 5 untuk petak berbahaya. Semuanya positif, dan aku tidak pernah bertanya **kenapa** harus positif. Contoh pertama di sini menjawabnya: begitu sebuah simpul dinyatakan selesai, Dijkstra tidak pernah menengoknya lagi, padahal ada jalan memutar yang kemudian menjadi lebih murah.

Prasyarat mata kuliah juga ternyata graf. Peta kurikulum di situs ini pun bisa diurutkan dengan cara yang sama.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menambahkan angka yang sama ke semua sisi supaya tidak negatif, lalu memakai Dijkstra.',
      kenapa: 'Jalur dengan sisi lebih banyak mendapat tambahan lebih besar, sehingga jawabannya berubah.',
      benar: 'Pakai Bellman-Ford, atau pembobotan ulang Johnson.'
    },
    {
      salah: 'Menulis Floyd-Warshall dengan k di perulangan terdalam.',
      kenapa: 'Hasilnya salah pada sebagian graf, dan benar pada sebagian lain.',
      benar: 'Letakkan k paling luar.'
    },
    {
      salah: 'Mencari aliran maksimum tanpa sisi balik.',
      kenapa: 'Jalur pertama yang buruk tidak bisa dibatalkan.',
      benar: 'Setiap kali mengirim f, tambahkan f ke arah sebaliknya.'
    }
  ],
  analogi: `Orang mudik.

**Bellman-Ford**: kabar jalan tercepat menyebar lewat grup, setiap putaran satu kota lebih jauh. **Floyd-Warshall**: petugas mencoba setiap kota sebagai tempat transit. **Aliran maksimum**: berapa mobil per jam yang bisa sampai ditentukan jembatan tersempit. Melebarkan jalan tol tidak menolong kalau jembatannya tetap satu lajur. **Topologis**: isi bensin sebelum berangkat, pesan tiket sebelum naik kapal.`,
  latihan: [
    'Cari graf tiga simpul dengan satu bobot negatif yang membuat Dijkstra salah.',
    'Di jaringan pipa di atas, pipa mana yang sebaiknya dilebarkan supaya alirannya naik?',
    'Kenapa logaritma dipakai untuk mengubah perkalian kurs menjadi penjumlahan bobot?',
    'Ubah penugasan asisten supaya satu asisten boleh memegang dua kelas.'
  ],
  kunci: [
    {
      petunjuk: 'Buat jalan yang tampak murah di awal, lalu jalan lain yang mahal di awal tetapi punya potongan besar di ujungnya.',
      jawab: '**S → A = 2, S → B = 3, B → A = −2.** Jalan terbaik ke A adalah lewat B: 3 − 2 = **1**.',
      bahasa: 'python',
      kode: `import heapq, math
S = [("S", "A", 2), ("S", "B", 3), ("B", "A", -2)]
def dijkstra(s):
    d, beres, q = {s: 0}, [], [(0, s)]
    while q:
        j, u = heapq.heappop(q)
        if u in beres: continue
        beres.append(u)
        for a, b, w in S:
            if a == u and b not in beres and j + w < d.get(b, math.inf): d[b] = j + w; heapq.heappush(q, (d[b], b))
    return d, beres
def bellman(s):
    d = {x: math.inf for e in S for x in e[:2]}; d[s] = 0
    for _ in range(len(d) - 1):
        for a, b, w in S: d[b] = min(d[b], d[a] + w)
    return d
d, urut = dijkstra("S"); print("Dijkstra    :", d, "| dikunci berurutan", urut); print("Bellman-Ford:", bellman("S"))`,
      keluaran: `Dijkstra    : {'S': 0, 'A': 2, 'B': 3} | dikunci berurutan ['S', 'A', 'B']
Bellman-Ford: {'S': 0, 'A': 1, 'B': 3}`,
      catatan: `**Di mana salahnya:** A dikunci lebih dulu dengan jarak 2, karena 2 < 3. Dijkstra yakin tidak ada jalan yang lebih murah, sebab jalan lain sudah lebih mahal dari 2 sejak awal. Keyakinan itu hanya benar kalau tidak ada bobot yang mengurangi.

**Menambah angka tetap ke semua sisi tidak menolong.** Jalan dengan dua sisi mendapat tambahan dua kali, jadi pemenangnya bisa berubah.`
    },
    {
      petunjuk: 'Yang membatasi aliran hanya pipa di potongan minimum. Melebarkan pipa lain tidak ada gunanya.',
      bahasa: 'python',
      kode: `from collections import deque
PIPA = {("S", "A"): 10, ("S", "B"): 8, ("A", "B"): 5, ("A", "C"): 4, ("B", "C"): 9, ("B", "D"): 3, ("C", "T"): 7, ("D", "T"): 6}
def aliran(kap):
    sisa = dict(kap); [sisa.setdefault((b, a), 0) for a, b in kap]; V = {x for e in kap for x in e}; total = 0
    while True:
        dari, q = {"S": None}, deque("S")
        while q:
            u = q.popleft()
            for v in sorted(V):
                if v not in dari and sisa.get((u, v), 0) > 0: dari[v] = u; q.append(v)
        if "T" not in dari: return total
        j = ["T"]
        while dari[j[-1]]: j.append(dari[j[-1]])
        j = j[::-1]; f = min(sisa[e] for e in zip(j, j[1:])); total += f
        for a, b in zip(j, j[1:]): sisa[a, b] -= f; sisa[b, a] += f
print("sekarang:", aliran(PIPA))
for e in PIPA: print("-".join(e), "dilebarkan +1, +3, +10 ->", [aliran({**PIPA, e: PIPA[e] + t}) for t in (1, 3, 10)])`,
      keluaran: `sekarang: 10
S-A dilebarkan +1, +3, +10 -> [10, 10, 10]
S-B dilebarkan +1, +3, +10 -> [10, 10, 10]
A-B dilebarkan +1, +3, +10 -> [10, 10, 10]
A-C dilebarkan +1, +3, +10 -> [10, 10, 10]
B-C dilebarkan +1, +3, +10 -> [10, 10, 10]
B-D dilebarkan +1, +3, +10 -> [11, 13, 13]
C-T dilebarkan +1, +3, +10 -> [11, 13, 16]
D-T dilebarkan +1, +3, +10 -> [10, 10, 10]`,
      catatan: `**Hanya B–D dan C–T yang berpengaruh,** persis anggota potongan minimum.

- **C–T** paling berharga: aliran naik sampai 6 lebih banyak
- **B–D** berhenti menolong setelah +3, karena D–T di belakangnya hanya memuat 6

**Setiap pelebaran memindahkan sumbatannya.** Karena itu, hitung ulang potongan minimumnya setelah satu perubahan, jangan melebarkan beberapa pipa sekaligus dari satu hitungan.`
    },
    {
      petunjuk: 'log(a × b) = log a + log b. Lalu: hasil kali lebih dari 1 berarti jumlah lognya bagaimana?',
      jawab: `**Algoritma jalur terpendek hanya bisa menjumlahkan,** sedangkan menukar uang berturut-turut berarti **mengalikan** kurs. Logaritma mengubah yang satu menjadi yang lain.

1. Untung kalau k₁ × k₂ × k₃ > 1
2. Ambil logaritma: log k₁ + log k₂ + log k₃ > 0
3. Balik tandanya: (−log k₁) + (−log k₂) + (−log k₃) < 0

Itu persis **siklus berbobot negatif**, dan Bellman-Ford bisa menemukannya.`,
      bahasa: 'python',
      kode: `import math
for nama, K in (("X->Y->Z->X", (.90, 1.30, .88)), ("X->Z->Y->X", (1.10, .75, 1.08))): kali = math.prod(K); jumlah = sum(-math.log(k) for k in K); print(f"{nama}: hasil kali {kali:.4f}, jumlah bobot {jumlah:+.4f} ->", "untung" if jumlah < 0 else "rugi")`,
      keluaran: `X->Y->Z->X: hasil kali 1.0296, jumlah bobot -0.0292 -> untung
X->Z->Y->X: hasil kali 0.8910, jumlah bobot +0.1154 -> rugi`,
      catatan: `**Kenapa urutannya tetap benar:** logaritma selalu naik. Yang lebih besar tetap lebih besar setelah dilogaritmakan.

**Trik yang sama dipakai di mana-mana:** mencari jalur dengan **peluang** terbesar, atau mengalikan ratusan peluang kecil tanpa angkanya menjadi nol.`
    },
    {
      petunjuk: 'Kapasitas mana yang mewakili "satu asisten, satu kelas"?',
      jawab: '**Ubah kapasitas dari sumber ke asisten menjadi 2.** Sisi asisten → kelas dan kelas → muara tetap 1.',
      bahasa: 'python',
      kode: `from collections import deque
BISA = {"asisten1": ["alpro", "basdat"], "asisten2": ["alpro"], "asisten3": ["basdat", "jarkom", "web"]}
def bagi(batas):
    kap = {("S", a): batas for a in BISA} | {(a, m): 1 for a, l in BISA.items() for m in l} | {(m, "T"): 1 for l in BISA.values() for m in l}; sisa = dict(kap); [sisa.setdefault((b, a), 0) for a, b in kap]
    while True:
        dari, q = {"S": None}, deque(["S"])
        while q:
            u = q.popleft()
            for (a, b), c in sisa.items():
                if a == u and c > 0 and b not in dari: dari[b] = u; q.append(b)
        if "T" not in dari: return {a: [m for m in l if sisa[a, m] == 0] for a, l in BISA.items()}
        v = "T"
        while dari[v]: sisa[dari[v], v] -= 1; sisa[v, dari[v]] += 1; v = dari[v]
for b in (1, 2): h = bagi(b); print(f"paling banyak {b} kelas:", h, "->", sum(map(len, h.values())), "dari 4 kelas terisi")`,
      keluaran: `paling banyak 1 kelas: {'asisten1': ['basdat'], 'asisten2': ['alpro'], 'asisten3': ['jarkom']} -> 3 dari 4 kelas terisi
paling banyak 2 kelas: {'asisten1': ['alpro', 'basdat'], 'asisten2': [], 'asisten3': ['jarkom', 'web']} -> 4 dari 4 kelas terisi`,
      catatan: `**Satu angka yang diubah, seluruh programnya tetap.** Itulah keuntungan memodelkan masalah sebagai aliran.

**Aturan lain juga cukup menjadi angka:** asisten senior boleh 3, kelas besar butuh 2 asisten (kapasitas kelas → muara menjadi 2).

**Perhatikan asisten2 menjadi kosong** saat batasnya 2. Aliran hanya memperbanyak kelas yang terisi, tidak memikirkan pembagian yang adil.

**Yang tidak bisa dengan cara ini:** "asisten 1 tidak mau bersama asisten 2", atau "bagilah seadil mungkin". Untuk itu perlu aliran berbiaya, atau pemodelan yang lain.`
    }
  ]
});

TOPICS.push({
  id: 'aa-acak-geometri',
  judul: 'Algoritma Acak, Urut Tanpa Banding & Geometri',
  kategori: 'aa',
  tag: [
    'quickselect',
    'algoritma acak',
    'Las Vegas',
    'Monte Carlo',
    'counting sort',
    'radix sort',
    'convex hull',
    'FFT',
    'reservoir sampling'
  ],
  ringkas: 'Memakai keberuntungan dengan sengaja, menembus batas n log n, dan mencari pagar terpendek yang mengelilingi titik.',
  fungsi: `**Tiga cara mendapat hasil lebih cepat dengan melonggarkan satu anggapan.**

- Melepaskan "selalu sama jalannya" → **algoritma acak**
- Melepaskan "hanya boleh membandingkan" → **urut linear**
- Memanfaatkan bentuk masalahnya → **geometri** dan **FFT**

Terpakai di:

- **Median dan persentil** — quickselect tanpa mengurutkan semuanya
- **Kunci RSA** — uji prima Miller-Rabin
- **Permainan dan peta** — convex hull untuk tabrakan dan wilayah
- **Audio dan gambar** — FFT`,
  feynman: {
    inti: `**Acak**: mencari orang yang tinggi badannya di tengah. Tunjuk sembarang orang, suruh yang lebih pendek ke kiri dan yang lebih tinggi ke kanan. Sekarang cukup urus **satu sisi**. Tunjuk lagi.

Kenapa sembarang? Karena musuhmu tidak bisa menyiapkan barisan yang buruk untuk pilihan yang belum kamu buat.

**Urut tanpa banding**: menyortir surat. Kamu tidak membandingkan dua surat, tetapi langsung memasukkannya ke kotak RT 1, RT 2, RT 3.

**Convex hull**: paku-paku di papan, dilingkari karet gelang. Paku yang menyentuh karet itulah jawabannya.`,
    istilah: [
      {
        awam: 'tunjuk sembarang orang',
        teknis: 'pivot acak'
      },
      {
        awam: 'selalu benar, waktunya bisa beda',
        teknis: 'Las Vegas'
      },
      {
        awam: 'waktunya pasti, jawabannya bisa salah',
        teknis: 'Monte Carlo'
      },
      {
        awam: 'kotak surat per RT',
        teknis: 'counting sort'
      },
      {
        awam: 'karet gelang',
        teknis: 'convex hull'
      }
    ],
    uji: [
      'Kenapa counting sort tidak melanggar batas bawah n log n?',
      'Kenapa quickselect rata-rata O(n), padahal quicksort O(n log n)?',
      'Bagaimana menurunkan peluang salah algoritma Monte Carlo?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa memakai quickselect dan radix sort dengan tangan, serta menggambar convex hull.',
    alat: [
      'Python 3',
      'Kertas berpetak'
    ],
    langkah: [
      {
        judul: 'Cari median tanpa mengurutkan',
        isi: 'Sembilan angka. Pilih pivot, pecah, dan buang satu sisi.'
      },
      {
        judul: 'Beri masukan yang jahat',
        isi: 'Data terurut dengan pivot elemen pertama. Hitung langkahnya, lalu bandingkan dengan pivot acak.'
      },
      {
        judul: 'Lakukan radix sort',
        isi: '170, 45, 75, 90, 802, 24, 2, 66. Dari digit satuan.'
      },
      {
        judul: 'Periksa kestabilannya',
        isi: 'Kenapa urutan yang sama harus dijaga di setiap digit?'
      },
      {
        judul: 'Cari belokannya',
        isi: 'Tiga titik: hitung hasil kali silangnya. Positif berarti belok kiri.'
      },
      {
        judul: 'Bangun pagarnya',
        isi: 'Urutkan titik, lalu buang titik yang membuat belokan salah.'
      }
    ],
    cek: [
      'Median hasil quickselect sama dengan hasil mengurutkan',
      'Radix sort benar setelah digit terakhir',
      'Semua titik ada di dalam atau di atas pagarnya'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Dua jenis algoritma acak**

| | Las Vegas | Monte Carlo |
|---|---|---|
| Jawaban | selalu benar | bisa salah, peluangnya kecil |
| Waktu | berubah-ubah | tetap |
| Contoh | quickselect, quicksort acak | Miller-Rabin, Bloom filter |

Ulangi Monte Carlo k kali. Kalau peluang salah sekali jalan ¼, setelah 20 kali menjadi ¼²⁰.

**Quickselect**: n + n/2 + n/4 + ... = 2n kalau pembagiannya bagus. Rata-ratanya tetap O(n) dengan pivot acak, terburuknya O(n²).

**Urut tanpa membandingkan**

| | Waktu | Syarat |
|---|---|---|
| Counting sort | O(n + k) | bilangan bulat, rentang k kecil |
| Radix sort | O(d·(n + b)) | d digit, dasar b |
| Bucket sort | O(n) rata-rata | datanya tersebar merata |

Batas bawah n log n hanya berlaku untuk pengurutan yang **membandingkan**. Memakai nilai sebagai alamat bukan membandingkan.

**Convex hull** (rantai monoton Andrew): urutkan titik menurut x, O(n log n). Belokan dihitung dengan hasil kali silang:

\`(bx − ax)(cy − ay) − (by − ay)(cx − ax)\`

**FFT**: mengubah perkalian dua polinom dari O(n²) menjadi O(n log n), dengan membagi suku genap dan ganjil. Ini pembagi-dan-taklukkan yang paling banyak dipakai di dunia.

**Reservoir sampling**: mengambil k contoh acak yang adil dari aliran yang panjangnya tidak diketahui.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def belok(a, b, c):
    s = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    return "kiri" if s > 0 else "kanan" if s < 0 else "lurus"

print(belok((0, 0), (2, 0), (3, 1)), belok((0, 0), (2, 0), (3, -1)), belok((0, 0), (2, 2), (5, 5)))`,
      penjelasan: `Satu rumus tanpa sudut, tanpa sinus, dan tanpa pembagian. Kalau koordinatnya bilangan bulat, hasilnya **tepat**.

Bandingkan dengan menghitung sudut memakai \`atan2\`: pembulatan bisa membuat titik yang lurus terlihat belok sedikit.

Fungsi kecil ini dipakai di hampir semua geometri komputasi: convex hull, garis berpotongan, dan titik di dalam poligon.`
    }
  ],
  kode: {
    python: String.raw`import cmath
import random

# ---------- 1. Quickselect ----------
def quickselect(a, k, acak):
    n = 0
    while True:
        p = random.choice(a) if acak else a[0]
        kiri = [x for x in a if x < p]; sama = [x for x in a if x == p]; kanan = [x for x in a if x > p]
        n += len(a)
        if k < len(kiri): a = kiri
        elif k < len(kiri) + len(sama): return p, n
        else: k -= len(kiri) + len(sama); a = kanan
random.seed(2)
urut = list(range(2001))
print("== Median 2001 angka yang sudah terurut ==")
print("pivot pertama: median %d, %d elemen disentuh" % quickselect(urut, 1000, False))
r = [quickselect(urut, 1000, True) for _ in range(200)]
print("pivot acak   : median %d, rata-rata %.0f elemen (%.1f n)" % (r[0][0], sum(x[1] for x in r) / 200, sum(x[1] for x in r) / 200 / 2001))

# ---------- 2. Radix sort ----------
a = [170, 45, 75, 90, 802, 24, 2, 66]
print("\n== Radix sort ==")
for d in (1, 10, 100):
    kotak = [[] for _ in range(10)]
    for x in a: kotak[x // d % 10].append(x)
    a = [x for k in kotak for x in k]
    print("digit %3d:" % d, a)

# ---------- 3. Convex hull ----------
def silang(a, b, c): return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
def pagar(t):
    t = sorted(set(t))
    def setengah(t):
        h = []
        for p in t:
            while len(h) > 1 and silang(h[-2], h[-1], p) <= 0: h.pop()
            h.append(p)
        return h[:-1]
    return setengah(t) + setengah(t[::-1])
random.seed(5)
T = [(random.randrange(30), random.randrange(12)) for _ in range(25)]
H = pagar(T)
print("\n== Pagar ==\n%d titik, %d di pagar" % (len(set(T)), len(H)))
for y in range(11, -1, -1):
    print("".join("O" if (x, y) in H else "." if (x, y) in T else " " for x in range(30)).rstrip())
print("semua titik di dalam:", all(silang(a, b, p) >= 0 for a, b in zip(H, H[1:] + H[:1]) for p in T))

# ---------- 4. FFT mengalikan polinom ----------
def fft(a, tanda=1):
    n = len(a)
    if n == 1: return a
    g, j = fft(a[::2], tanda), fft(a[1::2], tanda)
    w = [cmath.exp(tanda * 2j * cmath.pi * k / n) * j[k] for k in range(n // 2)]
    return [x + y for x, y in zip(g, w)] + [x - y for x, y in zip(g, w)]
def kali(a, b):
    n = 1
    while n < len(a) + len(b): n *= 2
    A, B = fft(a + [0] * (n - len(a))), fft(b + [0] * (n - len(b)))
    return [round((x / n).real) for x in fft([p * q for p, q in zip(A, B)], -1)][:len(a) + len(b) - 1]
print("\n== FFT ==\n(1+2x+3x^2)(4+5x) =", kali([1, 2, 3], [4, 5]))

# ---------- 5. Contoh acak dari aliran ----------
hitung = [0] * 10
for _ in range(20000):
    simpan = []
    for i in range(10):
        if len(simpan) < 3: simpan.append(i)
        elif (j := random.randrange(i + 1)) < 3: simpan[j] = i
    for x in simpan: hitung[x] += 1
print("\npeluang tiap elemen terpilih (harus 0,30):", [round(h / 20000, 2) for h in hitung])`
  },
  output: `== Median 2001 angka yang sudah terurut ==
pivot pertama: median 1000, 1502501 elemen disentuh
pivot acak   : median 1000, rata-rata 6775 elemen (3.4 n)

== Radix sort ==
digit   1: [170, 90, 802, 2, 24, 45, 75, 66]
digit  10: [802, 2, 24, 45, 66, 170, 75, 90]
digit 100: [2, 24, 45, 66, 75, 90, 170, 802]

== Pagar ==
25 titik, 7 di pagar
                         OO

   O.
            .       .
O                  .
     .
   .     .             .
             .     .
      .        .       ..
    ..                      O
     .
O      .            O
semua titik di dalam: True

== FFT ==
(1+2x+3x^2)(4+5x) = [4, 13, 22, 15]

peluang tiap elemen terpilih (harus 0,30): [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3]`,
  proyek: [
    {
      nama: 'Median waktu respons (uji beban, proyek UKPL)',
      isi: `Laporan uji beban kelompokku memuat p95 dari puluhan ribu permintaan. Cara yang terpikir olehku untuk menghitungnya: urutkan semua, lalu ambil yang di posisi 95%.

Setelah halaman ini aku tahu bahwa persentil sebenarnya tidak butuh urutan lengkap, cukup satu elemen di posisi yang tepat. Quickselect menemukannya dengan menyentuh beberapa kali n saja, sedangkan masukan terurut dengan pivot pertama menyentuhnya ratusan kali lipat.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memakai elemen pertama sebagai pivot.',
      kenapa: 'Data yang sudah terurut sangat umum, dan justru itu kasus terburuknya.',
      benar: 'Pilih pivot acak, atau median dari tiga.'
    },
    {
      salah: 'Memakai counting sort untuk nomor telepon.',
      kenapa: 'Rentangnya miliaran, sehingga tabelnya tidak muat.',
      benar: 'Pakai radix sort, atau pengurutan biasa.'
    },
    {
      salah: 'Memakai pengurutan yang tidak stabil di dalam radix sort.',
      kenapa: 'Urutan dari digit sebelumnya rusak.',
      benar: 'Jaga urutan masuk di setiap kotak.'
    }
  ],
  analogi: '**Quickselect**: mencari halaman tengah buku tanpa nomor. Buka sembarang, buang separuh yang jelas bukan. **Radix sort**: mesin sortir uang koin, setiap koin jatuh ke lubangnya sendiri tanpa dibandingkan. **Convex hull**: menggiring bebek, dan yang perlu dijaga hanya bebek paling luar.',
  latihan: [
    'Cari elemen terkecil keempat dari [7, 2, 9, 4, 1, 8, 5] dengan quickselect.',
    'Ubah radix sort supaya mengurutkan kata tiga huruf.',
    'Cari convex hull dari (0,0), (4,0), (4,3), (2,1), (0,3), (2,4) dengan tangan.',
    'Uji prima salah dengan peluang paling besar ¼. Berapa ulangan supaya peluang salahnya di bawah satu per sejuta?'
  ],
  kunci: [
    {
      petunjuk: 'Bagi menjadi yang lebih kecil dan lebih besar dari pivot. Hitung dulu berapa yang lebih kecil, baru pilih sisi mana.',
      jawab: `Dengan pivot unsur pertama, mencari yang ke-4:

1. Pivot 7: lebih kecil [2, 4, 1, 5] ada 4, jadi yang dicari **ada di sini**
2. Pivot 2: lebih kecil [1], ada 1. Yang dicari bukan di situ dan bukan 2. Buang dua unsur, cari yang ke-**2** dari [4, 5]
3. Pivot 4: tidak ada yang lebih kecil, dan 4 adalah yang ke-1. Cari yang ke-1 dari [5]: **5**`,
      bahasa: 'python',
      kode: `def quickselect(a, k):
    while True:
        p = a[0]; kiri = [x for x in a if x < p]; kanan = [x for x in a if x > p]; print(f"cari ke-{k} dari {a}, pivot {p}: kiri {kiri}, kanan {kanan}")
        if k <= len(kiri): a = kiri
        elif k == len(kiri) + 1: return p
        else: k -= len(kiri) + 1; a = kanan
A = [7, 2, 9, 4, 1, 8, 5]; print("hasil:", quickselect(A, 4), "| diperiksa dengan mengurutkan:", sorted(A)[3])`,
      keluaran: `cari ke-4 dari [7, 2, 9, 4, 1, 8, 5], pivot 7: kiri [2, 4, 1, 5], kanan [9, 8]
cari ke-4 dari [2, 4, 1, 5], pivot 2: kiri [1], kanan [4, 5]
cari ke-2 dari [4, 5], pivot 4: kiri [], kanan [5]
cari ke-1 dari [5], pivot 5: kiri [], kanan []
hasil: 5 | diperiksa dengan mengurutkan: 5`,
      catatan: `**Yang membuatnya lebih cepat dari mengurutkan:** setiap langkah hanya **satu** sisi yang diteruskan. Quicksort meneruskan keduanya.

**Kesalahan yang paling sering** adalah lupa mengurangi k saat pindah ke kanan.`
    },
    {
      petunjuk: 'Urutkan dari huruf **terakhir** ke huruf pertama, dengan 26 kotak.',
      bahasa: 'python',
      kode: `def radix(kata):
    for pos in (2, 1, 0):
        kotak = [[] for _ in range(26)]
        for k in kata: kotak[ord(k[pos]) - 97].append(k)
        kata = [k for b in kotak for k in b]; print(f"huruf ke-{pos + 1}: {' '.join(kata)}")
    return kata
K = ["sap", "api", "ban", "air", "bau", "adu", "ban", "apa"]; print("benar:", radix(K) == sorted(K))`,
      keluaran: `huruf ke-3: apa api ban ban sap air bau adu
huruf ke-2: ban ban sap bau adu air apa api
huruf ke-1: adu air apa api ban ban bau sap
benar: True`,
      catatan: `**Kenapa dari belakang:** setiap putaran harus **stabil**, yaitu tidak mengacak urutan yang sudah benar. Saat mengurutkan huruf pertama, kata yang huruf pertamanya sama tetap berada dalam urutan huruf kedua dan ketiganya.

**Kalau dari depan,** hasilnya rusak: putaran terakhir mengurutkan menurut huruf ketiga dan merusak yang sebelumnya.

**Untuk kata yang panjangnya berbeda,** anggap huruf yang tidak ada sebagai "lebih kecil dari a". Sediakan kotak ke-27 di paling depan.`
    },
    {
      petunjuk: 'Mulai dari titik paling kiri. Susuri ke kanan lewat bawah, lalu kembali lewat atas. Setiap belokan harus ke kiri.',
      jawab: `Urutkan menurut x: (0,0), (0,3), (2,1), (2,4), (4,0), (4,3).

**Lewat bawah:** (0,0) → (4,0). Titik (2,1) ada di atas garis itu, jadi dibuang.

**Lewat atas, dari kanan:** (4,3) → (2,4) → (0,3). Titik (2,4) menonjol keluar, jadi dipakai.

**Pagarnya:** (0,0), (4,0), (4,3), (2,4), (0,3). Di dalam: **(2,1)**.`,
      bahasa: 'python',
      kode: `def silang(a, b, c): return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
def setengah(t):
    h = []
    for p in t:
        while len(h) > 1 and silang(h[-2], h[-1], p) <= 0: print(f"  {h[-1]} dibuang: {h[-2]} -> {h[-1]} -> {p} tidak belok kiri ({silang(h[-2], h[-1], p)})"); h.pop()
        h.append(p)
    return h[:-1]
T = sorted([(0, 0), (4, 0), (4, 3), (2, 1), (0, 3), (2, 4)]); H = setengah(T) + setengah(T[::-1]); print("pagar:", H)
print("luas:", abs(sum(a[0] * b[1] - a[1] * b[0] for a, b in zip(H, H[1:] + H[:1]))) / 2)`,
      keluaran: `  (0, 3) dibuang: (0, 0) -> (0, 3) -> (2, 1) tidak belok kiri (-6)
  (2, 4) dibuang: (2, 1) -> (2, 4) -> (4, 0) tidak belok kiri (-6)
  (2, 1) dibuang: (0, 0) -> (2, 1) -> (4, 0) tidak belok kiri (-4)
  (4, 0) dibuang: (4, 3) -> (4, 0) -> (2, 4) tidak belok kiri (-6)
  (2, 1) dibuang: (2, 4) -> (2, 1) -> (0, 3) tidak belok kiri (-6)
pagar: [(0, 0), (4, 0), (4, 3), (2, 4), (0, 3)]
luas: 14.0`,
      catatan: `**Satu perkalian silang dihitung tangan:** (0,0) → (2,1) → (4,0). Nilainya (2)(0) − (1)(4) = −4. Negatif berarti belok **kanan**, jadi titik tengahnya bukan pagar.

**Nilai nol berarti segaris.** Program ini membuangnya juga, supaya pagarnya hanya berisi sudut.`
    },
    {
      petunjuk: '(¼)^k harus kurang dari 0,000001. Ambil logaritmanya.',
      jawab: 'k > 6 / log₁₀4 = 6 / 0,602 = 9,97, jadi **10 ulangan**. (¼)¹⁰ = 0,00000095.',
      bahasa: 'python',
      kode: `import random
def uji(n, ulang, r):
    d, s = n - 1, 0
    while d % 2 == 0: d //= 2; s += 1
    for _ in range(ulang):
        x = pow(r.randrange(2, n - 1), d, n)
        if x not in (1, n - 1) and not any((x := x * x % n) == n - 1 for _ in range(s - 1)): return False
    return True
print("(1/4)^9 =", .25 ** 9, "| (1/4)^10 =", .25 ** 10); r = random.Random(1)
for n in (561, 2047, 49141, 1_000_003): print(f"{n:>7} {'prima  ' if all(n % k for k in range(2, int(n ** .5) + 1)) else 'majemuk'}: lolos satu ulangan {sum(uji(n, 1, r) for _ in range(4000)) / 4000:.1%}, lolos sepuluh ulangan {sum(uji(n, 10, r) for _ in range(500)) / 500:.1%}")`,
      keluaran: `(1/4)^9 = 3.814697265625e-06 | (1/4)^10 = 9.5367431640625e-07
    561 majemuk: lolos satu ulangan 1.7%, lolos sepuluh ulangan 0.0%
   2047 majemuk: lolos satu ulangan 11.5%, lolos sepuluh ulangan 0.0%
  49141 majemuk: lolos satu ulangan 17.8%, lolos sepuluh ulangan 0.0%
1000003 prima  : lolos satu ulangan 100.0%, lolos sepuluh ulangan 100.0%`,
      catatan: `**Bilangan prima selalu lolos.** Yang mungkin salah hanya satu arah: bilangan majemuk yang disangka prima.

**¼ adalah batas terburuk.** Untuk hampir semua bilangan majemuk, peluang lolosnya jauh lebih kecil, seperti terlihat di atas. Bilangan 49141 dipilih karena termasuk yang paling sering lolos.

**Syaratnya: ulangannya harus saling bebas.** Memakai angka penguji yang sama sepuluh kali tidak menambah keyakinan apa pun.`
    }
  ]
});
