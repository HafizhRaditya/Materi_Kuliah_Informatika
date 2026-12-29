/* ============================================================
   komputer-masyarakat.js — materi Komputer dan Masyarakat
   (IF21B02, mata kuliah pilihan)

   ============================================================
   CATATAN KEJUJURAN — HARAP DIBACA
   ============================================================
   Mata kuliah ini (2 SKS) BELUM diambil, jadi belum ada slide
   atau RPS dosen. Kerangkanya disusun dari deskripsi resmi di
   dokumen Kurikulum 2021 (demografi internet, pekerjaan,
   pemerintahan, masyarakat informasi, kritik), silabus sejenis
   dari kampus lain, dan rujukan:

     - van Dijk, The Digital Divide
     - Salganik, Dodds & Watts (2006), percobaan pasar musik
     - Vosoughi, Roy & Aral (2018), penyebaran kabar keliru
     - Sweeney (2000), keunikan orang dari data demografi
     - Leveson & Turner (1993), penyelidikan Therac-25
     - Reason, Human Error (model keju Swiss)

   Kode etik, UU ITE, UU PDP, hak cipta, dan bias AI ada di
   Hukum dan Etika; aksesibilitas ada di Interaksi Manusia dan
   Komputer; di sini tidak diulang.

   Banyak hal di mata kuliah ini diperdebatkan orang. Catatan
   ini berusaha menunjukkan MEKANISMENYA dengan simulasi, bukan
   menentukan siapa yang benar. Simulasi dengan angka andaian
   menunjukkan apa yang BISA terjadi, bukan apa yang sedang
   terjadi di masyarakat.

   Semua contoh ditulis dengan Python murni tanpa pustaka
   tambahan, dan isi `output` disalin dari hasil eksekusinya.
   Percobaan di "Dari Proyekku" dijalankan ulang untuk catatan
   ini memakai data atau aturan dari tugas kuliah; percobaan
   itu bukan bagian dari tugas aslinya.

   TAMBAHAN 27 Des 2026: menutup pokok bahasan yang lazim
   tetapi belum ada:
   - Layar, Kesehatan & Keselamatan di Dunia Digital
   - Limbah Elektronik, Aksesibilitas & Budaya Digital
   ============================================================ */

TOPICS.push({
  id: 'kommas-kesenjangan',
  judul: 'Kesenjangan Digital & Layanan Publik',
  kategori: 'kommas',
  tag: ['kesenjangan digital', 'digital divide', 'akses internet', 'gini', 'e-government', 'inklusi digital', 'berat halaman'],
  ringkas: 'Punya internet, bisa memakainya, dan mendapat manfaat darinya adalah tiga hal berbeda. Sebagian jaraknya ditentukan oleh programmer.',

  fungsi: `**Mengenali siapa yang tertinggal oleh sebuah layanan digital, dan bagian mana yang bisa kita perbaiki.**

Terpakai di:

- **Layanan pemerintah** — pajak, bantuan, dan antrean pindah ke aplikasi
- **Sekolah** — tugas daring menganggap semua punya laptop
- **Produk apa pun** — berapa calon pengguna yang gagal di langkah pertama?
- **Membaca statistik** — "70% sudah terhubung" berarti apa?`,

  feynman: {
    inti: `Kota membangun kolam renang gratis. Ada orang yang rumahnya terlalu jauh. Ada yang tinggal di sebelahnya tetapi **tidak bisa berenang**. Ada yang bisa berenang tetapi bekerja sampai malam.

Kalau yang dihitung hanya "berapa orang tinggal dekat kolam", semuanya tampak beres.

Internet sama. Tingkat pertama adalah punya sambungan. Tingkat kedua adalah bisa memakainya. Tingkat ketiga adalah hidupnya menjadi lebih baik karenanya. Jarak antarorang biasanya **melebar** di setiap tingkat.`,
    istilah: [
      { awam: 'jarak antara yang terhubung dan tidak', teknis: 'kesenjangan digital tingkat pertama' },
      { awam: 'jarak kemampuan memakai', teknis: 'tingkat kedua' },
      { awam: 'jarak manfaat yang didapat', teknis: 'tingkat ketiga' },
      { awam: 'angka ketimpangan dari 0 sampai 1', teknis: 'koefisien Gini' },
      { awam: 'layanan publik lewat jaringan', teknis: 'e-government' }
    ],
    uji: [
      'Kenapa menghitung sambungan saja menutupi ketimpangan?',
      'Kenapa survei daring tentang internet selalu tampak menggembirakan?',
      'Bagian mana dari kesenjangan yang bisa diubah programmer?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung ketimpangan, memperkirakan siapa yang gagal memakai layananmu, dan mengurangi beban halamannya.',
    alat: ['Pembatas jaringan di DevTools', 'Lighthouse', 'Python'],
    langkah: [
      { judul: 'Tanya siapa yang harus bisa',
        isi: `Untuk layanan publik jawabannya semua orang.` },
      { judul: 'Telusuri langkahnya',
        isi: `Punya ponsel, punya sinyal, paham, punya dokumen.` },
      { judul: 'Uji di keadaan buruk',
        isi: `Ponsel murah, 3G, layar retak, cahaya terik.` },
      { judul: 'Sediakan jalan lain',
        isi: `Loket, telepon, atau orang yang membantu.` },
      { judul: 'Laporkan per kelompok',
        isi: `Rata-rata menutupi yang tertinggal.` }
    ],
    cek: [
      'Hasil dilaporkan per kelompok',
      'Ada jalan tanpa aplikasi',
      'Halaman dicoba di jaringan lambat',
      'Bahasanya dimengerti orang yang baru pertama kali'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — rata-rata 61% yang menyembunyikan angka 15%',

  konsep: `
**Mengukur ketimpangan**

Gini 0 berarti semua orang sama; mendekati 1 berarti satu orang memegang semuanya. Rata-rata tidak bisa menunjukkan ini. Dua desa bisa punya rata-rata jam internet yang sama dengan keadaan yang jauh berbeda.

**Yang bisa diatur programmer**

| Keputusan | Akibat |
|---|---|
| berat halaman | waktu dan kuota orang |
| jumlah permintaan | berlipat di jaringan jauh |
| versi sistem operasi minimum | ponsel lama tersingkir |
| wajib surel | orang tanpa surel berhenti di sini |

**Layanan publik berbeda dari produk**

Toko boleh memilih pelanggannya. Kantor pajak tidak. Karena itu "sebagian besar bisa" bukan ukuran yang cukup untuk layanan pemerintah, dan loket tetap diperlukan walaupun jarang dipakai.

Sisi baiknya juga nyata: layanan daring yang dirancang baik menghemat perjalanan setengah hari bagi orang yang rumahnya jauh. Yang menentukan adalah apakah jalan lamanya ditutup.

**Dua pandangan**

Sebagian orang berpendapat kesenjangan akan tertutup sendiri seiring harga turun. Sebagian lain menunjukkan bahwa setelah aksesnya merata, jarak kemampuan dan manfaat tetap tinggal. Keduanya punya data; bedanya ada pada **tingkat** yang diukur.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`s = sorted(X)
gini = sum((2 * i - n + 1) * x for i, x in enumerate(s))
gini = gini / (n * sum(s))`,
      penjelasan: `
**Bagian 1**: aplikasi 8 MB muncul dalam 1,5 detik di serat optik dan **432 detik** di sinyal tepi. Halaman teks 60 KB: 5,3 detik.

**Bagian 3**: pada desa buatan ini, Gini naik dari 0,40 (punya internet), ke 0,69 (jam memakai), ke **0,86** (jam untuk belajar atau bekerja). Datanya karangan, tetapi mekanismenya umum: setiap syarat tambahan menyaring lagi.

**Bagian 4**: kalau hanya lewat aplikasi, 72% orang di bawah 60 tahun berhasil dan **15%** orang di atasnya. Rata-ratanya 61%, dan laporan yang hanya menyebut angka itu tidak akan menimbulkan pertanyaan. Dengan loket, 15% menjadi 88%.

**Bagian 5**: survei daring melaporkan 79% puas, sebenarnya 65%. Yang tidak puas tidak bisa mengisi surveinya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kesenjangan digital: akses, kemampuan, dan
# manfaat. Lalu apa yang bisa diatur programmer?
# ============================================
import random

r = random.Random(2)
print("1) Halaman yang sama di jaringan berbeda (detik)")
JARINGAN = {"serat optik": (50, 20), "4G ramai": (6, 80),
            "3G": (1, 200), "sinyal tepi": (.15, 600)}  # Mbit/dtk, ms
HAL = {"teks 60 KB": (60, 3), "situs berita 3 MB": (3000, 60),
       "aplikasi 8 MB": (8000, 40)}
print(f"   {'':<18}" + "".join(f"{n:>13}" for n in JARINGAN))
for n, (kb, minta) in HAL.items():
    t = [kb * 8 / 1000 / m + (3 + minta / 6) * rtt / 1000
         for m, rtt in JARINGAN.values()]
    print(f"   {n:<18}" + "".join(f"{x:13.1f}" for x in t))

print("\n2) Berapa bagian dari penghasilan?")
for n, gaji in (("Rp1,5 juta", 1.5e6), ("Rp5 juta", 5e6),
                ("Rp20 juta", 20e6)):
    print(f"   penghasilan {n:<10}: paket Rp100.000 ="
          f" {1e5 / gaji:.1%}")

print("\n3) Mengukur ketimpangan")


def gini(X):
    X = sorted(X)
    n = len(X)
    return sum((2 * i - n + 1) * x for i, x in enumerate(X)) / (n * sum(X))


desa = {"punya internet": [1] * 60 + [0] * 40,
        "jam memakai": [0] * 40 + [r.expovariate(1 / 2) for _ in range(60)],
        "jam untuk belajar atau kerja": [0] * 40 + [
            r.expovariate(1 / 2) * (r.random() < .35) for _ in range(60)]}
for n, X in desa.items():
    X = sorted(X, reverse=True)
    print(f"   {n:<29}: Gini {gini(X):.2f}, seperlima teratas memegang"
          f" {sum(X[:20]) / sum(X):.0%}")

print("\n4) Layanan pindah ke aplikasi: siapa yang tertinggal?")
N = 100000
selesai = {"hanya aplikasi": [0, 0], "aplikasi + loket": [0, 0]}
for _ in range(N):
    tua = r.random() < .2
    p = (.55, .45, .6) if tua else (.95, .9, .85)
    bisa = all(r.random() < x for x in p)   # ponsel, sinyal, paham
    for c in selesai:
        if bisa or (c != "hanya aplikasi" and r.random() < .85):
            selesai[c][tua] += 1
for c, (m, t) in selesai.items():
    print(f"   {c:<17}: di bawah 60 th {m / (.8 * N):.0%},"
          f" di atas 60 th {t / (.2 * N):.0%}")
print("   rata-rata 'hanya aplikasi':"
      f" {sum(selesai['hanya aplikasi']) / N:.0%}, menutupi yang tertinggal")

print("\n5) Siapa yang ikut survei daring?")
A = [(r.random() < .7) for _ in range(50000)]
jawab = [d for d in A if d or r.random() < .05]
puas = lambda d: r.random() < (.8 if d else .3)
print(f"   puas menurut survei daring {sum(map(puas, jawab)) / len(jawab):.0%}"
      f", sebenarnya {sum(map(puas, A)) / len(A):.0%}")`
  },

  output: `1) Halaman yang sama di jaringan berbeda (detik)
                       serat optik     4G ramai           3G  sinyal tepi
   teks 60 KB                  0.1          0.4          1.2          5.3
   situs berita 3 MB           0.7          5.0         26.6        167.8
   aplikasi 8 MB               1.5         11.4         65.9        432.5

2) Berapa bagian dari penghasilan?
   penghasilan Rp1,5 juta: paket Rp100.000 = 6.7%
   penghasilan Rp5 juta  : paket Rp100.000 = 2.0%
   penghasilan Rp20 juta : paket Rp100.000 = 0.5%

3) Mengukur ketimpangan
   punya internet               : Gini 0.40, seperlima teratas memegang 33%
   jam memakai                  : Gini 0.69, seperlima teratas memegang 70%
   jam untuk belajar atau kerja : Gini 0.86, seperlima teratas memegang 97%

4) Layanan pindah ke aplikasi: siapa yang tertinggal?
   hanya aplikasi   : di bawah 60 th 72%, di atas 60 th 15%
   aplikasi + loket : di bawah 60 th 96%, di atas 60 th 88%
   rata-rata 'hanya aplikasi': 61%, menutupi yang tertinggal

5) Siapa yang ikut survei daring?
   puas menurut survei daring 79%, sebenarnya 65%`,

  proyek: [
    {
      nama: 'Seberapa berat situs catatan ini?',
      isi: `Aku menulis tentang kesenjangan digital di situs yang belum pernah kutimbang. Untuk catatan ini kutimbang, sebelum mata kuliah ini ditambahkan. Semua materi diunduh **sekaligus** saat halaman pertama dibuka: 65 berkas, 9,4 MB, atau **2,83 MB** setelah dimampatkan.

| Jaringan | Waktu unduh saja |
|---|---|
| 4G ramai, 6 Mbit/detik | 3,8 detik |
| 3G, 1 Mbit/detik | 23 detik |
| sinyal tepi, 0,15 Mbit/detik | **151 detik** |

Dua setengah menit menatap layar, untuk membaca satu topik yang rata-rata hanya **8 KB**. Aku tidak pernah merasakannya karena selalu membukanya di laptop dengan Wi-Fi.

Setelah angka itu tertulis, aku tidak bisa lagi pura-pura tidak tahu, jadi situsnya diperbaiki. Sekarang yang diunduh di awal hanya kerangka dan daftar judul, sekitar **42 KB** setelah dimampatkan. Isi satu mata kuliah diambil saat topiknya dibuka.

Yang sempat menahannya adalah pencarian, karena ia membutuhkan seluruh isi. Jalan keluarnya: judul bisa dicari langsung, dan sisanya baru diunduh saat kotak pencarian disentuh. Jadi yang memakai pencarian tetap membayar penuh, tetapi yang hanya membaca tidak ikut membayar.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengukur keberhasilan dari rata-rata',
      kenapa: 'Kelompok yang tertinggal tidak terlihat.',
      benar: 'Pecah menurut umur, daerah, dan perangkat.'
    },
    {
      salah: 'Menutup loket setelah aplikasi jadi',
      kenapa: 'Yang paling butuh justru tersingkir.',
      benar: 'Kurangi loketnya pelan-pelan, sambil mengukur.'
    },
    {
      salah: 'Menguji hanya di ponsel sendiri',
      kenapa: 'Ponselmu lebih baru dan jaringanmu lebih cepat.',
      benar: 'Coba ponsel murah dan jaringan dibatasi.'
    },
    {
      salah: 'Menyimpulkan dari survei daring',
      kenapa: 'Orang yang tidak daring tidak ikut menjawab.',
      benar: 'Tambahkan wawancara langsung.'
    }
  ],

  analogi: `Tangga di pintu masuk gedung. Bagi kebanyakan orang ia tidak terlihat. Bagi orang berkursi roda, ia adalah dinding. Pembangunnya tidak bermaksud melarang siapa pun; ia hanya tidak pernah memakai kursi roda.`,

  latihan: [
    'Timbang satu situs yang sering kamu buka dan hitung waktunya di 3G.',
    'Hitung Gini untuk 1, 1, 2, 6 dengan tangan.',
    'Telusuri satu layanan publik daring dan catat setiap syarat tersembunyinya.',
    'Rancang versi 100 KB dari halaman utama proyekmu.'
  ],
  kunci: [
    {
      petunjuk: 'Buka alat pengembang di peramban, tab Network, muat ulang tanpa cache. Catat dua angka: ukuran yang ditransfer dan banyaknya permintaan.',
      jawab: '**Contoh pencatatan** (angkanya contoh, ganti dengan punyamu):',
      bahasa: 'python',
      kode: `JARINGAN = {"4G ramai": (6, 80), "3G": (1, 200), "sinyal tepi": (.15, 600)}      # Mbit/detik, jeda dalam ms
def detik(kb, minta, mbit, jeda): return kb * 8 / 1000 / mbit + (3 + minta / 6) * jeda / 1000
SITUS = {"situs belanja": (4200, 95), "situs berita": (6800, 180), "ensiklopedia": (420, 28), "situs pemerintah": (9100, 60)}
print(f"{'':<17}{'KB':>6}{'minta':>7}" + "".join(f"{n:>13}" for n in JARINGAN) + "   kuota 30 kali buka")
for n, (kb, m) in SITUS.items(): print(f"{n:<17}{kb:>6}{m:>7}" + "".join(f"{detik(kb, m, *j):>11.0f} s" for j in JARINGAN.values()) + f"{kb * 30 / 1000:>14.0f} MB")
kb, m = SITUS["situs berita"]; print("situs berita di 3G: karena ukuran", round(kb * 8 / 1000), "s, karena banyaknya permintaan", round((3 + m / 6) * .2, 1), "s")`,
      keluaran: `                     KB  minta     4G ramai           3G  sinyal tepi   kuota 30 kali buka
situs belanja      4200     95          7 s         37 s        235 s           126 MB
situs berita       6800    180         12 s         61 s        382 s           204 MB
ensiklopedia        420     28          1 s          5 s         27 s            13 MB
situs pemerintah   9100     60         13 s         75 s        493 s           273 MB
situs berita di 3G: karena ukuran 54 s, karena banyaknya permintaan 6.6 s`,
      catatan: `**Cara mengukurnya dengan benar:**

- Pakai jendela penyamaran, supaya tidak ada yang tersisa dari kunjungan sebelumnya
- Gulir sampai bawah. Banyak gambar baru dimuat saat digulir
- Di tab yang sama ada pilihan untuk meniru jaringan lambat. Rasakan sendiri selama satu menit

**Hitungannya kasar:** ia menganggap semuanya harus selesai dimuat. Situs yang baik menampilkan teksnya lebih dulu, sehingga sudah bisa dibaca jauh sebelum selesai.`
    },
    {
      petunjuk: 'Urutkan, kalikan setiap angka dengan bobotnya (−3, −1, 1, 3 untuk empat orang), jumlahkan, lalu bagi dengan n × jumlah seluruhnya.',
      jawab: `- Bobot untuk n = 4: −3, −1, +1, +3
- (−3 × 1) + (−1 × 1) + (1 × 2) + (3 × 6) = −3 − 1 + 2 + 18 = 16
- n × jumlah = 4 × 10 = 40
- **Gini = 16 / 40 = 0,40**

**Periksa dengan dua kasus yang jawabannya sudah diketahui:**

- 5, 5, 5, 5 → (−15 − 5 + 5 + 15) = 0 → Gini **0**
- 0, 0, 0, 10 → 30 / 40 = **0,75**, bukan 1. Untuk n orang, yang paling timpang bernilai (n − 1)/n

**Cara lain yang lebih mudah dibayangkan:** rata-rata selisih antara dua orang yang dipilih acak, dibagi dua kali rata-ratanya.

**Angka yang sama bisa berarti hal yang berbeda.** Gini 0,40 bisa terjadi karena satu orang sangat kaya, atau karena separuhnya tidak punya apa-apa. Selalu tampilkan juga berapa yang dipegang seperlima teratas.`
    },
    {
      petunjuk: 'Catat bukan hanya yang tertulis di "persyaratan", tetapi juga yang baru ketahuan setelah kamu mulai.',
      jawab: `**Contoh: mendaftar antrean di sebuah layanan kesehatan lewat aplikasi** (rekaan yang bentuknya umum)

| Langkah | Syarat yang tertulis | Syarat yang tersembunyi |
|---|---|---|
| memasang aplikasi | "tersedia di toko aplikasi" | Android 9 ke atas, ruang kosong 200 MB, akun toko aplikasi |
| mendaftar | nomor identitas dan nomor ponsel | nomor ponselnya harus **aktif dan bisa menerima SMS** |
| verifikasi | foto wajah | kamera depan, cahaya cukup, bisa menengok saat diminta |
| memilih jadwal | – | dibuka jam 00.00, habis dalam beberapa menit |
| datang | "tunjukkan kode" | baterai masih ada, layarnya tidak retak |

**Siapa yang berhenti di setiap baris?** Orang tua yang ponselnya dipakai bersama cucunya. Orang yang nomornya sudah hangus. Orang yang bekerja malam. Orang yang tangannya gemetar saat verifikasi wajah.

**Yang paling banyak menyingkirkan orang biasanya bukan teknologinya,** melainkan anggapan bahwa setiap orang punya ponsel, nomor, dan surel **sendiri**.

**Tulis juga jalan lainnya:** apakah ada loket, dan apakah loketnya disebut di halaman depan?`
    },
    {
      petunjuk: 'Mulai dari pertanyaan: apa satu hal yang dicari kebanyakan orang di halaman itu? Bagikan 100 KB dengan mendahulukannya.',
      jawab: `**Contoh: halaman utama aplikasi pemesanan jadwal.** Sekarang 3,4 MB.

| Bagian | Sekarang | Versi 100 KB |
|---|---|---|
| foto besar di atas | 1.900 KB | dihapus; warna latar saja |
| pustaka JavaScript | 780 KB | 15 KB, hanya untuk memilih tanggal |
| huruf khusus, 4 ketebalan | 320 KB | huruf bawaan perangkat |
| CSS | 210 KB | 12 KB |
| foto petugas | 160 KB | 6 foto kecil, WebP, 5 KB masing-masing, dimuat saat terlihat |
| HTML dan jadwal | 30 KB | 25 KB, jadwalnya sudah ada di HTML-nya |
| **jumlah** | **3.400 KB** | **82 KB** |

**Yang berubah untuk orangnya:** di 3G, dari sekitar setengah menit menjadi kurang dari dua detik.

**Tiga aturan yang membuatnya bertahan:**

- Halamannya berguna **sebelum** JavaScript-nya datang. Formulirnya bisa dikirim tanpa JavaScript
- Ada pemeriksaan otomatis: kalau halamannya melewati 100 KB, perubahan ditolak
- Yang ingin menambah sesuatu harus menyebut apa yang dibuang

**Tanyakan juga: apa yang hilang?** Kalau tidak ada yang mengeluh setelah foto besarnya dihapus, foto itu memang untuk kita, bukan untuk mereka.`
    }
  ]
});

