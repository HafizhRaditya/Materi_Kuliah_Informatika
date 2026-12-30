/* ============================================================
   uji-siskom.js — materi Uji Kualitas Sistem Komputer
   (Teknik Komputer semester 4)

   Mata kuliah ini TIDAK ada di Informatika. Pengujian perangkat
   LUNAK sudah ditulis di ukpl.js; di sini yang diuji adalah
   perangkat keras dan gabungan keduanya. Pokok bahasannya
   mengikuti silabus Teknik Komputer Undip (2020 dan 2024),
   dengan rujukan:

     - O'Connor & Kleyner, "Practical Reliability Engineering"
     - IEEE 1149.1 (boundary scan)
     - Keluarga standar IEC 60068 (uji lingkungan), IEC 61000
       (kekebalan elektromagnetik), dan IEC 60529 (kode IP)
     - ISO 2859-1 (pengambilan sampel penerimaan)

   Isi standar hanya diringkas dengan kata-kata sendiri. Untuk
   sertifikasi sungguhan, bacalah dokumen resminya.
   Bagian proyek yang belum pernah dikerjakan ditulis apa adanya
   sebagai percobaan untuk catatan ini.
   ============================================================ */

TOPICS.push({
  id: 'uji-andal',
  judul: 'Keandalan Perangkat: MTBF, Kurva Bak Mandi & Weibull',
  kategori: 'uji-siskom',
  tag: ['keandalan', 'MTBF', 'kurva bak mandi', 'Weibull', 'laju gagal', 'redundansi', 'ketersediaan', 'uji dipercepat'],
  ringkas: 'MTBF satu juta jam bukan berarti alatmu hidup 114 tahun. Artinya jauh lebih menarik daripada itu.',

  fungsi: `**Meramalkan berapa banyak alat yang akan rusak, kapan, dan apa yang bisa dilakukan sebelum itu terjadi.**

Terpakai di:

- **Garansi**: berapa lama yang tidak merugikan?
- **Pusat data**: berapa disk cadangan yang harus disimpan?
- **Alat medis dan kendaraan**
- **Memilih komponen** dari lembar datanya`,

  feynman: {
    inti: `Sebuah harddisk ditulis "MTBF 1.000.000 jam". Itu 114 tahun. Apakah ia akan hidup selama itu? Tentu tidak. Piringannya aus dalam sekitar lima tahun.

Angka itu berarti: kalau kamu menjalankan **1.000 disk** bersama-sama, kira-kira satu akan rusak setiap 1.000 jam. Ini pernyataan tentang **kerumunan**, bukan tentang satu disk.

Bandingkan dengan manusia berumur 25 tahun. Dari 1.000 orang, sekitar satu meninggal setiap tahun. "MTBF"-nya 1.000 tahun. Tetapi tidak ada yang hidup 1.000 tahun, karena nanti ada **masa tua**.

Karena itu umur alat digambar seperti **bak mandi**: banyak yang gagal di awal (cacat pabrik), sedikit di tengah, lalu banyak lagi di akhir (aus).`,
    istilah: [
      { awam: 'rata-rata waktu antar-kerusakan', teknis: 'MTBF' },
      { awam: 'kemungkinan masih hidup sampai waktu t', teknis: 'keandalan R(t)' },
      { awam: 'gagal di awal, tenang, lalu aus', teknis: 'kurva bak mandi' },
      { awam: 'bagian waktu saat alat siap dipakai', teknis: 'ketersediaan' },
      { awam: 'menyiksa alat supaya cepat menua', teknis: 'uji dipercepat' }
    ],
    uji: [
      'Kenapa MTBF tidak sama dengan umur?',
      'Kenapa alat baru dijalankan beberapa jam sebelum dikirim?',
      'Kenapa dua catu daya tidak membuatnya dua kali lebih andal saja?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung peluang alat selamat selama garansi, jumlah suku cadang, dan umur dari uji dipercepat.',
    alat: ['Lembar data komponen', 'Python', 'Catatan kerusakan (kalau ada)'],
    langkah: [
      { judul: 'Kumpulkan laju gagalnya', isi: 'Dari lembar data, dalam FIT (gagal per 10⁹ jam).' },
      { judul: 'Jumlahkan', isi: 'Semua yang harus hidup bersama, lajunya dijumlah.' },
      { judul: 'Hitung R(t)', isi: 'e^(−λt) untuk masa garansi.' },
      { judul: 'Cari yang mendominasi', isi: 'Biasanya kipas, kapasitor elektrolit, dan konektor.' },
      { judul: 'Perbaiki yang itu saja', isi: 'Ganti, gandakan, atau dinginkan.' }
    ],
    cek: [
      'Suhu kerja sebenarnya dipakai, bukan 25 °C',
      'Umur aus diperiksa terpisah dari MTBF',
      'Penyebab bersama (listrik, air) dihitung untuk redundansi'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: dari lembar data ke janji garansi',

  konsep: `
**Rumus dasar** (laju gagal tetap λ)

- \`R(t) = e^(−λt)\`
- \`MTBF = 1/λ\`. Pada t = MTBF, yang masih hidup hanya **37%**
- 1 FIT = 1 gagal per 10⁹ jam

**Susunan**

| Susunan | Keandalan |
|---|---|
| Seri (semua harus hidup) | R₁·R₂·R₃, lajunya dijumlah |
| Paralel (cukup satu) | 1 − (1 − R₁)(1 − R₂) |
| 2 dari 3 | 3R² − 2R³ |

**Ketersediaan** = MTBF/(MTBF + MTTR). MTTR adalah rata-rata waktu perbaikan. Memotong MTTR separuh sama bergunanya dengan melipatgandakan MTBF, dan biasanya lebih murah.

**Weibull**: \`R(t) = e^(−(t/η)^β)\`

| β | Arti | Tindakan |
|---|---|---|
| < 1 | gagal di awal | burn-in, perbaiki pabriknya |
| = 1 | acak | redundansi, suku cadang |
| > 1 | aus | ganti terjadwal sebelum waktunya |

**Suhu** (Arrhenius): \`percepatan = e^(Ea/k · (1/T₁ − 1/T₂))\`. Aturan kasarnya: setiap naik 10 °C, umur kapasitor elektrolit tinggal **separuh**.

**Uji dipercepat**: 1.000 jam pada 105 °C bisa mewakili puluhan ribu jam pada 45 °C, asalkan cara rusaknya **sama**. Kalau pada suhu tinggi plastiknya meleleh, ujinya tidak berarti apa-apa.

**Uji tanpa kegagalan**: n alat × t jam tanpa gagal membuktikan, dengan keyakinan 90%, \`MTBF ≥ n·t/2,3\`.

Dasar peluangnya ada di Probabilitas & Statistika. Penerapannya pada server ada di Organisasi & Arsitektur Komputer.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`import math
K = 8.617e-5                                              # eV per kelvin

def laju(fit, c, Ea=0.7, acuan=55):
    """Laju gagal pada suhu c, dari nilai FIT yang diukur di suhu acuan"""
    percepatan = math.exp(Ea / K * (1 / (acuan + 273) - 1 / (c + 273)))
    return fit * percepatan * 1e-9                          # gagal per jam

def selamat(daftar, c, jam):
    total = sum(n * laju(f, c) for f, n in daftar)          # seri: lajunya dijumlahkan
    return math.exp(-total * jam)`,
      penjelasan: `
Lembar data memberi angka pada satu suhu acuan, sering 55 °C. Alatmu mungkin berada di kotak hitam di bawah matahari. \`percepatan\` menerjemahkannya.

Satu baris \`sum\` menyimpan pelajaran yang penting: seratus komponen yang "sangat andal" tetap menjumlahkan lajunya. Alat dengan 300 sambungan konektor lebih rapuh daripada yang 30, sebagus apa pun mereknya.

Hasilnya **bukan** kebenaran. Ini alat pembanding: apakah rancangan A lebih baik daripada B, dan bagian mana yang harus diganti dulu.
`
    }
  ],

  kode: {
    python: String.raw`# MTBF yang disalahpahami, menjumlah laju gagal, redundansi, uji dipercepat, dan membaca Weibull
import math, random
random.seed(4)
K = 8.617e-5
print("1) Disk dengan MTBF 1.000.000 jam")
for th in (1, 5, 10): print(f"   dipakai {th:>2} tahun: {1 - math.exp(-th * 8760 / 1e6):.1%} rusak (kalau tidak pernah aus)")
print(f"   dari 200 disk: sekitar {200 * 8760 / 1e6:.1f} rusak setiap tahun")

def laju(f, c, Ea=0.7, a=55): return f * math.exp(Ea / K * (1 / (a + 273) - 1 / (c + 273))) * 1e-9
ALAT = {"mikrokontroler": (10, 1), "regulator": (15, 1), "kapasitor elektrolit": (120, 2), "kapasitor keramik": (1, 40), "hambatan": (0.5, 60), "konektor": (25, 4), "modul radio": (60, 1)}
print("\n2) Alat IoT, garansi 2 tahun")
for c in (30, 55, 70):
    t = sum(n * laju(f, c) for f, n in ALAT.values()); print(f"   suhu {c} C: MTBF {1 / t / 8760:7.0f} tahun, rusak selama garansi {1 - math.exp(-t * 17520):.2%}")
t = sum(n * f for f, n in ALAT.values()); print("   penyumbang terbesar:", ", ".join(f"{k} {n * f / t:.0%}" for k, (f, n) in sorted(ALAT.items(), key=lambda v: -v[1][0] * v[1][1])[:3]))

print("\n3) Catu daya server: MTBF 50.000 jam")
def sedia(n, mttr, bersama=0.0):
    u = mttr / (50000 + mttr); return 1 - (u if n == 1 else u * u + bersama * u)
for nama, a in (("satu, diperbaiki 48 jam", sedia(1, 48)), ("satu, cadangan siap 2 jam", sedia(1, 2)), ("dua, diperbaiki 48 jam", sedia(2, 48)), ("dua, tetapi 5% sebabnya sama", sedia(2, 48, 0.05))):
    print(f"   {nama:<30} mati {(1 - a) * 8760 * 60:8.2f} menit per tahun")

print("\n4) Uji dipercepat: 1.000 jam di 105 C mewakili berapa lama di ...")
for c in (25, 45, 65): print(f"   {c} C: {1000 * math.exp(0.7 / K * (1 / (c + 273) - 1 / 378)) / 8760:6.1f} tahun")

def weibull(d):
    x = [math.log(v) for v in sorted(d)]; n = len(x); y = [math.log(-math.log(1 - (i + .7) / (n + .4))) for i in range(n)]
    mx, my = sum(x) / n, sum(y) / n; b = sum((p - mx) * (q - my) for p, q in zip(x, y)) / sum((p - mx) ** 2 for p in x)
    return b, math.exp(mx - my / b)
print("\n5) Membaca cara rusak dari catatan 25 alat")
for nama, b, e in (("papan baru", 0.6, 3000), ("lampu indikator", 1.0, 20000), ("kipas", 3.5, 30000)):
    B, H = weibull([random.weibullvariate(e, b) for _ in range(25)])
    print(f"   {nama:<16} beta {B:.1f}, umur khas {H:6.0f} jam -> {'gagal di awal: burn-in' if B < .85 else 'aus: ganti terjadwal' if B > 1.5 else 'acak: siapkan cadangan'}")`
  },

  output: `1) Disk dengan MTBF 1.000.000 jam
   dipakai  1 tahun: 0.9% rusak (kalau tidak pernah aus)
   dipakai  5 tahun: 4.3% rusak (kalau tidak pernah aus)
   dipakai 10 tahun: 8.4% rusak (kalau tidak pernah aus)
   dari 200 disk: sekitar 1.8 rusak setiap tahun

2) Alat IoT, garansi 2 tahun
   suhu 30 C: MTBF    1780 tahun, rusak selama garansi 0.11%
   suhu 55 C: MTBF     231 tahun, rusak selama garansi 0.86%
   suhu 70 C: MTBF      78 tahun, rusak selama garansi 2.53%
   penyumbang terbesar: kapasitor elektrolit 48%, konektor 20%, modul radio 12%

3) Catu daya server: MTBF 50.000 jam
   satu, diperbaiki 48 jam        mati   504.09 menit per tahun
   satu, cadangan siap 2 jam      mati    21.02 menit per tahun
   dua, diperbaiki 48 jam         mati     0.48 menit per tahun
   dua, tetapi 5% sebabnya sama   mati    25.69 menit per tahun

4) Uji dipercepat: 1.000 jam di 105 C mewakili berapa lama di ...
   25 C:   36.6 tahun
   45 C:    6.6 tahun
   65 C:    1.5 tahun

5) Membaca cara rusak dari catatan 25 alat
   papan baru       beta 0.6, umur khas   2902 jam -> gagal di awal: burn-in
   lampu indikator  beta 1.0, umur khas  19534 jam -> acak: siapkan cadangan
   kipas            beta 3.7, umur khas  27660 jam -> aus: ganti terjadwal`,

  proyek: [
    {
      nama: 'Empat kali mati mendadak (diagnosis laptop, Oktober 2026)',
      isi: `Laptopku pernah mati sendiri **empat kali**. Pertanyaan pertama yang benar bukan "komponen apa yang rusak?", melainkan "pola rusaknya seperti apa?".

Kalau kejadiannya makin sering, itu tanda **aus** (β > 1): baterai yang menua, pasta termal yang mengering, kipas yang seret. Kalau jaraknya acak, curigai sesuatu dari luar, seperti listrik atau driver. Empat kejadian terlalu sedikit untuk menghitung β, tetapi cukup untuk mencatat **waktu, beban, dan suhu** setiap kali.

Itu sebabnya aku membuat skrip pemantau. Kesehatan baterainya terbaca sekitar 61%, dengan penunjuk yang kurang bisa dipercaya. Baterai yang aus adalah tersangka yang masuk akal, tetapi tetap tersangka sampai ada catatan yang membuktikannya. Menebak lalu mengganti satu per satu adalah cara termahal untuk memperbaiki apa pun.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Membaca MTBF sebagai umur.', kenapa: 'Berlaku hanya di dasar bak mandi.', benar: 'Cari "service life" atau β-nya.' },
    { salah: 'Menganggap dua yang sejajar tidak mungkin mati bersama.', kenapa: 'Banjir, petir, dan firmware yang sama mengenai keduanya.', benar: 'Hitung penyebab bersama, dan pisahkan sumbernya.' },
    { salah: 'Uji dipercepat pada suhu yang melelehkan bahannya.', kenapa: 'Cara rusaknya berbeda dari kenyataan.', benar: 'Periksa sisa alat yang rusak.' },
    { salah: 'Mengabaikan MTTR.', kenapa: 'Suku cadang yang datang dua minggu mengalahkan MTBF terbaik.', benar: 'Simpan cadangannya.' }
  ],

  analogi: `Bayangkan **satu kelas anak SD**.

Setiap minggu ada satu pensil yang hilang dari 30 anak. "MTBF pensil" adalah 30 minggu. Tetapi tidak ada pensil yang bertahan sampai 30 minggu, karena sudah habis diraut dalam 10 minggu.

Angka pertama berguna untuk **bu guru** yang harus menyediakan cadangan. Angka kedua berguna untuk **setiap anak**. Jangan menukar keduanya.`,

  latihan: [
    'Lampu dengan λ = 2 × 10⁻⁵ per jam. Berapa peluang hidup selama 10.000 jam?',
    'Tiga bagian seri dengan keandalan 0,99; 0,95; dan 0,98. Berapa totalnya? Bagian mana yang diperbaiki dulu, dan menjadi berapa kalau digandakan?',
    'Kamu ingin membuktikan MTBF 50.000 jam dengan keyakinan 90%, dan punya 40 alat. Berapa lama ujinya tanpa ada yang gagal?',
    'Tulis simulasi penggantian terjadwal: ganti kipas setiap N jam atau tunggu rusak. Cari N termurah.',
    'Data pemakaian: kebanyakan alat yang kembali rusak di 30 hari pertama, dan sisanya hampir tidak pernah. Apa yang kamu usulkan kepada pabrik dan bagian garansi?'
  ],
  kunci: [
    {
      petunjuk: 'R = e^(−λt).',
      jawab: 'e^(−0,2) = **0,819**. Sekitar 18% sudah mati.'
    },
    {
      petunjuk: 'Kalikan semuanya. Lihat yang paling kecil.',
      jawab: `0,99 × 0,95 × 0,98 = **0,922**

Bagian 0,95 yang terlemah. Digandakan: 1 − 0,05² = 0,9975

Total baru: 0,99 × 0,9975 × 0,98 = **0,968**

Menggandakan bagian 0,99 hanya memberi 0,931. Memperbaiki bagian yang salah membuang uang.`
    },
    {
      petunjuk: 'n·t/2,3 ≥ 50.000.',
      jawab: `t ≥ 50.000 × 2,3/40 = **2.875 jam**, sekitar empat bulan

Karena itu orang menaikkan suhunya. Dengan percepatan 10 kali, ujinya selesai dalam 12 hari.`
    },
    {
      petunjuk: 'Bandingkan biaya per jam untuk beberapa N.',
      bahasa: 'python',
      kode: `import random
def biaya(N, terencana=50, mendadak=600, beta=3.5, eta=30000, jam=3_000_000):
    random.seed(1); t = uang = rusak = 0
    while t < jam:
        umur = random.weibullvariate(eta, beta)
        if umur < N: t += umur; uang += mendadak; rusak += 1
        else: t += N; uang += terencana
    return uang / t * 8760, rusak
hasil = {N: biaya(N) for N in (6000, 9000, 12000, 15000, 20000, 30000, 10**9)}
for N, (b, r) in hasil.items(): print(f"{'tunggu rusak' if N == 10**9 else f'ganti tiap {N:,} jam':<24} Rp{b * 1000:8,.0f} per tahun, {r:>3} kali mendadak")
print("termurah:", min(hasil, key=lambda n: hasil[n][0]), "jam")
b1 = biaya(12000, beta=1.0)[0]; b2 = biaya(10**9, beta=1.0)[0]
print(f"kalau rusaknya acak (beta 1): terjadwal {b1 * 1000:,.0f}, tunggu rusak {b2 * 1000:,.0f} -> terjadwal {'berguna' if b1 < b2 else 'TIDAK berguna'}")`,
      keluaran: `ganti tiap 6,000 jam     Rp  74,624 per tahun,   1 kali mendadak
ganti tiap 9,000 jam     Rp  58,421 per tahun,   6 kali mendadak
ganti tiap 12,000 jam    Rp  67,415 per tahun,  19 kali mendadak
ganti tiap 15,000 jam    Rp  67,063 per tahun,  23 kali mendadak
ganti tiap 20,000 jam    Rp  79,454 per tahun,  35 kali mendadak
ganti tiap 30,000 jam    Rp 142,662 per tahun,  78 kali mendadak
tunggu rusak             Rp 194,559 per tahun, 112 kali mendadak
termurah: 9000 jam
kalau rusaknya acak (beta 1): terjadwal 220,097, tunggu rusak 172,488 -> terjadwal TIDAK berguna`,
      catatan: 'Baris terakhir adalah pelajaran utamanya. Mengganti komponen yang rusaknya **acak** hanya membuang uang, karena yang baru sama rapuhnya dengan yang lama. Penggantian terjadwal hanya masuk akal untuk yang aus.'
    },
    {
      petunjuk: 'Lihat bentuk bak mandinya. Bagian mana ini?',
      jawab: `Ini **gagal di awal** (β < 1): cacat pembuatan, bukan rancangan.

**Kepada pabrik**: lakukan *burn-in* beberapa jam pada suhu tinggi sebelum dikirim, supaya yang lemah gagal di pabrik. Lalu bedah yang kembali: solder dingin, komponen terbalik, atau kerusakan statis? Burn-in hanya menyaring. Yang menyembuhkan adalah memperbaiki prosesnya.

**Kepada bagian garansi**: permudah penukaran di 30 hari pertama. Setelah itu garansinya bisa diperpanjang dengan biaya kecil, karena alat yang selamat jarang rusak. Garansi dua tahun mungkin hampir semurah garansi enam bulan, dan jauh lebih menarik bagi pembeli.`
    }
  ]
});

TOPICS.push({
  id: 'uji-papan',
  judul: 'Menguji Papan Sirkuit: Titik Uji, Boundary Scan & Burn-in',
  kategori: 'uji-siskom',
  tag: ['uji papan', 'titik uji', 'ICT', 'flying probe', 'boundary scan', 'JTAG', 'AOI', 'cakupan uji', 'burn-in'],
  ringkas: 'Papan berisi 500 komponen dan 2.000 titik solder. Satu yang salah cukup untuk mematikannya. Bagaimana menemukannya dalam semenit?',

  fungsi: `**Menemukan kesalahan pembuatan sebelum sampai ke pembeli, dan menunjukkan letaknya.**

Terpakai di:

- **Pabrik elektronik**: setiap papan yang lewat
- **Perbaikan**: mencari jalur yang putus
- **Prototipe**: "kodenya atau papannya yang salah?"
- **Memuat firmware** pertama kali`,

  feynman: {
    inti: `Kesalahan paling umum pada papan baru membosankan: solder yang tidak menempel, solder yang menyambung dua kaki, komponen terbalik, nilai yang tertukar. Jarang chip-nya yang rusak.

Ada beberapa cara mencarinya, dari yang murah:

- **Dilihat**: kamera membandingkan dengan gambar yang benar
- **Ditusuk**: puluhan jarum menyentuh titik uji, mengukur setiap komponen
- **Ditanyai**: chip-nya sendiri diminta memeriksa kakinya

Yang ketiga paling cerdik. Kaki chip modern ada di **bawah** badannya. Tidak bisa dilihat dan tidak bisa ditusuk. Jadi pabrik chip menaruh pintu kecil di setiap kaki. Lewat empat kabel, kamu bisa berkata: "kaki 17, kirim angka 1", lalu bertanya kepada chip tetangga: "apakah kamu menerimanya?" Itulah **boundary scan**.`,
    istilah: [
      { awam: 'titik logam untuk jarum uji', teknis: 'test point' },
      { awam: 'alas penuh jarum untuk satu jenis papan', teknis: 'ICT (bed of nails)' },
      { awam: 'kamera yang memeriksa solder', teknis: 'AOI' },
      { awam: 'pintu uji di setiap kaki chip', teknis: 'boundary scan (JTAG)' },
      { awam: 'persentase kesalahan yang bisa ditemukan', teknis: 'cakupan uji' }
    ],
    uji: [
      'Kenapa uji fungsi saja tidak cukup untuk produksi?',
      'Kenapa titik uji harus direncanakan saat menggambar papan?',
      'Kenapa JTAG yang terbuka berbahaya di produk jadi?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun urutan uji papan, menghitung cakupannya, dan memilih cara yang sesuai dengan jumlah produksi.',
    alat: ['Papan rakitan sendiri', 'Multimeter', 'Kaca pembesar', 'Python'],
    langkah: [
      { judul: 'Lihat dulu', isi: 'Kutub, arah chip, solder yang bersambung. Tanpa listrik.' },
      { judul: 'Ukur hambatan jalur daya', isi: 'VCC ke GND. Mendekati nol berarti ada hubung singkat.' },
      { judul: 'Nyalakan dengan arus dibatasi', isi: 'Bandingkan dengan arus yang seharusnya.' },
      { judul: 'Ukur setiap tegangan', isi: '3,3 V, 1,8 V, sebelum memasang apa pun.' },
      { judul: 'Muat program uji', isi: 'Bukan program aslinya. Nyalakan setiap keluaran, baca setiap masukan.' }
    ],
    cek: [
      'Setiap papan punya nomor seri dan catatan hasilnya',
      'Alasan gagal dicatat, bukan hanya "gagal"',
      'Pintu debug dikunci sebelum dikirim'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: menguji seribu jalur dengan sepuluh pola',

  konsep: `
**Alur di pabrik**

\`cetak pasta solder → periksa pasta (SPI) → pasang komponen → oven → AOI → sinar X (untuk BGA) → ICT atau flying probe → isi firmware → uji fungsi → burn-in\`

Biaya menemukan satu kesalahan naik kira-kira **sepuluh kali** di setiap tahap berikutnya.

**Perbandingan**

| Cara | Menemukan | Biaya awal | Waktu |
|---|---|---|---|
| AOI | bentuk solder, komponen hilang | sedang | detik |
| ICT (alas jarum) | nilai, hubung singkat, putus | tinggi, khusus satu papan | detik |
| Flying probe | sama | hampir nol | menit |
| Boundary scan | sambungan antar-chip, BGA | rendah | detik |
| Uji fungsi | "bekerja atau tidak" | sedang | menit |

Kira-kira: di bawah 1.000 papan pakai flying probe, di atasnya baru alas jarum.

**Boundary scan (IEEE 1149.1)**: empat kabel TCK, TMS, TDI, dan TDO. Semua chip dirangkai menjadi satu rantai. Dengan pola yang tepat, n jalur bisa diuji dengan sekitar \`log₂(n + 2)\` pola: beri setiap jalur **nomor biner** yang unik.

**Cakupan** = kesalahan yang bisa ditemukan / semua kesalahan yang mungkin. Hitung per jenis: ada/tidak, benar/terbalik, nilai, dan sambungan.

**Hasil (yield)**: kalau setiap titik solder gagal dengan peluang 50 per juta, papan dengan 2.000 titik berhasil \`0,99995²⁰⁰⁰ = 90%\`. Dalam jumlah besar, kualitas sambungan mengalahkan segalanya.

**Papan yang lolos tetapi buruk** (*test escape*): \`Y^(1 − cakupan)\`. Yield 90% dan cakupan 95% meloloskan 0,5% papan cacat.

**Rancang supaya bisa diuji**: titik uji di setiap jalur daya dan reset, konektor JTAG, LED status, dan mode uji di firmware.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def pola(n):
    """Nomor biner untuk setiap jalur, dimulai dari 1 supaya tidak ada yang semuanya 0"""
    bit = (n + 1).bit_length()
    return [[(i + 1) >> b & 1 for i in range(n)] for b in range(bit)]

def baca(kirim, sambung, putus):
    h = kirim[:]
    for a, b in sambung: h[a] = h[b] = kirim[a] & kirim[b]     # dua jalur tersambung: 0 menang
    for i in putus: h[i] = 1                                     # tidak terhubung: terbaca 1
    return h`,
      penjelasan: `
Cara polos: nyalakan satu jalur setiap kali dan lihat yang lain. Seribu jalur, seribu pola.

Cara cerdik: beri setiap jalur **nomor**, lalu kirim nomor itu bit demi bit di semua jalur sekaligus. Di ujung sana, setiap jalur harus menerima nomornya sendiri. Kalau jalur 5 menerima nomor lain, ada yang salah, dan nomor yang diterima memberi petunjuk tersambung dengan siapa.

Nomor 0 dan nomor yang semuanya 1 tidak dipakai, karena sama dengan tampilan jalur yang mati. Karena itulah rumusnya n + 2.
`
    }
  ],

  kode: {
    python: String.raw`# Yield, cakupan, memilih alat uji, boundary scan, dan pengukuran komponen dengan toleransi
import math, random
random.seed(21)
print("1) Peluang satu papan lolos tanpa cacat")
for titik in (200, 2000, 8000):
    print(f"   {titik:>5} titik solder: " + "  ".join(f"{p} ppm: {(1 - p / 1e6) ** titik:.1%}" for p in (10, 50, 200)))

print("\n2) Dari 10.000 papan (yield 90%), berapa cacat yang sampai ke pembeli?")
for c in (0.5, 0.8, 0.95, 0.99): print(f"   cakupan {c:.0%}: {10000 * (1 - 0.9 ** (1 - c)):5.0f} papan")

print("\n3) Alas jarum Rp45 juta + 20 detik, atau flying probe 6 menit per papan? (Rp150.000 per jam mesin)")
for n in (100, 1000, 5000):
    a, b = 45e6 + n * 20 / 3600 * 150e3, n * 6 / 60 * 150e3; print(f"   {n:>5} papan: jarum Rp{a / n:8,.0f}, terbang Rp{b / n:7,.0f} per papan -> {'jarum' if a < b else 'terbang'}")

def pola(n): return [[(i + 1) >> b & 1 for i in range(n)] for b in range((n + 1).bit_length())]
def baca(k, sambung, putus):
    h = k[:]
    for a, b in sambung: h[a] = h[b] = k[a] & k[b]
    for i in putus: h[i] = 1
    return h
n = 1000; sambung, putus = [(41, 87), (500, 501)], [250]
P = pola(n); B = [baca(k, sambung, putus) for k in P]
no = [sum(B[b][i] << b for b in range(len(P))) for i in range(n)]
print(f"\n4) Boundary scan {n} jalur dengan {len(P)} pola")
grup = {}
for i, v in enumerate(no):
    if v != i + 1: grup.setdefault(v, []).append(i)
for v, g in grup.items(): print(f"   jalur {g} menerima nomor {v}" + (" -> putus" if v == (1 << len(P)) - 1 else ""))
tersangka = [i for i in range(n) if any(set(g) and v == i + 1 for v, g in grup.items())]
print("   jalur yang nomornya kebetulan sama dengan hasil salah:", tersangka, "-> perlu pola pembalik")
P2 = P + [[1 - x for x in k] for k in P]; B2 = [baca(k, sambung, putus) for k in P2]
salah = [i for i in range(n) if any(B2[k][i] != P2[k][i] for k in range(len(P2)))]
print(f"   dengan pola + kebalikannya ({len(P2)} pola) yang salah pasti: {salah}")

print("\n5) Hambatan 10k 5% diukur alat berketelitian 1%: batas lulus 9.500-10.500")
def lempar(batas, m=100000):
    buang = lolos = 0
    for _ in range(m):
        r = random.gauss(10000, 220); u = r * random.gauss(1, 0.005); baik = 9500 <= r <= 10500; lulus = 9500 + batas <= u <= 10500 - batas
        buang += baik and not lulus; lolos += lulus and not baik
    return buang / m, lolos / m
for b in (0, 100): x, y = lempar(b); print(f"   batas dipersempit {b:>3} ohm: barang baik terbuang {x:.2%}, barang buruk lolos {y:.2%}")`
  },

  output: `1) Peluang satu papan lolos tanpa cacat
     200 titik solder: 10 ppm: 99.8%  50 ppm: 99.0%  200 ppm: 96.1%
    2000 titik solder: 10 ppm: 98.0%  50 ppm: 90.5%  200 ppm: 67.0%
    8000 titik solder: 10 ppm: 92.3%  50 ppm: 67.0%  200 ppm: 20.2%

2) Dari 10.000 papan (yield 90%), berapa cacat yang sampai ke pembeli?
   cakupan 50%:   513 papan
   cakupan 80%:   209 papan
   cakupan 95%:    53 papan
   cakupan 99%:    11 papan

3) Alas jarum Rp45 juta + 20 detik, atau flying probe 6 menit per papan? (Rp150.000 per jam mesin)
     100 papan: jarum Rp 450,833, terbang Rp 15,000 per papan -> terbang
    1000 papan: jarum Rp  45,833, terbang Rp 15,000 per papan -> terbang
    5000 papan: jarum Rp   9,833, terbang Rp 15,000 per papan -> jarum

4) Boundary scan 1000 jalur dengan 10 pola
   jalur [41, 87] menerima nomor 8
   jalur [250] menerima nomor 1023 -> putus
   jalur [500, 501] menerima nomor 500
   jalur yang nomornya kebetulan sama dengan hasil salah: [7, 499] -> perlu pola pembalik
   dengan pola + kebalikannya (20 pola) yang salah pasti: [41, 87, 250, 500, 501]

5) Hambatan 10k 5% diukur alat berketelitian 1%: batas lulus 9.500-10.500
   batas dipersempit   0 ohm: barang baik terbuang 0.83%, barang buruk lolos 0.43%
   batas dipersempit 100 ohm: barang baik terbuang 5.28%, barang buruk lolos 0.02%`,

  proyek: [
    {
      nama: 'Memeriksa dari yang murah dulu (diagnosis laptop, Oktober 2026)',
      isi: `Saat memeriksa laptop yang mati mendadak, aku mulai dari yang bisa dibaca tanpa membuka apa pun: catatan kejadian Windows, suhu, daya, dan kesehatan baterai.

Itu urutan yang sama dengan pabrik papan: AOI (melihat) sebelum ICT (menusuk) sebelum uji fungsi. Bukan karena yang murah lebih teliti, melainkan karena ia **menyingkirkan banyak tersangka dengan sedikit usaha**.

Satu temuan membuktikan pentingnya mencurigai **alat ukurnya**. Kolom suhu ACPI macet di 96,1 °C selama 550 baris. Kalau aku percaya begitu saja, kesimpulannya "laptop kepanasan". Pabrik menguji alas jarumnya setiap pagi dengan **papan emas** yang diketahui baik dan papan yang sengaja dirusak. Alat uji yang tidak pernah berkata "gagal" sama berbahayanya dengan yang tidak ada.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menyalakan papan baru tanpa pembatas arus.', kenapa: 'Satu hubung singkat membakar lima komponen.', benar: 'Batasi arus, dan ukur hambatannya dulu.' },
    { salah: 'Hanya memakai uji fungsi.', kenapa: 'Tahu ada yang salah, tidak tahu di mana.', benar: 'Gabungkan dengan uji sambungan.' },
    { salah: 'Lupa memberi titik uji.', kenapa: 'Menyolder kabel ke kaki 0,5 mm selama bertahun-tahun.', benar: 'Rencanakan saat menggambar papan.' },
    { salah: 'Membiarkan JTAG terbuka di produk.', kenapa: 'Siapa pun bisa menyalin firmware dan kuncinya.', benar: 'Bakar pengunci setelah uji selesai.' }
  ],

  analogi: `Bayangkan **absen di kelas berisi seribu siswa**.

Memanggil satu per satu butuh seribu panggilan. Sebagai gantinya, beri setiap siswa nomor biner. "Yang bit pertamanya 1, angkat tangan." "Yang bit keduanya 1." Sepuluh pertanyaan, dan guru tahu persis siapa yang tidak ada atau mengangkat tangan orang lain.`,

  latihan: [
    'Papan punya 1.500 titik solder dengan kegagalan 30 ppm. Berapa yield-nya?',
    'Yield 85% dan cakupan 98%. Berapa papan cacat yang lolos dari 5.000?',
    'Berapa pola minimum untuk 250 jalur? Berapa kalau ditambah kebalikannya?',
    'Tulis program yang memilih titik uji paling sedikit supaya semua jalur penting tercakup.',
    'Kamu merakit 50 papan untuk tugas akhir. Susun rencana ujinya: apa yang dilihat, diukur, dan diprogram, berikut perkiraan waktunya.'
  ],
  kunci: [
    {
      petunjuk: '(1 − p)ⁿ.',
      jawab: '(1 − 30×10⁻⁶)¹⁵⁰⁰ = e^(−0,045) = **95,6%**'
    },
    {
      petunjuk: '1 − Y^(1 − c).',
      jawab: `1 − 0,85^0,02 = 0,00325, dikali 5.000 = **16 papan**

Menaikkan cakupan ke 99,5% menurunkannya menjadi 4.`
    },
    {
      petunjuk: '⌈log₂(n + 2)⌉.',
      jawab: `log₂(252) = 7,98, jadi **8 pola**. Dengan kebalikannya **16 pola**.

Waktunya tetap sekejap: rantai 1.000 sel pada 10 MHz butuh 0,1 ms per pola.`
    },
    {
      petunjuk: 'Masalah penutup himpunan. Cara rakus biasanya sudah cukup baik.',
      bahasa: 'python',
      kode: `import random
random.seed(8)
jalur = set(range(60))
titik = {f"TP{i}": set(random.sample(range(60), random.randint(3, 12))) for i in range(40)}
def rakus(butuh, titik):
    sisa, pilih = set(butuh), []
    while sisa:
        t = max(titik, key=lambda k: len(titik[k] & sisa))
        if not titik[t] & sisa: break
        pilih.append(t); sisa -= titik[t]
    return pilih, sisa
p, tak = rakus(jalur, titik)
print(f"{len(p)} titik dari {len(titik)}: {' '.join(p)}")
kum = set()
for i, t in enumerate(p, 1):
    kum |= titik[t]
    if i in (3, 6, len(p)): print(f"  {i:>2} titik pertama mencakup {len(kum) / len(jalur):.0%}")
print("tidak tercakup:", sorted(tak) or "tidak ada", "-> tambahkan titik uji di sini" if tak else "")`,
      keluaran: `14 titik dari 40: TP32 TP15 TP5 TP25 TP12 TP11 TP20 TP2 TP8 TP10 TP17 TP18 TP35 TP39
   3 titik pertama mencakup 50%
   6 titik pertama mencakup 78%
  14 titik pertama mencakup 100%
tidak tercakup: tidak ada`,
      catatan: 'Beberapa titik pertama mencakup sebagian besar jalur, dan sisanya mahal. Kalau tempat di papan terbatas, berhentilah di 90% dan pakai boundary scan untuk sisanya.'
    },
    {
      petunjuk: '50 papan terlalu sedikit untuk alat khusus, terlalu banyak untuk asal-asalan.',
      jawab: `| Tahap | Isi | Waktu per papan |
|---|---|---|
| Lihat | kutub, arah, sambungan, dengan kaca pembesar dan foto acuan | 2 menit |
| Ukur | hambatan daya ke tanah, lalu arus dan tegangan saat menyala | 1 menit |
| Program uji | nyalakan semua keluaran, baca semua masukan, uji memori dan radio | 1 menit |
| Lama | nyala 24 jam bersamaan, catat yang mati | sekaligus |

Total sekitar **3,5 jam** ditambah semalam.

Buat alas sederhana dari jarum pogo dan papan bekas untuk lima titik terpenting. Buat **satu** papan yang sengaja dirusak untuk menguji pengujinya. Catat nomor seri, hasil, dan versi firmware di satu lembar. Lima papan pertama kerjakan sampai selesai dulu, supaya kesalahan rancangan tidak terulang 50 kali.`
    }
  ]
});

TOPICS.push({
  id: 'uji-hil',
  judul: 'Hardware-in-the-Loop & Simulasi Bertingkat',
  kategori: 'uji-siskom',
  tag: ['hardware-in-the-loop', 'HIL', 'MIL', 'SIL', 'model', 'waktu nyata', 'uji otomatis', 'injeksi gangguan'],
  ringkas: 'Menguji rem mobil dengan menabrakkannya itu mahal. Tipu komputernya supaya mengira ia sedang mengemudi.',

  fungsi: `**Menguji perangkat keras sungguhan terhadap dunia tiruan, ribuan kali, termasuk keadaan yang berbahaya.**

Terpakai di:

- **Mobil dan pesawat**: pengendali rem, mesin, dan kemudi
- **Drone dan robot** sebelum terbang pertama
- **Panel surya, baterai, dan jaringan listrik**
- **Uji otomatis** setiap kali firmware berubah`,

  feynman: {
    inti: `Kamu membuat pengendali rem anti-selip. Untuk mengujinya kamu butuh jalan licin, mobil, pengemudi, dan keberanian. Lalu mengulanginya setiap kali kodenya berubah satu baris. Tidak mungkin.

Gagasannya: **tipu komputernya**. Kabel yang biasanya menuju sensor roda disambungkan ke komputer lain, yang menghitung "kalau mobil ini mengerem di es, rodanya berputar secepat ini", lalu mengirim sinyal palsu yang persis sama. Pengendali tidak tahu bedanya.

Sekarang kamu bisa mengerem di es seribu kali semalam, dengan ban gundul, sensor putus, atau baterai lemah. Tidak ada yang terluka.

Syaratnya satu: dunia tiruannya harus menjawab **tepat waktu**. Kalau terlambat sepersekian detik, pengendalinya bereaksi terhadap dunia yang sudah basi.`,
    istilah: [
      { awam: 'model saja, belum ada kode', teknis: 'MIL (model-in-the-loop)' },
      { awam: 'kode asli di komputer biasa', teknis: 'SIL (software-in-the-loop)' },
      { awam: 'perangkat asli, dunia tiruan', teknis: 'HIL (hardware-in-the-loop)' },
      { awam: 'tiruan benda yang dikendalikan', teknis: 'model plant' },
      { awam: 'sengaja merusak sesuatu saat uji', teknis: 'injeksi gangguan' }
    ],
    uji: [
      'Kenapa SIL yang lolos belum tentu lolos di HIL?',
      'Kenapa simulasi HIL harus berjalan tepat waktu, bukan secepat mungkin?',
      'Apa yang tidak bisa ditemukan oleh HIL sebaik apa pun?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membangun HIL kecil dengan dua mikrokontroler, menulis kasus ujinya, dan menjalankannya setiap kali kode berubah.',
    alat: ['Dua papan mikrokontroler', 'Kabel', 'Python untuk model dan laporan'],
    langkah: [
      { judul: 'Gambar batasnya', isi: 'Kabel mana yang masuk dan keluar dari pengendali?' },
      { judul: 'Tulis model sederhananya', isi: 'Satu atau dua persamaan cukup untuk mulai.' },
      { judul: 'Uji di komputer dulu (SIL)', isi: 'Fungsi pengendali yang sama, tanpa papan.' },
      { judul: 'Sambungkan papannya (HIL)', isi: 'Papan kedua membaca keluaran dan memalsukan sensor.' },
      { judul: 'Rusak dengan sengaja', isi: 'Cabut sensor, beri derau, macetkan nilainya.' }
    ],
    cek: [
      'Langkah model lebih cepat 10 kali daripada pengendalinya',
      'Setiap uji punya syarat lulus berupa angka',
      'Model dibandingkan dengan rekaman benda asli'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: kasus uji sebagai data, bukan sebagai kode',

  konsep: `
**Tangga pengujian**

| Tingkat | Pengendali | Dunia | Menemukan |
|---|---|---|---|
| MIL | model | model | kesalahan rancangan |
| SIL | kode asli, di PC | model | kesalahan kode, tipe data |
| PIL | kode asli, di chip asli | model | waktu hitung, pembulatan |
| HIL | papan asli | model waktu nyata | listrik, waktu, kabel |
| Lapangan | asli | asli | sisanya |

Naik setingkat hanya kalau tingkat di bawahnya lolos. Makin ke atas makin mahal dan makin lambat.

**Bagian HIL**

- Komputer waktu nyata yang menjalankan model, biasanya 1 kHz sampai 1 MHz
- Pengubah: DAC untuk sensor analog, PWM, CAN, UART
- Beban tiruan untuk keluaran yang berdaya
- Kotak sakelar gangguan: putus, hubung singkat ke tanah, ke catu daya
- Skrip yang menjalankan kasus dan menulis laporan

**Keterlambatan**: satu langkah model ditambah pengubahnya menambah waktu mati di loop. Aturan kasar: total di bawah **sepersepuluh** periode pengendali.

**Kasus uji yang baik** menyebutkan keadaan awal, kejadian, dan batas angka:

"Mulai 25 °C, sasaran 60. Pada detik 100 sensor putus. Pemanas harus mati dalam 2 detik dan alarm menyala."

**Memeriksa modelnya**: beri masukan yang sama ke model dan benda asli, lalu bandingkan. Model yang belum pernah dibandingkan hanyalah pendapat.

**Batasnya**: HIL hanya menemukan masalah yang **terpikirkan** saat modelnya dibuat. Air yang masuk ke konektor tidak ada di persamaan siapa pun.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`KASUS = [
    # nama,                gangguan(t, suhu) -> yang dibaca sensor,          syarat(jejak) -> lulus?
    ("normal",             lambda t, s: s,                                   lambda j: abs(j[-1][1] - 60) < 1),
    ("sensor putus",       lambda t, s: s if t < 100 else None,              lambda j: all(d == 0 for t, s, d in j if t > 102)),
    ("sensor macet",       lambda t, s: s if t < 30 else 40.0,               lambda j: max(s for t, s, d in j) < 80),
]`,
      penjelasan: `
Setiap kasus hanya satu baris: apa yang dirusak, dan apa yang harus tetap benar. Menambah kasus baru tidak menyentuh mesin penjalannya.

Kasus ketiga adalah yang paling jahat. Sensor yang **putus** mudah dikenali. Sensor yang **macet** di angka wajar terlihat sehat. Pengendali percaya suhunya masih 40, terus memanaskan, dan benda aslinya terbakar.

Pada contoh di bawah, versi 2 memperbaiki tiga kasus yang gagal tetapi **merusak** satu yang tadinya lulus: pemanas yang melemah wajar bekerja 65%, dan dikira macet. Karena semua kasus dijalankan ulang, kesalahan itu ketahuan dalam sedetik.

Kebanyakan pengendali buatan sendiri gagal di kasus sensor macet. Obatnya: "pemanas menyala penuh selama 60 detik tetapi suhunya tidak berubah" harus dianggap **galat**, bukan kesabaran.
`
    }
  ],

  kode: {
    python: String.raw`# HIL di dalam satu berkas: pengendali suhu diuji terhadap dunia tiruan dengan enam kasus
import random
random.seed(5)
class Polos:                                         # pengendali versi pertama
    def __init__(s): s.i = 0.0
    def langkah(s, baca, dt):
        if baca is None: baca = 0.0                   # kesalahan yang sangat umum
        e = 60 - baca; s.i = max(0, min(1, s.i + e * 0.002 * dt)); return max(0, min(1, 0.08 * e + s.i))
class Aman(Polos):                                    # versi kedua, sesudah melihat hasil HIL
    ambang = 0.6                                       # "memanaskan keras" itu di atas berapa?
    def __init__(s): super().__init__(); s.galat = False; s.acuan = None; s.lama = 0.0
    def langkah(s, baca, dt):
        if baca is None or not -20 < baca < 120: s.galat = True
        if s.galat: return 0.0
        d = super().langkah(baca, dt)
        if s.acuan is None or abs(baca - s.acuan) > 0.5 or d < s.ambang: s.acuan, s.lama = baca, 0.0
        s.lama += dt
        if s.lama > 25: s.galat = True                 # memanaskan keras tetapi angkanya diam
        return d
class Aman3(Aman): ambang = 0.95                      # versi ketiga: hanya kalau hampir penuh
def dunia(pengendali, gangguan, luar=25.0, kuat=1.0, T=600, dt=0.5):
    s, j = luar, []
    for n in range(int(T / dt)):
        t = n * dt; b = gangguan(t, s)
        d = pengendali.langkah(None if b is None else round(b + random.gauss(0, 0.1), 1), dt)
        s += (90 * kuat * d - (s - luar)) / 80 * dt; j.append((t, s, d))
    return j
puncak = lambda j: max(s for _, s, _ in j)
KASUS = [("normal", {}, lambda t, s: s, lambda j: abs(j[-1][1] - 60) < 1 and puncak(j) < 66),
         ("ruangan dingin 5 C", {"luar": 5.0}, lambda t, s: s, lambda j: abs(j[-1][1] - 60) < 1),
         ("pemanas melemah 40%", {"kuat": 0.6}, lambda t, s: s, lambda j: abs(j[-1][1] - 60) < 1.5),
         ("sensor putus di detik 100", {}, lambda t, s: s if t < 100 else None, lambda j: all(d == 0 for t, s, d in j if t > 102)),
         ("sensor macet di 40", {}, lambda t, s: s if t < 15 else min(s, 40.0), lambda j: puncak(j) < 80),
         ("sensor lepas, membaca udara", {}, lambda t, s: s if t < 100 else 25.0, lambda j: puncak(j) < 80)]
for nama, K in (("versi 1", Polos), ("versi 2", Aman), ("versi 3", Aman3)):
    print(f"Pengendali {nama}"); lulus = 0
    for judul, opsi, g, syarat in KASUS:
        j = dunia(K(), g, **opsi); ok = syarat(j); lulus += ok
        print(f"   {'LULUS' if ok else 'GAGAL'}  {judul:<28} puncak {puncak(j):5.1f} C, akhir {j[-1][1]:5.1f} C")
    print(f"   {lulus} dari {len(KASUS)} lulus\n")
print("Pengaruh keterlambatan dunia tiruan terhadap hasil uji (kasus normal)")
for telat in (0, 4, 10):
    antre = []
    def g(t, s): antre.append(s); return antre[-1 - telat] if len(antre) > telat else 25.0
    print(f"   terlambat {telat * 0.5:3.1f} s: puncak {puncak(dunia(Polos(), g)):.1f} C")`
  },

  output: `Pengendali versi 1
   LULUS  normal                       puncak  65.1 C, akhir  60.0 C
   LULUS  ruangan dingin 5 C           puncak  63.2 C, akhir  60.0 C
   LULUS  pemanas melemah 40%          puncak  62.6 C, akhir  60.0 C
   GAGAL  sensor putus di detik 100    puncak 114.9 C, akhir 114.9 C
   GAGAL  sensor macet di 40           puncak 115.0 C, akhir 115.0 C
   GAGAL  sensor lepas, membaca udara  puncak 114.9 C, akhir 114.9 C
   3 dari 6 lulus

Pengendali versi 2
   LULUS  normal                       puncak  65.1 C, akhir  60.0 C
   LULUS  ruangan dingin 5 C           puncak  63.2 C, akhir  60.0 C
   GAGAL  pemanas melemah 40%          puncak  62.6 C, akhir  25.1 C
   LULUS  sensor putus di detik 100    puncak  65.1 C, akhir  25.1 C
   LULUS  sensor macet di 40           puncak  60.8 C, akhir  25.0 C
   LULUS  sensor lepas, membaca udara  puncak  76.7 C, akhir  25.1 C
   5 dari 6 lulus

Pengendali versi 3
   LULUS  normal                       puncak  65.1 C, akhir  60.0 C
   LULUS  ruangan dingin 5 C           puncak  63.2 C, akhir  60.0 C
   LULUS  pemanas melemah 40%          puncak  62.5 C, akhir  60.0 C
   LULUS  sensor putus di detik 100    puncak  65.1 C, akhir  25.1 C
   LULUS  sensor macet di 40           puncak  60.5 C, akhir  25.0 C
   LULUS  sensor lepas, membaca udara  puncak  76.7 C, akhir  25.1 C
   6 dari 6 lulus

Pengaruh keterlambatan dunia tiruan terhadap hasil uji (kasus normal)
   terlambat 0.0 s: puncak 65.1 C
   terlambat 2.0 s: puncak 65.5 C
   terlambat 5.0 s: puncak 66.6 C`,

  proyek: [
    {
      nama: 'Menguji aplikasi cuaca tanpa cuaca (praktikum Pemrograman Mobile)',
      isi: `Aplikasi cuaca Flutter-ku punya berkas \`fake_api.dart\` di folder ujinya: sebuah server tiruan yang memberi data buatan, supaya ujinya tidak bergantung pada internet.

Itu persis gagasan HIL, hanya "dunianya" berupa API. Keuntungan terbesarnya bukan kecepatan, melainkan **bisa memesan keadaan yang jarang**: jawaban yang rusak, waktu habis, suhu minus, atau daftar kosong. Menunggu server asli mengalami semua itu bisa berbulan-bulan.

Batasnya pun sama. Server tiruan hanya tahu apa yang aku tulis. Kalau Open-Meteo suatu hari mengganti nama kolomnya, semua ujiku tetap hijau sementara aplikasinya rusak. Karena itu tetap perlu **satu** uji kecil yang menyentuh dunia nyata, dijalankan sekali sehari, bukan setiap kali menyimpan berkas.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Hanya menguji keadaan normal.', kenapa: 'Kecelakaan terjadi di keadaan yang tidak normal.', benar: 'Setidaknya separuh kasus berisi gangguan.' },
    { salah: 'Memakai model yang belum pernah dibandingkan.', kenapa: 'Lulus melawan dunia khayalan.', benar: 'Cocokkan dengan rekaman benda asli.' },
    { salah: 'Syarat lulus "terlihat bagus".', kenapa: 'Dua orang memberi dua jawaban.', benar: 'Tulis angka dan batas waktunya.' },
    { salah: 'Model berjalan lebih lambat dari waktu nyata.', kenapa: 'Pengendali tampak lebih buruk atau lebih baik.', benar: 'Sederhanakan modelnya sampai tepat waktu.' }
  ],

  analogi: `Bayangkan **simulator pesawat**.

Kokpitnya asli: tombol, tuas, dan layarnya sama persis. Yang palsu adalah dunianya. Pilotnya bisa berlatih mesin terbakar saat badai, sesuatu yang tidak boleh dicoba di udara.

HIL adalah simulator yang **pilotnya komputer**. Dan seperti pilot sungguhan, setelah seribu jam di simulator, ia tetap harus terbang sungguhan.`,

  latihan: [
    'Pengendali bekerja setiap 10 ms. Berapa keterlambatan total HIL yang masih boleh? Berapa laju model minimumnya?',
    'Untuk setiap masalah, sebutkan tingkat termurah yang menemukannya: (a) rumus PID salah tanda, (b) variabel 8 bit meluap, (c) kabel sensor tertukar, (d) air masuk ke kotak.',
    'Tulis tiga kasus uji untuk pengendali pompa air tangki, lengkap dengan angka lulusnya.',
    'Tulis program yang menemukan sendiri kasus gagal dengan mengacak gangguan, lalu menyederhanakannya.',
    'HIL semalam menjalankan 400 kasus, dan 3 di antaranya kadang lulus kadang gagal. Apa yang kamu lakukan? Kenapa "jalankan ulang sampai hijau" berbahaya?'
  ],
  kunci: [
    {
      petunjuk: 'Sepersepuluh periode.',
      jawab: `10 ms / 10 = **1 ms** total, termasuk pengubahnya

Model sebaiknya 1 kHz atau lebih, dan lebih nyaman 5–10 kHz supaya pengubah punya ruang.`
    },
    {
      petunjuk: 'Naiki tangganya dari bawah.',
      jawab: `(a) **MIL**: rancangannya sendiri tidak stabil

(b) **SIL**: kodenya meluap dengan tipe data yang sama. (MIL memakai pecahan, sehingga tidak terlihat.)

(c) **HIL**: baru ada kabel sungguhan

(d) **Lapangan**, atau uji lingkungan. Tidak ada model yang memuatnya`
    },
    {
      petunjuk: 'Keadaan awal, kejadian, batas.',
      jawab: `1. **Mengisi**: air 20%, sasaran 80%. Pompa mati saat 80% ± 2%, dan tidak menyala lagi sebelum turun ke 60%

2. **Sensor atas gagal**: air terus naik, sensor melapor 50%. Pelampung darurat di 95% harus mematikan pompa dalam 1 detik

3. **Sumur kering**: pompa menyala tetapi arusnya 40% dari biasa. Pompa mati dalam 10 detik, mencoba lagi setelah 15 menit, dan memberi tahu setelah 3 kali gagal`
    },
    {
      petunjuk: 'Acak banyak keadaan. Begitu satu gagal, hapus gangguannya satu per satu selama masih gagal.',
      bahasa: 'python',
      kode: `import random
def pengendali(b, ingat):                        # pompa: mati di atas 80, nyala di bawah 60
    if b is None: return ingat["d"]                # cacat tersembunyi: meneruskan perintah terakhir
    if b > 80: ingat["d"] = 0
    if b < 60: ingat["d"] = 1
    return ingat["d"]
def jalan(gangguan, T=300):
    air, ingat = 50.0, {"d": 0}
    for t in range(T):
        b = air
        for jenis, mulai, lama in gangguan:
            if mulai <= t < mulai + lama: b = None if jenis == "putus" or b is None else b + 6 if jenis == "geser" else b
            if jenis == "bocor" and mulai <= t < mulai + lama: air -= 0.5
        air = max(0, air + 1.2 * pengendali(b, ingat) - 0.4)
        if air > 95: return False
    return True
random.seed(2)
for n in range(1, 1000):
    g = [(random.choice(["putus", "geser", "bocor"]), random.randrange(250), random.randrange(5, 60)) for _ in range(5)]
    if not jalan(g): break
print(f"percobaan ke-{n} gagal dengan {len(g)} gangguan")
i = 0
while i < len(g):
    c = g[:i] + g[i + 1:]
    if not jalan(c): g = c
    else: i += 1
j, m, l = g[0]
while l > 1 and not jalan([(j, m, l - 1)] + g[1:]): l -= 1
print("disederhanakan menjadi:", [(j, m, l)] + g[1:])`,
      keluaran: `percobaan ke-15 gagal dengan 5 gangguan
disederhanakan menjadi: [('putus', 114, 19)]`,
      catatan: 'Dari lima gangguan acak, ternyata cukup **satu**: sensor putus saat pompa sedang menyala. Penyederhanaan otomatis (*shrinking*) mengubah laporan yang membingungkan menjadi kalimat yang bisa langsung diperbaiki.'
    },
    {
      petunjuk: 'Uji yang goyah adalah uji yang sedang memberi tahu sesuatu.',
      jawab: `"Jalankan ulang sampai hijau" mengajari tim untuk mengabaikan merah. Suatu hari merahnya sungguhan.

**Langkahnya**

1. Pisahkan ketiganya supaya tidak menghalangi yang lain, tetapi beri pemilik dan tenggat
2. Jalankan masing-masing 100 kali. Catat peluang gagalnya
3. Cari yang tidak sama di setiap kali: waktu mulai, urutan uji, suhu ruangan, muatan sisa dari uji sebelumnya
4. Tanyakan: apakah **pengendalinya** yang goyah? Balapan waktu di firmware sering tampil persis seperti ini, dan di lapangan akan muncul sekali sebulan
5. Baru perbaiki ujinya, kalau memang ujinya yang salah (batas waktu terlalu ketat, benih acak tidak dicatat)

Kemungkinan keempat adalah alasan kenapa uji goyah tidak boleh dihapus begitu saja.`
    }
  ]
});

TOPICS.push({
  id: 'uji-lingkungan',
  judul: 'Uji Lingkungan & Kelistrikan: Suhu, Getar, EMC & Kode IP',
  kategori: 'uji-siskom',
  tag: ['uji lingkungan', 'siklus suhu', 'getaran', 'kode IP', 'EMC', 'ESD', 'uji jatuh', 'lonjakan', 'sertifikasi'],
  ringkas: 'Alatmu bekerja sempurna di meja. Sekarang jemur, goyang, siram, setrum, lalu jatuhkan.',

  fungsi: `**Memastikan alat tetap bekerja di tempat ia benar-benar dipakai, dan tidak mengganggu alat lain.**

Terpakai di:

- **Alat luar ruangan**: matahari, hujan, debu
- **Kendaraan**: getaran dan suhu mesin
- **Semua produk yang dijual**: aturan radio dan keselamatan
- **Alat medis** di samping alat lain`,

  feynman: {
    inti: `Meja kerjamu adalah tempat paling nyaman di dunia untuk sebuah alat: 25 derajat, kering, diam, listriknya bersih. Tidak ada pelanggan yang tinggal di sana.

Setiap serangan dari alam merusak dengan cara sendiri:

- **Panas dingin bergantian**: logam dan plastik memuai berbeda. Solder ditarik dan ditekan setiap hari sampai retak, seperti kawat yang ditekuk berulang
- **Lembap**: air masuk ke celah, logam berkarat
- **Getaran**: komponen tinggi bergoyang sampai kakinya patah
- **Listrik statis dan petir**: tegangan ribuan volt dalam sekejap

Lalu ada kewajiban terhadap tetangga: alatmu tidak boleh **berisik** secara elektromagnetik sampai mengganggu radio orang lain, dan harus **tahan** terhadap yang berisik.`,
    istilah: [
      { awam: 'kode tahan debu dan air', teknis: 'IP (misalnya IP65)' },
      { awam: 'panas dan dingin berganti-ganti', teknis: 'siklus suhu' },
      { awam: 'tidak mengganggu dan tidak terganggu', teknis: 'EMC' },
      { awam: 'percikan dari tubuh manusia', teknis: 'ESD' },
      { awam: 'naik cepat di jalur listrik karena petir', teknis: 'lonjakan (surge)' }
    ],
    uji: [
      'Kenapa siklus suhu lebih merusak daripada panas terus-menerus?',
      'Kenapa kotak yang kedap air bisa tetap berisi air?',
      'Kenapa IP68 tidak otomatis memenuhi IP66?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun rencana uji lingkungan yang masuk akal untuk alat kecil, dan melakukan versi murahnya di rumah.',
    alat: ['Kulkas dan oven kecil', 'Botol semprot', 'Kantong plastik', 'Termometer', 'Python'],
    langkah: [
      { judul: 'Tulis profil hidupnya', isi: 'Di mana, berapa lama, siapa yang memegangnya?' },
      { judul: 'Ambil angka terburuk', isi: 'Kotak hitam di bawah matahari bisa 70 °C.' },
      { judul: 'Tambah kelonggaran', isi: '10 °C di atas dan di bawah.' },
      { judul: 'Uji sambil menyala', isi: 'Banyak kerusakan hanya muncul saat bekerja.' },
      { judul: 'Bongkar sesudahnya', isi: 'Cari karat, retak, dan air.' }
    ],
    cek: [
      'Alat diperiksa sebelum, selama, dan sesudah uji',
      'Satu perubahan setiap kali',
      'Uji yang berbahaya (lonjakan, listrik jala) diserahkan ke laboratorium'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: dari cuaca setempat ke jumlah siklus uji',

  konsep: `
**Uji umum**

| Uji | Contoh tingkat | Mencari |
|---|---|---|
| Panas kering | 70 °C, 96 jam | komponen lemah, plastik lunak |
| Dingin | −20 °C, 16 jam | baterai, layar, osilator |
| Siklus suhu | −20 sampai 70 °C, 200 kali | solder retak |
| Lembap | 40 °C, 93%, 21 hari | karat, bocor arus |
| Getar | 10–500 Hz, 1–5 g | kaki patah, konektor lepas |
| Jatuh | 1 m, 26 arah | casing, layar, baterai |

**Lelah solder** (Coffin–Manson): \`jumlah siklus ∝ ΔT^(−2)\` kira-kira. Uji dengan ΔT 90 °C sebanyak 500 kali mewakili ΔT 30 °C sekitar 4.500 kali, atau 12 tahun siang-malam.

**Kode IP**

| Angka 1 (padat) | Angka 2 (air) |
|---|---|
| 2 jari | 4 percikan |
| 4 kawat 1 mm | 5 semprotan |
| 5 debu terbatas | 6 semprotan kuat |
| 6 kedap debu | 7 terendam 1 m, 30 menit |
| | 8 lebih dalam, menurut pembuat |

**Embun**: kotak tertutup rapat menghirup udara lembap saat dingin, lalu mengembunkannya. Solusinya membran berpori yang meloloskan udara, tetapi tidak meloloskan air.

**EMC**

| Sisi | Uji | Tingkat umum |
|---|---|---|
| Memancar | lewat udara, lewat kabel | di bawah batas CISPR 32 |
| Tahan | ESD | 4 kV sentuh, 8 kV udara |
| Tahan | medan radio | 3 V/m (rumah), 10 V/m (industri) |
| Tahan | letupan cepat (EFT) | 1–2 kV |
| Tahan | lonjakan | 1–2 kV |

Syarat lulus punya tingkatan: **A** tetap normal, **B** terganggu sebentar lalu pulih sendiri, **C** perlu dinyalakan ulang. Alat pemantau suhu boleh B. Alat pacu jantung harus A.

**Menjual di Indonesia**: alat yang memancarkan radio perlu sertifikat dari kementerian yang mengurus telekomunikasi, dan beberapa jenis alat listrik wajib SNI. Memakai **modul radio yang sudah bersertifikat** mempermudah, tetapi produknya tetap punya kewajiban sendiri. Periksa aturan terbarunya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def siklus_uji(tahun, dT_nyata, dT_uji, siklus_per_hari=1, m=2.0, aman=1.5):
    percepatan = (dT_uji / dT_nyata) ** m                  # Coffin-Manson
    return tahun * 365 * siklus_per_hari / percepatan * aman`,
      penjelasan: `
\`m\` adalah kepekaan bahannya: sekitar 2 untuk solder, 4 untuk sambungan emas di dalam chip, dan bisa di atas 7 untuk bahan yang rapuh. Memakai m yang salah membuat ujinya terlalu ringan atau terlalu kejam.

\`aman\` menutupi kenyataan bahwa alat di lapangan tidak semuanya sama. Yang diuji 10 buah, yang dijual 10.000.

Hasilnya sering mengejutkan: sepuluh tahun di luar ruangan bisa diwakili oleh beberapa ratus siklus, satu sampai lima minggu di ruang uji. Tetapi hanya untuk **satu** cara rusak itu. Karat dan sinar ultraviolet punya jam sendiri.
`
    }
  ],

  kode: {
    python: String.raw`# Siklus suhu, suhu kotak di bawah matahari, embun, resonansi papan, dan jarak dari antena
import math
def siklus(tahun, nyata, uji, per=1, m=2.0, aman=1.5): return tahun * 365 * per / (uji / nyata) ** m * aman
print("1) Mewakili 10 tahun di lapangan dengan siklus -20 sampai 70 C")
for nama, dT, per in (("dalam rumah", 8, 1), ("luar ruangan teduh", 15, 1), ("kotak terkena matahari", 35, 1), ("mesin motor, 3 kali sehari", 60, 3)):
    n = siklus(10, dT, 90, per); print(f"   {nama:<28} {n:5.0f} siklus = {n / 24:5.1f} hari uji (1 jam per siklus)")

print("\n2) Suhu di dalam kotak 20 x 15 x 10 cm, udara luar 33 C, alat 2 W, matahari 900 W/m2")
for nama, serap in (("hitam", 0.95), ("abu-abu", 0.6), ("putih", 0.25), ("putih + atap peneduh", 0.03)):
    luas = 2 * (0.2 * 0.15 + 0.2 * 0.1 + 0.15 * 0.1); print(f"   {nama:<21} {33 + (serap * 900 * 0.2 * 0.15 + 2) / (9 * luas):.0f} C")

def titik_embun(T, rh): g = math.log(rh / 100) + 17.62 * T / (243.12 + T); return 243.12 * g / (17.62 - g)
print("\n3) Kotak ditutup rapat siang hari; kapan airnya mengembun di dalam?")
for T, rh in ((30, 80), (30, 50), (25, 40)): print(f"   ditutup pada {T} C, lembap {rh}%: mulai mengembun di bawah {titik_embun(T, rh):.1f} C")

print("\n4) Papan 160 x 100 mm digetarkan 2 g: kelenturan di tengah")
for nama, tebal, penyangga in (("1,0 mm, 4 baut", 1.0, 1), ("1,6 mm, 4 baut", 1.6, 1), ("1,6 mm, + 1 baut tengah", 1.6, 2)):
    f = 75 * tebal / 1.6 * penyangga ** 2; Q = math.sqrt(f); d = 2 * Q * 9800 / (2 * math.pi * f) ** 2
    batas = 0.12; print(f"   {nama:<25} beresonansi {f:4.0f} Hz, bergoyang +-{d:.2f} mm {'<- melewati batas kaki komponen' if d > batas else 'aman'}")

print("\n5) Kuat medan dari pemancar di dekat alat (V/m)")
for nama, P in (("ponsel 0,25 W", 0.25), ("HT 5 W", 5), ("Wi-Fi 0,1 W", 0.1)):
    print(f"   {nama:<14}" + "  ".join(f"{r * 100:.0f} cm: {math.sqrt(30 * P * 1.6) / r:5.1f}" for r in (0.1, 0.5, 3)))
print("   diuji 3 V/m (rumah) atau 10 V/m (industri): HT di samping alat jauh melewatinya")`
  },

  output: `1) Mewakili 10 tahun di lapangan dengan siklus -20 sampai 70 C
   dalam rumah                     43 siklus =   1.8 hari uji (1 jam per siklus)
   luar ruangan teduh             152 siklus =   6.3 hari uji (1 jam per siklus)
   kotak terkena matahari         828 siklus =  34.5 hari uji (1 jam per siklus)
   mesin motor, 3 kali sehari    7300 siklus = 304.2 hari uji (1 jam per siklus)

2) Suhu di dalam kotak 20 x 15 x 10 cm, udara luar 33 C, alat 2 W, matahari 900 W/m2
   hitam                 57 C
   abu-abu               49 C
   putih                 40 C
   putih + atap peneduh  35 C

3) Kotak ditutup rapat siang hari; kapan airnya mengembun di dalam?
   ditutup pada 30 C, lembap 80%: mulai mengembun di bawah 26.2 C
   ditutup pada 30 C, lembap 50%: mulai mengembun di bawah 18.4 C
   ditutup pada 25 C, lembap 40%: mulai mengembun di bawah 10.5 C

4) Papan 160 x 100 mm digetarkan 2 g: kelenturan di tengah
   1,0 mm, 4 baut            beresonansi   47 Hz, bergoyang +-1.55 mm <- melewati batas kaki komponen
   1,6 mm, 4 baut            beresonansi   75 Hz, bergoyang +-0.76 mm <- melewati batas kaki komponen
   1,6 mm, + 1 baut tengah   beresonansi  300 Hz, bergoyang +-0.10 mm aman

5) Kuat medan dari pemancar di dekat alat (V/m)
   ponsel 0,25 W 10 cm:  34.6  50 cm:   6.9  300 cm:   1.2
   HT 5 W        10 cm: 154.9  50 cm:  31.0  300 cm:   5.2
   Wi-Fi 0,1 W   10 cm:  21.9  50 cm:   4.4  300 cm:   0.7
   diuji 3 V/m (rumah) atau 10 V/m (industri): HT di samping alat jauh melewatinya`,

  proyek: [
    {
      nama: 'Laptop di atas kasur (pengamatan perangkat keras)',
      isi: `Laptopku punya GPU yang di bawah beban dibatasi 40 W, dan dalam rekamanku suhunya tertahan di sekitar 86 °C. Angka itu hanya benar untuk **satu lingkungan**.

Seandainya ditaruh di atas kasur, lubang udara di bawahnya tertutup. Seandainya dibawa ke teras siang hari, udara masuknya 33 °C, bukan 26. Setiap derajat udara masuk menambah kira-kira satu derajat di chip. Pabrik menguji laptop dengan batas suhu ruangan tertulis, biasanya sampai 35 °C, dan di luar itu tidak ada janji apa pun.

Artinya hasil uji harus ditulis lengkap. "GPU 86 °C" tidak bisa dibandingkan dengan siapa pun. "GPU 86 °C, 40 W, suhu ruang sekian, di atas meja, layar terbuka" bisa. **Lingkungan adalah bagian dari hasil pengukuran**, bukan catatan kaki.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Menguji alat dalam keadaan mati.', kenapa: 'Kristal yang gagal menyala di −10 °C tidak ketahuan.', benar: 'Nyalakan dan catat selama uji.' },
    { salah: 'Menganggap angka IP yang lebih tinggi mencakup semuanya.', kenapa: 'IP68 diuji terendam, bukan disemprot kuat.', benar: 'Sebutkan keduanya kalau butuh: IP66/IP68.' },
    { salah: 'Menutup kotak serapat mungkin.', kenapa: 'Embun terkurung di dalam.', benar: 'Pasang membran berpori, lapisi papannya.' },
    { salah: 'Mengurus EMC di akhir.', kenapa: 'Papannya harus digambar ulang.', benar: 'Bidang tanah utuh dan filter konektor dari awal.' }
  ],

  analogi: `Bayangkan **melatih atlet untuk lomba di gunung**.

Berlatih di gedung ber-AC membuatnya hebat di gedung ber-AC. Kalau lombanya di ketinggian, dalam hujan, dan jalannya berbatu, latihannya harus memuat ketiganya.

Pelatih yang baik juga tidak menunggu sepuluh tahun untuk tahu apakah lututnya kuat. Ia memberi beban lebih berat dalam waktu lebih pendek, sambil memastikan yang diuji tetap **lututnya**, bukan hal lain.`,

  latihan: [
    'Alat di luar ruangan mengalami beda suhu harian 20 °C. Berapa siklus −10 sampai 60 °C untuk mewakili 5 tahun (m = 2, tanpa faktor aman)?',
    'Apa arti IP54? Cukupkah untuk alat di kebun yang disemprot selang?',
    'Kotak ditutup di gudang 28 °C dengan kelembapan 70%. Malamnya 20 °C. Mengembunkah?',
    'Tulis program yang membaca catatan suhu harian dan menghitung kerusakan solder kumulatif (rainflow sederhana).',
    'Alat pemantaumu hang setiap kali kulkas di sebelahnya menyala. Sebutkan jalur masuk gangguannya, cara membuktikan, dan perbaikan dari yang termurah.'
  ],
  kunci: [
    {
      petunjuk: 'Percepatan = (70/20)².',
      jawab: `Percepatan 12,25

5 × 365/12,25 = **149 siklus**`
    },
    {
      petunjuk: 'Angka pertama debu, kedua air.',
      jawab: `**5**: debu boleh masuk sedikit, tetapi tidak mengganggu. **4**: tahan percikan dari segala arah.

Selang adalah **semprotan**, jadi butuh setidaknya angka 5. Pilih **IP65**.`
    },
    {
      petunjuk: 'Hitung titik embunnya.',
      jawab: `Untuk 28 °C dan 70%: sekitar **22 °C**

Malamnya 20 °C, lebih rendah. **Ya**, mengembun. Kira-kira 3 gram air per meter kubik udara. Di kotak satu liter hanya 3 miligram, tetapi cukup untuk satu tetes di atas kaki chip, dan terjadi lagi setiap malam kalau kotaknya bernapas.`
    },
    {
      petunjuk: 'Cari titik baliknya, pasangkan, lalu jumlahkan ΔT².',
      bahasa: 'python',
      kode: `import math, random
random.seed(7)
suhu = [28 + 9 * math.sin(2 * math.pi * (j - 9) / 24) + (4 * math.sin(2 * math.pi * j / 5) if 24 * 3 < j < 24 * 5 else 0) + random.gauss(0, 0.6) for j in range(24 * 14)]
def balik(x, min_beda=2.0):
    h = [x[0]]
    for v in x[1:]:
        if len(h) > 1 and (h[-1] - h[-2]) * (v - h[-1]) >= 0: h[-1] = v
        elif abs(v - h[-1]) >= min_beda: h.append(v)
        elif len(h) == 1: h[0] = v if abs(v - h[0]) < min_beda else h[0]
    return h
def rainflow(p):
    s, hasil = [], []
    for v in p:
        s.append(v)
        while len(s) >= 3 and abs(s[-1] - s[-2]) >= abs(s[-2] - s[-3]):
            hasil.append((abs(s[-2] - s[-3]), 0.5 if len(s) == 3 else 1.0))
            if len(s) == 3: s.pop(0)
            else: del s[-3:-1]
    return hasil + [(abs(a - b), 0.5) for a, b in zip(s, s[1:])]
r = rainflow(balik(suhu))
rusak = sum(n * (d / 90) ** 2 for d, n in r)
print(f"{sum(n for _, n in r):.0f} siklus dalam 14 hari, terbesar {max(d for d, _ in r):.1f} C")
print(f"setara {rusak:.3f} siklus uji -20..70 C, atau {rusak / 14 * 365 * 10:.0f} siklus untuk 10 tahun")
besar = sum(n * (d / 90) ** 2 for d, n in r if d > 12)
print(f"{besar / rusak:.0%} kerusakannya berasal dari siklus di atas 12 C")`,
      keluaran: `21 siklus dalam 14 hari, terbesar 25.4 C
setara 0.678 siklus uji -20..70 C, atau 177 siklus untuk 10 tahun
98% kerusakannya berasal dari siklus di atas 12 C`,
      catatan: 'Karena kerusakannya kuadrat, beberapa siklus besar mengalahkan ratusan yang kecil. Menghaluskan puncaknya (peneduh, massa panas) jauh lebih berguna daripada menurunkan rata-ratanya.'
    },
    {
      petunjuk: 'Motor yang menyala menarik arus besar dan memercik di kontaknya.',
      jawab: `**Jalur masuk**: (1) lewat kabel listrik bersama: tegangan turun sesaat dan letupan cepat. (2) lewat udara: percikan memancarkan radio, ditangkap kabel sensor yang panjang. (3) lewat tanah bersama

**Membuktikan**: jalankan alatnya dari **baterai**. Kalau sembuh, jalurnya kabel listrik. Kalau tetap hang, cabut kabel sensornya. Kalau sembuh, jalurnya kabel itu

**Perbaikan, dari yang termurah**:

1. Pindahkan ke stopkontak lain, dan pendekkan kabel sensornya
2. Ferit jepit di kabel daya dan sensor
3. Kapasitor 100 µF dan 100 nF di masukan daya, dan 100 nF di pin reset
4. Watchdog, supaya kalau tetap terjadi, alatnya pulih sendiri (tingkat B)
5. Snubber di kontak kulkasnya, atau catu daya dengan filter yang lebih baik`
    }
  ]
});

TOPICS.push({
  id: 'uji-tahan',
  judul: 'Uji Tahan Lama & Injeksi Kegagalan',
  kategori: 'uji-siskom',
  tag: ['soak test', 'uji beban', 'kebocoran memori', 'watchdog', 'injeksi kegagalan', 'chaos', 'uji daya padam', 'pemulihan'],
  ringkas: 'Banyak kerusakan baru muncul di hari ke-23. Uji tahan lama menunggu, dan injeksi kegagalan tidak sabar menunggu.',

  fungsi: `**Menemukan kesalahan yang butuh waktu lama, atau keadaan sial, untuk muncul.**

Terpakai di:

- **Router, kamera, dan alat IoT** yang menyala bertahun-tahun
- **Alat yang bisa dicabut kapan saja**
- **Server dan basis data**
- **Pembaruan firmware** jarak jauh`,

  feynman: {
    inti: `Ada kesalahan yang tidak terlihat dalam uji lima menit. Setiap jam programmu lupa mengembalikan 40 byte memori. Hari pertama: tidak terasa. Hari ke-23: memorinya habis, alatnya mati, dan pelanggannya marah. Itu **bocor**.

Ada juga yang menghitung waktu. Penghitung milidetik 32 bit penuh setelah **49,7 hari**, lalu kembali ke nol. Kalau kodenya tidak siap, semuanya berhenti di hari itu, di semua alat sekaligus.

Cara menemukannya ada dua. **Menunggu**: jalankan berminggu-minggu sambil mencatat. Atau **tidak sabar**: mulai penghitungnya dari 49,6 hari, perkecil memorinya, cabut listriknya di tengah penulisan, putuskan jaringannya. Lakukan seribu kali semalam.

Pertanyaannya bukan "apakah pernah gagal?", melainkan "**sesudah gagal, apakah ia bangun lagi?**"`,
    istilah: [
      { awam: 'dijalankan lama tanpa henti', teknis: 'soak test' },
      { awam: 'memori yang tidak pernah dikembalikan', teknis: 'memory leak' },
      { awam: 'penghitung yang kembali ke nol', teknis: 'overflow / rollover' },
      { awam: 'penjaga yang menyalakan ulang', teknis: 'watchdog' },
      { awam: 'sengaja merusak untuk melihat reaksinya', teknis: 'injeksi kegagalan' }
    ],
    uji: [
      'Kenapa uji 24 jam tidak menemukan masalah hari ke-49?',
      'Kenapa watchdog yang "diberi makan" di interupsi waktu tidak berguna?',
      'Kenapa cabut daya harus dicoba ratusan kali?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa merancang uji tahan lama yang menemukan kebocoran dalam sehari, dan uji cabut daya otomatis.',
    alat: ['Alatmu', 'Relay atau colokan pintar', 'Komputer pencatat', 'Python'],
    langkah: [
      { judul: 'Catat empat angka setiap menit', isi: 'Memori bebas, suhu, waktu putaran terlama, jumlah nyala ulang.' },
      { judul: 'Percepat', isi: 'Sepuluh kali lebih banyak pesan, memori lebih kecil, penghitung hampir penuh.' },
      { judul: 'Cari kecenderungan', isi: 'Garis yang turun perlahan adalah kebocoran, sekecil apa pun.' },
      { judul: 'Cabut dayanya secara acak', isi: 'Relay yang memutus setiap 5–60 detik, semalaman.' },
      { judul: 'Periksa datanya setiap kali menyala', isi: 'Bukan hanya "menyala lagi".' }
    ],
    cek: [
      'Sebab nyala ulang disimpan (listrik, watchdog, atau perintah)',
      'Setiap kegagalan bisa diulang dengan benih yang dicatat',
      'Ada batas lulus: misalnya 1.000 cabut daya tanpa data rusak'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: menemukan kebocoran dari catatan satu hari',

  konsep: `
**Yang dicari uji tahan lama**

| Gejala | Tersangka |
|---|---|
| Memori bebas turun lurus | kebocoran |
| Memori bebas tetap, alokasi besar gagal | fragmentasi |
| Makin lambat | daftar yang terus bertambah |
| Mati di hari tertentu | penghitung penuh |
| Mati acak | balapan, tumpukan meluap |

**Tanggal-tanggal keramat**

| Penghitung | Penuh setelah |
|---|---|
| 16 bit, detik | 18 jam |
| 32 bit, 10 kHz | 5 hari |
| 32 bit, milidetik | **49,7 hari** |
| 31 bit, 10 ms | 248 hari |
| 31 bit, detik sejak 1970 | 19 Januari **2038** |

Perbandingan yang tahan: \`(sekarang - mulai) >= selang\`, bukan \`sekarang >= mulai + selang\`.

**Watchdog yang benar**: diberi makan hanya kalau **semua** tugas melapor sehat dalam putaran itu.

**Cabut daya**: penulisan ke flash bisa terpotong di mana saja. Yang aman:

1. Tulis salinan baru di tempat lain
2. Tambahkan nomor urut dan CRC
3. Baru anggap sah. Saat menyala, pilih yang nomornya terbesar **dan** CRC-nya benar

**Injeksi kegagalan**: malloc gagal, sensor diam, jaringan lambat (lebih jahat daripada putus), disk penuh, jam melompat mundur, dan pesan ganda.

**Menghitung lamanya uji**: untuk menemukan kejadian yang rata-rata muncul setiap T jam dengan peluang 95%, uji selama **3T**. Dengan 20 alat bersamaan, cukup 3T/20.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`def bocor(jam, bebas):
    """Kemiringan memori bebas (byte per jam) dan seberapa yakin kita"""
    n = len(jam); mx = sum(jam) / n; my = sum(bebas) / n
    sxx = sum((x - mx) ** 2 for x in jam)
    b = sum((x - mx) * (y - my) for x, y in zip(jam, bebas)) / sxx
    sisa = sum((y - my - b * (x - mx)) ** 2 for x, y in zip(jam, bebas))
    galat = (sisa / (n - 2) / sxx) ** 0.5
    return b, b / galat                                # nilai di bawah -3: hampir pasti bocor`,
      penjelasan: `
Memori bebas selalu naik turun karena pesan datang dan pergi. Melihat grafiknya dengan mata, kebocoran 40 byte per jam tenggelam dalam goyangan 2.000 byte.

Regresi melihatnya. Seribu titik yang bergoyang tetap memberi kemiringan yang sangat teliti. Angka kedua membandingkan kemiringan itu dengan ketidakpastiannya. Di bawah −3, itu bukan kebetulan.

Hasilnya: uji **satu hari** meramalkan kematian di hari ke-60, tanpa menunggu sampai hari ke-60.
`
    }
  ],

  kode: {
    python: String.raw`# Kebocoran, penghitung penuh, cabut daya, watchdog, dan lamanya uji
import math, random, zlib
random.seed(3)
def bocor(x, y):
    n = len(x); mx, my = sum(x) / n, sum(y) / n; s = sum((a - mx) ** 2 for a in x); b = sum((p - mx) * (q - my) for p, q in zip(x, y)) / s
    return b, b / (sum((q - my - b * (p - mx)) ** 2 for p, q in zip(x, y)) / (n - 2) / s) ** .5
print("1) Memori bebas dicatat tiap menit selama 24 jam (goyangan 2.000 byte)")
for l in (0, 40, 200):
    x = [m / 60 for m in range(1440)]; y = [60000 - l * j + random.uniform(-2000, 2000) for j in x]; b, t = bocor(x, y)
    print(f"   bocor asli {l:>3} byte/jam: terukur {b:7.1f}, keyakinan {t:6.1f} -> {'habis dalam %.0f hari' % (60000 / -b / 24) if t < -3 else 'tidak ada bukti bocor'}")

print("\n2) Penghitung milidetik 32 bit di sekitar hari ke-49,7: pompa seharusnya menyala tiap 60 detik")
M = 2 ** 32
def pompa(aman):
    t = M - 150000; kali, batas = 0, (t + 60000) % M; mulai = t
    for _ in range(600):
        t = (t + 1000) % M
        if aman and (t - mulai) % M >= 60000: kali += 1; mulai = t
        if not aman and t >= batas: kali += 1; batas = (t + 60000) % M
    return kali
print(f"   sekarang - mulai >= selang : menyala {pompa(True)} kali dalam 10 menit")
print(f"   sekarang >= mulai + selang : menyala {pompa(False)} kali dalam 10 menit")

print("\n3) Menyimpan pengaturan 64 byte, daya dicabut di sembarang byte, 5.000 kali")
def catat(no): d = no.to_bytes(4, "little") + bytes([no * 7 & 255]) * 56; return d + zlib.crc32(d).to_bytes(4, "little")
def sah(b): return zlib.crc32(b[:60]).to_bytes(4, "little") == b[60:]
def cabut(cara):
    rusak = 0
    for k in range(5000):
        A, B = bytearray(catat(k * 2 + 1)), bytearray(catat(k * 2)); baru = catat(k * 2 + 2); p = random.randrange(65)
        if cara == "timpa": A[:p] = baru[:p]; rusak += not sah(A)
        else: B[:p] = baru[:p]; rusak += not any(sah(x) for x in (A, B))
    return rusak
for c in ("timpa", "dua salinan"): print(f"   {c:<12} {cabut(c):>5} kali datanya hilang")

print("\n4) Watchdog: tugas radio macet di detik 100 dari 200 detik")
for nama, syarat in (("diberi makan oleh timer", lambda t, m: True), ("hanya kalau semua tugas sehat", lambda t, m: not m)):
    macet, makan, ulang, mati = False, 0, 0, 0
    for t in range(200):
        if t == 100: macet = True
        if syarat(t, macet): makan = t
        if t - makan > 5: macet, makan, ulang = False, t, ulang + 1
        mati += macet
    print(f"   {nama:<31} dinyalakan ulang {ulang} kali, radio mati {mati} detik")

print("\n5) Lama uji untuk menemukan kejadian langka (peluang 95%)")
for nama, T in (("sekali sehari", 24), ("sekali sebulan", 720), ("sekali setahun", 8760)): print(f"   {nama:<15} 1 alat {3 * T / 24:6.0f} hari, 20 alat {3 * T / 24 / 20:5.1f} hari, 20 alat dipercepat 10x {3 * T / 24 / 200:4.1f} hari")`
  },

  output: `1) Memori bebas dicatat tiap menit selama 24 jam (goyangan 2.000 byte)
   bocor asli   0 byte/jam: terukur    -4.1, keyakinan   -0.9 -> tidak ada bukti bocor
   bocor asli  40 byte/jam: terukur   -36.8, keyakinan   -8.5 -> habis dalam 68 hari
   bocor asli 200 byte/jam: terukur  -194.8, keyakinan  -44.1 -> habis dalam 13 hari

2) Penghitung milidetik 32 bit di sekitar hari ke-49,7: pompa seharusnya menyala tiap 60 detik
   sekarang - mulai >= selang : menyala 10 kali dalam 10 menit
   sekarang >= mulai + selang : menyala 38 kali dalam 10 menit

3) Menyimpan pengaturan 64 byte, daya dicabut di sembarang byte, 5.000 kali
   timpa         4836 kali datanya hilang
   dua salinan      0 kali datanya hilang

4) Watchdog: tugas radio macet di detik 100 dari 200 detik
   diberi makan oleh timer         dinyalakan ulang 0 kali, radio mati 100 detik
   hanya kalau semua tugas sehat   dinyalakan ulang 1 kali, radio mati 5 detik

5) Lama uji untuk menemukan kejadian langka (peluang 95%)
   sekali sehari   1 alat      3 hari, 20 alat   0.1 hari, 20 alat dipercepat 10x  0.0 hari
   sekali sebulan  1 alat     90 hari, 20 alat   4.5 hari, 20 alat dipercepat 10x  0.5 hari
   sekali setahun  1 alat   1095 hari, 20 alat  54.8 hari, 20 alat dipercepat 10x  5.5 hari`,

  proyek: [
    {
      nama: 'Dua VM dan sebuah replica set (ujian akhir Sistem Operasi)',
      isi: `Di ujian akhir Sistem Operasi, kami menyusun replica set MongoDB di dua mesin virtual Ubuntu. Demonstrasinya menunjukkan bahwa data yang ditulis di satu mesin muncul di mesin lain. Itu uji **keadaan baik**.

Injeksi kegagalan akan bertanya lain: matikan mesin utama **di tengah** penulisan. Apa yang terjadi? Replica set butuh suara terbanyak untuk memilih pemimpin baru. Dengan dua anggota, kehilangan satu berarti tersisa satu dari dua, dan itu **bukan** mayoritas. Mesin yang tersisa menolak penulisan.

Jadi susunan yang tampak "punya cadangan" justru berhenti menerima tulisan ketika salah satunya mati. Kesalahan itu tidak terlihat dalam demonstrasi mana pun, dan langsung terlihat dalam satu menit injeksi kegagalan. Obatnya anggota ketiga, walaupun hanya sebagai penentu suara (arbiter).`
    }
  ],

  kesalahanUmum: [
    { salah: 'Watchdog diberi makan di interupsi timer.', kenapa: 'Interupsinya tetap hidup walaupun programnya macet.', benar: 'Beri makan di putaran utama, setelah semua tugas melapor.' },
    { salah: 'Hanya memeriksa "menyala lagi" setelah cabut daya.', kenapa: 'Datanya mungkin sudah rusak diam-diam.', benar: 'Periksa isi dan nomor urutnya.' },
    { salah: 'Menunggu 50 hari untuk menguji penghitung.', kenapa: 'Tidak ada yang sabar, jadi tidak pernah diuji.', benar: 'Mulai penghitungnya dari hampir penuh.' },
    { salah: 'Menyalakan ulang setiap malam untuk menutupi kebocoran.', kenapa: 'Penyebabnya tetap ada dan bisa membesar.', benar: 'Boleh sebagai penolong, tetapi catat dan cari bocornya.' }
  ],

  analogi: `Bayangkan **menguji kapal**.

Berlayar sepuluh menit di pelabuhan hanya membuktikan ia mengapung. Kebocoran kecil baru terlihat setelah semalam: ukur air di dasar kapal pukul sepuluh dan pukul enam.

Pelaut yang baik juga tidak menunggu badai. Ia sengaja mematikan mesin di laut tenang, menutup satu pompa, lalu melihat apakah awaknya tahu harus berbuat apa.`,

  latihan: [
    'Memori bebas 48.000 byte dan turun 25 byte per jam. Kapan habis? Berapa kalau alokasi terbesar butuh 8.000 byte?',
    'Penghitung 32 bit bertambah setiap mikrodetik. Kapan penuh? Selang terpanjang apa yang masih aman diukur?',
    'Kejadian rata-rata muncul setiap 200 jam. Berapa lama 10 alat harus diuji supaya 95% yakin menemukannya?',
    'Tulis penyimpan catatan berputar di flash yang tahan cabut daya, lalu serang dengan 10.000 pemutusan acak.',
    'Susun uji semalam (10 jam) untuk alat pencatat suhu yang mengirim lewat Wi-Fi, dengan setidaknya enam gangguan dan syarat lulusnya.'
  ],
  kunci: [
    {
      petunjuk: 'Bagi sisanya dengan lajunya.',
      jawab: `48.000/25 = 1.920 jam = **80 hari**

Alokasi 8.000 byte sudah gagal saat bebasnya di bawah itu: 40.000/25 = **67 hari**. Dengan fragmentasi, lebih cepat lagi.`
    },
    {
      petunjuk: '2³² mikrodetik.',
      jawab: `4.295 detik = **71,6 menit**

Selang yang diukur dengan pengurangan aman sampai hampir 71,6 menit. Untuk yang lebih lama, pakai penghitung milidetik atau 64 bit.`
    },
    {
      petunjuk: '3T dibagi jumlah alat.',
      jawab: `3 × 200/10 = **60 jam**

Dasarnya: e^(−3) = 5% peluang tidak muncul sama sekali.`
    },
    {
      petunjuk: 'Setiap catatan punya nomor urut dan CRC. Saat menyala, cari nomor terbesar yang sah.',
      bahasa: 'python',
      kode: `import random, zlib
UK, N = 16, 32
class Flash:
    def __init__(s): s.d = bytearray(b"\\xff" * UK * N); s.sisa = None
    def tulis(s, a, b):
        for i, v in enumerate(b):
            if s.sisa is not None:
                if s.sisa == 0: raise OSError("daya putus")
                s.sisa -= 1
            s.d[a + i] = v
def kemas(no, isi):
    b = no.to_bytes(4, "little") + isi.to_bytes(8, "little"); return b + zlib.crc32(b).to_bytes(4, "little")
def pulih(f):
    h = []
    for k in range(N):
        b = bytes(f.d[k * UK:(k + 1) * UK])
        if zlib.crc32(b[:12]).to_bytes(4, "little") == b[12:]: h.append((int.from_bytes(b[:4], "little"), k, int.from_bytes(b[4:12], "little")))
    return max(h) if h else (0, -1, None)
random.seed(6); f = Flash(); pasti = None; hilang = mundur = putus = 0
no, k, _ = pulih(f)
for uji in range(10000):
    f.sisa = random.randrange(1, 60)
    try:
        while True:
            no += 1; k = (k + 1) % N; isi = no * 1000; f.tulis(k * UK, kemas(no, isi)); pasti = isi
    except OSError: putus += 1
    f.sisa = None
    no, k, isi = pulih(f)                       # menyala lagi
    if isi is None: hilang += pasti is not None
    elif pasti is not None and isi < pasti: mundur += 1
print(f"{putus:,} pemutusan daya: semua catatan hilang {hilang} kali, catatan yang sudah selesai ditulis mundur {mundur} kali")
print("catatan terakhir yang sah: nomor", no)`,
      keluaran: `10,000 pemutusan daya: semua catatan hilang 0 kali, catatan yang sudah selesai ditulis mundur 0 kali
catatan terakhir yang sah: nomor 14255`,
      catatan: 'Kuncinya: catatan baru **tidak pernah** menimpa catatan sah yang terakhir. Yang ditimpa selalu yang paling tua. Bonusnya, keausan flash tersebar rata ke 32 tempat.'
    },
    {
      petunjuk: 'Campur gangguan jaringan, daya, sensor, dan waktu. Syaratnya tentang data, bukan tentang hidup.',
      jawab: `| Jam | Gangguan |
|---|---|
| 0–1 | normal, sebagai acuan |
| 1–3 | Wi-Fi mati hidup acak setiap 1–10 menit |
| 3–4 | Wi-Fi hidup, tetapi server tidak menjawab (lebih jahat daripada mati) |
| 4–6 | daya dicabut acak setiap 20–120 detik |
| 6–7 | sensor dicabut, lalu dipasang lagi |
| 7–8 | server menjawab dengan galat dan pesan ganda |
| 8–9 | jam server melompat 2 jam ke belakang |
| 9–10 | normal lagi: apakah semuanya pulih? |

**Lulus kalau**

- Setiap pembacaan yang tercatat sampai ke server **tepat satu kali** setelah gangguan berakhir
- Lubang data hanya selama daya benar-benar mati, ditambah paling lama 10 detik
- Memori bebas di jam 10 tidak lebih rendah dari jam 1, dalam batas goyangannya
- Tidak ada nyala ulang karena watchdog di luar yang disengaja
- Data dari sensor yang lepas ditandai, bukan dikirim sebagai 0`
    }
  ]
});

TOPICS.push({
  id: 'uji-terima',
  judul: 'Uji Penerimaan, Pengambilan Sampel & Laporan Uji',
  kategori: 'uji-siskom',
  tag: ['uji penerimaan', 'sampling', 'AQL', 'kurva OC', 'ketertelusuran', 'laporan uji', 'FAT', 'SAT', 'ketidakpastian'],
  ringkas: 'Seribu alat datang dari pabrik. Kamu tidak mungkin menguji semuanya. Berapa yang harus diambil, dan kapan harus menolak?',

  fungsi: `**Memutuskan dengan adil apakah barang atau sistem layak diterima, dengan bukti yang bisa ditunjukkan.**

Terpakai di:

- **Pembelian** komponen dan perangkat dalam jumlah besar
- **Serah terima proyek** kepada klien
- **Pengadaan**: komputer laboratorium, alat sensor
- **Pemeriksaan** produksi sendiri`,

  feynman: {
    inti: `Kamu membeli sekarung beras. Apakah kamu memeriksa setiap butir? Tidak. Kamu ambil segenggam dari beberapa tempat, melihatnya, lalu memutuskan.

Ada dua cara untuk salah. **Menolak karung yang baik** karena kebetulan segenggam itu jelek: penjual dirugikan. **Menerima karung yang buruk** karena kebetulan segenggam itu bagus: kamu yang dirugikan. Mengambil lebih banyak mengurangi keduanya, tetapi memakan waktu.

Yang mengejutkan: yang penting **jumlah yang diambil**, bukan persentasenya. Segenggam 50 butir memberi keyakinan yang hampir sama untuk karung 5 kilo maupun gudang 5 ton, asalkan diambil acak.

Untuk sistem buatan (aplikasi, alat), penerimaannya berbeda: setiap janji di awal harus punya satu uji, dan setiap uji punya angka.`,
    istilah: [
      { awam: 'batas cacat yang masih dianggap wajar', teknis: 'AQL' },
      { awam: 'kurva peluang diterima terhadap mutu', teknis: 'kurva OC' },
      { awam: 'diuji di pabrik sebelum dikirim', teknis: 'FAT' },
      { awam: 'diuji lagi di tempat pelanggan', teknis: 'SAT' },
      { awam: 'setiap kebutuhan tersambung ke ujinya', teknis: 'ketertelusuran' }
    ],
    uji: [
      'Kenapa "ambil 10%" bukan aturan yang baik?',
      'Kenapa penjual dan pembeli harus sepakat tentang aturannya **sebelum** barang datang?',
      'Kenapa laporan uji harus menyebut nomor seri alat ukurnya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih jumlah sampel, menghitung risikonya, menyusun daftar uji penerimaan, dan menulis laporan yang bisa diulang orang lain.',
    alat: ['Daftar kebutuhan', 'Python', 'Formulir laporan'],
    langkah: [
      { judul: 'Sepakati dulu', isi: 'Apa yang disebut cacat? Berapa yang masih boleh?' },
      { judul: 'Pilih rencana sampelnya', isi: 'n buah, terima kalau cacatnya paling banyak c.' },
      { judul: 'Ambil secara acak', isi: 'Bukan dari kotak paling atas.' },
      { judul: 'Uji dan catat setiap hasil', isi: 'Termasuk yang lulus, dengan nilainya.' },
      { judul: 'Putuskan menurut aturan', isi: 'Bukan menurut perasaan hari itu.' }
    ],
    cek: [
      'Alat ukurnya sudah dikalibrasi dan ditulis nomornya',
      'Nilai yang berada di dekat batas diperlakukan dengan aturan tertulis',
      'Laporan bisa diulang orang yang tidak hadir'
    ]
  },

  judulLogicSyntax: 'Bedah Kode: mencari rencana sampel yang adil untuk kedua pihak',

  konsep: `
**Rencana sampel tunggal (n, c)**: ambil n, terima kalau cacatnya ≤ c

\`P(terima) = Σ C(n, k)·pᵏ·(1 − p)ⁿ⁻ᵏ\` untuk k = 0 sampai c

| Risiko | Arti | Biasanya |
|---|---|---|
| Produsen (α) | barang baik ditolak | 5% |
| Konsumen (β) | barang buruk diterima | 10% |

**AQL** (*acceptable quality limit*): mutu yang hampir selalu diterima. Bukan jumlah cacat yang "boleh dikirim". Tabel ISO 2859-1 memberi n dan c menurut ukuran lot. Contoh: lot 1.000, AQL 1% → n = 80, c = 2.

**Aturan nol cacat**: untuk 95% yakin cacatnya di bawah p, uji **3/p** barang tanpa satu pun cacat. Di bawah 1%: 300 buah.

**Tingkat cacat**

| Tingkat | Contoh | AQL umum |
|---|---|---|
| Kritis | bisa melukai | 0 |
| Mayor | tidak berfungsi | 1% |
| Minor | gores | 4% |

**Ketidakpastian dan batas**: kalau alat ukurmu ±0,5 °C dan batasnya 60 °C, hasil 59,8 **belum tentu** lulus. Sepakati: terima hanya di bawah 59,5 (*guard band*), atau terima apa adanya dengan risiko bersama.

**Penerimaan sistem**

\`kebutuhan → kasus uji → hasil → bukti\`

Setiap baris harus lengkap. Kebutuhan tanpa uji tidak pernah dibuktikan. Uji tanpa kebutuhan mungkin tidak perlu.

**Laporan uji yang baik**: apa yang diuji (versi, nomor seri), kapan dan oleh siapa, alat dan kalibrasinya, lingkungan, langkah, **hasil mentah**, penyimpangan dari rencana, dan kesimpulan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`from math import comb

def terima(n, c, p):
    return sum(comb(n, k) * p ** k * (1 - p) ** (n - k) for k in range(c + 1))

def rencana(baik, buruk, alfa=0.05, beta=0.10):
    for n in range(1, 2000):
        for c in range(0, n):
            if terima(n, c, buruk) > beta: break                 # c lebih besar pasti lebih buruk
            if terima(n, c, baik) >= 1 - alfa: return n, c`,
      penjelasan: `
Dua pihak, dua tuntutan. Penjual: "barang dengan cacat 1% harus diterima 95 dari 100 kali." Pembeli: "barang dengan cacat 6% harus ditolak 90 dari 100 kali."

Fungsi ini mencari n **terkecil** yang memuaskan keduanya. Kalau jarak antara "baik" dan "buruk" dibuat makin dekat, n melonjak. Membedakan 1% dari 2% butuh ratusan barang, sedangkan 1% dari 10% cukup puluhan.

\`break\` memakai sifat yang mudah dilihat: menaikkan c selalu memperbesar peluang diterima. Begitu risikonya terlewati, tidak perlu mencoba c yang lebih besar.
`
    }
  ],

  kode: {
    python: String.raw`# Kurva OC, "ambil 10%" yang menipu, rencana yang adil, guard band, dan tabel ketertelusuran
from math import comb
import random
random.seed(9)
def terima(n, c, p): return sum(comb(n, k) * p ** k * (1 - p) ** (n - k) for k in range(c + 1))
print("1) Peluang lot diterima (kurva OC)")
print("   cacat sebenarnya:   0,5%    1%    2%    4%    8%")
for n, c in ((20, 0), (80, 2), (200, 5)): print(f"   ambil {n:>3}, boleh {c}:  " + " ".join(f"{terima(n, c, p):5.0%}" for p in (.005, .01, .02, .04, .08)))

def hiper(N, D, n, c): return sum(comb(D, k) * comb(N - D, n - k) for k in range(c + 1)) / comb(N, n)
print("\n2) Aturan 'ambil 10%, tolak kalau ada satu cacat' untuk lot yang cacatnya sama-sama 4%")
for N in (50, 200, 1000): print(f"   lot {N:>4}: diambil {N // 10:>3}, tetap diterima {hiper(N, N * 4 // 100, N // 10, 0):.0%}")
print("   mutunya sama, nasibnya berbeda. Jumlah sampel tetap 50:")
for N in (200, 1000, 10000): print(f"   lot {N:>5}: diterima {hiper(N, N * 4 // 100, 50, 0):.0%}")

def rencana(a, b):
    for n in range(1, 2000):
        for c in range(n):
            if terima(n, c, b) > 0.10: break
            if terima(n, c, a) >= 0.95: return n, c
print("\n3) Rencana adil: 1% diterima 95%, dan mutu buruk ditolak 90%")
for b in (0.02, 0.04, 0.06, 0.10): n, c = rencana(0.01, b); print(f"   buruk = {b:.0%}: ambil {n:>4}, boleh {c}")

print("\n4) Suhu kerja harus di bawah 60 C, alat ukur berketidakpastian +-0,5 C (2 sigma)")
for jaga in (0, 0.25, 0.5):
    buruk = tolak = m = 0
    for _ in range(200000):
        s = random.gauss(58.8, 0.8); u = s + random.gauss(0, 0.25); m += s < 60
        buruk += u < 60 - jaga and s >= 60; tolak += u >= 60 - jaga and s < 60
    print(f"   lulus kalau terbaca < {60 - jaga:.2f}: buruk yang lolos {buruk / 2000:.2f}%, baik yang ditolak {tolak / 2000:.1f}%")

KEB = {"K1": "membaca suhu +-0,5 C", "K2": "alarm dalam 5 detik", "K3": "tahan 24 jam tanpa listrik", "K4": "data tidak hilang saat Wi-Fi putus", "K5": "kotak tahan percikan"}
UJI = [("U1", ["K1"], "lulus"), ("U2", ["K2"], "gagal"), ("U3", ["K4"], "lulus"), ("U4", ["K1", "K2"], "lulus"), ("U5", [], "lulus")]
print("\n5) Ketertelusuran")
for k, t in KEB.items():
    h = [(u, r) for u, ks, r in UJI if k in ks]; s = "BELUM DIUJI" if not h else "GAGAL" if any(r == "gagal" for _, r in h) else "terpenuhi"
    print(f"   {k} {t:<36} {s:<12} {' '.join(u for u, _ in h)}")
print("   uji tanpa kebutuhan:", [u for u, k, _ in UJI if not k])`
  },

  output: `1) Peluang lot diterima (kurva OC)
   cacat sebenarnya:   0,5%    1%    2%    4%    8%
   ambil  20, boleh 0:    90%   82%   67%   44%   19%
   ambil  80, boleh 2:    99%   95%   78%   37%    4%
   ambil 200, boleh 5:   100%   98%   79%   19%    0%

2) Aturan 'ambil 10%, tolak kalau ada satu cacat' untuk lot yang cacatnya sama-sama 4%
   lot   50: diambil   5, tetap diterima 81%
   lot  200: diambil  20, tetap diterima 42%
   lot 1000: diambil 100, tetap diterima 1%
   mutunya sama, nasibnya berbeda. Jumlah sampel tetap 50:
   lot   200: diterima 10%
   lot  1000: diterima 12%
   lot 10000: diterima 13%

3) Rencana adil: 1% diterima 95%, dan mutu buruk ditolak 90%
   buruk = 2%: ambil 1235, boleh 18
   buruk = 4%: ambil  198, boleh 4
   buruk = 6%: ambil  110, boleh 3
   buruk = 10%: ambil   52, boleh 2

4) Suhu kerja harus di bawah 60 C, alat ukur berketidakpastian +-0,5 C (2 sigma)
   lulus kalau terbaca < 60.00: buruk yang lolos 1.19%, baik yang ditolak 2.2%
   lulus kalau terbaca < 59.75: buruk yang lolos 0.28%, baik yang ditolak 6.5%
   lulus kalau terbaca < 59.50: buruk yang lolos 0.03%, baik yang ditolak 13.5%

5) Ketertelusuran
   K1 membaca suhu +-0,5 C                 terpenuhi    U1 U4
   K2 alarm dalam 5 detik                  GAGAL        U2 U4
   K3 tahan 24 jam tanpa listrik           BELUM DIUJI  
   K4 data tidak hilang saat Wi-Fi putus   terpenuhi    U3
   K5 kotak tahan percikan                 BELUM DIUJI  
   uji tanpa kebutuhan: ['U5']`,

  proyek: [
    {
      nama: 'Janji yang bisa diuji (SRS sistem perusahaan pertanian, Rekayasa Perangkat Lunak)',
      isi: `Di mata kuliah Rekayasa Perangkat Lunak, dokumen kebutuhan yang kususun untuk situs perusahaan pertanian presisi memuat angka: dasbor tampil dalam **3 detik** pada jaringan 4G, daftar calon pelanggan dalam **2 detik**, sesi berakhir setelah **30 menit**, dan ketersediaan **99,9%**.

Tiga yang pertama siap menjadi uji penerimaan. Tinggal ditambah: diukur di mana, berapa kali, dan apa yang dilaporkan. "3 detik" pada percobaan terbaik sangat berbeda dengan "95 dari 100 percobaan di bawah 3 detik".

Yang keempat hampir mustahil diuji saat serah terima. Ketersediaan 99,9% berarti mati paling lama 8,8 jam **setahun**. Untuk membuktikannya butuh setahun. Yang bisa disepakati saat penerimaan adalah **rancangannya** (pemantauan, cadangan, waktu pemulihan yang sudah dilatih), lalu angkanya dipantau dalam masa garansi. Kebutuhan yang tidak bisa diuji perlu ditulis ulang sebelum ditandatangani, bukan sesudahnya.`
    }
  ],

  kesalahanUmum: [
    { salah: 'Mengambil sampel dari kotak paling atas.', kenapa: 'Penjual tahu itu.', benar: 'Acak dari seluruh lot, dengan nomor yang diundi.' },
    { salah: 'Mengulang sampel sampai lulus.', kenapa: 'Barang buruk pun akhirnya lulus.', benar: 'Satu kesempatan, atau rencana ganda yang disepakati di awal.' },
    { salah: 'Menulis hanya "OK" di laporan.', kenapa: 'Tidak bisa diperiksa atau dibandingkan.', benar: 'Tulis nilai terukur dan batasnya.' },
    { salah: 'Menganggap lulus sampel berarti semua barang baik.', kenapa: 'Rencana 80/2 masih menerima lot bercacat 2% sekitar tiga dari empat kali.', benar: 'Sebutkan risikonya, dan uji semua untuk cacat kritis.' }
  ],

  analogi: `Bayangkan **mencicipi masakan untuk pesta**.

Satu sendok cukup untuk panci kecil maupun panci besar, **asalkan diaduk**. Mengambil "10% dari panci" akan membuatmu kenyang sebelum pestanya mulai.

Kalau yang kamu cari racun, jangan memakai satu sendok. Untuk yang bisa membunuh, tidak ada sampel yang cukup. Periksa **sumbernya**.`,

  latihan: [
    'Rencana n = 50, c = 1. Berapa peluang menerima lot dengan cacat 2%?',
    'Kamu ingin 95% yakin bahwa cacatnya di bawah 0,5%. Berapa barang yang harus diuji tanpa cacat?',
    'Batas berat 100 ± 2 g, timbangan ± 0,3 g. Berapa batas lulus dengan guard band penuh? Bagaimana dengan hasil 101,9 g?',
    'Tulis simulasi "sampel berurutan": terus mengambil sampai yakin, dan bandingkan rata-rata jumlahnya dengan rencana tetap.',
    'Susun uji penerimaan untuk 30 komputer laboratorium baru: apa yang diperiksa pada semuanya, apa yang pada sampel, dan apa yang ditulis di berita acara.'
  ],
  kunci: [
    {
      petunjuk: 'P(0) + P(1).',
      jawab: `0,98⁵⁰ = 0,364. 50 × 0,02 × 0,98⁴⁹ = 0,372

Total: **73,6%**

Rencana itu longgar untuk cacat 2%.`
    },
    {
      petunjuk: 'Aturan tiga.',
      jawab: '3/0,005 = **600 barang**'
    },
    {
      petunjuk: 'Persempit batasnya sebesar ketidakpastian.',
      jawab: `Lulus kalau di antara **98,3 dan 101,7 g**

101,9 g berada di dalam batas asli, tetapi di daerah ragu: nilai sebenarnya bisa 102,2. Menurut guard band, ia **tidak lulus**. Boleh diulang dengan timbangan yang lebih teliti, kalau aturannya sudah disepakati sebelumnya.`
    },
    {
      petunjuk: 'Setiap barang menggeser skor. Berhenti saat skornya melewati salah satu batas (Wald, SPRT).',
      bahasa: 'python',
      kode: `import math, random
def sprt(p, p0=0.01, p1=0.06, a=0.05, b=0.10):
    atas, bawah = math.log((1 - b) / a), math.log(b / (1 - a)); s = n = 0
    while bawah < s < atas and n < 1000:
        n += 1
        s += math.log(p1 / p0) if random.random() < p else math.log((1 - p1) / (1 - p0))
    return n, s <= bawah
random.seed(11)
print("cacat   diterima   rata-rata diambil")
for p in (0.0, 0.01, 0.03, 0.06, 0.15):
    h = [sprt(p) for _ in range(3000)]
    print(f"{p:5.0%}    {sum(t for _, t in h) / 3000:6.1%}   {sum(n for n, _ in h) / 3000:6.1f}")`,
      keluaran: `cacat   diterima   rata-rata diambil
   0%    100.0%     44.0
   1%     97.2%     64.1
   3%     55.7%     85.2
   6%     10.6%     51.1
  15%      0.2%     15.7`,
      catatan: 'Rencana tetap yang setara selalu membutuhkan **110** barang (lihat contoh kode nomor 3). Cara berurutan memutuskan lebih cepat untuk mutu yang jelas baik atau jelas buruk, dan hanya lama di daerah abu-abu. Harganya: tidak bisa direncanakan berapa lama ujinya, dan harus diuji satu per satu.'
    },
    {
      petunjuk: 'Pisahkan yang murah diperiksa dari yang mahal.',
      jawab: `**Pada semua 30**: jumlah dan nomor seri, spesifikasi terbaca sistem (prosesor, RAM, SSD) sesuai pesanan, menyala dan masuk sistem, layar tanpa titik mati, semua port, dan lisensi. Dengan skrip, sekitar 5 menit per komputer.

**Pada sampel 5 yang diundi**: uji beban 2 jam dengan catatan suhu dan daya, kecepatan SSD, uji memori semalam, dan kebisingan. Kalau satu gagal, uji semuanya.

**Pada satu**: dibuka untuk memeriksa merek dan nomor komponen di dalam sesuai penawaran.

**Berita acara**

- Nomor kontrak, tanggal, dan daftar nomor seri
- Tabel hasil dengan **angka**, bukan centang saja
- Alat dan versi program ujinya
- Yang tidak sesuai, berikut tenggat perbaikannya
- Mulai dan akhir garansi, dan siapa yang dihubungi
- Tanda tangan kedua pihak

Pembayaran terakhir sebaiknya dikaitkan dengan berita acara ini, bukan dengan tanggal kedatangan barang.`
    }
  ]
});
