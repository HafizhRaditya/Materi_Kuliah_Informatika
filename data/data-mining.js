/* ============================================================
   data-mining.js — materi Data Mining (Semester 4)

   Disusun dari slide kuliah sendiri di folder Materi/:
     1.  Pengenalan Data Mining
     2.  Data Warehouse
     3.  Persiapan Data
     4.  Persiapan Data II
     5.  Association Rules - Apriori
     6.  Association Rules - FP Growth
     9.  Klasifikasi - Naive Bayes
     10. Klasifikasi - Decision Tree
     11. Clustering - KMeans

   Rencana perkuliahan yang tertulis di slide pertama:
     1 Pengenalan          9  Klasifikasi (Naive Bayes)
     2 Data warehouse      10 Klasifikasi (Decision Tree, NN)
     3 Pre-processing      11 Klustering (K-Means)
     4 Pre-processing (L)  12 Klustering (Hierarchical)
     6 Analisis Asosiasi   13 Tools (RapidMiner)
     7 Analisis Asosiasi   14 Tools (Python)

   Ada juga projek sendiri: "Analisis Aturan Asosiasi pada Pola
   Pembelian Video Game Berdasarkan Perilaku Pengguna Platform
   Steam Menggunakan Algoritma FP-Growth" — dipakai sebagai contoh
   penerapan di topik Association Rules.

   Sebagian PDF slide memakai penyandian font yang tidak terbaca
   utuh oleh tools/baca-pdf.js, jadi rumus dan angkanya DIHITUNG
   ULANG sendiri dan diperiksa dengan kode.

   Topik di sini memakai `judulLogicSyntax` menjadi "Bedah Rumus".

   Ditambahkan 27 Des 2026 untuk menutup celah silabus, dari buku ajar
   dan standar yang umum dipakai; kodenya dijalankan sungguhan:
     - dm-klaster-lanjut
   ============================================================ */

