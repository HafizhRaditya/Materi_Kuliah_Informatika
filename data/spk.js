/* ============================================================
   spk.js — materi Sistem Pendukung Keputusan (Semester 4)

   Disusun dari berkas kuliah sendiri:
     - Pertemuan 1 Pengantar Sistem Pendukung Keputusan.pdf
     - Pertemuan 3 Sistem Pendukung Keputusan.pdf
     - SAW dan WP.pdf
     - TOPSIS.pdf
     - app.py  (projek kelompok)
     - PENENTUAN TEMA PROJEK SPK_KELOMPOK 6_SPKB.docx

   Ketiga metode di sini (SAW, WP, TOPSIS) adalah metode
   MADM — Multi-Attribute Decision Making — yang menjadi inti
   mata kuliah ini.

   Seluruh perhitungan di materi ini DIJALANKAN dengan kode
   sebelum angkanya ditulis, karena metode MADM mudah salah
   di tahap normalisasi.

   Topik di sini memakai `judulLogicSyntax` menjadi "Bedah Rumus".

   Tiga topik tambahan (AHP, Profile Matching, analisis
   sensitivitas & rank reversal) disusun dari REFERENSI LUAR --
   keterangan lengkapnya ada di kepala bagian tambahan di bawah.

   Ditambahkan 27 Des 2026 untuk menutup celah silabus, dari buku ajar
   dan standar yang umum dipakai; kodenya dijalankan sungguhan:
     - spk-outranking
   ============================================================ */