TOPICS.push({
  id: 'kommas-misinformasi',
  judul: 'Penyebaran Kabar Keliru',
  kategori: 'kommas',
  tag: ['misinformasi', 'hoaks', 'jejaring sosial', 'penyebaran informasi', 'cek fakta', 'ambang penularan', 'moderasi konten'],
  ringkas: 'Kabar menyebar seperti penyakit: sedikit lebih menarik membuatnya jauh lebih luas. Karena itu waktu dan sambungan lebih menentukan daripada kebenarannya.',

  fungsi: `**Memahami kenapa kabar tertentu meluas, dan langkah apa yang masuk akal untuk menahannya.**

Terpakai di:

- **Grup keluarga** — kapan pembetulan masih berguna?
- **Aplikasi pesan** — batas jumlah terusan
- **Moderasi platform** — biaya dari salah menghapus
- **Kesehatan masyarakat** — model yang sama untuk wabah`,

  feynman: {
    inti: `Satu orang berbisik kepada sepuluh temannya, dan **satu** dari mereka meneruskan. Kabarnya berjalan pelan lalu mati. Sekarang dua yang meneruskan. Dua menjadi empat, delapan, enam belas.

Beda ceritanya hanya "sedikit lebih menarik untuk diteruskan". Beda hasilnya antara lima orang dan lima ribu.

Tidak ada yang berniat jahat di sepanjang rantai itu. Setiap orang hanya meneruskan sesuatu yang menurutnya penting. Karena itu pertanyaan yang berguna bukan "siapa yang salah?", melainkan "di mana rantainya bisa dilambatkan?"`,
    istilah: [
      { awam: 'keliru, tanpa niat menipu', teknis: 'misinformasi' },
      { awam: 'keliru dan sengaja dibuat', teknis: 'disinformasi' },
      { awam: 'rata-rata penerus baru dari satu penerus', teknis: 'angka reproduksi' },
      { awam: 'sedikit orang dengan sambungan sangat banyak', teknis: 'hub' },
      { awam: 'memberi bekal sebelum kabarnya datang', teknis: 'prebunking' }
    ],
    uji: [
      'Kenapa menaikkan peluang terusan sedikit berakibat besar?',
      'Kenapa pembetulan yang datang belakangan sulit mengejar?',
      'Kenapa penyaring otomatis yang 95% tepat tetap bermasalah?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyimulasikan penyebaran di jejaring dan membandingkan beberapa cara menahannya beserta biayanya.',
    alat: ['NetworkX', 'Situs pemeriksa fakta', 'Python'],
    langkah: [
      { judul: 'Gambarkan jejaringnya',
        isi: `Siapa tersambung ke siapa.` },
      { judul: 'Tentukan aturan meneruskan',
        isi: `Peluang, batas, dan jeda.` },
      { judul: 'Jalankan berkali-kali',
        isi: `Satu kali jalan bisa sangat menyesatkan.` },
      { judul: 'Bandingkan langkahnya',
        isi: `Termasuk akibat sampingannya.` },
      { judul: 'Tulis batasnya',
        isi: `Orang bukan titik yang melempar koin.` }
    ],
    cek: [
      'Dijalankan berulang dengan rata-rata',
      'Biaya bagi kabar yang benar ikut dihitung',
      'Anggapan modelnya ditulis',
      'Kesimpulan tidak melebihi modelnya'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari 0,4% menjadi 43% dengan menaikkan satu angka',

  konsep: `
**Ambang**

Kalau setiap penerus rata-rata menghasilkan kurang dari satu penerus baru, kabarnya mati. Lebih dari satu, meledak. Di sekitar ambang itu, perubahan kecil berakibat besar.

**Hub**

Jejaring sosial tidak merata. Sebagian kecil orang memegang sangat banyak sambungan. Kabar yang sampai ke mereka meluas, sedangkan yang berputar di antara orang biasa sering padam.

**Pilihan menahan**

| Cara | Kekuatan | Biaya |
|---|---|---|
| membekali orang lebih dulu | tidak menghapus apa pun | harus menjangkau orang yang tepat |
| membatasi terusan | sederhana, tanpa menilai isi | kabar penting ikut melambat |
| membetulkan | menghormati pembaca | sering terlambat |
| menghapus otomatis | cepat | yang benar ikut terhapus |

Memilih di antaranya adalah soal nilai, bukan hanya teknik. Orang yang mengutamakan kebebasan berbicara dan yang mengutamakan pencegahan kerugian bisa membaca tabel yang sama dan memilih berbeda.

**Apa kata penelitian**

Vosoughi dkk. (2018) memeriksa sekitar 126.000 rangkaian kabar di Twitter dan menemukan kabar keliru menyebar lebih jauh dan lebih cepat daripada yang benar, terutama karena **manusia**, bukan bot. Dugaan mereka: kabar keliru lebih baru dan mengejutkan. Datanya dari satu platform dan dari kabar yang pernah diperiksa, jadi jangan diperluas begitu saja.

**Untuk diri sendiri**

Kabar yang membuatmu ingin segera meneruskan adalah kabar yang paling perlu ditunda lima menit. Cari sumber pertamanya, tanggalnya, dan apakah pihak lain memberitakannya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`for t in T[a]:
    if t not in percaya and t not in tahu and r.random() < p:
        percaya.add(t)
        n.append(t)`,
      penjelasan: `
**Bagian 2**: dimulai dari akun terkenal, kabar yang sama mencapai 3,6% orang; dari orang biasa, 0,7%.

**Bagian 3**: peluang meneruskan 5% mencapai 0,4% orang. Dua puluh persen mencapai **43,2%**. Empat kali lebih menarik, seratus kali lebih luas.

**Bagian 4**: membekali 5% orang acak hampir tidak berpengaruh (23,9% ke 20,3%). Membekali 5% yang paling terhubung menurunkannya ke 3,5%. Batas lima terusan hampir menghentikannya. Pembetulan di jam kedua hanya mengurangi sedikit, karena dalam model ini ia menyebar dari lima orang acak, bukan dari hub.

**Bagian 5**: kalau 1% kabar keliru, dari 100 yang ditandai penyaring hanya 16 yang memang keliru, dan 5% kabar benar ikut terhapus.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kabar keliru: bagaimana menyebar, dan kapan
# pembetulan masih bisa mengejarnya.
# ============================================
import random

r = random.Random(10)
N = 3000


def jejaring():
    """Orang baru cenderung mengikuti yang sudah terkenal."""
    T = [set() for _ in range(N)]
    kolam = [0, 1, 2]
    for a in range(3, N):
        for b in {r.choice(kolam) for _ in range(3)}:
            T[a].add(b)
            T[b].add(a)
            kolam += [a, b]
    return T


T = jejaring()
G = sorted(range(N), key=lambda i: -len(T[i]))
print("1) Jejaring: sedikit orang memegang banyak sambungan")
s = sum(map(len, T))
print(f"   1% teratas memegang {sum(len(T[i]) for i in G[:N // 100]) / s:.0%}"
      f" sambungan; orang biasa {len(T[G[N // 2]])}")


def sebar(awal, p=.10, kebal=(), betul=None, batas=None, pb=.10):
    """p: peluang meneruskan. betul: jam pembetulan mulai beredar."""
    percaya, tahu = {awal}, set(kebal)
    baru, baru_b = [awal], []
    for jam in range(1, 60):
        if betul == jam:
            b = [r.randrange(N) for _ in range(5)]
            tahu |= set(b)
            baru_b = b
        nb = []
        for a in baru_b:
            for t in T[a]:
                if t not in tahu and r.random() < pb:
                    tahu.add(t)
                    nb.append(t)
        baru_b = nb
        n = []
        for a in baru:
            if a in tahu:
                continue
            kirim = list(T[a])
            if batas:
                kirim = r.sample(kirim, min(batas, len(kirim)))
            for t in kirim:
                if t not in percaya and t not in tahu and r.random() < p:
                    percaya.add(t)
                    n.append(t)
        baru = n
        if not baru:
            break
    return len(percaya)


def rata(f, k=150):
    return sum(f() for _ in range(k)) / k / N


print("\n2) Dimulai dari siapa?")
print(f"   orang biasa   : {rata(lambda: sebar(r.randrange(N))):.1%}"
      " terpapar")
print(f"   akun terkenal : {rata(lambda: sebar(G[r.randrange(10)])):.1%}")

awal = lambda: G[r.randrange(10)]
print("\n3) Sedikit lebih menarik, jauh lebih luas")
for p in (.05, .10, .15, .20):
    print(f"   diteruskan {p:.0%}: {rata(lambda: sebar(awal(), p)):.1%}")

print("\n4) Mencegah, membatasi, atau membetulkan?")
acak = r.sample(range(N), N // 20)
for n, k in (("dibiarkan", {}), ("5% orang acak dibekali", dict(kebal=acak)),
             ("5% paling terhubung dibekali", dict(kebal=G[10:10 + N // 20])),
             ("paling banyak 5 terusan", dict(batas=5)),
             ("dibetulkan mulai jam ke-2", dict(betul=2)),
             ("dibetulkan mulai jam ke-5", dict(betul=5))):
    print(f"   {n:<30}: {rata(lambda: sebar(awal(), .15, **k)):.1%}")

print("\n5) Pendeteksi otomatis 95% tepat")
for salah in (.01, .10):
    b, k = salah * .95, (1 - salah) * .05
    print(f"   {salah:.0%} kabar keliru: dari 100 yang ditandai,"
          f" {100 * b / (b + k):.0f} memang keliru;"
          f" {k:.1%} kabar benar ikut dihapus")`
  },

  output: `1) Jejaring: sedikit orang memegang banyak sambungan
   1% teratas memegang 10% sambungan; orang biasa 4

2) Dimulai dari siapa?
   orang biasa   : 0.7% terpapar
   akun terkenal : 3.6%

3) Sedikit lebih menarik, jauh lebih luas
   diteruskan 5%: 0.4%
   diteruskan 10%: 4.5%
   diteruskan 15%: 23.8%
   diteruskan 20%: 43.2%

4) Mencegah, membatasi, atau membetulkan?
   dibiarkan                     : 23.9%
   5% orang acak dibekali        : 20.3%
   5% paling terhubung dibekali  : 3.5%
   paling banyak 5 terusan       : 0.1%
   dibetulkan mulai jam ke-2     : 21.9%
   dibetulkan mulai jam ke-5     : 23.6%

5) Pendeteksi otomatis 95% tepat
   1% kabar keliru: dari 100 yang ditandai, 16 memang keliru; 5.0% kabar benar ikut dihapus
   10% kabar keliru: dari 100 yang ditandai, 68 memang keliru; 4.5% kabar benar ikut dihapus`,

  proyek: [
    {
      nama: 'Memeriksa sumber di catatanku sendiri',
      isi: `Menulis topik ini membuatku melihat ke belakang: berapa banyak kalimat di situs ini yang kutulis karena **terasa benar**?

Untuk mata kuliah pilihan yang terakhir ini, pernyataan tentang proyekku dicocokkan dengan kode sumbernya, dan angka dengan keluaran programnya. Beberapa yang tertangkap sebelum tayang:

- Draf tentang aplikasi stok obat menyebut tahun salah ketik seperti 2062 akan diterima. Kodenya **membatasi** pilihan sampai dua puluh tahun ke depan
- Draf topik mesin keadaan menyebut tombol "mulai" mengulang sesi dari awal. Kodenya **mengabaikannya**
- Sebuah angka di topik MLOps sempat kuganti karena berbeda dari yang tercetak. Setelah kubaca kodenya, hitungannya dimulai dari tiga, jadi angka semula yang benar. **Pembetulan pun perlu diperiksa**

Tidak satu pun dibuat dengan niat menipu. Semuanya terdengar wajar, dan justru karena itu tidak ada pembaca yang akan mempertanyakannya.

Pola yang sama ada di kabar yang beredar. Kabar yang aneh mengundang curiga; kabar yang **masuk akal** lewat begitu saja. Jadi pertanyaan yang kupakai sekarang bukan "apakah ini masuk akal?", melainkan "di mana aku melihatnya?"

Yang tersisa pasti masih ada. Kalau kamu menemukannya, itu bukan serangan; itu pembetulan yang datang sebelum terlambat.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira orang yang meneruskan pasti bodoh atau jahat',
      kenapa: 'Kebanyakan sedang ingin menolong.',
      benar: 'Bicarakan kabarnya, bukan orangnya.'
    },
    {
      salah: 'Membetulkan dengan mengulang kabar kelirunya',
      kenapa: 'Yang diingat justru kelirunya.',
      benar: 'Mulai dan akhiri dengan yang benar.'
    },
    {
      salah: 'Mengandalkan penyaring otomatis saja',
      kenapa: 'Kabar benar ikut terhapus.',
      benar: 'Pakai sebagai penanda, manusia yang memutuskan.'
    },
    {
      salah: 'Menyimpulkan masyarakat dari simulasi',
      kenapa: 'Orang tidak melempar koin.',
      benar: 'Sebut sebagai kemungkinan, bukan bukti.'
    }
  ],

  analogi: `Kebakaran rumput. Satu puntung di padang basah padam sendiri. Puntung yang sama di musim kering menghabiskan bukit. Memadamkan setiap puntung mustahil; membuat sekat bakar di tempat yang tepat bisa.`,

  latihan: [
    'Ubah batas terusan menjadi 10. Masih efektif?',
    'Mulai pembetulan dari hub. Seberapa besar bedanya?',
    'Hitung PPV penyaring kalau 30% kabar keliru.',
    'Lacak satu kabar yang kamu terima minggu ini sampai sumber pertamanya.'
  ],
  kunci: [
    {
      petunjuk: 'Coba beberapa batas: 5, 10, 20, dan tanpa batas. Perhatikan bahwa kebanyakan orang memang punya sedikit sambungan.',
      bahasa: 'python',
      kode: `import random
r = random.Random(10); N = 3000; T = [set() for _ in range(N)]; kolam = [0, 1, 2]
for a in range(3, N):
    for b in {r.choice(kolam) for _ in range(3)}: T[a].add(b); T[b].add(a); kolam += [a, b]
G = sorted(range(N), key=lambda i: -len(T[i])); D = [sorted(t) for t in T]
def sebar(batas, p=.15):
    a = G[r.randrange(10)]; percaya, baru = {a}, [a]
    while baru:
        n = []
        for x in baru:
            for t in (r.sample(D[x], batas) if batas and batas < len(D[x]) else D[x]):
                if t not in percaya and r.random() < p: percaya.add(t); n.append(t)
        baru = n
    return len(percaya) / N
print("batas terusan   orang yang terkena batas   terpapar (rata-rata)   kabar yang meluas (> 5%)")
for b in (3, 5, 10, 20, 50, None): H = [sebar(b) for _ in range(300)]; print(f"{str(b or 'tanpa'):>13} {sum(len(t) > b for t in T) / N if b else 0:>26.1%} {sum(H) / 300:>22.1%} {sum(h > .05 for h in H) / 300:>26.0%}")`,
      keluaran: `batas terusan   orang yang terkena batas   terpapar (rata-rata)   kabar yang meluas (> 5%)
            3                      60.5%                   0.1%                         0%
            5                      29.7%                   0.1%                         0%
           10                       9.6%                   0.3%                         0%
           20                       2.6%                   3.1%                        28%
           50                       0.4%                  16.9%                        84%
        tanpa                       0.0%                  24.4%                        96%`,
      catatan: `**Batas 10 masih sangat efektif,** padahal hanya sedikit orang yang merasakannya. Yang dibatasi adalah segelintir akun dengan sangat banyak sambungan, dan merekalah yang membuat kabar meluas.

**Batas 5 hampir tidak menambah apa-apa, tetapi mengganggu tiga kali lebih banyak orang.** Batas 20 sebaliknya: hampir tidak ada yang terganggu, tetapi seperempat kabarnya masih meluas. Memilih batas berarti memilih di antara dua kolom itu.

**Yang tidak dibedakan oleh aturan ini:** kabar benar yang penting, misalnya peringatan banjir, ikut melambat dengan cara yang sama persis.

**Modelnya sederhana.** Di dunia nyata orang bisa meneruskan ke grup, dan satu grup berisi ratusan orang.`
    },
    {
      petunjuk: 'Ganti lima orang acak yang memulai pembetulan menjadi lima akun yang paling terhubung. Bandingkan juga untuk pembetulan yang terlambat.',
      bahasa: 'python',
      kode: `import random
r = random.Random(10); N = 3000; T = [set() for _ in range(N)]; kolam = [0, 1, 2]
for a in range(3, N):
    for b in {r.choice(kolam) for _ in range(3)}: T[a].add(b); T[b].add(a); kolam += [a, b]
G = sorted(range(N), key=lambda i: -len(T[i])); D = [sorted(t) for t in T]
def sebar(betul, hub, p=.15, pb=.10):
    a = G[r.randrange(10)]; percaya, tahu, baru, bb = {a}, set(), [a], []
    for jam in range(1, 40):
        if jam == betul: bb = r.sample(G[:40], 5) if hub else r.sample(range(N), 5); tahu |= set(bb)
        n = []
        for x in bb:
            for t in D[x]:
                if t not in tahu and r.random() < pb: tahu.add(t); n.append(t)
        bb, n = n, []
        for x in baru:
            if x not in tahu:
                for t in D[x]:
                    if t not in percaya and t not in tahu and r.random() < p: percaya.add(t); n.append(t)
        baru = n
        if not baru: break
    return len(percaya) / N
rata = lambda b, h, k=400: sum(sebar(b, h) for _ in range(k)) / k
print(f"tanpa pembetulan: {rata(None, False):.1%}"); print("mulai jam ke-   lima orang acak   lima akun terkenal")
for b in (1, 2, 3, 5): print(f"{b:>13} {rata(b, False):>17.1%} {rata(b, True):>20.1%}")`,
      keluaran: `tanpa pembetulan: 24.2%
mulai jam ke-   lima orang acak   lima akun terkenal
            1             20.7%                 8.2%
            2             21.6%                12.3%
            3             22.0%                13.8%
            5             23.1%                16.7%`,
      catatan: `**Lima akun yang tepat jauh lebih berguna daripada lima orang acak.** Pembetulannya menempuh jalan yang sama dengan kabarnya. Lima akun terkenal yang mulai di jam kelima pun masih lebih menolong daripada lima orang acak yang mulai di jam pertama.

**Waktunya tetap penting.** Dengan akun yang sama, menunggu dari jam pertama ke jam kelima melipatduakan yang terpapar.

**Yang bisa dilakukan sebelum ada kabar apa pun:** kenali siapa yang menjadi hub di lingkunganmu (admin grup besar, ketua angkatan, guru), dan buat hubungan dengan mereka. Saat dibutuhkan, tidak ada waktu untuk berkenalan.

**Anggapan yang patut diragukan:** model ini menganggap orang yang sudah tahu pembetulannya berhenti meneruskan. Kenyataannya tidak semua begitu.`
    },
    {
      petunjuk: 'Ambil 1.000 kabar. Berapa yang keliru, berapa yang tertangkap, dan berapa yang benar ikut ditandai?',
      jawab: `- Keliru: 300 → tertangkap 95% = 285
- Benar: 700 → salah ditandai 5% = 35
- PPV = 285 / (285 + 35) = **89%**

| Kabar keliru | PPV | Kabar benar yang ikut ditandai |
|---|---|---|
| 1% | 16% | 5,0% |
| 10% | 68% | 4,5% |
| 30% | 89% | 3,5% |

**Penyaringnya sama persis.** Yang berubah hanya tempat ia dipasang.

**Jadi pasanglah di tempat yang memang banyak kabar kelirunya,** misalnya kiriman yang sudah dilaporkan beberapa orang, bukan semua kiriman.

**Walaupun 89% terdengar bagus,** satu dari sembilan yang ditandai sebenarnya benar. Kalau tindakannya menghapus, itu ribuan orang yang dibungkam tanpa salah. Kalau tindakannya memberi keterangan "sedang diperiksa", kesalahannya jauh lebih ringan. Sesuaikan tindakannya dengan ketepatannya.`
    },
    {
      petunjuk: 'Telusuri mundur: siapa yang mengirimnya kepadamu, dari mana ia mendapatnya, dan di mana ia pertama kali muncul? Catat setiap langkahnya.',
      jawab: `**Contoh pencatatan** (kabar rekaan): "Mulai minggu depan, SIM bisa diperpanjang seumur hidup!"

| Langkah | Yang ditemukan |
|---|---|
| 1. Grup keluarga | diteruskan berkali-kali, tanpa tautan, tanpa tanggal |
| 2. Cari kalimatnya dengan tanda kutip | muncul di puluhan situs, kalimatnya sama persis |
| 3. Situs yang paling tua | sebuah blog, 14 bulan lalu. Jadi "minggu depan" itu sudah lama lewat |
| 4. Sumber blog itu | tautan ke berita dengan judul "**Usulan** SIM seumur hidup dibahas" |
| 5. Situs resminya | tidak ada perubahan aturan |

**Yang terjadi:** sebuah usulan, berubah menjadi keputusan setelah tiga kali disalin. Tidak ada yang berbohong dengan sengaja, tetapi setiap orang menghilangkan satu kata.

**Alat yang membantu:**

- Pencarian gambar terbalik untuk foto. Foto lama dengan keterangan baru adalah bentuk yang paling umum
- Pencarian dengan batas tanggal
- Situs pemeriksa fakta, setelah kamu mencoba sendiri

**Kalau tidak ketemu sumbernya, itu juga jawaban:** "Aku tidak bisa memastikannya, jadi tidak kuteruskan."

**Cara membalasnya di grup keluarga:** kirim sumbernya dengan nada biasa, tanpa kata "hoaks" dan tanpa menunjuk siapa yang mengirim.`
    }
  ]
});