TOPICS.push({
  id: 'dm-pengantar',
  judul: 'Pengenalan Data Mining & Data Warehouse',
  kategori: 'data-mining',
  tag: ['data mining', 'KDD', 'data warehouse', 'OLAP', 'OLTP', 'ETL'],
  ringkas: 'Menggali pengetahuan dari tumpukan data — dan tempat khusus yang menampung data itu.',

  fungsi: `**Menemukan pola berguna dari data yang jumlahnya terlalu besar untuk diperiksa manusia.**

Terpakai di:

- **Analisis penjualan** — produk apa yang sering dibeli bersama
- **Segmentasi pelanggan** — mengelompokkan tanpa aturan yang ditulis manusia
- **Deteksi kecurangan** — menemukan pola yang menyimpang
- **Tugas akhir** — salah satu tema yang paling sering diambil
- **Sistem rekomendasi**

Yang perlu jujur dipahami: **data mining menemukan korelasi, bukan sebab-akibat.**

Bahwa pembeli popok sering membeli bir tidak berarti popok **menyebabkan** orang membeli bir. Menyimpulkan sebab dari korelasi adalah kesalahan paling sering dalam laporan analisis data.

Dan yang paling menentukan hasilnya bukan algoritmanya, melainkan **mutu datanya**.`,

  feynman: {
    inti: `Menambang emas berarti mengolah berton-ton tanah untuk beberapa gram logam. Kebanyakan pekerjaannya bukan di saat emasnya ketemu, melainkan **memilih lokasi, menggali, mencuci, dan menyaring**.

Data mining bekerja sama. "Emasnya" adalah pola yang berguna: barang yang sering dibeli bersama, pelanggan yang mirip, tanda-tanda sebuah transaksi curang. Untuk sampai ke situ, data harus dipilih, dibersihkan, diubah bentuknya, baru ditambang, lalu hasilnya **dinilai**: pola ini benar-benar berguna, atau hanya kebetulan dan sisa cara datanya dikumpulkan? Seluruh rangkaian itu disebut **KDD**.

**Data warehouse** adalah gudang yang disusun khusus untuk dibaca dan dianalisis, terpisah dari basis data yang sibuk melayani transaksi sehari-hari. Ibaratnya arsip perpustakaan yang tertata per tema, bukan meja kasir yang terus-menerus diisi.`,
    istilah: [
      { awam: 'seluruh rangkaian dari tanah ke emas', teknis: 'KDD (knowledge discovery in databases)' },
      { awam: 'menyaring pola dari data', teknis: 'data mining' },
      { awam: 'gudang yang disusun untuk dibaca', teknis: 'data warehouse' },
      { awam: 'meja kasir yang terus diisi', teknis: 'basis data operasional (OLTP)' },
      { awam: 'menganalisis dari banyak sudut', teknis: 'OLAP' },
      { awam: 'emas palsu', teknis: 'pola semu / artefak data' }
    ],
    uji: [
      'Kenapa sebagian besar pekerjaan data mining terjadi sebelum algoritmanya dijalankan?',
      'Kenapa tahap evaluasi pola tidak boleh dilewati?',
      'Apa bedanya data warehouse dengan basis data transaksi?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa merumuskan satu pertanyaan bisnis yang bisa dijawab data, dan tahu tahapan CRISP-DM yang akan kamu lalui.`,
    alat: [
      'Python 3 dengan pandas',
      'Satu dataset nyata, misalnya dari Kaggle atau data kampus'
    ],
    langkah: [
      { judul: 'Mulai dari pertanyaan, bukan dari data',
        isi: `Tulis satu kalimat: *"saya ingin tahu [apa] supaya bisa memutuskan [apa]"*.

Analisis yang dimulai dari *"data apa yang saya punya"* biasanya berakhir sebagai kumpulan grafik yang tidak dipakai siapa pun.

Ini prinsip yang sama dengan nilai informasi di Sistem Informasi.` },
      { judul: 'Ikuti enam tahap CRISP-DM',
        isi: `- **Business understanding** — apa yang mau dijawab
- **Data understanding** — apa yang tersedia dan sebaik apa
- **Data preparation** — biasanya memakan 60 sampai 80 persen waktu
- **Modeling** — bagian yang terlihat menarik, tetapi paling singkat
- **Evaluation** — apakah hasilnya benar-benar menjawab pertanyaannya
- **Deployment** — dipakai orang, bukan berhenti di laporan

Perhatikan proporsinya. Mahasiswa biasanya membalik: banyak waktu di modeling, sedikit di persiapan.` },
      { judul: 'Kenali datamu sebelum apa pun',
        isi: `Jalankan \`df.info()\`, \`df.describe()\`, dan \`df.isnull().sum()\`.

Lihat: berapa baris, tipe tiap kolom, berapa yang kosong, dan apakah rentang nilainya masuk akal.

Umur bernilai 200 atau harga negatif akan langsung terlihat, dan lebih baik ditemukan sekarang.` },
      { judul: 'Bedakan OLTP dan OLAP',
        isi: `- **OLTP** — basis data operasional, dinormalisasi, dioptimalkan untuk **menulis**
- **OLAP** — gudang data, sering **didenormalisasi**, dioptimalkan untuk **membaca dan meringkas**

Menjalankan analisis berat langsung di basis data operasional bisa memperlambat aplikasi yang sedang dipakai orang. Itu alasan gudang data ada.` },
      { judul: 'Pahami skema bintang',
        isi: `Satu **tabel fakta** di tengah berisi angka yang diukur, dikelilingi **tabel dimensi** berisi keterangannya.

Contoh: fakta penjualan dengan dimensi waktu, produk, pelanggan, dan lokasi.

Bentuk ini sengaja tidak dinormalisasi supaya kueri analisisnya cepat — kebalikan dari yang kamu pelajari di Basis Data, dan itu disengaja.` },
      { judul: 'Waspadai korelasi palsu',
        isi: `Cari dua kolom di datamu yang berkorelasi kuat tetapi jelas tidak berhubungan sebab-akibat.

Tulis kalimat kesimpulan yang **salah** dari korelasi itu, lalu tulis kenapa ia salah.

Latihan ini membuatmu jauh lebih hati-hati saat menulis kesimpulan di laporan.` }
    ],
    cek: [
      'Kamu punya satu kalimat pertanyaan yang jelas sebelum menyentuh data',
      'Kamu tahu berapa persen data yang kosong di tiap kolom',
      'Kamu bisa memberi satu contoh korelasi yang bukan sebab-akibat dari datamu sendiri'
    ]
  },
  judulLogicSyntax: 'Bedah Rumus — kenapa begitu',

  konsep: `
Slide pertama membuka dengan satu kalimat yang merangkum seluruh bidang ini: **"kebanjiran data tapi miskin pengetahuan"**.

Organisasi hari ini menyimpan data jauh lebih banyak daripada yang sanggup mereka pahami. **Data mining** adalah usaha mengubah tumpukan itu menjadi sesuatu yang bisa dipakai.

**Tangga yang dinaiki**

Slide menggambarkannya sebagai perjalanan: **Data → Informasi → Pengetahuan → Kebijakan**.

Kamu sudah bertemu tiga tingkat pertamanya di topik Data & Informasi pada PTI. Data mining bekerja pada **lompatan dari informasi ke pengetahuan** — menemukan pola yang tidak seorang pun tahu sebelumnya.

**Definisi**

Data mining adalah proses **menemukan pola yang menarik dan sebelumnya tidak diketahui** dari data berukuran besar.

Tiga kata di situ menentukan:

- **Menarik** — pola yang berguna, bukan sekadar ada. Bahwa semua pelanggan punya nama bukan pola menarik.
- **Sebelumnya tidak diketahui** — kalau kamu sudah tahu jawabannya, itu bukan mining melainkan pelaporan.
- **Berukuran besar** — pada data kecil, kamu cukup melihatnya langsung.

**Nama lain**

Slide menyebut bahwa bidang ini punya banyak nama: *knowledge discovery in databases* (**KDD**), *knowledge extraction*, *data analysis*, *pattern analysis*. Data mining sebenarnya **satu tahap** dalam proses KDD yang lebih luas, meski sehari-hari keduanya sering dipakai bergantian.

**Tahapan KDD**

- **Seleksi** — memilih data yang relevan
- **Pre-processing** — membersihkan
- **Transformasi** — mengubah bentuk agar siap
- **Data mining** — menerapkan algoritmanya
- **Interpretasi/Evaluasi** — menilai apakah polanya bermakna

Perhatikan bahwa **algoritmanya cuma satu langkah dari lima**. Di dunia nyata, tiga langkah pertama memakan **sebagian besar waktu** — dan itulah kenapa dua pertemuan penuh di kelasmu dipakai untuk pre-processing.

**Data mining bukan basis data biasa**

Perbedaannya soal pertanyaan yang diajukan:

- **Basis data** menjawab *"berapa penjualan bulan lalu?"* — pertanyaan yang **kamu sudah tahu bentuk jawabannya**.
- **Data mining** menjawab *"pola pembelian seperti apa yang ada di data ini?"* — kamu **tidak tahu** apa yang akan ditemukan.

**Data Warehouse**

Basis data operasional dirancang untuk **transaksi cepat**: menyimpan pesanan, memperbarui stok. Ini disebut **OLTP** (*Online Transaction Processing*).

Analisis butuh hal yang berbeda: membaca **jutaan baris sekaligus**, menjumlahkan lintas tahun, membandingkan cabang. Menjalankan kueri seperti itu di basis data operasional akan **memperlambat sistem yang sedang dipakai pelanggan**.

**Data warehouse** adalah basis data terpisah yang dirancang khusus untuk analisis, disebut **OLAP** (*Online Analytical Processing*).

**Empat sifat data warehouse**

- **Subject-oriented** — disusun per topik analisis, bukan per proses
- **Integrated** — data dari banyak sumber diseragamkan
- **Time-variant** — menyimpan **riwayat**, bukan cuma keadaan sekarang
- **Non-volatile** — data tidak diubah maupun dihapus, hanya ditambah

Sifat **time-variant** yang paling membedakannya. Basis data operasional menyimpan **alamat pelanggan sekarang**; data warehouse menyimpan **seluruh riwayat alamatnya**, sehingga kamu bisa menganalisis perpindahan.

**ETL**

Proses memindahkan data ke warehouse: **Extract** (ambil dari sumber), **Transform** (bersihkan dan seragamkan), **Load** (muat ke warehouse).

Tahap **Transform** yang paling berat, karena data dari sistem berbeda hampir selalu memakai format, satuan, dan penamaan yang berbeda.

**CRISP-DM: kerangka yang dipakai di proyek**

KDD menjelaskan tahap pengolahan datanya. **CRISP-DM** membungkusnya dengan urusan bisnis, dalam enam tahap:

- **Pemahaman bisnis**: keputusan apa yang mau dibantu?
- **Pemahaman data**: data apa yang ada, dan seberapa kotor?
- **Persiapan data**: biasanya memakan waktu paling lama
- **Pemodelan**: memilih dan melatih metodenya
- **Evaluasi**: apakah hasilnya menjawab pertanyaan di tahap pertama?
- **Penerapan**: dipakai sungguhan, lalu dipantau

Panahnya **bolak-balik**. Hasil evaluasi sering mengirimmu kembali ke tahap pertama. Kerangka ini banyak dipakai di bab metodologi skripsi.
`,

  logicSyntax: [
    {
      bahasa: 'sql',
      kode: '-- OLTP: basis data operasional, transaksi cepat\nINSERT INTO pesanan VALUES (1001, \'2026-03-01\', 250000);\nUPDATE stok SET jumlah = jumlah - 1 WHERE id = 55;\n-- menyentuh SEDIKIT baris, harus SANGAT cepat\n\n-- OLAP: data warehouse, analisis besar\nSELECT tahun, bulan, cabang, SUM(nilai)\nFROM   fakta_penjualan\nGROUP  BY tahun, bulan, cabang;\n-- menyentuh JUTAAN baris, boleh lambat',
      penjelasan: `
Kedua kueri ini punya sifat yang **berlawanan**, dan itulah alasan keduanya butuh basis data terpisah.

Kueri **OLTP** menyentuh satu atau dua baris dan harus selesai dalam **milidetik**, karena ada pelanggan yang sedang menunggu di depan layar. Ia dioptimalkan untuk **menulis** dengan cepat dan aman.

Kueri **OLAP** menyisir **jutaan baris** untuk menghasilkan satu tabel ringkasan. Ia boleh memakan puluhan detik, karena yang menunggu adalah analis yang membuat laporan.

Sekarang bayangkan menjalankan kueri kedua **di basis data operasional**. Kueri itu akan memindai jutaan baris dan **menahan sumber daya** selama berjalan. Selama itu, pelanggan yang mencoba memesan mengalami **halaman yang lambat atau gagal**.

Inilah alasan praktis paling kuat untuk memisahkannya: **analisis tidak boleh mengganggu operasi.**

Ada alasan kedua yang menyangkut rancangan. Basis data operasional **dinormalisasi** — persis yang kamu pelajari di Basis Data — supaya tidak ada anomali saat menulis. Tetapi normalisasi berarti **banyak JOIN** saat membaca, dan pada analisis besar itu mahal.

Data warehouse justru **sengaja didenormalisasi**, biasanya berbentuk **star schema**: satu tabel fakta besar di tengah, dikelilingi tabel dimensi. Ada pengulangan data, dan itu **diterima dengan sadar** karena warehouse hampir tidak pernah diubah — sifat **non-volatile** membuat anomali pembaruan tidak relevan.

Jadi aturan normalisasi yang kamu pelajari **tidak dibuang**, melainkan **dipilih sesuai keperluan**: normalisasi untuk yang banyak menulis, denormalisasi untuk yang banyak membaca.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Data -> Informasi -> Pengetahuan -> Kebijakan
# ============================================

TRANSAKSI = [
    ("2026-01-05", "Pekalongan", "kopi",  25000),
    ("2026-01-05", "Pekalongan", "roti",  15000),
    ("2026-01-06", "Solo",       "kopi",  25000),
    ("2026-02-10", "Pekalongan", "kopi",  27000),
    ("2026-02-11", "Solo",       "teh",   12000),
    ("2026-03-01", "Pekalongan", "kopi",  27000),
    ("2026-03-02", "Semarang",   "kopi",  27000),
]

# ---------- DATA: fakta mentah ----------
print("--- DATA (mentah) ---")
for baris in TRANSAKSI[:3]:
    print("  " + str(baris))
print("  ... " + str(len(TRANSAKSI)) + " baris")

# ---------- INFORMASI: diringkas, diberi konteks ----------
print("")
print("--- INFORMASI (diringkas) ---")
per_cabang = {}
for _, cabang, _, nilai in TRANSAKSI:
    per_cabang[cabang] = per_cabang.get(cabang, 0) + nilai
for cabang, total in sorted(per_cabang.items(), key=lambda x: -x[1]):
    print("  " + cabang.ljust(12) + format(total, ">8,"))

# ---------- PENGETAHUAN: pola yang sebelumnya tak diketahui ----------
print("")
print("--- PENGETAHUAN (pola) ---")
harga_kopi = sorted({(t, n) for t, _, b, n in TRANSAKSI if b == "kopi"})
print("  harga kopi naik dari " + format(harga_kopi[0][1], ",") +
      " (Januari) ke " + format(harga_kopi[-1][1], ",") + " (Maret)")
jumlah_kopi = sum(1 for _, _, b, _ in TRANSAKSI if b == "kopi")
print("  kopi = " + str(jumlah_kopi) + " dari " + str(len(TRANSAKSI)) +
      " transaksi (" +
      format(jumlah_kopi / len(TRANSAKSI) * 100, ".0f") + "%)")

# ---------- KEBIJAKAN: keputusan ----------
print("")
print("--- KEBIJAKAN (tindakan) ---")
print("  kopi mendominasi & harganya naik")
print("  -> pertimbangkan pemasok tetap untuk menstabilkan harga")


# ============================================
# OLTP vs OLAP
# ============================================
print("")
print("--- OLTP vs OLAP ---")
BANDING = [
    ("tujuan",        "menjalankan operasi",   "menganalisis"),
    ("kueri khas",    "INSERT, UPDATE",        "SELECT + GROUP BY"),
    ("baris disentuh","sedikit (1-10)",        "banyak (jutaan)"),
    ("kecepatan",     "milidetik, wajib",      "detik, boleh"),
    ("rancangan",     "dinormalisasi (3NF)",   "denormalisasi (star)"),
    ("data",          "keadaan SEKARANG",      "seluruh RIWAYAT"),
    ("perubahan",     "sering diubah",         "hanya ditambah"),
]
print("  " + "aspek".ljust(16) + "OLTP".ljust(24) + "OLAP")
for aspek, oltp, olap in BANDING:
    print("  " + aspek.ljust(16) + oltp.ljust(24) + olap)


# ============================================
# Empat sifat data warehouse
# ============================================
print("")
print("--- empat sifat data warehouse ---")
SIFAT = [
    ("Subject-oriented", "disusun per topik analisis, bukan per proses"),
    ("Integrated",       "data banyak sumber diseragamkan formatnya"),
    ("Time-variant",     "menyimpan RIWAYAT, bukan cuma keadaan kini"),
    ("Non-volatile",     "tidak diubah/dihapus, hanya ditambah"),
]
for nama, arti in SIFAT:
    print("  " + nama.ljust(18) + arti)

print("")
print("  Time-variant yang paling membedakan. Basis data")
print("  operasional menyimpan alamat pelanggan SEKARANG.")
print("  Warehouse menyimpan SELURUH riwayat alamatnya --")
print("  sehingga perpindahan bisa dianalisis.")


# ============================================
# ETL: tahap Transform yang paling berat
# ============================================
print("")
print("--- ETL: kenapa Transform paling berat ---")
SUMBER = [
    ("Sistem kasir",   "2026-03-01", "PKL",        "27.000"),
    ("Aplikasi mobile","01/03/2026", "Pekalongan", "27000"),
    ("Marketplace",    "Mar 1, 2026","pekalongan", "Rp 27.000,-"),
]
print("  sumber berbeda, DATA YANG SAMA:")
for sumber, tanggal, kota, nilai in SUMBER:
    print("    " + sumber.ljust(18) + tanggal.ljust(13) +
          kota.ljust(13) + nilai)

print("")
print("  Setelah Transform, ketiganya harus menjadi:")
print("    2026-03-01   Pekalongan   27000")
print("")
print("  Tiga format tanggal, tiga penulisan kota, tiga bentuk")
print("  angka. Inilah kenapa Transform memakan waktu terbesar,")
print("  dan kenapa pre-processing dapat dua pertemuan penuh.")`
  },

  output: `--- DATA (mentah) ---
  ('2026-01-05', 'Pekalongan', 'kopi', 25000)
  ('2026-01-05', 'Pekalongan', 'roti', 15000)
  ('2026-01-06', 'Solo', 'kopi', 25000)
  ... 7 baris

--- INFORMASI (diringkas) ---
  Pekalongan    94,000
  Solo          37,000
  Semarang      27,000

--- PENGETAHUAN (pola) ---
  harga kopi naik dari 25,000 (Januari) ke 27,000 (Maret)
  kopi = 5 dari 7 transaksi (71%)

--- KEBIJAKAN (tindakan) ---
  kopi mendominasi & harganya naik
  -> pertimbangkan pemasok tetap untuk menstabilkan harga

--- OLTP vs OLAP ---
  aspek           OLTP                    OLAP
  tujuan          menjalankan operasi     menganalisis
  kueri khas      INSERT, UPDATE          SELECT + GROUP BY
  baris disentuh  sedikit (1-10)          banyak (jutaan)
  kecepatan       milidetik, wajib        detik, boleh
  rancangan       dinormalisasi (3NF)     denormalisasi (star)
  data            keadaan SEKARANG        seluruh RIWAYAT
  perubahan       sering diubah           hanya ditambah

--- empat sifat data warehouse ---
  Subject-oriented  disusun per topik analisis, bukan per proses
  Integrated        data banyak sumber diseragamkan formatnya
  Time-variant      menyimpan RIWAYAT, bukan cuma keadaan kini
  Non-volatile      tidak diubah/dihapus, hanya ditambah

  Time-variant yang paling membedakan. Basis data
  operasional menyimpan alamat pelanggan SEKARANG.
  Warehouse menyimpan SELURUH riwayat alamatnya --
  sehingga perpindahan bisa dianalisis.

--- ETL: kenapa Transform paling berat ---
  sumber berbeda, DATA YANG SAMA:
    Sistem kasir      2026-03-01   PKL          27.000
    Aplikasi mobile   01/03/2026   Pekalongan   27000
    Marketplace       Mar 1, 2026  pekalongan   Rp 27.000,-

  Setelah Transform, ketiganya harus menjadi:
    2026-03-01   Pekalongan   27000

  Tiga format tanggal, tiga penulisan kota, tiga bentuk
  angka. Inilah kenapa Transform memakan waktu terbesar,
  dan kenapa pre-processing dapat dua pertemuan penuh.`,

  proyek: [
    {
      nama: 'Pola pembelian game Steam dengan FP-Growth (artikel ilmiah kelompok)',
      isi: `Artikel ini mengikuti tahapan KDD dari ujung ke ujung pada dataset publik Steam-200k: seleksi data, pra-pemrosesan, transformasi, penambangan dengan FP-Growth, lalu evaluasi pola. Data mentahnya 200.000 baris aktivitas pengguna yang mencampur dua jenis perilaku, membeli dan bermain.

Tahap evaluasinya yang paling berharga. Aturan terkuat ternyata bukan penemuan tentang selera pemain, melainkan **jejak cara produknya dijual**: judul-judul yang dijual dalam satu paket bundel resmi muncul bersama dengan kepastian 100%. Pembahasannya juga membedakan dua jenis pola yang terlihat sama kuatnya, yaitu bundel yang bisa dipakai merancang promosi, dan pasangan game dengan versi uji atau DLC yang otomatis disertakan platform. Keterbatasannya ditulis terang: datanya historis, tanpa harga, genre, tanggal rilis, maupun demografi pengguna.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap data mining sama dengan membuat laporan dari basis data.',
      kenapa: 'Laporan menjawab pertanyaan yang bentuk jawabannya sudah diketahui, seperti berapa penjualan bulan lalu. Data mining mencari pola yang sebelumnya tidak diketahui siapa pun. Menyamakannya membuat orang mengira sudah melakukan mining padahal cuma menjalankan GROUP BY.',
      benar: 'Uji dengan pertanyaan: apakah kamu sudah tahu bentuk jawabannya sebelum bertanya? Kalau ya, itu pelaporan.'
    },
    {
      salah: 'Menjalankan kueri analisis besar langsung di basis data operasional.',
      kenapa: 'Kueri yang memindai jutaan baris menahan sumber daya selama berjalan, sehingga pelanggan yang sedang bertransaksi mengalami halaman lambat atau gagal. Analisis yang seharusnya tidak mengganggu siapa pun justru melumpuhkan operasi.',
      benar: 'Pindahkan data ke data warehouse terpisah lewat ETL, lalu jalankan analisisnya di sana.'
    },
    {
      salah: 'Menerapkan normalisasi ketat pada data warehouse seperti pada basis data operasional.',
      kenapa: 'Normalisasi menuntut banyak JOIN saat membaca, dan pada analisis lintas jutaan baris itu sangat mahal. Alasan utama normalisasi adalah mencegah anomali saat menulis, padahal warehouse bersifat non-volatile dan hampir tidak pernah diubah.',
      benar: 'Pakai rancangan denormalisasi seperti star schema untuk warehouse. Normalisasi tetap benar untuk basis data operasional.'
    },
    {
      salah: 'Menganggap tahap algoritma adalah bagian terbesar dari pekerjaan data mining.',
      kenapa: 'Algoritma cuma satu dari lima tahap KDD, sementara seleksi, pembersihan, dan transformasi data memakan sekitar tujuh puluh persen waktu. Mengabaikannya membuat orang terkejut ketika projek nyata ternyata lebih banyak membersihkan data daripada menjalankan model.',
      benar: 'Alokasikan waktu terbesar untuk persiapan data. Itulah sebabnya pre-processing mendapat dua pertemuan penuh di rencana perkuliahan.'
    }
  ],

  analogi: `Bayangkan gudang arsip sebuah toko yang sudah berjalan sepuluh tahun.

**Data** adalah **jutaan lembar struk** yang menumpuk di sana. Semuanya benar, semuanya tersimpan rapi — dan **tidak ada yang membacanya**, karena tidak ada manusia yang sanggup.

Itulah *"kebanjiran data tapi miskin pengetahuan"*.

**Informasi** adalah **rekap bulanan** yang dibuat dari struk itu. **Pengetahuan** adalah menemukan bahwa **orang yang membeli kopi pagi hari hampir selalu kembali sore itu juga** — sesuatu yang tidak tertulis di satu pun struk, tetapi ada di dalam polanya.

Dan **kebijakan** adalah memutuskan membuka jam lebih awal.

Sekarang **kenapa gudang arsipnya harus terpisah dari kasir**.

Bayangkan kamu meminta kasir menghitung total penjualan sepuluh tahun **saat antrean sedang panjang**. Dia harus berhenti melayani, mengambil seluruh struk, dan menghitung berjam-jam. Antreannya mengular.

**Data warehouse** adalah **ruang analisis terpisah** dengan salinan seluruh arsip. Analis bekerja berjam-jam di sana, dan **kasir tetap melayani** tanpa terganggu.

Dan sifat **time-variant**: kasir cuma perlu tahu **alamat pelanggan sekarang** untuk mengirim barang. Ruang analisis menyimpan **semua alamat yang pernah dipakai pelanggan itu** — karena dari situlah kamu bisa tahu ke mana orang pindah, dan apakah mereka berhenti berbelanja setelah pindah.

Terakhir, **ETL** adalah pekerjaan menyeragamkan. Tiga cabang mencatat kota dengan tiga cara: "PKL", "Pekalongan", "pekalongan". Bagi manusia jelas sama; bagi komputer itu **tiga kota berbeda**.

Dan menyeragamkannya bukan pekerjaan sepele — ia yang memakan waktu terbesar dari seluruh proyek.`,

  latihan: [
    'Jelaskan maksud kalimat "kebanjiran data tapi miskin pengetahuan", lalu beri satu contoh dari lingkungan kampusmu.',
    'Sebutkan lima tahap KDD, dan jelaskan kenapa tahap algoritma bukan bagian terbesar dari pekerjaannya.',
    'Jelaskan perbedaan OLTP dan OLAP dari segi tujuan, kueri khas, dan rancangan basis datanya.',
    'Sebutkan empat sifat data warehouse, lalu jelaskan kenapa sifat time-variant paling membedakannya dari basis data operasional.',
    'Jelaskan kenapa data warehouse justru sengaja didenormalisasi, padahal normalisasi diajarkan sebagai hal yang benar di Basis Data.',
    'Diberikan data penjualan dari kasir, aplikasi mobile, dan marketplace dengan format tanggal dan penulisan kota yang berbeda. Tuliskan langkah Transform yang diperlukan.'
  ],
  kunci: [
    {
      petunjuk: 'Bayangkan data yang setiap hari dikumpulkan tetapi tidak pernah ada yang membukanya lagi.',
      jawab: `Maksudnya: datanya menumpuk setiap hari, tetapi tidak ada yang tahu **artinya**. Menyimpan data itu mudah dan murah. Yang sulit adalah mengubahnya menjadi sesuatu yang membantu mengambil keputusan.

**Contoh di kampus:** gerbang parkir mencatat jam masuk dan keluar ribuan kendaraan setiap hari. Datanya ada bertahun-tahun, tetapi belum tentu ada yang bisa menjawab "jam berapa parkiran gedung mana yang selalu penuh, dan kelas mana penyebabnya?"

Jawaban itulah **pengetahuannya**. Dengan itu, jadwal kuliah bisa digeser tanpa membangun parkiran baru.`
    },
    {
      petunjuk: 'Seleksi, pembersihan, transformasi, mining, evaluasi. Yang mana paling banyak menghabiskan waktu?',
      jawab: `1. **Seleksi**: memilih data yang relevan
2. **Pre-processing**: membersihkan
3. **Transformasi**: mengubah bentuknya supaya siap dihitung
4. **Data mining**: menjalankan algoritmanya
5. **Interpretasi dan evaluasi**: menilai apakah polanya bermakna

**Kenapa algoritmanya bukan bagian terbesar:** algoritmanya sudah ada di pustaka dan bisa dijalankan dengan beberapa baris kode. Yang tidak bisa dibeli adalah keputusan tentang datamu: kolom mana yang dipakai, apa arti nilai kosong, dan kenapa ada umur 0 tahun.

Langkah terakhir juga tidak bisa diserahkan ke program. Hanya orang yang mengenal bidangnya yang tahu apakah sebuah pola itu temuan atau hal yang sudah jelas.`
    },
    {
      petunjuk: 'Yang satu untuk mencatat kejadian, yang lain untuk bertanya tentang ribuan kejadian sekaligus.',
      jawab: `| | OLTP | OLAP |
|---|---|---|
| Tujuan | menjalankan pekerjaan sehari-hari | menganalisis |
| Kueri khas | "simpan pesanan ini", "tampilkan pesanan nomor 812" | "penjualan per kota per bulan selama 3 tahun" |
| Baris yang disentuh | sedikit | jutaan |
| Operasi | baca dan tulis | hampir hanya baca |
| Rancangan | **dinormalisasi**, supaya tidak ada data ganda | **didenormalisasi**, supaya sedikit JOIN |
| Contoh | aplikasi kasir | laporan untuk pimpinan |

Keduanya dipisah supaya laporan besar tidak membuat kasirnya menunggu.`
    },
    {
      petunjuk: 'Berorientasi subjek, terintegrasi, dan dua lagi tentang waktu serta perubahan.',
      jawab: `1. **Subject-oriented**: disusun menurut topik, misalnya penjualan, bukan menurut aplikasinya
2. **Integrated**: data dari banyak sumber disamakan formatnya
3. **Time-variant**: menyimpan keadaan **dari waktu ke waktu**
4. **Non-volatile**: data yang sudah masuk tidak diubah atau dihapus

**Kenapa time-variant paling membedakan:** basis data operasional menyimpan keadaan **sekarang**. Kalau pelanggan pindah dari Solo ke Bandung, alamat lamanya ditimpa.

Data warehouse menyimpan keduanya, beserta tanggalnya. Hanya dengan itu pertanyaan "berapa penjualan ke pelanggan Solo **pada tahun itu**?" bisa dijawab dengan benar. Tanpa riwayat, penjualan lama akan ikut pindah ke Bandung.`
    },
    {
      petunjuk: 'Normalisasi melindungi data saat diubah. Apa jadinya kalau datanya tidak pernah diubah?',
      jawab: `Normalisasi dibuat untuk mencegah **anomali saat mengubah data**: kalau nama kota tertulis di seribu baris, mengubahnya di satu tempat saja membuat data saling bertentangan.

Di data warehouse, data yang sudah masuk **tidak diubah lagi**. Bahaya itu hampir tidak ada, sehingga biaya normalisasi tidak lagi sepadan.

Biaya itu nyata: setiap laporan harus menggabungkan banyak tabel untuk jutaan baris. Dengan skema bintang, satu tabel fakta cukup disambungkan ke beberapa tabel dimensi.

Yang ditukar: ruang simpan lebih boros, tetapi kuerinya cepat dan mudah ditulis. Jadi tidak ada yang salah dengan pelajaran Basis Data. **Tujuannya** yang berbeda.`
    },
    {
      petunjuk: 'Tulis aturan untuk setiap perbedaan, lalu tentukan apa yang dilakukan pada nilai yang tidak dikenal.',
      bahasa: 'python',
      kode: `from datetime import datetime

FORMAT = {"kasir": "%d/%m/%Y", "mobile": "%Y-%m-%d", "marketplace": "%m-%d-%Y"}
KOTA = {"jkt": "Jakarta", "jakarta": "Jakarta", "dki jakarta": "Jakarta", "sby": "Surabaya", "surabaya": "Surabaya"}

def ubah(sumber, tanggal, kota, total):
    kunci = kota.strip().lower().rstrip(".")
    return {"tanggal": datetime.strptime(tanggal, FORMAT[sumber]).strftime("%Y-%m-%d"),
            "kota": KOTA.get(kunci, "PERIKSA: " + kota), "total": int(total), "sumber": sumber}

for baris in (("kasir", "05/03/2026", "JKT", "150000"), ("mobile", "2026-03-05", "jakarta ", "150000"),
              ("marketplace", "03-05-2026", "Sby.", "90000"), ("kasir", "06/03/2026", "Jkarta", "20000")):
    print(ubah(*baris))`,
      keluaran: `{'tanggal': '2026-03-05', 'kota': 'Jakarta', 'total': 150000, 'sumber': 'kasir'}
{'tanggal': '2026-03-05', 'kota': 'Jakarta', 'total': 150000, 'sumber': 'mobile'}
{'tanggal': '2026-03-05', 'kota': 'Surabaya', 'total': 90000, 'sumber': 'marketplace'}
{'tanggal': '2026-03-06', 'kota': 'PERIKSA: Jkarta', 'total': 20000, 'sumber': 'kasir'}`,
      catatan: `Langkah lengkapnya:

1. samakan format tanggal menurut **sumbernya**, karena "05/03" dan "03-05" di sini adalah hari yang sama
2. samakan penulisan kota lewat tabel padanan
3. samakan satuan uang dan jenis datanya
4. tandai yang tidak dikenal, jangan ditebak diam-diam
5. cari transaksi yang tercatat dua kali. Baris 1 dan 2 bisa jadi satu pembelian yang sama
6. simpan kolom \`sumber\`, supaya kesalahan bisa dilacak balik`
    }
  ]
});

TOPICS.push({
  id: 'dm-persiapan-data',
  judul: 'Persiapan Data (Pre-processing)',
  kategori: 'data-mining',
  tag: ['pre-processing', 'missing value', 'outlier', 'normalisasi', 'encoding', 'duplikat'],
  ringkas: 'Tahap yang memakan sebagian besar waktu — dan menentukan apakah modelmu berarti apa-apa.',

  fungsi: `**Membersihkan dan menyiapkan data — bagian yang memakan sebagian besar waktu dan paling menentukan hasil.**

Terpakai di:

- **Setiap analisis data** — tidak ada dataset nyata yang langsung bersih
- **Melatih model** — model sebagus apa pun gagal kalau datanya kotor
- **Laporan** — angka yang salah karena data kotor lebih berbahaya daripada tidak ada laporan
- **Migrasi sistem** — memindahkan data lama ke sistem baru

Kaidah yang paling penting: **garbage in, garbage out.**

Dan yang paling sering merusak diam-diam: **mengisi nilai kosong dengan nol**. Nol adalah angka yang punya arti; nilai kosong berarti "tidak diketahui". Menyamakan keduanya menggeser rata-rata dan merusak seluruh analisis.`,

  feynman: {
    inti: `Sebelum memasak, bahan dicuci, dipotong, dan dipisahkan yang busuk. Tidak ada resep yang bisa menyelamatkan sayur busuk.

Persiapan data sama. Data mentah hampir tidak pernah siap dipakai. Ada baris yang **bukan jenis kejadian yang ingin dianalisis**, ada nilai kosong, ada duplikat, ada nilai ekstrem. Lalu bentuknya sering harus diubah. Algoritma asosiasi, misalnya, tidak membaca daftar "orang A membeli X, Y, Z". Ia butuh **tabel centang**: satu baris per pembeli, satu kolom per barang, dan isinya ya atau tidak.

Setiap keputusan di tahap ini mengubah hasil akhirnya. Karena itu keputusan pembersihan harus ditulis beserta alasannya, bukan dilakukan diam-diam.`,
    istilah: [
      { awam: 'membuang yang busuk', teknis: 'pembersihan data (data cleaning)' },
      { awam: 'memilih jenis kejadian yang relevan', teknis: 'seleksi / filtering' },
      { awam: 'menggabungkan baris per orang', teknis: 'agregasi (group by)' },
      { awam: 'tabel centang ya atau tidak', teknis: 'one-hot encoding / matriks biner' },
      { awam: 'tabel yang hampir semuanya kosong', teknis: 'sparse matrix' },
      { awam: 'nilai yang jauh dari kebanyakan', teknis: 'outlier' }
    ],
    uji: [
      'Kenapa baris yang mencatat jenis perilaku berbeda harus dipisahkan sebelum analisis?',
      'Kenapa algoritma asosiasi membutuhkan data dalam bentuk matriks biner?',
      'Kenapa keputusan pembersihan data perlu ditulis beserta alasannya?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya alur pembersihan data yang tercatat, bisa diulang, dan setiap keputusannya punya alasan.`,
    alat: [
      'Python 3 dengan pandas',
      'Dataset nyata yang berantakan'
    ],
    langkah: [
      { judul: 'Periksa nilai kosong sebelum apa pun',
        isi: `- \`df.isnull().sum()\` per kolom
- \`df.isnull().mean() * 100\` untuk persentasenya

Kolom yang kosong lebih dari separuh biasanya lebih baik **dibuang** daripada diisi tebakan.` },
      { judul: 'Pilih cara mengisi dengan alasan',
        isi: `- **buang barisnya** — kalau yang kosong sedikit dan datanya banyak
- **isi dengan rata-rata** — untuk data numerik yang sebarannya normal
- **isi dengan median** — kalau ada pencilan; median jauh lebih tahan
- **isi dengan modus** — untuk data kategori
- **biarkan kosong** — kalau algoritmamu bisa menanganinya

**Jangan pernah otomatis mengisi dengan nol.** Catat alasanmu memilih untuk tiap kolom.` },
      { judul: 'Temukan pencilan dengan aturan IQR',
        isi: `Hitung kuartil satu dan tiga, lalu batasnya:

- bawah: \`Q1 - 1.5 * IQR\`
- atas: \`Q3 + 1.5 * IQR\`

Yang di luar itu adalah pencilan. Tetapi **jangan langsung dibuang** — periksa dulu apakah ia salah ketik atau memang data nyata yang penting.

Transaksi terbesar tahun ini adalah pencilan, dan justru itu yang paling ingin diketahui.` },
      { judul: 'Seragamkan format',
        isi: `Data nyata selalu berantakan:

- "Pekalongan", "pekalongan", "PKL", "Pekalongan " dengan spasi
- tanggal dalam beberapa format berbeda
- angka dengan pemisah ribuan sebagai teks

Buat pemetaan baku dan terapkan. Periksa hasilnya dengan \`df['kota'].value_counts()\` — nilai yang seharusnya sama tetapi masih terpisah akan langsung terlihat.` },
      { judul: 'Buang duplikat dengan hati-hati',
        isi: `- \`df.duplicated().sum()\` untuk menghitung
- \`df.drop_duplicates(subset=['nim'])\` untuk membuang berdasarkan kolom kunci

Periksa dulu **kenapa** ada duplikat. Kadang ia data nyata — satu orang memang bertransaksi dua kali dengan nilai sama.` },
      { judul: 'Normalisasi kalau skalanya berbeda jauh',
        isi: `Kolom gaji dalam jutaan dan umur dalam puluhan tidak bisa dibandingkan langsung.

- **Min-Max** ke rentang 0 sampai 1 — kalau batasnya jelas
- **Z-score** — kalau sebarannya kira-kira simetris tanpa nilai ekstrem
- **Robust scaling** (median dan IQR) — kalau ada pencilan yang ingin dipertahankan

Ini **wajib** untuk algoritma berbasis jarak seperti K-Means dan KNN. Tanpa itu, kolom bernilai besar mendominasi seluruh perhitungan.` },
      { judul: 'Simpan alurnya sebagai skrip',
        isi: `Jangan membersihkan data dengan mengklik di Excel — hasilnya tidak bisa diulang dan tidak ada yang tahu apa yang kamu lakukan.

Tulis sebagai skrip Python yang membaca data mentah dan menghasilkan data bersih.

Dengan begitu, saat datanya diperbarui, kamu cukup menjalankan ulang.` }
    ],
    cek: [
      'Setiap kolom yang kamu isi punya alasan tertulis kenapa memakai cara itu',
      'Nilai yang seharusnya sama sudah menyatu setelah penyeragaman',
      'Skrip pembersihanmu bisa dijalankan ulang dari data mentah dan memberi hasil sama'
    ]
  },
  judulLogicSyntax: 'Bedah Rumus — kenapa dihitung begitu',

  konsep: `
Rencana perkuliahanmu memberi **dua pertemuan penuh** untuk pre-processing. Itu bukan kebetulan — di projek nyata, tahap ini memakan **sebagian besar** waktu pengerjaan. Angka 70 atau 80 persen yang sering dikutip tidak punya sumber penelitian yang jelas, tetapi polanya diakui luas.

Alasannya diringkas satu kalimat yang layak diingat: **garbage in, garbage out.** Algoritma secanggih apa pun yang diberi data buruk akan menghasilkan kesimpulan buruk — dan yang lebih berbahaya, **kesimpulan itu tetap terlihat meyakinkan**.

**Masalah yang lazim ditemui**

- **Missing value** — nilai kosong
- **Noise** — nilai yang salah atau menyimpang
- **Outlier** — nilai yang jauh berbeda dari sisanya
- **Duplikat** — baris yang sama tercatat berkali-kali
- **Tidak konsisten** — format berbeda untuk hal yang sama
- **Skala berbeda** — umur 0-100 bercampur pendapatan jutaan

**Menangani missing value**

- **Hapus barisnya** — aman kalau kosongnya sedikit. Berbahaya kalau banyak, karena kamu membuang data.
- **Hapus kolomnya** — kalau sebagian besar kolom itu kosong.
- **Isi dengan mean** — untuk data numerik yang sebarannya normal.
- **Isi dengan median** — lebih tahan outlier. **Lebih aman daripada mean** kalau ada nilai ekstrem.
- **Isi dengan modus** — untuk data kategorikal.
- **Isi dengan prediksi** — memakai model dari kolom lain.

Yang sering dilewatkan: **kadang kekosongan itu sendiri bermakna.** Kolom "tanggal berhenti berlangganan" yang kosong berarti pelanggannya **masih aktif** — mengisinya dengan rata-rata akan merusak maknanya sepenuhnya.

**Outlier: buang atau pertahankan?**

Ini keputusan yang menuntut pemikiran, bukan aturan otomatis:

- **Buang** kalau ia jelas kesalahan pencatatan. Umur 250 tahun.
- **Pertahankan** kalau ia kenyataan yang jarang tetapi benar. Transaksi 500 juta dari satu pelanggan korporat.

Pada **deteksi penipuan**, outlier justru **yang paling ingin kamu temukan**. Membuangnya sama dengan membuang jawabannya.

**Normalisasi dan standardisasi**

Banyak algoritma menghitung **jarak** antar-data — K-Means dan KNN misalnya. Kalau satu kolom berskala 0-100 dan kolom lain berskala jutaan, maka **kolom berskala besar mendominasi seluruh perhitungan**, dan kolom lain jadi seolah tidak ada.

Dua cara menyeragamkannya:

- **Min-Max normalization** — memampatkan ke rentang 0 sampai 1. Rumusnya: **(x − min) / (max − min)**. Peka terhadap outlier.
- **Z-score standardization** — mengubah agar rata-ratanya 0 dan simpangan bakunya 1. Rumusnya: **(x − mean) / stdev**. Tetap **peka terhadap outlier**, karena mean dan simpangan baku ikut tertarik oleh nilai ekstrem.
- **Robust scaling** — memakai median dan jarak antarkuartil (IQR). Rumusnya: **(x − median) / IQR**. Inilah yang tahan outlier.

**Encoding data kategorikal**

Algoritma bekerja dengan angka, sehingga kategori harus diubah:

- **Label encoding** — tiap kategori diberi angka. **Berbahaya** untuk kategori tanpa urutan, karena model akan menyangka ada urutan: kalau Merah=1, Hijau=2, Biru=3, model mengira Biru **lebih besar** dari Merah.
- **One-hot encoding** — tiap kategori jadi kolom sendiri berisi 0 atau 1. Tidak menciptakan urutan palsu, tetapi menambah banyak kolom.

Aturannya: **label encoding hanya untuk kategori yang memang berurutan** seperti rendah-sedang-tinggi. Sisanya one-hot.

**Data bocor (data leakage)**

Kesalahan halus yang paling merusak: menghitung mean atau min-max dari **seluruh** data, termasuk data uji, lalu memakainya untuk normalisasi. Model jadi **sudah tahu sesuatu tentang data uji** sebelum diuji, dan akurasinya terlihat lebih bagus daripada kenyataannya.

Yang benar: hitung parameter normalisasi **hanya dari data latih**, lalu terapkan parameter itu ke data uji.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Kenapa skala harus diseragamkan\n#\n# Dua orang, dua kolom:\n#   A: umur 25, pendapatan 5.000.000\n#   B: umur 55, pendapatan 5.000.100\n#\n# Jarak Euclidean TANPA normalisasi:\n#   sqrt(30^2 + 100^2) = 104,4\n#   -> selisih pendapatan 100 rupiah MENGALAHKAN\n#      selisih umur 30 tahun\n#\n# Kolom berskala besar MENELAN kolom lain.\n# Model jadi seolah cuma melihat satu kolom.',
      penjelasan: `
Contoh ini menunjukkan kenapa normalisasi **bukan sekadar kerapian** — tanpanya, sebagian kolom **tidak berpengaruh sama sekali**.

Perhatikan angkanya. Selisih umur 30 tahun adalah perbedaan yang sangat besar bagi manusia. Selisih pendapatan **100 rupiah** praktis tidak berarti apa-apa.

Tetapi bagi rumus jarak, yang dilihat cuma **besaran angkanya**. Dan 100 jauh lebih besar daripada 30, sehingga pendapatanlah yang mendominasi.

Pada data sungguhan, selisih pendapatan bisa jutaan sementara selisih umur puluhan. Perbandingannya jadi **ratusan ribu kali lipat** — dan kolom umur benar-benar tidak berpengaruh apa pun terhadap hasil pengelompokan.

Ini memengaruhi setiap algoritma yang memakai jarak: **K-Means**, **KNN**, dan **SVM**. Algoritma berbasis pohon seperti **Decision Tree** justru **tidak terpengaruh**, karena ia membandingkan nilai dalam satu kolom saja, bukan menjumlahkan lintas kolom.

Jadi normalisasi **tidak selalu perlu** — ia perlu ketika algoritmanya menghitung jarak.

Sekarang memilih antara dua caranya:

**Min-Max** memampatkan ke rentang 0 sampai 1, sehingga hasilnya rapi dan mudah dibaca. Tetapi ia memakai nilai **min dan max**, yang berarti **satu outlier ekstrem menggencet seluruh data lain** ke wilayah sempit. Kalau ada satu pendapatan 1 miliar di antara data yang biasanya jutaan, seluruh data normal akan berdesakan di dekat nol.

**Z-score** memakai mean dan simpangan baku. Hasilnya tidak terbatas pada rentang tertentu, tetapi ia **tidak tahan outlier**: mean dan simpangan baku sama-sama tertarik oleh nilai ekstrem. Di contoh kode, lima pendapatan normal semuanya jatuh di antara −0,449 dan −0,445, nyaris sama.

**Robust scaling** memakai **median** dan **IQR** (jarak dari kuartil 1 ke kuartil 3), dua ukuran yang tidak bergeser oleh satu nilai ekstrem. Di contoh kode, data normal tersebar dari −1,333 sampai 0,667, sedangkan Eka tercatat 1.259. Di scikit-learn namanya \`RobustScaler\`.

Aturan praktisnya: **ada outlier yang ingin dipertahankan, pakai robust scaling. Sebaran kira-kira simetris tanpa nilai ekstrem, Z-score aman. Butuh rentang pasti 0 sampai 1, pakai Min-Max.**
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Pre-processing: dari data kotor ke siap pakai
# ============================================
import math
import statistics

# ---------- Data mentah: sengaja bermasalah ----------
MENTAH = [
    # nama,      umur, pendapatan, kota,          langganan
    ("Andi",     25,   5000000,    "Pekalongan",  "Premium"),
    ("Budi",     None, 4500000,    "pekalongan",  "Basic"),
    ("Citra",    30,   None,       "PKL",         "Premium"),
    ("Dedi",     250,  6000000,    "Solo",        "Basic"),      # umur mustahil
    ("Andi",     25,   5000000,    "Pekalongan",  "Premium"),    # duplikat
    ("Eka",      28,   950000000,  "Semarang",    "Enterprise"), # outlier asli
    ("Fani",     35,   5500000,    "solo",        "Basic"),
]

print("--- masalah yang ditemukan ---")
print("  baris 2 : umur kosong")
print("  baris 3 : pendapatan kosong")
print("  baris 4 : umur 250 -- mustahil, kesalahan catat")
print("  baris 5 : duplikat persis dari baris 1")
print("  baris 6 : pendapatan 950 juta -- outlier, tapi MUNGKIN BENAR")
print("  kota    : Pekalongan / pekalongan / PKL  -> tiga penulisan")
print("  skala   : umur 0-100 vs pendapatan jutaan")


# ---------- 1. Buang duplikat ----------
terlihat = set()
tahap1 = []
for baris in MENTAH:
    if baris not in terlihat:
        terlihat.add(baris)
        tahap1.append(baris)
print("")
print("--- 1. buang duplikat: " + str(len(MENTAH)) + " -> " +
      str(len(tahap1)) + " baris ---")


# ---------- 2. Seragamkan kategori ----------
PETA_KOTA = {"pkl": "Pekalongan", "pekalongan": "Pekalongan",
             "solo": "Solo", "semarang": "Semarang"}

tahap2 = [(n, u, p, PETA_KOTA[k.lower()], l) for n, u, p, k, l in tahap1]
print("")
print("--- 2. seragamkan kota ---")
print("  " + str(sorted({k for _, _, _, k, _ in tahap2})))


# ---------- 3. Tangani noise: umur mustahil ----------
tahap3 = [(n, (None if u is not None and (u < 0 or u > 120) else u), p, k, l)
          for n, u, p, k, l in tahap2]
print("")
print("--- 3. umur 250 dianggap SALAH CATAT -> jadikan kosong ---")
print("  Ini keputusan sadar: 250 mustahil, jadi ia noise.")
print("  Bandingkan pendapatan 950 juta yang MUNGKIN benar.")


# ---------- 4. Isi nilai kosong ----------
def median(angka):
    a = sorted(angka)
    n = len(a)
    return a[n // 2] if n % 2 else (a[n // 2 - 1] + a[n // 2]) / 2

umur_ada = [u for _, u, _, _, _ in tahap3 if u is not None]
dapat_ada = [p for _, _, p, _, _ in tahap3 if p is not None]

med_umur = median(umur_ada)
med_dapat = median(dapat_ada)
rata_dapat = sum(dapat_ada) / len(dapat_ada)

print("")
print("--- 4. isi nilai kosong ---")
print("  umur      -> median " + str(med_umur))
print("  pendapatan-> median " + format(med_dapat, ",.0f"))
print("  (bandingkan mean pendapatan: " + format(rata_dapat, ",.0f") + ")")
print("")
print("  MEDIAN dipilih karena outlier 950 juta menyeret MEAN")
print("  naik jauh melampaui pendapatan siapa pun yang nyata.")

tahap4 = [(n,
           med_umur if u is None else u,
           med_dapat if p is None else p,
           k, l)
          for n, u, p, k, l in tahap3]


# ---------- 5. Normalisasi ----------
def min_max(nilai, data):
    lo, hi = min(data), max(data)
    return (nilai - lo) / (hi - lo) if hi != lo else 0.0

def z_score(nilai, data):
    m = sum(data) / len(data)
    var = sum((x - m) ** 2 for x in data) / len(data)
    sd = math.sqrt(var)
    return (nilai - m) / sd if sd else 0.0

def robust(nilai, data):
    # median & IQR; kuartil cara "inclusive", sama dengan
    # RobustScaler di scikit-learn
    q1, med, q3 = statistics.quantiles(data, n=4,
                                       method="inclusive")
    return (nilai - med) / (q3 - q1) if q3 != q1 else 0.0

umur_semua = [u for _, u, _, _, _ in tahap4]
dapat_semua = [p for _, _, p, _, _ in tahap4]

print("")
print("--- 5. normalisasi: Min-Max vs Z-score vs Robust ---")
print("  " + "nama".ljust(8) + "pendapatan".rjust(13)
      + "min-max".rjust(11) + "z-score".rjust(11)
      + "robust".rjust(11))
for n, u, p, k, l in tahap4:
    print("  " + n.ljust(8) + format(p, ">13,.0f") +
          format(min_max(p, dapat_semua), "11.3f") +
          format(z_score(p, dapat_semua), "11.3f") +
          format(robust(p, dapat_semua), "11.3f"))

print("")
print("  Min-max DAN z-score sama-sama gagal di sini. Outlier")
print("  950 juta menarik min/max, mean, dan simpangan baku,")
print("  sehingga lima data normal berdesakan: 0.000-0.002 di")
print("  min-max, -0.449 s.d. -0.445 di z-score.")
print("")
print("  Robust memakai MEDIAN dan IQR, yang tidak bergeser oleh")
print("  satu nilai ekstrem. Data normal tetap terbedakan, dan")
print("  Eka tetap terlihat sangat jauh.")


# ---------- 6. Encoding kategorikal ----------
print("")
print("--- 6. encoding: label vs one-hot ---")
KOTA = sorted({k for _, _, _, k, _ in tahap4})
LANGGANAN = ["Basic", "Premium", "Enterprise"]     # ADA urutannya

print("  Kota TIDAK punya urutan -> ONE-HOT")
print("    " + "nama".ljust(8) + "  ".join(k[:9].rjust(11) for k in KOTA))
for n, u, p, k, l in tahap4:
    kolom = ["1" if k == kk else "0" for kk in KOTA]
    print("    " + n.ljust(8) + "  ".join(c.rjust(11) for c in kolom))

print("")
print("  Langganan PUNYA urutan -> LABEL encoding sah")
for n, u, p, k, l in tahap4:
    print("    " + n.ljust(8) + l.ljust(12) + "-> " +
          str(LANGGANAN.index(l)))

print("")
print("  Kalau kota di-label-encode (Pekalongan=0, Semarang=1,")
print("  Solo=2), model akan menyangka Solo LEBIH BESAR dari")
print("  Pekalongan -- urutan palsu yang tidak pernah ada.")


# ---------- Data bocor ----------
print("")
print("--- data bocor: kesalahan yang paling halus ---")
print("  SALAH : hitung min & max dari SELURUH data,")
print("          lalu normalisasi latih dan uji sekaligus")
print("          -> model sudah 'tahu' sesuatu tentang data uji")
print("          -> akurasi terlihat lebih bagus dari kenyataan")
print("")
print("  BENAR : hitung min & max HANYA dari data latih,")
print("          lalu terapkan parameter itu ke data uji")`
  },

  output: `--- masalah yang ditemukan ---
  baris 2 : umur kosong
  baris 3 : pendapatan kosong
  baris 4 : umur 250 -- mustahil, kesalahan catat
  baris 5 : duplikat persis dari baris 1
  baris 6 : pendapatan 950 juta -- outlier, tapi MUNGKIN BENAR
  kota    : Pekalongan / pekalongan / PKL  -> tiga penulisan
  skala   : umur 0-100 vs pendapatan jutaan

--- 1. buang duplikat: 7 -> 6 baris ---

--- 2. seragamkan kota ---
  ['Pekalongan', 'Semarang', 'Solo']

--- 3. umur 250 dianggap SALAH CATAT -> jadikan kosong ---
  Ini keputusan sadar: 250 mustahil, jadi ia noise.
  Bandingkan pendapatan 950 juta yang MUNGKIN benar.

--- 4. isi nilai kosong ---
  umur      -> median 29.0
  pendapatan-> median 5,500,000
  (bandingkan mean pendapatan: 194,200,000)

  MEDIAN dipilih karena outlier 950 juta menyeret MEAN
  naik jauh melampaui pendapatan siapa pun yang nyata.

--- 5. normalisasi: Min-Max vs Z-score vs Robust ---
  nama       pendapatan    min-max    z-score     robust
  Andi        5,000,000      0.001     -0.448     -0.667
  Budi        4,500,000      0.000     -0.449     -1.333
  Citra       5,500,000      0.001     -0.447      0.000
  Dedi        6,000,000      0.002     -0.445      0.667
  Eka       950,000,000      1.000      2.236   1259.333
  Fani        5,500,000      0.001     -0.447      0.000

  Min-max DAN z-score sama-sama gagal di sini. Outlier
  950 juta menarik min/max, mean, dan simpangan baku,
  sehingga lima data normal berdesakan: 0.000-0.002 di
  min-max, -0.449 s.d. -0.445 di z-score.

  Robust memakai MEDIAN dan IQR, yang tidak bergeser oleh
  satu nilai ekstrem. Data normal tetap terbedakan, dan
  Eka tetap terlihat sangat jauh.

--- 6. encoding: label vs one-hot ---
  Kota TIDAK punya urutan -> ONE-HOT
    nama      Pekalonga     Semarang         Solo
    Andi              1            0            0
    Budi              1            0            0
    Citra             1            0            0
    Dedi              0            0            1
    Eka               0            1            0
    Fani              0            0            1

  Langganan PUNYA urutan -> LABEL encoding sah
    Andi    Premium     -> 1
    Budi    Basic       -> 0
    Citra   Premium     -> 1
    Dedi    Basic       -> 0
    Eka     Enterprise  -> 2
    Fani    Basic       -> 0

  Kalau kota di-label-encode (Pekalongan=0, Semarang=1,
  Solo=2), model akan menyangka Solo LEBIH BESAR dari
  Pekalongan -- urutan palsu yang tidak pernah ada.

--- data bocor: kesalahan yang paling halus ---
  SALAH : hitung min & max dari SELURUH data,
          lalu normalisasi latih dan uji sekaligus
          -> model sudah 'tahu' sesuatu tentang data uji
          -> akurasi terlihat lebih bagus dari kenyataan

  BENAR : hitung min & max HANYA dari data latih,
          lalu terapkan parameter itu ke data uji`,

  proyek: [
    {
      nama: 'Pola pembelian game Steam dengan FP-Growth (artikel ilmiah kelompok)',
      isi: `Langkah pertama adalah **seleksi**: dari 200.000 baris, hanya baris berperilaku *purchase* yang dipakai, yaitu 129.511 baris. Baris *play* yang mencatat durasi bermain dibuang, karena yang dianalisis kepemilikan, bukan kebiasaan bermain. Lalu **agregasi**: baris pembelian dikelompokkan per pengguna sehingga setiap pengguna menjadi satu "keranjang". Hasilnya 12.393 keranjang dengan 5.155 judul berbeda. Terakhir **transformasi**: daftar judul diubah dengan \`TransactionEncoder\` menjadi matriks biner 12.393 baris kali 5.155 kolom yang sebagian besar isinya kosong.

Statistik deskriptifnya juga memperlihatkan sebaran yang ekstrem: rata-rata 10,45 judul per pengguna, paling sedikit 1, tetapi ada satu pengguna yang memiliki 1.075 judul. Langkah lanjutan: memeriksa pengaruh pengguna kolektor seperti itu terhadap pola, dan menggabungkan versi uji atau DLC yang otomatis disertakan ke judul utamanya sebelum penambangan, supaya pasangan yang sudah pasti tidak memenuhi hasil.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengisi nilai kosong dengan mean tanpa memeriksa adanya outlier.',
      kenapa: 'Mean tertarik jauh oleh nilai ekstrem. Pada contoh di materi, satu pendapatan 950 juta membuat mean menjadi 194 juta, padahal tidak ada seorang pun yang berpendapatan sebesar itu selain si outlier. Mengisi kekosongan dengan angka itu menciptakan data palsu yang jauh dari kenyataan.',
      benar: 'Pakai median untuk data yang punya outlier. Periksa sebaran datanya lebih dulu sebelum memilih cara pengisian.'
    },
    {
      salah: 'Memilih Z-score karena dikira tahan outlier.',
      kenapa: 'Z-score memakai mean dan simpangan baku, dan keduanya tertarik oleh nilai ekstrem. Pada contoh kode, lima pendapatan normal hanya berbeda di desimal ketiga setelah distandarkan, sama buruknya dengan Min-Max.',
      benar: 'Pakai robust scaling (median dan IQR) bila outlier ingin dipertahankan, atau tangani outlier-nya lebih dulu.'
    },
    {
      salah: 'Membuang semua outlier secara otomatis.',
      kenapa: 'Sebagian outlier adalah kenyataan yang jarang tetapi benar, misalnya pelanggan korporat dengan transaksi sangat besar. Pada deteksi penipuan, outlier justru hal yang paling ingin ditemukan, sehingga membuangnya sama dengan membuang jawabannya.',
      benar: 'Bedakan noise dari outlier asli. Umur 250 tahun mustahil sehingga itu noise, tetapi transaksi 950 juta mungkin benar dan perlu diperiksa dulu.'
    },
    {
      salah: 'Memakai label encoding untuk kategori yang tidak punya urutan.',
      kenapa: 'Model akan menyangka ada urutan yang sebenarnya tidak ada. Kalau Pekalongan diberi nilai 0 dan Solo diberi 2, model memperlakukan Solo sebagai dua kali lebih besar dari Pekalongan, dan menghitung jaraknya seolah keduanya berjauhan sementara Semarang di tengah.',
      benar: 'Pakai one-hot encoding untuk kategori tanpa urutan. Label encoding hanya sah untuk yang memang berurutan seperti rendah, sedang, tinggi.'
    },
    {
      salah: 'Melewatkan normalisasi pada algoritma yang menghitung jarak.',
      kenapa: 'Kolom berskala besar akan mendominasi seluruh perhitungan jarak, sehingga kolom berskala kecil praktis tidak berpengaruh. Pada contoh di materi, selisih pendapatan seratus rupiah mengalahkan selisih umur tiga puluh tahun.',
      benar: 'Normalisasi sebelum memakai K-Means, KNN, atau SVM. Untuk algoritma berbasis pohon seperti Decision Tree, normalisasi tidak diperlukan.'
    },
    {
      salah: 'Menghitung parameter normalisasi dari seluruh data termasuk data uji.',
      kenapa: 'Model jadi sudah mengetahui sesuatu tentang data uji sebelum diuji, sehingga akurasinya terlihat lebih bagus daripada kenyataannya. Ini disebut data bocor, dan sangat sulit disadari karena tidak ada pesan kesalahan apa pun, hanya angka yang terlalu bagus.',
      benar: 'Hitung min, max, mean, dan simpangan baku hanya dari data latih, lalu terapkan parameter yang sama ke data uji.'
    }
  ],

  analogi: `Bayangkan menyiapkan bahan sebelum memasak untuk seratus orang.

**Missing value** adalah **bahan yang tidak ada di keranjang**. Kamu bisa membuang resepnya, mengganti dengan bahan lain, atau memakai perkiraan. Yang tidak boleh: **berpura-pura bahannya ada**.

Dan perhatikan satu hal: kadang **kekosongan itu sendiri adalah informasi**. Kolom "tanggal berhenti berlangganan" yang kosong berarti orang itu **masih berlangganan** — mengisinya dengan tanggal rata-rata sama dengan menyatakan semua orang sudah berhenti.

**Outlier** adalah **satu buah semangka di antara seratus jeruk**. Apakah itu kesalahan penyortir, atau memang ada yang memesan semangka?

Jawabannya menentukan. Kalau kamu **membuang semua yang aneh secara otomatis**, dan tugasmu justru **mencari pesanan tidak biasa**, kamu baru saja membuang satu-satunya hal yang kamu cari.

**Normalisasi** adalah menyeragamkan satuan. Bayangkan resep yang menyebut *"3 butir telur dan 500 gram tepung"*. Kalau kamu menganggap angkanya setara, kamu akan menyimpulkan tepung **167 kali lebih penting** daripada telur — padahal keduanya sama-sama menentukan.

Untuk **Min-Max, Z-score, dan robust scaling**: bayangkan mengukur tinggi badan sekelompok orang, lalu **seekor jerapah ikut berdiri di barisan**.

Dengan **Min-Max**, kamu menetapkan jerapah sebagai 1 dan orang terpendek sebagai 0. Akibatnya **seluruh manusia berdesakan di antara 0 dan 0,3** — perbedaan antara orang setinggi 150 dan 190 cm nyaris hilang.

Dengan **Z-score**, kamu mengukur seberapa jauh tiap orang dari rata-rata **seluruh barisan, termasuk jerapah**. Rata-ratanya ikut naik dan simpangan bakunya membengkak, sehingga **manusia kembali berdesakan** di satu titik.

Dengan **robust scaling**, patokannya **orang di tengah barisan** (median) dan lebar separuh barisan bagian tengah (IQR). Jerapah tidak menggeser keduanya, jadi perbedaan antar-manusia **tetap terlihat jelas**, dan jerapah tetap tercatat sangat jauh.

Dan **encoding**: memberi nomor pada kota — Pekalongan 1, Semarang 2, Solo 3 — membuat komputer menyimpulkan bahwa **Semarang berada tepat di tengah antara Pekalongan dan Solo**, dan bahwa Solo "tiga kali" Pekalongan. Urutan yang tidak pernah ada, dan tidak seorang pun memberitahunya bahwa itu salah.`,

  latihan: [
    'Sebutkan enam masalah data yang lazim ditemui saat pre-processing, dan beri satu contoh nyata untuk masing-masing.',
    'Jelaskan kapan mengisi nilai kosong dengan mean dan kapan dengan median. Hitung keduanya untuk data 5, 6, 7, 8, dan 900, lalu jelaskan mana yang lebih mewakili.',
    'Jelaskan perbedaan noise dan outlier asli, lalu tentukan mana yang harus dibuang untuk kasus: umur 250 tahun, transaksi 950 juta, dan suhu tubuh 5 derajat.',
    'Hitung Min-Max, Z-score, dan robust scaling untuk nilai 5.000.000 dari data yang memuat outlier 950.000.000. Cara mana yang tetap membedakan data normal, dan kenapa?',
    'Jelaskan kenapa label encoding berbahaya untuk kolom kota tetapi sah untuk kolom tingkat langganan. Tunjukkan urutan palsu yang tercipta.',
    'Jelaskan apa itu data bocor pada tahap normalisasi, kenapa ia sulit disadari, dan bagaimana cara yang benar.'
  ],
  kunci: [
    {
      petunjuk: 'Kosong, salah, jauh sekali, kembar, tidak seragam, dan beda satuan.',
      jawab: `| Masalah | Contoh |
|---|---|
| Nilai kosong | kolom penghasilan tidak diisi responden |
| Noise | tinggi badan 17 cm, seharusnya 170 |
| Outlier | satu pelanggan perusahaan membeli 500 kali lipat dari yang lain |
| Duplikat | tombol kirim ditekan dua kali |
| Tidak konsisten | "L", "Laki-laki", dan "laki" di kolom yang sama |
| Skala berbeda | umur 17 sampai 60, penghasilan jutaan |

Periksa keenamnya **sebelum** menjalankan algoritma apa pun. Algoritmanya tidak akan mengeluh. Ia tetap memberi hasil yang tampak meyakinkan.`
    },
    {
      petunjuk: 'Hitung keduanya, lalu tanyakan: angka mana yang mirip dengan sebagian besar datanya?',
      bahasa: 'python',
      kode: `from statistics import mean, median

data = [5, 6, 7, 8, 900]
print("mean  ", mean(data))
print("median", median(data))`,
      keluaran: `mean   185.2
median 7`,
      catatan: `**Median (7) lebih mewakili.** Empat dari lima nilai berada di sekitar 7. Mean-nya 185,2, padahal tidak ada satu pun data yang dekat dengan angka itu.

- Pakai **mean** kalau sebarannya kira-kira seimbang dan tidak ada nilai ekstrem, misalnya tinggi badan orang dewasa.
- Pakai **median** kalau ada nilai ekstrem, misalnya penghasilan atau harga rumah.

Kalau 900 ternyata salah ketik, perbaiki dulu. Setelah itu mean-nya menjadi wajar lagi.`
    },
    {
      petunjuk: 'Noise adalah kesalahan mencatat. Outlier asli adalah kenyataan yang jarang.',
      jawab: `**Noise** adalah nilai yang salah. **Outlier asli** adalah nilai yang benar tetapi jarang.

| Nilai | Putusan | Alasan |
|---|---|---|
| Umur 250 tahun | **buang atau perbaiki** | tidak mungkin terjadi |
| Transaksi 950 juta | **periksa, biasanya pertahankan** | mungkin pelanggan perusahaan |
| Suhu tubuh 5 derajat | **buang atau perbaiki** | tidak mungkin untuk orang hidup, mungkin alatnya rusak |

Cara membedakannya bukan dari seberapa jauh angkanya, tetapi dari pertanyaan: **mungkinkah ini terjadi?** Jawabannya datang dari pengetahuan tentang bidangnya, bukan dari rumus.

Untuk deteksi penipuan, transaksi 950 juta itu justru yang dicari.`
    },
    {
      petunjuk: 'Buat data kecil dengan satu nilai raksasa, lalu lihat berapa jarak antara nilai-nilai normalnya setelah diubah.',
      bahasa: 'python',
      kode: `from statistics import mean, median, pstdev, quantiles

data = [3_000_000, 4_000_000, 5_000_000, 6_000_000, 8_000_000, 950_000_000]
q1, _, q3 = quantiles(data, n=4, method="inclusive")
cara = {"Min-Max": lambda x: (x - min(data)) / (max(data) - min(data)),
        "Z-score": lambda x: (x - mean(data)) / pstdev(data),
        "Robust": lambda x: (x - median(data)) / (q3 - q1)}
print("nilai 5 juta, lalu jarak antara 3 juta dan 8 juta")
for nama, f in cara.items():
    print(f"{nama:<8} {f(5_000_000):8.4f}   {f(8_000_000) - f(3_000_000):.4f}")`,
      keluaran: `nilai 5 juta, lalu jarak antara 3 juta dan 8 juta
Min-Max    0.0021   0.0053
Z-score   -0.4478   0.0142
Robust    -0.1538   1.5385`,
      catatan: `**Robust scaling** yang tetap membedakan data normal. Pada dua cara lain, 3 juta dan 8 juta hampir menjadi angka yang sama, padahal keduanya jauh berbeda.

Sebabnya ada di pembaginya. Min-Max membagi dengan rentang, dan Z-score dengan simpangan baku. Keduanya ditarik oleh nilai 950 juta. Robust memakai median dan jarak antarkuartil, yang tidak peduli seberapa jauh nilai terjauhnya.

Angka persisnya bergantung pada data lain di kolom itu, jadi hasilmu bisa berbeda.`
    },
    {
      petunjuk: 'Kalau Jakarta = 0, Bandung = 1, Surabaya = 2, apa yang dikatakan angka itu tentang jaraknya?',
      jawab: `**Label encoding** mengganti teks dengan nomor.

Untuk **kota**: Jakarta 0, Bandung 1, Surabaya 2. Algoritma yang menghitung jarak akan percaya bahwa:

- Surabaya **lebih besar** dari Jakarta
- jarak Jakarta ke Surabaya **dua kali** jarak Jakarta ke Bandung
- rata-rata Jakarta dan Surabaya adalah **Bandung**

Semua itu palsu. Urutannya hanya kebetulan dari abjad atau urutan kemunculan.

Untuk **tingkat langganan**: Gratis 0, Dasar 1, Premium 2. Urutannya memang ada, sehingga "Premium lebih tinggi dari Dasar" itu benar.

Untuk kota, pakai **one-hot encoding**: satu kolom 0 atau 1 untuk setiap kota. Setiap dua kota lalu berjarak sama.

Untuk pohon keputusan, bahayanya lebih kecil, karena ia hanya memotong dan tidak menghitung jarak.`
    },
    {
      petunjuk: 'Dari data mana min, max, atau rata-ratanya dihitung?',
      jawab: `**Data bocor** terjadi kalau keterangan dari data uji ikut dipakai saat melatih. Pada normalisasi: min dan max dihitung dari **seluruh** data, termasuk data uji.

**Kenapa sulit disadari:** tidak ada galat, dan hasilnya malah terlihat **lebih bagus**. Tidak ada orang yang curiga pada akurasi yang naik. Masalahnya baru ketahuan saat modelnya bertemu data sungguhan.

**Cara yang benar:**

1. bagi dulu menjadi data latih dan data uji
2. hitung min dan max dari **data latih saja**
3. pakai angka itu untuk mengubah keduanya

Data uji boleh menghasilkan nilai di luar 0 sampai 1. Itu bukan kesalahan. Data baru di dunia nyata juga begitu.

Aturan yang sama berlaku untuk mengisi nilai kosong dan memilih kolom.`
    }
  ]
});

TOPICS.push({
  id: 'dm-asosiasi',
  judul: 'Association Rules — Apriori & FP-Growth',
  kategori: 'data-mining',
  tag: ['association rules', 'Apriori', 'FP-Growth', 'support', 'confidence', 'lift'],
  ringkas: 'Menemukan barang yang sering dibeli bersamaan — dan satu ukuran yang menyelamatkanmu dari kesimpulan palsu.',

  fungsi: `**Menemukan barang atau kejadian yang sering muncul bersama.**

Terpakai di:

- **Tata letak toko** — menaruh barang yang sering dibeli bersama berdekatan
- **Rekomendasi** — "sering dibeli bersama" di toko daring
- **Paket bundling** dan penentuan promosi
- **Analisis log** — halaman apa yang sering dikunjungi berurutan
- **Tugas akhir** — Apriori adalah tema yang sangat sering diambil

Yang paling sering salah dipahami: **confidence tinggi tidak berarti aturannya berguna.**

Kalau 90 persen pembeli apa pun membeli kantong plastik, maka aturan "beli roti maka beli kantong plastik" punya confidence 90 persen — dan **tidak memberi tahu apa-apa**.

Untuk itulah ada **lift**. Lift di bawah satu berarti hubungannya justru **negatif**.`,

  feynman: {
    inti: `Kasir minimarket memperhatikan bahwa orang yang membeli mi instan sering juga membeli telur. Aturan asosiasi menuliskan pengamatan itu dengan tiga angka.

**Support**: seberapa sering kombinasi itu muncul dari semua belanjaan. **Confidence**: dari orang yang membeli mi, berapa persen yang juga membeli telur. **Lift**: seberapa jauh lebih sering keduanya dibeli bersama dibandingkan kalau pembeliannya tidak berhubungan. Lift 1 berarti tidak ada hubungan, dan lift 3 berarti tiga kali lebih sering dari kebetulan.

Satu jebakan penting: aturan yang **paling kuat** sering hanya memantulkan cara barangnya dijual. Kalau mi dan telur dijual sebagai satu paket hemat, tentu saja confidence-nya 100%. Itu bukan penemuan tentang selera pembeli. Itu catatan bahwa paketnya laku.

**Apriori** mencari kombinasi dengan mencoba kandidat lapis demi lapis. **FP-Growth** memadatkan semua transaksi ke dalam satu pohon lalu menggalinya tanpa membangkitkan kandidat, sehingga lebih cepat untuk data besar.`,
    istilah: [
      { awam: 'seberapa sering muncul bersama', teknis: 'support' },
      { awam: 'dari pembeli mi, berapa persen beli telur', teknis: 'confidence' },
      { awam: 'berapa kali lebih sering dari kebetulan', teknis: 'lift' },
      { awam: 'kombinasi yang sering muncul', teknis: 'frequent itemset' },
      { awam: 'mencoba kandidat lapis demi lapis', teknis: 'Apriori' },
      { awam: 'memadatkan transaksi ke dalam pohon', teknis: 'FP-Growth / FP-Tree' },
      { awam: 'aturan yang hanya memantulkan paket', teknis: 'pola semu akibat bundling' }
    ],
    uji: [
      'Kenapa confidence tinggi saja belum cukup untuk menyebut sebuah aturan menarik?',
      'Bila confidence sebuah aturan 1, lift-nya sama dengan apa?',
      'Kenapa aturan dari produk yang dijual dalam satu paket tidak berguna untuk mencari peluang cross-selling baru?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menjalankan Apriori pada data transaksi nyata dan memilih aturan yang benar-benar berguna, bukan sekadar sering muncul.`,
    alat: [
      'Python 3',
      'pandas dan mlxtend',
      'Data transaksi nyata atau buatan'
    ],
    langkah: [
      { judul: 'Siapkan data dalam bentuk keranjang',
        isi: `Tiap baris adalah satu transaksi, tiap kolom satu barang, isinya benar atau salah.

Dari data transaksi biasa: \`TransactionEncoder\` di mlxtend mengubahnya untukmu.

Periksa hasilnya — jumlah baris harus sama dengan jumlah transaksi, bukan jumlah item.` },
      { judul: 'Pahami ketiga ukurannya',
        isi: `- **support** — seberapa sering muncul dari seluruh transaksi
- **confidence** — dari yang membeli A, berapa persen juga membeli B
- **lift** — berapa kali lebih mungkin dibanding kebetulan

Lift satu berarti tidak ada hubungan. Di bawah satu berarti **negatif** — membeli A justru mengurangi peluang membeli B.` },
      { judul: 'Pilih minimum support dengan sadar',
        isi: `Terlalu tinggi → cuma menemukan yang sudah jelas.
Terlalu rendah → ribuan aturan dan waktu hitung meledak.

Mulai dari sekitar 0,05 lalu sesuaikan. Perhatikan berapa aturan yang keluar di tiap nilai.

Untuk barang yang jarang tetapi mahal, support rendah justru yang menarik.` },
      { judul: 'Jalankan Apriori',
        isi: `- \`from mlxtend.frequent_patterns import apriori, association_rules\`
- \`freq = apriori(df, min_support=0.05, use_colnames=True)\`
- \`rules = association_rules(freq, metric='lift', min_threshold=1.2)\`

Urutkan hasilnya berdasarkan lift, bukan confidence.` },
      { judul: 'Buang aturan yang tidak berguna',
        isi: `Saring:

- lift di bawah 1,2 — hubungannya terlalu lemah
- aturan yang memuat barang yang **hampir selalu dibeli** — kantong plastik, nasi putih
- aturan yang cuma kebalikan dari aturan lain

Yang tersisa biasanya sedikit, dan justru itu yang berharga.` },
      { judul: 'Bandingkan dengan FP-Growth',
        isi: `- \`from mlxtend.frequent_patterns import fpgrowth\`

Jalankan keduanya pada data yang sama dan ukur waktunya. FP-Growth biasanya jauh lebih cepat karena hanya membaca data dua kali.

Hasilnya **harus identik** — kalau berbeda, ada parameter yang tidak sama.` },
      { judul: 'Terjemahkan jadi tindakan',
        isi: `Aturan tanpa tindakan tidak berguna.

Untuk tiga aturan teratasmu, tulis: *"karena A dan B sering dibeli bersama dengan lift 2,3, sebaiknya keduanya ditaruh berdekatan"* atau *"dijadikan paket"*.

Ini yang membedakan laporan analisis dari daftar angka.` }
    ],
    cek: [
      'Apriori dan FP-Growth memberi hasil identik pada data yang sama',
      'Kamu bisa menjelaskan kenapa sebuah aturan berconfidence tinggi bisa tidak berguna',
      'Tiga aturan teratasmu masing-masing punya tindakan yang disarankan'
    ]
  },
  judulLogicSyntax: 'Bedah Rumus — kenapa dihitung begitu',

  konsep: `
Slide merumuskannya: **algoritma asosiasi mencari aturan yang menghitung hubungan antara dua atau lebih atribut**. Ia berangkat dari **pola frekuensi tinggi** lalu menghasilkan aturan berbentuk **JIKA X MAKA Y**.

Contoh yang disebut slide: **{Teh} → {Gula}, support 40%, confidence 50%**. Artinya 40% dari seluruh transaksi memuat teh dan gula bersamaan, dan 50% pembeli teh juga membeli gula.

Penerapan paling terkenalnya disebut **market basket analysis** — menganalisis isi keranjang belanja.

Projek kelompokmu memakainya untuk hal yang berbeda: **pola pembelian video game di Steam**, dengan algoritma FP-Growth.

**Tiga ukuran**

**Support** — seberapa sering kombinasi itu muncul:

**support(X) = jumlah transaksi memuat X / total transaksi**

Untuk dua item: **support(X ∪ Y) = jumlah transaksi memuat X dan Y / total transaksi**

**Confidence** — seberapa sering Y muncul kalau X sudah ada:

**confidence(X → Y) = support(X ∪ Y) / support(X)**

**Lift** — seberapa besar X **meningkatkan peluang** Y dibanding kalau tidak ada hubungan:

**lift(X → Y) = confidence(X → Y) / support(Y)**

**Kenapa lift yang paling penting**

Ini bagian yang paling sering dilewatkan, dan paling menentukan.

Bayangkan **90% transaksi memuat kantong plastik**. Aturan {apa pun} → {kantong plastik} akan punya **confidence sangat tinggi**, dan terlihat seperti temuan hebat.

Padahal itu **tidak berarti apa-apa** — kantong plastik memang dibeli hampir semua orang, terlepas dari apa pun yang lain.

**Lift** menangkap ini:

- **lift > 1** — X **menaikkan** peluang Y. Ada hubungan sungguhan.
- **lift = 1** — **tidak ada hubungan**. X dan Y saling bebas.
- **lift < 1** — X **menurunkan** peluang Y. Mereka saling mengganti.

Untuk kantong plastik, lift-nya akan mendekati **1** — dan aturan itu langsung terbuka kedoknya.

**Aturan praktis: confidence tinggi tanpa lift tinggi adalah jebakan.**

**Apriori**

Bekerja bertahap, dari kombinasi 1 item, lalu 2, lalu 3, dan seterusnya.

Kuncinya adalah **prinsip Apriori**: kalau sebuah kombinasi **tidak sering muncul**, maka **semua kombinasi yang memuatnya juga tidak akan sering muncul**.

Ini masuk akal: kalau {roti} cuma muncul 3 kali, maka {roti, susu} **tidak mungkin** muncul lebih dari 3 kali. Menambah item hanya bisa **mengurangi** jumlahnya.

Prinsip ini memungkinkan **pemangkasan besar-besaran**: begitu satu kombinasi gugur, seluruh cabang di atasnya tidak perlu diperiksa sama sekali.

**Kelemahan Apriori**: ia harus **memindai basis data berkali-kali**, sekali untuk tiap ukuran kombinasi. Pada data besar, ini mahal.

**FP-Growth**

Menyelesaikan kelemahan itu. Ia membangun struktur pohon bernama **FP-Tree** yang memampatkan seluruh transaksi, lalu menambang polanya **dari pohon itu**.

Keunggulannya: hanya butuh **dua kali pemindaian** basis data, dan **tidak membangkitkan kandidat** satu per satu.

Itulah kenapa projek kelompokmu memilih FP-Growth untuk data Steam — jumlah judul game dan transaksinya terlalu besar untuk Apriori.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Kenapa CONFIDENCE saja menyesatkan\n#\n# 100 transaksi, 90 di antaranya memuat kantong plastik\n#\n# Aturan: {roti} -> {kantong plastik}\n#   support(roti)          = 20/100 = 0,20\n#   support(roti+kantong)  = 18/100 = 0,18\n#   confidence             = 0,18/0,20 = 0,90   <- TINGGI!\n#\n# Terlihat hebat. Tapi:\n#   support(kantong)       = 90/100 = 0,90\n#   lift = 0,90 / 0,90     = 1,00   <- TIDAK ADA HUBUNGAN\n#\n# Kantong plastik memang dibeli hampir semua orang.\n# Confidence tinggi TANPA lift tinggi adalah jebakan.',
      penjelasan: `
Inilah alasan **lift** harus selalu dilihat, dan kenapa mengandalkan confidence saja bisa menghasilkan kesimpulan yang **terlihat meyakinkan tetapi tidak berguna**.

Perhatikan cara kerja lift: ia membandingkan **peluang Y setelah tahu X** dengan **peluang Y begitu saja**.

- Kalau setelah tahu X peluang Y naik → **lift > 1**, ada hubungan
- Kalau peluangnya sama saja → **lift = 1**, X tidak memberi tahu apa pun tentang Y

Untuk kantong plastik, peluangnya 90% baik kamu tahu orang itu membeli roti maupun tidak. Jadi **membeli roti tidak memberi informasi tambahan apa pun**, dan lift-nya tepat 1.

Bahayanya nyata dalam praktik. Kalau kamu menyusun aturan berdasarkan confidence saja, seluruh **barang populer** akan muncul di sisi kanan setiap aturan — dan rekomendasimu berubah menjadi *"orang yang membeli apa pun, mungkin juga ingin membeli barang terlaris kami"*.

Itu benar, tetapi tidak ada gunanya.

Sekarang **lift < 1**, yang juga bermakna. Kalau lift {kopi} → {teh} bernilai 0,3, artinya orang yang membeli kopi **justru lebih jarang** membeli teh. Mereka **saling mengganti** — dan itu temuan yang berguna untuk penataan rak maupun penetapan harga.

Untuk **prinsip Apriori**, alasannya bisa ditalar tanpa rumus. Menambahkan syarat ke sebuah himpunan **tidak pernah menambah** jumlah transaksi yang memenuhinya. Kalau {roti} muncul 3 kali, maka {roti, susu} paling banyak 3 kali — karena transaksi yang memuat keduanya pasti juga memuat roti.

Sifat ini disebut **monoton menurun**, dan ia yang memungkinkan pemangkasan. Begitu {roti} dinyatakan tidak sering, **seluruh kombinasi yang memuat roti** bisa dicoret sekaligus tanpa diperiksa — dan pada data dengan ratusan item, itu memangkas jutaan kandidat.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Association Rules: Apriori & pentingnya lift
# ============================================
from itertools import combinations

# ---------- Data transaksi ----------
TRANSAKSI = [
    {"roti", "susu", "kantong"},
    {"roti", "telur", "kantong"},
    {"susu", "telur", "kantong"},
    {"roti", "susu", "telur", "kantong"},
    {"kopi", "gula", "kantong"},
    {"teh", "gula", "kantong"},
    {"teh", "gula", "roti", "kantong"},
    {"kopi", "gula", "kantong"},
    {"susu", "roti", "kantong"},
    {"teh", "gula", "kantong"},
]

N = len(TRANSAKSI)
MIN_SUPPORT = 0.2
MIN_CONFIDENCE = 0.5


def support(himpunan):
    cocok = sum(1 for t in TRANSAKSI if himpunan <= t)
    return cocok / N


# ============================================
# APRIORI: bertahap, dengan pemangkasan
# ============================================
def apriori():
    item = sorted({i for t in TRANSAKSI for i in t})
    sering = {}
    tingkat = [frozenset([i]) for i in item]
    k = 1
    total_diperiksa = 0
    total_dipangkas = 0

    while tingkat:
        lolos = []
        for kandidat in tingkat:
            total_diperiksa += 1
            s = support(set(kandidat))
            if s >= MIN_SUPPORT:
                sering[kandidat] = s
                lolos.append(kandidat)

        print("  ukuran " + str(k) + ": " + str(len(tingkat)) +
              " kandidat -> " + str(len(lolos)) + " sering")

        # Bangkitkan kandidat ukuran k+1 HANYA dari yang lolos.
        # Inilah pemangkasannya: kombinasi yang memuat item
        # tidak-sering TIDAK PERNAH dibangkitkan.
        baru = set()
        for a in lolos:
            for b in lolos:
                gabung = a | b
                if len(gabung) == k + 1:
                    baru.add(gabung)

        semua_mungkin = len(list(combinations(item, k + 1)))
        total_dipangkas += semua_mungkin - len(baru)

        tingkat = sorted(baru, key=lambda x: sorted(x))
        k += 1

    print("")
    print("  kandidat diperiksa : " + str(total_diperiksa))
    print("  kandidat dipangkas : " + str(total_dipangkas))
    print("  -> prinsip Apriori: kalau {X} tidak sering, maka")
    print("     SEMUA kombinasi yang memuat X juga tidak sering")
    return sering


print("--- APRIORI (min support " + str(MIN_SUPPORT) + ") ---")
SERING = apriori()


# ============================================
# Membentuk aturan, lalu menilainya
# ============================================
print("")
print("--- aturan asosiasi ---")
print("  aturan                        supp   conf   lift")

aturan = []
for himpunan, supp in SERING.items():
    if len(himpunan) < 2:
        continue
    for r in range(1, len(himpunan)):
        for kiri in combinations(sorted(himpunan), r):
            kiri = frozenset(kiri)
            kanan = himpunan - kiri
            conf = supp / support(set(kiri))
            lift = conf / support(set(kanan))
            if conf >= MIN_CONFIDENCE:
                aturan.append((kiri, kanan, supp, conf, lift))

for kiri, kanan, supp, conf, lift in sorted(aturan, key=lambda x: -x[4]):
    label = "{" + ",".join(sorted(kiri)) + "} -> {" + \
            ",".join(sorted(kanan)) + "}"
    tanda = ""
    if lift > 1.2:
        tanda = "  <- hubungan NYATA"
    elif abs(lift - 1) < 0.05:
        tanda = "  <- TIDAK ADA hubungan"
    print("  " + label.ljust(30) +
          format(supp, ".2f") + "  " +
          format(conf, ".2f") + "  " +
          format(lift, ".2f") + tanda)


# ============================================
# Jebakan: confidence tinggi, lift = 1
# ============================================
print("")
print("--- kenapa confidence saja menyesatkan ---")
kantong = frozenset(["kantong"])
print("  support(kantong) = " + format(support({"kantong"}), ".2f") +
      "   (hampir semua transaksi)")
print("")
for barang in ["roti", "susu", "teh", "kopi"]:
    b = frozenset([barang])
    supp_gab = support({barang, "kantong"})
    conf = supp_gab / support({barang})
    lift = conf / support({"kantong"})
    print("  {" + barang + "} -> {kantong}" +
          "   conf " + format(conf, ".2f") +
          "   lift " + format(lift, ".2f"))

print("")
print("  Confidence-nya SEMPURNA (1,00) untuk semuanya.")
print("  Tapi lift-nya juga 1,00 -- artinya membeli roti")
print("  TIDAK memberi tahu apa pun tentang kantong plastik.")
print("  Semua orang memang membelinya.")
print("")
print("  Aturan praktis: confidence tinggi TANPA lift tinggi")
print("  adalah jebakan. Selalu periksa lift.")


# ============================================
# Apriori vs FP-Growth
# ============================================
print("")
print("--- Apriori vs FP-Growth ---")
BANDING = [
    ("cara kerja",     "bangkitkan kandidat bertahap", "bangun FP-Tree"),
    ("pemindaian DB",  "berkali-kali (per ukuran)",    "cukup 2 kali"),
    ("kandidat",       "dibangkitkan & diuji",         "tidak dibangkitkan"),
    ("memori",         "hemat",                        "butuh pohon di memori"),
    ("data besar",     "lambat",                       "jauh lebih cepat"),
]
print("  " + "aspek".ljust(16) + "Apriori".ljust(32) + "FP-Growth")
for aspek, a, f in BANDING:
    print("  " + aspek.ljust(16) + a.ljust(32) + f)

print("")
print("  Projek Steam kelompokmu memilih FP-Growth karena")
print("  jumlah judul game dan transaksinya terlalu besar")
print("  untuk Apriori yang harus memindai berulang kali.")`
  },

  output: `--- APRIORI (min support 0.2) ---
  ukuran 1: 7 kandidat -> 7 sering
  ukuran 2: 21 kandidat -> 11 sering
  ukuran 3: 17 kandidat -> 5 sering
  ukuran 4: 2 kandidat -> 0 sering

  kandidat diperiksa : 47
  kandidat dipangkas : 72
  -> prinsip Apriori: kalau {X} tidak sering, maka
     SEMUA kombinasi yang memuat X juga tidak sering

--- aturan asosiasi ---
  aturan                        supp   conf   lift
  {kopi} -> {gula}              0.20  1.00  2.00  <- hubungan NYATA
  {gula} -> {teh}               0.30  0.60  2.00  <- hubungan NYATA
  {teh} -> {gula}               0.30  1.00  2.00  <- hubungan NYATA
  {kopi} -> {gula,kantong}      0.20  1.00  2.00  <- hubungan NYATA
  {kantong,kopi} -> {gula}      0.20  1.00  2.00  <- hubungan NYATA
  {susu} -> {telur}             0.20  0.50  1.67  <- hubungan NYATA
  {telur} -> {susu}             0.20  0.67  1.67  <- hubungan NYATA
  {roti} -> {susu}              0.30  0.60  1.50  <- hubungan NYATA
  {susu} -> {roti}              0.30  0.75  1.50  <- hubungan NYATA
  ... (aturan lain dengan lift 1,00 dipangkas dari tampilan)

--- kenapa confidence saja menyesatkan ---
  support(kantong) = 1.00   (hampir semua transaksi)

  {roti} -> {kantong}   conf 1.00   lift 1.00
  {susu} -> {kantong}   conf 1.00   lift 1.00
  {teh} -> {kantong}   conf 1.00   lift 1.00
  {kopi} -> {kantong}   conf 1.00   lift 1.00

  Confidence-nya SEMPURNA (1,00) untuk semuanya.
  Tapi lift-nya juga 1,00 -- artinya membeli roti
  TIDAK memberi tahu apa pun tentang kantong plastik.
  Semua orang memang membelinya.

  Aturan praktis: confidence tinggi TANPA lift tinggi
  adalah jebakan. Selalu periksa lift.

--- Apriori vs FP-Growth ---
  aspek           Apriori                         FP-Growth
  cara kerja      bangkitkan kandidat bertahap    bangun FP-Tree
  pemindaian DB   berkali-kali (per ukuran)       cukup 2 kali
  kandidat        dibangkitkan & diuji            tidak dibangkitkan
  memori          hemat                           butuh pohon di memori
  data besar      lambat                          jauh lebih cepat

  Projek Steam kelompokmu memilih FP-Growth karena
  jumlah judul game dan transaksinya terlalu besar
  untuk Apriori yang harus memindai berulang kali.`,

  proyek: [
    {
      nama: 'Pola pembelian game Steam dengan FP-Growth (artikel ilmiah kelompok)',
      isi: `Dengan minimum support 0,01 dan minimum confidence 0,5 (support dibuat rendah karena ada 5.155 judul yang beragam), FP-Growth di \`mlxtend\` menghasilkan **540.339 aturan**. Rata-rata confidence-nya 84,28%, rata-rata lift 51,76, dan 46,92% aturan punya confidence di atas 0,9.

Sepuluh aturan teratas semuanya confidence 1,00 dan lift 96,82, dan semuanya berisi judul-judul dari satu penerbit yang dijual dalam satu paket bundel. Artikelnya menyimpulkan dengan tepat bahwa pengguna sebenarnya membeli **satu paket**, bukan judul-judul itu satu per satu. Angkanya pun bisa dibaca dari rumus: bila confidence 1, lift sama dengan 1 dibagi support consequent, dan 1 / 96,82 ≈ 0,0103, persis support aturannya. Artinya judul-judul itu hampir tidak pernah dimiliki di luar paket. Pola kedua berbeda sifat: pasangan game dengan versi uji atau DLC (lift sekitar 90) muncul karena platform menyertakannya otomatis.

Langkah lanjutan: 540 ribu aturan terlalu banyak untuk dibaca manusia. Untuk mencari peluang cross-selling yang benar-benar baru, judul-judul dalam satu paket bisa digabung menjadi satu item lalu ditambang ulang, sehingga yang tersisa adalah hubungan yang dipilih pembeli sendiri.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menilai aturan asosiasi hanya dari confidence-nya.',
      kenapa: 'Barang yang dibeli hampir semua orang akan selalu punya confidence tinggi di sisi kanan aturan, padahal tidak ada hubungan sungguhan. Rekomendasi yang dihasilkan berubah menjadi pernyataan kosong bahwa siapa pun mungkin ingin membeli barang terlaris.',
      benar: 'Selalu periksa lift bersama confidence. Lift mendekati satu berarti tidak ada hubungan, betapa pun tinggi confidence-nya.'
    },
    {
      salah: 'Menganggap lift kurang dari satu berarti aturannya tidak berguna.',
      kenapa: 'Lift di bawah satu justru bermakna: X menurunkan peluang Y, artinya keduanya saling mengganti. Temuan ini berguna untuk penataan rak dan penetapan harga, dan membuangnya berarti kehilangan separuh informasi yang tersedia.',
      benar: 'Baca lift sebagai arah hubungan. Di atas satu berarti saling melengkapi, di bawah satu berarti saling mengganti, tepat satu berarti tidak berhubungan.'
    },
    {
      salah: 'Menetapkan minimum support terlalu rendah supaya aturan yang ditemukan banyak.',
      kenapa: 'Jumlah kandidat meledak secara eksponensial, sehingga Apriori menjadi sangat lambat dan hasilnya penuh aturan yang muncul dari kebetulan pada sedikit transaksi. Aturan berdasar tiga transaksi dari sejuta tidak bisa dipercaya.',
      benar: 'Tetapkan minimum support yang masuk akal untuk jumlah datamu, lalu turunkan bertahap kalau hasilnya terlalu sedikit.'
    },
    {
      salah: 'Menyimpulkan hubungan sebab akibat dari aturan asosiasi.',
      kenapa: 'Aturan asosiasi hanya menunjukkan bahwa dua hal sering muncul bersamaan, bukan bahwa yang satu menyebabkan yang lain. Keduanya bisa saja disebabkan faktor ketiga yang tidak ada di data, misalnya musim atau promosi yang sedang berjalan.',
      benar: 'Sebut hasilnya sebagai keterkaitan, bukan sebab akibat. Untuk membuktikan sebab, dibutuhkan percobaan terkendali, bukan penambangan data historis.'
    }
  ],

  analogi: `Bayangkan kamu menjaga kasir minimarket selama sebulan, dan mencatat isi setiap keranjang.

**Support** menjawab: *"berapa sering kombinasi ini muncul?"* Kalau roti dan susu bersama muncul di 30 dari 100 keranjang, support-nya 30%.

**Confidence** menjawab: *"kalau sudah ada roti, seberapa sering susu ikut?"*

**Lift** menjawab pertanyaan yang jauh lebih tajam: *"apakah roti benar-benar memberitahuku sesuatu tentang susu?"*

Dan di sinilah letak jebakannya. Bayangkan **kantong plastik** yang dibeli hampir semua orang.

Kamu akan menemukan aturan *"orang yang membeli roti, 95% juga membeli kantong plastik"*. Angkanya mengesankan. Kamu mungkin ingin menaruh kantong plastik di dekat roti.

Tetapi coba periksa: **orang yang membeli apa pun** juga membeli kantong plastik 95% dari waktu. Roti sama sekali tidak berpengaruh. **Lift = 1.**

Memindahkan rak kantong plastik ke sebelah roti tidak akan menaikkan penjualan sepeser pun.

Sekarang **prinsip Apriori**, dan kenapa ia sangat menghemat. Bayangkan kamu mencari kombinasi yang muncul minimal 20 kali. Kamu memeriksa **durian**, dan ternyata cuma dibeli 3 kali sebulan.

Pada titik itu kamu bisa **langsung mencoret semua kombinasi yang memuat durian** — durian+susu, durian+roti, durian+telur, dan seluruh kombinasi tiga item yang memuatnya. Tanpa memeriksa satu pun.

Alasannya jelas: keranjang yang memuat durian **dan** susu pastilah juga keranjang yang memuat durian. Jadi jumlahnya tidak mungkin lebih dari 3.

Satu pemeriksaan, ratusan kombinasi tercoret. Itulah pemangkasan.

Dan **FP-Growth**? Alih-alih bolak-balik memeriksa tumpukan struk berkali-kali, ia **menyusun ulang seluruh struk menjadi satu pohon** lebih dulu, lalu membaca polanya dari pohon itu. Dua kali baca, selesai.`,

  latihan: [
    'Tuliskan rumus support, confidence, dan lift, lalu jelaskan pertanyaan apa yang dijawab masing-masing.',
    'Dari 200 transaksi, 60 memuat teh, 80 memuat gula, dan 45 memuat keduanya. Hitung support, confidence, dan lift untuk aturan teh menuju gula.',
    'Jelaskan kenapa aturan dengan confidence 0,95 tetapi lift 1,0 tidak berguna. Beri satu contoh barang yang memicu keadaan ini.',
    'Jelaskan prinsip Apriori, lalu tunjukkan berapa banyak kombinasi yang bisa dicoret kalau satu item dari sepuluh ternyata tidak sering muncul.',
    'Jelaskan arti lift kurang dari satu, dan beri satu contoh pasangan barang yang kemungkinan punya lift seperti itu.',
    'Bandingkan Apriori dan FP-Growth dari segi jumlah pemindaian basis data dan kebutuhan memori. Jelaskan kenapa projek Steam memilih FP-Growth.'
  ],
  kunci: [
    {
      petunjuk: 'Seberapa sering, seberapa pasti, dan seberapa berarti.',
      jawab: `| Ukuran | Rumus | Menjawab |
|---|---|---|
| Support | transaksi memuat X dan Y / semua transaksi | seberapa **sering** keduanya muncul bersama? |
| Confidence | support(X dan Y) / support(X) | kalau ada X, seberapa **pasti** ada Y? |
| Lift | confidence / support(Y) | apakah X benar-benar **menaikkan** peluang Y? |

Dibaca berurutan: support menyaring yang terlalu jarang, confidence mengukur kekuatannya, dan lift memeriksa apakah kekuatan itu bukan kebetulan.`
    },
    {
      petunjuk: 'Support dari 45, confidence dibagi 60, lalu lift dibandingkan dengan 80 dari 200.',
      jawab: `- **Support** = 45 / 200 = **0,225** (22,5%)
- **Confidence** = 45 / 60 = **0,75**
- **Lift** = 0,75 / (80 / 200) = 0,75 / 0,40 = **1,875**

Artinya: 75 persen pembeli teh juga membeli gula, sedangkan di antara semua pembeli hanya 40 persen. Membeli teh menaikkan peluang membeli gula hampir **dua kali lipat**.

Pemeriksaannya: kalau teh dan gula tidak berhubungan, yang diharapkan membeli keduanya hanya 200 × 0,3 × 0,4 = 24 transaksi. Kenyataannya 45, dan 45 / 24 = 1,875.`
    },
    {
      petunjuk: 'Lift 1 berarti peluangnya sama saja, dengan atau tanpa X. Barang apa yang dibeli hampir semua orang?',
      jawab: `Lift 1,0 berarti confidence-nya **sama dengan** support barang itu sendiri. Jadi 95 persen dari **semua** pembeli memang sudah membelinya. Mengetahui bahwa seseorang membeli X tidak menambah keterangan apa pun.

**Contoh:** {roti} → {kantong plastik} di toko yang hampir semua pembelinya mengambil kantong.

Kalau pemilik toko menaruh kantong di dekat roti karena aturan itu, penjualannya tidak berubah.

Confidence saja membuat semua barang populer terlihat berhubungan dengan segalanya.`
    },
    {
      petunjuk: 'Kombinasi yang memuat item itu semuanya gugur. Hitung berapa himpunan bagian yang memuat satu item tertentu.',
      jawab: `**Prinsip Apriori:** kalau sebuah kombinasi jarang muncul, semua kombinasi yang memuatnya pasti lebih jarang atau sama.

Alasannya: transaksi yang memuat {roti, susu} pasti juga memuat {roti}. Jadi jumlahnya tidak mungkin lebih banyak.`,
      bahasa: 'python',
      kode: `from itertools import combinations

item = list("ABCDEFGHIJ")
semua = [k for n in range(1, 11) for k in combinations(item, n)]
gugur = [k for k in semua if "A" in k]
print("semua kombinasi:", len(semua))
print("memuat A       :", len(gugur), "->", len(gugur) - 1, "tidak perlu dihitung")`,
      keluaran: `semua kombinasi: 1023
memuat A       : 512 -> 511 tidak perlu dihitung`,
      catatan: 'Semuanya 2¹⁰ − 1 = 1.023. Yang memuat satu item tertentu ada 2⁹ = 512. Satu di antaranya item itu sendiri, yang sudah dihitung. Jadi **511** kombinasi, separuh dari semuanya, dicoret sekaligus.'
    },
    {
      petunjuk: 'Membeli yang satu membuat orang tidak membeli yang lain.',
      jawab: `Lift kurang dari 1 berarti X **menurunkan** peluang Y. Keduanya cenderung saling menggantikan.

**Contoh:** kopi bubuk merek A dan kopi bubuk merek B. Orang memilih salah satu. Misalnya 30 persen pembeli mengambil A dan 20 persen mengambil B. Kalau tidak berhubungan, 6 persen akan mengambil keduanya. Kalau kenyataannya hanya 1 persen, lift-nya 0,01 / 0,06 = **0,17**.

**Gunanya:** jangan membuat paket berisi keduanya. Sebaliknya, kalau A habis, tawarkan B.`
    },
    {
      petunjuk: 'Berapa kali datanya dibaca, dan apa yang disimpan di memori?',
      jawab: `| | Apriori | FP-Growth |
|---|---|---|
| Pemindaian data | sekali untuk setiap ukuran kombinasi | **dua kali** saja |
| Kandidat | dibuat dan dihitung satu per satu | tidak dibuat |
| Memori | menyimpan daftar kandidat | menyimpan **FP-tree** |
| Mudah dipahami | ya | lebih rumit |

**Kenapa proyek Steam memilih FP-Growth:** datanya sekitar 12 ribu pengguna dan 5 ribu game. Pasangan yang mungkin saja lebih dari 13 juta. Apriori harus memeriksa kandidat sebanyak itu berulang kali.

FP-tree memadatkan transaksi yang awalnya sama. Karena banyak pemain memiliki game populer yang sama, cabang pohonnya banyak yang berimpit.

Kalau datanya kecil atau kombinasinya jarang berulang, perbedaannya hampir tidak terasa.`
    }
  ]
});

TOPICS.push({
  id: 'dm-klasifikasi-clustering',
  judul: 'Klasifikasi & Clustering',
  kategori: 'data-mining',
  tag: ['Naive Bayes', 'Decision Tree', 'K-Means', 'supervised', 'unsupervised', 'akurasi'],
  ringkas: 'Menebak label dari data berlabel, dan mengelompokkan data yang tidak berlabel sama sekali.',

  fungsi: `**Memisahkan data ke dalam kelompok — dengan label yang sudah ada, atau tanpa label sama sekali.**

Terpakai di:

- **Klasifikasi** — memprediksi apakah mahasiswa berisiko DO, apakah transaksi mencurigakan
- **Clustering** — mengelompokkan pelanggan tanpa tahu kelompoknya sejak awal
- **Deteksi anomali** — data yang tidak masuk kelompok mana pun
- **Tugas akhir** — Naive Bayes, C4.5, dan K-Means adalah tema yang sangat sering diambil

Perbedaan pokoknya: **klasifikasi butuh data berlabel, clustering tidak.**

Kalau kamu punya data mahasiswa yang sudah diketahui lulus atau DO, itu klasifikasi. Kalau kamu cuma punya datanya dan ingin tahu ada kelompok apa saja, itu clustering.

Dan satu peringatan: **akurasi bisa sangat menyesatkan** pada data yang tidak seimbang.`,

  feynman: {
    inti: `**Klasifikasi** seperti tukang sortir buah yang sudah diajari: ia pernah melihat ratusan mangga yang diberi label "matang" dan "mentah", lalu menebak label mangga baru. **Clustering** seperti menuang sekeranjang buah tanpa label ke meja lalu mengelompokkannya sendiri menurut kemiripan, tanpa ada yang memberi tahu kelompoknya harus apa.

Untuk klasifikasi, ada satu aturan yang tidak boleh dilanggar: model **diuji dengan data yang tidak pernah ia lihat** saat belajar. Murid yang diuji dengan soal latihan yang sama pasti terlihat pintar.

Lalu baca hasilnya dengan jujur. Akurasi dari 30 soal ujian berarti satu kesalahan menggeser nilai lebih dari 3 poin. **Confusion matrix** menunjukkan kesalahannya di mana: mangga matang yang dianggap mentah, atau sebaliknya. Dan model yang jauh lebih besar dari datanya cenderung **menghafal**, bukan belajar.`,
    istilah: [
      { awam: 'menebak label dari contoh berlabel', teknis: 'klasifikasi (supervised learning)' },
      { awam: 'mengelompokkan tanpa label', teknis: 'clustering (unsupervised), mis. K-Means' },
      { awam: 'soal latihan dan soal ujian', teknis: 'data latih dan data uji (train/test split)' },
      { awam: 'tabel salah tebak', teknis: 'confusion matrix' },
      { awam: 'murid yang menghafal soal', teknis: 'overfitting' },
      { awam: 'menghitung peluang tiap kelas', teknis: 'Naive Bayes' },
      { awam: 'serangkaian pertanyaan ya atau tidak', teknis: 'decision tree' }
    ],
    uji: [
      'Kenapa data uji tidak boleh dipakai untuk memilih pengaturan model?',
      'Kenapa model yang sangat besar untuk data yang sedikit berisiko?',
      'Apa bedanya klasifikasi dengan clustering dari sisi data yang dibutuhkan?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa melatih pengklasifikasi, menilainya dengan ukuran yang tepat, dan menentukan jumlah cluster dengan alasan.`,
    alat: [
      'Python 3',
      'scikit-learn',
      'matplotlib'
    ],
    langkah: [
      { judul: 'Pisahkan data latih dan uji lebih dulu',
        isi: `- \`train_test_split(X, y, test_size=0.2, random_state=42)\`

Lakukan ini **sebelum** apa pun, termasuk sebelum normalisasi. Kalau kamu menormalisasi seluruh data dulu, informasi dari data uji **bocor** ke proses pelatihan.

Kebocoran ini membuat hasilmu terlihat lebih baik daripada sebenarnya.` },
      { judul: 'Jangan percaya akurasi saja',
        isi: `Kalau 95 persen mahasiswa lulus, model yang **selalu menjawab lulus** punya akurasi 95 persen — dan sama sekali tidak berguna.

Pakai **confusion matrix**, lalu hitung **precision**, **recall**, dan **F1**.

Untuk mendeteksi mahasiswa berisiko DO, **recall** jauh lebih penting daripada akurasi — melewatkan satu yang berisiko lebih merugikan daripada salah menandai yang aman.` },
      { judul: 'Coba beberapa algoritma',
        isi: `- **Naive Bayes** — cepat, bekerja baik untuk teks
- **Decision Tree** — bisa dijelaskan, bisa digambar
- **KNN** — sederhana, tetapi butuh normalisasi
- **Random Forest** — biasanya paling akurat, tetapi sulit dijelaskan

Jalankan semuanya pada data yang sama dan bandingkan. Pilih berdasarkan **kebutuhan**, bukan hanya angka tertinggi — kalau hasilnya harus dijelaskan, Decision Tree menang meski akurasinya sedikit lebih rendah.` },
      { judul: 'Gambar pohon keputusanmu',
        isi: `- \`from sklearn.tree import plot_tree\`

Melihat pohonnya membuat kamu bisa memeriksa apakah aturannya **masuk akal**.

Kalau pohonnya memakai kolom yang seharusnya tidak berpengaruh, kemungkinan ada kebocoran data — misalnya kolom yang baru terisi **setelah** hasilnya diketahui.` },
      { judul: 'Normalisasi sebelum K-Means',
        isi: `K-Means memakai jarak, jadi kolom bernilai besar mendominasi.

Buktikan: jalankan tanpa normalisasi, lalu dengan normalisasi, dan bandingkan kelompok yang terbentuk.

Perbedaannya biasanya besar, dan yang tanpa normalisasi hampir selalu salah.` },
      { judul: 'Tentukan jumlah cluster dengan metode Elbow',
        isi: `Jalankan K-Means untuk k dari 1 sampai 10, catat WCSS-nya, lalu buat grafiknya.

Cari titik di mana penurunannya **melandai** — itu perkiraan k yang baik.

Periksa juga dengan **silhouette score**. Kalau keduanya menunjuk k yang berbeda, periksa datanya lagi.` },
      { judul: 'Jalankan beberapa kali dengan benih berbeda',
        isi: `K-Means bergantung pada titik awal acak, dan bisa **terjebak** di hasil yang buruk.

Jalankan lima sampai sepuluh kali dengan \`random_state\` berbeda, dan bandingkan WCSS-nya.

Kalau hasilnya jauh berbeda, ambil yang terbaik — dan sebutkan di laporanmu bahwa kamu melakukannya.` }
    ],
    cek: [
      'Kamu memakai precision dan recall, bukan hanya akurasi',
      'Grafik Elbow-mu menunjukkan titik lengkung yang jelas',
      'K-Means dengan benih berbeda memberi WCSS yang tidak jauh berbeda'
    ]
  },
  judulLogicSyntax: 'Bedah Rumus — kenapa dihitung begitu',

  konsep: `
Dua kelompok tugas yang paling banyak dipakai di data mining, dan pembedanya satu hal: **apakah datanya sudah punya label?**

- **Klasifikasi** — *supervised*. Data latih **sudah punya jawaban**, dan model belajar menebak jawaban untuk data baru.
- **Clustering** — *unsupervised*. **Tidak ada jawaban** sama sekali; model mencari kelompok alami dalam data.

Perbedaannya menentukan cara menilai hasilnya. Klasifikasi bisa diukur **akurasinya** karena ada jawaban benar untuk dibandingkan. Clustering **tidak punya jawaban benar**, sehingga penilaiannya jauh lebih rumit.

**Naive Bayes**

Memakai **Teorema Bayes** untuk menghitung peluang tiap kelas, lalu memilih yang tertinggi.

**P(kelas | fitur) ∝ P(kelas) × P(fitur₁|kelas) × P(fitur₂|kelas) × ...**

Kata **"naive"** merujuk pada satu asumsi besar: **semua fitur dianggap saling bebas**. Asumsi ini hampir selalu **salah** di dunia nyata — tinggi badan dan berat badan jelas berhubungan — tetapi Naive Bayes tetap bekerja baik pada banyak kasus, terutama **klasifikasi teks** seperti deteksi spam.

**Masalah peluang nol.** Kalau satu kata tidak pernah muncul di data latih untuk suatu kelas, peluangnya nol — dan karena rumusnya perkalian, **seluruh hasilnya jadi nol**, berapa pun bukti lainnya.

Penyelesaiannya **Laplace smoothing**: tambahkan 1 ke setiap hitungan, sehingga tidak ada peluang yang benar-benar nol.

**Decision Tree**

Membangun pohon keputusan dengan **memilih fitur yang paling memisahkan data** di tiap simpul.

Ukuran pemisahan yang lazim:

- **Entropy** — ukuran ketidakteraturan. Bernilai 0 kalau semua data satu kelas, dan maksimal kalau tercampur rata.
- **Information Gain** — berapa banyak entropy **berkurang** setelah dipisah dengan fitur tertentu. Fitur dengan gain tertinggi dipilih.
- **Gini Index** — alternatif yang lebih murah dihitung.

**Keunggulan besarnya: bisa dibaca manusia.** Pohonnya bisa diterjemahkan menjadi aturan JIKA-MAKA, sehingga bisa dijelaskan — persis keunggulan sistem pakar yang kamu pelajari di Kecerdasan Buatan, tetapi aturannya **ditemukan sendiri dari data**.

**Kelemahannya: mudah overfitting.** Pohon yang dibiarkan tumbuh penuh akan menghafal data latih sampai ke deraunya. Ditangani dengan **pruning** atau membatasi kedalaman.

**K-Means**

Mengelompokkan data menjadi **k kelompok** dengan langkah berulang:

- Pilih **k titik pusat** awal secara acak
- Masukkan tiap data ke pusat **terdekat**
- **Pindahkan** tiap pusat ke rata-rata anggotanya
- Ulangi sampai pusatnya tidak bergerak lagi

**Tiga hal yang harus disadari:**

- **k ditentukan manusia**, bukan ditemukan algoritma. Salah memilih k menghasilkan kelompok yang tidak bermakna.
- **Hasilnya bergantung pada pusat awal.** Menjalankan dua kali bisa memberi hasil berbeda. Ditangani dengan menjalankan beberapa kali, atau memakai **K-Means++** untuk memilih pusat awal yang lebih baik.
- **Wajib normalisasi**, karena ia menghitung jarak — persis alasan di topik pre-processing.

**Menentukan k: metode Elbow**

Hitung total jarak kuadrat ke pusat (disebut **WCSS**) untuk berbagai k, lalu gambar grafiknya. Titik di mana grafiknya **menekuk seperti siku** adalah k yang masuk akal.

**Mengukur klasifikasi**

Akurasi saja **menyesatkan pada data tidak seimbang**. Kalau 99% email bukan spam, model yang selalu menjawab "bukan spam" punya akurasi 99% — dan **tidak berguna sama sekali**.

Karena itu dipakai juga:

- **Precision** — dari yang ditebak positif, berapa yang benar
- **Recall** — dari yang sebenarnya positif, berapa yang tertangkap
- **F1-score** — rata-rata harmonik keduanya

Mana yang diutamakan bergantung akibat kesalahannya: pada deteksi penyakit, **recall** lebih penting karena melewatkan pasien sakit jauh lebih berbahaya daripada salah alarm.

**ID3, C4.5, dan CART**

| Algoritma | Ukuran pemisah | Cabang | Data angka |
|---|---|---|---|
| ID3 | information gain | sebanyak nilainya | tidak langsung |
| C4.5 | gain ratio | sebanyak nilainya | bisa, dengan mencari ambang |
| CART | Gini | selalu dua | bisa, dan bisa untuk regresi |

Kenapa C4.5 mengganti ukurannya? Information gain menyukai fitur yang nilainya banyak. Bayangkan 10 data dengan nomor urut 1 sampai 10. Memisah dengan nomor urut membuat setiap cabang murni, jadi gain-nya paling tinggi, yaitu 1. Padahal nomor urut tidak berguna untuk data baru.

**Gain ratio** membaginya dengan entropy pembagiannya sendiri: 1 / log₂ 10 = **0,30**. Fitur yang memecah terlalu halus terkena hukuman.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Kenapa AKURASI saja menyesatkan\n#\n# 1000 email, 990 bukan spam, 10 spam\n#\n# Model bodoh: "semuanya bukan spam"\n#   benar: 990 dari 1000  -> AKURASI 99%\n#   spam tertangkap: 0    -> RECALL 0%\n#\n# Akurasi 99% terdengar hebat.\n# Modelnya sama sekali tidak berguna.\n\n# precision = dari yang ditebak spam, berapa benar spam\n# recall    = dari spam yang ADA, berapa tertangkap',
      penjelasan: `
Ini jebakan penilaian yang paling sering memakan korban, dan ia muncul setiap kali datanya **tidak seimbang**.

Perhatikan bahwa model bodoh itu **tidak melakukan apa pun** — ia menjawab hal yang sama untuk setiap masukan. Namun akurasinya **99 persen**, angka yang di laporan mana pun akan terlihat sangat baik.

Yang gagal ditangkap akurasi: dari 10 spam yang ada, **tidak satu pun tertangkap**. Bagi pengguna, filter spam itu **sama saja dengan tidak ada**.

**Recall** langsung membongkarnya: 0 dari 10, atau **0 persen**.

Sekarang memilih mana yang diutamakan, dan ini bergantung pada **akibat kesalahannya**:

**Deteksi penyakit** — mengutamakan **recall**. Melewatkan pasien yang benar-benar sakit berakibat fatal, sementara salah alarm cuma berujung pemeriksaan tambahan. Lebih baik memeriksa sepuluh orang sehat daripada melewatkan satu yang sakit.

**Filter spam** — mengutamakan **precision**. Email penting yang salah masuk folder spam bisa membuat orang kehilangan tawaran kerja. Kebalikannya, satu spam yang lolos ke kotak masuk cuma menjengkelkan sebentar.

Perhatikan bahwa keduanya **saling menekan**. Menaikkan recall berarti menebak positif lebih longgar, yang menurunkan precision. Menaikkan precision berarti menebak lebih hati-hati, yang menurunkan recall.

**F1-score** menggabungkan keduanya lewat rata-rata harmonik. Rata-rata harmonik dipakai — bukan rata-rata biasa — karena ia **menghukum ketimpangan**. Precision 100% dengan recall 0% menghasilkan F1 **nol**, bukan 50%.

Jadi F1 tidak bisa dibohongi oleh model yang unggul di satu sisi tetapi gagal di sisi lain.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Klasifikasi & Clustering dari nol
# ============================================
import math
import random
from collections import Counter

# ============================================
# 1. NAIVE BAYES: klasifikasi teks (deteksi spam)
# ============================================
LATIH = [
    ("menang hadiah undian klik sekarang",     "spam"),
    ("gratis promo diskon klik link",          "spam"),
    ("hadiah gratis menang sekarang",          "spam"),
    ("jadwal kuliah minggu depan",             "ham"),
    ("laporan tugas basis data",               "ham"),
    ("rapat kelompok besok pagi",              "ham"),
    ("kuliah pengganti hari sabtu",            "ham"),
]

def latih_nb(data, alpha=1.0):
    """alpha = Laplace smoothing, mencegah peluang NOL."""
    kelas = Counter(k for _, k in data)
    kata_per_kelas = {k: Counter() for k in kelas}
    for teks, k in data:
        kata_per_kelas[k].update(teks.split())

    kosakata = set()
    for c in kata_per_kelas.values():
        kosakata |= set(c)

    return kelas, kata_per_kelas, kosakata, alpha


def prediksi_nb(teks, model):
    kelas, kata_per_kelas, kosakata, alpha = model
    total = sum(kelas.values())
    skor = {}

    for k in kelas:
        # Pakai LOG supaya perkalian peluang kecil tidak jadi nol
        log_p = math.log(kelas[k] / total)
        total_kata = sum(kata_per_kelas[k].values())
        for kata in teks.split():
            jumlah = kata_per_kelas[k][kata]
            # Laplace: +alpha di atas, +alpha*|V| di bawah
            p = (jumlah + alpha) / (total_kata + alpha * len(kosakata))
            log_p += math.log(p)
        skor[k] = log_p

    return max(skor, key=skor.get), skor


model = latih_nb(LATIH)
print("--- NAIVE BAYES: deteksi spam ---")
UJI = [
    "gratis hadiah klik",
    "jadwal rapat kuliah",
    "menang undian besok",
]
for teks in UJI:
    hasil, skor = prediksi_nb(teks, model)
    print("  '" + teks + "'")
    print("      -> " + hasil.upper() +
          "   (log spam " + format(skor["spam"], ".2f") +
          ", ham " + format(skor["ham"], ".2f") + ")")

print("")
print("  Catatan: dipakai LOG peluang, bukan perkalian langsung.")
print("  Mengalikan puluhan peluang kecil membuat hasilnya")
print("  membulat jadi NOL di komputer -- disebut underflow.")
print("  Menjumlahkan log menghindarinya tanpa mengubah urutan.")


# ============================================
# 2. ENTROPY & INFORMATION GAIN (Decision Tree)
# ============================================
DATA_CUACA = [
    # cuaca,   suhu,    angin,  main?
    ("cerah",  "panas", "tidak", "tidak"),
    ("cerah",  "panas", "ya",    "tidak"),
    ("mendung","panas", "tidak", "ya"),
    ("hujan",  "sejuk", "tidak", "ya"),
    ("hujan",  "dingin","tidak", "ya"),
    ("hujan",  "dingin","ya",    "tidak"),
    ("mendung","dingin","ya",    "ya"),
    ("cerah",  "sejuk", "tidak", "tidak"),
    ("cerah",  "dingin","tidak", "ya"),
    ("hujan",  "sejuk", "tidak", "ya"),
]

def entropy(label):
    n = len(label)
    if n == 0:
        return 0.0
    hitung = Counter(label)
    return -sum((c / n) * math.log2(c / n) for c in hitung.values())

def info_gain(data, kolom):
    label_semua = [b[-1] for b in data]
    dasar = entropy(label_semua)
    n = len(data)

    nilai = {b[kolom] for b in data}
    sesudah = 0.0
    for v in nilai:
        bagian = [b for b in data if b[kolom] == v]
        sesudah += (len(bagian) / n) * entropy([b[-1] for b in bagian])
    return dasar - sesudah

print("")
print("--- DECISION TREE: memilih fitur pemisah terbaik ---")
NAMA_KOLOM = ["cuaca", "suhu", "angin"]
dasar = entropy([b[-1] for b in DATA_CUACA])
print("  entropy awal: " + format(dasar, ".4f"))
print("")
for i, nama in enumerate(NAMA_KOLOM):
    g = info_gain(DATA_CUACA, i)
    print("  gain(" + nama.ljust(6) + ") = " + format(g, ".4f"))

terbaik = max(range(3), key=lambda i: info_gain(DATA_CUACA, i))
print("")
print("  -> fitur pemisah terbaik: " + NAMA_KOLOM[terbaik])
print("     (gain tertinggi = paling banyak mengurangi ketidakteraturan)")


# ============================================
# 3. K-MEANS: clustering
# ============================================
def kmeans(titik, k, seed=0, maks=100):
    r = random.Random(seed)
    pusat = r.sample(titik, k)

    for putaran in range(maks):
        kelompok = [[] for _ in range(k)]
        for t in titik:
            jarak = [math.dist(t, p) for p in pusat]
            kelompok[jarak.index(min(jarak))].append(t)

        pusat_baru = []
        for i, g in enumerate(kelompok):
            if g:
                pusat_baru.append((sum(x for x, _ in g) / len(g),
                                   sum(y for _, y in g) / len(g)))
            else:
                pusat_baru.append(pusat[i])

        if pusat_baru == pusat:
            return pusat, kelompok, putaran + 1
        pusat = pusat_baru

    return pusat, kelompok, maks


TITIK = [(1,1),(1.5,2),(2,1.5),(1.2,1.8),
         (8,8),(9,8.5),(8.5,9),(9.2,8.2),
         (1,8),(1.5,8.5),(2,9)]

def hitung_wcss(pusat, kelompok):
    """Total jarak kuadrat tiap titik ke pusat kelompoknya."""
    return sum(math.dist(t, p) ** 2
               for p, g in zip(pusat, kelompok) for t in g)


# ---------- Pusat awal MENENTUKAN hasil ----------
print("")
print("--- K-MEANS k=3: hasilnya bergantung PUSAT AWAL ---")
print("  benih   WCSS    ukuran kelompok")
hasil_per_benih = []
for benih in range(6):
    p, g, _ = kmeans(TITIK, 3, seed=benih)
    w = hitung_wcss(p, g)
    hasil_per_benih.append((w, benih, p, g))
    print("  " + str(benih).rjust(5) + format(w, "9.2f") + "    " +
          str(sorted(len(x) for x in g)))

print("")
print("  Data yang SAMA, algoritma yang SAMA, hasil BERBEDA.")
print("  Sebagian benih memecah satu kelompok alami jadi dua,")
print("  lalu menggabungkan dua kelompok lain jadi satu.")

# Praktik baku: jalankan beberapa kali, ambil WCSS TERKECIL
terbaik = min(hasil_per_benih)
w, benih, pusat, kelompok = terbaik
print("")
print("--- ambil yang TERBAIK (WCSS terkecil, benih " +
      str(benih) + ") ---")
for i, (p, g) in enumerate(zip(pusat, kelompok)):
    print("  kelompok " + str(i) + "  pusat (" +
          format(p[0], ".2f") + ", " + format(p[1], ".2f") + ")" +
          "  anggota " + str(len(g)))


# ---------- Metode Elbow: menentukan k ----------
def wcss_terbaik(titik, k, percobaan=10):
    """Jalankan beberapa benih, ambil yang terkecil.
       Tanpa ini, grafik Elbow jadi kacau karena sebagian
       benih terjebak di pengelompokan yang buruk."""
    return min(hitung_wcss(*kmeans(titik, k, seed=s)[:2])
               for s in range(percobaan))

print("")
print("--- metode Elbow: k berapa yang masuk akal? ---")
print("  k    WCSS      penurunan")
sebelum = None
for k in range(1, 6):
    w = wcss_terbaik(TITIK, k)
    turun = "-" if sebelum is None else format(sebelum - w, ".2f")
    tanda = ""
    if sebelum is not None and sebelum - w < 5:
        tanda = "   <- penurunan mulai kecil"
    print("  " + str(k) + format(w, "9.2f") + "  " +
          str(turun).rjust(9) + tanda)
    sebelum = w

print("")
print("  Penurunan besar sampai k=3, lalu mengecil tajam.")
print("  Itulah SIKU-nya: k=3 adalah pilihan yang masuk akal,")
print("  dan memang datanya sengaja dibuat 3 gerombol.")


# ============================================
# 4. Mengukur klasifikasi: akurasi menyesatkan
# ============================================
print("")
print("--- kenapa akurasi saja menyesatkan ---")

def ukur(sebenarnya, tebakan, positif="spam"):
    tp = sum(1 for a, b in zip(sebenarnya, tebakan)
             if a == positif and b == positif)
    fp = sum(1 for a, b in zip(sebenarnya, tebakan)
             if a != positif and b == positif)
    fn = sum(1 for a, b in zip(sebenarnya, tebakan)
             if a == positif and b != positif)
    benar = sum(1 for a, b in zip(sebenarnya, tebakan) if a == b)

    akurasi = benar / len(sebenarnya)
    precision = tp / (tp + fp) if tp + fp else 0.0
    recall = tp / (tp + fn) if tp + fn else 0.0
    f1 = (2 * precision * recall / (precision + recall)
          if precision + recall else 0.0)
    return akurasi, precision, recall, f1


# 1000 email: 990 ham, 10 spam
sebenarnya = ["ham"] * 990 + ["spam"] * 10

MODEL = [
    ("selalu jawab 'ham'", ["ham"] * 1000),
    ("tangkap 8 spam, 5 salah alarm",
     ["ham"] * 985 + ["spam"] * 5 + ["spam"] * 8 + ["ham"] * 2),
]

print("  model                            akur  prec   rec    F1")
for nama, tebakan in MODEL:
    a, p, r, f = ukur(sebenarnya, tebakan)
    print("  " + nama.ljust(32) +
          format(a, ".2f") + "  " + format(p, ".2f") + "  " +
          format(r, ".2f") + "  " + format(f, ".2f"))

print("")
print("  Model pertama TIDAK MELAKUKAN APA PUN, tapi akurasinya")
print("  99%. Recall-nya 0% membongkarnya: dari 10 spam yang ada,")
print("  tidak satu pun tertangkap.")
print("")
print("  F1 memakai rata-rata HARMONIK, bukan biasa, karena ia")
print("  menghukum ketimpangan: precision 100% dengan recall 0%")
print("  menghasilkan F1 NOL, bukan 50%.")`
  },

  output: `--- NAIVE BAYES: deteksi spam ---
  'gratis hadiah klik'
      -> SPAM   (log spam -8.46, ham -11.63)
  'jadwal rapat kuliah'
      -> HAM   (log spam -11.76, ham -9.14)
  'menang undian besok'
      -> SPAM   (log spam -9.97, ham -10.93)

  Catatan: dipakai LOG peluang, bukan perkalian langsung.
  Mengalikan puluhan peluang kecil membuat hasilnya
  membulat jadi NOL di komputer -- disebut underflow.
  Menjumlahkan log menghindarinya tanpa mengubah urutan.

--- DECISION TREE: memilih fitur pemisah terbaik ---
  entropy awal: 0.9710

  gain(cuaca ) = 0.3219
  gain(suhu  ) = 0.0955
  gain(angin ) = 0.0913

  -> fitur pemisah terbaik: cuaca
     (gain tertinggi = paling banyak mengurangi ketidakteraturan)

--- K-MEANS k=3: hasilnya bergantung PUSAT AWAL ---
  benih   WCSS    ukuran kelompok
      0     3.57    [3, 4, 4]
      1    91.39    [2, 2, 7]
      2    91.15    [1, 3, 7]
      3     3.57    [3, 4, 4]
      4     3.57    [3, 4, 4]
      5    84.94    [1, 3, 7]

  Data yang SAMA, algoritma yang SAMA, hasil BERBEDA.
  Sebagian benih memecah satu kelompok alami jadi dua,
  lalu menggabungkan dua kelompok lain jadi satu.

--- ambil yang TERBAIK (WCSS terkecil, benih 0) ---
  kelompok 0  pusat (8.68, 8.43)  anggota 4
  kelompok 1  pusat (1.50, 8.50)  anggota 3
  kelompok 2  pusat (1.43, 1.57)  anggota 4

--- metode Elbow: k berapa yang masuk akal? ---
  k    WCSS      penurunan
  1   256.76          -
  2    85.79     170.97
  3     3.57      82.22
  4     2.72       0.85   <- penurunan mulai kecil
  5     2.04       0.68   <- penurunan mulai kecil

  Penurunan besar sampai k=3, lalu mengecil tajam.
  Itulah SIKU-nya: k=3 adalah pilihan yang masuk akal,
  dan memang datanya sengaja dibuat 3 gerombol.

--- kenapa akurasi saja menyesatkan ---
  model                            akur  prec   rec    F1
  selalu jawab 'ham'              0.99  0.00  0.00  0.00
  tangkap 8 spam, 5 salah alarm   0.99  0.62  0.80  0.70

  Model pertama TIDAK MELAKUKAN APA PUN, tapi akurasinya
  99%. Recall-nya 0% membongkarnya: dari 10 spam yang ada,
  tidak satu pun tertangkap.

  F1 memakai rata-rata HARMONIK, bukan biasa, karena ia
  menghukum ketimpangan: precision 100% dengan recall 0%
  menghasilkan F1 NOL, bukan 50%.`,

  proyek: [
    {
      nama: 'Klasifikasi bunga iris (praktikum Kecerdasan Buatan)',
      isi: `Praktikum ini mengklasifikasikan dataset iris (150 bunga, 4 ukuran kelopak, 3 spesies). Alurnya sudah benar di bagian dasar: label teks diubah menjadi angka dengan \`LabelEncoder\`, data dibagi 80:20 dengan \`random_state=42\` supaya pembagiannya bisa diulang, lalu hasilnya dibaca lewat confusion matrix, bukan hanya angka akurasi.

Dua langkah lanjutan layak dicatat. Data ujinya juga dipakai sebagai \`validation_data\` saat pelatihan. Selama hanya dipantau, hal ini tidak masalah, tetapi begitu kurvanya dipakai untuk memilih jumlah epoch atau ukuran jaringan, data uji tidak lagi netral, sehingga perlu potongan validasi tersendiri. Lalu jaringannya berlapis 1000, 500, dan 300 neuron untuk hanya 4 fitur dan 120 data latih, jauh lebih besar dari yang dibutuhkan. Membandingkannya dengan model sederhana seperti Naive Bayes atau decision tree akan menunjukkan apakah ukuran sebesar itu memberi manfaat. Dengan 30 data uji, setiap satu salah tebak mengubah akurasi sekitar 3,3 poin.`
    },
    {
      nama: 'Pola pembelian game Steam (artikel kelompok)',
      isi: `Artikel FP-Growth mencatat bahwa jumlah judul per pengguna sangat bervariasi, dari 1 sampai 1.075, sehingga ada segmen pemain kasual dan segmen kolektor. Pengelompokan itu hanya diamati, belum dihitung. Langkah lanjutan yang wajar adalah clustering seperti K-Means pada jumlah dan ragam judul per pengguna, lalu menambang aturan asosiasi per segmen.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menilai model klasifikasi hanya dari akurasinya.',
      kenapa: 'Pada data tidak seimbang, model yang selalu menjawab kelas mayoritas bisa mencapai akurasi sangat tinggi tanpa melakukan apa pun. Dengan 990 ham dan 10 spam, menjawab ham untuk semuanya memberi akurasi 99 persen sementara tidak satu pun spam tertangkap.',
      benar: 'Laporkan precision, recall, dan F1 bersama akurasi. Pilih mana yang diutamakan berdasarkan akibat kesalahannya.'
    },
    {
      salah: 'Mengalikan peluang langsung pada Naive Bayes tanpa memakai logaritma.',
      kenapa: 'Mengalikan puluhan peluang yang masing-masing kecil menghasilkan angka yang terlalu kecil untuk diwakili komputer, sehingga membulat menjadi nol. Semua kelas mendapat skor nol dan model tidak bisa memutuskan apa pun. Ini disebut underflow.',
      benar: 'Jumlahkan logaritma peluangnya. Urutan besar-kecilnya tidak berubah, dan angkanya tetap dalam jangkauan yang aman.'
    },
    {
      salah: 'Melupakan Laplace smoothing pada Naive Bayes.',
      kenapa: 'Satu kata yang tidak pernah muncul di data latih untuk suatu kelas membuat peluangnya nol, dan karena rumusnya perkalian, seluruh hasilnya menjadi nol berapa pun bukti lainnya. Satu kata asing bisa membatalkan puluhan kata yang jelas menunjukkan kelasnya.',
      benar: 'Tambahkan satu ke setiap hitungan dan sesuaikan penyebutnya. Tidak ada peluang yang benar-benar nol lagi.'
    },
    {
      salah: 'Menjalankan K-Means tanpa menormalisasi data lebih dulu.',
      kenapa: 'K-Means menghitung jarak, sehingga kolom berskala besar mendominasi dan kolom berskala kecil praktis tidak berpengaruh. Kelompok yang terbentuk sebenarnya cuma mencerminkan satu kolom, meski kamu memberinya lima kolom.',
      benar: 'Normalisasi seluruh kolom numerik sebelum menjalankan K-Means, sesuai yang dibahas di topik pre-processing.'
    },
    {
      salah: 'Menganggap hasil K-Means selalu sama setiap kali dijalankan.',
      kenapa: 'Pusat awal dipilih acak, sehingga hasil akhirnya bisa berbeda antar-jalan dan kadang terjebak di pengelompokan yang buruk. Laporan yang dibuat dari satu kali jalan bisa tidak bisa diulang oleh orang lain.',
      benar: 'Jalankan beberapa kali dengan benih berbeda lalu pilih yang WCSS-nya terkecil, atau pakai K-Means++ untuk pemilihan pusat awal yang lebih baik.'
    },
    {
      salah: 'Membiarkan Decision Tree tumbuh penuh tanpa pembatasan.',
      kenapa: 'Pohon akan terus memecah sampai setiap daun berisi satu data, sehingga ia menghafal data latih termasuk deraunya. Akurasi pada data latih mendekati sempurna, tetapi pada data baru jauh lebih buruk. Inilah overfitting.',
      benar: 'Batasi kedalaman pohon atau jumlah minimum data per daun, dan lakukan pruning. Nilai selalu dengan data uji yang terpisah.'
    }
  ],

  analogi: `Bayangkan dua tugas berbeda di sebuah perpustakaan.

**Klasifikasi** adalah: *"ini seribu buku yang sudah diberi label genre. Pelajari polanya, lalu beri label pada buku baru."* Kamu punya **jawaban** untuk belajar.

**Clustering** adalah: *"ini seribu buku tanpa label apa pun. Kelompokkan yang mirip."* Tidak ada jawaban benar — dan dua orang bisa mengelompokkannya secara berbeda, keduanya masuk akal.

**Naive Bayes** adalah petugas yang menebak genre dari **kata-kata di judulnya**. Ia menghitung: *"kata 'pembunuhan' muncul di 80% buku misteri, tapi cuma 2% buku masak"*.

Kata **"naive"** berarti ia menganggap **setiap kata berdiri sendiri** — seolah kemunculan kata "pembunuhan" sama sekali tidak berhubungan dengan kata "detektif". Jelas salah. Tetapi anehnya, tebakannya tetap sering benar.

**Decision Tree** adalah petugas yang menyusun **pohon pertanyaan**: *"tebal atau tipis? Kalau tebal, ada gambar atau tidak?"* Ia memilih pertanyaan yang **paling banyak memisahkan** buku di tiap langkah.

Keunggulannya: kamu bisa **membaca alasannya**. Bandingkan dengan jaringan syaraf yang jawabannya cuma sederet angka.

Dan kelemahannya: kalau dibiarkan, ia akan terus bertanya sampai **setiap buku punya jalur pertanyaannya sendiri** — hafal seluruh rak, tetapi tidak belajar apa pun yang bisa dipakai untuk buku baru.

**K-Means** adalah: *"tebar tiga keranjang di ruangan, masukkan tiap buku ke keranjang terdekat, lalu geser keranjangnya ke tengah isinya. Ulangi."*

Dan tiga hal yang perlu disadari:

- **Angka tiga itu kamu yang tentukan.** Keranjangnya tidak akan protes kalau seharusnya lima.
- **Di mana keranjang ditaruh pertama kali menentukan hasilnya.** Tebar ulang, kelompoknya bisa berbeda.
- Kalau **satu ukuran dinilai dalam sentimeter dan yang lain dalam kilometer**, maka posisi keranjang praktis cuma ditentukan yang kilometer.

Terakhir, **akurasi yang menipu**: dokter yang mendiagnosis *"kamu sehat"* kepada **setiap** pasien akan benar 99% dari waktu — karena kebanyakan orang memang sehat.

Dan ia **tidak pernah menyelamatkan satu nyawa pun.**`,

  latihan: [
    'Jelaskan perbedaan klasifikasi dan clustering dari segi ketersediaan label, dan jelaskan akibatnya pada cara menilai hasilnya.',
    'Jelaskan apa yang dimaksud naive pada Naive Bayes, kenapa asumsinya hampir selalu salah, dan kenapa ia tetap bekerja baik untuk teks.',
    'Hitung entropy untuk himpunan label yang berisi 6 ya dan 4 tidak. Lalu hitung information gain kalau dipisah menjadi dua bagian: 4 ya 0 tidak, dan 2 ya 4 tidak.',
    'Jelaskan tiga hal yang harus disadari saat memakai K-Means, dan bagaimana metode Elbow membantu salah satunya.',
    'Untuk 1000 email dengan 20 spam, sebuah model menebak 15 email sebagai spam dan 12 di antaranya benar. Hitung akurasi, precision, recall, dan F1.',
    'Tentukan mana yang lebih penting, precision atau recall, untuk: deteksi kanker, filter spam, dan rekomendasi film. Jelaskan alasannya masing-masing.'
  ],
  kunci: [
    {
      petunjuk: 'Ada kunci jawabannya atau tidak?',
      jawab: `**Klasifikasi** punya label: setiap data latih sudah tertulis jawabannya. **Clustering** tidak punya. Programnya mencari kelompok sendiri.

**Akibatnya pada penilaian:**

- Klasifikasi: bandingkan tebakan dengan jawaban yang benar. Hasilnya akurasi, precision, dan recall.
- Clustering: tidak ada jawaban yang benar. Yang bisa diukur hanya bentuk kelompoknya, misalnya **silhouette**, atau penilaian orang: "apakah kelompok ini masuk akal dan bisa dipakai?"

Karena itu dua orang bisa mendapat pengelompokan berbeda dari data yang sama, dan keduanya tidak salah.`
    },
    {
      petunjuk: 'Naive berarti menganggap setiap fitur tidak saling memengaruhi.',
      jawab: `**Naive** merujuk pada anggapan bahwa semua fitur **saling bebas** kalau kelasnya sudah diketahui.

**Kenapa hampir selalu salah:** di email spam, kata "hadiah" dan "menang" sering muncul bersama. Menganggap keduanya bebas berarti menghitung bukti yang sama dua kali.

**Kenapa tetap bekerja untuk teks:** yang dibutuhkan hanya **kelas mana yang lebih besar**, bukan peluangnya yang tepat. Bukti yang terhitung dua kali membuat peluang spam menjadi 0,9999 padahal seharusnya 0,95. Keputusannya tetap sama: spam.

Selain itu, ia hanya menghitung kata satu per satu, sehingga data yang sedikit pun sudah cukup.

Akibatnya: jangan percaya **angka peluangnya**. Percayai urutannya.`
    },
    {
      petunjuk: 'Hitung entropy awal, lalu kurangi dengan rata-rata berbobot entropy kedua bagian.',
      bahasa: 'python',
      kode: `from math import log2

def entropy(*jumlah):
    n = sum(jumlah)
    return sum(-j / n * log2(j / n) for j in jumlah if j)

awal, kiri, kanan = entropy(6, 4), entropy(4, 0), entropy(2, 4)
sesudah = 4 / 10 * kiri + 6 / 10 * kanan
print(f"awal {awal:.4f}, kiri {kiri:.4f}, kanan {kanan:.4f}")
print(f"sesudah {sesudah:.4f}, gain {awal - sesudah:.4f}")`,
      keluaran: `awal 0.9710, kiri 0.0000, kanan 0.9183
sesudah 0.5510, gain 0.4200`,
      catatan: `Dengan tangan: −0,6 log₂ 0,6 − 0,4 log₂ 0,4 = 0,442 + 0,529 = **0,971**.

Bagian kiri berisi satu kelas saja, jadi entropinya nol: tidak ada keraguan sama sekali. Bagian kanan masih tercampur.

**Bobotnya jangan lupa.** Bagian kanan berisi 6 dari 10 data, jadi pengaruhnya 0,6.`
    },
    {
      petunjuk: 'Satu tentang banyaknya kelompok, satu tentang titik awal, satu tentang bentuknya.',
      jawab: `1. **k harus ditentukan lebih dulu.** Algoritmanya tidak tahu berapa kelompok yang wajar.
2. **Hasilnya bergantung pada titik awal.** Jalankan beberapa kali, lalu ambil yang jumlah kuadrat jaraknya paling kecil.
3. **Ia menyukai kelompok yang bulat dan berukuran mirip.** Bentuk panjang atau cincin akan terpotong. Karena menghitung jarak, skalanya juga harus disamakan dulu.

**Metode Elbow** membantu yang pertama. Jalankan untuk k = 1, 2, 3, dan seterusnya, lalu gambar jumlah kuadrat jaraknya. Garisnya selalu turun. Cari titik di mana penurunannya tiba-tiba melandai, seperti siku.

Kelemahannya: sikunya sering tidak jelas. Bandingkan dengan silhouette, dan dengan apa yang masuk akal untuk dipakai.`
    },
    {
      petunjuk: 'Susun dulu keempat angkanya: spam yang tertangkap, yang terlewat, salah tuduh, dan sisanya.',
      jawab: `| | Ditebak spam | Ditebak bukan |
|---|---|---|
| **Spam** (20) | 12 | 8 |
| **Bukan** (980) | 3 | 977 |

- **Akurasi** = (12 + 977) / 1000 = **98,9%**
- **Precision** = 12 / 15 = **80%**
- **Recall** = 12 / 20 = **60%**
- **F1** = 2 × 0,8 × 0,6 / (0,8 + 0,6) = **68,6%**

Akurasinya hampir sempurna, padahal 4 dari 10 spam lolos. Model yang selalu menjawab "bukan spam" pun mendapat akurasi 98 persen. Jadi untuk data yang timpang, lihat precision dan recall.`
    },
    {
      petunjuk: 'Tanyakan: kesalahan mana yang lebih mahal, salah menuduh atau melewatkan?',
      jawab: `| Kasus | Lebih penting | Alasan |
|---|---|---|
| Deteksi kanker | **recall** | melewatkan pasien sakit bisa berakibat kematian, sedangkan salah tuduh bisa diperiksa ulang |
| Filter spam | **precision** | surat panggilan kerja yang masuk folder spam lebih merugikan daripada satu spam yang lolos |
| Rekomendasi film | **precision** | hanya beberapa yang ditampilkan, jadi sebaiknya cocok semua. Film bagus yang terlewat tidak disadari siapa pun |

Keduanya biasanya saling tarik. Menurunkan ambang menaikkan recall dan menurunkan precision. Jadi pilihannya ditentukan oleh **biaya kesalahannya**, bukan oleh algoritmanya.`
    }
  ]
});

TOPICS.push({
  id: 'dm-klaster-lanjut',
  judul: 'DBSCAN, Klaster Hierarki & Silhouette',
  kategori: 'data-mining',
  tag: [
    'DBSCAN',
    'hierarchical clustering',
    'dendrogram',
    'silhouette',
    'eps',
    'minPts',
    'linkage',
    'noise'
  ],
  ringkas: 'Mengelompokkan data tanpa harus menebak jumlah kelompoknya, dan mengukur apakah hasilnya masuk akal.',
  fungsi: `**Menutup tiga kelemahan K-Means.**

K-Means meminta jumlah kelompok di awal, menganggap kelompok berbentuk bulat, dan memaksa setiap data masuk ke suatu kelompok. Data nyata sering melanggar ketiganya.

Terpakai di:

- **Peta kejadian** — menemukan titik rawan kecelakaan yang bentuknya memanjang mengikuti jalan
- **Deteksi keanehan** — transaksi yang tidak mirip dengan siapa pun ditandai sebagai derau
- **Biologi** — pohon kekerabatan
- **Segmentasi pelanggan** — melihat kelompok besar dan anak kelompoknya sekaligus`,
  feynman: {
    inti: `Lihat kerumunan orang di lapangan dari atas.

**DBSCAN**: berdirilah di satu orang. Kalau di sekitarnya ada cukup banyak orang dalam jarak satu lengan, itu kerumunan. Lanjutkan ke tetangganya, lalu tetangganya lagi. Orang yang berdiri sendirian di pinggir bukan anggota kerumunan mana pun. Bentuk kerumunannya bebas.

**Hierarki**: mulai dengan semua orang sendirian. Gandengkan dua yang paling dekat, terus begitu sampai semuanya bergandengan. Urutan bergandengannya dicatat menjadi **pohon keluarga**.

**Silhouette**: tanya setiap orang, "Kamu lebih dekat dengan temanmu, atau dengan kelompok sebelah?"`,
    istilah: [
      {
        awam: 'sejauh satu lengan',
        teknis: 'eps'
      },
      {
        awam: 'cukup banyak orang',
        teknis: 'minPts'
      },
      {
        awam: 'orang di tengah kerumunan',
        teknis: 'core point'
      },
      {
        awam: 'orang yang berdiri sendirian',
        teknis: 'noise'
      },
      {
        awam: 'pohon urutan bergandengan',
        teknis: 'dendrogram'
      },
      {
        awam: '"betah di kelompokmu?"',
        teknis: 'silhouette'
      }
    ],
    uji: [
      'Kenapa DBSCAN tidak membutuhkan nilai k?',
      'Apa arti silhouette yang mendekati −1?',
      'Kapan K-Means tetap lebih baik daripada DBSCAN?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa memilih metode pengelompokan yang cocok dengan bentuk data, dan membela pilihanmu dengan angka.',
    alat: [
      'Python 3, tanpa pustaka tambahan',
      'scikit-learn untuk data besar (opsional)'
    ],
    langkah: [
      {
        judul: 'Gambar datanya dulu',
        isi: 'Kalau datanya dua kolom, gambar titik-titiknya. Bentuk kelompok sering langsung terlihat, dan itu menentukan metodenya.'
      },
      {
        judul: 'Samakan skalanya',
        isi: 'Semua metode di sini memakai jarak. Kolom gaji dalam jutaan akan menenggelamkan kolom umur.'
      },
      {
        judul: 'Tentukan minPts dan eps',
        isi: 'Pegangan awal minPts: dua kali jumlah kolom. Untuk eps, urutkan jarak tiap titik ke tetangga ke-minPts, lalu cari tekukannya.'
      },
      {
        judul: 'Jalankan DBSCAN',
        isi: 'Lihat jumlah kelompok **dan** jumlah derau. Derau di atas separuh berarti eps terlalu kecil.'
      },
      {
        judul: 'Bandingkan dengan hierarki',
        isi: 'Gabungkan dengan single linkage, lalu lihat jarak penggabungannya. Lompatan besar menandai tempat memotong pohon.'
      },
      {
        judul: 'Ukur dengan silhouette',
        isi: 'Hitung untuk beberapa pilihan. Lalu tanyakan: apakah kelompoknya masuk akal bagi orang yang paham datanya?'
      }
    ],
    cek: [
      'Kamu bisa menjelaskan pilihan eps dengan alasan, bukan coba-coba',
      'Titik terpencil ditandai sebagai derau',
      'Kamu tahu kapan nilai silhouette tinggi justru menyesatkan'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**DBSCAN**

Dua pengaturan: **eps** (radius) dan **minPts** (jumlah minimal, termasuk dirinya sendiri).

| Jenis titik | Syarat |
|---|---|
| Core | punya minimal minPts titik dalam radius eps |
| Border | bukan core, tetapi berada di radius sebuah core |
| Noise | bukan keduanya |

Kelompok tumbuh dari satu core ke core lain yang bisa dijangkau. Kelemahannya: satu nilai eps dipakai untuk semua. Kalau ada kelompok yang rapat dan ada yang renggang, salah satunya akan rusak. **HDBSCAN** dibuat untuk mengatasi itu.

**Klaster hierarki (agglomerative)**

Mulai dari setiap titik sendirian, lalu gabungkan dua kelompok terdekat berulang kali. "Terdekat" bisa diartikan berbeda:

| Linkage | Jarak antarkelompok | Sifat |
|---|---|---|
| Single | dua titik terdekat | mengikuti bentuk panjang, mudah merantai |
| Complete | dua titik terjauh | kelompok padat dan bulat |
| Average | rata-rata semua pasangan | jalan tengah |
| Ward | kenaikan keragaman paling kecil | mirip K-Means |

Hasilnya **dendrogram**. Kamu memotongnya di ketinggian tertentu untuk mendapat jumlah kelompok. Biayanya besar: memori O(n²), jadi berat di atas puluhan ribu data.

**Silhouette**

Untuk satu titik: \`a\` adalah rata-rata jarak ke teman sekelompok, \`b\` rata-rata jarak ke kelompok lain terdekat.

\`s = (b − a) / max(a, b)\`

- mendekati **1**: sangat betah
- sekitar **0**: di perbatasan
- **negatif**: mungkin salah kelompok

Silhouette menyukai kelompok yang bulat dan padat. Untuk bentuk cincin atau bulan sabit, jawaban yang **benar** bisa mendapat nilai lebih **rendah**. Contoh kode di bawah memperlihatkannya.

**Memilih metode**

| Keadaan | Pilihan |
|---|---|
| Data besar, bentuk bulat, k diketahui | K-Means |
| Bentuk bebas, ada pencilan | DBSCAN |
| Data kecil, ingin melihat tingkatannya | Hierarki |`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `if len(tetangga) >= min_pts:      # hanya titik CORE yang meneruskan
    antre.extend(tetangga)`,
      penjelasan: `Inilah inti DBSCAN. Titik pinggir **ikut masuk** kelompok, tetapi tidak meneruskan pertumbuhan.

Tanpa syarat ini, satu titik derau yang kebetulan berada di antara dua kelompok akan menjadi jembatan, dan keduanya menyatu.

Bandingkan dengan single linkage pada klaster hierarki, yang tidak punya syarat seperti ini. Karena itu ia terkenal suka **merantai**.`
    },
    {
      bahasa: 'python',
      kode: `def silhouette(a, b):
    return round((b - a) / max(a, b), 2)

print("di tengah kelompok:", silhouette(1.0, 9.0))
print("di perbatasan     :", silhouette(5.0, 5.2))
print("salah kelompok    :", silhouette(8.0, 2.0))`,
      penjelasan: `Pembagian dengan \`max(a, b)\` membuat nilainya selalu di antara −1 dan 1, apa pun satuan datanya. Jarak dalam meter atau kilometer menghasilkan angka yang sama.

Nilai seluruh pengelompokan adalah rata-rata semua titik. Tetapi jangan berhenti di rata-rata: kelompok kecil yang buruk bisa tersembunyi di balik kelompok besar yang bagus. Lihat juga nilai per kelompok.`
    }
  ],
  kode: {
    python: String.raw`import math
import random

random.seed(7)
def cincin(jari, n, goyang):
    return [((jari + random.uniform(-goyang, goyang)) * math.cos(2 * math.pi * i / n),
             (jari + random.uniform(-goyang, goyang)) * math.sin(2 * math.pi * i / n)) for i in range(n)]

# Gumpalan di tengah, cincin mengelilinginya, dan dua titik nyasar
data = cincin(0.6, 20, 0.4) + cincin(5, 60, 0.2) + [(9, 9), (-9, 8)]
asli = [0] * 20 + [1] * 60 + [-1, -1]
jarak = lambda p, q: math.dist(p, q)

def dbscan(data, eps, min_pts):
    label, k = [None] * len(data), -1
    dekat = lambda i: [j for j in range(len(data)) if jarak(data[i], data[j]) <= eps]
    for i in range(len(data)):
        if label[i] is not None:
            continue
        t = dekat(i)
        if len(t) < min_pts:
            label[i] = -1                     # sementara dianggap derau
            continue
        k += 1
        label[i], antre = k, list(t)
        while antre:
            j = antre.pop()
            if label[j] == -1:
                label[j] = k                  # ternyata titik pinggir
            if label[j] is not None:
                continue
            label[j] = k
            tj = dekat(j)
            if len(tj) >= min_pts:            # hanya core yang meneruskan
                antre.extend(tj)
    return label

def kmeans(data, k):
    pusat = [data[0], data[40]][:k]
    for _ in range(50):
        label = [min(range(k), key=lambda c: jarak(p, pusat[c])) for p in data]
        for c in range(k):
            a = [p for p, l in zip(data, label) if l == c]
            pusat[c] = (sum(p[0] for p in a) / len(a), sum(p[1] for p in a) / len(a))
    return label

def hierarki(data, k):
    """Single linkage; kembalikan label dan jarak tiap penggabungan."""
    kel, langkah = [[i] for i in range(len(data))], []
    d = [[jarak(p, q) for q in data] for p in data]
    while len(kel) > k:
        x, y, m = min(((x, y, min(d[i][j] for i in kel[x] for j in kel[y]))
                       for x in range(len(kel)) for y in range(x)), key=lambda t: t[2])
        kel[y] += kel.pop(x)
        langkah.append(m)
    label = [0] * len(data)
    for c, anggota in enumerate(sorted(kel, key=min)):
        for i in anggota:
            label[i] = c
    return label, langkah

def silhouette(data, label):
    nilai = []
    for i, p in enumerate(data):
        if label[i] == -1:
            continue
        rata = {}
        for c in set(label) - {-1}:
            a = [jarak(p, q) for j, q in enumerate(data) if label[j] == c and j != i]
            if a:
                rata[c] = sum(a) / len(a)
        if label[i] not in rata or len(rata) < 2:
            nilai.append(0)
            continue
        a, b = rata.pop(label[i]), min(rata.values())
        nilai.append((b - a) / max(a, b))
    return sum(nilai) / len(nilai)

def cocok(label):
    """Persentase pasangan titik yang sama nasibnya dengan kelompok asli (Rand index)."""
    n = len(label)
    s = sum((label[i] == label[j]) == (asli[i] == asli[j]) for i in range(n) for j in range(i))
    return 100 * s / (n * (n - 1) / 2)

def isi(label):
    return {("derau" if c == -1 else c): label.count(c) for c in sorted(set(label))}

print("metode      isi kelompok                cocok  silhouette")
db = dbscan(data, 1.4, 4)
km = kmeans(data, 2)
hi, langkah = hierarki(data, 4)
for nama, l in (("K-Means k=2", km), ("DBSCAN", db), ("Hierarki", hi)):
    print(nama.ljust(11), str(isi(l)).ljust(27), ("%.0f%%" % cocok(l)).rjust(5), ("%.2f" % silhouette(data, l)).rjust(10))

print("\nPengaruh eps pada DBSCAN (minPts 4)")
for eps in (0.3, 1.4, 6.0):
    print(" eps", eps, "->", isi(dbscan(data, eps, 4)))

_, semua = hierarki(data, 1)
print("\nLima jarak penggabungan terakhir:", [round(x, 2) for x in semua[-5:]])`
  },
  output: `metode      isi kelompok                cocok  silhouette
K-Means k=2 {0: 55, 1: 27}                51%       0.35
DBSCAN      {'derau': 2, 0: 20, 1: 60}   100%       0.04
Hierarki    {0: 20, 1: 60, 2: 1, 3: 1}   100%       0.04

Pengaruh eps pada DBSCAN (minPts 4)
 eps 0.3 -> {'derau': 70, 0: 8, 1: 4}
 eps 1.4 -> {'derau': 2, 0: 20, 1: 60}
 eps 6.0 -> {'derau': 2, 0: 80}

Lima jarak penggabungan terakhir: [0.7, 0.71, 3.89, 7.0, 7.77]`,
  proyek: [
    {
      nama: 'Pemain kasual dan kolektor (artikel Data Mining kelompok)',
      isi: `Artikel FP-Growth kelompokku mencatat jumlah judul per pengguna Steam bervariasi dari **1 sampai 1.075**. Aku menyebutnya segmen kasual dan segmen kolektor, tetapi batasnya hanya diamati, belum dihitung.

Dari halaman ini terlihat pilihan metodenya penting. Data seperti itu sangat miring: ribuan orang punya sedikit gim, dan segelintir punya ratusan. K-Means akan tertarik oleh pengguna 1.075 judul dan memberinya kelompok sendiri. DBSCAN menandainya sebagai derau, dan itu lebih jujur. Dalam kedua kasus, jumlah judulnya sebaiknya diubah dulu ke skala logaritma.`
    },
    {
      nama: 'Iris, data yang terlalu ramah (Praktikum KB, pertemuan 7)',
      isi: 'Di praktikum KB, dataset iris dipakai untuk **klasifikasi**, jadi labelnya diketahui. Kalau labelnya disembunyikan, iris menjadi latihan yang bagus untuk halaman ini. Satu spesies terpisah jelas, sedangkan dua lainnya saling menempel. Metode berbasis kepadatan cenderung menyatukan yang dua itu, dan silhouette pun menyukai jawaban dua kelompok. Padahal spesiesnya tiga. Angka yang bagus belum tentu berarti jawaban yang benar.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Memilih hasil dengan silhouette tertinggi tanpa melihat gambarnya.',
      kenapa: 'Silhouette menyukai kelompok bulat. Untuk bentuk cincin, jawaban yang benar bisa mendapat nilai rendah.',
      benar: 'Gambar datanya, dan pakai silhouette untuk membandingkan metode yang bentuk kelompoknya serupa.'
    },
    {
      salah: 'Menjalankan DBSCAN tanpa menyamakan skala.',
      kenapa: 'Satu nilai eps dipakai untuk semua kolom, jadi kolom berangka besar menentukan segalanya.',
      benar: 'Standarkan dulu setiap kolom.'
    },
    {
      salah: 'Menganggap derau sebagai kegagalan.',
      kenapa: 'Titik yang tidak mirip siapa pun memang ada, dan sering justru itu yang dicari.',
      benar: 'Periksa deraunya satu per satu. Bisa jadi salah ketik, bisa jadi penipuan.'
    },
    {
      salah: 'Memakai klaster hierarki untuk ratusan ribu data.',
      kenapa: 'Jarak semua pasangan harus disimpan, sehingga memorinya habis.',
      benar: 'Ambil sampel, atau kelompokkan kasar dengan K-Means dulu baru hierarki pada pusatnya.'
    }
  ],
  analogi: `Bayangkan memotret kota di malam hari dari pesawat.

**K-Means** menancapkan sejumlah tiang di peta lalu berkata, "Semua lampu ikut tiang terdekat." Kota yang memanjang di tepi pantai terpotong dua.

**DBSCAN** mengikuti cahaya: dari satu lampu ke lampu berikutnya selama masih rapat. Kota yang berkelok pun utuh, dan satu rumah di tengah hutan tetap dicatat sebagai rumah sendirian.

**Hierarki** menggabungkan rumah menjadi RT, RT menjadi desa, desa menjadi kota. Kamu bebas memilih mau melihat di tingkat mana.`,
  latihan: [
    'Kerjakan DBSCAN di kertas untuk titik satu dimensi 1, 2, 3, 10, 11, 12, 25 dengan eps 1,5 dan minPts 2.',
    'Gambar dendrogram single linkage untuk titik 1, 3, 4, 9, 10.',
    'Hitung silhouette titik 3 pada kelompok {1, 3} dan {8, 9}.',
    'Jalankan contoh kode dengan complete linkage. Apa yang terjadi pada cincinnya?',
    'Data pelangganmu berisi 2 juta baris dan k belum diketahui. Susun langkah yang masuk akal.'
  ],
  kunci: [
    {
      petunjuk: 'Untuk setiap titik, hitung berapa titik dalam jarak 1,5, termasuk dirinya sendiri.',
      jawab: `| Titik | Tetangga dalam 1,5 | Banyak | Jenis |
|---|---|---|---|
| 1 | 1, 2 | 2 | core |
| 2 | 1, 2, 3 | 3 | core |
| 3 | 2, 3 | 2 | core |
| 10 | 10, 11 | 2 | core |
| 11 | 10, 11, 12 | 3 | core |
| 12 | 11, 12 | 2 | core |
| 25 | 25 | 1 | **noise** |

**Hasil:** kelompok {1, 2, 3} dan {10, 11, 12}, dengan 25 sebagai noise.

Banyaknya kelompok tidak pernah kita tentukan. Ia muncul dari datanya.

Kalau minPts dinaikkan menjadi 3, hanya 2 dan 11 yang menjadi core. Titik 1, 3, 10, dan 12 berubah menjadi **border**, tetapi kelompoknya tetap sama.`
    },
    {
      petunjuk: 'Gabungkan dua kelompok terdekat berulang kali, dan catat jaraknya sebagai tinggi garisnya.',
      bahasa: 'python',
      kode: `titik = [1, 3, 4, 9, 10]
kel = [[t] for t in titik]
while len(kel) > 1:
    d, i, j = min((min(abs(a - b) for a in kel[i] for b in kel[j]), i, j)
                  for i in range(len(kel)) for j in range(i + 1, len(kel)))
    print(f"tinggi {d}: {kel[i]} + {kel[j]}")
    kel[i] = sorted(kel[i] + kel.pop(j))`,
      keluaran: `tinggi 1: [3] + [4]
tinggi 1: [9] + [10]
tinggi 2: [1] + [3, 4]
tinggi 5: [1, 3, 4] + [9, 10]`,
      catatan: `Gambarnya: garis mendatar di tinggi 1 menghubungkan 3 dan 4, satu lagi di tinggi 1 menghubungkan 9 dan 10. Titik 1 menyambung di tinggi 2, dan semuanya bertemu di tinggi 5.

**Loncatan terbesar** ada di antara 2 dan 5. Memotong di sana memberi dua kelompok: {1, 3, 4} dan {9, 10}.

Pada single linkage, jarak {1, 3, 4} ke {9, 10} adalah 5, yaitu dari 4 ke 9, bukan dari titik tengahnya.`
    },
    {
      petunjuk: 'a adalah jarak ke teman sekelompok, b jarak rata-rata ke kelompok lain.',
      jawab: `- **a** = jarak 3 ke 1 = **2**
- **b** = rata-rata jarak 3 ke 8 dan 9 = (5 + 6) / 2 = **5,5**
- **s** = (5,5 − 2) / 5,5 = **0,636**

Nilainya positif dan cukup besar, jadi titik 3 betah di kelompoknya.

Bandingkan dengan titik 1: a = 2, b = (7 + 8) / 2 = 7,5, dan s = 0,733. Ia lebih jauh dari kelompok tetangga, sehingga nilainya lebih tinggi.`
    },
    {
      petunjuk: `Ganti \`min\` menjadi \`max\` saat menghitung jarak dua kelompok.`,
      bahasa: 'python',
      kode: `import math, random

random.seed(7)
def cincin(jari, n, goyang):
    return [((jari + random.uniform(-goyang, goyang)) * math.cos(2 * math.pi * i / n),
             (jari + random.uniform(-goyang, goyang)) * math.sin(2 * math.pi * i / n)) for i in range(n)]

data = cincin(0.6, 20, 0.4) + cincin(5, 60, 0.2) + [(9, 9), (-9, 8)]
bagian = lambda i: "gumpalan" if i < 20 else "cincin" if i < 80 else "nyasar"

def hierarki(gabung, k=4):
    kel = [[i] for i in range(len(data))]
    d = [[math.dist(p, q) for q in data] for p in data]
    while len(kel) > k:
        x, y = min(((x, y) for x in range(len(kel)) for y in range(x)),
                   key=lambda t: gabung(d[i][j] for i in kel[t[0]] for j in kel[t[1]]))
        kel[y] += kel.pop(x)
    return sorted(kel, key=min)

for nama, gabung in (("single", min), ("complete", max)):
    print(nama)
    for anggota in hierarki(gabung):
        isi = [bagian(i) for i in anggota]
        print("  ", {b: isi.count(b) for b in sorted(set(isi))})`,
      keluaran: `single
   {'gumpalan': 20}
   {'cincin': 60}
   {'nyasar': 1}
   {'nyasar': 1}
complete
   {'cincin': 24, 'gumpalan': 20}
   {'cincin': 27}
   {'cincin': 9, 'nyasar': 1}
   {'nyasar': 1}`,
      catatan: `**Cincinnya terpotong** menjadi beberapa bagian, dan ada bagian yang tercampur dengan gumpalan di tengah.

Complete linkage mengukur jarak dua titik **terjauh**. Dua ujung cincin yang berseberangan berjarak sekitar 10, sehingga menggabungkan cincin utuh terlihat sangat mahal. Single linkage hanya melihat titik terdekat, jadi ia bisa menyusuri cincinnya.`
    },
    {
      petunjuk: 'Jangan mulai dari 2 juta baris. Mulai dari contoh kecil yang acak.',
      jawab: `1. **Bersihkan dan samakan skalanya.** Tanpa ini, kolom rupiah akan menguasai jaraknya.
2. **Ambil contoh acak**, misalnya 5.000 baris. Klaster hierarki butuh memori O(n²), jadi mustahil untuk 2 juta baris.
3. **Lihat bentuknya.** Gambar dua atau tiga kolom, dan jalankan klaster hierarki pada contoh itu untuk melihat berapa kelompok yang masuk akal.
4. **Coba beberapa k** dengan K-Means pada contoh, lalu bandingkan silhouette-nya.
5. **Jalankan K-Means pada semua data** dengan k terpilih. Versi *mini-batch* jauh lebih cepat.
6. **Periksa kestabilannya**: ulangi dengan contoh acak lain. Kalau kelompoknya berubah total, kelompok itu mungkin tidak benar-benar ada.
7. **Beri nama setiap kelompok** bersama orang pemasaran. Kelompok yang tidak bisa diberi nama biasanya tidak bisa dipakai.

Kalau di langkah 3 bentuknya tidak bulat, pertimbangkan HDBSCAN.`
    }
  ]
});