TOPICS.push({
  id: 'spk-pengantar',
  judul: 'Konsep Sistem Pendukung Keputusan',
  kategori: 'spk',
  tag: ['SPK', 'DSS', 'MADM', 'kriteria', 'alternatif', 'bobot'],
  ringkas: 'Sistem yang membantu memutuskan — bukan menggantikan yang memutuskan.',

  fungsi: `**Membantu keputusan yang punya banyak kriteria dan tidak ada rumus tunggalnya.**

Terpakai di:

- **Pemilihan** — pemasok, karyawan, lokasi, penerima beasiswa
- **Perangkingan** — menyusun prioritas dari banyak pertimbangan
- **Tugas akhir** — SPK adalah salah satu tema paling sering diambil di Informatika
- **Membuat keputusan bisa dipertanggungjawabkan** — angkanya bisa ditunjukkan

Yang paling menentukan hasilnya bukan metodenya, melainkan **bobot dan kriterianya**.

Metode secanggih apa pun akan memberi jawaban yang salah kalau bobotnya ditentukan asal. Dan bobot yang ditentukan sendiri oleh mahasiswa tanpa dasar adalah kelemahan terbesar sebagian besar skripsi SPK.`,

  feynman: {
    inti: `Aplikasi peta bisa menghitung rute tercepat, tetapi tidak tahu bahwa kamu ingin mampir membeli martabak. Ia memberi saran, dan **kamu yang memutuskan**.

SPK sama. Ia dipakai untuk keputusan yang **sebagian bisa dihitung dan sebagian butuh pertimbangan manusia**. Bagian yang bisa dihitung (harga, jarak, skor) dikerjakan komputer dengan cepat dan konsisten. Bagian yang tidak tercatat di data mana pun (rencana masa depan, hubungan dengan orang, firasat yang punya alasan) tetap dipegang manusia.

Karena itu SPK yang baik tidak berbunyi "pilih ini", melainkan "menurut hitungan ini, urutannya begini, dan inilah alasannya". Dan hasilnya **tidak bisa lebih baik dari datanya**: angka asal-asalan yang dimasukkan akan keluar sebagai rekomendasi asal-asalan yang terlihat meyakinkan.`,
    istilah: [
      { awam: 'sebagian dihitung, sebagian dipertimbangkan', teknis: 'keputusan semi-terstruktur' },
      { awam: 'prosedurnya jelas dan berulang', teknis: 'keputusan terstruktur' },
      { awam: 'SPK yang bertumpu pada rumus', teknis: 'model-driven DSS' },
      { awam: 'SPK yang bertumpu pada tumpukan data', teknis: 'data-driven DSS' },
      { awam: 'banyak kriteria, beberapa pilihan', teknis: 'MADM / MCDM' },
      { awam: 'sampah masuk, sampah keluar', teknis: 'garbage in, garbage out' }
    ],
    uji: [
      'Kenapa keputusan yang sepenuhnya terstruktur tidak membutuhkan SPK?',
      'Beri contoh informasi penting yang tidak mungkin ada di data SPK.',
      'Kenapa kualitas rekomendasi SPK dibatasi oleh cara datanya dikumpulkan?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya matriks keputusan yang benar dengan kriteria dan bobot yang punya dasar, siap dipakai metode apa pun.`,
    alat: [
      'Spreadsheet atau Python',
      'Akses ke orang yang benar-benar mengambil keputusan itu'
    ],
    langkah: [
      { judul: 'Pastikan masalahnya memang cocok untuk SPK',
        isi: `SPK cocok untuk keputusan **semi-terstruktur** — ada beberapa alternatif, beberapa kriteria, dan tidak ada rumus tunggal.

Kalau ada rumus pasti, kamu tidak butuh SPK. Kalau tidak ada kriteria yang bisa diukur sama sekali, SPK juga tidak menolong.` },
      { judul: 'Tentukan kriteria bersama pengambil keputusannya',
        isi: `**Jangan menentukan sendiri.** Wawancarai orang yang benar-benar mengambil keputusan itu.

Tanyakan: *"apa saja yang Bapak pertimbangkan?"* lalu *"mana yang paling penting?"*

Kriteria yang kamu karang sendiri adalah kelemahan yang pasti ditanyakan penguji.` },
      { judul: 'Tandai tiap kriteria benefit atau cost',
        isi: `- **benefit** — makin besar makin baik: kualitas, ketepatan
- **cost** — makin kecil makin baik: harga, jarak, waktu

Tandai eksplisit di tabelmu. **Salah menandai membalik seluruh peringkat**, dan kesalahan ini sangat sering terjadi dan sulit terlihat.` },
      { judul: 'Tentukan bobot dengan dasar',
        isi: `Tiga cara yang bisa dipertanggungjawabkan:

- **langsung dari pakar** — minta pengambil keputusan membaginya, catat siapa dan kapan
- **AHP** — perbandingan berpasangan, lengkap dengan uji konsistensi
- **entropi** — dihitung dari sebaran datanya sendiri

Bobot harus berjumlah satu. Yang paling penting: **catat dari mana bobotnya berasal**.` },
      { judul: 'Susun matriks keputusannya',
        isi: `Baris untuk alternatif, kolom untuk kriteria.

Periksa: tidak ada sel kosong, satuannya konsisten, dan nilai kualitatif sudah diubah ke angka dengan skala yang jelas dan tertulis.

Skala seperti "sangat baik sampai sangat buruk menjadi 5 sampai 1" harus disebutkan di laporan.` },
      { judul: 'Uji sensitivitas bobotnya',
        isi: `Ubah satu bobot sebesar 10 persen, lalu jalankan lagi.

Kalau peringkat teratasnya **berubah**, keputusanmu **rapuh** — dan itu harus disebutkan, bukan disembunyikan.

Kalau tetap, kesimpulanmu kuat. Analisis sensitivitas ini sering menjadi nilai tambah besar saat sidang.` },
      { judul: 'Bandingkan beberapa metode',
        isi: `Jalankan SAW, WP, dan TOPSIS pada matriks yang sama.

Kalau ketiganya memberi peringkat sama, kesimpulanmu kuat. Kalau berbeda, alternatifnya memang berimbang — dan itu temuan yang jujur, bukan kegagalan.

Jangan pernah membandingkan **angka skornya** antar metode; hanya peringkatnya yang sebanding.` }
    ],
    cek: [
      'Kriteria dan bobotmu berasal dari wawancara, bukan dari dugaanmu sendiri',
      'Setiap kriteria sudah ditandai benefit atau cost dengan benar',
      'Kamu tahu apakah peringkat teratasmu berubah saat bobotnya digeser 10 persen'
    ]
  },
  judulLogicSyntax: 'Bedah Rumus — kenapa begitu',

  konsep: `
Kamu sudah bertemu **SPK** sekilas di topik Jenis Sistem Informasi pada PTI. Di sini ia dibahas tuntas.

**SPK** (*Decision Support System*) adalah sistem berbasis komputer yang membantu pengambil keputusan menghadapi masalah **semi-terstruktur** dan **tidak terstruktur**.

**Tiga jenis masalah**

- **Terstruktur** — prosedurnya jelas dan berulang. Menghitung gaji, mencetak tagihan. **Bisa diotomatiskan penuh**, tidak butuh SPK.
- **Semi-terstruktur** — sebagian bisa dihitung, sebagian butuh pertimbangan manusia. Memilih pemasok, menentukan lokasi cabang. **Inilah wilayah SPK.**
- **Tidak terstruktur** — tidak ada prosedur baku sama sekali. Menentukan arah perusahaan sepuluh tahun ke depan.

**Kalimat kunci yang sering ditanyakan: SPK MENDUKUNG, bukan MENGGANTIKAN.**

Keputusan akhir tetap di tangan manusia. SPK menyediakan perhitungan, perbandingan, dan simulasi — tetapi tidak menanggung akibatnya.

**Komponen SPK**

- **Subsistem manajemen data** — basis data dan aksesnya
- **Subsistem manajemen model** — kumpulan model perhitungan
- **Subsistem antarmuka** — tempat pengguna berinteraksi
- **Subsistem manajemen pengetahuan** — opsional, berisi keahlian tambahan

**Empat tahap pengambilan keputusan (Simon)**

- **Intelligence** — mengenali bahwa ada masalah
- **Design** — menyusun alternatif yang mungkin
- **Choice** — memilih salah satunya
- **Implementation** — menjalankan pilihan itu

SPK paling banyak membantu di tahap **Design** dan **Choice**.

**MADM**

*Multi-Attribute Decision Making* adalah kelompok metode untuk memilih **alternatif terbaik** dari sejumlah pilihan, dengan **banyak kriteria** yang saling bertentangan.

Istilah yang dipakai di seluruh metode:

- **Alternatif** — pilihan yang tersedia. Calon pemasok, calon karyawan, calon lokasi.
- **Kriteria** — aspek penilaian. Harga, kualitas, jarak.
- **Bobot** — seberapa penting tiap kriteria. Jumlahnya biasanya 1.
- **Matriks keputusan** — tabel berisi nilai tiap alternatif untuk tiap kriteria.

**Benefit dan Cost — pembedaan yang menentukan**

Ini yang paling sering salah dan **membalik seluruh hasil**:

- **Benefit** — **makin besar makin baik**. Kualitas, pengalaman, kapasitas.
- **Cost** — **makin kecil makin baik**. Harga, jarak, waktu pengerjaan.

Kalau harga salah digolongkan sebagai benefit, metodenya akan memilih **pemasok termahal** sebagai yang terbaik — dan hitungannya tetap "benar" secara matematis.

**Kenapa perlu normalisasi**

Kriteria punya **satuan yang berbeda**: harga dalam jutaan, jarak dalam kilometer, kualitas dalam skala 1-5. Menjumlahkannya langsung tidak bermakna.

Normalisasi mengubah semuanya ke skala yang sebanding, biasanya 0 sampai 1. Ini gagasan yang sama dengan normalisasi di Data Mining — dan sama pentingnya.

**Menentukan bobot**

Bobot bisa ditentukan **langsung oleh pengambil keputusan**, atau dihitung dengan metode seperti **AHP** yang membandingkan kriteria berpasangan.

Yang perlu disadari: **bobot adalah tempat masuknya penilaian manusia.** Dua orang dengan bobot berbeda akan mendapat pemenang berbeda dari data yang sama persis — dan keduanya sah.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Salah menggolongkan kriteria = hasil TERBALIK\n#\n# Harga digolongkan BENEFIT (makin besar makin baik):\n#   -> metode memilih pemasok TERMAHAL\n#   -> hitungannya tetap "benar" secara matematis\n#   -> tidak ada pesan kesalahan apa pun\n#\n# BENEFIT : kualitas, pengalaman, kapasitas, rating\n# COST    : harga, jarak, waktu, jumlah keluhan\n#\n# Uji sederhana: kalau angkanya NAIK, apakah keadaan\n# jadi LEBIH BAIK atau LEBIH BURUK?',
      penjelasan: `
Ini kesalahan yang paling merugikan di seluruh MADM, dan sifatnya **diam** — tidak ada tanda apa pun bahwa sesuatu keliru.

Perhatikan apa yang terjadi. Rumusnya tetap berjalan, matriksnya tetap ternormalisasi, peringkatnya tetap keluar rapi dengan angka sampai empat desimal. **Semuanya terlihat benar.**

Yang salah cuma satu hal: sistem itu sekarang meyakini bahwa **mahal itu bagus**.

Dan karena keluarannya berupa angka yang tampak ilmiah, orang cenderung mempercayainya — persis persoalan yang kamu temui di topik Etika PTI tentang keputusan algoritma yang terlihat objektif.

Uji pembedanya sederhana: **kalau angka pada kriteria itu naik, apakah alternatifnya jadi lebih menarik atau kurang menarik?**

- Rating naik → lebih menarik → **benefit**
- Harga naik → kurang menarik → **cost**
- Jarak naik → kurang menarik → **cost**
- Kapasitas naik → lebih menarik → **benefit**

Ada kriteria yang **membingungkan** dan perlu dipikirkan, bukan ditebak:

**Waktu pengerjaan** biasanya cost — makin cepat makin baik. Tetapi untuk **masa garansi**, waktu justru benefit — makin lama makin baik. Kata "waktu" muncul di keduanya, tetapi artinya berlawanan.

**Jumlah karyawan** bisa benefit kalau kamu menilai kapasitas produksi, tetapi cost kalau kamu menilai efisiensi biaya. **Kriteria yang sama, tujuan berbeda, penggolongan berbeda.**

Karena itu penggolongan **tidak bisa ditentukan dari nama kriterianya saja** — ia bergantung pada apa yang sedang kamu cari.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kerangka MADM: matriks keputusan
# ============================================

# Kasus: memilih pemasok bahan baku
ALTERNATIF = ["PT Alfa", "PT Beta", "PT Gama", "PT Delta"]

# (nama kriteria, bobot, jenis)
KRITERIA = [
    ("Harga (juta)",     0.35, "cost"),
    ("Kualitas (1-5)",   0.30, "benefit"),
    ("Jarak (km)",       0.15, "cost"),
    ("Ketepatan (%)",    0.20, "benefit"),
]

# Matriks keputusan: baris = alternatif, kolom = kriteria
MATRIKS = [
    [25, 4, 30, 90],    # PT Alfa
    [30, 5, 45, 95],    # PT Beta
    [20, 3, 20, 80],    # PT Gama
    [28, 4, 35, 88],    # PT Delta
]

print("--- matriks keputusan ---")
print("  " + "alternatif".ljust(12) +
      "".join(k[0][:14].rjust(16) for k in KRITERIA))
print("  " + " " * 12 +
      "".join((k[2] + " w=" + str(k[1])).rjust(16) for k in KRITERIA))
for nama, baris in zip(ALTERNATIF, MATRIKS):
    print("  " + nama.ljust(12) +
          "".join(str(v).rjust(16) for v in baris))

print("")
print("  bobot total: " + str(sum(k[1] for k in KRITERIA)))


# ============================================
# Kenapa tidak bisa dijumlahkan langsung
# ============================================
print("")
print("--- kenapa TIDAK boleh dijumlahkan mentah ---")
for nama, baris in zip(ALTERNATIF, MATRIKS):
    total = sum(baris)
    print("  " + nama.ljust(12) + "jumlah mentah = " + str(total))

print("")
print("  PT Beta menang karena ketepatan 95 dan jarak 45.")
print("  Padahal jarak 45 km itu BURUK, dan harganya PALING MAHAL.")
print("  Menjumlahkan satuan berbeda tidak bermakna:")
print("  juta rupiah + skala 1-5 + kilometer + persen = ???")


# ============================================
# Benefit atau cost? Uji dengan satu pertanyaan
# ============================================
print("")
print("--- menggolongkan kriteria ---")
print("  Pertanyaan: kalau angkanya NAIK, alternatifnya jadi")
print("  lebih menarik atau kurang menarik?")
print("")

UJI = [
    ("Harga produk",        "cost",    "naik = lebih mahal = kurang menarik"),
    ("Rating pelanggan",    "benefit", "naik = lebih disukai"),
    ("Jarak pengiriman",    "cost",    "naik = lebih jauh"),
    ("Kapasitas produksi",  "benefit", "naik = sanggup lebih banyak"),
    ("Waktu pengerjaan",    "cost",    "naik = lebih lama selesai"),
    ("Masa garansi",        "benefit", "naik = lebih terjamin"),
    ("Jumlah keluhan",      "cost",    "naik = lebih bermasalah"),
]
for nama, jenis, alasan in UJI:
    print("  " + nama.ljust(20) + jenis.ljust(9) + alasan)

print("")
print("  Perhatikan 'Waktu pengerjaan' dan 'Masa garansi'.")
print("  Sama-sama satuan waktu, tapi jenisnya BERLAWANAN.")
print("  Penggolongan tidak bisa ditebak dari nama kriterianya.")


# ============================================
# Bobot: tempat masuknya penilaian manusia
# ============================================
print("")
print("--- bobot berbeda, pemenang berbeda ---")

def skor_sederhana(matriks, kriteria):
    """Normalisasi min-max sesuai jenis, lalu jumlahkan berbobot."""
    n_kol = len(kriteria)
    kolom = [[baris[j] for baris in matriks] for j in range(n_kol)]
    hasil = []
    for baris in matriks:
        total = 0.0
        for j, (_, bobot, jenis) in enumerate(kriteria):
            lo, hi = min(kolom[j]), max(kolom[j])
            if hi == lo:
                n = 1.0
            elif jenis == "benefit":
                n = (baris[j] - lo) / (hi - lo)
            else:
                n = (hi - baris[j]) / (hi - lo)     # cost: DIBALIK
            total += bobot * n
        hasil.append(total)
    return hasil


SKENARIO = [
    ("mengutamakan HARGA",    [0.60, 0.15, 0.10, 0.15]),
    ("mengutamakan KUALITAS", [0.15, 0.60, 0.10, 0.15]),
    ("seimbang",              [0.35, 0.30, 0.15, 0.20]),
]

for nama, bobot in SKENARIO:
    kriteria = [(k[0], b, k[2]) for k, b in zip(KRITERIA, bobot)]
    skor = skor_sederhana(MATRIKS, kriteria)
    urut = sorted(zip(ALTERNATIF, skor), key=lambda x: -x[1])
    print("  " + nama.ljust(24) + "pemenang: " + urut[0][0] +
          "   (" + format(urut[0][1], ".3f") + ")")

print("")
print("  Data yang SAMA PERSIS, bobot berbeda, pemenang berbeda.")
print("  Bobot adalah tempat masuknya PENILAIAN MANUSIA --")
print("  dan itulah sebabnya SPK mendukung, bukan menggantikan.")`
  },

  output: `--- matriks keputusan ---
  alternatif      Harga (juta)  Kualitas (1-5)      Jarak (km)   Ketepatan (%)
                   cost w=0.35   benefit w=0.3     cost w=0.15   benefit w=0.2
  PT Alfa                   25               4              30              90
  PT Beta                   30               5              45              95
  PT Gama                   20               3              20              80
  PT Delta                  28               4              35              88

  bobot total: 1.0

--- kenapa TIDAK boleh dijumlahkan mentah ---
  PT Alfa     jumlah mentah = 149
  PT Beta     jumlah mentah = 175
  PT Gama     jumlah mentah = 123
  PT Delta    jumlah mentah = 155

  PT Beta menang karena ketepatan 95 dan jarak 45.
  Padahal jarak 45 km itu BURUK, dan harganya PALING MAHAL.
  Menjumlahkan satuan berbeda tidak bermakna:
  juta rupiah + skala 1-5 + kilometer + persen = ???

--- menggolongkan kriteria ---
  Pertanyaan: kalau angkanya NAIK, alternatifnya jadi
  lebih menarik atau kurang menarik?

  Harga produk        cost     naik = lebih mahal = kurang menarik
  Rating pelanggan    benefit  naik = lebih disukai
  Jarak pengiriman    cost     naik = lebih jauh
  Kapasitas produksi  benefit  naik = sanggup lebih banyak
  Waktu pengerjaan    cost     naik = lebih lama selesai
  Masa garansi        benefit  naik = lebih terjamin
  Jumlah keluhan      cost     naik = lebih bermasalah

  Perhatikan 'Waktu pengerjaan' dan 'Masa garansi'.
  Sama-sama satuan waktu, tapi jenisnya BERLAWANAN.
  Penggolongan tidak bisa ditebak dari nama kriterianya.

--- bobot berbeda, pemenang berbeda ---
  mengutamakan HARGA      pemenang: PT Gama   (0.700)
  mengutamakan KUALITAS   pemenang: PT Beta   (0.750)
  seimbang                pemenang: PT Alfa   (0.548)

  Data yang SAMA PERSIS, bobot berbeda, pemenang berbeda.
  Bobot adalah tempat masuknya PENILAIAN MANUSIA --
  dan itulah sebabnya SPK mendukung, bukan menggantikan.`,

  proyek: [
    {
      nama: 'Studi kasus lokasi hub logistik (tugas perbaikan CPMK)',
      isi: `Kasusnya: sebuah perusahaan logistik memakai perangkat lunak internal untuk memilih lokasi hub baru dari 5 kota, dengan kriteria harga tanah, jarak ke gerbang tol, risiko banjir, dan UMR, dihitung memakai SAW. Sistem merekomendasikan Kota A. Direksi akhirnya memilih Kota B karena rencana kawasan industri baru di sana, informasi yang tidak ada di sistem.

Analisisnya menggolongkan keputusan ini sebagai **semi-terstruktur**. Sisi terstrukturnya adalah angka-angka yang bisa dihitung. Sisi tidak terstrukturnya adalah prospek masa depan, negosiasi dengan warga, dan regulasi tata kota. Perangkat lunaknya digolongkan **model-driven DSS** karena bekerja dengan memasukkan parameter ke model perhitungan, bukan sekadar menampilkan data. Keputusan direksi itu bukan tanda SPK-nya gagal. SPK memang dirancang untuk mendukung keputusan, bukan menggantikan pengambilnya.`
    },
    {
      nama: 'SPK Profile Matching seleksi admin media sosial UMKM thrifting (proyek kelompok)',
      isi: `Proyek kelompok ini juga model-driven: aplikasi web tanpa server yang menghitung peringkat kandidat dengan Profile Matching dan menampilkan setiap tahap hitungannya, sehingga pemilik toko bisa memeriksa alasannya sebelum memutuskan. Datanya dari Google Form, berupa **penilaian diri** pelamar pada skala 1 sampai 5, lalu disalin manual ke \`app.js\`. Dua langkah lanjutan terlihat dari sini. Penilaian diri perlu diverifikasi dengan tes atau wawancara, karena SPK hanya sebaik datanya. Lalu data bisa dibaca langsung dari spreadsheet supaya tidak perlu disalin ulang setiap ada pelamar baru.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Salah menggolongkan kriteria cost sebagai benefit, atau sebaliknya.',
      kenapa: 'Seluruh peringkat menjadi terbalik untuk kriteria itu, sehingga metode memilih alternatif termahal atau terjauh sebagai yang terbaik. Perhitungannya tetap berjalan tanpa pesan kesalahan apa pun, dan hasilnya keluar rapi dengan angka desimal yang terlihat meyakinkan.',
      benar: 'Uji tiap kriteria dengan satu pertanyaan: kalau angkanya naik, alternatifnya jadi lebih menarik atau kurang menarik? Naik berarti benefit, turun berarti cost.'
    },
    {
      salah: 'Menjumlahkan nilai kriteria langsung tanpa normalisasi.',
      kenapa: 'Satuan yang berbeda tidak bisa dijumlahkan secara bermakna, dan kriteria berskala besar akan mendominasi seluruh hasil. Menjumlahkan juta rupiah dengan skala satu sampai lima menghasilkan angka yang tidak berarti apa pun.',
      benar: 'Normalisasi semua kolom ke skala yang sebanding lebih dulu, dengan memperhatikan jenis benefit atau cost tiap kriteria.'
    },
    {
      salah: 'Menganggap hasil SPK sebagai keputusan final yang tidak perlu dipertimbangkan lagi.',
      kenapa: 'SPK dirancang untuk mendukung, bukan menggantikan. Hasilnya sepenuhnya bergantung pada bobot yang ditetapkan manusia, dan bobot berbeda menghasilkan pemenang berbeda dari data yang sama persis. Menganggapnya final berarti menyembunyikan penilaian manusia di balik angka yang terlihat objektif.',
      benar: 'Sajikan hasilnya sebagai bahan pertimbangan, sertakan bobot yang dipakai, dan tunjukkan bagaimana hasilnya berubah kalau bobotnya digeser.'
    },
    {
      salah: 'Menetapkan bobot tanpa dasar, sekadar supaya jumlahnya satu.',
      kenapa: 'Bobot adalah tempat masuknya penilaian manusia dan paling menentukan hasilnya. Bobot yang ditetapkan asal membuat seluruh perhitungan yang rumit di atasnya kehilangan makna, sebab pemenangnya sudah ditentukan sejak awal oleh angka yang tidak dipertanggungjawabkan.',
      benar: 'Tetapkan bobot bersama pengambil keputusan yang sesungguhnya, atau hitung dengan metode seperti AHP yang membandingkan kriteria berpasangan.'
    }
  ],

  analogi: `Bayangkan memilih kos.

Ada empat pilihan, dan kamu peduli pada **empat hal**: harga, jarak ke kampus, kebersihan, dan kecepatan WiFi.

Persoalannya, keempatnya **saling bertentangan**. Yang paling murah biasanya paling jauh. Yang paling bersih biasanya paling mahal. Tidak ada satu pun yang menang di semuanya.

Itulah **masalah semi-terstruktur** — sebagian bisa dihitung, tetapi tidak ada rumus tunggal yang langsung memberi jawaban.

**SPK** adalah **tabel perbandingan yang kamu buat** untuk membantu memutuskan. Ia tidak memilihkan; ia membuat perbandingannya terlihat.

Sekarang **kenapa tidak bisa dijumlahkan mentah**. Bayangkan menjumlahkan *"harga 800 ribu + jarak 3 km + kebersihan 4 + WiFi 50 Mbps"*. Angkanya keluar: 857. **Apa artinya?** Tidak ada.

Dan lebih buruk lagi: harga yang bernilai ratusan ribu akan **menelan** kebersihan yang cuma bernilai 4. Kos termahal otomatis menang, karena angkanya paling besar.

**Benefit dan cost** adalah menyadari bahwa **arah baiknya berbeda**. WiFi 50 Mbps lebih baik daripada 20. Tetapi harga 800 ribu **lebih buruk** daripada 500 ribu — meski angkanya lebih besar.

Kalau kamu lupa membalik arah harga, tabelmu akan dengan yakin merekomendasikan **kos termahal**, dan menyajikannya dengan skor sampai tiga desimal.

Dan **bobot** adalah bagian yang paling jujur dari seluruh proses: **kamu yang menentukan apa yang penting bagimu.**

Mahasiswa yang uangnya pas-pasan memberi bobot besar pada harga. Mahasiswa yang kuliahnya padat memberi bobot besar pada jarak. **Data kosnya sama persis, dan jawabannya berbeda** — dan keduanya benar.

Itulah kenapa SPK **mendukung**, bukan menggantikan. Ia tidak tahu dompetmu setipis apa.`,

  latihan: [
    'Jelaskan perbedaan masalah terstruktur, semi-terstruktur, dan tidak terstruktur, beserta satu contoh masing-masing. Mana yang menjadi wilayah SPK?',
    'Jelaskan maksud kalimat "SPK mendukung, bukan menggantikan", dan sebutkan bagian mana dari proses yang tetap menjadi tanggung jawab manusia.',
    'Sebutkan empat tahap pengambilan keputusan menurut Simon, dan tentukan di tahap mana SPK paling banyak membantu.',
    'Golongkan kriteria berikut sebagai benefit atau cost beserta alasannya: biaya kuliah, akreditasi, jarak dari rumah, jumlah alumni bekerja, lama masa studi.',
    'Buat matriks keputusan untuk memilih laptop dengan empat alternatif dan empat kriteria. Tentukan jenis dan bobot tiap kriteria.',
    'Jelaskan apa yang terjadi kalau kriteria harga salah digolongkan sebagai benefit, dan kenapa kesalahan ini sulit terdeteksi.'
  ],
  kunci: [
    {
      petunjuk: 'Tanyakan: apakah ada prosedur pasti yang bisa ditulis sebagai program?',
      jawab: `| Jenis | Ciri | Contoh |
|---|---|---|
| **Terstruktur** | prosedurnya pasti, bisa dijalankan program | menghitung gaji, menentukan kelulusan dari nilai |
| **Semi-terstruktur** | sebagian bisa dihitung, sebagian butuh penilaian | memilih pemasok, memilih penerima beasiswa |
| **Tidak terstruktur** | hampir semuanya penilaian dan pengalaman | memilih logo, menentukan arah perusahaan |

**Wilayah SPK adalah yang semi-terstruktur.** Yang terstruktur cukup diserahkan ke program biasa. Yang tidak terstruktur belum punya bagian yang bisa dihitung.

Pada pemilihan pemasok, komputer menghitung skornya, dan manusia menentukan kriteria serta bobotnya.`
    },
    {
      petunjuk: 'Komputer menghitung. Siapa yang menentukan apa yang dihitung, dan siapa yang bertanggung jawab?',
      jawab: `SPK memberi **peringkat beserta alasannya**. Keputusannya tetap diambil orang.

**Tanggung jawab manusia:**

- memilih kriteria dan bobotnya
- menentukan alternatif mana yang dipertimbangkan
- memperhatikan hal yang tidak ada di datanya, misalnya pemasok yang sedang bersengketa
- menerima atau menolak sarannya, dan menanggung akibatnya

**Kenapa ini penting:** "komputernya yang memilih" sering dipakai untuk menghindari tanggung jawab. Padahal hasilnya mengikuti bobot yang ditulis oleh orang.`
    },
    {
      petunjuk: 'Intelligence, design, choice, implementation. Di mana perhitungan matriksnya terjadi?',
      jawab: `1. **Intelligence**: mengenali masalahnya dan mengumpulkan data
2. **Design**: menyusun alternatif dan kriterianya
3. **Choice**: memilih salah satu
4. **Implementation**: menjalankan keputusannya

**SPK paling banyak membantu di tahap choice**, karena di situlah SAW, WP, TOPSIS, atau AHP menghitung peringkat.

Ia juga membantu di tahap design, misalnya untuk mencoba "bagaimana kalau bobot harganya dinaikkan?"

Yang paling sering menentukan mutu keputusannya adalah tahap **pertama**. Kalau masalahnya keliru dipahami, peringkat yang dihitung dengan teliti pun tidak ada gunanya.`
    },
    {
      petunjuk: 'Benefit: makin besar makin baik. Cost: makin kecil makin baik. Baik untuk siapa?',
      jawab: `| Kriteria | Jenis | Alasan |
|---|---|---|
| Biaya kuliah | **cost** | makin murah makin baik |
| Akreditasi | **benefit** | makin tinggi makin baik, setelah diubah ke angka, misalnya Unggul = 4 |
| Jarak dari rumah | **cost**, biasanya | makin dekat makin hemat |
| Jumlah alumni bekerja | **benefit** | menunjukkan peluang kerja |
| Lama masa studi | **cost** | makin cepat lulus makin baik |

Jarak bergantung pada **orangnya**. Seseorang yang ingin merantau bisa menganggapnya benefit. Karena itu jenis kriteria harus ditanyakan kepada pengambil keputusan, bukan ditebak pembuat sistemnya.

Untuk alumni, pakai **persentase**, bukan jumlah. Kalau jumlah, kampus besar selalu menang.`
    },
    {
      petunjuk: 'Empat baris, empat kolom, satu jenis dan satu bobot untuk setiap kolom.',
      jawab: `| Alternatif | Harga (juta) | RAM (GB) | Baterai (jam) | Berat (kg) |
|---|---|---|---|---|
| Laptop A | 8 | 8 | 7 | 1,6 |
| Laptop B | 12 | 16 | 9 | 1,3 |
| Laptop C | 10 | 16 | 5 | 2,1 |
| Laptop D | 7 | 8 | 5 | 1,8 |
| **Jenis** | cost | benefit | benefit | cost |
| **Bobot** | 0,40 | 0,25 | 0,20 | 0,15 |

**Tiga pemeriksaan:**

- bobotnya berjumlah 1
- setiap kolom memakai satu satuan yang sama
- tidak ada alternatif yang kalah di semua kriteria. Di sini D hampir begitu, tetapi masih menang di harga

Bobot 0,40 untuk harga adalah pendapat. Orang lain dengan anggaran longgar bisa menulis 0,20.`
    },
    {
      petunjuk: 'Alternatif mana yang akan mendapat nilai 1 di kolom harga?',
      jawab: `Yang **paling mahal** mendapat nilai harga tertinggi, sehingga peringkatnya terdorong ke arah yang keliru. Kalau bobot harganya besar, pilihan yang disarankan adalah yang termahal.

**Kenapa sulit terdeteksi:**

- programnya tetap berjalan dan semua angkanya sah, antara 0 dan 1
- yang mahal sering memang bagus di kriteria lain, sehingga hasilnya **masuk akal**
- tidak ada pesan galat yang menunjuk ke situ

**Cara memeriksanya:** buat dua alternatif yang sama persis kecuali harganya. Yang lebih murah harus menang. Lakukan hal yang sama untuk setiap kriteria.`
    }
  ]
});

TOPICS.push({
  id: 'spk-saw-wp',
  judul: 'Metode SAW & Weighted Product',
  kategori: 'spk',
  tag: ['SAW', 'WP', 'normalisasi', 'penjumlahan terbobot', 'perkalian terbobot'],
  ringkas: 'Dua metode MADM paling dasar — satu menjumlahkan, satu mengalikan, dan bedanya bukan sekadar operasi.',

  fungsi: `**Menghitung peringkat alternatif dengan dua metode paling sederhana dan paling sering dipakai.**

Terpakai di:

- **Tugas akhir SPK** — SAW adalah metode yang paling banyak dipakai
- **Pemilihan cepat** yang perlu bisa dijelaskan ke orang awam
- **Pembanding** untuk metode yang lebih rumit

Perbedaan pokoknya, dan ini menentukan pilihan:

- **SAW menjumlahkan** — kelemahan pada satu kriteria bisa **ditutupi** keunggulan di kriteria lain
- **WP mengalikan** — kelemahan pada satu kriteria **menyeret turun** keseluruhannya

Jadi pilih SAW kalau kriteria boleh saling menutupi, dan WP kalau **setiap** kriteria harus terpenuhi.

Contohnya ada di program di bawah: pemasok bernilai 100 dan 30 mengalahkan pemasok bernilai 60 dan 60 kalau dihitung dengan SAW, dan sebaliknya kalau dihitung dengan WP.`,

  feynman: {
    inti: `Bayangkan memilih HP dengan rapor. Setiap HP diberi nilai untuk kamera, baterai, dan harga. Karena satuannya berbeda (megapiksel, mAh, rupiah), semua nilai diubah dulu menjadi **skala 0 sampai 1**: yang terbaik di kriteria itu mendapat 1. Untuk harga, yang **termurah** yang mendapat 1.

**SAW** lalu menjumlahkan nilai-nilai itu setelah dikali bobot, seperti menghitung nilai rapor. Kelemahannya: nilai sangat bagus di satu kriteria bisa menutupi nilai jelek di kriteria lain.

**WP** mengalikan, bukan menjumlahkan. Akibatnya nilai yang sangat jelek di satu kriteria **menyeret turun** seluruh skor, seperti rantai yang kekuatannya ditentukan mata rantai terlemah.

Keduanya punya satu anggapan yang sama: di setiap kriteria, **makin tinggi makin baik** (atau makin rendah makin baik). Kalau yang dicari justru yang "pas", metodenya harus lain.`,
    istilah: [
      { awam: 'mengubah ke skala 0 sampai 1', teknis: 'normalisasi' },
      { awam: 'makin besar makin baik', teknis: 'kriteria benefit' },
      { awam: 'makin kecil makin baik', teknis: 'kriteria cost' },
      { awam: 'menjumlahkan nilai berbobot', teknis: 'SAW (Simple Additive Weighting)' },
      { awam: 'mengalikan nilai berpangkat bobot', teknis: 'WP (Weighted Product)' },
      { awam: 'nilai bagus menutupi nilai jelek', teknis: 'kompensasi antarkriteria' }
    ],
    uji: [
      'Kenapa normalisasi dibutuhkan sebelum nilai-nilai dijumlahkan?',
      'Kenapa rumus normalisasi kriteria cost membalik posisi nilai minimum?',
      'Kapan WP lebih adil daripada SAW?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menghitung SAW dan WP dengan benar, termasuk membedakan penanganan kriteria cost, dan memilih di antara keduanya dengan alasan.`,
    alat: [
      'Spreadsheet untuk hitungan pertama',
      'Python untuk versi akhir'
    ],
    langkah: [
      { judul: 'Hitung sekali dengan tangan lebih dulu',
        isi: `Pakai tiga alternatif dan tiga kriteria saja, di kertas atau spreadsheet.

Hitungan tangan ini akan jadi **jawaban acuan** untuk memeriksa kodemu nanti. Tanpa itu, kamu tidak punya cara tahu apakah kodemu benar.` },
      { judul: 'Normalisasi SAW dengan rumus yang tepat',
        isi: `- **benefit**: nilai dibagi **nilai maksimum** di kolom itu
- **cost**: **nilai minimum** di kolom itu dibagi nilai

Perhatikan bahwa keduanya **terbalik**. Memakai rumus benefit untuk kriteria cost adalah kesalahan paling sering, dan hasilnya membalik peringkat tanpa terlihat salah.

Setelah normalisasi, semua nilai berada antara 0 dan 1, dan yang terbaik bernilai 1.` },
      { judul: 'Hitung nilai akhir SAW',
        isi: `Kalikan tiap nilai ternormalisasi dengan bobot kriterianya, lalu jumlahkan per baris.

Nilai tertinggi adalah peringkat pertama.

Periksa: kalau semua bobotmu berjumlah satu, nilai akhir juga berada antara 0 dan 1.` },
      { judul: 'Perbaiki bobot untuk WP',
        isi: `WP memakai bobot sebagai **pangkat**, dan bobot untuk kriteria **cost** harus **negatif**.

Perbaiki dulu agar berjumlah satu: bagi tiap bobot dengan jumlah seluruh bobot.

Lalu beri tanda negatif pada yang cost. Melewatkan langkah ini membuat kriteria cost diperlakukan seperti benefit.` },
      { judul: 'Hitung vektor S dan V',
        isi: `- \`S\` = hasil kali semua nilai dipangkatkan bobotnya
- \`V\` = S dibagi jumlah seluruh S

Jumlah seluruh V selalu tepat satu — itu pemeriksaan cepat yang bagus untuk memastikan hitunganmu benar.` },
      { judul: 'Waspadai nilai nol pada WP',
        isi: `Kalau satu kriteria bernilai nol, maka S menjadi **nol** — dan alternatif itu langsung gugur seunggul apa pun di kriteria lain.

Kadang itu memang yang diinginkan. Kalau tidak, geser seluruh nilainya, misalnya tambah satu, atau pakai SAW.

Sebutkan penanganan ini di laporanmu.` },
      { judul: 'Bandingkan keduanya pada kasus timpang',
        isi: `Buat tiga alternatif: satu seimbang dengan nilai 60 dan 60, satu timpang dengan 100 dan 30, dan satu pesaing dengan 15 dan 100.

Pesaingnya diperlukan. Kalau alternatifnya hanya dua dan bobotnya sama, SAW dan WP selalu memilih pemenang yang sama.

SAW akan memilih yang timpang; WP akan memilih yang seimbang.

Melihat ini sendiri membuat pilihan antara keduanya berhenti terasa sewenang-wenang.` }
    ],
    cek: [
      'Hasil kodemu cocok dengan hitungan tanganmu sampai empat angka di belakang koma',
      'Jumlah seluruh nilai V pada WP tepat satu',
      'Kriteria cost menghasilkan peringkat yang masuk akal, bukan terbalik'
    ]
  },
  judulLogicSyntax: 'Bedah Rumus — kenapa dihitung begitu',

  konsep: `
**SAW — Simple Additive Weighting**

Metode MADM paling sederhana dan paling banyak dipakai. Juga dikenal sebagai **penjumlahan terbobot**.

Dua langkahnya:

**Langkah 1 — normalisasi matriks.** Rumusnya berbeda menurut jenis kriteria:

- **Benefit**: **rᵢⱼ = xᵢⱼ / max(xⱼ)**
- **Cost**: **rᵢⱼ = min(xⱼ) / xᵢⱼ**

Perhatikan bahwa rumus cost **membalik posisi**: nilai terkecil ada di **pembilang**. Dengan begitu, alternatif termurah mendapat nilai 1, dan yang termahal mendapat nilai kecil.

**Langkah 2 — jumlahkan berbobot:**

**Vᵢ = Σ wⱼ × rᵢⱼ**

Alternatif dengan **V terbesar** adalah yang terbaik.

**WP — Weighted Product**

Memakai **perkalian**, bukan penjumlahan. Bobotnya menjadi **pangkat**.

**Langkah 1 — perbaiki bobot** agar jumlahnya 1:

**wⱼ = wⱼ / Σw**

**Langkah 2 — hitung vektor S:**

**Sᵢ = Π (xᵢⱼ ^ wⱼ)**

dengan pangkat **positif untuk benefit** dan **negatif untuk cost**.

Perhatikan cara WP menangani cost: bukan dengan membalik nilainya, melainkan dengan **memberi pangkat negatif**. Ini elegan, karena \`x⁻ʷ\` sama dengan \`1/xʷ\` — pembalikannya terjadi sendiri.

**Langkah 3 — hitung vektor V:**

**Vᵢ = Sᵢ / ΣS**

Nilai V inilah peringkat akhirnya, dan jumlah seluruh V selalu **tepat 1**.

**Perbedaan yang menentukan: bagaimana kelemahan diperlakukan**

Ini bukan sekadar soal operasi matematika, dan inilah yang paling penting dipahami:

- **SAW menjumlahkan.** Nilai buruk di satu kriteria bisa **ditutupi** nilai bagus di kriteria lain. Alternatif dengan skor 0 pada satu kriteria tetap bisa menang kalau unggul di tempat lain.
- **WP mengalikan.** Nilai sangat rendah di satu kriteria **menyeret turun seluruh hasilnya**, karena perkalian dengan angka kecil selalu menghasilkan angka kecil.

Akibatnya nyata dalam pemilihan:

- Pakai **SAW** kalau kriteria boleh saling menutupi. Memilih karyawan yang lemah di satu bidang tetapi sangat unggul di bidang lain.
- Pakai **WP** kalau **setiap kriteria harus terpenuhi**. Memilih pemasok yang tidak boleh gagal di aspek mana pun.

**Batasan WP: tidak boleh ada nilai nol atau negatif**

Karena WP mengalikan, satu nilai **nol** membuat seluruh hasilnya nol. Dan pangkat pecahan dari bilangan negatif tidak terdefinisi di bilangan riil.

Kalau datamu memuat nol, geser seluruh nilainya, atau pakai SAW.

**Kelemahan bersama: sensitif terhadap bobot**

Keduanya sepenuhnya bergantung pada bobot yang ditetapkan manusia. Karena itu **analisis sensitivitas** — memeriksa apakah pemenangnya berubah ketika bobot digeser sedikit — adalah bagian yang seharusnya tidak dilewatkan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Rumus normalisasi SAW: perhatikan posisi min/max\n#\n# BENEFIT: r = x / max(kolom)\n#   nilai TERBESAR -> 1,0\n#   makin besar makin bagus\n#\n# COST:    r = min(kolom) / x\n#   nilai TERKECIL -> 1,0\n#   posisinya DIBALIK: min ada di ATAS\n#\n# Kesalahan tersering: memakai rumus benefit untuk cost.\n# Hitungannya jalan, hasilnya TERBALIK, tanpa error.',
      penjelasan: `
Perhatikan bahwa **kedua rumus memakai bahan yang sama** — nilai kolom, min, dan max — hanya susunannya yang berbeda. Itulah yang membuatnya mudah tertukar.

Untuk **benefit**, membagi dengan nilai terbesar masuk akal secara langsung: yang terbaik mendapat 1, sisanya pecahan di bawahnya.

Untuk **cost**, penalarannya perlu satu langkah tambahan. Kamu ingin yang **terkecil** mendapat 1. Kalau kamu membagi dengan max seperti benefit, yang **termahal** justru mendapat 1 — persis kebalikan dari yang kamu mau.

Membalik pecahannya menjadi \`min/x\` menyelesaikannya: ketika \`x\` sama dengan min, hasilnya tepat 1; ketika \`x\` besar, hasilnya kecil.

Sekarang perhatikan sifat penting yang sering luput: **hasil normalisasi cost tidak tersebar merata.**

Untuk harga 20, 25, 28, dan 30 dengan min 20:
- 20 → 1,000
- 25 → 0,800
- 28 → 0,714
- 30 → 0,667

Jarak antar-nilainya **menyempit** seiring naiknya harga. Selisih 20 ke 25 memberi penurunan 0,200, sementara selisih 28 ke 30 hanya 0,047 — padahal selisih rupiahnya hampir sama.

Ini akibat bentuk pecahan \`1/x\`, dan ia berarti **SAW dengan kriteria cost memperlakukan perbedaan di ujung murah jauh lebih besar** daripada perbedaan di ujung mahal.

Bandingkan dengan normalisasi min-max yang kamu pelajari di Data Mining, yang tersebar merata. Keduanya sah, tetapi menghasilkan peringkat yang bisa berbeda — dan penting untuk tahu rumus mana yang dipakai metodenya.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# SAW & Weighted Product, dihitung dari nol
# ============================================

ALTERNATIF = ["PT Alfa", "PT Beta", "PT Gama", "PT Delta"]
KRITERIA = [
    ("Harga",     0.35, "cost"),
    ("Kualitas",  0.30, "benefit"),
    ("Jarak",     0.15, "cost"),
    ("Ketepatan", 0.20, "benefit"),
]
MATRIKS = [
    [25, 4, 30, 90],
    [30, 5, 45, 95],
    [20, 3, 20, 80],
    [28, 4, 35, 88],
]


def kolom(j):
    return [b[j] for b in MATRIKS]


# ============================================
# SAW: normalisasi lalu JUMLAHKAN berbobot
# ============================================
def saw():
    print("--- SAW: matriks ternormalisasi ---")
    print("  " + "alternatif".ljust(11) +
          "".join(k[0].rjust(11) for k in KRITERIA) + "        V")

    hasil = []
    for nama, baris in zip(ALTERNATIF, MATRIKS):
        norm = []
        for j, (_, _, jenis) in enumerate(KRITERIA):
            kol = kolom(j)
            if jenis == "benefit":
                r = baris[j] / max(kol)          # x / max
            else:
                r = min(kol) / baris[j]          # min / x  <- DIBALIK
            norm.append(r)

        v = sum(w * r for (_, w, _), r in zip(KRITERIA, norm))
        hasil.append((nama, v))
        print("  " + nama.ljust(11) +
              "".join(format(r, "11.4f") for r in norm) +
              format(v, "9.4f"))
    return hasil


hasil_saw = saw()
print("")
print("  peringkat SAW:")
for i, (nama, v) in enumerate(sorted(hasil_saw, key=lambda x: -x[1]), 1):
    print("    " + str(i) + ". " + nama.ljust(10) + format(v, ".4f"))


# ============================================
# WP: bobot jadi PANGKAT, cost jadi pangkat NEGATIF
# ============================================
def wp():
    total_bobot = sum(k[1] for k in KRITERIA)
    bobot = [k[1] / total_bobot for k in KRITERIA]   # diperbaiki jadi 1

    print("")
    print("--- WP: vektor S (perkalian berpangkat) ---")
    print("  bobot diperbaiki: " +
          ", ".join(format(b, ".4f") for b in bobot))
    print("")

    s_list = []
    for nama, baris in zip(ALTERNATIF, MATRIKS):
        s = 1.0
        rincian = []
        for j, ((_, _, jenis), w) in enumerate(zip(KRITERIA, bobot)):
            pangkat = w if jenis == "benefit" else -w   # cost -> NEGATIF
            s *= baris[j] ** pangkat
            rincian.append(format(baris[j], ".0f") + "^" +
                           format(pangkat, "+.3f"))
        s_list.append((nama, s))
        print("  " + nama.ljust(11) + " x ".join(rincian) +
              "  =  S " + format(s, ".5f"))

    total_s = sum(s for _, s in s_list)
    print("")
    print("--- WP: vektor V = S / total S ---")
    hasil = [(nama, s / total_s) for nama, s in s_list]
    for nama, v in hasil:
        print("  " + nama.ljust(11) + format(v, ".4f"))
    print("  " + "jumlah".ljust(11) +
          format(sum(v for _, v in hasil), ".4f") + "  <- selalu 1")
    return hasil


hasil_wp = wp()
print("")
print("  peringkat WP:")
for i, (nama, v) in enumerate(sorted(hasil_wp, key=lambda x: -x[1]), 1):
    print("    " + str(i) + ". " + nama.ljust(10) + format(v, ".4f"))


# ============================================
# Perbedaan yang menentukan: menutupi kelemahan
# ============================================
print("")
print("--- SAW menutupi kelemahan, WP tidak ---")

# Tiga alternatif buatan:
#   Seimbang : cukup merata
#   Timpang  : sangat unggul di satu hal, LEMAH di hal lain
#   Pesaing  : kebalikan Timpang, menentukan nilai maksimum K2
UJI_ALT = ["Seimbang", "Timpang", "Pesaing"]
UJI_KRI = [("K1", 0.5, "benefit"), ("K2", 0.5, "benefit")]
UJI_MAT = [
    [60, 60],     # Seimbang
    [100, 30],    # Timpang: unggul di K1, lemah di K2
    [15, 100],    # Pesaing: unggul di K2, sangat lemah di K1
]

def hitung_dua(matriks, kriteria, alternatif):
    kol = lambda j: [b[j] for b in matriks]

    print("  " + "alternatif".ljust(11) + "nilai".ljust(14) +
          "SAW".rjust(9) + "WP".rjust(11))
    hasil_s, hasil_w = [], []
    for nama, baris in zip(alternatif, matriks):
        v_saw = sum(w * (baris[j] / max(kol(j)))
                    for j, (_, w, _) in enumerate(kriteria))
        s = 1.0
        for j, (_, w, _) in enumerate(kriteria):
            s *= baris[j] ** w
        hasil_s.append((nama, v_saw))
        hasil_w.append((nama, s))

    total_s = sum(s for _, s in hasil_w)
    for (nama, v_saw), (_, s) in zip(hasil_s, hasil_w):
        print("  " + nama.ljust(11) +
              str(matriks[alternatif.index(nama)]).ljust(14) +
              format(v_saw, "9.4f") + format(s / total_s, "11.4f"))

hitung_dua(UJI_MAT, UJI_KRI, UJI_ALT)

print("")
print("  SAW  : Timpang MENANG -- nilai 100 menutupi nilai 30")
print("  WP   : Seimbang MENANG -- nilai 30 menyeret hasil turun")
print("")
print("  Perkalian menghukum kelemahan; penjumlahan memaafkannya.")
print("  Pilih SAW kalau kriteria boleh saling menutupi.")
print("  Pilih WP kalau SETIAP kriteria harus terpenuhi.")


# ============================================
# Batasan WP: nilai nol
# ============================================
print("")
print("--- batasan WP: nilai NOL ---")
print("  Kalau satu kriteria bernilai 0:")
print("    S = 0^w x ... = 0   -> seluruh hasilnya NOL")
print("    alternatif itu langsung gugur, seunggul apa pun")
print("    di kriteria lain.")
print("")
print("  Kalau datamu memuat nol: geser seluruh nilainya")
print("  (misalnya tambah 1), atau pakai SAW.")`
  },

  output: `--- SAW: matriks ternormalisasi ---
  alternatif       Harga   Kualitas      Jarak  Ketepatan        V
  PT Alfa         0.8000     0.8000     0.6667     0.9474   0.8095
  PT Beta         0.6667     1.0000     0.4444     1.0000   0.8000
  PT Gama         1.0000     0.6000     1.0000     0.8421   0.8484
  PT Delta        0.7143     0.8000     0.5714     0.9263   0.7610

  peringkat SAW:
    1. PT Gama   0.8484
    2. PT Alfa   0.8095
    3. PT Beta   0.8000
    4. PT Delta  0.7610

--- WP: vektor S (perkalian berpangkat) ---
  bobot diperbaiki: 0.3500, 0.3000, 0.1500, 0.2000

  PT Alfa    25^-0.350 x 4^+0.300 x 30^-0.150 x 90^+0.200  =  S 0.72547
  PT Beta    30^-0.350 x 5^+0.300 x 45^-0.150 x 95^+0.200  =  S 0.69225
  PT Gama    20^-0.350 x 3^+0.300 x 20^-0.150 x 80^+0.200  =  S 0.74686
  PT Delta   28^-0.350 x 4^+0.300 x 35^-0.150 x 88^+0.200  =  S 0.67826

--- WP: vektor V = S / total S ---
  PT Alfa    0.2552
  PT Beta    0.2435
  PT Gama    0.2627
  PT Delta   0.2386
  jumlah     1.0000  <- selalu 1

  peringkat WP:
    1. PT Gama   0.2627
    2. PT Alfa   0.2552
    3. PT Beta   0.2435
    4. PT Delta  0.2386

--- SAW menutupi kelemahan, WP tidak ---
  alternatif nilai               SAW         WP
  Seimbang   [60, 60]         0.6000     0.3909
  Timpang    [100, 30]        0.6500     0.3568
  Pesaing    [15, 100]        0.5750     0.2523

  SAW  : Timpang MENANG -- nilai 100 menutupi nilai 30
  WP   : Seimbang MENANG -- nilai 30 menyeret hasil turun

  Perkalian menghukum kelemahan; penjumlahan memaafkannya.
  Pilih SAW kalau kriteria boleh saling menutupi.
  Pilih WP kalau SETIAP kriteria harus terpenuhi.

--- batasan WP: nilai NOL ---
  Kalau satu kriteria bernilai 0:
    S = 0^w x ... = 0   -> seluruh hasilnya NOL
    alternatif itu langsung gugur, seunggul apa pun
    di kriteria lain.

  Kalau datamu memuat nol: geser seluruh nilainya
  (misalnya tambah 1), atau pakai SAW.`,

  proyek: [
    {
      nama: 'Studi kasus lokasi hub logistik (tugas perbaikan CPMK)',
      isi: `Kasus pemilihan hub memakai SAW dengan empat kriteria: harga tanah, jarak ke gerbang tol, risiko banjir, dan UMR. Kalau diperhatikan, keempatnya bertipe **cost**, karena bagi perusahaan semuanya makin kecil makin baik. Jadi seluruh normalisasinya memakai rumus min / x. Salah menandai satu saja sebagai benefit akan menjadikan kota termahal atau paling rawan banjir terlihat unggul.`
    },
    {
      nama: 'SPK Profile Matching seleksi admin media sosial UMKM thrifting (proyek kelompok)',
      isi: `Sebagai pembanding, data tujuh kandidat proyek ini dihitung ulang dengan SAW untuk catatan ini, dengan kelima kriteria dianggap benefit dan berbobot sama. Hasilnya, kandidat yang memberi dirinya nilai 5 di semua kriteria langsung menjadi peringkat pertama dengan skor sempurna 1,00. Di Profile Matching, kandidat yang sama hanya peringkat ketiga. Bedanya bukan karena salah hitung. SAW menganggap makin tinggi selalu makin baik, sedangkan toko ini justru tidak mencari yang tertinggi.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai rumus normalisasi benefit untuk kriteria cost pada SAW.',
      kenapa: 'Rumus benefit membagi nilai dengan maksimum, sehingga alternatif termahal justru mendapat nilai satu. Peringkatnya terbalik untuk kriteria itu, dan perhitungannya tetap berjalan tanpa pesan kesalahan apa pun karena secara matematis tidak ada yang salah.',
      benar: 'Untuk cost pakai minimum dibagi nilai, sehingga yang terkecil mendapat satu. Perhatikan bahwa posisinya dibalik: min ada di pembilang.'
    },
    {
      salah: 'Memakai WP pada data yang memuat nilai nol.',
      kenapa: 'WP mengalikan seluruh kriteria, sehingga satu nilai nol membuat hasil akhirnya nol dan alternatif itu langsung gugur betapa pun unggulnya di kriteria lain. Selain itu pangkat pecahan dari bilangan negatif tidak terdefinisi di bilangan riil.',
      benar: 'Geser seluruh nilai kolom itu supaya tidak ada yang nol, misalnya menambahkan satu, atau pakai SAW yang tidak punya batasan ini.'
    },
    {
      salah: 'Lupa memberi pangkat negatif pada kriteria cost di WP.',
      kenapa: 'Kriteria cost diperlakukan seperti benefit, sehingga nilai yang lebih besar justru menaikkan skor. Sama seperti kesalahan normalisasi di SAW, hasilnya terbalik tanpa tanda apa pun bahwa ada yang keliru.',
      benar: 'Beri tanda negatif pada pangkat kriteria cost. Ingat bahwa x pangkat negatif w sama dengan satu per x pangkat w, sehingga pembalikannya terjadi sendiri.'
    },
    {
      salah: 'Memilih SAW atau WP tanpa mempertimbangkan apakah kriteria boleh saling menutupi.',
      kenapa: 'SAW menjumlahkan sehingga nilai buruk di satu kriteria bisa ditutupi nilai bagus di kriteria lain, sedangkan WP mengalikan sehingga nilai sangat rendah menyeret turun seluruh hasil. Pada contoh di materi, alternatif timpang menang dengan SAW tetapi kalah dengan WP untuk data yang sama.',
      benar: 'Pakai SAW kalau kriteria memang boleh saling menutupi, dan WP kalau setiap kriteria harus terpenuhi tanpa kecuali.'
    },
    {
      salah: 'Menerima hasil peringkat tanpa memeriksa kepekaannya terhadap bobot.',
      kenapa: 'Selisih antar-alternatif sering sangat tipis, seperti pada contoh di materi di mana PT Alfa dan PT Beta hanya berbeda 0,0016. Pergeseran bobot sedikit saja bisa membalik urutannya, sehingga kesimpulan yang disajikan sebagai final sebenarnya rapuh.',
      benar: 'Lakukan analisis sensitivitas dengan menggeser bobot beberapa persen, lalu laporkan apakah pemenangnya bertahan atau berubah.'
    }
  ],

  analogi: `Bayangkan menilai peserta lomba masak dengan dua juri: **rasa** dan **penyajian**.

**SAW** adalah **menjumlahkan nilai kedua juri**. Peserta yang mendapat 100 untuk rasa tetapi 12 untuk penyajian mendapat total 112. Peserta yang mendapat 60 dan 60 mendapat 120.

Dengan sedikit pergeseran bobot, peserta pertama bisa menang — **kelemahan penyajiannya tertutupi oleh keunggulan rasanya**.

**WP** adalah **mengalikan**. 100 × 12 = 1.200, sementara 60 × 60 = 3.600. Peserta yang seimbang menang telak.

Dan perhatikan kenapa: **mengalikan dengan angka kecil selalu menghasilkan angka kecil**, sebesar apa pun angka yang lain. Nilai 12 itu **tidak bisa ditutupi**.

Sekarang mana yang benar? **Bergantung pada apa yang kamu cari.**

Kalau lombanya mencari **satu hidangan luar biasa** untuk dipajang di majalah, mungkin rasa yang menakjubkan pantas menutupi penyajian yang biasa. Pakai SAW.

Kalau lombanya mencari **koki untuk restoran**, penyajian yang buruk **tidak bisa ditoleransi** berapa pun enaknya masakan — pelanggan makan dengan mata dulu. Pakai WP.

Untuk **normalisasi cost**, bayangkan menilai harga. Kamu tidak bisa memberi nilai mentah, karena harga termurah punya angka terkecil dan akan terlihat paling buruk.

Membalik pecahannya — **harga termurah dibagi harga ini** — membuat yang termurah mendapat nilai penuh 1, dan yang lain di bawahnya.

Tetapi ada akibat halus: **selisih di ujung murah terasa jauh lebih besar** daripada di ujung mahal. Beda 20 juta dan 25 juta terasa besar, sementara beda 28 juta dan 30 juta hampir tidak terasa — padahal selisih rupiahnya mirip.

Itu bukan kesalahan; itu sifat bentuk pecahannya. Tetapi kamu perlu tahu, supaya tidak heran ketika peringkatnya berbeda dari perkiraan.`,

  latihan: [
    'Tuliskan rumus normalisasi SAW untuk benefit dan cost, lalu jelaskan kenapa posisi min dan max dibalik pada cost.',
    'Hitung matriks ternormalisasi SAW untuk kolom harga bernilai 20, 25, 28, dan 30 juta. Jelaskan kenapa jaraknya menyempit di ujung mahal.',
    'Tuliskan tiga langkah metode WP, dan jelaskan kenapa kriteria cost diberi pangkat negatif alih-alih dibalik nilainya.',
    'Untuk tiga alternatif bernilai [60, 60], [100, 30], dan [15, 100] dengan bobot sama, hitung skor SAW dan WP-nya. Jelaskan kenapa pemenangnya berbeda.',
    'Jelaskan apa yang terjadi kalau salah satu kriteria bernilai nol pada WP, dan sebutkan dua cara menanganinya.',
    'Kerjakan kasus pemilihan pemasok di materi ini, lalu geser bobot harga dari 0,35 menjadi 0,50 dan periksa apakah pemenangnya berubah.'
  ],
  kunci: [
    {
      petunjuk: 'Nilai terbaik harus menjadi 1. Untuk cost, yang terbaik adalah yang terkecil.',
      jawab: `- **Benefit**: r = x / max
- **Cost**: r = min / x

**Kenapa dibalik:** setelah dinormalisasi, 1 harus berarti "terbaik" di **semua** kolom, supaya bisa dijumlahkan.

Untuk harga 20, 25, dan 40: kalau dipakai x / max, yang 40 mendapat 1. Yang termahal malah dianggap terbaik. Dengan min / x, yang 20 mendapat 1 dan yang 40 mendapat 0,5.`
    },
    {
      petunjuk: 'Bagi 20 dengan setiap harga.',
      jawab: `| Harga | r = 20 / x | Selisih dari sebelumnya |
|---|---|---|
| 20 | 1,0000 | |
| 25 | 0,8000 | 0,2000 untuk selisih 5 juta |
| 28 | 0,7143 | 0,0857 untuk selisih 3 juta |
| 30 | 0,6667 | 0,0476 untuk selisih 2 juta |

Per satu juta, penurunannya 0,040, lalu 0,029, lalu 0,024.

**Kenapa menyempit:** min / x berbentuk lengkungan, bukan garis lurus. Tambahan satu juta pada barang 20 juta adalah 5 persen, sedangkan pada barang 100 juta hanya 1 persen.

Kalau kamu ingin setiap juta dihitung sama, pakai rumus lain: (max − x) / (max − min). Sebutkan di laporan rumus mana yang dipakai, karena hasilnya bisa berbeda.`
    },
    {
      petunjuk: 'Perbaiki bobot, hitung S, hitung V.',
      jawab: `1. **Perbaiki bobot** supaya berjumlah 1: w = w / Σw
2. **Hitung S**: kalikan semua nilai yang dipangkatkan bobotnya, S = Π x^w, dengan w negatif untuk cost
3. **Hitung V**: V = S / ΣS

**Kenapa pangkat negatif:** x⁻ʷ sama dengan 1 / xʷ, jadi pembaliknya terjadi sendiri. Harga 25 dengan bobot 0,35 menjadi 25^−0,35 = 0,324, sedangkan harga 20 menjadi 0,350. Yang murah mendapat faktor lebih besar.

Keuntungannya, tidak perlu mencari nilai min atau max. WP bisa memakai nilai aslinya, walaupun satuannya berbeda-beda.`
    },
    {
      petunjuk: 'Untuk SAW, bagi setiap kolom dengan 100. Untuk WP, akar dari hasil kalinya.',
      jawab: `| Alternatif | SAW | S pada WP | V |
|---|---|---|---|
| Seimbang [60, 60] | 0,5 × 0,60 + 0,5 × 0,60 = 0,600 | √3600 = 60,0 | **0,391** |
| Timpang [100, 30] | 0,5 × 1,00 + 0,5 × 0,30 = **0,650** | √3000 = 54,8 | 0,357 |
| Pesaing [15, 100] | 0,5 × 0,15 + 0,5 × 1,00 = 0,575 | √1500 = 38,7 | 0,252 |

SAW memilih **Timpang**, WP memilih **Seimbang**.

**Kenapa berbeda:** pada penjumlahan, kelebihan 40 di K1 menutupi kekurangan 30 di K2. Pada perkalian, yang dihitung adalah **perbandingannya**. Turun dari 60 ke 30 berarti tinggal separuh, sedangkan naik dari 60 ke 100 hanya 1,67 kali.

**Catatan yang menarik:** kalau hanya ada Seimbang dan Timpang, SAW dan WP dengan bobot sama **selalu sepakat**. Nilai maksimum kolom kedua menjadi 60, bukan 100, sehingga kekurangan Timpang terlihat lebih besar. Jadi hasil SAW juga dipengaruhi oleh siapa saja yang ikut dibandingkan.`
    },
    {
      petunjuk: 'Apa hasil mengalikan sederet angka kalau salah satunya nol?',
      jawab: `Seluruh S menjadi **nol**, sebagus apa pun kriteria lainnya. Kalau yang nol adalah kriteria **cost**, akibatnya lain lagi: 0 dengan pangkat negatif berarti dibagi nol, dan programnya galat.

**Dua cara menanganinya:**

1. **Geser semua nilai di kolom itu**, misalnya ditambah 1. Lakukan untuk semua alternatif, bukan hanya yang nol, dan tulis di laporan. Pergeseran ini mengubah perbandingannya, jadi periksa apakah peringkatnya ikut berubah.
2. **Ubah ke skala penilaian** 1 sampai 5, sehingga nilai terburuk adalah 1.

Cara ketiga: biarkan saja, kalau nol memang berarti "tidak memenuhi syarat". Tetapi lebih jujur menulisnya sebagai **syarat wajib** dan menggugurkannya sebelum perhitungan.`
    },
    {
      petunjuk: 'Setelah harga menjadi 0,50, bagi sisanya 0,50 sebanding bobot lama.',
      bahasa: 'python',
      kode: `ALT = ["Alfa", "Beta", "Gama", "Delta"]
X = [[25, 4, 30, 90], [30, 5, 45, 95], [20, 3, 20, 80], [28, 4, 35, 88]]
COST = [True, False, True, False]

def saw(W):
    kol = list(zip(*X))
    return [sum(w * (min(k) / x if c else x / max(k)) for w, k, x, c in zip(W, kol, b, COST)) for b in X]

def wp(W):
    S = []
    for b in X:
        s = 1
        for w, x, c in zip(W, b, COST):
            s *= x ** (-w if c else w)
        S.append(s)
    return [s / sum(S) for s in S]

lama = [0.35, 0.30, 0.15, 0.20]
baru = [0.50] + [w * 0.50 / 0.65 for w in lama[1:]]
print("bobot baru:", [round(w, 4) for w in baru])
for nama, W in (("harga 0,35", lama), ("harga 0,50", baru)):
    for metode in (saw, wp):
        urut = sorted(zip(metode(W), ALT), reverse=True)
        print(nama, metode.__name__.upper().ljust(3), " > ".join(f"{a} {v:.4f}" for v, a in urut))`,
      keluaran: `bobot baru: [0.5, 0.2308, 0.1154, 0.1538]
harga 0,35 SAW Gama 0.8484 > Alfa 0.8095 > Beta 0.8000 > Delta 0.7610
harga 0,35 WP  Gama 0.2627 > Alfa 0.2552 > Beta 0.2435 > Delta 0.2386
harga 0,50 SAW Gama 0.8834 > Alfa 0.8073 > Beta 0.7692 > Delta 0.7502
harga 0,50 WP  Gama 0.2742 > Alfa 0.2547 > Delta 0.2356 > Beta 0.2355`,
      catatan: `Pemenangnya **tidak berubah**, dan jaraknya malah melebar. Itu wajar: PT Gama adalah yang termurah, sehingga menaikkan bobot harga menguntungkannya.

Pengujian yang lebih berguna adalah **menurunkan** bobot harga, karena di situlah kedudukan Gama terancam.`
    }
  ]
});

TOPICS.push({
  id: 'spk-topsis',
  judul: 'Metode TOPSIS',
  kategori: 'spk',
  tag: ['TOPSIS', 'solusi ideal', 'jarak Euclidean', 'preferensi', 'normalisasi vektor'],
  ringkas: 'Memilih yang paling dekat dengan yang terbaik sekaligus paling jauh dari yang terburuk.',

  fungsi: `**Memilih alternatif yang paling dekat dengan yang ideal dan paling jauh dari yang terburuk.**

Terpakai di:

- **Pemilihan** dengan banyak kriteria yang sifatnya bertentangan
- **Tugas akhir** — TOPSIS adalah metode kedua tersering setelah SAW
- **Perangkingan** yang perlu mempertimbangkan **kedua ujung** sekaligus

Yang membedakannya dari SAW dan WP: **TOPSIS mengukur jarak ke dua acuan sekaligus.**

Alternatif yang unggul tajam di sebagian kriteria tetapi buruk tajam di sebagian lain akan **dekat dengan ideal sekaligus dekat dengan terburuk** — dan TOPSIS menangkap keadaan itu, sedangkan metode berbasis penjumlahan tidak.

Bagian yang paling sering salah: **menukar min dan max pada kriteria cost** saat menentukan solusi ideal.`,

  feynman: {
    inti: `Bayangkan dua bintang di langit malam: satu bintang **"sempurna"** (nilai terbaik di semua kriteria) dan satu bintang **"terburuk"** (nilai terburuk di semua kriteria). Keduanya biasanya bukan pilihan nyata. Mereka hanya titik acuan.

TOPSIS mengukur **jarak** setiap pilihan ke kedua bintang itu. Pilihan yang baik adalah yang dekat dengan bintang sempurna **dan sekaligus** jauh dari bintang terburuk. Skor akhirnya dihitung dari perbandingan dua jarak itu, sehingga selalu di antara 0 dan 1.

Ada satu efek samping yang perlu diingat. Karena posisi kedua bintang ditentukan oleh pilihan-pilihan yang ada, **menambah atau membuang satu pilihan** bisa menggeser bintangnya, dan urutan pilihan lain pun bisa berubah.`,
    istilah: [
      { awam: 'bintang sempurna', teknis: 'solusi ideal positif (A+)' },
      { awam: 'bintang terburuk', teknis: 'solusi ideal negatif (A-)' },
      { awam: 'jarak garis lurus', teknis: 'jarak Euclidean' },
      { awam: 'skor dari perbandingan dua jarak', teknis: 'nilai preferensi / closeness coefficient' },
      { awam: 'normalisasi dengan akar jumlah kuadrat', teknis: 'normalisasi vektor' },
      { awam: 'urutan berubah karena pilihan lain ditambah', teknis: 'rank reversal' }
    ],
    uji: [
      'Kenapa TOPSIS memakai dua titik acuan, bukan satu?',
      'Kenapa menambah satu alternatif bisa mengubah urutan alternatif lain?',
      'Apa yang terjadi bila satu alternatif sendiri sudah terbaik di semua kriteria?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menjalankan kelima langkah TOPSIS dengan benar dan memeriksa hasilnya terhadap hitungan tangan.`,
    alat: [
      'Spreadsheet untuk hitungan pertama',
      'Python dengan NumPy untuk versi akhir'
    ],
    langkah: [
      { judul: 'Normalisasi dengan cara vektor',
        isi: `Berbeda dari SAW. Bagi tiap nilai dengan **akar dari jumlah kuadrat** seluruh nilai di kolom itu.

Periksa: setelah normalisasi, jumlah kuadrat tiap kolom harus tepat satu. Itu pemeriksaan cepat yang menangkap sebagian besar kesalahan.` },
      { judul: 'Kalikan dengan bobot',
        isi: `Kalikan tiap kolom ternormalisasi dengan bobot kriterianya.

Hasilnya disebut matriks ternormalisasi terbobot, dan seluruh langkah berikutnya bekerja pada matriks ini — bukan pada data asli.` },
      { judul: 'Tentukan solusi ideal dengan hati-hati',
        isi: `Ini bagian yang paling sering salah:

- **A plus** (ideal): **maksimum** untuk benefit, **minimum** untuk cost
- **A minus** (terburuk): **minimum** untuk benefit, **maksimum** untuk cost

Untuk kriteria cost, keduanya **terbalik** dari yang biasa. Menukarnya membalik seluruh peringkat, dan hasilnya tetap terlihat wajar — itulah yang membuatnya berbahaya.

Cetak kedua vektor ini dan periksa satu per satu sebelum lanjut.` },
      { judul: 'Hitung jarak Euclidean ke keduanya',
        isi: `- \`D plus\` = akar dari jumlah kuadrat selisih terhadap A plus
- \`D minus\` = akar dari jumlah kuadrat selisih terhadap A minus

Keduanya harus dihitung. Mengukur hanya jarak ke ideal tidak cukup — dan langkah berikutnya menjelaskan kenapa.` },
      { judul: 'Hitung nilai preferensi',
        isi: `- \`V = D minus / (D minus + D plus)\`

Nilainya selalu antara 0 dan 1. Makin besar makin baik, dan yang tertinggi adalah peringkat pertama.

Perhatikan bahwa pembilangnya adalah \`D minus\` — jarak ke yang **terburuk**. Makin jauh dari terburuk, makin baik.` },
      { judul: 'Buktikan kenapa dua jarak diperlukan',
        isi: `Cari dua alternatif di datamu yang **D plus**-nya mirip tetapi **D minus**-nya jauh berbeda.

Yang \`D minus\`-nya kecil berada dekat **kedua** ujung sekaligus — unggul tajam di sebagian kriteria, buruk tajam di sebagian lain.

Metode berbasis penjumlahan tidak bisa membedakan keduanya. Inilah keunggulan TOPSIS.` },
      { judul: 'Periksa terhadap hitungan tangan',
        isi: `Kerjakan kasus tiga alternatif dan tiga kriteria di spreadsheet, lalu bandingkan dengan kodemu di setiap tahap — bukan cuma hasil akhirnya.

Kalau berbeda, kamu langsung tahu tahap mana yang salah.` }
    ],
    cek: [
      'Jumlah kuadrat tiap kolom setelah normalisasi tepat satu',
      'Solusi ideal untuk kriteria cost mengambil nilai minimum, bukan maksimum',
      'Hasil kodemu cocok dengan hitungan spreadsheet di setiap tahap'
    ]
  },
  judulLogicSyntax: 'Bedah Rumus — kenapa dihitung begitu',

  konsep: `
**TOPSIS** — *Technique for Order Preference by Similarity to Ideal Solution*.

Gagasannya berbeda dari SAW dan WP. Alih-alih menjumlahkan atau mengalikan skor, TOPSIS **membayangkan dua alternatif khayalan**:

- **Solusi ideal positif (A⁺)** — alternatif sempurna. Nilai terbaik di **setiap** kriteria.
- **Solusi ideal negatif (A⁻)** — alternatif terburuk. Nilai terburuk di setiap kriteria.

Keduanya biasanya **tidak ada** di daftar alternatif nyata. Mereka **titik acuan**.

Lalu TOPSIS mengukur: **alternatif mana yang paling dekat ke A⁺ sekaligus paling jauh dari A⁻?**

Kenapa keduanya sekaligus? Karena hanya mengukur kedekatan ke ideal positif tidak cukup — bisa saja sebuah alternatif dekat ke yang terbaik tetapi **juga dekat ke yang terburuk**, artinya ia berada di tengah-tengah tanpa keunggulan jelas.

**Lima langkahnya**

**1. Normalisasi vektor** — berbeda dari SAW:

**rᵢⱼ = xᵢⱼ / √(Σ xᵢⱼ²)**

Pembaginya **akar jumlah kuadrat** seluruh kolom. Ini disebut normalisasi Euclidean, dan menghasilkan vektor kolom yang panjangnya 1.

Perhatikan bahwa **rumusnya sama untuk benefit dan cost** — jenis kriteria baru dipakai di langkah 3.

**2. Matriks ternormalisasi terbobot:**

**yᵢⱼ = wⱼ × rᵢⱼ**

**3. Tentukan solusi ideal:**

- **A⁺** = nilai **max** untuk benefit, **min** untuk cost
- **A⁻** = nilai **min** untuk benefit, **max** untuk cost

**Di sinilah jenis kriteria masuk**, dan inilah tempat kesalahan paling sering terjadi.

**4. Hitung jarak Euclidean:**

- **Dᵢ⁺ = √(Σ (yᵢⱼ − yⱼ⁺)²)** — jarak ke ideal positif
- **Dᵢ⁻ = √(Σ (yᵢⱼ − yⱼ⁻)²)** — jarak ke ideal negatif

**5. Hitung nilai preferensi:**

**Vᵢ = Dᵢ⁻ / (Dᵢ⁻ + Dᵢ⁺)**

Perhatikan bahwa **pembilangnya D⁻**, bukan D⁺. Itu disengaja: makin **jauh** dari yang terburuk, makin besar nilainya.

Nilai V selalu antara **0 dan 1**. Alternatif dengan **V terbesar** adalah yang terbaik.

**Membaca nilai V**

- **V mendekati 1** — sangat dekat ke ideal positif
- **V mendekati 0** — sangat dekat ke ideal negatif
- **V sekitar 0,5** — berada di tengah

Sifat ini membuat TOPSIS lebih mudah ditafsirkan daripada SAW: nilainya punya **arti absolut**, bukan sekadar urutan.

**Keunggulan TOPSIS**

- Memperhitungkan **jarak ke terbaik dan terburuk sekaligus**
- Nilai akhirnya punya makna yang jelas
- Cocok untuk banyak kriteria dan banyak alternatif

**Kelemahannya**

- **Lebih rumit** dihitung manual
- Tetap **peka terhadap bobot**, sama seperti metode lain
- Bisa mengalami **rank reversal** — menambah atau membuang satu alternatif dapat **membalik urutan** alternatif lain, karena solusi ideal ikut bergeser
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Kenapa V memakai D-negatif di PEMBILANG?\n#\n#   V = D- / (D- + D+)\n#\n# Makin JAUH dari yang terburuk -> D- besar -> V besar\n# Makin DEKAT ke yang terbaik  -> D+ kecil -> V besar\n#\n# Kalau ditulis terbalik V = D+ / (D- + D+),\n# maka alternatif TERBURUK yang mendapat nilai tertinggi.\n#\n# Nilai V selalu antara 0 dan 1:\n#   V = 1  -> tepat di solusi ideal positif\n#   V = 0  -> tepat di solusi ideal negatif',
      penjelasan: `
Letak **D⁻** di pembilang sering terasa terbalik saat pertama dilihat, dan itulah kenapa mudah salah ditulis.

Nalarnya begini: kamu ingin nilai **besar** untuk alternatif yang **bagus**. Alternatif bagus punya dua sifat — **dekat ke ideal positif** (D⁺ kecil) dan **jauh dari ideal negatif** (D⁻ besar).

Kalau kamu menaruh D⁺ di pembilang, alternatif bagus akan mendapat nilai **kecil**, dan peringkatnya terbalik.

Dengan D⁻ di pembilang, keduanya bekerja searah: D⁻ besar menaikkan pembilang, dan D⁺ kecil mengecilkan penyebut. **Keduanya sama-sama menaikkan V.**

Sekarang kenapa penyebutnya **jumlah keduanya**, bukan salah satu saja. Itu yang membuat V selalu berada di **antara 0 dan 1**, karena pembilangnya selalu lebih kecil atau sama dengan penyebutnya.

Sifat ini memberi V **makna absolut**, dan itu keunggulan nyata dibanding SAW. Pada SAW, skor 0,8 tidak berarti apa pun tanpa membandingkannya dengan skor lain. Pada TOPSIS, **V = 0,8 berarti alternatif itu jelas condong ke sisi baik**, terlepas dari alternatif lainnya.

Sekarang perhatikan kenapa **mengukur jarak ke ideal positif saja tidak cukup** — inilah gagasan utama TOPSIS.

Bayangkan dua alternatif yang sama-sama berjarak 0,3 dari ideal positif. Terlihat setara. Tetapi yang satu berjarak 0,5 dari ideal negatif, sementara yang lain berjarak 0,1.

Yang kedua itu **berada di dekat kedua ujung sekaligus** — artinya ia unggul tajam di sebagian kriteria tetapi buruk tajam di sebagian lain. Yang pertama lebih merata.

Dengan mengukur keduanya, TOPSIS bisa membedakan keadaan yang **tidak bisa dibedakan** kalau cuma satu jarak yang dihitung.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# TOPSIS: lima langkah, dihitung dari nol
# ============================================
import math

ALTERNATIF = ["PT Alfa", "PT Beta", "PT Gama", "PT Delta"]
KRITERIA = [
    ("Harga",     0.35, "cost"),
    ("Kualitas",  0.30, "benefit"),
    ("Jarak",     0.15, "cost"),
    ("Ketepatan", 0.20, "benefit"),
]
MATRIKS = [
    [25, 4, 30, 90],
    [30, 5, 45, 95],
    [20, 3, 20, 80],
    [28, 4, 35, 88],
]

n_kri = len(KRITERIA)
kolom = [[b[j] for b in MATRIKS] for j in range(n_kri)]


# ---------- Langkah 1: normalisasi VEKTOR ----------
# r = x / akar(jumlah kuadrat kolom)
# Rumusnya SAMA untuk benefit & cost -- jenis baru dipakai
# di langkah 3.
pembagi = [math.sqrt(sum(v * v for v in kol)) for kol in kolom]

R = [[MATRIKS[i][j] / pembagi[j] for j in range(n_kri)]
     for i in range(len(ALTERNATIF))]

print("--- 1. matriks ternormalisasi (vektor) ---")
print("  " + "alternatif".ljust(11) +
      "".join(k[0].rjust(11) for k in KRITERIA))
for nama, baris in zip(ALTERNATIF, R):
    print("  " + nama.ljust(11) +
          "".join(format(v, "11.4f") for v in baris))
print("  " + "pembagi".ljust(11) +
      "".join(format(p, "11.4f") for p in pembagi))


# ---------- Langkah 2: terbobot ----------
Y = [[R[i][j] * KRITERIA[j][1] for j in range(n_kri)]
     for i in range(len(ALTERNATIF))]

print("")
print("--- 2. matriks ternormalisasi TERBOBOT ---")
for nama, baris in zip(ALTERNATIF, Y):
    print("  " + nama.ljust(11) +
          "".join(format(v, "11.4f") for v in baris))


# ---------- Langkah 3: solusi ideal ----------
# DI SINILAH jenis kriteria dipakai
A_plus, A_minus = [], []
for j, (_, _, jenis) in enumerate(KRITERIA):
    kol = [Y[i][j] for i in range(len(ALTERNATIF))]
    if jenis == "benefit":
        A_plus.append(max(kol))      # benefit: terbaik = MAX
        A_minus.append(min(kol))
    else:
        A_plus.append(min(kol))      # cost: terbaik = MIN
        A_minus.append(max(kol))

print("")
print("--- 3. solusi ideal ---")
print("  " + "kriteria".ljust(11) +
      "".join(k[0].rjust(11) for k in KRITERIA))
print("  " + "jenis".ljust(11) +
      "".join(k[2].rjust(11) for k in KRITERIA))
print("  " + "A+ (ideal)".ljust(11) +
      "".join(format(v, "11.4f") for v in A_plus))
print("  " + "A- (buruk)".ljust(11) +
      "".join(format(v, "11.4f") for v in A_minus))
print("")
print("  Perhatikan: untuk COST, A+ mengambil MIN dan A- MAX.")
print("  Menukarnya membalik seluruh peringkat.")


# ---------- Langkah 4: jarak Euclidean ----------
print("")
print("--- 4. jarak ke solusi ideal ---")
print("  " + "alternatif".ljust(11) + "D+".rjust(10) + "D-".rjust(10))

D_plus, D_minus = [], []
for i, nama in enumerate(ALTERNATIF):
    dp = math.sqrt(sum((Y[i][j] - A_plus[j]) ** 2 for j in range(n_kri)))
    dm = math.sqrt(sum((Y[i][j] - A_minus[j]) ** 2 for j in range(n_kri)))
    D_plus.append(dp)
    D_minus.append(dm)
    print("  " + nama.ljust(11) + format(dp, "10.4f") + format(dm, "10.4f"))


# ---------- Langkah 5: nilai preferensi ----------
print("")
print("--- 5. nilai preferensi V = D- / (D- + D+) ---")
hasil = []
for i, nama in enumerate(ALTERNATIF):
    v = D_minus[i] / (D_minus[i] + D_plus[i])
    hasil.append((nama, v))
    print("  " + nama.ljust(11) + format(v, "10.4f"))

print("")
print("  peringkat TOPSIS:")
for i, (nama, v) in enumerate(sorted(hasil, key=lambda x: -x[1]), 1):
    tafsir = ""
    if v > 0.7:
        tafsir = "  (condong ke IDEAL)"
    elif v < 0.3:
        tafsir = "  (condong ke TERBURUK)"
    else:
        tafsir = "  (di tengah)"
    print("    " + str(i) + ". " + nama.ljust(10) +
          format(v, ".4f") + tafsir)


# ============================================
# Kenapa harus DUA jarak, bukan satu
# ============================================
print("")
print("--- kenapa mengukur D+ SAJA tidak cukup ---")
print("  " + "alternatif".ljust(11) + "D+".rjust(9) + "D-".rjust(9) +
      "V".rjust(9))
for i, nama in enumerate(ALTERNATIF):
    v = D_minus[i] / (D_minus[i] + D_plus[i])
    print("  " + nama.ljust(11) + format(D_plus[i], "9.4f") +
          format(D_minus[i], "9.4f") + format(v, "9.4f"))

print("")
print("  Dua alternatif bisa punya D+ yang mirip, tapi D- yang")
print("  jauh berbeda. Yang D- nya kecil berada dekat KEDUA")
print("  ujung sekaligus -- unggul tajam di sebagian kriteria,")
print("  buruk tajam di sebagian lain.")
print("")
print("  Mengukur keduanya membuat TOPSIS bisa membedakan")
print("  keadaan yang tak terbedakan kalau cuma satu jarak.")


# ============================================
# Membandingkan ketiga metode
# ============================================
print("")
print("--- SAW vs WP vs TOPSIS pada data yang SAMA ---")

def saw_skor():
    out = []
    for baris in MATRIKS:
        v = 0.0
        for j, (_, w, jenis) in enumerate(KRITERIA):
            kol = kolom[j]
            r = baris[j] / max(kol) if jenis == "benefit" \
                else min(kol) / baris[j]
            v += w * r
        out.append(v)
    return out

def wp_skor():
    total_w = sum(k[1] for k in KRITERIA)
    s = []
    for baris in MATRIKS:
        nilai = 1.0
        for j, (_, w, jenis) in enumerate(KRITERIA):
            p = (w / total_w) * (1 if jenis == "benefit" else -1)
            nilai *= baris[j] ** p
        s.append(nilai)
    tot = sum(s)
    return [x / tot for x in s]

skor_saw = saw_skor()
skor_wp = wp_skor()
skor_topsis = [D_minus[i] / (D_minus[i] + D_plus[i])
               for i in range(len(ALTERNATIF))]

def peringkat(skor):
    urut = sorted(range(len(skor)), key=lambda i: -skor[i])
    p = [0] * len(skor)
    for tingkat, i in enumerate(urut, 1):
        p[i] = tingkat
    return p

p_saw, p_wp, p_top = peringkat(skor_saw), peringkat(skor_wp), \
                     peringkat(skor_topsis)

print("  " + "alternatif".ljust(11) + "SAW".rjust(16) +
      "WP".rjust(16) + "TOPSIS".rjust(16))
for i, nama in enumerate(ALTERNATIF):
    print("  " + nama.ljust(11) +
          (format(skor_saw[i], ".4f") + " (#" + str(p_saw[i]) + ")").rjust(16) +
          (format(skor_wp[i], ".4f") + " (#" + str(p_wp[i]) + ")").rjust(16) +
          (format(skor_topsis[i], ".4f") + " (#" + str(p_top[i]) + ")").rjust(16))

print("")
print("  Nilai skornya JAUH berbeda antar metode -- jangan pernah")
print("  membandingkan angkanya lintas metode. Yang bisa")
print("  dibandingkan cuma PERINGKATNYA.")`
  },

  output: `--- 1. matriks ternormalisasi (vektor) ---
  alternatif       Harga   Kualitas      Jarak  Ketepatan
  PT Alfa         0.4803     0.4924     0.4447     0.5090
  PT Beta         0.5764     0.6155     0.6671     0.5372
  PT Gama         0.3843     0.3693     0.2965     0.4524
  PT Delta        0.5380     0.4924     0.5189     0.4977
  pembagi        52.0481     8.1240    67.4537   176.8304

--- 2. matriks ternormalisasi TERBOBOT ---
  PT Alfa         0.1681     0.1477     0.0667     0.1018
  PT Beta         0.2017     0.1846     0.1001     0.1074
  PT Gama         0.1345     0.1108     0.0445     0.0905
  PT Delta        0.1883     0.1477     0.0778     0.0995

--- 3. solusi ideal ---
  kriteria         Harga   Kualitas      Jarak  Ketepatan
  jenis             cost    benefit       cost    benefit
  A+ (ideal)      0.1345     0.1846     0.0445     0.1074
  A- (buruk)      0.2017     0.1108     0.1001     0.0905

  Perhatikan: untuk COST, A+ mengambil MIN dan A- MAX.
  Menukarnya membalik seluruh peringkat.

--- 4. jarak ke solusi ideal ---
  alternatif         D+        D-
  PT Alfa        0.0550    0.0611
  PT Beta        0.0873    0.0758
  PT Gama        0.0758    0.0873
  PT Delta       0.0737    0.0461

--- 5. nilai preferensi V = D- / (D- + D+) ---
  PT Alfa        0.5265
  PT Beta        0.4648
  PT Gama        0.5352
  PT Delta       0.3845

  peringkat TOPSIS:
    1. PT Gama   0.5352  (di tengah)
    2. PT Alfa   0.5265  (di tengah)
    3. PT Beta   0.4648  (di tengah)
    4. PT Delta  0.3845  (di tengah)

--- kenapa mengukur D+ SAJA tidak cukup ---
  alternatif        D+       D-        V
  PT Alfa       0.0550   0.0611   0.5265
  PT Beta       0.0873   0.0758   0.4648
  PT Gama       0.0758   0.0873   0.5352
  PT Delta      0.0737   0.0461   0.3845

  Dua alternatif bisa punya D+ yang mirip, tapi D- yang
  jauh berbeda. Yang D- nya kecil berada dekat KEDUA
  ujung sekaligus -- unggul tajam di sebagian kriteria,
  buruk tajam di sebagian lain.

  Mengukur keduanya membuat TOPSIS bisa membedakan
  keadaan yang tak terbedakan kalau cuma satu jarak.

--- SAW vs WP vs TOPSIS pada data yang SAMA ---
  alternatif              SAW              WP          TOPSIS
  PT Alfa         0.8095 (#2)     0.2552 (#2)     0.5265 (#2)
  PT Beta         0.8000 (#3)     0.2435 (#3)     0.4648 (#3)
  PT Gama         0.8484 (#1)     0.2627 (#1)     0.5352 (#1)
  PT Delta        0.7610 (#4)     0.2386 (#4)     0.3845 (#4)

  Ketiga metode memberi PERINGKAT YANG SAMA di sini --
  itu tanda kesimpulannya kuat. Kalau ketiganya berbeda,
  berarti alternatifnya memang berimbang dan pilihannya
  bergantung pada apa yang paling kamu pentingkan.

  Nilai skornya JAUH berbeda antar metode -- jangan pernah
  membandingkan angkanya lintas metode. Yang bisa
  dibandingkan cuma PERINGKATNYA.`,

  proyek: [
    {
      nama: 'SPK Profile Matching seleksi admin media sosial UMKM thrifting (proyek kelompok)',
      isi: `Proyek ini tidak memakai TOPSIS, jadi data tujuh kandidatnya dihitung ulang untuk catatan ini (kelima kriteria benefit, bobot sama). Kandidat yang memberi dirinya nilai 5 di semua kriteria **sama persis dengan bintang sempurna**, sehingga skornya 1,00. Urutan berikutnya mengikuti siapa yang nilainya paling tinggi, yaitu urutan yang ditolak toko ini karena takut mendapat kandidat yang *overqualified*.

Gagasan jarak dari TOPSIS tetap bisa dipakai, asal titik acuannya diganti dengan **profil target** toko (5, 4, 4, 4, 3). Dengan jarak Euclidean ke target, kandidat terdekat berjarak 1,73, dan dialah yang memang menduduki peringkat dua di Profile Matching. Kandidat bernilai 5 semua berjarak 2,65, peringkat ketiga. Pelajarannya: yang menentukan hasil bukan hanya rumusnya, tetapi juga **apa yang dianggap ideal**.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menukar max dan min saat menentukan solusi ideal untuk kriteria cost.',
      kenapa: 'Untuk cost, solusi ideal positif justru mengambil nilai minimum karena makin kecil makin baik. Menukarnya membuat alternatif termahal dianggap ideal, dan seluruh peringkat terbalik tanpa satu pun pesan kesalahan.',
      benar: 'Ingat bahwa A plus selalu berisi nilai TERBAIK, yang berarti max untuk benefit dan min untuk cost. A minus kebalikannya.'
    },
    {
      salah: 'Menaruh D plus di pembilang rumus nilai preferensi.',
      kenapa: 'Alternatif terbaik justru mendapat nilai terkecil, sehingga peringkatnya terbalik. Kesalahan ini mudah terjadi karena D plus terasa lebih alami disebut lebih dulu, padahal yang dicari adalah kejauhan dari yang terburuk.',
      benar: 'Pakai V sama dengan D minus dibagi jumlah D minus dan D plus. Makin jauh dari terburuk berarti makin bagus.'
    },
    {
      salah: 'Memakai rumus normalisasi SAW pada langkah pertama TOPSIS.',
      kenapa: 'TOPSIS memakai normalisasi vektor dengan pembagi akar jumlah kuadrat, bukan pembagian dengan nilai maksimum. Memakai rumus yang salah menghasilkan matriks berbeda, dan jarak ke solusi ideal ikut salah meski langkah berikutnya dikerjakan dengan benar.',
      benar: 'Pakai pembagi akar dari jumlah kuadrat seluruh nilai kolom. Rumusnya sama untuk benefit maupun cost, karena jenis kriteria baru dipakai saat menentukan solusi ideal.'
    },
    {
      salah: 'Membandingkan nilai skor SAW, WP, dan TOPSIS secara langsung.',
      kenapa: 'Ketiganya memakai skala yang sama sekali berbeda. Nilai WP selalu berjumlah satu untuk seluruh alternatif sehingga angkanya kecil, sementara SAW bisa mendekati satu untuk setiap alternatif. Membandingkan angkanya lintas metode tidak bermakna apa pun.',
      benar: 'Bandingkan hanya peringkatnya, bukan nilainya. Kalau ketiga metode memberi peringkat yang sama, kesimpulanmu jauh lebih kuat.'
    },
    {
      salah: 'Menganggap peringkat TOPSIS tidak akan berubah kalau ada alternatif baru ditambahkan.',
      kenapa: 'Solusi ideal positif dan negatif dihitung dari alternatif yang ada, sehingga menambah atau membuang satu alternatif menggeser kedua titik acuan itu. Akibatnya urutan alternatif lain bisa berbalik, dan gejala ini disebut rank reversal.',
      benar: 'Sadari bahwa peringkat TOPSIS bersifat relatif terhadap kumpulan alternatif yang dinilai. Kalau daftarnya berubah, hitung ulang seluruhnya.'
    }
  ],

  analogi: `Bayangkan mencari kos, dan kamu menggambar dua kos khayalan lebih dulu.

**Kos ideal** — termurah, terdekat, terbersih, WiFi tercepat. Ia **tidak ada**; kamu menyusunnya dengan mengambil nilai terbaik dari masing-masing kos yang ada.

**Kos terburuk** — termahal, terjauh, terkotor, WiFi terlambat. Juga tidak ada.

Sekarang untuk setiap kos nyata, kamu bertanya: **seberapa jauh dari kos ideal, dan seberapa jauh dari kos terburuk?**

Dan inilah gagasan yang membuat TOPSIS berbeda: **kedua jarak itu perlu.**

Bayangkan dua kos yang sama-sama berjarak sedang dari kos ideal. Terlihat setara. Tetapi yang satu **juga jauh dari kos terburuk**, sementara yang lain **sangat dekat dengannya**.

Yang kedua berarti: kos itu punya satu-dua keunggulan mencolok, tetapi juga **satu-dua kelemahan yang parah**. Ia berdiri di dekat kedua ujung sekaligus.

Kalau kamu cuma mengukur jarak ke kos ideal, kamu **tidak akan pernah tahu** bedanya.

Untuk **rumus V-nya**, perhatikan arah berpikirnya. Kamu ingin angka besar untuk kos bagus. Kos bagus **dekat ke ideal** dan **jauh dari terburuk**.

Jadi yang ditaruh di atas adalah **jarak dari yang terburuk** — makin jauh dari yang buruk, makin tinggi nilainya. Kalau dibalik, kamu justru akan merekomendasikan kos terburuk dengan penuh keyakinan.

Terakhir, **rank reversal**. Bayangkan kamu sudah memeringkat lima kos, lalu menemukan satu kos baru yang **sangat mahal**. Kos itu langsung menjadi "kos terburuk" versi baru untuk kriteria harga — dan **seluruh acuanmu bergeser**.

Kos yang tadinya kamu anggap mahal kini terlihat wajar. Peringkatnya bisa berubah, **tanpa satu pun kos lama berubah harganya.**`,

  latihan: [
    'Sebutkan lima langkah TOPSIS secara berurutan, dan tunjukkan di langkah mana jenis benefit atau cost dipakai.',
    'Jelaskan perbedaan normalisasi TOPSIS dan normalisasi SAW, lalu jelaskan kenapa rumus TOPSIS sama untuk benefit dan cost.',
    'Tentukan solusi ideal positif dan negatif untuk matriks terbobot dengan kolom harga bersifat cost dan kualitas bersifat benefit.',
    'Jelaskan kenapa rumus nilai preferensi memakai D negatif di pembilang, dan apa yang terjadi kalau ditukar dengan D positif.',
    'Jelaskan kenapa mengukur jarak ke solusi ideal positif saja tidak cukup, dengan contoh dua alternatif berjarak sama.',
    'Jelaskan apa itu rank reversal pada TOPSIS, kenapa ia bisa terjadi, dan apa akibatnya bagi cara melaporkan hasil.'
  ],
  kunci: [
    {
      petunjuk: 'Normalisasi, bobot, ideal, jarak, preferensi. Rumus mana yang berbeda untuk cost?',
      jawab: `1. **Normalisasi vektor**: r = x / √(Σx²)
2. **Matriks terbobot**: y = w × r
3. **Solusi ideal** positif dan negatif ← **di sini jenis benefit atau cost dipakai**
4. **Jarak** ke kedua solusi ideal
5. **Nilai preferensi**: V = D⁻ / (D⁻ + D⁺)

Jenisnya hanya dipakai satu kali. Kalau keliru di langkah 3, tidak ada langkah lain yang memperbaikinya.`
    },
    {
      petunjuk: 'Satu membagi dengan nilai terbaik, yang lain dengan panjang kolomnya.',
      jawab: `| | SAW | TOPSIS |
|---|---|---|
| Pembagi | nilai max atau min | akar jumlah kuadrat |
| Nilai terbaik menjadi | 1 | di bawah 1 |
| Rumus cost | dibalik | **sama** dengan benefit |

**Kenapa sama:** normalisasi TOPSIS hanya bertugas **menghilangkan satuan**. Harga 20 juta dan jarak 30 km menjadi angka yang sebanding. Ia tidak mengatakan mana yang baik.

Arah baik dan buruk baru ditentukan di langkah 3, saat memilih min atau max sebagai titik ideal.

Pada SAW kedua tugas itu dilakukan sekaligus dalam satu rumus, sehingga rumusnya harus dibedakan.`
    },
    {
      petunjuk: 'Untuk harga, yang terbaik adalah yang terkecil. Ambil dari setiap kolom.',
      jawab: `Misalkan matriks terbobotnya:

| | Harga (cost) | Kualitas (benefit) |
|---|---|---|
| A1 | 0,20 | 0,15 |
| A2 | 0,25 | 0,24 |
| A3 | 0,31 | 0,18 |

- **A⁺** = (0,20; 0,24): harga **terkecil** dan kualitas **terbesar**
- **A⁻** = (0,31; 0,15): harga **terbesar** dan kualitas **terkecil**

Tidak ada alternatif yang bernilai (0,20; 0,24). A⁺ memang hanya titik khayalan, gabungan nilai terbaik dari alternatif yang berbeda.`
    },
    {
      petunjuk: 'Makin jauh dari yang terburuk, makin baik. Coba masukkan alternatif yang sama persis dengan yang terbaik.',
      jawab: `Alternatif terbaik punya D⁺ = 0, sehingga V = D⁻ / (D⁻ + 0) = **1**. Alternatif terburuk punya D⁻ = 0, sehingga V = **0**. Jadi nilai besar berarti baik.

Kalau ditukar menjadi V = D⁺ / (D⁻ + D⁺), hasilnya tepat 1 − V. **Peringkatnya terbalik seluruhnya**: yang terburuk mendapat nilai 1.

Ini tidak merusak apa-apa kalau diurutkan dari yang terkecil. Bahayanya kalau rumusnya ditukar, tetapi pengurutannya tidak.`
    },
    {
      petunjuk: 'Gambar dua titik pada jarak yang sama dari titik terbaik, tetapi di arah yang berbeda.',
      bahasa: 'python',
      kode: `from math import dist

terbaik, terburuk = (1.0, 1.0), (0.2, 0.0)
for nama, p in (("P", (0.4, 1.0)), ("Q", (1.0, 0.4))):
    dp, dn = dist(p, terbaik), dist(p, terburuk)
    print(f"{nama} {p}: D+ {dp:.3f}, D- {dn:.3f}, V {dn / (dn + dp):.3f}")`,
      keluaran: `P (0.4, 1.0): D+ 0.600, D- 1.020, V 0.630
Q (1.0, 0.4): D+ 0.600, D- 0.894, V 0.599`,
      catatan: `Kedua alternatif berjarak sama, 0,6, dari yang terbaik. Kalau hanya D⁺ yang dilihat, keduanya seri.

P lebih jauh dari yang terburuk, sehingga menang. P sempurna di kriteria kedua, yang jarak terbaik ke terburuknya 1,0. Q sempurna di kriteria pertama, yang jaraknya hanya 0,8.

Jarak kedua itu memecah seri, dan memperhitungkan seberapa buruk keadaan bisa terjadi di setiap kriteria.`
    },
    {
      petunjuk: 'Titik ideal dibuat dari alternatif yang ikut dibandingkan. Apa yang terjadi kalau pesertanya bertambah?',
      jawab: `**Rank reversal** berarti urutan dua alternatif berbalik karena alternatif **lain** ditambahkan atau dibuang, padahal keduanya sendiri tidak berubah.

**Kenapa bisa terjadi:** pembagi normalisasi dan titik idealnya dihitung dari **semua** alternatif. Alternatif baru yang sangat buruk menggeser A⁻, dan jarak setiap alternatif ke sana berubah dengan kadar yang berbeda.

**Akibatnya untuk laporan:**

- tulis daftar lengkap alternatif yang dibandingkan, karena hasilnya hanya berlaku untuk daftar itu
- buang lebih dulu alternatif yang tidak memenuhi syarat, **sebelum** menghitung
- jangan menulis "A lebih baik dari B" secara mutlak, tetapi "di antara keempat calon ini, A di atas B"
- hitung ulang kalau daftarnya berubah, dan periksa apakah pemenangnya masih sama`
    }
  ]
});


/* ------------------------------------------------------------
   TAMBAHAN dari referensi luar (tiga topik di bawah).

   Tiga topik di atas disusun dari berkas kuliah sendiri. Tiga
   topik berikutnya mengisi pokok bahasan yang lazim di RPS dan
   penelitian SPK kampus lain tetapi tidak ada bahannya di
   drive: AHP (bobot dari perbandingan berpasangan, dengan uji
   konsistensi), Profile Matching (analisis GAP), dan analisis
   sensitivitas bobot beserta rank reversal.

   Topik AHP dan analisis sensitivitas memakai kasus pemilihan
   pemasok yang SAMA dengan topik SAW, WP, dan TOPSIS di atas,
   dan angkanya sudah dicocokkan dengan keluaran topik-topik itu.
   Kasus seleksi asisten praktikum di topik Profile Matching
   adalah data TIRUAN. Semua program benar-benar dijalankan.
   ------------------------------------------------------------ */
TOPICS.push({
  id: 'spk-ahp',
  judul: 'AHP — Bobot dari Perbandingan Berpasangan',
  kategori: 'spk',
  tag: ['AHP', 'perbandingan berpasangan', 'skala Saaty', 'eigenvector', 'rasio konsistensi', 'bobot kriteria'],
  ringkas: 'Manusia buruk memberi bobot "Harga 0,35" tetapi cukup baik menjawab "Harga atau Kualitas, mana lebih penting, dan seberapa?" — AHP mengubah jawaban kedua menjadi yang pertama, lalu memeriksa apakah jawabannya saling bertentangan.',

  fungsi: `**Menurunkan bobot kriteria dari serangkaian perbandingan dua-dua, lalu mengukur apakah perbandingan-perbandingan itu konsisten satu sama lain.**

Di topik SAW, WP, dan TOPSIS, bobotnya — Harga 0,35, Kualitas 0,30, dan seterusnya — diberikan begitu saja. Topik ini menjawab pertanyaan yang pasti muncul saat sidang: **dari mana angka itu?**

Terpakai di:

- **Menentukan bobot** sebelum SAW, WP, atau TOPSIS — kombinasi AHP-SAW dan AHP-TOPSIS sangat umum di tugas akhir
- **Keputusan kelompok** — setiap anggota mengisi perbandingan, dan hasilnya digabung
- **Mendokumentasikan alasan** — matriks perbandingan adalah catatan tertulis tentang apa yang dianggap penting dan seberapa

Yang membuat AHP lebih dari sekadar cara menebak bobot: **rasio konsistensi.** Kalau seseorang bilang Harga 3 kali lebih penting dari Kualitas, dan Kualitas 3 kali lebih penting dari Jarak, tetapi Jarak lebih penting dari Harga — AHP menangkapnya dengan satu angka.`,

  feynman: {
    inti: `Kalau ditanya "dari 100%, berapa persen pentingnya rasa untuk memilih tempat makan?", kebanyakan orang bingung. Tetapi kalau ditanya "rasa atau harga, mana yang lebih penting, dan seberapa?", jawabannya keluar dengan cepat.

AHP memakai kenyataan itu. Ia tidak meminta bobot langsung, melainkan **membandingkan kriteria dua per dua** dengan skala 1 sampai 9, lalu menghitung bobotnya dari semua perbandingan itu.

Kelebihannya, AHP bisa **mendeteksi jawaban yang tidak konsisten**. Kalau kamu bilang rasa lebih penting dari harga, harga lebih penting dari lokasi, tetapi lokasi lebih penting dari rasa, ada yang tidak beres. AHP menghitung **rasio konsistensi**. Bila nilainya di atas 0,1, perbandingannya perlu diulang.`,
    istilah: [
      { awam: 'membandingkan dua per dua', teknis: 'pairwise comparison' },
      { awam: 'skala 1 (sama penting) sampai 9 (mutlak lebih penting)', teknis: 'skala Saaty' },
      { awam: 'jawaban yang saling bertentangan', teknis: 'inkonsistensi' },
      { awam: 'ukuran kekonsistenan', teknis: 'consistency ratio (CR < 0,1)' },
      { awam: 'bobot hasil perbandingan', teknis: 'eigenvector / priority vector' },
      { awam: 'tujuan, kriteria, pilihan bertingkat', teknis: 'hierarki AHP' }
    ],
    uji: [
      'Kenapa perbandingan dua per dua lebih mudah dijawab daripada bobot langsung?',
      'Berapa perbandingan yang dibutuhkan untuk 5 kriteria?',
      'Apa yang harus dilakukan bila rasio konsistensi melebihi 0,1?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun matriks perbandingan berpasangan, menghitung bobot dengan eigenvector dan dengan cara rata-rata kolom, menghitung CR, menemukan penilaian yang paling bertentangan, dan memakai bobotnya di SAW.',
    alat: ['Python 3', 'Lembar isian perbandingan untuk pengambil keputusan'],
    langkah: [
      { judul: 'Isi perbandingan segitiga atas',
        isi: `Untuk n kriteria ada n(n − 1)/2 pasangan — 6 untuk empat kriteria. Untuk setiap pasangan, tanyakan: mana yang lebih penting, dan seberapa, dengan skala Saaty:

- 1 sama penting
- 3 sedikit lebih penting
- 5 lebih penting
- 7 sangat lebih penting
- 9 mutlak lebih penting
- 2, 4, 6, 8 di antaranya` },
      { judul: 'Lengkapi dengan kebalikannya',
        isi: `Diagonal selalu 1. Kalau Harga : Jarak = 3, maka Jarak : Harga = 1/3. Seluruh segitiga bawah terisi otomatis.` },
      { judul: 'Hitung bobot dengan rata-rata kolom',
        isi: `Jumlahkan setiap kolom, bagi setiap isi dengan jumlah kolomnya, lalu rata-ratakan setiap baris. Ini cara yang lazim di buku dan bisa dikerjakan dengan tangan.` },
      { judul: 'Hitung bobot dengan eigenvector',
        isi: `Bobot yang sebenarnya didefinisikan AHP adalah eigenvector utama matriksnya. Pakai power iteration — kalikan matriks dengan vektor bobot berulang-ulang, normalkan jumlahnya menjadi 1.

Untuk matriks yang cukup konsisten, hasilnya hampir sama dengan cara rata-rata kolom.` },
      { judul: 'Hitung λmaks, CI, dan CR',
        isi: `λmaks = rata-rata dari (A·w)ᵢ / wᵢ. CI = (λmaks − n)/(n − 1). CR = CI / RI, dengan RI indeks acak Saaty: 0,58 untuk n = 3; 0,90 untuk 4; 1,12 untuk 5; 1,24 untuk 6.

CR di bawah 0,1 dianggap cukup konsisten.` },
      { judul: 'Kalau CR ≥ 0,1, cari sel yang bertentangan',
        isi: `Untuk setiap pasangan, bandingkan penilaiannya dengan rasio bobot yang dihasilkan: aᵢⱼ × wⱼ / wᵢ. Pasangan dengan simpangan terbesar adalah yang paling bertentangan dengan penilaian lainnya.

Kembalikan pasangan itu kepada penilai untuk ditinjau — jangan diubah sendiri.` },
      { judul: 'Pakai bobotnya di metode MADM',
        isi: `Masukkan bobot AHP ke SAW, WP, atau TOPSIS. Laporkan matriks perbandingan, bobot, dan CR-nya di bab metodologi, supaya pembaca bisa menelusuri dari mana bobotnya datang.` }
    ],
    cek: [
      'Matriks perbandinganmu punya diagonal 1 dan setiap isi segitiga bawah adalah kebalikan segitiga atas',
      'Bobot eigenvector dan bobot rata-rata kolommu hampir sama untuk matriks yang konsisten',
      'CR yang kamu laporkan di bawah 0,1, atau kamu sudah meninjau ulang penilaiannya',
      'Kamu bisa menunjuk pasangan mana yang paling bertentangan pada matriks yang tidak konsisten'
    ]
  },

  judulLogicSyntax: 'Bedah Rumus — kenapa bobotnya eigenvector',

  konsep: `Topik pengantar SPK menyebut dua cara menentukan bobot: ditetapkan langsung oleh pengambil keputusan, atau dihitung dengan metode seperti **AHP** — Analytic Hierarchy Process. Topik ini membahas yang kedua, dengan kasus pemilihan pemasok yang sama dengan topik SAW, WP, dan TOPSIS.

**Kenapa perbandingan dua-dua**

Minta seorang manajer menulis "bobot Harga berapa?", dan ia akan ragu: 0,3? 0,35? 0,4? Angka itu tidak punya pegangan.

Tanyakan "Harga atau Kualitas, mana yang lebih penting?", dan ia bisa menjawab dengan yakin. Otak manusia jauh lebih baik membandingkan dua hal daripada memberi angka mutlak pada satu hal. AHP memanfaatkan itu: kumpulkan banyak perbandingan kecil, lalu biarkan matematika menyusunnya menjadi bobot.

**Matriks perbandingan**

| | Harga | Kualitas | Jarak | Ketepatan |
|---|---|---|---|---|
| Harga | 1 | 1 | 3 | 2 |
| Kualitas | 1 | 1 | 2 | 1 |
| Jarak | 1/3 | 1/2 | 1 | 1/2 |
| Ketepatan | 1/2 | 1 | 2 | 1 |

Isi baris i kolom j: seberapa lebih penting kriteria i dibanding j. Harga 3 kali lebih penting dari Jarak, jadi Jarak : Harga = 1/3. Hanya enam isi di atas diagonal yang benar-benar ditanyakan.

**Bobot**

| Kriteria | Eigenvector | Rata-rata kolom |
|---|---|---|
| Harga | 0,3659 | 0,3645 |
| Kualitas | 0,2778 | 0,2777 |
| Jarak | 0,1238 | 0,1242 |
| Ketepatan | 0,2326 | 0,2336 |

Kedua cara hampir sama — selisihnya di digit ketiga. Rata-rata kolom adalah pendekatan eigenvector yang bisa dihitung dengan tangan; untuk matriks yang konsisten, keduanya sepakat.

Bobot ini dekat dengan bobot di topik SAW (0,35 · 0,30 · 0,15 · 0,20), dan SAW dengan bobot AHP tetap memilih **PT Gama** — skornya 0,8522, dibanding 0,8484 dengan bobot lama.

**Konsistensi**

Kalau semua penilaian konsisten sempurna — aᵢⱼ tepat sama dengan wᵢ/wⱼ — maka eigenvalue terbesar matriksnya **tepat n**. Program membuktikannya: matriks yang dibangun dari bobot 0,35 · 0,30 · 0,15 · 0,20 memberi λmaks = 4,0000 dan bobot yang sama persis kembali.

Penilaian manusia tidak pernah sempurna, jadi λmaks sedikit di atas n. Seberapa jauh di atas n adalah ukuran ketidakkonsistenan:

- **CI** = (λmaks − n)/(n − 1)
- **CR** = CI / RI, dengan RI rata-rata CI dari matriks yang diisi **acak**

CR membandingkan penilaianmu dengan penilaian acak. CR = 0,1 berarti ketidakkonsistenanmu sepersepuluh ketidakkonsistenan orang yang mengisi sembarangan — batas yang dipakai Saaty.

Matriks di atas: λmaks = 4,0458, CI = 0,0153, **CR = 0,0170**. Konsisten.

**Penilaian yang bertentangan**

Sekarang penilainya mengisi: Harga 3 kali Kualitas, Kualitas 3 kali Jarak — tetapi Jarak 2 kali Harga.

Kalau dua penilaian pertama benar, Harga seharusnya sekitar 9 kali Jarak. Penilaian ketiga bilang setengahnya. Hasilnya: λmaks = 4,9172, **CR = 0,3397** — lebih dari tiga kali batas.

AHP tidak menolak penilaian itu; ia tetap menghasilkan bobot. Tetapi CR membongkarnya, dan program bisa menunjuk sel yang paling bertentangan:

| Pasangan | Menyimpang dari bobotnya sendiri |
|---|---|
| Harga vs Jarak | 3,04 kali |
| Kualitas vs Jarak | 2,61 kali |
| Harga vs Kualitas | 2,27 kali |

Pasangan Harga vs Jarak — yang memang diisi terbalik — ada di urutan teratas. Pasangan itulah yang dikembalikan kepada penilai.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "def bobot_eigen(A, ulang=100):\n    n = len(A)\n    w = [1 / n] * n\n    for _ in range(ulang):\n        w2 = [sum(A[i][j] * w[j] for j in range(n)) for i in range(n)]\n        s = sum(w2)\n        w = [x / s for x in w2]          # jumlah bobot = 1\n    return w\n\ndef konsistensi(A, w):\n    n = len(A)\n    Aw = [sum(A[i][j] * w[j] for j in range(n)) for i in range(n)]\n    lam = sum(Aw[i] / w[i] for i in range(n)) / n\n    CI = (lam - n) / (n - 1)\n    return lam, CI, CI / RI[n]",
      penjelasan: `Dua fungsi pendek yang berisi seluruh matematika AHP — dan satu gagasan dari Aljabar Linear yang membuat keduanya masuk akal.

**Kenapa bobot adalah eigenvector.**

Bayangkan bobot sejati w sudah diketahui, dan penilai sempurna. Maka setiap isi matriks tepat aᵢⱼ = wᵢ/wⱼ.

Kalikan matriks itu dengan w. Baris i menjadi jumlah (wᵢ/wⱼ) · wⱼ atas semua j = n · wᵢ. Jadi **A w = n w**: w adalah eigenvector A, dengan eigenvalue n.

AHP membalik logika itu. Diberi matriks penilaian yang tidak sempurna, cari vektor yang **paling mendekati** sifat itu — eigenvector utamanya. Itu definisi bobot AHP.

**Kenapa power iteration.**

Matriks perbandingan AHP semua isinya positif. Untuk matriks seperti itu, eigenvector utamanya dijamin punya semua isi positif, dan power iteration — mengalikan berulang-ulang — dijamin menujunya. Itu power iteration yang sama dengan topik Transformasi Linear & Eigenvector di Aljabar Linear, dan yang sama dengan PageRank.

Menormalkan dengan membagi jumlah — bukan panjang vektor — membuat hasilnya langsung berupa bobot yang berjumlah 1.

**Kenapa λmaks dihitung dengan rata-rata (Aw)ᵢ / wᵢ.**

Kalau w benar-benar eigenvector, (Aw)ᵢ / wᵢ sama untuk setiap i — itulah λ. Merata-ratakan semuanya adalah cara praktis yang juga dipakai di buku-buku: tidak butuh eigenvalue yang dihitung terpisah.

**Kenapa CI dibagi (n − 1).**

Untuk matriks perbandingan berpasangan yang isinya positif dan saling berkebalikan, λmaks tidak pernah lebih kecil dari n, dan tepat n hanya kalau konsisten sempurna. Kelebihannya, λmaks − n, dibagi n − 1 supaya CI kira-kira adalah rata-rata "ketidakcocokan" per eigenvalue lainnya — sehingga ukuran untuk matriks 3 × 3 dan 7 × 7 bisa dibandingkan.

**Dan kenapa dibagi RI.**

Matriks yang lebih besar punya lebih banyak kesempatan untuk tidak konsisten, bahkan kalau diisi dengan niat baik. RI — rata-rata CI dari ribuan matriks acak berukuran sama — menjadi pembandingnya. CR = CI/RI menjawab: dibanding orang yang mengisi sembarangan, seberapa tidak konsisten penilaian ini?`
    },
    {
      bahasa: 'python',
      kode: "for i in range(n):\n    for j in range(i + 1, n):\n        # penilaian dibanding rasio bobot yang dihasilkan\n        simpang = B[i][j] * wb[j] / wb[i]\n        calon.append((max(simpang, 1 / simpang), i, j))\ncalon.sort(reverse=True)\n\n# Harga vs Jarak      menyimpang 3.04x\n# Kualitas vs Jarak   menyimpang 2.61x\n# Harga vs Kualitas   menyimpang 2.27x",
      penjelasan: `CR memberi tahu **bahwa** ada yang tidak konsisten. Lima baris ini memberi tahu **di mana**.

**Gagasannya.**

Setelah bobot w dihitung dari seluruh matriks, setiap pasangan (i, j) punya "rasio yang seharusnya": wᵢ/wⱼ. Kalau penilaian aᵢⱼ konsisten dengan penilaian-penilaian lain, ia dekat dengan rasio itu, dan aᵢⱼ × wⱼ/wᵢ dekat dengan 1.

Penilaian yang bertentangan dengan sisanya akan jauh dari 1 — ke atas atau ke bawah.

**Kenapa max(simpang, 1/simpang).**

Menyimpang 3 kali ke atas dan 3 kali ke bawah sama buruknya. Mengambil yang lebih besar dari simpang dan kebalikannya membuat keduanya menjadi 3, sehingga bisa diurutkan dalam satu daftar.

**Membaca hasilnya.**

Pasangan Harga vs Jarak di urutan teratas — dan memang itu sel yang sengaja diisi terbalik. Dua pasangan berikutnya ikut menyimpang karena bobot yang dihasilkan sudah "ditarik" oleh sel yang salah itu.

Karena itu yang dikembalikan kepada penilai adalah pasangan teratas saja, bukan semuanya. Setelah satu sel itu diperbaiki, hitung ulang — biasanya CR langsung turun di bawah 0,1, dan sel-sel lain tidak lagi menyimpang.

**Satu aturan penting: jangan memperbaiki sendiri.**

Godaan terbesar saat CR terlalu tinggi adalah mengubah angkanya sampai CR lolos. Itu membuat bobotnya bukan lagi penilaian pengambil keputusan, melainkan karangan analis — dan menghapus satu-satunya alasan memakai AHP.

Yang benar: tunjukkan pasangan yang bertentangan kepada penilai, jelaskan kenapa bertentangan ("kalau Harga 3 kali Kualitas dan Kualitas 3 kali Jarak, Harga seharusnya sekitar 9 kali Jarak"), dan biarkan ia memutuskan penilaian mana yang ia maksud.`
    }
  ],

  kode: { python: String.raw`# ============================================
# AHP: bobot dari perbandingan berpasangan
# ============================================
import math

KRITERIA = ["Harga", "Kualitas", "Jarak", "Ketepatan"]
# Indeks Acak (RI) Saaty untuk n = 1..10
RI = {1: 0, 2: 0, 3: 0.58, 4: 0.90, 5: 1.12, 6: 1.24, 7: 1.32, 8: 1.41, 9: 1.45, 10: 1.49}

def matriks(pasangan, n):
    """Isi matriks perbandingan dari penilaian segitiga atas."""
    A = [[1.0] * n for _ in range(n)]
    for (i, j), nilai in pasangan.items():
        A[i][j] = nilai
        A[j][i] = 1 / nilai
    return A

def bobot_eigen(A, ulang=100):
    """Eigenvector utama lewat power iteration, dinormalkan berjumlah 1."""
    n = len(A)
    w = [1 / n] * n
    for _ in range(ulang):
        w2 = [sum(A[i][j] * w[j] for j in range(n)) for i in range(n)]
        s = sum(w2)
        w = [x / s for x in w2]
    return w

def bobot_kolom(A):
    """Cara hitung tangan: normalkan tiap kolom, lalu rata-ratakan baris."""
    n = len(A)
    jumlah = [sum(A[i][j] for i in range(n)) for j in range(n)]
    return [sum(A[i][j] / jumlah[j] for j in range(n)) / n for i in range(n)]

def konsistensi(A, w):
    n = len(A)
    Aw = [sum(A[i][j] * w[j] for j in range(n)) for i in range(n)]
    lam = sum(Aw[i] / w[i] for i in range(n)) / n
    CI = (lam - n) / (n - 1)
    return lam, CI, CI / RI[n]

def tulis_matriks(A):
    print("  " + " " * 11 + "".join(format(k, ">10") for k in KRITERIA))
    for k, baris in zip(KRITERIA, A):
        teks = []
        for x in baris:
            teks.append(format(x, ".0f") if x >= 1 else "1/" + format(1 / x, ".0f"))
        print("  " + format(k, "<11") + "".join(format(t, ">10") for t in teks))

# --------------------------------------------
# 1. Penilaian yang konsisten
# --------------------------------------------
print("--- perbandingan berpasangan (skala Saaty 1-9) ---")
print("  isi baris i kolom j = seberapa lebih penting i dibanding j")
nilai = {(0, 1): 1, (0, 2): 3, (0, 3): 2,
         (1, 2): 2, (1, 3): 1,
         (2, 3): 1 / 2}
A = matriks(nilai, 4)
tulis_matriks(A)

w = bobot_eigen(A)
wk = bobot_kolom(A)
lam, CI, CR = konsistensi(A, w)
print("\n  kriteria     bobot (eigen)  bobot (rata-rata kolom)")
for k, a, b in zip(KRITERIA, w, wk):
    print("  " + format(k, "<12") + format(a, ">13.4f") + format(b, ">20.4f"))
print("\n  lambda maks = " + format(lam, ".4f") + "   (n = 4; tepat 4 kalau sempurna)")
print("  CI = (lambda - n)/(n - 1) = " + format(CI, ".4f"))
print("  CR = CI / RI(4) = " + format(CI, ".4f") + " / 0.90 = " + format(CR, ".4f")
      + ("  -> KONSISTEN (< 0,1)" if CR < 0.1 else "  -> TIDAK konsisten"))

# --------------------------------------------
# 2. Penilaian yang saling bertentangan
# --------------------------------------------
print("\n--- penilaian yang bertentangan ---")
print("  Harga 3x Kualitas, Kualitas 3x Jarak, tetapi Jarak 2x Harga")
buruk = dict(nilai)
buruk[(0, 1)] = 3
buruk[(1, 2)] = 3
buruk[(0, 2)] = 1 / 2          # Jarak lebih penting dari Harga?!
B = matriks(buruk, 4)
wb = bobot_eigen(B)
lam, CI, CR = konsistensi(B, wb)
print("  lambda maks = " + format(lam, ".4f") + ", CI = " + format(CI, ".4f")
      + ", CR = " + format(CR, ".4f") + ("  -> KONSISTEN" if CR < 0.1 else "  -> TIDAK konsisten"))
print("  Kalau Harga 3x Kualitas dan Kualitas 3x Jarak, maka Harga")
print("  seharusnya sekitar 9x Jarak -- bukan setengahnya. AHP tidak")
print("  menolak penilaian ini, tetapi CR membongkarnya.")

print("\n  mencari sel yang paling bertentangan:")
n = 4
calon = []
for i in range(n):
    for j in range(i + 1, n):
        # rasio penilaian terhadap rasio bobot yang dihasilkan
        simpang = B[i][j] * wb[j] / wb[i]
        calon.append((max(simpang, 1 / simpang), i, j))
calon.sort(reverse=True)
for s, i, j in calon[:3]:
    print("  " + format(KRITERIA[i] + " vs " + KRITERIA[j], "<22") + "menyimpang "
          + format(s, ".2f") + "x dari bobotnya sendiri")

# --------------------------------------------
# 3. Matriks yang dibangun dari bobot: konsisten sempurna
# --------------------------------------------
print("\n--- matriks dari bobot yang sudah ada: a_ij = w_i / w_j ---")
w_topik = [0.35, 0.30, 0.15, 0.20]
C = [[a / b for b in w_topik] for a in w_topik]
wc = bobot_eigen(C)
lam, CI, CR = konsistensi(C, wc)
print("  bobot topik SAW : " + "  ".join(format(x, ".2f") for x in w_topik))
print("  bobot kembali   : " + "  ".join(format(x, ".2f") for x in wc))
print("  lambda maks = " + format(lam, ".4f") + ", CR = " + format(abs(CR), ".4f"))
print("  Penilaian yang sepenuhnya konsisten punya lambda maks tepat n.")

# --------------------------------------------
# 4. Bobot AHP dipakai di SAW
# --------------------------------------------
print("\n--- bobot AHP dipakai untuk memilih pemasok (SAW) ---")
ALT = ["PT Alfa", "PT Beta", "PT Gama", "PT Delta"]
JENIS = ["cost", "benefit", "cost", "benefit"]
X = [[25, 4, 30, 90], [30, 5, 45, 95], [20, 3, 20, 80], [28, 4, 35, 88]]
def saw(bobot):
    kol = list(zip(*X))
    skor = []
    for baris in X:
        r = [min(kol[j]) / baris[j] if JENIS[j] == "cost" else baris[j] / max(kol[j])
             for j in range(4)]
        skor.append(sum(b * x for b, x in zip(bobot, r)))
    return skor
for label, bb in [("bobot topik SAW", w_topik), ("bobot AHP", w)]:
    skor = saw(bb)
    urut = sorted(zip(ALT, skor), key=lambda t: -t[1])
    print("  " + format(label, "<18") + "  ".join(a + " " + format(s, ".4f") for a, s in urut[:2])
          + "  ...")` },
  output: `--- perbandingan berpasangan (skala Saaty 1-9) ---
  isi baris i kolom j = seberapa lebih penting i dibanding j
                  Harga  Kualitas     Jarak Ketepatan
  Harga               1         1         3         2
  Kualitas            1         1         2         1
  Jarak             1/3       1/2         1       1/2
  Ketepatan         1/2         1         2         1

  kriteria     bobot (eigen)  bobot (rata-rata kolom)
  Harga              0.3659              0.3645
  Kualitas           0.2778              0.2777
  Jarak              0.1238              0.1242
  Ketepatan          0.2326              0.2336

  lambda maks = 4.0458   (n = 4; tepat 4 kalau sempurna)
  CI = (lambda - n)/(n - 1) = 0.0153
  CR = CI / RI(4) = 0.0153 / 0.90 = 0.0170  -> KONSISTEN (< 0,1)

--- penilaian yang bertentangan ---
  Harga 3x Kualitas, Kualitas 3x Jarak, tetapi Jarak 2x Harga
  lambda maks = 4.9172, CI = 0.3057, CR = 0.3397  -> TIDAK konsisten
  Kalau Harga 3x Kualitas dan Kualitas 3x Jarak, maka Harga
  seharusnya sekitar 9x Jarak -- bukan setengahnya. AHP tidak
  menolak penilaian ini, tetapi CR membongkarnya.

  mencari sel yang paling bertentangan:
  Harga vs Jarak        menyimpang 3.04x dari bobotnya sendiri
  Kualitas vs Jarak     menyimpang 2.61x dari bobotnya sendiri
  Harga vs Kualitas     menyimpang 2.27x dari bobotnya sendiri

--- matriks dari bobot yang sudah ada: a_ij = w_i / w_j ---
  bobot topik SAW : 0.35  0.30  0.15  0.20
  bobot kembali   : 0.35  0.30  0.15  0.20
  lambda maks = 4.0000, CR = 0.0000
  Penilaian yang sepenuhnya konsisten punya lambda maks tepat n.

--- bobot AHP dipakai untuk memilih pemasok (SAW) ---
  bobot topik SAW   PT Gama 0.8484  PT Alfa 0.8095  ...
  bobot AHP         PT Gama 0.8522  PT Alfa 0.8178  ...`,

  kompleksitas: {
    tabel: [
      { operasi: 'Banyaknya pertanyaan untuk n kriteria', waktu: 'n(n − 1)/2', memori: '6 untuk 4 kriteria, 45 untuk 10' },
      { operasi: 'Bobot dengan rata-rata kolom', waktu: 'O(n²)', memori: 'O(n²)' },
      { operasi: 'Bobot dengan power iteration, t putaran', waktu: 'O(t · n²)', memori: 'O(n²)' },
      { operasi: 'λmaks, CI, CR', waktu: 'O(n²)', memori: 'O(n)' },
      { operasi: 'Mencari pasangan paling bertentangan', waktu: 'O(n² log n)', memori: 'O(n²)' }
    ],
    intuisi: `Komputasinya sepele untuk ukuran matriks yang wajar. Yang mahal adalah **manusianya**: banyaknya pertanyaan tumbuh kuadratik. Empat kriteria butuh 6 perbandingan; sepuluh kriteria butuh 45 — dan penilai yang lelah menjawab 45 pertanyaan cenderung tidak konsisten di pertanyaan-pertanyaan terakhir.

Karena itu Saaty menyarankan tidak lebih dari sekitar 7 elemen per matriks. Kalau kriterianya banyak, susun **hierarki**: kelompokkan kriteria menjadi beberapa aspek, bandingkan aspek-aspeknya, lalu bandingkan kriteria di dalam setiap aspek. Bobot akhir adalah hasil kali bobot di sepanjang hierarki — itulah huruf H di AHP.`
  },

  proyek: [
    {
      nama: 'SPK Profile Matching seleksi admin media sosial UMKM thrifting (proyek kelompok)',
      isi: `Bobot proyek ini ditetapkan dengan konvensi Profile Matching: faktor inti 60% dibagi rata ke 3 kriteria, faktor pendukung 40% dibagi rata ke 2 kriteria. Kalau dihitung per kriteria, hasilnya 60% / 3 = 20% dan 40% / 2 = 20%. Artinya **kelima kriteria berbobot sama persis**, dan pembedaan "inti" dan "pendukung" tidak berpengaruh pada nilai total. Pembedaan itu hanya terpakai saat memecah nilai yang seri.

Di sinilah AHP berguna sebagai langkah lanjutan. Pemilik toko diminta membandingkan kelima kriteria dua per dua, yaitu 10 pertanyaan seperti "kecepatan membalas chat atau kemampuan desain, mana yang lebih penting, dan seberapa?". Bobot yang keluar mencerminkan prioritas toko, bukan kebetulan jumlah kriteria. Rasio konsistensinya diperiksa sebelum bobot dipakai.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengisi segitiga bawah matriks dengan angka yang sama seperti segitiga atas.',
      kenapa: 'Kalau Harga 3 kali lebih penting dari Jarak, maka Jarak sepertiga pentingnya Harga, bukan 3 kali. Mengisi keduanya 3 membuat matriks tidak berkebalikan dan bobotnya salah.',
      benar: 'Isi aⱼᵢ = 1/aᵢⱼ untuk setiap pasangan, dan diagonal dengan 1.'
    },
    {
      salah: 'Tidak menghitung CR, atau menghitungnya tanpa melaporkannya.',
      kenapa: 'Tanpa CR, pembaca tidak bisa tahu apakah bobotnya berasal dari penilaian yang masuk akal atau dari penilaian yang saling bertentangan.',
      benar: 'Hitung dan laporkan λmaks, CI, dan CR bersama bobotnya.'
    },
    {
      salah: 'Mengubah isi matriks sendiri sampai CR di bawah 0,1.',
      kenapa: 'Bobotnya tidak lagi mencerminkan penilaian pengambil keputusan, sehingga seluruh alasan memakai AHP hilang.',
      benar: 'Tunjukkan pasangan yang paling bertentangan kepada penilai dan minta ia meninjau ulang penilaiannya.'
    },
    {
      salah: 'Memakai RI yang salah untuk ukuran matriksnya.',
      kenapa: 'RI bergantung pada n. Memakai RI untuk n = 3 (0,58) pada matriks 4 × 4 (seharusnya 0,90) membuat CR terlihat jauh lebih buruk dari sebenarnya.',
      benar: 'Pakai tabel RI Saaty sesuai ukuran matriks, dan ingat bahwa matriks 1 × 1 dan 2 × 2 selalu konsisten.'
    },
    {
      salah: 'Membandingkan terlalu banyak kriteria dalam satu matriks.',
      kenapa: 'Banyaknya pertanyaan tumbuh kuadratik, dan penilai yang lelah makin tidak konsisten. Sepuluh kriteria berarti 45 perbandingan.',
      benar: 'Susun hierarki dengan paling banyak sekitar 7 elemen per matriks.'
    },
    {
      salah: 'Menganggap AHP membuat keputusan menjadi objektif.',
      kenapa: 'AHP menyusun penilaian subjektif secara teratur dan memeriksa konsistensinya, tetapi bobotnya tetap berasal dari pendapat manusia.',
      benar: 'Sebut AHP sebagai cara menurunkan bobot dari penilaian secara terdokumentasi, dan tetap lakukan analisis sensitivitas.'
    }
  ],

  analogi: `Bayangkan kamu diminta memberi **nilai berat** pada empat buah — semangka, nanas, apel, dan anggur — **tanpa timbangan**.

Menebak angka mutlak sulit. "Semangka 4 kilo? 5? Apel 150 gram?" Kamu tidak yakin sama sekali.

Tetapi kalau kamu memegang dua buah sekaligus, satu di tangan kiri dan satu di tangan kanan, kamu bisa bilang dengan cukup yakin: "yang kiri kira-kira tiga kali lebih berat". Itulah perbandingan berpasangan.

**Menyusun bobot.** Kamu memegang setiap pasangan — semangka-nanas, semangka-apel, nanas-apel, dan seterusnya — dan mencatat perbandingannya. Dari catatan itu, bobot relatif keempat buah bisa dihitung, meskipun kamu tidak pernah menimbang satu pun.

**Konsistensi.** Kamu mencatat: semangka 3 kali nanas. Nanas 3 kali apel. Lalu, entah karena lelah atau salah pegang: apel 2 kali semangka.

Tidak mungkin. Kalau semangka 3 kali nanas dan nanas 3 kali apel, semangka seharusnya sekitar 9 kali apel. Catatanmu bertentangan dengan dirinya sendiri — dan tidak ada timbangan yang dibutuhkan untuk mengetahuinya. Cukup memeriksa apakah catatan-catatanmu saling cocok.

Itulah CR. Ia tidak tahu berat sebenarnya buah-buahan itu, tetapi ia tahu kapan catatanmu tidak mungkin semuanya benar.

**Memperbaiki.** Yang kamu lakukan bukan mengubah angkanya di kertas sampai terlihat cocok. Kamu memegang lagi apel dan semangka — pasangan yang paling mencurigakan — dan memeriksa ulang.`,

  latihan: [
    'Susun matriks perbandingan berpasangan untuk tiga kriteria memilih laptop (harga, performa, baterai) menurut pendapatmu sendiri.',
    'Hitung bobot matriks latihan nomor 1 dengan rata-rata kolom secara manual, lalu dengan power iteration.',
    'Hitung λmaks, CI, dan CR matriks latihan nomor 1 dengan RI(3) = 0,58.',
    'Buat matriks 3 × 3 yang sengaja tidak konsisten, lalu tunjukkan CR-nya di atas 0,1.',
    'Bangun matriks dari bobot 0,5, 0,3, 0,2 dengan aᵢⱼ = wᵢ/wⱼ, lalu tunjukkan bahwa λmaks tepat 3.',
    'Pakai fungsi pencari pasangan paling bertentangan pada matriks latihan nomor 4, lalu perbaiki satu sel dan hitung ulang CR.',
    'Hitung skor SAW pemasok dengan bobot AHP dari topik ini, dan bandingkan urutannya dengan bobot topik SAW.',
    'Hitung berapa perbandingan yang dibutuhkan untuk 12 kriteria dalam satu matriks, lalu rancang hierarki tiga aspek yang mengurangi jumlah itu.',
    'Jelaskan dengan kata-katamu sendiri kenapa bobot AHP adalah eigenvector matriks perbandingannya.',
    'Jelaskan kenapa mengubah isi matriks sendiri sampai CR di bawah 0,1 merusak tujuan AHP.'
  ],
  kunci: [
    {
      petunjuk: 'Cukup jawab tiga pertanyaan "mana yang lebih penting, dan berapa kali lipat?" Sisanya kebalikannya.',
      jawab: `Pendapatmu boleh berbeda. Contohnya: harga 2 kali lebih penting dari performa, harga 4 kali lebih penting dari baterai, dan performa 3 kali lebih penting dari baterai.

| | Harga | Performa | Baterai |
|---|---|---|---|
| Harga | 1 | 2 | 4 |
| Performa | 1/2 | 1 | 3 |
| Baterai | 1/4 | 1/3 | 1 |

Hanya tiga angka di atas diagonal yang ditanyakan. Diagonalnya selalu 1, dan bagian bawahnya kebalikannya.

Perhatikan: 2 × 3 = 6, sedangkan yang ditulis untuk harga dan baterai adalah 4. Jadi matriks ini sedikit tidak konsisten, dan itu wajar.`
    },
    {
      petunjuk: 'Bagi setiap kolom dengan jumlahnya, lalu rata-ratakan setiap baris.',
      jawab: `**Dengan tangan:** jumlah kolomnya 1,75; 3,333; dan 8.

| | Harga | Performa | Baterai | Rata-rata |
|---|---|---|---|---|
| Harga | 0,5714 | 0,6000 | 0,5000 | **0,5571** |
| Performa | 0,2857 | 0,3000 | 0,3750 | **0,3202** |
| Baterai | 0,1429 | 0,1000 | 0,1250 | **0,1226** |`,
      bahasa: 'python',
      kode: `A = [[1, 2, 4], [1/2, 1, 3], [1/4, 1/3, 1]]
n = 3
jumlah = [sum(b[j] for b in A) for j in range(n)]
print("rata-rata kolom:", [round(sum(A[i][j] / jumlah[j] for j in range(n)) / n, 4) for i in range(n)])

w = [1 / n] * n
for putaran in range(1, 21):
    w = [sum(a * x for a, x in zip(b, w)) for b in A]
    w = [x / sum(w) for x in w]
    if putaran in (1, 2, 3, 20):
        print(f"putaran {putaran:>2}: {[round(x, 4) for x in w]}")`,
      keluaran: `rata-rata kolom: [0.5571, 0.3202, 0.1226]
putaran  1: [0.535, 0.3439, 0.121]
putaran  2: [0.5595, 0.3194, 0.1211]
putaran  3: [0.5586, 0.3195, 0.122]
putaran 20: [0.5584, 0.3196, 0.122]`,
      catatan: 'Keduanya berbeda di angka ketiga. Power iteration sudah tidak bergerak lagi setelah beberapa putaran.'
    },
    {
      petunjuk: 'Kalikan matriks dengan bobotnya, bagi setiap hasil dengan bobotnya, lalu rata-ratakan.',
      bahasa: 'python',
      kode: `A = [[1, 2, 4], [1/2, 1, 3], [1/4, 1/3, 1]]
w = [1 / 3] * 3
for _ in range(100):
    w = [sum(a * x for a, x in zip(b, w)) for b in A]
    w = [x / sum(w) for x in w]
Aw = [sum(a * x for a, x in zip(b, w)) for b in A]
lam = sum(p / q for p, q in zip(Aw, w)) / 3
CI = (lam - 3) / 2
print(f"lambda maks {lam:.4f}, CI {CI:.4f}, CR {CI / 0.58:.4f}")`,
      keluaran: 'lambda maks 3.0183, CI 0.0091, CR 0.0158',
      catatan: `**CR di bawah 0,1**, jadi penilaiannya cukup konsisten dan bobotnya boleh dipakai.

Artinya, ketidakkonsistenanmu hanya sebagian kecil dari ketidakkonsistenan orang yang mengisi matriksnya secara acak.`
    },
    {
      petunjuk: 'Buat A lebih penting dari B, B lebih penting dari C, lalu C lebih penting dari A.',
      bahasa: 'python',
      kode: `def cr(A):
    w = [1 / 3] * 3
    for _ in range(200):
        w = [sum(a * x for a, x in zip(b, w)) for b in A]
        w = [x / sum(w) for x in w]
    lam = sum(sum(a * x for a, x in zip(b, w)) / wi for b, wi in zip(A, w)) / 3
    return lam, (lam - 3) / 2 / 0.58

lam, c = cr([[1, 3, 1/2], [1/3, 1, 4], [2, 1/4, 1]])
print(f"lambda maks {lam:.3f}, CR {c:.2f}")`,
      keluaran: 'lambda maks 4.231, CR 1.06',
      catatan: `Isinya: harga 3 kali performa, performa 4 kali baterai, tetapi baterai 2 kali harga. Seperti batu, gunting, dan kertas: tidak ada pemenang yang jelas.

CR-nya di atas 1, artinya lebih buruk daripada mengisi secara acak. Bobotnya tetap keluar, dan justru itu bahayanya. Tanpa memeriksa CR, orang akan memakainya.`
    },
    {
      petunjuk: 'Setiap isi adalah perbandingan dua bobot. Jumlahkan satu baris dari A × w.',
      bahasa: 'python',
      kode: `w = [0.5, 0.3, 0.2]
A = [[a / b for b in w] for a in w]
for b in A:
    print([round(x, 3) for x in b])
Aw = [sum(x * y for x, y in zip(b, w)) for b in A]
print("A x w =", [round(x, 3) for x in Aw], " dibagi w =", [round(x / y, 3) for x, y in zip(Aw, w)])`,
      keluaran: `[1.0, 1.667, 2.5]
[0.6, 1.0, 1.5]
[0.4, 0.667, 1.0]
A x w = [1.5, 0.9, 0.6]  dibagi w = [3.0, 3.0, 3.0]`,
      catatan: `**Buktinya:** baris ke-i dari A × w adalah Σⱼ (wᵢ / wⱼ) × wⱼ = Σⱼ wᵢ = 3wᵢ.

Jadi A × w = **3w**, tepat. Itulah arti λ = 3 = n.

λmaks tidak pernah kurang dari n. Makin tidak konsisten penilaiannya, makin jauh di atas n. Karena itu CI mengukur λmaks − n.`
    },
    {
      petunjuk: 'Bandingkan setiap isi matriks dengan perbandingan bobot yang dihasilkan. Yang paling jauh bedanya dicurigai.',
      bahasa: 'python',
      kode: `def hitung(A):
    w = [1 / 3] * 3
    for _ in range(200):
        w = [sum(a * x for a, x in zip(b, w)) for b in A]
        w = [x / sum(w) for x in w]
    lam = sum(sum(a * x for a, x in zip(b, w)) / wi for b, wi in zip(A, w)) / 3
    return w, (lam - 3) / 2 / 0.58

NAMA = ["harga", "performa", "baterai"]
A = [[1, 3, 1/2], [1/3, 1, 4], [2, 1/4, 1]]
w, c = hitung(A)
print(f"CR awal {c:.2f}")
for i in range(3):
    for j in range(i + 1, 3):
        s = A[i][j] * w[j] / w[i]
        print(f"  {NAMA[i]} : {NAMA[j]} ditulis {A[i][j]:g}, menyimpang {max(s, 1 / s):.2f} kali")
for i, j, baru in ((0, 1, 1/8), (1, 2, 1/6), (0, 2, 12)):
    B = [b[:] for b in A]
    B[i][j], B[j][i] = baru, 1 / baru
    print(f"kalau {NAMA[i]} : {NAMA[j]} diganti {baru:.3g}, CR {hitung(B)[1]:.2f}")`,
      keluaran: `CR awal 1.06
  harga : performa ditulis 3, menyimpang 2.88 kali
  harga : baterai ditulis 0.5, menyimpang 2.88 kali
  performa : baterai ditulis 4, menyimpang 2.88 kali
kalau harga : performa diganti 0.125, CR 0.00
kalau performa : baterai diganti 0.167, CR 0.00
kalau harga : baterai diganti 12, CR 0.00`,
      catatan: `Untuk matriks 3 × 3, ketiga simpangannya **sama besar**. Satu sel mana pun bisa disalahkan, dan mengganti salah satunya membuat CR menjadi nol. Jadi program tidak bisa tahu sel mana yang keliru.

Yang masuk akal adalah **bertanya lagi** kepada penilainya. Di sini, "baterai lebih penting dari harga" bertentangan dengan dua jawaban lain yang searah, jadi tanyakan itu lebih dulu.

Angka 12 juga menunjukkan hal lain: skala Saaty hanya sampai 9. Jadi kemungkinan jawaban yang lain pun terlalu tinggi.`
    },
    {
      petunjuk: 'Pakai bobot 0,3659, 0,2778, 0,1238, dan 0,2326.',
      bahasa: 'python',
      kode: `ALT = ["Alfa", "Beta", "Gama", "Delta"]
X = [[25, 4, 30, 90], [30, 5, 45, 95], [20, 3, 20, 80], [28, 4, 35, 88]]
COST = [True, False, True, False]
kol = list(zip(*X))
for nama, W in (("bobot SAW", [0.35, 0.30, 0.15, 0.20]), ("bobot AHP", [0.3659, 0.2778, 0.1238, 0.2326])):
    skor = [sum(w * (min(k) / x if c else x / max(k)) for w, k, x, c in zip(W, kol, b, COST)) for b in X]
    print(nama, " > ".join(f"{a} {v:.4f}" for v, a in sorted(zip(skor, ALT), reverse=True)))`,
      keluaran: `bobot SAW Gama 0.8484 > Alfa 0.8095 > Beta 0.8000 > Delta 0.7610
bobot AHP Gama 0.8523 > Alfa 0.8179 > Beta 0.8094 > Delta 0.7698`,
      catatan: `Urutannya **sama persis**. Bobot AHP hanya sedikit berbeda dari bobot yang ditulis langsung, jadi ini tidak mengejutkan.

Nilai tambah AHP di sini bukan pada hasilnya, tetapi pada **alasannya**. "0,3659 karena harga dinilai 3 kali lebih penting dari jarak" lebih mudah dipertanggungjawabkan daripada "0,35 karena kira-kira segitu".`
    },
    {
      petunjuk: 'Banyaknya pasangan dari n hal adalah n(n − 1)/2.',
      jawab: `Untuk 12 kriteria: 12 × 11 / 2 = **66 perbandingan**. Tidak ada orang yang bisa menjawab 66 pertanyaan dengan teliti.

**Hierarki tiga aspek**, masing-masing 4 kriteria:

| Aspek | Kriteria |
|---|---|
| Biaya | harga, ongkos kirim, syarat bayar, garansi |
| Mutu | kualitas, konsistensi, sertifikat, tingkat cacat |
| Layanan | ketepatan, jarak, tanggapan, kelengkapan |

- membandingkan 3 aspek: 3 pertanyaan
- di dalam setiap aspek: 4 × 3 / 2 = 6 pertanyaan, dikali 3 aspek menjadi 18

Totalnya **21 pertanyaan**, kurang dari sepertiga semula.

Bobot akhirnya bobot aspek dikali bobot di dalam aspek. Kalau Biaya 0,5 dan harga 0,6 di dalamnya, bobot harga 0,30.

Pertanyaannya juga lebih mudah dijawab, karena yang dibandingkan sejenis.`
    },
    {
      petunjuk: 'Kalikan matriks dengan bobot yang benar. Apa yang terjadi pada bobotnya?',
      jawab: `Bayangkan bobot yang sebenarnya w. Isi matriks di baris harga adalah "harga dibanding setiap kriteria lain".

Kalikan setiap perbandingan itu dengan bobot kriteria lainnya. "Harga 2 kali performa" dikali bobot performa menghasilkan bobot harga. "Harga 4 kali baterai" dikali bobot baterai juga menghasilkan **bobot harga**. Jadi setiap kriteria memberi satu "kesaksian" tentang bobot harga, dan menjumlahkannya memberi n kali bobot harga.

Artinya A × w = n × w. Matriksnya hanya **memperpanjang** w tanpa mengubah arahnya. Vektor yang diperlakukan begitu disebut **eigenvector**.

Kalau penilaiannya tidak konsisten, kesaksiannya berbeda-beda. Eigenvector utama adalah bobot yang paling cocok dengan semua kesaksian itu sekaligus.`
    },
    {
      petunjuk: 'CR mengukur kejujuran jawabannya. Apa yang diukur kalau jawabannya kamu ubah?',
      jawab: `Matriks itu berisi **pendapat pengambil keputusan**. CR yang tinggi memberi tahu bahwa pendapat itu saling bertentangan, mungkin karena pertanyaannya tidak dipahami.

Kalau kamu mengubah angkanya sendiri sampai CR turun, yang tertulis bukan lagi pendapat mereka, tetapi **pendapatmu** yang diberi nama mereka. CR-nya bagus, dan bobotnya tidak berarti.

Itu seperti menurunkan angka di termometer supaya pasien terlihat sembuh.

**Yang benar:** tunjukkan pasangan yang paling bertentangan kepada penilainya, tanyakan lagi, dan catat jawaban sebelum serta sesudahnya di laporan. Kalau setelah ditanya mereka tetap pada jawabannya, laporkan CR yang tinggi itu apa adanya.`
    }
  ]
});


TOPICS.push({
  id: 'spk-profile-matching',
  judul: 'Profile Matching — Kecocokan dengan Profil Ideal',
  kategori: 'spk',
  tag: ['Profile Matching', 'GAP', 'core factor', 'secondary factor', 'profil ideal', 'seleksi'],
  ringkas: 'Bukan mencari yang paling tinggi, melainkan yang paling pas — dan kenapa kandidat yang unggul di semua bidang bisa kalah.',

  fungsi: `**Mengurutkan kandidat berdasarkan seberapa dekat mereka dengan satu profil ideal yang ditetapkan lebih dulu.**

SAW, WP, TOPSIS, dan AHP semuanya bertanya "siapa yang terbaik?". Profile Matching bertanya hal yang berbeda: **"siapa yang paling cocok?"**

Terpakai di:

- **Seleksi dan penempatan pegawai** — setiap jabatan punya profil kompetensi yang dibutuhkan
- **Seleksi asisten, pengurus organisasi, atau peserta program** — terutama bila ada gambaran jelas tentang orang yang dicari
- **Tugas akhir SPK** — Profile Matching sering dipakai sendiri atau digabung dengan AHP untuk bobot aspeknya

Yang paling penting dipahami — dan paling sering tidak disadari pemakainya: **kelebihan di atas target dihukum.** Nilai yang melampaui profil ideal mendapat bobot lebih rendah daripada nilai yang pas. Itu disengaja, dan cocok untuk sebagian keputusan — tetapi keliru untuk kriteria yang memang makin tinggi makin baik.`,

  feynman: {
    inti: `Mencari sepatu bukan mencari ukuran **terbesar**, melainkan yang **paling pas**. Sepatu kebesaran sama tidak nyamannya dengan sepatu kekecilan.

Profile Matching bekerja dengan cara itu. Setiap kriteria punya **target**. Selisih nilai kandidat dengan target disebut **GAP**. GAP 0 berarti pas dan mendapat nilai tertinggi. Makin jauh dari 0, ke atas atau ke bawah, makin kecil nilainya. Biasanya kelebihan dihukum sedikit lebih ringan daripada kekurangan.

Kriteria lalu dibagi dua kelompok: **faktor inti** yang paling menentukan, dan **faktor pendukung**. Nilai keduanya digabung dengan persentase, misalnya 60 dan 40.

Metode ini cocok untuk mencari orang yang sesuai sebuah jabatan, karena kandidat yang terlalu tinggi kemampuannya juga punya risiko: cepat bosan, lalu pindah.`,
    istilah: [
      { awam: 'ukuran yang dicari', teknis: 'profil target / ideal' },
      { awam: 'selisih dengan target', teknis: 'GAP' },
      { awam: 'tabel nilai untuk setiap selisih', teknis: 'konversi bobot GAP' },
      { awam: 'kriteria paling menentukan', teknis: 'core factor (NCF)' },
      { awam: 'kriteria penunjang', teknis: 'secondary factor (NSF)' },
      { awam: 'kebesaran', teknis: 'overqualified' }
    ],
    uji: [
      'Kenapa kandidat dengan nilai tertinggi di semua kriteria belum tentu terbaik di Profile Matching?',
      'Kenapa GAP +1 biasanya dinilai sedikit lebih tinggi daripada GAP -1?',
      'Dengan 3 faktor inti dan 2 faktor pendukung, kenapa pembagian 60:40 membuat semua kriteria berbobot sama?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun profil ideal, menghitung GAP dan bobotnya, memisahkan faktor inti dan pendukung, menghitung nilai akhir per kandidat, dan menilai apakah Profile Matching memang metode yang tepat untuk keputusanmu.',
    alat: ['Python 3', 'Daftar kompetensi dan target yang disepakati dengan pengambil keputusan'],
    langkah: [
      { judul: 'Tentukan aspek dan faktornya',
        isi: `Kelompokkan faktor penilaian ke dalam aspek. Contoh seleksi asisten praktikum: aspek Teknis (nilai mata kuliah, tes koding, pengalaman) dan aspek Sikap (komunikasi, kedisiplinan).` },
      { judul: 'Tetapkan target setiap faktor',
        isi: `Pada skala yang sama dengan penilaian — misalnya 1 sampai 5 — tentukan nilai yang **dibutuhkan**, bukan yang tertinggi. Asisten praktikum butuh nilai mata kuliah 4, bukan harus 5.

Target inilah inti metodenya. Target yang asal 5 semua membuat Profile Matching sama dengan "cari yang tertinggi" dengan cara yang lebih rumit.` },
      { judul: 'Tandai faktor inti dan pendukung',
        isi: `Faktor inti (core factor) adalah yang paling dibutuhkan jabatan itu; faktor pendukung (secondary factor) melengkapinya. Porsi yang lazim: inti 60 persen, pendukung 40 persen.` },
      { judul: 'Hitung GAP dan ubah menjadi bobot',
        isi: `GAP = nilai − target. Ubah dengan tabel bobot GAP:

- 0 → 5
- +1 → 4,5 dan −1 → 4
- +2 → 3,5 dan −2 → 3
- +3 → 2,5 dan −3 → 2
- +4 → 1,5 dan −4 → 1

Kekurangan dihukum sedikit lebih berat daripada kelebihan yang sama besar.` },
      { judul: 'Hitung nilai per aspek',
        isi: `NCF = rata-rata bobot GAP faktor inti. NSF = rata-rata bobot GAP faktor pendukung. Nilai aspek = 0,6 × NCF + 0,4 × NSF.` },
      { judul: 'Gabungkan aspek dan urutkan',
        isi: `Nilai akhir = jumlah bobot aspek × nilai aspek — misalnya 0,6 untuk Teknis dan 0,4 untuk Sikap. Bobot aspek bisa ditetapkan langsung atau dihitung dengan AHP.` },
      { judul: 'Uji dengan pertanyaan kuncinya',
        isi: `Tanyakan kepada pengambil keputusan: "kalau ada kandidat yang melampaui target di semua faktor teknis, apakah ia seharusnya kalah dari kandidat yang pas?"

Kalau jawabannya tidak, Profile Matching bukan metode yang tepat — atau tabel bobot GAP-nya harus diubah supaya kelebihan tidak dihukum.` }
    ],
    cek: [
      'Setiap faktor punya target yang disepakati, dan tidak semuanya bernilai maksimum',
      'Kamu bisa menghitung NCF, NSF, nilai aspek, dan nilai akhir satu kandidat dengan tangan',
      'Kamu bisa menjelaskan kenapa kandidat yang unggul di semua bidang teknis bisa kalah',
      'Kamu sudah menanyakan kepada pengambil keputusan apakah kelebihan di atas target memang harus dihukum'
    ]
  },

  judulLogicSyntax: 'Bedah Rumus — kenapa kelebihan juga mengurangi nilai',

  konsep: `Semua metode di topik-topik sebelumnya menganggap setiap kriteria punya arah: benefit makin besar makin baik, cost makin kecil makin baik. **Profile Matching** membuang anggapan itu. Setiap kriteria punya **target**, dan yang terbaik adalah yang paling dekat dengan target — dari arah mana pun.

**Kasus: seleksi asisten praktikum**

| Aspek | Faktor | Target | Jenis |
|---|---|---|---|
| Teknis (0,6) | Nilai mata kuliah | 4 | inti |
| | Tes koding | 4 | inti |
| | Pengalaman | 3 | pendukung |
| Sikap (0,4) | Komunikasi | 4 | inti |
| | Kedisiplinan | 3 | pendukung |

Lima kandidat dinilai 1 sampai 5 di setiap faktor.

**GAP dan bobotnya**

GAP = nilai − target. GAP 0 — tepat seperti profil — mendapat bobot tertinggi, 5. Makin jauh dari 0, makin kecil bobotnya, **ke arah mana pun**. Kekurangan dihukum sedikit lebih berat: GAP −1 mendapat 4, GAP +1 mendapat 4,5.

Rincian Kandidat B:

| Faktor | Nilai | Target | GAP | Bobot |
|---|---|---|---|---|
| Nilai mata kuliah | 5 | 4 | +1 | 4,5 |
| Tes koding | 5 | 4 | +1 | 4,5 |
| Pengalaman | 5 | 3 | +2 | 3,5 |
| Komunikasi | 3 | 4 | −1 | 4 |
| Kedisiplinan | 3 | 3 | 0 | 5 |

Aspek Teknis: NCF = rata-rata faktor inti = 4,50; NSF = 3,50; nilai aspek = 0,6 × 4,50 + 0,4 × 3,50 = **4,10**. Aspek Sikap: NCF 4,00, NSF 5,00, nilai aspek **4,40**.

**Peringkat**

| Kandidat | Nilai akhir | Matkul | Koding | Pengalaman | Komunikasi | Disiplin |
|---|---|---|---|---|---|---|
| A | **5,000** | 4 | 4 | 3 | 4 | 3 |
| E | 4,790 | 5 | 4 | 4 | 4 | 3 |
| C | 4,740 | 4 | 3 | 3 | 4 | 4 |
| D | 4,460 | 3 | 4 | 2 | 5 | 3 |
| B | 4,220 | 5 | 5 | 5 | 3 | 3 |

Kandidat A tepat seperti profil di setiap faktor, dan mendapat nilai sempurna 5.

Kandidat B — tiga nilai 5, yang tertinggi di seluruh aspek teknis — berada di urutan **terakhir**. Setiap kelebihannya mengurangi bobot, dan komunikasinya kurang satu dari target.

**Apakah itu benar?**

Tergantung pada keputusannya.

Untuk asisten praktikum, ada alasan yang masuk akal: asisten yang jauh di atas mahasiswa kadang sulit menjelaskan hal dasar, kurang sabar, atau cepat bosan. Profil ideal yang "cukup mahir, komunikatif" bisa memang lebih baik daripada "paling mahir".

Tetapi kalau yang dipilih adalah programmer untuk proyek yang sulit, menghukum kemampuan teknis yang tinggi jelas keliru.

**Menguji anggapan itu**

Program mengubah tabel GAP: semua GAP positif diberi bobot penuh 5 — kelebihan tidak dihukum.

| Kandidat | Nilai akhir |
|---|---|
| A | 5,000 |
| E | 5,000 |
| C | 4,820 |
| B | 4,760 |
| D | 4,580 |

Urutannya berubah: E sekarang seri dengan A, dan B naik melewati D. B tetap tidak di puncak, karena komunikasinya memang di bawah target — kekurangan tetap dihukum.

**Profile Matching mengukur kecocokan, bukan keunggulan.** Sebelum memakainya, pastikan pengambil keputusan memang mencari "yang paling pas", bukan "yang paling baik" — dan kalau yang kedua, pakai SAW, WP, atau TOPSIS.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "BOBOT_GAP = {0: 5, 1: 4.5, -1: 4, 2: 3.5, -2: 3,\n             3: 2.5, -3: 2, 4: 1.5, -4: 1}\n\nfor faktor, target, jenis in aspek['faktor']:\n    gap = nilai[i] - target\n    b = BOBOT_GAP[gap]\n    (inti if jenis == 'inti' else dukung).append(b)\n    i += 1\nncf = sum(inti) / len(inti)\nnsf = sum(dukung) / len(dukung)\nnilai_aspek = 0.6 * ncf + 0.4 * nsf\ntotal += aspek['bobot'] * nilai_aspek",
      penjelasan: `Tabel sembilan isi dan empat baris hitungan — dan hampir seluruh sifat metode ini ditentukan oleh tabel itu.

**Membaca tabelnya.**

Di sisi kekurangan, bobot turun 1 untuk setiap poin GAP: 5, 4, 3, 2, 1. Di sisi kelebihan: 5, 4,5, 3,5, 2,5, 1,5 — selalu setengah poin di atas kekurangan yang sama besar. Hasilnya berbentuk puncak di GAP 0, dengan lereng yang sedikit lebih landai di sisi kelebihan.

Tabel ini adalah konvensi yang lazim di literatur SPK berbahasa Indonesia, bukan hukum alam. Setiap angkanya adalah keputusan tentang seberapa buruk melenceng dari profil. Tabel yang berbeda memberi keputusan yang berbeda — program menunjukkan urutannya berubah begitu GAP positif diberi bobot 5.

**Kenapa GAP dipakai sebagai kunci kamus.**

Nilai dan target sama-sama bilangan bulat 1–5, jadi GAP selalu bilangan bulat antara −4 dan +4. Kamus memetakan setiap kemungkinan langsung ke bobotnya.

Konsekuensinya: kalau skalanya diubah menjadi 1–10, GAP bisa mencapai ±9, dan kamus ini akan melempar \`KeyError\`. Tabel GAP harus disusun ulang untuk skala yang berbeda — bukan sekadar ditambah beberapa isi.

**Kenapa inti dan pendukung dirata-rata terpisah.**

Kalau semua faktor dirata-rata bersama, faktor pendukung yang banyak bisa menenggelamkan faktor inti yang sedikit. Memisahkan keduanya lalu memberi porsi tetap — 60 : 40 — menjamin faktor inti selalu menentukan lebih dari separuh nilai aspek, berapa pun jumlah faktor di masing-masing kelompok.

**Kenapa dirata-rata, bukan dijumlah.**

Aspek Teknis punya dua faktor inti, aspek Sikap satu. Menjumlahkan akan memberi aspek dengan lebih banyak faktor nilai yang lebih besar secara otomatis. Rata-rata membuat setiap aspek bernilai dalam rentang yang sama, 1 sampai 5, sehingga bobot aspek — 0,6 dan 0,4 — benar-benar menentukan porsinya.

**Nilai akhir tertinggi selalu 5.**

Kandidat yang tepat seperti profil di semua faktor mendapat 5 di setiap bobot GAP, jadi setiap rata-rata dan setiap jumlah terbobot juga 5. Ini memberi skala yang mudah dibaca: nilai akhir 5 berarti "persis seperti yang dicari", dan setiap penurunan dari 5 adalah ukuran jarak dari profil ideal.`
    },
    {
      bahasa: 'python',
      kode: "BOBOT_ASLI = dict(BOBOT_GAP)\nfor g in [1, 2, 3, 4]:\n    BOBOT_GAP[g] = 5        # kelebihan tidak dihukum\nhasil2 = sorted(((hitung(v)[0], k) for k, v in KANDIDAT.items()),\n                key=lambda t: (-t[0], t[1]))\nBOBOT_GAP.clear()\nBOBOT_GAP.update(BOBOT_ASLI)  # kembalikan\n\n# asli     : A 5.000  E 4.790  C 4.740  D 4.460  B 4.220\n# diubah   : A 5.000  E 5.000  C 4.820  B 4.760  D 4.580",
      penjelasan: `Empat baris yang menguji anggapan terdalam metode ini — dan pola yang berguna untuk menguji anggapan metode SPK apa pun.

**Apa yang diuji.**

Satu-satunya perubahan: GAP +1 sampai +4 semuanya mendapat bobot 5, sama seperti GAP 0. Kelebihan di atas target tidak lagi dihukum; kekurangan tetap.

Dengan tabel itu, Profile Matching berubah menjadi metode yang hanya peduli apakah target **tercapai** — "minimal 4" — bukan apakah **tepat**.

**Apa yang berubah.**

Kandidat E, yang melampaui target di dua faktor teknis, naik dari 4,790 menjadi 5,000 dan seri dengan A. Kandidat B naik dari terakhir ke keempat. Kandidat D, yang kekurangan di dua faktor teknis, turun ke terakhir.

Dua anggapan, dua urutan. Keduanya "benar" menurut rumusnya masing-masing. Yang menentukan mana yang dipakai bukan matematika, melainkan jawaban pengambil keputusan atas satu pertanyaan: apakah melampaui target itu buruk?

**Kenapa tabelnya disalin dulu, lalu dikembalikan.**

\`BOBOT_GAP\` adalah variabel global yang dipakai fungsi \`hitung\`. Mengubahnya untuk percobaan tanpa mengembalikannya membuat setiap perhitungan sesudahnya diam-diam memakai tabel yang salah.

Pola "simpan, ubah, hitung, kembalikan" — atau lebih baik lagi, mengirim tabel sebagai parameter — adalah kebiasaan yang penting setiap kali melakukan analisis sensitivitas: percobaan tidak boleh mencemari perhitungan utama.

**Pelajaran yang lebih luas.**

Setiap metode SPK membawa anggapan: SAW menganggap kelemahan bisa ditutup kelebihan, WP tidak; TOPSIS menganggap jarak ke titik ideal yang penting; Profile Matching menganggap ada satu profil yang paling pas. Menguji anggapan itu dengan data sungguhan — mengubahnya dan melihat apakah keputusannya berubah — adalah cara paling jujur untuk menunjukkan seberapa besar keputusan akhir bergantung pada pilihan metode.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Profile Matching: seberapa dekat dengan profil ideal
# ============================================

# Tabel bobot GAP yang lazim dipakai (GAP = nilai - target)
BOBOT_GAP = {0: 5, 1: 4.5, -1: 4, 2: 3.5, -2: 3, 3: 2.5, -3: 2, 4: 1.5, -4: 1}

# Seleksi asisten praktikum. Nilai 1-5 dari tes dan wawancara.
ASPEK = {
    "Teknis": {
        "bobot": 0.6,
        "faktor": [("Nilai matkul", 4, "inti"), ("Tes koding", 4, "inti"),
                   ("Pengalaman", 3, "pendukung")],
    },
    "Sikap": {
        "bobot": 0.4,
        "faktor": [("Komunikasi", 4, "inti"), ("Kedisiplinan", 3, "pendukung")],
    },
}
PORSI_INTI = 0.6          # faktor inti 60%, pendukung 40%

KANDIDAT = {   #        matkul koding pengalaman  komunikasi disiplin
    "Kandidat A": [4, 4, 3, 4, 3],
    "Kandidat B": [5, 5, 5, 3, 3],
    "Kandidat C": [4, 3, 3, 4, 4],
    "Kandidat D": [3, 4, 2, 5, 3],
    "Kandidat E": [5, 4, 4, 4, 3],
}

def hitung(nilai, cetak=False):
    total, i = 0, 0
    rincian = []
    for nama_aspek, aspek in ASPEK.items():
        inti, dukung = [], []
        for faktor, target, jenis in aspek["faktor"]:
            gap = nilai[i] - target
            b = BOBOT_GAP[gap]
            (inti if jenis == "inti" else dukung).append(b)
            rincian.append((faktor, nilai[i], target, gap, b))
            i += 1
        ncf = sum(inti) / len(inti)
        nsf = sum(dukung) / len(dukung)
        nilai_aspek = PORSI_INTI * ncf + (1 - PORSI_INTI) * nsf
        total += aspek["bobot"] * nilai_aspek
        rincian.append(("  -> " + nama_aspek, ncf, nsf, None, nilai_aspek))
    return total, rincian

print("--- profil ideal asisten praktikum ---")
for nama_aspek, aspek in ASPEK.items():
    print("  " + nama_aspek + " (bobot aspek " + str(aspek["bobot"]) + ")")
    for f, t, j in aspek["faktor"]:
        print("    " + format(f, "<14") + "target " + str(t) + "   faktor " + j)

print("\n--- rincian Kandidat B ---")
print("  faktor          nilai  target   GAP  bobot GAP")
_, rinci = hitung(KANDIDAT["Kandidat B"])
for f, a, b, gap, bb in rinci:
    if gap is None:
        print("  " + format(f, "<16") + "NCF " + format(a, ".2f") + ", NSF " + format(b, ".2f")
              + " -> 0.6 NCF + 0.4 NSF = " + format(bb, ".2f"))
    else:
        print("  " + format(f, "<16") + format(a, ">5") + format(b, ">8") + format(gap, ">+6")
              + format(bb, ">11"))

print("\n--- peringkat ---")
hasil = sorted(((hitung(v)[0], k) for k, v in KANDIDAT.items()), key=lambda t: (-t[0], t[1]))
print("  " + format("kandidat", "<12") + format("nilai", ">7") + "      "
      + "".join(format(h, ">7") for h in ["matkul", "koding", "pglmn", "komun", "disip"]))
for skor, k in hasil:
    print("  " + format(k, "<12") + format(skor, "7.3f") + "      "
          + "".join(format(x, ">7") for x in KANDIDAT[k]))
print()
print("  Kandidat A pas dengan profil di SETIAP faktor dan menang.")
print("  Kandidat B paling unggul secara teknis -- tiga nilai 5 --")
print("  tetapi setiap kelebihan di atas target MENGURANGI bobotnya")
print("  (GAP +1 = 4,5, bukan 5), dan komunikasinya kurang satu.")

# --------------------------------------------
# Pertanyaan yang harus dijawab sebelum memakai metode ini
# --------------------------------------------
print("\n--- kalau 'lebih tinggi selalu lebih baik' ---")
BOBOT_ASLI = dict(BOBOT_GAP)
for g in [1, 2, 3, 4]:
    BOBOT_GAP[g] = 5                     # kelebihan tidak dihukum
hasil2 = sorted(((hitung(v)[0], k) for k, v in KANDIDAT.items()), key=lambda t: (-t[0], t[1]))
print("  GAP positif diberi bobot penuh 5:")
for skor, k in hasil2:
    print("  " + format(k, "<12") + format(skor, "7.3f"))
BOBOT_GAP.clear()
BOBOT_GAP.update(BOBOT_ASLI)
print()
print("  Urutannya berubah. Profile Matching mengukur KECOCOKAN, bukan")
print("  KEUNGGULAN. Cocok untuk jabatan yang punya profil ideal --")
print("  asisten yang terlalu jauh di atas mahasiswa mungkin sulit")
print("  menjelaskan hal dasar -- tetapi keliru untuk kriteria yang")
print("  memang makin tinggi makin baik.")` },
  output: `--- profil ideal asisten praktikum ---
  Teknis (bobot aspek 0.6)
    Nilai matkul  target 4   faktor inti
    Tes koding    target 4   faktor inti
    Pengalaman    target 3   faktor pendukung
  Sikap (bobot aspek 0.4)
    Komunikasi    target 4   faktor inti
    Kedisiplinan  target 3   faktor pendukung

--- rincian Kandidat B ---
  faktor          nilai  target   GAP  bobot GAP
  Nilai matkul        5       4    +1        4.5
  Tes koding          5       4    +1        4.5
  Pengalaman          5       3    +2        3.5
    -> Teknis     NCF 4.50, NSF 3.50 -> 0.6 NCF + 0.4 NSF = 4.10
  Komunikasi          3       4    -1          4
  Kedisiplinan        3       3    +0          5
    -> Sikap      NCF 4.00, NSF 5.00 -> 0.6 NCF + 0.4 NSF = 4.40

--- peringkat ---
  kandidat      nilai       matkul koding  pglmn  komun  disip
  Kandidat A    5.000            4      4      3      4      3
  Kandidat E    4.790            5      4      4      4      3
  Kandidat C    4.740            4      3      3      4      4
  Kandidat D    4.460            3      4      2      5      3
  Kandidat B    4.220            5      5      5      3      3

  Kandidat A pas dengan profil di SETIAP faktor dan menang.
  Kandidat B paling unggul secara teknis -- tiga nilai 5 --
  tetapi setiap kelebihan di atas target MENGURANGI bobotnya
  (GAP +1 = 4,5, bukan 5), dan komunikasinya kurang satu.

--- kalau 'lebih tinggi selalu lebih baik' ---
  GAP positif diberi bobot penuh 5:
  Kandidat A    5.000
  Kandidat E    5.000
  Kandidat C    4.820
  Kandidat B    4.760
  Kandidat D    4.580

  Urutannya berubah. Profile Matching mengukur KECOCOKAN, bukan
  KEUNGGULAN. Cocok untuk jabatan yang punya profil ideal --
  asisten yang terlalu jauh di atas mahasiswa mungkin sulit
  menjelaskan hal dasar -- tetapi keliru untuk kriteria yang
  memang makin tinggi makin baik.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Menghitung satu kandidat dengan f faktor', waktu: 'O(f)', memori: 'O(f)' },
      { operasi: 'Mengurutkan k kandidat', waktu: 'O(k · f + k log k)', memori: 'O(k)' },
      { operasi: 'Mengubah tabel GAP dan menghitung ulang', waktu: 'O(k · f)', memori: 'O(1) tambahan' }
    ],
    intuisi: `Profile Matching adalah salah satu metode SPK paling ringan: setiap faktor cuma satu pengurangan dan satu pencarian di tabel. Ribuan pelamar dengan puluhan faktor tetap dihitung seketika.

Seperti metode MADM lainnya, biaya sebenarnya bukan di komputasi, melainkan di **menyusun profil ideal**. Target setiap faktor harus disepakati dengan orang yang memahami jabatannya, dan target yang dipilih asal-asalan memberi peringkat yang asal-asalan pula — secepat apa pun dihitung.`
  },

  proyek: [
    {
      nama: 'SPK Profile Matching seleksi admin media sosial UMKM thrifting (proyek kelompok)',
      isi: `Kasusnya: pemilik UMKM thrifting kesulitan memilih admin media sosial secara objektif, dan yang dicari bukan yang paling hebat melainkan yang paling pas. Lima kriteria dengan targetnya:

| Kriteria | Faktor | Target |
|---|---|---|
| Kecepatan merespons | inti | 5 |
| Copywriting | inti | 4 |
| Pemahaman tren | inti | 4 |
| Fleksibilitas waktu | pendukung | 4 |
| Desain grafis | pendukung | 3 |

GAP dikonversi dengan tabel standar (0 menjadi 5,0; +1 menjadi 4,5; -1 menjadi 4,0; dan seterusnya), lalu nilai total = 60% NCF + 40% NSF. Aplikasinya HTML, CSS, dan JavaScript murni tanpa server, dan menampilkan kelima tahap hitungan supaya pemilik bisa memeriksanya.

Hasilnya memperlihatkan inti metode ini. Kandidat yang memberi dirinya nilai 5 di semua kriteria **hanya peringkat ketiga** (4,40), karena kelebihan di empat kriteria. Dua kandidat teratas sama-sama 4,600 dan dipisahkan oleh aturan tambahan: yang NCF-nya lebih tinggi didahulukan (4,833 lawan 4,500). Di peringkat bawah ada dua kandidat yang **seri total**, NCF dan NSF-nya sama, sehingga aturan pemecah seri itu tidak bisa memisahkan mereka dan urutannya hanya ditentukan oleh urutan input. Langkah lanjutan: menampilkan status "seri" secara terang, bukan memberi peringkat berbeda.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menetapkan semua target pada nilai maksimum.',
      kenapa: 'Kalau target selalu 5, GAP tidak pernah positif, dan metode ini cuma menjadi cara rumit mencari nilai tertinggi. Keunggulan Profile Matching — mengukur kecocokan — hilang.',
      benar: 'Tetapkan target sesuai kebutuhan jabatan, yang sering di bawah nilai maksimum.'
    },
    {
      salah: 'Memakai Profile Matching untuk kriteria yang makin tinggi makin baik.',
      kenapa: 'Kelebihan di atas target mendapat bobot lebih rendah, sehingga kandidat yang paling unggul bisa kalah. Pada contoh ini, kandidat dengan tiga nilai teknis 5 berada di urutan terakhir.',
      benar: 'Pakai SAW, WP, atau TOPSIS untuk kriteria benefit murni, atau ubah tabel GAP supaya kelebihan tidak dihukum.'
    },
    {
      salah: 'Memakai tabel GAP untuk skala 1–5 pada penilaian dengan skala berbeda.',
      kenapa: 'Skala 1–10 menghasilkan GAP sampai ±9 yang tidak ada di tabel, sehingga program gagal atau bobotnya tidak masuk akal.',
      benar: 'Susun tabel bobot GAP sesuai rentang GAP yang mungkin di skala yang dipakai.'
    },
    {
      salah: 'Merata-ratakan semua faktor bersama tanpa memisahkan inti dan pendukung.',
      kenapa: 'Faktor pendukung yang banyak bisa menenggelamkan faktor inti yang sedikit, padahal faktor inti yang paling menentukan kecocokan.',
      benar: 'Hitung NCF dan NSF terpisah, lalu gabungkan dengan porsi tetap seperti 60 : 40.'
    },
    {
      salah: 'Mengubah tabel GAP untuk percobaan tanpa mengembalikannya.',
      kenapa: 'Perhitungan sesudahnya diam-diam memakai tabel yang sudah diubah, sehingga hasil utama tercemar oleh percobaan.',
      benar: 'Simpan salinan tabel sebelum mengubahnya dan kembalikan sesudahnya, atau kirim tabel sebagai parameter fungsi.'
    }
  ],

  analogi: `Bayangkan kamu mencari **sepatu** untuk dirimu sendiri.

Ukuran kakimu 42. Toko punya sepatu ukuran 40 sampai 46.

Metode SAW akan bertanya: "mana yang paling besar?" — dan memberimu ukuran 46. Jelas keliru. Ukuran sepatu bukan benefit dan bukan cost; ukuran terbaik adalah **yang pas**.

Itulah Profile Matching. Targetmu 42. Sepatu 42 mendapat nilai sempurna. Sepatu 43 masih bisa dipakai dengan kaus kaki tebal — nilainya sedikit turun. Sepatu 41 lebih menyiksa daripada 43 — kekurangan dihukum sedikit lebih berat daripada kelebihan. Sepatu 46 hampir tidak bisa dipakai, meskipun "paling besar".

**Faktor inti dan pendukung.** Ukuran adalah faktor inti — sepatu yang tidak pas tidak ada gunanya, secantik apa pun. Warna adalah faktor pendukung — penting, tetapi tidak menentukan. Karena itu ukuran mendapat porsi lebih besar.

**Pertanyaan kuncinya.** Sekarang bayangkan kamu memilih **daya tahan baterai** ponsel. Targetmu "seharian". Ponsel yang tahan dua hari — melampaui target — apakah lebih buruk? Tentu tidak. Untuk baterai, lebih lama selalu lebih baik, dan Profile Matching akan memberi jawaban yang salah.

Sebelum memakai metode ini, tanyakan: apakah yang kucari lebih mirip ukuran sepatu, atau lebih mirip daya tahan baterai?`,

  latihan: [
    'Hitung nilai akhir Kandidat E dengan tangan, lengkap dengan GAP, bobot GAP, NCF, NSF, dan nilai aspek.',
    'Ubah target Tes koding menjadi 5, lalu hitung ulang peringkat dan jelaskan perubahannya.',
    'Ubah porsi inti dan pendukung menjadi 70 : 30, lalu periksa apakah peringkatnya berubah.',
    'Tambahkan kandidat keenam yang lebih rendah satu poin dari target di semua faktor, lalu hitung nilainya.',
    'Susun tabel bobot GAP untuk skala penilaian 1–10 dengan pola yang sama.',
    'Rancang profil ideal untuk memilih ketua panitia acara kampus: aspek, faktor, target, dan jenisnya.',
    'Beri contoh keputusan yang cocok untuk Profile Matching dan contoh yang tidak cocok, masing-masing dengan alasan.',
    'Hitung bobot aspek Teknis dan Sikap dengan AHP dari satu perbandingan berpasangan pilihanmu, lalu pakai di Profile Matching.',
    'Jelaskan kenapa nilai akhir tertinggi yang mungkin dalam Profile Matching selalu 5.',
    'Bandingkan peringkat lima kandidat dengan Profile Matching dan dengan SAW yang menganggap semua faktor benefit.'
  ],
  kunci: [
    {
      petunjuk: 'Hitung lima GAP, ubah menjadi bobot, lalu rata-ratakan inti dan pendukung per aspek.',
      jawab: `| Faktor | Nilai | Target | GAP | Bobot |
|---|---|---|---|---|
| Nilai mata kuliah (inti) | 5 | 4 | +1 | 4,5 |
| Tes koding (inti) | 4 | 4 | 0 | 5 |
| Pengalaman (pendukung) | 4 | 3 | +1 | 4,5 |
| Komunikasi (inti) | 4 | 4 | 0 | 5 |
| Kedisiplinan (pendukung) | 3 | 3 | 0 | 5 |

**Teknis:** NCF = (4,5 + 5) / 2 = 4,75. NSF = 4,5. Nilai = 0,6 × 4,75 + 0,4 × 4,5 = **4,65**

**Sikap:** NCF = 5. NSF = 5. Nilai = **5,00**

**Akhir:** 0,6 × 4,65 + 0,4 × 5,00 = 2,79 + 2,00 = **4,79**`
    },
    {
      petunjuk: 'Target yang berubah menggeser semua GAP di kolom itu.',
      bahasa: 'python',
      kode: `BOBOT = {0: 5, 1: 4.5, -1: 4, 2: 3.5, -2: 3, 3: 2.5, -3: 2, 4: 1.5, -4: 1}
K = {"A": [4, 4, 3, 4, 3], "B": [5, 5, 5, 3, 3], "C": [4, 3, 3, 4, 4], "D": [3, 4, 2, 5, 3], "E": [5, 4, 4, 4, 3]}

def nilai(v, target, inti=0.6, teknis=0.6):
    b = [BOBOT[x - t] for x, t in zip(v, target)]
    t = inti * (b[0] + b[1]) / 2 + (1 - inti) * b[2]
    s = inti * b[3] + (1 - inti) * b[4]
    return teknis * t + (1 - teknis) * s

for judul, target in (("koding 4", [4, 4, 3, 4, 3]), ("koding 5", [4, 5, 3, 4, 3])):
    urut = sorted(((nilai(v, target), k) for k, v in K.items()), reverse=True)
    print(judul, "  ".join(f"{k} {n:.3f}" for n, k in urut))`,
      keluaran: `koding 4 A 5.000  E 4.790  C 4.740  D 4.460  B 4.220
koding 5 A 4.820  E 4.610  C 4.560  B 4.310  D 4.280`,
      catatan: `Kandidat B naik nilainya, karena tes kodingnya 5 kini tepat sasaran. Empat kandidat lain turun.

**Tiga teratas tidak berubah**, tetapi B melewati D di urutan bawah. Setiap satu angka bobot GAP di faktor inti ini menggeser nilai akhir sebesar 0,6 × 0,6 × 1/2 = 0,18. Itu cukup untuk dua kandidat yang nilainya berdekatan, dan belum cukup untuk mengganti pemenangnya.`
    },
    {
      petunjuk: 'Ganti 0,6 menjadi 0,7 di kedua aspek, lalu urutkan lagi.',
      bahasa: 'python',
      kode: `BOBOT = {0: 5, 1: 4.5, -1: 4, 2: 3.5, -2: 3, 3: 2.5, -3: 2, 4: 1.5, -4: 1}
K = {"A": [4, 4, 3, 4, 3], "B": [5, 5, 5, 3, 3], "C": [4, 3, 3, 4, 4], "D": [3, 4, 2, 5, 3], "E": [5, 4, 4, 4, 3]}
TARGET = [4, 4, 3, 4, 3]

def nilai(v, inti):
    b = [BOBOT[x - t] for x, t in zip(v, TARGET)]
    return 0.6 * (inti * (b[0] + b[1]) / 2 + (1 - inti) * b[2]) + 0.4 * (inti * b[3] + (1 - inti) * b[4])

for inti in (0.5, 0.6, 0.7, 0.8):
    print(f"inti {inti:.0%}:", "  ".join(f"{k} {n:.3f}" for n, k in sorted(((nilai(v, inti), k) for k, v in K.items()), reverse=True)))`,
      keluaran: `inti 50%: A 5.000  E 4.775  C 4.750  D 4.450  B 4.200
inti 60%: A 5.000  E 4.790  C 4.740  D 4.460  B 4.220
inti 70%: A 5.000  E 4.805  C 4.730  D 4.470  B 4.240
inti 80%: A 5.000  E 4.820  C 4.720  D 4.480  B 4.260`,
      catatan: '**Tidak berubah**, bahkan untuk 50 sampai 80 persen. Jadi keputusan ini tidak bergantung pada angka 60 : 40, dan itu layak ditulis di laporan.'
    },
    {
      petunjuk: 'Kurangi satu dari setiap target, lalu lihat bobotnya di tabel GAP.',
      jawab: `Kandidat F: 3, 3, 2, 3, 2. Semua GAP-nya **−1**, jadi semua bobotnya **4**.

- Teknis: NCF 4, NSF 4, nilai 4
- Sikap: NCF 4, NSF 4, nilai 4
- **Akhir: 4,000**

Kalau semua bobotnya sama, nilai akhirnya pasti sama dengan bobot itu, berapa pun porsinya, karena rata-rata dari angka yang sama adalah angka itu sendiri.

F menjadi yang terakhir, di bawah B (4,220). Bandingkan dengan kandidat yang **lebih tinggi** satu poin di semua faktor: ia mendapat 4,5. Itu akibat dari tabel yang menghukum kekurangan lebih berat daripada kelebihan.`
    },
    {
      petunjuk: 'GAP-nya bisa −9 sampai +9. Pertahankan aturan bahwa kekurangan dihukum sedikit lebih berat.',
      jawab: 'Pola tabel aslinya: turun 1 untuk setiap langkah pasangan, dan GAP positif mendapat 0,5 lebih banyak daripada GAP negatif yang sama besarnya.',
      bahasa: 'python',
      kode: `def bobot(gap, terjauh=9):
    """Bobot 5 di GAP 0, 1 di GAP terjauh ke bawah."""
    langkah = 4 / terjauh
    return 5 + langkah * gap if gap <= 0 else 5 - langkah * (gap - 0.5)

print("skala 1-5 :", {g: round(bobot(g, 4), 2) for g in (0, 1, -1, 2, -2, 3, -3, 4, -4)})
print("skala 1-10:", {g: round(bobot(g), 2) for g in range(0, -10, -1)})
print("           ", {g: round(bobot(g), 2) for g in range(1, 10)})`,
      keluaran: `skala 1-5 : {0: 5.0, 1: 4.5, -1: 4.0, 2: 3.5, -2: 3.0, 3: 2.5, -3: 2.0, 4: 1.5, -4: 1.0}
skala 1-10: {0: 5.0, -1: 4.56, -2: 4.11, -3: 3.67, -4: 3.22, -5: 2.78, -6: 2.33, -7: 1.89, -8: 1.44, -9: 1.0}
            {1: 4.78, 2: 4.33, 3: 3.89, 4: 3.44, 5: 3.0, 6: 2.56, 7: 2.11, 8: 1.67, 9: 1.22}`,
      catatan: `Baris pertama memeriksa bahwa rumusnya menghasilkan tabel asli untuk skala 1 sampai 5.

Pilihan lain: **pakai kelompok**. GAP 0 mendapat 5, GAP 1 sampai 2 mendapat 4,5, dan seterusnya. Itu lebih mudah dijelaskan, tetapi kandidat yang berbeda bisa mendapat nilai yang sama.`
    },
    {
      petunjuk: 'Tentukan apa yang wajib dan apa yang hanya membantu. Untuk ketua, mana yang tidak boleh berlebihan?',
      jawab: `| Aspek | Faktor | Target | Jenis |
|---|---|---|---|
| Kemampuan (0,5) | Mengatur jadwal | 4 | inti |
| | Pengalaman panitia | 3 | pendukung |
| | Mengelola anggaran | 3 | pendukung |
| Sikap (0,5) | Komunikasi | 5 | inti |
| | Membagi tugas | 4 | inti |
| | Ketegasan | 3 | pendukung |

**Kenapa ketegasan hanya 3:** ketua yang terlalu tegas membuat panitia sukarela mundur. Di sini profil ideal lebih tepat daripada "makin tinggi makin baik".

**Pengalaman panitia 3**, supaya orang baru tetap punya kesempatan.

Komunikasi bertarget 5, jadi tidak ada yang bisa melebihinya. Untuk faktor seperti itu, metode ini berlaku seperti benefit biasa.`
    },
    {
      petunjuk: 'Cocok kalau "berlebihan" itu masalah. Tidak cocok kalau makin tinggi selalu makin baik.',
      jawab: `**Cocok:** memilih petugas loket. Pekerjaannya butuh ketelitian dan kesabaran pada tingkat tertentu. Orang yang kemampuannya jauh di atas kebutuhan cenderung cepat bosan dan pindah.

**Tidak cocok:** memilih pemasok. Harga yang lebih murah dari target bukan masalah, dan kualitas yang melebihi target juga tidak merugikan. Profile Matching akan menghukum keduanya. Pakai SAW atau TOPSIS.

Ujinya satu pertanyaan: "Kalau ada calon yang **melebihi** target di semua faktor, apakah kamu kecewa?" Kalau tidak, jangan pakai metode ini.`
    },
    {
      petunjuk: 'Untuk dua hal, bobotnya langsung terbaca dari satu perbandingan. Jumlahkan keduanya, lalu bagi.',
      jawab: 'Misalkan Teknis dinilai **2 kali** lebih penting dari Sikap. Bobotnya 2/3 dan 1/3. Untuk matriks 2 × 2, penilaiannya selalu konsisten.',
      bahasa: 'python',
      kode: `BOBOT = {0: 5, 1: 4.5, -1: 4, 2: 3.5, -2: 3, 3: 2.5, -3: 2, 4: 1.5, -4: 1}
K = {"A": [4, 4, 3, 4, 3], "B": [5, 5, 5, 3, 3], "C": [4, 3, 3, 4, 4], "D": [3, 4, 2, 5, 3], "E": [5, 4, 4, 4, 3]}

def nilai(v, teknis):
    b = [BOBOT[x - t] for x, t in zip(v, [4, 4, 3, 4, 3])]
    return teknis * (0.6 * (b[0] + b[1]) / 2 + 0.4 * b[2]) + (1 - teknis) * (0.6 * b[3] + 0.4 * b[4])

for kali in (1, 2, 1/2, 1/9):
    teknis = kali / (kali + 1)
    print(f"Teknis {kali:.3g} kali Sikap, bobot {teknis:.3f}:", "  ".join(f"{k} {n:.3f}" for n, k in sorted(((nilai(v, teknis), k) for k, v in K.items()), reverse=True)))`,
      keluaran: `Teknis 1 kali Sikap, bobot 0.500: A 5.000  E 4.825  C 4.750  D 4.500  B 4.250
Teknis 2 kali Sikap, bobot 0.667: A 5.000  E 4.767  C 4.733  D 4.433  B 4.200
Teknis 0.5 kali Sikap, bobot 0.333: A 5.000  E 4.883  C 4.767  D 4.567  B 4.300
Teknis 0.111 kali Sikap, bobot 0.100: A 5.000  E 4.965  C 4.790  D 4.660  B 4.370`,
      catatan: 'Untuk 2 kali, peringkatnya sama dengan bobot 0,6 dan 0,4. Bahkan kalau Sikap yang dianggap 9 kali lebih penting, A dan E tetap di atas.'
    },
    {
      petunjuk: 'Berapa bobot tertinggi di tabel GAP? Apa yang dilakukan rata-rata terhadap angka itu?',
      jawab: `Bobot GAP tertinggi adalah **5**, yaitu untuk GAP 0. Semua langkah sesudahnya hanyalah **rata-rata berbobot**, dan rata-rata tidak pernah lebih besar dari angka terbesarnya.

Jadi nilai akhirnya paling tinggi 5, dan hanya tercapai kalau **semua** GAP-nya nol, yaitu kandidat yang tepat seperti profil.

Dengan alasan yang sama, nilai terendahnya **1**.

Gunanya: hasil di luar 1 sampai 5 berarti ada bobot yang tidak berjumlah 1.`
    },
    {
      petunjuk: 'Hitung SAW dengan semua faktor sebagai benefit. Siapa yang nilainya paling tinggi di mana-mana?',
      bahasa: 'python',
      kode: `BOBOT = {0: 5, 1: 4.5, -1: 4, 2: 3.5, -2: 3, 3: 2.5, -3: 2, 4: 1.5, -4: 1}
K = {"A": [4, 4, 3, 4, 3], "B": [5, 5, 5, 3, 3], "C": [4, 3, 3, 4, 4], "D": [3, 4, 2, 5, 3], "E": [5, 4, 4, 4, 3]}
W = [0.6 * 0.6 / 2, 0.6 * 0.6 / 2, 0.6 * 0.4, 0.4 * 0.6, 0.4 * 0.4]        # porsi yang sama dengan Profile Matching

pm = {k: sum(w * BOBOT[x - t] for w, x, t in zip(W, v, [4, 4, 3, 4, 3])) for k, v in K.items()}
maks = [max(c) for c in zip(*K.values())]
saw = {k: sum(w * x / m for w, x, m in zip(W, v, maks)) for k, v in K.items()}
for nama, h in (("Profile Matching", pm), ("SAW", saw)):
    print(f"{nama:<17}", "  ".join(f"{k} {h[k]:.3f}" for k in sorted(h, key=lambda k: -h[k])))`,
      keluaran: `Profile Matching  A 5.000  E 4.790  C 4.740  D 4.460  B 4.220
SAW               B 0.864  E 0.828  C 0.748  A 0.744  D 0.708`,
      catatan: `**B naik dari terakhir menjadi pertama**, dan A turun ke urutan keempat. Datanya sama. Yang berbeda hanya pertanyaannya:

- Profile Matching: siapa yang paling **cocok** dengan lowongannya?
- SAW: siapa yang paling **tinggi** nilainya?

Jadi memilih metode sudah merupakan bagian dari keputusan.`
    }
  ]
});


