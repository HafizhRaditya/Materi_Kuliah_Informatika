/* ============================================================
   metode-numerik.js — materi Metode Numerik
   (Teknik Komputer semester 5)

   Mata kuliah ini TIDAK ada di Informatika. Pokok bahasannya
   mengikuti silabus Teknik Komputer Undip (2020 dan 2024) dan
   ITS (2023), dengan rujukan:

     - Chapra & Canale, "Numerical Methods for Engineers"
     - Burden & Faires, "Numerical Analysis"
     - Press dkk., "Numerical Recipes"

   Semua kode memakai Python tanpa pustaka tambahan, supaya
   cara kerjanya terlihat. Di pekerjaan sungguhan, pakailah
   pustaka yang sudah teruji (NumPy, SciPy, LAPACK).
   Bagian proyek yang belum pernah dikerjakan ditulis apa adanya
   sebagai percobaan untuk catatan ini.
   ============================================================ */

TOPICS.push({
  id: 'num-galat',
  judul: 'Galat, Floating Point & Deret Taylor',
  kategori: 'numerik',
  tag: ['galat', 'floating point', 'pembulatan', 'pemotongan', 'angka penting', 'deret Taylor', 'epsilon mesin', 'Kahan'],
  ringkas: 'Komputer hampir selalu salah sedikit. Tugas metode numerik adalah tahu seberapa sedikit.',

  fungsi: `**Mengetahui berapa angka di belakang koma yang masih boleh dipercaya.**

Terpakai di:

- **Keuangan**: selisih satu rupiah yang tidak bisa dijelaskan
- **Simulasi**: galat kecil yang menumpuk jutaan kali
- **Grafika**: segitiga yang berkedip karena kedalamannya hampir sama
- **Setiap perbandingan** \`==\` pada bilangan pecahan`,

  feynman: {
    inti: `Coba tulis 1/3 dengan desimal: 0,333333… Di mana pun kamu berhenti, hasilnya sedikit salah. Komputer punya masalah yang sama dengan **0,1**, karena ia menghitung dengan basis dua. Di dalam komputer, 0,1 + 0,2 bukan 0,3, melainkan 0,30000000000000004.

Ada dua sumber kesalahan yang harus dibedakan.

**Pembulatan**: tempat menyimpannya terbatas. Python menyimpan sekitar 16 angka.

**Pemotongan**: caranya memang pendekatan. Kita menghitung kurva dengan garis-garis pendek, atau berhenti setelah lima suku.

Keduanya **saling tarik**. Langkah lebih kecil mengurangi pemotongan, tetapi menambah pembulatan. Di antara keduanya ada langkah terbaik, dan itu bukan "sekecil mungkin".`,
    istilah: [
      { awam: 'tempat penyimpanan terbatas', teknis: 'galat pembulatan' },
      { awam: 'rumusnya memang pendekatan', teknis: 'galat pemotongan' },
      { awam: 'galat dibagi nilai sebenarnya', teknis: 'galat relatif' },
      { awam: 'jarak antara 1 dan bilangan berikutnya', teknis: 'epsilon mesin' },
      { awam: 'angka bagus hilang karena pengurangan', teknis: 'cancellation' }
    ],
    uji: [
      'Kenapa 0,5 tersimpan tepat, sedangkan 0,1 tidak?',
      'Kenapa mengurangkan dua bilangan yang hampir sama berbahaya?',
      'Kenapa menjumlah dari yang terkecil lebih teliti?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memperkirakan galat suatu hitungan, memilih langkah yang baik, dan menulis ulang rumus yang rapuh.',
    alat: ['Python', 'Kertas untuk deret Taylor'],
    langkah: [
      { judul: 'Tanyakan ketelitian yang dibutuhkan', isi: 'Tiga angka? Enam? Tepat sampai rupiah?' },
      { judul: 'Cari sumber terbesarnya', isi: 'Data, rumus, atau pembulatan?' },
      { judul: 'Cari pengurangan berbahaya', isi: 'Dua bilangan hampir sama. Tulis ulang rumusnya.' },
      { judul: 'Ubah langkahnya', isi: 'Hitung dengan h dan h/2. Selisihnya memperkirakan galatnya.' },
      { judul: 'Laporkan bersama ketelitiannya', isi: '"2,71828 ± 0,00002".' }
    ],
    cek: [
      `Tidak ada \`==\` pada pecahan`,
      'Uang disimpan sebagai bilangan bulat',
      'Angka yang ditampilkan tidak lebih banyak dari yang bisa dipercaya'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: menyimpan recehan yang jatuh',

  konsep: `
**Ukuran galat**

- Mutlak: \`|taksiran − sebenarnya|\`
- Relatif: dibagi nilai sebenarnya. Tanpa satuan, bisa dibandingkan
- Kalau yang sebenarnya tidak diketahui: \`|baru − lama| / |baru|\`

**Floating point**: \`± 1,mantisa × 2^pangkat\`

| Jenis | Angka desimal | Epsilon |
|---|---|---|
| float16 | 3 | 0,001 |
| float32 | 7 | 1,2 × 10⁻⁷ |
| float64 (Python) | 15–16 | 2,2 × 10⁻¹⁶ |

Jaraknya **tidak rata**: di sekitar 1 rapat, di sekitar 10¹⁶ sudah berjarak 2. Jadi \`10**16 + 1.0\` tidak berubah.

**Deret Taylor**

\`f(x + h) = f(x) + h·f′(x) + h²/2·f″(x) + …\`

Hampir semua cara di mata kuliah ini lahir dari sini. Suku yang dibuang menentukan **orde** galatnya. \`O(h²)\` berarti langkah setengah memberi galat seperempat.

**Langkah terbaik** untuk turunan satu sisi

galat ≈ \`h·f″/2\` (pemotongan) + \`2ε/h\` (pembulatan)

Paling kecil di sekitar h = √ε ≈ 10⁻⁸. Untuk turunan dua sisi: ε^(1/3) ≈ 10⁻⁵.

**Rumus rapuh dan gantinya**

| Rapuh | Lebih baik |
|---|---|
| √(x + 1) − √x untuk x besar | 1/(√(x + 1) + √x) |
| 1 − cos x untuk x kecil | 2·sin²(x/2) |
| rumus kuadrat dengan b besar | hitung satu akar, yang lain dari c/(a·x₁) |
| variansi = E[x²] − E[x]² | cara Welford |
| e^x − 1 | \`math.expm1(x)\` |

**Uang**: simpan sebagai bilangan bulat (rupiah atau sen), atau pakai \`Decimal\`.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def jumlah_kahan(data):
    total = 0.0
    receh = 0.0                         # bagian kecil yang hilang di langkah lalu
    for x in data:
        y = x - receh                    # kembalikan recehannya dulu
        t = total + y                     # total besar, y kecil: angka belakang y hilang di sini
        receh = (t - total) - y           # yang hilang bisa dihitung kembali!
        total = t
    return total`,
      penjelasan: `
Secara aljabar, \`(t - total) - y\` selalu **nol**. Di atas kertas baris itu tidak ada gunanya.

Di komputer tidak. \`t - total\` memberi tahu berapa yang **benar-benar** tersimpan, dan selisihnya dengan \`y\` adalah recehan yang jatuh. Langkah berikutnya memungutnya kembali.

Cara ini bernama penjumlahan Kahan (1965). Kompiler yang terlalu rajin menyederhanakan rumus bisa menghapusnya, sehingga pilihan seperti \`-ffast-math\` berbahaya untuk kode numerik. Python punya \`math.fsum\` yang hasilnya lebih teliti lagi.
`
    }
  ],

  kode: {
    python: String.raw`# Melihat galat: 0,1, jarak antar-bilangan, langkah terbaik, rumus rapuh, dan jumlah Kahan
import math
from decimal import Decimal
print("1) Isi sebenarnya dari 0.1:", Decimal(0.1))
print("   0.1 + 0.2 == 0.3 ?", 0.1 + 0.2 == 0.3, "  isclose?", math.isclose(0.1 + 0.2, 0.3))

print("\n2) Jarak ke bilangan berikutnya")
for x in (1.0, 1e6, 1e12, 1e16): print(f"   di sekitar {x:.0e}: {math.ulp(x):.2g}")
print("   1e16 + 1 =", f"{1e16 + 1:.0f}")

print("\n3) Turunan sin di x = 1, galat untuk berbagai langkah")
b = math.cos(1)
for k in (1, 3, 5, 8, 11, 14):
    h = 10.0 ** -k
    print(f"   h = 1e-{k:<2}  satu sisi {abs((math.sin(1 + h) - math.sin(1)) / h - b):.1e}   dua sisi {abs((math.sin(1 + h) - math.sin(1 - h)) / (2 * h) - b):.1e}")

print("\n4) Rumus yang sama di atas kertas, berbeda di komputer")
x = 1e12
print(f"   akar(x+1) - akar(x) : {math.sqrt(x + 1) - math.sqrt(x):.12e}   ditulis ulang {1 / (math.sqrt(x + 1) + math.sqrt(x)):.12e}")
a, bb, c = 1, -1e8, 1
d = math.sqrt(bb * bb - 4 * a * c); x1 = (-bb + d) / 2
print(f"   akar kecil x^2 - 1e8 x + 1: rumus {(-bb - d) / 2:.6e}, lewat c/x1 {c / x1:.6e}")
data = [1e9 + v for v in (4, 7, 13, 16)]
naif = sum(v * v for v in data) / 4 - (sum(data) / 4) ** 2
m = s = 0.0
for i, v in enumerate(data, 1): e = v - m; m += e / i; s += e * (v - m)
print(f"   variansi: E[x^2]-E[x]^2 = {naif}, Welford = {s / 4}")

def kahan(d):
    t = r = 0.0
    for x in d: y = x - r; u = t + y; r = (u - t) - y; t = u
    return t
d = [0.1] * 1_000_000
j = 0.0
for v in d: j += v
print(f"\n5) Sejuta kali 0,1: dijumlah biasa {j:.10f}, Kahan {kahan(d):.10f}, fsum {math.fsum(d):.10f}")

print("\n6) Deret Taylor e^x di x = -20")
def taylor(x, n=100):
    s = t = 1.0
    for k in range(1, n): t *= x / k; s += t
    return s
print(f"   langsung {taylor(-20):.6e}, 1/taylor(20) {1 / taylor(20):.6e}, sebenarnya {math.exp(-20):.6e}")`
  },

  output: `1) Isi sebenarnya dari 0.1: 0.1000000000000000055511151231257827021181583404541015625
   0.1 + 0.2 == 0.3 ? False   isclose? True

2) Jarak ke bilangan berikutnya
   di sekitar 1e+00: 2.2e-16
   di sekitar 1e+06: 1.2e-10
   di sekitar 1e+12: 0.00012
   di sekitar 1e+16: 2
   1e16 + 1 = 10000000000000000

3) Turunan sin di x = 1, galat untuk berbagai langkah
   h = 1e-1   satu sisi 4.3e-02   dua sisi 9.0e-04
   h = 1e-3   satu sisi 4.2e-04   dua sisi 9.0e-08
   h = 1e-5   satu sisi 4.2e-06   dua sisi 1.1e-11
   h = 1e-8   satu sisi 3.0e-09   dua sisi 2.6e-09
   h = 1e-11  satu sisi 1.2e-06   dua sisi 1.2e-06
   h = 1e-14  satu sisi 3.7e-03   dua sisi 3.7e-03

4) Rumus yang sama di atas kertas, berbeda di komputer
   akar(x+1) - akar(x) : 5.000038072467e-07   ditulis ulang 4.999999999999e-07
   akar kecil x^2 - 1e8 x + 1: rumus 7.450581e-09, lewat c/x1 1.000000e-08
   variansi: E[x^2]-E[x]^2 = 0.0, Welford = 22.5

5) Sejuta kali 0,1: dijumlah biasa 100000.0000013329, Kahan 100000.0000000000, fsum 100000.0000000000

6) Deret Taylor e^x di x = -20
   langsung 6.147562e-09, 1/taylor(20) 2.061154e-09, sebenarnya 2.061154e-09`,

  proyek: [
    {
      nama: 'Nilai yang jatuh di antara dua kelompok (kalkulator BMI, tugas kelompok)',
      isi: `Kelompokku pernah membuat kalkulator BMI dengan Flask. Batasnya ditulis seperti "18,5 sampai 24,9 normal" dan "25 ke atas berlebih". Akibatnya ada celah: BMI **24,95** tidak masuk kelompok mana pun.

Penyebabnya persis tema halaman ini. Di kepala kami, BMI punya satu angka di belakang koma, sehingga setelah 24,9 langsung 25,0. Di dalam komputer, BMI adalah floating point: di antara 24,9 dan 25 ada puluhan **triliun** bilangan lain.

Perbaikannya ada dua, dan urutannya penting. Pertama, tulis batasnya bersambung: \`if bmi < 25\`, lalu \`else\`, tanpa celah. Kedua, bulatkan hanya untuk **ditampilkan**, jangan untuk memutuskan. Kalau dibulatkan dulu, 24,96 berubah menjadi 25,0 dan orangnya pindah kelompok karena tampilan.`
    }
  ],

  kesalahanUmum: [
    { salah: `\`if x == 0.3\` pada pecahan.`, kenapa: 'Hampir tidak pernah benar.', benar: `\`math.isclose(x, 0.3)\`, atau selisih di bawah batas.` },
    { salah: 'Memilih h sekecil mungkin.', kenapa: 'Di bawah 10⁻⁸ galatnya naik lagi.', benar: 'Cari titik baliknya.' },
    { salah: 'Menyimpan uang sebagai float.', kenapa: 'Sen hilang dan laporan tidak seimbang.', benar: 'Bilangan bulat atau Decimal.' },
    { salah: 'Menampilkan 15 angka dari sensor berketelitian 2%.', kenapa: 'Memberi kesan palsu.', benar: 'Tampilkan 2 atau 3 angka penting.' }
  ],

  analogi: `Bayangkan **penggaris yang garisnya aneh**.

Di dekat nol, garisnya sangat rapat, bisa mengukur sehelai rambut. Makin jauh, makin renggang. Di ujung yang sangat jauh, dua garis berdekatan sudah berjarak dua meter.

Kalau kamu mengukur jarak bumi ke bulan dengan penggaris itu lalu menambahkan tebal kertas, jarumnya tidak bergerak. Bukan karena kertasnya tidak ada, melainkan karena di sana tidak ada garis yang cukup rapat.`,

  latihan: [
    'Pendekatan π ≈ 22/7. Hitung galat mutlak dan relatifnya.',
    'Berapa suku Taylor dari sin x yang diperlukan supaya sin(0,5) benar sampai 10⁻⁶?',
    'Tulis ulang supaya tidak rapuh: (1 − cos x)/x² untuk x sangat kecil. Berapa nilainya saat x → 0?',
    `Tulis program yang menemukan epsilon mesin untuk float64 dan (dengan pembulatan \`struct\`) untuk float32.`,
    'Toko mencatat 12.000 transaksi dengan diskon 7,5%. Totalnya berbeda beberapa rupiah dari jumlah struknya. Jelaskan sebabnya dan susun aturan yang membuatnya selalu cocok.'
  ],
  kunci: [
    {
      petunjuk: 'Bandingkan 3,142857 dengan 3,141593.',
      jawab: `Mutlak: **0,001264**

Relatif: 0,001264/3,141593 = **0,040%**

Tiga angka penting sudah benar.`
    },
    {
      petunjuk: 'Suku berikutnya memberi batas galat, karena tandanya berselang-seling.',
      jawab: `Suku: x − x³/6 + x⁵/120 − x⁷/5040

x⁷/5040 di 0,5 = 0,0078/5040 = 1,55 × 10⁻⁶. Masih terlalu besar.

x⁹/362.880 = 5,4 × 10⁻⁹. Cukup.

Jadi **4 suku** (sampai x⁷).`
    },
    {
      petunjuk: 'Pakai 1 − cos x = 2 sin²(x/2).',
      jawab: `2 sin²(x/2)/x² = **½·(sin(x/2)/(x/2))²**

Saat x → 0 hasilnya **0,5**. Rumus aslinya memberi 0 di komputer untuk x = 10⁻⁹, karena cos x dibulatkan menjadi tepat 1.`
    },
    {
      petunjuk: 'Bagi dua terus sampai menambahkannya ke 1 tidak mengubah apa pun.',
      bahasa: 'python',
      kode: `import struct
def ke32(x): return struct.unpack("f", struct.pack("f", x))[0]
def epsilon(bulat):
    e = 1.0
    while bulat(1 + e / 2) > 1: e /= 2
    return e
print(f"float64: {epsilon(lambda x: x):.3e}")
print(f"float32: {epsilon(ke32):.3e}")
x = 16777216.0
print("float32 di 16.777.216: ditambah 1 menjadi", f"{ke32(x + 1):.0f}")
t = 0.0
for _ in range(1000000): t = ke32(t + ke32(0.1))
print(f"float32, sejuta kali 0,1 = {t:.1f}")`,
      keluaran: `float64: 2.220e-16
float32: 1.192e-07
float32 di 16.777.216: ditambah 1 menjadi 16777216
float32, sejuta kali 0,1 = 100958.3`,
      catatan: 'Hasil terakhir meleset hampir satu persen. Penghitung waktu di beberapa permainan lama memakai float32 dan menambah 1/60 setiap bingkai. Setelah berjam-jam dimainkan, animasinya mulai tersendat karena alasan ini.'
    },
    {
      petunjuk: 'Bedakan kapan pembulatan dilakukan.',
      jawab: `Setiap struk dibulatkan ke rupiah. Laporan menghitung diskon dari total besar, lalu membulatkan sekali. Jumlah dari hasil pembulatan tidak sama dengan pembulatan dari jumlah. Dengan 12.000 transaksi, selisihnya bisa puluhan rupiah.

**Aturan**

1. Bulatkan **satu kali**, di tingkat baris struk, dengan aturan tertulis
2. Simpan hasil pembulatan itu sebagai bilangan bulat
3. Semua total dihitung dengan menjumlahkan angka yang **sudah tersimpan**, tidak pernah menghitung ulang diskonnya
4. Uji: total laporan harus sama persis dengan jumlah struk

Dengan aturan ini laporannya selalu cocok, walaupun berbeda beberapa rupiah dari 7,5% yang "sempurna". Untuk keuangan, konsisten lebih penting daripada ideal.`
    }
  ]
});

TOPICS.push({
  id: 'num-akar',
  judul: 'Mencari Akar: Bagi Dua, Newton & Secant',
  kategori: 'numerik',
  tag: ['akar persamaan', 'bagi dua', 'bisection', 'Newton-Raphson', 'secant', 'Brent', 'kekonvergenan', 'sistem nonlinear'],
  ringkas: 'Kebanyakan persamaan di dunia nyata tidak punya rumus jawaban. Untungnya, menebak dengan cerdas sudah cukup.',

  fungsi: `**Mencari nilai x yang membuat sesuatu tepat nol, impas, atau seimbang.**

Terpakai di:

- **Bunga kredit** yang sebenarnya dari cicilan
- **Titik kerja** rangkaian dioda
- **Kecepatan akhir**, sudut tembakan, dan ukuran pipa
- **Akar kuadrat** di dalam prosesor`,

  feynman: {
    inti: `Aku memikirkan angka antara 1 dan 1.000. Kamu menebak, aku menjawab "terlalu besar" atau "terlalu kecil". Cara terbaikmu: tebak di **tengah**. Setiap tebakan membuang separuh kemungkinan. Sepuluh tebakan cukup. Itulah **bagi dua**. Lambat, tetapi tidak pernah gagal.

Sekarang kalau aku juga memberi tahu **seberapa curam** jalannya: "terlalu besar, dan kalau kamu turun satu, bedanya berkurang lima". Kamu bisa menghitung di mana jalannya menyentuh nol kalau lurus, lalu melompat ke sana. Itulah **Newton**. Sangat cepat: jumlah angka yang benar **berlipat dua** setiap langkah.

Tetapi Newton bisa tersesat. Kalau jalannya hampir datar, lompatannya jauh ke antah berantah. Karena itu program yang baik memakai keduanya: melompat kalau aman, membagi dua kalau tidak.`,
    istilah: [
      { awam: 'membuang separuh setiap kali', teknis: 'bagi dua (bisection)' },
      { awam: 'mengikuti garis singgung', teknis: 'Newton–Raphson' },
      { awam: 'garis singgung diganti dua titik', teknis: 'secant' },
      { awam: 'angka benar berlipat dua', teknis: 'konvergen kuadratik' },
      { awam: 'dua titik yang mengapit jawaban', teknis: 'bracket' }
    ],
    uji: [
      'Berapa langkah bagi dua untuk mendapat tiga angka tambahan?',
      'Kenapa Newton gagal di puncak atau lembah kurva?',
      'Kapan f(a)·f(b) < 0 tidak menjamin tepat satu akar?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menemukan akar persamaan apa pun yang kontinu, memilih cara yang sesuai, dan mengenali saat hasilnya palsu.',
    alat: ['Python', 'Kertas grafik'],
    langkah: [
      { judul: 'Tulis sebagai f(x) = 0', isi: 'Pindahkan semuanya ke satu sisi.' },
      { judul: 'Gambar dulu', isi: 'Berapa akar? Di sekitar mana?' },
      { judul: 'Cari pengapitnya', isi: 'Dua titik dengan tanda berlawanan.' },
      { judul: 'Pilih caranya', isi: 'Turunannya mudah: Newton. Tidak: secant atau Brent.' },
      { judul: 'Periksa hasilnya', isi: 'Masukkan kembali ke persamaan aslinya, dan tanyakan apakah masuk akal secara fisik.' }
    ],
    cek: [
      'Selalu ada batas jumlah langkah',
      'Kriteria berhenti memakai galat relatif',
      'Akar negatif atau kompleks ditolak kalau tidak bermakna'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: Newton yang tidak bisa tersesat',

  konsep: `
**Perbandingan**

| Cara | Butuh | Kecepatan | Pasti berhasil? |
|---|---|---|---|
| Bagi dua | pengapit | 1 bit per langkah | ya |
| Newton | f dan f′ | digit berlipat 2 | tidak |
| Secant | dua titik | digit berlipat 1,6 | tidak |
| Brent | pengapit | cepat | ya |

**Rumusnya**

- Bagi dua: \`c = (a + b)/2\`, simpan sisi yang tandanya berbeda. Jumlah langkah: \`log₂((b − a)/toleransi)\`
- Newton: \`x_baru = x − f(x)/f′(x)\`
- Secant: f′ diganti \`(f(x₁) − f(x₀))/(x₁ − x₀)\`

**Newton gagal kalau**

- f′ mendekati nol di dekat tebakan
- tebakannya jauh, lalu melompat ke cekungan lain
- terjebak berputar: x³ − 2x + 2 dari x = 0 memberi 0, 1, 0, 1, …
- akarnya ganda: hanya konvergen perlahan

**Akar kuadrat dengan Newton**: untuk f = x² − a, menjadi \`x = (x + a/x)/2\`. Orang Babilonia sudah memakainya.

**Polinom**: setelah menemukan satu akar r, bagi polinomnya dengan (x − r) supaya akar itu tidak ditemukan lagi. Untuk semua akar sekaligus: cara Durand–Kerner.

**Banyak persamaan**: Newton tetap berlaku. f′ menjadi matriks **Jacobian**, dan pembagiannya menjadi penyelesaian sistem linear: \`J·Δx = −F\`.

**Kapan berhenti?** Setelah \`|x_baru − x| < tol·|x|\` **dan** |f(x)| kecil, atau setelah n langkah lalu melapor gagal.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def akar(f, df, a, b, tol=1e-12):
    if f(a) * f(b) > 0: raise ValueError("tanda di kedua ujung sama")
    x = (a + b) / 2
    for n in range(100):
        if f(a) * f(x) <= 0: b = x                     # perkecil pengapitnya
        else: a = x
        d = df(x)
        baru = x - f(x) / d if d else a                # lompatan Newton
        if not (a < baru < b): baru = (a + b) / 2      # keluar pagar: bagi dua saja
        if abs(baru - x) < tol * max(1, abs(baru)): return baru, n + 1
        x = baru
    raise RuntimeError("tidak konvergen")`,
      penjelasan: `
Newton adalah pelari cepat yang ceroboh. Bagi dua adalah penjaga pagar yang sabar. Fungsi ini memakai keduanya: pelarinya boleh melompat, tetapi kalau mendarat **di luar pagar**, lompatannya dibatalkan.

Pagarnya \`(a, b)\` selalu mengapit jawaban, karena tandanya selalu berlawanan. Jadi walaupun Newton terus gagal, setiap langkah tetap membuang separuh.

Pada contoh dioda di bawah, kurvanya begitu curam sehingga lompatan Newton hanya sekitar 26 mV setiap kali. Aman, tetapi butuh puluhan langkah. Pencari akar yang terbaik pun bergantung pada bentuk soalnya.

Dua \`raise\` di atas dan bawah sama pentingnya dengan rumusnya. Fungsi numerik yang gagal **diam-diam** lebih berbahaya daripada yang berteriak.
`
    }
  ],

  kode: {
    python: String.raw`# Kecepatan tiga cara, Newton yang tersesat, dioda, bunga kredit, dan dua persamaan sekaligus
import math
print("1) Mencari akar kuadrat dari 2: jumlah angka yang sudah benar")
def digit(x): e = abs(x - math.sqrt(2)); return 16 if e < 1e-16 else -math.log10(e)
a, b, x, s0, s1 = 1.0, 2.0, 1.5, 1.0, 2.0
print("   langkah  bagi dua  secant  Newton")
for n in range(1, 7):
    c = (a + b) / 2
    if c * c > 2: b = c
    else: a = c
    x = (x + 2 / x) / 2
    if s1 != s0 and s1 * s1 != s0 * s0: s0, s1 = s1, s1 - (s1 * s1 - 2) * (s1 - s0) / (s1 * s1 - s0 * s0)
    print(f"   {n:>4}     {digit((a + b) / 2):6.1f}  {digit(s1):6.1f}  {digit(x):6.1f}")

print("\n2) Newton yang tersesat: x^3 - 2x + 2 dari x = 0")
x, h = 0.0, []
for _ in range(6): h.append(round(x, 3)); x -= (x ** 3 - 2 * x + 2) / (3 * x * x - 2)
print("   ", h, "berputar selamanya")
def akar(f, df, a, b, tol=1e-12):
    if f(a) * f(b) > 0: raise ValueError("tanda di kedua ujung sama")
    x = (a + b) / 2
    for n in range(100):
        if f(a) * f(x) <= 0: b = x
        else: a = x
        d = df(x); y = x - f(x) / d if d else a
        if not (a < y < b): y = (a + b) / 2
        if abs(y - x) < tol * max(1, abs(y)): return y, n + 1
        x = y
print("    dengan pagar (-3, 3): x = %.6f dalam %d langkah" % akar(lambda x: x ** 3 - 2 * x + 2, lambda x: 3 * x * x - 2, -3, 3))

print("\n3) Dioda seri hambatan 1k dari 5 V: 5 = 1000 I + V, I = 1e-14 (e^(V/0,0259) - 1)")
f = lambda v: 1e-14 * (math.exp(v / 0.0259) - 1) * 1000 + v - 5
v, n = akar(f, lambda v: 1e-11 / 0.0259 * math.exp(v / 0.0259) + 1, 0, 1)
print(f"   V = {v:.4f} V, I = {(5 - v):.4f} mA, {n} langkah")

print("\n4) Motor Rp18.000.000, cicilan Rp700.000 selama 36 bulan. Berapa bunga sebenarnya?")
g = lambda r: 18e6 * r / (1 - (1 + r) ** -36) - 700e3
r, n = akar(g, lambda r: (g(r + 1e-7) - g(r - 1e-7)) / 2e-7, 0.001, 0.1)
print(f"   {r:.3%} per bulan = {(1 + r) ** 12 - 1:.1%} per tahun; iklannya: bunga tetap {(700e3 * 36 - 18e6) / 18e6 / 3:.1%} per tahun")

print("\n5) Dua persamaan: lingkaran x^2 + y^2 = 4 dan kurva y = e^x - 1")
x, y = 1.0, 1.5
for n in range(1, 6):
    F, G = x * x + y * y - 4, math.exp(x) - 1 - y
    a, b, c, d = 2 * x, 2 * y, math.exp(x), -1; D = a * d - b * c
    x, y = x - (F * d - b * G) / D, y - (a * G - c * F) / D
    print(f"   langkah {n}: ({x:.8f}, {y:.8f})  sisa {abs(x * x + y * y - 4):.0e}")`
  },

  output: `1) Mencari akar kuadrat dari 2: jumlah angka yang sudah benar
   langkah  bagi dua  secant  Newton
      1        0.8     1.1     2.6
      2        1.4     1.8     5.7
      3        1.6     3.4    11.8
      4        2.1     5.7    15.7
      5        2.1     9.5    15.7
      6        3.8    15.7    15.7

2) Newton yang tersesat: x^3 - 2x + 2 dari x = 0
    [0.0, 1.0, 0.0, 1.0, 0.0, 1.0] berputar selamanya
    dengan pagar (-3, 3): x = -1.769292 dalam 12 langkah

3) Dioda seri hambatan 1k dari 5 V: 5 = 1000 I + V, I = 1e-14 (e^(V/0,0259) - 1)
   V = 0.6938 V, I = 4.3062 mA, 42 langkah

4) Motor Rp18.000.000, cicilan Rp700.000 selama 36 bulan. Berapa bunga sebenarnya?
   1.945% per bulan = 26.0% per tahun; iklannya: bunga tetap 13.3% per tahun

5) Dua persamaan: lingkaran x^2 + y^2 = 4 dan kurva y = e^x - 1
   langkah 1: (1.00937036, 1.74375310)  sisa 6e-02
   langkah 2: (1.00419942, 1.72968442)  sisa 2e-04
   langkah 3: (1.00416874, 1.72963729)  sisa 3e-09
   langkah 4: (1.00416874, 1.72963729)  sisa 9e-16
   langkah 5: (1.00416874, 1.72963729)  sisa 9e-16`,

  proyek: [
    {
      nama: 'Binary search yang meleset satu (praktikum Alpro)',
      isi: `Di praktikum Algoritma dan Pemrograman aku pernah menulis binary search untuk larik berisi 10 angka dengan \`right = 10\`. Indeks terakhirnya 9, jadi ada kemungkinan membaca satu tempat di luar larik.

Bagi dua adalah **binary search untuk bilangan nyata**, dan perbandingannya mengajarkan sesuatu. Pada larik, kesalahan satu di ujung berakibat fatal: membaca memori yang bukan miliknya. Pada bagi dua, ujungnya boleh sedikit kelebaran. Yang fatal adalah **syarat awalnya**: kalau kedua ujung bertanda sama, seluruh jaminannya runtuh, dan programnya tetap menghasilkan sebuah angka.

Jadi keduanya punya kewajiban yang sama: nyatakan apa yang harus selalu benar (*invarian*), lalu periksa sebelum mulai. Untuk larik: "yang dicari ada di antara left dan right". Untuk akar: "f(a) dan f(b) berlawanan tanda".`
    }
  ],

  kesalahanUmum: [
    { salah: 'Berhenti hanya karena |f(x)| kecil.', kenapa: 'Kurva yang sangat landai punya |f| kecil jauh dari akarnya.', benar: 'Periksa juga perubahan x.' },
    { salah: 'Memakai Newton dari tebakan asal.', kenapa: 'Bisa berputar atau melompat ke akar lain.', benar: 'Gambar dulu, dan pasang pengapit.' },
    { salah: 'Lupa batas langkah.', kenapa: 'Program menggantung selamanya.', benar: `Selalu \`for\`, bukan \`while True\`.` },
    { salah: 'Mengapit 1/x antara −1 dan 1.', kenapa: 'Tandanya berlawanan, tetapi yang ditemukan adalah tempat meledaknya.', benar: 'Periksa bahwa |f| mengecil di sana.' }
  ],

  analogi: `Bayangkan **mencari dasar lembah dalam kabut** untuk menemukan sungai.

**Bagi dua**: dua orang berdiri di kedua sisi lembah dan saling mendekat setengah jarak setiap kali. Pelan, tetapi sungainya selalu di antara mereka.

**Newton**: satu orang merasakan kemiringan tanah di kakinya, lalu menghitung di mana dasarnya dan **melompat** ke sana. Tiga lompatan biasanya cukup. Tetapi kalau ia kebetulan berdiri di tanah datar, lompatannya bisa sampai ke kabupaten sebelah.`,

  latihan: [
    'Lakukan tiga langkah bagi dua untuk x³ − x − 2 = 0 di antara 1 dan 2.',
    'Lakukan dua langkah Newton untuk persamaan yang sama dari x = 1,5.',
    'Berapa langkah bagi dua yang dibutuhkan untuk memperkecil pengapit selebar 1 menjadi 10⁻⁹?',
    'Tulis program yang menemukan **semua** akar cos(x)·x − 0,5 di antara −10 dan 10.',
    'Dua bank menawarkan pinjaman Rp10.000.000 selama 24 bulan: (A) bunga tetap 0,9% per bulan, (B) bunga efektif 1,6% per bulan. Mana yang lebih murah? Jelaskan kenapa iklannya menyesatkan.'
  ],
  kunci: [
    {
      petunjuk: 'f(1) = −2 dan f(2) = 4.',
      jawab: `c = 1,5: f = −0,125 → pindah ke [1,5; 2]

c = 1,75: f = 1,61 → [1,5; 1,75]

c = 1,625: f = 0,666 → **[1,5; 1,625]**

Akar sebenarnya 1,5214.`
    },
    {
      petunjuk: 'x − f/f′ dengan f′ = 3x² − 1.',
      jawab: `f(1,5) = −0,125 dan f′ = 5,75: x = 1,5 + 0,02174 = **1,52174**

f(1,52174) = 0,00214 dan f′ = 5,947: x = 1,52174 − 0,00036 = **1,52138**

Dua langkah sudah benar sampai lima angka.`
    },
    {
      petunjuk: 'log₂(10⁹).',
      jawab: `9/0,30103 = 29,9, jadi **30 langkah**

Setiap tiga angka desimal tambahan membutuhkan 10 langkah lagi.`
    },
    {
      petunjuk: 'Telusuri dengan langkah kecil, catat setiap perubahan tanda, lalu haluskan.',
      bahasa: 'python',
      kode: `import math
f = lambda x: x * math.cos(x) - 0.5
def bagi_dua(a, b):
    for _ in range(60):
        c = (a + b) / 2
        if f(a) * f(c) <= 0: b = c
        else: a = c
    return (a + b) / 2
def semua(a, b, n):
    h = (b - a) / n; hasil = []
    for i in range(n):
        x = a + i * h
        if f(x) * f(x + h) < 0: hasil.append(bagi_dua(x, x + h))
    return hasil
for n in (10, 40, 400):
    r = semua(-10, 10, n)
    print(f"{n:>3} potongan: {len(r)} akar:", ", ".join(f"{x:.4f}" for x in r))`,
      keluaran: ` 10 potongan: 5 akar: -7.9172, -4.6036, -1.8452, 4.8164, 7.7898
 40 potongan: 7 akar: -7.9172, -4.6036, -1.8452, 0.6100, 1.0980, 4.8164, 7.7898
400 potongan: 7 akar: -7.9172, -4.6036, -1.8452, 0.6100, 1.0980, 4.8164, 7.7898`,
      catatan: 'Dengan potongan yang terlalu lebar, dua akar yang berdekatan bisa terlewat karena tandanya kembali sama. Tidak ada cara yang menjamin menemukan semua akar fungsi sembarang. Gambar grafiknya, lalu haluskan potongannya sampai jumlahnya tidak berubah.'
    },
    {
      petunjuk: 'Cari bunga efektif dari A.',
      jawab: `A: total bunga = 10 juta × 0,9% × 24 = 2.160.000. Cicilan = 12.160.000/24 = **Rp506.667**

B: cicilan = 10 juta × 0,016/(1 − 1,016^(−24)) = **Rp505.058**

**B sedikit lebih murah**, walaupun angkanya 1,6% tampak hampir dua kali 0,9%.

Bunga tetap dihitung dari pinjaman **awal**, padahal utangmu mengecil setiap bulan. Bunga efektif dihitung dari **sisa** utang. Kalau dicari dengan akar persamaan, 0,9% tetap setara dengan sekitar 1,63% efektif. Aturan kira-kira: kalikan bunga tetap dengan 1,8 untuk membandingkannya.`
    }
  ]
});

TOPICS.push({
  id: 'num-linear',
  judul: 'Sistem Persamaan Linear: Pivot, LU & Iterasi',
  kategori: 'numerik',
  tag: ['eliminasi Gauss', 'pivoting', 'dekomposisi LU', 'bilangan kondisi', 'Jacobi', 'Gauss-Seidel', 'matriks jarang', 'SOR'],
  ringkas: 'Menyelesaikan seribu persamaan sekaligus itu biasa. Yang sulit adalah tahu kapan jawabannya tidak bisa dipercaya.',

  fungsi: `**Menyelesaikan banyak persamaan bersamaan dengan cepat, dan mengenali yang rapuh.**

Terpakai di:

- **Simulator rangkaian**: satu persamaan untuk setiap simpul
- **Jembatan dan gedung**: gaya di setiap batang
- **Regresi** dan pembelajaran mesin
- **Suhu, aliran, dan medan**: ribuan titik saling memengaruhi`,

  feynman: {
    inti: `Di sekolah kamu menyelesaikan dua persamaan dengan menghilangkan satu huruf. Untuk seribu persamaan caranya sama: hilangkan huruf pertama dari semua persamaan di bawahnya, lalu huruf kedua, dan seterusnya. Terakhir, jawab dari bawah ke atas. Itulah **eliminasi Gauss** (dasarnya ada di Aljabar Linear).

Di komputer ada jebakan. Kalau pembaginya **sangat kecil**, galat pembulatannya membesar sampai menelan jawabannya. Obatnya mudah: sebelum membagi, **tukar** barisnya supaya pembaginya yang terbesar.

Ada juga persamaan yang memang rapuh, dengan cara apa pun. Bayangkan dua garis yang hampir sejajar. Geser salah satunya sehelai rambut, dan titik potongnya melompat jauh. Bilangan yang mengukur kerapuhan itu disebut **bilangan kondisi**.

Untuk jutaan persamaan yang sebagian besar isinya nol, ada cara lain: tebak dulu, lalu perbaiki terus-menerus.`,
    istilah: [
      { awam: 'menukar baris supaya pembaginya besar', teknis: 'pivoting' },
      { awam: 'memecah matriks menjadi dua segitiga', teknis: 'dekomposisi LU' },
      { awam: 'seberapa besar galat data membesar', teknis: 'bilangan kondisi' },
      { awam: 'menebak lalu memperbaiki', teknis: 'cara iteratif' },
      { awam: 'kebanyakan isinya nol', teknis: 'matriks jarang (sparse)' }
    ],
    uji: [
      'Kenapa LU berguna kalau ruas kanannya berganti-ganti?',
      'Kenapa sisa (residu) yang kecil belum tentu berarti jawabannya benar?',
      'Kapan cara iteratif lebih cepat daripada Gauss?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyelesaikan sistem linear dengan pivot, memakai ulang faktornya, dan menilai apakah hasilnya bisa dipercaya.',
    alat: ['Python', 'Rangkaian atau masalah nyata dengan 3 sampai 5 persamaan'],
    langkah: [
      { judul: 'Tulis A·x = b', isi: 'Satu baris setiap persamaan, urutan hurufnya tetap.' },
      { judul: 'Selesaikan dengan pivot', isi: 'Jangan pernah tanpa.' },
      { judul: 'Hitung sisanya', isi: 'b − A·x. Harus sekitar 10⁻¹⁶ kali besarnya b.' },
      { judul: 'Goyangkan datanya', isi: 'Ubah b sedikit (0,1%). Kalau x berubah 50%, masalahnya rapuh.' },
      { judul: 'Untuk sistem besar', isi: 'Periksa berapa persen isinya nol, lalu pilih cara iteratif.' }
    ],
    cek: [
      'Tidak pernah menghitung invers hanya untuk menyelesaikan A·x = b',
      'Satuan setiap baris tidak berbeda jutaan kali',
      'Laporan menyertakan kepekaannya'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: faktorkan sekali, pakai berkali-kali',

  konsep: `
**Biaya**

| Cara | Operasi | Untuk n = 1.000 |
|---|---|---|
| Gauss atau LU | ⅔n³ | 0,7 miliar |
| Ruas kanan baru setelah LU | 2n² | 2 juta |
| Menghitung invers dulu | 2n³ | 3 kali lebih mahal, kurang teliti |
| Matriks tiga diagonal | 8n | 8.000 |

**LU**: \`P·A = L·U\`. L menyimpan pengali yang dipakai saat eliminasi. Setelah itu, setiap b baru cukup dua kali substitusi.

**Bilangan kondisi**: \`κ(A) = ‖A‖·‖A⁻¹‖\`

\`galat relatif x ≤ κ × galat relatif data\`

Aturan kira-kira: κ = 10ᵏ menghilangkan **k angka** ketelitian. Dengan float64 (16 angka) dan κ = 10¹², tersisa 4 angka.

Matriks Hilbert 10 × 10 punya κ = 10¹³. Bukan karena determinannya kecil: matriks 0,001·I juga berdeterminan kecil, tetapi κ-nya 1.

**Cara iteratif**

| Cara | Memperbaiki dengan |
|---|---|
| Jacobi | semua nilai lama sekaligus |
| Gauss–Seidel | nilai terbaru begitu tersedia, sekitar 2 kali lebih cepat |
| SOR | melangkah sedikit lebih jauh (ω sekitar 1,2–1,9) |
| Conjugate gradient | arah yang saling melengkapi, untuk matriks simetris positif |

Pasti konvergen kalau matriksnya **dominan diagonal**: di setiap baris, angka di diagonal lebih besar daripada jumlah yang lain.

**Matriks jarang**: papan 1.000 × 1.000 titik memberi sejuta persamaan, tetapi hanya 5 angka tak nol per baris. Disimpan utuh butuh 8 terabyte. Disimpan yang tak nol saja: 60 megabyte.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def lu(A):
    n = len(A); A = [r[:] for r in A]; P = list(range(n))
    for k in range(n):
        p = max(range(k, n), key=lambda i: abs(A[i][k]))     # pivot: pilih yang terbesar
        if abs(A[p][k]) < 1e-14: raise ValueError("matriks singular")
        A[k], A[p] = A[p], A[k]; P[k], P[p] = P[p], P[k]
        for i in range(k + 1, n):
            A[i][k] /= A[k][k]                                # pengali disimpan di tempat nolnya
            for j in range(k + 1, n): A[i][j] -= A[i][k] * A[k][j]
    return A, P`,
      penjelasan: `
Setelah eliminasi, bagian bawah matriks seharusnya berisi nol. Nol tidak perlu disimpan, jadi tempatnya dipakai untuk menyimpan **pengalinya**. L dan U tinggal dalam satu matriks yang sama. Hemat dan rapi.

\`max(..., key=abs)\` hanya satu baris, tetapi memisahkan program yang benar dari yang ngawur. Tanpa itu, pembagi 10⁻²⁰ menghasilkan pengali 10²⁰, dan semua angka lain di baris itu hilang karena pembulatan.

\`P\` mencatat baris mana yang ditukar, supaya b bisa ditukar dengan cara yang sama nanti.
`
    }
  ],

  kode: {
    python: String.raw`# Pivot, LU berkali-kali, matriks rapuh, serta Jacobi, Gauss-Seidel, dan SOR
import random, time
def lu(A, pivot=True):
    n = len(A); A = [r[:] for r in A]; P = list(range(n))
    for k in range(n):
        p = max(range(k, n), key=lambda i: abs(A[i][k])) if pivot else k
        A[k], A[p] = A[p], A[k]; P[k], P[p] = P[p], P[k]
        for i in range(k + 1, n):
            m = A[i][k] = A[i][k] / A[k][k]
            if m:
                for j in range(k + 1, n): A[i][j] -= m * A[k][j]
    return A, P
def selesai(F, b):
    A, P = F; n = len(A); x = [b[i] for i in P]
    for i in range(n): x[i] -= sum(A[i][j] * x[j] for j in range(i))
    for i in reversed(range(n)): x[i] = (x[i] - sum(A[i][j] * x[j] for j in range(i + 1, n))) / A[i][i]
    return x
A = [[1e-20, 1.0], [1.0, 1.0]]
print("1) 1e-20 x + y = 1 dan x + y = 2 (jawabannya x = 1, y = 1)")
print("   tanpa pivot:", selesai(lu(A, False), [1, 2]), "  dengan pivot:", selesai(lu(A), [1, 2]))

random.seed(3); n = 120
B = [[random.gauss(0, 1) for _ in range(n)] for _ in range(n)]
t = time.perf_counter(); F = lu(B); a = time.perf_counter() - t
t = time.perf_counter()
for _ in range(20): selesai(F, [1.0] * n)
c = (time.perf_counter() - t) / 20
print(f"\n2) {n} persamaan: memfaktorkan lebih dari 10 kali lebih lama daripada satu ruas kanan baru? {'ya' if a > 10 * c else 'tidak'}")

print("\n3) Matriks Hilbert: jawaban seharusnya semua 1")
for n in (4, 8, 12):
    H = [[1 / (i + j + 1) for j in range(n)] for i in range(n)]; b = [sum(r) for r in H]; F = lu(H)
    x = selesai(F, b); sisa = max(abs(sum(p * q for p, q in zip(r, x)) - v) for r, v in zip(H, b))
    inv = [selesai(F, [float(i == k) for i in range(n)]) for k in range(n)]
    kond = max(sum(map(abs, r)) for r in H) * max(sum(abs(inv[k][i]) for k in range(n)) for i in range(n))
    print(f"   n = {n:>2}: kondisi {kond:.0e}, sisa {sisa:.0e}, galat x terbesar {max(abs(v - 1) for v in x):.0e}")

N = 20
def panas(cara, w=1.0, tol=1e-6):
    T = [[0.0] * (N + 2) for _ in range(N + 2)]; T[0] = [100.0] * (N + 2)
    for k in range(1, 5000):
        L = [r[:] for r in T] if cara == "Jacobi" else T; beda = 0
        for i in range(1, N + 1):
            for j in range(1, N + 1):
                v = T[i][j] + w * ((L[i - 1][j] + L[i + 1][j] + L[i][j - 1] + L[i][j + 1]) / 4 - T[i][j])
                beda = max(beda, abs(v - T[i][j])); T[i][j] = v
        if beda < tol: return k, T[N // 2][N // 2]
print(f"\n4) Suhu pelat, {N * N} persamaan yang 99% isinya nol")
for nama, c, w in (("Jacobi", "Jacobi", 1), ("Gauss-Seidel", "GS", 1), ("SOR w=1,75", "GS", 1.75)):
    k, v = panas(c, w); print(f"   {nama:<13} {k:>4} putaran, suhu tengah {v:.3f}")`
  },

  output: `1) 1e-20 x + y = 1 dan x + y = 2 (jawabannya x = 1, y = 1)
   tanpa pivot: [0.0, 1.0]   dengan pivot: [1.0, 1.0]

2) 120 persamaan: memfaktorkan lebih dari 10 kali lebih lama daripada satu ruas kanan baru? ya

3) Matriks Hilbert: jawaban seharusnya semua 1
   n =  4: kondisi 3e+04, sisa 0e+00, galat x terbesar 2e-13
   n =  8: kondisi 3e+10, sisa 1e-16, galat x terbesar 2e-07
   n = 12: kondisi 4e+16, sisa 2e-16, galat x terbesar 8e-02

4) Suhu pelat, 400 persamaan yang 99% isinya nol
   Jacobi        1160 putaran, suhu tengah 26.981
   Gauss-Seidel   607 putaran, suhu tengah 26.981
   SOR w=1,75      66 putaran, suhu tengah 26.981`,

  proyek: [
    {
      nama: 'Porsi makan yang jawabannya negatif (Aljabar Linear, tugas kelompok)',
      isi: `Kelompokku pernah menghitung porsi nasi, ayam, dan alpukat supaya memenuhi 130 g karbohidrat, 80 g protein, dan 50 g lemak, dengan invers matriks.

Matriks 3 × 3 itu kecil dan sehat, sehingga invers memberi jawaban yang benar. Tetapi halaman ini memberi dua pertanyaan yang dulu tidak kami ajukan.

Pertama: **seberapa peka** jawabannya? Kandungan gizi di tabel hanyalah rata-rata, dan bisa meleset 10%. Kalau bilangan kondisinya 5, porsinya bisa meleset sampai 50%. Menulis "237,41 gram" menjadi tidak jujur.

Kedua: apa yang terjadi kalau bahannya mirip satu sama lain, misalnya nasi putih dan nasi merah? Barisnya hampir sejajar, κ melonjak, dan jawabannya bisa menjadi "makan 900 gram nasi putih dan **minus** 700 gram nasi merah". Secara matematika benar. Masalahnya ada di pertanyaannya, bukan di hitungannya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menghitung invers lalu mengalikannya dengan b.', kenapa: 'Tiga kali lebih mahal dan kurang teliti.', benar: 'Selesaikan langsung dengan LU.' },
    { salah: 'Percaya karena sisanya kecil.', kenapa: 'Pada matriks rapuh sisa 10⁻¹⁶ bisa menyertai jawaban yang salah total.', benar: 'Hitung bilangan kondisinya.' },
    { salah: 'Menilai kerapuhan dari determinan.', kenapa: 'Determinan berubah hanya karena satuan.', benar: 'Pakai bilangan kondisi.' },
    { salah: 'Memakai Jacobi untuk matriks yang tidak dominan diagonal.', kenapa: 'Bisa meledak.', benar: 'Periksa dulu, atau pakai LU.' }
  ],

  analogi: `Bayangkan **menentukan posisi dari dua mercusuar**.

Kalau kedua mercusuar terlihat di arah yang sangat berbeda (utara dan timur), dua garis arahnya berpotongan tajam. Kompas yang meleset satu derajat hanya menggeser posisimu sedikit.

Kalau keduanya hampir searah, garisnya hampir sejajar. Meleset satu derajat bisa memindahkanmu puluhan kilometer. Tidak ada kompas yang lebih mahal yang bisa menolong. Cari mercusuar **lain**.`,

  latihan: [
    'Selesaikan dengan pivot: 2x + y = 5 dan 4x − 6y = −2.',
    'Matriks [[1, 1], [1, 1,0001]]. Selesaikan untuk b = (2; 2,0001) dan b = (2; 2,0002). Apa kesimpulanmu?',
    'Lakukan dua putaran Gauss–Seidel dari nol untuk 4x + y = 9 dan x + 3y = 5.',
    'Tulis penyelesai matriks tiga diagonal (algoritma Thomas) dan bandingkan jumlah operasinya dengan Gauss.',
    'Simulator rangkaian harus menyelesaikan 10.000 simpul sebanyak 1.000 langkah waktu, dan matriksnya tidak berubah. Susun strateginya dan hitung kira-kira penghematannya.'
  ],
  kunci: [
    {
      petunjuk: 'Yang terbesar di kolom pertama adalah 4, jadi baris kedua naik.',
      jawab: `4x − 6y = −2. Pengali 0,5: baris lain menjadi 4y = 6, jadi y = **1,5**

x = (−2 + 9)/4 = **1,75**

Periksa: 3,5 + 1,5 = 5 ✓`
    },
    {
      petunjuk: 'Kurangkan kedua baris.',
      jawab: `b = (2; 2,0001): 0,0001y = 0,0001, jadi y = 1 dan x = **1**

b = (2; 2,0002): y = 2 dan x = **0**

Data berubah 0,005%, jawabannya berubah **100%**. Bilangan kondisinya sekitar 40.000. Kalau angka itu berasal dari pengukuran, jawabannya tidak bermakna.`
    },
    {
      petunjuk: 'x = (9 − y)/4 dan y = (5 − x)/3, langsung memakai nilai baru.',
      jawab: `Putaran 1: x = 2,25, y = (5 − 2,25)/3 = 0,917

Putaran 2: x = (9 − 0,917)/4 = **2,021**, y = (5 − 2,021)/3 = **0,993**

Menuju (2, 1).`
    },
    {
      petunjuk: 'Setiap baris hanya punya satu tetangga di kiri dan kanan.',
      bahasa: 'python',
      kode: `def thomas(a, b, c, d):                        # a: bawah, b: diagonal, c: atas, d: ruas kanan
    n = len(b); c, d = c[:], d[:]; hitung = 0
    c[0] /= b[0]; d[0] /= b[0]
    for i in range(1, n):
        m = b[i] - a[i] * c[i - 1]
        if i < n - 1: c[i] /= m
        d[i] = (d[i] - a[i] * d[i - 1]) / m; hitung += 8
    for i in range(n - 2, -1, -1): d[i] -= c[i] * d[i + 1]
    return d, hitung
# suhu batang: ujung kiri 100, ujung kanan 20, dipanaskan merata di dalam
n = 9
a = [0.0] + [-1.0] * (n - 1); b = [2.0] * n; c = [-1.0] * (n - 1) + [0.0]
d = [3.0] * n; d[0] += 100; d[-1] += 20
x, h = thomas(a, b, c, d)
print("suhu:", [round(v, 1) for v in x])
print("sisa terbesar:", f"{max(abs(2 * x[i] - (x[i - 1] if i else 100) - (x[i + 1] if i < n - 1 else 20) - 3) for i in range(n)):.0e}")
for n in (100, 10000, 1000000):
    print(f"n = {n:>9,}: Thomas {8 * n:>10,} operasi, Gauss {2 * n ** 3 // 3:.1e}")`,
      keluaran: `suhu: [105.5, 108.0, 107.5, 104.0, 97.5, 88.0, 75.5, 60.0, 41.5]
sisa terbesar: 1e-14
n =       100: Thomas        800 operasi, Gauss 6.7e+05
n =    10,000: Thomas     80,000 operasi, Gauss 6.7e+11
n = 1,000,000: Thomas  8,000,000 operasi, Gauss 6.7e+17`,
      catatan: 'Mengenali **bentuk** matriks sering lebih berharga daripada komputer yang lebih cepat. Untuk sejuta titik, bedanya bukan dua kali, melainkan delapan puluh miliar kali.'
    },
    {
      petunjuk: 'Matriksnya sama, hanya ruas kanannya yang berubah.',
      jawab: `**Strategi**: faktorkan LU **sekali**, lalu 1.000 kali substitusi. Karena rangkaian menghasilkan matriks jarang, pakai LU jarang dengan pengurutan simpul supaya isian barunya sedikit.

Hitungan kasar (matriks penuh):

- Naif: 1.000 × ⅔ × 10¹² = 6,7 × 10¹⁴ operasi. Sekitar 2 hari pada 4 miliar per detik
- LU sekali: 6,7 × 10¹¹ + 1.000 × 2 × 10⁸ = 8,7 × 10¹¹. Sekitar **3,5 menit**

Dengan LU jarang: rata-rata 5 isian per baris membuatnya selesai dalam hitungan **detik**.

Kalau langkah waktunya berubah atau ada dioda, matriksnya ikut berubah. Itu sebabnya simulator rangkaian berusaha mempertahankan langkah yang sama selama mungkin.`
    }
  ]
});

TOPICS.push({
  id: 'num-interpolasi',
  judul: 'Interpolasi: Lagrange, Newton & Spline',
  kategori: 'numerik',
  tag: ['interpolasi', 'Lagrange', 'selisih terbagi', 'spline kubik', 'Runge', 'Chebyshev', 'tabel pencarian', 'ekstrapolasi'],
  ringkas: 'Kamu punya beberapa titik dan butuh nilai di antaranya. Menggambar kurva yang melewati semuanya ternyata mudah, dan kadang berbahaya.',

  fungsi: `**Mengisi nilai di antara data yang diketahui, dengan mulus dan tanpa mengarang.**

Terpakai di:

- **Tabel sensor**: termistor, termokopel
- **Animasi**: gerakan di antara dua kunci
- **Font dan gambar vektor**
- **Memperbesar** gambar dan suara`,

  feynman: {
    inti: `Suhu jam 8 adalah 26°, jam 10 adalah 30°. Berapa jam 9? Kamu menjawab 28° tanpa berpikir. Itulah interpolasi lurus.

Kalau titiknya lebih banyak, kamu ingin kurva yang mulus. Dua titik menentukan garis, tiga titik parabola, sepuluh titik polinom berderajat sembilan. Selalu ada **tepat satu** polinom yang melewati semuanya.

Tetapi polinom berderajat tinggi itu liar. Ia memang melewati setiap titik, namun **bergoyang hebat** di antaranya, terutama di pinggir. Makin banyak titik, makin parah.

Jalan keluarnya datang dari tukang kapal. Mereka membengkokkan bilah kayu lentur di antara paku-paku. Kayunya melengkung halus dan tidak pernah bergoyang berlebihan. Kayu itu bernama **spline**, dan versinya di komputer adalah potongan-potongan kubik yang disambung mulus.`,
    istilah: [
      { awam: 'mengisi di antara data', teknis: 'interpolasi' },
      { awam: 'menebak di luar data', teknis: 'ekstrapolasi' },
      { awam: 'kurva melewati semua titik dalam satu rumus', teknis: 'polinom interpolasi' },
      { awam: 'potongan kubik yang disambung mulus', teknis: 'spline kubik' },
      { awam: 'goyangan liar di pinggir', teknis: 'gejala Runge' }
    ],
    uji: [
      'Kenapa ekstrapolasi jauh lebih berbahaya daripada interpolasi?',
      'Kenapa spline memakai kubik, bukan kuadrat?',
      'Kapan interpolasi lurus justru lebih baik?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membangun interpolasi dari tabel, memilih jenisnya, dan mengukur galatnya sebelum dipakai.',
    alat: ['Tabel data sensor', 'Python'],
    langkah: [
      { judul: 'Gambar datanya', isi: 'Mulus, bersudut, atau berderau?' },
      { judul: 'Kalau berderau, berhenti', isi: 'Interpolasi bukan alatnya. Pakai regresi.' },
      { judul: 'Pilih jenisnya', isi: 'Lurus kalau rapat, spline kalau butuh mulus, polinom hanya untuk 3–5 titik.' },
      { judul: 'Sembunyikan satu titik', isi: 'Interpolasi tanpanya, lalu bandingkan. Itulah galatmu.' },
      { judul: 'Batasi masukannya', isi: 'Di luar jangkauan data, tolak atau tandai.' }
    ],
    cek: [
      'Tidak ada polinom berderajat di atas 5 pada titik berjarak sama',
      'Perilaku di luar jangkauan ditentukan, bukan dibiarkan',
      'Titik x tidak ada yang kembar'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: spline kubik dari satu sistem tiga diagonal',

  konsep: `
**Lagrange**

\`P(x) = Σ yᵢ · Lᵢ(x)\`, dengan \`Lᵢ(x) = Π (x − xⱼ)/(xᵢ − xⱼ)\` untuk j ≠ i

Setiap Lᵢ bernilai 1 di titiknya sendiri dan 0 di semua titik lain. Mudah dipahami, tetapi menambah satu titik berarti menghitung ulang semuanya.

**Newton (selisih terbagi)**

\`P(x) = a₀ + a₁(x − x₀) + a₂(x − x₀)(x − x₁) + …\`

Hasilnya polinom yang **sama persis**, tetapi titik baru hanya menambah satu suku.

**Galat**: \`|f(x) − P(x)| ≤ max|f⁽ⁿ⁺¹⁾|/(n+1)! · |Π(x − xᵢ)|\`

Hasil kali di belakang itu besar di pinggir. Itulah asal gejala Runge. Obatnya: letakkan titiknya lebih rapat di pinggir (**titik Chebyshev**), atau pakai spline.

**Spline kubik**: satu polinom kubik untuk setiap potongan, dengan syarat

- melewati kedua titiknya
- kemiringan di sambungan sama
- kelengkungan di sambungan sama

Syarat itu memberi sistem **tiga diagonal**, diselesaikan dalam O(n). Kubik adalah derajat terendah yang bisa memenuhi semuanya, dan ia meminimalkan total kelengkungan. Persis seperti kayu.

| Jenis | Mulus | Bergoyang | Pakai untuk |
|---|---|---|---|
| Lurus | tidak | tidak pernah | tabel rapat, mikrokontroler |
| Polinom | sangat | liar kalau banyak titik | 3–5 titik |
| Spline kubik | sampai kelengkungan | sedikit | grafik, gerakan |
| PCHIP | sampai kemiringan | tidak pernah lewat data | data yang harus tetap naik |

**Ekstrapolasi**: di luar data, tidak ada yang mengikat kurvanya. Polinom berderajat n tumbuh seperti xⁿ.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def spline(x, y):
    n = len(x) - 1
    h = [x[i + 1] - x[i] for i in range(n)]
    m = [0.0] * (n + 1)                                     # kelengkungan di setiap titik; ujungnya 0
    b, d = [0.0] * (n + 1), [0.0] * (n + 1)
    for i in range(1, n):                                    # maju: hapus bagian bawah
        r = 6 * ((y[i + 1] - y[i]) / h[i] - (y[i] - y[i - 1]) / h[i - 1])
        k = h[i - 1] / b[i - 1] if i > 1 else 0
        b[i] = 2 * (h[i - 1] + h[i]) - k * h[i - 1]
        d[i] = r - k * d[i - 1]
    for i in range(n - 1, 0, -1): m[i] = (d[i] - h[i] * m[i + 1]) / b[i]     # mundur
    return m`,
      penjelasan: `
Yang dicari bukan koefisien polinomnya, melainkan **kelengkungan** di setiap titik (\`m\`). Kalau kelengkungan di kedua ujung potongan diketahui, bentuk kubiknya sudah pasti.

\`r\` adalah perubahan kemiringan data di titik itu, dikali 6. Kalau datanya lurus, r = 0 dan tidak ada kelengkungan.

Ujungnya diberi kelengkungan nol (*natural spline*), seperti bilah kayu yang ujungnya dibiarkan bebas.
`
    }
  ],

  kode: {
    python: String.raw`# Lagrange, gejala Runge, titik Chebyshev, spline, sensor suhu, dan bahaya ekstrapolasi
import math
def lagrange(X, Y, x):
    return sum(y * math.prod((x - b) / (a - b) for j, b in enumerate(X) if j != i) for i, (a, y) in enumerate(zip(X, Y)))
def spline(x, y):
    n = len(x) - 1; h = [x[i + 1] - x[i] for i in range(n)]; m, b, d = [0.0] * (n + 1), [0.0] * (n + 1), [0.0] * (n + 1)
    for i in range(1, n):
        r = 6 * ((y[i + 1] - y[i]) / h[i] - (y[i] - y[i - 1]) / h[i - 1]); k = h[i - 1] / b[i - 1] if i > 1 else 0
        b[i] = 2 * (h[i - 1] + h[i]) - k * h[i - 1]; d[i] = r - k * d[i - 1]
    for i in range(n - 1, 0, -1): m[i] = (d[i] - h[i] * m[i + 1]) / b[i]
    def f(t):
        i = min(max(sum(v <= t for v in x) - 1, 0), n - 1); a, c = x[i + 1] - t, t - x[i]
        return (m[i] * a ** 3 + m[i + 1] * c ** 3) / (6 * h[i]) + (y[i] / h[i] - m[i] * h[i] / 6) * a + (y[i + 1] / h[i] - m[i + 1] * h[i] / 6) * c
    return f
def lurus(x, y):
    def f(t): i = min(max(sum(v <= t for v in x) - 1, 0), len(x) - 2); return y[i] + (y[i + 1] - y[i]) * (t - x[i]) / (x[i + 1] - x[i])
    return f
R = lambda x: 1 / (1 + 25 * x * x)
uji = [i / 500 - 1 for i in range(1001)]
gal = lambda f: max(abs(f(t) - R(t)) for t in uji)
print("1) Fungsi Runge 1/(1 + 25x^2): galat terbesar")
print("   titik   polinom rata   polinom Chebyshev   lurus    spline")
for n in (5, 11, 21):
    X = [-1 + 2 * i / (n - 1) for i in range(n)]; C = [math.cos((2 * i + 1) * math.pi / (2 * n)) for i in range(n)]
    print(f"   {n:>4} {gal(lambda t: lagrange(X, list(map(R, X)), t)):12.3f} {gal(lambda t: lagrange(C, list(map(R, C)), t)):17.3f} {gal(lurus(X, list(map(R, X)))):12.4f} {gal(spline(X, list(map(R, X)))):9.4f}")

print("\n2) Termistor NTC 10k: tabel 6 titik, tebak suhu di antaranya")
suhu = [0, 20, 40, 60, 80, 100]; ohm = lambda c: 10000 * math.exp(3950 * (1 / (c + 273.15) - 1 / 298.15))
kunci = [-math.log(ohm(c)) for c in suhu]
for nama, X, u in (("lurus terhadap hambatan", [-ohm(c) for c in suhu], lambda c: -ohm(c)), ("lurus terhadap ln(hambatan)", kunci, lambda c: -math.log(ohm(c)))):
    f = lurus(X, suhu); print(f"   {nama:<30} galat terbesar {max(abs(f(u(c / 2)) - c / 2) for c in range(201)):.2f} derajat")
f = spline(kunci, suhu); print(f"   {'spline terhadap ln(hambatan)':<30} galat terbesar {max(abs(f(-math.log(ohm(c / 2))) - c / 2) for c in range(201)):.2f} derajat")

print("\n3) Memakai data jam 6-14 untuk menebak jam lain")
J, T = [6, 8, 10, 12, 14], [23, 26, 30, 32.5, 33]
for j in (9, 13, 16, 20): print(f"   jam {j:>2}: polinom {lagrange(J, T, j):7.1f} derajat {'(di dalam data)' if j <= 14 else '<- ekstrapolasi'}")`
  },

  output: `1) Fungsi Runge 1/(1 + 25x^2): galat terbesar
   titik   polinom rata   polinom Chebyshev   lurus    spline
      5        0.438             0.402       0.1802    0.2793
     11        1.916             0.109       0.0674    0.0220
     21       59.768             0.015       0.0418    0.0032

2) Termistor NTC 10k: tabel 6 titik, tebak suhu di antaranya
   lurus terhadap hambatan        galat terbesar 2.78 derajat
   lurus terhadap ln(hambatan)    galat terbesar 0.35 derajat
   spline terhadap ln(hambatan)   galat terbesar 0.12 derajat

3) Memakai data jam 6-14 untuk menebak jam lain
   jam  9: polinom    28.1 derajat (di dalam data)
   jam 13: polinom    33.0 derajat (di dalam data)
   jam 16: polinom    33.0 derajat <- ekstrapolasi
   jam 20: polinom    47.5 derajat <- ekstrapolasi`,

  proyek: [
    {
      nama: 'Suhu GPU di antara dua catatan (skrip pemantau laptop, Oktober 2026)',
      isi: `Skrip pemantau laptopku mencatat suhu kira-kira setiap satu detik. Dalam satu rekaman 2.188 baris, **83%** suhu GPU-nya sama dengan baris sebelumnya. Seandainya yang dicatat hanya saat suhunya berubah 2 derajat, cukup **73 baris**.

Menyusun kembali grafiknya dari 73 titik adalah interpolasi, dan pilihannya penting. Spline akan terlihat indah, tetapi bisa **melewati** nilai yang pernah tercatat: di puncak 86°, kurvanya mungkin naik ke 86,7°. Seseorang yang membaca grafik itu akan mengira suhu itu pernah terjadi.

Untuk laporan suhu maksimum, garis lurus lebih jujur, karena tidak pernah keluar dari data. Untuk animasi, spline lebih enak dilihat. Interpolasi selalu menambahkan sesuatu yang **tidak diukur**, jadi pilihlah tambahan yang tidak menyesatkan pembacanya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Polinom derajat tinggi melewati semua titik.', kenapa: 'Bergoyang liar di pinggir.', benar: 'Spline, atau titik Chebyshev.' },
    { salah: 'Menginterpolasi data yang berderau.', kenapa: 'Kurvanya mengikuti derau dengan setia.', benar: 'Pakai regresi.' },
    { salah: 'Mengekstrapolasi tren enam bulan menjadi lima tahun.', kenapa: 'Tidak ada data yang menahannya.', benar: 'Beri batas, dan nyatakan ketidakpastiannya.' },
    { salah: 'Menginterpolasi sudut 350° ke 10° secara biasa.', kenapa: 'Berputar balik lewat 180°.', benar: 'Ambil selisih terpendek di lingkaran.' }
  ],

  analogi: `Bayangkan **menggambar jalur pendakian dari lima foto**.

Kamu tahu di mana pendakinya pada lima waktu. Garis lurus di antaranya masuk akal walaupun kaku. Spline seperti jalan setapak yang melengkung wajar.

Polinom berderajat tinggi melewati kelima tempat itu juga, tetapi di antaranya ia melompat ke jurang dan kembali. "Kan semua fotonya cocok?" Benar. Tetapi tidak ada pendaki yang berjalan seperti itu.`,

  latihan: [
    'Dengan Lagrange, cari polinom melewati (0, 1), (1, 3), (2, 7), lalu hitung di x = 1,5.',
    'Susun tabel selisih terbagi untuk data yang sama ditambah (3, 13). Apa yang istimewa?',
    'Tabel punya jarak antar-titik 0,1 dan fungsinya sin x. Berapa galat terbesar interpolasi lurusnya? (Batasnya h²/8 · max|f″|.)',
    'Tulis fungsi tabel pencarian untuk mikrokontroler yang hanya memakai bilangan bulat, lengkap dengan perilaku di luar jangkauan.',
    'Animasi memindahkan kotak lewat lima kunci posisi. Bandingkan hasil interpolasi lurus, spline, dan PCHIP dari kacamata penonton, dan pilih untuk: bola memantul, kamera, dan bilah kemajuan.'
  ],
  kunci: [
    {
      petunjuk: 'Susun ketiga L-nya, atau tebak bentuknya.',
      jawab: `P(x) = 1·(x−1)(x−2)/2 + 3·x(x−2)/(−1) + 7·x(x−1)/2

Disederhanakan: **x² + x + 1**

P(1,5) = 2,25 + 1,5 + 1 = **4,75**`
    },
    {
      petunjuk: 'Bagi selisih y dengan selisih x, lalu ulangi.',
      jawab: `| x | y | orde 1 | orde 2 | orde 3 |
|---|---|---|---|---|
| 0 | 1 | 2 | 1 | 0 |
| 1 | 3 | 4 | 1 | |
| 2 | 7 | 6 | | |
| 3 | 13 | | | |

Orde 3-nya **nol**: titik keempat sudah berada di parabola yang sama. Tabel ini memberi tahu derajat polinomnya secara gratis.`
    },
    {
      petunjuk: 'h²/8 dikali turunan kedua terbesar.',
      jawab: `0,01/8 × 1 = **0,00125**

Dengan jarak 0,01: 0,0000125. Sepuluh kali lebih rapat berarti seratus kali lebih teliti.`
    },
    {
      petunjuk: 'Kalikan dulu, baru bagi, supaya pecahannya tidak hilang.',
      bahasa: 'python',
      kode: `TABEL = [(120, 1000), (310, 800), (640, 600), (1250, 400), (2210, 200), (3300, 0)]     # nilai ADC, suhu x10
def suhu_x10(adc):
    if adc < TABEL[0][0]: return None            # kabel hubung singkat atau di luar jangkauan
    if adc > TABEL[-1][0]: return None           # kabel putus
    lo, hi = 0, len(TABEL) - 1
    while hi - lo > 1:
        t = (lo + hi) // 2
        if TABEL[t][0] <= adc: lo = t
        else: hi = t
    x0, y0 = TABEL[lo]; x1, y1 = TABEL[hi]
    d = x1 - x0
    return y0 - ((y0 - y1) * (adc - x0) + d // 2) // d       # + d // 2: dibulatkan ke terdekat
for adc in (50, 120, 450, 640, 1000, 2900, 3300, 4095):
    s = suhu_x10(adc)
    print(f"ADC {adc:>4} -> " + ("GALAT SENSOR" if s is None else f"{s // 10},{s % 10} derajat"))`,
      keluaran: `ADC   50 -> GALAT SENSOR
ADC  120 -> 100,0 derajat
ADC  450 -> 71,5 derajat
ADC  640 -> 60,0 derajat
ADC 1000 -> 48,2 derajat
ADC 2900 -> 7,3 derajat
ADC 3300 -> 0,0 derajat
ADC 4095 -> GALAT SENSOR`,
      catatan: `Mengembalikan \`None\` di luar tabel lebih aman daripada menempelkan nilai ujungnya. Sensor yang kabelnya putus akan terbaca "0 derajat" selamanya, dan pemanasnya akan menyala tanpa henti.`
    },
    {
      petunjuk: 'Tanyakan: bolehkah kurvanya melewati kunci?',
      jawab: `| Animasi | Pilihan | Alasan |
|---|---|---|
| Bola memantul | lurus atau kurva per potongan dengan sudut di lantai | saat memantul, kecepatannya memang patah |
| Kamera | spline | mata peka terhadap perubahan kecepatan mendadak |
| Bilah kemajuan | PCHIP atau lurus | tidak boleh mundur atau melewati 100% |

Spline pada bola akan membuatnya **menembus lantai** sedikit, karena kelengkungannya dipaksa mulus. Kemulusan bukan selalu kebajikan. Ia adalah asumsi tentang benda yang digambar.`
    }
  ]
});

TOPICS.push({
  id: 'num-regresi',
  judul: 'Mencocokkan Kurva: Kuadrat Terkecil & Data yang Berderau',
  kategori: 'numerik',
  tag: ['regresi', 'kuadrat terkecil', 'persamaan normal', 'polinom', 'eksponensial', 'pencilan', 'overfitting', 'Gauss-Newton'],
  ringkas: 'Kalau datanya bergoyang, jangan paksa kurvanya melewati semua titik. Cari kurva yang paling sedikit salahnya.',

  fungsi: `**Menemukan hukum sederhana di balik pengukuran yang kotor.**

Terpakai di:

- **Kalibrasi sensor**
- **Tetapan waktu** pendingin, baterai, dan motor dari rekaman
- **Memperkirakan** beban server
- **Karakterisasi** komponen elektronik`,

  feynman: {
    inti: `Kamu mengukur pertambahan panjang pegas untuk enam beban. Titiknya hampir segaris, tetapi tidak tepat. Tanganmu gemetar, penggarisnya tebal.

Interpolasi akan membuat kurva berkelok yang melewati semuanya, termasuk gemetarnya. Bukan itu yang kamu inginkan. Kamu ingin **satu garis lurus** yang mewakili pegasnya.

Garis yang mana? Untuk setiap garis, ukur jarak tegak dari setiap titik. Kuadratkan supaya yang besar dihukum lebih berat dan tandanya hilang. Jumlahkan. Garis dengan jumlah terkecil menang. Itulah **kuadrat terkecil**.

Cara yang sama berlaku untuk parabola, kurva yang meluruh, atau rumus apa pun. Yang berubah hanya berapa tombol yang boleh diputar. Tetapi hati-hati: terlalu banyak tombol, dan kamu kembali mencocokkan gemetarnya.`,
    istilah: [
      { awam: 'jarak dari kurva ke titik', teknis: 'residu' },
      { awam: 'memperkecil jumlah kuadrat jarak', teknis: 'kuadrat terkecil' },
      { awam: 'sistem linear untuk mencarinya', teknis: 'persamaan normal' },
      { awam: 'tombol terlalu banyak', teknis: 'overfitting' },
      { awam: 'satu titik yang sangat menyimpang', teknis: 'pencilan (outlier)' }
    ],
    uji: [
      'Kenapa dikuadratkan, bukan dimutlakkan?',
      'Kenapa R² yang tinggi tidak membuktikan rumusnya benar?',
      'Kenapa grafik residu lebih jujur daripada R²?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mencocokkan garis, polinom, dan kurva eksponensial, lalu memeriksa apakah modelnya masuk akal.',
    alat: ['Data pengukuran sendiri', 'Python'],
    langkah: [
      { judul: 'Pilih rumusnya dari fisikanya', isi: 'Bukan dari bentuk grafiknya.' },
      { judul: 'Luruskan kalau bisa', isi: 'y = a·e^(bx) menjadi ln y = ln a + bx.' },
      { judul: 'Cocokkan', isi: 'Selesaikan persamaan normalnya.' },
      { judul: 'Gambar residunya', isi: 'Harus acak. Kalau melengkung, rumusnya kurang.' },
      { judul: 'Uji dengan data yang disembunyikan', isi: 'Galatnya tidak boleh jauh lebih besar.' }
    ],
    cek: [
      'Satuan setiap tetapan ditulis dan masuk akal',
      'Pencilan diselidiki sebelum dibuang',
      'Jumlah titik jauh lebih banyak daripada jumlah tetapan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: satu fungsi untuk semua rumus yang linear',

  konsep: `
**Garis lurus** \`y = a + bx\`

\`b = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)²\`, dan \`a = ȳ − b·x̄\`

(Arti statistik dan ujinya ada di Probabilitas & Statistika.)

**Bentuk umum**: kalau rumusnya jumlah dari fungsi yang diketahui, \`y = Σ cₖ·φₖ(x)\`, susun matriks A dengan kolom φₖ(xᵢ):

\`(AᵀA)·c = Aᵀy\`

Ini disebut **linear** karena cₖ muncul lurus, walaupun kurvanya melengkung. Polinom, sinus dengan frekuensi yang diketahui, dan ln x semuanya termasuk.

**Diluruskan dulu**

| Rumus | Dijadikan |
|---|---|
| y = a·e^(bx) | ln y terhadap x |
| y = a·x^b | ln y terhadap ln x |
| y = x/(a + bx) | 1/y terhadap 1/x |

Akibat sampingannya: bobotnya berubah. Titik yang kecil menjadi terlalu berpengaruh. Untuk hasil terbaik, pakai hasilnya sebagai tebakan awal **Gauss–Newton**.

**Tidak linear**: \`y = T₀ + A(1 − e^(−t/τ))\`. Turunkan terhadap setiap tetapan, selesaikan sistem linear untuk koreksinya, lalu ulangi. Levenberg–Marquardt menambahkan rem supaya tidak melompat terlalu jauh.

**Terlalu banyak tombol**: derajat 9 pada 10 titik memberi galat **nol** dan tidak berguna. Bandingkan galat pada data yang tidak ikut dicocokkan.

**Pencilan**: satu titik yang menyimpang 10 kali memberi hukuman 100 kali. Pilihan: Huber (kuadrat di dekat, lurus di jauh), atau RANSAC (coba banyak bagian kecil, pilih yang paling disepakati).

**Bilangan kondisi AᵀA adalah kuadrat dari A**. Untuk polinom berderajat tinggi, pusatkan dan skalakan x dulu, atau pakai dekomposisi QR.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def cocokkan(x, y, fungsi):
    """fungsi: daftar bahan, misalnya [lambda t: 1, lambda t: t, lambda t: t * t]"""
    n = len(fungsi)
    M = [[sum(f(t) * g(t) for t in x) for g in fungsi] + [sum(f(t) * v for t, v in zip(x, y))] for f in fungsi]
    for k in range(n):                                          # Gauss-Jordan dengan pivot
        p = max(range(k, n), key=lambda i: abs(M[i][k])); M[k], M[p] = M[p], M[k]
        M[k] = [v / M[k][k] for v in M[k]]
        for i in range(n):
            if i != k: M[i] = [a - M[i][k] * b for a, b in zip(M[i], M[k])]
    return [r[-1] for r in M]`,
      penjelasan: `
Baris \`M = ...\` adalah persamaan normal: setiap isinya jumlah hasil kali dua bahan di semua titik data. Data seribu titik dengan tiga bahan tetap hanya menghasilkan sistem **3 × 3**.

\`fungsi\` berisi bahan apa saja. Untuk garis: satu dan t. Untuk siklus harian: satu, sin(2πt/24), dan cos(2πt/24). Kodenya tidak berubah.

Yang **tidak** bisa: e^(−t/τ) dengan τ yang belum diketahui. τ tersembunyi di dalam fungsi, tidak muncul sebagai pengali. Itulah garis batas antara linear dan tidak linear.
`
    }
  ],

  kode: {
    python: String.raw`# Pegas, terlalu banyak tombol, tetapan waktu dari rekaman, pencilan, dan siklus harian
import math, random
random.seed(12)
def cocok(x, y, F, w=None):
    n = len(F); w = w or [1] * len(x)
    M = [[sum(c * f(t) * g(t) for c, t in zip(w, x)) for g in F] + [sum(c * f(t) * v for c, t, v in zip(w, x, y))] for f in F]
    for k in range(n):
        p = max(range(k, n), key=lambda i: abs(M[i][k])); M[k], M[p] = M[p], M[k]; M[k] = [v / M[k][k] for v in M[k]]
        for i in range(n):
            if i != k: M[i] = [a - M[i][k] * b for a, b in zip(M[i], M[k])]
    return [r[-1] for r in M]
satu, t1 = (lambda t: 1), (lambda t: t)
beban = [1, 2, 3, 4, 5, 6]; mm = [4.1, 7.8, 12.3, 15.9, 20.2, 23.8]
a, b = cocok(beban, mm, [satu, t1]); print(f"1) Pegas: panjang = {a:.2f} + {b:.2f} x beban, kekakuan {1000 / b:.0f} N/m")

X = [i / 9 for i in range(10)]; asli = lambda x: math.sin(2.5 * x); Y = [asli(x) + random.gauss(0, 0.05) for x in X]
Xu = [(i + .5) / 100 for i in range(100)]
print("\n2) Sepuluh titik berderau, derajat polinom dinaikkan")
for d in (1, 2, 3, 6, 9):
    F = [lambda t, k=k: (2 * t - 1) ** k for k in range(d + 1)]; c = cocok(X, Y, F); p = lambda t: sum(a * f(t) for a, f in zip(c, F))
    r = lambda P: math.sqrt(sum(v * v for v in P) / len(P))
    print(f"   derajat {d}: galat pada data {r([p(x) - y for x, y in zip(X, Y)]):.4f}, galat sebenarnya {r([p(x) - asli(x) for x in Xu]):.4f}")

t = [i * 10 for i in range(40)]; T = [57 + 29 * (1 - math.exp(-s / 86)) + random.gauss(0, 0.6) for s in t]
print("\n3) Suhu naik 57 -> 86 derajat: Gauss-Newton mencari tetapan waktunya")
p = [50.0, 20.0, 40.0]
for n in range(6):
    J = [(1, 1 - math.exp(-s / p[2]), -p[1] * s / p[2] ** 2 * math.exp(-s / p[2])) for s in t]
    sisa = [v - (p[0] + p[1] * j[1]) for v, j in zip(T, J)]
    if n in (0, 1, 2, 5): print(f"   putaran {n}: awal {p[0]:5.1f}, naik {p[1]:5.1f}, tau {p[2]:5.1f} s, galat {math.sqrt(sum(s * s for s in sisa) / 40):.2f}")
    ix = list(range(40)); p = [a + b for a, b in zip(p, cocok(ix, sisa, [lambda i, k=k: J[i][k] for k in range(3)]))]

x = list(range(20)); y = [2 * v + 3 + random.gauss(0, 0.5) for v in x]; y[17] = 5.0
w = [1.0] * 20; biasa = cocok(x, y, [satu, t1])
for _ in range(20):
    c = cocok(x, y, [satu, t1], w); w = [min(1, 1 / max(1e-9, abs(v - c[0] - c[1] * u))) for u, v in zip(x, y)]
print(f"\n4) Satu sensor macet (seharusnya 3 + 2x): biasa {biasa[0]:.2f} + {biasa[1]:.2f}x, Huber {c[0]:.2f} + {c[1]:.2f}x")

jam = [i * 1.5 for i in range(48)]; S = [27 + 4 * math.cos(2 * math.pi * (j - 14) / 24) + random.gauss(0, 0.8) for j in jam]
c = cocok(jam, S, [satu, lambda j: math.cos(2 * math.pi * j / 24), lambda j: math.sin(2 * math.pi * j / 24)])
print(f"\n5) Suhu harian: rata-rata {c[0]:.1f}, naik turun {math.hypot(c[1], c[2]):.1f}, puncak jam {math.degrees(math.atan2(c[2], c[1])) / 15 % 24:.1f}")`
  },

  output: `1) Pegas: panjang = 0.09 + 3.98 x beban, kekakuan 251 N/m

2) Sepuluh titik berderau, derajat polinom dinaikkan
   derajat 1: galat pada data 0.2638, galat sebenarnya 0.2048
   derajat 2: galat pada data 0.0417, galat sebenarnya 0.0248
   derajat 3: galat pada data 0.0322, galat sebenarnya 0.0229
   derajat 6: galat pada data 0.0308, galat sebenarnya 0.0227
   derajat 9: galat pada data 0.0000, galat sebenarnya 0.0680

3) Suhu naik 57 -> 86 derajat: Gauss-Newton mencari tetapan waktunya
   putaran 0: awal  50.0, naik  20.0, tau  40.0 s, galat 12.43
   putaran 1: awal  57.6, naik  27.0, tau  79.3 s, galat 0.99
   putaran 2: awal  56.6, naik  29.1, tau  78.5 s, galat 0.52
   putaran 5: awal  56.6, naik  29.1, tau  78.6 s, galat 0.52

4) Satu sensor macet (seharusnya 3 + 2x): biasa 4.72 + 1.66x, Huber 2.95 + 2.01x

5) Suhu harian: rata-rata 27.2, naik turun 3.9, puncak jam 14.2`,

  proyek: [
    {
      nama: 'Berapa tetapan waktu pendingin laptopku? (rekaman laptop, Oktober 2026)',
      isi: `Dari rekaman skrip pemantauku, suhu GPU naik dari 57 ke 86 °C saat beban mulai. Aku menduga ada **dua** tetapan waktu: chip yang cepat dan pipa pendingin yang lambat. Dugaan itu masuk akal secara fisika.

Datanya tidak setuju. Satu tetapan waktu (86 detik) memberi galat **0,64°**. Dua tetapan waktu memberi **0,60°**. Perbaikannya hanya empat perseratus derajat, padahal tombolnya bertambah dua, dan sensornya sendiri hanya melapor dalam derajat bulat.

Jadi aku memakai model yang sederhana. Bukan karena yang rumit salah, melainkan karena datanya **tidak bisa membedakan** keduanya. Kalau suatu saat aku ingin membuktikan ada dua, yang dibutuhkan bukan rumus yang lebih canggih, melainkan rekaman yang lebih rapat pada sepuluh detik pertama.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menilai hanya dari R².', kenapa: 'R² selalu naik setiap kali tombol ditambah.', benar: 'Uji dengan data yang disisihkan, dan lihat residunya.' },
    { salah: 'Memilih polinom karena "cocok".', kenapa: 'Di luar data ia melesat tak masuk akal.', benar: 'Pilih rumus dari fisikanya.' },
    { salah: 'Membuang pencilan tanpa memeriksa.', kenapa: 'Bisa jadi itulah satu-satunya kejadian penting.', benar: 'Cari sebabnya dulu.' },
    { salah: 'Mengambil logaritma data yang mendekati nol.', kenapa: 'Derau kecil menjadi raksasa.', benar: 'Pakai Gauss–Newton pada data aslinya.' }
  ],

  analogi: `Bayangkan **menjahit baju dari ukuran yang agak meleset**.

Penjahit yang patuh membuat baju yang mengikuti **setiap** angka, termasuk salah ukur di bahu kiri. Hasilnya cocok dengan catatannya, dan aneh di badan.

Penjahit yang berpengalaman tahu bentuk tubuh manusia. Ia mencari bentuk wajar yang **paling dekat** dengan semua angka itu. Catatannya tidak ada yang tepat, tetapi bajunya pas.`,

  latihan: [
    'Cocokkan y = a + bx pada (1, 2), (2, 3), (3, 5), (4, 6) dengan tangan.',
    'Data peluruhan: t = 0, 1, 2, 3 memberi 100, 61, 37, 22. Luruskan, lalu cari tetapan waktunya.',
    'Kenapa y = a·sin(bx) tidak bisa diselesaikan dengan persamaan normal, sedangkan y = a·sin(3x) + b·cos(3x) bisa?',
    'Tulis RANSAC untuk garis lurus, dan uji pada data yang 40%-nya sampah.',
    'Data baterai menunjukkan tegangan terhadap sisa energi. Seseorang mencocokkannya dengan polinom derajat 8 dan mendapat R² = 0,9999. Berikan tiga alasan untuk tidak memakainya di produk, dan usulkan gantinya.'
  ],
  kunci: [
    {
      petunjuk: 'Cari rata-ratanya, lalu jumlahkan hasil kali simpangannya.',
      jawab: `x̄ = 2,5 dan ȳ = 4

Σ(x − x̄)(y − ȳ) = 3 + 0,5 + 0,5 + 3 = 7. Σ(x − x̄)² = 5

b = **1,4** dan a = 4 − 3,5 = **0,5**`
    },
    {
      petunjuk: 'ln y: 4,605; 4,111; 3,611; 3,091.',
      jawab: `Kemiringan = Σ(t − 1,5)·ln y / 5 = (−1,5 × 4,605 − 0,5 × 4,111 + 0,5 × 3,611 + 1,5 × 3,091)/5 = −2,521/5 = −0,504

τ = 1/0,504 = **1,98**, dan nilai awalnya e^(4,611) = 100,6`
    },
    {
      petunjuk: 'Perhatikan di mana tetapan yang dicari berada.',
      jawab: `Pada a·sin(bx), b berada **di dalam** sinus. Turunannya terhadap b masih mengandung b, sehingga persamaannya tidak linear. Harus diulang dari tebakan awal, dan bisa terjebak di frekuensi yang salah.

Pada a·sin(3x) + b·cos(3x), keduanya hanya **pengali** dari fungsi yang sudah diketahui. Sekali hitung langsung selesai.`
    },
    {
      petunjuk: 'Ambil dua titik acak, hitung garisnya, hitung berapa yang setuju. Ulangi.',
      bahasa: 'python',
      kode: `import random
random.seed(5)
data = []
for i in range(100):
    x = random.uniform(0, 10)
    data.append((x, 1.5 * x + 2 + random.gauss(0, 0.2)) if i % 5 > 1 else (x, random.uniform(0, 25)))
def kecil(d):
    n = len(d); mx = sum(x for x, _ in d) / n; my = sum(y for _, y in d) / n
    b = sum((x - mx) * (y - my) for x, y in d) / sum((x - mx) ** 2 for x, _ in d)
    return my - b * mx, b
def ransac(d, batas=0.6, ulang=60):
    terbaik = []
    for _ in range(ulang):
        (x1, y1), (x2, y2) = random.sample(d, 2)
        if abs(x1 - x2) < 0.5: continue
        b = (y2 - y1) / (x2 - x1); a = y1 - b * x1
        setuju = [p for p in d if abs(p[1] - a - b * p[0]) < batas]
        if len(setuju) > len(terbaik): terbaik = setuju
    return kecil(terbaik), len(terbaik)
print("sebenarnya      : 2.00 + 1.50x, 60 titik baik dari 100")
print("kuadrat terkecil: %.2f + %.2fx" % kecil(data))
(a, b), n = ransac(data); print(f"RANSAC          : {a:.2f} + {b:.2f}x, {n} titik setuju")`,
      keluaran: `sebenarnya      : 2.00 + 1.50x, 60 titik baik dari 100
kuadrat terkecil: 7.32 + 0.79x
RANSAC          : 2.01 + 1.50x, 60 titik setuju`,
      catatan: 'Peluang dua titik acak sama-sama baik: 0,6² = 36%. Setelah 60 percobaan, peluang tidak pernah berhasil hanya 0,64⁶⁰, praktis nol. RANSAC tahan sampah justru karena ia tidak mencoba memuaskan semua orang.'
    },
    {
      petunjuk: 'Pikirkan di luar data, di antara data, dan pada baterai lain.',
      jawab: `1. **Di luar jangkauan** ia melesat. Tegangan sedikit di atas penuh bisa memberi "sisa 340%"
2. **Tidak dijamin turun terus.** Polinom bisa naik sebentar di tengah, sehingga sisa baterai tampak **bertambah** saat dipakai
3. **Tidak tahan perubahan.** Baterai lain, suhu lain, atau umur lain memiliki kurva berbeda, dan delapan koefisien itu tidak punya arti yang bisa disesuaikan

**Gantinya**: tabel 10–15 titik dengan interpolasi PCHIP (dijamin turun terus), satu tabel untuk beberapa suhu, dan nilai di luar jangkauan dipotong ke 0 atau 100%. Lebih baik lagi, gabungkan dengan menghitung muatan yang keluar, seperti dibahas di Dasar Sistem Komputer.`
    }
  ]
});

TOPICS.push({
  id: 'num-integral',
  judul: 'Turunan & Integral Numerik: Simpson, Romberg & Gauss',
  kategori: 'numerik',
  tag: ['integral numerik', 'trapesium', 'Simpson', 'Romberg', 'kuadratur Gauss', 'turunan numerik', 'ekstrapolasi Richardson', 'adaptif'],
  ringkas: 'Luas di bawah kurva bisa dihitung tanpa rumus. Dengan sedikit kecerdikan, lima titik mengalahkan seribu.',

  fungsi: `**Menjumlah dan menurunkan sesuatu yang hanya berupa data atau rumus yang tidak bisa diintegralkan.**

Terpakai di:

- **Energi** dari catatan daya
- **Jarak** dari catatan kecepatan
- **Peluang** di bawah kurva normal
- **Grafika**: cahaya yang datang dari segala arah`,

  feynman: {
    inti: `Berapa luas danau? Bagi menjadi pita-pita tegak dan jumlahkan. Itulah semua integral numerik. Bedanya hanya bentuk **tutup** setiap pita.

Tutup datar: kasar. Tutup miring (**trapesium**): lebih baik. Tutup parabola yang melewati tiga titik (**Simpson**): jauh lebih baik, padahal jumlah titiknya sama.

Lalu ada trik yang indah. Hitung dengan 10 pita, lalu dengan 20 pita. Kamu tahu galatnya seharusnya menjadi seperempat. Dari dua jawaban yang salah itu, kamu bisa menghitung jawaban yang **jauh lebih benar** daripada keduanya. Itulah ekstrapolasi Richardson.

Menurunkan kebalikannya: mengurangkan dua nilai berdekatan. Kelihatannya mudah, tetapi derau kecil menjadi raksasa. **Menjumlah menghaluskan, mengurangkan mengasarkan.**`,
    istilah: [
      { awam: 'tutup pita berbentuk garis miring', teknis: 'aturan trapesium' },
      { awam: 'tutup pita berbentuk parabola', teknis: 'aturan Simpson' },
      { awam: 'memperbaiki dari dua jawaban', teknis: 'ekstrapolasi Richardson' },
      { awam: 'memilih letak titik terbaik', teknis: 'kuadratur Gauss' },
      { awam: 'memperhalus hanya di tempat sulit', teknis: 'adaptif' }
    ],
    uji: [
      'Kenapa Simpson tepat untuk polinom kubik, padahal tutupnya parabola?',
      'Kenapa trapesium luar biasa teliti untuk fungsi periodik?',
      'Kenapa menurunkan data sensor hampir selalu perlu penghalusan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengintegralkan data dan rumus, memperkirakan galatnya sendiri, dan menurunkan data berderau dengan aman.',
    alat: ['Catatan daya atau kecepatan', 'Python'],
    langkah: [
      { judul: 'Data atau rumus?', isi: 'Data berjarak tidak rata: trapesium. Rumus: Simpson atau Gauss.' },
      { judul: 'Hitung dua kali', isi: 'Dengan n dan 2n potongan.' },
      { judul: 'Selisihnya memberi galat', isi: 'Trapesium dibagi 3, Simpson dibagi 15.' },
      { judul: 'Cari titik bermasalah', isi: 'Tak hingga, patah, atau puncak sempit? Potong di sana.' },
      { judul: 'Untuk turunan data', isi: 'Haluskan dulu, atau cocokkan garis di jendela kecil.' }
    ],
    cek: [
      'Satuan hasilnya diperiksa (watt × detik = joule)',
      'Jumlah potongan Simpson genap',
      'Batas tak hingga sudah diganti variabel'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: integral yang tahu di mana harus bekerja keras',

  konsep: `
**Rumus integral** (h = jarak antar-titik)

| Cara | Bobot | Galat |
|---|---|---|
| Titik tengah | h·f(tengah) | O(h²) |
| Trapesium | h/2·(f₀ + 2f₁ + … + fₙ) | O(h²) |
| Simpson | h/3·(f₀ + 4f₁ + 2f₂ + 4f₃ + … + fₙ) | O(h⁴) |
| Gauss n titik | letak dan bobot khusus | tepat sampai derajat 2n − 1 |

**Romberg**: trapesium dengan h, h/2, h/4, …, lalu ekstrapolasi berulang

\`R = (4ᵏ·T(h/2) − T(h))/(4ᵏ − 1)\`

Kolom pertama hasilnya persis Simpson.

**Gauss–Legendre** 3 titik di [−1, 1]: letak 0 dan ±√0,6 dengan bobot 8/9 dan 5/9. Tepat untuk polinom berderajat 5. Karena letaknya bebas dipilih, setiap titik membawa dua kali lebih banyak informasi.

**Adaptif**: hitung satu potongan utuh dan dibelah dua. Kalau bedanya kecil, terima. Kalau tidak, belah lagi hanya di situ.

**Turunan**

| Rumus | Galat |
|---|---|
| (f(x + h) − f(x))/h | O(h) |
| (f(x + h) − f(x − h))/2h | O(h²) |
| (f(x + h) − 2f(x) + f(x − h))/h² | turunan kedua, O(h²) |
| Richardson dari dua sisi | O(h⁴) |

Derau sebesar σ menjadi σ/h pada turunan pertama dan **4σ/h²** pada turunan kedua.

**Diferensiasi otomatis**: bukan numerik, bukan simbolik. Setiap angka membawa turunannya, dan aturan rantai diterapkan di setiap operasi. Tepat sampai ketelitian mesin. PyTorch dan TensorFlow berdiri di atasnya.

**Banyak dimensi**: 10 titik per sumbu di 6 dimensi berarti sejuta titik. Di atas 4 atau 5 dimensi, pakai Monte Carlo.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def adaptif(f, a, b, tol):
    def simpson(a, b): return (b - a) / 6 * (f(a) + 4 * f((a + b) / 2) + f(b))
    def bagi(a, b, utuh, tol):
        c = (a + b) / 2
        kiri, kanan = simpson(a, c), simpson(c, b)
        beda = kiri + kanan - utuh
        if abs(beda) < 15 * tol: return kiri + kanan + beda / 15      # Richardson sekali lagi
        return bagi(a, c, kiri, tol / 2) + bagi(c, b, kanan, tol / 2)
    return bagi(a, b, simpson(a, b), tol)`,
      penjelasan: `
Angka **15** berasal dari 2⁴ − 1. Galat Simpson mengecil 16 kali saat langkahnya dibelah. Jadi selisih dua jawaban adalah 15/16 dari galat yang pertama, atau 15 kali galat yang kedua.

Dengan mengetahui itu, fungsinya bisa memperkirakan galatnya **sendiri**, tanpa tahu jawaban yang benar.

\`tol / 2\` membagi jatah galat ke dua belahan. Potongan yang mudah langsung diterima, dan tenaga habis di tempat yang sulit. Sebuah puncak sempit di tengah dataran mendapat hampir semua titiknya, dan datarannya cukup sedikit.
`
    }
  ],

  kode: {
    python: String.raw`# Empat cara untuk satu integral, Romberg, adaptif, energi dari catatan, dan turunan yang berderau
import math, random
f = lambda x: math.exp(-x * x / 2) / math.sqrt(2 * math.pi)
benar = 0.5 * math.erf(1.5 / math.sqrt(2)) * 2
trap = lambda f, a, b, n: (b - a) / n * (f(a) / 2 + f(b) / 2 + sum(f(a + i * (b - a) / n) for i in range(1, n)))
simp = lambda f, a, b, n: (b - a) / n / 3 * (f(a) + f(b) + sum((4 if i % 2 else 2) * f(a + i * (b - a) / n) for i in range(1, n)))
G = {2: [(-0.5773502691896257, 1), (0.5773502691896257, 1)], 3: [(0, 8 / 9), (-0.7745966692414834, 5 / 9), (0.7745966692414834, 5 / 9)], 5: [(0, 0.5688888888888889)] + [(s * x, w) for s in (1, -1) for x, w in ((0.5384693101056831, 0.4786286704993665), (0.9061798459386640, 0.2369268850561891))]}
gauss = lambda f, a, b, n: (b - a) / 2 * sum(w * f((a + b) / 2 + (b - a) / 2 * x) for x, w in G[n])
print(f"1) Peluang di dalam 1,5 simpangan baku = {benar:.10f}; galat:")
print(f"   trapesium 5 titik {abs(trap(f, -1.5, 1.5, 4) - benar):.1e}, 1.001 titik {abs(trap(f, -1.5, 1.5, 1000) - benar):.1e}")
print(f"   Simpson   5 titik {abs(simp(f, -1.5, 1.5, 4) - benar):.1e},   101 titik {abs(simp(f, -1.5, 1.5, 100) - benar):.1e}")
print(f"   Gauss     3 titik {abs(gauss(f, -1.5, 1.5, 3) - benar):.1e},     5 titik {abs(gauss(f, -1.5, 1.5, 5) - benar):.1e}")

print("\n2) Romberg: setiap kolom memperbaiki kolom di kirinya (galat)")
R = []
for i in range(5):
    r = [trap(f, -1.5, 1.5, 2 ** i)]
    for k in range(1, i + 1): r.append((4 ** k * r[k - 1] - R[i - 1][k - 1]) / (4 ** k - 1))
    R.append(r); print(f"   {2 ** i:>2} pita: " + "  ".join(f"{abs(v - benar):.1e}" for v in r))

titik = set()
def g(x): titik.add(x); return 1 / (1e-8 + (x - 0.3) ** 2)
def adaptif(f, a, b, tol):
    S = lambda a, b: (b - a) / 6 * (f(a) + 4 * f((a + b) / 2) + f(b))
    def bagi(a, b, u, tol):
        c = (a + b) / 2; l, r = S(a, c), S(c, b); d = l + r - u
        return l + r + d / 15 if abs(d) < 15 * tol else bagi(a, c, l, tol / 2) + bagi(c, b, r, tol / 2)
    return bagi(a, b, S(a, b), tol)
eks = 1e4 * (math.atan(7000) + math.atan(3000)); v = adaptif(g, 0, 1, 0.01); n = len(titik)
print(f"\n3) Puncak selebar 0,0002: adaptif {n} titik, galat {abs(v / eks - 1):.1e}; Simpson rata {n} titik, galat {abs(simp(g, 0, 1, n // 2 * 2) / eks - 1):.1e}")
print(f"   titik yang jatuh di 1% daerah sekitar puncak: {sum(abs(x - 0.3) < 0.005 for x in titik) / n:.0%}")

random.seed(4)
t, P = [0.0], [30.0]
while t[-1] < 3600: t.append(t[-1] + random.uniform(0.8, 1.3)); P.append(25 + 10 * math.sin(t[-1] / 400) + random.gauss(0, 1))
wh = lambda t, P: sum((b - a) * (p + q) / 2 for a, b, p, q in zip(t, t[1:], P, P[1:])) / 3600
print(f"\n4) Energi satu jam dari {len(t)} catatan daya berjarak tidak rata: {wh(t, P):.2f} Wh; dari setiap catatan ke-30: {wh(t[::30], P[::30]):.2f} Wh")
print(f"   rata-rata daya dikali jumlah baris (mengira tepat 1 detik): {sum(P) / 3600:.2f} Wh")

y = [math.sin(i * 0.05) + random.gauss(0, 0.01) for i in range(200)]
def galat(w): return math.sqrt(sum((sum(k * y[i + k] for k in range(-w, w + 1)) / sum(k * k for k in range(-w, w + 1)) / 0.05 - math.cos(i * 0.05)) ** 2 for i in range(20, 180)) / 160)
print("\n5) Menurunkan data berderau 1%: galat " + ", ".join(f"jendela {2 * w + 1}: {galat(w):.3f}" for w in (1, 3, 8, 15)))`
  },

  output: `1) Peluang di dalam 1,5 simpangan baku = 0.8663855975; galat:
   trapesium 5 titik 1.8e-02, 1.001 titik 2.9e-07
   Simpson   5 titik 1.2e-04,   101 titik 1.3e-09
   Gauss     3 titik 4.1e-03,     5 titik 1.6e-05

2) Romberg: setiap kolom memperbaiki kolom di kirinya (galat)
    1 pita: 4.8e-01
    2 pita: 7.4e-02  6.1e-02
    4 pita: 1.8e-02  1.2e-04  3.9e-03
    8 pita: 4.6e-03  3.0e-05  2.4e-05  8.7e-05
   16 pita: 1.1e-03  2.0e-06  1.2e-07  2.6e-07  6.0e-07

3) Puncak selebar 0,0002: adaptif 1693 titik, galat 1.2e-08; Simpson rata 1693 titik, galat 5.2e-01
   titik yang jatuh di 1% daerah sekitar puncak: 89%

4) Energi satu jam dari 3421 catatan daya berjarak tidak rata: 27.11 Wh; dari setiap catatan ke-30: 27.29 Wh
   rata-rata daya dikali jumlah baris (mengira tepat 1 detik): 25.75 Wh

5) Menurunkan data berderau 1%: galat jendela 3: 0.140, jendela 7: 0.041, jendela 17: 0.017, jendela 31: 0.039`,

  proyek: [
    {
      nama: 'Berapa energi satu sesi uji beban? (rekaman laptop, Oktober 2026)',
      isi: `Skrip pemantau laptopku mencatat daya GPU kira-kira setiap satu detik. Satu rekaman punya **2.188 baris** dalam 37 menit. Untuk mendapat energinya, cara malas adalah menjumlahkan semua baris dan menganggap jaraknya tepat satu detik.

37 menit adalah 2.220 detik, sedangkan barisnya 2.188. Jadi jarak rata-ratanya 1,015 detik, dan cara malas itu kehilangan sekitar **1,5%**. Kecil, tetapi arahnya selalu sama: selalu kurang. Kalau komputernya sedang sibuk dan jaraknya melar menjadi 2 detik, justru saat dayanya paling tinggi, kehilangannya makin besar.

Aturan trapesium dengan waktu yang **sebenarnya** menghapus masalah itu dengan satu baris kode: \`(t2 − t1) × (p1 + p2)/2\`. Kolom waktu di berkas CSV bukan hiasan.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menganggap jarak data selalu sama.', kenapa: 'Energi dan jarak tempuhnya meleset ke satu arah.', benar: 'Pakai selisih waktu yang tercatat.' },
    { salah: 'Simpson dengan jumlah potongan ganjil.', kenapa: 'Bobot 4-2-4 tidak bertemu ujungnya.', benar: 'Pakai jumlah genap.' },
    { salah: 'Menurunkan data mentah dua kali.', kenapa: 'Derau diperbesar 4/h² kali.', benar: 'Haluskan, atau cocokkan parabola lokal.' },
    { salah: 'Mengintegralkan melewati titik tak hingga.', kenapa: 'Hasilnya bergantung pada kebetulan letak titik.', benar: 'Potong di sana, atau ganti variabelnya.' }
  ],

  analogi: `Bayangkan **mengukur luas atap dengan ubin**.

Ubin persegi di tepi yang miring menyisakan celah bergerigi. Kamu bisa memakai ubin yang lebih kecil dan lebih banyak. Itu **titik tengah**.

Atau memotong ubinnya mengikuti tepi: **trapesium** dan **Simpson**. Lebih sedikit ubin, lebih pas.

**Gauss** adalah tukang yang datang, melihat bentuk atapnya, dan menunjuk lima tempat: "Ukur tinggi di sini, di sini, dan di sini. Sudah cukup."`,

  latihan: [
    'Hitung ∫₀² x³ dx dengan trapesium dan Simpson memakai 2 potongan. Bandingkan dengan 4.',
    'T(h) = 1,8961 dan T(h/2) = 1,9742 untuk suatu integral. Berapa perkiraan Richardson-nya?',
    'Kecepatan (m/s) setiap 2 detik: 0, 4, 9, 13, 15. Berapa jarak dan percepatan saat t = 4?',
    'Tulis diferensiasi otomatis sederhana dengan kelas yang membawa nilai dan turunannya, lalu bandingkan dengan selisih numerik.',
    'Akselerometer ponsel memberi percepatan. Kenapa mengintegralkannya dua kali untuk mendapat posisi gagal dalam beberapa detik? Hitung galatnya untuk bias 0,02 m/s².'
  ],
  kunci: [
    {
      petunjuk: 'h = 1, titiknya 0, 1, dan 2.',
      jawab: `Trapesium: ½(0 + 2×1 + 8) = **5** (meleset 25%)

Simpson: ⅓(0 + 4×1 + 8) = **4** (tepat)

Simpson tepat untuk kubik karena galat di sisi kiri dan kanan titik tengah saling menghapus.`
    },
    {
      petunjuk: '(4·T(h/2) − T(h))/3.',
      jawab: `(7,8968 − 1,8961)/3 = **2,00023**

Dua jawaban yang meleset 5% dan 1,3% menghasilkan satu yang meleset 0,01%. (Ini ∫ sin x dari 0 sampai π dengan 4 dan 8 potongan. Jawabannya 2.)`
    },
    {
      petunjuk: 'Jarak dengan Simpson (4 potongan). Percepatan dengan selisih dua sisi.',
      jawab: `Jarak: 2/3 × (0 + 4×4 + 2×9 + 4×13 + 15) = 2/3 × 101 = **67,3 m**

Percepatan di t = 4: (13 − 4)/4 = **2,25 m/s²**`
    },
    {
      petunjuk: 'Setiap operasi punya aturan turunannya sendiri.',
      bahasa: 'python',
      kode: `import math
class D:
    def __init__(s, v, d=0.0): s.v, s.d = v, d
    def _b(o): return o if isinstance(o, D) else D(o)
    def __add__(s, o): o = D._b(o); return D(s.v + o.v, s.d + o.d)
    def __sub__(s, o): o = D._b(o); return D(s.v - o.v, s.d - o.d)
    def __mul__(s, o): o = D._b(o); return D(s.v * o.v, s.d * o.v + s.v * o.d)
    def __truediv__(s, o): o = D._b(o); return D(s.v / o.v, (s.d * o.v - s.v * o.d) / o.v ** 2)
    __radd__, __rmul__ = __add__, __mul__
def sin(x): return D(math.sin(x.v), math.cos(x.v) * x.d) if isinstance(x, D) else math.sin(x)
def exp(x): return D(math.exp(x.v), math.exp(x.v) * x.d) if isinstance(x, D) else math.exp(x)
def f(x): return sin(x * x) * exp(x) / (x + 1)
x = 1.3
u = math.exp(x) / (x + 1)
benar = 2 * x * math.cos(x * x) * u + math.sin(x * x) * u * (1 - 1 / (x + 1))
print(f"dengan tangan : {benar:.15f}")
print(f"otomatis      : {f(D(x, 1.0)).d:.15f}")
for h in (1e-3, 1e-5, 1e-9): print(f"selisih h={h:g}: {(f(x + h) - f(x - h)) / (2 * h):.15f}")`,
      keluaran: `dengan tangan : 0.402043769089700
otomatis      : 0.402043769089700
selisih h=0.001: 0.402037036456360
selisih h=1e-05: 0.402043768421567
selisih h=1e-09: 0.402043731639878`,
      catatan: `\`f\` tidak diubah sama sekali. Yang berubah hanya **jenis** masukannya. Inilah inti \`loss.backward()\` di pustaka pembelajaran mesin, hanya arahnya dibalik supaya efisien untuk jutaan parameter.`
    },
    {
      petunjuk: 'Bias yang tetap menumpuk seperti percepatan sungguhan.',
      jawab: `Kecepatan: 0,02·t. Posisi: ½ × 0,02 × t²

- 5 detik: 0,25 m
- 30 detik: **9 m**
- 60 detik: **36 m**

Ada yang lebih buruk: kemiringan ponsel 1 derajat saja membocorkan gravitasi 0,17 m/s², sehingga dalam 10 detik posisinya meleset 8,5 m.

Mengintegralkan **sekali** menghaluskan derau acak, tetapi menumpuk bias. Mengintegralkan dua kali menumpuknya dengan kuadrat waktu. Karena itu posisi selalu dikoreksi sumber lain (GPS, kamera, langkah kaki), biasanya dengan filter Kalman yang dibahas di Kontrol dan Robotika.`
    }
  ]
});

TOPICS.push({
  id: 'num-pd',
  judul: 'Persamaan Diferensial: Euler, Runge–Kutta & Kestabilan',
  kategori: 'numerik',
  tag: ['persamaan diferensial biasa', 'Euler', 'Runge-Kutta', 'RK4', 'langkah adaptif', 'stiff', 'implisit', 'simplektik'],
  ringkas: 'Kalau kamu tahu arah angin di setiap titik, kamu bisa melacak perjalanan balon. Itulah menyelesaikan persamaan diferensial.',

  fungsi: `**Meramalkan masa depan sesuatu yang laju perubahannya diketahui.**

Terpakai di:

- **Mesin fisika** permainan
- **Penyebaran penyakit** dan pertumbuhan populasi
- **Rangkaian, robot, dan roket**
- **Suhu** ruangan, chip, dan reaktor`,

  feynman: {
    inti: `Kamu berdiri di padang penuh panah. Setiap panah berkata: "dari sini, bergeraklah ke arah ini, secepat ini". Persamaan diferensial adalah peta panah itu. Menyelesaikannya berarti mengikuti panah.

**Euler**: baca panah di kakimu, berjalan lurus satu langkah, baca lagi. Sederhana, tetapi kalau jalannya melengkung, kamu selalu sedikit melebar keluar. Setelah banyak langkah, kamu jauh dari jalan yang benar.

**Runge–Kutta** lebih cerdik. Sebelum melangkah, ia mengintip: "Kalau aku berjalan setengah langkah, panahnya bagaimana? Kalau di ujung?" Ia merata-ratakan empat intipan, baru melangkah. Empat kali lebih banyak kerja, ribuan kali lebih teliti.

Dan ada jebakan. Untuk sistem yang punya bagian **sangat cepat**, langkah yang sedikit terlalu besar membuat hasilnya bukan kurang teliti, melainkan **meledak**.`,
    istilah: [
      { awam: 'satu langkah lurus mengikuti panah', teknis: 'cara Euler' },
      { awam: 'rata-rata empat intipan', teknis: 'Runge–Kutta orde 4 (RK4)' },
      { awam: 'punya bagian cepat dan lambat sekaligus', teknis: 'kaku (stiff)' },
      { awam: 'memakai panah di tempat tujuan', teknis: 'cara implisit' },
      { awam: 'menjaga energi dalam jangka panjang', teknis: 'simplektik' }
    ],
    uji: [
      'Kenapa langkah setengahnya memberi galat 1/16 pada RK4?',
      'Kenapa planet simulasi dengan Euler perlahan menjauh dari matahari?',
      'Kenapa memperkecil langkah bukan jawaban untuk persamaan kaku?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyimulasikan sistem apa pun dari laju perubahannya, memilih langkah, dan mengenali hasil yang palsu.',
    alat: ['Python', 'Sistem yang jawabannya kamu ketahui untuk menguji'],
    langkah: [
      { judul: 'Tulis sebagai laju', isi: 'Semua orde tinggi dipecah: posisi dan kecepatan menjadi dua variabel.' },
      { judul: 'Mulai dengan RK4', isi: 'Bukan Euler.' },
      { judul: 'Jalankan dengan h dan h/2', isi: 'Kalau hasilnya sama sampai ketelitian yang dibutuhkan, selesai.' },
      { judul: 'Periksa yang seharusnya tetap', isi: 'Energi, jumlah orang, massa.' },
      { judul: 'Kalau meledak pada h yang tampak wajar', isi: 'Curigai kekakuan, dan pakai cara implisit.' }
    ],
    cek: [
      'Langkahnya jauh lebih kecil dari gerakan tercepat',
      'Ada satu besaran kekal yang dipantau',
      'Kode diuji pada kasus yang punya rumus'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: RK4 untuk sistem apa pun',

  konsep: `
**Soalnya**: \`y′ = f(t, y)\`, dengan y(0) diketahui

**Orde tinggi dipecah**: x″ = −x menjadi \`x′ = v\` dan \`v′ = −x\`.

| Cara | Rumus | Galat total |
|---|---|---|
| Euler | y + h·f(t, y) | O(h) |
| Titik tengah (RK2) | y + h·f(t + h/2, y + h/2·f) | O(h²) |
| RK4 | y + h/6·(k₁ + 2k₂ + 2k₃ + k₄) | O(h⁴) |

**Langkah adaptif**: hitung dua jawaban berorde berbeda dari intipan yang sama (Dormand–Prince 4/5). Selisihnya memperkirakan galat, lalu h disesuaikan: \`h_baru = 0,9·h·(tol/galat)^(1/5)\`. Ini bawaan \`solve_ivp\` di SciPy dan \`ode45\` di MATLAB.

**Kestabilan**: uji dengan y′ = −λy

- Euler: \`y(1 − hλ)\`. Stabil hanya kalau **h < 2/λ**
- RK4: h < 2,79/λ
- Euler implisit: \`y/(1 + hλ)\`. Stabil untuk h **berapa pun**

**Kaku**: ada λ = 1.000 dan λ = 1 bersamaan. Yang cepat sudah lama habis, tetapi tetap memaksa h < 0,002. Cara implisit (BDF, \`Radau\`) membebaskannya, dengan harga menyelesaikan persamaan di setiap langkah.

**Simplektik**: untuk orbit dan pegas tanpa gesekan. Cukup menukar urutan:

- Euler biasa: x memakai v lama, v memakai x lama. Energinya naik terus
- Semi-implisit: v dulu, lalu x memakai **v baru**. Energinya tidak pernah lari

Satu baris yang ditukar itu dipakai hampir semua mesin fisika permainan.

**Kacau (chaos)**: beda awal 10⁻¹⁰ tumbuh eksponensial. Tidak ada metode yang bisa meramalkannya jauh ke depan. Itulah batas ramalan cuaca, bukan kelemahan komputernya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def rk4(f, t, y, h):
    k1 = f(t, y)                                                      # panah di kakimu
    k2 = f(t + h / 2, [a + h / 2 * b for a, b in zip(y, k1)])         # intip setengah jalan
    k3 = f(t + h / 2, [a + h / 2 * b for a, b in zip(y, k2)])         # intip lagi, dengan arah yang lebih baik
    k4 = f(t + h, [a + h * b for a, b in zip(y, k3)])                 # intip di ujung
    return [a + h / 6 * (p + 2 * q + 2 * r + s) for a, p, q, r, s in zip(y, k1, k2, k3, k4)]`,
      penjelasan: `
\`y\` adalah **daftar**, jadi fungsi enam baris ini menangani pegas (2 angka), tata surya (54 angka), dan wabah (3 angka) tanpa perubahan.

Bobot 1-2-2-1 dibagi 6 adalah aturan **Simpson**. Memang begitu asalnya: melangkah dari t ke t + h berarti mengintegralkan lajunya.

\`f(t, y)\` hanya boleh **menghitung**. Kalau di dalamnya ada yang diubah (menembakkan peluru, menambah skor), itu akan terjadi empat kali setiap langkah.
`
    }
  ],

  kode: {
    python: String.raw`# Euler dan RK4, orbit yang lari, persamaan kaku, wabah, dan kekacauan
import math
def rk4(f, t, y, h):
    k1 = f(t, y); k2 = f(t + h / 2, [a + h / 2 * b for a, b in zip(y, k1)]); k3 = f(t + h / 2, [a + h / 2 * b for a, b in zip(y, k2)]); k4 = f(t + h, [a + h * b for a, b in zip(y, k3)])
    return [a + h / 6 * (p + 2 * q + 2 * r + s) for a, p, q, r, s in zip(y, k1, k2, k3, k4)]
def euler(f, t, y, h): return [a + h * b for a, b in zip(y, f(t, y))]
def jalan(cara, f, y, T, n):
    h = T / n
    for i in range(n): y = cara(f, i * h, y, h)
    return y
print("1) y' = -2ty, y(0) = 1, galat di t = 2 (jawaban e^-4)")
f = lambda t, y: [-2 * t * y[0]]
for n in (10, 20, 40): print(f"   {n} langkah: Euler {abs(jalan(euler, f, [1.0], 2, n)[0] - math.exp(-4)):.1e}   RK4 {abs(jalan(rk4, f, [1.0], 2, n)[0] - math.exp(-4)):.1e}")

print("\n2) Bumi mengelilingi matahari 20 tahun, 200 langkah per tahun (jarak awal 1)")
G = 4 * math.pi ** 2
def orbit(t, s): x, y, u, v = s; r = (x * x + y * y) ** 1.5; return [u, v, -G * x / r, -G * y / r]
def semi(f, t, s, h):
    a = f(t, s); u, v = s[2] + h * a[2], s[3] + h * a[3]; return [s[0] + h * u, s[1] + h * v, u, v]
for nama, c in (("Euler", euler), ("semi-implisit", semi), ("RK4", rk4)):
    s = jalan(c, orbit, [1, 0, 0, 2 * math.pi], 20, 4000); print(f"   {nama:<14} jarak akhir {math.hypot(s[0], s[1]):7.4f}")

print("\n3) Persamaan kaku: y' = -500 (y - cos t), h = 0,005 (batas Euler 0,004)")
a = b = 0.0; h = 0.005
for i in range(1, 401):
    a += h * -500 * (a - math.cos((i - 1) * h)); b = (b + h * 500 * math.cos(i * h)) / (1 + 500 * h)
    if i in (5, 20, 400): print(f"   langkah {i:>3}: Euler {a:12.4g}   implisit {b:.4f}   seharusnya sekitar {math.cos(i * h):.4f}")

print("\n4) Wabah SIR di asrama 1.000 orang")
for R0 in (0.9, 1.5, 3.0):
    g = 1 / 5; s = lambda t, y: [-R0 * g * y[0] * y[1], R0 * g * y[0] * y[1] - g * y[1], g * y[1]]
    y = [0.999, 0.001, 0.0]; puncak = (0, 0)
    for d in range(400):
        if y[1] > puncak[0]: puncak = (y[1], d)
        y = rk4(s, d, y, 1.0)
    print(f"   R0 = {R0}: puncak {puncak[0] * 1000:4.0f} orang sakit di hari {puncak[1]:>3}, total tertular {y[2]:4.0%}, jumlah tetap {sum(y):.6f}")

print("\n5) Kekacauan (Lorenz): dua awal yang berbeda 0,00000001")
L = lambda t, p: [10 * (p[1] - p[0]), p[0] * (28 - p[2]) - p[1], p[0] * p[1] - 8 / 3 * p[2]]
p, q = [1.0, 1.0, 1.0], [1.00000001, 1.0, 1.0]
for i in range(1, 4001):
    p, q = rk4(L, 0, p, 0.01), rk4(L, 0, q, 0.01)
    if i in (500, 1000, 2000, 3000): print(f"   t = {i // 100:>2}: berbeda {math.dist(p, q):.1e}")`
  },

  output: `1) y' = -2ty, y(0) = 1, galat di t = 2 (jawaban e^-4)
   10 langkah: Euler 1.3e-02   RK4 1.4e-04
   20 langkah: Euler 6.3e-03   RK4 6.8e-06
   40 langkah: Euler 3.1e-03   RK4 3.7e-07

2) Bumi mengelilingi matahari 20 tahun, 200 langkah per tahun (jarak awal 1)
   Euler          jarak akhir  3.2054
   semi-implisit  jarak akhir  1.0009
   RK4            jarak akhir  1.0000

3) Persamaan kaku: y' = -500 (y - cos t), h = 0,005 (batas Euler 0,004)
   langkah   5: Euler        8.593   implisit 0.9978   seharusnya sekitar 0.9997
   langkah  20: Euler        -3324   implisit 0.9952   seharusnya sekitar 0.9950
   langkah 400: Euler   -2.732e+70   implisit -0.4143   seharusnya sekitar -0.4161

4) Wabah SIR di asrama 1.000 orang
   R0 = 0.9: puncak    1 orang sakit di hari   0, total tertular   1%, jumlah tetap 1.000000
   R0 = 1.5: puncak   64 orang sakit di hari  57, total tertular  58%, jumlah tetap 1.000000
   R0 = 3.0: puncak  301 orang sakit di hari  19, total tertular  94%, jumlah tetap 1.000000

5) Kekacauan (Lorenz): dua awal yang berbeda 0,00000001
   t =  5: berbeda 1.2e-08
   t = 10: berbeda 1.8e-08
   t = 20: berbeda 1.1e-05
   t = 30: berbeda 2.4e-01`,

  proyek: [
    {
      nama: 'Ular yang melangkah setiap 200 milidetik (permainan Java Swing, PBO)',
      isi: `Permainan ular yang kubuat dengan Java Swing bergerak satu petak setiap **200 milidetik**. Itu sebenarnya cara Euler: posisi baru = posisi lama + arah × satu langkah.

Untuk ular di atas petak, Euler tidak punya galat sama sekali, karena gerakannya memang meloncat. Tetapi seandainya ular itu dibuat meluncur mulus, dengan kecepatan dan gesekan, urutan dua baris akan menjadi penting: kecepatan dulu, **baru** posisi. Terbalik sedikit, dan benda yang memantul akan melompat makin tinggi.

Ada pelajaran lain dari permainan itu. Dua tombol yang ditekan dalam satu langkah pernah membuat ularnya berbalik menabrak dirinya sendiri. Masukannya **lebih cepat** daripada langkah simulasinya. Persis persamaan kaku: ada kejadian yang lebih cepat daripada h, dan hasilnya bukan sedikit salah, melainkan mustahil.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengikat simulasi ke kecepatan layar.', kenapa: 'Di komputer cepat bendanya jatuh berbeda.', benar: 'Langkah tetap, dan gambarnya diinterpolasi.' },
    { salah: 'Memakai Euler untuk orbit atau pegas.', kenapa: 'Energinya bertambah terus.', benar: 'Semi-implisit, Verlet, atau RK4.' },
    { salah: 'Memperkecil h sampai kecil sekali untuk persamaan kaku.', kenapa: 'Butuh jutaan langkah.', benar: 'Cara implisit.' },
    { salah: 'Mengira simulasi yang mulus pasti benar.', kenapa: 'Hasil yang salah pun bisa terlihat indah.', benar: 'Periksa besaran kekal, dan bandingkan h dengan h/2.' }
  ],

  analogi: `Bayangkan **menyetir dengan mata tertutup**, dan boleh membuka mata sesekali.

**Euler**: buka mata, lihat arah jalan, tutup, jalan lurus 50 meter. Di tikungan kamu selalu keluar jalur sedikit.

**RK4**: buka mata, bayangkan setengah jalan ke depan, bayangkan ujungnya, lalu putuskan satu belokan yang mewakili semuanya.

**Kaku**: jalan yang sebagian besar lurus, tetapi pinggirnya jurang. Jalannya tidak sulit, tetapi salah sedikit langsung jatuh.`,

  latihan: [
    'Lakukan dua langkah Euler (h = 0,5) untuk y′ = y, y(0) = 1. Bandingkan dengan e.',
    'Lakukan satu langkah RK4 dengan h = 1 untuk soal yang sama.',
    'Ubah persamaan bandul θ″ = −(g/L)·sin θ − c·θ′ menjadi dua persamaan orde satu.',
    'Tulis simulasi peluru dengan hambatan udara, lalu cari sudut tembak terjauhnya. Masihkah 45°?',
    'Kamu membuat permainan dengan 60 gambar per detik. Di laptop lambat hanya 20. Rancang putaran utamanya supaya fisikanya sama di keduanya.'
  ],
  kunci: [
    {
      petunjuk: 'y_baru = y + 0,5·y = 1,5y.',
      jawab: `1 → 1,5 → **2,25**

Yang benar e = 2,718. Meleset 17%.`
    },
    {
      petunjuk: 'Hitung empat intipannya.',
      jawab: `k₁ = 1. k₂ = 1,5. k₃ = 1,75. k₄ = 2,75

y = 1 + (1 + 3 + 3,5 + 2,75)/6 = **2,7083**

Satu langkah meleset hanya 0,4%, dengan empat hitungan. Euler dengan empat langkah memberi 2,441.`
    },
    {
      petunjuk: 'Beri nama untuk kecepatan sudutnya.',
      jawab: `**θ′ = ω**

**ω′ = −(g/L)·sin θ − c·ω**

Dalam kode: \`lambda t, s: [s[1], -g / L * sin(s[0]) - c * s[1]]\``
    },
    {
      petunjuk: 'Hambatan udara berlawanan arah gerak dan sebanding kuadrat laju.',
      bahasa: 'python',
      kode: `import math
def jauh(sudut, v0=40.0, k=0.0, h=0.005):
    a = math.radians(sudut); x = y = 0.0; vx, vy = v0 * math.cos(a), v0 * math.sin(a)
    while True:
        v = math.hypot(vx, vy); vx -= k * v * vx * h; vy -= (9.8 + k * v * vy) * h
        x0, y0 = x, y; x += vx * h; y += vy * h
        if y < 0: return x0 + (x - x0) * y0 / (y0 - y)
def terbaik(k):
    s = max(range(10, 81), key=lambda d: jauh(d, k=k)); return s, jauh(s, k=k)
for nama, k in (("tanpa udara", 0), ("tolak peluru", 0.0003), ("bola sepak", 0.012), ("bola pingpong", 0.13)):
    s, d = terbaik(k); print(f"{nama:<14} sudut terbaik {s} derajat, sejauh {d:6.1f} m")`,
      keluaran: `tanpa udara    sudut terbaik 45 derajat, sejauh  163.1 m
tolak peluru   sudut terbaik 45 derajat, sejauh  157.1 m
bola sepak     sudut terbaik 39 derajat, sejauh   72.6 m
bola pingpong  sudut terbaik 30 derajat, sejauh   15.7 m`,
      catatan: 'Sudut terbaiknya **turun**. Bola yang terbang tinggi lebih lama berada di udara dan lebih banyak kehilangan laju. Rumus 45° hanya benar tanpa hambatan, dan baru simulasi yang bisa memberi tahu berapa jawabannya untuk bola sungguhan.'
    },
    {
      petunjuk: 'Pisahkan waktu fisika dari waktu gambar.',
      jawab: `Simpan waktu yang belum disimulasikan di sebuah penampung:

\`penampung += waktu sejak gambar terakhir\`

\`selama penampung >= 1/120: langkah_fisika(1/120); penampung -= 1/120\`

\`gambar(campuran keadaan lama dan baru, menurut sisa penampung)\`

Laptop cepat menjalankan 2 langkah fisika per gambar, yang lambat 6 langkah. **Langkahnya selalu sama besar**, jadi hasilnya sama.

Dua pengaman:

- Batasi penampung (misalnya 0,25 detik). Tanpa itu, komputer yang tertinggal harus mengejar, menjadi makin lambat, dan makin tertinggal
- Baca masukan sekali per gambar, tetapi antrekan setiap tombol supaya tidak ada yang hilang

Rincian untuk permainan dibahas di mata kuliah Pengembangan Game.`
    }
  ]
});

TOPICS.push({
  id: 'num-montecarlo',
  judul: 'Monte Carlo & Optimasi Numerik',
  kategori: 'numerik',
  tag: ['Monte Carlo', 'bilangan acak', 'reduksi variansi', 'optimasi', 'golden section', 'Nelder-Mead', 'simulated annealing', 'bootstrap'],
  ringkas: 'Kalau soalnya terlalu rumit untuk dihitung, lempar dadu sejuta kali. Kalau mencari yang terbaik, berjalanlah menurun, tetapi jangan percaya lembah pertama.',

  fungsi: `**Menaksir yang terlalu rumit untuk dihitung, dan mencari pilihan terbaik tanpa rumus.**

Terpakai di:

- **Risiko**: berapa peluang proyek terlambat?
- **Cahaya realistis** di film dan permainan
- **Penyetelan** pengendali dan model
- **Penjadwalan dan tata letak chip**`,

  feynman: {
    inti: `**Monte Carlo**: ada kolam berbentuk aneh di lapangan persegi. Berapa luasnya? Lempar seribu kerikil secara acak ke lapangan. Kalau 300 masuk ke air, luas kolamnya sekitar 30% lapangan. Tidak perlu mengukur tepinya sama sekali.

Kelemahannya: pelan. Untuk mendapat satu angka lebih teliti, kamu butuh **seratus kali** lebih banyak kerikil. Kekuatannya: tidak peduli berapa rumit bentuknya, atau berapa banyak dimensinya.

**Optimasi**: kamu di pegunungan berkabut dan ingin ke titik terendah. Berjalan menurun adalah awal yang baik. Masalahnya, kamu bisa berhenti di **cekungan kecil** dan mengira sudah sampai. Karena itu orang mencoba dari banyak tempat, atau sesekali sengaja **naik** untuk keluar dari cekungan.`,
    istilah: [
      { awam: 'menaksir dengan percobaan acak', teknis: 'simulasi Monte Carlo' },
      { awam: 'acak yang bisa diulang', teknis: 'benih (seed)' },
      { awam: 'memakai acak yang lebih cerdik', teknis: 'reduksi variansi' },
      { awam: 'terendah di sekitarnya saja', teknis: 'minimum lokal' },
      { awam: 'sesekali menerima yang lebih buruk', teknis: 'simulated annealing' }
    ],
    uji: [
      'Kenapa galatnya mengecil seperti 1/√n, bukan 1/n?',
      'Kenapa benih acak perlu dicatat dalam laporan?',
      'Kapan minimum lokal sudah cukup baik?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menaksir peluang dengan simulasi beserta selang kepercayaannya, dan mencari nilai terbaik dari fungsi tanpa turunan.',
    alat: [`Python (\`random\`)`, 'Masalah nyata yang punya ketidakpastian'],
    langkah: [
      { judul: 'Tulis satu percobaan', isi: 'Fungsi yang mengembalikan satu hasil.' },
      { judul: 'Ulangi dan catat', isi: 'Rata-rata **dan** simpangannya.' },
      { judul: 'Laporkan selangnya', isi: '±1,96·s/√n.' },
      { judul: 'Untuk optimasi', isi: 'Gambar dulu kalau satu atau dua dimensi.' },
      { judul: 'Mulai dari beberapa titik', isi: 'Kalau hasilnya berbeda-beda, ada banyak lembah.' }
    ],
    cek: [
      'Benihnya ditulis supaya bisa diulang',
      'Dibandingkan dengan kasus yang diketahui jawabannya',
      'Batas dan kendala fisik diperiksa pada hasil terbaik'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: rute kurir dengan sesekali mengambil jalan yang lebih buruk',

  konsep: `
**Monte Carlo**

\`taksiran = rata-rata\`, \`galat baku = s/√n\`

| Ketelitian yang diinginkan | Percobaan |
|---|---|
| 1 angka | 100 |
| 2 angka | 10.000 |
| 3 angka | 1.000.000 |

Tidak bergantung pada jumlah dimensi. Di 6 dimensi ia mengalahkan Simpson.

**Mengurangi galat tanpa menambah percobaan**

- **Berlapis**: bagi daerahnya, ambil sama banyak dari setiap bagian
- **Berpasangan (antithetic)**: pakai u dan 1 − u
- **Kepentingan**: ambil lebih sering di tempat yang berpengaruh, lalu beri bobot
- **Kuasi-acak** (Halton, Sobol): titik yang menyebar rata, galatnya hampir 1/n

**Kejadian langka**: peluang 10⁻⁶ butuh sekitar 100 juta percobaan. Pakai *importance sampling*.

**Bootstrap**: selang kepercayaan untuk apa pun. Ambil ulang datamu secara acak **dengan pengembalian** 1.000 kali, dan lihat sebaran hasilnya.

**Optimasi**

| Cara | Butuh | Cocok untuk |
|---|---|---|
| Golden section | satu lembah, satu dimensi | menyetel satu tombol |
| Newton | f′ dan f″ | mulus, dekat jawaban |
| Penurunan gradien | f′ | banyak dimensi |
| Nelder–Mead | hanya f | 2–10 tombol, agak kasar |
| Simulated annealing | f dan "tetangga" | rute, jadwal, tata letak |

**Golden section** membuang 38% setiap langkah hanya dengan **satu** hitungan baru, karena titik lamanya terpakai lagi. Perbandingan emas (0,618) satu-satunya yang membuat itu mungkin.

**Annealing**: terima yang lebih buruk dengan peluang \`e^(−Δ/T)\`, sambil T diturunkan perlahan. Idenya dari logam yang didinginkan pelan supaya kristalnya rapi.

**Kendala**: tambahkan hukuman pada f, atau pakai pemrograman linear kalau semuanya lurus. Algoritma genetika dibahas di Kecerdasan Buatan dan Optimasi Multi-Objektif.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math, random

def annealing(jarak, n, putaran=20000, T=1.0):
    rute = list(range(n)); random.shuffle(rute)
    L = lambda r: sum(jarak(r[i - 1], r[i]) for i in range(n))
    kini = L(rute); terbaik = kini, rute[:]
    for k in range(putaran):
        i, j = sorted(random.sample(range(n), 2))
        calon = rute[:i] + rute[i:j + 1][::-1] + rute[j + 1:]        # balik satu potongan
        baru = L(calon)
        if baru < kini or random.random() < math.exp((kini - baru) / T):
            rute, kini = calon, baru
            if kini < terbaik[0]: terbaik = kini, rute[:]
        T *= 0.9996                                                    # makin lama makin pilih-pilih
    return terbaik`,
      penjelasan: `
Perhatikan \`or random.random() < math.exp(...)\`. Itulah seluruh perbedaannya dengan "selalu pilih yang lebih baik". Di awal, T besar dan hampir semua perubahan diterima. Rutenya mengembara. Di akhir, T kecil dan hanya perbaikan yang diterima.

\`terbaik\` disimpan terpisah. Karena rutenya boleh memburuk, keadaan terakhir belum tentu yang terbaik yang pernah dilihat.

"Membalik potongan" dipilih karena rute yang saling menyilang selalu bisa diperpendek dengan cara itu. Memilih tetangga yang tepat sering lebih penting daripada rumus pendinginannya.
`
    }
  ],

  kode: {
    python: String.raw`# Menaksir pi, mengurangi galat, risiko jadwal, golden section, dan rute kurir
import math, random
random.seed(12)
print("1) Menaksir pi dengan titik acak")
for n in (100, 10000, 400000):
    m = sum(random.random() ** 2 + random.random() ** 2 < 1 for _ in range(n)) / n
    print(f"   {n:>7} titik: {4 * m:.4f} +- {4 * 1.96 * math.sqrt(m * (1 - m) / n):.4f}")

print("\n2) Integral e^x dari 0 sampai 1, 1.000 titik: simpangan taksiran dari 200 kali ulang")
def ulang(f):
    h = [f() for _ in range(200)]; m = sum(h) / 200; return math.sqrt(sum((v - m) ** 2 for v in h) / 199)
biasa = lambda: sum(math.exp(random.random()) for _ in range(1000)) / 1000
pasang = lambda: sum(math.exp(u) + math.exp(1 - u) for u in (random.random() for _ in range(500))) / 1000
lapis = lambda: sum(math.exp((i + random.random()) / 1000) for i in range(1000)) / 1000
for nama, f in (("acak biasa", biasa), ("berpasangan", pasang), ("berlapis", lapis)): print(f"   {nama:<12} {ulang(f):.1e}")

print("\n3) Proyek 4 tahap, setiap tahap (tercepat, wajar, terlama) hari")
T = [(8, 10, 20), (12, 15, 30), (5, 7, 16), (6, 8, 14)]
h = sorted(sum(random.triangular(a, c, b) for a, b, c in T) for _ in range(20000))
print(f"   jumlah yang wajar {sum(b for _, b, _ in T)} hari; peluang selesai dalam 40 hari: {sum(v <= 40 for v in h) / 20000:.0%}")
print(f"   janji yang 80% aman: {h[16000]:.0f} hari, 95% aman: {h[19000]:.0f} hari")

g = (math.sqrt(5) - 1) / 2
def emas(f, a, b, tol=1e-6):
    c, d = b - g * (b - a), a + g * (b - a); fc, fd, n = f(c), f(d), 2
    while b - a > tol:
        if fc < fd: b, d, fd = d, c, fc; c = b - g * (b - a); fc = f(c)
        else: a, c, fc = c, d, fd; d = a + g * (b - a); fd = f(d)
        n += 1
    return (a + b) / 2, n
x, n = emas(lambda r: 2 * math.pi * r * r + 2 * 330 / r, 1, 10)
print(f"\n4) Kaleng 330 ml paling hemat bahan: jari-jari {x:.3f} cm, tinggi {330 / math.pi / x / x:.3f} cm, {n} hitungan")

kota = [(random.random(), random.random()) for _ in range(25)]
J = [[math.dist(a, b) for b in kota] for a in kota]; L = lambda r: sum(J[r[i - 1]][r[i]] for i in range(25))
def cari(T, seed, N=20000):
    R = random.Random(seed); r = list(range(25)); R.shuffle(r); k = b = L(r)
    for _ in range(N):
        i, j = sorted(R.sample(range(25), 2)); c = r[:i] + r[i:j + 1][::-1] + r[j + 1:]; v = L(c)
        if v < k or (T > 1e-9 and R.random() < math.exp((k - v) / T)): r, k = c, v; b = min(b, k)
        T *= 0.9995
    return b
turun, anneal = [cari(0, s) for s in range(6)], [cari(0.5, s) for s in range(6)]
print(f"\n5) Rute 25 alamat, 6 kali dari awal acak: selalu turun {min(turun):.3f}-{max(turun):.3f}, annealing {min(anneal):.3f}-{max(anneal):.3f}")`
  },

  output: `1) Menaksir pi dengan titik acak
       100 titik: 3.3200 +- 0.2945
     10000 titik: 3.1236 +- 0.0324
    400000 titik: 3.1423 +- 0.0051

2) Integral e^x dari 0 sampai 1, 1.000 titik: simpangan taksiran dari 200 kali ulang
   acak biasa   1.6e-02
   berpasangan  2.5e-03
   berlapis     1.7e-05

3) Proyek 4 tahap, setiap tahap (tercepat, wajar, terlama) hari
   jumlah yang wajar 40 hari; peluang selesai dalam 40 hari: 2%
   janji yang 80% aman: 55 hari, 95% aman: 60 hari

4) Kaleng 330 ml paling hemat bahan: jari-jari 3.745 cm, tinggi 7.490 cm, 36 hitungan

5) Rute 25 alamat, 6 kali dari awal acak: selalu turun 4.254-4.602, annealing 4.254-4.514`,

  proyek: [
    {
      nama: 'Berapa lama aplikasi laundry selesai? (rencana proyek Pemrograman Web)',
      isi: `Dalam rencana aplikasi laundry, kerjanya ditaksir **83 hari-orang**. Angka itu jumlah dari taksiran "wajar" setiap bagian. Contoh kode nomor 3 menunjukkan masalahnya: jumlah dari taksiran wajar hampir selalu **terlalu optimis**.

Penyebabnya bukan pembuatnya yang ceroboh. Taksiran kerja itu miring: sesuatu yang wajar 10 hari jarang selesai dalam 5, tetapi sering menjadi 20. Kalau puluhan bagian semuanya miring ke arah yang sama, jumlahnya ikut miring.

Dengan Monte Carlo, taksiran itu bisa ditulis lebih jujur: bukan "83", melainkan "83 kalau semuanya berjalan wajar, dan sebutkan angka yang 80% aman". Yang dibutuhkan hanya tiga angka per bagian (tercepat, wajar, terlama) dan sepuluh baris kode. Percakapan dengan klien menjadi tentang **risiko**, bukan tentang siapa yang terlalu lambat.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Melaporkan taksiran tanpa selangnya.', kenapa: 'Orang mengira angkanya pasti.', benar: 'Selalu sertakan ±.' },
    { salah: 'Menambah percobaan 10 kali dan berharap 10 kali lebih teliti.', kenapa: 'Hanya 3,2 kali.', benar: 'Pakai cara berlapis atau kuasi-acak.' },
    { salah: 'Berhenti di minimum pertama.', kenapa: 'Bisa jadi hanya cekungan.', benar: 'Mulai dari beberapa titik.' },
    { salah: `Memakai \`random\` untuk kata sandi atau undian.`, kenapa: 'Bisa ditebak.', benar: `Pakai modul \`secrets\`.` }
  ],

  analogi: `Bayangkan **mencicipi sup sepanci besar**.

Kamu tidak perlu meminum semuanya untuk tahu asinnya. Aduk dulu (**acak**), lalu cicipi beberapa sendok (**sampel**). Sepanci atau sekolam, jumlah sendok yang dibutuhkan hampir sama. Itulah Monte Carlo.

Kalau tidak diaduk, dan kamu hanya mencicipi permukaannya, seribu sendok pun memberi jawaban yang salah.`,

  latihan: [
    'Dari 2.500 percobaan, 400 berhasil. Berapa taksiran peluang dan selang 95%-nya?',
    'Berapa percobaan lagi supaya selangnya menjadi ±0,5%?',
    'Golden section pada selang selebar 10 dengan toleransi 0,001. Berapa langkah?',
    'Tulis bootstrap untuk selang kepercayaan **median**, lalu bandingkan dengan rata-rata pada data yang punya pencilan.',
    'Tim mengusulkan memakai algoritma genetika untuk mencari suhu terbaik oven dari satu tombol. Setujukah kamu? Jelaskan urutan cara yang seharusnya dicoba.'
  ],
  kunci: [
    {
      petunjuk: 'p = 400/2500, lalu 1,96·√(p(1 − p)/n).',
      jawab: `p = **0,16**

√(0,16 × 0,84/2500) = 0,00733, dikali 1,96 = 0,0144

Selang: **14,6% sampai 17,4%**`
    },
    {
      petunjuk: 'n = 1,96²·p(1 − p)/0,005².',
      jawab: `3,8416 × 0,1344/0,000025 = 20.653 percobaan

Butuh sekitar **18.150 lagi**. Mempersempit 2,9 kali butuh 8,3 kali lebih banyak.`
    },
    {
      petunjuk: 'Setiap langkah menyisakan 0,618.',
      jawab: `ln(0,001/10)/ln(0,618) = 9,21/0,481 = **19,1**, jadi 20 langkah

Bagi tiga biasa menyisakan 0,667 dengan **dua** hitungan per langkah: 46 hitungan.`
    },
    {
      petunjuk: 'Ambil ulang data dengan pengembalian, hitung median setiap kali.',
      bahasa: 'python',
      kode: `import random
random.seed(10)
data = [round(random.gauss(200, 25)) for _ in range(38)] + [1900, 2400]          # ms, dua permintaan macet
def median(x): x = sorted(x); n = len(x); return (x[n // 2] + x[(n - 1) // 2]) / 2
rata = lambda x: sum(x) / len(x)
def selang(x, f, n=2000):
    h = sorted(f(random.choices(x, k=len(x))) for _ in range(n)); return h[int(n * .025)], h[int(n * .975)]
for nama, f in (("rata-rata", rata), ("median", median)):
    a, b = selang(data, f); print(f"{nama:<10} {f(data):6.1f} ms, selang 95%: {a:.0f} sampai {b:.0f}")
print(f"tanpa dua permintaan macet, rata-ratanya {rata(data[:-2]):.1f} ms")`,
      keluaran: `rata-rata   297.6 ms, selang 95%: 196 sampai 447
median      194.5 ms, selang 95%: 190 sampai 206
tanpa dua permintaan macet, rata-ratanya 200.1 ms`,
      catatan: `Tidak ada rumus sederhana untuk galat baku median. Bootstrap tidak peduli: ganti \`median\` dengan persentil 95, rasio, atau apa pun, dan kodenya tetap sama.`
    },
    {
      petunjuk: 'Mulai dari yang paling sederhana.',
      jawab: `Tidak setuju. Satu tombol dan satu lembah tidak membutuhkan populasi.

Urutannya:

1. **Gambar**: ukur 5 suhu, lihat bentuknya. Sering sudah cukup
2. **Golden section** kalau hanya ada satu lembah: sekitar 8 pengukuran untuk ketelitian 2%
3. Kalau pengukurannya **berderau** atau mahal: cocokkan parabola ke 6–8 titik, lalu ambil puncaknya
4. Kalau ada 3–10 tombol: Nelder–Mead, atau optimasi Bayes kalau setiap percobaan butuh sejam
5. Algoritma genetika: hanya kalau tombolnya banyak, sebagian berupa pilihan (bukan angka), dan percobaannya **murah** karena butuh ribuan

Setiap percobaan oven memakan adonan sungguhan. Cara yang butuh 2.000 percobaan bukan canggih, melainkan salah tempat.`
    }
  ]
});
