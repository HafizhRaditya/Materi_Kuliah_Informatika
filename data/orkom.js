/* ============================================================
   orkom.js — materi Organisasi dan Struktur Komputer (Semester 1)

   Disusun dari slide kuliah sendiri, Pertemuan 2-7:
     Pert-02  Pengantar Organisasi Komputer
     Pert-03  Evolusi dan Kinerja Komputer
     Pert-04  Evolusi dan Kinerja Komputer 2
     Pert-05  CPU
     Pert-06  Memori
     Pert-07  Sistem Bus

   Slide-slidenya mengikuti buku William Stallings, "Computer
   Organization and Architecture" — beberapa slide mengutipnya
   langsung dengan penanda [STA96].

   Catatan: Pertemuan 1 dan 8 ke atas tidak ada berkasnya, jadi
   materi di sini berhenti sampai Sistem Bus. Kalau slide sisanya
   ketemu, topik I/O dan set instruksi bisa menyusul.

   Topik di sini memakai `judulLogicSyntax` menjadi "Bedah Konsep",
   karena yang dibedah konsep perangkat keras, bukan syntax.
   Contoh kode dipakai hanya bila ia benar-benar memperjelas —
   misalnya menirukan siklus fetch-execute atau menghitung
   pemetaan cache — bukan sebagai tempelan.

   Ditambahkan 27 Des 2026 untuk menutup celah silabus, dari buku ajar
   dan standar yang umum dipakai; kodenya dijalankan sungguhan:
     - orkom-bilangan
     - orkom-gerbang-logika
   ============================================================ */

TOPICS.push({
  id: 'orkom-arsitektur-organisasi',
  judul: 'Arsitektur vs Organisasi Komputer',
  kategori: 'orkom',
  tag: ['arsitektur', 'organisasi', 'struktur', 'fungsi', 'x86'],
  ringkas: 'Dua istilah yang paling sering tertukar, padahal bedanya menjelaskan kenapa program lama tetap jalan di komputer baru.',

  fungsi: `**Memisahkan apa yang dijanjikan komputer kepada program dari bagaimana janji itu dipenuhi.**

Pembedaan ini menjelaskan hal-hal yang terasa membingungkan:

- **Kenapa program lama tetap jalan di prosesor baru** — arsitekturnya sama, organisasinya berbeda
- **Kenapa aplikasi Windows tidak jalan di Mac M-series tanpa penerjemah** — arsitekturnya beda, x86 lawan ARM
- **Kenapa dua laptop dengan prosesor "sama" bisa beda kecepatan** — organisasinya berbeda: cache, jumlah inti, kecepatan bus

Terpakai di:

- **Memilih perangkat** — memahami apa yang sebenarnya kamu bandingkan pada spesifikasi
- **Mengompilasi program** — \`-march\` dan target arsitektur
- **Docker dan peladen** — citra untuk amd64 tidak jalan di arm64
- **Sistem Operasi** — kernel dibangun untuk arsitektur tertentu

Intinya: **arsitektur adalah kontrak, organisasi adalah caranya ditepati.**`,

  feynman: {
    inti: `Bayangkan **setir, gas, dan rem**. Semua mobil punya susunan yang sama, jadi kamu bisa pindah mobil tanpa belajar lagi. Itulah **arsitektur**: apa yang dilihat dan dijanjikan kepada pengemudi.

Di balik kap mesin, setiap mobil berbeda: ada yang bensin, ada yang listrik. Itulah **organisasi**: bagaimana janji tadi diwujudkan. Karena itu program lama tetap berjalan di prosesor baru. Setirnya sama, mesinnya saja yang diganti.`,
    istilah: [
      { awam: 'setir, gas, dan rem', teknis: 'arsitektur (set instruksi)' },
      { awam: 'isi kap mesin', teknis: 'organisasi (mikroarsitektur)' },
      { awam: 'susunan setir yang sama di semua mobil', teknis: 'kompatibilitas biner' },
      { awam: 'model hemat dan model kencang dari pabrik yang sama', teknis: 'tingkatan produk (i3, i5, i7)' },
      { awam: 'tahun keluaran mobil', teknis: 'generasi prosesor' }
    ],
    uji: [
      'Ukuran cache termasuk arsitektur atau organisasi? Kenapa?',
      'Kenapa program yang dikompilasi sepuluh tahun lalu masih berjalan sekarang?',
      'Kenapa program untuk x86-64 tidak langsung berjalan di prosesor ARM?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa membaca spesifikasi prosesor dan memisahkan mana yang arsitektur dan mana yang organisasi, serta tahu arsitektur apa yang dipakai komputermu sendiri.`,
    alat: [
      'Terminal',
      'Situs resmi produsen prosesor untuk membandingkan spesifikasi'
    ],
    langkah: [
      { judul: 'Cari tahu arsitektur komputermu sendiri',
        isi: `- Windows: \`echo %PROCESSOR_ARCHITECTURE%\` di CMD, atau buka Task Manager lalu tab Performance
- Linux: \`uname -m\` dan \`lscpu\`
- macOS: \`uname -m\` — hasilnya \`arm64\` untuk cip M-series, \`x86_64\` untuk Intel

Catat hasilnya. Ini menentukan perangkat lunak mana yang bisa kamu jalankan.` },
      { judul: 'Pisahkan spesifikasi menjadi dua kolom',
        isi: `Ambil spesifikasi satu prosesor, lalu bagi:

**Arsitektur** — set instruksi, jumlah dan jenis register, mode pengalamatan, ukuran word

**Organisasi** — ukuran cache, jumlah inti, kecepatan clock, jumlah tahap pipeline, lebar bus

Kalau kamu ragu, tanyakan: *"apakah program harus ditulis ulang kalau ini berubah?"* Kalau ya, itu arsitektur.` },
      { judul: 'Bandingkan dua prosesor berarsitektur sama',
        isi: `Ambil Intel Core i3 dan i7 dari generasi yang sama. Keduanya **x86-64** — arsitektur identik.

Yang berbeda: jumlah inti, ukuran cache, kecepatan. Semuanya **organisasi**.

Karena arsitekturnya sama, **program yang sama berjalan di keduanya tanpa diubah** — hanya kecepatannya berbeda.` },
      { judul: 'Buktikan bahwa arsitektur berbeda tidak kompatibel',
        isi: `Coba unduh citra Docker yang hanya tersedia untuk amd64, lalu jalankan di mesin arm64 — atau sebaliknya.

Kamu akan mendapat pesan seperti \`exec format error\` atau peringatan platform tidak cocok.

Ini bukti langsung bahwa arsitektur adalah **kontrak yang tidak bisa dilanggar**.` },
      { judul: 'Lihat set instruksinya sendiri',
        isi: `Tulis program C sederhana, lalu kompilasi menjadi assembly:

- \`gcc -S -O0 program.c -o program.s\`

Buka \`program.s\`. Yang kamu lihat adalah **arsitektur** — instruksi yang dijanjikan prosesor kepada program.

Cara prosesor menjalankan instruksi itu, dengan pipeline dan cache, adalah organisasinya, dan tidak terlihat di berkas ini sama sekali.` },
      { judul: 'Kenali RISC dan CISC dari contohnya',
        isi: `- **CISC** (x86) — instruksi banyak dan rumit, satu instruksi bisa melakukan beberapa hal
- **RISC** (ARM, RISC-V) — instruksi sedikit dan sederhana, tetapi cepat dan hemat daya

Ini alasan ponsel dan cip Apple M-series memakai ARM: **hemat daya per operasi**.

Perhatikan bahwa pembedaan ini sudah kabur — prosesor x86 modern menerjemahkan instruksi CISC menjadi operasi mirip RISC di dalamnya.` }
    ],
    cek: [
      'Kamu tahu arsitektur komputermu sendiri dan bisa menyebutkannya',
      'Kamu bisa memilah sepuluh butir spesifikasi prosesor menjadi arsitektur dan organisasi',
      'Kamu sudah melihat berkas assembly hasil kompilasi sendiri'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa dibedakan begitu',

  konsep: `
Ini pertanyaan pembuka mata kuliah, dan hampir pasti keluar di ujian.

**Arsitektur komputer** adalah atribut sistem yang **terlihat oleh pemrogram** — hal-hal yang berpengaruh langsung pada hasil program. Contohnya: set instruksi, jumlah bit yang dipakai mewakili suatu tipe data, teknik pengalamatan, dan mekanisme I/O.

**Organisasi komputer** adalah **unit-unit operasional dan cara menghubungkannya**, yang mewujudkan arsitektur itu. Contohnya: teknologi perangkat keras, perangkat antarmuka, teknologi memori, dan sinyal-sinyal kontrol.

Cara membedakannya dengan satu pertanyaan:

- *"Apakah pemrogram perlu tahu ini untuk menulis programnya?"* → **arsitektur**
- *"Ini soal bagaimana rangkaiannya diwujudkan?"* → **organisasi**

Contoh baku yang dipakai di kuliah: **apakah komputer punya instruksi perkalian** adalah pertanyaan arsitektur. **Apakah perkalian itu dikerjakan oleh unit perkalian khusus, atau ditiru dengan penjumlahan berulang** adalah pertanyaan organisasi.

**Kenapa pembedaan ini penting?**

Karena inilah yang membuat **satu program berjalan di banyak komputer berbeda**.

Seluruh keluarga Intel x86 memakai **arsitektur dasar yang sama**, dari 8086 sampai prosesor hari ini. Begitu pula keluarga IBM System/370. Artinya program yang ditulis untuk prosesor lama tetap bisa dijalankan di prosesor baru — sifat ini disebut **kompatibilitas mundur** (*backwards compatibility*).

Tetapi **organisasinya berbeda jauh antar versi**. Prosesor hari ini punya cache berlapis, eksekusi paralel, dan miliaran transistor yang tidak dimiliki 8086. Semua itu berubah tanpa mengubah arsitekturnya, sehingga program lama tidak perlu ditulis ulang.

**Struktur dan Fungsi**

Dua istilah lain yang perlu dibedakan:

- **Struktur** — bagaimana komponen saling berhubungan dan berinteraksi dengan dunia luar.
- **Fungsi** — operasi dari masing-masing komponen sebagai bagian dari struktur itu.

**Empat fungsi dasar komputer:**

- **Pengolahan data** — mengubah data menjadi bentuk lain
- **Penyimpanan data** — menyimpan untuk dipakai nanti
- **Pemindahan data** — memindahkan antar-perangkat
- **Kontrol** — mengatur ketiga fungsi di atas

**Struktur internalnya bertingkat.** Di tingkat teratas komputer terdiri atas **CPU, memori utama, I/O, dan sistem interkoneksi**. Kalau CPU-nya dibuka, isinya **control unit, ALU, register, dan interkoneksi CPU**. Kalau control unit-nya dibuka lagi, ada isinya sendiri. Setiap tingkat menyembunyikan kerumitan tingkat di bawahnya — cara berpikir yang akan kamu temui lagi di hampir semua bidang informatika.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Pertanyaan ARSITEKTUR: apakah ada instruksi perkalian?\n#   -> memengaruhi program yang ditulis pemrogram\n\n# Pertanyaan ORGANISASI: bagaimana perkalian itu diwujudkan?\n#   -> tidak terlihat oleh pemrogram\n\n# Cara A: unit perkalian khusus  -> cepat, transistor banyak\n# Cara B: penjumlahan berulang   -> lambat, rangkaian sederhana\n\ndef kali_cara_b(a, b):\n    hasil = 0\n    for _ in range(b):\n        hasil = hasil + a\n    return hasil\n\nprint(kali_cara_b(6, 7))   # 42 -- hasilnya SAMA',
      penjelasan: `
Inilah contoh yang paling sering dipakai untuk menjelaskan perbedaan keduanya, dan patut kamu hafalkan bentuknya.

Bagi **pemrogram**, yang penting cuma satu: *ada tidaknya instruksi perkalian*, dan berapa hasilnya. Kalau instruksinya ada, ia menulis \`a * b\` dan selesai. Itu urusan **arsitektur**.

Bagaimana perkalian itu **sebenarnya dikerjakan** di dalam prosesor sama sekali tidak memengaruhi jawaban yang keluar. Bisa lewat unit perkalian khusus yang selesai dalam satu detak, bisa juga ditiru dengan penjumlahan berulang seperti kode di atas. Itu urusan **organisasi**.

Perhatikan bahwa \`kali_cara_b(6, 7)\` tetap menghasilkan 42, sama persis dengan \`6 * 7\`. Yang berbeda hanya **berapa lama** dan **berapa banyak transistor** yang dibutuhkan.

Dari sini muncul akibat yang sangat praktis. Prosesor murah bisa memilih cara B untuk menekan harga, prosesor mahal memilih cara A untuk kecepatan, dan **program yang sama tetap jalan di keduanya**. Pemrogram tidak perlu menulis dua versi.

Inilah yang membuat keluarga x86 bisa bertahan berpuluh tahun. Arsitekturnya dijaga tetap, organisasinya boleh dirombak habis-habisan. Prosesor hari ini bahkan **menerjemahkan** instruksi x86 menjadi perintah internal yang sama sekali berbeda — dan program dari tahun 1990 tetap berjalan.
`
    },
    {
      bahasa: 'python',
      kode: '# Struktur bertingkat: tiap tingkat menyembunyikan tingkat di bawahnya\n\nkomputer = {\n    "CPU": {\n        "Control Unit": "mengatur urutan kerja",\n        "ALU":          "menghitung aritmetika dan logika",\n        "Register":     "penyimpan super cepat di dalam CPU",\n        "Interkoneksi": "penghubung antar bagian CPU"\n    },\n    "Memori Utama":       "menyimpan program dan data yang aktif",\n    "I/O":                "penghubung ke dunia luar",\n    "Sistem Interkoneksi": "bus yang menyambung ketiganya"\n}',
      penjelasan: `
Struktur komputer digambarkan **bertingkat**, dan cara berpikir ini terus dipakai di seluruh mata kuliah.

Di **tingkat teratas**, komputer cuma empat bagian: CPU, memori utama, I/O, dan sistem interkoneksi yang menyambungkan ketiganya.

Kalau **CPU dibuka**, di dalamnya ada empat bagian lagi: control unit, ALU, register, dan interkoneksi CPU. Kalau **control unit dibuka**, ada isinya sendiri lagi.

Kenapa digambarkan bertingkat, bukan sekaligus semuanya? Karena **satu prosesor modern memuat miliaran transistor**. Tidak ada manusia yang bisa memahaminya sebagai satu gambar utuh. Dengan bertingkat, kamu bisa memahami satu lapis pada satu waktu, dan menganggap lapis di bawahnya sebagai kotak hitam yang "pokoknya bekerja".

Ini persis cara yang kamu pakai saat memanggil \`print()\` tanpa memikirkan bagaimana huruf sampai ke layar, atau memakai \`sort()\` tanpa memikirkan algoritma di dalamnya. Namanya **abstraksi**, dan kamu akan bertemu istilah ini lagi di OOP, Sistem Operasi, dan Jaringan Komputer.

Untuk ujian, hafalkan dua daftar ini terpisah dan jangan sampai tertukar:

- **Struktur internal komputer**: CPU, memori utama, I/O, sistem interkoneksi.
- **Struktur internal CPU**: control unit, ALU, register, interkoneksi CPU.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Empat fungsi dasar komputer, dengan contohnya
# ============================================

fungsi_dasar = [
    ("Pengolahan Data",
     "mengubah data jadi bentuk lain",
     "menghitung total belanja"),

    ("Penyimpanan Data",
     "menyimpan untuk dipakai nanti",
     "unduh berkas dari internet ke disk"),

    ("Pemindahan Data",
     "memindahkan antar perangkat",
     "ketikan keyboard tampil di layar"),

    ("Kontrol",
     "mengatur ketiga fungsi di atas",
     "menentukan instruksi mana yang dijalankan berikutnya"),
]

for nama, arti, contoh in fungsi_dasar:
    print(nama)
    print("   arti   : " + arti)
    print("   contoh : " + contoh)

# ============================================
# Menggolongkan pertanyaan: arsitektur atau organisasi?
# ============================================

pertanyaan = [
    ("Apakah tersedia instruksi perkalian?",          "arsitektur"),
    ("Berapa bit lebar register?",                    "arsitektur"),
    ("Bagaimana cara mengalamati memori?",            "arsitektur"),
    ("Perkalian pakai unit khusus atau penjumlahan?", "organisasi"),
    ("Berapa besar cache level 1?",                   "organisasi"),
    ("Teknologi memori apa yang dipakai?",            "organisasi"),
    ("Sinyal kontrol apa saja yang ada di bus?",      "organisasi"),
]

for soal, jawab in pertanyaan:
    print(jawab.upper().ljust(12) + soal)

# Kunci membedakannya:
#   "perlu diketahui pemrogram?"  -> arsitektur
#   "soal perwujudan rangkaian?"  -> organisasi`
  },

  output: `Pengolahan Data
   arti   : mengubah data jadi bentuk lain
   contoh : menghitung total belanja
Penyimpanan Data
   arti   : menyimpan untuk dipakai nanti
   contoh : unduh berkas dari internet ke disk
Pemindahan Data
   arti   : memindahkan antar perangkat
   contoh : ketikan keyboard tampil di layar
Kontrol
   arti   : mengatur ketiga fungsi di atas
   contoh : menentukan instruksi mana yang dijalankan berikutnya

ARSITEKTUR  Apakah tersedia instruksi perkalian?
ARSITEKTUR  Berapa bit lebar register?
ARSITEKTUR  Bagaimana cara mengalamati memori?
ORGANISASI  Perkalian pakai unit khusus atau penjumlahan?
ORGANISASI  Berapa besar cache level 1?
ORGANISASI  Teknologi memori apa yang dipakai?
ORGANISASI  Sinyal kontrol apa saja yang ada di bus?`,

  proyek: [
    {
      nama: 'Membetulkan makalah i5-ku (Tugas Processor kelompok)',
      isi: `Makalah kelompokku menyebut Intel Core i5 keluar tahun 2009 dan "lebih baik dari **seri sebelumnya**, yaitu i3", serta "tidak sekencang **generasi terbarunya**, seperti i7 dan i9". Tahunnya benar, tetapi istilahnya tertukar.

i3, i5, i7, dan i9 adalah **tingkatan**, bukan urutan waktu. Kenyataannya i7 yang pertama terbit (akhir 2008), disusul i5 (2009), lalu i3 (awal 2010). Yang menunjukkan **generasi** adalah angka di belakangnya. Laptopku memakai i5-10500H: tingkatan i5, generasi ke-10, dengan 6 inti dan 12 thread.

Karena itu "i7 lebih cepat dari i5" hanya aman kalau generasinya sama. Dalam bahasa kuliah ini: keempatnya berbagi **arsitektur** yang sama, sehingga menjalankan program yang sama. Yang berbeda adalah **organisasinya**, seperti jumlah inti, ukuran cache, dan kecepatan clock.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menukar arsitektur dengan organisasi, dan mengira arsitektur berarti "perangkat kerasnya".',
      kenapa: 'Kata arsitektur dalam bahasa sehari-hari mengesankan bangunan fisik, sehingga terasa wajar mengaitkannya dengan perangkat keras. Padahal justru sebaliknya: arsitektur adalah yang terlihat pemrogram, sedangkan organisasi yang mengurus perwujudan fisiknya. Kekeliruan ini membuat seluruh soal perbandingan dijawab terbalik.',
      benar: 'Ingat pertanyaan penyaringnya: kalau pemrogram perlu tahu untuk menulis programnya, itu arsitektur. Kalau soal bagaimana rangkaiannya dibuat, itu organisasi.'
    },
    {
      salah: 'Menyebut struktur internal CPU padahal yang ditanya struktur internal komputer.',
      kenapa: 'Keduanya sama-sama berisi empat komponen dan sama-sama memuat kata interkoneksi, sehingga mudah tertukar saat terburu-buru. Jawaban jadi salah seluruhnya meski hafalannya sebenarnya ada.',
      benar: 'Komputer: CPU, memori utama, I/O, sistem interkoneksi. CPU: control unit, ALU, register, interkoneksi CPU. Perhatikan kata "utama" dan "sistem" sebagai penanda tingkat komputer.'
    },
    {
      salah: 'Mengira kompatibilitas mundur berarti organisasi prosesornya juga tidak berubah.',
      kenapa: 'Justru sebaliknya. Arsitektur x86 dijaga tetap supaya program lama jalan, tetapi organisasinya dirombak total tiap generasi. Prosesor hari ini bahkan menerjemahkan instruksi x86 menjadi perintah internal yang berbeda. Salah paham ini membuat orang mengira prosesor baru cuma versi cepat dari yang lama.',
      benar: 'Arsitektur tetap supaya program lama jalan; organisasi bebas berubah supaya makin cepat. Justru pemisahan inilah gunanya.'
    },
    {
      salah: 'Menyebut hanya tiga fungsi dasar komputer dan melupakan fungsi kontrol.',
      kenapa: 'Pengolahan, penyimpanan, dan pemindahan data terasa paling nyata karena hasilnya terlihat. Fungsi kontrol tidak menghasilkan apa-apa yang kasat mata, padahal ia yang mengatur kapan ketiga fungsi lain dijalankan, sehingga justru paling menentukan.',
      benar: 'Empat fungsi: pengolahan, penyimpanan, pemindahan, dan kontrol. Kontrol adalah yang mengatur ketiganya.'
    }
  ],

  analogi: `Bayangkan sebuah restoran.

**Arsitektur** adalah **menunya**. Pelanggan membaca menu untuk tahu apa yang bisa dipesan: ada nasi goreng, ada soto. Itulah yang perlu diketahui pemesan, dan tidak lebih.

**Organisasi** adalah **dapurnya**. Apakah nasi gorengnya dimasak dengan kompor gas atau kompor induksi, apakah kokinya satu atau lima, apakah bumbunya diulek atau diblender — pelanggan tidak perlu tahu, dan hasilnya tetap nasi goreng.

Dari sini kompatibilitas mundur jadi mudah dipahami. Restoran boleh mengganti seluruh isi dapur: kompor baru, koki baru, wajan baru. **Selama menunya tidak berubah, pelanggan lama tetap bisa memesan hal yang sama** dan mendapat hidangan yang sama. Itulah kenapa program dari tahun 1990 masih jalan di laptopmu.

Sebaliknya, kalau menunya diubah — nasi goreng dihapus — pelanggan lama langsung terganggu. Itulah kenapa produsen prosesor sangat enggan mengubah arsitektur, tetapi merombak organisasi setiap tahun tanpa ragu.

Untuk **struktur bertingkat**, bayangkan denah restoran: ada ruang makan, dapur, gudang, dan lorong yang menghubungkannya. Buka pintu dapur, di dalamnya ada bagian penggorengan, bagian potong, bagian cuci. Buka lagi bagian penggorengan, ada isinya sendiri. **Kamu tidak pernah perlu melihat semuanya sekaligus** — dan itu justru yang membuatnya bisa dipahami.`,

  latihan: [
    'Golongkan tiap pertanyaan berikut sebagai arsitektur atau organisasi, beserta alasannya: (a) berapa bit alamat memori, (b) berapa kapasitas cache L2, (c) apakah ada instruksi pembagian, (d) teknologi apa yang dipakai membuat register.',
    'Jelaskan dengan kalimatmu sendiri kenapa program yang ditulis untuk Intel 8086 masih bisa berjalan di prosesor keluaran hari ini, dengan memakai istilah arsitektur dan organisasi.',
    'Sebutkan struktur internal komputer dan struktur internal CPU. Jelaskan kenapa keduanya sering tertukar dan bagaimana cara membedakannya.',
    'Sebutkan empat fungsi dasar komputer, lalu beri satu contoh nyata untuk masing-masing yang berbeda dari contoh di materi ini.',
    'Dua prosesor punya arsitektur sama tetapi organisasi berbeda: yang satu punya cache besar, yang lain tidak. Jelaskan apa yang berbeda bagi pemrogram dan apa yang berbeda bagi pengguna.'
  ],
  kunci: [
    {
      petunjuk: 'Tanya: apakah pemrogram perlu tahu ini supaya programnya benar?',
      jawab: `| Pertanyaan | Golongan | Alasan |
|---|---|---|
| (a) berapa bit alamat memori | **arsitektur** | menentukan berapa banyak memori yang bisa dipakai program |
| (b) berapa kapasitas cache L2 | **organisasi** | program tetap memberi hasil yang sama, hanya kecepatannya berbeda |
| (c) apakah ada instruksi pembagian | **arsitektur** | menentukan instruksi apa yang boleh ditulis |
| (d) teknologi pembuatan register | **organisasi** | cara mewujudkannya, tidak terlihat dari program |

Uji cepatnya: kalau hal itu diubah, apakah program lama masih **berjalan benar**? Kalau ya, itu organisasi.`
    },
    {
      petunjuk: 'Yang tetap sama arsitekturnya. Yang berubah total organisasinya.',
      jawab: `Program untuk 8086 berisi instruksi seperti MOV, ADD, dan JMP. Prosesor x86 hari ini masih mengenali instruksi itu dengan arti yang sama. **Arsitekturnya** dipertahankan dan hanya ditambah.

**Organisasinya** berubah jauh: ada cache bertingkat, pipeline, beberapa inti, dan miliaran transistor. Program lama tidak tahu semua itu ada. Ia hanya merasakan bahwa hasilnya datang lebih cepat.

Perumpamaannya setir dan pedal mobil. Letaknya sama sejak dulu, sehingga orang yang bisa menyetir mobil lama bisa menyetir mobil baru, walaupun mesinnya sudah berbeda sama sekali.

Satu catatan: sistem operasi modern bisa saja menolak program yang sangat tua. Itu batasan perangkat lunaknya, bukan prosesornya.`
    },
    {
      petunjuk: 'Yang satu dilihat dari luar kotak komputer, yang lain dilihat setelah CPU-nya dibuka.',
      jawab: `| Tingkat | Isinya |
|---|---|
| Komputer | CPU, memori utama, I/O, interkoneksi sistem |
| CPU | unit kendali, ALU, register, interkoneksi CPU |

Keduanya sering tertukar karena sama-sama berisi empat bagian, dan sama-sama berakhir dengan "interkoneksi".

Cara membedakannya: tanyakan **"apakah benda ini ada di dalam keping CPU?"** Register ada di dalam CPU, sedangkan memori utama di luar. Jadi register milik daftar kedua, dan memori utama milik daftar pertama.`
    },
    {
      petunjuk: 'Ambil contoh dari ponselmu sendiri.',
      jawab: `| Fungsi | Contoh di ponsel |
|---|---|
| Pengolahan data | mengubah foto menjadi hitam putih |
| Penyimpanan data | menyimpan pesan supaya bisa dibaca besok |
| Pemindahan data | mengirim lagu ke pengeras suara lewat Bluetooth |
| Kontrol | menghentikan musik sebentar saat ada telepon masuk |

Satu kegiatan biasanya memakai beberapa fungsi sekaligus. Merekam video, misalnya, memindahkan data dari kamera, mengolahnya, menyimpannya, dan semuanya diatur oleh fungsi kontrol.`
    },
    {
      petunjuk: 'Hasilnya sama, waktunya tidak.',
      jawab: `**Bagi pemrogram:** tidak ada yang berbeda dalam menulis program. Instruksinya sama, ukuran datanya sama, dan hasilnya sama. Satu berkas program bisa berjalan di keduanya tanpa diubah.

**Bagi pengguna:** prosesor dengan cache besar terasa lebih cepat, terutama saat data yang sama dipakai berulang. Harganya juga lebih mahal.

Ada pengecualian kecil. Pemrogram yang mengejar kecepatan tetap peduli pada cache, misalnya dengan mengatur urutan akses array. Tetapi itu urusan **kecepatan**, bukan kebenaran programnya.`
    }
  ]
});

TOPICS.push({
  id: 'orkom-von-neumann',
  judul: 'Arsitektur von Neumann & Evolusi Komputer',
  kategori: 'orkom',
  tag: ['von Neumann', 'IAS', 'ENIAC', 'stored program', 'generasi komputer', 'Moore'],
  ringkas: 'Gagasan menyimpan program di memori — satu ide yang membentuk hampir semua komputer sampai hari ini.',

  fungsi: `**Memahami rancangan dasar yang dipakai hampir semua komputer sampai hari ini.**

Gagasan pokoknya — **program disimpan di memori yang sama dengan data** — terdengar biasa, dan justru itu yang membuatnya revolusioner. Sebelumnya, mengubah program berarti mengubah kabelnya.

Terpakai di:

- **Memahami kenapa program bisa dimuat dan dijalankan** tanpa merakit ulang komputer
- **Keamanan** — karena kode dan data satu tempat, data yang salah tangani bisa **dijalankan sebagai kode**. Itulah dasar buffer overflow
- **Memahami hambatan kinerja** — CPU jauh lebih cepat daripada memori, dan itu masalah utama komputer modern
- **Sistem Operasi** — memuat program ke memori adalah tugas pokoknya

Yang paling berguna dipahami: **hambatan von Neumann**. CPU dan memori berbagi satu jalur, sehingga CPU sering **menunggu** data. Seluruh keberadaan cache adalah usaha mengurangi penungguan itu.`,

  feynman: {
    inti: `Kotak musik zaman dulu hanya bisa memainkan satu lagu, karena lagunya tertanam di silinder logam. Untuk mengganti lagu, silindernya harus diganti. Komputer pertama seperti itu: mengganti program berarti memasang ulang kabel.

Gagasan von Neumann: simpan **lagunya sebagai data**, di tempat yang sama dengan data lain. Mesinnya cukup membaca. Sejak itu, mengganti program semudah mengganti isi memori, dan sebuah program bisa membuat program lain. Kompilator adalah contohnya.`,
    istilah: [
      { awam: 'lagu yang disimpan sebagai catatan', teknis: 'stored program' },
      { awam: 'satu gudang untuk lagu dan data', teknis: 'memori bersama' },
      { awam: 'satu pintu gudang yang dipakai bergantian', teknis: 'kemacetan von Neumann (bottleneck)' },
      { awam: 'silinder logam yang tertanam', teknis: 'program lewat kabel (ENIAC)' },
      { awam: 'penerjemah lagu ke bahasa mesin', teknis: 'kompilator' }
    ],
    uji: [
      'Apa yang berubah setelah program bisa disimpan di memori?',
      'Kenapa instruksi dan data di memori tidak bisa dibedakan hanya dari bentuknya?',
      'Apa risiko keamanan dari menyimpan instruksi dan data di tempat yang sama?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menunjukkan kelima komponen von Neumann pada komputer nyata, dan sudah mengukur sendiri selisih kecepatan CPU dengan memori.`,
    alat: [
      'Terminal',
      'Python 3',
      'Task Manager atau htop'
    ],
    langkah: [
      { judul: 'Tunjuk kelima komponennya di komputermu',
        isi: `- **Unit masukan** — papan ketik, tetikus
- **Unit keluaran** — layar, pengeras suara
- **Memori utama** — RAM
- **ALU** dan **Control Unit** — keduanya di dalam CPU

Buka Task Manager atau \`htop\` dan cari masing-masing. Melihatnya pada perangkat nyata membuat diagramnya berhenti terasa abstrak.` },
      { judul: 'Lihat program dimuat ke memori',
        isi: `Jalankan sebuah program besar, lalu perhatikan pemakaian RAM sebelum dan sesudahnya.

Selisih itu adalah **programnya sendiri** yang dimuat ke memori — bukti langsung dari gagasan program tersimpan.

Di Linux: \`cat /proc/[pid]/maps\` menunjukkan bagian memori mana yang berisi kode dan mana yang berisi data.` },
      { judul: 'Ukur hambatan von Neumann sendiri',
        isi: `Buat dua percobaan di Python dengan jumlah operasi yang sama:

- menjumlahkan angka yang **sudah ada di variabel**, berulang kali
- menjumlahkan angka dari **daftar besar yang tersebar di memori**

Yang kedua jauh lebih lambat, dan bukan karena operasi tambahnya berbeda — melainkan karena **menunggu data dari memori**.` },
      { judul: 'Buktikan urutan akses berpengaruh',
        isi: `Buat matriks 2000 kali 2000, lalu jumlahkan isinya dengan dua cara:

- **baris demi baris** — \`for i: for j: total += m[i][j]\`
- **kolom demi kolom** — \`for j: for i: total += m[i][j]\`

Operasinya sama persis, jumlahnya sama persis. Tetapi yang pertama bisa **beberapa kali lebih cepat**, karena data yang berdekatan di memori diambil sekaligus.

Ini pengantar langsung ke topik cache.` },
      { judul: 'Kenali arsitektur Harvard sebagai pembanding',
        isi: `Harvard memisahkan memori **instruksi** dan memori **data**, sehingga keduanya bisa diakses bersamaan.

Dipakai pada mikrokontroler seperti Arduino, dan di dalam CPU modern pada tingkat cache — ada cache instruksi terpisah dari cache data.

Jadi komputer modern sebenarnya **campuran**: von Neumann di luar, Harvard di dalam.` },
      { judul: 'Telusuri evolusinya lewat satu ukuran',
        isi: `Cari jumlah transistor pada beberapa prosesor dari 1971 sampai sekarang, lalu buat grafiknya dengan skala logaritmik.

Kamu akan melihat garis yang hampir lurus — itulah **hukum Moore**.

Lalu cari data sepuluh tahun terakhir. Garisnya mulai melandai, dan itu alasan produsen beralih menambah **jumlah inti** alih-alih menaikkan kecepatan.` }
    ],
    cek: [
      'Kamu bisa menunjuk kelima komponen von Neumann pada komputermu sendiri',
      'Penjumlahan matriks baris demi baris terbukti lebih cepat daripada kolom demi kolom',
      'Kamu bisa menjelaskan apa itu hambatan von Neumann dengan kalimatmu sendiri'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
**ENIAC** (1946) adalah komputer elektronik serbaguna pertama. Ukurannya 30 ton, memakai 18.000 tabung vakum, dan menghabiskan 140 kilowatt. Ia dirancang untuk menghitung tabel tembakan artileri Angkatan Darat Amerika.

Kelemahan terbesarnya bukan ukuran, melainkan **cara memprogramnya**: pemrograman dilakukan secara manual dengan **memasang ulang kabel dan mengatur sakelar**. Mengubah program bisa memakan waktu **berhari-hari**.

**Gagasan stored program**

John von Neumann mengusulkan gagasan yang terdengar sederhana tetapi mengubah segalanya: **simpan programnya di memori, sama seperti data**.

Akibatnya besar. Mengganti program cukup dengan memuat isi memori yang berbeda — hitungan detik, bukan hari. Dan karena program tersimpan sebagai angka, **program bisa memperlakukan program lain sebagai data**. Dari sinilah lahir kompiler, sistem operasi, dan hampir semua perangkat lunak yang kamu kenal.

Gagasan ini diwujudkan pada mesin **IAS** (*Institute for Advanced Studies*), yang menjadi cetak biru hampir semua komputer sesudahnya.

**Struktur mesin von Neumann**

- **Memori utama** — menyimpan **data maupun instruksi**, di ruang yang sama
- **ALU** — melakukan operasi aritmetika dan logika terhadap data biner
- **Unit kontrol** — menafsirkan instruksi dan memerintahkan pelaksanaannya
- **Perangkat I/O** — dioperasikan oleh unit kontrol

Komputer IAS punya **21 instruksi**, dan bekerja secara berulang membentuk **siklus instruksi**.

**Kelemahan bawaannya: von Neumann bottleneck**

Karena instruksi dan data melewati **jalur yang sama** menuju CPU, keduanya tidak bisa diambil bersamaan. Jalur inilah yang menjadi penyempitan, dan namanya *von Neumann bottleneck*. Sebagian besar teknik yang dipelajari nanti — cache, pipeline, bus terpisah — pada dasarnya adalah usaha menyiasati penyempitan ini.

**Generasi komputer**

- **Generasi 1 — Tabung vakum** (1946-1957). ENIAC, IAS. Besar, panas, sering putus.
- **Generasi 2 — Transistor** (1958-1964). Lebih kecil, lebih hemat, lebih andal. IBM 7094.
- **Generasi 3 — IC** (1965-1971). Banyak transistor dalam satu keping. IBM System/360, DEC PDP-8.
- **Generasi 4 — LSI dan VLSI** (1972-sekarang). Mikroprosesor. Ribuan sampai miliaran transistor per keping.

**Hukum Moore**

Gordon Moore mengamati pada 1965 bahwa **jumlah transistor dalam satu keping berlipat ganda kira-kira setiap 18 sampai 24 bulan**. Perhatikan bahwa ini **pengamatan tren, bukan hukum alam** — dan laju itu kini melambat karena transistor sudah mendekati batas ukuran atom.

**CISC dan RISC**

Dua falsafah perancangan set instruksi yang muncul dari evolusi ini:

- **CISC** (*Complex Instruction Set Computer*) — instruksinya banyak dan rumit, satu instruksi bisa mengerjakan banyak hal. Dipakai keluarga **Intel Pentium**.
- **RISC** (*Reduced Instruction Set Computer*) — instruksinya sedikit dan sederhana, tetapi tiap instruksi cepat. Dipakai **PowerPC**, dan juga ARM yang ada di ponselmu.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# SEBELUM stored program (ENIAC):\n#   program = susunan kabel dan sakelar\n#   ganti program = pasang ulang kabel, BERHARI-HARI\n\n# SESUDAH stored program (IAS):\n#   program = angka di memori, sama seperti data\n\nmemori = [\n    ("instruksi", "LOAD  alamat_5"),\n    ("instruksi", "ADD   alamat_6"),\n    ("instruksi", "STORE alamat_7"),\n    ("instruksi", "HALT"),\n    ("data",      0),\n    ("data",      12),      # alamat_5\n    ("data",      30),      # alamat_6\n    ("data",      0),       # alamat_7, tempat hasil\n]\n\n# Ganti program = ganti isi memori. Hitungan DETIK.',
      penjelasan: `
Perhatikan satu hal yang mudah terlewat pada daftar \`memori\` di atas: **instruksi dan data berada di daftar yang sama**.

Itulah inti gagasan *stored program*. Tidak ada memori khusus program dan memori khusus data — keduanya sama-sama angka, di ruang yang sama, dan yang membedakan hanya **bagaimana CPU memperlakukannya** saat itu.

Akibat pertama sudah jelas: mengganti program cukup dengan mengganti isi memori. Dari berhari-hari menjadi sepersekian detik.

Akibat kedua jauh lebih dalam, dan inilah yang benar-benar mengubah dunia: **program bisa memperlakukan program lain sebagai data**. Karena kode hanyalah angka, sebuah program bisa membaca, menulis, dan menghasilkan program lain.

Dari sinilah lahir hampir semua hal yang kamu pakai:

- **Kompiler** — program yang membaca kode sumber sebagai data, lalu menghasilkan program lain.
- **Sistem operasi** — program yang memuat dan menjalankan program lain.
- **Interpreter Python** — program yang membaca skripmu sebagai teks lalu menjalankannya.

Sisi buruknya juga berasal dari sini. Karena CPU tidak bisa membedakan sendiri mana instruksi dan mana data, **data yang salah tempat bisa dieksekusi sebagai instruksi**. Inilah dasar serangan *buffer overflow*, di mana penyerang menyelipkan kode ke tempat yang seharusnya berisi data. Perlindungan modern seperti bit **NX** (*no-execute*) ditambahkan justru untuk menambal celah bawaan gagasan ini.
`
    },
    {
      bahasa: 'python',
      kode: '# von Neumann bottleneck: instruksi dan data lewat jalur yang SAMA\n#\n#   +-----+         satu jalur          +--------+\n#   | CPU | <========================> | Memori |\n#   +-----+   instruksi DAN data        +--------+\n#\n# Akibatnya tidak bisa diambil bersamaan.\n\n# Arsitektur Harvard memakai jalur terpisah:\n#\n#   +-----+ <====> | Memori Instruksi |\n#   | CPU |\n#   +-----+ <====> | Memori Data      |',
      penjelasan: `
Kelemahan ini bukan cacat perancangan, melainkan **akibat langsung** dari gagasan menyimpan instruksi dan data di tempat yang sama.

Karena keduanya melewati jalur yang sama menuju CPU, mereka **harus bergantian**. Saat CPU mengambil instruksi, ia tidak bisa sekaligus mengambil data yang dibutuhkan instruksi itu.

Masalahnya makin terasa seiring waktu, dan alasannya menarik: **kecepatan prosesor tumbuh jauh lebih cepat daripada kecepatan memori**. Prosesor makin lama makin sering menunggu. Hari ini, satu akses ke memori utama bisa memakan ratusan detak — waktu yang cukup bagi prosesor untuk mengerjakan ratusan instruksi seandainya datanya sudah tersedia.

Hampir semua teknik yang dipelajari di sisa mata kuliah ini adalah usaha menyiasatinya:

- **Cache** — menyimpan salinan data yang sering dipakai lebih dekat ke CPU.
- **Register** — penyimpanan tercepat, langsung di dalam CPU.
- **Pipeline** — mengerjakan beberapa tahap instruksi secara tumpang tindih.
- **Bus lebih lebar** — memindahkan lebih banyak bit sekali jalan.

**Arsitektur Harvard** menyelesaikannya secara langsung dengan memakai jalur dan memori terpisah untuk instruksi dan data, sehingga keduanya bisa diambil bersamaan. Kelemahannya, rancangannya lebih rumit dan kurang luwes.

Yang dipakai kebanyakan prosesor sekarang adalah gabungan keduanya, disebut *modified Harvard*: **cache instruksi dan cache data dipisah** di tingkat L1 sehingga bisa diakses bersamaan, tetapi memori utamanya tetap satu seperti von Neumann. Kamu akan bertemu pilihan ini lagi di topik cache sebagai istilah **split cache** dan **unified cache**.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Empat generasi komputer & Hukum Moore
# ============================================

generasi = [
    (1, "Tabung Vakum", "1946-1957", "ENIAC, IAS",
     "besar, panas, tabung sering putus"),
    (2, "Transistor",   "1958-1964", "IBM 7094",
     "lebih kecil, hemat daya, jauh lebih andal"),
    (3, "IC",           "1965-1971", "IBM System/360, DEC PDP-8",
     "banyak transistor dalam satu keping"),
    (4, "LSI dan VLSI", "1972-kini", "mikroprosesor Intel, PowerPC",
     "ribuan sampai miliaran transistor per keping"),
]

for no, teknologi, tahun, contoh, ciri in generasi:
    print("Generasi " + str(no) + " -- " + teknologi + " (" + tahun + ")")
    print("   contoh : " + contoh)
    print("   ciri   : " + ciri)

# ============================================
# Hukum Moore: berlipat ganda tiap ~2 tahun
# ============================================

transistor = 2300          # Intel 4004, tahun 1971
tahun = 1971

print("")
print("tahun    transistor")
while tahun <= 2001:
    print(str(tahun).ljust(9) + format(transistor, ","))
    transistor = transistor * 2
    tahun = tahun + 2

# Catatan: ini PENGAMATAN TREN, bukan hukum alam.
# Lajunya melambat karena transistor sudah mendekati
# batas ukuran atom.

# ============================================
# CISC vs RISC
# ============================================

print("")
print("CISC (Intel Pentium)")
print("   instruksi banyak dan rumit")
print("   satu instruksi bisa mengerjakan banyak hal")
print("   program lebih pendek, tiap instruksi lebih lambat")

print("RISC (PowerPC, ARM)")
print("   instruksi sedikit dan sederhana")
print("   satu instruksi mengerjakan satu hal")
print("   program lebih panjang, tiap instruksi lebih cepat")`
  },

  output: `Generasi 1 -- Tabung Vakum (1946-1957)
   contoh : ENIAC, IAS
   ciri   : besar, panas, tabung sering putus
Generasi 2 -- Transistor (1958-1964)
   contoh : IBM 7094
   ciri   : lebih kecil, hemat daya, jauh lebih andal
Generasi 3 -- IC (1965-1971)
   contoh : IBM System/360, DEC PDP-8
   ciri   : banyak transistor dalam satu keping
Generasi 4 -- LSI dan VLSI (1972-kini)
   contoh : mikroprosesor Intel, PowerPC
   ciri   : ribuan sampai miliaran transistor per keping

tahun    transistor
1971     2,300
1973     4,600
1975     9,200
...
1999     2,355,200
2001     4,710,400`,

  proyek: [
    {
      nama: 'Melihat instruksi sebagai angka (percobaan untuk catatan ini)',
      isi: `Aku mengompilasi satu fungsi C kecil, \`return a + b*2;\`, lalu membongkar hasilnya. Isinya hanya deretan angka:

| Byte di memori | Dibaca sebagai instruksi |
|---|---|
| 01 d0 | tambahkan edx ke eax |
| 5d | kembalikan rbp dari tumpukan |
| c3 | kembali ke pemanggil |

Byte \`5d\` yang sama, kalau dibaca sebagai teks, adalah tanda kurung siku penutup. Tidak ada label "ini instruksi" di memori. Yang menentukan artinya hanyalah **siapa yang membacanya**: kalau penunjuk program sampai di sana, ia dijalankan.

Itulah kekuatan sekaligus bahaya gagasan ini. Kalau penyerang bisa menaruh data di tempat yang kemudian dijalankan, datanya menjadi program. Karena itu sistem operasi modern menandai halaman memori sebagai "boleh ditulis" atau "boleh dijalankan", dan menghindari memberi keduanya sekaligus.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira von Neumann yang menciptakan komputer pertama.',
      kenapa: 'Komputer elektronik sudah ada sebelumnya, yaitu ENIAC. Sumbangan von Neumann adalah gagasan stored program, bukan mesinnya. Kekeliruan ini membuat jawaban soal sejarah kehilangan inti persoalannya, yaitu apa sebenarnya yang berubah setelah gagasan itu muncul.',
      benar: 'ENIAC adalah komputer elektronik serbaguna pertama, diprogram dengan kabel. Gagasan von Neumann adalah menyimpan program di memori, dan diwujudkan pada mesin IAS.'
    },
    {
      salah: 'Menyebut Hukum Moore sebagai hukum fisika yang pasti berlaku.',
      kenapa: 'Moore hanya mengamati tren pada 1965 dan memperkirakan kelanjutannya. Tidak ada hukum alam yang mewajibkan transistor berlipat ganda. Menganggapnya pasti membuat orang bingung ketika laju itu melambat, padahal perlambatan justru wajar karena transistor sudah mendekati batas ukuran atom.',
      benar: 'Sebut sebagai pengamatan atau perkiraan tren: jumlah transistor per keping berlipat ganda kira-kira tiap 18 sampai 24 bulan. Sadari bahwa lajunya kini melambat.'
    },
    {
      salah: 'Mengira von Neumann bottleneck berarti prosesornya lambat.',
      kenapa: 'Penyempitannya bukan pada prosesor, melainkan pada jalur antara prosesor dan memori. Prosesornya justru sangat cepat, dan itulah sebabnya masalah ini makin terasa: kecepatan prosesor tumbuh lebih cepat daripada kecepatan memori, sehingga prosesor makin sering menunggu.',
      benar: 'Penyempitannya ada di jalur ke memori, karena instruksi dan data harus bergantian lewat jalur yang sama. Cache dan register ada untuk mengurangi keharusan melewati jalur itu.'
    },
    {
      salah: 'Menganggap RISC selalu lebih cepat daripada CISC karena instruksinya sederhana.',
      kenapa: 'Instruksi RISC memang lebih cepat satuan, tetapi programnya butuh lebih banyak instruksi untuk pekerjaan yang sama. Kecepatan akhir bergantung pada perkalian keduanya, ditambah faktor lain seperti cache dan pipeline. Prosesor Intel modern bahkan menerjemahkan instruksi CISC menjadi operasi mirip RISC di dalamnya.',
      benar: 'Bandingkan sebagai pertukaran: CISC memberi program lebih pendek dengan instruksi lebih lambat, RISC sebaliknya. Tidak ada yang mutlak menang.'
    }
  ],

  analogi: `Bayangkan sebuah pabrik kue.

**ENIAC** adalah pabrik yang mesinnya **dirakit khusus untuk satu resep**. Mau ganti dari kue lapis ke bolu? Bongkar seluruh jalur produksi, pasang ulang pipa dan sabuk berjalan. Berhari-hari.

**Gagasan stored program** adalah menyadari bahwa **resep bisa ditulis di kertas dan ditaruh di rak yang sama dengan bahan baku**. Ganti resep cukup dengan mengambil kertas lain dari rak. Hitungan detik.

Dan di sinilah bagian yang benar-benar mengubah segalanya: karena resep hanyalah tulisan di kertas, **sebuah resep bisa berisi perintah untuk menulis resep lain**. Itulah kompiler. Pabrik yang menghasilkan resep, bukan cuma kue.

Sisi buruknya juga muncul dari situ. Karena resep dan bahan baku ditaruh di rak yang sama, **ada kemungkinan kertas resep tercampur dan ikut masuk adonan**, atau sebaliknya, secarik catatan belanja terbaca sebagai resep dan dikerjakan mesin. Itulah gambaran serangan *buffer overflow*.

**Von Neumann bottleneck** adalah kalau rak resep dan rak bahan baku berada di ujung lorong yang sama, dan cuma ada **satu troli**. Kokinya secepat apa pun, dia tetap harus bolak-balik lewat lorong itu satu per satu. Menaruh bahan yang sering dipakai di meja dekat kompor — itulah **cache**.`,

  latihan: [
    'Jelaskan apa kelemahan utama ENIAC dan bagaimana gagasan stored program mengatasinya. Sebutkan berapa lama waktu yang dihemat.',
    'Sebutkan empat komponen mesin von Neumann beserta tugasnya masing-masing.',
    'Jelaskan apa itu von Neumann bottleneck, kenapa masalahnya makin terasa dari waktu ke waktu, dan sebutkan tiga teknik untuk menyiasatinya.',
    'Buat tabel empat generasi komputer berisi teknologi, rentang tahun, dan satu contoh mesin untuk masing-masing.',
    'Jelaskan perbedaan CISC dan RISC, sebutkan satu contoh prosesor untuk masing-masing, lalu jelaskan kenapa tidak bisa dikatakan salah satunya mutlak lebih cepat.'
  ],
  kunci: [
    {
      petunjuk: 'Apa yang harus dilakukan orang kalau ingin ENIAC mengerjakan hal lain?',
      jawab: `**Kelemahannya:** program ENIAC ada di kabel dan sakelar, bukan di memori. Mengganti program berarti memasang ulang kabel dengan tangan, dan itu bisa memakan waktu **berhari-hari**.

**Stored program:** programnya disimpan di memori, sama seperti data. Mengganti program cukup dengan memuat isi memori yang baru.

Waktunya turun dari hitungan **hari menjadi hitungan detik**.

Akibat lainnya lebih besar lagi. Karena program sudah berupa data, program bisa membaca dan membuat program lain. Kompiler dan sistem operasi lahir dari situ.`
    },
    {
      petunjuk: 'Satu menyimpan, satu menghitung, satu mengatur, satu berhubungan dengan luar.',
      jawab: `| Komponen | Tugas |
|---|---|
| Memori utama | menyimpan data **dan** instruksi di ruang yang sama |
| ALU | menghitung dan membandingkan |
| Unit kendali | membaca instruksi, menafsirkannya, lalu memerintah bagian lain |
| Perangkat I/O | memasukkan dan mengeluarkan data |

Yang menjadi ciri khasnya adalah baris pertama. Banyak mesin punya ALU, tetapi menyimpan instruksi bersama data itulah gagasan yang baru.`
    },
    {
      petunjuk: 'Instruksi dan data lewat pintu yang sama. Yang mana yang makin cepat dari tahun ke tahun?',
      jawab: `**Von Neumann bottleneck** adalah kemacetan di jalur antara CPU dan memori. Instruksi dan data memakai jalur yang sama, sehingga harus bergantian.

**Kenapa makin terasa:** kecepatan CPU meningkat jauh lebih cepat daripada kecepatan memori. Dulu keduanya hampir seimbang. Sekarang satu akses memori bisa menghabiskan ratusan detak CPU.

**Tiga cara menyiasatinya:**

1. **Cache**: simpan data yang sering dipakai di dekat CPU.
2. **Cache instruksi dan cache data dipisah**: keduanya bisa diambil bersamaan.
3. **Pipeline dan prefetch**: ambil instruksi berikutnya sebelum diminta.

Ketiganya tidak menghilangkan kemacetannya, hanya membuat CPU jarang harus melewatinya.`
    },
    {
      petunjuk: 'Kata kuncinya: tabung, transistor, IC, mikroprosesor.',
      jawab: `| Generasi | Teknologi | Tahun | Contoh |
|---|---|---|---|
| 1 | tabung vakum | 1946 sampai 1957 | ENIAC |
| 2 | transistor | 1958 sampai 1964 | IBM 7094 |
| 3 | IC | 1965 sampai 1971 | IBM System/360 |
| 4 | LSI dan VLSI | 1972 sampai sekarang | komputer dengan mikroprosesor |

Yang membedakan generasi adalah **bahan sakelarnya**, bukan tahunnya. Setiap generasi membuat sakelarnya lebih kecil, lebih hemat, dan lebih jarang rusak.

Batas tahunnya sedikit berbeda di setiap buku, jadi hafalkan urutan teknologinya lebih dulu.`
    },
    {
      petunjuk: 'CISC: sedikit instruksi yang masing-masing berat. RISC: banyak instruksi yang masing-masing ringan.',
      jawab: `| | CISC | RISC |
|---|---|---|
| Instruksi | banyak jenis, bisa rumit | sedikit jenis, sederhana |
| Panjangnya | berbeda-beda | umumnya tetap |
| Akses memori | banyak instruksi boleh | hanya load dan store |
| Contoh | Intel Pentium | PowerPC, ARM |

**Kenapa tidak ada yang mutlak lebih cepat?** Waktu program = jumlah instruksi × siklus per instruksi × lama satu siklus.

CISC mengecilkan jumlah instruksi, tetapi setiap instruksinya butuh lebih banyak siklus. RISC sebaliknya. Yang menang bergantung pada programnya, kompilernya, dan organisasinya.

Batasnya sekarang juga sudah kabur. Prosesor x86 modern memecah instruksi rumit menjadi operasi kecil yang mirip RISC.`
    }
  ]
});

TOPICS.push({
  id: 'orkom-cpu',
  judul: 'Struktur CPU — ALU, Control Unit & Register',
  kategori: 'orkom',
  tag: ['CPU', 'ALU', 'control unit', 'register', 'PC', 'IR', 'MAR', 'MBR'],
  ringkas: 'Membuka isi prosesor: siapa yang menghitung, siapa yang memerintah, dan siapa yang menyimpan.',

  fungsi: `**Memahami apa yang sebenarnya terjadi di dalam prosesor saat programmu berjalan.**

Ini menjelaskan hal-hal yang tidak terlihat dari kode:

- **Kenapa variabel lokal lebih cepat** daripada yang di memori — ia bisa tinggal di register
- **Kenapa jumlah register berpengaruh** pada kecepatan program
- **Apa yang dilihat debugger** saat kamu memeriksa nilai register
- **Kenapa program bisa dilanjutkan setelah interupsi** — isi register disimpan dan dipulihkan

Terpakai di:

- **Membaca assembly** saat menelusuri bug yang sulit
- **Sistem Operasi** — pergantian konteks adalah menyimpan dan memulihkan register
- **Optimasi** — memahami kenapa kompiler menyusun ulang kodemu
- **Komputer Forensik** — isi register dan memori adalah bukti yang paling cepat hilang

Yang paling berguna diingat: **register adalah tempat penyimpanan tercepat yang ada**, dan jumlahnya sangat sedikit — belasan sampai puluhan. Seluruh permainan optimasi adalah menjaga data yang sering dipakai tetap di sana.`,

  feynman: {
    inti: `Bayangkan **dapur kecil** dengan satu koki. ALU adalah kokinya, yang memotong dan mencampur. Control unit adalah orang yang membacakan resep. Register adalah **telenan** di depan koki: sempit, tetapi bahannya langsung terjangkau tangan.

Koki tidak bisa memasak bahan yang masih di gudang. Semua harus dipindahkan ke telenan dulu. Karena itu sebagian besar waktu dapur habis untuk **mengambil dan menaruh**, bukan untuk memasak.`,
    istilah: [
      { awam: 'koki', teknis: 'ALU' },
      { awam: 'pembaca resep', teknis: 'control unit' },
      { awam: 'telenan di depan koki', teknis: 'register' },
      { awam: 'nomor baris resep berikutnya', teknis: 'program counter (PC)' },
      { awam: 'baris resep yang sedang dikerjakan', teknis: 'instruction register (IR)' }
    ],
    uji: [
      'Kenapa register tidak dibuat sebanyak memori saja?',
      'Apa beda isi PC dan IR?',
      'Kenapa kompilator berusaha menyimpan variabel di register?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa membaca assembly sederhana, mengenali register yang dipakai, dan melihat sendiri isinya lewat debugger.`,
    alat: [
      'gcc atau g++',
      'gdb (Linux/WSL) atau debugger bawaan editor',
      'Situs godbolt.org sebagai alternatif tanpa pemasangan'
    ],
    langkah: [
      { judul: 'Hasilkan assembly dari kode C sederhana',
        isi: `Tulis fungsi yang menjumlahkan dua angka, lalu:

- \`gcc -S -O0 -masm=intel program.c -o program.s\`

Buka \`program.s\`. Cari nama seperti \`eax\`, \`ebx\`, \`rsp\`, \`rbp\` — itulah registernya.

Kalau tidak ingin memasang apa pun, tempel kodemu di **godbolt.org** dan lihat hasilnya berdampingan.` },
      { judul: 'Kenali peran register yang sering muncul',
        isi: `- \`rax\` / \`eax\` — akumulator, dan tempat nilai kembalian fungsi
- \`rsp\` — penunjuk puncak stack
- \`rbp\` — penunjuk basis frame fungsi saat ini
- \`rip\` — **program counter**, menunjuk instruksi berikutnya

Perhatikan \`rip\` secara khusus: itulah yang membuat program tahu di mana ia berada, dan yang diubah setiap kali ada lompatan atau pemanggilan fungsi.` },
      { judul: 'Bandingkan hasil kompilasi tanpa dan dengan optimasi',
        isi: `Kompilasi program yang sama dua kali: dengan \`-O0\` lalu dengan \`-O2\`.

Bandingkan panjang assembly-nya. Versi teroptimasi sering **jauh lebih pendek**, karena kompiler menyimpan nilai di register alih-alih bolak-balik ke memori.

Kadang seluruh perhitunganmu bahkan dihitung saat kompilasi dan diganti satu angka.` },
      { judul: 'Lihat isi register saat program berjalan',
        isi: `Di gdb:

- \`gdb ./program\`
- \`break main\` lalu \`run\`
- \`info registers\` untuk melihat semuanya
- \`stepi\` untuk maju satu instruksi, lalu lihat lagi

Melihat angkanya berubah satu instruksi demi satu instruksi membuat konsep ini berhenti abstrak.` },
      { judul: 'Amati apa yang dilakukan ALU',
        isi: `Cari instruksi \`add\`, \`sub\`, \`imul\`, \`cmp\`, dan \`and\` di assembly-mu.

Semua itu dikerjakan **ALU**. Perhatikan bahwa \`cmp\` sebenarnya pengurangan yang hasilnya dibuang — yang disimpan hanya **flag**-nya.

Lalu cari \`jz\`, \`jne\`, atau \`jg\` tepat sesudahnya. Itulah cara percabangan \`if\`-mu diwujudkan: bandingkan, lalu lompat berdasarkan flag.` },
      { judul: 'Hitung sendiri hierarki kecepatannya',
        isi: `Catat perkiraan waktu akses:

- register — kurang dari satu siklus
- cache L1 — sekitar 4 siklus
- RAM — sekitar 200 siklus
- SSD — puluhan ribu siklus

Selisih register ke RAM sekitar **dua ratus kali**. Itu sebabnya kompiler bekerja sangat keras menjaga data tetap di register.` }
    ],
    cek: [
      'Kamu bisa menunjukkan register mana yang membawa nilai kembalian fungsimu',
      'Versi -O2 menghasilkan assembly yang lebih pendek daripada -O0 untuk kode yang sama',
      'Kamu sudah melihat isi register berubah saat melangkah satu instruksi di debugger'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
**CPU** (*Central Processing Unit*) adalah komponen pengolah data berdasarkan instruksi yang diberikan kepadanya. Di dalamnya ada **empat komponen utama**:

- **ALU** (*Arithmetic and Logic Unit*) — melakukan perhitungan aritmetika dan operasi logika. Inilah satu-satunya bagian yang benar-benar **menghitung**; komponen lain hanya memindahkan dan mengatur.
- **Control Unit** — mengatur urutan kerja seluruh bagian, menafsirkan instruksi, dan menghasilkan sinyal kontrol.
- **Register** — penyimpan berkecepatan sangat tinggi di dalam CPU.
- **Interkoneksi CPU** — jalur yang menghubungkan ketiganya, sering disebut *internal bus*.

**Register — kenapa perlu ada?**

Kalau sudah ada memori utama, kenapa CPU masih butuh penyimpanan sendiri? Karena **memori utama terlalu lambat**. Satu akses ke memori bisa memakan ratusan detak, sedangkan register bisa dibaca dalam **satu detak**.

Register terbagi dua kelompok:

**Register untuk pemrogram** (terlihat di arsitektur):

- **Register data umum** — menyimpan nilai yang sedang diolah
- **Register alamat** — menyimpan alamat memori
- **Accumulator** — register khusus penampung hasil operasi ALU

**Register kontrol dan status** (tidak terlihat pemrogram, tapi wajib dipahami):

- **PC** (*Program Counter*) — menyimpan alamat instruksi **berikutnya**. Nilainya bertambah setiap kali CPU membaca instruksi.
- **IR** (*Instruction Register*) — menyimpan instruksi yang **sedang** dikerjakan.
- **MAR** (*Memory Address Register*) — alamat yang sedang diakses di memori.
- **MBR** (*Memory Buffer Register*) — data yang baru dibaca dari, atau akan ditulis ke, memori.
- **PSW** (*Program Status Word*) — kumpulan penanda hasil operasi: apakah hasilnya nol, negatif, ada limpahan, dan seterusnya.

**PC dan IR adalah pasangan yang wajib dikuasai.** PC menunjuk ke **masa depan** (instruksi berikutnya), IR menyimpan **masa kini** (instruksi yang sedang jalan). Keduanya sangat sering tertukar di ujian.

**Empat jenis aksi CPU**

Apa pun instruksinya, aksi CPU selalu jatuh ke salah satu dari empat golongan ini:

- **CPU ke memori** — memindahkan data dari CPU ke memori atau sebaliknya
- **CPU ke I/O** — memindahkan data dari CPU ke modul I/O atau sebaliknya
- **Pengolahan data** — membentuk operasi aritmetika atau logika terhadap data
- **Kontrol** — mengubah urutan eksekusi, misalnya melompat ke instruksi lain
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# PC menunjuk MASA DEPAN, IR menyimpan MASA KINI\n\nPC = 0      # alamat instruksi BERIKUTNYA yang akan diambil\nIR = None   # instruksi yang SEDANG dikerjakan\n\nmemori = ["LOAD 10", "ADD 11", "STORE 12", "HALT"]\n\n# Satu putaran pengambilan instruksi:\nIR = memori[PC]     # ambil instruksi yang ditunjuk PC\nPC = PC + 1         # PC langsung maju, SEBELUM IR dikerjakan\n\nprint("IR (sedang dikerjakan):", IR)   # LOAD 10\nprint("PC (berikutnya)      :", PC)    # 1',
      penjelasan: `
Perhatikan urutannya baik-baik, karena inilah yang paling sering salah dipahami: **PC dinaikkan sebelum instruksinya dikerjakan**, bukan sesudah.

Kenapa begitu? Karena instruksi yang sedang dikerjakan **mungkin ingin mengubah PC**. Instruksi lompat seperti \`JMP 20\` bekerja dengan menimpa isi PC. Kalau PC baru dinaikkan sesudah eksekusi, kenaikan itu akan merusak hasil lompatan.

Dengan menaikkan PC lebih dulu, urutannya jadi rapi: PC otomatis menunjuk instruksi berikutnya, dan instruksi lompat tinggal menimpanya kalau perlu.

Sekarang bedakan keduanya dengan tegas, karena ini bahan ujian yang hampir pasti muncul:

- **PC menyimpan ALAMAT**, yaitu nomor lokasi di memori. Isinya angka penunjuk.
- **IR menyimpan INSTRUKSINYA SENDIRI**, yaitu kode biner yang sudah diambil dari lokasi itu.

Analoginya, PC adalah **nomor halaman** yang akan kamu baca berikutnya, sedangkan IR adalah **kalimat** yang sedang kamu baca sekarang.

Dua register lain melengkapi pasangan ini saat berurusan dengan memori:

- **MAR** menyimpan alamat yang sedang diakses — ia yang dikirim ke bus alamat.
- **MBR** menyimpan datanya — ia yang lewat bus data.

Jadi saat pengambilan instruksi berlangsung, alurnya: isi PC disalin ke MAR, memori membaca alamat itu, isinya masuk ke MBR, lalu dipindahkan ke IR. Empat register bekerja sama untuk satu langkah yang terlihat sederhana.
`
    },
    {
      bahasa: 'python',
      kode: '# Kenapa register ada, padahal sudah ada memori?\n# Jawabannya: selisih kecepatan yang sangat besar\n\nhierarki = [\n    ("Register",      "1 detak",        "beberapa ratus byte"),\n    ("Cache L1",      "3-4 detak",      "32-64 KB"),\n    ("Cache L2",      "10-20 detak",    "256 KB - 1 MB"),\n    ("Cache L3",      "40-50 detak",    "8-32 MB"),\n    ("Memori Utama",  "200-300 detak",  "8-32 GB"),\n    ("SSD",           "puluhan ribu",   "512 GB - 2 TB"),\n]\n\nfor nama, waktu, ukuran in hierarki:\n    print(nama.ljust(14) + waktu.ljust(17) + ukuran)',
      penjelasan: `
Angka-angka ini menjelaskan kenapa seluruh rancangan CPU terlihat seperti sekarang.

Perhatikan pola yang muncul di kedua kolom: **makin cepat, makin kecil, dan makin mahal.** Ini bukan kebetulan atau kemalasan perancang — ia akibat hukum fisika dan ekonomi:

- Penyimpanan cepat butuh rangkaian rumit dan banyak transistor per bit, jadi mahal per byte.
- Penyimpanan cepat harus **dekat secara fisik** dengan CPU, karena sinyal listrik butuh waktu menempuh jarak. Ruang di dekat CPU sangat terbatas.

Bandingkan ujung ke ujung: register bisa dibaca dalam **1 detak**, memori utama butuh **200 sampai 300 detak**. Selisihnya ratusan kali lipat.

Artinya, kalau CPU harus mengambil data dari memori utama setiap kali menghitung, ia akan **menganggur ratusan detak** untuk tiap operasi. Prosesor secepat apa pun jadi percuma.

Register adalah jawaban paling langsung: simpan nilai yang sedang diolah **di dalam CPU itu sendiri**. Instruksi seperti \`ADD R1, R2\` sama sekali tidak menyentuh memori, sehingga selesai dalam hitungan detak.

Itu pula sebabnya jumlah register selalu sedikit — biasanya belasan sampai puluhan. Menambah register berarti menambah rangkaian di ruang tersempit dan termahal di seluruh komputer.

Kamu akan bertemu lagi dengan tabel ini di topik **hierarki memori**, di mana cache mengisi celah menganga antara register dan memori utama.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Menirukan struktur internal CPU
# ============================================

class CPU:
    def __init__(self, memori):
        # ---------- Register kontrol & status ----------
        self.PC  = 0        # alamat instruksi BERIKUTNYA
        self.IR  = None     # instruksi yang SEDANG dikerjakan
        self.MAR = 0        # alamat yang sedang diakses
        self.MBR = None     # data yang lewat ke/dari memori

        # ---------- Register untuk pemrogram ----------
        self.AC = 0         # accumulator, penampung hasil ALU

        # ---------- Penanda status (PSW) ----------
        self.zero = False
        self.negatif = False

        self.memori = memori
        self.jalan = True

    # ---------- ALU: satu-satunya yang MENGHITUNG ----------
    def alu(self, operasi, a, b):
        if operasi == "ADD":
            hasil = a + b
        elif operasi == "SUB":
            hasil = a - b
        elif operasi == "AND":
            hasil = a & b
        else:
            raise ValueError("operasi tidak dikenal: " + operasi)

        # ALU juga memperbarui penanda status
        self.zero = (hasil == 0)
        self.negatif = (hasil < 0)
        return hasil

    # ---------- Membaca memori lewat MAR dan MBR ----------
    def baca_memori(self, alamat):
        self.MAR = alamat              # alamat keluar lewat bus alamat
        self.MBR = self.memori[alamat] # data masuk lewat bus data
        return self.MBR

    # ---------- Control unit: mengatur, tidak menghitung ----------
    def satu_siklus(self):
        # FETCH -- PC dinaikkan SEBELUM instruksi dikerjakan,
        # supaya instruksi lompat bisa menimpanya
        self.IR = self.baca_memori(self.PC)
        self.PC = self.PC + 1

        # DECODE
        bagian = self.IR.split()
        opcode = bagian[0]
        operand = int(bagian[1]) if len(bagian) > 1 else None

        # EXECUTE
        if opcode == "LOAD":
            self.AC = self.baca_memori(operand)
        elif opcode == "ADD":
            self.AC = self.alu("ADD", self.AC, self.baca_memori(operand))
        elif opcode == "STORE":
            self.memori[operand] = self.AC
        elif opcode == "JMP":
            self.PC = operand          # menimpa PC -- inilah lompatan
        elif opcode == "HALT":
            self.jalan = False


# memori: instruksi dan data di ruang yang SAMA (von Neumann)
mem = ["LOAD 6", "ADD 7", "STORE 8", "HALT", 0, 0, 12, 30, 0]

cpu = CPU(mem)
while cpu.jalan:
    sebelum = cpu.PC
    cpu.satu_siklus()
    print("PC " + str(sebelum) + " -> " + str(cpu.PC) +
          " | IR=" + str(cpu.IR).ljust(9) +
          " | AC=" + str(cpu.AC))

print("Hasil tersimpan di alamat 8:", mem[8])`
  },

  output: `PC 0 -> 1 | IR=LOAD 6    | AC=12
PC 1 -> 2 | IR=ADD 7     | AC=42
PC 2 -> 3 | IR=STORE 8   | AC=42
PC 3 -> 4 | IR=HALT      | AC=42
Hasil tersimpan di alamat 8: 42`,

  proyek: [
    {
      nama: 'Sepuluh instruksi, dua yang menghitung (percobaan untuk catatan ini)',
      isi: `Fungsi \`return a + b*2;\` kukompilasi dua kali di laptopku. Tanpa optimasi, hasilnya **10 instruksi**. Setelah kuhitung satu per satu, hanya **2** yang benar-benar menghitung. Sisanya menyimpan nilai ke memori, mengambilnya kembali, dan mengurus tumpukan.

Dengan optimasi \`-O2\`, seluruh fungsi menyusut menjadi **2 instruksi**: satu perhitungan langsung di register, satu perintah kembali.

Hasilnya sama, tetapi perjalanan ke gudangnya dihilangkan. Itulah kenapa program yang sama bisa jauh lebih cepat hanya karena cara kompilasinya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menukar PC dengan IR saat menjelaskan pengambilan instruksi.',
      kenapa: 'Keduanya sama-sama berurusan dengan instruksi sehingga mudah tertukar. Padahal isinya berbeda jenis: PC berisi alamat berupa angka penunjuk, sedangkan IR berisi instruksinya sendiri berupa kode biner. Menukarnya membuat penjelasan siklus instruksi jadi tidak masuk akal.',
      benar: 'PC menyimpan alamat instruksi berikutnya, IR menyimpan instruksi yang sedang dikerjakan. PC menunjuk masa depan, IR memegang masa kini.'
    },
    {
      salah: 'Mengira PC dinaikkan setelah instruksi selesai dieksekusi.',
      kenapa: 'Kalau begitu urutannya, instruksi lompat akan rusak: JMP menimpa PC dengan alamat tujuan, lalu kenaikan sesudahnya membuat CPU melompat ke alamat yang meleset satu. Kesalahan ini baru terlihat saat menelusuri program bercabang, bukan pada program lurus.',
      benar: 'PC dinaikkan segera setelah instruksi diambil, sebelum dieksekusi. Dengan begitu instruksi lompat tinggal menimpanya.'
    },
    {
      salah: 'Mengira control unit yang melakukan perhitungan.',
      kenapa: 'Namanya terdengar seperti pusat segalanya, sehingga terasa wajar menganggapnya juga menghitung. Padahal control unit hanya menafsirkan instruksi dan mengeluarkan sinyal kontrol. Yang benar-benar menghitung hanya ALU.',
      benar: 'ALU menghitung, control unit memerintah. Control unit menentukan operasi apa yang harus dilakukan ALU, tetapi tidak melakukannya sendiri.'
    },
    {
      salah: 'Menganggap register cuma versi kecil dari memori utama, jadi bisa diperbanyak sesuka hati.',
      kenapa: 'Register jauh lebih mahal per bit dan harus berada sangat dekat dengan CPU, sedangkan ruang di situ paling terbatas di seluruh komputer. Menambah register berarti menambah rangkaian, memperbesar keping, dan menaikkan harga. Itu sebabnya jumlahnya hanya belasan sampai puluhan.',
      benar: 'Pahami sebagai pertukaran: makin cepat berarti makin kecil dan makin mahal. Register cepat justru karena sedikit dan dekat.'
    },
    {
      salah: 'Melupakan MAR dan MBR saat menjelaskan bagaimana CPU mengakses memori.',
      kenapa: 'Keduanya tidak terlihat pemrogram sehingga mudah dianggap tidak penting. Padahal tanpa keduanya, penjelasan bagaimana alamat keluar dan data masuk jadi menggantung. MAR yang mengisi bus alamat, MBR yang menampung isi bus data.',
      benar: 'Sebutkan alurnya lengkap: isi PC disalin ke MAR, memori dibaca, isinya masuk ke MBR, lalu dipindahkan ke IR.'
    }
  ],

  analogi: `Bayangkan seorang juru masak di dapur.

**Control Unit** adalah **kepala koki**. Dia tidak memegang wajan. Tugasnya membaca resep, memutuskan langkah berikutnya, dan memerintah siapa mengerjakan apa.

**ALU** adalah **tukang masak**. Dia satu-satunya yang benar-benar mengaduk, memotong, dan menggoreng. Tetapi dia tidak pernah memutuskan sendiri — dia menunggu perintah kepala koki.

**Register** adalah **meja kecil di sebelah kompor**. Muat cuma beberapa mangkuk, tapi tinggal julurkan tangan. Bahan yang sedang dipakai ditaruh di situ.

**Memori utama** adalah **gudang di ujung lorong**. Muat segalanya, tetapi harus berjalan ke sana. Itulah sebabnya tukang masak tidak bolak-balik ke gudang untuk tiap sendok garam.

Sekarang untuk **PC dan IR**, bayangkan kepala koki memegang buku resep:

- **PC** adalah **jarinya yang menunjuk baris berikutnya** yang akan dibaca. Isinya cuma penunjuk posisi.
- **IR** adalah **kalimat yang sedang dia baca keras-keras** kepada tukang masak. Isinya perintahnya sendiri.

Dan kenapa jari langsung digeser sebelum perintahnya selesai dikerjakan? Karena beberapa perintah berbunyi *"lompat ke halaman 20"*. Kalau jarinya baru digeser sesudah perintah itu dijalankan, geseran itu justru merusak lompatannya — dia akan mendarat di baris 21, bukan 20.

**MAR dan MBR** adalah **kertas pesanan dan nampan**. Kepala koki menulis nomor rak di kertas, pelayan membawanya ke gudang, lalu kembali membawa nampan berisi barangnya.`,

  latihan: [
    'Sebutkan empat komponen utama CPU beserta tugas masing-masing, lalu tunjukkan mana yang benar-benar melakukan perhitungan.',
    'Jelaskan perbedaan PC dan IR, termasuk jenis isi masing-masing. Kenapa keduanya sering tertukar?',
    'Jelaskan kenapa PC harus dinaikkan sebelum instruksi dieksekusi, bukan sesudahnya. Gunakan contoh instruksi lompat.',
    'Telusuri jalannya program berikut langkah demi langkah, catat isi PC, IR, dan AC di tiap langkah: LOAD 5, ADD 6, STORE 7, HALT, dengan alamat 5 berisi 8 dan alamat 6 berisi 4.',
    'Jelaskan peran MAR dan MBR saat CPU membaca satu instruksi dari memori, mulai dari isi PC sampai instruksinya berada di IR.'
  ],
  kunci: [
    {
      petunjuk: 'Hanya satu dari empat komponen itu yang menghitung.',
      jawab: `| Komponen | Tugas |
|---|---|
| **ALU** | menghitung dan membandingkan |
| Unit kendali | menafsirkan instruksi dan mengirim sinyal |
| Register | menyimpan nilai yang sedang dipakai |
| Interkoneksi CPU | memindahkan nilai di antara ketiganya |

Yang benar-benar menghitung hanya **ALU**. Tiga lainnya memastikan angka yang benar sampai di ALU pada waktu yang tepat, lalu hasilnya disimpan di tempat yang benar.`
    },
    {
      petunjuk: 'Yang satu berisi alamat, yang lain berisi instruksi.',
      jawab: `| | PC | IR |
|---|---|---|
| Isinya | **alamat** | **instruksi** |
| Waktunya | instruksi berikutnya | instruksi yang sedang dikerjakan |
| Contoh | 102 | ADD 6 |

Keduanya tertukar karena sama-sama register, sama-sama berhubungan dengan instruksi, dan berubah hampir bersamaan.

Cara mengingatnya: PC seperti **nomor halaman** berikutnya, sedangkan IR adalah **kalimat** yang sedang kamu baca.`
    },
    {
      petunjuk: 'Apa yang terjadi kalau instruksi lompat menulis PC, lalu PC masih ditambah satu sesudahnya?',
      jawab: `Misalkan di alamat 5 ada \`JUMP 20\`.

**PC dinaikkan sebelum eksekusi (benar):**

1. Ambil instruksi di 5, PC menjadi 6.
2. Eksekusi JUMP: PC diisi 20.
3. Instruksi berikutnya diambil dari 20. Benar.

**PC dinaikkan sesudah eksekusi (salah):**

1. Ambil instruksi di 5, PC tetap 5.
2. Eksekusi JUMP: PC diisi 20.
3. PC dinaikkan menjadi 21.
4. Instruksi di alamat 20 terlewat.

Jadi kenaikan PC adalah **tebakan awal** bahwa instruksi berikutnya ada tepat di sebelahnya. Instruksi lompat harus punya kesempatan terakhir untuk mengganti tebakan itu.`
    },
    {
      petunjuk: 'PC naik setiap kali mengambil instruksi. Mulai dari PC = 0.',
      jawab: `Programnya di alamat 0 sampai 3, dan datanya di alamat 5 dan 6.

| Langkah | IR | PC sesudah ambil | AC sesudah eksekusi | Yang terjadi |
|---|---|---|---|---|
| 1 | LOAD 5 | 1 | 8 | isi alamat 5 masuk ke AC |
| 2 | ADD 6 | 2 | 12 | 8 + 4 |
| 3 | STORE 7 | 3 | 12 | alamat 7 diisi 12 |
| 4 | HALT | 4 | 12 | berhenti |

AC tidak berubah di langkah 3. STORE menyalin AC ke memori, tidak mengosongkannya.

Di akhir, alamat 7 berisi **12**, dan PC berisi 4 walaupun alamat itu tidak pernah dijalankan.`
    },
    {
      petunjuk: 'MAR berisi alamat, MBR berisi data. Urutannya: PC, MAR, memori, MBR, IR.',
      jawab: `1. Isi PC disalin ke **MAR**. Sekarang bus alamat menunjuk ke instruksi yang diinginkan.
2. Unit kendali mengirim sinyal baca. Memori mencari alamat itu.
3. Isinya datang lewat bus data dan masuk ke **MBR**.
4. PC dinaikkan. Ini bisa bersamaan dengan langkah 3, karena keduanya tidak memakai bagian yang sama.
5. Isi MBR disalin ke **IR**, lalu instruksinya siap ditafsirkan.

Bayangkan memori sebagai gudang yang punya satu loket. **MAR** adalah kertas nomor rak yang kamu serahkan, dan **MBR** adalah baki tempat barangnya diletakkan. CPU tidak pernah masuk ke gudangnya sendiri.`
    }
  ]
});

TOPICS.push({
  id: 'orkom-siklus-instruksi',
  judul: 'Siklus Instruksi — Fetch & Execute',
  kategori: 'orkom',
  tag: ['siklus instruksi', 'fetch', 'execute', 'decode', 'IAC', 'IOD', 'OAC'],
  ringkas: 'Putaran yang dikerjakan prosesor miliaran kali per detik, dan tujuh tahap di dalamnya.',

  fungsi: `**Memahami langkah yang diulang prosesor miliaran kali per detik.**

Setiap instruksi melewati siklus yang sama: **ambil, kode, jalankan, simpan**.

Terpakai di:

- **Memahami pipeline** — kenapa prosesor modern bisa mengerjakan beberapa instruksi sekaligus
- **Memahami interupsi** — kapan tepatnya prosesor boleh dialihkan ke pekerjaan lain
- **Sistem Operasi** — penjadwalan bekerja dengan menyela siklus ini
- **Menjelaskan kenapa percabangan mahal** — pipeline harus dikosongkan kalau tebakannya salah

Yang paling berguna dipahami: **prediksi percabangan**. Prosesor menebak arah \`if\` sebelum tahu jawabannya, supaya pipeline tetap penuh. Kalau tebakannya salah, pekerjaan yang sudah dimulai dibuang.

Ini menjelaskan hasil yang mengejutkan: **memproses array yang sudah terurut bisa jauh lebih cepat daripada array acak**, meski jumlah operasinya sama persis.`,

  feynman: {
    inti: `Prosesor mengulang tiga langkah sederhana: **ambil** baris resep, **pahami** maksudnya, **kerjakan**. Lalu ambil baris berikutnya. Miliaran kali per detik.

Supaya cepat, dapur modern bekerja seperti ban berjalan: selagi satu baris dikerjakan, baris berikutnya sudah dibaca. Masalahnya muncul saat resep berkata "kalau adonannya lembek, loncat ke halaman 9". Halaman mana yang harus dibaca duluan? Prosesor **menebak**. Kalau tebakannya salah, pekerjaan yang terlanjur disiapkan harus dibuang.`,
    istilah: [
      { awam: 'mengambil baris resep', teknis: 'fetch' },
      { awam: 'memahami maksudnya', teknis: 'decode' },
      { awam: 'mengerjakannya', teknis: 'execute' },
      { awam: 'ban berjalan', teknis: 'pipeline' },
      { awam: 'menebak halaman berikutnya', teknis: 'prediksi percabangan (branch prediction)' }
    ],
    uji: [
      'Kenapa PC tidak selalu bertambah dengan jumlah yang sama?',
      'Apa yang terjadi di pipeline kalau tebakan percabangannya salah?',
      'Kenapa mengurutkan data bisa mempercepat program yang tidak butuh urutan?'
    ]
  },

  praktik: {
    tujuan: `Kamu sudah mengukur sendiri pengaruh prediksi percabangan, dan bisa menjelaskan kenapa data terurut lebih cepat diproses.`,
    alat: [
      'C++ dengan g++',
      'Python 3 untuk pembanding',
      'Modul waktu berpresisi tinggi'
    ],
    langkah: [
      { judul: 'Tulis keempat tahapnya sebagai kalimat',
        isi: `- **Fetch** — ambil instruksi dari alamat yang ditunjuk program counter
- **Decode** — terjemahkan menjadi sinyal kendali
- **Execute** — ALU mengerjakannya
- **Writeback** — simpan hasilnya ke register atau memori

Lalu program counter bertambah, dan siklusnya berulang.` },
      { judul: 'Gambarkan pipeline di kertas',
        isi: `Buat tabel: baris untuk instruksi, kolom untuk siklus waktu.

Tanpa pipeline, instruksi kedua baru mulai setelah yang pertama selesai — empat siklus per instruksi.

Dengan pipeline, instruksi kedua mulai **saat instruksi pertama masuk tahap decode**. Setelah pipeline penuh, satu instruksi selesai **tiap siklus**.

Hitung sendiri: berapa siklus untuk sepuluh instruksi, dengan dan tanpa pipeline?` },
      { judul: 'Ukur pengaruh prediksi percabangan',
        isi: `Buat array 32.768 angka acak antara 0 dan 255. Jumlahkan hanya yang nilainya di atas 128, dan ukur waktunya.

Lalu **urutkan array itu** dan jalankan penjumlahan yang sama persis. Ukur lagi.

Yang terurut akan jauh lebih cepat — pada C++ sering **tiga sampai enam kali**. Jumlah operasinya identik.` },
      { judul: 'Jelaskan hasilnya',
        isi: `Pada array acak, prosesor **tidak bisa menebak** apakah \`if\` akan benar atau salah. Tebakannya salah sekitar separuh waktu, dan tiap kesalahan mengosongkan pipeline.

Pada array terurut, jawabannya **selalu salah** untuk paruh pertama lalu **selalu benar** untuk paruh kedua. Prediksinya hampir selalu tepat.

Ini salah satu hasil paling terkenal dalam pemrograman kinerja, dan kamu baru saja mengukurnya sendiri.` },
      { judul: 'Coba menghilangkan percabangannya',
        isi: `Ganti \`if (a[i] > 128) total += a[i];\` dengan bentuk tanpa cabang:

- \`int t = (a[i] - 128) >> 31; total += ~t & a[i];\`

Ukur lagi pada array acak. Sekarang kecepatannya mendekati versi terurut, karena **tidak ada cabang untuk ditebak**.

Ini teknik nyata yang dipakai pada kode yang menuntut kinerja tinggi.` },
      { judul: 'Kenali jenis hazard',
        isi: `Tiga hal yang membuat pipeline tersendat:

- **Data hazard** — instruksi butuh hasil instruksi sebelumnya yang belum selesai
- **Control hazard** — percabangan, seperti yang baru kamu ukur
- **Structural hazard** — dua instruksi butuh sumber daya yang sama

Prosesor modern mengatasi sebagian besar dengan penerusan hasil dan eksekusi tak berurutan, tetapi cabang yang salah tebak tetap mahal.` }
    ],
    cek: [
      'Array terurut terbukti lebih cepat diproses daripada array acak dengan jumlah operasi sama',
      'Kamu bisa menghitung berapa siklus dibutuhkan sepuluh instruksi dengan dan tanpa pipeline',
      'Versi tanpa cabang mendekati kecepatan versi terurut pada data acak'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
Fungsi CPU adalah menjalankan program yang tersimpan di memori utama, dengan cara **mengambil instruksi, menguji instruksi tersebut, dan mengeksekusinya satu per satu** sesuai alur perintah.

Pandangan paling sederhananya terdiri atas **dua langkah** yang berulang tanpa henti:

- **Fetch** — operasi pembacaan instruksi dari memori
- **Execute** — operasi pelaksanaan instruksi

Putaran ini disebut **siklus instruksi**, dan prosesor modern mengerjakannya **miliaran kali per detik**.

**Bagaimana fetch bekerja**

Pada setiap siklus, CPU membaca instruksi dari memori. Yang mengawasi dan menghitung instruksi berikutnya adalah register **PC** (*Program Counter*). **PC bertambah satu setiap kali CPU membaca instruksi.**

Instruksi yang dibaca ditempatkan di register **IR** (*Instruction Register*). Isinya berupa **kode biner** yang kemudian ditafsirkan CPU, lalu dilakukan aksi yang diperlukan.

**Tujuh tahap siklus eksekusi**

Kalau dua langkah tadi dirinci, ada tujuh tahap. Ini bahan ujian yang hampir pasti muncul, jadi hafalkan singkatannya:

- **IAC** (*Instruction Address Calculation*) — menentukan alamat instruksi berikutnya. Biasanya dengan menambahkan bilangan tetap ke alamat sebelumnya. Contoh: bila panjang tiap instruksi 16 bit sedangkan tiap sel memori 8 bit, maka **tambahkan 2** ke alamat sebelumnya.
- **IF** (*Instruction Fetch*) — membaca instruksi dari lokasi memorinya ke CPU.
- **IOD** (*Instruction Operation Decoding*) — menganalisa instruksi untuk menentukan jenis operasi yang akan dibentuk dan operand yang akan digunakan.
- **OAC** (*Operand Address Calculation*) — menentukan alamat operand. Dilakukan **hanya bila** instruksinya melibatkan referensi operand di memori.
- **OF** (*Operand Fetch*) — mengambil operand dari memori atau dari modul I/O.
- **DO** (*Data Operation*) — membentuk operasi yang diperintahkan instruksi. **Inilah tahap yang dikerjakan ALU.**
- **OS** (*Operand Store*) — menyimpan hasil eksekusi ke memori.

Perhatikan bahwa **tidak semua instruksi melewati ketujuh tahap**. Instruksi \`HALT\` berhenti setelah decoding. Instruksi yang operandnya sudah ada di register melewatkan OAC dan OF. Tahap OS hanya dijalankan kalau memang ada hasil yang perlu disimpan.

**Empat jenis aksi CPU**

Apa pun instruksinya, aksinya selalu jatuh ke salah satu golongan:

- **CPU ke memori** — perpindahan data dari CPU ke memori atau sebaliknya
- **CPU ke I/O** — perpindahan data dari CPU ke modul I/O atau sebaliknya
- **Pengolahan data** — operasi aritmetika dan logika terhadap data
- **Kontrol** — instruksi pengontrolan, misalnya mengubah urutan eksekusi
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Siklus instruksi versi paling sederhana\n\nwhile berjalan:\n    instruksi = memori[PC]     # FETCH\n    PC = PC + 1                # PC maju\n    eksekusi(instruksi)        # EXECUTE\n\n# Putaran ini berjalan MILIARAN kali per detik.\n# Prosesor 3 GHz -> 3 miliar detak per detik.',
      penjelasan: `
Seluruh isi mata kuliah ini pada akhirnya bermuara pada tiga baris di dalam \`while\` itu.

Yang membuatnya menakjubkan bukan kerumitannya, melainkan **kesederhanaannya**. Prosesor tidak pernah "memahami" programmu. Ia hanya mengulang: ambil, majukan penunjuk, kerjakan. Terus-menerus, tanpa henti, sampai listriknya dicabut.

Semua yang kamu lihat di layar — permainan, peramban, pemutar musik — adalah putaran ini yang dikerjakan miliaran kali per detik dengan isi memori yang berbeda-beda.

Perhatikan lagi bahwa **PC dinaikkan di antara fetch dan execute**, bukan sesudah keduanya. Alasannya sudah dibahas di topik CPU: instruksi lompat bekerja dengan menimpa PC, dan kenaikan yang datang belakangan akan merusaknya.

Soal kecepatan: prosesor 3 GHz berarti **3 miliar detak per detik**. Tetapi hati-hati, **satu instruksi belum tentu satu detak**. Instruksi sederhana bisa selesai dalam satu detak, sedangkan instruksi yang harus mengambil data dari memori utama bisa menunggu ratusan detak.

Karena itulah ukuran kecepatan yang lebih jujur adalah **IPC** (*instructions per cycle*), bukan sekadar angka GHz. Prosesor 3 GHz dengan IPC tinggi bisa mengalahkan prosesor 4 GHz dengan IPC rendah — dan inilah sebabnya perbandingan prosesor tidak pernah cukup dengan melihat angka gigahertz-nya saja.
`
    },
    {
      bahasa: 'python',
      kode: '# Kenapa IAC menambahkan 2, bukan 1?\n#\n# Panjang instruksi : 16 bit\n# Lebar sel memori  : 8 bit  (1 byte per alamat)\n#\n#  alamat | isi\n#  -------+---------------------------\n#    100  | 8 bit pertama instruksi A\n#    101  | 8 bit kedua   instruksi A\n#    102  | 8 bit pertama instruksi B   <- instruksi berikutnya\n#\n# Jadi PC harus melompat 2, bukan 1.\n\nPANJANG_INSTRUKSI = 16   # bit\nLEBAR_SEL = 8            # bit per alamat\nlangkah = PANJANG_INSTRUKSI // LEBAR_SEL     # = 2\nPC = PC + langkah',
      penjelasan: `
Contoh ini diambil langsung dari slide kuliah, dan sering ditanyakan karena jawabannya berlawanan dengan dugaan.

Naluri pertama menyuruh menambahkan **1**, karena "instruksi berikutnya" terdengar seperti "yang sebelah". Tetapi yang bertambah satu adalah **alamat**, dan satu alamat belum tentu memuat satu instruksi utuh.

Kuncinya: **alamat memori menunjuk ke byte, bukan ke instruksi.** Kalau satu instruksi butuh 16 bit sedangkan satu alamat hanya memuat 8 bit, maka satu instruksi menempati **dua alamat**. Untuk melompat ke instruksi berikutnya, PC harus bertambah 2.

Rumus umumnya: **langkah = panjang instruksi dibagi lebar sel memori.** Instruksi 32 bit pada memori byte-addressable berarti langkahnya 4.

Ini juga menjelaskan istilah yang akan sering kamu temui:

- **Byte-addressable** — tiap alamat menunjuk satu byte. Hampir semua komputer modern begini.
- **Word-addressable** — tiap alamat menunjuk satu word yang lebih besar.

Ada satu kerumitan tambahan yang layak diketahui. Pada arsitektur **CISC** seperti x86, **panjang instruksi tidak tetap** — ada yang 1 byte, ada yang 15 byte. Akibatnya CPU tidak bisa sekadar menambah bilangan tetap; ia baru tahu panjangnya **setelah** instruksi itu didekode.

Pada **RISC**, panjang instruksi seragam, biasanya 4 byte. Itu sebabnya perancangan RISC lebih mudah dibuat pipeline: prosesor bisa mengambil instruksi berikutnya tanpa menunggu yang sekarang selesai didekode.
`
    },
    {
      bahasa: 'python',
      kode: '# Tidak semua instruksi melewati ketujuh tahap\n\n# ADD R1, [200]  -> operand ada di MEMORI, tahap lengkap\n#   IAC -> IF -> IOD -> OAC -> OF -> DO -> OS\n\n# ADD R1, R2     -> operand sudah di REGISTER\n#   IAC -> IF -> IOD ->  --   --  -> DO  --\n#                     (OAC, OF, OS dilewati)\n\n# HALT           -> berhenti setelah dikenali\n#   IAC -> IF -> IOD',
      penjelasan: `
Tujuh tahap itu adalah **daftar kemungkinan**, bukan urutan wajib yang selalu dilalui.

Perhatikan ketiga contohnya:

**\`ADD R1, [200]\`** menjumlahkan isi register dengan isi alamat 200. Karena operandnya ada di memori, CPU harus menghitung alamatnya (**OAC**), mengambilnya (**OF**), lalu menyimpan hasilnya kembali (**OS**). Lengkap tujuh tahap.

**\`ADD R1, R2\`** menjumlahkan dua register. Operandnya **sudah ada di dalam CPU**, jadi tidak ada alamat yang perlu dihitung dan tidak ada yang perlu diambil dari memori. OAC, OF, dan OS dilewati.

**\`HALT\`** tidak mengolah apa pun. Setelah dikenali di tahap decoding, CPU langsung berhenti.

Dari sini muncul pemahaman penting: **instruksi yang menyentuh memori jauh lebih mahal** daripada instruksi yang hanya bermain di register. Bukan karena operasinya lebih rumit — penjumlahannya sama saja — melainkan karena ada tiga tahap tambahan, dan tahap OF bisa memakan ratusan detak kalau datanya tidak ada di cache.

Inilah alasan teknis di balik nasihat yang sering kamu dengar di pemrograman: **simpan nilai yang dipakai berulang di variabel lokal**, jangan membacanya berulang kali dari struktur data yang besar. Kompiler akan berusaha menaruh variabel lokal itu di register, sehingga tahap-tahap mahal tadi bisa dilewati.

Ini juga menjelaskan kenapa arsitektur RISC disebut *load-store*: hanya instruksi \`LOAD\` dan \`STORE\` yang boleh menyentuh memori, sisanya wajib bekerja antar-register. Dengan begitu, tahap mana yang mahal jadi jelas terpisah dan mudah dioptimalkan.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Siklus instruksi tujuh tahap, dilacak langkah demi langkah
# ============================================

PANJANG_INSTRUKSI = 16      # bit
LEBAR_SEL = 8               # bit per alamat -> 1 instruksi = 2 alamat
LANGKAH = PANJANG_INSTRUKSI // LEBAR_SEL

# Memori: instruksi memakai dua alamat, data memakai satu
memori = {
    100: ("LOAD", 200),     # ambil isi alamat 200 ke AC
    102: ("ADD",  201),     # tambahkan isi alamat 201
    104: ("STORE", 202),    # simpan AC ke alamat 202
    106: ("HALT", None),
    200: 12,
    201: 30,
    202: 0,
}

PC = 100
IR = None
AC = 0
jejak = []

while True:
    # ---------- IAC: hitung alamat instruksi berikutnya ----------
    alamat_ini = PC
    PC = PC + LANGKAH

    # ---------- IF: ambil instruksi ----------
    IR = memori[alamat_ini]

    # ---------- IOD: tafsirkan ----------
    opcode, operand = IR
    tahap = ["IAC", "IF", "IOD"]

    if opcode == "HALT":
        jejak.append((alamat_ini, opcode, tahap, AC))
        break

    # ---------- OAC + OF: hanya bila operand ada di memori ----------
    nilai = None
    if opcode in ("LOAD", "ADD"):
        tahap.append("OAC")
        tahap.append("OF")
        nilai = memori[operand]

    # ---------- DO: dikerjakan ALU ----------
    tahap.append("DO")
    if opcode == "LOAD":
        AC = nilai
    elif opcode == "ADD":
        AC = AC + nilai
    elif opcode == "STORE":
        pass                # tidak ada hitungan, langsung simpan

    # ---------- OS: hanya bila ada yang perlu disimpan ----------
    if opcode == "STORE":
        tahap.append("OS")
        memori[operand] = AC

    jejak.append((alamat_ini, opcode, tahap, AC))

for alamat, opcode, tahap, ac in jejak:
    print(str(alamat).ljust(5) + opcode.ljust(7) +
          " -> ".join(tahap).ljust(38) + "AC=" + str(ac))

print("")
print("Hasil di alamat 202 :", memori[202])
print("Perhatikan PC melompat 2, karena 1 instruksi = 2 alamat.")`
  },

  output: `100  LOAD   IAC -> IF -> IOD -> OAC -> OF -> DO   AC=12
102  ADD    IAC -> IF -> IOD -> OAC -> OF -> DO   AC=42
104  STORE  IAC -> IF -> IOD -> DO -> OS          AC=42
106  HALT   IAC -> IF -> IOD                      AC=42

Hasil di alamat 202 : 42
Perhatikan PC melompat 2, karena 1 instruksi = 2 alamat.`,

  proyek: [
    {
      nama: 'Data yang sama, delapan kali lebih cepat (percobaan di laptopku)',
      isi: `Aku menjumlahkan sekitar satu juta bilangan acak, tetapi hanya yang nilainya 128 atau lebih, dan mengulanginya 50 kali. Setelah itu datanya diurutkan dan dihitung lagi. Jumlahnya **persis sama**, tetapi waktunya tidak:

| Data | Waktu |
|---|---|
| acak | 209 ms |
| terurut | 24 ms |

Tidak ada satu pun instruksi yang berbeda. Pada data acak, syaratnya benar atau salah seperti lemparan koin, sehingga prosesor sering salah tebak dan membuang pekerjaannya. Pada data terurut, jawabannya "tidak, tidak, tidak, ... ya, ya, ya", sehingga tebakannya hampir selalu tepat.`
    },
    {
      nama: 'Langkah PC yang tidak rata (percobaan di laptopku)',
      isi: `Pada fungsi C kecil yang kubongkar, panjang instruksinya berturut-turut 1, 3, 3, 3, 3, 3, 3, 2, 1, dan 1 byte, total 23 byte. Jadi di x86, PC maju dengan langkah yang berubah-ubah. Soal ujian biasanya memakai panjang tetap supaya mudah dihitung, dan itu cocok untuk mesin seperti ARM.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira PC selalu bertambah satu setiap siklus.',
      kenapa: 'Alamat memori menunjuk ke byte, bukan ke instruksi. Kalau satu instruksi butuh 16 bit sedangkan satu alamat memuat 8 bit, instruksi itu menempati dua alamat sehingga PC harus bertambah 2. Menjawab 1 pada soal ujian yang menyebutkan panjang instruksi dan lebar sel akan langsung salah.',
      benar: 'Hitung langkahnya: panjang instruksi dibagi lebar sel memori. Instruksi 16 bit pada memori 8 bit berarti langkahnya 2, instruksi 32 bit berarti 4.'
    },
    {
      salah: 'Mengira setiap instruksi selalu melewati ketujuh tahap siklus eksekusi.',
      kenapa: 'Tujuh tahap itu daftar kemungkinan, bukan urutan wajib. Instruksi yang operandnya sudah ada di register melewatkan OAC dan OF, instruksi yang tidak menghasilkan apa-apa melewatkan OS, dan HALT berhenti setelah decoding. Menjawab bahwa semuanya selalu tujuh tahap menunjukkan hafalan tanpa pemahaman.',
      benar: 'Sebutkan ketujuhnya sebagai kemungkinan, lalu jelaskan tahap mana yang dilewati untuk jenis instruksi tertentu beserta alasannya.'
    },
    {
      salah: 'Menyamakan jumlah detak dengan jumlah instruksi, lalu menyimpulkan prosesor 3 GHz menjalankan 3 miliar instruksi per detik.',
      kenapa: 'Satu instruksi bisa memakan lebih dari satu detak, terutama yang harus menunggu data dari memori utama. Sebaliknya prosesor modern juga bisa menyelesaikan lebih dari satu instruksi per detak lewat eksekusi paralel. Angka GHz saja tidak cukup untuk membandingkan kecepatan.',
      benar: 'Pakai ukuran IPC, yaitu instruksi per detak, bersama frekuensinya. Prosesor dengan GHz lebih rendah tapi IPC lebih tinggi bisa lebih cepat.'
    },
    {
      salah: 'Menganggap tahap DO dikerjakan oleh control unit.',
      kenapa: 'Control unit hanya menentukan operasi apa yang harus dilakukan dan mengeluarkan sinyal kontrolnya. Yang benar-benar membentuk operasi aritmetika atau logika pada tahap DO adalah ALU. Menukar keduanya membuat pembagian tugas di dalam CPU jadi kabur.',
      benar: 'DO adalah tahap milik ALU. Control unit mengatur seluruh tahap lain dan memerintahkan ALU, tetapi tidak menghitung sendiri.'
    }
  ],

  analogi: `Bayangkan seorang tukang yang bekerja dari lembar perintah.

Putarannya selalu sama, seumur hidup: **ambil lembar berikutnya, baca, kerjakan.** Lalu ulangi. Dia tidak pernah tahu sedang membangun apa — dia cuma mengerjakan satu lembar pada satu waktu.

Sekarang tujuh tahapnya, diterjemahkan ke pekerjaan tukang itu:

- **IAC** — melihat nomor lembar berikutnya di catatannya
- **IF** — mengambil lembar itu dari tumpukan
- **IOD** — membaca dan memahami perintahnya
- **OAC** — kalau perintahnya menyebut "bahan di rak nomor sekian", cari tahu di mana rak itu
- **OF** — berjalan ke rak dan mengambil bahannya
- **DO** — mengerjakan perintahnya
- **OS** — menaruh hasilnya kembali ke rak

Dari gambaran ini langsung terlihat kenapa **tidak semua lembar butuh tujuh tahap**. Perintah *"gabungkan dua benda yang sudah ada di mejamu"* tidak butuh berjalan ke rak sama sekali — tiga tahap terpotong. Dan perintah *"berhenti bekerja"* selesai begitu dibaca.

Terlihat juga kenapa **menyentuh memori itu mahal**: berjalan ke rak jauh lebih lama daripada mengambil dari meja sendiri, sekalipun pekerjaan yang dilakukan sesudahnya sama persis.

Terakhir, soal PC bertambah 2: bayangkan **satu perintah ditulis di dua lembar** karena kepanjangan. Untuk pindah ke perintah berikutnya, tukang itu harus melewati **dua** lembar, bukan satu. Nomor lembar dan nomor perintah bukan hal yang sama.`,

  latihan: [
    'Sebutkan tujuh tahap siklus eksekusi beserta kepanjangan singkatannya dan tugas masing-masing.',
    'Sebuah komputer punya panjang instruksi 32 bit dan memori yang tiap alamatnya memuat 8 bit. Berapa nilai yang ditambahkan ke PC setiap kali instruksi diambil? Tunjukkan perhitungannya.',
    'Untuk masing-masing instruksi berikut, sebutkan tahap mana yang dilalui dan mana yang dilewati beserta alasannya: ADD R1, R2 dan STORE R1, [500] dan HALT.',
    'Jelaskan kenapa PC harus dinaikkan di antara fetch dan execute, bukan sesudah keduanya selesai.',
    'Jelaskan kenapa prosesor 4 GHz belum tentu lebih cepat daripada prosesor 3 GHz. Sebutkan istilah yang dipakai untuk mengukurnya secara lebih jujur.'
  ],
  kunci: [
    {
      petunjuk: 'Kelompokkan: tiga tahap untuk instruksinya, dua untuk operandnya, satu menghitung, satu menyimpan.',
      jawab: `| Tahap | Kepanjangan | Tugas |
|---|---|---|
| IAC | Instruction Address Calculation | menentukan alamat instruksi |
| IF | Instruction Fetch | mengambil instruksinya |
| IOD | Instruction Operation Decoding | menafsirkan instruksinya |
| OAC | Operand Address Calculation | menentukan alamat operand |
| OF | Operand Fetch | mengambil operand |
| DO | Data Operation | menghitung di ALU |
| OS | Operand Store | menyimpan hasil |

Urutannya mudah diingat dengan pola yang berulang: **alamat lalu ambil** (IAC, IF), tafsirkan (IOD), **alamat lalu ambil** (OAC, OF), hitung (DO), simpan (OS).`
    },
    {
      petunjuk: 'Berapa alamat yang ditempati satu instruksi?',
      jawab: `Setiap alamat memuat 8 bit. Satu instruksi 32 bit menempati 32 / 8 = **4 alamat**.

Jadi PC ditambah **4** setiap kali. Kalau instruksi pertama di alamat 100, berikutnya di 104, 108, dan seterusnya.

"PC bertambah satu" di gambar buku berarti "maju satu **instruksi**", bukan selalu satu alamat.`
    },
    {
      petunjuk: 'Tanyakan untuk setiap instruksi: apakah operandnya di memori? Apakah ada yang dihitung? Apakah hasilnya ke memori?',
      jawab: `| Tahap | ADD R1, R2 | STORE R1, [500] | HALT |
|---|---|---|---|
| IAC, IF, IOD | ya | ya | ya |
| OAC | tidak | **ya**, alamat 500 | tidak |
| OF | tidak | tidak | tidak |
| DO | **ya** | tidak | tidak |
| OS | tidak | **ya** | tidak |

- **ADD R1, R2**: kedua operandnya sudah di register, dan hasilnya juga ditulis ke register. Memori tidak disentuh lagi.
- **STORE**: datanya sudah di R1, jadi tidak ada yang diambil dan tidak ada yang dihitung. Yang perlu hanya alamat tujuan dan penulisannya.
- **HALT**: setelah ditafsirkan, CPU langsung berhenti.`
    },
    {
      petunjuk: 'Siapa yang harus punya kata terakhir tentang isi PC: penambahan otomatis atau instruksi lompat?',
      jawab: `Saat eksekusi dimulai, PC sudah harus menunjuk ke instruksi **berikutnya**. Ada dua alasan:

- **Instruksi lompat** menimpa PC saat eksekusi. Kalau PC baru dinaikkan sesudahnya, tujuan lompatannya bergeser satu instruksi.
- **Pemanggilan fungsi** menyimpan alamat pulang, yaitu isi PC saat itu. Kalau PC belum dinaikkan, fungsi akan pulang ke instruksi pemanggilnya sendiri dan memanggil lagi tanpa henti.

Ada keuntungan tambahan: penambahan PC bisa dikerjakan sambil menunggu memori menjawab, sehingga tidak memakan waktu ekstra.`
    },
    {
      petunjuk: 'Detak yang cepat tidak berguna kalau setiap instruksi butuh banyak detak.',
      jawab: `GHz hanya menghitung **detak**, bukan pekerjaan. Yang menentukan adalah berapa instruksi yang selesai di setiap detak, yaitu **IPC** (*Instructions Per Cycle*). Kebalikannya **CPI**, banyaknya detak per instruksi.

| Prosesor | Detak | IPC | Instruksi per detik |
|---|---|---|---|
| A | 4 GHz | 1,5 | 6 miliar |
| B | 3 GHz | 2,5 | **7,5 miliar** |

Prosesor B menang walaupun detaknya lebih lambat.

Cara yang paling jujur tetap mengukur **waktu menyelesaikan program sungguhan** yang akan kamu pakai. IPC pun berubah dari satu program ke program lain.`
    }
  ]
});

TOPICS.push({
  id: 'orkom-cache',
  judul: 'Hierarki Memori & Cache',
  kategori: 'orkom',
  tag: ['hierarki memori', 'cache', 'hit ratio', 'lokalitas', 'blok', 'kapasitas'],
  ringkas: 'Kenapa komputer punya banyak jenis memori sekaligus, dan kenapa cache yang besar justru bisa memperlambat.',

  fungsi: `**Memahami kenapa dua program dengan jumlah operasi sama bisa berbeda kecepatan berkali-kali lipat.**

Jawabannya hampir selalu cache. Dan yang menentukan bukan berapa banyak data yang kamu sentuh, melainkan **urutan** menyentuhnya.

Terpakai di:

- **Menulis kode yang cepat** tanpa mengubah algoritmanya sama sekali
- **Memilih struktur data** — array sering mengalahkan linked list meski Big-O-nya sama
- **Pengolahan citra dan matriks** — urutan perulangan menentukan segalanya
- **Basis data** — ukuran halaman dan indeks dirancang mengikuti prinsip yang sama

Dua prinsip yang menjelaskan semuanya:

- **Lokalitas temporal** — yang baru dipakai kemungkinan dipakai lagi
- **Lokalitas spasial** — yang letaknya berdekatan kemungkinan dipakai berdekatan pula

Cache mengambil **seluruh baris** sekaligus, bukan satu byte. Jadi mengakses data yang berdekatan hampir gratis, dan melompat-lompat sangat mahal.`,

  feynman: {
    inti: `Kamu sedang mengerjakan tugas. Buku yang dipakai ada **di meja**. Buku lain di **rak kamar**. Sisanya di **perpustakaan kampus**. Mejanya sempit, tetapi buku di sana langsung terbaca.

Cache adalah mejanya. Ia bekerja karena kebiasaan kita: buku yang baru dibuka biasanya dibuka lagi, dan setelah halaman 10 biasanya halaman 11. Prosesor memanfaatkannya dengan membawa **satu blok sekaligus**, bukan satu angka. Program yang membaca berurutan mendapat hadiah, sedangkan yang melompat-lompat bolak-balik ke perpustakaan.`,
    istilah: [
      { awam: 'buku di meja', teknis: 'cache' },
      { awam: 'buku di perpustakaan', teknis: 'memori utama (RAM)' },
      { awam: 'bukunya sudah di meja', teknis: 'cache hit' },
      { awam: 'harus berjalan ke perpustakaan', teknis: 'cache miss' },
      { awam: 'halaman 11 setelah halaman 10', teknis: 'lokalitas spasial' }
    ],
    uji: [
      'Kenapa cache membawa satu blok, bukan satu byte?',
      'Kenapa membaca matriks per kolom di bahasa C lebih lambat daripada per baris?',
      'Apa beda lokalitas temporal dan spasial?'
    ]
  },

  praktik: {
    tujuan: `Kamu sudah mengukur sendiri pengaruh cache, dan bisa mempercepat program berkali-kali lipat hanya dengan mengubah urutan aksesnya.`,
    alat: [
      'C++ dengan g++ (selisihnya paling jelas di sini)',
      'Python 3 sebagai pembanding'
    ],
    langkah: [
      { judul: 'Cari ukuran cache komputermu',
        isi: `- Linux: \`lscpu | grep -i cache\`
- Windows: \`wmic cpu get L2CacheSize,L3CacheSize\`, atau pakai CPU-Z
- macOS: \`sysctl -a | grep cachesize\`

Catat ukuran L1, L2, dan L3. Angka ini akan menjelaskan hasil pengukuranmu nanti.` },
      { judul: 'Ukur baris lawan kolom pada matriks besar',
        isi: `Buat matriks 4000 kali 4000, lalu jumlahkan seluruh isinya dengan dua urutan perulangan:

- \`for i: for j: total += m[i][j]\` — mengikuti tata letak memori
- \`for j: for i: total += m[i][j]\` — melompat sejauh satu baris tiap langkah

Ukur keduanya. Selisihnya bisa **lima sampai sepuluh kali** di C++.

Jumlah operasinya **sama persis**. Yang berbeda cuma urutannya.` },
      { judul: 'Jelaskan kenapa',
        isi: `Matriks disimpan **baris demi baris** secara berurutan di memori.

Membaca \`m[i][j]\` lalu \`m[i][j+1]\` berarti membaca dua tempat bersebelahan — dan keduanya **sudah terbawa** dalam satu baris cache.

Membaca \`m[i][j]\` lalu \`m[i+1][j]\` berarti melompat sejauh ribuan byte — setiap akses adalah **cache miss** yang harus menunggu RAM.` },
      { judul: 'Temukan batas cache dari grafik',
        isi: `Ulangi pengukuran dengan array berukuran bertambah: 1 KB, 4 KB, 32 KB, 256 KB, 2 MB, 16 MB, 128 MB.

Akses tiap elemen berulang kali, lalu hitung waktu per akses.

Kamu akan melihat **lompatan mendadak** pada beberapa ukuran tertentu. Bandingkan dengan ukuran cache yang kamu catat di langkah pertama — lompatan itu terjadi saat datanya tidak lagi muat.` },
      { judul: 'Bandingkan array dan linked list',
        isi: `Jumlahkan satu juta angka yang disimpan sebagai \`vector\`, lalu sebagai linked list.

Keduanya \`O(n)\` menurut Big-O. Tetapi array menang telak, karena elemennya **berdekatan di memori** sedangkan simpul linked list tersebar.

Ini contoh penting bahwa **Big-O tidak menceritakan segalanya**.` },
      { judul: 'Terapkan pada satu kode nyatamu',
        isi: `Cari perulangan bersarang di tugas lamamu yang mengakses array dua dimensi.

Periksa urutan indeksnya. Kalau perulangan luar mengubah indeks kedua, tukar urutannya dan ukur lagi.

Ini optimasi yang **tidak mengubah logika sama sekali** — dan sering memberi percepatan terbesar dengan usaha terkecil.` }
    ],
    cek: [
      'Penjumlahan baris demi baris terbukti beberapa kali lebih cepat daripada kolom demi kolom',
      `Grafik waktu-per-akses menunjukkan lompatan pada ukuran yang mendekati ukuran cache komputermu`,
      'Array mengalahkan linked list dalam penjumlahan sejuta angka'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
Kalau ada memori yang cepat, kenapa tidak semuanya dibuat begitu? Karena tiga sifat memori **saling bertentangan**:

- Makin **cepat**, makin **mahal** per bit
- Makin **besar** kapasitasnya, makin **lambat** aksesnya
- Makin **besar**, makin **murah** per bit

Tidak ada satu jenis memori yang cepat, besar, dan murah sekaligus. Jalan keluarnya adalah **memakai beberapa jenis sekaligus, disusun bertingkat** — itulah hierarki memori. Yang cepat dan kecil ditaruh dekat CPU, yang lambat dan besar ditaruh jauh.

**Kenapa hierarki ini bekerja: prinsip lokalitas**

Hierarki hanya masuk akal kalau program **cenderung mengakses hal yang itu-itu saja**. Dan memang begitu kenyataannya:

- **Lokalitas temporal** — data yang baru saja dipakai, kemungkinan besar akan dipakai lagi. Contohnya variabel penghitung di dalam perulangan.
- **Lokalitas spasial** — data yang letaknya berdekatan cenderung dipakai bersamaan. Contohnya elemen array yang diakses berurutan.

Kedua sifat inilah yang membuat cache berhasil. Kalau program mengakses memori secara benar-benar acak, cache tidak akan menolong sama sekali.

**Hit ratio**

Ukuran keberhasilan cache adalah **hit ratio**: berapa persen permintaan yang bisa dilayani cache tanpa perlu ke memori utama.

- **Hit** — data yang dicari **ada** di cache. Cepat.
- **Miss** — data **tidak ada**, harus diambil dari memori utama. Lambat.

Waktu akses rata-rata dihitung: **(hit ratio × waktu cache) + (miss ratio × waktu memori)**. Karena selisih waktu cache dan memori sangat besar, **kenaikan hit ratio sedikit saja berpengaruh besar** pada kecepatan keseluruhan.

**Cache bekerja per blok, bukan per byte**

Saat terjadi miss, cache **tidak** mengambil satu byte yang diminta saja. Ia mengambil **satu blok utuh** yang memuat byte itu. Ini langsung memanfaatkan lokalitas spasial: kalau kamu butuh elemen array ke-0, kemungkinan besar sebentar lagi kamu butuh elemen ke-1 sampai ke-7, dan semuanya sudah ikut terbawa.

**Enam elemen rancangan cache**

Slide kuliah menyebutnya sebagai unsur yang harus ditentukan saat merancang cache:

- **Kapasitas** — seberapa besar
- **Ukuran blok** — seberapa besar satuan yang dipindahkan
- **Pemetaan** — pemetaan langsung, asosiatif, atau asosiatif set
- **Algoritma penggantian** — LRU, FIFO, LFU, atau acak
- **Write policy** — write through, write back, atau write once
- **Jumlah cache** — satu atau dua tingkat; *unified* atau *split*

**Kapasitas: lebih besar tidak selalu lebih baik**

Ini bagian yang paling berlawanan dengan dugaan, dan sering ditanyakan.

**Makin besar kapasitas cache, makin lambat operasi cache itu sendiri**, karena mencari di antara lebih banyak saluran butuh rangkaian yang lebih rumit. Ditambah lagi harganya sangat mahal.

Slide kuliah memberi dua contoh nyata:

- **AMD K5 dan K6** memakai cache besar 1 MB, tetapi kinerjanya **tidak bagus**.
- **Intel Celeron** (sekitar 1998) dikeluarkan **tanpa cache** demi harga murah, dan kinerjanya **sangat buruk**, terutama untuk operasi data besar, floating point, dan 3D.

Sejumlah penelitian menganjurkan ukuran cache antara **1 KB dan 512 KB** sebagai yang lebih optimum [STA96].

**Ukuran blok** juga tidak punya nilai optimum pasti. Hubungannya dengan hit ratio sangat rumit dan bergantung pada karakteristik lokalitas programnya. Ukuran antara **4 hingga 8 satuan** yang dapat dialamati dianggap cukup mendekati optimum [STA96].

**Waktu akses rata-rata**

Hit ratio baru berarti kalau diubah menjadi waktu:

\`rata-rata = waktu hit + miss rate × hukuman miss\`

Misalkan waktu hit 1 ns dan hukuman miss 100 ns.

- Miss rate 5 persen: 1 + 0,05 × 100 = **6 ns**
- Miss rate 3 persen: 1 + 0,03 × 100 = **4 ns**

Hit ratio-nya hanya naik dari 95 ke 97 persen, tetapi waktunya turun sepertiga. Pada cache, dua persen terakhir justru yang paling berharga.

Miss dibagi menjadi tiga: **compulsory** (pertama kali diakses), **capacity** (cache-nya tidak muat), dan **conflict** (berebut tempat yang sama).
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Waktu akses rata-rata = (hit x waktu_cache) + (miss x waktu_memori)\n\nwaktu_cache  = 4      # detak\nwaktu_memori = 200    # detak\n\nfor hit in [0.50, 0.80, 0.90, 0.95, 0.99]:\n    miss = 1 - hit\n    rata = hit * waktu_cache + miss * waktu_memori\n    print("hit " + str(int(hit*100)) + "%  ->  " +\n          format(rata, ".1f") + " detak")',
      penjelasan: `
Jalankan angkanya dan perhatikan betapa **tidak seimbang** pengaruhnya.

Pada hit ratio 50%, waktu rata-ratanya sekitar 102 detak — hampir sama buruknya dengan tidak punya cache sama sekali. Pada 99%, waktunya turun menjadi sekitar 6 detak.

Yang menarik: **naik dari 90% ke 95% memangkas waktu jauh lebih banyak daripada naik dari 50% ke 55%**, meski kenaikan hit ratio-nya sama-sama 5 poin. Sebabnya, yang menentukan waktu total adalah **miss**, dan yang terjadi pada 90% ke 95% adalah miss-nya **berkurang separuh**, dari 10% menjadi 5%.

Ini pelajaran yang berlaku jauh di luar mata kuliah ini: kalau satu kejadian jauh lebih mahal daripada yang lain, **yang perlu kamu kejar adalah mengurangi jumlah kejadian mahal itu**, bukan mempercepat yang murah.

Terapannya langsung: mempercepat cache dari 4 detak menjadi 3 detak hampir tidak terasa. Menaikkan hit ratio dari 90% ke 95% terasa sekali. Karena itu perancang prosesor lebih banyak menghabiskan usaha pada **pemetaan dan algoritma penggantian** daripada pada kecepatan cache-nya sendiri.

Cara berpikir yang sama nanti kamu pakai lagi di Basis Data — di sana yang mahal adalah akses disk, dan seluruh gunanya indeks adalah mengurangi jumlah akses itu.
`
    },
    {
      bahasa: 'python',
      kode: '# Lokalitas spasial: kenapa cache mengambil satu BLOK, bukan satu byte\n\n# Akses berurutan -> ramah cache\ntotal = 0\nfor i in range(1000):\n    total = total + array[i]      # 1 miss, lalu 7 hit, berulang\n\n# Akses melompat-lompat -> memusnahkan cache\ntotal = 0\nfor i in range(0, 1000, 64):\n    total = total + array[i]      # hampir SELALU miss',
      penjelasan: `
Dua perulangan ini sama-sama menjumlahkan isi array, tetapi kecepatannya bisa berbeda **berkali-kali lipat**. Bedanya bukan pada jumlah operasi, melainkan pada **pola aksesnya**.

Pada perulangan pertama, saat \`array[0]\` diminta dan ternyata miss, cache **tidak mengambil satu elemen saja**. Ia mengambil **satu blok utuh** yang memuat elemen 0 sampai 7. Akibatnya tujuh akses berikutnya semuanya **hit** — gratis. Pola ini berulang, dan hit ratio-nya mendekati 87%.

Pada perulangan kedua, langkahnya 64 sehingga **setiap akses jatuh di blok yang berbeda**. Tiap akses berarti satu miss, dan tiap miss menyeret satu blok utuh dari memori — padahal yang dipakai cuma satu elemen dari blok itu. Sisanya terbuang percuma.

Inilah wujud nyata **lokalitas spasial**, dan ini punya akibat langsung pada cara kamu menulis program.

Contoh yang paling sering ditemui adalah **menelusuri matriks**. Menelusuri baris demi baris jauh lebih cepat daripada kolom demi kolom, karena di memori, matriks disimpan baris demi baris secara berurutan. Menelusuri per kolom berarti melompat sejauh satu baris penuh pada setiap langkah — persis pola perulangan kedua.

Perbedaannya bisa mencapai lima sampai sepuluh kali lipat pada matriks besar, **tanpa mengubah satu pun operasi yang dikerjakan**. Kamu akan bertemu lagi dengan hal ini di topik Array dan di Struktur Data, ketika membandingkan array dengan linked list: array menang bukan karena operasinya lebih sedikit, melainkan karena letaknya berurutan sehingga ramah cache.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Menirukan cache sederhana, lalu mengukur hit ratio
# ============================================

UKURAN_BLOK = 8         # 8 elemen per blok
JUMLAH_SALURAN = 16     # kapasitas cache: 16 blok

class CacheSederhana:
    def __init__(self):
        self.saluran = {}       # nomor_blok -> True
        self.hit = 0
        self.miss = 0

    def akses(self, alamat):
        blok = alamat // UKURAN_BLOK

        if blok in self.saluran:
            self.hit = self.hit + 1
            return "HIT"

        self.miss = self.miss + 1
        # Miss -> ambil SATU BLOK UTUH, bukan satu elemen
        if len(self.saluran) >= JUMLAH_SALURAN:
            self.saluran.pop(next(iter(self.saluran)))   # buang yang tertua
        self.saluran[blok] = True
        return "MISS"

    def ratio(self):
        total = self.hit + self.miss
        return self.hit / total if total else 0


def uji(nama, alamat_list):
    c = CacheSederhana()
    for a in alamat_list:
        c.akses(a)
    print(nama.ljust(28) +
          "hit " + str(c.hit).rjust(4) +
          "   miss " + str(c.miss).rjust(4) +
          "   hit ratio " + format(c.ratio() * 100, "5.1f") + "%")


# ---------- Berurutan: ramah lokalitas spasial ----------
uji("akses berurutan", list(range(1000)))

# ---------- Melompat 64: tiap akses blok berbeda ----------
uji("akses melompat 64", list(range(0, 1000, 64)))

# ---------- Berulang di wilayah sempit: lokalitas temporal ----------
uji("perulangan di 64 elemen", [i % 64 for i in range(1000)])

# ---------- Acak: cache hampir tak menolong ----------
import random
random.seed(42)
uji("akses acak", [random.randint(0, 100000) for _ in range(1000)])


# ============================================
# Pengaruh hit ratio pada waktu akses rata-rata
# ============================================

waktu_cache = 4
waktu_memori = 200

print("")
print("hit ratio   waktu rata-rata   dibanding tanpa cache")
for hit in [0.50, 0.80, 0.90, 0.95, 0.99]:
    rata = hit * waktu_cache + (1 - hit) * waktu_memori
    print(format(hit * 100, "6.0f") + "%" +
          format(rata, "14.1f") + " detak" +
          format(waktu_memori / rata, "13.1f") + "x lebih cepat")

# Perhatikan: 90% -> 95% memangkas waktu jauh lebih banyak
# daripada 50% -> 55%, karena MISS-nya yang berkurang separuh.`
  },

  output: `akses berurutan             hit  875   miss  125   hit ratio  87.5%
akses melompat 64           hit    0   miss   16   hit ratio   0.0%
perulangan di 64 elemen     hit  992   miss    8   hit ratio  99.2%
akses acak                  hit    2   miss  998   hit ratio   0.2%

hit ratio   waktu rata-rata   dibanding tanpa cache
    50%         102.0 detak          2.0x lebih cepat
    80%          43.2 detak          4.6x lebih cepat
    90%          23.6 detak          8.5x lebih cepat
    95%          13.8 detak         14.5x lebih cepat
    99%           6.0 detak         33.6x lebih cepat`,

  proyek: [
    {
      nama: 'Matriks yang sama, dua puluh dua kali lebih lambat (percobaan di laptopku)',
      isi: `Aku menjumlahkan matriks 8192 × 8192 dengan dua cara. Isinya sama, jumlah operasinya sama, hanya urutan dua \`for\` yang ditukar:

| Cara membaca | Waktu |
|---|---|
| per baris | sekitar 31 ms |
| per kolom | sekitar 700 ms |

Bahasa C menyimpan matriks baris demi baris. Membaca per kolom berarti melompat 32 KB setiap langkah, sehingga satu blok dibawa dari memori hanya untuk dipakai **satu** angkanya.`
    },
    {
      nama: 'Mengukur jarak ke setiap rak (percobaan di laptopku)',
      isi: `Aku mengukur waktu satu akses acak untuk data yang makin besar:

| Ukuran data | Waktu per akses |
|---|---|
| 16 KB | 1,0 ns |
| 256 KB | 3,5 ns |
| 4 MB | 15 ns |
| 64 MB | 82 ns |

Undakannya mengikuti isi prosesor i5-10500H: cache L1 per inti 32 KB, L2 256 KB, dan L3 bersama 12 MB. Setelah melewati semuanya, setiap akses menempuh perjalanan ke RAM, sekitar **80 kali** lebih lama daripada dari L1.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira cache yang lebih besar selalu memberi kinerja lebih baik.',
      kenapa: 'Makin besar kapasitas cache, makin lambat operasi pencarian di dalamnya, karena harus menyisir lebih banyak saluran dengan rangkaian yang lebih rumit. Slide kuliah mencontohkan AMD K5 dan K6 yang memakai cache 1 MB tetapi kinerjanya tidak bagus. Penelitian menganjurkan rentang 1 KB sampai 512 KB sebagai lebih optimum.',
      benar: 'Perlakukan kapasitas sebagai pertukaran, bukan makin besar makin baik. Sebutkan bahwa ada titik optimum, dan cache yang terlalu besar memperlambat dirinya sendiri.'
    },
    {
      salah: 'Mengira cache mengambil tepat satu byte atau satu kata yang diminta saat terjadi miss.',
      kenapa: 'Cache selalu memindahkan satu blok utuh. Salah paham ini membuat prinsip lokalitas spasial jadi tidak masuk akal, dan membuat orang tidak mengerti kenapa akses berurutan jauh lebih cepat daripada akses melompat, padahal jumlah datanya sama.',
      benar: 'Ingat bahwa satuan pemindahan cache adalah blok. Satu miss membawa seluruh blok, sehingga akses berikutnya di blok yang sama menjadi hit.'
    },
    {
      salah: 'Menganggap hit ratio 90 persen sudah sangat baik sehingga tidak perlu diperbaiki lagi.',
      kenapa: 'Yang menentukan waktu total adalah miss, dan pada 90 persen masih ada 10 persen akses yang memakan ratusan detak. Menaikkannya ke 95 persen memangkas miss menjadi separuh, dan waktu rata-ratanya turun hampir dua kali lipat. Angka persentase yang terdengar tinggi menyembunyikan besarnya sisa biaya.',
      benar: 'Hitung waktu akses rata-ratanya, jangan menilai dari persentase saja. Perhatikan bahwa yang perlu dikejar adalah pengurangan miss, bukan percepatan hit.'
    },
    {
      salah: 'Mengira cache selalu menolong, apa pun pola akses programnya.',
      kenapa: 'Cache hanya berhasil kalau program memenuhi prinsip lokalitas. Pada akses yang benar-benar acak di wilayah yang jauh lebih besar daripada cache, hampir semua akses menjadi miss dan cache justru menambah pekerjaan tanpa manfaat. Percobaan akses acak di contoh kode menunjukkan hit ratio yang mendekati nol.',
      benar: 'Kaitkan keberhasilan cache dengan lokalitas temporal dan spasial. Kalau pola aksesnya tidak punya lokalitas, cache tidak bisa menolong.'
    },
    {
      salah: 'Menelusuri matriks kolom demi kolom karena dianggap sama saja dengan baris demi baris.',
      kenapa: 'Matriks disimpan di memori baris demi baris secara berurutan, sehingga menelusuri per kolom berarti melompat sejauh satu baris penuh pada tiap langkah. Setiap akses jatuh di blok berbeda dan hampir selalu miss. Perbedaannya bisa lima sampai sepuluh kali lipat, padahal operasi yang dikerjakan sama persis.',
      benar: 'Telusuri mengikuti tata letaknya di memori, yaitu baris demi baris untuk bahasa seperti C, C++, Java, dan Python.'
    }
  ],

  analogi: `Bayangkan kamu mengerjakan tugas di perpustakaan.

**Register** adalah **buku yang sedang terbuka di depanmu**. Cuma muat dua tiga buku, tapi tinggal lihat.

**Cache** adalah **tumpukan di meja**. Muat belasan buku, tinggal julurkan tangan.

**Memori utama** adalah **rak di ruangan itu**. Muat ribuan, tapi harus berdiri dan berjalan.

**Disk** adalah **gudang di gedung sebelah**. Muat segalanya, tapi butuh setengah jam pulang pergi.

Kenapa susunan ini bekerja? Karena **kamu tidak membaca ribuan buku secara acak**. Kamu membolak-balik beberapa buku yang sama berulang kali — itu **lokalitas temporal**. Dan buku yang kamu butuhkan biasanya bertetangga di rak yang sama — itu **lokalitas spasial**.

Karena itulah, saat kamu berjalan ke rak untuk satu buku, kamu **membawa pulang seluruh jajaran buku di sekitarnya sekalian**. Itulah kenapa cache mengambil satu blok, bukan satu byte.

Sekarang bagian yang berlawanan dengan dugaan: **kenapa meja yang terlalu besar justru memperlambat?** Karena kalau mejamu selebar lapangan dan ditumpuki lima ratus buku, mencari satu judul di atasnya bisa lebih lama daripada berjalan ke rak. Meja yang berguna adalah meja yang **cukup kecil untuk disapu sekali pandang**.

Dan kalau tugasmu menuntut membuka buku yang letaknya berjauhan secara acak — satu di rak A, berikutnya di rak Z — maka meja seluas apa pun tidak menolong. Kamu tetap berjalan setiap kali. Itulah program tanpa lokalitas.`,

  latihan: [
    'Jelaskan tiga sifat memori yang saling bertentangan, dan bagaimana hierarki memori menyiasatinya.',
    'Sebuah cache punya waktu akses 5 detak dan memori utama 250 detak. Hitung waktu akses rata-rata untuk hit ratio 85 persen dan 95 persen, lalu jelaskan kenapa selisihnya sebesar itu.',
    'Jelaskan perbedaan lokalitas temporal dan lokalitas spasial, beri satu contoh kode untuk masing-masing.',
    'Sebutkan enam elemen rancangan cache beserta pilihan yang tersedia untuk masing-masing.',
    'Jelaskan kenapa cache berkapasitas 1 MB bisa memberi kinerja lebih buruk daripada cache 256 KB. Sebutkan contoh prosesor nyata yang disebut di materi.',
    'Tulis dua perulangan yang menjumlahkan seluruh elemen matriks 1000x1000, satu per baris dan satu per kolom. Jelaskan mana yang lebih cepat dan kenapa, tanpa menyebut jumlah operasi.'
  ],
  kunci: [
    {
      petunjuk: 'Tiga sifatnya kecepatan, kapasitas, dan harga.',
      jawab: `Tiga sifat yang bertentangan:

1. Makin **cepat**, makin **mahal** per bit.
2. Makin **besar**, makin **lambat** aksesnya.
3. Makin **besar**, makin **murah** per bit.

Jadi tidak ada memori yang cepat, besar, dan murah sekaligus.

**Hierarki memori** menyiasatinya dengan memakai beberapa jenis sekaligus. Yang cepat dan kecil berada di dekat CPU, yang besar dan murah berada jauh. Karena program cenderung memakai data yang itu-itu saja, sebagian besar akses dilayani oleh yang cepat.

Hasil akhirnya terasa **secepat** cache dan **sebesar** memori utama, dengan harga yang mendekati memori utama.`
    },
    {
      petunjuk: 'Pakai rumus (hit × waktu cache) + (miss × waktu memori).',
      jawab: `- **85 persen**: 0,85 × 5 + 0,15 × 250 = 4,25 + 37,5 = **41,75 detak**
- **95 persen**: 0,95 × 5 + 0,05 × 250 = 4,75 + 12,5 = **17,25 detak**

Hit ratio naik 10 poin, tetapi aksesnya 2,4 kali lebih cepat.

Sebabnya: hampir seluruh waktunya habis untuk yang **meleset**. Dari 85 ke 95 persen, yang meleset turun dari 15 menjadi 5 persen, yaitu **sepertiganya**. Jadi lihat angka miss-nya, bukan hit-nya.`
    },
    {
      petunjuk: 'Temporal: hal yang sama dipakai lagi. Spasial: tetangganya dipakai sesudahnya.',
      jawab: `**Temporal**, data yang baru dipakai akan dipakai lagi:

\`for (i = 0; i < n; i++) jumlah = jumlah + 1;\`

Variabel \`jumlah\` dan \`i\` disentuh di setiap putaran.

**Spasial**, data yang bersebelahan akan dipakai berikutnya:

\`for (i = 0; i < n; i++) total = total + a[i];\`

Setelah \`a[0]\`, yang dipakai \`a[1]\`, lalu \`a[2]\`, semuanya bersebelahan di memori.

Cache memanfaatkan keduanya: menyimpan yang baru dipakai (temporal), dan mengambil satu blok utuh sekaligus (spasial).

Instruksi programnya sendiri juga punya kedua sifat itu. Isi perulangan dijalankan berkali-kali, dan instruksinya berurutan.`
    },
    {
      petunjuk: 'Mulai dari yang paling mudah diingat: ukuran, lalu letak, lalu siapa yang dibuang.',
      jawab: `| Elemen | Pilihannya |
|---|---|
| Kapasitas | seberapa besar |
| Ukuran blok | seberapa besar satuan yang dipindahkan |
| Pemetaan | langsung, asosiatif, asosiatif set |
| Algoritma penggantian | LRU, FIFO, LFU, acak |
| Write policy | write through, write back, write once |
| Jumlah cache | satu atau beberapa tingkat; unified atau split |

Pilihannya saling memengaruhi. Kalau pemetaannya langsung, misalnya, algoritma penggantian tidak diperlukan sama sekali.`
    },
    {
      petunjuk: 'Apa yang ikut melambat kalau cache-nya diperbesar?',
      jawab: `Makin besar cache, makin banyak yang harus diperiksa untuk menjawab satu permintaan. Rangkaiannya lebih panjang, sehingga **setiap hit** menjadi lebih lambat.

Contoh hitungannya, dengan memori 200 detak:

| Cache | Waktu hit | Hit ratio | Rata-rata |
|---|---|---|---|
| 256 KB | 4 detak | 95 persen | 13,8 detak |
| 1 MB | 12 detak | 96 persen | 19,5 detak |

Tambahan satu persen hit ratio tidak cukup untuk menutup waktu hit yang tiga kali lebih lama.

Contoh di materi: **AMD K5 dan K6** dengan cache 1 MB tetapi kinerjanya tidak bagus.

Jalan keluarnya adalah cache **bertingkat**: L1 kecil dan sangat cepat, L2 dan L3 lebih besar dan lebih lambat.`
    },
    {
      petunjuk: 'Di C, satu baris matriks tersimpan berurutan di memori. Apa yang terjadi kalau kamu melompat antar-baris?',
      jawab: `**Per baris:** \`for (i...) for (j...) total += m[i][j];\`

**Per kolom:** \`for (j...) for (i...) total += m[i][j];\`

**Per baris lebih cepat.** Di C, elemen \`m[i][0]\`, \`m[i][1]\`, \`m[i][2]\` bersebelahan di memori. Sekali meleset, satu blok 64 byte ikut terbawa. Kalau elemennya \`int\` 4 byte, 15 elemen berikutnya sudah tersedia di cache.

Per kolom, setiap langkah melompat sejauh satu baris, yaitu 4.000 byte. Blok yang terbawa hanya terpakai satu elemen. Saat elemen sebelahnya dibutuhkan, bloknya mungkin sudah tergusur.

Banyaknya penjumlahan sama persis. Yang berbeda hanya **urutan menyentuh memorinya**.

Di Fortran keadaannya terbalik, karena matriksnya disimpan per kolom. Pada daftar Python bedanya juga lebih kecil, sebab yang bersebelahan cuma penunjuknya.`
    }
  ]
});

TOPICS.push({
  id: 'orkom-pemetaan-cache',
  judul: 'Pemetaan Cache & Kebijakan Penulisan',
  kategori: 'orkom',
  tag: ['pemetaan langsung', 'asosiatif', 'asosiatif set', 'LRU', 'FIFO', 'write back', 'write through'],
  ringkas: 'Tiga cara menentukan blok memori boleh menempati saluran cache mana, lengkap dengan rumusnya.',

  fungsi: `**Memahami bagaimana cache memutuskan data mana disimpan di mana — dan kenapa kadang ia meleset padahal datanya sedikit.**

Ini menjelaskan gejala yang membingungkan: program yang tiba-tiba lambat hanya karena ukuran arraynya diubah dari 1024 menjadi 1023, atau sebaliknya.

Terpakai di:

- **Menjelaskan kinerja yang aneh** yang tidak bisa dijelaskan Big-O
- **Memilih ukuran struktur data** — menghindari ukuran yang kelipatan besar dua
- **Memahami padding** pada struct — kenapa kompiler menambahkan byte kosong
- **Pemrograman multi-inti** — *false sharing* terjadi karena dua inti memperebutkan satu baris cache

Tiga cara pemetaan yang perlu dikenali: **direct mapped** yang paling sederhana tetapi paling mudah bentrok, **fully associative** yang paling fleksibel tetapi mahal, dan **set associative** yang dipakai hampir semua prosesor nyata sebagai jalan tengah.`,

  feynman: {
    inti: `Bayangkan parkiran motor dengan aturan: **dua angka terakhir plat** menentukan barismu. Mencari motor jadi cepat, karena cukup lihat satu baris. Tetapi kalau hari itu semua yang datang berakhiran 25, mereka berebut baris yang sama sementara baris lain kosong.

Itulah pemetaan cache. **Langsung**: satu tempat pasti. **Asosiatif penuh**: bebas di mana saja, tetapi mencarinya lama. **Asosiatif set**: barisnya ditentukan, tetapi setiap baris punya beberapa slot. Pilihan terakhir ini yang dipakai hampir semua prosesor.`,
    istilah: [
      { awam: 'satu tempat pasti', teknis: 'pemetaan langsung (direct mapped)' },
      { awam: 'bebas di mana saja', teknis: 'asosiatif penuh' },
      { awam: 'baris ditentukan, slotnya bebas', teknis: 'asosiatif set (k-way)' },
      { awam: 'berebut baris padahal yang lain kosong', teknis: 'conflict miss' },
      { awam: 'menulis ke meja saja, ke rak belakangan', teknis: 'write-back' }
    ],
    uji: [
      'Kenapa data yang jauh lebih kecil dari cache bisa tetap mengalami miss?',
      'Berapa jumlah set pada cache 32 KB, 8-way, blok 64 byte?',
      'Apa kelebihan dan risiko write-back dibanding write-through?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menghitung ke slot mana sebuah alamat dipetakan, dan sudah membuktikan sendiri bahwa ukuran array tertentu bisa membuat program jauh lebih lambat.`,
    alat: [
      'C++ dengan g++',
      'Kertas untuk hitungan alamat'
    ],
    langkah: [
      { judul: 'Hitung pembagian alamat dengan tangan',
        isi: `Untuk cache direct mapped dengan 64 baris berukuran 64 byte:

- **offset** — 6 bit terakhir, menunjuk byte di dalam baris
- **index** — 6 bit berikutnya, menunjuk baris cache mana
- **tag** — sisanya, disimpan untuk memastikan datanya benar

Ambil alamat \`0x1A2B3C40\` dan hitung ketiganya. Lalu ambil alamat lain yang **index-nya sama** — itulah yang akan saling menendang.` },
      { judul: 'Bandingkan ketiga pemetaan',
        isi: `- **Direct mapped** — tiap blok memori punya **tepat satu** slot. Cepat dicari, tetapi dua data yang berbeda bisa terus bergantian menendang
- **Fully associative** — boleh di slot mana saja. Tidak pernah bentrok, tetapi mencarinya mahal
- **Set associative** — kompromi: beberapa slot per set. Yang dipakai prosesor nyata, biasanya 4-way sampai 16-way` },
      { judul: 'Buktikan konflik cache dengan percobaan',
        isi: `Jumlahkan array dengan lompatan tetap. Coba beberapa besaran lompatan: 1, 16, 64, 256, 1024, 4096 elemen.

Ukur waktu per akses untuk masing-masing.

Kamu akan menemukan lompatan tertentu yang **jauh lebih lambat** — itulah yang menyebabkan semua aksesnya jatuh ke set cache yang sama.` },
      { judul: 'Coba trik padding',
        isi: `Buat matriks berukuran 1024 kali 1024 dan jumlahkan kolom demi kolom. Ukur waktunya.

Lalu ubah lebarnya menjadi **1025** — satu elemen lebih — dan ukur lagi.

Sering kali yang **lebih besar justru lebih cepat**, karena barisnya tidak lagi jatuh ke set cache yang sama. Ini terlihat berlawanan dengan akal sampai kamu memahami pemetaannya.` },
      { judul: 'Bandingkan write-through dan write-back',
        isi: `- **Write-through** — setiap penulisan langsung diteruskan ke memori. Sederhana dan selalu sinkron, tetapi lambat
- **Write-back** — penulisan hanya ke cache, ditandai kotor, dan diteruskan saat baris itu digusur. Jauh lebih cepat, tetapi memori sempat tidak sinkron

Hampir semua prosesor modern memakai write-back, dan itu sebabnya sistem multi-inti butuh protokol koherensi.` },
      { judul: 'Lihat padding pada struct',
        isi: `Buat struct berisi \`char\`, \`int\`, dan \`char\` lalu cetak \`sizeof\`-nya. Hasilnya lebih besar dari jumlah anggotanya.

Susun ulang menjadi \`int\`, \`char\`, \`char\` dan cetak lagi. Sering kali lebih kecil.

Kompiler menambahkan **padding** agar setiap anggota jatuh di alamat yang selaras — dan urutan penulisan anggotanya berpengaruh pada besar pemborosannya.` }
    ],
    cek: [
      'Kamu bisa membagi sebuah alamat menjadi tag, index, dan offset dengan benar',
      'Kamu menemukan besaran lompatan yang membuat aksesnya jauh lebih lambat',
      'Mengubah ukuran struct dengan menyusun ulang anggotanya mengubah hasil sizeof'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
Cache berkapasitas jauh lebih kecil daripada memori utama. Karena itu harus ada **aturan blok mana boleh diletakkan di saluran cache mana**. Itulah pemetaan, dan ada **tiga metode**.

**1. Pemetaan Langsung (Direct Mapping)**

Teknik paling sederhana: satu blok memori utama hanya boleh dipetakan ke **satu saluran cache tertentu saja**.

Rumusnya:

**i = j modulo m**, dengan **m = 2^r**

- **i** = nomor saluran cache
- **j** = nomor blok memori utama
- **m** = jumlah saluran yang terdapat dalam cache

Alamat memori dibagi menjadi tiga bagian: **tag**, **line**, dan **word**.

Kelebihannya sederhana dan murah. Kekurangannya fatal: kalau program mengakses dua blok yang **kebetulan dipetakan ke saluran yang sama** secara bergantian, keduanya saling mengusir terus-menerus. Hit ratio anjlok meski cache-nya masih kosong di tempat lain. Gejala ini disebut **thrashing**.

**2. Pemetaan Asosiatif (Associative Mapping)**

Dibuat untuk mengatasi kekurangan pemetaan langsung. **Tiap blok memori utama dapat dimuat ke sembarang saluran cache.**

Alamat memori ditafsirkan hanya dalam dua bagian: **tag** dan **word**. Tag secara unik mengidentifikasi sebuah blok memori utama. Untuk mengetahui apakah suatu blok ada di cache, kontrol logika **memeriksa setiap tag saluran cache**.

- **Kelebihan** — fleksibel menempatkan blok, sehingga algoritma penggantian bisa dirancang untuk memaksimalkan hit ratio. Kelemahan pemetaan langsung hilang.
- **Kekurangan** — kompleksitas rangkaian tinggi, sehingga **mahal secara ekonomi**. Memeriksa semua tag sekaligus butuh pembanding sebanyak jumlah saluran.

**3. Pemetaan Asosiatif Set (Set Associative Mapping)**

Menggabungkan kelebihan keduanya. Cache dibagi menjadi **set-set**, dan **tiap blok boleh menempati sembarang saluran di dalam set yang ditentukan**.

Rumusnya:

**m = v × k** dan **i = j modulo v**, dengan **v = 2^d**

- **i** = nomor set cache
- **j** = nomor blok memori utama
- **v** = jumlah set
- **k** = jumlah saluran per set
- **m** = jumlah saluran seluruhnya

Alamat ditafsirkan dalam tiga bagian: **tag**, **set**, dan **word**.

Kalau **k = 1**, ini menjadi pemetaan langsung. Kalau **v = 1**, ini menjadi pemetaan asosiatif penuh. Jadi kedua metode sebelumnya sebenarnya **kasus khusus** dari yang ini. Nilai k yang lazim adalah 2, 4, atau 8, dan disebut *2-way*, *4-way*, *8-way set associative*.

**Algoritma penggantian**

Saat cache penuh dan ada blok baru masuk, blok lama mana yang dibuang?

- **LRU** (*Least Recently Used*) — buang yang paling lama tidak dipakai. Paling banyak dipakai karena paling sesuai dengan lokalitas temporal.
- **FIFO** (*First In First Out*) — buang yang paling lama berada di cache.
- **LFU** (*Least Frequently Used*) — buang yang paling jarang dipakai.
- **Random** — buang sembarang. Ternyata hasilnya tidak jauh lebih buruk, dan rangkaiannya paling sederhana.

Perhatikan: **pemetaan langsung tidak memerlukan algoritma penggantian sama sekali**, karena tidak ada pilihan — satu blok hanya punya satu tempat yang mungkin.

**Write policy**

Kalau isi cache diubah, kapan memori utama ikut diperbarui?

- **Write through** — setiap penulisan langsung diteruskan ke memori utama. Sederhana dan selalu konsisten, tetapi lalu lintas ke memori tinggi sehingga lambat.
- **Write back** — penulisan hanya di cache, ditandai dengan bit *dirty*. Memori baru diperbarui saat blok itu digusur. Jauh lebih cepat, tetapi selama itu isi memori **kedaluwarsa**, yang menjadi masalah kalau ada perangkat lain seperti modul I/O atau prosesor lain yang membacanya.
- **Write once** — dipakai pada sistem multiprosesor untuk mengatur cache yang lebih dari satu.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Pemetaan langsung:  i = j modulo m\n\nm = 8          # jumlah saluran cache\n\nfor j in [0, 1, 7, 8, 9, 16, 17]:\n    i = j % m\n    print("blok " + str(j).rjust(3) + "  ->  saluran " + str(i))\n\n# blok  0 dan  8 dan 16  -> saluran 0  (SALING MENGUSIR)\n# blok  1 dan  9 dan 17  -> saluran 1',
      penjelasan: `
Rumus \`i = j modulo m\` inilah yang harus kamu kuasai, karena hampir selalu keluar di ujian dalam bentuk soal hitungan.

Cara membacanya: **blok memori nomor j hanya boleh menempati saluran cache nomor i**, dan tidak ada tempat lain yang mungkin.

Perhatikan pola yang muncul di keluaran. Dengan 8 saluran, blok 0, 8, 16, 24, dan seterusnya **semuanya berebut saluran 0**. Slide kuliah menuliskannya sebagai tabel: saluran 0 diperebutkan blok 0, m, 2m, dan seterusnya; saluran 1 diperebutkan blok 1, m+1, 2m+1, dan seterusnya.

Di sinilah kelemahan fatalnya. Bayangkan program yang bergantian mengakses blok 0 dan blok 8:

- Akses blok 0 → miss, blok 0 masuk saluran 0
- Akses blok 8 → miss, blok 8 **mengusir** blok 0 dari saluran 0
- Akses blok 0 lagi → miss, blok 0 mengusir blok 8
- Dan seterusnya, selamanya

Hit ratio-nya **nol persen**, padahal tujuh saluran lain menganggur kosong. Gejala ini disebut **thrashing**, dan ia bukan kejadian langka — array besar yang ukurannya kebetulan kelipatan ukuran cache sangat mudah memicunya.

Kenapa \`m\` harus **pangkat dua**? Karena kalau m = 2^r, operasi modulo bisa dikerjakan hanya dengan **mengambil r bit terendah** dari nomor blok. Tidak perlu rangkaian pembagi sama sekali — cukup memilih kabel yang tepat. Inilah sebabnya semua ukuran cache selalu pangkat dua, dan kenapa slide menuliskan syarat **m = 2^r** secara khusus.
`
    },
    {
      bahasa: 'python',
      kode: '# Asosiatif set:  m = v x k,  i = j modulo v\n\nk = 2          # 2 saluran per set -> "2-way"\nv = 4          # jumlah set\nm = v * k      # 8 saluran seluruhnya\n\nfor j in [0, 1, 4, 5, 8]:\n    i = j % v\n    print("blok " + str(j).rjust(2) + "  ->  set " + str(i) +\n          "  (boleh di salah satu dari " + str(k) + " saluran)")\n\n# blok 0, 4, 8 -> set 0, tapi set 0 muat DUA blok sekaligus\n# -> tidak saling mengusir seperti pemetaan langsung',
      penjelasan: `
Perhatikan perbedaan penting dari rumus sebelumnya: **modulonya terhadap \`v\` (jumlah set), bukan terhadap \`m\` (jumlah saluran)**. Ini sering tertukar di ujian.

Dengan \`v = 4\` dan \`k = 2\`, blok 0, 4, dan 8 sama-sama diarahkan ke **set 0**. Bedanya dengan pemetaan langsung: set 0 punya **dua saluran**, sehingga **dua blok bisa tinggal bersama di sana**.

Jadi masalah thrashing tadi langsung teratasi. Program yang bergantian mengakses blok 0 dan blok 4 kini bisa menyimpan **keduanya sekaligus** di set 0, dan hit ratio-nya melonjak dari nol menjadi hampir sempurna.

Sekarang lihat kenapa metode ini disebut menggabungkan kelebihan keduanya:

- Dari **pemetaan langsung**, ia mewarisi pencarian yang cepat. Untuk mencari sebuah blok, kontrol logika cukup memeriksa **k tag** di dalam satu set, bukan seluruh saluran cache. Dengan k = 2, cuma dua pembanding.
- Dari **pemetaan asosiatif**, ia mewarisi kelenturan. Blok punya lebih dari satu tempat yang mungkin, sehingga algoritma penggantian punya pilihan.

Kedua metode lain sebenarnya **kasus khusus** dari yang ini, dan ini layak diingat:

- \`k = 1\` → tiap set cuma satu saluran → **pemetaan langsung**
- \`v = 1\` → seluruh cache satu set → **asosiatif penuh**

Prosesor nyata hampir selalu memakai set asosiatif dengan k bernilai 2, 4, 8, atau 16. Menambah k terus-menerus memberi hasil yang makin sedikit sementara biayanya terus naik — di atas 8-way, perbaikan hit ratio-nya sudah nyaris tidak terasa.
`
    },
    {
      bahasa: 'python',
      kode: '# Write through: tulis ke cache DAN memori sekaligus\ndef tulis_through(cache, memori, alamat, nilai):\n    cache[alamat] = nilai\n    memori[alamat] = nilai        # selalu konsisten, tapi lambat\n\n# Write back: tulis ke cache saja, tandai kotor\ndef tulis_back(cache, dirty, alamat, nilai):\n    cache[alamat] = nilai\n    dirty[alamat] = True          # memori BELUM diperbarui\n\ndef gusur(cache, dirty, memori, alamat):\n    if dirty.get(alamat):\n        memori[alamat] = cache[alamat]   # baru ditulis saat digusur\n        dirty[alamat] = False',
      penjelasan: `
Pilihan antara keduanya adalah pertukaran klasik: **kesederhanaan lawan kecepatan**.

**Write through** menulis ke dua tempat setiap kali. Memori utama **selalu benar**, sehingga tidak ada kerumitan sama sekali. Harganya: setiap penulisan menanggung biaya penuh akses memori, ratusan detak. Pada program yang banyak menulis, ini sangat mahal.

**Write back** hanya menulis ke cache, lalu menandai bloknya sebagai **dirty**. Memori baru diperbarui **saat blok itu digusur**. Untungnya besar: variabel yang ditulis seribu kali di dalam perulangan hanya sekali menyentuh memori, bukan seribu kali.

Kerugiannya juga jelas: selama blok masih dirty, **isi memori utama kedaluwarsa**. Selama cuma CPU itu yang mengakses, tidak masalah. Persoalan muncul kalau ada pihak lain yang membaca memori langsung:

- **Modul I/O** yang memakai DMA membaca langsung dari memori, dan bisa mendapat data lama.
- **Prosesor lain** pada sistem multiprosesor punya cache sendiri, dan bisa memuat salinan yang sudah basi.

Persoalan ini disebut **cache coherence**, dan inilah alasan adanya **write once** yang disebut di slide — kebijakan khusus untuk sistem dengan cache lebih dari satu.

Untuk ujian, ingat pasangannya seperti ini: **write through itu aman tapi lambat, write back itu cepat tapi butuh penjagaan konsistensi.** Hampir semua prosesor modern memakai write back, karena selisih kecepatan CPU dan memori sudah terlalu besar untuk menanggung write through.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Membandingkan tiga metode pemetaan pada pola akses
# yang memicu thrashing
# ============================================

JUMLAH_SALURAN = 8

class Langsung:
    """i = j modulo m -- satu blok, satu tempat."""
    nama = "Pemetaan Langsung"
    def __init__(self):
        self.saluran = [None] * JUMLAH_SALURAN
    def akses(self, blok):
        i = blok % JUMLAH_SALURAN
        if self.saluran[i] == blok:
            return True
        self.saluran[i] = blok          # tidak ada pilihan, timpa saja
        return False


class Asosiatif:
    """Blok boleh di saluran mana pun. Penggantian: LRU."""
    nama = "Asosiatif Penuh"
    def __init__(self):
        self.isi = []                   # urutan = paling lama dipakai di depan
    def akses(self, blok):
        if blok in self.isi:
            self.isi.remove(blok)
            self.isi.append(blok)       # segarkan posisi LRU
            return True
        if len(self.isi) >= JUMLAH_SALURAN:
            self.isi.pop(0)             # buang yang paling lama tak dipakai
        self.isi.append(blok)
        return False


class AsosiatifSet:
    """m = v x k, i = j modulo v. Di sini k=2 -> 2-way."""
    nama = "Asosiatif Set (2-way)"
    def __init__(self, k=2):
        self.k = k
        self.v = JUMLAH_SALURAN // k
        self.set_ = [[] for _ in range(self.v)]
    def akses(self, blok):
        i = blok % self.v               # modulo v, BUKAN m
        s = self.set_[i]
        if blok in s:
            s.remove(blok)
            s.append(blok)
            return True
        if len(s) >= self.k:
            s.pop(0)                    # LRU di dalam set saja
        s.append(blok)
        return False


def uji(pola, nama_pola):
    print(nama_pola)
    for kelas in (Langsung, Asosiatif, AsosiatifSet):
        c = kelas()
        hit = sum(1 for b in pola if c.akses(b))
        ratio = hit / len(pola) * 100
        print("   " + c.nama.ljust(24) +
              "hit " + str(hit).rjust(4) + " / " + str(len(pola)) +
              "   " + format(ratio, "5.1f") + "%")
    print("")


# ---------- Pola jahat: blok 0 dan 8 berebut saluran yang sama ----------
uji([0, 8] * 50, "Bergantian blok 0 dan 8 (jarak = jumlah saluran)")

# ---------- Working set PAS memenuhi cache: ketiganya seri ----------
uji(list(range(8)) * 5, "Berulang blok 0..7 (pas sebesar cache)")

# ---------- Sekali lewat: semua miss, tak terhindarkan ----------
uji(list(range(40)), "Berurutan 0..39, tiap blok sekali saja")

# ---------- Pola berulang di wilayah sempit ----------
uji([i % 6 for i in range(100)], "Berulang di 6 blok saja")


# ============================================
# Rumus yang wajib dihafal
# ============================================
print("Pemetaan langsung : i = j mod m,  m = 2^r")
print("   i = nomor saluran, j = nomor blok, m = jumlah saluran")
print("Asosiatif set     : m = v x k,  i = j mod v,  v = 2^d")
print("   i = nomor set, v = jumlah set, k = saluran per set")
print("")
print("k = 1  -> menjadi pemetaan langsung")
print("v = 1  -> menjadi asosiatif penuh")`
  },

  output: `Bergantian blok 0 dan 8 (jarak = jumlah saluran)
   Pemetaan Langsung       hit    0 / 100     0.0%
   Asosiatif Penuh         hit   98 / 100    98.0%
   Asosiatif Set (2-way)   hit   98 / 100    98.0%

Berulang blok 0..7 (pas sebesar cache)
   Pemetaan Langsung       hit   32 / 40    80.0%
   Asosiatif Penuh         hit   32 / 40    80.0%
   Asosiatif Set (2-way)   hit   32 / 40    80.0%

Berurutan 0..39, tiap blok sekali saja
   Pemetaan Langsung       hit    0 / 40     0.0%
   Asosiatif Penuh         hit    0 / 40     0.0%
   Asosiatif Set (2-way)   hit    0 / 40     0.0%

Berulang di 6 blok saja
   Pemetaan Langsung       hit   94 / 100    94.0%
   Asosiatif Penuh         hit   94 / 100    94.0%
   Asosiatif Set (2-way)   hit   94 / 100    94.0%

Pemetaan langsung : i = j mod m,  m = 2^r
   i = nomor saluran, j = nomor blok, m = jumlah saluran
Asosiatif set     : m = v x k,  i = j mod v,  v = 2^d
   i = nomor set, v = jumlah set, k = saluran per set

k = 1  -> menjadi pemetaan langsung
v = 1  -> menjadi asosiatif penuh

Bacaan hasilnya:
  uji 1 -> pemetaan menentukan segalanya saat ada bentrokan
  uji 2 -> saat working set muat, ketiganya setara
  uji 3 -> miss pertama tak terhindarkan, sebagus apa pun pemetaannya`,

  proyek: [
    {
      nama: 'Enam belas data yang berebut delapan kursi (percobaan di laptopku)',
      isi: `Cache L1 laptopku 32 KB, 8-way, dengan blok 64 byte. Jumlah set-nya 32.768 / (8 × 64) = **64**. Artinya dua alamat yang berjarak 64 × 64 = **4096 byte** jatuh di set yang sama.

Aku mengakses beberapa data bergantian dengan dua jarak:

| Banyak data | Jarak 4096 byte | Jarak 4160 byte |
|---|---|---|
| 8 | 0,96 ns | 0,96 ns |
| **16** | **2,87 ns** | 0,96 ns |
| 32 | 2,89 ns | 0,96 ns |

Dengan 8 data, delapan kursi di set itu cukup. Dengan 16 data, mereka saling mengusir, dan waktunya naik **tiga kali**. Padahal 16 blok hanya 1 KB, jauh di bawah 32 KB. Menggeser jaraknya 64 byte saja menyebarkan mereka ke set yang berbeda, dan masalahnya hilang.

Ini sebabnya program yang ukuran matriksnya tepat pangkat dua kadang lebih lambat daripada yang ukurannya sedikit lebih besar.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai modulo m pada pemetaan asosiatif set, padahal seharusnya modulo v.',
      kenapa: 'Pada pemetaan langsung memang i = j mod m dengan m jumlah saluran, tetapi pada asosiatif set rumusnya i = j mod v dengan v jumlah set. Karena m = v kali k, memakai m menghasilkan nomor set yang salah dan seluruh perhitungan berikutnya ikut meleset.',
      benar: 'Ingat bahwa yang dibagi adalah jumlah kelompoknya. Pemetaan langsung membagi ke saluran, asosiatif set membagi ke set: i = j mod v.'
    },
    {
      salah: 'Menyebut pemetaan langsung membutuhkan algoritma penggantian seperti LRU.',
      kenapa: 'Pada pemetaan langsung tidak ada pilihan sama sekali, karena satu blok hanya punya satu saluran yang mungkin ditempati. Blok lama pasti ditimpa, tanpa perlu memutuskan apa pun. Slide kuliah menyebutkan hal ini secara khusus.',
      benar: 'Algoritma penggantian hanya diperlukan saat ada lebih dari satu tempat yang mungkin, yaitu pada pemetaan asosiatif dan asosiatif set.'
    },
    {
      salah: 'Mengira pemetaan asosiatif penuh selalu pilihan terbaik karena paling fleksibel.',
      kenapa: 'Fleksibilitasnya harus dibayar dengan memeriksa seluruh tag saluran secara bersamaan, yang berarti pembanding sebanyak jumlah saluran. Rangkaiannya sangat rumit dan mahal, sehingga tidak dipakai untuk cache berkapasitas besar. Slide menyebut kekurangannya sebagai kompleksitas rangkaian yang mahal secara ekonomi.',
      benar: 'Sebutkan pertukarannya: asosiatif penuh memberi hit ratio terbaik tetapi termahal. Asosiatif set dipilih karena mendekati kualitasnya dengan biaya jauh lebih rendah.'
    },
    {
      salah: 'Mengira write back selalu lebih baik karena lebih cepat.',
      kenapa: 'Write back membuat isi memori utama kedaluwarsa selama bloknya masih dirty. Kalau ada modul I/O yang membaca memori langsung lewat DMA, atau prosesor lain yang punya cache sendiri, mereka bisa mendapat data basi. Persoalan cache coherence ini tidak ada pada write through.',
      benar: 'Sebutkan pertukarannya: write back cepat tetapi menuntut penjagaan konsistensi, write through selalu konsisten tetapi lambat.'
    },
    {
      salah: 'Menganggap thrashing terjadi karena cache-nya terlalu kecil.',
      kenapa: 'Thrashing pada pemetaan langsung bisa terjadi meski sebagian besar cache kosong, karena blok-blok yang berebut dipetakan ke saluran yang sama persis. Menambah kapasitas tidak menolong kalau pola aksesnya tetap berjarak kelipatan jumlah saluran.',
      benar: 'Jelaskan bahwa penyebabnya adalah keterbatasan pemetaan, bukan kapasitas. Jalan keluarnya menaikkan asosiativitas, bukan memperbesar cache.'
    }
  ],

  analogi: `Bayangkan loker di sekolah.

**Pemetaan langsung** adalah aturan *"nomor lokermu ditentukan dari nomor absenmu"*. Ada 8 loker, dan absen 0, 8, 16 semuanya kebagian loker nomor 0.

Sederhana sekali: mencari barang seseorang cukup hitung sisa baginya, langsung ketemu. Tetapi kalau absen 0 dan absen 8 sama-sama sering datang, mereka **saling mengeluarkan barang** sepanjang hari — padahal tujuh loker lain melompong. Itulah **thrashing**.

**Pemetaan asosiatif** adalah aturan *"taruh di loker mana saja yang kosong"*. Masalah tadi hilang sepenuhnya. Tetapi sekarang mencari barang berarti **membuka semua loker satu per satu**. Untuk 8 loker masih wajar; untuk 8.000 loker, mustahil.

**Pemetaan asosiatif set** adalah jalan tengah yang dipakai di dunia nyata: *"absenmu menentukan **deret** lokermu, dan di deret itu kamu boleh pakai loker mana saja"*. Ada 4 deret, tiap deret 2 loker.

Absen 0 dan 8 sama-sama kebagian deret 0 — tetapi deret 0 punya **dua** loker, jadi keduanya muat bersama. Masalah selesai. Dan mencari barang cukup membuka **dua** loker, bukan delapan.

Untuk **write policy**, bayangkan buku catatan di sakumu dan buku besar di kantor:

- **Write through** — setiap kali mencatat di saku, kamu langsung lari ke kantor menyalinnya. Buku besar selalu benar, tapi kakimu capek.
- **Write back** — kamu mencatat di saku saja seharian, dan baru menyalin ke kantor saat pulang. Jauh lebih hemat tenaga. Risikonya, **selama seharian itu buku besar di kantor salah** — dan kalau ada orang lain yang membacanya, dia dapat informasi basi.`,

  latihan: [
    'Sebuah cache punya 16 saluran. Tentukan saluran mana yang ditempati blok memori nomor 5, 21, dan 37 dengan pemetaan langsung. Tunjukkan perhitungannya.',
    'Sebuah cache asosiatif set punya 32 saluran dengan k = 4. Hitung jumlah set, lalu tentukan set mana yang ditempati blok nomor 10 dan 18.',
    'Jelaskan kenapa pemetaan langsung tidak memerlukan algoritma penggantian, sedangkan dua metode lainnya memerlukannya.',
    'Sebutkan kelebihan dan kekurangan pemetaan asosiatif penuh menurut slide kuliah, lalu jelaskan kenapa asosiatif set lebih banyak dipakai di prosesor nyata.',
    'Tunjukkan satu pola akses yang membuat pemetaan langsung menghasilkan hit ratio nol persen padahal sebagian besar cache kosong. Jelaskan kenapa memperbesar cache tidak menyelesaikannya.',
    'Jelaskan perbedaan write through dan write back, lalu jelaskan persoalan apa yang muncul pada write back ketika ada modul I/O yang membaca memori lewat DMA.'
  ],
  kunci: [
    {
      petunjuk: 'Saluran = nomor blok mod banyaknya saluran.',
      jawab: `- 5 mod 16 = **5**
- 21 mod 16 = **5**
- 37 mod 16 = **5**

Ketiganya jatuh di **saluran 5**. Kalau program bergantian memakai ketiga blok itu, mereka terus saling menggusur, padahal 15 saluran lain kosong.

Selisih antarbloknya 16, yaitu tepat banyaknya saluran. Blok yang berjarak kelipatan 16 selalu bertabrakan.`
    },
    {
      petunjuk: 'Banyaknya set = saluran dibagi k. Lalu pakai mod terhadap banyaknya **set**, bukan saluran.',
      jawab: `Banyaknya set: 32 / 4 = **8 set**, masing-masing berisi 4 saluran.

- Blok 10: 10 mod 8 = **set 2**
- Blok 18: 18 mod 8 = **set 2**

Keduanya masuk ke set yang sama, tetapi tidak saling menggusur. Set itu punya 4 tempat, jadi baru penuh setelah ada blok kelima, misalnya 26, 34, lalu 42.

Kesalahan yang sering terjadi adalah menghitung 10 mod 32. Itu rumus pemetaan langsung.`
    },
    {
      petunjuk: 'Algoritma penggantian menjawab "yang mana yang dibuang?". Kapan pertanyaan itu ada?',
      jawab: `Pada **pemetaan langsung**, setiap blok hanya punya **satu** saluran yang mungkin. Kalau saluran itu terisi, isinya pasti yang dibuang. Tidak ada pilihan, jadi tidak ada yang perlu diputuskan.

Pada **asosiatif penuh**, blok boleh di saluran mana saja. Saat penuh, harus dipilih satu dari semua saluran.

Pada **asosiatif set**, blok boleh di salah satu dari k saluran di set-nya. Yang dipilih satu dari k.

Karena itu rangkaian LRU untuk 2-way sangat murah, cukup satu bit per set. Untuk asosiatif penuh dengan ribuan saluran, mencatat urutannya menjadi mahal.`
    },
    {
      petunjuk: 'Kelebihannya di keluwesan, kekurangannya di pencariannya.',
      jawab: `**Kelebihan asosiatif penuh:** blok boleh diletakkan di mana saja, sehingga tidak ada penggusuran selama masih ada tempat kosong. Hit ratio-nya cenderung paling baik.

**Kekurangannya:** untuk mencari satu blok, tag di **semua** saluran harus diperiksa bersamaan. Itu butuh pembanding sebanyak salurannya, sehingga rangkaiannya rumit dan mahal.

**Kenapa asosiatif set lebih banyak dipakai:** ia mengambil jalan tengah. Dengan 8-way, cukup 8 pembanding, berapa pun besar cache-nya. Tabrakan yang membuat pemetaan langsung buruk juga hampir hilang, karena setiap set punya 8 tempat.`
    },
    {
      petunjuk: 'Cari dua blok yang selalu berebut satu saluran.',
      jawab: `Dengan 16 saluran, akses bergantian blok **0, 16, 0, 16, 0, 16, …**

Keduanya jatuh di saluran 0. Setiap akses menggusur blok yang justru akan dipakai berikutnya, jadi **hit ratio 0 persen**, padahal 15 saluran kosong.`,
      bahasa: 'python',
      kode: `def simulasi(saluran, akses):
    cache, hit = {}, 0
    for blok in akses:
        s = blok % saluran
        hit += cache.get(s) == blok
        cache[s] = blok
    return hit, len(cache)

for saluran, pasangan in ((16, (0, 16)), (32, (0, 16)), (32, (0, 32)), (1024, (0, 1024))):
    hit, terisi = simulasi(saluran, list(pasangan) * 50)
    print(f"{saluran:>4} saluran, blok {pasangan}: {hit} hit dari 100, {terisi} saluran terisi")`,
      keluaran: `  16 saluran, blok (0, 16): 0 hit dari 100, 1 saluran terisi
  32 saluran, blok (0, 16): 98 hit dari 100, 2 saluran terisi
  32 saluran, blok (0, 32): 0 hit dari 100, 1 saluran terisi
1024 saluran, blok (0, 1024): 0 hit dari 100, 1 saluran terisi`,
      catatan: `Memperbesar cache ke 32 saluran memang menolong pasangan (0, 16). Tetapi pasangan **(0, 32)** langsung menggantikannya. Untuk ukuran berapa pun, selalu ada dua blok yang berjarak tepat sebesar cache-nya.

Yang menyelesaikannya adalah asosiatif set. Dengan 2-way, kedua blok itu bisa tinggal bersama.`
    },
    {
      petunjuk: 'Kapan memori utama ikut diperbarui: setiap kali menulis, atau saat bloknya digusur?',
      jawab: `**Write through:** setiap penulisan ke cache langsung diteruskan ke memori. Memori selalu mutakhir, tetapi bus-nya ramai.

**Write back:** penulisan hanya di cache dan ditandai *dirty*. Memori baru diperbarui saat blok itu digusur. Lebih cepat, terutama kalau alamat yang sama ditulis berkali-kali.

**Persoalan dengan DMA:** pengendali DMA membaca langsung dari **memori**, tidak lewat cache. Kalau data terbarunya masih di cache, yang terkirim adalah data **lama**. Misalnya dokumen yang baru diubah, tetapi yang tersimpan ke disk versi sebelumnya.

Dua jalan keluarnya: tulis dulu blok yang *dirty* ke memori sebelum DMA dimulai, atau buat perangkat keras yang membuat cache ikut memantau lalu lintas bus.`
    }
  ]
});

TOPICS.push({
  id: 'orkom-hamming',
  judul: 'Koreksi Error & Kode Hamming',
  kategori: 'orkom',
  tag: ['koreksi error', 'kode Hamming', 'paritas', 'SEC', 'DED', 'sindrom'],
  ringkas: 'Bagaimana memori bisa tahu bit mana yang rusak — dan membetulkannya sendiri.',

  fungsi: `**Mendeteksi dan memperbaiki data yang rusak saat disimpan atau dikirim.**

Bit bisa berubah sendiri — karena radiasi, gangguan listrik, atau media yang menua. Pada peladen yang berjalan bertahun-tahun, ini bukan kemungkinan melainkan kepastian.

Terpakai di:

- **RAM ECC** pada peladen — memperbaiki kesalahan satu bit tanpa ada yang menyadarinya
- **Penyimpanan** — RAID dan SSD memakai kode koreksi yang lebih maju
- **Komunikasi** — dari sinyal satelit sampai kode QR
- **Jaringan Komputer** — checksum dan CRC memakai gagasan yang sama, meski hanya mendeteksi

Pembedaan yang penting: **mendeteksi** dan **memperbaiki** itu berbeda, dan yang kedua jauh lebih mahal.

Bit paritas tunggal cuma bisa bilang *"ada yang salah"*. Kode Hamming bisa bilang *"bit ke-11 yang salah"* — dan itu cukup untuk memperbaikinya, karena bit hanya punya dua kemungkinan.`,

  feynman: {
    inti: `Kamu mengirim pesan lewat telepon yang berisik. Kalau hanya menambahkan "jumlah angkanya genap", penerima tahu ada yang salah, tetapi **tidak tahu yang mana**.

Hamming memakai beberapa pemeriksa, dan setiap pemeriksa mengawasi kelompok angka yang berbeda. Seperti permainan tebak angka: "apakah ada di kelompok 1? kelompok 2? kelompok 4?" Gabungan jawabannya menunjuk tepat **satu posisi**. Bit di posisi itu tinggal dibalik.`,
    istilah: [
      { awam: '"jumlahnya harus genap"', teknis: 'bit paritas' },
      { awam: 'petugas dengan kelompok pengawasan masing-masing', teknis: 'bit periksa di posisi 1, 2, 4, 8' },
      { awam: 'gabungan jawaban para petugas', teknis: 'sindrom' },
      { awam: 'menemukan sekaligus membetulkan', teknis: 'koreksi galat (ECC)' },
      { awam: 'menambah data demi keamanan', teknis: 'redundansi' }
    ],
    uji: [
      'Kenapa paritas tunggal tidak bisa memperbaiki galat?',
      'Apa arti sindrom bernilai nol?',
      'Apa yang terjadi kalau dua bit rusak sekaligus?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa membangun kode Hamming untuk sebuah data, merusaknya sengaja, dan membuktikan penerimanya menemukan bit mana yang rusak.`,
    alat: [
      'Python 3',
      'Kertas untuk hitungan pertama'
    ],
    langkah: [
      { judul: 'Hitung berapa bit paritas dibutuhkan',
        isi: `Pakai pertidaksamaan \`2^r >= m + r + 1\`, dengan m jumlah bit data dan r jumlah bit paritas.

Untuk 4 bit data: coba r=3, maka \`8 >= 4+3+1 = 8\`. Cukup.

Untuk 8 bit data: r=4, karena \`16 >= 8+4+1 = 13\`. Cukup.

Hitung sendiri untuk 16 bit data sebelum lanjut.` },
      { judul: 'Susun posisinya',
        isi: `Bit paritas ditaruh di posisi **pangkat dua**: 1, 2, 4, 8, 16. Sisanya diisi bit data berurutan.

Untuk 4 bit data \`d1 d2 d3 d4\`, susunannya menjadi:

\`p1 p2 d1 p4 d2 d3 d4\` pada posisi 1 sampai 7.

Tulis tabelnya di kertas sebelum menulis kode. Ini bagian yang paling mudah salah.` },
      { judul: 'Hitung tiap bit paritas',
        isi: `Bit paritas di posisi \`p\` memeriksa semua posisi yang **bit ke-p dalam nomor posisinya bernilai 1**.

- \`p1\` memeriksa posisi 1, 3, 5, 7
- \`p2\` memeriksa posisi 2, 3, 6, 7
- \`p4\` memeriksa posisi 4, 5, 6, 7

Setiap paritas dibuat agar jumlah bit satu dalam kelompoknya **genap**.` },
      { judul: 'Rusakkan satu bit dengan sengaja',
        isi: `Balik satu bit di posisi mana pun, lalu hitung ulang ketiga paritasnya di sisi penerima.

Susun hasilnya sebagai bilangan biner: \`p4 p2 p1\`. Angka yang keluar adalah **nomor posisi bit yang rusak**.

Ini bagian yang paling memuaskan — angkanya menunjuk langsung, tanpa perlu mencari.` },
      { judul: 'Tulis kodenya dan uji semua posisi',
        isi: `Buat fungsi \`encode(data)\` dan \`decode(kode)\` di Python.

Lalu uji **secara menyeluruh**: untuk setiap posisi bit, balikkan, dekode, dan pastikan hasilnya kembali ke data asli.

Kalau ada satu posisi yang gagal, biasanya kesalahan ada pada penyusunan posisi paritasnya.` },
      { judul: 'Uji batasnya dengan dua bit rusak',
        isi: `Balikkan **dua** bit sekaligus, lalu jalankan dekodenya.

Hasilnya akan **salah** — dan lebih buruk lagi, ia "memperbaiki" bit yang sebenarnya benar.

Hamming dasar hanya menjamin **satu** bit. Untuk mendeteksi dua bit, tambahkan satu bit paritas keseluruhan — itu disebut **SECDED**, dan itulah yang dipakai RAM ECC sungguhan.` }
    ],
    cek: [
      'Untuk 4 bit data, kodemu menghasilkan 7 bit total',
      'Membalik bit di posisi mana pun terdeteksi dengan nomor posisi yang tepat',
      'Setelah dikoreksi, data yang dipulihkan identik dengan aslinya untuk semua posisi'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
Memori semikonduktor **bisa mengalami kesalahan**. Ada dua jenisnya:

- **Kesalahan berat** (*hard failure*) — kerusakan fisik memori. Permanen, tidak bisa dikoreksi.
- **Kesalahan ringan** (*soft error*) — data yang tersimpan berubah tanpa kerusakan fisik. Bisa disebabkan gangguan listrik atau bahkan partikel radiasi. **Kesalahan ringan bisa dikoreksi kembali.**

Untuk menanganinya diperlukan **dua mekanisme**: mekanisme **pendeteksian** kesalahan, dan mekanisme **perbaikan** kesalahan.

**Kode Hamming**

Diciptakan **Richard Hamming di Bell Lab pada 1950**. Mekanismenya: data word (**D**) ditambah dengan sejumlah **bit cek paritas** (**C**). Data yang disimpan jadi berpanjang **D + C**. Kesalahan diketahui dengan menganalisa data dan bit paritas tersebut.

**Paritas — dasarnya**

Sebelum ke Hamming, pahami dulu **paritas sederhana**. Satu bit tambahan dipasang supaya jumlah bit bernilai 1 selalu genap (*even parity*) atau ganjil (*odd parity*).

Kemampuannya terbatas: paritas sederhana bisa **mendeteksi** satu bit yang berubah, tetapi **tidak tahu bit mana**, sehingga tidak bisa memperbaikinya. Dan kalau **dua** bit berubah sekaligus, paritasnya kembali cocok sehingga kesalahannya **lolos tanpa terdeteksi**.

**Gagasan Hamming**

Alih-alih satu bit paritas untuk seluruh data, pakai **beberapa bit paritas yang masing-masing mengawasi sebagian data**, dengan pembagian yang **tumpang tindih**. Kalau ada bit rusak, pola bit paritas mana saja yang gagal akan **menunjuk langsung ke posisi bit yang rusak**.

Aturan penempatannya:

- Bit paritas ditaruh di posisi **pangkat dua**: 1, 2, 4, 8, 16, dan seterusnya.
- Bit data mengisi sisanya: posisi 3, 5, 6, 7, 9, dan seterusnya.
- Bit paritas di posisi **p** mengawasi semua posisi yang **bit ke-p dari nomor posisinya bernilai 1**.

Sehingga:

- **C1** mengawasi posisi 1, 3, 5, 7, 9, 11, 13, 15 — yaitu yang nomornya ganjil
- **C2** mengawasi posisi 2, 3, 6, 7, 10, 11, 14, 15
- **C4** mengawasi posisi 4, 5, 6, 7, 12, 13, 14, 15
- **C8** mengawasi posisi 8 sampai 15

**Sindrom — penunjuk letak kesalahan**

Saat data dibaca, semua bit paritas dihitung ulang lalu dibandingkan dengan yang tersimpan. Hasil perbandingannya disebut **sindrom**.

- Sindrom **0** → tidak ada kesalahan
- Sindrom **bukan 0** → nilainya **adalah nomor posisi bit yang rusak**

Inilah keindahannya. Kalau C2, C4, dan C8 gagal sementara C1 lolos, sindromnya adalah 2 + 4 + 8 = **14**. Artinya **bit di posisi 14 yang rusak**, dan cukup dibalik untuk memperbaikinya.

**Berapa bit paritas yang dibutuhkan?**

Jumlahnya dihitung dari \`2^r >= D + r + 1\`, dengan D banyaknya bit data dan r banyaknya bit paritas:

| Bit data | Bit paritas SEC | Bit paritas DEC |
|---|---|---|
| 8 | 4 | 5 |
| 16 | 5 | 6 |
| 32 | 6 | 7 |
| 64 | 7 | 8 |
| 128 | 8 | 9 |
| 256 | 9 | 10 |
| 512 | 10 | 11 |

Kalau di slide tertulis 9 untuk 512 bit, angka itu sebenarnya milik 256 bit. Periksa: 2^9 = 512, masih kurang dari 512 + 9 + 1 = 522.

**SEC** berarti *Single Error Correction* — sanggup memperbaiki satu bit rusak. Menambah **satu** bit paritas lagi menghasilkan **SEC-DED**, yang bisa memperbaiki satu bit rusak **sekaligus mendeteksi** adanya dua bit rusak (walau tidak bisa memperbaiki yang dua).

Perhatikan polanya: makin besar datanya, **makin kecil persentase biaya paritasnya**. Untuk 8 bit data butuh 4 bit paritas (50%), tetapi untuk 512 bit data cukup 10 bit (kurang dari 2%). Inilah sebabnya koreksi error jadi murah pada memori berukuran besar, dan kenapa **ECC RAM** yang dipakai server memakai prinsip ini.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Kenapa bit paritas ditaruh di posisi PANGKAT DUA?\n#\n# posisi:  1  2  3  4  5  6  7\n# biner :001 010 011 100 101 110 111\n#          ^   ^       ^\n#         C1  C2      C4\n#\n# C1 mengawasi posisi yang bit ke-0 nya 1 -> 1,3,5,7\n# C2 mengawasi posisi yang bit ke-1 nya 1 -> 2,3,6,7\n# C4 mengawasi posisi yang bit ke-2 nya 1 -> 4,5,6,7\n\nfor posisi in range(1, 8):\n    diawasi = [c for c in (1, 2, 4) if posisi & c]\n    print("posisi " + str(posisi) + " (" + format(posisi, "03b") +\n          ") diawasi oleh C" + ", C".join(str(d) for d in diawasi))',
      penjelasan: `
Inilah bagian yang membuat kode Hamming terasa seperti sulap, padahal murni aritmetika biner.

Perhatikan: **nomor posisi ditulis dalam biner**, lalu bit paritas C1, C2, C4 masing-masing mengawasi posisi yang bit tertentunya bernilai 1.

Sekarang lihat akibatnya. Setiap posisi punya **kombinasi pengawas yang unik**:

- Posisi 3 = biner 011 → diawasi C1 dan C2
- Posisi 5 = biner 101 → diawasi C1 dan C4
- Posisi 6 = biner 110 → diawasi C2 dan C4
- Posisi 7 = biner 111 → diawasi C1, C2, dan C4

Tidak ada dua posisi yang punya kombinasi sama, karena **kombinasi itu sebenarnya adalah nomor posisinya sendiri dalam biner**.

Jadi kalau bit posisi 6 rusak, yang gagal adalah C2 dan C4. Jumlahkan: 2 + 4 = **6**. Langsung menunjuk posisi yang rusak, tanpa pencarian apa pun.

Inilah yang membuat bit paritas **harus** ditaruh di posisi pangkat dua. Posisi 1, 2, 4, 8 adalah posisi yang binernya cuma punya **satu** bit bernilai 1. Artinya tiap bit paritas hanya diawasi oleh dirinya sendiri, sehingga tidak saling mengganggu perhitungan.

Contoh dari slide kuliah: sindrom yang dihasilkan adalah **2 + 4 + 8 = 14**, yang berarti bit posisi 14 yang rusak. Perhatikan bahwa C1 tidak ikut, dan memang 14 dalam biner adalah 1110 — bit ke-0 nya nol.
`
    },
    {
      bahasa: 'python',
      kode: '# Paritas sederhana: bisa MENDETEKSI, tidak bisa MEMPERBAIKI\n\ndata = [1, 0, 1, 1, 0, 0, 1]\nparitas = sum(data) % 2          # even parity -> 0\n\n# Satu bit berubah saat disimpan\ndata[3] = 0\nprint(sum(data) % 2 != paritas)  # True -> terdeteksi\n# tapi bit MANA? Tidak ada yang tahu.\n\n# Dua bit berubah -> LOLOS tanpa terdeteksi\ndata[3] = 1\ndata[0] = 0\ndata[1] = 1\nprint(sum(data) % 2 != paritas)  # False -> tidak terdeteksi!',
      penjelasan: `
Ini menjelaskan **kenapa paritas sederhana tidak cukup**, dan karenanya kenapa Hamming perlu ada.

Paritas sederhana punya dua keterbatasan yang keduanya serius:

**Pertama, ia tidak tahu bit mana yang rusak.** Ia cuma bisa bilang *"ada yang salah"*. Untuk memori, ini berarti satu-satunya tindakan yang mungkin adalah melaporkan kegagalan dan menghentikan sistem — tidak ada perbaikan.

**Kedua, kesalahan berjumlah genap lolos sepenuhnya.** Kalau dua bit berubah, jumlah bit bernilai 1 kembali berubah sebanyak nol modulo dua, sehingga paritasnya cocok lagi. Sistem melaporkan *"data baik-baik saja"* padahal rusak. Ini lebih berbahaya daripada tidak punya pemeriksaan sama sekali, karena memberi rasa aman yang keliru.

Kode Hamming mengatasi keterbatasan pertama sepenuhnya: ia **menunjuk posisi** bit yang rusak, sehingga bisa langsung dibalik dan diperbaiki. Itulah arti **SEC**, *Single Error Correction*.

Untuk keterbatasan kedua, Hamming dasar juga masih bisa tertipu oleh dua bit rusak — ia akan menghitung sindrom yang menunjuk posisi yang salah, lalu "memperbaiki" bit yang sebenarnya sehat, sehingga datanya justru tambah rusak.

Karena itu ditambahkan **satu bit paritas menyeluruh** untuk membentuk **SEC-DED**. Bit tambahan ini memeriksa paritas seluruh rangkaian, sehingga kombinasinya dengan sindrom bisa membedakan tiga keadaan: tidak ada kesalahan, satu bit rusak yang bisa diperbaiki, atau dua bit rusak yang hanya bisa dilaporkan. Itulah yang dipakai **ECC RAM** pada server.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Kode Hamming SEC: menyisipkan, merusak, lalu memperbaiki
# ============================================

def posisi_paritas(panjang_total):
    """Posisi pangkat dua: 1, 2, 4, 8, ..."""
    p = 1
    hasil = []
    while p <= panjang_total:
        hasil.append(p)
        p = p * 2
    return hasil


def jumlah_bit_paritas(bit_data):
    """Cari r terkecil sehingga 2^r >= bit_data + r + 1."""
    r = 0
    while (2 ** r) < (bit_data + r + 1):
        r = r + 1
    return r


def sisipkan(data):
    """Bangun rangkaian Hamming. Indeks 1-based, indeks 0 tak dipakai."""
    r = jumlah_bit_paritas(len(data))
    total = len(data) + r
    kode = [0] * (total + 1)

    # Taruh bit data di posisi yang BUKAN pangkat dua
    pp = set(posisi_paritas(total))
    i = 0
    for posisi in range(1, total + 1):
        if posisi not in pp:
            kode[posisi] = data[i]
            i = i + 1

    # Hitung tiap bit paritas
    for p in posisi_paritas(total):
        nyala = 0
        for posisi in range(1, total + 1):
            if posisi != p and (posisi & p) and kode[posisi]:
                nyala = nyala + 1
        kode[p] = nyala % 2          # even parity

    return kode


def sindrom(kode):
    """0 = tidak ada error. Bukan 0 = nomor posisi yang rusak."""
    total = len(kode) - 1
    s = 0
    for p in posisi_paritas(total):
        nyala = 0
        for posisi in range(1, total + 1):
            if (posisi & p) and kode[posisi]:
                nyala = nyala + 1
        if nyala % 2 != 0:
            s = s + p                # bit paritas ini GAGAL
    return s


def tampil(kode, judul):
    total = len(kode) - 1
    pp = set(posisi_paritas(total))
    baris_posisi = ""
    baris_nilai = ""
    for posisi in range(1, total + 1):
        tanda = "C" if posisi in pp else "D"
        baris_posisi = baris_posisi + (tanda + str(posisi)).rjust(4)
        baris_nilai = baris_nilai + str(kode[posisi]).rjust(4)
    print(judul)
    print("  " + baris_posisi)
    print("  " + baris_nilai)


# ---------- Simpan ----------
data = [1, 0, 1, 1, 0, 0, 1, 0]
kode = sisipkan(data)
print("bit data   :", len(data))
print("bit paritas:", jumlah_bit_paritas(len(data)))
tampil(kode, "Rangkaian tersimpan (C = paritas, D = data):")
print("  sindrom saat dibaca:", sindrom(kode), "-> tidak ada error")

# ---------- Rusakkan satu bit ----------
for rusak in (6, 11, 1):
    salinan = kode[:]
    salinan[rusak] = 1 - salinan[rusak]
    s = sindrom(salinan)
    print("")
    print("bit posisi " + str(rusak) + " dibalik -> sindrom = " + str(s))
    if s == rusak:
        salinan[s] = 1 - salinan[s]
        print("  sindrom menunjuk posisi " + str(s) + ", dibalik kembali")
        print("  pulih benar:", salinan == kode)

# ---------- Dua bit rusak: Hamming SEC tertipu ----------
salinan = kode[:]
salinan[6] = 1 - salinan[6]
salinan[11] = 1 - salinan[11]
print("")
print("dua bit rusak (6 dan 11) -> sindrom =", sindrom(salinan))
print("  sindrom menunjuk posisi yang SALAH.")
print("  Inilah kenapa perlu satu bit tambahan: SEC-DED.")`
  },

  output: `bit data   : 8
bit paritas: 4
Rangkaian tersimpan (C = paritas, D = data):
    C1  C2  D3  C4  D5  D6  D7  C8  D9 D10 D11 D12
     1   0   1   0   0   1   1   1   0   0   1   0
  sindrom saat dibaca: 0 -> tidak ada error

bit posisi 6 dibalik -> sindrom = 6
  sindrom menunjuk posisi 6, dibalik kembali
  pulih benar: True

bit posisi 11 dibalik -> sindrom = 11
  sindrom menunjuk posisi 11, dibalik kembali
  pulih benar: True

bit posisi 1 dibalik -> sindrom = 1
  sindrom menunjuk posisi 1, dibalik kembali
  pulih benar: True

dua bit rusak (6 dan 11) -> sindrom = 13
  sindrom menunjuk posisi yang SALAH.
  Inilah kenapa perlu satu bit tambahan: SEC-DED.`,

  proyek: [
    {
      nama: 'Menguji batas kemampuan Hamming (percobaan untuk catatan ini)',
      isi: `Aku menyandikan huruf F (01000110) menjadi 12 bit, lalu merusak bit ke-6. Sindromnya menjawab **6**, tepat. Setelah itu aku merusak bit ke-3 juga. Sindromnya menjawab **5**, padahal bit 5 baik-baik saja. Kalau dituruti, sekarang ada **tiga** bit yang salah.

Aku lalu mencoba **semua** 66 pasangan dua bit rusak. Tidak satu pun sindromnya menunjuk ke bit yang benar-benar rusak. Karena itu memori server memakai satu paritas tambahan (SEC-DED), supaya dua kerusakan setidaknya **dikenali** dan tidak diperbaiki dengan salah.`
    },
    {
      nama: 'Tabel RAID di tugas pertemuan 10 (Tugas Orkom)',
      isi: `Tugasku membandingkan RAID 0 sampai 5, dan gagasan yang sama muncul di sana. RAID 2 memakai Hamming, sedangkan RAID 3 sampai 5 cukup memakai paritas. Kenapa paritas cukup? Karena cakram yang mati **sudah diketahui yang mana**, jadi tidak perlu lagi mencari posisinya.

Aku mengujinya dengan tiga data 8 bit dan satu paritas hasil XOR. Data kedua dibuang, lalu di-XOR lagi dari sisanya: kembali persis sama.

Satu hal yang belum kutulis di tabel itu: RAID 0 memang memakai 100% kapasitas dan paling cepat, tetapi **satu** cakram mati menghilangkan semuanya. Angka kapasitas RAID 5 juga bergantung pada jumlah cakram: 75% dengan empat cakram, 87,5% dengan delapan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengira paritas sederhana bisa memperbaiki kesalahan, bukan sekadar mendeteksi.',
      kenapa: 'Paritas sederhana hanya memberi satu jawaban ya atau tidak untuk seluruh rangkaian, sehingga tidak ada keterangan bit mana yang rusak. Tanpa mengetahui posisinya, tidak ada yang bisa dibalik. Kode Hamming perlu ada justru untuk mengisi kekurangan ini.',
      benar: 'Paritas sederhana mendeteksi satu bit rusak tanpa bisa memperbaikinya. Hamming menghasilkan sindrom yang menunjuk posisi, sehingga bisa diperbaiki.'
    },
    {
      salah: 'Menaruh bit paritas di posisi 0, 1, 2, 3 atau di ujung rangkaian.',
      kenapa: 'Penomoran Hamming dimulai dari 1, dan bit paritas harus berada di posisi pangkat dua yaitu 1, 2, 4, 8. Posisi itu dipilih karena binernya hanya punya satu bit bernilai 1, sehingga tiap bit paritas tidak ikut diawasi bit paritas lain. Menaruhnya di tempat lain membuat sindrom tidak lagi menunjuk posisi yang benar.',
      benar: 'Bit paritas di posisi 1, 2, 4, 8, 16. Bit data mengisi sisanya, dan penomoran dimulai dari 1 bukan 0.'
    },
    {
      salah: 'Mengira sindrom hanya menandakan ada atau tidaknya kesalahan.',
      kenapa: 'Nilai sindrom bukan sekadar penanda, melainkan nomor posisi bit yang rusak. Menganggapnya sekadar bendera membuat seluruh keunggulan Hamming hilang, dan soal ujian yang meminta menentukan bit mana yang rusak jadi tidak terjawab.',
      benar: 'Sindrom 0 berarti tidak ada kesalahan. Sindrom bukan 0 adalah nomor posisi bit yang rusak, tinggal dibalik untuk memperbaikinya.'
    },
    {
      salah: 'Mengira kode Hamming dasar sanggup memperbaiki dua bit yang rusak sekaligus.',
      kenapa: 'Dengan dua bit rusak, sindrom yang dihasilkan adalah gabungan keduanya dan menunjuk posisi ketiga yang sebenarnya sehat. Kalau bit itu ikut dibalik, datanya justru bertambah rusak. Pada contoh kode, bit 6 dan 11 yang rusak menghasilkan sindrom 13.',
      benar: 'Hamming dasar bersifat SEC, hanya memperbaiki satu bit. Untuk mendeteksi dua bit rusak perlu satu bit paritas menyeluruh tambahan, membentuk SEC-DED.'
    },
    {
      salah: 'Menganggap biaya bit paritas selalu berat karena untuk 8 bit data butuh 4 bit paritas.',
      kenapa: 'Persentasenya menurun tajam seiring bertambahnya data. Untuk 8 bit data memang 50 persen, tetapi untuk 512 bit data cukup 10 bit paritas, kurang dari 2 persen. Menyimpulkan dari kasus terkecil membuat orang mengira koreksi error tidak praktis, padahal justru murah pada memori besar.',
      benar: 'Lihat tabelnya secara utuh dan perhatikan tren persentasenya. Inilah sebabnya ECC RAM pada server bisa memakai prinsip ini tanpa pemborosan berarti.'
    }
  ],

  analogi: `Bayangkan kamu menitipkan pesan berisi delapan angka lewat kurir, dan khawatir ada satu angka yang salah tulis di jalan.

**Paritas sederhana** adalah menambahkan catatan *"jumlah seluruh angka ini genap"*. Kalau sampai tujuan jumlahnya ganjil, kamu tahu **ada yang salah** — tetapi tidak tahu angka yang mana. Delapan angka, delapan tersangka, dan tidak ada cara memilih. Lebih buruk lagi, kalau **dua** angka salah, jumlahnya bisa genap kembali dan kesalahannya lolos begitu saja.

**Kode Hamming** adalah menambahkan **beberapa catatan yang wilayah pengawasannya sengaja tumpang tindih**:

- Catatan 1 mengawasi angka di posisi ganjil
- Catatan 2 mengawasi posisi 2, 3, 6, 7
- Catatan 4 mengawasi posisi 4, 5, 6, 7

Sekarang bayangkan angka di posisi 6 yang salah. Catatan 2 mengeluh, catatan 4 mengeluh, catatan 1 diam. Kamu jumlahkan yang mengeluh: **2 + 4 = 6**. Ketemu, tanpa perlu memeriksa satu per satu.

Kenapa ini bekerja? Karena setiap posisi punya **himpunan pengawas yang unik**, dan himpunan itu sebenarnya **nomor posisinya sendiri yang ditulis dalam biner**. Bukan kebetulan — memang begitu dirancangnya.

Dan kenapa dua kesalahan menipunya? Karena kalau posisi 6 dan 11 sama-sama salah, keluhan yang muncul adalah gabungan keduanya, dan jumlahnya menunjuk **posisi ketiga yang sebenarnya baik-baik saja**. Kamu akan "memperbaiki" angka yang benar, dan pesannya justru makin kacau. Itulah kenapa perlu satu catatan tambahan yang mengawasi **seluruhnya** — supaya kamu setidaknya tahu kapan harus menyerah dan minta kiriman ulang.`,

  latihan: [
    'Jelaskan perbedaan kesalahan berat dan kesalahan ringan pada memori, dan mana yang bisa dikoreksi.',
    'Tuliskan posisi mana saja yang diawasi C1, C2, C4, dan C8 pada rangkaian sepanjang 15 bit. Tunjukkan bagaimana kamu menentukannya dari bentuk biner nomor posisinya.',
    'Sebuah rangkaian Hamming menghasilkan sindrom bernilai 11. Bit posisi berapa yang rusak, dan bit paritas mana saja yang gagal?',
    'Jelaskan kenapa bit paritas harus ditaruh di posisi pangkat dua, bukan di ujung rangkaian.',
    'Berapa bit paritas SEC yang dibutuhkan untuk 32 bit data dan untuk 512 bit data? Hitung persentasenya masing-masing terhadap bit data, lalu jelaskan apa artinya bagi ECC RAM.',
    'Jelaskan apa yang terjadi kalau dua bit rusak sekaligus pada kode Hamming SEC, dan kenapa hasilnya bisa lebih buruk daripada tidak melakukan koreksi sama sekali.'
  ],
  kunci: [
    {
      petunjuk: 'Yang satu alatnya rusak, yang lain hanya isinya yang berubah.',
      jawab: `| | Kesalahan berat | Kesalahan ringan |
|---|---|---|
| Yang rusak | sel memorinya | hanya isinya |
| Sifatnya | tetap, selalu salah di tempat itu | sekali terjadi |
| Penyebab | cacat produksi, aus | gangguan listrik, partikel radiasi |
| Bisa dikoreksi | tidak, kepingnya harus diganti | **ya** |

Kalau sel yang isinya berubah ditulis ulang dengan nilai yang benar, ia bekerja seperti semula. Sel yang rusak akan salah lagi pada pembacaan berikutnya.

Kode Hamming tetap bisa menutupi satu sel rusak setiap kali dibaca, tetapi jatah koreksinya langsung habis untuk sel itu.`
    },
    {
      petunjuk: 'Tulis nomor posisi 1 sampai 15 dalam biner empat angka. Setiap angka punya nilai 8, 4, 2, 1.',
      bahasa: 'python',
      kode: `for p in (1, 2, 4, 8):
    print(f"C{p} (biner {p:04b}):", [n for n in range(1, 16) if n & p])
print("contoh posisi 11 =", f"{11:04b}", "diawasi", [f"C{p}" for p in (8, 4, 2, 1) if 11 & p])`,
      keluaran: `C1 (biner 0001): [1, 3, 5, 7, 9, 11, 13, 15]
C2 (biner 0010): [2, 3, 6, 7, 10, 11, 14, 15]
C4 (biner 0100): [4, 5, 6, 7, 12, 13, 14, 15]
C8 (biner 1000): [8, 9, 10, 11, 12, 13, 14, 15]
contoh posisi 11 = 1011 diawasi ['C8', 'C2', 'C1']`,
      catatan: `Cara membacanya: C2 mengawasi semua posisi yang angka biner bernilai duanya 1. Posisi 6 = 0110, angka bernilai dua dan empatnya menyala, jadi diawasi C2 dan C4.

Tanpa biner pun ada polanya. C1 mengambil satu, melewati satu. C2 mengambil dua, melewati dua. C4 mengambil empat, melewati empat. C8 mengambil delapan.`
    },
    {
      petunjuk: 'Pecah 11 menjadi jumlah pangkat dua.',
      jawab: `11 = 8 + 2 + 1, jadi yang gagal **C8, C2, dan C1**. C4 lolos.

Bit yang rusak ada di **posisi 11**, dan itu bit data. Cukup dibalik untuk memperbaikinya.

Periksa: posisi 11 = 1011 dalam biner. Ia diawasi tepat oleh C8, C2, dan C1. Tidak ada posisi lain yang diawasi oleh gabungan yang sama.`
    },
    {
      petunjuk: 'Posisi pangkat dua hanya punya satu angka 1 dalam binernya. Siapa yang mengawasinya?',
      jawab: `Posisi 1, 2, 4, dan 8 dalam biner hanya punya **satu** angka 1. Jadi setiap bit paritas hanya diawasi oleh **dirinya sendiri**, dan nilainya bisa dihitung tanpa bergantung pada bit paritas lain.

Kalau bit paritas ditaruh di posisi 3, ia masuk ke pengawasan C1 dan C2 sekaligus. Menghitung satu paritas jadi butuh paritas lain, dan perhitungannya saling mengunci.

Keuntungan keduanya: kalau yang rusak justru bit paritasnya, sindromnya tetap menunjuk posisi yang benar. C4 rusak memberi sindrom 4.

Kalau paritasnya dikumpulkan di ujung, kodenya masih bisa dibuat, tetapi sindromnya tidak lagi langsung sama dengan nomor posisi. Dibutuhkan tabel untuk menerjemahkannya.`
    },
    {
      petunjuk: 'Cari r terkecil yang memenuhi 2 pangkat r ≥ D + r + 1.',
      bahasa: 'python',
      kode: `for d in (8, 32, 64, 256, 512):
    r = 0
    while 2 ** r < d + r + 1:
        r += 1
    print(f"{d:>3} bit data: {r:>2} bit paritas, {r / d:.1%}")`,
      keluaran: `  8 bit data:  4 bit paritas, 50.0%
 32 bit data:  6 bit paritas, 18.8%
 64 bit data:  7 bit paritas, 10.9%
256 bit data:  9 bit paritas, 3.5%
512 bit data: 10 bit paritas, 2.0%`,
      catatan: `- **32 bit**: 6 bit paritas, 18,8 persen
- **512 bit**: 10 bit paritas, 2,0 persen

Untuk 512, r = 9 belum cukup: 2⁹ = 512, sedangkan yang dibutuhkan 512 + 9 + 1 = 522.

**Bagi ECC RAM:** makin lebar data yang dilindungi sekaligus, makin murah perlindungannya. ECC RAM biasanya melindungi 64 bit dengan 8 bit tambahan, yaitu 7 bit untuk SEC ditambah 1 bit supaya kerusakan dua bit terdeteksi. Karena itu modulnya punya 72 jalur data, bukan 64.`
    },
    {
      petunjuk: 'Setiap bit rusak menyumbang nomor posisinya ke sindrom. Gabungkan keduanya dengan XOR.',
      jawab: `Sindromnya menjadi XOR dari kedua posisi. Misalnya bit 6 dan 11 rusak: 0110 XOR 1011 = 1101 = **13**.

Dekodernya percaya bahwa yang rusak posisi 13, lalu membalik bit itu. Padahal bit 13 baik-baik saja. Sekarang ada **tiga** bit yang salah, bukan dua.

Itu lebih buruk daripada tidak dikoreksi karena dua hal: kerusakannya bertambah, dan sistemnya melapor "sudah diperbaiki". Kesalahan yang tidak diketahui lebih berbahaya daripada kesalahan yang terlihat.

Obatnya **SEC-DED**: tambah satu bit paritas untuk seluruh rangkaian. Kalau sindromnya bukan nol tetapi paritas keseluruhannya cocok, berarti ada dua bit yang rusak. Sistem lalu melapor gagal, bukan membetulkan bit yang salah.`
    }
  ]
});

TOPICS.push({
  id: 'orkom-bus',
  judul: 'Sistem Bus',
  kategori: 'orkom',
  tag: ['bus', 'interkoneksi', 'arbitrasi', 'sinkron', 'asinkron', 'USB', 'lebar bus'],
  ringkas: 'Jalan raya yang menghubungkan CPU, memori, dan I/O — beserta aturan lalu lintasnya.',

  fungsi: `**Memahami jalur yang menghubungkan seluruh bagian komputer — dan kenapa ia sering jadi penghambat.**

Prosesor bisa secepat apa pun, tetapi kalau jalur ke memori atau ke kartu grafis sempit, kecepatan itu terbuang menunggu.

Terpakai di:

- **Membaca spesifikasi** — PCIe 4.0 x16 lawan x8, DDR4 lawan DDR5, apa artinya
- **Merakit komputer** — memasang SSD NVMe di slot yang salah membuatnya berjalan setengah kecepatan
- **Menjelaskan hambatan** — kartu grafis kencang yang terhambat jalur sempit
- **Sistem tertanam** — I2C, SPI, dan UART adalah bus dengan prinsip yang sama

Tiga jenis jalurnya, dan masing-masing membawa hal berbeda: **bus alamat** menentukan **berapa banyak memori** yang bisa dijangkau, **bus data** menentukan **berapa banyak sekaligus**, dan **bus kendali** menentukan **operasi apa** yang sedang terjadi.

Yang paling sering terpakai: lebar bus alamat menentukan batas memori. Ini alasan sistem 32 bit tidak bisa memakai RAM lebih dari sekitar 4 GB.`,

  feynman: {
    inti: `Bus adalah **jalan raya bersama** di dalam komputer. Bus alamat adalah alamat tujuan, bus data adalah muatannya, dan bus kontrol adalah rambunya. Karena jalannya dipakai bersama, harus ada polisi yang menentukan giliran.

Hati-hati dengan perumpamaan jalan lebar. Jalan yang lebar membuat **lebih banyak** mobil lewat bersamaan. Ia tidak membuat **satu** mobil melaju lebih kencang. Yang pertama namanya bandwidth, yang kedua latensi, dan keduanya sering tertukar.`,
    istilah: [
      { awam: 'jalan bersama', teknis: 'bus' },
      { awam: 'polisi yang mengatur giliran', teknis: 'arbitrase bus' },
      { awam: 'lebar jalan', teknis: 'bandwidth' },
      { awam: 'lama perjalanan satu mobil', teknis: 'latensi' },
      { awam: 'jalan pribadi untuk setiap rumah', teknis: 'sambungan titik ke titik (PCIe)' }
    ],
    uji: [
      'Bus mana yang menentukan jangkauan memori, dan bus mana yang menentukan muatan sekali jalan?',
      'Kenapa menambah bandwidth belum tentu membuat satu berkas kecil terasa lebih cepat?',
      'Kenapa jalur serial bisa lebih cepat daripada jalur paralel yang lebar?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menghitung batas memori dari lebar bus alamat, membaca spesifikasi bus pada komputermu, dan menemukan hambatan pada jalur datanya.`,
    alat: [
      'Terminal',
      'Alat informasi perangkat keras: CPU-Z, HWiNFO, atau lspci di Linux'
    ],
    langkah: [
      { judul: 'Hitung batas memori dari lebar alamat',
        isi: `Jumlah alamat yang bisa dijangkau adalah \`2^lebar\`.

- 16 bit → 65.536 alamat = 64 KB
- 32 bit → sekitar 4,29 miliar = **4 GB**
- 64 bit → sekitar 18,4 triliun GB, jauh melampaui kebutuhan

Hitung sendiri dengan Python: \`2**32 / (1024**3)\`. Ini jawaban langsung atas pertanyaan kenapa Windows 32 bit mentok di 4 GB.` },
      { judul: 'Hitung lebar pita bus data',
        isi: `Lebar pita = lebar bus dikali frekuensi.

Bus 64 bit pada 3200 MHz memberi \`8 byte x 3.200.000.000 = 25,6 GB per detik\`.

Bandingkan dengan spesifikasi RAM DDR4-3200 yang tertulis. Angkanya akan cocok, dan sekarang kamu tahu dari mana asalnya.` },
      { judul: 'Lihat perangkat di bus komputermu',
        isi: `- Linux: \`lspci -v\` menampilkan semua perangkat PCI beserta lebar jalurnya
- Windows: Device Manager, atau HWiNFO untuk rinciannya

Cari kartu grafis dan SSD-mu. Periksa apakah ia berjalan pada lebar jalur maksimalnya — SSD NVMe yang terpasang di slot x2 alih-alih x4 berjalan setengah kecepatan.` },
      { judul: 'Ukur lebar pita nyata',
        isi: `Buat program yang menyalin array besar berulang kali, lalu hitung berapa GB per detik yang tercapai.

Bandingkan dengan angka teori dari langkah kedua. Yang nyata selalu lebih rendah — itulah **efisiensi bus**, yang dipengaruhi overhead protokol dan pola aksesmu.` },
      { judul: 'Bedakan bus paralel dan serial',
        isi: `Dulu bus lebar dan paralel dianggap lebih cepat. Sekarang justru sebaliknya: PCIe, SATA, dan USB semuanya **serial**.

Sebabnya: pada kecepatan tinggi, jalur paralel bermasalah karena sinyalnya tidak sampai bersamaan — disebut *clock skew*. Jalur serial yang sangat cepat lebih mudah dijaga.

Ini contoh bagus bahwa "lebih lebar berarti lebih cepat" tidak selalu benar.` },
      { judul: 'Kenali arbitrase bus',
        isi: `Kalau beberapa perangkat ingin memakai bus bersamaan, harus ada yang mengatur giliran.

Cara yang lazim: **terpusat** dengan satu pengatur, atau **terdistribusi** dengan aturan prioritas.

Ini masalah yang persis sama dengan **sinkronisasi** di Sistem Operasi — sumber daya bersama yang diperebutkan, dan butuh aturan agar tidak kacau.` }
    ],
    cek: [
      'Kamu bisa menghitung batas memori sistem 32 bit dan menjelaskan kenapa angkanya 4 GB',
      'Lebar pita teori yang kamu hitung cocok dengan spesifikasi RAM yang tertulis',
      'Kamu tahu berapa lebar jalur PCIe yang dipakai kartu grafis atau SSD-mu'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',

  konsep: `
**Bus** adalah lintasan penghubung yang dipakai bersama oleh beberapa modul komputer. Sifat "**dipakai bersama**" inilah yang melahirkan hampir semua persoalan di topik ini: kalau satu jalur dipakai banyak pihak, harus ada aturan siapa boleh memakai kapan.

**Tiga modul yang dihubungkan** adalah CPU, memori, dan I/O.

**Struktur bus — tiga saluran**

- **Bus data** — menyalurkan data yang dipindahkan. **Lebarnya menentukan berapa bit yang bisa dipindahkan sekali waktu.**
- **Bus alamat** — menyalurkan alamat tujuan. **Lebarnya menentukan berapa banyak lokasi yang bisa direferensikan.**
- **Bus kontrol** — menyalurkan sinyal perintah dan pewaktuan, misalnya *memory read*, *memory write*, *I/O read*.

**Lebar bus dan akibatnya**

Slide kuliah menyebutkannya singkat, tetapi akibatnya besar:

- Makin lebar **bus data**, makin besar data yang dapat ditransfer sekali waktu.
- Makin lebar **bus alamat**, makin banyak lokasi yang dapat direferensikan.

Hubungannya dengan bus alamat bersifat **pangkat dua**: bus alamat selebar **n bit** bisa mengalamati **2^n** lokasi. Inilah sebabnya sistem 32 bit terbatas pada 4 GB — 2 pangkat 32 sama dengan sekitar 4 miliar lokasi.

**Jenis bus**

- **Dedicated bus** — bus yang khusus menyalurkan jenis informasi tertentu saja, misalnya data saja atau alamat saja.
- **Multiplexed bus** — satu bus dilalui informasi yang berbeda-beda, baik data, alamat, maupun sinyal kontrol, dengan metode multipleks.

Keuntungan multiplexed adalah **hanya memerlukan saluran sedikit sehingga hemat tempat**. Kerugiannya, **kecepatan transfer menurun** dan diperlukan **mekanisme kompleks untuk mengurai** data yang telah dimultipleks.

**Metode arbitrasi — siapa yang boleh memakai bus**

Karena bus dipakai bersama, harus ada yang menentukan giliran. Perangkat yang sedang berhak disebut **master**.

- **Tersentral** — ada satu pengontrol bus sentral atau **arbiter** yang mengatur penggunaan bus oleh modul. Arbiter bisa berupa modul tersendiri atau bagian dari fungsi CPU.
- **Terdistribusi** — setiap modul memiliki **logika pengontrol akses** sendiri yang mengatur pertukaran data melalui bus.

Intinya sama: kedua metode menugaskan satu perangkat, bisa modul I/O maupun CPU, untuk bertindak sebagai master pengontrol pertukaran.

**Metode pewaktuan**

- **Sinkron** — kejadian di bus ditentukan oleh sebuah **pewaktu (clock)**. Satu transmisi 1 ke 0 disebut siklus bus dan menentukan besarnya slot waktu. Semua modul bisa membaca siklus clock, dan biasanya satu siklus untuk satu kejadian. **Mudah diterapkan dan cepat**, tetapi **kurang fleksibel** menangani peralatan yang berbeda kecepatan. Cocok untuk modul yang sudah jelas karakteristiknya.
- **Asinkron** — kejadian di bus **bergantung pada kejadian sebelumnya**, sehingga diperlukan sinyal validasi untuk mengidentifikasi data yang ditransfer. Sistem ini **mampu menggabungkan modul yang berbeda kecepatan maupun teknologinya**, asalkan aturan transfernya sama.

**Contoh bus nyata**: ISA, PCI, USB, dan SCSI. USB punya keuntungan khusus berupa kemampuan pasang-cabut tanpa mematikan komputer, dan menyediakan daya lewat kabelnya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# Lebar bus alamat menentukan JANGKAUAN memori: 2^n lokasi\n\nfor n in [16, 20, 32, 40, 64]:\n    lokasi = 2 ** n\n    if lokasi >= 2**30:\n        ukuran = str(lokasi // 2**30) + " GB"\n    elif lokasi >= 2**20:\n        ukuran = str(lokasi // 2**20) + " MB"\n    else:\n        ukuran = str(lokasi // 2**10) + " KB"\n    print("bus alamat " + str(n).rjust(2) + " bit  ->  " +\n          format(lokasi, ",").rjust(22) + " lokasi  = " + ukuran)',
      penjelasan: `
Hubungan antara lebar bus alamat dan jangkauan memori bersifat **pangkat dua**, dan inilah yang menjelaskan banyak batasan yang pernah kamu dengar.

Setiap **satu bit** tambahan pada bus alamat **melipatgandakan** jangkauan. Bukan menambah sedikit — melipatgandakan.

Dari situ muncul angka-angka bersejarah yang mungkin sudah kamu kenal:

- **16 bit** → 64 KB. Inilah batas komputer 8-bit era 1970-an.
- **20 bit** → 1 MB. Batas legendaris Intel 8086, dan asal-usul kalimat yang sering dikutip tentang "cukup untuk siapa pun".
- **32 bit** → 4 GB. **Inilah sebabnya Windows 32-bit tidak bisa memakai RAM lebih dari 4 GB**, sekalipun kamu memasang 8 GB. Bukan karena perangkat lunaknya pelit, melainkan karena tidak ada nomor alamat untuk menunjuk byte di atas itu.
- **64 bit** → 16 exabyte. Jauh melampaui kebutuhan yang bisa dibayangkan sekarang, dan itulah sebabnya peralihan ke 64 bit dianggap akan bertahan sangat lama.

Perhatikan pembagian tugas antara kedua bus, karena ini sering ditanyakan:

- **Bus alamat** menentukan **berapa banyak** lokasi yang bisa dijangkau.
- **Bus data** menentukan **berapa banyak** bit yang bisa dipindahkan sekali jalan.

Keduanya tidak harus sama lebar. Prosesor 8088 memakai bus alamat 20 bit tetapi bus data hanya 8 bit — ia bisa menjangkau 1 MB, tetapi memindahkannya sedikit demi sedikit.
`
    },
    {
      bahasa: 'python',
      kode: '# Sinkron: semua bergerak mengikuti detak, terkunci\n#\n#  clock  ___|‾‾‾|___|‾‾‾|___|‾‾‾|___\n#  data      < D1  >< D2  >< D3  >\n#         setiap slot waktu SAMA panjang\n\n# Asinkron: pakai jabat tangan, tiap kejadian menunggu yang sebelumnya\n#\n#  master:  REQUEST  ‾‾‾‾|________________|‾‾‾\n#  slave :  ACK      _________|‾‾‾‾‾‾|________\n#         panjang waktunya BEBAS, ikut kesiapan slave',
      penjelasan: `
Perbedaan keduanya adalah pertukaran antara **kesederhanaan** dan **kelenturan**.

Pada **sinkron**, semua modul mengikuti satu detak bersama. Setiap kejadian dijatah satu slot waktu yang **sama panjangnya**, dan panjang slot itu harus ditetapkan mengikuti **perangkat paling lambat**.

Di situlah kelemahannya. Kalau ada satu perangkat lambat di bus, **semua perangkat ikut melambat** — meski perangkat cepat sebenarnya sudah selesai dan hanya menunggu slot berakhir. Slide kuliah menyebutnya "kurang fleksibel menangani peralatan yang beda kecepatan operasinya".

Karena itu sinkron dipilih untuk modul yang **sudah jelas karakteristiknya**, misalnya bus antara CPU dan memori yang kecepatannya diketahui pasti dan seragam.

Pada **asinkron**, tidak ada detak bersama. Setiap kejadian bergantung pada kejadian sebelumnya, dan diperlukan **sinyal validasi** untuk menandai bahwa datanya sudah sah. Polanya berupa **jabat tangan** (*handshaking*): master mengirim permintaan, slave menjawab siap, barulah data berpindah.

Keuntungannya besar: perangkat cepat selesai cepat, perangkat lambat diberi waktu selama yang ia butuhkan. Slide menyebut sistem ini "mampu menggabungkan kerja modul yang berbeda kecepatan maupun teknologinya, asalkan aturan transfernya sama".

Harganya adalah kerumitan. Setiap pemindahan butuh beberapa kali bolak-balik sinyal, dan untuk perangkat yang seragam kecepatannya, ini justru pemborosan.

Cara mengingatnya: **sinkron seperti aba-aba baris-berbaris**, semua melangkah bersama pada hitungan yang sama. **Asinkron seperti percakapan**, satu bicara lalu menunggu jawaban sebelum melanjutkan.
`
    }
  ],

  kode: {
    python: String.raw`# ============================================
# Bus: jangkauan alamat, lebar data, dan arbitrasi
# ============================================

# ---------- Bus alamat menentukan jangkauan ----------
print("--- lebar bus alamat -> jangkauan memori ---")
for n in [16, 20, 32, 64]:
    lokasi = 2 ** n
    print("  " + str(n).rjust(2) + " bit  ->  2^" + str(n) +
          " = " + format(lokasi, ",") + " lokasi")

# ---------- Bus data menentukan kecepatan pindah ----------
print("")
print("--- lebar bus data -> waktu memindahkan 1 MB ---")
DATA = 1024 * 1024          # byte
for lebar_bit in [8, 16, 32, 64]:
    lebar_byte = lebar_bit // 8
    siklus = DATA // lebar_byte
    print("  " + str(lebar_bit).rjust(2) + " bit  ->  " +
          format(siklus, ",").rjust(10) + " siklus bus")


# ============================================
# Arbitrasi: siapa jadi master
# ============================================

class ArbiterTersentral:
    """Satu pengontrol memutuskan giliran semua modul."""
    def __init__(self, modul):
        self.modul = modul
        self.giliran = 0

    def beri_izin(self):
        m = self.modul[self.giliran]
        self.giliran = (self.giliran + 1) % len(self.modul)
        return m


class ArbiterTerdistribusi:
    """Tiap modul punya logika sendiri; prioritas tertinggi menang."""
    def __init__(self, modul):
        self.modul = modul          # urutan = prioritas

    def beri_izin(self, yang_minta):
        for m in self.modul:
            if m in yang_minta:
                return m
        return None


modul = ["CPU", "Disk", "Jaringan", "Printer"]

print("")
print("--- arbitrasi tersentral (bergilir) ---")
a = ArbiterTersentral(modul)
for _ in range(6):
    print("  master:", a.beri_izin())

print("")
print("--- arbitrasi terdistribusi (prioritas) ---")
b = ArbiterTerdistribusi(modul)
for permintaan in [{"Disk", "Printer"}, {"Printer"}, {"CPU", "Jaringan"}]:
    print("  yang minta " + str(sorted(permintaan)).ljust(26) +
          "-> master: " + str(b.beri_izin(permintaan)))

# Keduanya menugaskan SATU perangkat sebagai master.
# Bedanya cuma siapa yang memutuskan.`
  },

  output: `--- lebar bus alamat -> jangkauan memori ---
  16 bit  ->  2^16 = 65,536 lokasi
  20 bit  ->  2^20 = 1,048,576 lokasi
  32 bit  ->  2^32 = 4,294,967,296 lokasi
  64 bit  ->  2^64 = 18,446,744,073,709,551,616 lokasi

--- lebar bus data -> waktu memindahkan 1 MB ---
   8 bit  ->   1,048,576 siklus bus
  16 bit  ->     524,288 siklus bus
  32 bit  ->     262,144 siklus bus
  64 bit  ->     131,072 siklus bus

--- arbitrasi tersentral (bergilir) ---
  master: CPU
  master: Disk
  master: Jaringan
  master: Printer
  master: CPU
  master: Disk

--- arbitrasi terdistribusi (prioritas) ---
  yang minta ['Disk', 'Printer']       -> master: Disk
  yang minta ['Printer']               -> master: Printer
  yang minta ['CPU', 'Jaringan']       -> master: CPU`,

  proyek: [
    {
      nama: 'Huruf b yang mengubah angka delapan kali (Diskusi kelompok, pertemuan 9)',
      isi: `Kelompokku mendiskusikan bus lama dan bus modern, dan menulis: PCI = 133 **Mbps**, PCIe = 16 **GBps**. Aku menghitungnya ulang:

- PCI klasik: 33,33 MHz × 4 byte = 133 **MB**/detik. Bukan megabit. Kalau dibaca sebagai megabit, nilainya terlihat delapan kali lebih kecil daripada kenyataannya.
- PCIe 3.0 dengan 16 jalur: 8 GT/detik × 16 jalur, dikurangi penyandian 128b/130b = **15,75 GB**/detik. Angka 16 itu benar, tetapi hanya untuk versi 3.0 dan 16 jalur.

Perbandingan yang adil jadi sekitar **118 kali**, bukan hampir seribu kali. Huruf kecil b berarti bit, huruf besar B berarti byte. Setiap kali menulis kecepatan, periksa hurufnya, versinya, dan jumlah jalurnya.

Diskusi itu juga mencatat hal penting: PCI paralel, sedangkan PCIe serial. Jalur serial menang karena puluhan kabel paralel sulit tiba **bersamaan** pada kecepatan tinggi. PCIe juga memberi setiap perangkat jalurnya sendiri, sehingga soal rebutan giliran yang kami bahas di pertanyaan ketiga jauh berkurang.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menukar peran bus data dan bus alamat.',
      kenapa: 'Keduanya sama-sama bus dan sama-sama diukur dalam bit, sehingga mudah tertukar. Padahal akibat lebarnya berbeda jenis: bus data menentukan berapa banyak bit dipindahkan sekali jalan, sedangkan bus alamat menentukan berapa banyak lokasi bisa dijangkau. Soal hitungan jangkauan memori akan salah total kalau memakai lebar bus data.',
      benar: 'Bus alamat menentukan jangkauan sebesar 2 pangkat n lokasi. Bus data menentukan berapa bit sekali pindah. Keduanya tidak harus sama lebar.'
    },
    {
      salah: 'Mengira sistem 32 bit tidak bisa memakai RAM di atas 4 GB karena keterbatasan sistem operasi.',
      kenapa: 'Batasnya berasal dari lebar bus alamat, yaitu 2 pangkat 32 sama dengan sekitar 4 miliar lokasi. Tidak ada nomor alamat untuk menunjuk byte di atas itu, sehingga memasang RAM lebih besar tidak menolong. Menyalahkan sistem operasi membuat orang mencari solusi perangkat lunak untuk masalah perangkat keras.',
      benar: 'Kaitkan langsung dengan lebar bus alamat. Jangkauan 2 pangkat 32 adalah batas keras, dan jalan keluarnya adalah bus alamat yang lebih lebar.'
    },
    {
      salah: 'Mengira pewaktuan sinkron selalu lebih cepat karena memakai clock.',
      kenapa: 'Slot waktu pada sinkron harus ditetapkan mengikuti perangkat paling lambat di bus, sehingga perangkat cepat ikut menunggu meski sudah selesai. Pada bus yang menghubungkan perangkat beragam kecepatan, asinkron justru lebih efisien karena tiap pemindahan hanya memakan waktu yang benar-benar dibutuhkan.',
      benar: 'Sinkron cepat dan sederhana untuk modul yang seragam dan sudah jelas karakteristiknya. Asinkron lebih luwes untuk modul yang berbeda-beda kecepatannya.'
    },
    {
      salah: 'Menganggap multiplexed bus selalu lebih baik karena hemat saluran.',
      kenapa: 'Penghematan tempatnya nyata, tetapi dibayar dengan kecepatan transfer yang menurun, karena data dan alamat harus bergantian lewat saluran yang sama. Selain itu diperlukan mekanisme kompleks untuk mengurai kembali informasi yang telah dimultipleks.',
      benar: 'Sebutkan pertukarannya sesuai slide: multiplexed hemat saluran tetapi lebih lambat dan lebih rumit, dedicated lebih cepat tetapi butuh lebih banyak jalur.'
    }
  ],

  analogi: `Bayangkan sebuah jalan raya satu jalur yang dipakai bersama seluruh warga kompleks.

**Bus data** adalah **lebar jalannya** — menentukan berapa banyak barang bisa lewat sekali angkut. **Bus alamat** adalah **sistem penomoran rumahnya** — menentukan sampai rumah nomor berapa kurir bisa mengantar. Nomor rumah tiga digit berarti maksimal seribu rumah, mau sepanjang apa pun jalannya.

Dari sini batas 4 GB jadi jelas: kalau nomor rumah cuma sampai 4 miliar, membangun rumah ke-4.000.000.001 percuma — **tidak ada alamat untuk menuliskannya**, jadi tidak ada kurir yang bisa menemukannya.

**Bus kontrol** adalah **rambu-rambunya**: perintah berhenti, jalan, ambil, antar.

**Arbitrasi** adalah aturan siapa boleh lewat duluan di persimpangan:

- **Tersentral** — ada **polisi lalu lintas** di tengah yang mengatur semuanya. Sederhana, tapi kalau polisinya pingsan, seluruh lalu lintas mati.
- **Terdistribusi** — tidak ada polisi, tapi **setiap pengemudi tahu aturan mainnya** dan mengalah sesuai prioritas. Lebih tahan gangguan, tapi tiap kendaraan jadi harus lebih pintar.

**Pewaktuan** adalah cara mengatur giliran:

- **Sinkron** adalah **lampu lalu lintas dengan hitungan tetap** — 30 detik untuk semua, tanpa peduli yang lewat sepeda atau truk. Sederhana dan tertib. Tapi kalau ada satu truk lambat, hitungan 30 detik itu harus dipatok mengikuti si truk, dan **semua sepeda ikut menunggu** meski sudah lewat sejak detik kelima.
- **Asinkron** adalah **persimpangan tanpa lampu, pakai lambaian tangan**. Kamu jalan, sampai, lalu melambai bahwa sudah aman. Yang cepat selesai cepat, yang lambat diberi waktu. Lebih efisien, tapi butuh lebih banyak isyarat bolak-balik.`,

  latihan: [
    'Sebutkan tiga saluran penyusun sistem bus beserta tugas masing-masing.',
    'Hitung berapa lokasi yang bisa dijangkau bus alamat 24 bit dan 36 bit. Jelaskan kenapa sistem 32 bit terbatas pada 4 GB.',
    'Jelaskan perbedaan dedicated bus dan multiplexed bus, lengkap dengan keuntungan dan kerugian multiplexed menurut slide kuliah.',
    'Jelaskan perbedaan arbitrasi tersentral dan terdistribusi, dan sebutkan persamaan tujuan keduanya.',
    'Jelaskan kenapa pewaktuan sinkron kurang cocok untuk bus yang menghubungkan perangkat dengan kecepatan sangat berbeda, lalu jelaskan bagaimana asinkron mengatasinya.',
    'Sebuah bus data selebar 16 bit dipakai memindahkan berkas 4 MB. Berapa siklus bus yang dibutuhkan? Bandingkan dengan bus 64 bit.'
  ],
  kunci: [
    {
      petunjuk: 'Apa yang dipindahkan, ke mana, dan kapan.',
      jawab: `| Saluran | Tugas | Lebarnya menentukan |
|---|---|---|
| Bus data | membawa isinya | berapa bit sekali pindah |
| Bus alamat | menunjuk tujuannya | berapa lokasi yang bisa dijangkau |
| Bus kontrol | memberi perintah dan aba-aba waktu | jenis perintah yang tersedia |

Perumpamaannya kurir paket: bus data adalah isi paketnya, bus alamat tulisan alamatnya, dan bus kontrol instruksi "antar" atau "jemput".

Bus alamat berjalan **satu arah**, dari CPU atau pengendali DMA. Bus data berjalan dua arah.`
    },
    {
      petunjuk: 'n bit bisa menunjuk 2 pangkat n lokasi.',
      bahasa: 'python',
      kode: `for n in (24, 32, 36):
    print(f"{n} bit: {2 ** n:>14,} lokasi = {2 ** n / 2 ** 30:g} GB")`,
      keluaran: `24 bit:     16,777,216 lokasi = 0.015625 GB
32 bit:  4,294,967,296 lokasi = 4 GB
36 bit: 68,719,476,736 lokasi = 64 GB`,
      catatan: `24 bit menjangkau **16 MB**, dan 36 bit menjangkau **64 GB**, dengan anggapan setiap lokasi berisi satu byte.

**Kenapa 32 bit terbatas 4 GB:** nomor alamat terbesar yang bisa ditulis dengan 32 angka biner adalah 4.294.967.295. Byte setelahnya tidak punya nomor, jadi tidak bisa diminta, walaupun kepingnya terpasang.

Setiap tambahan **satu bit** alamat menggandakan jangkauannya. Karena itu dari 32 ke 36 bit, jangkauannya menjadi 16 kali lipat.`
    },
    {
      petunjuk: 'Satu jalur untuk satu urusan, atau satu jalur untuk semua urusan secara bergantian.',
      jawab: `**Dedicated**: setiap jenis informasi punya jalur sendiri. Alamat dan data bisa dikirim bersamaan, jadi cepat, tetapi butuh banyak kabel.

**Multiplexed**: satu jalur dipakai bergantian. Mula-mula alamat, lalu data, dengan sinyal kontrol yang memberi tahu isinya apa.

| Multiplexed | |
|---|---|
| Keuntungan | salurannya sedikit, hemat tempat dan biaya |
| Kerugian | transfernya lebih lambat |
| Kerugian | butuh rangkaian untuk mengurai isinya |

Banyak bus modern, seperti USB dan PCI Express, malah memakai sangat sedikit jalur. Kecepatannya didapat dari detak yang sangat tinggi, bukan dari banyaknya kabel.`
    },
    {
      petunjuk: 'Siapa yang memutuskan giliran: satu wasit, atau semua pemain bersama-sama?',
      jawab: `| | Tersentral | Terdistribusi |
|---|---|---|
| Yang memutuskan | satu arbiter | setiap modul punya logikanya sendiri |
| Kelebihan | sederhana dan mudah diatur | tidak ada satu titik yang bisa melumpuhkan semuanya |
| Kekurangan | kalau arbiternya rusak, bus berhenti | rangkaian setiap modul lebih rumit |

**Persamaannya:** keduanya bertujuan memastikan hanya ada **satu master** dalam satu waktu. Kalau dua modul mengirim bersamaan di jalur yang sama, sinyalnya bercampur dan tidak terbaca.`
    },
    {
      petunjuk: 'Kalau semua orang harus melangkah bersama, siapa yang menentukan kecepatannya?',
      jawab: `**Sinkron:** semua kejadian mengikuti detak bersama. Detaknya harus cukup lambat supaya perangkat **paling lambat** sempat menjawab. Akibatnya perangkat cepat ikut menunggu.

**Asinkron:** tidak ada detak bersama. Kedua pihak saling memberi tanda:

1. Master: "alamat dan perintahnya sudah siap."
2. Perangkat: "datanya sudah siap." Ini datang kapan pun ia selesai.
3. Master: "sudah kuambil."
4. Perangkat: "baik, jalurnya kulepas."

Perangkat cepat menjawab cepat, perangkat lambat menjawab lambat, dan keduanya bisa memakai bus yang sama.

Harganya: saling memberi tanda memakan waktu. Untuk perangkat yang kecepatannya seragam, sinkron tetap lebih cepat.`
    },
    {
      petunjuk: 'Hitung berapa byte yang dibawa satu siklus.',
      jawab: `4 MB = 4 × 1024 × 1024 = 4.194.304 byte.

- **16 bit** membawa 2 byte per siklus: 4.194.304 / 2 = **2.097.152 siklus**
- **64 bit** membawa 8 byte per siklus: 4.194.304 / 8 = **524.288 siklus**

Bus 64 bit butuh seperempat siklusnya, karena lebarnya empat kali lipat.

Hitungan ini menganggap setiap siklus membawa data. Kenyataannya sebagian siklus terpakai untuk mengirim alamat dan menunggu memori.`
    }
  ]
});

TOPICS.push({
  id: 'orkom-bilangan',
  judul: 'Sistem Bilangan, Komplemen Dua & Floating Point',
  kategori: 'orkom',
  tag: [
    'biner',
    'heksadesimal',
    'komplemen dua',
    'overflow',
    'floating point',
    'IEEE 754'
  ],
  ringkas: 'Bagaimana angka positif, negatif, dan pecahan disimpan hanya dengan 0 dan 1, dan kenapa 0,1 + 0,2 bukan 0,3.',
  fungsi: `**Menjelaskan tingkah aneh angka di komputer, yang sebenarnya tidak aneh.**

Komputer hanya punya sejumlah bit yang terbatas untuk tiap angka. Dari keterbatasan itu lahir semua kejutan: angka yang tiba-tiba negatif, pecahan yang meleset sedikit, dan warna yang ditulis \`#0b7558\`.

Terpakai di:

- **Memilih tipe data** — kapan \`int\` cukup, kapan harus \`long\`
- **Uang** — kenapa harga tidak boleh disimpan sebagai \`float\`
- **Jaringan** — subnet mask dan alamat IP dihitung dalam biner
- **Keamanan** — overflow bilangan bulat adalah celah yang nyata
- **Debugging** — alamat memori, warna, dan isi berkas ditampilkan dalam heksadesimal`,
  feynman: {
    inti: `Bayangkan **penghitung kilometer** di motor lama dengan empat angka. Setelah 9999, ia kembali ke 0000. Komputer juga begitu: tempatnya terbatas, jadi hitungannya **berputar**.

Sekarang putar mundur dari 0000. Yang muncul 9999. Kalau kita sepakat "9999 berarti minus satu", kita punya bilangan negatif tanpa menambah apa pun. Itulah **komplemen dua**.

Untuk pecahan, komputer mirip orang yang hanya boleh membayar dengan setengah, seperempat, seperdelapan, dan seterusnya. Membayar 0,75 bisa pas. Membayar **0,1 tidak akan pernah pas**, hanya bisa sangat dekat.`,
    istilah: [
      {
        awam: 'penghitung kilometer yang kembali ke nol',
        teknis: 'overflow'
      },
      {
        awam: 'putar mundur dari nol',
        teknis: 'komplemen dua'
      },
      {
        awam: 'angka paling kiri penanda minus',
        teknis: 'bit tanda'
      },
      {
        awam: 'empat bit ditulis satu huruf',
        teknis: 'heksadesimal'
      },
      {
        awam: 'angka penting dan pangkatnya',
        teknis: 'mantissa dan eksponen'
      }
    ],
    uji: [
      'Kenapa 8 bit bertanda bisa sampai −128 tetapi hanya sampai +127?',
      'Bagaimana cara mengubah 5 menjadi −5 dalam komplemen dua?',
      'Kenapa uang lebih aman disimpan sebagai bilangan bulat?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa mengubah bilangan antarbasis di kertas, menghitung komplemen dua, dan meramal kapan angka akan meluap.',
    alat: [
      'Kertas',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Ubah 45 ke biner dengan membagi dua',
        isi: '45 ÷ 2 = 22 sisa **1**, 22 ÷ 2 = 11 sisa **0**, 11 → sisa **1**, 5 → **1**, 2 → **0**, 1 → **1**. Baca sisa dari bawah ke atas: `101101`.'
      },
      {
        judul: 'Kelompokkan empat bit menjadi heksadesimal',
        isi: '`0010 1101` menjadi `2` dan `D`, jadi `0x2D`. Selalu kelompokkan dari **kanan**, dan tambahkan nol di kiri kalau kurang.'
      },
      {
        judul: 'Buat bilangan negatif',
        isi: 'Untuk −45 dalam 8 bit: tulis 45 sebagai `00101101`, balik semua bit menjadi `11010010`, lalu tambah 1 menjadi `11010011`.'
      },
      {
        judul: 'Buktikan dengan menjumlahkan',
        isi: '`00101101 + 11010011 = 1 00000000`. Bit kesembilan dibuang karena tempatnya hanya delapan. Hasilnya nol, jadi benar.'
      },
      {
        judul: 'Pancing overflow',
        isi: 'Hitung 100 + 50 dalam 8 bit bertanda. Hasilnya −106. Jelaskan kenapa sebelum menjalankan kodenya.'
      },
      {
        judul: 'Bedah 0,1 di Python',
        isi: 'Ketik `from decimal import Decimal; Decimal(0.1)`. Yang muncul adalah nilai yang sebenarnya disimpan, bukan 0,1.'
      }
    ],
    cek: [
      'Kamu bisa mengubah satu bita ke heksadesimal tanpa kalkulator',
      'Kamu bisa menyebut rentang bilangan bertanda untuk n bit',
      'Kamu bisa menjelaskan kenapa `0.1 + 0.2 == 0.3` bernilai False'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',
  konsep: `**Basis bilangan**

Nilai sebuah angka ditentukan oleh tempatnya. Di desimal tempatnya bernilai 1, 10, 100. Di biner 1, 2, 4, 8, 16.

| Desimal | Biner | Heksadesimal |
|---|---|---|
| 5 | 0101 | 5 |
| 10 | 1010 | A |
| 15 | 1111 | F |
| 45 | 0010 1101 | 2D |
| 255 | 1111 1111 | FF |

Heksadesimal populer karena **satu angkanya tepat empat bit**, jadi satu bita selalu dua angka.

**Bilangan bertanda: komplemen dua**

Cara mengubah tanda: **balik semua bit, lalu tambah satu**.

- Rentang n bit: dari \`−2^(n−1)\` sampai \`2^(n−1) − 1\`. Untuk 8 bit: −128 sampai 127.
- Untuk 32 bit: −2.147.483.648 sampai 2.147.483.647.
- Bit paling kiri bernilai 1 berarti negatif.

Kenapa tidak memakai satu bit khusus untuk tanda saja? Karena akan ada dua nol (+0 dan −0), dan rangkaian penjumlahnya harus berbeda untuk negatif. Dengan komplemen dua, **pengurangan cukup memakai penjumlah yang sama**.

**Overflow**

Terjadi saat hasil tidak muat. Tandanya mudah: dua bilangan **positif** dijumlahkan hasilnya **negatif**, atau sebaliknya. Dua bilangan yang berbeda tanda tidak mungkin meluap saat dijumlahkan.

**Pecahan: IEEE 754**

Bentuknya seperti notasi ilmiah, yaitu tanda × 1,mantissa × 2^eksponen.

| Bagian | float (32 bit) | double (64 bit) |
|---|---|---|
| Tanda | 1 | 1 |
| Eksponen | 8 | 11 |
| Mantissa | 23 | 52 |
| Ketelitian | sekitar 7 angka | sekitar 15–16 angka |

Contoh: −6,5 = −110,1 biner = −1,101 × 2². Eksponen disimpan sebagai 2 + 127 = 129.

Ada juga nilai khusus: tak hingga, dan **NaN** (bukan angka), yang tidak sama dengan apa pun termasuk dirinya sendiri.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def komplemen_dua(n, bit=8):
    return format(n & (2**bit - 1), "0" + str(bit) + "b")

print(komplemen_dua(45))
print(komplemen_dua(-45))`,
      penjelasan: `Python tidak membatasi ukuran bilangan bulat, jadi kita harus memaksanya ke 8 bit dengan \`& 255\`.

Operasi \`&\` dengan \`11111111\` hanya mempertahankan delapan bit terakhir. Untuk bilangan negatif, Python bersikap seolah-olah ada bit 1 tak terhingga di sebelah kiri, sehingga delapan bit terakhirnya persis komplemen dua.

Di C atau Java kamu tidak perlu melakukan ini, karena ukuran \`int\` memang sudah tetap. Di sana pemotongan terjadi sendiri, dan itulah asal overflow yang diam-diam.`
    },
    {
      bahasa: 'python',
      kode: `print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
print(abs((0.1 + 0.2) - 0.3) < 1e-9)
print(10 + 20 == 30)          # rupiah atau sen: selalu bulat`,
      penjelasan: `0,1 dalam biner adalah \`0,000110011001100...\` yang berulang selamanya, seperti 1/3 di desimal. Karena tempatnya 52 bit, sisanya dibulatkan.

Dua cara yang benar:

- **Bandingkan selisihnya**, bukan kesamaannya. Tanyakan "apakah cukup dekat?"
- **Untuk uang, pakai bilangan bulat** (rupiah atau sen), atau \`DECIMAL\` di basis data.

Ini bukan kesalahan Python. JavaScript, Java, C, dan Excel memakai standar IEEE 754 yang sama.`
    }
  ],
  kode: {
    python: String.raw`import struct
from decimal import Decimal

def ke_biner(n):
    """Bagi dua berulang, kumpulkan sisanya dari bawah."""
    if n == 0:
        return "0"
    hasil = ""
    while n > 0:
        hasil = str(n % 2) + hasil
        n = n // 2
    return hasil

def bit8(n):
    return format(n & 0xFF, "08b")

def baca_bertanda(teks):
    """Bit paling kiri bernilai NEGATIF, sisanya positif."""
    nilai = -int(teks[0]) * 2 ** (len(teks) - 1)
    for i, b in enumerate(teks[1:], start=2):
        nilai += int(b) * 2 ** (len(teks) - i)
    return nilai

print("== Ubah basis ==")
for n in (45, 255):
    print(n, "->", ke_biner(n), "->", hex(n))

print("\n== Komplemen dua 8 bit ==")
for n in (45, -45, 127, -128, -1):
    print(str(n).rjust(5), bit8(n), "dibaca lagi:", baca_bertanda(bit8(n)))

print("\n== Penjumlahan yang meluap ==")
for a, b in ((100, 27), (100, 50), (-100, -50)):
    hasil = baca_bertanda(bit8(a + b))
    print(a, "+", b, "=", hasil, "(seharusnya", str(a + b) + ")",
          "OVERFLOW" if hasil != a + b else "aman")

print("\n== Isi float 32 bit ==")
for x in (-6.5, 0.1):
    b = format(struct.unpack(">I", struct.pack(">f", x))[0], "032b")
    eks = int(b[1:9], 2)
    print(x, "tanda", b[0], "eksponen", eks, "- 127 =", eks - 127, "mantissa", b[9:])

print("\n== Nilai 0.1 yang benar-benar disimpan ==")
print(Decimal(0.1))`
  },
  output: `== Ubah basis ==
45 -> 101101 -> 0x2d
255 -> 11111111 -> 0xff

== Komplemen dua 8 bit ==
   45 00101101 dibaca lagi: 45
  -45 11010011 dibaca lagi: -45
  127 01111111 dibaca lagi: 127
 -128 10000000 dibaca lagi: -128
   -1 11111111 dibaca lagi: -1

== Penjumlahan yang meluap ==
100 + 27 = 127 (seharusnya 127) aman
100 + 50 = -106 (seharusnya 150) OVERFLOW
-100 + -50 = 106 (seharusnya -150) OVERFLOW

== Isi float 32 bit ==
-6.5 tanda 1 eksponen 129 - 127 = 2 mantissa 10100000000000000000000
0.1 tanda 0 eksponen 123 - 127 = -4 mantissa 10011001100110011001101

== Nilai 0.1 yang benar-benar disimpan ==
0.1000000000000000055511151231257827021181583404541015625`,
  proyek: [
    {
      nama: 'Suhu 36,6 dan harga Rp14 (Praktikum Alpro, pertemuan 1)',
      isi: `Di praktikum pertamaku, angka sudah menimbulkan dua kejutan: \`suhu = 36,6\` menjadi dua angka karena koma, dan harga beras tampil Rp14 per kilogram. Keduanya bukan soal biner, tetapi pertanyaan di baliknya sama: **bagaimana komputer menyimpan angka yang kumaksud?**

Untuk catatan ini aku memeriksa 36,6 lebih dalam. Bahkan setelah komanya diganti titik, nilai yang tersimpan bukan 36,6 tepat, melainkan 36,60000000000000142... Untuk suhu, selisih itu tidak berarti apa-apa. Untuk saldo yang dijumlahkan ribuan kali, selisih kecil bisa menjadi satu rupiah yang tidak bisa dijelaskan.`
    },
    {
      nama: 'Subnet mask adalah deretan bit (Praktikum Jarkom)',
      isi: 'LAN kelompokku memakai 192.168.30.0/24. Angka 24 itu jumlah bit bernilai 1 di depan: `11111111.11111111.11111111.00000000`, atau 255.255.255.0. Setelah paham bahwa 255 hanyalah delapan bit yang semuanya menyala, subnetting berhenti terasa seperti hafalan.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menyimpan uang sebagai float atau double.',
      kenapa: 'Pecahan seperti 0,1 tidak bisa disimpan tepat, sehingga jumlahan banyak transaksi meleset sedikit demi sedikit.',
      benar: 'Simpan dalam satuan terkecil sebagai bilangan bulat, atau pakai DECIMAL di basis data.'
    },
    {
      salah: 'Membandingkan dua pecahan dengan tanda sama dengan.',
      kenapa: 'Dua jalan hitung yang secara matematika sama bisa menghasilkan pembulatan berbeda di bit terakhir.',
      benar: 'Periksa apakah selisihnya lebih kecil dari batas yang masuk akal.'
    },
    {
      salah: 'Mengira komplemen dua hanya membalik bit.',
      kenapa: 'Membalik saja menghasilkan komplemen satu, yang nilainya meleset satu dan masih punya dua nol.',
      benar: 'Balik semua bit, lalu tambah satu.'
    },
    {
      salah: 'Mengira bilangan yang meluap akan memunculkan galat.',
      kenapa: 'Di C dan Java penjumlahan int yang meluap berjalan tanpa peringatan. Di C bahkan perilakunya untuk bilangan bertanda tidak didefinisikan standar.',
      benar: 'Periksa batasnya sebelum menghitung, atau pakai tipe yang lebih lebar.'
    }
  ],
  analogi: `Bayangkan jam dinding dengan 12 angka. Kalau sekarang pukul 10 dan kamu menambah 5 jam, jarumnya menunjuk 3, bukan 15. Tidak ada yang rusak, tempatnya memang hanya dua belas. Itulah **overflow**.

Mundur 1 jam di jam dinding sama dengan maju 11 jam. Jadi pengurangan bisa dilakukan dengan penjumlahan. Itulah inti **komplemen dua**.

Sedangkan **floating point** seperti menulis jarak di kartu kecil: hanya muat beberapa angka penting dan satu pangkat. "1,496 × 10⁸ km" bagus untuk jarak bumi ke matahari, tetapi kartu yang sama tidak bisa mencatat selisih satu sentimeter di sana.`,
  latihan: [
    'Ubah 156 ke biner dan heksadesimal di kertas, lalu periksa dengan Python.',
    'Tulis −20 dalam komplemen dua 8 bit. Jumlahkan dengan +20 dan tunjukkan hasilnya nol.',
    'Tentukan rentang bilangan bertanda dan tidak bertanda untuk 16 bit.',
    'Tanpa menjalankan kode, ramalkan hasil 120 + 10 dalam 8 bit bertanda.',
    'Ubah 0,625 menjadi pecahan biner. Kenapa yang ini bisa tepat sedangkan 0,1 tidak?'
  ],
  kunci: [
    {
      petunjuk: 'Bagi 156 dengan 2 terus-menerus dan catat sisanya, atau pecah menjadi 128 + 16 + 8 + 4.',
      jawab: `156 = 128 + 16 + 8 + 4, jadi binernya **10011100**.

Kelompokkan empat-empat dari kanan: 1001 dan 1100. Menjadi 9 dan C, sehingga heksadesimalnya **9C**.`,
      bahasa: 'python',
      kode: `print(bin(156), hex(156))
print(int("10011100", 2), int("9C", 16))`,
      keluaran: `0b10011100 0x9c
156 156`,
      catatan: 'Periksa dengan tangan: 9 × 16 + 12 = 144 + 12 = 156.'
    },
    {
      petunjuk: 'Tulis +20, balik semua bitnya, lalu tambah 1.',
      jawab: `1. +20 = 00010100
2. Balik semua bit: 11101011
3. Tambah 1: **11101100**

Penjumlahannya: 00010100 + 11101100 = 1 00000000. Hasilnya 9 bit. Dalam 8 bit, angka 1 paling kiri terbuang, dan tersisa **00000000**.`,
      bahasa: 'python',
      kode: `a, b = 0b00010100, 0b11101100
print(f"{a:08b} + {b:08b} = {a + b:09b}, disimpan 8 bit: {(a + b) & 0xFF:08b}")
print("11101100 dibaca bertanda:", b - 256)`,
      keluaran: `00010100 + 11101100 = 100000000, disimpan 8 bit: 00000000
11101100 dibaca bertanda: -20`,
      catatan: 'Inilah tujuan komplemen dua: penjumlahan biasa langsung benar untuk bilangan negatif, sehingga ALU tidak perlu rangkaian pengurangan tersendiri.'
    },
    {
      petunjuk: 'Banyaknya pola tetap 2 pangkat 16. Yang berbeda hanya cara membaginya.',
      jawab: `| Jenis | Rentang |
|---|---|
| Tidak bertanda | 0 sampai 65.535, yaitu 2¹⁶ − 1 |
| Bertanda | −32.768 sampai 32.767, yaitu −2¹⁵ sampai 2¹⁵ − 1 |

Sisi negatifnya punya satu bilangan lebih banyak, karena nol mengambil satu tempat di sisi yang tidak negatif.

Akibat yang jarang disadari: −32.768 tidak punya pasangan positif dalam 16 bit. Mengambil nilai mutlaknya menghasilkan −32.768 lagi.`
    },
    {
      petunjuk: 'Batas atasnya 127. Lewati batas itu, lalu ke mana?',
      jawab: `120 + 10 = 130, sedangkan batas atas 8 bit bertanda 127. Kelebihannya 3.

Setelah 127, polanya berputar ke −128. Jadi 128 menjadi −128, 129 menjadi −127, dan 130 menjadi **−126**.

Cara cepat: 130 − 256 = **−126**.`,
      bahasa: 'python',
      kode: `x = (120 + 10) & 0xFF
print(f"{x:08b} dibaca bertanda: {x - 256 if x > 127 else x}")`,
      keluaran: '10000010 dibaca bertanda: -126',
      catatan: 'Tandanya jelas salah: dua bilangan positif dijumlahkan, hasilnya negatif. Itulah **overflow**, dan prosesor menandainya dengan flag, bukan menghentikan program.'
    },
    {
      petunjuk: 'Kalikan dengan 2 berulang kali dan catat angka di depan koma.',
      jawab: `1. 0,625 × 2 = **1**,25
2. 0,25 × 2 = **0**,5
3. 0,5 × 2 = **1**,0, selesai

Jadi 0,625 = **0,101** biner, yaitu 1/2 + 1/8.`,
      bahasa: 'python',
      kode: `def biner(x, batas=20):
    angka = ""
    while x and len(angka) < batas:
        x *= 2
        angka += str(int(x))
        x -= int(x)
    return "0." + angka + ("..." if x else "")

print("0.625 =", biner(0.625))
print("0.1   =", biner(0.1))
print(f"0.1 yang tersimpan: {0.1:.20f}")`,
      keluaran: `0.625 = 0.101
0.1   = 0.00011001100110011001...
0.1 yang tersimpan: 0.10000000000000000555`,
      catatan: `**0,625 tepat** karena penyebutnya pangkat dua: 5/8. **0,1 tidak bisa tepat** karena 1/10 punya faktor 5 di penyebutnya, sehingga pola 0011 berulang tanpa akhir, seperti 1/3 dalam desimal.

Karena itu uang sebaiknya disimpan sebagai bilangan bulat dalam satuan terkecil, bukan sebagai \`float\`.`
    }
  ]
});

TOPICS.push({
  id: 'orkom-gerbang-logika',
  judul: 'Gerbang Logika & Rangkaian Penjumlah',
  kategori: 'orkom',
  tag: [
    'gerbang logika',
    'AND',
    'OR',
    'XOR',
    'NAND',
    'half adder',
    'full adder',
    'flip-flop',
    'multiplexer'
  ],
  ringkas: 'Dari sakelar sederhana sampai rangkaian yang bisa menjumlah dan mengingat.',
  fungsi: `**Menjawab pertanyaan paling dasar: bagaimana benda mati bisa berhitung?**

Prosesor berisi miliaran sakelar. Beberapa sakelar membentuk satu gerbang, beberapa gerbang membentuk penjumlah, dan penjumlah menjadi inti ALU. Halaman ini menelusuri tangga itu dari bawah.

Terpakai di:

- **ALU** — semua operasi hitung prosesor dibangun dari gerbang
- **Memori** — satu bit register disimpan oleh flip-flop
- **Pemrograman tingkat rendah** — operator \`&\`, \`|\`, \`^\`, dan \`<<\`
- **Mikrokontroler** — membaca sensor dan menyalakan perangkat lewat bit
- **Pemulihan data** — RAID dan paritas memakai XOR`,
  feynman: {
    inti: `**AND** seperti pintu dengan dua kunci: kedua kunci harus diputar. **OR** seperti bel rumah dengan dua tombol: salah satu ditekan, bunyi. **NOT** membalik: menyala jadi mati.

**XOR** seperti lampu tangga dengan dua sakelar, di atas dan di bawah. Lampu menyala kalau posisi keduanya **berbeda**.

Sekarang keajaibannya. Menjumlah 1 + 1 dalam biner hasilnya \`10\`: tulis 0, simpan 1. Angka yang ditulis persis XOR, dan angka yang disimpan persis AND. Jadi dua gerbang sudah cukup untuk menjumlah.`,
    istilah: [
      {
        awam: 'pintu dengan dua kunci',
        teknis: 'gerbang AND'
      },
      {
        awam: 'lampu tangga dua sakelar',
        teknis: 'gerbang XOR'
      },
      {
        awam: 'angka yang ditulis',
        teknis: 'sum'
      },
      {
        awam: 'angka yang disimpan',
        teknis: 'carry'
      },
      {
        awam: 'tempat menitip satu bit',
        teknis: 'flip-flop'
      },
      {
        awam: 'pemilih saluran',
        teknis: 'multiplexer'
      }
    ],
    uji: [
      'Kenapa half adder tidak cukup untuk menjumlah bilangan delapan bit?',
      'Bagaimana rangkaian penjumlah dipakai untuk mengurang?',
      'Apa beda rangkaian kombinasional dan sekuensial?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menyusun penjumlah 4 bit dari gerbang dasar, dan membuktikannya untuk semua masukan.',
    alat: [
      'Python 3',
      'Logisim Evolution (gratis) kalau ingin menggambar rangkaiannya'
    ],
    langkah: [
      {
        judul: 'Hafalkan empat tabel kebenaran',
        isi: 'AND, OR, XOR, dan NOT. Tidak lebih dari sepuluh baris seluruhnya.'
      },
      {
        judul: 'Turunkan half adder dari tabel',
        isi: 'Tulis semua penjumlahan dua bit: 0+0, 0+1, 1+0, 1+1. Lihat kolom hasil dan kolom simpanan. Yang satu cocok dengan XOR, yang lain dengan AND.'
      },
      {
        judul: 'Tambahkan simpanan dari kolom sebelumnya',
        isi: 'Full adder menerima **tiga** masukan. Susun dari dua half adder dan satu OR.'
      },
      {
        judul: 'Rangkai empat full adder',
        isi: 'Simpanan dari bit ke-0 masuk ke bit ke-1, dan seterusnya. Persis seperti menyimpan saat menjumlah bersusun.'
      },
      {
        judul: 'Uji semua kemungkinan',
        isi: 'Untuk 4 bit hanya ada 16 × 16 = 256 pasangan. Uji semuanya dengan perulangan. Ini bukan contoh, ini **bukti**.'
      },
      {
        judul: 'Jadikan pengurang',
        isi: 'Balik semua bit B dengan XOR, dan beri simpanan awal 1. Itu komplemen dua, jadi A + (−B).'
      }
    ],
    cek: [
      'Penjumlahmu benar untuk semua 256 pasangan',
      'Rangkaian yang sama bisa mengurang hanya dengan satu bit kendali',
      'Kamu bisa menggambar half adder tanpa melihat catatan'
    ]
  },
  judulLogicSyntax: 'Bedah Rangkaian — kenapa begitu',
  konsep: `**Gerbang dasar**

| A | B | AND | OR | XOR | NAND | NOR |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 |

**NAND bersifat universal.** Semua gerbang lain bisa dibuat hanya dari NAND. Pabrik menyukainya karena cukup membuat satu jenis dengan sangat baik.

**Rangkaian kombinasional** — keluarannya hanya bergantung pada masukan saat ini.

- **Half adder**: sum = A XOR B, carry = A AND B
- **Full adder**: menerima carry dari kolom sebelumnya. sum = A XOR B XOR Cin, dan carry keluar bernilai 1 kalau minimal dua masukan bernilai 1.
- **Multiplexer**: memilih satu dari beberapa masukan memakai bit pemilih. ALU memakainya untuk memilih hasil operasi mana yang dikeluarkan.
- **Decoder**: mengubah nomor menjadi satu saluran yang menyala. Dipakai untuk memilih alamat memori.

**Rangkaian sekuensial** — keluarannya juga bergantung pada **keadaan sebelumnya**, jadi bisa mengingat.

- **Latch SR**: dua gerbang NOR yang saling memberi masukan. Satu masukan menyalakan, satu mematikan, dan saat keduanya nol ia **mengingat**.
- **D flip-flop**: menyalin masukannya hanya saat detak clock naik. Delapan flip-flop menjadi register 8 bit.

**Masalah penjumlah berantai**

Di *ripple carry adder*, bit terakhir harus menunggu simpanan merambat dari bit pertama. Untuk 64 bit, rambatannya panjang. Prosesor sungguhan memakai *carry lookahead*, yaitu menghitung simpanan lebih awal dengan gerbang tambahan. Ini tukar-menukar klasik: lebih banyak komponen demi lebih cepat.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def nand(a, b): return 1 - (a & b)

def not_(a):    return nand(a, a)
def and_(a, b): return not_(nand(a, b))
def or_(a, b):  return nand(not_(a), not_(b))
def xor(a, b):
    n = nand(a, b)
    return nand(nand(a, n), nand(b, n))

for a in (0, 1):
    for b in (0, 1):
        print(a, b, "AND", and_(a, b), "OR", or_(a, b), "XOR", xor(a, b))`,
      penjelasan: `Seluruh gerbang di atas hanya memakai satu fungsi: \`nand\`.

- **NOT**: beri masukan yang sama ke kedua kaki NAND.
- **AND**: NAND lalu dibalik.
- **OR**: hukum De Morgan. "A atau B" sama dengan "bukan (bukan A dan bukan B)". Ini hukum yang sama dengan di Logika Informatika, sekarang berwujud kabel.
- **XOR**: butuh empat NAND.

Karena semuanya bisa dari NAND, dan penjumlah bisa dari XOR, AND, serta OR, maka **seluruh ALU bisa dibangun dari satu jenis gerbang**.`
    },
    {
      bahasa: 'python',
      kode: `def latch_sr(s, r, q, qb):
    for _ in range(4):               # biarkan sinyalnya tenang
        q, qb = 1 - (r | qb), 1 - (s | q)
    return q, qb

q, qb = 0, 1
for s, r, arti in ((1, 0, "set"), (0, 0, "ingat"), (0, 1, "reset"), (0, 0, "ingat")):
    q, qb = latch_sr(s, r, q, qb)
    print("S =", s, "R =", r, "->", q, arti)`,
      penjelasan: `Perhatikan baris "ingat". Masukannya sama-sama 0 dan 0, tetapi keluarannya **berbeda**: pertama 1, lalu 0. Artinya rangkaian ini menyimpan sejarah.

Rahasianya umpan balik: keluaran gerbang yang satu menjadi masukan gerbang yang lain. Selama listriknya ada, keduanya saling mempertahankan.

Masukan S = 1 dan R = 1 bersamaan dilarang, karena keduanya memaksa keluaran nol dan keadaan setelahnya tidak bisa diramal. D flip-flop menghindari masalah ini dengan hanya menerima satu masukan data.

Ini juga sebabnya RAM dan register kehilangan isi saat listrik padam.`
    }
  ],
  kode: {
    python: String.raw`def half_adder(a, b):
    return a ^ b, a & b                    # (sum, carry)

def full_adder(a, b, cin):
    s1, c1 = half_adder(a, b)
    s2, c2 = half_adder(s1, cin)
    return s2, c1 | c2

def ke_bit(n, lebar):
    return [(n >> i) & 1 for i in range(lebar)]     # indeks 0 = bit terkecil

def ke_angka(bit):
    return sum(b << i for i, b in enumerate(bit))

def tambah_kurang(a, b, kurang=0, lebar=4):
    """kurang=1 -> balik B dengan XOR dan mulai dengan carry 1."""
    carry = kurang
    hasil = []
    for x, y in zip(ke_bit(a, lebar), ke_bit(b, lebar)):
        s, carry = full_adder(x, y ^ kurang, carry)
        hasil.append(s)
    return ke_angka(hasil), carry

print("Half adder")
for a in (0, 1):
    for b in (0, 1):
        s, c = half_adder(a, b)
        print("  " + str(a), "+", b, "= simpan", c, "tulis", s)

print("\n0110 + 0111, langkah demi langkah")
carry = 0
for i, (x, y) in enumerate(zip(ke_bit(6, 4), ke_bit(7, 4))):
    masuk = carry
    s, carry = full_adder(x, y, carry)
    print("  bit", i, ":", x, "+", y, "+ carry", masuk, "-> tulis", s, "simpan", carry)

salah = 0
for a in range(16):
    for b in range(16):
        if tambah_kurang(a, b)[0] != (a + b) % 16: salah += 1
        if tambah_kurang(a, b, 1)[0] != (a - b) % 16: salah += 1
print("\nDiuji 512 perhitungan, salah:", salah)
print("6 + 7 =", tambah_kurang(6, 7)[0], "| 9 - 4 =", tambah_kurang(9, 4, 1)[0])
print("9 + 9 =", tambah_kurang(9, 9), "<- carry 1: tidak muat di 4 bit")`
  },
  output: `Half adder
  0 + 0 = simpan 0 tulis 0
  0 + 1 = simpan 0 tulis 1
  1 + 0 = simpan 0 tulis 1
  1 + 1 = simpan 1 tulis 0

0110 + 0111, langkah demi langkah
  bit 0 : 0 + 1 + carry 0 -> tulis 1 simpan 0
  bit 1 : 1 + 1 + carry 0 -> tulis 0 simpan 1
  bit 2 : 1 + 1 + carry 1 -> tulis 1 simpan 1
  bit 3 : 0 + 0 + carry 1 -> tulis 1 simpan 0

Diuji 512 perhitungan, salah: 0
6 + 7 = 13 | 9 - 4 = 5
9 + 9 = (2, 1) <- carry 1: tidak muat di 4 bit`,
  proyek: [
    {
      nama: 'Satu gerbang yang tidak bisa dipelajari satu neuron (Praktikum Kecerdasan Buatan)',
      isi: `Di praktikum KB, perceptron tunggal berhasil mempelajari **OR**. Untuk **XOR**, praktikumnya pindah ke jaringan dengan lapisan tersembunyi.

Alasannya terlihat dari tabel di atas. Hasil OR bisa dipisahkan dengan satu garis lurus, sedangkan hasil XOR yang bernilai 1 letaknya bersilangan. Di rangkaian pun begitu: AND, OR, dan NAND masing-masing satu gerbang sederhana, sementara XOR harus disusun dari beberapa. Dua mata kuliah, batasan yang sama.`
    },
    {
      nama: 'Memulihkan cakram yang hilang (Tugas Orkom)',
      isi: 'Tugas RAID-ku bertumpu pada satu sifat XOR: kalau P = A XOR B XOR C, maka B = P XOR A XOR C. Aku mengujinya dengan tiga data 8 bit, membuang yang kedua, dan mendapatkannya kembali persis. Gerbang yang sama dengan yang menulis angka di half adder ternyata juga menjaga data di peladen.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menganggap OR sama dengan XOR.',
      kenapa: 'Dalam bahasa sehari-hari "teh atau kopi" biasanya berarti pilih satu. Di logika, OR tetap bernilai 1 saat keduanya 1.',
      benar: 'OR: minimal satu. XOR: tepat berbeda. Bedanya hanya di baris 1 dan 1, dan baris itu yang menentukan penjumlahan.'
    },
    {
      salah: 'Memakai half adder untuk semua kolom.',
      kenapa: 'Mulai kolom kedua ada simpanan dari kolom sebelumnya, jadi masukannya tiga. Half adder hanya punya dua kaki.',
      benar: 'Half adder hanya cukup untuk bit paling kanan. Sisanya full adder.'
    },
    {
      salah: 'Tertukar antara && dan & di kode.',
      kenapa: '&& bekerja pada nilai benar atau salah, sedangkan & bekerja pada tiap bit. 6 && 1 bernilai benar, tetapi 6 & 1 bernilai 0.',
      benar: 'Pakai && untuk syarat, dan & untuk mengolah bit.'
    },
    {
      salah: 'Mengira semua rangkaian bisa mengingat.',
      kenapa: 'Rangkaian kombinasional seperti penjumlah langsung berubah begitu masukannya berubah.',
      benar: 'Untuk mengingat dibutuhkan umpan balik, yaitu latch atau flip-flop.'
    }
  ],
  analogi: `Bayangkan sekelompok anak menjumlah bersusun di papan, satu anak per kolom.

Anak paling kanan hanya melihat dua angka. Dia menulis hasilnya dan berteriak "simpan satu!" ke anak di sebelah kirinya. Anak berikutnya melihat dua angka **ditambah** teriakan tadi. Begitu seterusnya sampai ujung kiri.

Setiap anak tidak perlu pintar. Dia hanya hafal delapan kemungkinan. Tetapi bersama-sama mereka bisa menjumlah angka sebesar apa pun.

Kelemahannya juga terlihat: anak paling kiri harus menunggu semua teriakan. Prosesor cepat menempatkan satu pengawas yang bisa melihat semua kolom sekaligus dan memberi tahu simpanannya lebih dulu.`,
  latihan: [
    'Buat tabel kebenaran full adder lengkap dengan delapan baris.',
    'Tunjukkan bahwa NOR juga universal dengan membuat NOT, OR, dan AND hanya dari NOR.',
    'Rancang multiplexer 2 ke 1: keluarannya A kalau pemilih 0, dan B kalau pemilih 1. Tulis rumusnya.',
    'Bagaimana cara mendeteksi overflow bertanda dari dua carry terakhir?',
    'Hitung berapa gerbang NAND yang dibutuhkan untuk satu full adder.'
  ],
  kunci: [
    {
      petunjuk: 'Jumlahkan ketiga masukannya. Hasilnya 0 sampai 3, dan ditulis dalam dua bit.',
      bahasa: 'python',
      kode: `from itertools import product

print("A B Cin | Cout S")
for a, b, c in product((0, 1), repeat=3):
    s = a ^ b ^ c
    keluar = (a & b) | (c & (a ^ b))
    assert 2 * keluar + s == a + b + c
    print(a, b, c, "  |", keluar, "  ", s)`,
      keluaran: `A B Cin | Cout S
0 0 0   | 0    0
0 0 1   | 0    1
0 1 0   | 0    1
0 1 1   | 1    0
1 0 0   | 0    1
1 0 1   | 1    0
1 1 0   | 1    0
1 1 1   | 1    1`,
      catatan: 'Cara mengingatnya: **S** bernilai 1 kalau banyaknya angka 1 **ganjil**. **Cout** bernilai 1 kalau angka 1-nya **dua atau lebih**.'
    },
    {
      petunjuk: 'NOR(a, a) memberi apa? Sesudah punya NOT, sisanya mengikuti.',
      jawab: `- **NOT a** = a NOR a
- **a OR b** = NOT(a NOR b) = (a NOR b) NOR (a NOR b)
- **a AND b** = (NOT a) NOR (NOT b) = (a NOR a) NOR (b NOR b), menurut De Morgan`,
      bahasa: 'python',
      kode: `from itertools import product

nor = lambda a, b: 1 - (a | b)
tidak = lambda a: nor(a, a)
atau = lambda a, b: tidak(nor(a, b))
dan = lambda a, b: nor(tidak(a), tidak(b))
cocok = all(tidak(a) == 1 - a and atau(a, b) == a | b and dan(a, b) == a & b for a, b in product((0, 1), repeat=2))
print("cocok untuk semua masukan:", cocok)`,
      keluaran: 'cocok untuk semua masukan: True',
      catatan: 'Jadi OR butuh 2 gerbang NOR dan AND butuh 3. Pada NAND kebalikannya: AND butuh 2 dan OR butuh 3.'
    },
    {
      petunjuk: 'Setiap masukan dijaga satu gerbang AND. Pemilihnya membuka satu dan menutup yang lain.',
      jawab: `**Keluaran = (A · S') + (B · S)**

- S = 0: suku kedua mati, keluarannya A.
- S = 1: suku pertama mati, keluarannya B.`,
      bahasa: 'python',
      kode: `from itertools import product

mux = lambda a, b, s: (a & (1 - s)) | (b & s)
print(all(mux(a, b, s) == (b if s else a) for a, b, s in product((0, 1), repeat=3)))`,
      keluaran: 'True',
      catatan: `Kebutuhannya: 2 AND, 1 OR, dan 1 NOT.

Multiplexer adalah \`if\` dalam bentuk perangkat keras. Bedanya, kedua sisinya selalu dihitung, lalu satu dipilih.`
    },
    {
      petunjuk: 'Bandingkan carry yang masuk ke bit tanda dengan carry yang keluar darinya.',
      jawab: '**Overflow = (carry masuk ke bit tanda) XOR (carry keluar dari bit tanda)**',
      bahasa: 'python',
      kode: `def tambah(a, b, n=8):
    a, b, c, hasil = a & 0xFF, b & 0xFF, 0, 0
    for i in range(n):
        masuk = c
        x, y = a >> i & 1, b >> i & 1
        hasil |= (x ^ y ^ c) << i
        c = (x & y) | (c & (x ^ y))
    return (hasil - 256 if hasil > 127 else hasil), masuk, c

for a, b in ((50, 20), (120, 10), (-100, -50), (-5, 10)):
    h, masuk, keluar = tambah(a, b)
    print(f"{a:>4} + {b:>3} = {h:>4}   masuk {masuk}, keluar {keluar}, {'OVERFLOW' if masuk ^ keluar else 'aman'}")`,
      keluaran: `  50 +  20 =   70   masuk 0, keluar 0, aman
 120 +  10 = -126   masuk 1, keluar 0, OVERFLOW
-100 + -50 =  106   masuk 0, keluar 1, OVERFLOW
  -5 +  10 =    5   masuk 1, keluar 1, aman`,
      catatan: `Perhatikan −5 + 10: carry keluarnya 1, tetapi hasilnya benar. Jadi **carry keluar saja bukan tanda overflow** untuk bilangan bertanda.

Cara lain yang setara: overflow terjadi kalau dua bilangan bertanda sama menghasilkan jumlah dengan tanda berbeda.`
    },
    {
      petunjuk: 'Satu XOR bisa dibuat dari 4 NAND. Full adder butuh dua XOR. Adakah gerbang yang bisa dipakai bersama?',
      bahasa: 'python',
      kode: `from itertools import product

hitung = 0
def nand(a, b):
    global hitung
    hitung += 1
    return 1 - (a & b)

def full_adder(a, b, c):
    x = nand(a, b)
    p = nand(nand(a, x), nand(b, x))        # a XOR b
    y = nand(p, c)
    s = nand(nand(p, y), nand(c, y))        # p XOR c
    return s, nand(x, y)                    # carry memakai ulang x dan y

for a, b, c in product((0, 1), repeat=3):
    hitung = 0
    s, k = full_adder(a, b, c)
    assert 2 * k + s == a + b + c
print("gerbang NAND per full adder:", hitung)`,
      keluaran: 'gerbang NAND per full adder: 9',
      catatan: `Jawabannya **9**: empat untuk XOR pertama, empat untuk XOR kedua, dan satu untuk carry.

Carry hanya butuh satu gerbang karena memakai ulang x dan y, yang sudah dihitung di dalam kedua XOR.`
    }
  ]
});

TOPICS.push({
  id: 'orkom-unit-kendali',
  judul: 'Unit Kendali, Jalur Data & Teknik I/O',
  kategori: 'orkom',
  tag: [
    'unit kendali',
    'control unit',
    'hardwired',
    'microprogramming',
    'mikroprogram',
    'jalur data',
    'datapath',
    'sinyal kendali',
    'DMA',
    'interupsi',
    'polling'
  ],
  ringkas: 'Bagaimana CPU tahu kawat mana yang harus dinyalakan di setiap langkah, dan tiga cara memindahkan data dari perangkat luar.',
  fungsi: `**ALU bisa menghitung, register bisa menyimpan. Tetapi siapa yang menyuruh mereka?**

Terpakai di:

- **Memahami CPU sungguhan** — RISC cenderung hardwired, CISC memakai mikrokode untuk instruksi rumit
- **Pembaruan mikrokode** — perbaikan celah CPU bisa dikirim lewat pembaruan BIOS atau sistem operasi
- **Pemrograman mikrokontroler** — memilih polling, interupsi, atau DMA
- **Kinerja** — alasan menyalin berkas besar tidak memenuhi CPU`,
  feynman: {
    inti: `Di sebuah dapur ada kompor, talenan, dan lemari. Semuanya bisa bekerja, tetapi tidak ada yang bergerak sendiri. Harus ada yang berteriak: "Ambil bawang! Potong! Nyalakan kompor!"

Orang yang berteriak itu **unit kendali**. Ada dua jenis:

- **Koki yang hafal**. Mendengar "nasi goreng", tangannya langsung bergerak. Cepat, tetapi sulit diajari menu baru.
- **Koki yang membaca kartu resep**. Ia membuka kartu nasi goreng dan mengikuti langkahnya. Sedikit lebih lambat, tetapi menu baru cukup ditambahkan kartunya.`,
    istilah: [
      {
        awam: 'teriakan untuk alat',
        teknis: 'sinyal kendali'
      },
      {
        awam: 'kompor, talenan, dan lorong di antaranya',
        teknis: 'jalur data (datapath)'
      },
      {
        awam: 'koki yang hafal',
        teknis: 'hardwired control'
      },
      {
        awam: 'koki yang membaca kartu',
        teknis: 'microprogrammed control'
      },
      {
        awam: 'satu langkah di kartu',
        teknis: 'mikroinstruksi'
      },
      {
        awam: 'petugas yang mengangkut sendiri',
        teknis: 'DMA'
      }
    ],
    uji: [
      'Kenapa satu instruksi dipecah menjadi beberapa langkah?',
      'Kenapa CISC lama menyukai mikroprogram?',
      'Kenapa DMA tetap membutuhkan interupsi?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menulis langkah mikro sebuah instruksi, membandingkan dua jenis unit kendali, dan memilih teknik I/O.',
    alat: [
      'Kertas',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Gambar jalur datanya',
        isi: 'PC, MAR, MDR, IR, akumulator, ALU.'
      },
      {
        judul: 'Tulis langkah pengambilan instruksi',
        isi: 'MAR ← PC, MDR ← memori, IR ← MDR, PC ← PC + 1.'
      },
      {
        judul: 'Lanjutkan untuk LOAD dan ADD',
        isi: 'Tulis register mana yang bergerak.'
      },
      {
        judul: 'Beri nama sinyalnya',
        isi: 'Setiap panah adalah satu sinyal yang dinyalakan.'
      },
      {
        judul: 'Jalankan simulatornya',
        isi: 'Bandingkan dengan tulisanmu.'
      }
    ],
    cek: [
      'Kamu bisa menyebut langkah yang sama untuk semua instruksi',
      'Kamu bisa menghitung waktu CPU untuk ketiga teknik I/O'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Jalur data** adalah register, ALU, dan bus yang menghubungkannya. **Unit kendali** menyalakan sinyal yang mengatur ke mana data mengalir.

**Langkah mikro**

| Tahap | Langkah |
|---|---|
| Ambil, sama untuk semua | MAR ← PC, lalu MDR ← M[MAR] dan PC ← PC + 1, lalu IR ← MDR |
| LOAD x | MAR ← alamat, lalu MDR ← M[MAR], lalu AC ← MDR |
| ADD x | MAR ← alamat, lalu MDR ← M[MAR], lalu AC ← AC + MDR |
| STORE x | MAR ← alamat dan MDR ← AC, lalu M[MAR] ← MDR |

**Dua cara membuat unit kendali**

| | Hardwired | Microprogrammed |
|---|---|---|
| Dibuat dari | gerbang logika | memori kecil berisi mikroinstruksi |
| Kecepatan | lebih cepat | lebih lambat, perlu membaca memori kendali |
| Mengubah atau menambah instruksi | rancang ulang rangkaiannya | ganti isi memorinya |
| Cocok untuk | instruksi sederhana dan seragam | instruksi rumit |

Prosesor modern sering mencampur keduanya: instruksi sederhana lewat jalur cepat, yang rumit lewat mikrokode.

**Mikroinstruksi horizontal dan vertikal**

- **Horizontal**: satu bit untuk satu sinyal. Lebar, tetapi banyak sinyal bisa menyala bersamaan.
- **Vertikal**: sinyalnya dikodekan. Lebih ringkas, tetapi perlu dekoder.

**Tiga teknik I/O**

| Teknik | Cara kerja | Beban CPU |
|---|---|---|
| Programmed I/O (polling) | CPU terus bertanya "sudah siap?" | penuh selama menunggu |
| Interrupt-driven | perangkat memberi tahu saat siap, CPU memindahkan datanya | sekali setiap satuan data |
| DMA | pengendali DMA memindahkan satu blok ke memori sendiri | hanya di awal dan akhir |

Saat DMA memakai bus, CPU kadang harus menunggu giliran. Ini disebut **cycle stealing**.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `SINYAL = ["PCkeluar", "MARmasuk", "Baca", "PC+1", "MDRkeluar", "IRmasuk", "ALUtambah", "ACmasuk"]
langkah = [("MAR <- PC", {"PCkeluar", "MARmasuk"}), ("MDR <- M, PC+1", {"Baca", "PC+1"}), ("IR <- MDR", {"MDRkeluar", "IRmasuk"})]
for nama, nyala in langkah:
    print(f"{nama:<16}", "".join("1" if s in nyala else "0" for s in SINYAL))`,
      penjelasan: `Setiap baris adalah satu **mikroinstruksi horizontal** selebar 8 bit. Di prosesor sungguhan, lebarnya bisa puluhan sampai lebih dari seratus bit.

Langkah kedua menyalakan dua sinyal sekaligus. Membaca memori dan menaikkan PC tidak saling mengganggu, jadi boleh bersamaan.`
    },
    {
      bahasa: 'python',
      kode: `def waktu_cpu(byte, cpu_hz=1e9, laju=50e6):
    lama = byte / laju                                  # lamanya perangkat mengirim data
    return {"polling": lama, "interupsi per 4 byte": byte / 4 * 200 / cpu_hz, "DMA": 2000 / cpu_hz}

for nama, t in waktu_cpu(1_000_000).items():
    print(f"{nama:<22}{t * 1000:>8.3f} ms CPU sibuk")`,
      penjelasan: `Datanya sama, yaitu 1 MB dari perangkat 50 MB per detik. Anggapannya, satu interupsi memakan 200 siklus.

Perhatikan bahwa interupsi di sini **lebih buruk** daripada polling. Untuk data yang deras, setiap 4 byte memotong pekerjaan CPU. Interupsi unggul untuk perangkat yang jarang mengirim, seperti papan ketik.`
    }
  ],
  kode: {
    python: String.raw`# CPU kecil dengan unit kendali bermikroprogram: "kartu resep" untuk setiap instruksi
AMBIL = ["MAR=PC", "MDR=M;PC+1", "IR=MDR"]
RESEP = {
    "LOAD":  ["MAR=ALAMAT", "MDR=M", "AC=MDR"],
    "ADD":   ["MAR=ALAMAT", "MDR=M", "AC=AC+MDR"],
    "STORE": ["MAR=ALAMAT;MDR=AC", "M=MDR"],
    "HALT":  ["BERHENTI"],
}

def jalankan(memori, resep, rinci=False):
    r = {"PC": 0, "MAR": 0, "MDR": 0, "IR": None, "AC": 0}
    siklus, hidup = 0, True
    while hidup:
        antre = list(AMBIL)
        while antre:
            for mikro in antre.pop(0).split(";"):
                if mikro == "PC+1": r["PC"] += 1
                elif mikro == "BERHENTI": hidup = False
                else:
                    ke, dari = mikro.split("=")
                    nilai = {"M": lambda: memori[r["MAR"]], "ALAMAT": lambda: r["IR"][1], "AC+MDR": lambda: r["AC"] + r["MDR"],
                             "AC*MDR": lambda: r["AC"] * r["MDR"]}.get(dari, lambda: r[dari])()
                    if ke == "M": memori[r["MAR"]] = nilai
                    else: r[ke] = nilai
                    if ke == "IR": antre = list(resep[nilai[0]])
            siklus += 1
        if rinci: print(f"  {r['IR'][0]:<6}{str(r['IR'][1] or ''):<4} AC = {r['AC']:<4} siklus {siklus}")
    return siklus

m = {0: ("LOAD", 10), 1: ("ADD", 11), 2: ("STORE", 12), 3: ("HALT", None), 10: 7, 11: 5, 12: 0}
print("7 + 5"); n = jalankan(m, RESEP, True); print("  hasil di alamat 12:", m[12], "| total", n, "siklus")

print("\nMenambah instruksi MUL cukup dengan satu kartu baru")
RESEP["MUL"] = ["MAR=ALAMAT", "MDR=M", "AC=AC*MDR"]
m = {0: ("LOAD", 10), 1: ("MUL", 11), 2: ("STORE", 12), 3: ("HALT", None), 10: 7, 11: 5, 12: 0}
jalankan(m, RESEP); print("  7 x 5 =", m[12])`
  },
  output: `7 + 5
  LOAD  10   AC = 7    siklus 6
  ADD   11   AC = 12   siklus 12
  STORE 12   AC = 12   siklus 17
  HALT       AC = 12   siklus 21
  hasil di alamat 12: 12 | total 21 siklus

Menambah instruksi MUL cukup dengan satu kartu baru
  7 x 5 = 35`,
  proyek: [
    {
      nama: 'Menambah perkalian tanpa menyolder (percobaan untuk catatan ini)',
      isi: `Simulator di contoh kode menjalankan LOAD, ADD, STORE, dan HALT dalam **21 siklus**. Dua belas di antaranya habis hanya untuk **mengambil** empat instruksi, karena setiap instruksi melewati tiga langkah pengambilan yang sama.

Lalu kutambahkan instruksi MUL. Yang berubah hanya satu baris di tabel resep, dan pengendalinya tidak disentuh. Pada CPU hardwired, perubahan yang sama berarti merancang ulang rangkaiannya.

Di sini perkaliannya dianggap selesai dalam satu siklus, padahal pada perangkat keras sungguhan biasanya lebih lama.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menganggap unit kendali ikut menghitung.',
      kenapa: 'Yang menghitung ALU. Unit kendali hanya menyalakan sinyal.',
      benar: 'Pisahkan: jalur data mengerjakan, unit kendali mengatur.'
    },
    {
      salah: 'Mengira DMA membuat CPU tidak terlibat sama sekali.',
      kenapa: 'CPU tetap menyiapkan alamat dan jumlahnya, lalu menerima interupsi saat selesai.',
      benar: 'CPU terlibat di awal dan di akhir, bukan untuk setiap byte.'
    },
    {
      salah: 'Memilih interupsi untuk semua perangkat.',
      kenapa: 'Untuk data yang sangat deras, ongkos interupsinya melebihi pekerjaannya.',
      benar: 'Data jarang: interupsi. Blok besar: DMA. Menunggu sangat singkat: polling.'
    }
  ],
  analogi: `Konser orkestra.

Pemain musiknya adalah jalur data. **Konduktornya** adalah unit kendali: ia tidak mengeluarkan bunyi apa pun, tetapi tanpa isyaratnya semua masuk di waktu yang salah.

Konduktor hardwired hafal satu lagu luar kepala dan memimpin dengan sangat cepat. Konduktor mikroprogram membaca partitur. Ganti partiturnya, dan orkestra yang sama memainkan lagu lain.`,
  latihan: [
    'Tulis langkah mikro untuk instruksi SUB x dan JUMP x, termasuk tahap pengambilannya.',
    'Hitung jumlah siklus untuk program LOAD, ADD, ADD, STORE, HALT pada simulator di contoh kode.',
    'Sebutkan dua alasan prosesor RISC cocok dengan kendali hardwired.',
    'Sebuah papan ketik mengirim 10 karakter per detik. Bandingkan polling dan interupsi kalau satu interupsi memakan 1 mikrodetik.',
    'Tambahkan instruksi JZ (lompat kalau AC nol) ke simulator. Bagian mana yang harus berubah selain tabel resepnya, dan kenapa?'
  ],
  kunci: [
    {
      petunjuk: 'Tahap pengambilannya sama untuk semua instruksi. JUMP tidak perlu menyentuh memori data.',
      jawab: `| Tahap | Langkah |
|---|---|
| Ambil | MAR ← PC |
| | MDR ← M[MAR] dan PC ← PC + 1 |
| | IR ← MDR |
| SUB x | MAR ← alamat di IR |
| | MDR ← M[MAR] |
| | AC ← AC − MDR |
| JUMP x | PC ← alamat di IR |

SUB butuh 6 siklus, JUMP hanya 4.

JUMP menimpa PC yang baru saja dinaikkan. Karena itu kenaikan PC harus sudah selesai di tahap pengambilan.`
    },
    {
      petunjuk: 'Tiga siklus untuk mengambil, ditambah langkah miliknya sendiri.',
      jawab: `| Instruksi | Ambil | Eksekusi | Jumlah |
|---|---|---|---|
| LOAD | 3 | 3 | 6 |
| ADD | 3 | 3 | 6 |
| ADD | 3 | 3 | 6 |
| STORE | 3 | 2 | 5 |
| HALT | 3 | 1 | 4 |
| **Jumlah** | | | **27** |

Contoh di halaman ini, dengan satu ADD, butuh 21 siklus. Tambahan satu ADD menambah 6, jadi 27.

Separuh lebih waktunya habis untuk **mengambil** instruksi: 15 dari 27 siklus. Itu alasan pipeline mengambil instruksi berikutnya sambil mengerjakan yang sekarang.`
    },
    {
      petunjuk: 'Kendali hardwired menjadi mahal kalau instruksinya banyak dan bentuknya bermacam-macam.',
      jawab: `1. **Instruksinya sedikit dan sederhana.** Rangkaian gerbangnya tetap kecil, sehingga masih bisa dirancang dan diperiksa.
2. **Bentuknya seragam.** Panjangnya sama, dan letak kode operasi serta nomor registernya selalu di tempat yang sama. Dekodernya cukup melihat bit yang itu-itu saja.

Keuntungannya kecepatan: tidak ada memori kendali yang harus dibaca di setiap langkah, sehingga satu instruksi bisa dimulai di setiap siklus.

CISC punya ratusan instruksi dengan panjang yang berbeda-beda. Untuk yang rumit, menulis mikrokode jauh lebih mudah daripada menyusun ribuan gerbang.`
    },
    {
      petunjuk: 'Hitung berapa bagian dari satu detik yang terpakai pada setiap cara.',
      jawab: `**Interupsi:** 10 karakter × 1 mikrodetik = 10 mikrodetik per detik. Itu 10 / 1.000.000 = **0,001 persen** waktu CPU.

**Polling terus-menerus:** CPU berputar menanyakan "sudah ada?" sepanjang waktu, jadi **100 persen** waktunya habis. Di antara dua karakter ada jeda 100.000 mikrodetik, dan semuanya terbuang.

Polling bisa dihemat dengan bertanya sesekali, misalnya 100 kali per detik. Kalau setiap tanya butuh 1 mikrodetik, bebannya 0,01 persen. Tetap sepuluh kali interupsi, dan ada jeda sampai 10 milidetik sebelum karakternya terbaca.

Polling baru unggul kalau datanya datang **sangat** cepat, misalnya kartu jaringan berkecepatan tinggi. Di sana interupsi yang datang terus-menerus malah membebani CPU.`
    },
    {
      petunjuk: 'Resep yang ada selalu menjalankan semua langkahnya. JZ harus bisa memilih.',
      bahasa: 'python',
      kode: `AMBIL = ["MAR=PC", "MDR=M;PC+1", "IR=MDR"]
RESEP = {"LOAD": ["MAR=ALAMAT", "MDR=M", "AC=MDR"], "SUB": ["MAR=ALAMAT", "MDR=M", "AC=AC-MDR"],
         "JUMP": ["PC=ALAMAT"], "JZ": ["NOL?PC=ALAMAT"], "HALT": ["BERHENTI"]}

def jalankan(memori):
    r = {"PC": 0, "MAR": 0, "MDR": 0, "IR": None, "AC": 0}
    jejak = []
    while True:
        antre = list(AMBIL)
        while antre:
            for mikro in antre.pop(0).split(";"):
                if mikro.startswith("NOL?"):              # bagian baru: langkah bersyarat
                    if r["AC"] != 0:
                        continue
                    mikro = mikro[4:]
                if mikro == "PC+1":
                    r["PC"] += 1
                elif mikro == "BERHENTI":
                    return jejak
                else:
                    ke, dari = mikro.split("=")
                    r[ke] = {"M": lambda: memori[r["MAR"]], "ALAMAT": lambda: r["IR"][1],
                             "AC-MDR": lambda: r["AC"] - r["MDR"]}.get(dari, lambda: r[dari])()
                    if ke == "IR":
                        antre = list(RESEP[r["IR"][0]])
        jejak.append((r["IR"][0], r["AC"], r["PC"]))

program = {0: ("LOAD", 10), 1: ("SUB", 11), 2: ("JZ", 4), 3: ("JUMP", 1), 4: ("HALT", None), 10: 3, 11: 1}
for op, ac, pc in jalankan(program):
    print(f"{op:<5} AC = {ac}, PC berikutnya {pc}")`,
      keluaran: `LOAD  AC = 3, PC berikutnya 1
SUB   AC = 2, PC berikutnya 2
JZ    AC = 2, PC berikutnya 3
JUMP  AC = 2, PC berikutnya 1
SUB   AC = 1, PC berikutnya 2
JZ    AC = 1, PC berikutnya 3
JUMP  AC = 1, PC berikutnya 1
SUB   AC = 0, PC berikutnya 2
JZ    AC = 0, PC berikutnya 4`,
      catatan: `Yang harus berubah selain tabel resep adalah **penjalannya**. Sebelumnya setiap langkah selalu dikerjakan. JZ menuntut langkah yang dikerjakan hanya kalau AC bernilai nol.

Di prosesor sungguhan, itu berarti unit kendali menerima masukan baru: **flag nol** dari ALU. Tanpa flag, unit kendali tidak tahu isi AC, dan tidak bisa memilih.`
    }
  ]
});

TOPICS.push({
  id: 'orkom-pengalamatan',
  judul: 'Mode Pengalamatan & Set Instruksi (RISC, CISC)',
  kategori: 'orkom',
  tag: [
    'mode pengalamatan',
    'addressing mode',
    'immediate',
    'register',
    'langsung',
    'tidak langsung',
    'indeks',
    'RISC',
    'CISC',
    'ISA'
  ],
  ringkas: 'Berbagai cara instruksi menunjuk datanya, dan kenapa ada keluarga prosesor yang sengaja membatasi pilihannya.',
  fungsi: `**Instruksinya "tambahkan 5". Lima itu angka lima, isi register lima, atau isi alamat lima?**

Terpakai di:

- **Membaca bahasa rakitan** — hampir setiap instruksi punya mode pengalamatan
- **Array dan pointer** — indeks dan tidak langsung adalah wujud aslinya di mesin
- **Mikrokontroler** — memilih mode yang tepat menghemat siklus
- **Memahami ARM dan x86** — satu RISC, satu CISC`,
  feynman: {
    inti: `Kamu menyuruh temanmu mengambil uang.

- "Ini uangnya." Langsung di tanganmu. Itu **segera**.
- "Ada di saku kiriku." Dekat sekali. Itu **register**.
- "Ada di loker nomor 7." Itu **langsung**.
- "Di loker nomor 7 ada kertas bertulis nomor loker yang sebenarnya." Itu **tidak langsung**.
- "Mulai dari loker 7, lalu geser 3." Itu **berindeks**.

Kelimanya berakhir pada uang. Bedanya hanya berapa kali temanmu harus berjalan ke loker.`,
    istilah: [
      {
        awam: 'uang di tangan',
        teknis: 'segera (immediate)'
      },
      {
        awam: 'saku',
        teknis: 'register'
      },
      {
        awam: 'nomor loker di perintahnya',
        teknis: 'langsung (direct)'
      },
      {
        awam: 'kertas berisi nomor loker lain',
        teknis: 'tidak langsung (indirect)'
      },
      {
        awam: 'mulai dari sini, geser sekian',
        teknis: 'berindeks (basis + geseran)'
      }
    ],
    uji: [
      'Mode mana yang tidak perlu ke memori sama sekali untuk mengambil datanya?',
      'Kenapa pointer di C sama dengan mode tidak langsung?',
      'Kenapa RISC hanya mengizinkan load dan store menyentuh memori?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menentukan alamat efektif dari sebuah instruksi dan menghitung berapa kali memori diakses.',
    alat: [
      'Kertas',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Baca operandnya',
        isi: 'Ada tanda kurung, ada nama register, atau hanya angka?'
      },
      {
        judul: 'Tentukan alamat efektifnya',
        isi: 'Alamat akhir tempat datanya benar-benar berada.'
      },
      {
        judul: 'Ambil isinya',
        isi: 'Pada mode segera, langkah ini tidak ada.'
      },
      {
        judul: 'Hitung akses memori',
        isi: 'Tidak langsung lewat memori membutuhkan dua kali.'
      }
    ],
    cek: [
      'Kamu bisa menghitung hasil lima mode dari tabel memori yang sama',
      'Kamu bisa menulis `a[i]` sebagai mode berindeks'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Alamat efektif (EA)** adalah alamat memori tempat operandnya berada.

Penulisan berikut adalah penulisan umum di buku. Setiap perakit punya gaya sendiri.

| Mode | Contoh | Letak data | Akses memori |
|---|---|---|---|
| Segera | ADD #5 | di dalam instruksinya | 0 |
| Register | ADD R1 | register R1 | 0 |
| Langsung | ADD 200 | EA = 200 | 1 |
| Tidak langsung | ADD (200) | EA = isi alamat 200 | 2 |
| Tidak langsung register | ADD (R1) | EA = isi R1 | 1 |
| Berindeks | ADD 200(R1) | EA = 200 + isi R1 | 1 |
| Relatif | JMP +8 | EA = PC + 8 | 0 |

Kolom terakhir menghitung pengambilan **data**. Mengambil instruksinya sendiri tidak dihitung.

**Hubungannya dengan bahasa C**

- \`x = x + 5\` memakai segera
- \`*p\` memakai tidak langsung register
- \`a[i]\` memakai berindeks: alamat awal ditambah i kali ukuran elemen
- \`if\` dan \`while\` memakai relatif, karena melompat sekian langkah dari posisi sekarang

**RISC dan CISC**

| | CISC (x86) | RISC (ARM, RISC-V) |
|---|---|---|
| Panjang instruksi | berbeda-beda, 1 sampai 15 byte | umumnya tetap 4 byte |
| Akses memori | banyak instruksi boleh | hanya load dan store |
| Mode pengalamatan | banyak | sedikit |
| Jumlah instruksi per program | lebih sedikit | lebih banyak |

RISC memilih instruksi yang sederhana supaya mudah dimasukkan ke pipeline.

Batasnya kini kabur. Prosesor x86 modern memecah instruksinya menjadi **operasi mikro** yang mirip RISC. ARM dan RISC-V juga punya bentuk ringkas berukuran 2 byte.`,
  logicSyntax: [
    {
      bahasa: 'c',
      kode: String.raw`#include <stdio.h>

int main(void) {
    int a[4] = {10, 20, 30, 40};
    int *p = &a[1];
    int i = 3;
    printf("segera          : %d\n", 5);
    printf("tidak langsung  : %d\n", *p);
    printf("berindeks       : %d\n", a[i]);
    printf("dihitung sendiri: %d\n", *(int *)((char *)a + i * sizeof(int)));
    return 0;
}`,
      penjelasan: 'Dua baris terakhir sama. `a[i]` hanyalah cara enak menulis "alamat awal ditambah i kali ukuran satu elemen".'
    }
  ],
  kode: {
    python: String.raw`MEMORI = {200: 300, 203: 77, 300: 45, 400: 9}
REG = {"R1": 400, "R2": 3}

def ambil(mode, x, r=None):
    """Mengembalikan (alamat efektif, data, banyak akses memori)."""
    if mode == "segera": return None, x, 0
    if mode == "register": return None, REG[x], 0
    if mode == "langsung": return x, MEMORI[x], 1
    if mode == "tidak langsung": return MEMORI[x], MEMORI[MEMORI[x]], 2
    if mode == "tak langsung register": return REG[x], MEMORI[REG[x]], 1
    if mode == "berindeks": return x + REG[r], MEMORI[x + REG[r]], 1

print("Memori  :", MEMORI)
print("Register:", REG, "\n")
print(f"{'mode':<23}{'operand':<10}{'EA':>5}{'data':>6}{'akses':>7}")
for mode, tulis, arg in (("segera", "#200", (200,)), ("register", "R1", ("R1",)),
                         ("langsung", "200", (200,)), ("tidak langsung", "(200)", (200,)),
                         ("tak langsung register", "(R1)", ("R1",)), ("berindeks", "200(R2)", (200, "R2"))):
    ea, data, n = ambil(mode, *arg)
    print(f"{mode:<23}{tulis:<10}{ea if ea is not None else '-':>5}{data:>6}{n:>7}")

print("\nMenjumlahkan array: a[i] di mesin")
dasar, ukuran = 1000, 4
for i in range(4):
    print(f"  a[{i}] ada di {dasar} + {i} x {ukuran} = {dasar + i * ukuran}")`
  },
  output: `Memori  : {200: 300, 203: 77, 300: 45, 400: 9}
Register: {'R1': 400, 'R2': 3} 

mode                   operand      EA  data  akses
segera                 #200          -   200      0
register               R1            -   400      0
langsung               200         200   300      1
tidak langsung         (200)       300    45      2
tak langsung register  (R1)        400     9      1
berindeks              200(R2)     203    77      1

Menjumlahkan array: a[i] di mesin
  a[0] ada di 1000 + 0 x 4 = 1000
  a[1] ada di 1000 + 1 x 4 = 1004
  a[2] ada di 1000 + 2 x 4 = 1008
  a[3] ada di 1000 + 3 x 4 = 1012`,
  proyek: [
    {
      nama: 'Satu angka, enam jawaban (percobaan untuk catatan ini)',
      isi: `Di contoh kode, angka 200 muncul berkali-kali. Sebagai nilai segera, hasilnya 200. Sebagai alamat langsung, hasilnya 300. Sebagai alamat tidak langsung, hasilnya 45. Dengan geseran 3, hasilnya 77.

Angkanya sama. Yang berbeda hanya **cara membacanya**. Soal ujian Orkom biasanya berbentuk persis seperti tabel itu.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Mengira mode segera mengambil data dari memori.',
      kenapa: 'Datanya sudah ikut di dalam instruksi.',
      benar: 'Akses data mode segera adalah 0.'
    },
    {
      salah: 'Menghitung satu akses untuk mode tidak langsung lewat memori.',
      kenapa: 'Akses pertama mengambil **alamatnya**, akses kedua mengambil **datanya**.',
      benar: 'Hitung dua. Kalau alamatnya sudah di register, barulah satu.'
    },
    {
      salah: 'Mengira RISC selalu lebih cepat karena instruksinya sederhana.',
      kenapa: 'Programnya membutuhkan lebih banyak instruksi, dan CISC modern juga memecah instruksinya di dalam.',
      benar: 'Bandingkan dengan waktu CPU: jumlah instruksi × CPI × waktu siklus.'
    }
  ],
  analogi: `Mencari rumah teman.

**Segera**: temannya sudah berdiri di depanmu. **Langsung**: alamatnya tertulis di pesan. **Tidak langsung**: pesannya berbunyi "tanya satpam, dia tahu alamatnya". **Berindeks**: "tiga rumah setelah masjid". **Relatif**: "dari tempatmu berdiri, maju dua blok".`,
  latihan: [
    'Memori: 100 berisi 250, 250 berisi 80, 105 berisi 12. R1 berisi 5. Tentukan data untuk #100, 100, (100), dan 100(R1).',
    'Berapa akses memori data pada setiap mode di soal pertama?',
    'Array int mulai dari alamat 2000. Di mana a[7], kalau satu int 4 byte?',
    'Mode apa yang cocok untuk: konstanta, elemen array, pointer, dan percabangan?',
    'Kenapa panjang instruksi yang tetap memudahkan prosesor mengambil instruksi berikutnya?'
  ],
  kunci: [
    {
      petunjuk: 'Kerjakan satu per satu: apakah angkanya datanya sendiri, alamatnya, atau alamat dari alamatnya?',
      jawab: `| Penulisan | Mode | Langkah | Data |
|---|---|---|---|
| #100 | segera | angkanya sendiri | **100** |
| 100 | langsung | isi alamat 100 | **250** |
| (100) | tidak langsung | isi alamat 100 adalah 250, lalu isi alamat 250 | **80** |
| 100(R1) | berindeks | 100 + 5 = 105, lalu isi alamat 105 | **12** |

Angka 100 yang sama menghasilkan empat data berbeda. Yang membedakan hanya modenya.`
    },
    {
      petunjuk: 'Mengambil instruksinya sendiri tidak dihitung.',
      jawab: `| Mode | Akses memori data |
|---|---|
| #100 | **0**, datanya sudah ada di instruksi |
| 100 | **1** |
| (100) | **2**, satu untuk alamatnya dan satu untuk datanya |
| 100(R1) | **1**, penjumlahannya dikerjakan di CPU |

Mode berindeks lebih lincah daripada mode langsung dengan biaya akses memori yang sama. Itu sebabnya ia dipakai untuk array.`
    },
    {
      petunjuk: 'Alamat = awal + indeks × ukuran elemen.',
      jawab: `2000 + 7 × 4 = **2028**.

\`a[7]\` menempati alamat 2028 sampai 2031.

Rumus ini juga menjelaskan kenapa indeks mulai dari 0. \`a[0]\` berada tepat di alamat awal, 2000 + 0 × 4, tanpa perlu dikurangi satu.`
    },
    {
      petunjuk: 'Pikirkan apa yang sudah diketahui saat program dikompilasi, dan apa yang baru diketahui saat berjalan.',
      jawab: `| Kebutuhan | Mode | Alasan |
|---|---|---|
| Konstanta | **segera** | nilainya sudah diketahui, tidak perlu ke memori |
| Elemen array | **berindeks** | alamat awalnya tetap, indeksnya berubah |
| Pointer | **tidak langsung register** | alamatnya tersimpan di register |
| Percabangan | **relatif** | tujuannya dekat, dan program bisa dipindahkan ke alamat lain |

Untuk percabangan, "maju 8 dari sini" tetap benar di mana pun programnya dimuat. "Pergi ke alamat 5000" tidak.`
    },
    {
      petunjuk: 'Bagaimana prosesor tahu di mana instruksi berikutnya dimulai?',
      jawab: `Kalau panjangnya **tetap** 4 byte, instruksi berikutnya selalu di PC + 4. Prosesor tidak perlu melihat isi instruksi yang sekarang. Ia bahkan bisa mengambil empat instruksi sekaligus: PC, PC + 4, PC + 8, dan PC + 12.

Kalau panjangnya **berbeda-beda**, 1 sampai 15 byte seperti x86, prosesor harus menafsirkan instruksi pertama dulu untuk tahu di mana yang kedua dimulai. Pekerjaan yang seharusnya bisa bersamaan jadi harus berurutan.

Keuntungan lainnya: letak nomor register selalu sama, jadi register bisa dibaca sambil menafsirkan instruksinya.

Kerugiannya, programnya lebih besar, karena instruksi sederhana pun tetap memakan 4 byte.`
    }
  ]
});

TOPICS.push({
  id: 'orkom-pipeline',
  judul: 'Pipeline, Hazard & Taksonomi Flynn',
  kategori: 'orkom',
  tag: [
    'pipeline',
    'hazard',
    'stall',
    'forwarding',
    'prediksi cabang',
    'superskalar',
    'Flynn',
    'SIMD',
    'MIMD',
    'percepatan'
  ],
  ringkas: 'Mengerjakan beberapa instruksi sekaligus seperti ban berjalan, apa yang membuatnya tersendat, dan jenis paralel lainnya.',
  fungsi: `**Prosesor tidak menunggu satu instruksi selesai sebelum memulai yang berikutnya. Itu juga sumber macetnya.**

Terpakai di:

- **Semua prosesor modern** — dari ponsel sampai server
- **Kode yang cepat** — cabang yang mudah ditebak berjalan lebih kencang
- **GPU dan pengolahan citra** — satu perintah untuk banyak data
- **Ujian Organisasi Komputer** — menggambar diagram pipeline dan menghitung stall`,
  feynman: {
    inti: `Mencuci baju punya tiga langkah: cuci, keringkan, lipat. Masing-masing satu jam.

Kalau kamu menunggu satu keranjang selesai seluruhnya, tiga keranjang butuh sembilan jam. Kalau keranjang kedua masuk mesin cuci begitu keranjang pertama pindah ke pengering, semuanya selesai dalam **lima** jam.

Setiap keranjang tetap butuh tiga jam. Yang berubah adalah **banyaknya yang selesai per jam**.

Masalahnya muncul kalau keranjang kedua membutuhkan sesuatu yang masih ada di keranjang pertama. Terpaksa menunggu. Itu **hazard**.`,
    istilah: [
      {
        awam: 'langkah cuci, keringkan, lipat',
        teknis: 'tahap pipeline'
      },
      {
        awam: 'menunggu dengan mesin kosong',
        teknis: 'stall atau gelembung (bubble)'
      },
      {
        awam: 'mengambil langsung dari pengering sebelum dilipat',
        teknis: 'forwarding'
      },
      {
        awam: 'menebak keranjang berikutnya',
        teknis: 'prediksi cabang'
      },
      {
        awam: 'satu perintah untuk banyak data',
        teknis: 'SIMD'
      }
    ],
    uji: [
      'Kenapa pipeline tidak mempercepat satu instruksi?',
      'Kenapa load yang langsung dipakai tetap membutuhkan satu stall walaupun ada forwarding?',
      'Apa akibatnya kalau tebakan cabangnya salah?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menghitung waktu dengan dan tanpa pipeline, menemukan hazard data, dan menghitung stall-nya.',
    alat: [
      'Kertas berpetak',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Tulis lima tahapnya',
        isi: 'IF, ID, EX, MEM, WB.'
      },
      {
        judul: 'Geser setiap instruksi satu siklus',
        isi: 'Instruksi kedua mulai saat yang pertama masuk tahap kedua.'
      },
      {
        judul: 'Tandai register yang dipakai',
        isi: 'Apakah hasilnya ditulis oleh instruksi tepat sebelumnya?'
      },
      {
        judul: 'Beri stall kalau perlu',
        isi: 'Dengan forwarding, hanya load yang langsung dipakai.'
      },
      {
        judul: 'Hitung siklusnya',
        isi: 'Jumlah instruksi + tahap − 1 + stall.'
      }
    ],
    cek: [
      '100 instruksi di 5 tahap tanpa hazard: 104 siklus',
      'Kamu bisa menyebutkan tiga jenis hazard'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Lima tahap klasik**

- **IF**: ambil instruksi
- **ID**: urai, dan baca register
- **EX**: hitung di ALU
- **MEM**: baca atau tulis memori
- **WB**: tulis hasil ke register

**Hitungannya**

Untuk n instruksi, k tahap, dan waktu siklus yang sama:

- Tanpa pipeline: \`n × k\` siklus
- Dengan pipeline: \`k + (n − 1)\` siklus
- Percepatannya mendekati **k** kalau n besar dan tidak ada hambatan

**Tiga jenis hazard**

| Hazard | Penyebab | Obatnya |
|---|---|---|
| Struktural | dua instruksi butuh alat yang sama | tambah alat, misalnya cache instruksi dan data dipisah |
| Data | butuh hasil yang belum ditulis | forwarding, stall, atau menukar urutan |
| Kendali | belum tahu cabangnya ke mana | prediksi cabang |

**Forwarding** mengirim hasil ALU langsung ke instruksi berikutnya, tanpa menunggu WB. Tetapi pada \`load\`, datanya baru ada di akhir MEM. Jadi instruksi tepat sesudahnya tetap menunggu **satu** siklus.

**CPI** ideal pipeline adalah 1. Kenyataannya: \`CPI = 1 + stall rata-rata per instruksi\`.

**Lebih dari satu per siklus**

Prosesor **superskalar** memulai beberapa instruksi dalam satu siklus. Banyak juga yang mengerjakan **di luar urutan**, lalu merapikan hasilnya sesuai urutan program.

**Taksonomi Flynn**

| Jenis | Instruksi | Data | Contoh |
|---|---|---|---|
| SISD | satu | satu | prosesor satu inti sederhana |
| SIMD | satu | banyak | AVX, NEON, dan cara kerja GPU |
| MISD | banyak | satu | jarang, misalnya sistem berlapis untuk keselamatan |
| MIMD | banyak | banyak | prosesor multi-inti, kluster |`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `def siklus(n, k): return n * k, k + n - 1

for n in (1, 5, 100, 1_000_000):
    tanpa, dengan = siklus(n, 5)
    print(f"{n:>7} instruksi: {tanpa:>8} lawan {dengan:>8}, percepatan {tanpa / dengan:.2f}")`,
      penjelasan: 'Untuk satu instruksi, percepatannya 1. Pipeline tidak menolong apa-apa. Untuk sejuta instruksi, percepatannya mendekati 5, yaitu banyaknya tahap.'
    },
    {
      bahasa: 'python',
      kode: `def cpi(stall_load, porsi_cabang, salah_tebak, hukuman):
    return 1 + stall_load + porsi_cabang * salah_tebak * hukuman

for salah in (0.50, 0.10, 0.02):
    print(f"salah tebak {salah:.0%}: CPI {cpi(0.05, 0.20, salah, 15):.2f}")`,
      penjelasan: 'Anggapannya: 20 persen instruksi adalah cabang, dan salah tebak membuang 15 siklus. Menebak dengan melempar koin membuat prosesornya lebih dari dua kali lebih lambat. Karena itu penebak cabang modern sangat rumit.'
    }
  ],
  kode: {
    python: String.raw`# (operasi, register tujuan, register sumber)
PROGRAM = [("load", "R1", ("R0",)), ("add", "R2", ("R1", "R3")), ("sub", "R4", ("R2", "R5")),
           ("load", "R6", ("R0",)), ("add", "R7", ("R6", "R4"))]
RAPI = [PROGRAM[0], PROGRAM[3], PROGRAM[1], PROGRAM[2], PROGRAM[4]]

def jalankan(program, forwarding):
    mulai, catatan = [], []
    for i, (op, tujuan, sumber) in enumerate(program):
        paling_cepat = mulai[-1] + 1 if mulai else 1
        siap = paling_cepat
        for j in range(i):
            if program[j][1] in sumber:
                if forwarding: jarak = 2 if program[j][0] == "load" else 1
                else: jarak = 3                # register ditulis lalu dibaca di siklus yang sama
                siap = max(siap, mulai[j] + jarak)
        catatan.append(siap - paling_cepat)
        mulai.append(siap)
    return mulai, catatan

def gambar(judul, program, forwarding):
    mulai, stall = jalankan(program, forwarding)
    akhir = mulai[-1] + 4
    print(f"\n{judul}: {akhir} siklus, {sum(stall)} stall")
    for (op, t, s), m in zip(program, mulai):
        print(f"  {op:<4} {t}, {' '.join(s):<6}" + "    " * (m - 1) + " ".join(f"{x:<3}" for x in ("IF", "ID", "EX", "MEM", "WB")).rstrip())

gambar("Tanpa forwarding", PROGRAM, False)
gambar("Dengan forwarding", PROGRAM, True)
gambar("Forwarding dan urutan dirapikan", RAPI, True)`
  },
  output: `
Tanpa forwarding: 15 siklus, 6 stall
  load R1, R0    IF  ID  EX  MEM WB
  add  R2, R1 R3             IF  ID  EX  MEM WB
  sub  R4, R2 R5                         IF  ID  EX  MEM WB
  load R6, R0                                IF  ID  EX  MEM WB
  add  R7, R6 R4                                         IF  ID  EX  MEM WB

Dengan forwarding: 11 siklus, 2 stall
  load R1, R0    IF  ID  EX  MEM WB
  add  R2, R1 R3         IF  ID  EX  MEM WB
  sub  R4, R2 R5             IF  ID  EX  MEM WB
  load R6, R0                    IF  ID  EX  MEM WB
  add  R7, R6 R4                         IF  ID  EX  MEM WB

Forwarding dan urutan dirapikan: 9 siklus, 0 stall
  load R1, R0    IF  ID  EX  MEM WB
  load R6, R0        IF  ID  EX  MEM WB
  add  R2, R1 R3         IF  ID  EX  MEM WB
  sub  R4, R2 R5             IF  ID  EX  MEM WB
  add  R7, R6 R4                 IF  ID  EX  MEM WB`,
  proyek: [
    {
      nama: 'Menukar urutan tanpa mengubah hasil (percobaan untuk catatan ini)',
      isi: `Program di contoh kode hanya lima instruksi. Tanpa forwarding, enam siklus terbuang menunggu. Dengan forwarding, tinggal dua, dan keduanya berasal dari load yang langsung dipakai.

Lalu load kedua **dimajukan** ke urutan kedua. Hasil hitungannya sama, tetapi stall-nya habis. Compiler melakukan ini untukmu setiap kali kamu memakai \`-O2\`.

Di gambarnya, instruksi yang menunggu digambar mulai belakangan. Di banyak buku, tunggunya digambar sebagai gelembung di antara ID dan EX. Jumlah siklusnya sama.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Berkata pipeline membuat satu instruksi lebih cepat.',
      kenapa: 'Setiap instruksi tetap melewati semua tahapnya, kadang malah sedikit lebih lama.',
      benar: 'Yang naik adalah banyaknya instruksi yang selesai per satuan waktu.'
    },
    {
      salah: 'Mengira makin banyak tahap makin cepat tanpa batas.',
      kenapa: 'Pipeline yang panjang membayar mahal setiap kali salah menebak cabang.',
      benar: 'Hitung juga stall dan hukuman salah tebaknya.'
    },
    {
      salah: 'Mengira forwarding menghapus semua stall.',
      kenapa: 'Data dari load baru tersedia setelah MEM.',
      benar: 'Sisakan satu stall, atau selipkan instruksi lain di antaranya.'
    }
  ],
  analogi: `Warung dengan antrean estafet.

Satu orang menerima pesanan, satu memasak, satu mengantar. Kalau mereka saling menunggu sampai satu pelanggan selesai, dua orang selalu menganggur. **Hazard data**: pesanan kedua adalah "tambah nasi untuk meja yang tadi", padahal meja tadi belum dimasak. **Prediksi cabang**: juru masak mulai membuat menu yang biasanya dipesan. Kalau tebakannya salah, masakannya dibuang.`,
  latihan: [
    'Hitung siklus untuk 50 instruksi pada pipeline 5 tahap, dengan 6 stall.',
    'Cari hazard data pada: `add R1,R2,R3`, `sub R4,R1,R5`, `and R6,R1,R7`. Dengan forwarding, berapa stall-nya?',
    'Kenapa `load R1` yang diikuti `add R2,R1,R3` tetap butuh satu stall?',
    'CPI ideal 1, 25 persen instruksi adalah cabang, 8 persen salah tebak, hukuman 12 siklus. Hitung CPI sebenarnya.',
    'Masukkan ke taksonomi Flynn: prosesor 8 inti, instruksi AVX, dan mikrokontroler sederhana.'
  ],
  kunci: [
    {
      petunjuk: 'Rumusnya k + (n − 1), lalu tambahkan stall-nya.',
      jawab: `5 + (50 − 1) + 6 = 5 + 49 + 6 = **60 siklus**.

Tanpa pipeline: 50 × 5 = 250 siklus. Jadi percepatannya 250 / 60 = **4,17 kali**, bukan 5 kali.

Yang mengurangi percepatannya dua hal: 4 siklus untuk mengisi pipeline di awal, dan 6 siklus stall.`
    },
    {
      petunjuk: 'Cari register yang ditulis oleh satu instruksi dan dibaca oleh instruksi sesudahnya.',
      jawab: `R1 ditulis oleh \`add\`, lalu dibaca oleh \`sub\` dan juga oleh \`and\`. Jadi ada **dua** hazard data, keduanya jenis RAW (read after write).

**Dengan forwarding: 0 stall.** Hasil \`add\` sudah ada di akhir tahap EX, lalu diteruskan langsung ke masukan ALU milik \`sub\`. Untuk \`and\`, hasilnya diteruskan satu tahap kemudian.

**Tanpa forwarding: 2 stall.** \`sub\` harus menunggu sampai \`add\` menulis R1 di tahap WB, dengan anggapan register bisa ditulis dan dibaca dalam siklus yang sama. Setelah \`sub\` menunggu, \`and\` tidak perlu menunggu lagi.`
    },
    {
      petunjuk: `Di akhir tahap apa data \`load\` baru tersedia? Di awal tahap apa \`add\` membutuhkannya?`,
      jawab: `| Siklus | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| load R1 | IF | ID | EX | **MEM** | WB | | |
| add R2,R1,R3 | | IF | ID | stall | **EX** | MEM | WB |

Data \`load\` baru datang dari memori di **akhir siklus 4**. Tanpa stall, \`add\` masuk EX di siklus 4 juga, dan membutuhkannya di **awal** siklus itu.

Forwarding hanya memindahkan data dari satu tempat ke tempat lain. Ia tidak bisa mengirim data ke masa lalu.

Kompiler sering menghindarinya dengan menyisipkan instruksi lain yang tidak memakai R1 di antara keduanya.`
    },
    {
      petunjuk: 'CPI = 1 + stall rata-rata per instruksi.',
      jawab: `Stall per instruksi = 0,25 × 0,08 × 12 = **0,24**

CPI = 1 + 0,24 = **1,24**

Artinya program berjalan 24 persen lebih lama daripada keadaan ideal, padahal hanya 2 dari 100 instruksi yang salah tebak.

Kalau tebakannya membaik dari 92 menjadi 96 persen, stall-nya menjadi 0,12 dan CPI 1,12. Karena itu prosesor modern menghabiskan banyak transistor untuk prediksi cabang.`
    },
    {
      petunjuk: 'Hitung aliran instruksi dan aliran datanya: satu atau banyak?',
      jawab: `| Contoh | Golongan | Alasan |
|---|---|---|
| Prosesor 8 inti | **MIMD** | setiap inti menjalankan instruksi sendiri pada data sendiri |
| Instruksi AVX | **SIMD** | satu instruksi menghitung beberapa angka sekaligus |
| Mikrokontroler sederhana | **SISD** | satu instruksi, satu data |

Satu mesin bisa masuk ke dua golongan. Prosesor laptopmu adalah MIMD karena punya banyak inti, dan setiap intinya juga punya instruksi SIMD.`
    }
  ]
});