TOPICS.push({
  id: 'spk-sensitivitas',
  judul: 'Analisis Sensitivitas & Rank Reversal',
  kategori: 'spk',
  tag: ['analisis sensitivitas', 'bobot kritis', 'rank reversal', 'kekokohan', 'perbandingan metode', 'TOPSIS'],
  ringkas: 'Seberapa jauh bobot harus bergeser sebelum pemenangnya berganti — dan bagaimana menambah pilihan yang pasti kalah bisa membalik urutan pemenang.',

  fungsi: `**Menguji apakah hasil sebuah SPK kokoh: apakah pemenangnya bertahan kalau bobot sedikit berubah, dan kalau daftar alternatifnya berubah.**

Terpakai di:

- **Bab pembahasan tugas akhir** — analisis sensitivitas adalah pembeda antara laporan yang cuma menghitung dan laporan yang memahami hasilnya
- **Menjawab pertanyaan penguji** — "bagaimana kalau bobot harganya 0,3, bukan 0,35?"
- **Memilih metode** — metode yang pemenangnya berganti karena perubahan kecil tidak cocok untuk keputusan yang harus bisa dipertanggungjawabkan
- **Meninjau sistem SPK yang sudah berjalan** — menambah pemasok atau pelamar baru bisa diam-diam mengubah urutan yang lama

Yang paling sering mengejutkan: **pemenang TOPSIS di kasus pemasok ini berganti kalau bobot Kualitas naik kurang dari 0,01.** Hasil yang dihitung dengan empat angka di belakang koma bisa bergantung pada pilihan bobot yang ditebak sampai satu angka di belakang koma.

Dan yang paling tidak masuk akal: **menambah alternatif yang kalah di semua kriteria bisa membalik urutan dua alternatif lain.** Itu disebut rank reversal, dan TOPSIS mengalaminya di data ini.`,

  feynman: {
    inti: `Bayangkan papan jungkat-jungkit yang hampir seimbang. Dorongan sekecil apa pun membuatnya miring ke satu sisi. Kalau hasil SPK-mu seperti itu, rekomendasinya **rapuh**.

Analisis sensitivitas menguji kerapuhan itu dengan cara sederhana: **ubah sedikit bobotnya, lalu lihat apakah juara bertahan**. Kalau juara tetap sama walau bobot digeser cukup jauh, rekomendasinya kokoh. Kalau juara berganti hanya karena bobot bergeser 5%, hasilnya lebih jujur dilaporkan sebagai "dua kandidat ini setara, putuskan dengan pertimbangan lain".

Ada juga **rank reversal**: urutan dua pilihan berbalik hanya karena pilihan ketiga ditambah atau dibuang, padahal tidak ada yang berubah pada keduanya.`,
    istilah: [
      { awam: 'menggeser bobot sedikit', teknis: 'analisis sensitivitas' },
      { awam: 'juara yang mudah berganti', teknis: 'rekomendasi tidak robust' },
      { awam: 'titik saat juara berganti', teknis: 'ambang / titik kritis bobot' },
      { awam: 'urutan berbalik karena pilihan lain', teknis: 'rank reversal' },
      { awam: 'nilai yang sama persis', teknis: 'seri (tie)' }
    ],
    uji: [
      'Kenapa hasil SPK yang juaranya berganti karena pergeseran bobot kecil perlu dilaporkan berbeda?',
      'Bagaimana cara menemukan titik kritis bobot antara dua alternatif teratas?',
      'Apa itu rank reversal, dan metode apa yang rentan terhadapnya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menghitung bobot kritis untuk setiap kriteria, membandingkan kekokohan beberapa metode, dan menguji apakah menambah alternatif mengubah urutan yang lama.',
    alat: ['Python 3', 'Hasil SAW, WP, atau TOPSIS dari kasusmu sendiri'],
    langkah: [
      { judul: 'Hitung dengan beberapa metode sekaligus',
        isi: `Jalankan SAW, WP, dan TOPSIS pada data dan bobot yang sama. Kalau ketiganya sepakat soal pemenang, itu tanda pertama bahwa hasilnya kokoh. Kalau tidak, pemenangnya lebih ditentukan oleh metode daripada oleh data.` },
      { judul: 'Catat selisih pemenang dan runner-up',
        isi: `Selisih skor antara peringkat 1 dan 2 adalah ukuran kasar kekokohan. Selisih 0,04 di SAW berbeda jauh artinya dengan selisih 0,009 di TOPSIS — meskipun keduanya memilih pemenang yang sama.` },
      { judul: 'Geser satu bobot, bagi sisanya sebanding',
        isi: `Naikkan atau turunkan satu bobot sedikit demi sedikit. Supaya jumlahnya tetap 1, bagikan sisanya ke kriteria lain sebanding bobot lamanya: kalau Harga turun, Kualitas, Jarak, dan Ketepatan naik dengan perbandingan 0,30 : 0,15 : 0,20.` },
      { judul: 'Temukan bobot kritisnya',
        isi: `Untuk setiap kriteria, cari bobot terdekat dari nilai sekarang yang membuat pemenangnya berganti. Pergeseran terkecil di antara semua kriteria adalah ukuran kekokohan keputusanmu.

Bandingkan dengan seberapa yakin pengambil keputusan tentang bobotnya. Kalau ia cuma yakin sampai ±0,05, dan pergeseran kritisnya 0,009, pemenangnya tidak bisa dipertanggungjawabkan.` },
      { judul: 'Uji dengan menambah alternatif yang buruk',
        isi: `Tambahkan satu alternatif yang tidak unggul di kriteria mana pun, lalu hitung ulang. Urutan alternatif lama seharusnya tidak berubah.

Kalau berubah, metodenya mengalami rank reversal — dan itu harus dilaporkan.` },
      { judul: 'Tulis hasilnya di laporan',
        isi: `Sertakan tabel bobot kritis, perbandingan metode, dan hasil uji rank reversal. Kesimpulannya bukan cuma "PT Gama terbaik", melainkan "PT Gama terbaik, dan tetap terbaik selama bobot Kualitas tidak naik lebih dari ...".` }
    ],
    cek: [
      'Kamu sudah membandingkan pemenang dari setidaknya dua metode',
      'Kamu punya tabel bobot kritis untuk setiap kriteria',
      'Kamu sudah menguji apakah menambah alternatif yang buruk mengubah urutan lama',
      'Kesimpulan laporanmu menyebut batas kekokohan pemenangnya'
    ]
  },

  judulLogicSyntax: 'Bedah Rumus — kenapa pilihan yang pasti kalah bisa mengubah pemenang',

  konsep: `Topik SAW dan WP menyebut bahwa kedua metode "sepenuhnya bergantung pada bobot", dan topik TOPSIS menyebut rank reversal sebagai kelemahannya. Topik ini mengukur keduanya dengan angka, pada kasus pemilihan pemasok yang sama.

**Tiga metode, satu data**

| Metode | Gama | Alfa | Beta | Delta |
|---|---|---|---|---|
| SAW | **0,8484** | 0,8095 | 0,8000 | 0,7610 |
| WP | **0,2627** | 0,2552 | 0,2435 | 0,2386 |
| TOPSIS | **0,5352** | 0,5265 | 0,4648 | 0,3845 |

Ketiganya memilih PT Gama. Tetapi selisih Gama dan Alfa di TOPSIS cuma **0,0087**.

**Bobot kritis**

Satu bobot digeser sedikit demi sedikit, dan sisanya dibagi sebanding bobot lamanya. Bobot kritis adalah nilai terdekat yang membuat pemenangnya berganti.

| Kriteria | Bobot | SAW: berganti di | TOPSIS: berganti di |
|---|---|---|---|
| Harga | 0,35 | 0,239 (−0,111) → Beta | 0,337 (−0,013) → Alfa |
| Kualitas | 0,30 | 0,376 (+0,076) → Beta | **0,309 (+0,009)** → Alfa |
| Jarak | 0,15 | 0,068 (−0,082) → Beta | 0,132 (−0,018) → Alfa |
| Ketepatan | 0,20 | 0,388 (+0,188) → Beta | 0,260 (+0,060) → Alfa |

Pergeseran terkecil di SAW adalah **0,076**. Di TOPSIS, **0,009** — bobot Kualitas cukup naik dari 0,30 menjadi 0,309, dan Alfa menjadi pemenang.

Bayangkan ini ditanyakan di sidang: "kenapa bobot Kualitas 0,30, bukan 0,31?" Kalau jawabannya "kira-kira saja", pemenang TOPSIS tidak bisa dipertahankan. Pemenang SAW bisa: bobot yang ditebak dengan ketelitian ±0,05 masih memberi pemenang yang sama.

Perhatikan juga bahwa kedua metode tidak berganti ke pemenang yang sama. SAW beralih ke **Beta**, TOPSIS ke **Alfa**. Metode yang berbeda menilai "runner-up" secara berbeda — satu lagi alasan melaporkan lebih dari satu metode.

**Rank reversal**

Sekarang pemasok baru mendaftar: **PT Epsilon** — harga 32, kualitas 3, jarak 60, ketepatan 75.

Dibanding PT Gama (20, 3, 20, 80), Epsilon lebih mahal, kualitasnya sama, lebih jauh, dan kurang tepat waktu. Ia tidak unggul di kriteria mana pun — ia tidak mungkin terpilih. Menambahkannya seharusnya tidak mengubah apa pun.

| Metode | Tanpa Epsilon | Dengan Epsilon |
|---|---|---|
| SAW | Gama > Alfa | Gama > Alfa |
| TOPSIS | Gama > Alfa | **Alfa > Gama** |

TOPSIS dengan Epsilon: Alfa 0,6069, Gama 0,5742, Beta 0,5223, Delta 0,4888, Epsilon 0,0000.

Epsilon mendapat skor nol — jelas yang terburuk. Tetapi kehadirannya **membalik** urutan dua pemasok teratas. Kalau keputusan sudah diambil kemarin dengan empat pemasok, pendaftaran satu pemasok yang tidak relevan hari ini akan mengubahnya.

**Kenapa TOPSIS terpengaruh dan SAW tidak**

TOPSIS mengukur jarak ke **solusi ideal negatif** — gabungan nilai terburuk di setiap kriteria. Epsilon membawa harga terburuk (32 > 30), jarak terburuk (60 > 45), dan ketepatan terburuk (75 < 80). Titik "terburuk" pindah jauh, dan jarak setiap pemasok ke titik itu berubah dengan kadar yang berbeda. Epsilon juga mengubah pembagi normalisasi vektor di setiap kolom.

SAW menormalkan dengan nilai **terbaik** di setiap kriteria — harga termurah, kualitas tertinggi. Epsilon tidak terbaik di kriteria mana pun, jadi normalisasi SAW tidak berubah sama sekali, dan skor alternatif lama tetap persis sama.

SAW juga bisa mengalami rank reversal — cukup tambahkan alternatif yang menjadi **terbaik** di satu kriteria. Bedanya, pada SAW hal itu hanya terjadi kalau alternatif baru memang unggul di sesuatu; pada TOPSIS, alternatif yang sepenuhnya kalah pun bisa memicunya.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "def geser(W, j, baru):\n    \"\"\"Ubah bobot kriteria j, bagi sisanya sebanding bobot lama.\"\"\"\n    sisa = sum(w for i, w in enumerate(W) if i != j)\n    return [baru if i == j else w * (1 - baru) / sisa\n            for i, w in enumerate(W)]\n\nfor arah in (1, -1):                 # naik, lalu turun\n    k = 1\n    while 0 < W[j] + arah * k * 0.001 < 1:\n        wb = W[j] + arah * k * 0.001\n        juara = urutan(metode(X, geser(W, j, wb)), ALT)[0]\n        if juara != juara_awal:\n            ...                         # catat bobot kritis\n            break\n        k += 1",
      penjelasan: `Pencarian sederhana dengan langkah 0,001 — dan satu keputusan tentang cara menggeser bobot yang menentukan arti hasilnya.

**Masalahnya: bobot harus berjumlah 1.**

Menaikkan bobot Kualitas dari 0,30 menjadi 0,35 berarti 0,05 harus diambil dari kriteria lain. Dari mana?

Ada banyak pilihan: ambil semuanya dari Harga, bagi rata ke tiga kriteria lain, atau bagi **sebanding** bobot lama. Setiap pilihan menjawab pertanyaan yang sedikit berbeda.

**Kenapa sebanding.**

\`w * (1 - baru) / sisa\` menskalakan setiap bobot lain dengan faktor yang sama. Perbandingan di antara kriteria-kriteria itu — Harga : Jarak : Ketepatan = 0,35 : 0,15 : 0,20 — tetap persis sama. Satu-satunya yang berubah adalah seberapa penting kriteria j dibanding semua yang lain.

Itu jawaban untuk pertanyaan yang paling sering diajukan: "bagaimana kalau kriteria ini sedikit lebih atau kurang penting, dan pendapat tentang kriteria lain tetap?"

**Kenapa dicari dari dua arah.**

Pemenang bisa berganti kalau bobot naik, kalau bobot turun, atau keduanya. Mencari ke dua arah dan menyimpan yang **lebih dekat** ke bobot sekarang memberi batas yang paling relevan: seberapa kecil kesalahan penilaian bobot yang sudah cukup untuk mengubah keputusan.

**Kenapa langkah 0,001.**

Bobot jarang ditentukan lebih teliti dari dua angka di belakang koma. Langkah 0,001 cukup halus untuk menemukan batas di bawah ketelitian itu — dan menemukan bahwa di TOPSIS batasnya **0,009**, di bawah satu perseratus.

Untuk batas yang tepat, pencarian bisa dilanjutkan dengan metode bagi dua di antara langkah terakhir yang tidak berganti dan langkah pertama yang berganti — teknik yang sama dengan mencari akar di Matematika Dasar. Untuk laporan, tiga angka di belakang koma sudah cukup.

**Satu keterbatasan yang harus diakui.**

Analisis ini menggeser **satu** bobot pada satu waktu. Kalau dua bobot bergeser bersamaan — Kualitas naik sedikit **dan** Harga turun sedikit — pemenangnya bisa berganti dengan pergeseran yang masing-masing lebih kecil lagi. Analisis sensitivitas yang lengkap menguji kombinasi, misalnya dengan mengambil ribuan bobot acak di sekitar bobot asli dan menghitung berapa persen yang memberi pemenang yang sama.`
    },
    {
      bahasa: 'python',
      kode: "EPS = [32, 3, 60, 75]         # tidak unggul di kriteria mana pun\nX5, ALT5 = X + [EPS], ALT + ['PT Epsilon']\n\nurutan(saw(X, W), ALT)[:2]        # Gama > Alfa\nurutan(saw(X5, W), ALT5)[:2]      # Gama > Alfa\nurutan(topsis(X, W), ALT)[:2]     # Gama > Alfa\nurutan(topsis(X5, W), ALT5)[:2]   # Alfa > Gama   BERBALIK\n\n# solusi ideal negatif TOPSIS sebelum dan sesudah Epsilon:\n#   harga terburuk  30 -> 32\n#   jarak terburuk  45 -> 60\n#   ketepatan       80 -> 75",
      penjelasan: `Uji rank reversal dalam empat baris — dan penjelasan kenapa metode yang tampak masuk akal bisa gagal dalam uji yang paling sederhana.

**Prinsip yang dilanggar.**

Dalam teori keputusan ada prinsip yang terdengar sangat wajar: pilihan antara A dan B tidak boleh bergantung pada kehadiran C yang tidak relevan. Kalau kamu lebih suka nasi goreng daripada mi goreng, menambahkan "bubur basi" ke daftar menu seharusnya tidak membuatmu berubah pikiran.

TOPSIS melanggarnya. Menambah Epsilon — bubur basinya — membuat Alfa mengalahkan Gama.

**Mekanismenya.**

Skor TOPSIS adalah D⁻/(D⁺ + D⁻): jarak ke titik terburuk dibagi jumlah jarak ke titik terbaik dan terburuk. Kedua titik itu dibangun dari alternatif yang ada.

Epsilon tidak mengubah titik terbaik — ia tidak terbaik di mana pun. Tetapi ia mendorong titik **terburuk** ke arah yang lebih buruk di tiga kriteria. Program mencetak jaraknya:

| | D⁺ tanpa | D⁺ dengan | D⁻ tanpa | D⁻ dengan | D⁻ naik |
|---|---|---|---|---|---|
| Alfa | 0,0550 | 0,0482 | 0,0611 | 0,0744 | 22% |
| Gama | 0,0758 | 0,0710 | 0,0873 | 0,0958 | 10% |

Setiap alternatif lama sekarang lebih jauh dari titik terburuk — tetapi **tidak sama banyaknya**. Sebelum Epsilon ada, keunggulan Gama adalah jaraknya yang besar dari titik terburuk: D⁻ 0,0873, jauh di atas Alfa. Ketika titik terburuk menjauh dari semua alternatif, keunggulan itu menyusut. D⁻ Alfa naik 22 persen, D⁻ Gama cuma 10 persen. Alfa, yang sejak awal lebih dekat ke titik terbaik, kini cukup jauh dari titik terburuk untuk menyalip.

Epsilon juga ikut masuk ke pembagi normalisasi vektor — akar jumlah kuadrat setiap kolom — sehingga seluruh matriks ternormalisasi berubah sedikit. Itu sebabnya D⁺ pun ikut turun, meskipun titik terbaiknya tidak berubah.

**Kenapa SAW kebal di kasus ini.**

Normalisasi SAW hanya memakai nilai **terbaik** di setiap kolom: min untuk cost, max untuk benefit. Selama alternatif baru tidak menjadi yang terbaik di kolom mana pun, setiap rᵢⱼ lama tidak berubah, dan skor SAW alternatif lama tetap persis sama.

**Yang harus dilakukan dengan temuan ini.**

Bukan berarti TOPSIS tidak boleh dipakai. Tetapi kalau daftar alternatif bisa bertambah — pemasok baru, pelamar yang terlambat — hasil TOPSIS harus dihitung ulang dengan daftar lengkap, dan perubahan urutan harus bisa dijelaskan. Laporan yang jujur menyebut kerentanan ini, dan analisis sensitivitas yang baik mengujinya dengan menambah alternatif yang jelas buruk, seperti di sini.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Analisis sensitivitas & rank reversal
# ============================================
import math

ALT = ["PT Alfa", "PT Beta", "PT Gama", "PT Delta"]
KRI = ["Harga", "Kualitas", "Jarak", "Ketepatan"]
JENIS = ["cost", "benefit", "cost", "benefit"]
X = [[25, 4, 30, 90], [30, 5, 45, 95], [20, 3, 20, 80], [28, 4, 35, 88]]
W = [0.35, 0.30, 0.15, 0.20]

def saw(X, W):
    kol = list(zip(*X))
    return [sum(w * (min(kol[j]) / b[j] if JENIS[j] == "cost" else b[j] / max(kol[j]))
                for j, w in enumerate(W)) for b in X]

def wp(X, W):
    S = [math.prod(b[j] ** (-w if JENIS[j] == "cost" else w) for j, w in enumerate(W))
         for b in X]
    return [s / sum(S) for s in S]

def topsis(X, W, jarak=False):
    kol = list(zip(*X))
    p = [math.sqrt(sum(v * v for v in c)) for c in kol]
    Y = [[b[j] / p[j] * W[j] for j in range(len(W))] for b in X]
    ky = list(zip(*Y))
    plus = [max(c) if JENIS[j] == "benefit" else min(c) for j, c in enumerate(ky)]
    minus = [min(c) if JENIS[j] == "benefit" else max(c) for j, c in enumerate(ky)]
    V, D = [], []
    for y in Y:
        dp = math.sqrt(sum((a - b) ** 2 for a, b in zip(y, plus)))
        dm = math.sqrt(sum((a - b) ** 2 for a, b in zip(y, minus)))
        V.append(dm / (dp + dm))
        D.append((dp, dm))
    return D if jarak else V

def urutan(skor, nama):
    return [nama[i] for i in sorted(range(len(skor)), key=lambda i: -skor[i])]

def geser(W, j, baru):
    """Ubah bobot kriteria j, bagi sisanya sebanding bobot lama."""
    sisa = sum(w for i, w in enumerate(W) if i != j)
    return [baru if i == j else w * (1 - baru) / sisa for i, w in enumerate(W)]

# --------------------------------------------
# 1. Tiga metode, data dan bobot yang sama
# --------------------------------------------
print("--- tiga metode, data dan bobot yang sama ---")
hasil = {"SAW": saw(X, W), "WP": wp(X, W), "TOPSIS": topsis(X, W)}
for m, skor in hasil.items():
    urut = sorted(zip(ALT, skor), key=lambda t: -t[1])
    print("  " + format(m, "<7") + "  ".join(a.replace("PT ", "") + " " + format(s, ".4f")
                                          for a, s in urut))
print("  Ketiganya memilih Gama. Tetapi selisih Gama dan Alfa di TOPSIS")
print("  cuma " + format(hasil["TOPSIS"][2] - hasil["TOPSIS"][0], ".4f")
      + " -- keputusan yang tipis.")

# --------------------------------------------
# 2. Seberapa jauh bobot harus bergeser supaya pemenang berganti?
# --------------------------------------------
print("\n--- bobot kritis: kapan pemenang berganti? ---")
print("  satu bobot digeser, sisanya dibagi sebanding bobot lama")
print()
terkecil = {}
for nama_m, metode in [("SAW", saw), ("TOPSIS", topsis)]:
    print("  " + nama_m)
    for j in range(4):
        juara_awal = urutan(metode(X, W), ALT)[0]
        kritis = None
        for arah in (1, -1):                   # naik lalu turun, langkah 0,001
            k = 1
            while 0 < W[j] + arah * k * 0.001 < 1:
                wb = W[j] + arah * k * 0.001
                juara = urutan(metode(X, geser(W, j, wb)), ALT)[0]
                if juara != juara_awal:
                    if kritis is None or abs(wb - W[j]) < abs(kritis[0] - W[j]):
                        kritis = (wb, juara)
                    break
                k += 1
        if kritis:
            geser_ini = abs(kritis[0] - W[j])
            if nama_m not in terkecil or geser_ini < terkecil[nama_m][0]:
                terkecil[nama_m] = (geser_ini, KRI[j])
            print("    " + format(KRI[j], "<10") + format(W[j], ".2f") + " -> "
                  + format(kritis[0], ".3f") + "  (geser " + format(kritis[0] - W[j], "+.3f")
                  + ")  juara jadi " + kritis[1])
        else:
            print("    " + format(KRI[j], "<10") + format(W[j], ".2f")
                  + " -> tidak berganti di rentang 0-1")
print()
for nama_m, (gs, k) in terkecil.items():
    print("  " + format(nama_m, "<7") + "pergeseran terkecil yang mengganti juara: "
          + format(gs, ".3f") + " (" + k + ")")
print("  Pemenang TOPSIS di data ini tidak kokoh: menggeser satu bobot")
print("  kurang dari satu perseratus sudah cukup menggantinya.")

# --------------------------------------------
# 3. Rank reversal: menambah alternatif yang KALAH di semua kriteria
# --------------------------------------------
print("\n--- menambah PT Epsilon: [32, 3, 60, 75] ---")
EPS = [32, 3, 60, 75]
print("  dibanding Gama [20, 3, 20, 80]: lebih mahal, kualitas sama,")
print("  lebih jauh, kurang tepat waktu -- Epsilon tidak unggul di")
print("  kriteria mana pun. Ia tidak mungkin jadi pilihan.")
X5, ALT5 = X + [EPS], ALT + ["PT Epsilon"]
print()
print("  metode   tanpa Epsilon          dengan Epsilon")
for nama_m, metode in [("SAW", saw), ("TOPSIS", topsis)]:
    a = urutan(metode(X, W), ALT)
    b = urutan(metode(X5, W), ALT5)
    print("  " + format(nama_m, "<8") + " " + format(" > ".join(x[3:] for x in a[:2]), "<22")
          + " " + " > ".join(x[3:] for x in b[:2])
          + ("   BERBALIK" if a[0] != b[0] else ""))
v5 = topsis(X5, W)
print("\n  skor TOPSIS dengan Epsilon:")
print("  " + "  ".join(n[3:] + " " + format(v, ".4f") for n, v in zip(ALT5, v5)))
print("\n  jarak TOPSIS (D+ ke titik terbaik, D- ke titik terburuk):")
print("            D+ tanpa  D+ dengan   D- tanpa  D- dengan  naik D-")
d4, d5 = topsis(X, W, jarak=True), topsis(X5, W, jarak=True)
for i in (0, 2):
    print("  " + format(ALT[i][3:], "<8") + format(d4[i][0], "9.4f") + format(d5[i][0], "11.4f")
          + format(d4[i][1], "11.4f") + format(d5[i][1], "11.4f")
          + format(d5[i][1] / d4[i][1] - 1, "9.0%"))
print()
print("  Epsilon menggeser solusi ideal NEGATIF (harga, jarak, dan")
print("  ketepatan terburuk kini miliknya) dan mengubah pembagi")
print("  normalisasi. Semua jarak dihitung ulang, dan urutan Gama-Alfa")
print("  berbalik -- karena alternatif yang tidak pernah dipilih.")
print("  SAW tidak terpengaruh: normalisasinya memakai nilai TERBAIK")
print("  tiap kriteria, dan Epsilon tidak terbaik di kriteria apa pun.")` },
  output: `--- tiga metode, data dan bobot yang sama ---
  SAW    Gama 0.8484  Alfa 0.8095  Beta 0.8000  Delta 0.7610
  WP     Gama 0.2627  Alfa 0.2552  Beta 0.2435  Delta 0.2386
  TOPSIS Gama 0.5352  Alfa 0.5265  Beta 0.4648  Delta 0.3845
  Ketiganya memilih Gama. Tetapi selisih Gama dan Alfa di TOPSIS
  cuma 0.0087 -- keputusan yang tipis.

--- bobot kritis: kapan pemenang berganti? ---
  satu bobot digeser, sisanya dibagi sebanding bobot lama

  SAW
    Harga     0.35 -> 0.239  (geser -0.111)  juara jadi PT Beta
    Kualitas  0.30 -> 0.376  (geser +0.076)  juara jadi PT Beta
    Jarak     0.15 -> 0.068  (geser -0.082)  juara jadi PT Beta
    Ketepatan 0.20 -> 0.388  (geser +0.188)  juara jadi PT Beta
  TOPSIS
    Harga     0.35 -> 0.337  (geser -0.013)  juara jadi PT Alfa
    Kualitas  0.30 -> 0.309  (geser +0.009)  juara jadi PT Alfa
    Jarak     0.15 -> 0.132  (geser -0.018)  juara jadi PT Alfa
    Ketepatan 0.20 -> 0.260  (geser +0.060)  juara jadi PT Alfa

  SAW    pergeseran terkecil yang mengganti juara: 0.076 (Kualitas)
  TOPSIS pergeseran terkecil yang mengganti juara: 0.009 (Kualitas)
  Pemenang TOPSIS di data ini tidak kokoh: menggeser satu bobot
  kurang dari satu perseratus sudah cukup menggantinya.

--- menambah PT Epsilon: [32, 3, 60, 75] ---
  dibanding Gama [20, 3, 20, 80]: lebih mahal, kualitas sama,
  lebih jauh, kurang tepat waktu -- Epsilon tidak unggul di
  kriteria mana pun. Ia tidak mungkin jadi pilihan.

  metode   tanpa Epsilon          dengan Epsilon
  SAW      Gama > Alfa            Gama > Alfa
  TOPSIS   Gama > Alfa            Alfa > Gama   BERBALIK

  skor TOPSIS dengan Epsilon:
  Alfa 0.6069  Beta 0.5223  Gama 0.5742  Delta 0.4888  Epsilon 0.0000

  jarak TOPSIS (D+ ke titik terbaik, D- ke titik terburuk):
            D+ tanpa  D+ dengan   D- tanpa  D- dengan  naik D-
  Alfa       0.0550     0.0482     0.0611     0.0744      22%
  Gama       0.0758     0.0710     0.0873     0.0958      10%

  Epsilon menggeser solusi ideal NEGATIF (harga, jarak, dan
  ketepatan terburuk kini miliknya) dan mengubah pembagi
  normalisasi. Semua jarak dihitung ulang, dan urutan Gama-Alfa
  berbalik -- karena alternatif yang tidak pernah dipilih.
  SAW tidak terpengaruh: normalisasinya memakai nilai TERBAIK
  tiap kriteria, dan Epsilon tidak terbaik di kriteria apa pun.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Satu kali SAW, WP, atau TOPSIS', waktu: 'O(m · n)', memori: 'm alternatif, n kriteria' },
      { operasi: 'Bobot kritis satu kriteria, langkah h', waktu: 'O((1/h) · m · n)', memori: 'O(m · n)' },
      { operasi: 'Bobot kritis semua kriteria', waktu: 'O((n/h) · m · n)', memori: 'O(m · n)' },
      { operasi: 'Uji rank reversal satu alternatif baru', waktu: 'O(m · n)', memori: 'satu kali hitung ulang' },
      { operasi: 'Sensitivitas acak dengan s sampel bobot', waktu: 'O(s · m · n)', memori: 'O(m · n)' }
    ],
    intuisi: `Setiap hitungan MADM hanya menyentuh setiap sel matriks keputusan sekali. Analisis sensitivitas mengulang hitungan itu berkali-kali — ratusan kali per kriteria dengan langkah 0,001 — tetapi untuk puluhan alternatif dan beberapa kriteria, totalnya tetap sepele.

Karena itu tidak ada alasan komputasi untuk tidak melakukannya. Satu-satunya biaya adalah waktu menulis kodenya — dan kode itu bisa dipakai ulang untuk setiap kasus berikutnya.`
  },

  proyek: [
    {
      nama: 'SPK Profile Matching seleksi admin media sosial UMKM thrifting (proyek kelompok)',
      isi: `Proyek ini tidak menyertakan analisis sensitivitas, jadi hitungannya diulang untuk catatan ini dengan menggeser bobot faktor inti. Pada 60:40, dua kandidat teratas seri persis di 4,600. Pada 65:35, kandidat dengan NCF lebih tinggi unggul (4,629 lawan 4,588). Pada 55:45, urutannya berbalik (4,613 lawan 4,571).

Selisih skor keduanya = 0,833w - 0,5, dengan w bobot faktor inti, dan nilainya nol tepat di w = 0,6. Jadi **bobot yang dipilih proyek ini kebetulan persis titik kritisnya**: geser sedikit ke mana pun, juaranya ditentukan oleh arah geserannya. Kesimpulan yang lebih jujur untuk pemilik toko adalah "dua kandidat ini setara secara hitungan", lalu keputusan akhirnya diambil lewat wawancara atau masa percobaan. Ditambah lagi, datanya berupa penilaian diri dari tujuh responden, sehingga selisih sekecil ini belum bisa dibaca sebagai perbedaan kemampuan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Melaporkan pemenang tanpa analisis sensitivitas.',
      kenapa: 'Pemenang bisa bergantung pada pilihan bobot yang cuma ditebak. Pada kasus ini, pemenang TOPSIS berganti kalau bobot Kualitas naik kurang dari 0,01.',
      benar: 'Hitung bobot kritis setiap kriteria dan laporkan batas kekokohan pemenangnya.'
    },
    {
      salah: 'Menggeser satu bobot tanpa menyesuaikan bobot lain.',
      kenapa: 'Jumlah bobot tidak lagi 1, sehingga perubahan skor sebagian disebabkan skala yang berubah, bukan kepentingan relatif yang berubah.',
      benar: 'Bagikan selisihnya ke kriteria lain, misalnya sebanding bobot lama, supaya jumlahnya tetap 1.'
    },
    {
      salah: 'Menganggap selisih skor kecil tidak penting selama urutannya jelas.',
      kenapa: 'Selisih kecil berarti pemenangnya rapuh. Selisih 0,0087 di TOPSIS berbalik oleh perubahan bobot 0,009.',
      benar: 'Laporkan selisih antara peringkat 1 dan 2, dan uji seberapa besar perubahan yang membaliknya.'
    },
    {
      salah: 'Menambah alternatif baru ke TOPSIS tanpa memeriksa urutan alternatif lama.',
      kenapa: 'Alternatif baru, bahkan yang kalah di semua kriteria, bisa menggeser solusi ideal negatif dan membalik urutan alternatif lain.',
      benar: 'Hitung ulang dengan daftar lengkap, bandingkan urutan lama, dan jelaskan setiap perubahan.'
    },
    {
      salah: 'Menganggap semua metode MADM sepakat kalau datanya sama.',
      kenapa: 'SAW, WP, dan TOPSIS memperlakukan kelemahan dan normalisasi secara berbeda. Di kasus ini, SAW beralih ke Beta dan TOPSIS ke Alfa saat bobot bergeser.',
      benar: 'Hitung dengan lebih dari satu metode dan laporkan apakah pemenangnya sama.'
    },
    {
      salah: 'Menguji sensitivitas hanya satu bobot pada satu waktu lalu menganggapnya lengkap.',
      kenapa: 'Beberapa bobot yang bergeser bersamaan bisa mengganti pemenang dengan pergeseran yang masing-masing lebih kecil.',
      benar: 'Lengkapi dengan simulasi bobot acak di sekitar bobot asli, dan laporkan berapa persen yang mempertahankan pemenang.'
    }
  ],

  analogi: `Bayangkan kamu memilih **tempat kos** dari empat pilihan, dengan kriteria harga, jarak ke kampus, dan kebersihan.

**Sensitivitas.** Kamu menghitung, dan kos A menang tipis dari kos B. Temanmu bertanya: "kalau kebersihan sedikit lebih penting buatmu, bagaimana?" Kamu menghitung ulang dengan bobot kebersihan naik satu persen — dan kos B menang.

Sekarang kamu tahu sesuatu yang penting: keputusanmu sebenarnya **belum** terjawab oleh angka. Kedua kos hampir setara, dan pilihannya bergantung pada seberapa penting kebersihan — sesuatu yang harus kamu putuskan sendiri, bukan yang bisa dihitung.

Kalau kos A tetap menang meskipun bobot kebersihan dinaikkan sepuluh persen, kamu bisa memilihnya dengan tenang.

**Rank reversal.** Minggu depan, pemilik kos kelima menawarkan kamarnya: lebih mahal dari semuanya, paling jauh, dan paling kotor. Tidak mungkin kamu pilih.

Tetapi cara penilaianmu membandingkan setiap kos dengan "kos terburuk yang ada". Kos kelima menjadi kos terburuk yang baru — dan jauh lebih buruk dari yang lama. Tiba-tiba semua kos lain terlihat lebih baik, tetapi tidak sama banyaknya. Kos B, yang unggul di kriteria di mana kos kelima sangat buruk, mendapat keuntungan lebih besar — dan sekarang mengalahkan kos A.

Kamu tidak berubah pikiran tentang kos A dan B sama sekali. Yang berubah cuma **penggaris**-nya — karena ada kos jelek yang ikut diukur.

Cara penilaian yang membandingkan setiap kos dengan "kos terbaik di setiap kriteria" tidak mengalami ini, selama kos baru tidak menjadi yang terbaik di mana pun.`,

  latihan: [
    'Hitung bobot kritis Harga di SAW dengan tangan untuk tiga nilai bobot, lalu periksa dengan program.',
    'Ubah langkah pencarian menjadi 0,0001 dan laporkan bobot kritis Kualitas di TOPSIS dengan empat angka di belakang koma.',
    'Tambahkan pencarian bobot kritis untuk WP, lalu bandingkan kekokohannya dengan SAW dan TOPSIS.',
    'Tulis simulasi 10.000 bobot acak di sekitar bobot asli (misalnya ±0,05 untuk setiap bobot, lalu dinormalkan), dan hitung persentase yang mempertahankan PT Gama di SAW dan TOPSIS.',
    'Temukan satu alternatif baru yang membuat SAW mengalami rank reversal, lalu jelaskan kenapa alternatif itu harus unggul di setidaknya satu kriteria.',
    'Tambahkan PT Epsilon ke WP dan periksa apakah urutan alternatif lama berubah, lalu jelaskan hasilnya dari rumus WP.',
    'Hitung solusi ideal negatif TOPSIS sebelum dan sesudah Epsilon ditambahkan, dalam bentuk nilai ternormalisasi terbobot.',
    'Jelaskan kenapa menggeser bobot secara sebanding mempertahankan perbandingan di antara kriteria lain.',
    'Tulis satu paragraf kesimpulan laporan untuk kasus pemasok yang menyebut pemenang beserta batas kekokohannya.',
    'Terapkan analisis bobot kritis ke tugas atau projek SPK kelompokmu sendiri, lalu tentukan apakah pemenangnya kokoh.'
  ],
  kunci: [
    {
      petunjuk: 'Hitung skor setiap alternatif saat bobot harganya diturunkan ke 0,30, 0,24, dan 0,20.',
      jawab: `Bobot lain dibagi sebanding. Misalnya untuk harga 0,20: sisanya 0,80, dikali 0,30/0,65; 0,15/0,65; dan 0,20/0,65 menjadi 0,3692; 0,1846; 0,2462.

Gama = 0,20 × 1 + 0,3692 × 0,6 + 0,1846 × 1 + 0,2462 × 0,8421 = **0,8134**

Beta = 0,20 × 0,6667 + 0,3692 × 1 + 0,1846 × 0,4444 + 0,2462 × 1 = **0,8308**

Jadi di 0,20 pemenangnya sudah berganti.`,
      bahasa: 'python',
      kode: `R = {"Alfa": [20/25, 4/5, 20/30, 90/95], "Beta": [20/30, 1, 20/45, 1], "Gama": [1, 3/5, 1, 80/95], "Delta": [20/28, 4/5, 20/35, 88/95]}
W = [0.35, 0.30, 0.15, 0.20]

def skor(b):
    w = [b] + [x * (1 - b) / 0.65 for x in W[1:]]
    return {k: sum(p * q for p, q in zip(w, r)) for k, r in R.items()}

for b in (0.30, 0.24, 0.20):
    s = skor(b)
    print(b, {k: round(v, 4) for k, v in s.items()}, "->", max(s, key=s.get))

b = 0.35
while max(skor(b), key=skor(b).get) == "Gama":
    b -= 0.0001
print(f"bobot kritis harga: {b:.4f}")`,
      keluaran: `0.3 {'Alfa': 0.8102, 'Beta': 0.8103, 'Gama': 0.8368, 'Delta': 0.7646} -> Gama
0.24 {'Alfa': 0.8111, 'Beta': 0.8226, 'Gama': 0.8228, 'Delta': 0.7689} -> Gama
0.2 {'Alfa': 0.8117, 'Beta': 0.8308, 'Gama': 0.8134, 'Delta': 0.7718} -> Beta
bobot kritis harga: 0.2395`,
      catatan: 'Dengan langkah 0,001 program di halaman ini melaporkan 0,239. Itu sesuai.'
    },
    {
      petunjuk: 'Ganti langkahnya, lalu cari ke dua arah.',
      bahasa: 'python',
      kode: `import math

X = [[25, 4, 30, 90], [30, 5, 45, 95], [20, 3, 20, 80], [28, 4, 35, 88]]
W, COST, ALT = [0.35, 0.30, 0.15, 0.20], [1, 0, 1, 0], ["Alfa", "Beta", "Gama", "Delta"]

def topsis(W):
    kol = list(zip(*X))
    Y = [[w * x / math.hypot(*c) for w, x, c in zip(W, b, kol)] for b in X]
    ky = list(zip(*Y))
    baik = [min(c) if t else max(c) for c, t in zip(ky, COST)]
    buruk = [max(c) if t else min(c) for c, t in zip(ky, COST)]
    return [math.dist(y, buruk) / (math.dist(y, buruk) + math.dist(y, baik)) for y in Y]

def juara(j, b):
    s = topsis([b if i == j else w * (1 - b) / (1 - W[j]) for i, w in enumerate(W)])
    return ALT[s.index(max(s))]

for j, nama in enumerate(("Harga", "Kualitas", "Jarak", "Ketepatan")):
    for arah in (1, -1):
        for k in range(1, 10000):
            b = W[j] + arah * k * 0.0001
            if not 0 < b < 1:
                break
            if juara(j, b) != "Gama":
                print(f"{nama:<10} {W[j]:.2f} -> {b:.4f}  juara {juara(j, b)}")
                break`,
      keluaran: `Harga      0.35 -> 0.3379  juara Alfa
Kualitas   0.30 -> 0.3086  juara Alfa
Jarak      0.15 -> 0.1329  juara Alfa
Ketepatan  0.20 -> 0.2597  juara Alfa`,
      catatan: `Bobot kritis **Kualitas** ada di baris keduanya. Pergeserannya di bawah 0,01.

Artinya, kalau seseorang berkata "kualitas 31 persen saja, bukan 30", pemenangnya berganti. Tidak ada orang yang bisa membedakan dua angka itu saat ditanya pendapatnya.`
    },
    {
      petunjuk: 'Pakai pencarian yang sama untuk ketiga metode, lalu bandingkan pergeseran terkecilnya.',
      bahasa: 'python',
      kode: `import math

X = [[25, 4, 30, 90], [30, 5, 45, 95], [20, 3, 20, 80], [28, 4, 35, 88]]
W, COST, ALT = [0.35, 0.30, 0.15, 0.20], [1, 0, 1, 0], ["Alfa", "Beta", "Gama", "Delta"]
KRI = ["Harga", "Kualitas", "Jarak", "Ketepatan"]

def saw(W):
    kol = list(zip(*X))
    return [sum(w * (min(c) / x if t else x / max(c)) for w, c, x, t in zip(W, kol, b, COST)) for b in X]

def wp(W):
    return [math.prod(x ** (-w if t else w) for x, w, t in zip(b, W, COST)) for b in X]

def topsis(W):
    kol = list(zip(*X))
    Y = [[w * x / math.hypot(*c) for w, x, c in zip(W, b, kol)] for b in X]
    ky = list(zip(*Y))
    baik = [min(c) if t else max(c) for c, t in zip(ky, COST)]
    buruk = [max(c) if t else min(c) for c, t in zip(ky, COST)]
    return [math.dist(y, buruk) / (math.dist(y, buruk) + math.dist(y, baik)) for y in Y]

for metode in (saw, wp, topsis):
    temuan = []
    for j in range(4):
        for arah in (1, -1):
            for k in range(1, 1000):
                b = W[j] + arah * k * 0.001
                if not 0 < b < 1:
                    break
                s = metode([b if i == j else w * (1 - b) / (1 - W[j]) for i, w in enumerate(W)])
                if s.index(max(s)) != 2:
                    temuan.append((abs(b - W[j]), KRI[j], round(b, 3), ALT[s.index(max(s))]))
                    break
    print(f"{metode.__name__:<7}", " | ".join(f"{n} {b} {a}" for _, n, b, a in sorted(temuan)))
    print(f"        pergeseran terkecil {min(temuan)[0]:.3f}")`,
      keluaran: `saw     Kualitas 0.376 Beta | Jarak 0.068 Beta | Harga 0.239 Beta | Ketepatan 0.388 Beta
        pergeseran terkecil 0.076
wp      Kualitas 0.365 Alfa | Jarak 0.084 Alfa | Harga 0.252 Alfa | Ketepatan 0.359 Alfa
        pergeseran terkecil 0.065
topsis  Kualitas 0.309 Alfa | Harga 0.337 Alfa | Jarak 0.132 Alfa | Ketepatan 0.26 Alfa
        pergeseran terkecil 0.009`,
      catatan: 'Urutan kekokohannya: **SAW dan WP jauh lebih kokoh daripada TOPSIS** untuk data ini. Itu bukan sifat umum metodenya. Di data lain bisa terbalik, jadi selalu hitung.'
    },
    {
      petunjuk: 'Tambahkan angka acak ke setiap bobot, bagi dengan jumlahnya, lalu hitung berapa kali Gama tetap menang.',
      bahasa: 'python',
      kode: `import math, random

random.seed(2026)
X = [[25, 4, 30, 90], [30, 5, 45, 95], [20, 3, 20, 80], [28, 4, 35, 88]]
W, COST, ALT = [0.35, 0.30, 0.15, 0.20], [1, 0, 1, 0], ["Alfa", "Beta", "Gama", "Delta"]
kol = list(zip(*X))

def saw(W):
    return [sum(w * (min(c) / x if t else x / max(c)) for w, c, x, t in zip(W, kol, b, COST)) for b in X]

def topsis(W):
    Y = [[w * x / math.hypot(*c) for w, x, c in zip(W, b, kol)] for b in X]
    ky = list(zip(*Y))
    baik = [min(c) if t else max(c) for c, t in zip(ky, COST)]
    buruk = [max(c) if t else min(c) for c, t in zip(ky, COST)]
    return [math.dist(y, buruk) / (math.dist(y, buruk) + math.dist(y, baik)) for y in Y]

N, menang = 10_000, {"SAW": {}, "TOPSIS": {}}
for _ in range(N):
    w = [x + random.uniform(-0.05, 0.05) for x in W]
    w = [x / sum(w) for x in w]
    for nama, f in (("SAW", saw), ("TOPSIS", topsis)):
        s = f(w)
        a = ALT[s.index(max(s))]
        menang[nama][a] = menang[nama].get(a, 0) + 1
for nama, h in menang.items():
    print(nama, {k: f"{v / N:.1%}" for k, v in sorted(h.items(), key=lambda t: -t[1])})`,
      keluaran: `SAW {'Gama': '98.9%', 'Beta': '1.1%'}
TOPSIS {'Gama': '63.5%', 'Alfa': '32.1%', 'Beta': '4.5%'}`,
      catatan: `Untuk SAW, ragu-ragu sebesar 0,05 di setiap bobot **hampir tidak pernah** mengganti pemenangnya. Untuk TOPSIS, pemenangnya berganti di lebih dari sepertiga percobaan.

Kalimat seperti "Gama menang di sekian persen dari 10.000 percobaan bobot" jauh lebih jujur daripada "Gama adalah yang terbaik".`
    },
    {
      petunjuk: 'Alternatif baru hanya memengaruhi SAW lewat nilai min atau max kolom. Kolom mana yang menopang kemenangan Gama?',
      bahasa: 'python',
      kode: `X = {"Alfa": [25, 4, 30, 90], "Beta": [30, 5, 45, 95], "Gama": [20, 3, 20, 80], "Delta": [28, 4, 35, 88]}
W, COST = [0.35, 0.30, 0.15, 0.20], [1, 0, 1, 0]

def saw(X):
    kol = list(zip(*X.values()))
    s = {k: sum(w * (min(c) / x if t else x / max(c)) for w, c, x, t in zip(W, kol, b, COST)) for k, b in X.items()}
    return "  ".join(f"{k} {v:.4f}" for k, v in sorted(s.items(), key=lambda t: -t[1]))

print("semula          ", saw(X))
print("tambah Zeta     ", saw({**X, "Zeta": [60, 1, 5, 60]}))`,
      keluaran: `semula           Gama 0.8484  Alfa 0.8095  Beta 0.8000  Delta 0.7610
tambah Zeta      Beta 0.7500  Gama 0.7359  Alfa 0.7345  Delta 0.6967  Zeta 0.4530`,
      catatan: `Zeta sangat dekat (5 km), tetapi buruk di tiga hal lain. Ia sendiri berada di urutan terakhir. Tetapi jarak **terdekat** sekarang miliknya, sehingga nilai jarak Gama turun dari 1 menjadi 5/20 = 0,25. Kehilangan itu lebih besar daripada yang dialami Alfa dan Beta.

**Kenapa harus unggul di suatu kriteria:** SAW hanya memakai alternatif lain melalui nilai **terbaik** di setiap kolom. Alternatif yang tidak unggul di mana pun tidak mengubah satu pun nilai terbaik, sehingga semua angka lama tetap sama.

TOPSIS berbeda. Ia juga memakai nilai **terburuk** dan jumlah kuadrat, jadi alternatif yang buruk pun berpengaruh.`
    },
    {
      petunjuk: 'Di rumus S, adakah angka milik alternatif lain?',
      bahasa: 'python',
      kode: `import math

X = {"Alfa": [25, 4, 30, 90], "Beta": [30, 5, 45, 95], "Gama": [20, 3, 20, 80], "Delta": [28, 4, 35, 88]}
W, COST = [0.35, 0.30, 0.15, 0.20], [1, 0, 1, 0]

for judul, D in (("tanpa Epsilon ", X), ("dengan Epsilon", {**X, "Epsilon": [32, 3, 60, 75]})):
    S = {k: math.prod(x ** (-w if t else w) for x, w, t in zip(b, W, COST)) for k, b in D.items()}
    print(judul, "  ".join(f"{k} S={s:.4f} V={s / sum(S.values()):.4f}" for k, s in sorted(S.items(), key=lambda t: -t[1])))`,
      keluaran: `tanpa Epsilon  Gama S=0.7469 V=0.2627  Alfa S=0.7255 V=0.2552  Beta S=0.6922 V=0.2435  Delta S=0.6783 V=0.2386
dengan Epsilon Gama S=0.7469 V=0.2214  Alfa S=0.7255 V=0.2151  Beta S=0.6922 V=0.2052  Delta S=0.6783 V=0.2011  Epsilon S=0.5304 V=0.1572`,
      catatan: `**Urutannya tidak berubah, dan tidak mungkin berubah.**

S setiap alternatif hanya memakai nilai dan bobotnya sendiri. Lihat keluarannya: S milik Gama sama persis di kedua baris. Yang berubah hanya V, karena pembaginya bertambah. Semua V dibagi angka yang sama, jadi urutannya tetap.

Karena itu WP **kebal terhadap rank reversal** akibat penambahan alternatif. Ini kelebihan WP yang jarang disebut.`
    },
    {
      petunjuk: 'Kerjakan sampai langkah matriks terbobot dua kali, dengan empat lalu lima baris.',
      bahasa: 'python',
      kode: `import math

X = [[25, 4, 30, 90], [30, 5, 45, 95], [20, 3, 20, 80], [28, 4, 35, 88]]
W, COST = [0.35, 0.30, 0.15, 0.20], [1, 0, 1, 0]

for judul, D in (("tanpa ", X), ("dengan", X + [[32, 3, 60, 75]])):
    kol = list(zip(*D))
    buruk = [w * (max(c) if t else min(c)) / math.hypot(*c) for w, c, t in zip(W, kol, COST)]
    print(judul, [round(x, 4) for x in buruk])`,
      keluaran: `tanpa  [0.2017, 0.1108, 0.1001, 0.0905]
dengan [0.1833, 0.1039, 0.0997, 0.0781]`,
      catatan: `Urutannya harga, kualitas, jarak, ketepatan.

**Semuanya turun**, termasuk harga dan jarak yang nilai terburuknya justru makin buruk (30 ke 32 juta, dan 45 ke 60 km). Sebabnya, pembaginya ikut membesar karena ada satu baris lagi.

Yang perlu dilihat adalah letaknya terhadap alternatif lain. Nilai jarak Gama turun dari 0,0445 menjadi 0,0332, sedangkan titik terburuknya hampir diam di 0,100. Jadi selisih keduanya melebar dari 0,056 menjadi 0,066.

Jadi alternatif yang tidak akan pernah dipilih tetap menggeser alat ukurnya.`
    },
    {
      petunjuk: 'Dua bobot dikalikan dengan angka yang sama. Apa yang terjadi pada hasil baginya?',
      jawab: `Kalau bobot kriteria ke-j diubah dari wⱼ menjadi b, setiap bobot lain dikali dengan angka yang sama:

\`faktor = (1 − b) / (1 − wⱼ)\`

Untuk dua kriteria lain p dan q:

\`(wₚ × faktor) / (w_q × faktor) = wₚ / w_q\`

Faktornya tercoret, jadi perbandingannya **tetap**.

**Contoh:** Kualitas 0,30 dan Jarak 0,15 berbanding 2 : 1. Kalau Harga dinaikkan ke 0,50, faktornya 0,50/0,65 = 0,769. Kualitas menjadi 0,2308 dan Jarak 0,1154. Perbandingannya masih 2 : 1.

**Kenapa ini yang dipilih:** pengambil keputusan sudah berkata "kualitas dua kali lebih penting dari jarak". Kalau sisanya dibagi rata, pendapat itu ikut berubah, sehingga kita menguji dua hal sekaligus.`
    },
    {
      petunjuk: 'Sebutkan pemenangnya, bobot yang dipakai, seberapa jauh boleh bergeser, dan apa yang belum pasti.',
      jawab: `Contoh paragrafnya:

"Dengan bobot harga 0,35, kualitas 0,30, jarak 0,15, dan ketepatan 0,20, PT Gama berada di peringkat pertama menurut SAW, WP, dan TOPSIS. Pada SAW, hasil ini bertahan selama bobot harga tidak turun di bawah kira-kira 0,24 dan bobot kualitas tidak naik di atas kira-kira 0,37. Pada TOPSIS, hasilnya tidak kokoh. Selisih PT Gama dan PT Alfa hanya 0,0087, dan kenaikan bobot kualitas dari 0,30 menjadi 0,31 sudah menggantinya. Kami menyarankan PT Gama, dengan catatan bahwa kualitasnya paling rendah di antara keempat pemasok. Kalau kualitas dianggap lebih penting dari yang tertulis di sini, PT Alfa dan PT Beta perlu dipertimbangkan."

Kalimat terakhir itu yang paling berguna bagi pembacanya. Ia tahu **kapan** saran ini tidak berlaku.`
    },
    {
      petunjuk: `Salin fungsi \`geser\` dari contoh kode, lalu ganti matriks dan bobotnya dengan datamu.`,
      jawab: `Langkahnya:

1. hitung peringkat dengan bobot aslimu
2. untuk setiap kriteria, geser bobotnya naik dan turun dengan langkah 0,001, sambil membagi sisanya sebanding
3. catat bobot saat pemenangnya berganti, dan siapa penggantinya
4. ambil **pergeseran terkecil** dari semua kriteria

Pedoman yang bisa kamu pakai, yang bukan aturan baku:

| Pergeseran terkecil | Sebut |
|---|---|
| di bawah 0,02 | tidak kokoh |
| 0,02 sampai 0,10 | cukup kokoh |
| di atas 0,10 | kokoh |

Kalau hasilnya tidak kokoh, tugasmu **tidak gagal**. Laporkan kedua alternatif teratas beserta kriteria yang menentukannya.

Periksa juga apakah pemenangnya sama kalau metodenya diganti.`
    }
  ]
});