TOPICS.push({
  id: 'kommas-rekomendasi',
  judul: 'Algoritma Linimasa & Ruang Gema',
  kategori: 'kommas',
  tag: ['algoritma rekomendasi', 'filter bubble', 'echo chamber', 'popularitas', 'metrik keterlibatan', 'paradoks pertemanan', 'linimasa'],
  ringkas: 'Linimasa menampilkan apa yang diukur sebagai "berhasil". Kalau yang diukur hanya klik, yang terkumpul adalah hal yang mudah diklik.',

  fungsi: `**Memahami bagaimana satu angka tujuan membentuk apa yang dilihat jutaan orang.**

Terpakai di:

- **Media sosial dan video** — urutan yang tidak pernah kebetulan
- **Toko daring** — yang laris makin laris
- **Berita** — judul menyesuaikan diri dengan ukuran
- **Merancang produk** — memilih apa yang dihitung`,

  feynman: {
    inti: `Pelayan warung diberi upah menurut jumlah piring yang **disentuh** pelanggan, bukan yang dihabiskan. Seminggu kemudian meja penuh kerupuk, dan sup buatan ibu di dapur tidak pernah keluar.

Pelayannya tidak jahat. Ia mengikuti ukurannya.

Linimasa bekerja sama. Program mengurutkan jutaan kiriman menurut satu angka. Kalau angkanya "berapa lama orang tertahan", ia akan menjadi sangat pandai menahan orang. Itu belum tentu sama dengan membuat mereka senang pernah datang.`,
    istilah: [
      { awam: 'lingkungan yang makin sempit karena disaring', teknis: 'filter bubble' },
      { awam: 'hanya mendengar yang sependapat', teknis: 'echo chamber (ruang gema)' },
      { awam: 'yang populer ditampilkan sehingga makin populer', teknis: 'rich-get-richer' },
      { awam: 'teman kita rata-rata lebih banyak temannya', teknis: 'paradoks pertemanan' },
      { awam: 'ukuran klik, suka, dan lama menonton', teknis: 'metrik keterlibatan' }
    ],
    uji: [
      'Kenapa menampilkan jumlah unduhan mengubah siapa yang menang?',
      'Kenapa hampir semua orang merasa temannya lebih populer?',
      'Kenapa pendapat di linimasa bukan pendapat masyarakat?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menunjukkan akibat sebuah ukuran dengan simulasi dan mengusulkan ukuran yang lebih baik.',
    alat: ['Data riwayat pemakaian yang bisa kamu unduh sendiri', 'Python'],
    langkah: [
      { judul: 'Tanya apa yang diukur',
        isi: `Klik, waktu, atau penilaian sesudahnya?` },
      { judul: 'Cari pembandingnya',
        isi: `Urutan waktu atau urutan acak.` },
      { judul: 'Simulasikan umpan baliknya',
        isi: `Yang ditampilkan mengubah selera, lalu mengubah yang ditampilkan.` },
      { judul: 'Ukur ragamnya',
        isi: `Berapa topik yang benar-benar muncul?` },
      { judul: 'Beri kendali',
        isi: `Pengguna bisa mematikan atau mengatur ulang.` }
    ],
    cek: [
      'Ada ukuran selain klik',
      'Sebagian isi sengaja di luar kebiasaan',
      'Pengguna tahu kenapa sesuatu muncul',
      'Selalu ada pembanding tanpa algoritma'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — lagu yang mutunya sama dan juara yang berganti-ganti',

  konsep: `
**Ukuran menjadi tujuan**

Kalau sebuah ukuran dijadikan sasaran, orang dan program akan mencari jalan pintasnya. Klik mudah diukur, kepuasan sulit. Karena itu klik yang menang, kecuali ada yang sengaja menimbangnya.

**Pasar musik**

Salganik, Dodds, dan Watts (2006) membuat pasar musik dengan ribuan pendengar yang dibagi ke beberapa "dunia". Di dunia yang memperlihatkan jumlah unduhan, ketimpangannya lebih besar dan juaranya berbeda-beda. Lagu terbaik jarang berakhir di bawah, lagu terburuk jarang di atas, dan **sisanya bisa menjadi apa saja**.

**Seberapa nyata ruang gema?**

Ini masih diperdebatkan. Ada penelitian yang menemukan sumber berita orang di internet justru lebih beragam daripada di luar internet. Ada pula yang menemukan kelompok kecil dengan lingkungan sangat tertutup. Simulasi di bawah menunjukkan bahwa penyempitan **bisa** terjadi dari umpan balik saja, bukan bahwa itu selalu terjadi.

**Pandangan yang menyesatkan**

| Yang tampak | Sebabnya |
|---|---|
| semua orang lebih populer dariku | orang populer muncul di banyak daftar teman |
| semua orang berpendapat sama | segelintir orang menulis paling banyak |
| semua orang bahagia | yang diunggah sudah dipilih |

Ketiganya bukan kesalahan perasaan. Itu akibat cara mengambil contohnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`w = [m * (u if pamer else 1) for m, u in zip(M, U)]
U[r.choices(range(20), w)[0]] += 1`,
      penjelasan: `
**Bagian 1**: mengejar klik mengisi seluruh linimasa dengan umpan klik: klik tertinggi, 6,0, dan nilai menurut pembacanya **−1,2**. Urutan waktu biasa saja sudah bernilai +1,2.

**Bagian 2**: tanpa angka unduhan, juaranya selalu lagu 17 atau 18 dengan bagian 6%. Dengan angka terlihat, juaranya berganti (13, 14, 17, 18, 19) dan memegang **24%**.

**Bagian 3**: tanpa pengacakan, ragam yang dirasakan turun dari 6 topik menjadi 1,9. Dengan 20% acak, 2,7.

**Bagian 4**: teman rata-rata 6,0, tetapi teman dari teman rata-rata 17,8. **Sembilan puluh persen** orang punya teman yang rata-rata lebih populer.

**Bagian 5**: 10% orang teraktif menulis 80% kiriman, dan rata-rata pendapat kiriman menjadi 0,78, padahal rata-rata orangnya 0,55.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Linimasa yang memilihkan: apa yang terjadi
# kalau yang dikejar hanya klik?
# ============================================
import math
import random

r = random.Random(12)
print("1) Mengejar klik atau kepuasan?")
# (jenis, peluang diklik, nilai menurut orangnya setelah membaca)
KONTEN = ([("umpan klik", .30, -.2)] * 20 + [("menghibur", .20, .4)] * 40
          + [("mendalam", .08, 1.0)] * 40)
for n, f in (("klik", lambda k: k[1]), ("klik x nilai", lambda k: k[1] * k[2]),
             ("urutan waktu", lambda k: r.random())):
    L = sorted(KONTEN, key=f, reverse=True)[:20]
    print(f"   {n:<13}: klik {sum(k[1] for k in L):.1f},"
          f" nilai {sum(k[1] * k[2] for k in L):+.1f}",
          {j: sum(k[0] == j for k in L) for j in dict.fromkeys(
              k[0] for k in KONTEN)})

print("\n2) Menjadi terkenal karena sudah terkenal")


def pasar(pamer):
    """20 lagu bermutu mirip; pendengar melihat jumlah unduhan."""
    M = [.5 + i * .01 for i in range(20)]
    U = [1] * 20
    for _ in range(5000):
        w = [m * (u if pamer else 1) for m, u in zip(M, U)]
        U[r.choices(range(20), w)[0]] += 1
    return U


for p in (False, True):
    H = [pasar(p) for _ in range(5)]
    print(f"   unduhan {'terlihat  ' if p else 'disembunyikan'}: juara"
          f" {[max(range(20), key=u.__getitem__) for u in H]}, bagian juara"
          f" {sum(max(u) for u in H) / 5 / 5020:.0%}")

print("\n3) Menyempit pelan-pelan")


def linimasa(jelajah, langkah=2000):
    """Selera bergeser sedikit ke arah yang ditampilkan."""
    s, taks = [1.0] * 6, [1.0] * 6
    for _ in range(langkah):
        if r.random() < jelajah:
            i = r.randrange(6)
        else:
            i = r.choices(range(6), [t ** 3 for t in taks])[0]
        if r.random() < s[i] / (sum(s) / 6) * .3:
            taks[i] += .05
            s[i] += .01
    t = sum(taks)
    H = -sum(v / t * math.log2(v / t) for v in taks)
    return max(s) / sum(s), 2 ** H


for j in (0, .2, 1):
    L = [linimasa(j) for _ in range(20)]
    print(f"   {j:4.0%} acak: topik terbesar {sum(a for a, _ in L) / 20:.0%}"
          f" dari selera, ragam {sum(b for _, b in L) / 20:.1f} dari 6 topik")

print("\n4) 'Teman-temanku lebih populer dariku'")
N = 2000
T = [set() for _ in range(N)]
kolam = [0, 1]
for a in range(2, N):
    for b in {r.choice(kolam) for _ in range(3)}:
        T[a].add(b)
        T[b].add(a)
        kolam += [a, b]
T[0].add(1)
T[1].add(0)
aku = [len(t) for t in T]
teman = [sum(len(T[b]) for b in t) / len(t) for t in T]
print(f"   temanku rata-rata {sum(aku) / N:.1f},"
      f" teman dari temanku {sum(teman) / N:.1f}")
print(f"   yang temannya lebih populer: "
      f"{sum(a < b for a, b in zip(aku, teman)) / N:.0%}")

print("\n5) Yang paling aktif mewakili siapa?")
P = [(r.expovariate(1) ** 3, r.random()) for _ in range(10000)]
P = [(a, .5 + (a > 5) * .3 + r.gauss(0, .1)) for a, _ in P]
tot = sum(a for a, _ in P)
print(f"   rata-rata pendapat orang   : {sum(b for _, b in P) / 10000:.2f}")
print(f"   rata-rata pendapat kiriman : {sum(a * b for a, b in P) / tot:.2f}")
A = sorted((a for a, _ in P), reverse=True)
print(f"   10% teraktif menulis {sum(A[:1000]) / tot:.0%} kiriman")`
  },

  output: `1) Mengejar klik atau kepuasan?
   klik         : klik 6.0, nilai -1.2 {'umpan klik': 20, 'menghibur': 0, 'mendalam': 0}
   klik x nilai : klik 4.0, nilai +1.6 {'umpan klik': 0, 'menghibur': 20, 'mendalam': 0}
   urutan waktu : klik 3.2, nilai +1.2 {'umpan klik': 3, 'menghibur': 8, 'mendalam': 9}

2) Menjadi terkenal karena sudah terkenal
   unduhan disembunyikan: juara [18, 18, 18, 17, 17], bagian juara 6%
   unduhan terlihat  : juara [18, 17, 19, 14, 13], bagian juara 24%

3) Menyempit pelan-pelan
     0% acak: topik terbesar 69% dari selera, ragam 1.9 dari 6 topik
    20% acak: topik terbesar 57% dari selera, ragam 2.7 dari 6 topik
   100% acak: topik terbesar 18% dari selera, ragam 6.0 dari 6 topik

4) 'Teman-temanku lebih populer dariku'
   temanku rata-rata 6.0, teman dari temanku 17.8
   yang temannya lebih populer: 90%

5) Yang paling aktif mewakili siapa?
   rata-rata pendapat orang   : 0.55
   rata-rata pendapat kiriman : 0.78
   10% teraktif menulis 80% kiriman`,

  proyek: [
    {
      nama: 'Rekomendasi yang hanya mengenal 25 game (data Steam, proyek Data Mining)',
      isi: `Di proyek Data Mining aku memakai data pembelian Steam: 12.393 pengguna dan 5.155 game. Ketimpangannya sudah besar: 1% game teratas memegang 27% dari semua pembelian, dengan Gini 0,78.

Untuk catatan ini kutambahkan 20.000 pembelian tiruan dari dua cara merekomendasikan:

| Rekomendasi | Game yang mendapat pembeli baru | Gini |
|---|---|---|
| game terpopuler yang belum dimiliki | **25** | 0,81 |
| sama, tetapi 20% dipilih acak | 2.754 | 0,79 |

Rekomendasi pertama adalah yang paling mudah ditulis: urutkan, ambil yang teratas. Dan hasilnya, dari lima ribu game, hanya 25 yang pernah disodorkan. Lebih dari lima ribu lainnya tidak buruk; mereka hanya tidak pernah ditanya.

Pada percobaan ini semua orang menerima rekomendasinya, dan itu tidak nyata. Orang sungguhan akan menolak sebagian game acak. Jadi 20% acak punya biaya. Yang tidak kusangka adalah besarnya selisih: dari 25 menjadi 2.754.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyalahkan "algoritma" sebagai satu makhluk',
      kenapa: 'Ia mengikuti ukuran yang dipilih orang.',
      benar: 'Tanya ukurannya dan siapa yang memilihnya.'
    },
    {
      salah: 'Menyimpulkan pendapat umum dari linimasa',
      kenapa: 'Yang paling aktif bukan contoh yang mewakili.',
      benar: 'Cari survei dengan contoh acak.'
    },
    {
      salah: 'Menganggap ruang gema sudah pasti',
      kenapa: 'Buktinya beragam.',
      benar: 'Sebutkan penelitian dan platformnya.'
    },
    {
      salah: 'Mengukur keberhasilan dari waktu tertahan',
      kenapa: 'Tertahan tidak sama dengan terbantu.',
      benar: 'Tanyakan juga, "senang pernah membukanya?"'
    }
  ],

  analogi: `Cermin di toko baju yang membuat semua orang tampak ramping. Tidak ada yang berbohong dan bajunya memang ada. Tetapi kalau kamu menilai tubuhmu hanya dari cermin itu, kesimpulanmu tentang dunia akan keliru.`,

  latihan: [
    'Tambahkan bobot kepuasan pada Bagian 1. Berapa yang cukup?',
    'Jalankan pasar lagu 20 kali. Seberapa sering lagu terbaik menang?',
    'Hitung paradoks pertemanan pada lima orang yang kamu gambar sendiri.',
    'Rancang tombol "atur ulang rekomendasiku": apa saja yang harus dihapus?'
  ],
  kunci: [
    {
      petunjuk: 'Urutkan menurut klik + b × nilai, lalu naikkan b sedikit demi sedikit. Di angka berapa umpan kliknya keluar?',
      bahasa: 'python',
      kode: `KONTEN = [("umpan klik", .30, -.2)] * 20 + [("menghibur", .20, .4)] * 40 + [("mendalam", .08, 1.0)] * 40
print("bobot   20 teratas                                          klik   nilai yang dirasakan"); lalu = None
for b in range(0, 101, 2):
    L = sorted(KONTEN, key=lambda k: -(k[1] + b / 100 * k[2]))[:20]; isi = {j: sum(k[0] == j for k in L) for j in ("umpan klik", "menghibur", "mendalam")}
    if isi != lalu: print(f"{b / 100:>5.2f}   {str(isi):<52} {sum(k[1] for k in L):>4.1f} {sum(k[1] * k[2] for k in L):>10.1f}"); lalu = isi
print("titik pindah menurut hitungan: umpan klik lawan menghibur", round((.30 - .20) / (.4 + .2), 3), "| menghibur lawan mendalam", round((.20 - .08) / (1 - .4), 3))`,
      keluaran: `bobot   20 teratas                                          klik   nilai yang dirasakan
 0.00   {'umpan klik': 20, 'menghibur': 0, 'mendalam': 0}     6.0       -1.2
 0.18   {'umpan klik': 0, 'menghibur': 20, 'mendalam': 0}     4.0        1.6
 0.22   {'umpan klik': 0, 'menghibur': 0, 'mendalam': 20}     1.6        1.6
titik pindah menurut hitungan: umpan klik lawan menghibur 0.167 | menghibur lawan mendalam 0.2`,
      catatan: `**Bobot yang kecil saja sudah cukup untuk mengusir umpan klik.** Kliknya turun sepertiga, sedangkan nilai yang dirasakan orang berubah dari minus menjadi plus.

**Sedikit di atas itu, yang muncul hanya yang mendalam.** Kliknya turun lagi, sedangkan nilai yang benar-benar **dirasakan** tetap sama, karena orang jarang membukanya. Sesuatu yang bagus tetapi tidak dibaca tidak menolong siapa pun.

**Bagian tersulitnya bukan bobotnya, melainkan kolom ketiganya.** Dari mana kamu tahu nilai menurut orangnya? Tanyakan kepada sebagian kecil pengguna: "Apakah ini sepadan dengan waktumu?"

**Dan siapa yang memilih bobotnya?** Itu bukan pertanyaan teknik.`
    },
    {
      petunjuk: 'Ulangi pasarnya 20 kali dengan unduhan terlihat dan tidak. Hitung berapa kali lagu nomor 19 (yang terbaik) menjadi juara.',
      bahasa: 'python',
      kode: `import random
from collections import Counter
r = random.Random(12)
def pasar(pamer, n=3000):
    U = [1] * 20; M = [.5 + i * .01 for i in range(20)]
    for _ in range(n): U[r.choices(range(20), [m * u for m, u in zip(M, U)] if pamer else M)[0]] += 1
    return U
for p in (False, True):
    H = [pasar(p) for _ in range(20)]; J = [max(range(20), key=u.__getitem__) for u in H]
    print(f"unduhan {'terlihat     ' if p else 'disembunyikan'}: lagu terbaik juara {J.count(19)} dari 20 kali, lima terbaik {sum(j >= 15 for j in J)} kali, juara terburuk nomor {min(J)}, juaranya {len(set(J))} lagu berbeda, memegang {sum(max(u) for u in H) / 20 / 3020:.0%}")`,
      keluaran: `unduhan disembunyikan: lagu terbaik juara 4 dari 20 kali, lima terbaik 17 kali, juara terburuk nomor 13, juaranya 7 lagu berbeda, memegang 6%
unduhan terlihat     : lagu terbaik juara 4 dari 20 kali, lima terbaik 14 kali, juara terburuk nomor 9, juaranya 10 lagu berbeda, memegang 22%`,
      catatan: `**Lagu terbaik hanya juara 4 dari 20 kali, di kedua pasar.** Mutunya memang hampir sama, jadi keberuntungan ikut menentukan di mana pun.

**Bedanya ada di seberapa besar kemenangannya.** Kalau disembunyikan, juaranya memegang 6%, hampir sama dengan yang lain. Kalau terlihat, ia memegang 22%, dan juara itu bisa saja lagu nomor 9.

**Yang juara karena beruntung tidak bisa dibedakan dari yang juara karena bagus,** kalau kamu hanya melihat satu pasar. Dunia nyata hanya punya satu.

**Pelajaran untuk diri sendiri:** kalau karyamu tidak meledak, itu lemah sekali sebagai bukti bahwa mutunya buruk. Dan sebaliknya.`
    },
    {
      petunjuk: 'Gambar lima titik, hubungkan sesukamu. Untuk setiap orang, hitung temannya, lalu rata-rata jumlah teman dari teman-temannya.',
      jawab: `**Contoh:** Ani berteman dengan semua orang. Budi dan Cici juga saling berteman. Dodi dan Eka hanya punya Ani.

| Orang | Temannya | Jumlah | Teman dari teman-temannya, rata-rata |
|---|---|---|---|
| Ani | Budi, Cici, Dodi, Eka | 4 | (2 + 2 + 1 + 1) / 4 = 1,5 |
| Budi | Ani, Cici | 2 | (4 + 2) / 2 = 3 |
| Cici | Ani, Budi | 2 | (4 + 2) / 2 = 3 |
| Dodi | Ani | 1 | 4 |
| Eka | Ani | 1 | 4 |

- Rata-rata jumlah teman: 10 / 5 = **2**
- Rata-rata "teman dari temanku": (1,5 + 3 + 3 + 4 + 4) / 5 = **3,1**
- Empat dari lima orang merasa teman-temannya lebih populer

**Sebabnya:** Ani muncul di daftar empat orang, sedangkan Eka hanya di satu daftar. Orang yang populer dihitung berkali-kali.

**Kapan paradoksnya hilang?** Kalau semua orang punya jumlah teman yang sama, misalnya lima orang yang duduk melingkar dan hanya mengenal sebelahnya.

**Hal yang sama terjadi pada kelas yang ramai, bus yang penuh, dan toko yang antre.** Yang ramai selalu dialami oleh lebih banyak orang.`
    },
    {
      petunjuk: 'Telusuri semua tempat jejaknya disimpan. Kalau satu saja tertinggal, rekomendasi lamanya pelan-pelan kembali.',
      jawab: `**Yang harus dihapus atau direset:**

- Taksiran minat (vektor atau skor topik)
- Riwayat tontonan **yang dipakai untuk rekomendasi**
- Sinyal turunan: lama menonton, yang dilewati, yang dicari
- Rekomendasi yang sudah dihitung dan tersimpan di cache
- Kelompok "orang yang mirip denganmu"
- Salinan di ponsel dan di perangkat lain

**Yang tidak ikut dihapus, dan harus dikatakan:** daftar yang diikuti, simpanan, dan komentar. Kalau orangnya mengikuti 300 akun yang sama, linimasanya akan segera mirip lagi. Tawarkan untuk meninjau daftar itu.

**Tulisan di layarnya:** "Kami akan melupakan minat yang kami tebak darimu. Yang kamu ikuti dan simpan tidak berubah. Beberapa hari pertama isinya akan terasa acak."

**Setelah ditekan:**

- Tanyakan 3–5 topik supaya tidak mulai dari kosong
- Selama dua minggu, naikkan porsi yang acak
- Beri kesempatan membatalkan selama 24 jam

**Uji dengan cara sederhana:** buat akun yang hanya menonton satu topik, tekan tombolnya, lalu lihat apakah topik itu kembali mendominasi tanpa ditonton. Kalau ya, ada yang belum dihapus.`
    }
  ]
});

