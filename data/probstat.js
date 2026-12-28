/* ============================================================
   probstat.js — materi Probabilitas dan Statistika (Semester 2)

   Materi kuliahnya tidak tersimpan; yang ada di
   "Semester Dua/Probabilitas dan Statistika" hanya proyek
   kelompok "Kalkulator BMI" (Flask + Python) yang menghitung
   mean, median, dan modus dari data berat, tinggi, dan BMI.

   Kasus BMI itu dipakai sebagai contoh di topik statistika
   deskriptif. Sisanya disusun dari pengetahuan umum, dipilih
   yang benar-benar terpakai di Informatika.

   Tiga topik tambahan (peubah acak & nilai harapan, uji
   hipotesis, korelasi & regresi) disusun dari REFERENSI LUAR --
   keterangan lengkapnya ada di kepala bagian tambahan di bawah.
   ============================================================ */

TOPICS.push({
  id: 'probstat-deskriptif',
  judul: 'Statistika Deskriptif',
  kategori: 'probstat',
  tag: ['mean', 'median', 'modus', 'simpangan baku', 'pencilan', 'paradoks Simpson'],
  ringkas: 'Rata-rata 65 kg, dan enam dari sepuluh orang beratnya di bawah itu.',

  fungsi: `**Meringkas data tanpa menyesatkan orang yang membacanya.**

Terpakai di:

- **Bab hasil** tugas akhir — hampir selalu diminta
- **Laporan kinerja** sistem, penjualan, atau nilai
- **Data Mining** — pemahaman awal sebelum memodelkan apa pun
- **Membaca berita** yang mengutip angka rata-rata

Yang paling sering menyelamatkan: **bandingkan rata-rata dengan mediannya.**

Kalau keduanya berjauhan, datamu punya ekor panjang — dan rata-rata menggambarkan sesuatu yang tidak dialami siapa pun. Pemeriksaan ini satu baris kode dan sebaiknya dilakukan setiap kali.

Dan jebakan yang paling berbahaya: **menggabungkan kelompok bisa membalik kesimpulan.** Sebuah kelompok bisa unggul di setiap bagian dan kalah secara total — itu paradoks Simpson, dan ia terjadi di data nyata.`,

  feynman: {
    inti: `Kamu ditanya, "Teman-teman kosmu uang sakunya berapa?" Tidak mungkin menyebut semuanya, jadi kamu butuh **satu angka wakil**. Rata-rata adalah wakil yang adil tetapi mudah terseret: satu anak orang kaya sudah cukup mengubahnya. Median adalah orang yang berdiri **tepat di tengah** barisan, dan ia tidak peduli sekaya apa orang di ujung.

Satu angka wakil saja belum cukup. Sebutkan juga **seberapa beragam** isinya. "Rata-rata suhu 27 derajat" berarti lain kalau sehari bisa 15 lalu 39.`,
    istilah: [
      { awam: 'bagi rata', teknis: 'mean' },
      { awam: 'yang berdiri di tengah barisan', teknis: 'median' },
      { awam: 'yang paling sering muncul', teknis: 'modus' },
      { awam: 'seberapa beragam', teknis: 'simpangan baku' },
      { awam: 'satu yang menyeret semuanya', teknis: 'pencilan (outlier)' }
    ],
    uji: [
      'Kapan median lebih jujur daripada rata-rata?',
      'Kenapa data yang kosong tidak boleh dihitung sebagai nol?',
      'Apa yang hilang kalau laporan hanya menyebut rata-rata?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa meringkas satu data nyata secara jujur, dan mengenali kapan ringkasannya menyesatkan.`,
    alat: [
      'Python 3',
      'Satu data nyata — nilai kelas, waktu tanggap, atau apa pun'
    ],
    langkah: [
      { judul: 'Kumpulkan data nyata, bukan buatan',
        isi: `Ambil sesuatu yang benar-benar kamu punya: nilai satu kelas, waktu muat halaman, atau berat teman sekelas.

Data buatan selalu rapi. Data nyata punya pencilan, dan pencilan itulah yang mengajarkan.` },
      { judul: 'Hitung ketiga ukuran pemusatan sendiri',
        isi: `Tulis fungsi \`rata\`, \`median\`, dan \`modus\` sendiri, jangan pakai pustaka.

Tangani dua kasus khusus pada modus: **tidak ada** modus, dan **lebih dari satu**. Keduanya nyata, dan keduanya sering dilupakan.` },
      { judul: 'Bandingkan rata-rata dengan median',
        isi: `- rata-rata **jauh di atas** median → ekor panjang ke kanan
- rata-rata **jauh di bawah** median → ekor panjang ke kiri
- **berdekatan** → cukup setangkup, rata-rata aman

Ini pemeriksaan yang harus jadi kebiasaan.` },
      { judul: 'Buktikan sendiri kekukuhan median',
        isi: `Ubah nilai terbesarmu menjadi sepuluh kali lipat, lalu hitung ulang.

Rata-rata melonjak; median **tidak bergerak sama sekali**. Melihatnya sendiri membuat kata "kukuh" berhenti jadi istilah hafalan.` },
      { judul: 'Selalu sertakan sebarannya',
        isi: `Hitung jangkauan, simpangan baku, dan IQR.

Lalu buat dua kumpulan data dengan rata-rata **sama persis** tetapi sebaran sangat berbeda. Tunjukkan bahwa melaporkan rata-rata saja menyembunyikan seluruh perbedaannya.` },
      { judul: 'Buktikan kenapa pembaginya n−1',
        isi: `Buat populasi besar, ambil ribuan sampel kecil, lalu hitung ragamnya dengan pembagi \`n\` dan \`n-1\`.

Rata-rata taksiran dengan \`n\` akan **terlalu kecil** secara sistematis. Angkanya membuktikan sendiri.` },
      { judul: 'Cari pencilan lalu telusuri asalnya',
        isi: `Pakai dua aturan: tiga simpangan baku, dan \`Q1 - 1,5 IQR\` sampai \`Q3 + 1,5 IQR\`.

Untuk tiap pencilan, tanyakan: **salah ketik, atau kejadian nyata?**

Jangan buang tanpa jawaban. Pencilan sering justru temuannya.` },
      { judul: 'Susun contoh paradoks Simpson sendiri',
        isi: `Buat dua kelompok, masing-masing dipecah dua bagian, dengan angka yang kamu tentukan.

Atur supaya satu kelompok unggul di **kedua bagian** dan kalah secara **gabungan**.

Menyusunnya sendiri jauh lebih melekat daripada membacanya.` }
    ],
    cek: [
      'Kamu selalu melaporkan pemusatan bersama ukuran sebarannya',
      'Kamu sudah membuktikan sendiri bahwa median tidak bergerak saat pencilan digandakan',
      'Setiap pencilan yang kamu buang punya alasan yang tercatat'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa rata-rata sering menyesatkan',

  konsep: `
Statistika deskriptif adalah **meringkas data** supaya bisa dipahami. Kedengarannya sederhana, dan justru di situ bahayanya: setiap ringkasan **membuang keterangan**, dan yang dibuang kadang justru yang paling penting.

**Tiga ukuran pemusatan**

- **Rata-rata** (*mean*) — jumlah dibagi banyaknya
- **Median** — nilai tengah setelah diurutkan
- **Modus** — nilai yang paling sering muncul

Ketiganya menjawab pertanyaan *"nilai khasnya berapa"*, dan ketiganya bisa memberi jawaban yang **sangat berbeda** untuk data yang sama.

**Kapan memakai yang mana**

| Ukuran | Kuat di | Lemah di |
|---|---|---|
| Rata-rata | data setangkup, semua nilai ikut dihitung | **hancur oleh pencilan** |
| Median | data melenceng, ada pencilan | mengabaikan besarnya nilai |
| Modus | data kategori — warna, merek | bisa tidak ada, atau lebih dari satu |

Kaidah praktisnya: **kalau datamu punya ekor panjang, laporkan median.**

Gaji, harga rumah, waktu tanggap peladen, jumlah pengikut — semuanya punya ekor panjang. Untuk data seperti itu, rata-rata menggambarkan sesuatu yang **tidak dialami siapa pun**.

**Kenapa median tahan pencilan**

Karena median cuma peduli **urutan**, bukan besarnya.

Mengubah nilai terbesar dari 120 menjadi 1200 sama sekali tidak menggeser median — ia tetap yang paling akhir. Tetapi rata-ratanya melonjak.

Sifat ini punya nama: **kekukuhan** (*robustness*). Ukuran yang kukuh tidak mudah dirusak oleh sedikit data yang aneh, entah karena salah ketik, alat rusak, atau kejadian luar biasa.

**Pemusatan saja tidak cukup**

Dua kumpulan data bisa punya rata-rata **sama persis** dan sama sekali berbeda:

- \`[50, 50, 50, 50, 50]\` — rata-rata 50, semuanya sama
- \`[10, 30, 50, 70, 90]\` — rata-rata 50, sebarannya lebar

Karena itu ringkasan yang jujur **selalu** menyebutkan sebarannya juga.

**Ukuran sebaran**

- **Jangkauan** — terbesar dikurangi terkecil. Sederhana, dan sangat peka pencilan.
- **Ragam** (*variance*) — rata-rata kuadrat simpangan dari rata-rata
- **Simpangan baku** — akar ragam, satuannya kembali seperti data aslinya
- **Jangkauan antar-kuartil** (IQR) — Q3 dikurangi Q1, kukuh terhadap pencilan

Kuadratnya bukan mempersulit. Ia dipakai supaya simpangan positif dan negatif **tidak saling meniadakan**, dan supaya simpangan besar diberi bobot lebih.

**Kenapa ragam sampel dibagi n−1**

Ini yang paling sering dihafal tanpa dipahami.

Kalau kamu punya seluruh populasi, bagi dengan \`n\`. Kalau kamu punya sampel dan ingin **menaksir** ragam populasi, bagi dengan \`n-1\`.

Sebabnya: simpangan diukur dari rata-rata **sampel**, yang menurut definisinya sudah berada di tengah sampel itu. Jaraknya jadi **lebih kecil** daripada jarak ke rata-rata populasi yang sebenarnya. Membagi \`n-1\` mengoreksi kecenderungan menaksir terlalu rendah itu.

**Mengenali pencilan**

Dua cara yang lazim:

- lebih dari **tiga simpangan baku** dari rata-rata
- di luar \`Q1 - 1,5 IQR\` sampai \`Q3 + 1,5 IQR\`

Dan setelah menemukannya, **jangan langsung dibuang**. Tanyakan dulu: salah ketik, atau kejadian nyata yang penting? Pencilan sering justru **temuannya**, bukan gangguannya.

**Paradoks Simpson**

Ini jebakan paling berbahaya dalam meringkas data: **menggabungkan kelompok bisa membalik kesimpulan.**

Sebuah kelompok bisa lebih unggul di **setiap** bagian, dan kalah ketika semuanya dijumlahkan — kalau komposisi bagiannya berbeda.

Karena itu, sebelum menggabungkan, tanyakan: **apakah komposisi tiap kelompok sebanding?** Kalau tidak, ringkasan gabungannya bisa menyesatkan.

**Diagram kotak (boxplot)**

Satu gambar untuk lima angka: minimum, kuartil bawah (Q1), median, kuartil atas (Q3), dan maksimum.

- **Kotaknya** dari Q1 sampai Q3, berisi separuh data yang di tengah
- **Garis di dalam kotak** adalah median
- **Kumisnya** sampai data terjauh yang masih dalam 1,5 × IQR dari kotaknya
- **Titik di luar kumis** adalah calon pencilan

Diagram ini paling berguna untuk membandingkan beberapa kelompok berdampingan.

**Kemencengan (skewness)**

Bandingkan rata-rata dengan median. Untuk data 2, 3, 3, 4, 5, 5, 6, 7, 8, 20, mediannya 5 dan rata-ratanya 6,3. Rata-ratanya tertarik oleh angka 20.

- Rata-rata lebih besar: biasanya **menceng ke kanan**, ekornya panjang ke arah nilai besar
- Rata-rata lebih kecil: biasanya **menceng ke kiri**
- Hampir sama: kurang lebih simetris

Ini aturan praktis. Lihat juga histogramnya, karena ada data yang tidak mengikutinya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# SATU PENCILAN, DUA UKURAN YANG BERBEDA NASIB\n#\n# Berat 10 orang, salah satunya 120 kg:\n#\n#   ukuran        dengan 120kg    tanpa    selisih\n#   rata-rata             65.3     59.2       -6.1\n#   median                60.0     58.0       -2.0\n#\n# Rata-rata bergeser 6.1 kg; median cuma 2.0 kg.\n#\n# Median cuma peduli URUTAN, bukan besarnya.\n# Ubah 120 menjadi 1200 dan median TIDAK BERGERAK\n# sama sekali -- ia tetap nilai paling akhir.',
      penjelasan: `
Perbedaan antara rata-rata dan median terlihat kecil di kelas dan **menentukan** di kerja nyata. Alasannya bisa dipahami sampai tuntas, dan setelah itu ia tidak akan tertukar lagi.

Mulai dari cara keduanya dihitung.

**Rata-rata menjumlahkan semua nilai.** Setiap angka ikut, dan **besarnya** ikut. Satu nilai yang sepuluh kali lebih besar menyumbang sepuluh kali lebih banyak ke jumlahnya.

**Median mengurutkan lalu mengambil yang tengah.** Setiap angka ikut, tetapi hanya **posisinya** yang dipakai. Nilai terbesar cuma dianggap "yang paling akhir" — entah ia 120 atau 1200 atau sejuta.

Dari beda itu, semuanya mengikuti.

Ubah 120 kg menjadi 1200 kg. Rata-rata melonjak dari 65,3 menjadi 173,3. Median **sama sekali tidak bergerak** — orang itu masih yang paling akhir dalam urutan, dan yang di tengah masih orang yang sama.

Ini bukan sekadar keingintahuan. Ia menentukan laporan mana yang boleh dipercaya.

Bayangkan berita berjudul *"rata-rata gaji lulusan program ini Rp 15 juta"*. Angkanya mungkin benar secara aritmetika. Tetapi kalau satu orang dari seratus menjadi pendiri perusahaan besar, ia sendirian bisa menaikkan rata-rata seluruh angkatan — sementara **sembilan puluh sembilan lainnya** berpenghasilan jauh di bawahnya.

Median akan menceritakan yang sebenarnya.

Sekarang cara mengenali data yang seperti ini tanpa menggambar apa pun: **bandingkan rata-rata dengan mediannya.**

- **rata-rata jauh di atas median** → ada ekor panjang ke kanan; beberapa nilai sangat besar
- **rata-rata jauh di bawah median** → ekor panjang ke kiri
- **keduanya berdekatan** → sebarannya cukup setangkup, rata-rata aman dipakai

Pemeriksaan ini gratis, satu baris kode, dan sebaiknya dilakukan **setiap kali** kamu melaporkan rata-rata.

Lalu, kapan rata-rata justru yang benar?

Ketika kamu benar-benar peduli pada **totalnya**. Kalau kamu memesan makanan untuk seratus orang, yang kamu butuhkan rata-rata porsi — karena rata-rata dikali jumlah orang memberi total yang harus disiapkan. Median tidak punya sifat itu.

Jadi pertanyaannya bukan *"mana yang lebih baik"*. Pertanyaannya: **apakah saya butuh nilai yang khas, atau butuh totalnya?**

Yang pertama median. Yang kedua rata-rata.

Dan satu kebiasaan yang menutup semuanya: **laporkan keduanya, beserta ukuran sebarannya**. Tiga angka masih ringkas, dan hampir tidak mungkin menyesatkan.
`
    }
  ],

  kode: { python: String.raw`# ============================================
# Statistika deskriptif: kasus proyek BMI
# ============================================
import math
from collections import Counter

# --------------------------------------------
# 1. Data dari kasus BMI
# --------------------------------------------
ORANG = [
    ("Andi",   55, 165), ("Budi",   62, 170), ("Citra",  48, 158),
    ("Dedi",   70, 172), ("Eka",    52, 160), ("Fajar",  68, 175),
    ("Gita",   45, 155), ("Hana",   58, 163), ("Indra",  75, 178),
    ("Joko",  120, 168),
]
def bmi(berat, tinggi_cm):
    return berat / (tinggi_cm / 100) ** 2

NILAI = [bmi(b, t) for _, b, t in ORANG]
BERAT = [b for _, b, _ in ORANG]

print("--- data ---")
print("  " + "nama".ljust(8) + "berat".rjust(7) + "tinggi".rjust(8)
      + "BMI".rjust(8) + "  kategori")
def kategori(v):
    if v < 18.5:  return "kurus"
    if v < 25.0:  return "normal"
    if v < 30.0:  return "gemuk"
    return "obesitas"
for (n, b, t), v in zip(ORANG, NILAI):
    print("  " + n.ljust(8) + str(b).rjust(7) + str(t).rjust(8)
          + ("%.1f" % v).rjust(8) + "  " + kategori(v))

# --------------------------------------------
# 2. Tiga ukuran pemusatan
# --------------------------------------------
def rata(d):
    return sum(d) / len(d)

def median(d):
    s = sorted(d)
    n = len(s)
    return s[n // 2] if n % 2 else (s[n // 2 - 1] + s[n // 2]) / 2

def modus(d):
    c = Counter(d)
    m = max(c.values())
    if m == 1:
        return None
    return sorted(k for k, v in c.items() if v == m)

print("")
print("--- tiga ukuran pemusatan (berat badan) ---")
print("  rata-rata : " + ("%.1f kg" % rata(BERAT)))
print("  median    : " + ("%.1f kg" % median(BERAT)))
print("  modus     : " + str(modus(BERAT) or "tidak ada (semua muncul sekali)"))
print("")
print("  Rata-rata " + ("%.1f" % rata(BERAT))
      + " kg, tetapi " + str(sum(1 for b in BERAT if b < rata(BERAT)))
      + " dari 10 orang beratnya DI BAWAH itu.")
print("  Satu orang 120 kg menarik rata-ratanya ke atas.")

# --------------------------------------------
# 3. Buang pencilan, lihat mana yang goyah
# --------------------------------------------
TANPA = [b for b in BERAT if b != 120]
print("")
print("--- pengaruh satu pencilan ---")
print("  " + "ukuran".ljust(12) + "dengan 120kg".rjust(14)
      + "tanpa".rjust(9) + "selisih".rjust(10))
for nama, f in (("rata-rata", rata), ("median", median)):
    a, b = f(BERAT), f(TANPA)
    print("  " + nama.ljust(12) + ("%.1f" % a).rjust(14)
          + ("%.1f" % b).rjust(9)
          + ("%+.1f" % (b - a)).rjust(10))
print("")
print("  Rata-rata bergeser jauh; median hampir tidak.")
print("  Median TAHAN pencilan karena ia cuma peduli")
print("  URUTAN, bukan besarnya. Kalau datamu punya")
print("  ekor panjang -- gaji, waktu tanggap, harga --")
print("  laporkan median, bukan rata-rata.")

# --------------------------------------------
# 4. Sebaran: dua data, rata-rata sama
# --------------------------------------------
A = [50, 50, 50, 50, 50]
B = [10, 30, 50, 70, 90]

def ragam(d, sampel=True):
    m = rata(d)
    pembagi = len(d) - 1 if sampel else len(d)
    return sum((x - m) ** 2 for x in d) / pembagi

def simpangan(d, sampel=True):
    return math.sqrt(ragam(d, sampel))

print("")
print("--- rata-rata sama, sebaran beda ---")
for nama, d in (("A", A), ("B", B)):
    print("  " + nama + " = " + str(d))
    print("      rata-rata  " + ("%.1f" % rata(d))
          + "   jangkauan " + str(max(d) - min(d))
          + "   simpangan baku " + ("%.2f" % simpangan(d)))
print("")
print("  Rata-rata saja tidak cukup. Yang sering menentukan")
print("  justru SEBARANnya: 'rata-rata 50' bisa berarti")
print("  semua orang 50, atau setengahnya 10 dan setengahnya 90.")

# --------------------------------------------
# 5. Kenapa pembaginya n-1
# --------------------------------------------
print("")
print("--- kenapa ragam sampel dibagi n-1 ---")
import random
_rp = random.Random(9)
POP = [_rp.gauss(0, 1) for _ in range(100000)]
r = random.Random(4)
kumpul_n, kumpul_n1 = [], []
for _ in range(3000):
    s = r.sample(POP, 5)
    kumpul_n.append(ragam(s, sampel=False))
    kumpul_n1.append(ragam(s, sampel=True))
sejati = ragam(POP, sampel=False)
print("  ragam populasi sejati        : " + ("%.4f" % sejati))
print("  rata-rata taksiran /n        : " + ("%.4f" % rata(kumpul_n))
      + "   (terlalu kecil)")
print("  rata-rata taksiran /(n-1)    : " + ("%.4f" % rata(kumpul_n1))
      + "   (pas)")
print("")
print("  Membagi n MENAKSIR TERLALU RENDAH secara sistematis,")
print("  karena simpangan diukur dari rata-rata SAMPEL yang")
print("  kebetulan sudah dekat dengan datanya sendiri.")
print("  Pembagi n-1 mengoreksinya.")

# --------------------------------------------
# 6. Rata-rata bisa menyesatkan: paradoks Simpson
# --------------------------------------------
print("")
print("--- rata-rata gabungan bisa membalik kesimpulan ---")
# (lulus, ikut) per kelompok
DOSEN = {
    "Dosen A": {"pagi": (18, 20), "malam": (40, 80)},
    "Dosen B": {"pagi": (68, 80), "malam": (9, 20)},
}
for nama, kel in DOSEN.items():
    lulus = sum(v[0] for v in kel.values())
    ikut = sum(v[1] for v in kel.values())
    rinci = "   ".join(
        k + " " + ("%.0f%%" % (v[0] / v[1] * 100)) for k, v in kel.items())
    print("  " + nama + "  " + rinci
          + "   GABUNGAN " + ("%.0f%%" % (lulus / ikut * 100)))
print("")
print("  Dosen A menang di KEDUA kelas, dan tetap kalah")
print("  secara gabungan. Sebabnya: A mengajar 80 dari 100")
print("  mahasiswanya di kelas malam yang memang lebih sulit,")
print("  sementara B kebanyakan mengajar kelas pagi.")
print("  Menggabungkan kelompok yang komposisinya berbeda")
print("  bisa MEMBALIK kesimpulan. Ini paradoks Simpson.")` },
  output: `--- data ---
  nama      berat  tinggi     BMI  kategori
  Andi         55     165    20.2  normal
  Budi         62     170    21.5  normal
  Citra        48     158    19.2  normal
  Dedi         70     172    23.7  normal
  Eka          52     160    20.3  normal
  Fajar        68     175    22.2  normal
  Gita         45     155    18.7  normal
  Hana         58     163    21.8  normal
  Indra        75     178    23.7  normal
  Joko        120     168    42.5  obesitas

--- tiga ukuran pemusatan (berat badan) ---
  rata-rata : 65.3 kg
  median    : 60.0 kg
  modus     : tidak ada (semua muncul sekali)

  Rata-rata 65.3 kg, tetapi 6 dari 10 orang beratnya DI BAWAH itu.
  Satu orang 120 kg menarik rata-ratanya ke atas.

--- pengaruh satu pencilan ---
  ukuran        dengan 120kg    tanpa   selisih
  rata-rata             65.3     59.2      -6.1
  median                60.0     58.0      -2.0

  Rata-rata bergeser jauh; median hampir tidak.
  Median TAHAN pencilan karena ia cuma peduli
  URUTAN, bukan besarnya. Kalau datamu punya
  ekor panjang -- gaji, waktu tanggap, harga --
  laporkan median, bukan rata-rata.

--- rata-rata sama, sebaran beda ---
  A = [50, 50, 50, 50, 50]
      rata-rata  50.0   jangkauan 0   simpangan baku 0.00
  B = [10, 30, 50, 70, 90]
      rata-rata  50.0   jangkauan 80   simpangan baku 31.62

  Rata-rata saja tidak cukup. Yang sering menentukan
  justru SEBARANnya: 'rata-rata 50' bisa berarti
  semua orang 50, atau setengahnya 10 dan setengahnya 90.

--- kenapa ragam sampel dibagi n-1 ---
  ragam populasi sejati        : 1.0000
  rata-rata taksiran /n        : 0.8028   (terlalu kecil)
  rata-rata taksiran /(n-1)    : 1.0036   (pas)

  Membagi n MENAKSIR TERLALU RENDAH secara sistematis,
  karena simpangan diukur dari rata-rata SAMPEL yang
  kebetulan sudah dekat dengan datanya sendiri.
  Pembagi n-1 mengoreksinya.

--- rata-rata gabungan bisa membalik kesimpulan ---
  Dosen A  pagi 90%   malam 50%   GABUNGAN 58%
  Dosen B  pagi 85%   malam 45%   GABUNGAN 77%

  Dosen A menang di KEDUA kelas, dan tetap kalah
  secara gabungan. Sebabnya: A mengajar 80 dari 100
  mahasiswanya di kelas malam yang memang lebih sulit,
  sementara B kebanyakan mengajar kelas pagi.
  Menggabungkan kelompok yang komposisinya berbeda
  bisa MEMBALIK kesimpulan. Ini paradoks Simpson.`,

  proyek: [
    {
      nama: 'Orang dengan berat nol kilogram (kalkulator BMI kelompok)',
      isi: `Situs BMI kelompokku menghitung rata-rata, median, dan modus untuk sekelompok orang. Rumus ketiganya sudah benar. Yang kuperiksa sekarang adalah apa yang terjadi kalau ada data yang **gagal dibaca**: programnya memasukkan angka **0**.

| Data | Rata-rata BMI | Median BMI |
|---|---|---|
| 4 orang | 21,97 | 22,13 |
| 4 orang + 1 data gagal | **17,58** | 21,48 |

Rata-ratanya jatuh ke bawah 18,5, sehingga kelompok yang sehat terlihat kekurangan berat badan. Mediannya hanya bergeser sedikit, dan itu contoh langsung kenapa median disebut **tahan pencilan**.

Formulirnya memang meminta angka, tetapi batas bawahnya \`min="0"\`, jadi angka 0 tetap bisa dikirim. "Tidak ada data" dan "nol" adalah dua hal yang berbeda. Lewati datanya, dan tulis "4 dari 5 orang terhitung".`
    },
    {
      nama: 'Modus yang hanya menyebut satu nama (kalkulator BMI kelompok)',
      isi: `Untuk data 60, 60, 70, 70, 80 ada **dua** modus. Programnya menjawab 60. Kalau urutannya diubah menjadi 70, 60, 60, 70, 80, jawabannya menjadi 70. Hasil statistik tidak boleh bergantung pada urutan mengetik. Kembalikan semua nilai yang frekuensinya tertinggi.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Melaporkan rata-rata untuk data yang punya ekor panjang.',
      kenapa: 'Gaji, harga, dan waktu tanggap punya sedikit nilai yang sangat besar, dan nilai itu menarik rata-rata jauh ke atas. Angka yang dihasilkan menggambarkan pengalaman yang tidak dialami siapa pun, dan sebagian besar data justru berada di bawahnya.',
      benar: 'Bandingkan rata-rata dengan mediannya lebih dulu, dan laporkan median bila keduanya berjauhan.'
    },
    {
      salah: 'Meringkas data hanya dengan ukuran pemusatan tanpa menyebut sebarannya.',
      kenapa: 'Dua kumpulan data bisa punya rata-rata sama persis dan sama sekali berbeda bentuknya. Rata-rata 50 bisa berarti semua orang 50, atau setengahnya 10 dan setengahnya 90, dan keputusan yang tepat untuk keduanya sangat berbeda.',
      benar: 'Sertakan simpangan baku atau jangkauan antar-kuartil setiap kali melaporkan ukuran pemusatan.'
    },
    {
      salah: 'Membagi dengan n saat menghitung ragam dari sebuah sampel.',
      kenapa: 'Simpangan diukur dari rata-rata sampel yang menurut definisinya sudah berada di tengah sampel itu, sehingga jaraknya lebih kecil daripada jarak ke rata-rata populasi sebenarnya. Akibatnya taksirannya terlalu rendah secara sistematis, bukan sesekali.',
      benar: 'Bagi dengan n dikurangi satu untuk sampel, dan dengan n hanya bila datamu memang seluruh populasi.'
    },
    {
      salah: 'Membuang pencilan begitu ditemukan supaya grafiknya rapi.',
      kenapa: 'Pencilan bisa berarti salah ketik, tetapi bisa juga berarti kejadian nyata yang justru paling penting: serangan, kecurangan, atau kegagalan besar. Membuangnya tanpa diperiksa berarti menghapus temuan sekaligus buktinya.',
      benar: 'Telusuri asal tiap pencilan lebih dulu, lalu putuskan membuang atau mempertahankannya dengan alasan yang dicatat.'
    },
    {
      salah: 'Menyimpulkan dari angka gabungan tanpa memeriksa komposisi kelompoknya.',
      kenapa: 'Paradoks Simpson menunjukkan sebuah kelompok bisa unggul di setiap bagian dan tetap kalah secara gabungan, bila komposisi bagiannya berbeda. Kesimpulan yang diambil dari angka gabungan bisa berlawanan dengan kenyataan di setiap bagiannya.',
      benar: 'Pecah data menurut kelompok yang relevan lebih dulu, dan gabungkan hanya bila komposisinya sebanding.'
    },
    {
      salah: 'Menganggap modus selalu ada dan selalu tunggal.',
      kenapa: 'Pada data ukuran yang tepat sampai desimal, sering tidak ada satu nilai pun yang muncul lebih dari sekali. Sebaliknya, sebuah data bisa punya dua atau lebih nilai dengan frekuensi tertinggi yang sama.',
      benar: 'Tangani ketiadaan modus dan modus ganda secara terpisah, dan pakai modus terutama untuk data kategori.'
    }
  ],

  analogi: `Bayangkan **sepuluh orang duduk di warung**, dan kamu ingin tahu *"berapa uang khas yang dipegang orang di sini"*.

Sembilan orang memegang sekitar lima puluh ribu. Satu orang, yang kebetulan mampir, memegang **lima ratus juta**.

**Rata-rata** menjumlahkan semuanya dan membagi sepuluh: sekitar **lima puluh juta** per orang.

Angka itu benar. Dan ia menggambarkan warung yang **tidak ada**. Tidak ada satu orang pun di situ yang memegang lima puluh juta.

**Median** mengurutkan sepuluh orang dari yang paling sedikit uangnya, lalu menunjuk yang di tengah: sekitar **lima puluh ribu**.

Itulah warung yang sebenarnya.

Sekarang perhatikan yang menarik. Kalau orang kaya itu ternyata memegang **lima miliar**, bukan lima ratus juta, rata-ratanya melonjak sepuluh kali lipat.

Median **tidak bergerak sama sekali**. Orang itu masih yang paling akhir dalam barisan, dan yang di tengah masih orang yang sama.

Dan kapan rata-rata justru yang benar? Kalau kamu bertanya *"cukupkah uang di warung ini untuk membeli motor"*. Untuk pertanyaan **total**, rata-rata yang menjawab.

Untuk pertanyaan **khas**, median.`,

  latihan: [
    'Hitung rata-rata, median, dan modus untuk data berat badan sepuluh orang, lalu jelaskan kenapa ketiganya berbeda.',
    'Tambahkan satu pencilan ke data itu, hitung ulang, dan bandingkan pergeseran rata-rata dengan pergeseran median.',
    'Buat dua kumpulan data dengan rata-rata sama tetapi simpangan baku sangat berbeda, lalu jelaskan akibatnya bagi keputusan.',
    'Jelaskan kenapa ragam memakai kuadrat, bukan nilai mutlak.',
    'Jalankan percobaan yang membandingkan taksiran ragam dengan pembagi n dan n dikurangi satu, lalu jelaskan hasilnya.',
    'Cari pencilan pada satu data nyata dengan aturan tiga simpangan baku dan dengan aturan IQR, lalu bandingkan temuannya.',
    'Berikan satu contoh pencilan yang justru merupakan temuan penting, bukan gangguan.',
    'Susun contoh paradoks Simpson sendiri dengan angka yang kamu tentukan, dan tunjukkan pembalikannya.',
    'Ambil satu berita yang menyebut rata-rata, lalu jelaskan apakah median akan menceritakan hal yang berbeda.',
    'Sebutkan satu keadaan di mana rata-rata justru lebih tepat daripada median, beserta alasannya.'
  ],
  kunci: [
    {
      petunjuk: 'Pakai data yang punya nilai kembar dan satu orang yang jauh lebih berat.',
      bahasa: 'python',
      kode: `import statistics as st

berat = [48, 52, 55, 55, 58, 60, 63, 67, 72, 95]
print("rata-rata:", st.mean(berat))
print("median   :", st.median(berat))
print("modus    :", st.mode(berat))
print("di bawah rata-rata:", sum(b < st.mean(berat) for b in berat), "dari", len(berat), "orang")`,
      keluaran: `rata-rata: 62.5
median   : 59.0
modus    : 55
di bawah rata-rata: 6 dari 10 orang`,
      catatan: `Ketiganya menjawab pertanyaan yang berbeda:

- **Rata-rata**: kalau berat totalnya dibagi rata, setiap orang mendapat berapa? Orang 95 kg ikut menariknya ke atas.
- **Median**: siapa yang berdiri di tengah kalau diurutkan? Yang dilihat hanya urutannya.
- **Modus**: berat mana yang paling sering muncul? Di sini 55, hanya karena ada dua orang.

Kalau rata-rata lebih besar dari median, datanya biasanya punya ekor panjang di kanan.`
    },
    {
      petunjuk: 'Tambahkan 150 kg, lalu hitung selisih masing-masing.',
      bahasa: 'python',
      kode: `import statistics as st

berat = [48, 52, 55, 55, 58, 60, 63, 67, 72, 95]
baru = berat + [150]
for nama, f in (("rata-rata", st.mean), ("median", st.median)):
    print(f"{nama:<10} {f(berat):.2f} menjadi {f(baru):.2f}, bergeser {f(baru) - f(berat):.2f}")
baru[-1] = 1500
print(f"kalau salah ketik 1500: rata-rata {st.mean(baru):.2f}, median {st.median(baru):.2f}")`,
      keluaran: `rata-rata  62.50 menjadi 70.45, bergeser 7.95
median     59.00 menjadi 60.00, bergeser 1.00
kalau salah ketik 1500: rata-rata 193.18, median 60.00`,
      catatan: `Rata-rata bergeser delapan kali lebih jauh daripada median.

Baris terakhir memperlihatkan bedanya dengan jelas. Salah ketik satu angka nol membuat rata-ratanya hampir 200 kg, sedangkan mediannya tetap 60. Median tidak peduli **seberapa jauh** pencilannya, hanya peduli di sisi mana ia berada.`
    },
    {
      petunjuk: 'Bayangkan dua kurir dengan waktu antar rata-rata 30 menit.',
      bahasa: 'python',
      kode: `import statistics as st

A = [29, 30, 31, 30, 29, 31, 30, 30]
B = [10, 55, 15, 50, 12, 48, 20, 30]
for nama, d in (("Kurir A", A), ("Kurir B", B)):
    print(f"{nama}: rata-rata {st.mean(d):.1f} menit, simpangan baku {st.stdev(d):.1f}, terlambat dari 35 menit: {sum(x > 35 for x in d)} dari {len(d)}")`,
      keluaran: `Kurir A: rata-rata 30.0 menit, simpangan baku 0.8, terlambat dari 35 menit: 0 dari 8
Kurir B: rata-rata 30.0 menit, simpangan baku 18.5, terlambat dari 35 menit: 3 dari 8`,
      catatan: `Kalau kamu hanya melihat rata-rata, kedua kurir sama saja. Kalau kamu berjanji "sampai dalam 35 menit", kurir A selalu menepatinya, sedangkan kurir B gagal 3 dari 8 kali.

Rata-rata dipakai untuk menghitung **total**, misalnya gaji per jam. Simpangan baku dipakai untuk membuat **janji**.`
    },
    {
      petunjuk: 'Jumlahkan dulu selisihnya tanpa kuadrat. Berapa hasilnya?',
      jawab: `Selisih terhadap rata-rata kalau dijumlahkan selalu **nol**, karena yang positif dan negatif saling menghapus. Jadi tandanya memang harus dibuang. Ada dua cara: nilai mutlak atau kuadrat.

Kuadrat dipilih karena:

- **Ragam bisa dijumlahkan.** Untuk dua peubah yang saling bebas, Var(X + Y) = Var(X) + Var(Y). Rata-rata nilai mutlak tidak punya sifat ini. Rumus galat baku σ/√n berasal dari sini.
- **Cocok dengan rata-rata.** Nilai yang membuat jumlah kuadrat selisih paling kecil adalah rata-rata. Kalau yang dipakai nilai mutlak, jawabannya median.
- **Mulus.** Kuadrat bisa diturunkan di semua titik, sedangkan nilai mutlak patah di nol.

Ada harganya: selisih besar dihukum jauh lebih berat, sehingga satu pencilan bisa menguasai ragam. Kalau datanya banyak pencilan, simpangan mutlak malah pilihan yang lebih baik.`
    },
    {
      petunjuk: 'Ambil banyak sampel kecil dari populasi yang ragamnya sudah diketahui. Hitung dengan kedua cara, lalu rata-ratakan.',
      bahasa: 'python',
      kode: `import random

random.seed(5)
n, ulang = 5, 40000
bagi_n = bagi_n1 = 0
for _ in range(ulang):
    d = [random.gauss(0, 2) for _ in range(n)]      # ragam sebenarnya 4
    m = sum(d) / n
    jk = sum((x - m) ** 2 for x in d)
    bagi_n += jk / n
    bagi_n1 += jk / (n - 1)
print("ragam sebenarnya: 4")
print(f"dibagi n        : rata-rata {bagi_n / ulang:.3f}")
print(f"dibagi n - 1    : rata-rata {bagi_n1 / ulang:.3f}")`,
      keluaran: `ragam sebenarnya: 4
dibagi n        : rata-rata 3.195
dibagi n - 1    : rata-rata 3.994`,
      catatan: `Pembagi n memberi hasil yang terlalu kecil, sekitar 4/5 dari yang sebenarnya. Itu sesuai dengan (n − 1)/n untuk n = 5.

Sebabnya: selisihnya diukur dari rata-rata **sampel**, bukan rata-rata populasi. Rata-rata sampel dihitung dari data yang sama, jadi ia selalu lebih dekat ke datanya. Pembagi yang lebih kecil mengimbangi kekurangan itu.

Untuk n besar bedanya hampir hilang. Pada n = 1.000 selisihnya hanya 0,1 persen.`
    },
    {
      petunjuk: 'Coba pada data yang isinya sedikit. Hitung juga jarak terjauh yang mungkin dalam satuan simpangan baku.',
      jawab: 'Contoh ini memakai waktu muat 10 halaman dalam detik. Ganti angkanya dengan data nyatamu.',
      bahasa: 'python',
      kode: `import math, statistics as st

data = [1.2, 1.3, 1.1, 1.4, 1.2, 1.3, 1.5, 1.2, 1.4, 9.8]
m, s = st.mean(data), st.stdev(data)
print(f"3 simpangan baku: batas {m - 3 * s:.2f} sampai {m + 3 * s:.2f}, pencilan {[x for x in data if abs(x - m) > 3 * s]}")

q1, _, q3 = st.quantiles(data, n=4)
iqr = q3 - q1
print(f"IQR             : batas {q1 - 1.5 * iqr:.2f} sampai {q3 + 1.5 * iqr:.2f}, pencilan {[x for x in data if x < q1 - 1.5 * iqr or x > q3 + 1.5 * iqr]}")

print(f"jarak 9.8 dari rata-rata: {(9.8 - m) / s:.3f} simpangan baku")
print(f"jarak terjauh yang mungkin untuk n = 10: {9 / math.sqrt(10):.3f}")`,
      keluaran: `3 simpangan baku: batas -5.94 sampai 10.22, pencilan []
IQR             : batas 0.86 sampai 1.76, pencilan [9.8]
jarak 9.8 dari rata-rata: 2.843 simpangan baku
jarak terjauh yang mungkin untuk n = 10: 2.846`,
      catatan: `Aturan tiga simpangan baku **tidak menemukan apa-apa**, padahal 9,8 jelas aneh. Pencilan itu memperbesar simpangan bakunya sendiri, sehingga ia bersembunyi di balik ukuran yang dirusaknya.

Lebih dari itu, untuk n = 10 jarak terjauh yang mungkin hanya 2,846 simpangan baku. Jadi aturan 3 simpangan baku **tidak akan pernah** menandai apa pun pada 10 data atau kurang.

IQR memakai kuartil, yang tidak ikut terseret. Untuk data kecil, pakai IQR.`
    },
    {
      petunjuk: 'Cari keadaan di mana yang aneh justru yang dicari.',
      jawab: `**Deteksi penyusupan.** Sebuah akun biasanya mengunduh 20 sampai 50 berkas per hari. Suatu malam ia mengunduh 4.000 berkas pada pukul 3 pagi.

Kalau angka itu dibuang sebagai "gangguan data", rata-ratanya memang jadi rapi, tetapi satu-satunya tanda pencurian data ikut hilang.

Contoh lain: transaksi kartu yang tidak biasa, sensor mesin yang tiba-tiba panas, atau satu permintaan yang butuh 30 detik di antara ribuan yang selesai dalam 0,1 detik.

Aturannya: tanyakan dulu **kenapa** nilainya aneh. Hapus kalau terbukti salah catat. Simpan dan selidiki kalau nilainya benar.`
    },
    {
      petunjuk: 'Buat satu kelompok yang mudah dan satu yang sulit, lalu bagi pesertanya tidak seimbang.',
      jawab: 'Dua metode belajar, dibandingkan dari persentase lulus. Angkanya karangan.',
      bahasa: 'python',
      kode: `data = {"Metode A": {"mudah": (19, 20), "sulit": (48, 80)},
        "Metode B": {"mudah": (72, 80), "sulit": (10, 20)}}
for nama, d in data.items():
    lulus, ikut = (sum(v[i] for v in d.values()) for i in (0, 1))
    rinci = "  ".join(f"{k} {a}/{b} = {a / b:.0%}" for k, (a, b) in d.items())
    print(f"{nama}: {rinci}  gabungan {lulus}/{ikut} = {lulus / ikut:.0%}")`,
      keluaran: `Metode A: mudah 19/20 = 95%  sulit 48/80 = 60%  gabungan 67/100 = 67%
Metode B: mudah 72/80 = 90%  sulit 10/20 = 50%  gabungan 82/100 = 82%`,
      catatan: `Metode A menang di mata kuliah mudah **dan** di mata kuliah sulit. Tetapi secara gabungan, metode B yang terlihat menang.

Penyebabnya pembagian pesertanya. 80 dari 100 pengguna metode A mengambil mata kuliah sulit, sedangkan metode B kebanyakan dipakai di mata kuliah mudah. Angka gabungan lebih banyak bercerita tentang **siapa mengambil apa**, bukan tentang metodenya.

Yang benar di sini adalah membandingkan per kelompok, karena tingkat kesulitan memengaruhi kelulusan dan juga pilihan metodenya.`
    },
    {
      petunjuk: 'Cari berita tentang gaji, harga rumah, atau pengeluaran. Biasanya sebarannya melenceng ke kanan.',
      jawab: `Contoh karangan: *"Rata-rata gaji lulusan baru di perusahaan itu Rp9 juta."*

Misalkan sepuluh orang diterima. Sembilan orang digaji Rp5 juta dan satu orang Rp45 juta. Rata-ratanya (9 × 5 + 45) / 10 = **Rp9 juta**. Mediannya **Rp5 juta**.

Kalimat beritanya benar, tetapi pembacanya akan salah menduga. Hampir semua orang di sana menerima jauh di bawah angka yang disebut.

Yang perlu ditanyakan saat membaca berita seperti itu:

- Apakah mediannya disebutkan?
- Berapa orang yang dihitung?
- Apakah datanya bisa punya beberapa nilai yang sangat besar?

Untuk tinggi badan jawabannya tidak akan berbeda jauh, karena sebarannya hampir simetris.`
    },
    {
      petunjuk: 'Kapan yang kamu butuhkan sebenarnya adalah totalnya?',
      jawab: `**Saat menghitung total atau anggaran.** Sebuah warung menghabiskan rata-rata 12 kg beras per hari. Untuk 30 hari, siapkan 12 × 30 = 360 kg. Median tidak bisa dipakai begini, karena median dikali banyaknya hari **bukan** total.

Contoh yang sama di komputer: kalau sebuah permintaan rata-rata butuh 0,2 detik CPU dan ada 1.000 permintaan, beban totalnya 200 detik. Beberapa permintaan yang sangat berat harus ikut dihitung, karena server tetap mengerjakannya.

Rata-rata juga lebih tepat kalau datanya simetris tanpa pencilan. Ia memakai semua nilai, sehingga taksirannya lebih stabil daripada median.

Ringkasnya: **rata-rata untuk total, median untuk "yang biasa dialami orang"**.`
    }
  ]
});


TOPICS.push({
  id: 'probstat-peluang',
  judul: 'Peluang, Bersyarat & Bayes',
  kategori: 'probstat',
  tag: ['ruang sampel', 'peluang bersyarat', 'saling bebas', 'teorema Bayes', 'false positive', 'presisi'],
  ringkas: 'Uji yang akurat 99 persen, dan hanya 9 dari 100 hasil positifnya yang benar.',

  fungsi: `**Menghitung seberapa sering sesuatu terjadi, saat naluri hampir pasti keliru.**

Terpakai di:

- **Menilai model klasifikasi** — presisi, recall, dan alarm palsu
- **Deteksi penipuan, spam, dan serangan** — semuanya kejadian jarang
- **Kecerdasan Buatan** — Naive Bayes memakai teorema ini langsung
- **Menilai risiko** apa pun yang melibatkan ketidakpastian

Yang paling sering salah dan paling mahal: **\`P(sakit|positif)\` bukan \`P(positif|sakit)\`.**

Uji yang menangkap 99 persen orang sakit bisa menghasilkan positif yang benar hanya 9 persen, kalau penyakitnya jarang. Kekeliruan ini punya nama: *prosecutor's fallacy*.

Dan satu kaidah yang menghemat: **untuk "minimal satu", hitung peluang tidak ada satu pun lalu kurangkan dari 1.** Menjumlahkan hampir selalu salah.`,

  feynman: {
    inti: `Peluang adalah **seberapa sering sesuatu terjadi kalau diulang sangat banyak kali**. Koin yang adil tidak berjanji "kepala lalu angka lalu kepala". Ia hanya berjanji kira-kira separuh, setelah ribuan lemparan.

Trik yang paling berguna: untuk pertanyaan "paling sedikit satu kali", hitung **kebalikannya**. Lebih mudah menghitung peluang tidak pernah terjadi sama sekali, lalu kurangkan dari satu. Kejadian yang kecil peluangnya hampir pasti terjadi kalau dicoba cukup sering.`,
    istilah: [
      { awam: 'sering-tidaknya dalam jangka panjang', teknis: 'peluang' },
      { awam: 'semua hasil yang mungkin', teknis: 'ruang sampel' },
      { awam: 'kebalikannya', teknis: 'komplemen' },
      { awam: 'peluang setelah tahu sesuatu', teknis: 'peluang bersyarat' },
      { awam: 'memperbarui dugaan dengan bukti baru', teknis: 'teorema Bayes' }
    ],
    uji: [
      'Kenapa "minimal satu kali" lebih mudah dihitung lewat kebalikannya?',
      'Kapan dua peluang boleh langsung dikalikan?',
      'Kenapa bug yang jarang muncul tetap harus diperbaiki?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menghitung peluang dengan mencacah, membalik arahnya dengan Bayes, dan menilai pendeteksi secara jujur.`,
    alat: [
      'Python 3 dengan `itertools` dan `fractions`',
      'Kertas'
    ],
    langkah: [
      { judul: 'Cacah ruang sampelnya dengan kode',
        isi: `Pakai \`itertools.product\` untuk membuat semua hasil, lalu hitung dengan menyaring.

Ini cara paling aman: kamu tidak bisa keliru menghitung kalau komputernya yang mencacah.` },
      { judul: 'Pakai pecahan, bukan desimal',
        isi: `- \`from fractions import Fraction\`

Jawaban seperti \`11/36\` jauh lebih mudah diperiksa daripada \`0.3055555\`, dan tidak ada galat pembulatan yang menyamarkan kesalahan.` },
      { judul: 'Buktikan menjumlahkan itu salah',
        isi: `Hitung "minimal satu 6 dari dua dadu" dengan tiga cara: menjumlahkan \`1/6 + 1/6\`, dengan lawannya, dan dengan mencacah.

Cara pertama memberi \`1/3\`; dua lainnya memberi \`11/36\`. Sekarang kamu tahu kenapa.

Coba juga untuk enam lemparan — cara menjumlahkan memberi peluang **1**, yang jelas mustahil.` },
      { judul: 'Uji kebebasan, jangan tebak',
        isi: `Periksa apakah \`P(A dan B) = P(A) x P(B)\` untuk beberapa pasang kejadian.

Cari yang mengejutkan: pada dua dadu, "jumlah 7" **bebas** dari nilai dadu pertama, sementara "jumlah 8" **tidak**.

Kalau naluri bisa salah di kasus sesederhana ini, ia pasti salah di kasus rumit.` },
      { judul: 'Kerjakan Bayes dengan membayangkan orang',
        isi: `Jangan mulai dari rumus. Mulai dari **seratus ribu orang**.

Berapa yang sakit? Berapa dari mereka terdeteksi? Berapa yang sehat? Berapa dari mereka salah terdeteksi?

Jumlahkan seluruh yang positif, lalu bagi. Rumusnya akan terasa jelas setelahnya.` },
      { judul: 'Ubah-ubah seberapa jarang kejadiannya',
        isi: `Jalankan hitungan yang sama untuk kejadian 1 per 100, 1 per 2000, dan 1 per 10.000, dengan uji yang **sama akuratnya**.

Presisinya jatuh dari 50 persen ke 1 persen. Uji yang tidak berubah, hasil yang berubah total.` },
      { judul: 'Nilai pendeteksimu sendiri dengan jujur',
        isi: `Kalau kamu punya model klasifikasi, jangan laporkan akurasi.

Laporkan **presisi** (dari yang ditandai, berapa benar) dan **recall** (dari yang ada, berapa tertangkap), beserta seberapa jarang kejadiannya.

Ketiga angka itu tidak bisa disembunyikan oleh ketimpangan kelompok.` },
      { judul: 'Rancang deteksi dua tingkat',
        isi: `Uji murah bercakupan luas untuk menyaring, lalu uji mahal yang teliti hanya pada yang lolos.

Hitung presisi gabungannya. Kelompok yang masuk ke tingkat kedua jauh lebih pekat, jadi hasilnya jauh lebih bisa dipercaya.` }
    ],
    cek: [
      'Kamu menghitung ruang sampel dengan kode, bukan menebaknya',
      'Kamu bisa menjelaskan Bayes dengan membayangkan orang, tanpa menulis rumusnya',
      'Kamu melaporkan presisi dan recall, bukan akurasi sendirian'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa akurasi 99 persen hampir tak berarti',

  konsep: `
Peluang mengukur **seberapa sering** sesuatu terjadi kalau keadaannya diulang berkali-kali. Naluri manusia sangat buruk dalam hal ini, dan itu bukan kekurangan pribadi — ia bawaan.

Karena itu kaidah pertamanya: **hitung, jangan menebak.**

**Ruang sampel**

Kumpulan semua hasil yang mungkin. Melempar dua dadu punya **36** hasil, bukan 11 — karena \`(1,3)\` dan \`(3,1)\` adalah dua hasil berbeda meski jumlahnya sama.

Melewatkan langkah ini penyebab sebagian besar kekeliruan peluang. Kalau semua hasil **sama mungkin**, maka:

\`P(kejadian) = banyaknya hasil yang memenuhi / banyaknya seluruh hasil\`

Menghitung pembilangnya adalah kombinatorika — yang kamu pelajari di Matematika Diskrit. Peluang dan kombinatorika adalah alat yang sama, dipakai berurutan.

**Empat aturan dasar**

- \`0 <= P(A) <= 1\`
- \`P(tidak A) = 1 - P(A)\`
- \`P(A atau B) = P(A) + P(B) - P(A dan B)\`
- \`P(A dan B) = P(A) x P(B|A)\`

Aturan ketiga punya suku pengurang karena tanpa itu, hasil yang memenuhi keduanya akan **dihitung dua kali**.

**Kaidah yang menyelamatkan: pakai lawannya**

Untuk pertanyaan berbentuk **"minimal satu"**, hampir selalu lebih mudah menghitung peluang **tidak ada satu pun**, lalu menguranginya dari 1.

\`P(minimal satu 6) = 1 - P(tidak ada 6) = 1 - (5/6)^2\`

Menjumlahkan \`1/6 + 1/6\` salah, karena keduanya bisa terjadi bersamaan.

**Peluang bersyarat**

\`P(A|B)\` = peluang A **kalau sudah diketahui** B terjadi.

\`P(A|B) = P(A dan B) / P(B)\`

Cara membayangkannya: syarat **menyusutkan ruang sampelnya**. Kamu tidak lagi melihat 36 hasil — kamu hanya melihat hasil yang memenuhi B, lalu bertanya berapa bagian di antaranya yang juga memenuhi A.

**Saling bebas**

A dan B saling bebas kalau \`P(A dan B) = P(A) x P(B)\` — artinya mengetahui B **tidak mengubah** peluang A.

Kebebasan harus **diuji**, bukan ditebak. Ada kasus yang mengejutkan: pada dua dadu, kejadian "jumlah 7" ternyata **bebas** dari nilai dadu pertama, sementara "jumlah 8" **tidak**.

Mengandaikan kebebasan yang tidak berlaku adalah penyebab kegagalan besar di dunia nyata — termasuk krisis keuangan 2008, tempat risiko kredit diandaikan saling bebas padahal semuanya bergantung pada harga rumah.

**Teorema Bayes**

\`P(A|B) = P(B|A) x P(A) / P(B)\`

Gunanya: **membalik arah** peluang bersyarat.

Uji medis memberi tahu \`P(positif | sakit)\` — kalau kamu sakit, seberapa sering ujinya menangkapnya. Yang kamu **butuhkan** adalah \`P(sakit | positif)\` — kalau hasilnya positif, seberapa besar peluang kamu benar-benar sakit.

Keduanya **sangat berbeda**, dan mengiranya sama adalah kekeliruan yang punya nama: *prosecutor's fallacy*.

**Kenapa akurasi 99 persen bisa tidak berarti**

Kalau penyakitnya menimpa 1 dari 1000 orang, dan ujinya benar 99 persen di kedua arah, maka dari setiap 100 hasil positif hanya sekitar **9** yang benar-benar sakit.

Sebabnya: yang sehat jauh lebih banyak. Satu persen kesalahan dari kelompok besar **mengalahkan** 99 persen kebenaran dari kelompok kecil.

**Ini bukan soal kedokteran**

Pola yang sama berlaku di mana-mana, dan makin **jarang** kejadiannya makin buruk:

- **penyaring spam** — email mencurigakan yang ternyata bukan spam
- **deteksi penipuan** — transaksi ditandai yang ternyata sah
- **alarm keamanan** — peringatan yang ternyata palsu

Inilah sebab tim keamanan tenggelam dalam peringatan palsu, dan sebab **"akurasi 99 persen"** hampir tidak berarti apa-apa kalau disebut sendirian tanpa menyebut seberapa jarang kejadiannya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# BAYES: BAYANGKAN 100.000 ORANG\n#\n# Penyakit menimpa 1 dari 1000.\n# Uji benar 99% di kedua arah.\n#\n#   kelompok             jumlah   positif\n#   benar-benar sakit       100        99\n#   sehat                 99900       999\n#   total positif                    1098\n#\n# P(sakit | positif) = 99 / 1098 = 9.0%\n#\n# Yang sehat 999x lebih banyak, jadi 1% kesalahan\n# dari kelompok besar MENGALAHKAN 99% kebenaran\n# dari kelompok kecil.',
      penjelasan: `
Rumus Bayes mudah dihafal dan sulit dirasakan. Cara yang membuatnya masuk akal seketika: **jangan pakai pecahan, pakai orang.**

Bayangkan seratus ribu orang benar-benar diperiksa.

Penyakitnya menimpa 1 dari 1000, jadi **100 orang** sakit dan **99.900** sehat. Perhatikan angka ini dulu — ketimpangannya hampir seribu banding satu, dan ketimpangan itulah yang menentukan segalanya.

Sekarang jalankan ujinya.

Dari **100 yang sakit**, ujinya benar 99 persen, jadi **99** terdeteksi positif. Bagus.

Dari **99.900 yang sehat**, ujinya salah 1 persen. Satu persen terdengar kecil — tetapi satu persen dari 99.900 adalah **999 orang**.

Sekarang jumlahkan yang hasilnya positif: **99 + 999 = 1.098 orang**.

Dari 1.098 orang yang menerima kabar buruk itu, cuma **99** yang benar-benar sakit. Sisanya **sehat**.

\`99 / 1098 = 9 persen\`

Angka ini mengejutkan hampir semua orang, termasuk dokter, dan sudah berkali-kali diuji dalam penelitian. Kenapa naluri gagal di sini?

Karena naluri **mengabaikan seberapa jarang kejadiannya**. Kita mendengar "akurat 99 persen" dan langsung berpikir "berarti 99 persen benar". Yang terlewat: hasil positif bisa datang dari **dua sumber**, dan sumber kedua jauh lebih besar.

Cara mengingatnya: **satu persen kesalahan dari kelompok raksasa mengalahkan sembilan puluh sembilan persen kebenaran dari kelompok mungil.**

Sekarang bagian yang membuat ini penting bagi orang Informatika, karena pola ini muncul jauh di luar kedokteran.

Kamu membangun **penyaring spam** dengan akurasi 99 persen. Kalau 1 persen email adalah spam, maka separuh email yang ditandai spam ternyata **bukan** spam. Setengah dari kotak spam pengguna berisi surat yang seharusnya masuk.

Kamu membangun **deteksi penipuan** dengan akurasi yang sama. Kalau penipuan terjadi 1 dari 2000 transaksi, maka **95 persen** transaksi yang kamu blokir adalah pelanggan sah yang kartunya kamu tolak di kasir.

Kamu memasang **alarm keamanan** yang akurat 99 persen pada sistem yang benar-benar diserang 1 dari 10.000 hari. Sembilan puluh sembilan persen alarm yang berbunyi **palsu** — dan tim yang menerimanya akan berhenti menanggapinya dalam sebulan.

Kesimpulannya bukan "jangan membangun pendeteksi". Kesimpulannya ada tiga, dan ketiganya bisa langsung dipakai.

**Pertama, jangan pernah melaporkan akurasi sendirian.** Laporkan **presisi** — dari yang ditandai, berapa yang benar — dan **recall** — dari yang benar-benar ada, berapa yang tertangkap. Kedua angka itu tidak bisa disembunyikan oleh ketimpangan kelompok.

**Kedua, untuk kejadian jarang, spesifisitas jauh lebih menentukan daripada sensitivitas.** Menaikkan ketepatan pada yang sehat dari 99 menjadi 99,9 persen memangkas alarm palsu **sepuluh kali lipat**. Menaikkan ketepatan pada yang sakit hampir tidak mengubah apa pun.

**Ketiga, susun bertingkat.** Pakai uji murah bercakupan luas untuk menyaring dulu, lalu uji mahal yang lebih teliti hanya pada yang lolos saringan pertama. Kelompok yang masuk ke uji kedua sudah jauh lebih pekat, sehingga hasil positifnya jauh lebih bisa dipercaya.

Itulah sebabnya penyaringan medis selalu diikuti uji lanjutan, dan sebabnya sistem deteksi yang baik tidak pernah bertumpu pada satu penanda.
`
    }
  ],

  kode: { python: String.raw`# ============================================
# Peluang: aturan, bersyarat, dan Bayes
# ============================================
import itertools, random
from fractions import Fraction as F

# --------------------------------------------
# 1. Ruang sampel: hitung dulu, jangan menebak
# --------------------------------------------
RUANG = list(itertools.product(range(1, 7), repeat=2))
print("--- dua dadu: 36 hasil yang sama mungkin ---")
print("  ukuran ruang sampel : " + str(len(RUANG)))

def peluang(syarat):
    n = sum(1 for h in RUANG if syarat(h))
    return F(n, len(RUANG))

KEJADIAN = [
    ("jumlah = 7",        lambda h: sum(h) == 7),
    ("jumlah = 2",        lambda h: sum(h) == 2),
    ("jumlah genap",      lambda h: sum(h) % 2 == 0),
    ("kedua dadu sama",   lambda h: h[0] == h[1]),
    ("minimal satu 6",    lambda h: 6 in h),
]
print("  " + "kejadian".ljust(20) + "peluang".rjust(9) + "desimal".rjust(10))
for nama, f in KEJADIAN:
    p = peluang(f)
    print("  " + nama.ljust(20) + str(p).rjust(9)
          + ("%.4f" % float(p)).rjust(10))
print("")
print("  Naluri sering keliru di sini. 'Jumlah 7' ENAM kali")
print("  lebih mungkin daripada 'jumlah 2', padahal keduanya")
print("  sama-sama satu angka. Sebabnya: ada 6 cara membentuk")
print("  7 dan cuma 1 cara membentuk 2.")

# --------------------------------------------
# 2. Kesalahan paling sering: menjumlahkan peluang
# --------------------------------------------
print("")
print("--- 'minimal satu 6' bukan 1/6 + 1/6 ---")
print("  salah  : 1/6 + 1/6 = " + str(F(1,6) + F(1,6))
      + "  (menghitung ganda dadu ganda-6)")
print("  benar  : 1 - (5/6)^2 = " + str(1 - F(5,6) ** 2))
print("  hitung : " + str(peluang(lambda h: 6 in h)))
print("")
print("  Menjumlahkan hanya sah kalau kejadiannya SALING")
print("  LEPAS -- tidak bisa terjadi bersamaan.")
print("  Cara paling aman untuk 'minimal satu': hitung")
print("  peluang TIDAK ADA satu pun, lalu kurangkan dari 1.")

# --------------------------------------------
# 3. Peluang bersyarat
# --------------------------------------------
def bersyarat(A, B):
    ab = sum(1 for h in RUANG if A(h) and B(h))
    b = sum(1 for h in RUANG if B(h))
    return F(ab, b) if b else None

print("")
print("--- peluang bersyarat: syaratnya menyusutkan ruang ---")
UJI = [
    ("jumlah 7", lambda h: sum(h) == 7, "dadu pertama 3", lambda h: h[0] == 3),
    ("jumlah 7", lambda h: sum(h) == 7, "kedua dadu genap", lambda h: h[0] % 2 == 0 and h[1] % 2 == 0),
    ("dadu 1 = 6", lambda h: h[0] == 6, "jumlah 7", lambda h: sum(h) == 7),
]
for na, fa, nb, fb in UJI:
    p0 = peluang(fa)
    p1 = bersyarat(fa, fb)
    print("  P(" + na + ") = " + str(p0))
    print("     diberi " + nb + " -> " + str(p1))
print("")
print("  Baris kedua nol: dua dadu genap tidak akan pernah")
print("  berjumlah ganjil. Syarat bisa membuat kejadian yang")
print("  tadinya mungkin menjadi MUSTAHIL.")

# --------------------------------------------
# 4. Saling bebas: diuji, bukan diandaikan
# --------------------------------------------
print("")
print("--- saling bebas atau tidak? ---")
def bebas(A, B):
    return peluang(lambda h: A(h) and B(h)) == peluang(A) * peluang(B)
PASANG = [
    ("dadu1 = 6", lambda h: h[0] == 6, "dadu2 = 6", lambda h: h[1] == 6),
    ("jumlah 7",  lambda h: sum(h) == 7, "dadu1 = 6", lambda h: h[0] == 6),
    ("jumlah 8",  lambda h: sum(h) == 8, "dadu1 = 6", lambda h: h[0] == 6),
]
for na, fa, nb, fb in PASANG:
    print("  " + (na + " & " + nb).ljust(26)
          + ("BEBAS" if bebas(fa, fb) else "tidak bebas"))
print("")
print("  Baris kedua mengejutkan: 'jumlah 7' ternyata BEBAS")
print("  dari nilai dadu pertama, karena berapa pun dadu")
print("  pertamanya, selalu ada tepat satu nilai dadu kedua")
print("  yang membuat jumlahnya 7. Baris ketiga tidak begitu.")
print("  Karena itu kebebasan harus DIUJI, bukan ditebak.")

# --------------------------------------------
# 5. Bayes: kesalahan yang paling mahal
# --------------------------------------------
print("")
print("--- uji penyakit yang akurat 99% ---")
prevalensi = F(1, 1000)
sensitif = F(99, 100)      # sakit -> hasil positif
spesifik = F(99, 100)      # sehat -> hasil negatif

p_pos = sensitif * prevalensi + (1 - spesifik) * (1 - prevalensi)
p_sakit_jika_pos = sensitif * prevalensi / p_pos

print("  yang sakit di populasi   : " + str(prevalensi)
      + " (" + ("%.1f%%" % (float(prevalensi) * 100)) + ")")
print("  uji benar 99% di kedua arah")
print("")
print("  Bayangkan 100.000 orang:")
sakit = 100_000 * float(prevalensi)
pos_sakit = sakit * float(sensitif)
sehat = 100_000 - sakit
pos_sehat = sehat * float(1 - spesifik)
print("  " + "kelompok".ljust(22) + "jumlah".rjust(9) + "positif".rjust(10))
print("  " + "benar-benar sakit".ljust(22) + ("%.0f" % sakit).rjust(9)
      + ("%.0f" % pos_sakit).rjust(10))
print("  " + "sehat".ljust(22) + ("%.0f" % sehat).rjust(9)
      + ("%.0f" % pos_sehat).rjust(10))
print("  " + "total positif".ljust(22) + "".rjust(9)
      + ("%.0f" % (pos_sakit + pos_sehat)).rjust(10))
print("")
print("  P(sakit | hasil positif) = " + ("%.1f%%"
      % (float(p_sakit_jika_pos) * 100)))
print("")
print("  Dari setiap 100 orang yang hasilnya positif, hanya")
print("  sekitar " + ("%.0f" % (float(p_sakit_jika_pos) * 100))
      + " yang benar-benar sakit. Sebabnya: yang")
print("  sehat jauh lebih banyak, jadi 1% kesalahan dari")
print("  kelompok besar mengalahkan 99% kebenaran dari")
print("  kelompok kecil.")

# --------------------------------------------
# 6. Ini bukan soal kedokteran saja
# --------------------------------------------
print("")
print("--- pola yang sama di penyaring spam & deteksi bug ---")
KASUS = [
    ("Penyaring spam", F(1, 100), "email mencurigakan yang benar spam"),
    ("Deteksi penipuan", F(1, 2000), "transaksi ditandai yang benar menipu"),
    ("Alarm keamanan", F(1, 10000), "peringatan yang benar serangan"),
]
print("  " + "kasus".ljust(20) + "kejadian".rjust(10)
      + "presisi".rjust(10) + "  (uji 99%)")
for nama, pri, arti in KASUS:
    pp = sensitif * pri / (sensitif * pri + (1 - spesifik) * (1 - pri))
    print("  " + nama.ljust(20) + str(pri).rjust(10)
          + ("%.1f%%" % (float(pp) * 100)).rjust(10))
print("")
print("  Makin JARANG kejadiannya, makin banyak alarm palsu")
print("  meski ujinya sama akuratnya. Inilah kenapa tim")
print("  keamanan tenggelam dalam peringatan palsu, dan kenapa")
print("  'akurasi 99%' hampir tidak berarti apa-apa sendirian.")` },
  output: `--- dua dadu: 36 hasil yang sama mungkin ---
  ukuran ruang sampel : 36
  kejadian              peluang   desimal
  jumlah = 7                1/6    0.1667
  jumlah = 2               1/36    0.0278
  jumlah genap              1/2    0.5000
  kedua dadu sama           1/6    0.1667
  minimal satu 6          11/36    0.3056

  Naluri sering keliru di sini. 'Jumlah 7' ENAM kali
  lebih mungkin daripada 'jumlah 2', padahal keduanya
  sama-sama satu angka. Sebabnya: ada 6 cara membentuk
  7 dan cuma 1 cara membentuk 2.

--- 'minimal satu 6' bukan 1/6 + 1/6 ---
  salah  : 1/6 + 1/6 = 1/3  (menghitung ganda dadu ganda-6)
  benar  : 1 - (5/6)^2 = 11/36
  hitung : 11/36

  Menjumlahkan hanya sah kalau kejadiannya SALING
  LEPAS -- tidak bisa terjadi bersamaan.
  Cara paling aman untuk 'minimal satu': hitung
  peluang TIDAK ADA satu pun, lalu kurangkan dari 1.

--- peluang bersyarat: syaratnya menyusutkan ruang ---
  P(jumlah 7) = 1/6
     diberi dadu pertama 3 -> 1/6
  P(jumlah 7) = 1/6
     diberi kedua dadu genap -> 0
  P(dadu 1 = 6) = 1/6
     diberi jumlah 7 -> 1/6

  Baris kedua nol: dua dadu genap tidak akan pernah
  berjumlah ganjil. Syarat bisa membuat kejadian yang
  tadinya mungkin menjadi MUSTAHIL.

--- saling bebas atau tidak? ---
  dadu1 = 6 & dadu2 = 6     BEBAS
  jumlah 7 & dadu1 = 6      BEBAS
  jumlah 8 & dadu1 = 6      tidak bebas

  Baris kedua mengejutkan: 'jumlah 7' ternyata BEBAS
  dari nilai dadu pertama, karena berapa pun dadu
  pertamanya, selalu ada tepat satu nilai dadu kedua
  yang membuat jumlahnya 7. Baris ketiga tidak begitu.
  Karena itu kebebasan harus DIUJI, bukan ditebak.

--- uji penyakit yang akurat 99% ---
  yang sakit di populasi   : 1/1000 (0.1%)
  uji benar 99% di kedua arah

  Bayangkan 100.000 orang:
  kelompok                 jumlah   positif
  benar-benar sakit           100        99
  sehat                     99900       999
  total positif                        1098

  P(sakit | hasil positif) = 9.0%

  Dari setiap 100 orang yang hasilnya positif, hanya
  sekitar 9 yang benar-benar sakit. Sebabnya: yang
  sehat jauh lebih banyak, jadi 1% kesalahan dari
  kelompok besar mengalahkan 99% kebenaran dari
  kelompok kecil.

--- pola yang sama di penyaring spam & deteksi bug ---
  kasus                 kejadian   presisi  (uji 99%)
  Penyaring spam           1/100     50.0%
  Deteksi penipuan        1/2000      4.7%
  Alarm keamanan         1/10000      1.0%

  Makin JARANG kejadiannya, makin banyak alarm palsu
  meski ujinya sama akuratnya. Inilah kenapa tim
  keamanan tenggelam dalam peringatan palsu, dan kenapa
  'akurasi 99%' hampir tidak berarti apa-apa sendirian.`,

  proyek: [
    {
      nama: 'Bug 39 persen dan bug 1,5 persen (tugas Sistem Operasi dan game ular)',
      isi: `Dua programku punya bug yang tidak selalu muncul. Aku menghitung seberapa sering dengan menjalankannya berulang kali:

- **Deadlock** tanpa jeda: macet 117 dari 300 kali, atau **39%**
- **Apel muncul di badan ular**: 1.527 dari 100.000 kali, atau **1,5%**

Sekarang pertanyaan pengguna: "Seberapa mungkin aku mengalaminya?" Dengan kebalikannya:

| Dicoba | Deadlock | Apel di badan |
|---|---|---|
| 1 kali | 39% | 1,5% |
| 10 kali | 1 − 0,61^10 = **99,3%** | 14,3% |
| 65 kali | hampir pasti | **63%** |

Bug 1,5% terdengar sepele, dan kalau kamu mencoba game-nya beberapa kali, besar kemungkinan tidak terlihat. Tetapi satu permainan yang panjang memunculkan puluhan apel. Bagi pemain yang jago, bug itu hampir selalu muncul.

Peringatan: hitungan ini menganggap setiap apel saling bebas dan panjang ularnya tetap. Kenyataannya ular memanjang, jadi peluangnya malah **naik**.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira P(sakit bila positif) sama dengan P(positif bila sakit).',
      kenapa: 'Keduanya arah yang berlawanan dan nilainya bisa sangat jauh berbeda. Uji yang menangkap 99 persen orang sakit bisa menghasilkan positif yang benar hanya 9 persen bila penyakitnya jarang, karena hasil positif juga datang dari kelompok sehat yang jauh lebih besar.',
      benar: 'Balik arahnya dengan teorema Bayes, dan bayangkan seratus ribu orang nyata alih-alih menghitung dengan pecahan.'
    },
    {
      salah: 'Melaporkan akurasi model tanpa menyebut seberapa jarang kejadian yang dideteksi.',
      kenapa: 'Pada kejadian jarang, model yang selalu menjawab tidak bisa mencapai akurasi 99,9 persen tanpa mendeteksi apa pun. Angka akurasi menyembunyikan seluruh persoalan justru pada kasus yang paling membutuhkan deteksi.',
      benar: 'Laporkan presisi dan recall beserta seberapa sering kejadiannya, bukan akurasi sendirian.'
    },
    {
      salah: 'Menjumlahkan peluang untuk pertanyaan berbentuk minimal satu.',
      kenapa: 'Menjumlahkan hanya sah bila kejadiannya saling lepas, sedangkan pada minimal satu, hasil yang memenuhi keduanya terhitung dua kali. Untuk enam kali lemparan, cara ini bahkan memberi peluang lebih dari satu.',
      benar: 'Hitung peluang tidak ada satu pun yang terjadi, lalu kurangkan dari satu.'
    },
    {
      salah: 'Mengandaikan dua kejadian saling bebas tanpa mengujinya.',
      kenapa: 'Kebebasan punya definisi tepat yang bisa diperiksa, dan naluri sering keliru. Mengandaikan kebebasan yang tidak berlaku membuat peluang gabungan ditaksir jauh lebih kecil daripada seharusnya, dan itu penyebab kegagalan besar dalam penilaian risiko.',
      benar: 'Uji apakah P(A dan B) benar-benar sama dengan P(A) dikali P(B), dan bila tidak pakai peluang bersyarat.'
    },
    {
      salah: 'Menghitung peluang tanpa menuliskan ruang sampelnya lebih dulu.',
      kenapa: 'Dua dadu punya 36 hasil, bukan 11, karena pasangan yang urutannya berbeda adalah hasil yang berbeda. Melewatkan langkah ini membuat penyebutnya salah, dan seluruh perhitungan setelahnya ikut salah tanpa terlihat.',
      benar: 'Tuliskan atau hitung ukuran ruang sampelnya lebih dulu, dan pastikan seluruh hasilnya sama mungkin.'
    },
    {
      salah: 'Menaikkan sensitivitas terus-menerus untuk mengurangi alarm palsu.',
      kenapa: 'Alarm palsu berasal dari kelompok yang tidak mengalami kejadian, sehingga yang menentukan justru spesifisitas. Untuk kejadian jarang, menaikkan ketepatan pada kelompok besar sepuluh kali lipat memangkas alarm palsu sepuluh kali, sementara menaikkan sensitivitas hampir tidak berpengaruh.',
      benar: 'Perbaiki spesifisitas untuk menekan alarm palsu, dan susun deteksi bertingkat agar kelompok yang diuji ulang lebih pekat.'
    }
  ],

  analogi: `Bayangkan **alat pendeteksi logam di pintu masuk stadion**.

Alatnya bagus: kalau seseorang benar-benar membawa senjata, ia berbunyi **99 kali dari 100**. Kalau tidak membawa apa-apa, ia diam **99 kali dari 100**.

Terdengar sangat andal.

Sekarang lima puluh ribu orang masuk, dan **lima** di antaranya benar-benar membawa senjata.

Dari lima orang itu, alatnya menangkap **lima** — praktis semuanya.

Dari 49.995 orang yang tidak membawa apa-apa, alatnya salah berbunyi 1 persen: **sekitar 500 orang**.

Total yang dihentikan petugas: **505 orang**. Dari 505 itu, yang benar-benar berbahaya **lima**.

Satu persen.

Petugas yang menggeledah 505 orang dan menemukan lima akan segera **berhenti menganggap serius bunyi alarmnya** — dan pada saat itulah alatnya berhenti berguna, meski ketepatannya tidak berubah sedikit pun.

Apa yang menolong?

Bukan membuat alatnya lebih peka terhadap senjata — ia sudah menangkap semuanya. Yang menolong adalah membuatnya **lebih jarang salah pada orang biasa**. Menurunkan kesalahan dari 1 persen menjadi 0,1 persen memangkas antrean dari 505 menjadi 55.

Atau **dua tingkat**: alarm pertama tidak langsung digeledah, melainkan diperiksa dengan alat kedua yang lebih teliti. Kelompok yang masuk ke pemeriksaan kedua sudah jauh lebih pekat.

Itulah Bayes, dan itulah kenapa "akurat 99 persen" harus selalu ditanya balik: **akurat terhadap apa, dan seberapa jarang kejadiannya?**`,

  latihan: [
    'Tulis ruang sampel untuk dua dadu, lalu hitung peluang enam kejadian berbeda dengan mencacah.',
    'Jelaskan kenapa peluang jumlah tujuh enam kali lebih besar daripada jumlah dua.',
    'Hitung peluang minimal satu angka enam pada tiga lemparan, dengan cara lawannya, lalu buktikan dengan mencacah.',
    'Hitung peluang bersyarat untuk tiga pasang kejadian, dan berikan satu contoh yang hasilnya nol.',
    'Uji kebebasan tiga pasang kejadian pada dua dadu, dan jelaskan hasil yang mengejutkan.',
    'Terapkan teorema Bayes pada uji penyakit dengan kejadian satu per seribu, lalu hitung ulang untuk satu per sepuluh.',
    'Jelaskan dengan bayangan seratus ribu orang kenapa hasil positif dari uji akurat 99 persen sering keliru.',
    'Hitung presisi penyaring spam untuk tiga tingkat kejadian spam yang berbeda, dengan uji yang sama akuratnya.',
    'Jelaskan kenapa spesifisitas lebih menentukan daripada sensitivitas ketika kejadiannya jarang.',
    'Rancang deteksi dua tingkat untuk satu masalah nyata, dan jelaskan kenapa presisinya membaik.'
  ],
  kunci: [
    {
      petunjuk: 'Tulis semua pasangan (a, b), lalu hitung yang memenuhi syarat.',
      bahasa: 'python',
      kode: `from fractions import Fraction
from itertools import product

S = list(product(range(1, 7), repeat=2))
P = lambda syarat: Fraction(sum(syarat(a, b) for a, b in S), len(S))
print("isi ruang sampel:", len(S), "pasangan, dari", S[0], "sampai", S[-1])
for nama, syarat in (("jumlahnya 7", lambda a, b: a + b == 7),
                     ("jumlahnya 2", lambda a, b: a + b == 2),
                     ("jumlahnya 10 atau lebih", lambda a, b: a + b >= 10),
                     ("kedua dadu sama", lambda a, b: a == b),
                     ("paling sedikit satu enam", lambda a, b: 6 in (a, b)),
                     ("hasil kalinya ganjil", lambda a, b: a * b % 2 == 1)):
    print(f"  {nama:<26} {P(syarat)}")`,
      keluaran: `isi ruang sampel: 36 pasangan, dari (1, 1) sampai (6, 6)
  jumlahnya 7                1/6
  jumlahnya 2                1/36
  jumlahnya 10 atau lebih    1/6
  kedua dadu sama            1/6
  paling sedikit satu enam   11/36
  hasil kalinya ganjil       1/4`,
      catatan: `(2, 5) dan (5, 2) dihitung sebagai dua hasil. Kedua dadu adalah benda yang berbeda, walaupun warnanya sama.

Kalau kamu menganggapnya satu, ruang sampelnya tinggal 21 dan peluangnya tidak lagi sama rata. Rumus "banyak yang cocok dibagi banyak semuanya" hanya sah kalau setiap hasil **sama mungkinnya**.`
    },
    {
      petunjuk: 'Hitung ada berapa pasangan yang menghasilkan 7, dan ada berapa yang menghasilkan 2.',
      jawab: `- Jumlah **7**: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). Ada **6** cara.
- Jumlah **2**: (1,1). Hanya **1** cara.

Setiap pasangan peluangnya sama, yaitu 1/36. Jadi peluangnya 6/36 dan 1/36, dengan perbandingan enam banding satu.

Yang sama mungkinnya adalah **pasangannya**, bukan jumlahnya. Untuk mendapat 2, kedua dadu harus tepat di satu angka. Untuk mendapat 7, berapa pun dadu pertamanya, selalu ada satu angka di dadu kedua yang cocok.`
    },
    {
      petunjuk: 'Lawan dari "minimal satu" adalah "tidak ada sama sekali".',
      jawab: `Peluang sekali lempar bukan enam: 5/6. Tiga lemparan saling bebas, jadi peluang tidak ada enam (5/6)³ = 125/216.

Peluang minimal satu enam = 1 − 125/216 = **91/216 ≈ 42,1 persen**.`,
      bahasa: 'python',
      kode: `from itertools import product

semua = list(product(range(1, 7), repeat=3))
ada = sum(6 in t for t in semua)
print(f"dicacah    : {ada} dari {len(semua)} = {ada / len(semua):.4f}")
print(f"cara lawan : {1 - (5 / 6) ** 3:.4f}")
print(f"cara keliru: 3 x 1/6 = {3 / 6:.4f}")`,
      keluaran: `dicacah    : 91 dari 216 = 0.4213
cara lawan : 0.4213
cara keliru: 3 x 1/6 = 0.5000`,
      catatan: 'Menjumlahkan 1/6 tiga kali memberi 50 persen, dan itu salah. Lemparan yang menghasilkan dua angka enam terhitung dua kali. Dengan cara keliru itu, tujuh lemparan memberi peluang 7/6, lebih dari 100 persen.'
    },
    {
      petunjuk: 'Syaratnya menyusutkan ruang sampel. Hitung hanya di antara hasil yang memenuhi syarat.',
      bahasa: 'python',
      kode: `from fractions import Fraction
from itertools import product

S = list(product(range(1, 7), repeat=2))
def bersyarat(kejadian, syarat):
    sisa = [t for t in S if syarat(*t)]
    return Fraction(sum(kejadian(*t) for t in sisa), len(sisa)), len(sisa)

for nama, k, s in (("jumlah 8, diberi dadu pertama 3", lambda a, b: a + b == 8, lambda a, b: a == 3),
                   ("ada angka 6, diberi jumlah 10 atau lebih", lambda a, b: 6 in (a, b), lambda a, b: a + b >= 10),
                   ("jumlah ganjil, diberi kedua dadu sama", lambda a, b: (a + b) % 2 == 1, lambda a, b: a == b)):
    p, n = bersyarat(k, s)
    print(f"P({nama}) = {p}   dari {n} hasil yang tersisa")`,
      keluaran: `P(jumlah 8, diberi dadu pertama 3) = 1/6   dari 6 hasil yang tersisa
P(ada angka 6, diberi jumlah 10 atau lebih) = 5/6   dari 6 hasil yang tersisa
P(jumlah ganjil, diberi kedua dadu sama) = 0   dari 6 hasil yang tersisa`,
      catatan: `Yang ketiga **nol**. Dua angka yang sama selalu berjumlah genap, jadi jumlah ganjil menjadi mustahil begitu syaratnya diketahui.

Yang kedua naik jauh: tanpa syarat, peluang ada angka 6 hanya 11/36. Setelah tahu jumlahnya paling sedikit 10, peluangnya menjadi 5/6.`
    },
    {
      petunjuk: 'Dua kejadian saling bebas kalau P(A dan B) tepat sama dengan P(A) × P(B).',
      bahasa: 'python',
      kode: `from fractions import Fraction
from itertools import product

S = list(product(range(1, 7), repeat=2))
P = lambda f: Fraction(sum(f(*t) for t in S), len(S))
for nama, A, B in (("dadu1 = 6 dan dadu2 = 6", lambda a, b: a == 6, lambda a, b: b == 6),
                   ("jumlah 7 dan dadu1 = 4", lambda a, b: a + b == 7, lambda a, b: a == 4),
                   ("jumlah 8 dan dadu1 = 4", lambda a, b: a + b == 8, lambda a, b: a == 4)):
    gabung, kali = P(lambda a, b: A(a, b) and B(a, b)), P(A) * P(B)
    print(f"{nama:<25} P(A dan B) = {gabung}, P(A)P(B) = {str(kali):<6} {'BEBAS' if gabung == kali else 'tidak bebas'}")`,
      keluaran: `dadu1 = 6 dan dadu2 = 6   P(A dan B) = 1/36, P(A)P(B) = 1/36   BEBAS
jumlah 7 dan dadu1 = 4    P(A dan B) = 1/36, P(A)P(B) = 1/36   BEBAS
jumlah 8 dan dadu1 = 4    P(A dan B) = 1/36, P(A)P(B) = 5/216  tidak bebas`,
      catatan: `Yang mengejutkan adalah baris kedua. Jumlah 7 jelas dihitung **dari** dadu pertama, tetapi keduanya tetap saling bebas. Berapa pun dadu pertamanya, peluang jumlahnya 7 selalu 1/6.

Jumlah 8 tidak begitu. Kalau dadu pertama 1, jumlah 8 mustahil. Jadi mengetahui dadu pertama memang mengubah peluangnya.

Saling bebas bukan soal "ada hubungannya atau tidak", melainkan soal **apakah mengetahui yang satu mengubah peluang yang lain**.`
    },
    {
      petunjuk: 'P(sakit jika positif) = positif yang benar dibagi semua yang positif.',
      jawab: 'Dengan uji yang benar 99 persen, baik pada orang sakit maupun orang sehat:',
      bahasa: 'python',
      kode: `from fractions import Fraction as F

def bayes(kejadian, benar=F(99, 100)):
    positif_benar = kejadian * benar
    positif_palsu = (1 - kejadian) * (1 - benar)
    return positif_benar / (positif_benar + positif_palsu)

for k in (F(1, 1000), F(1, 10)):
    p = bayes(k)
    print(f"kejadian {k}: P(sakit | positif) = {p} = {float(p):.1%}")`,
      keluaran: `kejadian 1/1000: P(sakit | positif) = 11/122 = 9.0%
kejadian 1/10: P(sakit | positif) = 11/12 = 91.7%`,
      catatan: `Ujinya **sama persis**, tetapi artinya berubah dari 9 persen menjadi 92 persen. Yang berbeda hanya seberapa umum penyakitnya.

Karena itu dokter memeriksa gejala dulu. Orang yang punya gejala berasal dari kelompok dengan kejadian lebih tinggi, sehingga hasil positifnya jauh lebih bisa dipercaya.`
    },
    {
      petunjuk: 'Pisahkan 100.000 orang menjadi yang sakit dan yang sehat, lalu hitung siapa saja yang positif.',
      jawab: `Kejadiannya satu per seribu:

| Kelompok | Jumlah | Positif |
|---|---|---|
| Sakit | 100 | 99 |
| Sehat | 99.900 | 999 |
| Semua | 100.000 | 1.098 |

Dari 1.098 orang yang positif, hanya 99 yang benar-benar sakit: 99 / 1.098 = **9 persen**.

Ujinya hanya keliru pada 1 dari 100 orang sehat. Tetapi orang sehatnya hampir seratus ribu, jadi satu persen dari kelompok itu tetap 999 orang. Jumlah itu mengalahkan 99 orang yang sakit.

"Akurat 99 persen" menjawab pertanyaan "kalau aku sakit, seberapa sering ujinya benar?". Yang ingin diketahui pasien adalah kebalikannya: "kalau ujinya positif, seberapa mungkin aku sakit?".`
    },
    {
      petunjuk: 'Presisi adalah spam yang tertangkap dibagi semua yang ditandai sebagai spam.',
      bahasa: 'python',
      kode: `TANGKAP, SALAH_TANDAI = 0.95, 0.02
print("spam di kotak masuk   ditandai per 10.000   di antaranya spam   presisi")
for spam in (0.01, 0.20, 0.60):
    benar = 10_000 * spam * TANGKAP
    palsu = 10_000 * (1 - spam) * SALAH_TANDAI
    print(f"{spam:>10.0%} {benar + palsu:>22.0f} {benar:>19.0f} {benar / (benar + palsu):>14.1%}")`,
      keluaran: `spam di kotak masuk   ditandai per 10.000   di antaranya spam   presisi
        1%                    293                  95          32.4%
       20%                   2060                1900          92.2%
       60%                   5780                5700          98.6%`,
      catatan: `Penyaringnya sama: menangkap 95 persen spam dan salah menandai 2 persen email biasa.

Di kotak masuk yang hampir bersih, dua dari tiga email yang ditandai ternyata bukan spam. Di kotak masuk yang penuh spam, hampir semua tandanya benar.

Jadi angka presisi dari pembuat penyaring hanya berlaku untuk campuran email yang mereka pakai. Ukur ulang dengan data milikmu.`
    },
    {
      petunjuk: 'Sensitivitas mengurus kelompok yang kecil. Spesifisitas mengurus kelompok yang besar.',
      bahasa: 'python',
      kode: `def presisi(kejadian, sensitivitas, spesifisitas):
    benar = kejadian * sensitivitas
    palsu = (1 - kejadian) * (1 - spesifisitas)
    return benar / (benar + palsu)

k = 1 / 1000
print(f"awal, keduanya 99%           : {presisi(k, 0.99, 0.99):.1%}")
print(f"sensitivitas naik jadi 99,9% : {presisi(k, 0.999, 0.99):.1%}")
print(f"spesifisitas naik jadi 99,9% : {presisi(k, 0.99, 0.999):.1%}")`,
      keluaran: `awal, keduanya 99%           : 9.0%
sensitivitas naik jadi 99,9% : 9.1%
spesifisitas naik jadi 99,9% : 49.8%`,
      catatan: `Menaikkan sensitivitas hampir tidak mengubah apa-apa. Menaikkan spesifisitas membuat presisinya sekitar lima kali lebih besar.

Dari 100.000 orang, yang sakit hanya 100. Sensitivitas yang lebih baik paling banyak menambah **satu** orang yang tertangkap. Yang sehat 99.900 orang, sehingga spesifisitas yang lebih baik menghapus sekitar **900** alarm palsu.

Bukan berarti sensitivitas tidak penting. Kalau yang dikejar adalah tidak ada kasus yang terlewat, sensitivitaslah yang dijaga. Untuk **presisi** pada kejadian langka, spesifisitas yang menentukan.`
    },
    {
      petunjuk: 'Tahap pertama murah dan menyaring kasar. Tahap kedua lebih teliti dan hanya memeriksa yang lolos.',
      jawab: `**Masalahnya: menemukan login yang dibajak.** Misalkan 1 dari 1.000 login adalah pembajakan.

- **Tahap 1**, otomatis untuk semua login: perangkat baru atau lokasi yang tidak biasa.
- **Tahap 2**, hanya untuk yang ditandai: minta kode verifikasi dan periksa pola pemakaiannya.`,
      bahasa: 'python',
      kode: `def tahap(jahat, wajar, sensitivitas, spesifisitas):
    return jahat * sensitivitas, wajar * (1 - spesifisitas)

jahat, wajar = 1_000, 999_000                 # satu juta login
print(f"awal    : {jahat / (jahat + wajar):.1%} di antaranya jahat")
for nama, sens, spes in (("tahap 1", 0.98, 0.95), ("tahap 2", 0.95, 0.99)):
    jahat, wajar = tahap(jahat, wajar, sens, spes)
    print(f"{nama} : {jahat + wajar:>7,.0f} ditandai, {jahat:.0f} benar, presisi {jahat / (jahat + wajar):.1%}")`,
      keluaran: `awal    : 0.1% di antaranya jahat
tahap 1 :  50,930 ditandai, 980 benar, presisi 1.9%
tahap 2 :   1,431 ditandai, 931 benar, presisi 65.1%`,
      catatan: `Presisinya membaik karena tahap 2 bekerja pada kelompok yang **kejadiannya sudah tidak langka**. Setelah tahap 1, pembajakan naik dari 0,1 persen menjadi sekitar 2 persen. Itu persis pelajaran dari soal Bayes: uji yang sama lebih bisa dipercaya kalau kejadian awalnya lebih tinggi.

Ada dua syaratnya. Kesalahan kedua tahap harus **tidak seiring**. Kalau tahap 2 memeriksa hal yang sama dengan tahap 1, ia akan tertipu oleh login yang sama. Dan setiap tahap membuang sebagian kasus sungguhan: dari 1.000 pembajakan, sekitar 70 lolos.`
    }
  ]
});


TOPICS.push({
  id: 'probstat-distribusi',
  judul: 'Distribusi & Penarikan Kesimpulan',
  kategori: 'probstat',
  tag: ['binomial', 'Poisson', 'normal', 'teorema limit pusat', 'selang keyakinan', 'ukuran sampel'],
  ringkas: 'Rata-rata 3 permintaan per detik, dan seribu kali sehari datang delapan atau lebih.',

  fungsi: `**Meramalkan perilaku sesuatu yang acak, tanpa mengamatinya jutaan kali.**

Terpakai di:

- **Merancang kapasitas** peladen, antrean, dan penyimpanan
- **Menentukan ukuran sampel** sebelum survei atau uji A/B
- **Uji Kualitas Perangkat Lunak** — persentil dan peluang lonjakan
- **Bab metodologi** tugas akhir

Yang paling menyelamatkan dari sistem yang tersendat: **rata-rata 3 per detik bukan berarti selalu 3.**

Merancang kapasitas untuk laju rata-rata berarti sistemmu akan kewalahan ribuan kali sehari pada lonjakan yang sepenuhnya wajar.

Dan kaidah yang menentukan anggaran penelitian: **galat menyusut seperti akar n.** Memotong galat setengah menuntut sampel **empat kali** lipat — tetapi sebaliknya, sampel kecil sudah memberi sebagian besar keterangan yang akan kamu dapat.`,

  feynman: {
    inti: `Distribusi adalah **bentuk tumpukan** kalau semua hasil dijatuhkan ke dalam ember. Ada yang menumpuk di tengah, ada yang berekor panjang ke satu sisi. Mengetahui bentuknya memberi tahu apa yang wajar dan apa yang aneh.

Penarikan kesimpulan adalah **mencicipi sesendok sup**. Kamu tidak perlu menghabiskan panci. Tetapi sesendok hanya memberi perkiraan, jadi jawaban yang jujur adalah rentang: "kira-kira segini, bisa kurang atau lebih sekian". Makin banyak sendok, makin sempit rentangnya, tetapi lambat: butuh **empat kali** lipat untuk memotongnya separuh.`,
    istilah: [
      { awam: 'bentuk tumpukan', teknis: 'distribusi' },
      { awam: 'sesendok sup', teknis: 'sampel' },
      { awam: 'seluruh panci', teknis: 'populasi' },
      { awam: '"kira-kira segini, lebih kurang sekian"', teknis: 'selang kepercayaan' },
      { awam: 'berhasil atau gagal, diulang n kali', teknis: 'distribusi binomial' }
    ],
    uji: [
      'Kenapa hasil "0 dari 300" tidak berarti peluangnya nol?',
      'Berapa kali lipat sampel untuk memotong galat menjadi seperempat?',
      'Kenapa sampel besar tidak menolong kalau cara mengambilnya berat sebelah?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menghitung peluang lonjakan, menentukan ukuran sampel sebelum mengumpulkan data, dan menafsirkan selang keyakinan dengan tepat.`,
    alat: [
      'Python 3 dengan `math` dan `random`',
      'Data laju nyata bila ada'
    ],
    langkah: [
      { judul: 'Periksa syarat sebelum memilih distribusi',
        isi: `**Binomial** butuh: jumlah percobaan tetap, dua hasil, peluang sama, saling bebas.

**Poisson** untuk kejadian jarang dengan laju tetap — dan cirinya rata-rata **sama dengan** ragamnya.

Memeriksa ciri itu pada datamu sendiri adalah cara menguji apakah Poisson memang cocok.` },
      { judul: 'Hitung peluang lonjakan untuk sistemmu',
        isi: `Ambil laju permintaan rata-rata sistemmu, lalu hitung dengan Poisson: berapa peluang datang dua atau tiga kali lipat dalam satu selang?

Kalikan dengan jumlah selang dalam sehari. Angka itu adalah **berapa kali sehari** sistemmu akan kewalahan kalau dirancang untuk rata-rata.` },
      { judul: 'Hubungkan ke hitungan persentil di UKPL',
        isi: `Kalau tiap permintaan punya peluang \`p\` gagal dan satu halaman memuat \`n\` permintaan, maka:

- \`P(halaman terganggu) = 1 - (1-p)^n\`

Ini binomial, dan ini hitungan yang sama dengan yang kamu pakai di pengujian kinerja.` },
      { judul: 'Buktikan teorema limit pusat sendiri',
        isi: `Buat populasi yang **sangat melenceng** — eksponensial, misalnya. Ambil ribuan sampel berukuran 1, 4, 16, 64, dan 256, lalu hitung simpangan baku rata-ratanya.

Bandingkan dengan \`sigma/akar(n)\`. Angkanya akan cocok, meski populasinya sama sekali tidak normal.` },
      { judul: 'Gambar histogramnya',
        isi: `Untuk tiap ukuran sampel, gambar histogram rata-ratanya.

Bentuknya berubah dari melenceng berat menjadi lonceng, tepat di depan matamu. Ini lebih meyakinkan daripada tabel angka mana pun.` },
      { judul: 'Hitung ukuran sampel SEBELUM mengumpulkan data',
        isi: `- \`n = (1,96 x sigma / batas galat)^2\`

Menghitungnya lebih dulu jauh lebih murah daripada menemukan setelah survei selesai bahwa datamu tidak cukup untuk menyimpulkan apa pun.` },
      { judul: 'Rasakan hukum akar itu',
        isi: `Hitung n untuk batas galat yang dipotong setengah berulang kali.

Angkanya berlipat **empat** tiap kali. Lalu balik: hitung berapa banyak yang kamu dapat dari 30 responden pertama dibanding 1000 responden berikutnya.` },
      { judul: 'Buat selang keyakinan lalu ucapkan artinya dengan benar',
        isi: `Hitung \`rata-rata ± 1,96 x galat baku\`.

Lalu tulis artinya **tanpa** memakai kata "peluang" untuk nilai sejatinya: *"kalau prosedur ini diulang, 95 persen selangnya akan memuat nilai sejati"*.

Ini perbedaan yang sering ditanyakan penguji sidang.` },
      { judul: 'Uji apa yang tidak bisa diperbaiki ukuran sampel',
        isi: `Ambil sampel yang sengaja berat sebelah — misalnya hanya dari satu kelompok — lalu perbesar terus.

Selang keyakinannya menyempit, dan tetap mengelilingi **angka yang salah**. Menambah data membuat kesimpulan keliru terlihat makin meyakinkan.` }
    ],
    cek: [
      'Kamu tahu berapa kali sehari sistemmu akan kewalahan bila dirancang untuk rata-rata',
      'Kamu menghitung ukuran sampel sebelum mengumpulkan data, bukan sesudah',
      'Kamu bisa menyatakan arti selang keyakinan tanpa keliru menyebut peluang nilai sejatinya'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa butuh empat kali data untuk dua kali teliti',

  konsep: `
Distribusi adalah **bentuk** dari sebuah data acak: nilai mana yang sering muncul, mana yang jarang. Mengenali beberapa bentuk baku membuatmu bisa **menghitung** tanpa perlu mengamati jutaan kali.

**Binomial — berapa kali berhasil dari n percobaan**

Syaratnya: jumlah percobaan **tetap**, tiap percobaan hanya punya dua hasil, peluangnya **sama** tiap kali, dan tiap percobaan **saling bebas**.

\`P(k berhasil) = C(n,k) x p^k x (1-p)^(n-k)\`

Rata-ratanya \`n p\`, ragamnya \`n p (1-p)\`.

Terpakai untuk: berapa permintaan gagal dari 100, berapa pengguna mengklik dari 1000, berapa bit rusak dari sebuah paket.

**Poisson — berapa kejadian dalam satu selang**

Untuk kejadian yang **jarang** tetapi punya laju rata-rata tetap:

\`P(k) = e^(-lambda) x lambda^k / k!\`

Rata-rata dan ragamnya **sama-sama** \`lambda\` — ciri khas yang bisa dipakai untuk memeriksa apakah datamu memang Poisson.

Terpakai untuk: permintaan per detik, kesalahan per seribu baris kode, kedatangan pelanggan per jam.

Yang sering dilupakan: **rata-rata 3 per detik bukan berarti selalu 3.** Ada peluang nyata datang 8 atau lebih dalam satu detik, dan peladen yang dirancang hanya untuk rata-rata akan tersendat berkali-kali tiap hari.

**Normal — bentuk lonceng**

Muncul di mana-mana karena satu alasan yang akan dijelaskan di bawah. Ditentukan oleh dua angka saja: **rata-rata** dan **simpangan baku**.

| Dalam | Bagian data | Di luar |
|---|---|---|
| ±1 sigma | 68,3% | sekitar 1 dari 3 |
| ±2 sigma | 95,4% | sekitar 1 dari 22 |
| ±3 sigma | 99,7% | sekitar 1 dari 370 |
| ±4 sigma | 99,99% | sekitar 1 dari 15.787 |

Dari sinilah asal ambang **3 sigma** untuk menandai pencilan, dan asal istilah **six sigma** di pengendalian mutu.

**Teorema limit pusat**

Ini gagasan terpenting di seluruh statistika.

**Rata-rata dari banyak sampel akan mendekati sebaran normal — apa pun bentuk populasi asalnya.**

Populasinya boleh melenceng berat, boleh punya dua puncak, boleh apa saja. Begitu kamu mengambil sampel berukuran cukup dan menghitung rata-ratanya berkali-kali, **rata-rata itu** membentuk lonceng.

Dan simpangan bakunya menyusut mengikuti pola yang tepat:

\`galat baku = simpangan baku populasi / akar(n)\`

**Akibat praktisnya: akar, bukan lurus**

Karena pembaginya **akar** \`n\`, memotong galat setengah menuntut sampel **empat kali** lipat.

Inilah sebab survei yang sangat teliti jadi mahal, dan sebab menambah sedikit responden hampir tidak mengubah apa pun.

Dan sebaliknya — ini yang lebih berguna: **sampel kecil sudah memberi banyak.** Dari nol ke 100 responden, ketelitiannya melompat jauh. Dari 1.000 ke 1.100, hampir tidak terasa.

**Selang keyakinan**

\`rata-rata sampel ± 1,96 x galat baku\` memberi selang keyakinan 95 persen.

Artinya sering disalahpahami. Ia **bukan** *"peluang 95 persen nilai sejatinya ada di sini"*.

Artinya: **kalau prosedur ini diulang berkali-kali, 95 persen selang yang dihasilkan akan memuat nilai sejatinya.** Sekitar 1 dari 20 akan meleset — dan itu bukan kegagalan, itu memang bagian dari rancangannya.

**Menentukan ukuran sampel**

Dari rumus galat baku, ukuran sampel yang dibutuhkan bisa dihitung **sebelum** mengumpulkan data:

\`n = (1,96 x sigma / batas galat)^2\`

Menghitungnya lebih dulu jauh lebih murah daripada menemukan setelah survei selesai bahwa datanya tidak cukup untuk menyimpulkan apa pun.

**Hipergeometrik: mengambil tanpa mengembalikan**

Binomial menganggap peluangnya selalu sama. Kalau barang yang diambil **tidak dikembalikan**, peluangnya berubah setiap kali.

Dari 20 ponsel, 4 rusak. Kamu mengambil 5 untuk diperiksa. Peluang tidak menemukan satu pun yang rusak:

- Hipergeometrik: C(16, 5) / C(20, 5) = **28,2 persen**
- Kalau salah memakai binomial: 0,8⁵ = 32,8 persen

Kalau populasinya jauh lebih besar daripada sampelnya, keduanya hampir sama, dan binomial boleh dipakai.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# GALAT MENYUSUT SEPERTI 1/AKAR(n), BUKAN 1/n\n#\n# ukuran sampel   sd rata-rata   ramalan sd/akar(n)\n#             1          9.619               10.013\n#             4          5.000                5.006\n#            16          2.523                2.503\n#            64          1.234                1.252\n#           256          0.629                0.626\n#\n# Tiap kali n dikali EMPAT, galatnya jadi SETENGAH.\n#\n# batas galat   n yang dibutuhkan\n#       5.000                  16\n#       2.500                  62\n#       1.250                 247\n#       0.625                 986\n#\n# Populasinya eksponensial -- sangat jauh dari normal --\n# dan rata-ratanya tetap menjadi normal.',
      penjelasan: `
Pola \`1/akar(n)\` menentukan hampir semua keputusan praktis dalam pengumpulan data, dan ia sering hanya dihafal sebagai rumus. Melihat **kenapa** membuatnya bisa dipakai.

Mulai dari pertanyaan yang lebih sederhana: **kenapa rata-rata sampel lebih stabil daripada satu nilai tunggal?**

Ambil satu orang secara acak dan ukur tingginya. Angkanya bisa jauh dari rata-rata populasi.

Ambil sepuluh orang dan rata-ratakan. Sekarang untuk hasilnya menyimpang jauh, kamu butuh **sebagian besar dari sepuluh orang itu** menyimpang ke arah yang sama. Sebagian yang tinggi akan **diimbangi** oleh sebagian yang pendek.

Pengimbangan itulah yang membuat rata-rata stabil, dan makin banyak sampelnya makin kuat pengimbangannya.

Sekarang kenapa **akar**, bukan sebanding lurus?

Sebabnya terletak pada bagaimana simpangan bergabung. Simpangan acak **tidak menjumlah secara lurus** — sebagian saling meniadakan. Yang menjumlah secara lurus adalah **ragamnya**, dan simpangan baku adalah **akar** dari ragam.

Ragam rata-rata dari \`n\` sampel bebas adalah \`sigma^2/n\`. Ambil akarnya, dan kamu dapat \`sigma/akar(n)\`.

Jadi akar itu bukan pilihan yang dibuat-buat. Ia **akibat langsung** dari kenyataan bahwa galat sebagian saling menghapus.

Sekarang akibat praktisnya, dan ini yang menentukan anggaran penelitian.

Untuk memotong galat **setengah**, kamu butuh \`akar(n)\` menjadi dua kali lipat — artinya \`n\` menjadi **empat kali**.

Lihat tabelnya: batas galat 5 butuh 16 sampel; batas galat 0,625 — delapan kali lebih teliti — butuh 986. Bukan 128, melainkan hampir seribu.

Dari sini ada dua kesimpulan yang berlawanan arah, dan **keduanya berguna**.

**Kesimpulan pertama: ketelitian tinggi itu mahal.** Survei nasional yang ingin galat sangat kecil butuh puluhan ribu responden, dan menambah sedikit tidak akan menolong.

**Kesimpulan kedua, yang lebih sering terpakai: sampel kecil sudah memberi banyak.** Melompat dari nol ke 100 responden mengubah keadaan dari "tidak tahu apa-apa" menjadi "tahu cukup baik". Melompat dari 1.000 ke 1.100 hampir tidak mengubah apa pun.

Karena itu, kalau kamu sedang menguji gagasan usaha atau menguji perubahan antarmuka, **jangan menunggu sampai datanya banyak**. Tiga puluh sampai seratus pengamatan sudah memberi sebagian besar keterangan yang akan kamu dapat.

Terakhir, bagian yang paling mengejutkan dari tabel di atas: **populasinya eksponensial**.

Sebaran eksponensial sangat melenceng — tidak ada kemiripan sedikit pun dengan lonceng. Ia punya banyak nilai kecil dan ekor panjang ke kanan.

Dan rata-rata sampelnya **tetap** menjadi normal, dengan galat baku yang tepat seperti diramalkan.

Itulah teorema limit pusat, dan itulah kenapa statistika bisa bekerja pada data dunia nyata yang bentuknya tidak pernah rapi. Kamu **tidak perlu tahu bentuk populasinya** untuk menarik kesimpulan tentang rata-ratanya.

Satu syarat yang tetap berlaku: sampelnya harus **acak dan saling bebas**. Kalau responden memilih dirinya sendiri, atau semuanya berasal dari satu kelompok, tidak ada ukuran sampel yang bisa memperbaikinya — galatnya bukan acak, melainkan **berat sebelah**, dan menambah data justru membuat kesimpulan yang salah terlihat makin meyakinkan.
`
    }
  ],

  kode: { python: String.raw`# ============================================
# Distribusi peluang & penarikan kesimpulan
# ============================================
import math, random

def kombinasi(n, k):
    return math.comb(n, k)

# --------------------------------------------
# 1. Binomial: berapa kali berhasil dari n coba
# --------------------------------------------
def binom(n, k, p):
    return kombinasi(n, k) * p ** k * (1 - p) ** (n - k)

print("--- binomial: 10 kali lempar koin adil ---")
n, p = 10, 0.5
print("  " + "k berhasil".rjust(11) + "peluang".rjust(10) + "  grafik")
for k in range(n + 1):
    q = binom(n, k, p)
    print("  " + str(k).rjust(11) + ("%.4f" % q).rjust(10)
          + "  " + "#" * int(q * 200))
print("  jumlah semua peluang = "
      + ("%.4f" % sum(binom(n, k, p) for k in range(n + 1))))
print("")
print("  rata-rata = n*p = " + str(n * p))
print("  ragam     = n*p*(1-p) = " + str(n * p * (1 - p)))

# --------------------------------------------
# 2. Terpakai di mana: uji perangkat lunak
# --------------------------------------------
print("")
print("--- kalau 1 dari 20 permintaan gagal ---")
p_gagal = 0.05
print("  " + "n permintaan".rjust(13)
      + "P(tidak ada yang gagal)".rjust(26)
      + "P(minimal 1 gagal)".rjust(21))
for n in (1, 5, 10, 20, 50):
    tak_gagal = (1 - p_gagal) ** n
    print("  " + str(n).rjust(13)
          + ("%.4f" % tak_gagal).rjust(26)
          + ("%.4f" % (1 - tak_gagal)).rjust(21))
print("")
print("  Satu halaman yang memuat 20 permintaan punya peluang")
print("  " + ("%.0f%%" % ((1 - (1 - p_gagal) ** 20) * 100))
      + " menemui setidaknya satu kegagalan. 'Cuma 5%'")
print("  di tingkat permintaan menjadi mayoritas di tingkat")
print("  kunjungan -- ini hitungan yang sama seperti di UKPL.")

# --------------------------------------------
# 3. Poisson: kejadian jarang dalam satu selang
# --------------------------------------------
def poisson(k, lam):
    return math.exp(-lam) * lam ** k / math.factorial(k)

print("")
print("--- Poisson: rata-rata 3 permintaan per detik ---")
lam = 3
print("  " + "k".rjust(4) + "peluang".rjust(10) + "  grafik")
for k in range(0, 10):
    q = poisson(k, lam)
    print("  " + str(k).rjust(4) + ("%.4f" % q).rjust(10)
          + "  " + "#" * int(q * 200))
print("")
lonjak = 1 - sum(poisson(k, lam) for k in range(0, 8))
print("  P(8 atau lebih dalam satu detik) = "
      + ("%.4f" % lonjak) + "  (" + ("%.2f%%" % (lonjak * 100)) + ")")
print("")
print("  Rata-rata 3 per detik BUKAN berarti selalu 3.")
print("  Sekitar " + ("%.0f" % (lonjak * 86400 * 1))
      + " kali sehari akan datang 8 atau lebih")
print("  dalam satu detik. Peladen yang dirancang untuk")
print("  'rata-rata' akan tersendat berkali-kali tiap hari.")

# --------------------------------------------
# 4. Normal dan aturan 68-95-99,7
# --------------------------------------------
def fkk_normal(z):
    """Peluang kumulatif normal baku."""
    return 0.5 * (1 + math.erf(z / math.sqrt(2)))

print("")
print("--- sebaran normal: berapa data dalam k simpangan ---")
print("  " + "k".rjust(4) + "dalam +/- k sigma".rjust(20)
      + "di luar".rjust(16))
for k in (1, 2, 3, 4):
    dalam = fkk_normal(k) - fkk_normal(-k)
    luar = 1 - dalam
    if luar > 0.001:
        ket = "%.2f%%" % (luar * 100)
    else:
        ket = "1 dari " + ("%.0f" % (1 / luar))
    print("  " + str(k).rjust(4) + ("%.4f" % dalam).rjust(20)
          + ket.rjust(16))
print("")
print("  Inilah asal 'six sigma' di pengendalian mutu, dan")
print("  asal ambang 3 sigma untuk menandai pencilan.")

# --------------------------------------------
# 5. Teorema limit pusat
# --------------------------------------------
print("")
print("--- rata-rata sampel menjadi normal, apa pun asalnya ---")
r = random.Random(17)
# populasi yang JAUH dari normal: melenceng berat
POP = [r.expovariate(1 / 10) for _ in range(200_000)]

def rata(d):
    return sum(d) / len(d)

def sbaku(d):
    m = rata(d)
    return math.sqrt(sum((x - m) ** 2 for x in d) / (len(d) - 1))

print("  populasi: sebaran eksponensial (sangat melenceng)")
print("    rata-rata " + ("%.2f" % rata(POP))
      + "   simpangan baku " + ("%.2f" % sbaku(POP)))
print("")
print("  " + "ukuran sampel".rjust(14) + "sd rata-rata".rjust(15)
      + "ramalan sd/akar(n)".rjust(21))
for n in (1, 4, 16, 64, 256):
    kumpul = [rata([r.choice(POP) for _ in range(n)])
              for _ in range(4000)]
    ramal = sbaku(POP) / math.sqrt(n)
    print("  " + str(n).rjust(14) + ("%.3f" % sbaku(kumpul)).rjust(15)
          + ("%.3f" % ramal).rjust(21))
print("")
print("  Simpangan baku rata-rata sampel menyusut seperti")
print("  1/akar(n), dan bentuknya mendekati normal MESKI")
print("  populasinya sama sekali tidak normal. Inilah yang")
print("  membuat penarikan kesimpulan mungkin dilakukan.")

# --------------------------------------------
# 6. Akibat praktisnya: butuh 4x data untuk 2x teliti
# --------------------------------------------
print("")
print("--- berapa sampel untuk ketelitian tertentu ---")
sd = sbaku(POP)
print("  simpangan baku populasi = " + ("%.2f" % sd))
print("  " + "batas galat".rjust(12) + "n yang dibutuhkan".rjust(20)
      + "  (selang keyakinan 95%)")
for e in (5.0, 2.5, 1.25, 0.625):
    n = math.ceil((1.96 * sd / e) ** 2)
    print("  " + ("%.3f" % e).rjust(12) + str(n).rjust(20))
print("")
print("  Memotong galat setengah menuntut sampel EMPAT kali")
print("  lipat. Ini yang membuat survei sangat teliti jadi")
print("  mahal, dan kenapa menambah sedikit responden hampir")
print("  tidak mengubah apa pun.")

# --------------------------------------------
# 7. Selang keyakinan pada data nyata
# --------------------------------------------
print("")
print("--- selang keyakinan 95% dari satu sampel ---")
sampel = [r.choice(POP) for _ in range(100)]
m = rata(sampel)
se = sbaku(sampel) / math.sqrt(len(sampel))
lo, hi = m - 1.96 * se, m + 1.96 * se
print("  rata-rata sampel : " + ("%.3f" % m))
print("  galat baku       : " + ("%.3f" % se))
print("  selang 95%       : [" + ("%.3f" % lo) + ", "
      + ("%.3f" % hi) + "]")
print("  rata-rata sejati : " + ("%.3f" % rata(POP))
      + "   " + ("di dalam selang" if lo <= rata(POP) <= hi
                 else "DI LUAR selang"))
print("")
print("  Artinya BUKAN 'peluang 95% nilai sejatinya di sini'.")
print("  Artinya: kalau prosedur ini diulang berkali-kali,")
print("  95% selang yang dihasilkan akan memuat nilai sejati.")
print("  Sekitar 1 dari 20 akan meleset -- dan itu wajar.")` },
  output: `--- binomial: 10 kali lempar koin adil ---
   k berhasil   peluang  grafik
            0    0.0010  
            1    0.0098  #
            2    0.0439  ########
            3    0.1172  #######################
            4    0.2051  #########################################
            5    0.2461  #################################################
            6    0.2051  #########################################
            7    0.1172  #######################
            8    0.0439  ########
            9    0.0098  #
           10    0.0010  
  jumlah semua peluang = 1.0000

  rata-rata = n*p = 5.0
  ragam     = n*p*(1-p) = 2.5

--- kalau 1 dari 20 permintaan gagal ---
   n permintaan   P(tidak ada yang gagal)   P(minimal 1 gagal)
              1                    0.9500               0.0500
              5                    0.7738               0.2262
             10                    0.5987               0.4013
             20                    0.3585               0.6415
             50                    0.0769               0.9231

  Satu halaman yang memuat 20 permintaan punya peluang
  64% menemui setidaknya satu kegagalan. 'Cuma 5%'
  di tingkat permintaan menjadi mayoritas di tingkat
  kunjungan -- ini hitungan yang sama seperti di UKPL.

--- Poisson: rata-rata 3 permintaan per detik ---
     k   peluang  grafik
     0    0.0498  #########
     1    0.1494  #############################
     2    0.2240  ############################################
     3    0.2240  ############################################
     4    0.1680  #################################
     5    0.1008  ####################
     6    0.0504  ##########
     7    0.0216  ####
     8    0.0081  #
     9    0.0027  

  P(8 atau lebih dalam satu detik) = 0.0119  (1.19%)

  Rata-rata 3 per detik BUKAN berarti selalu 3.
  Sekitar 1029 kali sehari akan datang 8 atau lebih
  dalam satu detik. Peladen yang dirancang untuk
  'rata-rata' akan tersendat berkali-kali tiap hari.

--- sebaran normal: berapa data dalam k simpangan ---
     k   dalam +/- k sigma         di luar
     1              0.6827          31.73%
     2              0.9545           4.55%
     3              0.9973           0.27%
     4              0.9999    1 dari 15787

  Inilah asal 'six sigma' di pengendalian mutu, dan
  asal ambang 3 sigma untuk menandai pencilan.

--- rata-rata sampel menjadi normal, apa pun asalnya ---
  populasi: sebaran eksponensial (sangat melenceng)
    rata-rata 10.00   simpangan baku 10.01

   ukuran sampel   sd rata-rata   ramalan sd/akar(n)
               1          9.619               10.013
               4          5.000                5.006
              16          2.523                2.503
              64          1.234                1.252
             256          0.629                0.626

  Simpangan baku rata-rata sampel menyusut seperti
  1/akar(n), dan bentuknya mendekati normal MESKI
  populasinya sama sekali tidak normal. Inilah yang
  membuat penarikan kesimpulan mungkin dilakukan.

--- berapa sampel untuk ketelitian tertentu ---
  simpangan baku populasi = 10.01
   batas galat   n yang dibutuhkan  (selang keyakinan 95%)
         5.000                  16
         2.500                  62
         1.250                 247
         0.625                 986

  Memotong galat setengah menuntut sampel EMPAT kali
  lipat. Ini yang membuat survei sangat teliti jadi
  mahal, dan kenapa menambah sedikit responden hampir
  tidak mengubah apa pun.

--- selang keyakinan 95% dari satu sampel ---
  rata-rata sampel : 9.039
  galat baku       : 0.925
  selang 95%       : [7.225, 10.853]
  rata-rata sejati : 10.004   di dalam selang

  Artinya BUKAN 'peluang 95% nilai sejatinya di sini'.
  Artinya: kalau prosedur ini diulang berkali-kali,
  95% selang yang dihasilkan akan memuat nilai sejati.
  Sekitar 1 dari 20 akan meleset -- dan itu wajar.`,

  proyek: [
    {
      nama: 'Nol dari tiga ratus bukan berarti mustahil (tugas Sistem Operasi)',
      isi: `Program deadlock dari tugasku macet 117 kali dari 300 percobaan. Selang kepercayaan 95%-nya **33% sampai 45%**. Jadi kalimat "peluangnya 39%" lebih jujur ditulis "sekitar 39%, lebih kurang 6 poin".

Setelah diperbaiki, hasilnya **0 dari 300**. Apakah bug-nya pasti hilang? Dari percobaan saja, belum tentu. Kalau peluang sebenarnya masih 1%, masih ada 4,9% kemungkinan melihat nol dari 300. Batas atas 95%-nya sekitar **1%**. Ada jalan pintas yang mudah diingat, yaitu "aturan tiga": 3 dibagi banyaknya percobaan, 3/300 = 1%.

Yang membuat perbaikan itu benar-benar meyakinkan bukan angka nolnya, melainkan **alasannya**: urutan penguncian sudah disamakan, sehingga putaran saling menunggu tidak mungkin terbentuk. Pengujian memberi batas atas, sedangkan penalaran memberi jaminan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Merancang kapasitas peladen berdasarkan laju rata-rata permintaan.',
      kenapa: 'Kedatangan yang mengikuti Poisson berarti rata-rata tiga per detik tetap punya peluang nyata datang delapan atau lebih dalam satu detik. Sistem yang pas untuk rata-rata akan tersendat ribuan kali sehari pada lonjakan yang sepenuhnya wajar.',
      benar: 'Hitung peluang lonjakan dengan Poisson, lalu rancang kapasitas untuk persentil tinggi, bukan untuk rata-rata.'
    },
    {
      salah: 'Mengira memotong galat setengah cukup dengan menggandakan sampel.',
      kenapa: 'Galat baku menyusut seperti satu per akar n, sehingga menggandakan sampel hanya memangkas galat sekitar tiga puluh persen. Untuk memotongnya setengah, sampelnya harus empat kali lipat.',
      benar: 'Hitung ukuran sampel dari rumus n sama dengan kuadrat 1,96 sigma dibagi batas galat, sebelum mulai mengumpulkan data.'
    },
    {
      salah: 'Menafsirkan selang keyakinan 95 persen sebagai peluang 95 persen nilai sejatinya ada di dalamnya.',
      kenapa: 'Nilai sejatinya adalah angka tetap, bukan sesuatu yang acak, sehingga ia berada di dalam atau di luar selang tanpa peluang apa pun. Yang berpeluang 95 persen adalah prosedurnya, bila diulang berkali-kali.',
      benar: 'Nyatakan bahwa 95 persen selang yang dihasilkan prosedur ini akan memuat nilai sejatinya, dan sekitar satu dari dua puluh akan meleset.'
    },
    {
      salah: 'Memakai binomial untuk percobaan yang saling memengaruhi.',
      kenapa: 'Binomial mensyaratkan tiap percobaan saling bebas dengan peluang yang sama. Mengambil kartu tanpa dikembalikan mengubah peluang percobaan berikutnya, sehingga hasilnya menyimpang dan penyimpangannya membesar seiring bertambahnya pengambilan.',
      benar: 'Periksa keempat syarat binomial lebih dulu, dan pakai sebaran hipergeometrik bila pengambilannya tanpa pengembalian.'
    },
    {
      salah: 'Mengandaikan data harus berbentuk normal supaya bisa disimpulkan.',
      kenapa: 'Teorema limit pusat berlaku pada rata-rata sampel, bukan pada datanya sendiri, sehingga populasi yang sangat melenceng pun tetap menghasilkan rata-rata sampel yang mendekati normal. Menunggu data berbentuk normal berarti menolak menyimpulkan apa pun dari data dunia nyata.',
      benar: 'Terapkan teorema limit pusat pada rata-rata sampel, dan periksa ukuran sampelnya cukup alih-alih memeriksa bentuk populasinya.'
    },
    {
      salah: 'Menambah ukuran sampel untuk memperbaiki data yang cara pengambilannya berat sebelah.',
      kenapa: 'Galat acak menyusut dengan bertambahnya sampel, tetapi galat berat sebelah tidak. Menambah data pada sampel yang memilih dirinya sendiri hanya membuat kesimpulan yang salah terlihat makin meyakinkan, karena selang keyakinannya menyempit di sekitar angka yang keliru.',
      benar: 'Perbaiki cara pengambilan sampelnya lebih dulu agar acak dan mewakili, baru pertimbangkan menambah jumlahnya.'
    },
    {
      salah: 'Memakai ambang tiga sigma untuk menandai pencilan pada data yang tidak normal.',
      kenapa: 'Angka 99,7 persen berlaku untuk sebaran normal. Pada data berekor panjang seperti waktu tanggap atau pendapatan, nilai di luar tiga sigma jauh lebih sering muncul sehingga ambang itu menandai terlalu banyak data sebagai pencilan.',
      benar: 'Pakai aturan berbasis kuartil seperti IQR untuk data yang bentuknya tidak diketahui atau jelas melenceng.'
    }
  ],

  analogi: `Bayangkan kamu ingin tahu **berapa rata-rata uang saku mahasiswa di kampusmu**.

Kamu bertanya ke **satu orang**. Jawabannya bisa jauh meleset — mungkin kamu kebetulan bertanya ke anak kos yang paling hemat, atau ke yang paling boros.

Kamu bertanya ke **empat orang** dan merata-ratakan. Sekarang untuk hasilnya meleset jauh, kamu butuh sebagian besar dari keempatnya menyimpang **ke arah yang sama**. Yang boros diimbangi yang hemat.

Kamu bertanya ke **enam belas orang**. Lebih stabil lagi.

Tetapi perhatikan **seberapa banyak** membaiknya.

Dari 1 ke 4 orang — empat kali lipat — ketelitiannya jadi **dua kali** lebih baik.
Dari 4 ke 16 — empat kali lagi — dua kali lebih baik lagi.
Dari 16 ke 64 — sama.

Tiap kali kamu ingin **setengah galat**, kamu harus bertanya ke **empat kali lebih banyak orang**.

Ini kabar buruk kalau kamu mengejar ketelitian tinggi: dari 250 ke 1.000 responden cuma menggandakan ketelitianmu.

Dan kabar baik kalau kamu baru mulai: **dari nol ke tiga puluh orang, kamu sudah mendapat sebagian besar keterangan yang akan pernah kamu dapat.**

Yang tidak bisa diperbaiki dengan menambah orang: kalau kamu **hanya bertanya di kantin mahal**. Menambah dari 30 ke 3.000 orang di kantin yang sama tidak membuatmu lebih dekat ke jawaban — ia cuma membuat jawaban yang salah terdengar makin pasti.`,

  latihan: [
    'Hitung sebaran binomial untuk sepuluh lemparan koin, lalu buktikan jumlah seluruh peluangnya sama dengan satu.',
    'Hitung peluang minimal satu kegagalan untuk halaman yang memuat 5, 20, dan 50 permintaan bila tiap permintaan gagal 5 persen.',
    'Hitung sebaran Poisson untuk laju tiga per detik, lalu hitung peluang datang delapan atau lebih dalam satu detik.',
    'Jelaskan kenapa peladen yang dirancang untuk laju rata-rata akan tetap tersendat, dan berapa kali sehari.',
    'Hitung bagian data yang berada dalam satu, dua, tiga, dan empat simpangan baku pada sebaran normal.',
    'Jalankan percobaan teorema limit pusat dengan populasi yang sangat melenceng, dan tunjukkan galat bakunya mengikuti sigma dibagi akar n.',
    'Jelaskan kenapa galat menyusut seperti akar n dan bukan sebanding lurus dengan n.',
    'Hitung ukuran sampel yang dibutuhkan untuk empat batas galat berbeda, lalu jelaskan akibatnya bagi biaya survei.',
    'Buat selang keyakinan 95 persen dari satu sampel, lalu jelaskan artinya dengan tepat tanpa memakai kata peluang untuk nilai sejatinya.',
    'Jelaskan kenapa menambah ukuran sampel tidak memperbaiki data yang cara pengambilannya berat sebelah.'
  ],
  kunci: [
    {
      petunjuk: 'Peluang tepat k gambar adalah C(10, k) dibagi 2¹⁰.',
      bahasa: 'python',
      kode: `import math

p = [math.comb(10, k) / 2 ** 10 for k in range(11)]
for k, q in enumerate(p):
    print(f"{k:>2} gambar: {math.comb(10, k):>3}/1024 = {q:.4f}  {'#' * round(q * 100)}")
print("jumlahnya:", sum(p))`,
      keluaran: ` 0 gambar:   1/1024 = 0.0010  
 1 gambar:  10/1024 = 0.0098  #
 2 gambar:  45/1024 = 0.0439  ####
 3 gambar: 120/1024 = 0.1172  ############
 4 gambar: 210/1024 = 0.2051  #####################
 5 gambar: 252/1024 = 0.2461  #########################
 6 gambar: 210/1024 = 0.2051  #####################
 7 gambar: 120/1024 = 0.1172  ############
 8 gambar:  45/1024 = 0.0439  ####
 9 gambar:  10/1024 = 0.0098  #
10 gambar:   1/1024 = 0.0010  
jumlahnya: 1.0`,
      catatan: `Jumlahnya tepat 1 bukan karena kebetulan. Jumlah C(10,0) + C(10,1) + … + C(10,10) = 2¹⁰ = 1.024, menurut teorema binomial dengan kedua sukunya 1.

Perhatikan: hasil "tepat 5 gambar" hanya terjadi 24,6 persen. Hasil yang **paling mungkin** tetap lebih sering tidak terjadi.`
    },
    {
      petunjuk: 'Peluang minimal satu gagal sama dengan 1 dikurangi peluang semuanya berhasil.',
      bahasa: 'python',
      kode: `for n in (5, 20, 50):
    print(f"{n:>2} permintaan: 1 - 0.95^{n:<2} = {1 - 0.95 ** n:.4f}")`,
      keluaran: ` 5 permintaan: 1 - 0.95^5  = 0.2262
20 permintaan: 1 - 0.95^20 = 0.6415
50 permintaan: 1 - 0.95^50 = 0.9231`,
      catatan: `Kalau setiap permintaan gagal 5 persen, halaman dengan 50 permintaan **hampir selalu** punya sesuatu yang gagal.

Dua jalan keluarnya:

- **Kurangi permintaannya.** Gabungkan berkas supaya 50 menjadi 5.
- **Coba ulang.** Satu kali percobaan ulang menurunkan kegagalan dari 5 persen menjadi 0,25 persen. Untuk 50 permintaan, peluangnya turun ke sekitar 12 persen.

Hitungan ini menganggap kegagalannya saling bebas. Kalau penyebabnya sinyal yang putus, semuanya gagal bersama-sama.`
    },
    {
      petunjuk: 'Jumlahkan peluang 0 sampai 7, lalu kurangkan dari 1.',
      bahasa: 'python',
      kode: `import math

poisson = lambda k, laju: math.exp(-laju) * laju ** k / math.factorial(k)
for k in range(8):
    print(f"P({k}) = {poisson(k, 3):.4f}")
p = 1 - sum(poisson(k, 3) for k in range(8))
print(f"P(8 atau lebih) = {p:.4f}")`,
      keluaran: `P(0) = 0.0498
P(1) = 0.1494
P(2) = 0.2240
P(3) = 0.2240
P(4) = 0.1680
P(5) = 0.1008
P(6) = 0.0504
P(7) = 0.0216
P(8 atau lebih) = 0.0119`,
      catatan: `Hasilnya sekitar **1,2 persen**.

Kenapa tidak menjumlahkan 8, 9, 10, dan seterusnya? Karena tidak ada batas atasnya. Lawannya hanya delapan suku.

Perhatikan P(2) dan P(3) sama besar. Itu selalu terjadi kalau lajunya bilangan bulat: P(3) = P(2) × 3/3.`
    },
    {
      petunjuk: '"Rata-rata 3 per detik" tidak berarti setiap detik berisi 3. Ada 86.400 detik dalam sehari.',
      bahasa: 'python',
      kode: `import math

poisson = lambda k: math.exp(-3) * 3 ** k / math.factorial(k)
print("kapasitas   peluang terlampaui   detik per hari")
for kapasitas in (3, 5, 7, 10):
    p = 1 - sum(poisson(k) for k in range(kapasitas + 1))
    print(f"{kapasitas:>5} {p:>20.4f} {p * 86400:>17,.0f}")`,
      keluaran: `kapasitas   peluang terlampaui   detik per hari
    3               0.3528            30,479
    5               0.0839             7,251
    7               0.0119             1,029
   10               0.0003                25`,
      catatan: `Server yang hanya sanggup 3 permintaan per detik terlampaui di **sekitar sepertiga** dari seluruh detik, yaitu 30 ribu kali sehari. Dengan kapasitas 7, masih sekitar 1.000 kali sehari.

Permintaan datang bergerombol secara alami, tanpa ada yang mengaturnya. Yang datang saat server penuh harus mengantre, dan antrean itu menambah beban detik berikutnya.

Karena itu kapasitas ditentukan dari **puncaknya**, bukan dari rata-ratanya. Kenyataannya lebih berat lagi, sebab lajunya sendiri berubah antara jam sibuk dan jam sepi.`
    },
    {
      petunjuk: `Pakai fungsi sebaran normal lewat \`math.erf\`.`,
      bahasa: 'python',
      kode: `import math

for k in (1, 2, 3, 4):
    dalam = math.erf(k / math.sqrt(2))
    print(f"dalam {k} simpangan baku: {dalam:.4%}   di luar: 1 dari {1 / (1 - dalam):,.0f}")`,
      keluaran: `dalam 1 simpangan baku: 68.2689%   di luar: 1 dari 3
dalam 2 simpangan baku: 95.4500%   di luar: 1 dari 22
dalam 3 simpangan baku: 99.7300%   di luar: 1 dari 370
dalam 4 simpangan baku: 99.9937%   di luar: 1 dari 15,787`,
      catatan: `Aturan 68-95-99,7 terlihat di tiga baris pertama.

Angka di kolom terakhir membantu mengenali data yang **tidak** normal. Kalau kamu melihat nilai di luar 4 simpangan baku beberapa kali dalam 1.000 data, hampir pasti sebarannya bukan normal. Waktu respons dan harga saham sering begitu.`
    },
    {
      petunjuk: 'Ambil banyak sampel, hitung rata-rata masing-masing, lalu ukur simpangan baku dari kumpulan rata-rata itu.',
      bahasa: 'python',
      kode: `import math, random, statistics as st

random.seed(4)
# populasi melenceng: kebanyakan cepat, sedikit yang sangat lambat
populasi = [random.expovariate(1 / 10) ** 1.5 for _ in range(50_000)]
sigma = st.pstdev(populasi)
print(f"populasi: rata-rata {st.fmean(populasi):.1f}, median {st.median(populasi):.1f}, simpangan baku {sigma:.1f}")
print("   n   galat baku diukur   sigma/akar n   |rata-rata - median|")
for n in (4, 16, 64, 256):
    rata = [st.fmean(random.choices(populasi, k=n)) for _ in range(3000)]
    print(f"{n:>4} {st.stdev(rata):>15.2f} {sigma / math.sqrt(n):>16.2f} {abs(st.fmean(rata) - st.median(rata)):>17.2f}")`,
      keluaran: `populasi: rata-rata 42.3, median 18.1, simpangan baku 65.8
   n   galat baku diukur   sigma/akar n   |rata-rata - median|
   4           32.56            32.89              8.08
  16           16.50            16.44              2.11
  64            8.22             8.22              0.75
 256            4.15             4.11              0.14`,
      catatan: `Kolom kedua dan ketiga berdekatan di setiap ukuran sampel.

Kolom terakhir menunjukkan kemiringannya hilang. Di populasi, rata-rata dan mediannya berbeda jauh. Untuk rata-rata dari 256 data, keduanya hampir sama, yang berarti sebarannya sudah hampir simetris.

Populasinya sendiri **tidak** berubah. Yang menjadi normal adalah sebaran **rata-ratanya**.`
    },
    {
      petunjuk: 'Mulai dari ragam jumlah n data yang saling bebas.',
      jawab: `1. Ragam satu data adalah σ².
2. Data yang saling bebas ragamnya dijumlahkan, jadi ragam jumlahnya **nσ²**.
3. Simpangan baku jumlahnya √n × σ. Ini tumbuh seperti √n, bukan n, karena kesalahan ke atas dan ke bawah sebagian saling menghapus.
4. Rata-rata adalah jumlah dibagi n. Simpangan bakunya √n × σ / n = **σ/√n**.

Bayangkan orang yang melangkah maju atau mundur secara acak. Setelah 100 langkah ia tidak berada 100 langkah dari awal, melainkan sekitar 10 langkah, karena langkahnya sering saling meniadakan.

Akibatnya: data 100 kali lebih banyak hanya membuat taksiran 10 kali lebih teliti.`
    },
    {
      petunjuk: 'Untuk proporsi, n = 1,96² × 0,25 / e². Bulatkan ke atas.',
      bahasa: 'python',
      kode: `import math

BIAYA = 5000                    # rupiah per responden, angka karangan
for galat in (0.10, 0.05, 0.025, 0.01):
    n = math.ceil(1.96 ** 2 * 0.25 / galat ** 2 - 1e-9)
    print(f"galat {galat:>5.1%}: {n:>6,} responden, biaya Rp{n * BIAYA:>12,}")`,
      keluaran: `galat 10.0%:     97 responden, biaya Rp     485,000
galat  5.0%:    385 responden, biaya Rp   1,925,000
galat  2.5%:  1,537 responden, biaya Rp   7,685,000
galat  1.0%:  9,604 responden, biaya Rp  48,020,000`,
      catatan: `Memotong galat menjadi setengahnya membuat biayanya **empat kali lipat**. Dari 10 persen ke 1 persen, biayanya menjadi seratus kali lipat.

Karena itu banyak survei berhenti di sekitar 1.000 responden, dengan galat sekitar 3 persen. Melangkah lebih jauh jarang sebanding dengan uangnya.

Angka 0,25 berasal dari p(1 − p) saat p = 0,5. Itu kasus terburuk, jadi aman dipakai sebelum datanya ada.`
    },
    {
      petunjuk: 'Hitung selangnya, lalu ulangi percobaannya berkali-kali dan hitung berapa selang yang memuat nilai sejati.',
      bahasa: 'python',
      kode: `import math, random, statistics as st

random.seed(8)
SEJATI, N, T = 50, 30, 2.045              # t untuk 29 derajat bebas
def selang():
    d = [random.gauss(SEJATI, 12) for _ in range(N)]
    m, g = st.fmean(d), T * st.stdev(d) / math.sqrt(N)
    return m - g, m + g

a, b = selang()
print(f"satu sampel: {a:.1f} sampai {b:.1f}")
kena = sum(a <= SEJATI <= b for a, b in (selang() for _ in range(5000)))
print(f"diulang 5000 kali: {kena / 5000:.1%} selang memuat nilai sejatinya")`,
      keluaran: `satu sampel: 50.6 sampai 60.1
diulang 5000 kali: 94.7% selang memuat nilai sejatinya`,
      catatan: `**Artinya yang tepat:** cara membuat selang ini, kalau diulang pada banyak sampel, menghasilkan selang yang memuat nilai sejatinya sekitar 95 kali dari setiap 100.

Lihat selang pertama di atas: 50,6 sampai 60,1. Ia **tidak** memuat 50, padahal dibuat dengan cara yang benar. Kebetulan ia termasuk sekitar 5 persen yang meleset. Di penelitian sungguhan kamu tidak akan tahu, karena nilai sejatinya tidak diketahui.

Jadi yang 95 persen adalah **caranya**, bukan selang yang satu ini. Selang yang sudah jadi hanya punya dua kemungkinan: memuat nilai sejatinya atau tidak. Nilai sejatinya tidak bergerak. Yang berubah-ubah adalah selangnya.`
    },
    {
      petunjuk: 'Rumus galat baku hanya mengukur kesalahan karena kebetulan. Apa yang terjadi pada kesalahan yang selalu ke arah yang sama?',
      jawab: `Kesalahan survei ada dua macam:

| Macam | Sifatnya | Kalau n ditambah |
|---|---|---|
| Acak | kadang ke atas, kadang ke bawah | mengecil |
| Berat sebelah | selalu ke arah yang sama | **tidak berubah** |

Contoh: kamu ingin tahu berapa jam mahasiswa belajar, lalu bertanya di perpustakaan. Orang yang jarang belajar jarang berada di sana. Bertanya kepada 50 orang atau 5.000 orang sama saja melesetnya.

Sampel besar malah memperburuk keadaan. Selangnya menjadi sempit, sehingga jawaban yang salah terlihat sangat meyakinkan.

Obatnya ada pada cara mengambilnya: pilih orang secara **acak dari seluruh mahasiswa**, bukan dari yang kebetulan mudah ditemui. 200 orang yang dipilih acak lebih berharga daripada 5.000 orang dari satu tempat.`
    }
  ]
});


/* ------------------------------------------------------------
   TAMBAHAN dari referensi luar (tiga topik di bawah).

   Tiga topik pertama berkas ini tidak mencakup beberapa pokok
   bahasan yang berulang di RPS Probabilitas dan Statistika
   program studi informatika kampus lain: peubah acak beserta
   nilai harapan dan ragamnya, pengujian hipotesis, serta
   korelasi dan regresi. Ketiga topik di bawah mengisinya.

   Data di program bawah adalah data TIRUAN yang dibangkitkan
   dengan benih acak tetap, kecuali kuartet Anscombe -- data
   terbitan F. J. Anscombe (1973) yang memang dirancang untuk
   contoh seperti ini. Semua program benar-benar dijalankan,
   dan keluarannya disalin apa adanya.
   ------------------------------------------------------------ */
TOPICS.push({
  id: 'probstat-nilai-harapan',
  judul: 'Peubah Acak, Nilai Harapan & Ragam',
  kategori: 'probstat',
  tag: ['peubah acak', 'nilai harapan', 'ragam', 'kelinearan', 'peubah indikator', 'tabrakan hash', 'kasus rata-rata'],
  ringkas: 'Rata-rata jangka panjang dari sesuatu yang acak — dan satu sifat yang membuat soal rumit menjadi penjumlahan sederhana.',

  fungsi: `**Meringkas sesuatu yang acak dengan dua angka: di mana pusatnya, dan seberapa jauh ia menyebar.**

Terpakai di:

- **Analisis kasus rata-rata algoritme** — pencarian linear rata-rata butuh (n + 1)/2 perbandingan; quicksort acak rata-rata O(n log n)
- **Merancang tabel hash** — berapa tabrakan yang harus diperkirakan untuk k kunci di m ember
- **Percobaan ulang dan batas waktu** — berapa kali rata-rata sebuah permintaan harus diulang sampai berhasil
- **Keputusan dengan risiko** — membandingkan pilihan dari keuntungan rata-rata dan sebarannya
- **Simulasi** — memastikan hasil simulasi cocok dengan perhitungan

Yang paling berguna dan paling mengejutkan: **kelinearan nilai harapan.** E[X + Y] = E[X] + E[Y] **selalu** berlaku — peubahnya saling bebas atau tidak. Sifat ini mengubah soal yang terlihat rumit menjadi penjumlahan satu baris.

Dan yang paling sering disalahpakai: **ragam tidak begitu.** Var(X + Y) = Var(X) + Var(Y) hanya berlaku kalau X dan Y saling bebas.`,

  feynman: {
    inti: `Nilai harapan adalah **rata-rata kalau permainannya diulang selamanya**. Dadu punya nilai harapan 3,5, padahal tidak ada sisi 3,5. Ia bukan ramalan untuk lemparan berikutnya, melainkan ongkos atau hasil rata-rata per lemparan.

Sifatnya yang ajaib: nilai harapan boleh **dijumlahkan begitu saja**, walaupun bagian-bagiannya saling memengaruhi. Soal rumit sering runtuh menjadi penjumlahan hal-hal kecil. Ragam tidak semurah hati itu.`,
    istilah: [
      { awam: 'rata-rata jangka panjang', teknis: 'nilai harapan E(X)' },
      { awam: 'angka yang ditentukan kebetulan', teknis: 'peubah acak' },
      { awam: 'seberapa jauh biasanya meleset', teknis: 'ragam dan simpangan baku' },
      { awam: 'jumlahkan bagian-bagiannya', teknis: 'kelinearan nilai harapan' },
      { awam: 'menunggu sampai berhasil pertama kali', teknis: 'distribusi geometrik' }
    ],
    uji: [
      'Kenapa nilai harapan bisa berupa angka yang tidak pernah muncul?',
      'Kalau peluang gagal 1,5% per percobaan, rata-rata berapa percobaan sampai gagal pertama?',
      'Kenapa ragam tidak selalu boleh dijumlahkan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung nilai harapan dan ragam dari sebaran peluang, memeriksanya dengan simulasi, memakai peubah indikator untuk soal hitung-rata-rata, dan tahu kapan ragam boleh dijumlahkan.',
    alat: ['Python 3 dengan modul random dan fractions', 'Kertas untuk menulis sebaran peluang'],
    langkah: [
      { judul: 'Tulis sebaran peluangnya',
        isi: `Peubah acak adalah aturan yang memberi angka pada setiap hasil percobaan. Tuliskan setiap nilai yang mungkin dan peluangnya.

Untuk satu dadu: nilai 1 sampai 6, masing-masing 1/6. Jumlah peluangnya harus 1.` },
      { judul: 'Hitung nilai harapan dan ragam dengan pecahan',
        isi: `E[X] = jumlah x · P(x). Var(X) = E[X²] − (E[X])².

Pakai \`fractions.Fraction\` di Python supaya hasilnya tepat: untuk dadu, 7/2 dan 35/12.` },
      { judul: 'Periksa dengan simulasi',
        isi: `Lempar dadu tiruan ratusan ribu kali dengan \`random.randint(1, 6)\`, lalu hitung rata-rata dan ragamnya. Pasang \`random.seed\` supaya hasilnya bisa diulang.

Kalau simulasi jauh dari rumus, salah satunya keliru.` },
      { judul: 'Uji kelinearan dengan peubah yang bergantung',
        isi: `Bandingkan tiga pasangan: dua dadu yang saling bebas, X dengan 7 − X, dan X dengan dirinya sendiri. Hitung rata-rata dan ragam dari jumlahnya.

Rata-ratanya selalu 7. Ragamnya 5,83, 0, dan 11,67.` },
      { judul: 'Pecah soal hitung menjadi indikator',
        isi: `Untuk "berapa rata-rata banyaknya X", tulis banyaknya itu sebagai jumlah peubah indikator — masing-masing bernilai 1 kalau satu kejadian kecil terjadi, 0 kalau tidak.

Nilai harapan indikator sama dengan peluang kejadiannya. Jumlahkan, dan selesai — tanpa perlu tahu apakah indikatornya saling bebas.` },
      { judul: 'Pakai untuk tabel hash',
        isi: `Untuk k kunci di m ember, ada C(k, 2) pasangan kunci, dan setiap pasangan bertabrakan dengan peluang 1/m. Rata-rata banyaknya tabrakan: C(k, 2)/m.

Hitung untuk ukuran tabel yang kamu rencanakan sebelum menulis kodenya.` },
      { judul: 'Tentukan batas percobaan ulang dari sebarannya',
        isi: `Kalau satu percobaan berhasil dengan peluang p, rata-rata butuh 1/p percobaan. Tetapi batas percobaan ulang tidak boleh sama dengan rata-ratanya — separuh kejadian butuh lebih.

Hitung peluang gagal semua dalam k percobaan, (1 − p)^k, dan pilih k yang membuat peluang itu cukup kecil.` }
    ],
    cek: [
      'Nilai harapan dan ragam hitunganmu cocok dengan simulasi',
      'Kamu bisa menjelaskan kenapa E[X + Y] = E[X] + E[Y] berlaku untuk X dan 7 − X, sedangkan rumus ragamnya tidak',
      'Kamu menyelesaikan soal tabrakan hash dengan peubah indikator',
      'Batas percobaan ulangmu ditentukan dari peluang gagal, bukan dari rata-rata'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa menjumlahkan rata-rata tidak butuh saling bebas',

  konsep: `Topik statistika deskriptif meringkas **data yang sudah ada** dengan rata-rata dan simpangan baku. Topik ini melakukan hal yang sama untuk sesuatu yang **belum terjadi**: hasil percobaan acak yang peluangnya diketahui.

**Peubah acak**

Peubah acak adalah aturan yang memberi angka pada setiap hasil percobaan acak: angka yang muncul di dadu, banyaknya perbandingan sampai elemen ditemukan, banyaknya percobaan sampai permintaan berhasil.

**Nilai harapan: rata-rata jangka panjang**

E[X] = jumlah semua x · P(X = x)

Untuk satu dadu: (1 + 2 + 3 + 4 + 5 + 6)/6 = **7/2 = 3,5**.

Tidak ada satu lemparan pun yang menghasilkan 3,5. Nilai harapan bukan hasil yang paling mungkin, dan bukan hasil yang "diharapkan" dalam arti sehari-hari. Ia rata-rata yang didekati kalau percobaannya diulang sangat banyak kali — 200.000 lemparan tiruan memberi 3,4967.

**Ragam: seberapa jauh menyebar**

Var(X) = E[(X − E[X])²] = E[X²] − (E[X])²

Untuk dadu: 91/6 − 49/4 = **35/12 ≈ 2,9167**. Simulasi memberi 2,9185. Simpangan bakunya akar ragam, sekitar 1,71.

**Kelinearan nilai harapan**

Ini sifat terpenting di topik ini:

**E[X + Y] = E[X] + E[Y] — selalu, tanpa syarat.**

Program menguji tiga pasangan:

| Y | Hubungan dengan X | E[X + Y] | Var(X + Y) |
|---|---|---|---|
| dadu lain | saling bebas | 7,002 | 5,826 |
| 7 − X | bergantung penuh | 7,000 | 0,000 |
| X | bergantung penuh | 7,000 | 11,663 |

Nilai harapannya **selalu 7**. Ragamnya tidak:

- Saling bebas: 35/12 + 35/12 ≈ **5,833**. Rumus penjumlahan ragam berlaku.
- Y = 7 − X: setiap kali X besar, Y kecil, dan jumlahnya selalu tepat 7. Ragamnya **nol** — semua keacakan saling menghapus.
- Y = X: jumlahnya 2X, dan ragamnya **empat kali** ragam X, bukan dua kali.

Jadi: nilai harapan boleh dijumlahkan kapan saja; ragam hanya kalau saling bebas.

**Nilai harapan di analisis algoritme**

"Kasus rata-rata" sebuah algoritme adalah nilai harapan banyaknya langkah, dengan anggapan tertentu tentang masukannya.

Pencarian linear di larik 1000 elemen, dengan target berada di posisi mana pun dengan peluang sama: E[perbandingan] = (1 + 2 + ... + n)/n = **(n + 1)/2 = 500,5**. Simulasi memberi 500,1.

**Coba lagi sampai berhasil**

Kalau satu percobaan berhasil dengan peluang p, banyaknya percobaan sampai berhasil punya nilai harapan **1/p**:

| Peluang berhasil | Teoretis | Simulasi |
|---|---|---|
| 0,8 | 1,25 | 1,25 |
| 0,5 | 2,00 | 1,99 |
| 0,1 | 10,00 | 9,95 |

Tetapi 1/p cuma rata-rata. Dengan p = 0,1, peluang masih gagal setelah 10 percobaan adalah 0,9¹⁰ ≈ 35 persen, dan setelah 30 percobaan masih sekitar 4 persen. Batas percobaan ulang harus dipilih dari peluang gagal itu, bukan dari rata-ratanya.

**Peubah indikator: soal rumit jadi penjumlahan**

Berapa pasangan kunci yang rata-rata jatuh di ember hash yang sama, kalau k kunci dimasukkan ke m ember secara acak?

Menghitung sebaran lengkap banyaknya tabrakan itu rumit. Tetapi nilai harapannya mudah: untuk setiap pasangan kunci (i, j), buat indikator I_ij yang bernilai 1 kalau keduanya satu ember. P(I_ij = 1) = 1/m, jadi E[I_ij] = 1/m. Ada C(k, 2) pasangan. Dengan kelinearan:

**E[tabrakan] = C(k, 2)/m**

| k | m | Rumus | Simulasi |
|---|---|---|---|
| 23 | 365 | 0,693 | 0,695 |
| 1.000 | 1.000.000 | 0,499 | 0,508 |
| 10.000 | 1.000.000 | 49,995 | 49,395 |

Baris pertama adalah soal ulang tahun yang terkenal: di antara 23 orang, rata-rata ada 0,69 pasangan yang berulang tahun sama.

Baris ketiga yang penting untuk informatika: 10.000 kunci di **sejuta** ember — seratus kali lebih banyak ember daripada kunci — tetap memberi sekitar 50 tabrakan. Tabel hash harus selalu siap menangani tabrakan, seberapa pun besar tabelnya.

Perhatikan bahwa indikator-indikator itu **tidak** saling bebas: kalau kunci 1 dan 2 bertabrakan, dan 2 dan 3 bertabrakan, maka 1 dan 3 pasti bertabrakan. Kelinearan tidak peduli.

**Satu lagi: titik tetap permutasi acak**

Kocok larik n elemen secara acak. Rata-rata berapa elemen yang tetap di posisi awalnya?

Indikator I_i = 1 kalau elemen i tetap di tempatnya, dengan peluang 1/n. Ada n indikator. E = n · (1/n) = **1** — berapa pun n.

| n | Rata-rata titik tetap (simulasi) |
|---|---|
| 5 | 0,998 |
| 50 | 0,997 |
| 500 | 0,996 |

Jawaban yang sama untuk larik 5 elemen dan 500 elemen, didapat dalam satu baris hitungan.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "from fractions import Fraction as F\n\nnilai = range(1, 7)\nEX  = sum(F(x, 6) for x in nilai)          # 7/2\nEX2 = sum(F(x * x, 6) for x in nilai)      # 91/6\nVarX = EX2 - EX ** 2                        # 35/12\n\n# jumlah dua dadu:\n#   saling bebas   E = 7   Var = 35/12 + 35/12 = 35/6\n#   Y = 7 - X      E = 7   Var = 0\n#   Y = X          E = 7   Var = 4 * 35/12",
      penjelasan: `Tiga baris untuk dua angka yang meringkas satu dadu — dan tiga baris komentar yang menunjukkan kenapa angka pertama jauh lebih mudah dipakai daripada yang kedua.

**Kenapa \`Fraction\`, bukan float.**

1/6 dalam float adalah 0,16666666666666666 — terpotong. Menjumlahkan enam potongan seperti itu memberi hasil yang dekat dengan 3,5 tetapi belum tentu tepat. Dengan \`Fraction\`, 1/6 disimpan sebagai pasangan bilangan bulat 1 dan 6, dan hasilnya tepat 7/2.

Untuk memeriksa rumus, hasil tepat jauh lebih meyakinkan: 35/12 tidak bisa disalahartikan, sedangkan 2,9166666666666665 membuat orang bertanya apakah digit terakhirnya galat.

**Kenapa ragam dihitung sebagai E[X²] − (E[X])².**

Definisi ragam adalah rata-rata kuadrat jarak ke pusat: E[(X − μ)²]. Uraikan kuadratnya: E[X² − 2μX + μ²] = E[X²] − 2μ·E[X] + μ² = E[X²] − μ².

Uraian itu sendiri memakai kelinearan nilai harapan. Hasilnya lebih praktis: cukup dua jumlahan, tanpa perlu tahu μ lebih dulu.

Satu peringatan: untuk data sungguhan dengan float, rumus ini bisa kehilangan ketelitian kalau E[X²] dan μ² sangat besar dan hampir sama — pengurangan dua bilangan yang hampir sama, seperti di topik turunan numerik. Modul \`statistics\` Python memakai cara yang lebih aman. Dengan \`Fraction\`, masalah itu tidak ada.

**Kenapa nilai harapan selalu bisa dijumlahkan.**

E[X + Y] adalah jumlah (x + y) · P(x, y) untuk semua pasangan. Pecah menjadi jumlah x · P(x, y) ditambah jumlah y · P(x, y). Bagian pertama, dijumlahkan atas semua y, menjadi jumlah x · P(x) = E[X]. Bagian kedua, dengan cara yang sama, menjadi E[Y].

Tidak ada langkah di situ yang membutuhkan P(x, y) = P(x) · P(y). Itulah sebabnya kelinearan berlaku tanpa syarat saling bebas.

**Kenapa ragam tidak.**

Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y). Suku terakhir, kovarians, mengukur seberapa X dan Y bergerak bersama.

- Saling bebas: kovariansnya nol, dan ragam boleh dijumlahkan.
- Y = 7 − X: bergerak berlawanan penuh. Kovariansnya −35/12, dan menghapus kedua ragam: 35/12 + 35/12 − 2 · 35/12 = 0.
- Y = X: bergerak searah penuh. Kovariansnya +35/12: 35/12 + 35/12 + 2 · 35/12 = 4 · 35/12.

Kovarians itu yang akan muncul lagi, dinormalkan menjadi koefisien korelasi, di topik korelasi dan regresi.`
    },
    {
      bahasa: 'python',
      kode: "import math\n\n# k kunci, m ember, hash acak merata\n# I_ij = 1 kalau kunci i dan j satu ember\n# E[I_ij] = P(I_ij = 1) = 1/m\n# E[tabrakan] = jumlah E[I_ij] = C(k, 2) / m\n\nmath.comb(23, 2) / 365               # 0.693  (soal ulang tahun)\nmath.comb(10_000, 2) / 1_000_000     # 49.995\n\n# titik tetap permutasi acak n elemen:\n# n indikator, masing-masing 1/n  ->  E = 1",
      penjelasan: `Dua soal yang kelihatannya butuh kombinatorika berat, diselesaikan dengan satu gagasan: **pecah yang dihitung menjadi jumlah indikator.**

**Apa itu peubah indikator.**

Peubah yang bernilai 1 kalau suatu kejadian terjadi, dan 0 kalau tidak. Nilai harapannya: 1 · P(terjadi) + 0 · P(tidak) = P(terjadi). Nilai harapan indikator adalah peluang kejadiannya — tidak ada yang lebih sederhana dari itu.

**Menghitung = menjumlahkan indikator.**

"Banyaknya pasangan yang bertabrakan" sama dengan jumlah indikator I_ij atas semua pasangan. "Banyaknya titik tetap" sama dengan jumlah indikator I_i atas semua posisi.

Dan karena nilai harapan linear, E[jumlah] = jumlah E[indikator] = jumlah peluang. Soalnya berubah dari "cari sebaran lengkap sesuatu yang rumit" menjadi "cari peluang satu kejadian kecil, lalu kalikan dengan banyaknya".

**Kenapa langkah ini tidak bisa dilakukan tanpa kelinearan tanpa syarat.**

Indikator-indikator di kedua soal jelas saling bergantung. Pada tabel hash, kalau kunci 1 dan 2 satu ember, dan kunci 2 dan 3 satu ember, maka kunci 1 dan 3 pasti satu ember. Pada permutasi, kalau n − 1 elemen sudah di tempatnya, elemen terakhir pasti juga.

Kalau kelinearan butuh saling bebas, cara ini tidak bisa dipakai sama sekali. Karena tidak butuh, cara ini bekerja — dan simulasi membenarkannya: 0,695 lawan 0,693, dan 0,997 lawan 1.

**Apa yang tidak diberikan cara ini.**

Nilai harapan saja. Ia tidak memberi tahu peluang **setidaknya satu** tabrakan, atau seberapa sering tabrakannya jauh di atas rata-rata. Untuk 23 orang, rata-rata 0,69 pasangan; peluang setidaknya satu pasangan adalah sekitar 50,7 persen — angka yang berbeda, dan butuh perhitungan yang berbeda.

Untuk merancang tabel hash, nilai harapan sudah cukup memberi gambaran: sejuta ember untuk sepuluh ribu kunci tetap memberi puluhan tabrakan, jadi kode penanganan tabrakan tidak boleh dianggap jalur yang jarang terpakai.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Peubah acak, nilai harapan, dan ragam
# ============================================
import math
import random
from fractions import Fraction as F

random.seed(2024)
N = 200_000

# --------------------------------------------
# 1. Nilai harapan dan ragam satu dadu
# --------------------------------------------
print("--- satu dadu: X = angka yang muncul ---")
nilai = range(1, 7)
EX = sum(F(x, 6) for x in nilai)
EX2 = sum(F(x * x, 6) for x in nilai)
VarX = EX2 - EX ** 2
print("  E[X]   = jumlah x . P(x)      = " + str(EX) + " = " + format(float(EX), "g"))
print("  Var(X) = E[X^2] - (E[X])^2    = " + str(VarX) + " = " + format(float(VarX), ".4f"))
lemparan = [random.randint(1, 6) for _ in range(N)]
rata = sum(lemparan) / N
ragam = sum((x - rata) ** 2 for x in lemparan) / (N - 1)
print("  simulasi " + format(N, ",").replace(",", ".") + " lemparan: rata-rata "
      + format(rata, ".4f") + ", ragam " + format(ragam, ".4f"))
print("  Nilai harapan 3,5 tidak pernah muncul di satu lemparan pun.")
print("  Ia rata-rata jangka panjang, bukan hasil yang 'paling mungkin'.")

# --------------------------------------------
# 2. Kelinearan nilai harapan -- tanpa syarat saling bebas
# --------------------------------------------
print("\n--- E[X + Y] dan Var(X + Y) ---")
print("  pasangan                         E[X+Y]   Var(X+Y)")

def ringkas(data):
    m = sum(data) / len(data)
    v = sum((d - m) ** 2 for d in data) / (len(data) - 1)
    return m, v

a = [random.randint(1, 6) for _ in range(N)]
b = [random.randint(1, 6) for _ in range(N)]
bebas = [x + y for x, y in zip(a, b)]
lawan = [x + (7 - x) for x in a]                 # Y = 7 - X, bergantung penuh
sama = [x + x for x in a]                        # Y = X
for nama, data in [("Y dadu lain (saling bebas)", bebas),
                   ("Y = 7 - X  (bergantung)", lawan),
                   ("Y = X      (bergantung)", sama)]:
    m, v = ringkas(data)
    print("  " + format(nama, "<31") + format(m, "7.3f") + format(v, "11.3f"))
print()
print("  E[X+Y] selalu 7 = E[X] + E[Y], saling bebas atau tidak.")
print("  Var(X+Y) cuma 35/12 + 35/12 = " + format(float(2 * VarX), ".3f")
      + " kalau saling bebas.")
print("  Bergantung bisa menghapus ragam (7 - X) atau melipatkannya (X).")

# --------------------------------------------
# 3. Nilai harapan di analisis algoritme
# --------------------------------------------
print("\n--- pencarian linear: berapa perbandingan rata-rata? ---")
n = 1000
teoretis = (n + 1) / 2
simulasi = sum(random.randint(1, n) for _ in range(N)) / N
print("  target tersebar merata di larik " + str(n) + " elemen")
print("  E[perbandingan] = (1 + 2 + ... + n) / n = (n + 1)/2 = " + format(teoretis, "g"))
print("  simulasi                                       = " + format(simulasi, ".1f"))

print("\n--- coba lagi sampai berhasil: E = 1/p ---")
print("  peluang berhasil   teoretis   simulasi")
for p in [0.8, 0.5, 0.1]:
    total = 0
    for _ in range(50_000):
        k = 1
        while random.random() >= p:
            k += 1
        total += k
    print("  " + format(p, "<16g") + "  " + format(1 / p, "8.2f") + "   " + format(total / 50_000, "8.2f"))
print("  Permintaan yang gagal 90% butuh rata-rata 10 kali coba --")
print("  dan batas percobaan ulang harus jauh di atas 10, karena")
print("  itu cuma RATA-RATA.")

# --------------------------------------------
# 4. Trik peubah indikator: pasangan yang bertabrakan
# --------------------------------------------
print("\n--- berapa pasangan kunci yang jatuh di ember hash sama? ---")
print("  k kunci, m ember, fungsi hash acak merata")
print("  I_ij = 1 kalau kunci i dan j bertabrakan, P(I_ij = 1) = 1/m")
print("  E[tabrakan] = jumlah E[I_ij] = C(k, 2) / m")
print()
print("  k       m            rumus    simulasi")
for k, m, ulang in [(23, 365, 20_000), (1000, 1_000_000, 2_000), (10_000, 1_000_000, 200)]:
    rumus = math.comb(k, 2) / m
    total = 0
    for _ in range(ulang):
        hitung = {}
        for _ in range(k):
            e = random.randrange(m)
            hitung[e] = hitung.get(e, 0) + 1
        total += sum(c * (c - 1) // 2 for c in hitung.values())
    print("  " + format(k, "<7,").replace(",", ".") + " " + format(m, "<11,").replace(",", ".")
          + format(rumus, "9.3f") + format(total / ulang, "12.3f"))
print()
print("  Baris pertama adalah soal ulang tahun: 23 orang, 365 hari.")
print("  Baris ketiga: 10.000 kunci di SEJUTA ember sudah memberi")
print("  sekitar 50 tabrakan -- ember yang jauh lebih banyak dari")
print("  kuncinya tetap tidak menjamin bebas tabrakan.")

print("\n--- permutasi acak: berapa elemen yang tetap di tempatnya? ---")
for n in [5, 50, 500]:
    total = 0
    ulang = 20_000 if n < 500 else 4_000
    for _ in range(ulang):
        p = list(range(n))
        random.shuffle(p)
        total += sum(1 for i, v in enumerate(p) if i == v)
    print("  n = " + format(n, "<4") + " rata-rata titik tetap = " + format(total / ulang, ".3f"))
print("  Selalu sekitar 1, berapa pun n: ada n indikator, masing-masing")
print("  berpeluang 1/n. Indikatornya TIDAK saling bebas -- dan untuk")
print("  nilai harapan, itu memang tidak perlu.")` },
  output: `--- satu dadu: X = angka yang muncul ---
  E[X]   = jumlah x . P(x)      = 7/2 = 3.5
  Var(X) = E[X^2] - (E[X])^2    = 35/12 = 2.9167
  simulasi 200.000 lemparan: rata-rata 3.4967, ragam 2.9185
  Nilai harapan 3,5 tidak pernah muncul di satu lemparan pun.
  Ia rata-rata jangka panjang, bukan hasil yang 'paling mungkin'.

--- E[X + Y] dan Var(X + Y) ---
  pasangan                         E[X+Y]   Var(X+Y)
  Y dadu lain (saling bebas)       7.002      5.826
  Y = 7 - X  (bergantung)          7.000      0.000
  Y = X      (bergantung)          7.000     11.663

  E[X+Y] selalu 7 = E[X] + E[Y], saling bebas atau tidak.
  Var(X+Y) cuma 35/12 + 35/12 = 5.833 kalau saling bebas.
  Bergantung bisa menghapus ragam (7 - X) atau melipatkannya (X).

--- pencarian linear: berapa perbandingan rata-rata? ---
  target tersebar merata di larik 1000 elemen
  E[perbandingan] = (1 + 2 + ... + n) / n = (n + 1)/2 = 500.5
  simulasi                                       = 500.1

--- coba lagi sampai berhasil: E = 1/p ---
  peluang berhasil   teoretis   simulasi
  0.8                   1.25       1.25
  0.5                   2.00       1.99
  0.1                  10.00       9.95
  Permintaan yang gagal 90% butuh rata-rata 10 kali coba --
  dan batas percobaan ulang harus jauh di atas 10, karena
  itu cuma RATA-RATA.

--- berapa pasangan kunci yang jatuh di ember hash sama? ---
  k kunci, m ember, fungsi hash acak merata
  I_ij = 1 kalau kunci i dan j bertabrakan, P(I_ij = 1) = 1/m
  E[tabrakan] = jumlah E[I_ij] = C(k, 2) / m

  k       m            rumus    simulasi
  23      365            0.693       0.695
  1.000   1.000.000      0.499       0.508
  10.000  1.000.000     49.995      49.395

  Baris pertama adalah soal ulang tahun: 23 orang, 365 hari.
  Baris ketiga: 10.000 kunci di SEJUTA ember sudah memberi
  sekitar 50 tabrakan -- ember yang jauh lebih banyak dari
  kuncinya tetap tidak menjamin bebas tabrakan.

--- permutasi acak: berapa elemen yang tetap di tempatnya? ---
  n = 5    rata-rata titik tetap = 0.998
  n = 50   rata-rata titik tetap = 0.997
  n = 500  rata-rata titik tetap = 0.996
  Selalu sekitar 1, berapa pun n: ada n indikator, masing-masing
  berpeluang 1/n. Indikatornya TIDAK saling bebas -- dan untuk
  nilai harapan, itu memang tidak perlu.`,

  kompleksitas: {
    tabel: [
      { operasi: 'E[X] dan Var(X) dari sebaran dengan v nilai', waktu: 'O(v)', memori: 'O(1)' },
      { operasi: 'Memperkirakan E[X] dengan simulasi N kali', waktu: 'O(N)', memori: 'galat sebanding simpangan baku / √N' },
      { operasi: 'E[tabrakan] dengan indikator', waktu: 'O(1)', memori: 'rumus C(k, 2)/m' },
      { operasi: 'Mensimulasikan tabrakan k kunci', waktu: 'O(k) per ulangan', memori: 'O(k) untuk kamus ember' }
    ],
    intuisi: `Rumus nilai harapan dan ragam cuma perlu menjumlahkan sekali atas semua nilai yang mungkin. Simulasi perlu jauh lebih banyak kerja, dan ketelitiannya tumbuh lambat — mengikuti √N, persis seperti galat baku di topik distribusi. 200.000 lemparan dadu memberi rata-rata yang meleset sekitar 0,003 dari 3,5.

Karena itu simulasi dipakai untuk **memeriksa** rumus, bukan menggantikannya. Kalau keduanya cocok sampai dua atau tiga digit, rumusnya kemungkinan besar benar; kalau meleset jauh di atas galat bakunya, ada yang salah.

Peubah indikator adalah contoh terbaik kenapa rumus layak dicari: simulasi tabrakan 10.000 kunci butuh 200 ulangan × 10.000 kunci, sedangkan rumusnya satu pembagian — dan lebih tepat.`
  },

  proyek: [
    {
      nama: 'Rata-rata, sandi ketemu di tengah jalan (Projek Matematika Diskrit)',
      isi: `Laporan kelompokku menghitung waktu untuk mencoba **semua** sandi. Itu waktu terburuk. Kalau sandinya acak, posisinya sama mungkin di mana saja dalam daftar, sehingga nilai harapannya **separuh**: dari 8,4 hari menjadi 4,2 hari untuk 8 karakter campuran pada 1 miliar tebakan per detik.

Tetapi separuh bukan jaminan. Satu dari seratus sandi sudah ketemu di 1% pertama, yaitu dalam **2 jam**. Untuk keamanan, yang penting bukan rata-ratanya, melainkan seberapa cepat penyerang yang beruntung.`
    },
    {
      nama: 'Menunggu apel nakal (game ular, PBO)',
      isi: `Kalau setiap apel punya peluang 1,5% muncul di badan ular, rata-rata bug itu terlihat setelah 1/0,01527, yaitu sekitar **65 apel**. Tetapi "rata-rata 65" tidak berarti "aman sebelum 65". Peluang ia muncul dalam 65 apel pertama adalah 63%, jadi lebih dari separuh pemain melihatnya **sebelum** rata-ratanya.

Inilah jebakan umum: menjadwalkan sesuatu tepat di nilai harapannya. Kebanyakan kasus sudah terjadi lebih dulu.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap nilai harapan adalah hasil yang paling mungkin terjadi.',
      kenapa: 'Nilai harapan adalah rata-rata jangka panjang, dan bisa berupa nilai yang tidak pernah muncul sama sekali. Nilai harapan satu dadu 3,5, padahal tidak ada sisi 3,5.',
      benar: 'Baca nilai harapan sebagai rata-rata dari banyak ulangan, dan pakai modus kalau yang dicari hasil yang paling sering.'
    },
    {
      salah: 'Menjumlahkan ragam dua peubah tanpa memeriksa apakah keduanya saling bebas.',
      kenapa: 'Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y). Kalau X dan Y bergerak searah, ragam jumlahnya lebih besar; kalau berlawanan, lebih kecil, bahkan bisa nol.',
      benar: 'Jumlahkan ragam hanya untuk peubah yang saling bebas, dan sertakan kovariansnya kalau tidak.'
    },
    {
      salah: 'Mengira kelinearan nilai harapan butuh peubah yang saling bebas.',
      kenapa: 'E[X + Y] = E[X] + E[Y] berlaku untuk peubah apa pun. Menganggapnya butuh saling bebas membuat orang menghindari cara indikator yang justru paling ampuh.',
      benar: 'Pakai kelinearan dengan bebas untuk nilai harapan, dan simpan kewaspadaan soal saling bebas untuk ragam dan peluang gabungan.'
    },
    {
      salah: 'Menetapkan batas percobaan ulang sama dengan rata-rata percobaan yang dibutuhkan.',
      kenapa: 'Rata-rata 1/p tidak menjamin apa pun untuk satu kejadian. Dengan p = 0,1, sekitar 35 persen kejadian masih gagal setelah 10 percobaan.',
      benar: 'Pilih batas k dari peluang gagal semua, (1 − p)^k, sampai peluang itu cukup kecil untuk kebutuhanmu.'
    },
    {
      salah: 'Menganggap tabel hash yang jauh lebih besar dari jumlah kuncinya bebas tabrakan.',
      kenapa: 'Rata-rata tabrakan C(k, 2)/m tumbuh mengikuti kuadrat banyaknya kunci. 10.000 kunci di sejuta ember masih memberi sekitar 50 tabrakan.',
      benar: 'Selalu tangani tabrakan dengan benar, dan hitung perkiraan tabrakan dari rumus sebelum memilih ukuran tabel.'
    },
    {
      salah: 'Mempercayai simulasi yang hasilnya tidak bisa diulang.',
      kenapa: 'Tanpa benih acak yang tetap, setiap jalannya program memberi angka berbeda, sehingga selisih kecil dengan rumus tidak bisa dibedakan antara kebetulan dan kesalahan.',
      benar: 'Pasang random.seed di awal program simulasi, dan bandingkan selisihnya dengan galat baku yang diharapkan.'
    }
  ],

  analogi: `Bayangkan kamu mengelola **kantin kampus** dan mencatat berapa porsi nasi goreng terjual setiap hari.

**Nilai harapan.** Setelah setahun, rata-ratanya 47,3 porsi sehari. Tidak ada satu hari pun kamu menjual 47,3 porsi — setengah porsi tidak bisa dijual. Tetapi angka itu yang kamu pakai untuk memesan beras sebulan: 30 hari × 47,3 porsi. Itulah nilai harapan: tidak berguna untuk meramal satu hari, sangat berguna untuk meramal jumlah banyak hari.

**Ragam.** Kantin sebelah juga rata-rata 47 porsi — tetapi mereka kadang 10, kadang 90. Kamu selalu antara 40 dan 55. Rata-ratanya sama, tetapi pemilik kantin sebelah jauh lebih sering kehabisan atau membuang nasi. Ragam yang membedakan kalian.

**Kelinearan.** Kamu juga menjual es teh, rata-rata 60 gelas sehari. Rata-rata jumlah transaksi nasi goreng ditambah es teh adalah 47,3 + 60 — **selalu**, meskipun orang yang membeli nasi goreng cenderung membeli es teh juga. Rata-rata tidak peduli hubungan itu.

Tetapi kalau kamu ingin tahu seberapa **berubah-ubah** jumlah transaksi harianmu, hubungan itu penting. Karena pembeli nasi goreng juga membeli es teh, hari ramai untuk satu adalah hari ramai untuk yang lain — keduanya naik bersama, dan jumlahnya berubah-ubah jauh lebih liar daripada kalau keduanya tidak berhubungan.

**Peubah indikator.** Pemilik kampus bertanya: rata-rata berapa mahasiswa yang makan di kantinmu **dan** di kantin sebelah pada hari yang sama?

Menghitungnya dengan mengikuti setiap mahasiswa itu rumit. Cara yang lebih mudah: untuk setiap mahasiswa, tanyakan satu hal — berapa peluang ia makan di kedua kantin pada satu hari? Kalau untuk seorang mahasiswa peluangnya 2 persen, ia menyumbang 0,02 ke rata-ratanya. Jumlahkan sumbangan semua mahasiswa, dan itulah jawabannya — tanpa perlu tahu siapa berteman dengan siapa, atau siapa selalu makan bersama.`,

  latihan: [
    'Hitung E[X] dan Var(X) untuk peubah acak yang bernilai 0, 1, 2 dengan peluang 1/4, 1/2, 1/4 memakai Fraction, lalu periksa dengan simulasi.',
    'Sebuah dadu curang memunculkan 6 dengan peluang 1/2 dan sisi lain masing-masing 1/10. Hitung nilai harapan dan ragamnya.',
    'Tunjukkan dengan simulasi bahwa E[X · Y] = E[X] · E[Y] untuk dua dadu yang saling bebas, tetapi tidak untuk Y = X.',
    'Hitung Var(X + Y) untuk Y = 7 − X dengan rumus kovarians, lalu jelaskan hasilnya tanpa rumus.',
    'Hitung nilai harapan banyaknya perbandingan pencarian linear kalau targetnya berada di paruh pertama larik dengan peluang 3/4.',
    'Sebuah permintaan jaringan berhasil dengan peluang 0,7. Hitung rata-rata banyaknya percobaan, lalu tentukan batas percobaan ulang supaya peluang gagal semua di bawah 0,1 persen.',
    'Hitung rata-rata banyaknya tabrakan untuk 50.000 kunci di tabel dengan 2²⁰ ember, lalu periksa dengan simulasi kecil.',
    'Berapa orang yang dibutuhkan supaya rata-rata banyaknya pasangan yang berulang tahun sama mencapai 1?',
    'Pakai peubah indikator untuk menghitung rata-rata banyaknya sisi 6 dalam 60 lemparan dadu.',
    'Jelaskan kenapa rata-rata 0,69 pasangan berulang tahun sama di antara 23 orang tidak sama dengan peluang 50,7 persen setidaknya satu pasangan.'
  ],
  kunci: [
    {
      petunjuk: 'Var(X) = E[X²] − (E[X])². Hitung E[X²] dengan cara yang sama seperti E[X].',
      bahasa: 'python',
      kode: `import random, statistics as st
from fractions import Fraction as F

X = {0: F(1, 4), 1: F(1, 2), 2: F(1, 4)}
harapan = sum(x * p for x, p in X.items())
ragam = sum(x * x * p for x, p in X.items()) - harapan ** 2
print("tepat    : E[X] =", harapan, " Var(X) =", ragam)

random.seed(1)
contoh = random.choices(list(X), weights=list(X.values()), k=100_000)
print(f"simulasi : E[X] = {st.fmean(contoh):.4f}  Var(X) = {st.pvariance(contoh):.4f}")`,
      keluaran: `tepat    : E[X] = 1  Var(X) = 1/2
simulasi : E[X] = 0.9994  Var(X) = 0.5016`,
      catatan: `Peubah acak ini sama dengan banyaknya gambar pada dua lemparan koin. Rumus binomial memberi jawaban yang sama: np = 2 × 1/2 = 1 dan np(1 − p) = 1/2.

\`Fraction\` dipakai supaya hasilnya tepat 1/2, bukan 0,49999.`
    },
    {
      petunjuk: 'Kalikan setiap sisi dengan peluangnya. Periksa dulu jumlah peluangnya 1.',
      jawab: `Periksa: 1/2 + 5 × 1/10 = 1. Benar.

- E[X] = 6 × 1/2 + (1 + 2 + 3 + 4 + 5) × 1/10 = 3 + 1,5 = **4,5**
- E[X²] = 36 × 1/2 + (1 + 4 + 9 + 16 + 25) × 1/10 = 18 + 5,5 = 23,5
- Var(X) = 23,5 − 4,5² = 23,5 − 20,25 = **3,25**

Dadu adil punya nilai harapan 3,5 dan ragam 2,92. Dadu curang ini lebih tinggi rata-ratanya dan juga sedikit lebih tersebar, karena separuh hasilnya menumpuk di ujung.`
    },
    {
      petunjuk: 'Bandingkan rata-rata dari hasil kali dengan hasil kali dari rata-rata.',
      bahasa: 'python',
      kode: `import random

random.seed(2)
N = 200_000
rata = lambda d: sum(d) / len(d)
X = [random.randint(1, 6) for _ in range(N)]
Z = [random.randint(1, 6) for _ in range(N)]          # dadu lain, saling bebas

for nama, Y in (("Y dadu lain", Z), ("Y = X", X)):
    print(f"{nama:<12} E[XY] = {rata([a * b for a, b in zip(X, Y)]):.3f}   E[X]E[Y] = {rata(X) * rata(Y):.3f}")
print(f"nilai tepat  3,5 x 3,5 = {3.5 * 3.5}   E[X^2] = 91/6 = {91 / 6:.3f}")`,
      keluaran: `Y dadu lain  E[XY] = 12.297   E[X]E[Y] = 12.289
Y = X        E[XY] = 15.188   E[X]E[Y] = 12.277
nilai tepat  3,5 x 3,5 = 12.25   E[X^2] = 91/6 = 15.167`,
      catatan: `Untuk Y = X, yang dihitung adalah E[X²]. Angka besar selalu berpasangan dengan angka besar, sehingga hasil kalinya lebih tinggi. Selisihnya, 15,17 − 12,25 = 2,92, tidak lain adalah **ragam X**.

Hati-hati ke arah sebaliknya: E[XY] = E[X]E[Y] **tidak** membuktikan keduanya saling bebas.`
    },
    {
      petunjuk: 'Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y). Hitung dulu kovariansnya.',
      jawab: `Untuk dadu, Var(X) = 35/12.

- Var(Y) = Var(7 − X) = 35/12. Menggeser dan membalik tidak mengubah sebaran.
- Cov(X, 7 − X) = −Var(X) = −35/12.
- Var(X + Y) = 35/12 + 35/12 + 2 × (−35/12) = **0**

**Tanpa rumus:** X + Y = X + (7 − X) = 7, selalu. Sesuatu yang nilainya selalu 7 tidak punya sebaran sama sekali.

Contohnya sisi atas dan sisi bawah dadu. Masing-masing acak, tetapi jumlahnya selalu 7.`
    },
    {
      petunjuk: 'Hitung rata-rata untuk setiap paruh, lalu gabungkan dengan bobot 3/4 dan 1/4.',
      jawab: `Misalkan panjang lariknya n dan n genap.

- Target di paruh pertama: rata-rata (1 + n/2) / 2
- Target di paruh kedua: n/2 ditambah rata-rata tadi

E = (n/2 + 1)/2 + 1/4 × n/2 = **3n/8 + 1/2**`,
      bahasa: 'python',
      kode: `from fractions import Fraction as F

for n in (10, 1000):
    p = [F(3, 4) / (n // 2) if i <= n // 2 else F(1, 4) / (n // 2) for i in range(1, n + 1)]
    harapan = sum(i * q for i, q in enumerate(p, 1))
    print(f"n = {n:>4}: dihitung {float(harapan)}, rumus {3 * n / 8 + 0.5}, kalau merata {(n + 1) / 2}")`,
      keluaran: `n =   10: dihitung 4.25, rumus 4.25, kalau merata 5.5
n = 1000: dihitung 375.5, rumus 375.5, kalau merata 500.5`,
      catatan: `Turun dari 500,5 menjadi 375,5, atau sekitar 25 persen lebih sedikit, tanpa mengubah algoritmanya.

Karena itu data yang paling sering dicari sebaiknya ditaruh di depan. Ide yang sama dipakai oleh cache.`
    },
    {
      petunjuk: 'Rata-ratanya 1/p. Untuk batasnya, cari k supaya 0,3 pangkat k di bawah 0,001.',
      jawab: 'Rata-rata percobaan: 1 / 0,7 ≈ **1,43**.',
      bahasa: 'python',
      kode: `k = 1
while 0.3 ** k >= 0.001:
    print(f"{k} percobaan: semuanya gagal {0.3 ** k:.4%}")
    k += 1
print(f"{k} percobaan: semuanya gagal {0.3 ** k:.4%}  cukup")`,
      keluaran: `1 percobaan: semuanya gagal 30.0000%
2 percobaan: semuanya gagal 9.0000%
3 percobaan: semuanya gagal 2.7000%
4 percobaan: semuanya gagal 0.8100%
5 percobaan: semuanya gagal 0.2430%
6 percobaan: semuanya gagal 0.0729%  cukup`,
      catatan: `Batasnya **6 percobaan**, yaitu 1 percobaan awal ditambah 5 kali mengulang.

Rata-ratanya cuma 1,43, tetapi batasnya harus 6. Rata-rata menggambarkan yang biasa terjadi, sedangkan batas dibuat untuk yang jarang terjadi.

Beri jeda yang makin panjang di antara percobaan. Kalau server sedang penuh, mengulang tanpa jeda hanya menambah bebannya.`
    },
    {
      petunjuk: 'Banyaknya pasangan kunci dibagi banyaknya ember.',
      jawab: 'Setiap pasangan bertabrakan dengan peluang 1/m. Banyaknya pasangan C(50.000, 2). Nilai harapan boleh dijumlahkan walaupun tabrakannya tidak saling bebas.',
      bahasa: 'python',
      kode: `import math, random
from collections import Counter

K, M = 50_000, 2 ** 20
print(f"rumus   : {math.comb(K, 2):,} / {M:,} = {math.comb(K, 2) / M:.1f}")

random.seed(3)
hasil = []
for _ in range(20):
    isi = Counter(random.randrange(M) for _ in range(K))
    hasil.append(sum(math.comb(c, 2) for c in isi.values()))
print(f"simulasi: rata-rata {sum(hasil) / len(hasil):.1f} dari 20 kali, antara {min(hasil)} dan {max(hasil)}")`,
      keluaran: `rumus   : 1,249,975,000 / 1,048,576 = 1192.1
simulasi: rata-rata 1181.6 dari 20 kali, antara 1094 dan 1228`,
      catatan: `Tabelnya baru terisi kurang dari **5 persen**, tetapi sudah ada sekitar 1.192 tabrakan.

Banyaknya pasangan tumbuh seperti k², bukan k. Karena itu tabel hash selalu harus punya cara menangani tabrakan, sebesar apa pun ukurannya.`
    },
    {
      petunjuk: 'Rata-ratanya C(k, 2) / 365. Cari k terkecil yang membuatnya paling sedikit 1.',
      jawab: `Syaratnya k(k − 1)/2 ≥ 365, atau k(k − 1) ≥ 730.

- k = 27: 27 × 26 = 702, belum cukup. Rata-ratanya 351/365 = 0,96.
- k = 28: 28 × 27 = 756, cukup. Rata-ratanya 378/365 = **1,04**.

Jawabannya **28 orang**.

Bandingkan dengan 23 orang, yang dibutuhkan supaya **peluang** ada pasangan melewati 50 persen. Keduanya pertanyaan yang berbeda, seperti dibahas di soal nomor 10.`
    },
    {
      petunjuk: 'Buat 60 peubah yang bernilai 1 kalau lemparan itu menghasilkan 6, dan 0 kalau tidak.',
      jawab: `Misalkan Iₖ = 1 kalau lemparan ke-k menghasilkan 6, dan 0 kalau tidak.

1. E[Iₖ] = 1 × 1/6 + 0 × 5/6 = 1/6.
2. Banyaknya sisi 6 adalah I₁ + I₂ + … + I₆₀.
3. Nilai harapan jumlah sama dengan jumlah nilai harapan: 60 × 1/6 = **10**.

Tanpa cara ini, kamu harus menjumlahkan 61 suku k × C(60, k) × (1/6)^k × (5/6)^(60−k). Hasilnya sama.

Langkah 3 tidak menuntut lemparannya saling bebas. Kalau setiap lemparan selalu menyalin hasil lemparan pertama pun, rata-ratanya tetap 10. Yang berubah hanya ragamnya.`
    },
    {
      petunjuk: 'Satu kelompok bisa punya dua atau tiga pasangan sekaligus. Bagaimana pengaruhnya pada rata-rata?',
      jawab: '**Rata-rata** menghitung banyaknya pasangan. **Peluang** hanya bertanya ada atau tidak.',
      bahasa: 'python',
      kode: `import random
from collections import Counter
from math import comb

random.seed(6)
N = 40_000
hitung = Counter()
for _ in range(N):
    hari = Counter(random.randrange(365) for _ in range(23))
    hitung[sum(comb(c, 2) for c in hari.values())] += 1

print("pasangan   bagian")
for k in range(4):
    print(f"{k:>5} {hitung[k] / N:>12.1%}")
print(f"4 atau lebih {sum(v for k, v in hitung.items() if k > 3) / N:>4.1%}")
print(f"rata-rata pasangan   : {sum(k * v for k, v in hitung.items()) / N:.3f}")
print(f"peluang ada pasangan : {1 - hitung[0] / N:.3f}")`,
      keluaran: `pasangan   bagian
    0        49.4%
    1        36.2%
    2        11.2%
    3         2.5%
4 atau lebih 0.7%
rata-rata pasangan   : 0.692
peluang ada pasangan : 0.506`,
      catatan: `Kelompok dengan dua pasangan menyumbang 2 ke rata-rata, tetapi hanya dihitung sekali untuk peluang. Karena itu rata-ratanya **lebih besar**: 0,69 dibanding 0,507.

Keduanya hanya sama kalau tidak mungkin ada lebih dari satu pasangan. Selalu berlaku: peluang paling sedikit satu ≤ rata-ratanya.`
    }
  ]
});


TOPICS.push({
  id: 'probstat-uji-hipotesis',
  judul: 'Uji Hipotesis & Uji A/B',
  kategori: 'probstat',
  tag: ['uji hipotesis', 'nilai p', 'uji A/B', 'kesalahan jenis I', 'kesalahan jenis II', 'daya uji', 'mengintip', 'Bonferroni'],
  ringkas: 'Memutuskan apakah sebuah perbedaan nyata atau cuma kebetulan — dan tiga cara paling umum untuk tertipu oleh kebetulan.',

  fungsi: `**Memutuskan, dari data yang terbatas, apakah sebuah perbedaan cukup besar untuk tidak dianggap kebetulan.**

Terpakai di:

- **Uji A/B** — apakah desain, tombol, atau algoritme rekomendasi baru benar-benar lebih baik
- **Mengukur kinerja** — apakah versi baru benar-benar lebih cepat, atau cuma kebetulan diukur saat peladen sepi
- **Evaluasi model pembelajaran mesin** — apakah akurasi yang naik 1 poin berarti, atau masih di dalam derau
- **Bab hasil tugas akhir** — hampir setiap penelitian kuantitatif diakhiri dengan uji hipotesis

Yang paling sering disalahpahami: **nilai p.** Nilai p 0,04 **bukan** berarti "peluang 4 persen tidak ada beda". Artinya: *kalau* memang tidak ada beda, kebetulan akan memberi hasil sejauh ini atau lebih sekitar 4 persen dari waktu.

Dan kesalahan yang paling sering dilakukan di industri: **mengintip.** Memeriksa hasil uji A/B setiap hari dan berhenti begitu terlihat signifikan menaikkan peluang "menemukan" beda palsu dari 5 persen menjadi sekitar 25 persen.`,

  feynman: {
    inti: `Temanmu bilang bisa membedakan kopi sachet dan kopi giling. Kamu menyuruhnya menebak 10 gelas, dan ia benar 6. Hebat, atau kebetulan? Uji hipotesis dimulai dengan sikap **curiga**: "anggap saja ia menebak asal". Lalu tanyakan, seberapa mungkin orang yang menebak asal mendapat hasil sebagus ini?

Kalau sangat tidak mungkin, barulah kecurigaannya dilepas. Tetapi kalau kamu mengulang permainan ini dengan dua puluh teman, satu di antaranya hampir pasti terlihat hebat **karena kebetulan**.`,
    istilah: [
      { awam: '"anggap saja kebetulan"', teknis: 'hipotesis nol (H0)' },
      { awam: 'seberapa mungkin kebetulan sebagus ini', teknis: 'nilai p' },
      { awam: 'mengira ada, padahal tidak', teknis: 'galat tipe I' },
      { awam: 'mengira tidak ada, padahal ada', teknis: 'galat tipe II' },
      { awam: 'kemampuan menangkap perbedaan yang nyata', teknis: 'kuasa uji (power)' }
    ],
    uji: [
      'Apa arti nilai p dalam bahasa sehari-hari?',
      'Kenapa "tidak signifikan" bukan bukti bahwa tidak ada bedanya?',
      'Berapa kali sebuah perbaikan harus diuji kalau bug-nya muncul 39% dari waktu?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merumuskan H0 dan H1, menghitung nilai p uji dua proporsi, menentukan ukuran sampel sebelum uji dimulai, dan menghindari mengintip serta banyak perbandingan.',
    alat: ['Python 3 dengan modul math dan random', 'Data konversi dari dua versi halaman, atau data tiruan'],
    langkah: [
      { judul: 'Tulis H0 dan H1 sebelum melihat data',
        isi: `H0 (hipotesis nol) selalu "tidak ada beda" — kedua versi sama baiknya. H1 adalah yang ingin kamu tunjukkan.

Tulis juga ukuran yang akan dipakai (misalnya persentase pengunjung yang membeli) dan taraf nyata (biasanya 0,05) — sebelum data dikumpulkan.` },
      { judul: 'Tentukan ukuran sampel dari daya uji',
        isi: `Putuskan beda terkecil yang layak dideteksi — misalnya naik dari 10 ke 12 persen — lalu hitung berapa pengunjung per kelompok yang dibutuhkan supaya beda itu terdeteksi dengan peluang 80 persen.

Untuk 10 lawan 12 persen, program topik ini menunjukkan sekitar 4.000 per kelompok.` },
      { judul: 'Bagi pengunjung secara acak',
        isi: `Setiap pengunjung masuk ke kelompok A atau B secara acak — bukan berdasarkan hari, jam, atau jenis perangkat.

Tanpa pengacakan, perbedaan hasil bisa disebabkan perbedaan kelompok, bukan perbedaan versi.` },
      { judul: 'Kumpulkan sampai ukuran yang direncanakan',
        isi: `Jangan menghitung nilai p setiap hari lalu berhenti begitu di bawah 0,05. Tunggu sampai ukuran sampel tercapai, lalu uji **sekali**.

Kalau memang harus memantau di tengah jalan, pakai metode uji berurutan yang dirancang untuk itu, dengan batas yang lebih ketat untuk setiap intipan.` },
      { judul: 'Hitung nilai p',
        isi: `Untuk dua proporsi: gabungkan kedua kelompok untuk memperkirakan proporsi bersama, hitung galat baku selisihnya, lalu z = selisih / galat baku. Nilai p dua arah = 2 × (1 − Φ(|z|)), dengan Φ dari \`math.erf\`.

Periksa juga dengan uji eksak atau permutasi kalau sampelnya kecil.` },
      { judul: 'Laporkan besar efeknya, bukan cuma nilai p',
        isi: `Tulis selisihnya (misalnya +2 poin, dari 10 ke 12 persen) beserta selang keyakinannya, di samping nilai p.

Nilai p kecil dengan efek sangat kecil — misalnya 0,1 poin pada sejuta pengunjung — bisa signifikan secara statistik tetapi tidak berarti apa-apa bagi bisnis.` },
      { judul: 'Koreksi untuk banyak perbandingan',
        isi: `Kalau kamu menguji k ukuran sekaligus — konversi, waktu di halaman, klik, dan seterusnya — pakai batas 0,05/k untuk masing-masing (koreksi Bonferroni), atau tentukan satu ukuran utama sejak awal.` }
    ],
    cek: [
      'H0, H1, ukuran utama, taraf nyata, dan ukuran sampel tertulis sebelum data dikumpulkan',
      'Kamu menguji sekali di akhir, bukan berulang kali di tengah jalan',
      'Kamu bisa menjelaskan nilai p tanpa menyebutnya peluang H0 benar',
      'Laporanmu memuat besar efek, bukan hanya signifikan atau tidak'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa mengintip hasil membuat kebetulan terlihat nyata',

  konsep: `Topik distribusi menunjukkan bahwa rata-rata sampel berfluktuasi di sekitar nilai sejatinya, dengan galat baku yang menyusut mengikuti √n. Uji hipotesis memakai fakta itu untuk menjawab satu pertanyaan: **apakah perbedaan yang terlihat lebih besar dari yang bisa dihasilkan fluktuasi itu sendiri?**

**Uji A/B**

Toko daring mencoba tombol "Beli" yang baru. Pengunjung dibagi acak:

| Versi | Pengunjung | Membeli | Konversi |
|---|---|---|---|
| A (lama) | 2000 | 200 | 10,0% |
| B (baru) | 2000 | 240 | 12,0% |

B lebih tinggi 2 poin. Tetapi dua kelompok acak **tidak pernah** memberi angka persis sama, bahkan untuk tombol yang identik. Apakah 2 poin cukup besar?

**Hipotesis nol**

Uji hipotesis bekerja dengan cara yang terbalik dari intuisi. Ia tidak mencoba membuktikan bahwa B lebih baik. Ia **menganggap** tidak ada beda — itulah **H0** — lalu bertanya: kalau H0 benar, seberapa mengejutkan data ini?

**Nilai p**

| Cara | Nilai p |
|---|---|
| uji z dua proporsi (z = 2,021) | 0,0432 |
| uji eksak, menghitung semua pembagian acak | 0,0486 |

Uji eksak menjawab pertanyaannya secara harfiah: kalau 440 pembeli itu memang tersebar acak ke 4000 pengunjung tanpa peduli tombolnya, dalam berapa persen pembagian selisihnya 40 pembeli atau lebih? Uji z memberi jawaban yang mendekati lewat sebaran normal — dan keduanya sepakat: di bawah 5 persen. Di taraf nyata 5 persen, H0 ditolak.

Tiga hal yang **bukan** arti nilai p 0,043:

- bukan peluang 4,3 persen bahwa H0 benar
- bukan peluang 95,7 persen bahwa B lebih baik
- bukan ukuran seberapa **besar** perbedaannya

Artinya cuma satu: *kalau* kedua tombol sama saja, hasil sejauh ini atau lebih akan muncul sekitar 4,3 persen dari waktu.

**Dua jenis kesalahan**

| | H0 benar (tidak ada beda) | H0 salah (ada beda) |
|---|---|---|
| H0 ditolak | **jenis I** — beda palsu | benar |
| H0 tidak ditolak | benar | **jenis II** — beda terlewat |

Taraf nyata 5 persen adalah batas kesalahan jenis I yang kita terima. Kesalahan jenis II diatur oleh ukuran sampel.

**Mengintip: kesalahan jenis I yang membengkak**

Program menjalankan 2000 uji A/A — kedua tombol **sama persis**, sama-sama 10 persen:

| Cara menguji | Percobaan yang "menemukan" beda |
|---|---|
| sekali di akhir, 2000 per kelompok | 5,0% |
| intip setiap 100 pengunjung, berhenti begitu p < 0,05 | **24,8%** |

Uji sekali salah persis 5 persen — itulah arti taraf 5 persen. Mengintip 20 kali memberi 20 kesempatan kepada kebetulan untuk sempat melewati batas, dan cukup **satu** kali lewat untuk menghentikan uji dengan kesimpulan yang salah. Hampir seperempat uji A/A — yang dijamin tidak punya beda — berakhir dengan "B lebih baik" atau "A lebih baik".

**Banyak ukuran sekaligus**

Masalah yang sama muncul kalau banyak ukuran diuji bersamaan, walaupun masing-masing diuji sekali:

| Ukuran diuji | Peluang minimal satu "signifikan" palsu |
|---|---|
| 1 | 5,0% |
| 5 | 22,6% |
| 20 | 64,2% |
| 100 | 99,4% |

Dengan 20 ukuran dan tidak ada beda sama sekali, peluangnya hampir dua pertiga bahwa setidaknya satu terlihat signifikan. Koreksi Bonferroni memakai batas 0,05/k untuk setiap ukuran, sehingga peluang minimal satu palsu kembali ke sekitar 5 persen.

**Daya uji: kesalahan jenis II**

Sekarang B **sungguh** lebih baik: 12 lawan 10 persen. Seberapa sering uji menemukannya?

| Pengunjung per kelompok | Terdeteksi (simulasi) | Perkiraan rumus |
|---|---|---|
| 500 | 18,1% | 17,1% |
| 1.000 | 32,6% | 29,8% |
| 2.000 | 54,0% | 52,5% |
| 4.000 | 81,6% | 81,6% |

Dengan 500 pengunjung per kelompok, perbaikan yang nyata cuma terdeteksi kira-kira sekali dari lima. Empat dari lima uji menyimpulkan "tidak signifikan" — dan tim bisa membuang tombol yang sebenarnya lebih baik.

Karena itu **"tidak signifikan" tidak sama dengan "tidak ada beda"**. Bisa jadi sampelnya terlalu kecil untuk melihat bedanya. Ukuran sampel harus ditentukan **sebelum** uji dimulai, dari beda terkecil yang ingin dideteksi dan daya uji yang diinginkan — lazimnya 80 persen, yang di sini berarti sekitar 4000 per kelompok.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "import math\n\ndef phi(z):                          # sebaran kumulatif normal baku\n    return 0.5 * (1 + math.erf(z / math.sqrt(2)))\n\ndef uji_z_proporsi(x1, n1, x2, n2):\n    p1, p2 = x1 / n1, x2 / n2\n    gabung = (x1 + x2) / (n1 + n2)                 # anggapan H0\n    se = math.sqrt(gabung * (1 - gabung) * (1 / n1 + 1 / n2))\n    z = (p2 - p1) / se\n    return z, 2 * (1 - phi(abs(z)))                # dua arah\n\nuji_z_proporsi(200, 2000, 240, 2000)   # z = 2.021, p = 0.0432",
      penjelasan: `Delapan baris yang mengubah "10 lawan 12 persen" menjadi satu angka yang bisa dibandingkan dengan 0,05.

**Kenapa proporsinya digabung.**

Uji ini menghitung seberapa mengejutkan data **kalau H0 benar**. Kalau H0 benar, kedua tombol punya satu laju konversi yang sama, dan perkiraan terbaik untuk laju itu adalah menggabungkan semua data: 440 pembeli dari 4000 pengunjung, 11 persen.

Galat baku dihitung dari laju gabungan itu — bukan dari 10 dan 12 persen masing-masing — karena seluruh perhitungannya berlangsung di dunia yang dibayangkan H0.

**Dari mana rumus galat bakunya.**

Satu proporsi dari n pengunjung punya ragam p(1 − p)/n — ragam peubah Bernoulli dibagi n, seperti di topik distribusi. Dua kelompok yang saling bebas: ragam selisihnya adalah **jumlah** ragam keduanya. Itu sebabnya ada \`1/n1 + 1/n2\`.

Perhatikan kata "saling bebas" di situ. Penjumlahan ragam hanya sah untuk peubah yang saling bebas — dan pengacakan pengunjung yang membuatnya saling bebas.

**z: berapa galat baku jauhnya.**

z = 0,02 / 0,009894 = 2,021. Selisih yang teramati sekitar dua galat baku dari nol. Menurut teorema limit pusat, selisih proporsi yang dibayangkan H0 bersebaran hampir normal, dan hasil sejauh dua galat baku atau lebih — ke arah mana pun — muncul sekitar 4 persen dari waktu.

**Φ dari \`math.erf\`.**

Python tidak menyediakan fungsi sebaran normal di modul math, tetapi menyediakan \`erf\`, fungsi galat. Hubungannya Φ(z) = (1 + erf(z/√2))/2. Dengan satu baris itu, tidak perlu pustaka statistik apa pun. (Modul \`statistics\` juga menyediakan \`NormalDist().cdf\` yang memberi hasil sama.)

**Dua arah: kenapa dikali 2.**

H1 berbunyi "kedua tombol berbeda", bukan "B lebih baik". Hasil yang sama mengejutkannya ke arah sebaliknya — A lebih tinggi 2 poin — juga dihitung. Karena sebaran normal simetris, cukup hitung satu ekor lalu kalikan dua.

Memilih uji satu arah setelah melihat data — karena ternyata B yang lebih tinggi — adalah cara halus untuk memotong nilai p menjadi separuh. Arahnya harus diputuskan sebelum data dilihat.

**Kapan rumus ini tidak cukup.**

Uji z bersandar pada pendekatan normal, yang baik kalau banyaknya pembeli dan bukan pembeli di setiap kelompok cukup besar — aturan praktis yang umum, minimal sekitar 10. Untuk sampel kecil atau kejadian yang sangat jarang, pakai uji eksak seperti yang juga dihitung program ini. Di sini keduanya sepakat: 0,0432 dan 0,0486.`
    },
    {
      bahasa: 'python',
      kode: "# uji A/A: kedua kelompok SAMA PERSIS, laju 10%\nfor _ in range(2000):\n    a = [random.random() < 0.10 for _ in range(2000)]\n    b = [random.random() < 0.10 for _ in range(2000)]\n    # cara salah: intip setiap 100 pengunjung\n    for n in range(100, 2001, 100):\n        _, p = uji_z_proporsi(sum(a[:n]), n, sum(b[:n]), n)\n        if p < 0.05:\n            salah_intip += 1       # berhenti: 'menemukan' beda\n            break\n\n# uji sekali di akhir : 5.0%\n# intip 20 kali      : 24.8%",
      penjelasan: `Simulasi yang menunjukkan kesalahan paling umum di uji A/B — dan kenapa aturan "tunggu sampai selesai" bukan sekadar formalitas.

**Uji A/A: memeriksa ujinya sendiri.**

Kedua kelompok dibangkitkan dengan laju yang sama persis, 10 persen. Tidak ada beda. Setiap kali uji menyatakan "signifikan", itu kesalahan jenis I.

Uji A/A dipakai sungguhan di industri untuk memeriksa sistem uji A/B-nya: kalau lebih dari sekitar 5 persen uji A/A signifikan, ada yang salah di pengacakan, pencatatan, atau cara mengujinya.

**Kenapa sekali di akhir memberi 5 persen.**

Taraf nyata 5 persen **didefinisikan** sebagai peluang kesalahan jenis I untuk **satu** uji. Simulasi mengonfirmasinya: tepat 5,0 persen.

**Kenapa mengintip memberi hampir 25 persen.**

Nilai p tidak diam di satu tempat saat data bertambah. Ia berjalan naik-turun secara acak, dan di awal — dengan sedikit pengunjung — ia berayun lebar.

Setiap intipan adalah satu kesempatan bagi ayunan itu untuk kebetulan turun di bawah 0,05. Dengan 20 intipan, ada 20 kesempatan. Dan aturan "berhenti begitu signifikan" berarti satu kesempatan yang berhasil sudah cukup — ayunan-ayunan sesudahnya, yang mungkin membawanya kembali ke atas, tidak pernah dilihat.

Kesempatan-kesempatan itu tidak saling bebas — data di intipan ke-10 memuat data di intipan ke-9 — jadi hasilnya tidak sebesar 1 − 0,95²⁰ = 64 persen. Tetapi tetap hampir lima kali lipat dari yang dijanjikan.

**Kenapa ini terjadi di dunia nyata.**

Dasbor uji A/B menampilkan nilai p secara langsung, diperbarui setiap jam. Tim yang bersemangat melihat "signifikan!" di hari ketiga, menghentikan uji, dan meluncurkan versi baru. Tidak ada yang curang — setiap orang cuma melihat angka yang disajikan. Tetapi hasil akhirnya: hampir seperempat "kemenangan" yang diumumkan adalah kebetulan.

**Jalan keluarnya.**

Yang paling sederhana: tentukan ukuran sampel di awal, dan jangan menghitung nilai p sebelum ukuran itu tercapai. Pemantauan di tengah jalan boleh untuk mencari galat teknis — halaman rusak, pencatatan mati — tetapi bukan untuk memutuskan.

Kalau memang perlu bisa berhenti lebih awal, ada metode uji berurutan yang dirancang untuk itu: setiap intipan memakai batas yang lebih ketat dari 0,05, dipilih sehingga peluang kesalahan jenis I **total** tetap 5 persen. Harganya: butuh sampel sedikit lebih besar kalau ternyata harus berjalan sampai akhir.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Uji hipotesis: uji A/B, nilai p, dan dua jenis kesalahan
# ============================================
import math
import random

random.seed(7)

def phi(z):
    """Fungsi sebaran kumulatif normal baku."""
    return 0.5 * (1 + math.erf(z / math.sqrt(2)))

def uji_z_proporsi(x1, n1, x2, n2):
    """Uji z dua proporsi, dua arah. Mengembalikan (z, p)."""
    p1, p2 = x1 / n1, x2 / n2
    gabung = (x1 + x2) / (n1 + n2)
    se = math.sqrt(gabung * (1 - gabung) * (1 / n1 + 1 / n2))
    z = (p2 - p1) / se
    return z, 2 * (1 - phi(abs(z)))

# --------------------------------------------
# 1. Uji A/B: apakah tombol baru menaikkan konversi?
# --------------------------------------------
print("--- uji A/B tombol 'Beli' ---")
nA, xA = 2000, 200
nB, xB = 2000, 240
print("  A (lama): " + str(xA) + " dari " + str(nA) + " membeli = " + format(xA / nA, ".1%"))
print("  B (baru): " + str(xB) + " dari " + str(nB) + " membeli = " + format(xB / nB, ".1%"))
print()
print("  H0: kedua tombol sama saja; selisih 2 poin itu kebetulan")
print("  H1: kedua tombol berbeda")
z, p = uji_z_proporsi(xA, nA, xB, nB)
print()
print("  uji z dua proporsi : z = " + format(z, ".3f") + ", p = " + format(p, ".4f"))

# uji eksak: kalau H0 benar, 440 pembeli tersebar acak ke 4000
# pengunjung; berapa peluang selisihnya sejauh ini atau lebih?
total_beli, total = xA + xB, nA + nB
def pmf(k):                         # k pembeli jatuh di kelompok A
    return (math.comb(total_beli, k) * math.comb(total - total_beli, nA - k)
            / math.comb(total, nA))
selisih = abs(xB - xA)
p_eksak = sum(pmf(k) for k in range(0, total_beli + 1)
              if abs((total_beli - k) - k) >= selisih)
print("  uji eksak (hitung semua pembagian acak) : p = " + format(p_eksak, ".4f"))
print()
print("  Nilai p: KALAU kedua tombol sama saja, seberapa sering")
print("  kebetulan memberi selisih sebesar ini atau lebih? Sekitar")
print("  " + format(p, ".1%") + " -- jarang, jadi di taraf 5% H0 ditolak.")
print("  Nilai p BUKAN peluang H0 benar.")

# --------------------------------------------
# 2. Kesalahan jenis I: menolak H0 padahal benar
# --------------------------------------------
def konversi(n, laju):
    return sum(1 for _ in range(n) if random.random() < laju)

print("\n--- uji A/A: kedua tombol SAMA PERSIS (10%), 2.000 percobaan ---")
PERCOBAAN, N_AKHIR, LANGKAH = 2000, 2000, 100
salah_sekali = salah_intip = 0
for _ in range(PERCOBAAN):
    a = [random.random() < 0.10 for _ in range(N_AKHIR)]
    b = [random.random() < 0.10 for _ in range(N_AKHIR)]
    # cara benar: uji sekali di akhir
    _, p = uji_z_proporsi(sum(a), N_AKHIR, sum(b), N_AKHIR)
    if p < 0.05:
        salah_sekali += 1
    # cara salah: intip setiap 100 pengunjung, berhenti begitu p < 0.05
    for n in range(LANGKAH, N_AKHIR + 1, LANGKAH):
        _, p = uji_z_proporsi(sum(a[:n]), n, sum(b[:n]), n)
        if p < 0.05:
            salah_intip += 1
            break
print("  uji sekali di akhir         : " + format(salah_sekali / PERCOBAAN, "6.1%")
      + " percobaan 'menemukan' beda")
print("  intip 20 kali, berhenti dini: " + format(salah_intip / PERCOBAAN, "6.1%")
      + " percobaan 'menemukan' beda")
print()
print("  Tidak ada beda sungguhan. Uji sekali salah sekitar 5% -- itu")
print("  arti taraf 5%. Mengintip 20 kali memberi 20 kesempatan bagi")
print("  kebetulan untuk melewati batas, dan cukup SATU yang lewat.")

print("\n--- banyak ukuran sekaligus ---")
print("  ukuran diuji   P(minimal satu p < 0,05 padahal tak ada beda)")
for k in [1, 5, 20, 100]:
    print("  " + format(k, "<14") + " " + format(1 - 0.95 ** k, ".1%"))
print("  Koreksi Bonferroni: pakai batas 0,05/k untuk setiap ukuran.")

# --------------------------------------------
# 3. Kesalahan jenis II: beda sungguhan tidak terdeteksi
# --------------------------------------------
print("\n--- daya uji: B SUNGGUH lebih baik (12% vs 10%) ---")
print("  pengunjung/kelompok   terdeteksi (simulasi)   perkiraan rumus")
for n in [500, 1000, 2000, 4000]:
    ulang = 1000
    kena = 0
    for _ in range(ulang):
        _, p = uji_z_proporsi(konversi(n, 0.10), n, konversi(n, 0.12), n)
        if p < 0.05:
            kena += 1
    se = math.sqrt(0.10 * 0.90 / n + 0.12 * 0.88 / n)
    rumus = 1 - phi(1.96 - 0.02 / se)
    print("  " + format(n, "<20,").replace(",", ".") + "  " + format(kena / ulang, "<22.1%")
          + "  " + format(rumus, ".1%"))
print()
print("  Dengan 500 pengunjung per kelompok, perbaikan 2 poin yang")
print("  NYATA cuma terdeteksi sekitar sekali dari lima. 'Tidak")
print("  signifikan' tidak sama dengan 'tidak ada beda' -- bisa jadi")
print("  sampelnya terlalu kecil untuk melihatnya.")` },
  output: `--- uji A/B tombol 'Beli' ---
  A (lama): 200 dari 2000 membeli = 10.0%
  B (baru): 240 dari 2000 membeli = 12.0%

  H0: kedua tombol sama saja; selisih 2 poin itu kebetulan
  H1: kedua tombol berbeda

  uji z dua proporsi : z = 2.021, p = 0.0432
  uji eksak (hitung semua pembagian acak) : p = 0.0486

  Nilai p: KALAU kedua tombol sama saja, seberapa sering
  kebetulan memberi selisih sebesar ini atau lebih? Sekitar
  4.3% -- jarang, jadi di taraf 5% H0 ditolak.
  Nilai p BUKAN peluang H0 benar.

--- uji A/A: kedua tombol SAMA PERSIS (10%), 2.000 percobaan ---
  uji sekali di akhir         :   5.0% percobaan 'menemukan' beda
  intip 20 kali, berhenti dini:  24.8% percobaan 'menemukan' beda

  Tidak ada beda sungguhan. Uji sekali salah sekitar 5% -- itu
  arti taraf 5%. Mengintip 20 kali memberi 20 kesempatan bagi
  kebetulan untuk melewati batas, dan cukup SATU yang lewat.

--- banyak ukuran sekaligus ---
  ukuran diuji   P(minimal satu p < 0,05 padahal tak ada beda)
  1              5.0%
  5              22.6%
  20             64.2%
  100            99.4%
  Koreksi Bonferroni: pakai batas 0,05/k untuk setiap ukuran.

--- daya uji: B SUNGGUH lebih baik (12% vs 10%) ---
  pengunjung/kelompok   terdeteksi (simulasi)   perkiraan rumus
  500                   18.1%                   17.1%
  1.000                 32.6%                   29.8%
  2.000                 54.0%                   52.5%
  4.000                 81.6%                   81.6%

  Dengan 500 pengunjung per kelompok, perbaikan 2 poin yang
  NYATA cuma terdeteksi sekitar sekali dari lima. 'Tidak
  signifikan' tidak sama dengan 'tidak ada beda' -- bisa jadi
  sampelnya terlalu kecil untuk melihatnya.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Uji z dua proporsi', waktu: 'O(1)', memori: 'cukup empat bilangan: x1, n1, x2, n2' },
      { operasi: 'Uji eksak dengan semua pembagian', waktu: 'O(x1 + x2) suku', memori: 'bilangan bulat besar dari math.comb' },
      { operasi: 'Simulasi S uji A/A dengan n per kelompok', waktu: 'O(S · n)', memori: 'O(n) per uji' },
      { operasi: 'Ukuran sampel untuk beda d', waktu: 'n sebanding 1/d²', memori: 'separuh beda butuh empat kali sampel' }
    ],
    intuisi: `Uji z sendiri murah — cukup empat angka ringkasan, berapa pun banyaknya pengunjung. Uji eksak butuh menjumlahkan satu suku untuk setiap kemungkinan banyaknya pembeli di kelompok A, tetap ringan untuk ratusan pembeli.

Yang benar-benar mahal adalah **datanya**, dan baris terakhir yang menentukan biayanya. Galat baku selisih menyusut mengikuti 1/√n, jadi beda yang dua kali lebih kecil butuh sampel **empat kali** lebih besar untuk dideteksi dengan daya yang sama — hukum akar yang sama dengan di topik distribusi.

Itu yang membuat uji A/B untuk perbaikan kecil begitu mahal: mendeteksi kenaikan dari 10 ke 10,5 persen butuh sekitar enam belas kali sampel yang dibutuhkan untuk 10 ke 12 persen. Toko kecil dengan beberapa ratus pengunjung sehari sering tidak punya cukup lalu lintas untuk menguji perubahan kecil sama sekali.`
  },

  proyek: [
    {
      nama: 'Berapa kali program harus dijalankan? (tugas Sistem Operasi)',
      isi: `Aku memperbaiki program deadlock, menjalankannya lima kali, dan tidak macet. Sudah beres? Ajukan hipotesis nol: "**perbaikannya tidak berpengaruh**, peluang macetnya masih 39%". Seberapa mungkin tetap melihat nol kemacetan?

| Dijalankan | Peluang nol macet kalau tidak ada perbaikan |
|---|---|
| 5 kali | 8,4% |
| 10 kali | 0,7% |
| 300 kali | praktis nol |

Dengan lima kali, kebetulan masih mungkin: 8,4% di atas ambang 5% yang lazim. Dengan 10 kali, hipotesis nol sudah layak ditolak. Hasil 0 dari 300 tidak menyisakan keraguan bahwa perbaikannya **berpengaruh**.

Kalau bug-nya jarang, ceritanya berubah. Untuk bug berpeluang 1%, butuh **299** kali tanpa gagal supaya tingkat keyakinannya 95%. Itu sebabnya "di laptopku jalan" adalah bukti yang lemah, dan sebabnya uji otomatis diulang ratusan kali.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menafsirkan nilai p sebagai peluang bahwa H0 benar.',
      kenapa: 'Nilai p dihitung dengan menganggap H0 benar, jadi ia tidak bisa sekaligus menjadi peluang H0 benar. Ia adalah peluang hasil sejauh ini atau lebih, kalau H0 benar.',
      benar: 'Baca nilai p sebagai: kalau tidak ada beda, seberapa sering kebetulan memberi hasil seperti ini.'
    },
    {
      salah: 'Memeriksa nilai p berulang kali selama uji berjalan dan berhenti begitu di bawah 0,05.',
      kenapa: 'Setiap intipan memberi kesempatan tambahan bagi kebetulan untuk melewati batas. Dengan 20 intipan, hampir 25 persen uji tanpa beda sungguhan berakhir signifikan.',
      benar: 'Tentukan ukuran sampel di awal dan uji sekali, atau pakai metode uji berurutan dengan batas yang disesuaikan.'
    },
    {
      salah: 'Menguji banyak ukuran sekaligus dan melaporkan yang signifikan saja.',
      kenapa: 'Dengan 20 ukuran tanpa beda sungguhan, peluang setidaknya satu terlihat signifikan sekitar 64 persen. Yang dilaporkan hampir pasti kebetulan.',
      benar: 'Tentukan satu ukuran utama sebelum uji, atau pakai batas 0,05/k untuk k ukuran.'
    },
    {
      salah: 'Menyimpulkan tidak ada beda karena hasilnya tidak signifikan.',
      kenapa: 'Dengan sampel kecil, beda yang nyata sering tidak terdeteksi. Pada 500 pengunjung per kelompok, kenaikan nyata dari 10 ke 12 persen cuma terdeteksi sekitar 18 persen dari waktu.',
      benar: 'Hitung daya uji sebelum mulai, dan laporkan hasil tidak signifikan sebagai tidak cukup bukti, bukan bukti tidak ada beda.'
    },
    {
      salah: 'Memilih uji satu arah setelah melihat arah hasilnya.',
      kenapa: 'Uji satu arah memotong nilai p menjadi separuh. Memilihnya setelah tahu arah hasil berarti memakai data dua kali, dan kesalahan jenis I sebenarnya menjadi dua kali taraf yang dinyatakan.',
      benar: 'Putuskan satu arah atau dua arah sebelum data dikumpulkan, dan pakai dua arah kalau ragu.'
    },
    {
      salah: 'Melaporkan hanya signifikan atau tidak, tanpa besar efeknya.',
      kenapa: 'Dengan sampel sangat besar, beda yang tidak berarti secara praktis pun bisa signifikan. Tanpa besar efek, pembaca tidak bisa menilai apakah temuannya penting.',
      benar: 'Laporkan selisihnya beserta selang keyakinannya, di samping nilai p.'
    },
    {
      salah: 'Membagi kelompok berdasarkan hari atau perangkat, bukan secara acak.',
      kenapa: 'Kalau versi A tampil hari Senin dan B hari Sabtu, perbedaan hasil bisa disebabkan perbedaan pengunjung di kedua hari, bukan perbedaan versi.',
      benar: 'Tentukan kelompok setiap pengunjung secara acak, dan pastikan pengunjung yang sama selalu melihat versi yang sama.'
    }
  ],

  analogi: `Bayangkan temanmu mengaku punya **koin keberuntungan** yang lebih sering jatuh angka.

**Hipotesis nol.** Kamu tidak mencoba membuktikan koinnya istimewa. Kamu mulai dengan menganggap koinnya biasa saja — H0 — lalu melihat apakah hasilnya terlalu aneh untuk koin biasa.

Ia melempar 100 kali dan dapat 60 angka. Koin biasa rata-rata 50. Apakah 60 cukup aneh?

**Nilai p.** Kamu melempar koin yang kamu tahu biasa, 100 kali, lalu mengulanginya ribuan kali. Sekitar 5,7 persen dari ulangan itu memberi hasil sejauh 10 atau lebih dari 50 — 60 ke atas atau 40 ke bawah. Itulah nilai p: bukan peluang koin temanmu biasa, melainkan seberapa sering koin biasa memberi hasil seaneh itu.

**Mengintip.** Sekarang bayangkan temanmu tidak menentukan 100 lemparan di awal. Ia melempar, dan setiap 10 lemparan ia melihat hasilnya. Begitu kebetulan terlihat "cukup aneh", ia berhenti dan berseru, "Lihat, koin keberuntungan!"

Dengan cara itu, **koin paling biasa pun** akan sering terlihat istimewa — karena di suatu titik di tengah jalan, deretan kebetulan hampir selalu sempat membuatnya terlihat aneh sebentar. Dan temanmu berhenti tepat di titik itu.

**Banyak ukuran.** Temanmu punya dua puluh koin, dan melempar masing-masing 100 kali. Satu di antaranya memberi 60 angka. "Ini koin keberuntunganku!" Tetapi dengan dua puluh koin biasa, peluangnya sekitar 69 persen bahwa setidaknya satu memberi hasil seaneh itu. Koin yang ia pilih istimewa cuma karena ia memilihnya **setelah** melihat hasilnya.

**Daya uji.** Terakhir, koin temanmu ternyata **sungguh** sedikit berat sebelah — 55 persen angka. Dengan cuma 20 lemparan, hampir mustahil membedakannya dari koin biasa. "Tidak terbukti" bukan berarti "koinnya biasa" — cuma berarti 20 lemparan terlalu sedikit untuk melihat bedanya.`,

  latihan: [
    'Tulis H0 dan H1 untuk uji yang membandingkan waktu muat halaman sebelum dan sesudah pemampatan gambar.',
    'Hitung nilai p uji z dua proporsi untuk A: 150 dari 1500 dan B: 180 dari 1500, lalu putuskan di taraf 5 persen.',
    'Hitung nilai p yang sama dengan uji eksak memakai math.comb, lalu bandingkan dengan uji z.',
    'Ulangi simulasi uji A/A dengan mengintip setiap 50 pengunjung, lalu bandingkan persentase kesalahan jenis I-nya dengan intipan setiap 100.',
    'Hitung peluang setidaknya satu hasil signifikan palsu kalau 10 ukuran diuji tanpa koreksi, lalu dengan koreksi Bonferroni.',
    'Pakai rumus daya uji dari program untuk menentukan berapa pengunjung per kelompok yang dibutuhkan supaya kenaikan dari 10 ke 11 persen terdeteksi dengan peluang 80 persen.',
    'Jelaskan kenapa galat baku dihitung dari proporsi gabungan, bukan dari proporsi masing-masing kelompok.',
    'Beri contoh hasil yang signifikan secara statistik tetapi tidak berarti secara praktis, lengkap dengan angkanya.',
    'Sebuah uji dengan 300 pengunjung per kelompok tidak signifikan. Tulis kesimpulan yang benar, dan jelaskan apa yang harus dilakukan berikutnya.',
    'Jelaskan kenapa uji A/A berguna untuk memeriksa sistem uji A/B, dan apa yang kamu curigai kalau 15 persen uji A/A-mu signifikan.'
  ],
  kunci: [
    {
      petunjuk: 'H0 selalu berisi "tidak ada beda". Tentukan juga ukuran apa yang dibandingkan.',
      jawab: `Misalkan μ₁ adalah rata-rata waktu muat sebelum pemampatan, dan μ₂ sesudahnya.

- **H0**: μ₁ = μ₂. Pemampatan tidak mengubah waktu muat.
- **H1**: μ₁ ≠ μ₂. Pemampatan mengubah waktu muat.

Pakai dua arah, karena pemampatan bisa saja memperlambat: peramban harus membongkar gambarnya. Kalau kamu memakai satu arah (μ₂ < μ₁), putuskan itu **sebelum** melihat datanya.

H0 tidak pernah "dibuktikan". Pilihannya hanya menolak H0, atau belum punya cukup bukti untuk menolaknya.

Waktu muat biasanya punya ekor panjang. Membandingkan median atau persentil ke-95 sering lebih berguna daripada rata-rata.`
    },
    {
      petunjuk: 'Hitung dulu proporsi gabungannya: 330 dari 3000.',
      bahasa: 'python',
      kode: `import math

def uji_z(x1, n1, x2, n2):
    p1, p2, g = x1 / n1, x2 / n2, (x1 + x2) / (n1 + n2)
    se = math.sqrt(g * (1 - g) * (1 / n1 + 1 / n2))
    z = (p2 - p1) / se
    return z, math.erfc(abs(z) / math.sqrt(2)), se

z, p, se = uji_z(150, 1500, 180, 1500)
print(f"A = {150 / 1500:.1%}, B = {180 / 1500:.1%}, galat baku = {se:.5f}")
print(f"z = {z:.3f}, p = {p:.4f}")
print("keputusan di taraf 5%:", "tolak H0" if p < 0.05 else "H0 belum bisa ditolak")`,
      keluaran: `A = 10.0%, B = 12.0%, galat baku = 0.01143
z = 1.751, p = 0.0800
keputusan di taraf 5%: H0 belum bisa ditolak`,
      catatan: `Perbedaannya 2 poin, **sama** dengan contoh di halaman ini (200 dan 240 dari 2.000). Di sana hasilnya signifikan, di sini tidak.

Yang berbeda hanya banyaknya pengunjung. Nilai p menggabungkan besar beda **dan** banyaknya data, jadi tidak bisa dibaca sebagai ukuran besarnya beda.`
    },
    {
      petunjuk: 'Kalau H0 benar, 330 pembeli itu tersebar acak ke 3000 pengunjung. Hitung peluang selisihnya 30 atau lebih.',
      bahasa: 'python',
      kode: `import math

n, total_beli, total = 1500, 330, 3000
semua = math.comb(total, n)
cara = lambda k: math.comb(total_beli, k) * math.comb(total - total_beli, n - k)
p = sum(cara(k) for k in range(total_beli + 1) if abs((total_beli - k) - k) >= 30) / semua
z = (180 - 150) / n / math.sqrt(0.11 * 0.89 * 2 / n)
print(f"uji eksak : p = {p:.4f}")
print(f"uji z     : p = {math.erfc(z / math.sqrt(2)):.4f}")`,
      keluaran: `uji eksak : p = 0.0905
uji z     : p = 0.0800`,
      catatan: `Keputusannya sama: H0 belum bisa ditolak.

Uji eksak memberi nilai p yang sedikit lebih besar. Banyaknya pembeli hanya bisa bilangan bulat, sedangkan uji z memakai kurva yang mulus. Makin banyak datanya, makin dekat keduanya.

Untuk data kecil, misalnya hanya beberapa pembeli per kelompok, pakai uji eksak.`
    },
    {
      petunjuk: 'Simpan jumlah pembeli berjalan supaya tidak menghitung ulang dari awal di setiap intipan.',
      bahasa: 'python',
      kode: `import math, random

random.seed(7)
ULANG, AKHIR = 1500, 2000

def signifikan(x1, x2, n):
    g = (x1 + x2) / (2 * n)
    if g in (0, 1):
        return False
    return abs(x2 - x1) / n / math.sqrt(g * (1 - g) * 2 / n) > 1.96

salah = {50: 0, 100: 0, AKHIR: 0}
for _ in range(ULANG):
    a = b = 0
    kena = set()
    for n in range(1, AKHIR + 1):
        a += random.random() < 0.10
        b += random.random() < 0.10
        if n % 50 == 0 and signifikan(a, b, n):
            kena |= {j for j in salah if n % j == 0}
    for j in kena:
        salah[j] += 1

for j, k in salah.items():
    print(f"{'uji sekali di akhir' if j == AKHIR else f'mengintip setiap {j}':<22} {AKHIR // j:>2} kali melihat: {k / ULANG:.1%} salah")`,
      keluaran: `mengintip setiap 50    40 kali melihat: 31.7% salah
mengintip setiap 100   20 kali melihat: 25.7% salah
uji sekali di akhir     1 kali melihat: 5.7% salah`,
      catatan: `Kedua tombolnya sama persis, jadi setiap "temuan" di sini palsu.

Mengintip dua kali lebih sering menaikkan kesalahannya lagi, tetapi tidak dua kali lipat. Intipan yang berdekatan melihat data yang hampir sama, sehingga hasilnya juga mirip.

Kalau memang perlu melihat di tengah jalan, pakai uji berurutan (sequential testing), yang batasnya dibuat lebih ketat untuk setiap intipan.`
    },
    {
      petunjuk: 'Hitung peluang tidak ada satu pun yang palsu, lalu kurangkan dari 1.',
      bahasa: 'python',
      kode: `k = 10
print(f"tanpa koreksi, batas 0.05        : {1 - 0.95 ** k:.1%}")
print(f"Bonferroni, batas 0.05/10 = 0.005: {1 - (1 - 0.05 / k) ** k:.1%}")`,
      keluaran: `tanpa koreksi, batas 0.05        : 40.1%
Bonferroni, batas 0.05/10 = 0.005: 4.9%`,
      catatan: `Tanpa koreksi, hampir **40 persen** kemungkinan ada "temuan" padahal tidak ada apa-apa. Dengan Bonferroni kembali ke sekitar 5 persen.

Hitungan ini menganggap ke-10 ukurannya saling bebas. Bonferroni sendiri tetap aman walaupun tidak bebas.

Harganya: batas 0,005 lebih sulit ditembus, sehingga beda yang nyata lebih sering terlewat. Cara yang lebih baik adalah menetapkan **satu** ukuran utama sebelum uji dimulai.`
    },
    {
      petunjuk: 'Naikkan n sampai rumus dayanya mencapai 0,8.',
      bahasa: 'python',
      kode: `import math

phi = lambda z: 0.5 * (1 + math.erf(z / math.sqrt(2)))
def daya(n, p1, p2):
    se = math.sqrt(p1 * (1 - p1) / n + p2 * (1 - p2) / n)
    return 1 - phi(1.96 - abs(p2 - p1) / se)

def butuh(p1, p2):
    n = 10
    while daya(n, p1, p2) < 0.8:
        n += 1
    return n

for p2 in (0.11, 0.12, 0.15):
    n = butuh(0.10, p2)
    print(f"10% ke {p2:.0%}: {n:>6,} per kelompok, {2 * n:>6,} semuanya")`,
      keluaran: `10% ke 11%: 14,749 per kelompok, 29,498 semuanya
10% ke 12%:  3,839 per kelompok,  7,678 semuanya
10% ke 15%:    683 per kelompok,  1,366 semuanya`,
      catatan: `Dibutuhkan hampir **15 ribu pengunjung per kelompok** untuk melihat kenaikan satu poin.

Beda yang dua kali lebih kecil butuh sekitar **empat kali** lebih banyak orang. Kalau situsmu hanya didatangi 500 orang per hari, uji ini butuh hampir dua bulan. Lebih masuk akal menguji perubahan yang lebih besar.

Hitung ini **sebelum** uji dimulai. Kalau pengunjungnya tidak akan cukup, ujinya tidak perlu dijalankan.`
    },
    {
      petunjuk: 'Galat baku untuk nilai p dihitung dengan menganggap H0 benar. Apa isi H0?',
      jawab: `Nilai p menjawab: "**kalau H0 benar**, seberapa sering beda sebesar ini muncul?". Jadi semua hitungannya harus dilakukan di dunia tempat H0 benar.

H0 mengatakan kedua kelompok punya proporsi yang **sama**. Kalau begitu, hanya ada satu proporsi yang perlu ditaksir, dan taksiran terbaiknya memakai semua data: (x₁ + x₂) / (n₁ + n₂).

Memakai dua proporsi terpisah berarti menganggap keduanya boleh berbeda. Itu bertentangan dengan H0 yang sedang diuji.

Proporsi terpisah **dipakai** kalau yang dihitung adalah selang kepercayaan untuk selisihnya, atau daya uji. Di situ kita tidak menganggap H0 benar. Rumus daya di soal nomor 6 memang memakai proporsi terpisah.`
    },
    {
      petunjuk: 'Buat sampelnya sangat besar dan bedanya sangat kecil.',
      bahasa: 'python',
      kode: `import math

n = 5_000_000
a, b = 500_000, 502_500
g = (a + b) / (2 * n)
z = (b - a) / n / math.sqrt(g * (1 - g) * 2 / n)
print(f"A = {a / n:.2%}, B = {b / n:.2%}, z = {z:.2f}, p = {math.erfc(z / math.sqrt(2)):.4f}")
print(f"tambahan pembeli per 10.000 pengunjung: {10_000 * (b - a) / n:.0f}")`,
      keluaran: `A = 10.00%, B = 10.05%, z = 2.63, p = 0.0085
tambahan pembeli per 10.000 pengunjung: 5`,
      catatan: `Secara statistik bedanya meyakinkan: p di bawah 0,01. Secara praktis, versi B hanya menambah **5 pembeli dari setiap 10.000 pengunjung**.

Apakah itu berharga? Tergantung biayanya. Untuk toko besar, mungkin ya. Kalau versi B butuh tiga bulan kerja dan membuat halamannya lebih lambat, jelas tidak.

"Signifikan" hanya berarti bedanya kemungkinan bukan kebetulan. Laporkan selalu **besar bedanya** beserta selangnya, bukan hanya nilai p.`
    },
    {
      petunjuk: 'Jangan menulis "tidak ada beda". Hitung selang untuk selisihnya.',
      bahasa: 'python',
      kode: `import math

n, a, b = 300, 30, 36
p1, p2 = a / n, b / n
g = (p1 + p2) / 2
z = (p2 - p1) / math.sqrt(g * (1 - g) * 2 / n)
se = math.sqrt(p1 * (1 - p1) / n + p2 * (1 - p2) / n)
print(f"A = {p1:.0%}, B = {p2:.0%}, p = {math.erfc(abs(z) / math.sqrt(2)):.2f}")
print(f"selang 95% untuk selisih: {p2 - p1 - 1.96 * se:+.1%} sampai {p2 - p1 + 1.96 * se:+.1%}")`,
      keluaran: `A = 10%, B = 12%, p = 0.43
selang 95% untuk selisih: -3.0% sampai +7.0%`,
      catatan: `**Kesimpulan yang benar:** "Dengan 300 pengunjung per kelompok, kami belum menemukan bukti adanya beda. Data ini masih cocok dengan penurunan 3 poin sampai kenaikan 7 poin."

**Kesimpulan yang salah:** "Kedua versi sama bagusnya."

**Langkah berikutnya:**

1. Tentukan beda terkecil yang berarti bagimu, misalnya 2 poin.
2. Hitung ukuran sampel untuk daya 80 persen, yaitu sekitar 3.800 per kelompok.
3. Jalankan uji **baru** sampai jumlah itu tercapai.

Jangan menambah pengunjung sedikit demi sedikit sampai p-nya turun di bawah 0,05. Itu sama dengan mengintip.`
    },
    {
      petunjuk: 'Di uji A/A kedua kelompok sama persis. Berapa persen yang seharusnya signifikan?',
      jawab: `Uji A/A membandingkan dua kelompok yang mendapat halaman **sama persis**. Jawaban yang benar sudah diketahui: tidak ada beda. Jadi kalau sistemnya melaporkan beda, yang salah adalah sistemnya.

Pada taraf 5 persen, seharusnya sekitar 5 persen uji A/A signifikan.`,
      bahasa: 'python',
      kode: `import math

P = lambda batas, n: sum(math.comb(n, k) * 0.05 ** k * 0.95 ** (n - k) for k in range(batas, n + 1))
print(f"20 uji, 3 atau lebih signifikan  : {P(3, 20):.1%}")
print(f"100 uji, 15 atau lebih signifikan: {P(15, 100):.3%}")`,
      keluaran: `20 uji, 3 atau lebih signifikan  : 7.5%
100 uji, 15 atau lebih signifikan: 0.014%`,
      catatan: `Kalau baru 20 uji, 15 persen berarti 3 uji, dan itu masih wajar karena kebetulan. Kalau sudah 100 uji, hampir pasti ada yang rusak.

Yang dicurigai:

- **Mengintip**: uji dihentikan begitu p-nya kecil.
- **Pembagian tidak acak**: pengguna ponsel lebih banyak masuk ke satu kelompok.
- **Satu orang dihitung berkali-kali**: 10 kunjungan dari satu orang dianggap 10 orang yang berbeda, sehingga galat bakunya terlalu kecil.
- **Banyak ukuran** diuji tanpa koreksi.`
    }
  ]
});


TOPICS.push({
  id: 'probstat-regresi',
  judul: 'Korelasi & Regresi Linear',
  kategori: 'probstat',
  tag: ['korelasi', 'koefisien r', 'regresi linear', 'kuadrat terkecil', 'r kuadrat', 'kuartet Anscombe', 'ekstrapolasi', 'penyebab bersama'],
  ringkas: 'Menarik garis lurus melewati titik-titik data — dan empat cara garis itu bisa berbohong walaupun angkanya tampak meyakinkan.',

  fungsi: `**Mengukur seberapa kuat dua besaran bergerak bersama, dan meringkas hubungannya dengan satu garis lurus yang bisa dipakai untuk meramal.**

Terpakai di:

- **Perencanaan kapasitas** — berapa milidetik waktu respons bertambah untuk setiap pengguna serentak tambahan
- **Pembelajaran mesin** — regresi linear adalah model paling dasar, dan banyak model lain adalah pengembangannya
- **Analisis data dan penelitian** — mengukur hubungan antara jam belajar dan nilai, harga dan penjualan, ukuran berkas dan waktu unggah
- **Estimasi perangkat lunak** — memperkirakan lama pengerjaan dari ukuran fitur berdasarkan data proyek sebelumnya

Yang paling penting dan paling sering dilanggar: **lihat datanya dulu.** Empat kumpulan data bisa punya rata-rata, ragam, korelasi, dan garis regresi yang **identik**, padahal bentuknya sama sekali berbeda.

Dan dua kesalahan tafsir yang paling mahal: **meramal di luar rentang data**, dan **menganggap korelasi sebagai sebab-akibat**.`,

  feynman: {
    inti: `Kamu menebar titik-titik di kertas lalu menarik **benang lurus** yang paling dekat ke semuanya. Itulah regresi. Benang itu meringkas pola: setiap x bertambah satu, y kira-kira bertambah sekian.

Tetapi benang lurus bisa ditarik melewati **apa saja**, termasuk titik yang jelas-jelas melengkung. Angka kecocokannya pun bisa terlihat hebat. Jadi lihat gambarnya dulu, dan jangan memanjangkan benang jauh melewati titik terakhir.`,
    istilah: [
      { awam: 'benang lurus terbaik', teknis: 'garis regresi' },
      { awam: 'tambahan y untuk setiap tambahan x', teknis: 'kemiringan (slope)' },
      { awam: 'seberapa rapat titik ke benang', teknis: 'r dan r²' },
      { awam: 'jarak titik ke benang', teknis: 'residual' },
      { awam: 'memanjangkan benang ke luar data', teknis: 'ekstrapolasi' }
    ],
    uji: [
      'Kenapa r² yang tinggi belum membuktikan hubungannya lurus?',
      'Apa yang harus dilihat pada gambar residual?',
      'Kenapa es krim dan korban tenggelam naik bersamaan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung garis kuadrat terkecil dan koefisien korelasi dengan tangan dan dengan kode, menafsirkan r², mengenali pencilan dan hubungan yang tidak lurus dari grafik, dan menolak ekstrapolasi serta kesimpulan sebab-akibat yang tidak didukung data.',
    alat: ['Python 3 dengan modul statistics (Python 3.10 ke atas)', 'Alat gambar grafik apa pun — lembar kerja, matplotlib, atau kertas berpetak'],
    langkah: [
      { judul: 'Gambar diagram pencarnya lebih dulu',
        isi: `Sebelum menghitung apa pun, gambar setiap pasangan (x, y) sebagai titik.

Perhatikan tiga hal: apakah pola titiknya kira-kira lurus, apakah ada titik yang jauh terpisah dari yang lain, dan apakah ada titik yang sendirian menentukan arah.` },
      { judul: 'Hitung tiga jumlahan',
        isi: `Dengan rata-rata x̄ dan ȳ, hitung:

- Sxy = jumlah (x − x̄)(y − ȳ)
- Sxx = jumlah (x − x̄)²
- Syy = jumlah (y − ȳ)²

Semua rumus berikutnya dibangun dari ketiganya.` },
      { judul: 'Hitung garis dan korelasinya',
        isi: `Kemiringan b = Sxy/Sxx. Titik potong a = ȳ − b·x̄. Korelasi r = Sxy/√(Sxx·Syy).

Periksa hasilmu dengan \`statistics.linear_regression\` dan \`statistics.correlation\` — keduanya tersedia sejak Python 3.10.` },
      { judul: 'Tafsirkan kemiringan dalam satuannya',
        isi: `Kemiringan 1,31 bukan cuma angka: "setiap pengguna serentak tambahan menambah sekitar 1,31 ms waktu respons."

Kalau tafsiran dalam satuan itu terdengar tidak masuk akal, periksa lagi datanya.` },
      { judul: 'Tafsirkan r² dengan batasnya',
        isi: `r² adalah bagian keragaman y yang dijelaskan garis — **di rentang data yang dipakai**. r² = 0,91 berarti garisnya meringkas 91 persen keragaman waktu respons antara 10 dan 80 pengguna.

Ia tidak memberi tahu apa pun tentang 110 pengguna.` },
      { judul: 'Uji pengaruh setiap titik',
        isi: `Hapus satu titik — terutama yang terlihat jauh — lalu hitung ulang garis dan r-nya.

Kalau satu titik mengubah hasilnya jauh, kesimpulanmu bergantung pada satu pengamatan, dan itu harus dilaporkan.` },
      { judul: 'Cari penyebab bersama sebelum menyimpulkan sebab',
        isi: `Kalau x dan y berkorelasi, tanyakan: adakah besaran ketiga yang menggerakkan keduanya?

Kalau ada datanya, buang pengaruh besaran ketiga itu dari x dan dari y — ambil sisa regresinya — lalu korelasikan sisanya. Kalau korelasinya hilang, hubungan x dan y lewat besaran ketiga itu.` }
    ],
    cek: [
      'Setiap analisis regresimu diawali diagram pencar',
      'Garis dan r hitunganmu cocok dengan modul statistics',
      'Kamu tidak memakai garis untuk meramal di luar rentang x datanya',
      'Kamu menguji apakah ada satu titik yang sendirian menentukan hasil'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa angka yang sama bisa berasal dari data yang sama sekali berbeda',

  konsep: `Topik peubah acak menyebut **kovarians** sebagai ukuran seberapa dua besaran bergerak bersama. Topik ini memakai kovarians untuk dua hal: mengukur kekuatan hubungan (**korelasi**), dan menarik garis yang meringkasnya (**regresi**).

**Garis kuadrat terkecil**

Data tiruan: pengguna serentak dan waktu respons sebuah layanan.

| Pengguna | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 |
|---|---|---|---|---|---|---|---|---|
| ms | 54,9 | 65,0 | 62,9 | 79,0 | 84,7 | 99,0 | 127,6 | 150,6 |

Garis yang "paling cocok" dipilih dengan satu aturan: jumlah kuadrat jarak tegak setiap titik ke garis harus sekecil mungkin. Dari aturan itu:

b = Sxy/Sxx, a = ȳ − b·x̄

Hasilnya: **waktu = 31,70 + 1,306 × pengguna**. \`statistics.linear_regression\` memberi angka yang sama.

Tafsirannya: setiap pengguna tambahan menambah sekitar 1,31 ms.

**Korelasi dan r²**

r = Sxy/√(Sxx·Syy), selalu di antara −1 dan 1. Mendekati 1: naik bersama hampir lurus. Mendekati −1: yang satu naik, yang lain turun, hampir lurus. Mendekati 0: tidak ada hubungan **lurus** — yang tidak sama dengan tidak ada hubungan sama sekali.

Di sini r = 0,9518 dan **r² = 0,9059**: garis ini menjelaskan sekitar 91 persen keragaman waktu respons — **di rentang 10 sampai 80 pengguna**.

**Masalah pertama: ekstrapolasi**

Data ini dibangkitkan dari sistem yang waktu responsnya melonjak saat mendekati 120 pengguna — perilaku yang umum di peladen yang mendekati jenuh. Garisnya tidak tahu itu:

| Pengguna | Ramalan garis | Perilaku sebenarnya |
|---|---|---|
| 60 | 110 ms | 100 ms |
| 90 | 149 ms | 200 ms |
| 100 | 162 ms | 300 ms |
| 110 | 175 ms | **600 ms** |

Di dalam rentang data, garisnya meleset sekitar 10 ms. Di 110 pengguna, ia meramal 175 ms — padahal sistemnya sudah 600 ms. Tim yang merencanakan kapasitas dari garis ini akan terkejut tepat saat lalu lintasnya paling tinggi.

r² yang tinggi tidak memberi izin untuk meramal di luar data. Ia cuma mengukur kecocokan **di tempat yang sudah diamati**.

**Masalah kedua: angka ringkasan menyembunyikan bentuk**

Tahun 1973, statistikawan F. J. Anscombe menyusun empat kumpulan data kecil untuk menunjukkan satu hal:

| Set | Rata x | Rata y | Ragam x | Ragam y | r | Garis |
|---|---|---|---|---|---|---|
| I | 9,00 | 7,50 | 11,00 | 4,13 | 0,816 | 3,00 + 0,500x |
| II | 9,00 | 7,50 | 11,00 | 4,13 | 0,816 | 3,00 + 0,500x |
| III | 9,00 | 7,50 | 11,00 | 4,12 | 0,816 | 3,00 + 0,500x |
| IV | 9,00 | 7,50 | 11,00 | 4,12 | 0,817 | 3,00 + 0,500x |

Empat set, angka yang hampir identik sampai dua digit. Tetapi diagram pencarnya — yang digambar program dengan karakter teks — menunjukkan empat cerita berbeda:

- **I**: kira-kira lurus dengan derau. Satu-satunya set yang cocok untuk garis ini.
- **II**: melengkung mulus. Hubungannya kuat, tetapi bukan lurus — garis lurus adalah model yang salah.
- **III**: lurus sempurna, kecuali **satu pencilan** yang menarik garisnya. Tanpa titik itu, r = 1,00000.
- **IV**: sepuluh titik di x yang sama, dan **satu titik** di x = 19. Titik tunggal itu yang seluruhnya menentukan kemiringan. Tanpa dia, x tidak bervariasi sama sekali dan garisnya tidak bisa dihitung.

Pelajarannya sederhana dan terus-menerus dilanggar: **gambar datanya sebelum menghitung.** r = 0,816 tidak memberi tahu set mana yang sedang kamu hadapi.

**Masalah ketiga: korelasi bukan sebab-akibat**

200 hari tiruan: suhu harian menaikkan penjualan es krim, dan suhu harian juga menaikkan pemakaian listrik untuk pendingin ruangan.

| | r |
|---|---|
| es krim dan listrik | 0,904 |
| es krim dan listrik, setelah pengaruh suhu dibuang | 0,067 |

Korelasi 0,9 antara es krim dan listrik. Tetapi es tidak menyalakan AC, dan AC tidak menjual es. Keduanya mengikuti **penyebab bersama**: suhu.

Program membuang pengaruh suhu dengan meregresikan es krim pada suhu dan listrik pada suhu, lalu mengkorelasikan **sisanya** — bagian dari masing-masing yang tidak bisa dijelaskan suhu. Korelasi sisanya hampir nol.

Di data sungguhan, penyebab bersama sering tidak tercatat — dan karena itu tidak bisa dibuang. Satu-satunya cara yang benar-benar membuktikan sebab-akibat adalah **percobaan terkendali** dengan pengacakan, seperti uji A/B di topik uji hipotesis: kalau kelompoknya diacak, penyebab bersama tersebar merata di kedua kelompok dan tidak bisa menjelaskan perbedaannya.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "import math\n\ndef regresi(xs, ys):\n    n = len(xs)\n    mx, my = sum(xs) / n, sum(ys) / n\n    sxy = sum((x - mx) * (y - my) for x, y in zip(xs, ys))\n    sxx = sum((x - mx) ** 2 for x in xs)\n    syy = sum((y - my) ** 2 for y in ys)\n    b = sxy / sxx                  # kemiringan\n    a = my - b * mx                # garis melewati (rata x, rata y)\n    r = sxy / math.sqrt(sxx * syy) # korelasi\n    return a, b, r\n\n# waktu = 31.70 + 1.306 x pengguna,  r = 0.9518",
      penjelasan: `Tiga jumlahan, lalu tiga pembagian. Seluruh regresi linear sederhana ada di sini.

**Sxy: kovarians yang belum dibagi.**

Untuk setiap titik, \`(x − x̄)(y − ȳ)\` positif kalau titiknya berada di kanan-atas atau kiri-bawah pusat data — x dan y sama-sama di atas rata-rata, atau sama-sama di bawah. Negatif kalau di kiri-atas atau kanan-bawah.

Menjumlahkannya mengukur apakah titik-titik cenderung berada di dua kuadran searah (Sxy besar positif), dua kuadran berlawanan (besar negatif), atau tersebar merata (dekat nol). Dibagi n − 1, itulah kovarians dari topik peubah acak.

**Kenapa kemiringannya Sxy/Sxx.**

Garis kuadrat terkecil meminimalkan jumlah kuadrat jarak tegak \`(y − a − bx)²\`. Turunkan terhadap a dan b, samakan dengan nol — persis teknik nilai ekstrem di topik turunan Matematika Dasar — dan hasilnya b = Sxy/Sxx serta a = ȳ − b·x̄.

Baris kedua punya arti yang berguna diingat: garis kuadrat terkecil **selalu melewati titik pusat data** (x̄, ȳ).

**Kenapa r dibagi √(Sxx·Syy).**

Sxy bergantung pada satuan. Waktu dalam milidetik memberi Sxy seribu kali lebih besar daripada dalam detik, padahal hubungannya sama. Membagi dengan √(Sxx·Syy) menghapus satuan itu, dan hasilnya selalu di antara −1 dan 1 — bisa dibandingkan antar-data yang satuannya berbeda.

Hubungan antara kemiringan dan korelasi: b = r × (simpangan baku y / simpangan baku x). Korelasi adalah kemiringan setelah kedua sumbu diubah ke satuan simpangan baku.

**Kenapa kuadrat, bukan jarak biasa.**

Kuadrat membuat rumusnya bisa diselesaikan dengan turunan dan memberi jawaban tunggal yang tepat. Harganya: titik yang jauh dari garis dihukum **sangat** berat — jarak dua kali lebih jauh dihitung empat kali lebih besar.

Itulah sebabnya satu pencilan di set III Anscombe bisa menarik garis sejauh itu, dan menurunkan r dari hampir 1 menjadi 0,816. Kuadrat terkecil sangat peka terhadap pencilan — sifat yang sama dengan rata-rata di topik statistika deskriptif, karena garis ini sebenarnya adalah "rata-rata" yang berbentuk garis.

**Satu kondisi yang harus dijaga: Sxx tidak boleh nol.**

Kalau semua x sama, Sxx = 0 dan kemiringannya tidak terdefinisi — tidak ada informasi tentang bagaimana y berubah saat x berubah, karena x tidak pernah berubah. Set IV Anscombe nyaris begitu: sepuluh dari sebelas titik di x = 8, dan satu-satunya informasi tentang kemiringan datang dari satu titik di x = 19.`
    },
    {
      bahasa: 'python',
      kode: "# es dan listrik sama-sama mengikuti suhu\nr(es, listrik)                         # 0.904\n\n# buang pengaruh suhu dari keduanya\na1, b1, _ = regresi(suhu, es)\na2, b2, _ = regresi(suhu, listrik)\nsisa_es = [e - (a1 + b1 * t) for e, t in zip(es, suhu)]\nsisa_li = [l - (a2 + b2 * t) for l, t in zip(listrik, suhu)]\n\nr(sisa_es, sisa_li)                    # 0.067",
      penjelasan: `Empat baris yang memisahkan "bergerak bersama" dari "bergerak bersama **karena** sesuatu yang lain".

**Apa itu sisa regresi.**

Setelah es krim diregresikan pada suhu, garis \`a1 + b1 × suhu\` adalah bagian penjualan es yang **bisa dijelaskan** oleh suhu. Sisanya — penjualan sebenarnya dikurangi ramalan garis — adalah bagian yang **tidak** bisa dijelaskan suhu: hari libur, promosi, kebetulan.

Hal yang sama dilakukan untuk listrik. Sisa listrik adalah bagian pemakaian listrik yang tidak bisa dijelaskan suhu.

**Mengkorelasikan sisa.**

Kalau es dan listrik berhubungan **langsung** — misalnya es krim disimpan di lemari pendingin yang ikut menaikkan tagihan listrik — sisa keduanya tetap akan berkorelasi, karena hubungan itu tidak lewat suhu.

Kalau hubungannya cuma lewat suhu, sisa keduanya tidak punya alasan untuk bergerak bersama, dan korelasinya mendekati nol. Program menunjukkan yang kedua: dari 0,904 menjadi 0,067.

Cara ini disebut **korelasi parsial**, dan gagasannya dipakai luas: regresi berganda, yang memakai beberapa x sekaligus, pada dasarnya melakukan pembuangan pengaruh ini untuk setiap x terhadap yang lain.

**Batas cara ini.**

Ia cuma bisa membuang pengaruh besaran yang **tercatat**. Kalau penyebab bersamanya tidak diukur — misalnya musim liburan yang menaikkan penjualan es dan jumlah orang di rumah — korelasinya tetap terlihat, dan tidak ada perhitungan yang bisa membedakannya dari hubungan langsung.

Karena itu analisis data pengamatan, seberapa pun canggih, tidak pernah benar-benar membuktikan sebab-akibat. Ia bisa **menyingkirkan** penjelasan yang tercatat, tetapi tidak yang tidak tercatat.

**Yang bisa membuktikan: pengacakan.**

Kalau kamu yang menentukan secara acak hari mana es krimnya didiskon, lalu melihat apakah pemakaian listrik ikut naik di hari-hari itu, penyebab bersama apa pun — tercatat atau tidak — tersebar merata di hari diskon dan hari biasa. Perbedaan yang muncul hanya bisa disebabkan oleh diskon itu sendiri.

Itulah alasan uji A/B — percobaan dengan pengacakan — dipakai untuk keputusan penting di perusahaan teknologi, bukan analisis korelasi dari data yang sudah ada.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Korelasi dan regresi linear
# ============================================
import math
import random
import statistics as st

def regresi(xs, ys):
    """Kuadrat terkecil: kembalikan (a, b, r) untuk y = a + b x."""
    n = len(xs)
    mx, my = sum(xs) / n, sum(ys) / n
    sxy = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    sxx = sum((x - mx) ** 2 for x in xs)
    syy = sum((y - my) ** 2 for y in ys)
    b = sxy / sxx
    a = my - b * mx
    r = sxy / math.sqrt(sxx * syy)
    return a, b, r

# --------------------------------------------
# 1. Garis kuadrat terkecil
# --------------------------------------------
print("--- pengguna serentak vs waktu respons (data tiruan) ---")
random.seed(3)
def waktu_asli(x):                       # perilaku sistem yang 'sebenarnya'
    return 50 / (1 - x / 120)            # melonjak saat mendekati 120
xs = list(range(10, 81, 10))
ys = [round(waktu_asli(x) + random.gauss(0, 4), 1) for x in xs]
print("  pengguna : " + "  ".join(format(x, ">5") for x in xs))
print("  ms       : " + "  ".join(format(y, ">5.1f") for y in ys))
a, b, r = regresi(xs, ys)
print()
print("  garis  : waktu = " + format(a, ".2f") + " + " + format(b, ".3f") + " x pengguna")
print("  r = " + format(r, ".4f") + ",  r^2 = " + format(r * r, ".4f"))
ref = st.linear_regression(xs, ys)
print("  statistics.linear_regression: " + format(ref.intercept, ".2f") + " + "
      + format(ref.slope, ".3f") + " x   (sama)")
print()
print("  Setiap pengguna tambahan menambah sekitar " + format(b, ".2f") + " ms.")
print("  r^2 = " + format(r * r, ".2f") + ": garis ini menjelaskan " + format(r * r, ".0%")
      + " keragaman waktu respons")
print("  DI RENTANG DATA (10 sampai 80 pengguna).")

# --------------------------------------------
# 2. Ekstrapolasi: di luar rentang data
# --------------------------------------------
print("\n--- meramal di luar rentang data ---")
print("  pengguna   ramalan garis   perilaku sebenarnya")
for x in [60, 90, 100, 110]:
    print("  " + format(x, "<9") + format(a + b * x, "10.0f") + " ms"
          + format(waktu_asli(x), "15.0f") + " ms")
print()
print("  Di dalam rentang data (60), garisnya meleset sekitar 10 ms.")
print("  Di luar rentang, sistemnya mendekati jenuh dan waktu respons")
print("  melonjak -- sesuatu yang tidak terlihat di data 10 sampai 80.")
print("  r^2 yang tinggi tidak memberi izin untuk meramal di luar data.")

# --------------------------------------------
# 3. Kuartet Anscombe: statistik sama, bentuk berbeda
# --------------------------------------------
X = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5]
KUARTET = {
    "I":   (X, [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]),
    "II":  (X, [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74]),
    "III": (X, [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]),
    "IV":  ([8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8],
            [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.50, 5.56, 7.91, 6.89]),
}
print("\n--- kuartet Anscombe (1973) ---")
print("  set   rata x  rata y  ragam x  ragam y     r    garis")
for nama, (xs, ys) in KUARTET.items():
    a, b, r = regresi(xs, ys)
    print("  " + format(nama, "<5") + format(st.mean(xs), "7.2f") + format(st.mean(ys), "8.2f")
          + format(st.variance(xs), "9.2f") + format(st.variance(ys), "9.2f")
          + format(r, "7.3f") + "   " + format(a, ".2f") + " + " + format(b, ".3f") + "x")

def gambar(xs, ys, lebar=28, tinggi=9):
    grid = [[" "] * lebar for _ in range(tinggi)]
    for x, y in zip(xs, ys):
        c = round((x - 3) / (20 - 3) * (lebar - 1))
        b = round((y - 3) / (13 - 3) * (tinggi - 1))
        grid[tinggi - 1 - b][c] = "o"
    return ["|" + "".join(baris) for baris in grid] + ["+" + "-" * lebar]

print()
nama = list(KUARTET)
for kiri, kanan in [(nama[0], nama[1]), (nama[2], nama[3])]:
    gk, gn = gambar(*KUARTET[kiri]), gambar(*KUARTET[kanan])
    print("  " + format("set " + kiri, "<31") + "     set " + kanan)
    for bk, bn in zip(gk, gn):
        print(("  " + bk + "     " + bn).rstrip())
    print()
print("  Empat set dengan rata-rata, ragam, r, dan garis yang hampir")
print("  identik: I kira-kira lurus, II melengkung, III lurus sempurna")
print("  kecuali satu pencilan, IV cuma ditentukan satu titik.")
print("  Angka ringkasan tidak menggantikan melihat datanya.")

xs3, ys3 = KUARTET["III"]
tanpa = [(x, y) for x, y in zip(xs3, ys3) if y != 12.74]
_, _, r3 = regresi([p[0] for p in tanpa], [p[1] for p in tanpa])
print("\n  set III tanpa titik (13; 12,74): r = " + format(r3, ".5f"))
print("  Satu pencilan menurunkan r dari hampir 1 menjadi 0,816.")

# --------------------------------------------
# 4. Korelasi bukan sebab-akibat
# --------------------------------------------
print("\n--- korelasi lewat penyebab bersama ---")
random.seed(11)
suhu = [random.uniform(24, 36) for _ in range(200)]
es = [12 * t - 250 + random.gauss(0, 15) for t in suhu]       # porsi es
listrik = [8 * t - 150 + random.gauss(0, 10) for t in suhu]   # kWh pendingin
_, _, r_langsung = regresi(es, listrik)
# buang pengaruh suhu dari keduanya, lalu korelasikan sisanya
a1, b1, _ = regresi(suhu, es)
a2, b2, _ = regresi(suhu, listrik)
sisa_es = [e - (a1 + b1 * t) for e, t in zip(es, suhu)]
sisa_li = [l - (a2 + b2 * t) for l, t in zip(listrik, suhu)]
_, _, r_sisa = regresi(sisa_es, sisa_li)
print("  200 hari tiruan: suhu menaikkan penjualan es DAN listrik AC")
print("  r(es, listrik)                     = " + format(r_langsung, ".3f"))
print("  r(es, listrik) setelah suhu dibuang = " + format(r_sisa, ".3f"))
print()
print("  Es tidak menyalakan AC, dan AC tidak menjual es. Keduanya")
print("  mengikuti suhu. Begitu pengaruh suhu dibuang, hubungannya")
print("  hilang.")` },
  output: `--- pengguna serentak vs waktu respons (data tiruan) ---
  pengguna :    10     20     30     40     50     60     70     80
  ms       :  54.9   65.0   62.9   79.0   84.7   99.0  127.6  150.6

  garis  : waktu = 31.70 + 1.306 x pengguna
  r = 0.9518,  r^2 = 0.9059
  statistics.linear_regression: 31.70 + 1.306 x   (sama)

  Setiap pengguna tambahan menambah sekitar 1.31 ms.
  r^2 = 0.91: garis ini menjelaskan 91% keragaman waktu respons
  DI RENTANG DATA (10 sampai 80 pengguna).

--- meramal di luar rentang data ---
  pengguna   ramalan garis   perilaku sebenarnya
  60              110 ms            100 ms
  90              149 ms            200 ms
  100             162 ms            300 ms
  110             175 ms            600 ms

  Di dalam rentang data (60), garisnya meleset sekitar 10 ms.
  Di luar rentang, sistemnya mendekati jenuh dan waktu respons
  melonjak -- sesuatu yang tidak terlihat di data 10 sampai 80.
  r^2 yang tinggi tidak memberi izin untuk meramal di luar data.

--- kuartet Anscombe (1973) ---
  set   rata x  rata y  ragam x  ragam y     r    garis
  I       9.00    7.50    11.00     4.13  0.816   3.00 + 0.500x
  II      9.00    7.50    11.00     4.13  0.816   3.00 + 0.500x
  III     9.00    7.50    11.00     4.12  0.816   3.00 + 0.500x
  IV      9.00    7.50    11.00     4.12  0.817   3.00 + 0.500x

  set I                               set II
  |                                 |
  |                                 |
  |              o  o               |
  |          o                      |          oo oo o
  |           o o  o                |        o        o
  |     o  o                        |     oo
  |   o                             |
  |  o   o                          |   o
  |                                 |  o
  +----------------------------     +----------------------------

  set III                             set IV
  |                o                |                         o
  |                                 |
  |                                 |
  |                 o               |        o
  |           o oo                  |        o
  |      o o o                      |        o
  |  oo o                           |        o
  |                                 |
  |                                 |
  +----------------------------     +----------------------------

  Empat set dengan rata-rata, ragam, r, dan garis yang hampir
  identik: I kira-kira lurus, II melengkung, III lurus sempurna
  kecuali satu pencilan, IV cuma ditentukan satu titik.
  Angka ringkasan tidak menggantikan melihat datanya.

  set III tanpa titik (13; 12,74): r = 1.00000
  Satu pencilan menurunkan r dari hampir 1 menjadi 0,816.

--- korelasi lewat penyebab bersama ---
  200 hari tiruan: suhu menaikkan penjualan es DAN listrik AC
  r(es, listrik)                     = 0.904
  r(es, listrik) setelah suhu dibuang = 0.067

  Es tidak menyalakan AC, dan AC tidak menjual es. Keduanya
  mengikuti suhu. Begitu pengaruh suhu dibuang, hubungannya
  hilang.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Garis dan korelasi dari n titik', waktu: 'O(n)', memori: 'O(1) kalau dijumlah berjalan' },
      { operasi: 'Uji pengaruh setiap titik (hapus satu-satu)', waktu: 'O(n²) cara naif', memori: 'O(n) dengan memperbarui jumlahan' },
      { operasi: 'Korelasi parsial dengan satu penyebab bersama', waktu: 'O(n)', memori: 'dua regresi, lalu satu korelasi' },
      { operasi: 'Regresi berganda dengan p peubah x', waktu: 'O(n p² + p³)', memori: 'O(p²) untuk sistem persamaannya' }
    ],
    intuisi: `Regresi linear sederhana cuma butuh satu kali lewat data: tiga jumlahan dan dua rata-rata. Karena itu ia bisa dihitung untuk jutaan titik tanpa masalah — bahkan secara berjalan, saat data terus datang.

Menguji pengaruh setiap titik secara naif butuh n kali regresi. Tetapi karena regresi dibangun dari jumlahan, menghapus satu titik cukup dengan mengurangkan sumbangannya dari setiap jumlahan — O(1) per titik, O(n) total.

Baris terakhir adalah pintu ke topik lanjutan: dengan banyak peubah x, rumus Sxy/Sxx menjadi sistem persamaan linear — bahan topik Aljabar Linear. Biayanya tumbuh cepat dengan banyaknya peubah, tetapi tetap lurus dengan banyaknya data.`
  },

  proyek: [
    {
      nama: 'Garis dengan r² 0,95 yang salah total (Tugas Sorting)',
      isi: `Aku mengambil banyaknya perbandingan bubble sort untuk 10, 20, sampai 100 data, lalu menarik garis regresi:

perbandingan = 54,5 × n − 1.100, dengan r² = **0,949**

Kelihatannya bagus sekali. Sekarang pakai garis itu untuk meramal:

| n | Ramalan garis | Sebenarnya |
|---|---|---|
| 10 | **−555** | 45 |
| 50 | 1.625 | 1.225 |
| 1.000 | 53.400 | **499.500** |

Perbandingan yang negatif jelas mustahil, dan di luar datanya ramalan itu meleset sembilan kali lipat. Penyebabnya, hubungannya bukan garis lurus melainkan n(n − 1)/2. Residualnya membentuk pola: positif di kedua ujung, negatif di tengah. Pola seperti itu tanda bahwa bentuk modelnya salah.

Pelajarannya: r² menjawab "seberapa rapat", bukan "apakah bentuknya benar". Kalau kamu tahu **mekanismenya**, pakai itu, bukan garis yang kebetulan rapat.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menghitung korelasi dan regresi tanpa menggambar diagram pencar.',
      kenapa: 'Kuartet Anscombe menunjukkan empat set dengan rata-rata, ragam, r, dan garis yang hampir identik, padahal yang satu melengkung, yang satu punya pencilan, dan yang satu ditentukan satu titik.',
      benar: 'Gambar diagram pencar sebelum menghitung apa pun, dan pakai angkanya hanya kalau polanya memang kira-kira lurus.'
    },
    {
      salah: 'Memakai garis regresi untuk meramal di luar rentang x datanya.',
      kenapa: 'Garis cuma meringkas hubungan di tempat yang sudah diamati. Di luar itu, perilaku sistem bisa berubah total — seperti waktu respons yang melonjak saat peladen mendekati jenuh.',
      benar: 'Batasi ramalan pada rentang data, dan kumpulkan data baru sebelum menyimpulkan apa pun tentang wilayah di luarnya.'
    },
    {
      salah: 'Menganggap korelasi tinggi sebagai bukti sebab-akibat.',
      kenapa: 'Dua besaran bisa berkorelasi kuat karena sama-sama mengikuti penyebab bersama. Penjualan es dan pemakaian listrik berkorelasi 0,9 karena keduanya mengikuti suhu.',
      benar: 'Cari penyebab bersama yang mungkin, buang pengaruhnya bila tercatat, dan pakai percobaan dengan pengacakan untuk membuktikan sebab.'
    },
    {
      salah: 'Menyimpulkan tidak ada hubungan karena r mendekati nol.',
      kenapa: 'r hanya mengukur hubungan lurus. Hubungan yang kuat tetapi melengkung, misalnya berbentuk U, bisa memberi r dekat nol.',
      benar: 'Gambar datanya, dan baca r mendekati nol sebagai tidak ada hubungan lurus, bukan tidak ada hubungan.'
    },
    {
      salah: 'Membiarkan satu pencilan menentukan garis tanpa melaporkannya.',
      kenapa: 'Kuadrat terkecil menghukum jarak besar sangat berat, sehingga satu titik jauh bisa menarik garis dan mengubah r drastis. Pada set III Anscombe, satu titik menurunkan r dari hampir 1 menjadi 0,816.',
      benar: 'Hitung ulang tanpa titik yang mencurigakan, periksa apakah titik itu salah catat, dan laporkan kedua hasilnya kalau berbeda jauh.'
    },
    {
      salah: 'Membaca r² = 0,91 sebagai ramalannya benar 91 persen.',
      kenapa: 'r² adalah bagian keragaman y yang dijelaskan garis di data yang dipakai. Ia tidak mengukur ketepatan ramalan untuk titik baru, apalagi di luar rentang data.',
      benar: 'Tafsirkan r² sebagai ukuran kecocokan di data yang ada, dan ukur ketepatan ramalan dengan data yang tidak dipakai untuk membuat garis.'
    }
  ],

  analogi: `Bayangkan kamu mencatat **berapa lama perjalanan ke kampus** setiap hari, bersama jam keberangkatanmu.

**Garis regresi.** Setelah sebulan, kamu melihat pola: berangkat jam 6.30 butuh 20 menit, jam 7.00 butuh 30 menit, jam 7.30 butuh 40 menit. Garisnya: setiap setengah jam lebih siang, perjalanan bertambah 10 menit. Itu kemiringan, dalam satuan yang bisa kamu pakai.

**Ekstrapolasi.** Temanmu bertanya, "kalau berangkat jam 9.00, berapa lama?" Garismu bilang 70 menit. Tetapi kamu tidak pernah berangkat jam 9 — dan ternyata jam 9 jalanan sudah sepi lagi, perjalanannya cuma 20 menit. Atau sebaliknya: jam 7.45 ada pasar tumpah dan perjalanan tiba-tiba jadi 90 menit. Garismu tidak tahu apa pun tentang jam yang tidak pernah kamu catat.

**Anscombe.** Kamu membandingkan catatanmu dengan tiga teman. Anehnya, rata-rata, sebaran, dan garis kalian berempat hampir sama. Lalu kalian menggambar catatan masing-masing:

- catatanmu kira-kira lurus
- catatan teman pertama melengkung — lambat di tengah pagi, cepat di awal dan akhir
- catatan teman kedua lurus sempurna, kecuali satu hari ban bocor yang butuh dua jam
- teman ketiga selalu berangkat jam 7.00, kecuali satu kali jam 9 — dan satu hari itu yang seluruhnya menentukan "garisnya"

Angka ringkasan yang sama, empat cerita yang berbeda. Hanya gambar yang membedakannya.

**Penyebab bersama.** Kamu juga melihat bahwa hari-hari perjalananmu lama adalah hari-hari kamu minum kopi lebih banyak. Apakah kopi membuat jalan macet? Tentu tidak. Hari hujan membuat jalan macet **dan** membuatmu ingin kopi hangat. Hujan adalah penyebab bersamanya.

Satu-satunya cara memastikan kopi tidak berpengaruh pada kemacetan: minum kopi di hari-hari yang dipilih dengan melempar koin, bukan berdasarkan cuaca — lalu lihat apakah hari kopi lebih macet. Pasti tidak. Itulah percobaan dengan pengacakan.`,

  latihan: [
    'Hitung Sxy, Sxx, Syy, garis regresi, dan r dengan tangan untuk data (1, 2), (2, 4), (3, 5), (4, 4), (5, 6), lalu periksa dengan modul statistics.',
    'Tunjukkan bahwa garis kuadrat terkecil dari latihan nomor 1 melewati titik (x̄, ȳ).',
    'Ubah satuan y di latihan nomor 1 menjadi seribu kali lebih besar, lalu tunjukkan bahwa kemiringannya berubah tetapi r tidak.',
    'Buat data dengan hubungan y = (x − 5)² untuk x dari 0 sampai 10, hitung r-nya, lalu jelaskan kenapa r mendekati nol padahal hubungannya sempurna.',
    'Gambar keempat set Anscombe dengan alat grafik pilihanmu, lalu tulis satu kalimat tentang bentuk masing-masing.',
    'Hapus setiap titik set III Anscombe satu per satu dan hitung ulang r, lalu tentukan titik mana yang paling berpengaruh.',
    'Dengan data waktu respons di topik ini, jelaskan dengan angka kenapa garis tidak boleh dipakai untuk merencanakan kapasitas 110 pengguna.',
    'Buat data tiruan dengan penyebab bersama sendiri, misalnya jam belajar yang menaikkan nilai UTS dan nilai UAS, lalu tunjukkan korelasi parsialnya.',
    'Beri tiga contoh korelasi dari kehidupan kampus yang kemungkinan disebabkan penyebab bersama, dan sebutkan penyebab bersamanya.',
    'Rancang percobaan dengan pengacakan untuk menguji apakah fitur pengingat tugas di aplikasi kampus benar-benar menaikkan jumlah tugas yang dikumpulkan tepat waktu.'
  ],
  kunci: [
    {
      petunjuk: 'Rata-ratanya x̄ = 3 dan ȳ = 4,2. Buat tabel selisihnya.',
      jawab: `| x | y | x − 3 | y − 4,2 | hasil kali | (x − 3)² | (y − 4,2)² |
|---|---|---|---|---|---|---|
| 1 | 2 | −2 | −2,2 | 4,4 | 4 | 4,84 |
| 2 | 4 | −1 | −0,2 | 0,2 | 1 | 0,04 |
| 3 | 5 | 0 | 0,8 | 0 | 0 | 0,64 |
| 4 | 4 | 1 | −0,2 | −0,2 | 1 | 0,04 |
| 5 | 6 | 2 | 1,8 | 3,6 | 4 | 3,24 |
| **Jumlah** | | | | **8** | **10** | **8,8** |

- Kemiringan: b = Sxy / Sxx = 8 / 10 = **0,8**
- Titik potong: a = 4,2 − 0,8 × 3 = **1,8**
- r = 8 / √(10 × 8,8) = 8 / 9,381 = **0,853**`,
      bahasa: 'python',
      kode: `import statistics as st

x, y = [1, 2, 3, 4, 5], [2, 4, 5, 4, 6]
g = st.linear_regression(x, y)
print(f"y = {g.intercept:.2f} + {g.slope:.2f} x,  r = {st.correlation(x, y):.4f}")`,
      keluaran: 'y = 1.80 + 0.80 x,  r = 0.8528',
      catatan: 'Hasilnya cocok. Garisnya **y = 1,8 + 0,8x**.'
    },
    {
      petunjuk: 'Masukkan x = 3 ke persamaan garisnya.',
      jawab: `Titik rata-ratanya (3; 4,2). Masukkan x = 3: y = 1,8 + 0,8 × 3 = 1,8 + 2,4 = **4,2**. Tepat di garis.

Ini berlaku untuk data apa pun, bukan hanya data ini. Rumus titik potongnya a = ȳ − b × x̄. Pindahkan sukunya: ȳ = a + b × x̄. Itu persis pernyataan bahwa (x̄, ȳ) berada di garis.

Garis kuadrat terkecil bisa dibayangkan sebagai papan yang bertumpu di titik rata-rata, lalu diputar sampai jumlah kuadrat jaraknya paling kecil.`
    },
    {
      petunjuk: 'Kalikan semua y dengan 1000, lalu hitung ulang b dan r.',
      bahasa: 'python',
      kode: `import statistics as st

x, y = [1, 2, 3, 4, 5], [2, 4, 5, 4, 6]
for nama, yy in (("y asli", y), ("y x 1000", [1000 * v for v in y])):
    g = st.linear_regression(x, yy)
    print(f"{nama:<9} kemiringan {g.slope:>6.1f}, titik potong {g.intercept:>7.1f}, r = {st.correlation(x, yy):.4f}")`,
      keluaran: `y asli    kemiringan    0.8, titik potong     1.8, r = 0.8528
y x 1000  kemiringan  800.0, titik potong  1800.0, r = 0.8528`,
      catatan: `Kemiringan punya **satuan**: y per x. Mengganti kilogram dengan gram pasti mengubah angkanya.

r tidak punya satuan. Faktor 1000 muncul di Sxy dan di √Syy, sehingga saling menghapus.

Akibatnya, kemiringan yang besar tidak berarti hubungan yang kuat. Kemiringan 800 dan 0,8 di sini menggambarkan data yang sama.`
    },
    {
      petunjuk: 'Lihat bentuknya: turun dari 0 sampai 5, lalu naik dari 5 sampai 10.',
      bahasa: 'python',
      kode: `import statistics as st

x = list(range(11))
y = [(v - 5) ** 2 for v in x]
print("y:", y)
print(f"r seluruh data   : {abs(st.correlation(x, y)):.4f}")
print(f"r untuk x 0..5   : {st.correlation(x[:6], y[:6]):.4f}")
print(f"r untuk x 5..10  : {st.correlation(x[5:], y[5:]):.4f}")`,
      keluaran: `y: [25, 16, 9, 4, 1, 0, 1, 4, 9, 16, 25]
r seluruh data   : 0.0000
r untuk x 0..5   : -0.9599
r untuk x 5..10  : 0.9599`,
      catatan: `Hubungannya sempurna: kalau x diketahui, y pasti. Tetapi r = 0.

r hanya mengukur seberapa dekat datanya dengan **garis lurus**. Paruh kiri menurun kuat dan paruh kanan menaik kuat, sehingga keduanya saling menghapus.

Jadi r = 0 berarti "tidak ada hubungan **lurus**", bukan "tidak ada hubungan". Gambar dulu datanya sebelum percaya pada r.`
    },
    {
      petunjuk: 'Kalau tidak punya alat grafik, tulis berkas SVG. Isinya teks biasa dan bisa dibuka di peramban.',
      jawab: `Program ini membuat \`anscombe.svg\`. Jalankan di laptopmu, lalu buka berkasnya di peramban.`,
      bahasa: 'python',
      kode: `X = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5]
SET = {"I": (X, [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]),
       "II": (X, [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74]),
       "III": (X, [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]),
       "IV": ([8] * 7 + [19] + [8] * 3, [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.50, 5.56, 7.91, 6.89])}

L, T = 300, 200                                     # ukuran satu panel
kx = lambda x: 20 + (x - 2) / 18 * (L - 40)         # x dari 2 sampai 20
ky = lambda y: T - 20 - (y - 2) / 12 * (T - 40)     # y dari 2 sampai 14
isi = []
for i, (nama, (xs, ys)) in enumerate(SET.items()):
    isi.append(f'<g transform="translate({i % 2 * L},{i // 2 * T})">')
    isi.append(f'<text x="24" y="20" font-family="sans-serif" font-size="14">Set {nama}</text>')
    isi.append(f'<line x1="{kx(2)}" y1="{ky(4)}" x2="{kx(20)}" y2="{ky(13)}" stroke="gray"/>')    # y = 3 + 0.5x
    isi += [f'<circle cx="{kx(x):.1f}" cy="{ky(y):.1f}" r="4" fill="green"/>' for x, y in zip(xs, ys)]
    isi.append("</g>")
with open("anscombe.svg", "w") as f:
    f.write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{2 * L}" height="{2 * T}">' + "".join(isi) + "</svg>")
print("anscombe.svg berisi", sum(s.startswith("<circle") for s in isi), "titik di", len(SET), "panel")`,
      keluaran: 'anscombe.svg berisi 44 titik di 4 panel',
      catatan: `- **Set I**: titiknya menyebar di sekitar garis naik. Garis lurus memang cocok.
- **Set II**: titiknya membentuk lengkungan. Yang cocok adalah parabola.
- **Set III**: sepuluh titik berjajar lurus sempurna, dan satu titik jauh di atasnya.
- **Set IV**: sepuluh titik punya x yang sama. Kemiringannya ditentukan oleh satu titik saja.

Garis abu-abunya sama di keempat gambar, yaitu y = 3 + 0,5x.`
    },
    {
      petunjuk: 'Hapus satu titik, hitung r dari 10 titik sisanya, lalu ulangi untuk setiap titik.',
      bahasa: 'python',
      kode: `import statistics as st

X = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5]
Y = [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]
r_semua = st.correlation(X, Y)
print(f"semua titik: r = {r_semua:.3f}")
hasil = []
for i in range(len(X)):
    r = st.correlation(X[:i] + X[i + 1:], Y[:i] + Y[i + 1:])
    hasil.append((abs(r - r_semua), X[i], Y[i], r))
for beda, x, y, r in sorted(hasil, reverse=True):
    print(f"  tanpa ({x:>2}; {y:>5}): r = {r:.3f}, berubah {r - r_semua:+.3f}")`,
      keluaran: `semua titik: r = 0.816
  tanpa (13; 12.74): r = 1.000, berubah +0.184
  tanpa ( 4;  5.39): r = 0.792, berubah -0.024
  tanpa (14;  8.84): r = 0.836, berubah +0.020
  tanpa ( 5;  5.73): r = 0.799, berubah -0.018
  tanpa ( 6;  6.08): r = 0.805, berubah -0.012
  tanpa (12;  8.15): r = 0.827, berubah +0.011
  tanpa (11;  7.81): r = 0.824, berubah +0.008
  tanpa ( 7;  6.42): r = 0.810, berubah -0.006
  tanpa (10;  7.46): r = 0.821, berubah +0.005
  tanpa ( 8;  6.77): r = 0.814, berubah -0.002
  tanpa ( 9;  7.11): r = 0.818, berubah +0.002`,
      catatan: `Titik **(13; 12,74)** yang paling berpengaruh. Tanpa dia, r naik dari 0,816 menjadi hampir 1.

Menghapus titik lain hanya menggeser r sedikit. Urutan kedua dan ketiga adalah (4; 5,39) dan (14; 8,84). Keduanya berada di ujung kiri dan ujung kanan, dan titik di ujung lebih kuat menarik garis daripada titik di tengah.

Ini **bukan** izin untuk menghapus titik itu. Periksa dulu apakah ia salah catat. Kalau nilainya benar, laporkan hasil dengan dan tanpa titik itu.`
    },
    {
      petunjuk: 'Bandingkan ramalan garisnya dengan perilaku sebenarnya. Periksa juga arah kesalahannya di dalam rentang data.',
      jawab: 'Garisnya waktu = 31,70 + 1,306 × pengguna, dari data 10 sampai 80 pengguna.',
      bahasa: 'python',
      kode: `import statistics as st

x = [10, 20, 30, 40, 50, 60, 70, 80]
y = [54.9, 65.0, 62.9, 79.0, 84.7, 99.0, 127.6, 150.6]
g = st.linear_regression(x, y)
for a, b in zip(x, y):
    s = b - (g.intercept + g.slope * a)
    print(f"{a:>3} pengguna: nyata {b:>5.1f}, garis {g.intercept + g.slope * a:>5.1f}, selisih {s:>+6.1f}")
print(f"110 pengguna: garis {g.intercept + g.slope * 110:.0f} ms, perilaku sebenarnya {50 / (1 - 110 / 120):.0f} ms")`,
      keluaran: ` 10 pengguna: nyata  54.9, garis  44.8, selisih  +10.1
 20 pengguna: nyata  65.0, garis  57.8, selisih   +7.2
 30 pengguna: nyata  62.9, garis  70.9, selisih   -8.0
 40 pengguna: nyata  79.0, garis  83.9, selisih   -4.9
 50 pengguna: nyata  84.7, garis  97.0, selisih  -12.3
 60 pengguna: nyata  99.0, garis 110.1, selisih  -11.1
 70 pengguna: nyata 127.6, garis 123.1, selisih   +4.5
 80 pengguna: nyata 150.6, garis 136.2, selisih  +14.4
110 pengguna: garis 175 ms, perilaku sebenarnya 600 ms`,
      catatan: `Garisnya meramalkan 175 ms, sedangkan kenyataannya **600 ms**, lebih dari tiga kali lipat.

Tandanya sudah terlihat di dalam data. Selisihnya positif di kedua ujung dan negatif di tengah. Pola seperti itu berarti datanya **melengkung**. Kalau garis lurus memang cocok, tanda selisihnya akan acak.

Kenaikannya juga makin curam: dari 10 ke 20 pengguna naik 10 ms, sedangkan dari 70 ke 80 naik 23 ms.

Yang harus dilakukan: uji beban sampai 110 pengguna, atau pakai model antrean yang memang melonjak saat mendekati kapasitas.`
    },
    {
      petunjuk: 'Buat UTS dan UAS dari jam belajar ditambah kebetulan masing-masing. Buang pengaruh jam belajar, lalu korelasikan sisanya.',
      bahasa: 'python',
      kode: `import random, statistics as st

random.seed(12)
jam = [random.uniform(0, 20) for _ in range(300)]
uts = [45 + 2.2 * j + random.gauss(0, 6) for j in jam]
uas = [40 + 2.4 * j + random.gauss(0, 7) for j in jam]

def sisa(y, x):
    g = st.linear_regression(x, y)
    return [b - g.intercept - g.slope * a for a, b in zip(x, y)]

print(f"r(UTS, UAS)                    = {st.correlation(uts, uas):.3f}")
print(f"korelasi parsial tanpa jam     = {st.correlation(sisa(uts, jam), sisa(uas, jam)):.3f}")
a, b, c = st.correlation(uts, uas), st.correlation(uts, jam), st.correlation(uas, jam)
print(f"dengan rumus                   = {(a - b * c) / ((1 - b * b) * (1 - c * c)) ** 0.5:.3f}")`,
      keluaran: `r(UTS, UAS)                    = 0.800
korelasi parsial tanpa jam     = 0.003
dengan rumus                   = 0.003`,
      catatan: `Korelasinya kuat, tetapi hampir hilang setelah jam belajar diperhitungkan. Di data ini UTS memang tidak memengaruhi UAS, karena kita sendiri yang membuatnya begitu.

Pada data nyata kamu tidak tahu itu. Korelasi parsial hanya bisa membuang penyebab bersama yang **kamu ukur**. Kemampuan awal atau kondisi kesehatan mungkin ikut berperan tanpa tercatat.`
    },
    {
      petunjuk: 'Untuk setiap pasangan, tanyakan: apa yang bisa membuat keduanya naik bersamaan?',
      jawab: `| Yang berkorelasi | Kemungkinan penyebab bersama |
|---|---|
| Sering duduk di depan dan nilai tinggi | minat pada mata kuliahnya |
| Banyak buku yang dipinjam dan IPK tinggi | waktu luang untuk belajar, misalnya karena tidak bekerja |
| Banyak yang membeli kopi dan banyak yang kurang tidur | musim ujian |

Untuk setiap baris, menaikkan yang kiri belum tentu menaikkan yang kanan. Memaksa semua orang duduk di depan tidak membuat mereka lebih berminat.

"Kemungkinan" penting ditulis di sini. Bisa juga ada pengaruh langsung: duduk di depan mungkin memang membantu orang lebih fokus. Data korelasi saja tidak bisa memisahkan keduanya. Yang bisa memisahkannya adalah **percobaan**.`
    },
    {
      petunjuk: 'Siapa yang mendapat pengingat harus ditentukan oleh undian, bukan oleh pilihan mahasiswanya.',
      jawab: `1. **Pertanyaan**: apakah pengingat menaikkan persentase tugas yang dikumpulkan tepat waktu?
2. **Peserta**: 400 mahasiswa pengguna aplikasi yang sudah menyetujui ikut penelitian.
3. **Pengacakan**: undi 200 orang untuk mendapat pengingat dan 200 orang tidak. Komputer yang mengundi, bukan mahasiswanya yang memilih.
4. **Perlakuan**: satu-satunya beda adalah pengingat sehari sebelum tenggat. Selain itu aplikasinya sama.
5. **Ukuran**: persentase tugas tepat waktu untuk setiap mahasiswa selama satu semester, ditetapkan sebelum mulai.
6. **Analisis**: bandingkan rata-rata kedua kelompok, laporkan selisih beserta selang 95 persennya. Hitung semua orang sesuai undiannya, termasuk yang mematikan pengingat.

**Kenapa harus diundi?** Kalau mahasiswa memilih sendiri, yang menyalakan pengingat kemungkinan memang lebih rajin. Undian membuat orang rajin tersebar rata di kedua kelompok, begitu juga semua penyebab lain yang tidak terpikirkan.

**Yang perlu diwaspadai:** teman sekelas bisa saling mengingatkan, sehingga kelompok tanpa pengingat ikut terbantu. Mengundi per **kelas** mengurangi masalah itu, dengan akibat butuh lebih banyak kelas.`
    }
  ]
});

TOPICS.push({
  id: 'probstat-selang-kai',
  judul: 'Selang Kepercayaan & Uji Kai-Kuadrat',
  kategori: 'probstat',
  tag: [
    'selang kepercayaan',
    'confidence interval',
    'kai-kuadrat',
    'chi-square',
    'margin galat',
    'ukuran sampel',
    'uji kebebasan'
  ],
  ringkas: 'Melaporkan taksiran beserta ketidakpastiannya, dan menguji apakah dua kategori saling berhubungan.',
  fungsi: `**"54 persen pengguna suka fitur baru." Dari berapa orang? Tanpa itu, angkanya belum bisa dipakai.**

Terpakai di:

- **Survei dan jajak pendapat** — angka selalu disertai margin galat
- **Uji A/B** — melihat seberapa besar bedanya, bukan hanya ada atau tidak
- **Skripsi** — uji kai-kuadrat untuk data kategori dari kuesioner
- **Pengukuran kinerja** — waktu respons 120 ms ± 8 ms`,
  feynman: {
    inti: `Kamu mencicipi sesendok sup untuk menilai sepanci.

Kamu tidak berkata "garamnya tepat 7". Kamu berkata "sekitar 6 sampai 8". Makin banyak sendok yang kamu cicipi, makin sempit rentangnya. Itu **selang kepercayaan**.

Sekarang pertanyaan lain. Apakah laki-laki dan perempuan memilih menu yang berbeda? Hitung dulu: kalau **tidak ada** hubungannya, seharusnya berapa orang di setiap kotak? Bandingkan dengan kenyataannya. Kalau bedanya terlalu besar untuk disebut kebetulan, ada hubungannya. Itu **uji kai-kuadrat**.`,
    istilah: [
      {
        awam: 'sekitar 6 sampai 8',
        teknis: 'selang kepercayaan'
      },
      {
        awam: 'setengah lebar rentangnya',
        teknis: 'margin galat'
      },
      {
        awam: 'seharusnya berapa orang',
        teknis: 'frekuensi harapan'
      },
      {
        awam: 'yang benar-benar dihitung',
        teknis: 'frekuensi teramati'
      },
      {
        awam: 'terlalu besar untuk disebut kebetulan',
        teknis: 'melewati nilai kritis'
      }
    ],
    uji: [
      'Apa arti 95 persen pada selang kepercayaan 95 persen?',
      'Kenapa sampel harus empat kali lipat supaya selangnya setengah?',
      'Kenapa hubungan yang ditemukan kai-kuadrat belum tentu sebab-akibat?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung selang kepercayaan untuk rata-rata dan proporsi, serta menjalankan uji kebebasan kai-kuadrat dari tabel.',
    alat: [
      'Kalkulator',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Hitung taksirannya',
        isi: 'Rata-rata atau proporsi dari sampel.'
      },
      {
        judul: 'Hitung galat bakunya',
        isi: 'Simpangan baku dibagi akar n.'
      },
      {
        judul: 'Kalikan dengan nilai kritis',
        isi: 'Untuk 95 persen: 1,96 kalau sampelnya besar, atau nilai t kalau kecil.'
      },
      {
        judul: 'Untuk tabel, hitung frekuensi harapan',
        isi: 'Total baris × total kolom / total semua.'
      },
      {
        judul: 'Jumlahkan selisihnya',
        isi: '(teramati − harapan)² / harapan, untuk setiap kotak.'
      }
    ],
    cek: [
      'Kamu bisa menghitung margin galat 54 persen dari 400 orang',
      'Kamu bisa menentukan derajat bebas tabel 2 × 3'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Selang kepercayaan untuk rata-rata**

\`rata-rata ± t × s / √n\`

Nilai t bergantung pada derajat bebas, yaitu n − 1. Untuk n = 10, t-nya 2,262. Makin besar n, makin dekat ke 1,96.

**Selang kepercayaan untuk proporsi**

\`p ± 1,96 × √(p(1 − p) / n)\`

Contoh: 54 persen dari 400 orang. Galat bakunya √(0,54 × 0,46 / 400) = 0,0249. Marginnya 4,9 persen. Selangnya **49,1 sampai 58,9 persen**. Jadi kamu belum bisa berkata "mayoritas suka", karena selangnya masih memuat angka di bawah 50.

Rumus ini kasar kalau n kecil atau p dekat 0 atau 1. Untuk keadaan itu pakai selang **Wilson**.

**Arti 95 persen yang benar**

Kalau penelitiannya diulang ratusan kali, sekitar 95 persen selang yang dihasilkan akan memuat nilai sebenarnya. Artinya **bukan** "peluang 95 persen nilai sebenarnya ada di selang yang ini".

**Uji kai-kuadrat untuk kebebasan**

- H₀: kedua kategori tidak berhubungan
- Frekuensi harapan: \`E = total baris × total kolom / total semua\`
- Statistik: \`χ² = jumlah dari (O − E)² / E\`
- Derajat bebas: \`(baris − 1) × (kolom − 1)\`

| Derajat bebas | Nilai kritis 5 persen |
|---|---|
| 1 | 3,841 |
| 2 | 5,991 |
| 3 | 7,815 |
| 4 | 9,488 |

Kalau χ² melebihi nilai kritisnya, H₀ ditolak.

**Syaratnya**

- Isinya **jumlah orang**, bukan persen
- Satu orang hanya masuk satu kotak
- Frekuensi harapan di setiap kotak sebaiknya paling sedikit 5. Kalau kurang, gabungkan kategori atau pakai uji eksak Fisher`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `from math import sqrt

p = 0.54
for n in (100, 400, 1600, 6400):
    m = 1.96 * sqrt(p * (1 - p) / n)
    print(f"n = {n:>4}: {p - m:.1%} sampai {p + m:.1%}  (margin {m:.1%})")`,
      penjelasan: `Setiap kali sampelnya empat kali lipat, marginnya tinggal setengah. Akar di rumusnya yang menyebabkan itu.

Baru pada n = 1600 seluruh selangnya berada di atas 50 persen.`
    }
  ],
  kode: {
    python: String.raw`from math import sqrt
from random import Random
from statistics import mean, stdev

# 1. Waktu respons dari 10 pengukuran (ms), t untuk derajat bebas 9 = 2,262
ukur = [118, 124, 131, 109, 122, 127, 115, 120, 134, 110]
m, galat = mean(ukur), 2.262 * stdev(ukur) / sqrt(len(ukur))
print(f"Rata-rata {m:.1f} ms, selang 95%: {m - galat:.1f} sampai {m + galat:.1f} ms")

# 2. Apa arti 95%? Ulangi survei 10000 kali, nilai sebenarnya 0,54
acak, kena = Random(1), 0
for _ in range(10_000):
    p = sum(acak.random() < 0.54 for _ in range(400)) / 400
    margin = 1.96 * sqrt(p * (1 - p) / 400)
    kena += p - margin <= 0.54 <= p + margin
print(f"Selang yang memuat nilai sebenarnya: {kena / 100:.1f}%")

# 3. Kai-kuadrat: apakah pilihan tema berhubungan dengan perangkat?
KRITIS = {1: 3.841, 2: 5.991, 3: 7.815, 4: 9.488}
def kai(tabel):
    baris, kolom = [sum(b) for b in tabel], [sum(k) for k in zip(*tabel)]
    total, chi = sum(baris), 0
    for i, b in enumerate(tabel):
        harapan = [baris[i] * k / total for k in kolom]
        print("  teramati", b, " harapan", [round(h, 1) for h in harapan])
        chi += sum((o - h) ** 2 / h for o, h in zip(b, harapan))
    db = (len(baris) - 1) * (len(kolom) - 1)
    print(f"  kai-kuadrat {chi:.2f}, derajat bebas {db}, batas {KRITIS[db]} ->", "ada hubungan" if chi > KRITIS[db] else "belum terbukti")
    return sqrt(chi / (total * (min(len(baris), len(kolom)) - 1)))

print("\nPonsel dan laptop; tema terang, gelap, otomatis")
v = kai([[40, 75, 35], [55, 30, 15]])
print(f"  kekuatan hubungan (Cramer V): {v:.2f}")
print("Tabel yang sama, sepersepuluh orangnya")
kai([[4, 8, 4], [6, 3, 1]])`
  },
  output: `Rata-rata 121.0 ms, selang 95%: 115.0 sampai 127.0 ms
Selang yang memuat nilai sebenarnya: 95.0%

Ponsel dan laptop; tema terang, gelap, otomatis
  teramati [40, 75, 35]  harapan [57.0, 63.0, 30.0]
  teramati [55, 30, 15]  harapan [38.0, 42.0, 20.0]
  kai-kuadrat 20.47, derajat bebas 2, batas 5.991 -> ada hubungan
  kekuatan hubungan (Cramer V): 0.29
Tabel yang sama, sepersepuluh orangnya
  teramati [4, 8, 4]  harapan [6.2, 6.8, 3.1]
  teramati [6, 3, 1]  harapan [3.8, 4.2, 1.9]
  kai-kuadrat 3.26, derajat bebas 2, batas 5.991 -> belum terbukti`,
  proyek: [
    {
      nama: 'Membaca hasil kuesioner (percobaan untuk catatan ini)',
      isi: `Dua tabel di contoh kode punya pola yang mirip. Yang pertama dari 250 orang, yang kedua hanya dari 26 orang. Yang pertama menunjukkan hubungan, yang kedua belum terbukti.

"Belum terbukti" tidak sama dengan "tidak ada hubungan". Datanya hanya terlalu sedikit. Selain itu, beberapa frekuensi harapan di tabel kedua kurang dari 5, jadi ujinya sendiri sudah tidak layak dipakai.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memasukkan persen ke tabel kai-kuadrat.',
      kenapa: 'Statistiknya bergantung pada jumlah orang. 60 persen dari 10 orang berbeda bobotnya dengan 60 persen dari 1000.',
      benar: 'Selalu masukkan **banyaknya**, bukan persennya.'
    },
    {
      salah: 'Berkata "ada peluang 95 persen nilainya di antara 49 dan 59".',
      kenapa: 'Nilai sebenarnya tetap. Yang berubah-ubah adalah selangnya.',
      benar: 'Katakan "dengan cara ini, 95 persen selang akan memuat nilai sebenarnya".'
    },
    {
      salah: 'Menyimpulkan sebab-akibat dari kai-kuadrat.',
      kenapa: 'Bisa ada faktor ketiga, misalnya umur, yang memengaruhi keduanya.',
      benar: 'Tulis "berhubungan". Sebab-akibat membutuhkan percobaan terkendali.'
    }
  ],
  analogi: `Menebak jumlah permen di stoples.

"Tepat 312" terdengar pintar, tetapi hampir pasti salah. "Antara 280 dan 340" lebih jujur dan lebih berguna. Dan kalau permen merahnya jauh lebih banyak daripada yang seharusnya dari campuran yang rata, kamu curiga ada yang memilih-milih saat mengisinya. Itulah **kai-kuadrat**.`,
  latihan: [
    'Dari 200 pengguna, 130 menyelesaikan pendaftaran. Hitung selang kepercayaan 95 persennya.',
    'Berapa responden yang dibutuhkan supaya margin galatnya 5 persen, dengan anggapan p = 0,5?',
    'Hitung frekuensi harapan dan χ² untuk tabel [[30, 20], [20, 30]]. Apakah ada hubungan pada taraf 5 persen?',
    'Berapa derajat bebas tabel 3 × 4?',
    'Dua versi halaman punya selang konversi 4 sampai 6 persen dan 5 sampai 8 persen. Bolehkah kamu langsung menyebut versi kedua lebih baik? Jelaskan.'
  ],
  kunci: [
    {
      petunjuk: 'Proporsinya 130/200. Pakai p ± 1,96 × √(p(1 − p)/n).',
      jawab: `1. p = 130/200 = **0,65**
2. Galat baku = √(0,65 × 0,35 / 200) = √0,0011375 = 0,0337
3. Margin = 1,96 × 0,0337 = 0,0661

Selangnya **58,4 sampai 71,6 persen**.`,
      bahasa: 'python',
      kode: `import math

n, p = 200, 130 / 200
g = 1.96 * math.sqrt(p * (1 - p) / n)
print(f"rumus biasa : {p - g:.1%} sampai {p + g:.1%}")
z = 1.96
tengah = (p + z * z / (2 * n)) / (1 + z * z / n)
lebar = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n)
print(f"Wilson      : {tengah - lebar:.1%} sampai {tengah + lebar:.1%}")`,
      keluaran: `rumus biasa : 58.4% sampai 71.6%
Wilson      : 58.2% sampai 71.3%`,
      catatan: `Batas bawahnya di atas 50 persen, jadi kamu boleh berkata bahwa sebagian besar pengguna menyelesaikan pendaftaran.

Selang Wilson hampir sama karena n cukup besar dan p tidak dekat 0 atau 1.`
    },
    {
      petunjuk: 'Balik rumus marginnya: n = 1,96² × p(1 − p) / margin².',
      jawab: `n = 1,96² × 0,5 × 0,5 / 0,05² = 3,8416 × 0,25 / 0,0025 = 384,16

Bulatkan **ke atas**: **385 responden**. Dengan 384 orang, marginnya masih sedikit di atas 5 persen.

p = 0,5 dipilih karena p(1 − p) paling besar di sana. Kalau kenyataannya p = 0,2, marginnya malah lebih kecil dari 5 persen. Jadi 385 aman untuk semua kemungkinan.

385 adalah jumlah yang **menjawab**. Kalau biasanya hanya separuh orang yang membalas, sebarkan ke sekitar 770 orang.`
    },
    {
      petunjuk: 'Semua baris dan kolom berjumlah 50. Jadi frekuensi harapannya sama di keempat kotak.',
      jawab: `1. Frekuensi harapan: 50 × 50 / 100 = **25** di setiap kotak.
2. Setiap kotak menyimpang 5, sehingga menyumbang 5² / 25 = 1.
3. χ² = 1 + 1 + 1 + 1 = **4**.
4. Derajat bebas (2 − 1)(2 − 1) = 1, dengan nilai kritis 3,841.

Karena 4 > 3,841, H₀ **ditolak**: ada hubungan pada taraf 5 persen.`,
      bahasa: 'python',
      kode: `import math

T = [[30, 20], [20, 30]]
baris, kolom = [sum(b) for b in T], [sum(k) for k in zip(*T)]
E = [[b * k / sum(baris) for k in kolom] for b in baris]
chi = sum((o - e) ** 2 / e for bo, be in zip(T, E) for o, e in zip(bo, be))
print("harapan:", E, " kai-kuadrat:", chi)
print(f"nilai p: {math.erfc(math.sqrt(chi / 2)):.4f}")`,
      keluaran: `harapan: [[25.0, 25.0], [25.0, 25.0]]  kai-kuadrat: 4.0
nilai p: 0.0455`,
      catatan: 'Nilai p-nya 0,0455, jadi hanya **tipis** di bawah 5 persen. Kalau satu orang saja berpindah kotak, keputusannya bisa berubah. Sebutkan nilai p-nya, jangan hanya menulis "ada hubungan".'
    },
    {
      petunjuk: 'Rumusnya (baris − 1) × (kolom − 1).',
      jawab: `(3 − 1) × (4 − 1) = 2 × 3 = **6**.

**Artinya:** kalau jumlah setiap baris dan kolom sudah ditetapkan, hanya 6 kotak yang bebas diisi. Enam kotak sisanya bisa dihitung dari jumlahnya.

Coba gambarkan: isi dua baris pertama, masing-masing di tiga kolom pertama. Kolom keempat di kedua baris itu langsung pasti, lalu seluruh baris ketiga juga pasti.

Nilai kritis untuk 6 derajat bebas pada taraf 5 persen adalah 12,592.`
    },
    {
      petunjuk: 'Kedua selangnya bertumpang tindih di 5 sampai 6 persen. Tetapi yang perlu diperiksa adalah selisihnya.',
      jawab: `**Belum boleh.** Nilai seperti 5,5 persen masih mungkin untuk kedua versi.

Tetapi selang yang bertumpang tindih juga **tidak membuktikan** keduanya sama. Cara yang benar adalah menghitung selang untuk **selisihnya**.`,
      bahasa: 'python',
      kode: `import math

p1, m1 = 0.05, 0.01             # 4 sampai 6 persen
p2, m2 = 0.065, 0.015           # 5 sampai 8 persen
selisih, margin = p2 - p1, math.sqrt(m1 ** 2 + m2 ** 2)
print(f"selisih {selisih:.1%}, selang {selisih - margin:+.1%} sampai {selisih + margin:+.1%}")`,
      keluaran: 'selisih 1.5%, selang -0.3% sampai +3.3%',
      catatan: `Selang selisihnya masih memuat **nol**, jadi datanya belum cukup untuk menyebut versi kedua lebih baik.

Marginnya digabung dengan akar jumlah kuadrat, bukan dijumlahkan, karena kedua kesalahannya saling bebas. Itu juga alasan dua selang bisa sedikit bertumpang tindih, padahal selisihnya tetap signifikan.

Langkah berikutnya: tambah jumlah pengunjung yang sudah direncanakan sejak awal, lalu hitung lagi.`
    }
  ]
});