TOPICS.push({
  id: 'spk-outranking',
  judul: 'ELECTRE, PROMETHEE & MOORA',
  kategori: 'spk',
  tag: [
    'ELECTRE',
    'PROMETHEE',
    'MOORA',
    'outranking',
    'concordance',
    'discordance',
    'net flow'
  ],
  ringkas: 'Tiga metode yang membandingkan alternatif berpasangan, atau menjumlahkan untung lalu mengurangi rugi.',
  fungsi: `**Melengkapi SAW, WP, TOPSIS, dan AHP dengan cara berpikir yang berbeda.**

SAW dan kawan-kawannya mengizinkan nilai buruk **ditutupi** nilai bagus. Laptop yang baterainya hanya tahan satu jam bisa tetap menang karena harganya murah. **ELECTRE** mempertanyakan hal itu. **PROMETHEE** mempertanyakan hal lain: apakah selisih yang sangat kecil pantas dihitung sebagai kemenangan?

Terpakai di:

- **Lokasi dan lingkungan** — satu dampak yang sangat buruk tidak boleh ditebus oleh harga murah
- **Pemilihan pemasok** — menyaring dulu, baru memberi peringkat
- **Tugas SPK** — MOORA termasuk yang paling singkat dihitung dengan tangan`,
  feynman: {
    inti: `Bayangkan memilih ketua kelas.

**MOORA**: jumlahkan semua kelebihan, kurangi semua kekurangan. Selesai.

**ELECTRE**: adu dua calon. "Berapa banyak pemilih yang setuju A tidak kalah dari B?" Lalu "adakah satu hal di mana A **kalah telak**?" Kalau banyak yang setuju dan tidak ada yang kalah telak, A mengungguli B. Kalau tidak, keduanya dibiarkan **tidak bisa dibandingkan**.

**PROMETHEE**: setiap calon diadu dengan semua calon lain, seperti liga. Hitung rata-rata menang dan rata-rata kalah. Peringkatnya adalah selisihnya.`,
    istilah: [
      {
        awam: '"berapa banyak yang setuju"',
        teknis: 'concordance'
      },
      {
        awam: '"ada yang kalah telak"',
        teknis: 'discordance'
      },
      {
        awam: 'mengungguli',
        teknis: 'outranking'
      },
      {
        awam: 'tidak bisa dibandingkan',
        teknis: 'incomparable'
      },
      {
        awam: 'rata-rata menang',
        teknis: 'leaving flow'
      },
      {
        awam: 'rata-rata kalah',
        teknis: 'entering flow'
      }
    ],
    uji: [
      'Kenapa ELECTRE bisa tidak menghasilkan peringkat lengkap?',
      'Apa yang membuat kriteria biaya diperlakukan berbeda di MOORA?',
      'Apa fungsi ambang q dan p di PROMETHEE?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung ketiganya untuk data yang sama, dan menjelaskan kenapa hasilnya bisa berbeda.',
    alat: [
      'Kertas dan kalkulator untuk MOORA',
      'Python 3 untuk ELECTRE dan PROMETHEE'
    ],
    langkah: [
      {
        judul: 'Susun matriks keputusannya',
        isi: 'Baris untuk alternatif, kolom untuk kriteria. Tandai mana benefit dan mana cost. Pastikan jumlah bobotnya 1.'
      },
      {
        judul: 'Kerjakan MOORA lebih dulu',
        isi: 'Bagi setiap nilai dengan akar jumlah kuadrat kolomnya. Kalikan bobot. Jumlahkan benefit, kurangi cost.'
      },
      {
        judul: 'Adu satu pasangan dengan ELECTRE',
        isi: 'Ambil dua alternatif. Jumlahkan bobot kriteria yang dimenangkan atau seri. Itulah concordance.'
      },
      {
        judul: 'Cari kekalahan paling telak',
        isi: 'Dari kriteria yang kalah, ambil selisih terbesar lalu bagi dengan selisih terbesar dari semua kriteria. Itulah discordance.'
      },
      {
        judul: 'Buat liga dengan PROMETHEE',
        isi: 'Hitung tingkat kesukaan tiap pasangan, lalu rata-ratakan menang dan kalahnya.'
      },
      {
        judul: 'Bandingkan peringkatnya',
        isi: 'Kalau berbeda, cari penyebabnya. Biasanya ada satu alternatif dengan satu nilai yang sangat buruk.'
      }
    ],
    cek: [
      'Jumlah seluruh net flow PROMETHEE adalah nol',
      'Tidak ada kriteria biaya yang dijumlahkan sebagai kelebihan',
      'Kamu bisa menunjuk nilai mana yang membuat peringkatnya berbeda'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa ditulis begitu',
  konsep: `**MOORA** (*Multi-Objective Optimization on the basis of Ratio Analysis*)

- Normalisasi: \`x / akar(jumlah kuadrat kolom)\`
- Nilai: jumlah (bobot × benefit) − jumlah (bobot × cost)
- Peringkat dari yang terbesar. Nilai negatif itu wajar.

Normalisasinya sama dengan TOPSIS. Bedanya, TOPSIS mengukur jarak ke solusi ideal, sedangkan MOORA langsung menjumlah dan mengurangi.

**ELECTRE I**

Untuk setiap pasangan (a, b):

- **Concordance** \`c(a,b)\`: jumlah bobot kriteria di mana a **tidak kalah** dari b.
- **Discordance** \`d(a,b)\`: kekalahan terbesar a, dibagi selisih terbesar di antara semua kriteria.
- a mengungguli b kalau c ≥ ambang c **dan** d ≤ ambang d. Ambangnya sering diambil dari rata-rata.

Hasilnya bukan peringkat, melainkan **himpunan inti** (*kernel*): alternatif yang layak dibahas lebih lanjut. Keluarga ELECTRE punya versi lain: II dan III untuk peringkat, TRI untuk pengelompokan.

**PROMETHEE**

- Selisih nilai diubah menjadi tingkat kesukaan 0 sampai 1.
- Selisih di bawah **q** dianggap tidak berarti. Selisih di atas **p** dianggap mutlak. Di antaranya naik perlahan.
- **Leaving flow**: rata-rata a disukai dibanding yang lain.
- **Entering flow**: rata-rata yang lain disukai dibanding a.
- PROMETHEE I memakai keduanya dan bisa menyatakan "tidak bisa dibandingkan". PROMETHEE II memakai selisihnya (**net flow**), jadi peringkatnya lengkap.

**Membaca contoh kodenya**

A1 murah, tetapi baterainya hanya 1,5 jam. SAW dan MOORA menaruhnya di peringkat dua. ELECTRE menolak menyatakannya unggul atas siapa pun, karena discordance-nya terlalu besar. PROMETHEE justru menaruhnya di peringkat **satu**: selisih baterai di atas 4 jam dianggap sama saja, jadi kekalahan telaknya tidak dihitung penuh. Datanya sama, tetapi arti "baik" di tiap metode berbeda.

**Memilih metode**

| Kebutuhan | Pilihan |
|---|---|
| Hitungan singkat dan mudah dijelaskan | MOORA, SAW |
| Kelemahan besar tidak boleh ditutupi | ELECTRE |
| Selisih kecil tidak ingin dianggap menang | PROMETHEE |
| Bobot belum ada | AHP untuk mencari bobotnya |

**VIKOR: mencari kompromi**

VIKOR bertanya dua hal sekaligus. Berapa **jumlah** kekurangan sebuah alternatif (S), dan berapa kekurangan **terburuknya** (R)? Keduanya digabung menjadi Q, dan yang paling **kecil** menang.

- Kekurangan satu kriteria: \`bobot × (terbaik − nilai) / (terbaik − terburuk)\`
- \`Q = v × (S − S terkecil) / (S terbesar − S terkecil) + (1 − v) × (R − R terkecil) / (R terbesar − R terkecil)\`, biasanya dengan v = 0,5

Contoh dengan bobot 0,6 dan 0,4, dan keduanya benefit:

| Alternatif | K1 | K2 | S | R | Q |
|---|---|---|---|---|---|
| A | 90 | 50 | 0,4 | 0,4 | 0,17 |
| B | 75 | 80 | 0,4 | 0,3 | 0 |
| C | 60 | 90 | 0,6 | 0,6 | 1 |

A dan B punya jumlah kekurangan yang sama. **B** menang karena tidak punya satu kelemahan yang mencolok. Selisih Q peringkat satu dan dua sebaiknya paling sedikit 1/(m − 1), dengan m banyaknya alternatif. Di sini 0,17 kurang dari 0,5, jadi A dan B sebaiknya sama-sama diajukan sebagai kompromi.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `import math

harga, ram = [6, 8, 12], [8, 16, 32]              # harga = cost, ram = benefit
norma = lambda k: math.sqrt(sum(v * v for v in k))
for i in range(3):
    print("A%d" % (i + 1), round(0.5 * ram[i] / norma(ram) - 0.5 * harga[i] / norma(harga), 3))`,
      penjelasan: `Seluruh MOORA ada di satu baris itu.

Pembagian dengan \`norma\` menghilangkan satuannya. Tanpa itu, harga dalam jutaan akan mengalahkan RAM dalam gigabita hanya karena angkanya lebih besar.

Tanda **minus** di depan harga adalah satu-satunya perlakuan khusus untuk kriteria biaya. SAW membalik angkanya dengan \`min / x\`, sedangkan MOORA cukup mengurangkannya. Lebih sederhana, dan lebih sulit salah.`
    },
    {
      bahasa: 'python',
      kode: `def suka(selisih, q=1, p=3):
    if selisih <= q:
        return 0
    return min(1, (selisih - q) / (p - q))

print([suka(s) for s in (-2, 0.5, 1, 2, 3, 9)])`,
      penjelasan: `Baterai 7,5 jam dibanding 7 jam: bedanya setengah jam. Apakah itu alasan yang cukup untuk memilih? Dengan \`q = 1\`, jawabannya tidak.

Baterai 9 jam lebih lama tidak dianggap tiga kali lebih baik daripada 3 jam lebih lama. Keduanya sama-sama "jelas lebih suka", yaitu 1.

Begitulah manusia menilai, dan karena itu PROMETHEE terasa masuk akal. Bayarannya: ada dua angka lagi per kriteria yang harus kamu pertanggungjawabkan.`
    }
  ],
  kode: {
    python: String.raw`import math

nama = ["A1", "A2", "A3", "A4"]
#        harga(jt) RAM  baterai(jam) berat(kg)
X = [[5.0, 16, 1.5, 1.6],         # murah, tetapi baterainya payah
     [7.5, 16, 8.0, 1.4],
     [9.0, 16, 9.0, 1.3],
     [7.0,  8, 7.0, 1.8]]
jenis = ["cost", "benefit", "benefit", "cost"]
bobot = [0.45, 0.20, 0.20, 0.15]
n, m = len(X), len(bobot)

def urut(nilai):
    return " > ".join(nama[i] for i in sorted(range(n), key=lambda i: -nilai[i]))

# ---------- SAW sebagai pembanding ----------
kolom = list(zip(*X))
saw = [sum(bobot[j] * (X[i][j] / max(kolom[j]) if jenis[j] == "benefit" else min(kolom[j]) / X[i][j])
           for j in range(m)) for i in range(n)]
print("SAW      ", [round(v, 3) for v in saw], urut(saw))

# ---------- MOORA ----------
norma = [math.sqrt(sum(v * v for v in k)) for k in kolom]
V = [[bobot[j] * X[i][j] / norma[j] for j in range(m)] for i in range(n)]
moora = [sum(V[i][j] if jenis[j] == "benefit" else -V[i][j] for j in range(m)) for i in range(n)]
print("MOORA    ", [round(v, 3) for v in moora], urut(moora))

# ---------- ELECTRE I ----------
arah = [1 if t == "benefit" else -1 for t in jenis]
def menang(a, b, j):
    return arah[j] * (V[a][j] - V[b][j])

C = {(a, b): sum(bobot[j] for j in range(m) if menang(a, b, j) >= 0)
     for a in range(n) for b in range(n) if a != b}
D = {(a, b): max(0, max(-menang(a, b, j) for j in range(m))) / max(abs(menang(a, b, j)) for j in range(m))
     for a, b in C}
batas_c, batas_d = sum(C.values()) / len(C), sum(D.values()) / len(D)
print("\nELECTRE   ambang c = %.2f, ambang d = %.2f" % (batas_c, batas_d))
unggul = [(a, b) for a, b in C if C[a, b] >= batas_c and D[a, b] <= batas_d]
for a, b in unggul:
    print("  %s mengungguli %s (c=%.2f d=%.2f)" % (nama[a], nama[b], C[a, b], D[a, b]))
print("  A1 lawan A2: c=%.2f d=%.2f" % (C[0, 1], D[0, 1]))
print("  tidak diungguli siapa pun:", [nama[i] for i in range(n) if i not in {b for _, b in unggul}])

# ---------- PROMETHEE II ----------
q = [0.5, 0, 1, 0.1]
p = [3.0, 8, 4, 0.4]
def suka(a, b, j):
    s = arah[j] * (X[a][j] - X[b][j])
    return 0 if s <= q[j] else min(1, (s - q[j]) / (p[j] - q[j]))

pi = lambda a, b: sum(bobot[j] * suka(a, b, j) for j in range(m))
keluar = [sum(pi(a, b) for b in range(n) if b != a) / (n - 1) for a in range(n)]
masuk = [sum(pi(b, a) for b in range(n) if b != a) / (n - 1) for a in range(n)]
bersih = [k - s for k, s in zip(keluar, masuk)]
print("\nPROMETHEE", [round(v, 3) for v in bersih], urut(bersih))
print("jumlah net flow:", abs(round(sum(bersih), 6)))`
  },
  output: `SAW       [0.805, 0.817, 0.8, 0.685] A2 > A1 > A3 > A4
MOORA     [-0.101, -0.075, -0.103, -0.149] A2 > A1 > A3 > A4

ELECTRE   ambang c = 0.55, ambang d = 0.83
  A2 mengungguli A3 (c=0.65 d=0.31)
  A2 mengungguli A4 (c=0.55 d=0.28)
  A1 lawan A2: c=0.65 d=1.00
  tidak diungguli siapa pun: ['A1', 'A2']

PROMETHEE [0.193, 0.14, -0.061, -0.272] A1 > A2 > A3 > A4
jumlah net flow: 0.0`,
  proyek: [
    {
      nama: 'Empat kriteria biaya sekaligus (Studi Kasus SPK, lokasi hub logistik)',
      isi: `Di tugas pemilihan lokasi hub, keempat kriterianya bertipe **cost**: harga tanah, jarak ke tol, risiko banjir, dan UMR. Kalau dikerjakan dengan MOORA, tidak ada satu pun yang dijumlahkan, jadi semua nilainya **negatif**. Itu bukan kesalahan. Peringkat pertama adalah yang paling dekat ke nol.

Risiko banjir adalah contoh bagus untuk ELECTRE. Dengan SAW, kota yang sering banjir bisa ditolong oleh tanah yang murah. Dengan discordance, satu kekalahan telak cukup untuk membuatnya tidak dinyatakan unggul.`
    },
    {
      nama: 'Tujuh kandidat admin media sosial (proyek SPK kelompok)',
      isi: 'Proyek kelompokku memakai Profile Matching: kandidat dinilai dari kedekatannya dengan profil ideal, bukan dari nilai tertinggi. Ketiga metode di halaman ini tidak bisa langsung menggantikannya, karena mereka menganggap makin besar makin baik. Supaya bisa dipakai, kolomnya harus diubah dulu menjadi **jarak dari profil ideal** dan ditandai sebagai cost. Memilih metode berarti juga memilih arti dari kata "baik".'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menjumlahkan kriteria biaya di MOORA.',
      kenapa: 'Alternatif termahal malah mendapat nilai tambahan.',
      benar: 'Kurangkan semua kriteria cost.'
    },
    {
      salah: 'Memaksa ELECTRE I menghasilkan peringkat 1 sampai terakhir.',
      kenapa: 'Metode ini memang boleh menjawab "tidak bisa dibandingkan". Memaksanya berarti menambah aturan sendiri.',
      benar: 'Laporkan himpunan intinya, atau pakai ELECTRE II, III, atau PROMETHEE II.'
    },
    {
      salah: 'Memakai ambang q dan p yang sama untuk semua kriteria.',
      kenapa: 'Selisih 1 pada harga dalam jutaan dan selisih 1 pada berat dalam kilogram artinya jauh berbeda.',
      benar: 'Tentukan q dan p per kriteria, sesuai satuannya.'
    },
    {
      salah: 'Mencoba banyak metode lalu melaporkan yang hasilnya disukai.',
      kenapa: 'Keputusannya sudah dibuat lebih dulu, dan metodenya hanya hiasan.',
      benar: 'Pilih metode dengan alasan sebelum menghitung. Pakai metode lain untuk menguji kestabilannya.'
    }
  ],
  analogi: `Bayangkan memilih kos.

**MOORA**: tulis semua kelebihan dan kekurangan, jumlahkan, kurangi. Cepat.

**ELECTRE**: temanmu yang cerewet. "Oke, kos ini murah, dekat, dan luas. Tapi **airnya mati setiap hari**." Satu hal itu membuatnya menolak mengatakan kos ini lebih baik, sebanyak apa pun kelebihannya.

**PROMETHEE**: turnamen. Setiap kos bertanding dengan semua kos lain. Selisih harga sepuluh ribu dianggap seri, karena siapa yang peduli dengan sepuluh ribu?`,
  latihan: [
    'Hitung MOORA dengan tangan untuk tiga ponsel dengan kriteria harga, kamera, dan baterai.',
    'Ubah baterai A1 di contoh kode menjadi 7 jam. Apa yang berubah di setiap metode?',
    'Buktikan kenapa jumlah net flow PROMETHEE selalu nol.',
    'Kapan kamu ingin sistem menjawab "tidak bisa dibandingkan" daripada memaksakan peringkat?',
    'Tentukan q dan p yang masuk akal untuk jarak kos ke kampus, lalu jelaskan alasannya.'
  ],
  kunci: [
    {
      petunjuk: 'Bagi dengan akar jumlah kuadrat, kalikan bobot, lalu jumlah benefit dikurangi jumlah cost.',
      jawab: `Misalkan harga 3, 4, dan 5 juta (bobot 0,4, cost); kamera 50, 48, dan 64 MP (0,3, benefit); baterai 5000, 4500, dan 6000 mAh (0,3, benefit).

Pembagi harga: √(9 + 16 + 25) = √50 = 7,071. Jadi harga P1 menjadi 3 / 7,071 = 0,4243, dikali 0,4 menjadi 0,1697.`,
      bahasa: 'python',
      kode: `import math

X = {"P1": [3, 50, 5000], "P2": [4, 48, 4500], "P3": [5, 64, 6000]}
W, COST = [0.4, 0.3, 0.3], [1, 0, 0]
bagi = [math.hypot(*c) for c in zip(*X.values())]
print("pembagi", [round(b, 3) for b in bagi])
for k, b in X.items():
    v = [w * x / p for w, x, p in zip(W, b, bagi)]
    print(k, [round(x, 4) for x in v], "Y =", round(sum(-x if t else x for x, t in zip(v, COST)), 4))`,
      keluaran: `pembagi [7.071, 94.34, 9013.878]
P1 [0.1697, 0.159, 0.1664] Y = 0.1557
P2 [0.2263, 0.1526, 0.1498] Y = 0.0761
P3 [0.2828, 0.2035, 0.1997] Y = 0.1204`,
      catatan: '**P1 menang** karena jauh lebih murah, walaupun kamera dan baterainya bukan yang terbaik.'
    },
    {
      petunjuk: 'Ganti 1,5 menjadi 7,0, lalu jalankan contohnya lagi.',
      bahasa: 'python',
      kode: `import math

NAMA, JENIS = ["A1", "A2", "A3", "A4"], [-1, 1, 1, -1]
W, Q, P = [0.45, 0.20, 0.20, 0.15], [0.5, 0, 1, 0.1], [3, 8, 4, 0.4]
urut = lambda s: " > ".join(f"{NAMA[i]} {s[i]:.3f}" for i in sorted(range(4), key=lambda i: -s[i]))

for baterai in (1.5, 7.0):
    X = [[5, 16, baterai, 1.6], [7.5, 16, 8, 1.4], [9, 16, 9, 1.3], [7, 8, 7, 1.8]]
    kol = list(zip(*X))
    print("baterai A1 =", baterai)
    print("  SAW      ", urut([sum(w * (x / max(c) if a > 0 else min(c) / x) for w, x, c, a in zip(W, b, kol, JENIS)) for b in X]))
    V = [[w * x / math.hypot(*c) for w, x, c in zip(W, b, kol)] for b in X]
    print("  MOORA    ", urut([sum(a * v for a, v in zip(JENIS, b)) for b in V]))
    C, D = {}, {}
    for a in range(4):
        for b in range(4):
            if a != b:
                s = [t * (V[a][j] - V[b][j]) for j, t in enumerate(JENIS)]
                C[a, b] = sum(w for w, x in zip(W, s) if x >= 0)
                D[a, b] = max(0, -min(s)) / max(map(abs, s))
    bc, bd = sum(C.values()) / 12, sum(D.values()) / 12
    unggul = [(a, b) for a, b in C if C[a, b] >= bc and D[a, b] <= bd]
    print("  ELECTRE  ", ", ".join(f"{NAMA[a]}>{NAMA[b]}" for a, b in unggul))
    suka = lambda a, b: sum(w * min(1, max(0, (t * (X[a][j] - X[b][j]) - q) / (p - q))) for j, (w, t, q, p) in enumerate(zip(W, JENIS, Q, P)))
    print("  PROMETHEE", urut([sum(suka(a, b) - suka(b, a) for b in range(4) if b != a) / 3 for a in range(4)]))`,
      keluaran: `baterai A1 = 1.5
  SAW       A2 0.817 > A1 0.805 > A3 0.800 > A4 0.685
  MOORA     A2 -0.075 > A1 -0.101 > A3 -0.103 > A4 -0.149
  ELECTRE   A2>A3, A2>A4
  PROMETHEE A1 0.193 > A2 0.140 > A3 -0.061 > A4 -0.272
baterai A1 = 7.0
  SAW       A1 0.927 > A2 0.817 > A3 0.800 > A4 0.685
  MOORA     A1 -0.032 > A2 -0.087 > A3 -0.116 > A4 -0.159
  ELECTRE   A1>A2, A1>A3, A1>A4, A2>A3
  PROMETHEE A1 0.371 > A2 0.073 > A3 -0.106 > A4 -0.339`,
      catatan: `Kelemahan A1 yang paling parah sudah hilang, sehingga ia menang di **semua** metode.

Perubahan yang paling berarti ada di ELECTRE. Sebelumnya A1 tidak mengungguli siapa pun, karena baterainya yang payah menjadi keberatan yang terlalu besar. Sekarang keberatan itu tidak ada lagi.

Ini menunjukkan gunanya discordance: ia menjaga supaya satu kelemahan parah tidak tertutup oleh keunggulan lain.`
    },
    {
      petunjuk: 'Setiap kelebihan A atas B ditulis sebagai arus keluar A. Di mana lagi angka yang sama muncul?',
      jawab: `Net flow alternatif a adalah arus keluar dikurangi arus masuk:

\`φ(a) = [Σ π(a, b) − Σ π(b, a)] / (n − 1)\`

Jumlahkan untuk **semua** alternatif. Setiap nilai π(x, y) muncul tepat **dua kali**:

- satu kali bertanda **plus**, di arus keluar milik x
- satu kali bertanda **minus**, di arus masuk milik y

Jadi semuanya saling menghapus, dan jumlahnya nol.

Seperti uang yang berpindah di antara teman: total yang keluar sama dengan total yang masuk.

**Gunanya:** kalau programmu menghasilkan jumlah yang bukan nol (di luar pembulatan), ada kesalahan.`
    },
    {
      petunjuk: 'Kapan memaksakan jawaban lebih berbahaya daripada berkata "belum tentu"?',
      jawab: `Kalau dua pilihan unggul di hal yang **sangat berbeda**, dan kelebihan yang satu tidak bisa menebus kekurangan yang lain.

**Contoh 1: dua pengobatan.** Yang satu lebih manjur dengan efek samping berat, yang lain lebih ringan tetapi lebih lambat. Skor 0,71 lawan 0,70 menyembunyikan bahwa pilihan itu milik pasiennya.

**Contoh 2: lokasi pabrik.** Yang satu murah tetapi dekat sungai, yang lain mahal tetapi aman.

Jawaban "tidak bisa dibandingkan" memberi tahu: **datanya tidak cukup untuk memutuskan, bicarakan**.

Sebaliknya, kalau harus ada satu pemenang, misalnya untuk lomba atau urutan antrean, pakai PROMETHEE II atau SAW.`
    },
    {
      petunjuk: 'q: selisih yang tidak kamu rasakan. p: selisih yang membuatmu pasti memilih yang lebih dekat.',
      jawab: `Contoh untuk yang **berjalan kaki**:

- **q = 200 meter.** Itu sekitar 2 sampai 3 menit berjalan. Tidak ada yang memilih kos karena selisih sekecil itu.
- **p = 1.000 meter.** Itu sekitar 12 menit sekali jalan, atau hampir setengah jam setiap hari pulang pergi. Selisih sebesar itu sudah jelas terasa.

Selisih 600 meter berada tepat di tengah: (600 − 200) / (1000 − 200) = **0,5**.

Kalau **naik motor**, angkanya lain. q = 1 km dan p = 5 km lebih masuk akal, karena satu kilometer hanya menambah dua menit.

Jadi q dan p bukan milik kriterianya, tetapi milik **orang yang memakainya**.`
    }
  ]
});