TOPICS.push({
  id: 'kommas-otomasi',
  judul: 'Otomasi & Perubahan Pekerjaan',
  kategori: 'kommas',
  tag: ['otomasi', 'masa depan kerja', 'produktivitas', 'pengawasan manusia', 'automation complacency', 'ekonomi platform', 'ai dan pekerjaan'],
  ringkas: 'Mesin mengambil tugas, bukan langsung pekerjaan. Akibat akhirnya bergantung pada permintaan, pada siapa yang memakai alatnya, dan pada sisa tugas manusianya.',

  fungsi: `**Memperkirakan apa yang berubah ketika sebagian tugas dikerjakan mesin, tanpa ramalan yang terlalu berani.**

Terpakai di:

- **Merancang sistem** — bagian mana yang tetap di tangan manusia?
- **Merencanakan karier** — tugas apa yang tersisa di bidangmu?
- **Kebijakan perusahaan** — menghemat orang atau menaikkan hasil?
- **Membaca berita** — "AI menggantikan sekian persen pekerjaan"`,

  feynman: {
    inti: `Ketika mesin cuci datang, orang yang mencuci baju tidak mendapat hari kosong. Pakaian menjadi **lebih sering dicuci**, dan waktunya berpindah ke melipat dan menyetrika.

Mesin itu mengambil satu tugas. Yang lain tetap ada, dan sebagian malah bertambah.

Apakah jumlah pekerjaannya berkurang? Tergantung satu pertanyaan: kalau hasilnya menjadi murah, apakah orang meminta **jauh lebih banyak**, sedikit lebih banyak, atau sama saja?`,
    istilah: [
      { awam: 'pekerjaan dilihat sebagai kumpulan tugas', teknis: 'task-based view' },
      { awam: 'hasil per jam kerja', teknis: 'produktivitas' },
      { awam: 'permintaan naik seberapa saat harga turun', teknis: 'elastisitas permintaan' },
      { awam: 'waspada menurun karena mesin jarang salah', teknis: 'automation complacency' },
      { awam: 'kerja per pesanan lewat aplikasi', teknis: 'ekonomi platform' }
    ],
    uji: [
      'Kenapa "70% tugasnya bisa diotomasi" tidak berarti 70% orangnya hilang?',
      'Kenapa mesin yang makin baik bisa makin sulit diawasi?',
      'Kenapa upah per jam mengantar menyesatkan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memecah pekerjaan menjadi tugas, menghitung beberapa kemungkinan akibatnya, dan merancang pengawasan yang masuk akal.',
    alat: ['Catatan waktu kerja', 'Lembar kerja', 'Python'],
    langkah: [
      { judul: 'Pecah menjadi tugas',
        isi: `Beserta porsi waktunya.` },
      { judul: 'Tandai yang bisa diambil mesin',
        isi: `Dan seberapa penuh.` },
      { judul: 'Hitung beberapa kemungkinan',
        isi: `Permintaan tetap, naik sedikit, naik banyak.` },
      { judul: 'Rancang sisa untuk manusia',
        isi: `Jangan hanya sisa yang membosankan.` },
      { judul: 'Uji pengawasnya',
        isi: `Selipkan kesalahan dan lihat apakah tertangkap.` }
    ],
    cek: [
      'Perkiraan berupa rentang, bukan satu angka',
      'Orang yang terdampak ikut ditanya',
      'Pengawasan manusia diuji sungguhan',
      'Ada jalan kembali ke cara manual'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — mesin yang 99% benar dan pengawas yang tertidur',

  konsep: `
**Dari tugas ke jumlah pekerja**

Kalau setiap orang menghasilkan k kali lebih banyak, dan permintaan naik sebesar k pangkat e, jumlah pekerja menjadi k pangkat (e − 1). Angka e, elastisitasnya, yang menentukan. Lebih dari 1, pekerjanya bertambah. Kurang dari 1, berkurang.

Rumus ini menganggap harga turun sebanding dengan produktivitas, dan itu tidak selalu terjadi. Ia juga tidak berkata apa-apa tentang **orang yang sama**: pekerjaan baru bisa muncul di kota lain dan meminta keahlian lain.

**Siapa yang terbantu**

Beberapa percobaan dengan asisten AI menemukan pemula paling banyak terbantu, terutama untuk tulisan dan layanan pelanggan. Pada tugas lain hasilnya berbeda. Dan ada pertanyaan yang belum terjawab: kalau pemula selalu dibantu, dari mana ahli berikutnya datang?

**Ironi otomasi**

Bainbridge menulisnya pada 1983: makin andal otomasinya, makin jarang manusia berlatih, dan ia dipanggil justru di **saat tersulit**. Menaruh "manusia di dalam lingkaran" tidak cukup kalau orangnya hanya menekan setuju.

**Kerja platform**

| Angka | Yang tidak disebut |
|---|---|
| per jam mengantar | waktu menunggu |
| kotor | bensin dan aus kendaraan |
| rata-rata | orang yang berhenti karena rugi |

Orang yang setuju dan tidak setuju dengan sistem ini sering berbeda hanya karena memakai baris yang berbeda dari tabel itu.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`sisa = sum(v * (1 - OTOMATIS.get(t, 0)) for t, v in T.items())
pekerja = k ** (e - 1)`,
      penjelasan: `
**Bagian 1**: petugas entri data tersisa 29% waktunya, perawat 78%. Alat yang sama, akibat yang jauh berbeda.

**Bagian 2**: tiga kali lebih cepat bisa berarti pekerja tinggal **33%** atau menjadi **193%**. Teknologinya sama; yang berbeda permintaannya.

**Bagian 4**: mesin yang benar 95% meloloskan 138 kesalahan. Mesin yang benar 99% meloloskan **155**, padahal kesalahannya jauh lebih sedikit, karena pengawasnya terlanjur percaya. Baru pada 99,9% totalnya turun. Rumus kewaspadaannya anggapanku, tetapi gejalanya nyata di kokpit dan pabrik.

**Bagian 5**: Rp30.000 per jam mengantar menjadi Rp16.624 setelah menunggu ikut dihitung, dan Rp11.854 setelah biaya. Semua angkanya andaian.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Otomasi mengubah tugas, bukan langsung
# pekerjaan. Apa yang tersisa untuk manusia?
# ============================================
import random

r = random.Random(5)
print("1) Satu pekerjaan adalah kumpulan tugas")
KERJA = {"petugas entri data": {"mengetik": .7, "memeriksa": .2, "lain": .1},
         "kasir": {"mengetik": .3, "melayani": .4, "memeriksa": .2,
                   "lain": .1},
         "perawat": {"mengetik": .2, "merawat": .6, "memeriksa": .1,
                     "lain": .1}}
OTOMATIS = {"mengetik": .9, "memeriksa": .4}   # porsi yang hilang
for n, T in KERJA.items():
    sisa = sum(v * (1 - OTOMATIS.get(t, 0)) for t, v in T.items())
    print(f"   {n:<19}: waktu tersisa {sisa:.0%},"
          f" hasil per orang naik {1 / sisa:.1f} kali")

print("\n2) Jumlah pekerja tergantung permintaannya")
for n, e in (("permintaan tetap", 0), ("naik sedikit saat murah", .5),
             ("naik banyak saat murah", 1.6)):
    print(f"   {n:<24}:", {f"{k}x lebih cepat": f"{k ** (e - 1):.0%}"
                           for k in (1.5, 3)}, "pekerja")

print("\n3) Alat bantu: siapa yang terbantu?")
P = [r.uniform(20, 100) for _ in range(2000)]
B = [p + .5 * max(0, 75 - p) + r.gauss(0, 3) for p in P]
for n, a, b in (("pemula (< 40)", 20, 40), ("menengah", 40, 75),
                ("ahli (> 75)", 75, 100)):
    I = [i for i, p in enumerate(P) if a <= p < b]
    x, y = (sum(L[i] for i in I) / len(I) for L in (P, B))
    print(f"   {n:<14}: {x:.0f} -> {y:.0f} ({y / x - 1:+.0%})")

print("\n4) Manusia mengawasi mesin yang hampir selalu benar")


def mengawasi(tepat, n=20000):
    """Kewaspadaan turun kalau lama tidak menemukan kesalahan."""
    waspada, lolos, salah = .95, 0, 0
    for _ in range(n):
        if r.random() > tepat:
            salah += 1
            if r.random() < waspada:
                waspada = min(.95, waspada + .3)
            else:
                lolos += 1
        else:
            waspada = max(.15, waspada * .995)
    return salah, lolos


for t in (.80, .95, .99, .999):
    s, l = mengawasi(t)
    print(f"   mesin benar {t:.1%}: {s:4} salah, {l / max(1, s):.0%} lolos"
          f" dari pengawas ({l} kesalahan sampai ke pelanggan)")

print("\n5) Upah per pesanan: angka yang diiklankan")
JAM = [(r.random() < .55) for _ in range(20000)]    # ada pesanan?
kotor = sum(JAM) * 30000
biaya = sum(JAM) * 7000 + (len(JAM) - sum(JAM)) * 2000
print(f"   per jam mengantar      : Rp{kotor / sum(JAM):,.0f}")
print(f"   per jam termasuk menunggu: Rp{kotor / len(JAM):,.0f}")
print(f"   setelah bensin dan aus : Rp{(kotor - biaya) / len(JAM):,.0f}")`
  },

  output: `1) Satu pekerjaan adalah kumpulan tugas
   petugas entri data : waktu tersisa 29%, hasil per orang naik 3.4 kali
   kasir              : waktu tersisa 65%, hasil per orang naik 1.5 kali
   perawat            : waktu tersisa 78%, hasil per orang naik 1.3 kali

2) Jumlah pekerja tergantung permintaannya
   permintaan tetap        : {'1.5x lebih cepat': '67%', '3x lebih cepat': '33%'} pekerja
   naik sedikit saat murah : {'1.5x lebih cepat': '82%', '3x lebih cepat': '58%'} pekerja
   naik banyak saat murah  : {'1.5x lebih cepat': '128%', '3x lebih cepat': '193%'} pekerja

3) Alat bantu: siapa yang terbantu?
   pemula (< 40) : 30 -> 52 (+78%)
   menengah      : 57 -> 66 (+15%)
   ahli (> 75)   : 87 -> 87 (+0%)

4) Manusia mengawasi mesin yang hampir selalu benar
   mesin benar 80.0%: 4038 salah, 7% lolos dari pengawas (280 kesalahan sampai ke pelanggan)
   mesin benar 95.0%: 1049 salah, 13% lolos dari pengawas (138 kesalahan sampai ke pelanggan)
   mesin benar 99.0%:  189 salah, 82% lolos dari pengawas (155 kesalahan sampai ke pelanggan)
   mesin benar 99.9%:   21 salah, 81% lolos dari pengawas (17 kesalahan sampai ke pelanggan)

5) Upah per pesanan: angka yang diiklankan
   per jam mengantar      : Rp30,000
   per jam termasuk menunggu: Rp16,624
   setelah bensin dan aus : Rp11,854`,

  proyek: [
    {
      nama: 'Otomasi yang mengaku kalau gagal (proyek Manajemen Proyek Informatika)',
      isi: `Sebelum ada aplikasi, kasir laundry mengabari pelanggan satu per satu. Aplikasi kelompokku mengambil tugas itu: begitu cucian ditandai siap, pesan WhatsApp terkirim sendiri.

Kubaca lagi kodenya dengan pertanyaan Bagian 4: kalau otomasinya gagal, **apakah ada yang tahu?**

Ternyata cukup baik:

- Setiap percobaan dicatat, berhasil atau gagal, beserta alasannya
- Kalau gagal, kasir langsung melihat tulisan bahwa status berubah **tetapi notifikasinya gagal**
- Pesan yang sudah terkirim tidak dikirim dua kali

Yang belum ada adalah langkah sesudahnya. Kasir diberi tahu sekali, saat itu juga. Kalau ia sedang melayani orang lain, tidak ada daftar "pelanggan yang belum dikabari" yang menunggunya besok pagi. Kegagalannya tercatat, tetapi harus dicari.

Jadi tugasnya tidak hilang. Ia berubah dari "mengabari semua orang" menjadi "memperhatikan yang gagal", dan tugas baru itu belum punya tempat di layar. Kurasa itu pola umum: setiap otomasi menciptakan satu tugas pengawasan, dan perancangnya sering lupa menuliskannya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyamakan tugas dengan pekerjaan',
      kenapa: 'Hampir semua pekerjaan punya sisa yang tidak bisa diambil.',
      benar: 'Pecah dulu menjadi tugas.'
    },
    {
      salah: 'Percaya satu angka ramalan',
      kenapa: 'Tergantung anggapan permintaannya.',
      benar: 'Minta rentang dan anggapannya.'
    },
    {
      salah: 'Menaruh manusia sebagai pengawas tanpa mengujinya',
      kenapa: 'Ia akan menekan setuju.',
      benar: 'Selipkan kesalahan uji dan ukur.'
    },
    {
      salah: 'Menghapus cara manual',
      kenapa: 'Saat mesin gagal, tidak ada yang ingat caranya.',
      benar: 'Latih secara berkala.'
    }
  ],

  analogi: `Kalkulator tidak menghapus guru matematika, tetapi mengubah soal ujiannya. Yang berubah lebih dulu bukan siapa yang bekerja, melainkan apa yang dianggap layak dikerjakan manusia.`,

  latihan: [
    'Pecah satu pekerjaan yang kamu kenal menjadi lima tugas dengan porsi waktunya.',
    'Hitung jumlah pekerja kalau dua kali lebih cepat dengan elastisitas 0,8.',
    'Rancang uji kewaspadaan untuk satu persetujuan di aplikasimu.',
    'Wawancarai seseorang yang pekerjaannya berubah karena aplikasi. Tugas apa yang bertambah?'
  ],
  kunci: [
    {
      petunjuk: 'Ikuti satu hari kerjanya dari datang sampai pulang. Tulis kata kerja, bukan jabatan. Porsinya harus berjumlah 100%.',
      jawab: `**Contoh: penjaga toko fotokopi**

| Tugas | Porsi | Bisa diotomatkan? | Sisa |
|---|---|---|---|
| menerima berkas dan bertanya maunya apa | 25% | sebagian (unggah sendiri) | 15% |
| mengoperasikan mesin | 30% | sebagian besar | 10% |
| menjilid dan memotong | 20% | hampir tidak | 20% |
| menghitung dan menerima uang | 15% | hampir semua | 2% |
| memperbaiki mesin macet dan kertas habis | 10% | tidak | 10% |
| **jumlah** | **100%** | | **57%** |

**Hasil per orangnya naik 1 / 0,57 ≈ 1,8 kali,** kalau yang tersisa bisa langsung dipakai untuk pelanggan berikutnya.

**Yang menarik ada di baris pertama.** Pelanggan sering tidak tahu apa yang ia butuhkan: "Ini buat sidang, Mas, biasanya gimana?" Itu bukan menerima berkas, melainkan memberi nasihat. Tugas seperti itu tidak terlihat sampai kamu mengikutinya.

**Yang tersisa bukan yang mudah.** Setelah yang rutin hilang, harinya berisi menjilid, mesin macet, dan pelanggan yang bingung. Pekerjaannya bisa menjadi lebih menarik, atau lebih melelahkan.`
    },
    {
      petunjuk: 'Jumlah pekerja = k pangkat (e − 1). Masukkan k = 2 dan e = 0,8.',
      jawab: `- 2^(0,8 − 1) = 2^(−0,2) = **0,87**
- Jadi 87 dari 100 pekerja, berkurang 13%`,
      bahasa: 'python',
      kode: `for e in (0, .5, .8, 1, 1.6): print(f"elastisitas {e:<3}:", " | ".join(f"{k} kali lebih cepat: {k ** (e - 1):.0%} pekerja" for k in (2, 5)))
e = .8; print("kalau harganya hanya turun separuh dari yang seharusnya:", f"{(1 + (2 - 1) / 2) ** e / 2:.0%} pekerja")`,
      keluaran: `elastisitas 0  : 2 kali lebih cepat: 50% pekerja | 5 kali lebih cepat: 20% pekerja
elastisitas 0.5: 2 kali lebih cepat: 71% pekerja | 5 kali lebih cepat: 45% pekerja
elastisitas 0.8: 2 kali lebih cepat: 87% pekerja | 5 kali lebih cepat: 72% pekerja
elastisitas 1  : 2 kali lebih cepat: 100% pekerja | 5 kali lebih cepat: 100% pekerja
elastisitas 1.6: 2 kali lebih cepat: 152% pekerja | 5 kali lebih cepat: 263% pekerja
kalau harganya hanya turun separuh dari yang seharusnya: 69% pekerja`,
      catatan: `**Permintaannya naik 2^0,8 = 1,74 kali, tetapi setiap orang menghasilkan 2 kali.** Selisihnya adalah pekerjaan yang hilang.

**Titik baliknya ada di elastisitas 1.** Di bawah itu berkurang, di atas itu bertambah.

**Baris terakhir memperlihatkan anggapan yang tersembunyi:** rumusnya menganggap harga turun sebanyak kenaikan produktivitas. Kalau keuntungannya disimpan pemiliknya dan harganya hanya turun sedikit, permintaannya tidak naik sebanyak itu, dan pekerjaan yang hilang lebih banyak.

**Tidak seorang pun tahu elastisitasnya sebelum terjadi.** Karena itu ramalan tentang berapa pekerjaan yang hilang sangat berbeda-beda.`
    },
    {
      petunjuk: 'Selipkan kasus yang sengaja salah, yang jawabannya sudah kamu ketahui. Berapa persen yang lolos?',
      jawab: `**Contoh: persetujuan pengembalian dana di aplikasi toko.** Sistem menyarankan "setujui", dan petugasnya menekan tombol.

**Rancangannya:**

- 1 dari 50 permintaan adalah **ujian**: tampak biasa, tetapi ada yang salah. Barangnya tidak pernah dikirim, jumlahnya lebih besar daripada harganya, atau fotonya sama dengan permintaan lain
- Yang tertipu ujian tidak menimbulkan akibat: uangnya tidak benar-benar keluar
- Setelah menekan "setujui" pada ujian, layarnya langsung memberi tahu, dengan nada biasa

**Yang dicatat:** berapa persen ujian yang tertangkap, lamanya melihat sebelum menekan, dan perubahannya sepanjang hari.`,
      bahasa: 'python',
      kode: `import random
r = random.Random(5)
def kerja(ujian, n=60000):
    waspada, asli, lolos = .95, 0, 0
    for _ in range(n):
        uji = r.random() < ujian; salah = uji or r.random() < .003
        if salah and r.random() < waspada: waspada = min(.95, waspada + .3)
        else:
            if salah and uji: waspada = min(.95, waspada + .3)      # diberi tahu bahwa itu ujian
            if salah and not uji: lolos += 1
            if not salah: waspada = max(.15, waspada * .995)
        asli += salah and not uji
    return lolos / asli
for u in (0, .005, .02, .05): print(f"ujian {u:>5.1%} dari permintaan: {kerja(u):.0%} kesalahan sungguhan lolos")`,
      keluaran: `ujian  0.0% dari permintaan: 84% kesalahan sungguhan lolos
ujian  0.5% dari permintaan: 60% kesalahan sungguhan lolos
ujian  2.0% dari permintaan: 24% kesalahan sungguhan lolos
ujian  5.0% dari permintaan: 13% kesalahan sungguhan lolos`,
      catatan: `**Ujiannya bukan untuk menghukum.** Begitu dipakai untuk menilai orang, mereka akan saling memberi tahu ciri-cirinya. Beri tahu semua orang bahwa ujiannya ada.

**Kalau yang lolos tetap banyak,** mungkin orangnya tidak diberi cukup waktu atau cukup informasi. Tombol yang harus ditekan 400 kali sehari tidak bisa ditekan dengan sungguh-sungguh.`
    },
    {
      petunjuk: 'Jangan bertanya "apakah aplikasinya membantu?" Minta ia menceritakan kemarin, dari pagi, lalu tanyakan bagian yang dulu tidak ada.',
      jawab: `**Pertanyaannya:**

1. "Ceritakan kemarin, dari mulai kerja sampai selesai."
2. "Yang mana yang dulu, sebelum ada aplikasinya, tidak kamu kerjakan?"
3. "Yang mana yang dulu kamu kerjakan, sekarang tidak lagi? Rindu atau lega?"
4. "Kalau aplikasinya salah, siapa yang membereskan?"
5. "Siapa yang sekarang menilai pekerjaanmu?"

**Contoh hasil** (rekaan, tentang seorang pemilik warung makan):

- **Hilang:** menulis pesanan di kertas, menghitung kembalian
- **Bertambah:** memotret makanan, membalas ulasan, mematikan menu yang habis di tiga aplikasi, menghitung potongan, mengantre keluhan
- "Dulu kalau ramai, ya ramai. Sekarang kalau ramai, tabletnya bunyi terus dan yang duduk di meja jadi menunggu."

**Tugas yang bertambah hampir selalu kecil-kecil,** jadi tidak ada yang menghitungnya. Jumlahkan: 20 menit membalas ulasan, 15 menit mengatur menu, 30 menit mencocokkan uang. Satu jam lebih, tidak dibayar.

**Izin dulu.** Katakan untuk apa jawabannya, dan jangan menulis namanya. Beberapa jawaban bisa merugikannya kalau dibaca pihak aplikasinya.`
    }
  ]
});

TOPICS.push({
  id: 'kommas-pengawasan',
  judul: 'Pengawasan, Anonimitas & Pengenalan Kembali',
  kategori: 'kommas',
  tag: ['pengawasan', 'surveillance', 'k-anonimitas', 'reidentifikasi', 'pengenalan wajah', 'data lokasi', 'anonimisasi'],
  ringkas: 'Tanggal lahir, jenis kelamin, dan kecamatan sering sudah cukup untuk menunjuk satu orang. Data tanpa nama belum tentu anonim.',

  fungsi: `**Menghitung seberapa mudah seseorang dikenali dari data, sebelum datanya dibagikan atau dikumpulkan.**

Terpakai di:

- **Membagikan data penelitian** — aman atau belum?
- **Kamera dan pengenalan wajah** — berapa orang salah dihentikan?
- **Aplikasi yang meminta lokasi** — apa yang terbaca dari sana?
- **Merancang sistem** — data apa yang sebaiknya tidak pernah disimpan?`,

  feynman: {
    inti: `"Aku punya teman yang tingginya 190, main biola, dan memelihara iguana." Aku tidak menyebut namanya. Tetapi kalau kamu satu sekolah dengannya, kamu sudah tahu siapa.

Satu keterangan tidak menunjuk siapa pun. **Gabungannya** yang menunjuk.

Data punya sifat yang sama. Setiap kolom tampak tidak berbahaya. Yang perlu dihitung adalah: berapa orang yang punya gabungan persis seperti ini? Kalau jawabannya satu, datanya bernama, walaupun kolom namanya kosong.`,
    istilah: [
      { awam: 'kolom yang gabungannya menunjuk orang', teknis: 'kuasi-identitas' },
      { awam: 'setiap gabungan dimiliki paling sedikit k orang', teknis: 'k-anonimitas' },
      { awam: 'menghubungkan data anonim ke orangnya', teknis: 'reidentifikasi' },
      { awam: 'peluang dua wajah berbeda dianggap sama', teknis: 'false match rate' },
      { awam: 'data dipakai untuk tujuan lain dari semula', teknis: 'function creep' }
    ],
    uji: [
      'Kenapa membuang kolom nama tidak cukup?',
      'Kenapa kelompok yang besar pun bisa membocorkan rahasia?',
      'Kenapa memperpanjang daftar pencarian memperbanyak salah tangkap?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung k-anonimitas sebuah tabel, mengaburkannya, dan memperkirakan salah cocok pada pengenalan wajah.',
    alat: ['ARX untuk anonimisasi', 'SQL `GROUP BY`', 'Python'],
    langkah: [
      { judul: 'Daftar kuasi-identitasnya',
        isi: `Kolom apa yang bisa diketahui tetangganya?` },
      { judul: 'Hitung kelompok terkecil',
        isi: `\`GROUP BY\` semuanya, cari yang satu.` },
      { judul: 'Kaburkan',
        isi: `Umur menjadi rentang, kecamatan menjadi wilayah.` },
      { judul: 'Periksa isi kelompoknya',
        isi: `Kalau semuanya sama, rahasianya tetap terbuka.` },
      { judul: 'Tanya apakah perlu disimpan',
        isi: `Data yang tidak ada tidak bisa bocor.` }
    ],
    cek: [
      'Kelompok terkecil dihitung, bukan ditebak',
      'Isi setiap kelompok beragam',
      'Data punya tanggal hapus',
      'Tujuan pengumpulannya tertulis'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — 20.000 orang tanpa nama yang 98% di antaranya bisa ditunjuk',

  konsep: `
**k-anonimitas dan batasnya**

Kalau setiap gabungan dimiliki paling sedikit k orang, seseorang hanya bisa dipersempit menjadi k. Tetapi kalau k orang itu **semuanya sehat** atau semuanya sakit, rahasianya terbuka tanpa perlu tahu yang mana. Karena itu ada syarat tambahan bahwa isi kelompoknya harus beragam (l-diversity). Jaminan yang lebih kuat ada di Privasi Diferensial.

**Jejak kebiasaan**

Tempat yang kamu datangi dan benda yang kamu beli adalah kuasi-identitas juga. Tidak bisa diaburkan dengan mudah, karena justru urutannya yang unik. Penelitian de Montjoye dkk. (2013) pada data lokasi ponsel 1,5 juta orang menemukan empat titik tempat dan waktu cukup untuk mengenali 95% orang.

**Pengenalan wajah di keramaian**

Setiap orang yang lewat dibandingkan dengan **seluruh** daftar. Peluang salah yang sangat kecil dikalikan jumlah orang dan panjang daftarnya. Bentuk masalahnya sama dengan tes skrining di Informatika Medik: yang dicari sangat jarang.

**Dua sisi**

| Yang mendukung | Yang mempersoalkan |
|---|---|
| kejahatan lebih cepat terungkap | semua orang diperlakukan sebagai tersangka |
| orang hilang bisa ditemukan | orang berhati-hati bicara dan berkumpul |
| data memperbaiki layanan | data dipakai untuk tujuan lain nanti |

Perdebatannya biasanya bukan "ya atau tidak", melainkan: tujuan apa, berapa lama, siapa yang mengawasi pengawasnya, dan bagaimana orang yang salah ditandai membela diri. Aturan hukumnya ada di Hukum dan Etika.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`c = Counter(map(kuasi_identitas, D))
unik = sum(v == 1 for v in c.values()) / N
alarm = lewat * (1 - (1 - fmr) ** dicari)`,
      penjelasan: `
**Bagian 1**: jenis kelamin dan tahun lahir saja tidak menunjuk siapa pun. Ditambah kecamatan, 2,8% orang unik. Ditambah tanggal lahir lengkap, **98,4%**.

**Bagian 2**: setelah dikaburkan, kelompok terkecil 80 orang. Kalau dirinci per kecamatan, ada 175 kelompok yang tidak punya satu pun orang sakit. Siapa pun di dalamnya ketahuan sehat. Untuk penyakit yang memalukan, "ketahuan" bisa berjalan ke dua arah.

**Bagian 3**: mengetahui empat kunjungan ke toko cukup untuk mengenali 97% orang.

**Bagian 4**: dengan salah cocok 0,1% dan daftar 10 orang, dari 50.000 orang yang lewat ada **498** yang salah dihentikan demi 3 yang benar. Alat yang seratus kali lebih teliti menurunkannya ke 5. Lalu daftarnya diperpanjang menjadi 5.000 orang, dan salah tangkapnya kembali ke 2.439.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# "Datanya sudah anonim": menghitung siapa yang
# masih bisa dikenali, dan harga pengawasan.
# ============================================
import random
from collections import Counter

r = random.Random(11)
N = 20000
D = [(r.randrange(40), r.choice("LP"), 1950 + int(r.triangular(0, 60, 45)),
      r.randrange(365), r.random() < .03) for _ in range(N)]
# (kecamatan, kelamin, tahun lahir, hari lahir, sakit)
print("1) Tanpa nama, tetapi satu-satunya")
for n, f in (("kelamin + tahun lahir", lambda d: d[1:3]),
             ("+ kecamatan", lambda d: d[:3]),
             ("+ tanggal lahir lengkap", lambda d: d[:4])):
    c = Counter(map(f, D))
    print(f"   {n:<24}: {sum(v == 1 for v in c.values()) / N:6.1%} orang"
          f" unik, kelompok terkecil {min(c.values())}")

print("\n2) Dikaburkan: umur per 10 tahun, 4 wilayah")
kabur = lambda d: (d[0] // 10, d[1], d[2] // 10)
c = Counter(map(kabur, D))
print(f"   kelompok terkecil {min(c.values())} orang")
G = {}
for d in D:
    G.setdefault(kabur(d) + (d[0] % 10,), []).append(d[4])
print(f"   per kecamatan: {sum(len(v) > 4 and not any(v) for v in G.values())}"
      f" dari {len(G)} kelompok tanpa satu pun yang sakit;"
      " anggotanya pasti sehat")

print("\n3) Kebiasaan juga sidik jari")
TOKO = [[r.choices(range(200), [1 / (k + 1) for k in range(200)])[0] * 1000
         + r.randrange(30) for _ in range(40)] for _ in range(5000)]
indeks = {}
for i, B in enumerate(TOKO):
    for b in set(B):
        indeks.setdefault(b, set()).add(i)
for k in (1, 2, 3, 4):
    unik = 0
    for _ in range(400):
        i = r.randrange(5000)
        t = r.sample(TOKO[i], k)           # tahu k kunjungan (toko, hari)
        unik += len(set.intersection(*(indeks[b] for b in t))) == 1
    print(f"   tahu {k} kunjungan: {unik / 400:.0%} orang langsung ketahuan")

print("\n4) Mengenali wajah di keramaian")
for dicari, lewat, fmr in ((10, 50000, .001), (10, 50000, .00001),
                           (5000, 50000, .00001)):
    alarm = lewat * (1 - (1 - fmr) ** dicari)
    hadir = min(3, dicari) * .9
    print(f"   daftar {dicari:4}, salah cocok {fmr:.3%}: {alarm:6.0f}"
          f" orang salah dihentikan untuk {hadir:.0f} yang benar")

print("\n5) Data yang disimpan akan dipakai lagi")
p_bocor, p_alih = .03, .08                 # per tahun, andaian
for th in (1, 5, 10):
    a = 1 - ((1 - p_bocor) * (1 - p_alih)) ** th
    print(f"   disimpan {th:2} tahun: {a:.0%} kemungkinan bocor atau"
          " dipakai untuk tujuan lain")`
  },

  output: `1) Tanpa nama, tetapi satu-satunya
   kelamin + tahun lahir   :   0.0% orang unik, kelompok terkecil 3
   + kecamatan             :   2.8% orang unik, kelompok terkecil 1
   + tanggal lahir lengkap :  98.4% orang unik, kelompok terkecil 1

2) Dikaburkan: umur per 10 tahun, 4 wilayah
   kelompok terkecil 80 orang
   per kecamatan: 175 dari 480 kelompok tanpa satu pun yang sakit; anggotanya pasti sehat

3) Kebiasaan juga sidik jari
   tahu 1 kunjungan: 0% orang langsung ketahuan
   tahu 2 kunjungan: 30% orang langsung ketahuan
   tahu 3 kunjungan: 76% orang langsung ketahuan
   tahu 4 kunjungan: 97% orang langsung ketahuan

4) Mengenali wajah di keramaian
   daftar   10, salah cocok 0.100%:    498 orang salah dihentikan untuk 3 yang benar
   daftar   10, salah cocok 0.001%:      5 orang salah dihentikan untuk 3 yang benar
   daftar 5000, salah cocok 0.001%:   2439 orang salah dihentikan untuk 3 yang benar

5) Data yang disimpan akan dipakai lagi
   disimpan  1 tahun: 11% kemungkinan bocor atau dipakai untuk tujuan lain
   disimpan  5 tahun: 43% kemungkinan bocor atau dipakai untuk tujuan lain
   disimpan 10 tahun: 68% kemungkinan bocor atau dipakai untuk tujuan lain`,

  proyek: [
    {
      nama: 'Lima game yang menunjuk satu orang (data Steam, proyek Data Mining)',
      isi: `Data Steam yang kupakai di proyek Data Mining tidak berisi nama. Hanya nomor pengguna, judul game, dan jam bermain. Dulu kukira itu sudah anonim.

Untuk catatan ini kuhitung: kalau aku tahu beberapa game yang dimiliki seseorang, misalnya dari obrolan, seberapa sering hanya ada **satu** pengguna yang memiliki semuanya? Yang kuuji 3.757 pengguna dengan paling sedikit lima game.

| Game yang diketahui | Langsung menunjuk satu orang |
|---|---|
| 1 | 0,6% |
| 2 | 6% |
| 3 | 16% |
| 5 | **37%** |

Setelah ketemu, seluruh daftar game dan jam bermainnya terbuka. Mungkin tidak terasa berbahaya. Tetapi jam bermain juga menunjukkan kebiasaan seseorang, dan pemiliknya tidak pernah diberi tahu.

Yang menyelamatkan sebagian besar orang adalah game populer: memiliki Dota 2 tidak menunjuk siapa pun. Yang menunjuk adalah selera yang **jarang**. Jadi semakin unik seseorang, semakin tipis perlindungannya. Aku memakai data ini tanpa memikirkannya sekali pun, dan itu sebabnya kutulis di sini.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyebut data anonim karena namanya dibuang',
      kenapa: 'Gabungan kolomnya tetap menunjuk.',
      benar: 'Hitung kelompok terkecilnya.'
    },
    {
      salah: 'Menyimpan "siapa tahu berguna"',
      kenapa: 'Setiap tahun menambah peluang bocor.',
      benar: 'Hapus kalau tujuannya selesai.'
    },
    {
      salah: 'Menilai pengenalan wajah dari akurasinya',
      kenapa: 'Yang lewat jauh lebih banyak dari yang dicari.',
      benar: 'Hitung jumlah orang yang salah dihentikan.'
    },
    {
      salah: '"Aku tidak menyembunyikan apa-apa"',
      kenapa: 'Yang menilai dan tujuannya bisa berganti.',
      benar: 'Tanya siapa yang akan memegangnya sepuluh tahun lagi.'
    }
  ],

  analogi: `Jejak kaki di pasir. Satu jejak hanya jejak. Tetapi rangkaiannya menunjukkan dari rumah mana, singgah di mana, dan jam berapa. Tidak ada satu jejak pun yang bertuliskan nama.`,

  latihan: [
    'Hitung kelompok terkecil untuk tabel di proyekmu dengan `GROUP BY`.',
    'Ubah rentang umur menjadi 20 tahun. Berapa kelompok terkecilnya sekarang?',
    'Berapa salah cocok yang bisa diterima kalau 200.000 orang lewat per hari?',
    'Periksa izin lokasi di ponselmu. Mana yang tidak punya alasan?'
  ],
  kunci: [
    {
      petunjuk: `\`GROUP BY\` semua kolom yang bisa diketahui orang luar, lalu urutkan dari jumlah terkecil. Yang bernilai 1 adalah orang yang langsung ketahuan.`,
      bahasa: 'python',
      kode: `import random, sqlite3
r = random.Random(11); db = sqlite3.connect(":memory:"); db.execute("CREATE TABLE anggota(id INTEGER PRIMARY KEY, angkatan INT, kota TEXT, kelamin TEXT, hobi TEXT)")
db.executemany("INSERT INTO anggota(angkatan, kota, kelamin, hobi) VALUES(?,?,?,?)", [(r.choice((2023, 2024, 2024, 2025, 2025, 2025)), r.choices(("Tegal", "Solo", "Kudus", "Pati", "Rembang"), (50, 25, 15, 8, 2))[0], r.choice("LP"), r.choice(("musik", "catur", "futsal", "baca"))) for _ in range(180)])
for kol in ("angkatan", "angkatan, kelamin", "angkatan, kelamin, kota", "angkatan, kelamin, kota, hobi"):
    a, b, c = db.execute(f"SELECT MIN(n), COUNT(*), SUM(n = 1) FROM (SELECT COUNT(*) AS n FROM anggota GROUP BY {kol})").fetchone(); print(f"{kol:<31}: {b:>3} kelompok, terkecil {a:>2}, sendirian {c} orang")
print("yang paling mudah dikenali:", db.execute("SELECT angkatan, kelamin, kota, COUNT(*) AS n FROM anggota GROUP BY 1, 2, 3 HAVING n <= 2 ORDER BY n, 1, 2, 3 LIMIT 4").fetchall())
print("kota kecil digabung menjadi 'lainnya':", db.execute("SELECT MIN(n) FROM (SELECT COUNT(*) AS n FROM anggota GROUP BY angkatan, kelamin, CASE WHEN kota IN ('Tegal', 'Solo') THEN kota ELSE 'lainnya' END)").fetchone()[0], "orang di kelompok terkecil")`,
      keluaran: `angkatan                       :   3 kelompok, terkecil 33, sendirian 0 orang
angkatan, kelamin              :   6 kelompok, terkecil 16, sendirian 0 orang
angkatan, kelamin, kota        :  26 kelompok, terkecil  1, sendirian 3 orang
angkatan, kelamin, kota, hobi  :  77 kelompok, terkecil  1, sendirian 26 orang
yang paling mudah dikenali: [(2023, 'L', 'Pati', 1), (2024, 'P', 'Kudus', 1), (2024, 'P', 'Rembang', 1), (2023, 'P', 'Kudus', 2)]
kota kecil digabung menjadi 'lainnya': 2 orang di kelompok terkecil`,
      catatan: `**Tidak ada nama di mana pun, tetapi puluhan orang bisa ditunjuk.** Siapa pun yang mengenal satu-satunya orang dari Rembang di angkatannya sudah tahu barisnya.

**Pilih kolomnya dari sudut pandang orang luar.** Kolom \`id\` tidak perlu dimasukkan. Hobi perlu, kalau orang itu sering memamerkannya.

**Perbaikannya:** gabungkan nilai yang jarang, seperti di baris terakhir. Kalau masih terlalu kecil, hilangkan satu kolom.`
    },
    {
      petunjuk: `Ganti \`d[2] // 10\` menjadi \`d[2] // 20\`. Dugaan dulu: apakah terkecilnya menjadi dua kali lipat?`,
      bahasa: 'python',
      kode: `import random
from collections import Counter
r = random.Random(11); N = 20000
D = [(r.randrange(40), r.choice("LP"), 1950 + int(r.triangular(0, 60, 45)), r.randrange(365), r.random() < .03) for _ in range(N)]      # kecamatan, kelamin, tahun lahir, hari, sakit
print("rentang umur   banyak kelompok   terkecil   rata-rata umur meleset")
for lebar in (5, 10, 20, 30):
    c = Counter((d[0] // 10, d[1], (d[2] - 1950) // lebar) for d in D); print(f"{lebar:>6} tahun {len(c):>17} {min(c.values()):>10} {sum(abs(d[2] - (1950 + ((d[2] - 1950) // lebar + .5) * lebar)) for d in D) / N:>18.1f} tahun")
k = Counter((d[0] // 10, d[1], (d[2] - 1950) // 20) for d in D); print("yang terkecil sekarang:", sorted(k.items(), key=lambda x: x[1])[:3])`,
      keluaran: `rentang umur   banyak kelompok   terkecil   rata-rata umur meleset
     5 tahun                96         12                1.3 tahun
    10 tahun                48         80                2.5 tahun
    20 tahun                24        346                4.9 tahun
    30 tahun                16        793                6.7 tahun
yang terkecil sekarang: [((0, 'L', 0), 346), ((3, 'L', 0), 350), ((1, 'P', 0), 359)]`,
      catatan: `**Naiknya jauh lebih dari dua kali.** Kelompok terkecil adalah orang-orang yang lahir paling awal, dan mereka sedikit. Menggabungkannya dengan dekade berikutnya yang lebih ramai menolong mereka paling banyak.

**Harganya ada di kolom terakhir.** Dengan rentang 20 tahun, peneliti tidak bisa lagi membedakan orang berumur 41 dan 59.

**Cara yang lebih hemat:** jangan melebarkan semuanya. Lebarkan hanya ujungnya, misalnya "1950–1969" sebagai satu kelompok, dan biarkan yang lain tetap 10 tahun.

**Program ini menghitung dari 1950,** bukan dari kelipatan 20 di kalender. Kalau memakai \`tahun // 20\`, batasnya jatuh di 1960 dan 1980, dan angkanya berbeda.`
    },
    {
      petunjuk: 'Tentukan dulu berapa orang yang sanggup diperiksa petugas dengan sopan dalam sehari. Lalu hitung mundur.',
      bahasa: 'python',
      kode: `def alarm(lewat, daftar, fmr): return lewat * (1 - (1 - fmr) ** daftar)
def butuh(lewat, daftar, sanggup): return 1 - (1 - sanggup / lewat) ** (1 / daftar)
print("200.000 orang lewat sehari")
for daftar in (10, 500, 5000): print(f"   daftar {daftar:>5}:", " | ".join(f"salah cocok {f:.4%}: {alarm(200000, daftar, f):>8,.0f} orang" for f in (.001, .00001)))
for sanggup in (20, 5): print(f"supaya paling banyak {sanggup} orang salah dihentikan:", {d: f"1 banding {1 / butuh(200000, d, sanggup):,.0f}" for d in (10, 500, 5000)})`,
      keluaran: `200.000 orang lewat sehari
   daftar    10: salah cocok 0.1000%:    1,991 orang | salah cocok 0.0010%:       20 orang
   daftar   500: salah cocok 0.1000%:   78,724 orang | salah cocok 0.0010%:      998 orang
   daftar  5000: salah cocok 0.1000%:  198,656 orang | salah cocok 0.0010%:    9,754 orang
supaya paling banyak 20 orang salah dihentikan: {10: '1 banding 99,995', 500: '1 banding 4,999,750', 5000: '1 banding 49,997,500'}
supaya paling banyak 5 orang salah dihentikan: {10: '1 banding 399,995', 500: '1 banding 19,999,751', 5000: '1 banding 199,997,501'}`,
      catatan: `**Kalau petugas hanya sanggup memeriksa 20 orang,** dengan daftar 500 orang, salah cocoknya harus sekitar **1 banding 5 juta**. Itu di pencahayaan stasiun, dari samping, dengan orang yang berjalan.

**Tuas yang paling mudah digeser adalah panjang daftarnya.** Memotong daftar dari 5.000 menjadi 10 menurunkan yang salah dihentikan ratusan kali, tanpa menyentuh modelnya.

**"Bisa diterima" bukan hanya soal jumlah.** Tanyakan juga: apa yang terjadi pada orang yang salah dihentikan? Ditanya kartu identitasnya selama satu menit berbeda dengan ditahan semalam.

**Dan siapa yang salah dihentikan?** Kalau kesalahannya tidak merata antar kelompok, 20 orang itu akan berasal dari orang yang sama setiap hari.`
    },
    {
      petunjuk: 'Buka pengaturan izin lokasi. Untuk setiap aplikasi, tanyakan: "Kalau izin ini kucabut, apa yang berhenti bekerja?"',
      jawab: `| Aplikasi | Izin sekarang | Alasannya masuk akal? | Diubah menjadi |
|---|---|---|---|
| peta | saat dipakai | ya | tetap |
| ojek daring | **selalu** | hanya saat memesan | saat dipakai |
| cuaca | selalu, tepat | cukup tahu kotanya | saat dipakai, **perkiraan** |
| kamera | saat dipakai | untuk menandai foto; fotonya kubagikan | cabut |
| toko daring | saat dipakai | alamatnya sudah kutulis | cabut |
| senter | saat dipakai | tidak ada | cabut, lalu ganti aplikasinya |
| permainan | saat dipakai | iklan | cabut |

**Perhatikan dua hal yang berbeda:** *kapan* boleh melihat (selalu atau saat dipakai), dan *seberapa tepat* (tepat atau perkiraan). Banyak orang hanya tahu yang pertama.

**Yang paling patut dicurigai** adalah izin "selalu", karena ia mencatat di mana kamu tidur.

**Izin yang dicabut tidak menghapus yang sudah terkumpul.** Riwayat lokasinya dihapus di tempat lain, di pengaturan akunmu.

**Dari sisi pembuat aplikasi:** minta izinnya saat tombolnya ditekan, bukan saat aplikasi pertama kali dibuka. Orang lebih mudah setuju kalau tahu untuk apa.`
    }
  ]
});

TOPICS.push({
  id: 'kommas-kegagalan',
  judul: 'Belajar dari Kegagalan Sistem',
  kategori: 'kommas',
  tag: ['therac-25', 'post office horizon', 'kegagalan sistem', 'keselamatan', 'model keju swiss', 'normalisasi penyimpangan', 'tanggung jawab'],
  ringkas: 'Bencana perangkat lunak jarang datang dari satu bug. Ia datang dari beberapa celah kecil yang sejajar, dan peringatan yang tidak didengar.',

  fungsi: `**Mengenali pola yang berulang di balik kegagalan besar supaya tidak mengulanginya dalam ukuran kecil.**

Terpakai di:

- **Alat medis, kendaraan, pabrik** — kesalahan melukai orang
- **Sistem keuangan dan pemerintahan** — kesalahan menuduh orang
- **Tinjauan setelah insiden** — mencari sebab, bukan kambing hitam
- **Pekerjaan sehari-hari** — mendengarkan keluhan yang aneh`,

  feynman: {
    inti: `Ambil beberapa lembar keju Swiss dan tumpuk. Setiap lembar punya lubang, tetapi lubangnya di tempat berbeda, jadi cahaya tidak tembus. Sesekali lubang-lubangnya **kebetulan sejajar**, dan cahaya lewat.

Setiap lembar adalah satu pengaman: kode yang benar, pengujian, sakelar fisik, petugas yang waspada. Setelah kecelakaan, orang menunjuk lembar terakhir: "petugasnya lalai."

Pertanyaan yang lebih berguna: kenapa lubang di empat lembar lainnya sudah lama ada, dan **siapa yang pernah melihatnya?**`,
    istilah: [
      { awam: 'beberapa pengaman dengan lubang masing-masing', teknis: 'model keju Swiss' },
      { awam: 'menganggap wajar karena belum pernah celaka', teknis: 'normalisasi penyimpangan' },
      { awam: 'hampir celaka tetapi selamat', teknis: 'near miss (nyaris celaka)' },
      { awam: 'hasil hitungan melewati batas penampungnya', teknis: 'overflow' },
      { awam: 'tinjauan yang mencari sebab, bukan orang', teknis: 'blameless postmortem' }
    ],
    uji: [
      'Kenapa empat pengaman 95% bisa jauh lebih lemah dari hitungannya?',
      'Kenapa keluhan "aneh, tapi hilang sendiri" sangat berharga?',
      'Kenapa "komputernya bilang begitu" bukan bukti?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa mengurai kegagalan menjadi beberapa lapis, mencari sebab bersama, dan merancang jalan pelaporan.',
    alat: ['Laporan penyelidikan asli', 'Format postmortem', 'Python'],
    langkah: [
      { judul: 'Susun garis waktunya',
        isi: `Termasuk keluhan sebelum kejadian.` },
      { judul: 'Cari semua lapisnya',
        isi: `Teknik, pengujian, prosedur, dan organisasi.` },
      { judul: 'Cari sebab bersama',
        isi: `Apa yang melemahkan beberapa lapis sekaligus?` },
      { judul: 'Tanya kenapa itu masuk akal saat itu',
        isi: `Orang jarang memilih kecelakaan.` },
      { judul: 'Ubah sistemnya',
        isi: `Pelatihan ulang saja jarang cukup.` }
    ],
    cek: [
      'Ada jalan melapor tanpa dihukum',
      'Pengaman tidak semuanya berupa perangkat lunak',
      'Hasil komputer bisa dibantah',
      'Tinjauan menghasilkan perubahan, bukan hanya nama'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — pengaman yang lupa bekerja setiap 256 kali',

  konsep: `
**Therac-25 (1985–1987)**

Mesin radioterapi ini memberi dosis berlipat-lipat kepada enam pasien, dan beberapa meninggal. Model sebelumnya punya pengaman mekanis; di model ini, pengamannya **digantikan perangkat lunak**. Leveson dan Turner mencatat beberapa sebab: kondisi balapan saat operator mengetik cepat, sebuah penghitung satu byte yang kembali ke nol setiap 256 kali sehingga pemeriksaan terlewat, pesan galat yang tidak menjelaskan apa-apa, dan laporan awal yang dibantah karena dianggap mustahil.

Mesin lamanya ternyata punya bug yang sama. Pengaman mekanisnya diam-diam menutupi selama bertahun-tahun.

**Horizon, Kantor Pos Inggris (1999–2015)**

Sistem akuntansi baru menunjukkan kekurangan uang di banyak cabang. Pengelolanya dituntut; lebih dari 900 orang dihukum dalam perkara yang terkait. Mereka yang mengeluh sering diberi tahu bahwa **hanya mereka** yang mengalaminya. Pada 2019 pengadilan menyatakan sistemnya memang mengandung bug yang bisa menimbulkan selisih, dan pada 2024 parlemen membatalkan hukuman secara massal.

**Pola yang sama**

| Pola | Therac-25 | Horizon |
|---|---|---|
| terlalu percaya pada perangkat lunak | pengaman fisik dibuang | catatan komputer dianggap pasti benar |
| laporan awal ditolak | "tidak mungkin" | "hanya kamu" |
| tidak ada jalan membantah | pesan galat tidak jelas | data tidak dibuka |

**Tanggung jawab**

Mencari sebab sistemik tidak berarti tidak ada yang bertanggung jawab. Artinya pertanyaannya diperluas: bukan hanya siapa yang menekan tombol, tetapi juga siapa yang tahu dan memilih diam. Kewajiban profesi tentang ini ada di Etika Profesi.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`b = (b + 1) % 256                     # satu byte
if b == 0:
    lewat.append(k)                   # nol dibaca sebagai aman`,
      penjelasan: `
**Bagian 1**: menambah satu pada penghitung satu byte membuat pemeriksaan terlewat di putaran 256, 512, dan 768. Mengisinya dengan angka 1 menghapus masalahnya. Pengujian 200 kali tidak akan pernah menemukannya.

**Bagian 2**: empat pengaman yang tidak berkaitan meloloskan sekitar 5 dari sejuta. Kalau ada satu sebab yang melemahkan semuanya sekaligus, misalnya hari yang sangat sibuk, menjadi **3.052**. Setiap pengaman tetap 95% kalau dinilai sendiri-sendiri.

**Bagian 3**: dengan 40 alarm palsu per alarm asli, hanya 12% alarm asli yang ditanggapi.

**Bagian 4**: galat 2% per bulan membuat 71% cabang pernah punya selisih dalam lima tahun, dan 34 cabang mengalaminya **empat kali atau lebih**. Mereka tampak seperti pencuri berulang, padahal hanya kebetulan.

**Bagian 5**: kalau 30% kejadian nyaris dilaporkan, masalahnya diperbaiki setelah rata-rata 0,3 celaka. Kalau tidak pernah, 5, yaitu batas yang kutetapkan di program.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kegagalan sistem jarang punya satu sebab:
# penghitung kecil, lapisan bolong, dan alarm.
# ============================================
import random

r = random.Random(14)
print("1) Pemeriksaan yang terlewat setiap 256 kali")


def periksa(kali, cara):
    """Bendera 'perlu diperiksa' dinaikkan, bukan diisi 1."""
    b, lewat = 0, []
    for k in range(1, kali + 1):
        b = (b + 1) % 256 if cara == "ditambah" else 1    # satu byte
        if b == 0:                         # nol berarti 'sudah aman'
            lewat.append(k)
    return lewat


for c in ("ditambah", "diisi 1"):
    print(f"   {c:<9}: pemeriksaan terlewat di putaran {periksa(1000, c)}")

print("\n2) Empat lapis pengaman, masing-masing 95%")
n = 400000
bebas = sum(all(r.random() < .05 for _ in range(4)) for _ in range(n))
sama = 0
for _ in range(n):
    sibuk = r.random() < .05               # satu sebab melemahkan semua
    p = .5 if sibuk else .0263
    sama += all(r.random() < p for _ in range(4))
print(f"   tidak berkaitan  : {bebas / n * 1e6:7.0f} lolos per juta"
      f" (teori {.05 ** 4 * 1e6:.0f})")
print(f"   punya sebab sama : {sama / n * 1e6:7.0f} lolos per juta")

print("\n3) Alarm yang selalu berbunyi")
for palsu in (0, 5, 40):
    percaya, kena = 1.0, 0
    for _ in range(300):
        for _ in range(palsu):
            percaya = max(.05, percaya * .97)
        if r.random() < percaya:
            kena += 1
        percaya = min(1, percaya + .25)
    print(f"   {palsu:2} alarm palsu per alarm asli:"
          f" {kena / 300:.0%} alarm asli ditanggapi")

print("\n4) 'Pasti salah petugasnya'")
CABANG, GALAT = 1000, .02                  # sistem salah hitung 2% bulan
kasus = [sum(r.random() < GALAT for _ in range(60)) for _ in range(CABANG)]
print(f"   dalam 5 tahun, {sum(k >= 1 for k in kasus) / CABANG:.0%} cabang"
      " punya selisih yang dibuat oleh sistem")
print(f"   cabang dengan 4 selisih atau lebih:"
      f" {sum(k >= 4 for k in kasus)}, tampak seperti pencuri berulang")

print("\n5) Menunda laporan kecil")
print("   (andaian: 1 dari 30 kejadian nyaris menjadi celaka)")
for lapor in (0, .3, .9):
    H = []
    for _ in range(2000):
        nyaris = celaka = 0
        while True:
            if r.random() < 1 / 30:
                celaka += 1
            elif r.random() < lapor:
                nyaris += 1
            if nyaris >= 3 or celaka >= 5:
                break
        H.append(celaka)
    print(f"   {lapor:.0%} kejadian nyaris dilaporkan:"
          f" {sum(H) / 2000:.1f} celaka sebelum diperbaiki")`
  },

  output: `1) Pemeriksaan yang terlewat setiap 256 kali
   ditambah : pemeriksaan terlewat di putaran [256, 512, 768]
   diisi 1  : pemeriksaan terlewat di putaran []

2) Empat lapis pengaman, masing-masing 95%
   tidak berkaitan  :       5 lolos per juta (teori 6)
   punya sebab sama :    3052 lolos per juta

3) Alarm yang selalu berbunyi
    0 alarm palsu per alarm asli: 100% alarm asli ditanggapi
    5 alarm palsu per alarm asli: 86% alarm asli ditanggapi
   40 alarm palsu per alarm asli: 12% alarm asli ditanggapi

4) 'Pasti salah petugasnya'
   dalam 5 tahun, 71% cabang punya selisih yang dibuat oleh sistem
   cabang dengan 4 selisih atau lebih: 34, tampak seperti pencuri berulang

5) Menunda laporan kecil
   (andaian: 1 dari 30 kejadian nyaris menjadi celaka)
   0% kejadian nyaris dilaporkan: 5.0 celaka sebelum diperbaiki
   30% kejadian nyaris dilaporkan: 0.3 celaka sebelum diperbaiki
   90% kejadian nyaris dilaporkan: 0.1 celaka sebelum diperbaiki`,

  proyek: [
    {
      nama: 'Nol yang tidak mengaku sebagai kesalahan (kalkulator BMI, proyek Probabilitas dan Statistika)',
      isi: `Situs kalkulator BMI kelompokku menerima berat dan tinggi. Kalau isiannya tidak bisa dibaca sebagai angka, kodenya mengganti nilainya dengan **0**, lalu melanjutkan. Tidak ada pesan galat.

Akibatnya kecil, dan tidak ada yang terluka karena kalkulator kuliah. Tetapi kalau kubandingkan dengan pola di atas:

- **Kesalahan diubah menjadi angka yang sah.** Program berikutnya tidak bisa membedakan "beratnya nol" dari "tidak tahu". Therac-25 juga memakai nol dengan dua arti
- **Pengguna tidak diberi tahu.** Ia melihat hasil aneh dan menyalahkan dirinya sendiri, seperti pengelola cabang yang diberi tahu hanya ia yang mengalaminya
- **Tidak ada jejak.** Kalau ada yang mengeluh, kami tidak punya catatan apa pun untuk memeriksanya

Perbaikannya tiga baris: tolak isiannya, katakan kenapa, dan catat. Yang membuatnya penting bukan kalkulatornya, melainkan **kebiasaannya**. Orang yang menulis sistem besar pernah menulis tugas kecil, dan kebiasaan "ganti saja dengan nol supaya tidak galat" terbawa ke sana.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Berhenti di "kesalahan manusia"',
      kenapa: 'Orang berikutnya akan jatuh di lubang yang sama.',
      benar: 'Tanya apa yang membuat kesalahan itu mudah terjadi.'
    },
    {
      salah: 'Mengalikan peluang seolah pengamannya bebas',
      kenapa: 'Satu sebab bisa melemahkan semuanya.',
      benar: 'Cari sebab bersamanya.'
    },
    {
      salah: 'Menolak laporan karena tidak bisa diulang',
      kenapa: 'Balapan dan overflow memang jarang muncul.',
      benar: 'Catat, kumpulkan, cari polanya.'
    },
    {
      salah: 'Menganggap catatan komputer sebagai bukti mutlak',
      kenapa: 'Program pun bisa salah.',
      benar: 'Sediakan cara membantah dan memeriksa.'
    }
  ],

  analogi: `Bunyi kecil di mobil. Hari pertama kamu waspada. Hari kesepuluh kamu mengeraskan radio. Mobilnya tidak membaik; telingamu yang menyesuaikan diri. Normalisasi penyimpangan adalah radio yang dikeraskan bersama-sama.`,

  latihan: [
    'Baca satu laporan penyelidikan dan gambar lapisan kejunya.',
    'Ubah penghitung menjadi dua byte. Kapan pemeriksaannya terlewat?',
    'Cari di kodemu nilai pengganti (0, "", -1) yang menyembunyikan kesalahan.',
    'Tulis satu postmortem untuk bug yang pernah membuatmu begadang, tanpa menyebut nama siapa pun.'
  ],
  kunci: [
    {
      petunjuk: 'Pilih laporan yang mudah ditemukan dan lengkap. Untuk setiap lapisan, tulis apa yang seharusnya menangkap masalahnya, dan kenapa tidak.',
      jawab: '**Contoh: Ariane 5, penerbangan pertama, 4 Juni 1996.** Roketnya hancur kira-kira 40 detik setelah terbang. Laporan penyelidikannya terbuka dan hanya belasan halaman.',
      bahasa: 'teks',
      kode: ` penyebab: angka 64 bit dimasukkan ke 16 bit, tidak muat
      |
 [1] kode lama dari Ariane 4 dipakai lagi   -> lubang: Ariane 5 bergerak lebih cepat
      |
 [2] pengubahan angka dijaga                -> lubang: yang ini sengaja tidak dijaga,
      |                                        katanya "tidak mungkin sebesar itu"
 [3] diuji sebelum terbang                  -> lubang: lintasan Ariane 5 tidak pernah
      |                                        disimulasikan dengan alat yang asli
 [4] ada komputer cadangan                  -> lubang: programnya sama persis,
      |                                        jadi gagal dengan cara yang sama
 [5] komputer utama memeriksa datanya       -> lubang: pesan galat dibaca
      |                                        sebagai data terbang
   roket membelok tajam dan pecah`,
      catatan: `**Yang paling menyakitkan:** bagian yang gagal itu tidak ada gunanya lagi setelah roketnya lepas landas. Ia dibiarkan menyala karena di Ariane 4 memang begitu.

**Lubang keempat adalah pelajaran terbesarnya.** Cadangan yang sama persis hanya melindungi dari kerusakan **alat**, bukan dari kesalahan **rancangan**.

**Tidak satu pun lubangnya konyol kalau dilihat sendirian.** Setiap keputusan punya alasan yang masuk akal pada hari itu. Kalau laporan yang kamu baca berakhir dengan "operatornya lalai", cari laporan yang lebih baik.`
    },
    {
      petunjuk: 'Satu byte kembali ke nol setiap 256 kali. Dua byte setiap berapa kali?',
      jawab: '2¹⁶ = **65.536**, jadi pemeriksaannya terlewat di putaran ke-65.536, 131.072, dan seterusnya.',
      bahasa: 'python',
      kode: `def lewat(byte, kali): return [k for k in range(1, kali + 1) if k % 256 ** byte == 0]
print("satu byte, 1.000 putaran :", lewat(1, 1000)); print("dua byte, 1.000 putaran  :", lewat(2, 1000)); print("dua byte, 200.000 putaran:", lewat(2, 200000))
for byte in (1, 2, 4):
    n = 256 ** byte; print(f"{byte} byte: terlewat setiap {n:,} putaran; 500 putaran sehari berarti", f"{500 / n:.1f} kali sehari" if n < 500 else f"sekali dalam {n / 500:,.0f} hari")`,
      keluaran: `satu byte, 1.000 putaran : [256, 512, 768]
dua byte, 1.000 putaran  : []
dua byte, 200.000 putaran: [65536, 131072, 196608]
1 byte: terlewat setiap 256 putaran; 500 putaran sehari berarti 2.0 kali sehari
2 byte: terlewat setiap 65,536 putaran; 500 putaran sehari berarti sekali dalam 131 hari
4 byte: terlewat setiap 4,294,967,296 putaran; 500 putaran sehari berarti sekali dalam 8,589,935 hari`,
      catatan: `**Bug-nya tidak diperbaiki, hanya dibuat lebih jarang.** Dan itu malah lebih berbahaya: sekali dalam beberapa bulan berarti lolos dari semua pengujian, lalu muncul saat dipakai, dan tidak ada yang bisa mengulanginya.

**Perbaikan yang benar adalah mengisi 1, bukan menambah 1.** Benderanya hanya punya dua arti, jadi jangan disimpan sebagai angka yang bisa tumbuh.

**Di mana pola yang sama masih muncul?** Nomor urut 32 bit yang habis, waktu Unix 32 bit yang habis pada tahun 2038, dan hitungan milidetik yang kembali ke nol setelah 49,7 hari.`
    },
    {
      petunjuk: `Cari \`return 0\`, \`return ""\`, \`return -1\`, \`|| 0\`, \`?? ''\`, dan \`except: pass\`. Untuk setiap temuan, tanyakan: siapa yang akan tahu kalau ini terjadi?`,
      jawab: `**Contoh temuan yang umum:**

| Kode | Yang disembunyikan | Akibatnya |
|---|---|---|
| \`int(x) if x.isdigit() else 0\` | isian "tujuh ribu" | harganya menjadi nol, pesanannya gratis |
| \`stok = cari(id) ?? 0\` | barangnya tidak ada di tabel | "habis", padahal salah kode |
| \`except: pass\` | apa saja, termasuk salah ketik nama variabel | programnya diam |
| \`return -1\` | tidak ketemu | \`data[-1]\` di Python mengambil yang **terakhir** |`,
      bahasa: 'python',
      kode: `harga = {"kopi": 12000, "teh": 8000, "roti": 15000}; urut = list(harga)
def posisi(n): return urut.index(n) if n in urut else -1
def buruk(n): return harga[urut[posisi(n)]]
def baik(n):
    if n not in harga: raise KeyError(f"barang '{n}' tidak ada di daftar harga")
    return harga[n]
print("salah ketik 'kopii', versi buruk:", buruk("kopii"))
try: baik("kopii")
except KeyError as e: print("versi baik:", e)
total = lambda L: sum(x or 0 for x in L); print("total dengan data hilang dianggap 0:", total([12000, None, 8000])); print("seharusnya: 20000 dari 2 baris, 1 baris TIDAK ADA HARGANYA")`,
      keluaran: `salah ketik 'kopii', versi buruk: 15000
versi baik: "barang 'kopii' tidak ada di daftar harga"
total dengan data hilang dianggap 0: 20000
seharusnya: 20000 dari 2 baris, 1 baris TIDAK ADA HARGANYA`,
      catatan: `**"Kopii" dijual seharga roti,** tanpa satu pun pesan galat. Bug seperti ini baru ketahuan saat menghitung uang di akhir bulan.

**Kapan nilai pengganti boleh dipakai?** Kalau memang itu artinya. Komentar yang belum ada boleh menjadi teks kosong. Tetapi harga yang tidak diketahui bukan nol, dan suhu yang tidak terbaca bukan nol derajat.

**Aturan sederhana:** kalau kamu menulis nilai pengganti, tulis juga di mana kejadiannya dicatat.`
    },
    {
      petunjuk: 'Susunannya: apa yang terjadi, siapa yang terkena, urutan waktunya, sebabnya (lebih dari satu), dan apa yang berubah sesudahnya.',
      jawab: `**POSTMORTEM: Semua pesanan hari Minggu tercatat di hari Sabtu**

**Akibat:** 41 pesanan salah hari selama tiga minggu. Laporan mingguan salah. Tidak ada uang yang hilang.

**Urutan waktu**

- 3 Mei: aplikasi dipindah ke server baru
- 24 Mei, 21.10: pemiliknya bertanya kenapa Minggu selalu sepi
- 24 Mei, 23.40: ketahuan servernya memakai UTC, bukan WIB
- 25 Mei, 02.15: diperbaiki, data lama dibetulkan

**Kenapa bisa terjadi**

- Kodenya memakai jam server, dan di server lama kebetulan jamnya WIB
- Tidak ada uji yang memeriksa pesanan antara tengah malam dan jam tujuh pagi
- Daftar periksa pemindahan server tidak menyebut zona waktu
- Laporannya tidak menampilkan jam, jadi keanehannya tidak terlihat

**Yang membantu:** pemiliknya bertanya. Kami hampir menjawab "mungkin memang sepi".

**Yang diubah**

- Waktu disimpan dalam UTC dan ditampilkan dalam WIB, di semua tempat (selesai)
- Uji untuk pesanan jam 00.30 (selesai)
- "Zona waktu" masuk daftar periksa (selesai)
- Peringatan kalau satu hari turun lebih dari 80% dari biasanya (minggu depan)

**Kalimat yang harus dihindari:** "Mahasiswa 2 lupa mengatur zona waktu." Walaupun benar, itu berhenti di orangnya. Tulis "daftar periksanya tidak menyebut zona waktu", karena itulah yang bisa diperbaiki.`
    }
  ]
});

TOPICS.push({
  id: 'kommas-kesehatan-anak',
  judul: 'Layar, Kesehatan & Keselamatan di Dunia Digital',
  kategori: 'kommas',
  tag: [
    'kesehatan digital',
    'ergonomi',
    'RSI',
    'rancangan adiktif',
    'perundungan siber',
    'pelindungan anak',
    'literasi digital',
    'PP Tunas',
    'UU ITE'
  ],
  ringkas: 'Pengaruh komputer pada badan, perhatian, dan rasa aman, beserta apa yang bisa dilakukan perancangnya.',
  fungsi: `**Bagian yang menyentuh setiap orang di ruangan ini, termasuk yang membuat aplikasinya.**

Terpakai di:

- **Merancang aplikasi** — tahu batas antara menarik dan menjerat
- **Kebiasaan sendiri** — duduk, mata, dan notifikasi
- **Membantu orang lain** — tahu langkah saat teman dirundung
- **Ujian** — dampak sosial dan aturan pelindungan anak`,
  feynman: {
    inti: `Mesin jepit boneka di pasar malam tidak pernah memberi boneka setiap kali. Kalau selalu dapat, kamu bosan. Kalau tidak pernah, kamu pergi. **Kadang-kadang** adalah yang membuat orang berdiri di sana sejam.

Linimasa bekerja dengan cara yang sama. Tarik ke bawah, siapa tahu ada yang menarik.

Jadi ketika seseorang sulit berhenti, itu bukan semata-mata kemauannya lemah. Di seberang layar ada **rancangan** yang diuji berkali-kali supaya ia tidak berhenti.

Itu juga kabar baik: rancangan bisa **diubah**, oleh pembuatnya dan oleh pemakainya.`,
    istilah: [
      {
        awam: 'kadang-kadang dapat',
        teknis: 'hadiah berselang acak (variable reward)'
      },
      {
        awam: 'linimasa tanpa ujung',
        teknis: 'infinite scroll'
      },
      {
        awam: 'menjerat, bukan membantu',
        teknis: 'pola gelap (dark pattern)'
      },
      {
        awam: 'cedera karena gerakan berulang',
        teknis: 'RSI'
      },
      {
        awam: 'menjelek-jelekkan lewat layar',
        teknis: 'perundungan siber'
      }
    ],
    uji: [
      'Kenapa hadiah yang tidak pasti lebih mengikat daripada yang pasti?',
      'Apa bedanya bukti hubungan dan bukti sebab-akibat dalam penelitian layar dan kesehatan mental?',
      'Apa tiga hal pertama yang sebaiknya dilakukan korban perundungan siber?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menilai sebuah aplikasi dari cara ia memperlakukan perhatian pemakainya, dan mengusulkan perbaikannya.',
    alat: [
      'Pencatat waktu layar bawaan ponsel',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Catat seminggu tanpa mengubah apa pun',
        isi: 'Berapa kali dibuka, bukan hanya berapa jam.'
      },
      {
        judul: 'Pilah notifikasinya',
        isi: 'Dari manusia, atau dari mesin? Matikan yang dari mesin.'
      },
      {
        judul: 'Tambahkan satu hambatan kecil',
        isi: 'Keluar dari akun, pindahkan ikonnya, atau taruh pengisi daya di luar kamar.'
      },
      {
        judul: 'Atur tempat duduknya',
        isi: 'Layar setinggi mata, siku kira-kira 90 derajat, kaki menapak.'
      },
      {
        judul: 'Periksa satu aplikasi',
        isi: 'Cari pola gelap: tombol "tidak" yang disembunyikan, hitungan mundur palsu, berhenti berlangganan yang berbelit.'
      },
      {
        judul: 'Tulis ulang satu layar',
        isi: 'Buat berhenti semudah memulai.'
      }
    ],
    cek: [
      'Kamu tahu aplikasi mana yang paling sering kamu buka tanpa niat',
      'Rancangan barumu punya titik berhenti yang jelas',
      'Kamu tahu ke mana melapor'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Badan**

- **RSI** dan nyeri leher: posisi yang sama terlalu lama. Obat utamanya bergerak, bukan kursi mahal.
- **Mata lelah**: kita lebih jarang berkedip di depan layar. Aturan 20-20-20: tiap 20 menit, lihat sejauh 6 meter selama 20 detik.
- **Tidur**: isi yang membuat tegang dan waktu yang tersita sering lebih berpengaruh daripada warna layarnya

**Pikiran**

Penelitian menemukan hubungan antara pemakaian media sosial dan suasana hati, tetapi rata-ratanya **kecil** dan **berbeda-beda antarorang**. Yang lebih menentukan biasanya *apa* yang dilakukan (membandingkan diri, atau mengobrol dengan teman) dan *apa yang tergeser* (tidur, gerak, bertemu orang). Kalau terasa mengganggu hidup, berbicara dengan tenaga kesehatan adalah langkah yang wajar.

**Rancangan yang menjerat**

| Pola | Rancangan yang menghormati |
|---|---|
| Gulir tanpa ujung | "Kamu sudah melihat semuanya" |
| Putar otomatis | tanya dulu |
| Angka merah untuk segalanya | hanya dari orang |
| Rekor beruntun yang hangus | boleh libur |
| Berhenti langganan lewat telepon | satu tombol |

**Perundungan siber**

- Jangan membalas. **Simpan bukti** (tangkapan layar, tautan, tanggal). Blokir dan laporkan. Ceritakan ke orang yang dipercaya.
- Sebagai saksi: sapa korbannya secara pribadi. Itu sudah sangat berarti.
- Ancaman, pemerasan, dan penyebaran gambar pribadi bisa dilaporkan ke polisi

**Aturan di Indonesia**

- **UU ITE** (terakhir diubah dengan UU 1/2024)
- **PP 17/2025** (PP Tunas): kewajiban penyelenggara sistem elektronik untuk melindungi anak
- **UU PDP**: data anak termasuk data spesifik dan butuh persetujuan orang tua
- **UU 12/2022** tentang tindak pidana kekerasan seksual, termasuk yang berbasis elektronik

**Literasi digital**: cakap, aman, beretika, dan berbudaya. Bukan hanya bisa memakai.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `buka = [("08:02", "pesan teman"), ("08:15", "tanpa niat"), ("08:21", "tanpa niat"), ("09:40", "peta"),
        ("12:05", "tanpa niat"), ("12:09", "tanpa niat"), ("21:30", "video kuliah"), ("23:10", "tanpa niat")]
tanpa = [j for j, k in buka if k == "tanpa niat"]
menit = lambda s: int(s[:2]) * 60 + int(s[3:])
kembali = sum(menit(b) - menit(a) < 10 for (a, _), (b, _) in zip(buka, buka[1:]))
print("dibuka %d kali, tanpa niat %d kali | dibuka lagi dalam 10 menit: %d kali" % (len(buka), len(tanpa), kembali))`,
      penjelasan: `Yang dihitung adalah **niat**, bukan jam. Dua jam menonton kuliah dan dua jam menggulir punya angka waktu layar yang sama.

"Dibuka lagi dalam 10 menit" adalah tanda yang mudah dilihat bahwa tangan bergerak sebelum pikiran.

Catatan seperti ini cukup disimpan di ponsel sendiri. Aplikasi yang mengirim kebiasaanmu ke peladen untuk "membantumu fokus" patut dicurigai.`
    }
  ],
  kode: {
    python: String.raw`import random

# ---------- 1. Kenapa "kadang-kadang" mengikat ----------
def bertahan(pola, ulangan=3000):
    """Orang belajar pola hadiahnya 60 kali, lalu hadiahnya DIHENTIKAN. Berapa kali ia tetap mencoba?"""
    random.seed(3); total = 0
    for _ in range(ulangan):
        jeda, terakhir = [], 0
        for i in range(60):
            if pola == "selalu" or pola == "tiap ke-5" and i % 5 == 4 or pola == "acak 1 dari 5" and random.random() < 0.2:
                jeda.append(i - terakhir); terakhir = i
        # ia baru yakin hadiahnya sudah tidak ada kalau menunggu lebih lama dari jeda terpanjang yang pernah dialami
        total += max(jeda[1:] or [60]) * 1.5
    return total / ulangan
print("== Terus mencoba setelah hadiah dihentikan (model sederhana) ==")
for p in ("selalu", "tiap ke-5", "acak 1 dari 5"):
    n = bertahan(p); print("%-14s %5.1f kali %s" % (p, n, "#" * round(n)))

# ---------- 2. Titik berhenti ----------
def sesi(batas=None, tanya=None, n=20000):
    random.seed(5); t = []
    for _ in range(n):
        i = 0
        while True:
            i += 1
            if random.random() < 0.02: break                        # berhenti sendiri
            if batas and i >= batas and random.random() < 0.6: break  # "kamu sudah melihat semuanya"
            if tanya and i % tanya == 0 and random.random() < 0.35: break
        t.append(i)
    t.sort(); return t[n // 2], t[int(n * 0.95)]
print("\n== Lama satu sesi (banyaknya kiriman yang dilihat) ==")
for nama, a in (("gulir tanpa ujung", {}), ("ada ujungnya, 30 kiriman", {"batas": 30}), ("ditanya tiap 20 kiriman", {"tanya": 20})):
    print("%-26s tengah %3d | 5%% terlama %3d ke atas" % (nama, *sesi(**a)))

# ---------- 3. Notifikasi: satu-satu atau dikumpulkan ----------
random.seed(8)
tiba = sorted(random.uniform(8 * 60, 22 * 60) for _ in range(60))
PENTING = 4                                                          # 4 di antaranya dari orang terdekat
def fokus(gangguan, pulih=10):
    g = [8 * 60] + sorted(gangguan) + [22 * 60]
    return sum(max(0, b - a - pulih) for a, b in zip(g, g[1:]) if b - a >= 25) / 60
print("\n== 60 notifikasi, 14 jam: jam yang bisa dipakai fokus (minimal 25 menit utuh) ==")
print("semua langsung berbunyi        : %.1f jam" % fokus(tiba))
print("dikumpulkan 3 kali, 4 langsung : %.1f jam" % fokus(random.sample(tiba, PENTING) + [600, 840, 1140]))`
  },
  output: `== Terus mencoba setelah hadiah dihentikan (model sederhana) ==
selalu           1.5 kali ##
tiap ke-5        7.5 kali ########
acak 1 dari 5   20.4 kali ####################

== Lama satu sesi (banyaknya kiriman yang dilihat) ==
gulir tanpa ujung          tengah  35 | 5% terlama 150 ke atas
ada ujungnya, 30 kiriman   tengah  30 | 5% terlama  32 ke atas
ditanya tiap 20 kiriman    tengah  20 | 5% terlama  80 ke atas

== 60 notifikasi, 14 jam: jam yang bisa dipakai fokus (minimal 25 menit utuh) ==
semua langsung berbunyi        : 4.7 jam
dikumpulkan 3 kali, 4 langsung : 12.5 jam`,
  proyek: [
    {
      nama: 'Tombol berhenti yang jujur (percobaan untuk catatan ini)',
      isi: `Model kecil di halaman ini tidak membuktikan apa pun tentang manusia. Angkanya kutentukan sendiri. Gunanya menunjukkan **bentuknya**: titik berhenti hampir tidak mengubah sesi yang biasa, tetapi memotong sesi yang paling panjang.

Karena itu, situs catatan ini sengaja tidak punya rekor beruntun, notifikasi, atau hitungan hari. Setiap halaman punya akhir. Kalau sudah selesai belajar, tutup saja.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menyebut semua pemakaian ponsel yang lama sebagai kecanduan.',
      kenapa: 'Istilah itu punya arti klinis, dan jumlah jam saja tidak cukup untuk menilainya.',
      benar: 'Tanyakan apakah tidur, tugas, dan hubungan terganggu, dan ajak bicara tenaga kesehatan kalau iya.'
    },
    {
      salah: 'Menyalahkan kemauan pemakainya saja.',
      kenapa: 'Rancangannya memang diuji untuk membuat orang bertahan.',
      benar: 'Ubah lingkungannya: kurangi pemicu, tambah hambatan kecil.'
    },
    {
      salah: 'Menghapus percakapan perundungan karena ingin melupakannya.',
      kenapa: 'Buktinya hilang.',
      benar: 'Simpan dulu, minta orang lain yang menyimpannya kalau berat, baru blokir.'
    }
  ],
  analogi: `Kue di atas meja dan kue di dalam lemari yang tinggi. Orangnya sama, laparnya sama, tetapi yang termakan berbeda.

Perancang aplikasi adalah orang yang memutuskan **letak kuenya**. Ia bisa menaruhnya tepat di depan hidungmu dan menggantinya setiap habis satu. Ia juga bisa membiarkanmu selesai makan.`,
  latihan: [
    'Cari tiga pola gelap di aplikasi yang kamu pakai, lalu tulis perbaikannya.',
    'Rancang fitur "libur" untuk aplikasi belajar yang memakai rekor beruntun.',
    'Bandingkan dua penelitian tentang layar dan tidur. Mana yang percobaan, mana yang hanya mengamati?',
    'Tulis pesan singkat untuk teman yang sedang dirundung di grup.'
  ],
  kunci: [
    {
      petunjuk: 'Ingat saat terakhir kamu memakai aplikasi lebih lama daripada niatmu, atau setuju pada sesuatu tanpa sadar. Layar apa yang ada di depanmu?',
      jawab: `| Pola | Di mana | Perbaikannya |
|---|---|---|
| **Tombol yang timpang.** "Terima semua" besar dan berwarna, "Atur" kecil dan abu-abu | izin pelacakan di banyak situs | "Tolak semua" dengan ukuran dan warna yang sama |
| **Mempermalukan.** "Tidak, aku tidak suka hemat" | jendela potongan harga | "Tidak, terima kasih" |
| **Kelangkaan yang dibuat-buat.** "18 orang sedang melihat ini", hitungan mundur yang mulai lagi kalau dimuat ulang | toko dan pemesanan | tampilkan stok yang sebenarnya, atau jangan tampilkan apa-apa |
| **Masuk mudah, keluar sulit.** Berlangganan satu ketukan, berhenti harus lewat surel | layanan berlangganan | berhenti di layar yang sama dengan tempat mendaftar |

**Cara mengenalinya:** bayangkan pesannya dibacakan keras-keras oleh pegawai toko yang berdiri di depanmu. Kalau terasa tidak sopan, itu pola gelap.

**Bedakan dengan membujuk.** "Paket ini lebih hemat 20% dan paling banyak dipilih" boleh, kalau benar. Yang membuatnya gelap adalah menyembunyikan, menekan, atau mempersulit.

**Tulis perbaikannya, bukan hanya keluhannya.** Merancang versi yang jujur dan tetap menarik ternyata lebih sulit, dan itulah latihannya.`
    },
    {
      petunjuk: 'Rekor beruntun membuat orang takut kehilangan. Rancang supaya satu hari libur tidak menghapus usaha berbulan-bulan.',
      jawab: `**Aturannya:**

- Yang dihitung adalah **hari belajar minggu ini**, bukan hari berturut-turut. Targetnya dipilih sendiri: 3, 4, atau 5
- Libur tidak perlu dijelaskan dan tidak perlu dibeli
- Angka yang besar di layar adalah **jumlah seluruh hari belajar**, dan angka itu tidak pernah turun`,
      bahasa: 'python',
      kode: `def lama(H): n = 0; [n := n + 1 if h else 0 for h in H]; return n
def baru(H, target=4): M = [H[i:i + 7] for i in range(0, len(H), 7)]; return sum(H), sum(sum(m) >= target for m in M), sum(M[-1])
for ket, H in (("rajin, sakit sehari di hari ke-52", [1] * 51 + [0] + [1] * 4), ("lima hari seminggu, akhir pekan libur", [1, 1, 1, 1, 1, 0, 0] * 8), ("semenit sehari supaya tidak hangus", [1] * 56)):
    a = baru(H); print(f"{ket:<38}: rekor beruntun {lama(H):>2} | cara baru: {a[0]} hari belajar, {a[1]} dari {len(H) // 7} minggu tercapai, minggu ini {a[2]}")`,
      keluaran: `rajin, sakit sehari di hari ke-52     : rekor beruntun  4 | cara baru: 55 hari belajar, 8 dari 8 minggu tercapai, minggu ini 6
lima hari seminggu, akhir pekan libur : rekor beruntun  0 | cara baru: 40 hari belajar, 8 dari 8 minggu tercapai, minggu ini 5
semenit sehari supaya tidak hangus    : rekor beruntun 56 | cara baru: 56 hari belajar, 8 dari 8 minggu tercapai, minggu ini 7`,
      catatan: `**Orang yang sakit sehari di hari ke-52 tidak kembali ke nol.** Di cara lama, angkanya turun dari 51 menjadi 4, dan di situlah banyak orang berhenti sama sekali.

**Baris kedua orang yang sehat kebiasaannya.** Di cara lama ia tidak pernah melewati 5, jadi aplikasinya terus berkata bahwa ia gagal.

**Teks pengingatnya:** "Minggu ini sudah 3 dari 4. Istirahat juga bagian dari belajar." Bukan "Rekormu akan HILANG dalam 2 jam!"

**Baris ketiga adalah hal yang tidak bisa diperbaiki dengan hitungan.** Membuka aplikasi semenit sehari bukan belajar. Kalau yang diukur kehadiran, yang didapat kehadiran.`
    },
    {
      petunjuk: 'Cari kata kunci ini di bagian metode: apakah penelitinya **menentukan** siapa mendapat apa, atau hanya **bertanya**?',
      jawab: `| | Mengamati | Percobaan |
|---|---|---|
| Yang dilakukan peneliti | menanyakan kebiasaan layar dan tidur kepada 5.000 remaja | mengundi 40 orang: separuh tanpa layar satu jam sebelum tidur, lalu ditukar |
| Kata yang muncul | "berkaitan dengan", "survei", "potong lintang" | "diacak", "kelompok pembanding", "menyilang" |
| Kelebihannya | banyak orang, keadaan sungguhan | bisa bicara tentang **sebab** |
| Kelemahannya | mungkin yang sulit tidur jadi memegang ponsel, bukan sebaliknya | orangnya sedikit, sebentar, dan mereka tahu sedang diteliti |

**Pertanyaan untuk yang mengamati:** adakah hal ketiga yang menyebabkan keduanya? Remaja yang cemas mungkin tidur lebih larut **dan** lebih lama memegang ponsel.

**Pertanyaan untuk percobaannya:** berapa menit bedanya? "Berbeda secara signifikan" bisa berarti tertidur 6 menit lebih lambat.

**Kedua jenis saling melengkapi.** Kalau pengamatan pada ribuan orang dan percobaan pada puluhan orang menunjuk ke arah yang sama, keyakinannya jauh lebih kuat.

**Tulis juga sumber dananya dan tahunnya.** Penelitian tahun 2012 tentang tablet yang terang belum tentu berlaku untuk ponsel dengan mode malam.`
    },
    {
      petunjuk: 'Tulis pendek. Jangan memberi ceramah, jangan bertanya kenapa, dan beri satu tawaran yang nyata.',
      jawab: `**Contoh pesan:**

"Hei, aku lihat yang di grup tadi. Itu kelewatan, dan itu bukan salahmu. Kamu nggak perlu balas apa-apa ke mereka, dan nggak perlu balas aku juga. Kalau mau ditemani makan siang besok, aku ada di kantin jam 12."

**Kenapa seperti itu:**

- **"Aku lihat"**: yang paling menyakitkan sering bukan ejekannya, melainkan mengira semua orang setuju
- **"Bukan salahmu"**: tanpa syarat, tanpa "tapi"
- **"Nggak perlu balas"**: tidak menambah beban
- **Tawarannya nyata,** punya tempat dan jam. "Kabari kalau butuh apa-apa" hampir tidak pernah dijawab

**Yang sebaiknya tidak ditulis:** "Sabar ya", "abaikan saja", "mungkin mereka bercanda", "coba kamu introspeksi".

**Setelah itu:** simpan tangkapan layarnya kalau ia setuju, karena pesannya bisa dihapus. Jangan membalas di grup dengan ejekan lain. Kalau adminnya kamu kenal, bicaralah dengannya secara pribadi.

**Kalau ada ancaman, atau temanmu berkata ingin menyakiti dirinya, jangan menyimpannya sendirian.** Beri tahu orang dewasa yang kalian percayai, layanan konseling kampus, atau tenaga kesehatan, hari itu juga. Menemani tidak berarti harus menanggungnya sendiri.`
    }
  ]
});

TOPICS.push({
  id: 'kommas-lingkungan-akses',
  judul: 'Limbah Elektronik, Aksesibilitas & Budaya Digital',
  kategori: 'kommas',
  tag: [
    'limbah elektronik',
    'e-waste',
    'aksesibilitas',
    'disabilitas',
    'WCAG',
    'ekonomi gig',
    'demokrasi digital',
    'bahasa daerah',
    'bias gender',
    'sejarah komputer'
  ],
  ringkas: 'Siapa yang tertinggal, siapa yang menanggung sampahnya, dan bagaimana teknologi mengubah kebiasaan bersama.',
  fungsi: `**Akibat yang tidak muncul di layar pembuatnya.**

Terpakai di:

- **Membuat aplikasi publik** — aksesibilitas adalah kewajiban, bukan hiasan
- **Membeli perangkat** — memperpanjang umur sering lebih berarti daripada membeli yang "hijau"
- **Esai dan diskusi** — bahan dengan angka dan sumber`,
  feynman: {
    inti: `Setiap ponsel punya dua kehidupan yang tidak kamu lihat: **sebelum** kamu beli dan **sesudah** kamu buang.

Sebagian besar jejak karbon sebuah ponsel sudah terjadi **sebelum** kotaknya dibuka. Jadi ponsel paling ramah lingkungan biasanya yang sudah ada di sakumu.

**Aksesibilitas**: jalur landai di trotoar dibuat untuk kursi roda. Ternyata dipakai juga oleh kereta bayi, koper, dan gerobak. Takarir dibuat untuk yang tuli, dan dipakai semua orang di angkutan umum.

Merancang untuk yang paling kesulitan hampir selalu menolong semua orang.`,
    istilah: [
      {
        awam: 'kehidupan sebelum dibeli',
        teknis: 'emisi terkandung (embodied)'
      },
      {
        awam: 'kehidupan sesudah dibuang',
        teknis: 'limbah elektronik'
      },
      {
        awam: 'jalur landai di trotoar',
        teknis: 'efek curb cut'
      },
      {
        awam: 'aplikasi yang membagi pekerjaan',
        teknis: 'ekonomi gig'
      },
      {
        awam: 'data yang tidak memuat semua orang',
        teknis: 'bias representasi'
      }
    ],
    uji: [
      'Kenapa mengganti laptop setiap dua tahun dengan yang lebih hemat listrik bisa memperburuk keadaan?',
      'Sebutkan tiga jenis hambatan yang ditolong oleh takarir.',
      'Kenapa ponsel lama yang dijual tetap berbahaya bagi pemilik lamanya?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung untung-rugi mengganti perangkat, dan memeriksa aksesibilitas satu halaman.',
    alat: [
      'Papan ketik (tanpa tetikus)',
      'Pembaca layar: NVDA atau TalkBack',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Hitung umur perangkatmu',
        isi: 'Bagi jejak pembuatannya dengan jumlah tahun pemakaian.'
      },
      {
        judul: 'Perpanjang satu perangkat',
        isi: 'Ganti baterai, tambah memori, atau pasang Linux.'
      },
      {
        judul: 'Hapus datanya dengan benar',
        isi: 'Enkripsi, setel ulang ke pabrik, dan keluarkan akun.'
      },
      {
        judul: 'Pakai situs tanpa tetikus',
        isi: 'Tab, Enter, dan panah saja. Catat di mana kamu tersesat.'
      },
      {
        judul: 'Dengarkan situsmu',
        isi: 'Nyalakan pembaca layar dan tutup mata.'
      },
      {
        judul: 'Tanyakan siapa yang tidak ada',
        isi: 'Di data, di tim, dan di daftar orang yang diuji.'
      }
    ],
    cek: [
      'Kontras teks minimal 4,5 : 1',
      'Semua gambar bermakna punya teks pengganti',
      'Perangkat lama diserahkan ke pengumpul resmi'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**Limbah elektronik**

Menurut Global E-waste Monitor 2024, dunia menghasilkan sekitar **62 juta ton** pada 2022, dan hanya **22,3%** yang tercatat dikumpulkan dan didaur ulang dengan benar.

- Isinya emas dan tembaga, **dan** timbal serta raksa
- Pembakaran terbuka meracuni pekerjanya lebih dulu
- Urutannya: **pakai lebih lama → perbaiki → jual atau beri → daur ulang**

**Aksesibilitas**

| Hambatan | Permanen | Sementara | Situasi |
|---|---|---|---|
| Penglihatan | buta | habis operasi mata | layar di bawah terik |
| Gerak | satu tangan | tangan digips | menggendong bayi |
| Pendengaran | tuli | infeksi telinga | di dalam bus |

- **WCAG**: bisa dilihat, dioperasikan, dipahami, dan tahan uji
- **UU 8/2016** menjamin hak penyandang disabilitas, termasuk mendapat informasi dan berkomunikasi

**Ekonomi gig**: jam kerja luwes, tetapi risikonya pindah ke pekerja. Penilaian bintang menjadi atasan yang tidak bisa diajak bicara. Pertanyaan utamanya: mitra atau karyawan?

**Demokrasi**: warga bisa mengawasi dan bersuara lebih mudah, dan disinformasi serta akun palsu juga lebih murah. Pemungutan suara elektronik sulit karena harus **rahasia** dan **bisa diperiksa** sekaligus.

**Pendidikan**: teknologi menolong kalau mengubah cara belajar, bukan hanya memindahkan buku ke layar. Kesenjangan perangkat ikut menjadi kesenjangan nilai.

**Budaya dan bahasa**: ratusan bahasa daerah di Indonesia hampir tidak punya data digital, sehingga papan ketik, penerjemah, dan pengenal suara tidak mengenalnya.

**Keberagaman**: pemrogram pertama ENIAC adalah enam perempuan, dan lama tidak disebut. Sistem yang diuji pada satu jenis orang cenderung gagal pada orang lain, misalnya pengenal wajah yang lebih sering salah pada perempuan berkulit gelap.

**Garis waktu**: mesin hitung → komputer besar → PC → internet → ponsel → AI. Setiap lompatan menghapus sebagian pekerjaan, melahirkan yang lain, dan **membagi untungnya tidak merata**.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def terang(h):
    k = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    k = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in k]
    return 0.2126 * k[0] + 0.7152 * k[1] + 0.0722 * k[2]
def kontras(a, b):
    x, y = sorted((terang(a), terang(b)), reverse=True)
    return (x + 0.05) / (y + 0.05)

for teks in ("#aaaaaa", "#767676", "#0b7558"):
    print(teks, "di atas putih: %.2f" % kontras(teks, "#ffffff"), "lulus" if kontras(teks, "#ffffff") >= 4.5 else "GAGAL")`,
      penjelasan: `Abu-abu muda yang tampak elegan di layar perancang tidak terbaca oleh mata yang menua, atau oleh siapa pun di bawah matahari.

Warna hijau di baris terakhir adalah warna utama situs ini. Semua pasangan warnanya diperiksa dengan rumus yang sama sebelum diterbitkan.

Lulus kontras bukan berarti sudah aksesibel. Urutan judul, label formulir, dan navigasi papan ketik tidak terlihat dari warnanya.`
    }
  ],
  kode: {
    python: String.raw`import re

# ---------- 1. Ganti atau pertahankan? (kg CO2, angka perkiraan untuk contoh) ----------
BUAT, LISTRIK = 250, 0.8                                    # membuat satu laptop; kg CO2 per kWh
def jejak(umur, watt, tahun=12, jam=6):
    return BUAT * tahun / umur + watt / 1000 * jam * 300 * LISTRIK * tahun
print("== 12 tahun memakai laptop ==")
for nama, umur, watt in (("ganti tiap 2 tahun, 25 W", 2, 25), ("ganti tiap 4 tahun, 30 W", 4, 30), ("ganti tiap 6 tahun, 40 W", 6, 40)):
    t = jejak(umur, watt); print("%-26s %5.0f kg, dari pembuatan %2.0f%%" % (nama, t, BUAT * 12 / umur / t * 100))
hemat = (40 - 25) / 1000 * 6 * 300 * LISTRIK
print("mengganti yang 40 W dengan 25 W baru impas setelah %.1f tahun" % (BUAT / hemat))

# ---------- 2. Pemeriksa aksesibilitas kecil ----------
HALAMAN = """<html><h1>Daftar</h1><h3>Data diri</h3>
<img src="kopi.png"><img src="garis.png" alt=""><img src="grafik.png" alt="Penjualan naik dari 20 ke 35">
<input id="nama"><label for="surel">Surel</label><input id="surel">
<a href="/syarat">klik di sini</a><div onclick="kirim()">Kirim</div></html>"""
def periksa(h):
    m = []
    if "<html lang=" not in h: m.append("bahasa halaman tidak disebut: pembaca layar salah melafalkan")
    m += ["gambar tanpa alt: " + re.search(r'src="([^"]*)', t)[1] for t in re.findall(r"<img[^>]*>", h) if "alt=" not in t]
    label = set(re.findall(r'<label for="([^"]*)', h))
    m += ["isian tanpa label: " + i for i in re.findall(r'<input id="([^"]*)', h) if i not in label]
    m += ["tautan tidak jelas: '%s'" % t for t in re.findall(r"<a[^>]*>([^<]*)</a>", h) if t.strip().lower() in ("klik di sini", "di sini", "baca")]
    m += ["bukan tombol sungguhan, tidak bisa ditekan dengan papan ketik: '%s'" % t for t in re.findall(r"<div onclick[^>]*>([^<]*)", h)]
    j = [int(x) for x in re.findall(r"<h([1-6])", h)]
    m += ["judul melompat dari h%d ke h%d" % (a, b) for a, b in zip(j, j[1:]) if b > a + 1]
    return m
print("\n== Temuan di satu halaman pendek ==")
for x in periksa(HALAMAN): print("-", x)

# ---------- 3. Rata-rata yang menyembunyikan ----------
UJI = {"kelompok A": (900, 0.97), "kelompok B": (80, 0.79), "kelompok C": (20, 0.65)}
total = sum(n for n, _ in UJI.values())
print("\n== Ketepatan yang dilaporkan: %.0f%% ==" % (sum(n * a for n, a in UJI.values()) / total * 100))
for k, (n, a) in UJI.items(): print("%s: %3d orang diuji, tepat %.0f%%" % (k, n, a * 100))

# ---------- 4. Pendapatan mitra: kotor dan bersih ----------
kotor, jam, km = 180000, 10, 110
bersih = kotor - km * 350 - 25000 - 15000
print("\nmitra antar: kotor %d, bersih %d, per jam %d (angka contoh)" % (kotor, bersih, bersih / jam))`
  },
  output: `== 12 tahun memakai laptop ==
ganti tiap 2 tahun, 25 W    1932 kg, dari pembuatan 78%
ganti tiap 4 tahun, 30 W    1268 kg, dari pembuatan 59%
ganti tiap 6 tahun, 40 W    1191 kg, dari pembuatan 42%
mengganti yang 40 W dengan 25 W baru impas setelah 11.6 tahun

== Temuan di satu halaman pendek ==
- bahasa halaman tidak disebut: pembaca layar salah melafalkan
- gambar tanpa alt: kopi.png
- isian tanpa label: nama
- tautan tidak jelas: 'klik di sini'
- bukan tombol sungguhan, tidak bisa ditekan dengan papan ketik: 'Kirim'
- judul melompat dari h1 ke h3

== Ketepatan yang dilaporkan: 95% ==
kelompok A: 900 orang diuji, tepat 97%
kelompok B:  80 orang diuji, tepat 79%
kelompok C:  20 orang diuji, tepat 65%

mitra antar: kotor 180000, bersih 101500, per jam 10150 (angka contoh)`,
  proyek: [
    {
      nama: 'Memeriksa situsku sendiri (situs catatan ini)',
      isi: `Aku memakai daftar di halaman ini untuk situs catatan ini. Kontras setiap pasangan warna dihitung otomatis, dan yang terendah masih di atas 4,5 : 1. Situsnya juga tetap bisa dibaca tanpa internet, jadi berguna untuk yang kuotanya terbatas.

Yang **belum** kulakukan: mengujinya bersama orang yang benar-benar memakai pembaca layar. Pemeriksaan otomatis menemukan yang hilang. Ia tidak bisa berkata, "aku tersesat di sini."`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menulis teks pengganti "gambar" untuk semua gambar.',
      kenapa: 'Pembaca layar akan mengucapkan "gambar, gambar, gambar".',
      benar: 'Jelaskan isinya. Untuk hiasan, kosongkan dengan alt="".'
    },
    {
      salah: 'Menjual ponsel lama setelah menghapus foto satu per satu.',
      kenapa: 'Data yang dihapus biasa bisa dipulihkan, dan akunnya masih masuk.',
      benar: 'Pastikan penyimpanannya terenkripsi, keluarkan akun, lalu setel ulang ke pabrik.'
    },
    {
      salah: 'Melaporkan satu angka ketepatan untuk semua orang.',
      kenapa: 'Kelompok yang kecil tertutup oleh kelompok yang besar.',
      benar: 'Laporkan per kelompok, dan sebutkan yang belum diuji.'
    }
  ],
  analogi: `Membangun rumah ibadah di kampung. Kalau panitianya hanya anak muda, tangganya tinggi, tulisannya kecil, dan suaranya terlalu keras. Tidak ada yang berniat jahat. Hanya saja nenek tidak diajak rapat.

**Teknologi** hampir selalu begitu. Bukan soal niat, melainkan soal **siapa yang tidak ada di ruangan** saat keputusan dibuat.`,
  latihan: [
    'Hitung ulang jejak laptop kalau listriknya dari tenaga surya. Apakah kesimpulannya berubah?',
    'Pakai satu situs layanan publik hanya dengan papan ketik, lalu tulis tiga temuan.',
    'Cari tempat pengumpulan limbah elektronik terdekat dan apa yang mereka terima.',
    'Kumpulkan 50 kata bahasa daerahmu beserta artinya. Apa yang harus dipikirkan sebelum menerbitkannya?'
  ],
  kunci: [
    {
      petunjuk: `Yang berubah hanya \`LISTRIK\`. Untuk tenaga surya, sekitar 0,05 kg CO₂ per kWh kalau pembuatan panelnya ikut dihitung.`,
      bahasa: 'python',
      kode: `BUAT = 250
def jejak(umur, watt, listrik, tahun=12, jam=6): return BUAT * tahun / umur, watt / 1000 * jam * 300 * listrik * tahun
P = (("ganti tiap 2 tahun, 25 W", 2, 25), ("ganti tiap 4 tahun, 30 W", 4, 30), ("ganti tiap 6 tahun, 40 W", 6, 40), ("pakai 12 tahun, 40 W", 12, 40))
for ket, l in (("listrik batu bara (0,8)", .8), ("tenaga surya (0,05)", .05)):
    print(ket)
    for n, u, w in P: a, b = jejak(u, w, l); print(f"   {n:<25} {a + b:>5.0f} kg, dari pembuatan {a / (a + b):.0%}")
    h = (40 - 25) / 1000 * 6 * 300 * l; print(f"   mengganti 40 W dengan 25 W baru impas setelah {BUAT / h:.0f} tahun")`,
      keluaran: `listrik batu bara (0,8)
   ganti tiap 2 tahun, 25 W   1932 kg, dari pembuatan 78%
   ganti tiap 4 tahun, 30 W   1268 kg, dari pembuatan 59%
   ganti tiap 6 tahun, 40 W   1191 kg, dari pembuatan 42%
   pakai 12 tahun, 40 W        941 kg, dari pembuatan 27%
   mengganti 40 W dengan 25 W baru impas setelah 12 tahun
tenaga surya (0,05)
   ganti tiap 2 tahun, 25 W   1527 kg, dari pembuatan 98%
   ganti tiap 4 tahun, 30 W    782 kg, dari pembuatan 96%
   ganti tiap 6 tahun, 40 W    543 kg, dari pembuatan 92%
   pakai 12 tahun, 40 W        293 kg, dari pembuatan 85%
   mengganti 40 W dengan 25 W baru impas setelah 185 tahun`,
      catatan: `**Kesimpulannya malah semakin kuat: pakai lebih lama.** Kalau listriknya bersih, hampir semua jejaknya ada di pembuatan. Laptop yang lebih hemat listrik hampir tidak menghemat apa-apa.

**Dengan listrik batu bara,** selisih antara 4 dan 6 tahun kecil. Dengan tenaga surya, selisihnya menjadi jelas.

**Impas 185 tahun** artinya tidak akan pernah. Alasan mengganti laptop bukan lagi lingkungannya, melainkan karena sudah tidak bisa dipakai.

**Angkanya perkiraan untuk contoh.** Pabrikan biasanya menerbitkan jejak setiap modelnya. Yang jarang berubah adalah bentuknya: sebagian besar jejak laptop ada sebelum ia dinyalakan pertama kali.`
    },
    {
      petunjuk: 'Singkirkan tetikusmu. Pakai Tab, Shift+Tab, Enter, spasi, panah, dan Esc. Catat saat kamu tersesat.',
      jawab: `**Contoh tiga temuan:**

| Temuan | Di mana | Perbaikan |
|---|---|---|
| **Tidak tahu sedang di mana.** Garis di sekitar tombol yang sedang dipilih dihilangkan | semua halaman | hapus \`outline: none\`, atau ganti dengan \`:focus-visible\` yang jelas |
| **Terjebak di pemilih tanggal.** Setelah masuk, Tab hanya berputar di dalamnya, Esc tidak bekerja | formulir pendaftaran | Esc menutup dan mengembalikan ke isian; tanggal boleh diketik |
| **42 kali Tab sebelum sampai ke isinya** | menu di setiap halaman | tautan "langsung ke isi" sebagai yang pertama |

**Yang sering ditemukan juga:** menu yang hanya terbuka kalau disentuh tetikus, tombol yang sebenarnya \`div\`, dan jendela yang terbuka tetapi pilihannya masih berada di halaman di belakangnya.

**Ukur juga waktunya.** Tugas yang selesai dalam 1 menit dengan tetikus bisa menjadi 6 menit. Itu cara terbaik menjelaskannya kepada orang yang tidak pernah mencoba.

**Kirimkan temuanmu,** dengan sopan dan lengkap: halaman, langkah, dan yang seharusnya terjadi. Pengelola situs layanan publik sering tidak tahu, karena tidak pernah ada yang melapor.`
    },
    {
      petunjuk: 'Cari di peta dengan kata "e-waste" atau "dropbox limbah elektronik", lalu di situs dinas lingkungan hidup daerahmu. Telepon dulu sebelum datang.',
      jawab: `**Yang perlu dicatat:**

| Pertanyaan | Contoh jawaban |
|---|---|
| Di mana dan kapan buka? | dinas lingkungan hidup, Senin–Jumat, 08.00–15.00 |
| Yang diterima? | ponsel, laptop, kabel, papan sirkuit, baterai kecil |
| Yang **tidak** diterima? | tabung TV lama, lampu neon, baterai kendaraan |
| Gratis? Dibayar? | gratis |
| Ke mana dikirim setelah itu? | pengolah berizin (tanyakan namanya) |

**Pilihan lain:** toko elektronik besar dan beberapa operator seluler kadang punya kotak pengumpulan, dan ada komunitas yang menjemput.

**Sebelum menyerahkan ponsel atau laptop:**

- Salin datamu, lalu keluar dari semua akun, termasuk "temukan perangkatku"
- Kembalikan ke setelan pabrik. Untuk laptop, pastikan penyimpanannya sudah terenkripsi, atau cabut dan simpan sendiri
- Lepaskan kartu SIM dan kartu memori

**Baterai yang menggembung jangan dimasukkan ke kotak biasa.** Jangan ditusuk, jangan diisi daya. Taruh di wadah yang tidak mudah terbakar, dan beri tahu petugasnya.

**Tanyakan dulu: apakah masih bisa dipakai orang lain?** Itu selalu lebih baik daripada didaur ulang.`
    },
    {
      petunjuk: 'Mengumpulkannya mudah. Yang sulit adalah pertanyaannya: siapa pemilik kata-kata itu, dan siapa yang akan memakainya?',
      jawab: `**Bentuk tabelnya** (contoh dari bahasa Jawa):

| Kata | Arti | Tingkat | Contoh kalimat | Dari siapa |
|---|---|---|---|---|
| mangan | makan | ngoko | Aku wis mangan. | penutur 1, 62 tahun |
| nedha | makan | krama | Kula sampun nedha. | penutur 1 |
| dhahar | makan | krama inggil | Bapak saweg dhahar. | penutur 2, 70 tahun |

**Satu arti, tiga kata.** Kalau kolom "tingkat" tidak ada, orang yang belajar dari daftarmu bisa berbicara tidak sopan kepada neneknya tanpa tahu.

**Yang harus dipikirkan sebelum menerbitkannya:**

- **Izin.** Penuturnya tahu ini akan terbuka untuk semua orang, termasuk perusahaan yang melatih model? Ada kata yang hanya diucapkan dalam upacara, dan tidak semuanya boleh dibagikan
- **Ejaan.** Pakai ejaan resminya, dan catat kalau penuturnya mengucapkan berbeda. *Dhahar* dan *dahar* bukan salah ketik
- **Dialek.** Tulis daerahnya. Kata yang sama bisa berarti lain di kabupaten sebelah
- **Nama penuturnya.** Tanyakan apakah ingin disebut atau tidak
- **Lisensi.** Tanpa lisensi, tidak ada yang tahu boleh memakainya. Pilih, lalu jelaskan kepada penuturnya apa artinya

**Kembalikan hasilnya.** Cetak satu lembar, berikan kepada penuturnya. Mereka yang paling berhak memilikinya, dan mereka juga yang paling cepat menemukan kesalahanmu.`
    }
  ]
});
