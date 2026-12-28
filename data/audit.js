/* ============================================================
   audit.js — materi Audit Sistem Informasi (Semester 5)

   Saat berkas ini ditulis, folder "Semester Lima/Audit SI"
   belum memuat slide kuliah. Sejak itu sudah ada 6 slide
   (Pertemuan 1-3, Audit Planning, Performing the Audit, Report
   Findings) beserta tugas, UTS rencana audit, dan UAS laporan
   audit; lima topik pertama BELUM dicocokkan ulang dengan bahan
   itu. Lima topik terakhir (laporan audit, perencanaan, bukti &
   kertas kerja, ISO/IEC 27001:2022, COBIT 2019) ditulis 21 Des
   2026 dari slide tersebut, situs resmi ISO/ISACA, Standar
   Audit Internal Global IIA (2024), dan Peraturan BSSN 8/2024
   (pasal yang dikutip dicek langsung ke teks peraturannya).
   Semua instansi dan data di contoh adalah REKAAN.
   Materi di bawah disusun dari:

   - RPS mata kuliah Audit Sistem Informasi sebuah universitas
     lain (16 pekan: dasar & etika audit, proses audit, audit
     tata kelola TI, business continuity, CAAT, application
     control, system development, infrastruktur & operasional,
     kerangka manajemen keamanan informasi, keamanan jaringan,
     audit dengan Excel, pengendalian manajemen & QA, akses
     fisik, akses logik)
   - pengetahuan umum kerangka COBIT, model risiko audit, dan
     teknik audit berbantuan komputer

   Yang dipilih untuk ditulis di sini adalah bagian yang bisa
   DIHITUNG atau DIJALANKAN, bukan yang cuma bisa dihafal —
   supaya bisa diperiksa sendiri kebenarannya.

   Kalau nanti slide kuliahnya didapat, bandingkan urutan dan
   penekanannya: bagian yang tidak diajarkan bisa dilewati, dan
   yang belum ada di sini bisa ditambahkan.

   Tidak diulang di sini karena sudah dibahas di tempat lain:
   SQL injection, XSS, dan penyimpanan kata sandi ada di
   "Keamanan Aplikasi Web" (Pemrograman Web II); normalisasi
   dan constraint basis data di Basis Data; SDLC di Rekayasa
   Perangkat Lunak; pengujian perangkat lunak di UKPL.

   Ditambahkan 27 Des 2026 untuk menutup celah silabus, dari buku ajar
   dan standar yang umum dipakai; kodenya dijalankan sungguhan:
     - audit-coso-itgc
   ============================================================ */

TOPICS.push({
  id: 'audit-dasar',
  judul: 'Dasar Audit SI: Risiko Audit & Bukti',
  kategori: 'audit',
  tag: ['audit', 'independensi', 'risiko audit', 'IR CR DR', 'sampling', 'bukti audit'],
  ringkas: 'Satu penyimpangan dari 60 sampel bukan sekadar satu — ia menaksir 200 transaksi bermasalah.',

  fungsi: `**Menilai apakah sebuah sistem informasi bisa dipercaya, dengan cara yang bisa dipertanggungjawabkan.**

Terpakai di:

- **Kerja sebagai auditor SI** — jalur karier nyata bagi lulusan informatika, di kantor akuntan publik, BPKP/BPK, atau internal audit perusahaan
- **Menghadapi auditor** — kalau kamu yang membangun sistemnya, kamu yang akan diminta bukti. Memahami apa yang dicari auditor membuat penyediaan buktinya jauh lebih murah
- **Tugas akhir** bertema evaluasi atau audit sistem — ini salah satu topik skripsi informatika yang paling sering diambil
- **Sertifikasi** seperti CISA, yang seluruh isinya berdiri di atas kerangka ini
- **Pemeriksaan internal** organisasi kecil — koperasi, unit kegiatan, usaha keluarga

Yang paling sering dipahami keliru: **audit bukan mencari kesalahan.** Ia memberi **opini** dengan tingkat keyakinan tertentu, dan tingkat keyakinan itu ditentukan lewat hitungan — bukan lewat perasaan sudah cukup memeriksa.

Dan satu hal yang mengubah cara membaca temuan: **temuan pada sampel harus diproyeksikan ke populasinya.** Satu penyimpangan dari 60 sampel bukan satu masalah; pada populasi 12.000 ia menaksir sekitar 200.`,
  feynman: {
    inti: `Audit itu seperti **pemeriksa timbangan pasar**. Pedagang bilang timbangannya akurat. Pemeriksa tidak cukup mendengar pengakuan itu: ia membawa anak timbangan resmi, menimbang sendiri, lalu mencatat hasilnya. Inti audit adalah mencocokkan "katanya" dengan **bukti**.

Pemeriksa juga tidak menimbang setiap karung. Ia mengambil **sampel** secara acak, lalu menarik kesimpulan untuk seluruh pasar. Karena itu satu karung yang kurang dari 60 sampel tidak berarti "cuma satu": ia menaksir berapa banyak karung lain yang juga kurang.

**Risiko audit** adalah kemungkinan pemeriksa menyatakan "beres" padahal tidak. Risiko itu datang dari tiga tempat: barangnya memang rawan salah, pengawasan pedagang sendiri lemah, dan pemeriksa sendiri gagal menangkapnya.

Satu syarat lagi: pemeriksa tidak boleh memeriksa timbangan miliknya sendiri. Itu **independensi**.`,
    istilah: [
      { awam: 'mencocokkan "katanya" dengan bukti', teknis: 'audit berbasis bukti' },
      { awam: 'ukuran yang dipakai untuk menilai', teknis: 'kriteria audit' },
      { awam: 'menimbang sebagian karung secara acak', teknis: 'sampling statistik' },
      { awam: 'menaksir seluruh pasar dari sampel', teknis: 'proyeksi ke populasi' },
      { awam: 'barangnya memang rawan salah', teknis: 'inherent risk (IR)' },
      { awam: 'pengawasan pedagang sendiri lemah', teknis: 'control risk (CR)' },
      { awam: 'pemeriksa gagal menangkap', teknis: 'detection risk (DR)' },
      { awam: 'tidak memeriksa timbangan sendiri', teknis: 'independensi auditor' }
    ],
    uji: [
      'Kenapa satu penyimpangan dari 60 sampel harus diproyeksikan ke populasi?',
      'Kalau kendali sebuah proses lemah, kenapa auditor harus mengambil sampel lebih banyak?',
      'Kenapa auditor tidak boleh menilai sistem yang ia bangun sendiri?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun satu program audit kecil untuk sistem nyata: menetapkan kriteria, menghitung ukuran sampel dari tingkat keyakinan yang kamu pilih, mengumpulkan bukti sesuai kekuatannya, dan memproyeksikan temuan ke populasi.',
    alat: ['Satu sistem nyata yang bisa kamu akses (sistem kampus, koperasi, toko, atau proyek sendiri)', 'Spreadsheet untuk kertas kerja', 'Python untuk menghitung ukuran sampel dan proyeksi'],
    langkah: [
      { judul: 'Pilih satu sistem dan satu proses saja',
        isi: `Jangan mengaudit "seluruh sistem". Pilih satu proses yang punya transaksi berulang: pendaftaran, pembayaran, peminjaman, absensi.

Alasannya bukan supaya ringan. Audit tanpa lingkup yang sempit tidak punya populasi yang jelas, dan tanpa populasi yang jelas tidak ada sampel yang bisa dihitung — jadi hasilnya tidak bisa disebut apa pun selain kesan.` },
      { judul: 'Tulis kriterianya dulu, sebelum melihat data',
        isi: `Kriteria adalah "apa yang seharusnya": setiap pembayaran punya bukti setor, setiap perubahan data punya jejak siapa yang mengubah, setiap pengguna keluar akunnya dimatikan.

Urutannya penting. Kalau kriterianya ditulis **sesudah** melihat data, kamu akan tanpa sadar menulis kriteria yang sudah dipenuhi datanya — dan auditnya berhenti bisa menemukan apa pun.` },
      { judul: 'Nilai IR dan CR secara jujur',
        isi: `Untuk proses yang kamu pilih, taksir dua hal: seberapa rawan ia bawaannya (**IR**), dan seberapa besar kemungkinan kendali yang ada gagal menangkap masalahnya (**CR**).

Tidak perlu presisi. Yang penting kamu sadar bahwa keduanya **sudah ada di sana sebelum kamu datang**, dan yang bisa kamu atur cuma seberapa banyak kamu menguji.` },
      { judul: 'Hitung ukuran sampelnya, jangan ditebak',
        isi: `Pakai rumus di topik ini: pilih tingkat keyakinan dan toleransi salah, lalu hitung \`n\`-nya.

Bandingkan hasilnya untuk keyakinan 90% dan 99%. Kalau selisihnya mengejutkanmu, itu bagus — di situlah letak biaya sebuah keyakinan.` },
      { judul: 'Ambil sampelnya secara acak, dan catat caranya',
        isi: `Pakai nomor acak, bukan "yang kelihatan menarik". Catat cara pengambilannya di kertas kerja.

Sampel yang dipilih karena tampak mencurigakan tidak bisa diproyeksikan ke populasi — ia bukan sampel, ia daftar dugaan.` },
      { judul: 'Kumpulkan bukti, lalu beri peringkat kekuatannya',
        isi: `Untuk tiap temuan, tulis dari mana buktinya: kamu amati sendiri, dari pihak luar, dari log sistem, dari dokumen internal, atau dari keterangan orang.

Lalu periksa satu hal untuk bukti dari log: **apakah log-nya bisa disunting administrator?** Kalau bisa, kekuatannya turun setara dokumen internal.` },
      { judul: 'Proyeksikan temuanmu ke populasi',
        isi: `Kalau kamu menemukan 2 penyimpangan dari 60 sampel, jangan tulis "ditemukan 2 penyimpangan".

Tulis: **tingkat penyimpangan 3,3%, yang pada populasi 12.000 menaksir sekitar 400 transaksi.** Angka kedua yang membuat pimpinan bertindak; angka pertama terdengar seperti kasus kecil.` },
      { judul: 'Tutup dengan satu halaman temuan',
        isi: `Untuk tiap temuan tulis lima bagian: kriteria, kondisi, sebab, akibat, saran.

Bagian **sebab** yang paling sering hilang dan paling menentukan. Tanpa itu sarannya jadi "harap lebih tertib", dan temuan yang sama muncul lagi periode berikutnya.` }
    ],
    cek: [
      'Kriteriamu ditulis sebelum kamu melihat datanya',
      'Ukuran sampelmu berasal dari hitungan, dan kamu bisa menyebut tingkat keyakinannya',
      'Setiap temuanmu disertai taksiran populasi, bukan cuma jumlah pada sampel',
      'Untuk setiap bukti dari log, kamu sudah memeriksa apakah log itu bisa diubah'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa kendali yang lemah membuat audit jadi mahal',

  konsep: `Audit sistem informasi sering disalahpahami sebagai "memeriksa sistem dengan teliti". Kalau memang begitu, setiap programmer yang cermat sudah mengauditnya tiap hari.

Yang membedakan bukan ketelitiannya, melainkan **empat hal ini**:

| Hal | Memeriksa biasa | Audit |
|---|---|---|
| **Siapa memeriksa** | orang dalam sendiri | pihak yang **independen** |
| **Acuannya** | pendapat pemeriksa | **kriteria** yang disepakati lebih dulu |
| **Buktinya** | boleh berupa kesan | harus bisa **ditunjukkan** ke orang lain |
| **Hasilnya** | masukan | **opini** yang dipertanggungjawabkan |

Kata yang paling menentukan **independen**, dan alasannya bukan soal kejujuran.

Auditor yang ikut membangun sebuah sistem tidak bisa mengaudit sistem itu — bukan karena ia akan menutupi kesalahannya, melainkan karena ia **tidak bisa melihat andaian yang ia sendiri pakai saat membangun**. Andaian itu tidak terasa seperti pilihan; ia terasa seperti kenyataan. Orang lain yang datang dengan kepala kosong justru bisa menanyakannya.

**Tiga jenis audit yang sering tertukar**

| Jenis | Menjawab | Lingkup |
|---|---|---|
| **Keuangan** | apakah laporan keuangannya wajar | saldo, transaksi, penyajian |
| **Operasional** | apakah kegiatannya efisien dan efektif | proses, pemakaian sumber daya |
| **Sistem Informasi** | apakah SI-nya bisa dipercaya dan aman | pengendalian, data, akses, kelangsungan |

Audit SI sering menjadi **penopang** audit keuangan. Logikanya lurus: kalau sistem yang menghasilkan angkanya tidak bisa dipercaya, angka yang keluar darinya juga tidak. Auditor keuangan yang menerima laporan dari sistem yang belum diaudit sedang mempercayai sesuatu yang belum diperiksa.

**Model risiko audit**

Di sini audit berhenti jadi urusan sikap dan mulai jadi urusan hitungan. Rumusnya:

\`AR = IR x CR x DR\`

| Simbol | Nama | Artinya |
|---|---|---|
| **IR** | Inherent Risk | risiko bawaan proses, sebelum ada kendali apa pun |
| **CR** | Control Risk | risiko kendali internal gagal menangkapnya |
| **DR** | Detection Risk | risiko **auditor sendiri** tidak menemukannya |
| **AR** | Audit Risk | risiko auditor memberi opini yang salah |

Perhatikan yang bisa diatur auditor: **hanya DR**, lewat seberapa banyak ia menguji. IR dan CR sudah ada di sana sebelum ia datang, dan ia tidak bisa mengubahnya — ia cuma bisa **menaksirnya**.

Dari situ muncul akibat yang penting: kalau AR ditetapkan (misalnya 5%), maka DR yang boleh ditanggung adalah \`AR / (IR x CR)\`. Makin buruk IR dan CR, makin kecil DR yang boleh — dan **DR hanya bisa diperkecil dengan menguji lebih banyak.**

Itu sebabnya mengaudit tempat yang kendalinya berantakan **jauh lebih mahal**, bukan lebih murah. Auditor tidak bisa lagi mengandalkan sistemnya, jadi ia harus memeriksa transaksinya satu per satu.

**Berapa sampel yang dibutuhkan**

Untuk pengujian atribut (ada/tidak ada penyimpangan), pendekatan Poisson memberi:

\`n = -ln(1 - keyakinan) / toleransi_salah\`

Dua hal menaikkan jumlah sampel: ingin lebih **yakin**, dan toleransi salah yang lebih **ketat**. Naik dari keyakinan 90% ke 99% lebih dari menggandakan sampelnya.

Ini yang membuat "sudah cukup memeriksa" berhenti jadi perasaan: kamu bisa menyebut angka keyakinanmu, dan orang lain bisa memeriksa hitungannya.

**Temuan harus diproyeksikan**

Ini kekeliruan penafsiran yang paling sering terjadi, bahkan oleh yang sudah paham sampling.

Kamu memeriksa 60 dari 12.000 transaksi dan menemukan **satu** yang salah. Laporan yang ditulis: "ditemukan 1 transaksi bermasalah". Pimpinan membacanya sebagai kasus kecil, dan tidak ada yang bergerak.

Yang benar: tingkat penyimpangan sampel 1,67%, yang pada populasi 12.000 menaksir **sekitar 200 transaksi**. Angka itu yang menggambarkan keadaan sebenarnya.

Sampel bukan daftar masalah. Ia **alat ukur**, dan hasil ukurnya harus dikalikan kembali ke populasinya.

**Bukti audit tidak semuanya sama kuat**

| Kekuatan | Jenis bukti | Catatan |
|---|---|---|
| paling kuat | diamati sendiri oleh auditor | tidak bisa diperantarai |
| kuat | dari pihak luar, langsung | konfirmasi bank, vendor |
| sedang | dari sistem, **bila kendalinya baik** | log yang tak bisa diubah |
| lemah | dokumen internal | bisa dibuat belakangan |
| paling lemah | keterangan lisan | harus didukung bukti lain |

Baris ketiga yang paling sering salah dipakai. Log sistem terasa objektif — ia dihasilkan mesin. Tetapi log yang **bisa disunting administrator** turun setara dokumen internal, karena orang yang paling mungkin ingin menghapus jejaknya justru orang yang punya wewenang menyuntingnya.

Jadi sebelum memakai log sebagai bukti, auditor harus memeriksa dulu satu hal: **siapa yang bisa mengubah log ini, dan apakah perubahannya tercatat?**

**ISACA, CISA, dan laporan SOC**

Tiga nama yang sering muncul di lowongan dan laporan audit:

- **ISACA** adalah organisasi profesi yang menerbitkan COBIT
- **CISA** adalah sertifikasi auditor sistem informasi dari ISACA
- **Laporan SOC** dibuat auditor independen tentang pengendalian di perusahaan penyedia jasa, misalnya layanan awan

SOC 1 membahas pengendalian yang berpengaruh pada laporan keuangan pelanggannya. SOC 2 membahas keamanan, ketersediaan, keutuhan pemrosesan, kerahasiaan, dan privasi.

**Tipe I** menilai rancangan pengendalian pada satu tanggal. **Tipe II** menguji apakah pengendaliannya benar-benar berjalan selama beberapa bulan. Kalau vendor hanya menunjukkan Tipe I, kamu belum tahu apakah pengendaliannya dijalankan setiap hari.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# AR = IR x CR x DR,  jadi  DR = AR / (IR x CR)\n#\n# AR ditargetkan 5%\n#\n#   keadaan                          IR    CR   DR boleh\n#   Kendali kuat, sistem sederhana  0.40  0.20    62.5%\n#   Kendali kuat, sistem rumit      0.80  0.20    31.2%\n#   Kendali sedang                  0.80  0.50    12.5%\n#   Kendali lemah                   0.80  0.90     6.9%\n#   Nyaris tanpa kendali            1.00  1.00     5.0%\n#\n# DR yang boleh turun 12 kali lipat.\n# Dan DR hanya bisa diperkecil dengan MENGUJI LEBIH BANYAK.',
      penjelasan: `Tabel ini kelihatan seperti latihan aritmetika. Ia sebenarnya menjelaskan kenapa audit di satu tempat bisa berbiaya sepuluh kali audit di tempat lain, untuk sistem yang ukurannya sama.

Mulai dari yang mudah dulu. **AR** — risiko auditor memberi opini yang salah — adalah satu-satunya angka yang **dipilih**, bukan ditaksir. Lima persen artinya: auditor bersedia menerima kemungkinan 5% bahwa opininya keliru. Itu keputusan profesional, dan angkanya ditetapkan sebelum pekerjaan dimulai.

Sekarang perhatikan bahwa **IR** dan **CR** tidak dipilih. Keduanya **ditaksir**, karena keduanya sudah ada di sana. Sistem penggajian di perusahaan dengan 5.000 pegawai dan tujuh sistem yang saling kirim data punya IR tinggi — bukan karena ada yang salah, melainkan karena banyaknya kemungkinan salah. Dan kalau perubahan program di sana bisa naik ke produksi tanpa persetujuan, CR-nya juga tinggi.

Auditor tidak bisa memperbaiki keduanya. Ia bukan konsultan; memperbaiki kendali bukan pekerjaannya, dan kalau ia melakukannya ia kehilangan independensinya.

Yang tersisa cuma **DR**.

Dan di sini rumusnya jadi punya makna. Kalau \`AR = IR x CR x DR\` dan AR sudah dipatok 5%, maka:

\`DR = 0.05 / (IR x CR)\`

Baca baris pertama tabel. Kendali kuat, sistem sederhana: IR 0,40 dan CR 0,20. Hasilnya DR boleh sampai **62,5%**. Artinya auditor boleh punya peluang 62,5% tidak menemukan penyimpangan yang ada, dan opininya masih memenuhi target keyakinan.

Kedengarannya longgar sampai kelewatan. Tapi masuk akal: dengan IR rendah, jarang ada penyimpangan yang muncul; dan dengan CR rendah, yang muncul pun kemungkinan besar sudah ditangkap kendali internalnya sendiri. Auditor tinggal memastikan kendali itu memang bekerja, lalu menguji secukupnya.

Sekarang baris terakhir. Nyaris tanpa kendali: IR 1,00 dan CR 1,00. DR yang boleh cuma **5%** — auditor harus punya peluang 95% menemukan penyimpangan yang ada, dengan usahanya sendiri.

**Dua belas kali lebih ketat** daripada baris pertama.

Dan inilah bagian yang mengubah cara memandang audit. Naluri banyak orang: kalau kendalinya buruk, auditnya jadi lebih mudah — masalahnya di mana-mana, tinggal dipetik. Yang terjadi kebalikannya.

Auditor **tidak boleh** lagi menyandarkan opininya pada sistem. Setiap angka harus ia telusuri sendiri ke dokumen sumbernya. Sampelnya membengkak, waktunya berlipat, dan biayanya ikut.

Dari sini muncul satu hal yang jarang disampaikan ke manajemen: **memasang kendali internal yang baik menurunkan biaya audit.** Bukan cuma menurunkan risiko. Organisasi yang mengeluh biaya auditnya mahal sedang membayar akibat dari kendali yang belum dibereskan.

Terakhir, kenapa DR bisa diatur sama sekali. Karena DR adalah peluang **auditor** tidak menemukan — dan itu fungsi dari berapa banyak yang ia periksa. Memeriksa 30 dari 12.000 memberi DR besar; memeriksa 2.000 memberi DR kecil; memeriksa seluruhnya memberi DR nol.

Jadi rumus \`AR = IR x CR x DR\` pada praktiknya adalah **alat penentu anggaran**. Taksir IR dan CR, patok AR, dan yang keluar adalah berapa banyak pekerjaan yang harus dilakukan.`
    },
    {
      bahasa: 'python',
      kode: 'import math\n\ndef sampel_atribut(keyakinan, toleransi):\n    """Pendekatan Poisson, untuk 0 penyimpangan yang diharapkan."""\n    return math.ceil(-math.log(1 - keyakinan) / toleransi)\n\n# keyakinan  toleransi  n\n#      90%       10%     24\n#      90%        5%     47\n#      95%       10%     30\n#      95%        5%     60\n#      99%       10%     47\n#      99%        5%     93\n#\n# 60 sampel, 1 salah -> 1.67% -> pada 12.000 = ~200 transaksi',
      penjelasan: `Dua hitungan pendek yang mengubah audit dari kegiatan berbasis perasaan menjadi kegiatan yang bisa diperiksa orang lain.

**Yang pertama: berapa banyak yang harus diperiksa.**

Bentuk rumusnya sendiri sudah memberi tahu banyak. \`-ln(1 - keyakinan)\` tumbuh makin cepat saat keyakinan mendekati 1: dari 90% ke 95% naik sedikit, dari 95% ke 99% naik banyak, dan menuju 100% ia menuju tak hingga.

Itu bukan kelemahan rumusnya. Itu kenyataannya: **keyakinan penuh hanya bisa didapat dengan memeriksa seluruh populasi.** Rumus ini cuma menunjukkan harganya.

Lihat angkanya. Keyakinan 90% dengan toleransi 10% butuh **24** sampel. Naikkan keyakinan ke 99% dengan toleransi yang sama: **47** — hampir dua kali. Ketatkan toleransinya juga ke 5%: **93** — hampir empat kali sampel yang pertama.

Perhatikan bahwa yang berubah bukan populasinya. Populasi 1.000 dan 100.000 memberi \`n\` yang sama. Ini sering terasa salah bagi yang baru belajar, tapi memang begitu: yang menentukan bukan besarnya populasi, melainkan seberapa yakin kamu ingin jadi terhadap **tingkat** penyimpangannya.

**Yang kedua: apa arti temuannya.**

Kamu memeriksa 60 dan menemukan satu yang salah.

Godaan menulisnya sebagai "ditemukan 1 transaksi bermasalah". Kalimat itu benar secara harfiah dan **menyesatkan sepenuhnya**, karena ia menghilangkan hal terpenting: kamu cuma melihat 0,5% populasinya.

Yang benar: satu dari 60 adalah **1,67%**. Pada populasi 12.000, itu menaksir **sekitar 200 transaksi**.

Dua ratus, bukan satu.

Dan perhatikan bahwa lompatan tafsirnya berlaku juga untuk temuan nol. Nol dari 60 **bukan** berarti tidak ada masalah — ia berarti tingkat penyimpangannya kemungkinan besar di bawah toleransi yang kamu pilih, pada tingkat keyakinan yang kamu pilih. Itu pernyataan yang jauh lebih lemah, dan jauh lebih jujur.

Sekarang gabungkan keduanya, karena di situ letak nilainya.

Ukuran sampel ditentukan **sebelum** memeriksa, dari keyakinan yang kamu pilih. Proyeksi dihitung **sesudah** memeriksa, dari temuanmu. Keduanya memakai angka yang sama, dan itu sebabnya seseorang bisa membaca kertas kerjamu dan menghitung ulang seluruh kesimpulanmu.

Bandingkan dengan "saya sudah periksa banyak, sepertinya aman". Tidak ada yang bisa diperiksa dari kalimat itu — termasuk oleh kamu sendiri, enam bulan kemudian, saat ada yang bertanya kenapa kesimpulanmu begitu.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Dasar audit SI: risiko audit & bukti
# ============================================

# --------------------------------------------
# 1. Audit itu bukan pemeriksaan biasa
# --------------------------------------------
print("--- apa yang membedakan audit dari sekadar memeriksa ---")
BEDA = [
    ("Siapa memeriksa", "orang dalam sendiri", "pihak yang INDEPENDEN"),
    ("Acuannya",        "pendapat pemeriksa",  "kriteria yang disepakati"),
    ("Buktinya",        "boleh kesan",         "harus bisa ditunjukkan"),
    ("Hasilnya",        "masukan",             "OPINI yang dipertanggungjawabkan"),
]
for hal, biasa, audit in BEDA:
    print("  " + hal)
    print("      memeriksa biasa : " + biasa)
    print("      audit           : " + audit)
print("")
print("  Kata kuncinya INDEPENDEN. Auditor yang ikut membangun")
print("  sistemnya tidak bisa mengaudit sistem itu -- bukan")
print("  karena ia tidak jujur, melainkan karena ia tidak bisa")
print("  melihat andaian yang ia sendiri pakai saat membangun.")

# --------------------------------------------
# 2. Tiga jenis audit
# --------------------------------------------
print("")
print("--- tiga jenis audit yang sering tertukar ---")
JENIS = [
    ("Keuangan",   "apakah laporan keuangannya wajar",
     "saldo, transaksi, penyajian"),
    ("Operasional","apakah kegiatannya efisien & efektif",
     "proses, pemakaian sumber daya"),
    ("Sistem Informasi", "apakah SI-nya bisa dipercaya & aman",
     "pengendalian, data, akses, kelangsungan"),
]
for nama, tanya, lingkup in JENIS:
    print("  " + nama)
    print("      menjawab : " + tanya)
    print("      lingkup  : " + lingkup)
print("")
print("  Audit SI sering jadi PENOPANG audit keuangan: kalau")
print("  sistemnya tidak bisa dipercaya, angka yang keluar")
print("  darinya juga tidak bisa dipercaya.")

# --------------------------------------------
# 3. Model risiko audit
# --------------------------------------------
print("")
print("--- model risiko audit: AR = IR x CR x DR ---")
ISTILAH = [
    ("IR", "Inherent Risk",  "risiko bawaan, sebelum ada kendali apa pun"),
    ("CR", "Control Risk",   "risiko kendali internal gagal menangkapnya"),
    ("DR", "Detection Risk", "risiko AUDITOR sendiri tidak menemukannya"),
    ("AR", "Audit Risk",     "risiko auditor memberi opini yang salah"),
]
for k, n, arti in ISTILAH:
    print("  " + k.ljust(4) + n.ljust(17) + arti)
print("")
print("  Yang bisa DIATUR auditor cuma DR -- lewat seberapa")
print("  banyak pengujian yang ia lakukan. IR dan CR sudah ada")
print("  di sana sebelum auditor datang.")

# --------------------------------------------
# 4. Kendali lemah menuntut pengujian lebih banyak
# --------------------------------------------
print("")
print("--- berapa DR yang boleh, kalau AR ditargetkan 5%? ---")
AR = 0.05
print("  " + "keadaan".ljust(30) + "IR".rjust(6) + "CR".rjust(6)
      + "DR boleh".rjust(10))
KEADAAN = [
    ("Kendali kuat, sistem sederhana", 0.40, 0.20),
    ("Kendali kuat, sistem rumit",     0.80, 0.20),
    ("Kendali sedang",                 0.80, 0.50),
    ("Kendali lemah",                  0.80, 0.90),
    ("Nyaris tanpa kendali",           1.00, 1.00),
]
dasar = None
for nama, ir, cr in KEADAAN:
    dr = min(AR / (ir * cr), 1.0)
    if dasar is None:
        dasar = dr
    if dr >= 0.50:    arti = "pengujian secukupnya"
    elif dr >= 0.20:  arti = "pengujian diperbanyak"
    elif dr >= 0.10:  arti = "pengujian jauh lebih banyak"
    else:             arti = "nyaris periksa satu per satu"
    print("  " + nama.ljust(30) + ("%.2f" % ir).rjust(6)
          + ("%.2f" % cr).rjust(6) + ("%.1f%%" % (dr * 100)).rjust(10))
    print("      -> " + arti)
terkecil = min(AR / (ir * cr) for _, ir, cr in KEADAAN)
print("")
print("  Dari baris pertama ke terakhir, DR yang boleh turun dari "
      + ("%.1f%%" % (dasar * 100)))
print("  jadi " + ("%.1f%%" % (terkecil * 100))
      + " -- sekitar " + ("%.0f" % (dasar / terkecil)) + " kali lebih ketat.")
print("")
print("  Baca dari bawah ke atas. Makin lemah kendalinya, makin")
print("  KECIL detection risk yang boleh ditanggung auditor --")
print("  dan detection risk hanya bisa diperkecil dengan")
print("  menguji LEBIH BANYAK.")
print("")
print("  Itu sebabnya audit di tempat yang kendalinya berantakan")
print("  jauh lebih mahal. Auditor tidak bisa lagi mengandalkan")
print("  sistemnya, jadi ia harus memeriksa transaksinya sendiri.")

# --------------------------------------------
# 5. Berapa sampel yang dibutuhkan
# --------------------------------------------
import math

def sampel_atribut(keyakinan, salah_ditoleransi, salah_diduga=0.0):
    """Ukuran sampel pengujian atribut, pendekatan Poisson."""
    # faktor keyakinan Poisson untuk 0 penyimpangan yang diharapkan
    faktor = -math.log(1 - keyakinan)
    return math.ceil(faktor / (salah_ditoleransi - salah_diduga))

print("")
print("--- ukuran sampel: keyakinan menentukan biayanya ---")
print("  " + "keyakinan".rjust(11) + "toleransi salah".rjust(17)
      + "n sampel".rjust(11))
for keyakinan in (0.90, 0.95, 0.99):
    for tol in (0.10, 0.05):
        n = sampel_atribut(keyakinan, tol)
        print("  " + ("%.0f%%" % (keyakinan * 100)).rjust(11)
              + ("%.0f%%" % (tol * 100)).rjust(17) + str(n).rjust(11))
print("")
print("  Dua hal menaikkan jumlah sampel: ingin lebih YAKIN, dan")
print("  toleransi salah yang lebih KETAT. Menaikkan keyakinan")
print("  dari 90% ke 99% lebih dari dua kali lipat sampelnya.")

# --------------------------------------------
# 6. Kalau ditemukan penyimpangan
# --------------------------------------------
print("")
print("--- satu penyimpangan pada sampel berarti apa? ---")
n = 60
print("  sampel " + str(n) + " transaksi, populasi 12.000")
print("")
print("  " + "ditemukan salah".rjust(16) + "tingkat sampel".rjust(16)
      + "  taksiran populasi")
for salah in (0, 1, 2, 3):
    tingkat = salah / n
    taksir = int(12000 * tingkat)
    print("  " + str(salah).rjust(16) + ("%.2f%%" % (tingkat * 100)).rjust(16)
          + ("  sekitar " + f"{taksir:,}".replace(",", ".") + " transaksi"))
print("")
print("  SATU kesalahan dari 60 sampel bukan 'cuma satu'. Ia")
print("  menaksir sekitar 200 transaksi bermasalah di populasi.")
print("")
print("  Ini kekeliruan penafsiran yang paling sering terjadi:")
print("  temuan pada sampel selalu harus DIPROYEKSIKAN ke")
print("  populasinya, bukan dilaporkan apa adanya.")

# --------------------------------------------
# 7. Bukti audit: tidak semua sama kuat
# --------------------------------------------
print("")
print("--- urutan kekuatan bukti ---")
BUKTI = [
    (5, "Diamati sendiri oleh auditor",   "paling kuat"),
    (4, "Dari pihak luar, langsung",      "konfirmasi bank, vendor"),
    (3, "Dari sistem, dengan kendali baik","log yang tak bisa diubah"),
    (2, "Dokumen internal",               "bisa dibuat belakangan"),
    (1, "Keterangan lisan",               "paling lemah, harus didukung"),
]
for skor, jenis, catatan in BUKTI:
    print("  " + ("*" * skor).ljust(6) + jenis.ljust(34) + catatan)
print("")
print("  Perhatikan baris ketiga: log sistem hanya kuat KALAU")
print("  kendalinya baik. Log yang bisa disunting administrator")
print("  turun setara dokumen internal -- dan auditor harus")
print("  memeriksa dulu apakah log-nya bisa diubah.")` },
  output: `--- apa yang membedakan audit dari sekadar memeriksa ---
  Siapa memeriksa
      memeriksa biasa : orang dalam sendiri
      audit           : pihak yang INDEPENDEN
  Acuannya
      memeriksa biasa : pendapat pemeriksa
      audit           : kriteria yang disepakati
  Buktinya
      memeriksa biasa : boleh kesan
      audit           : harus bisa ditunjukkan
  Hasilnya
      memeriksa biasa : masukan
      audit           : OPINI yang dipertanggungjawabkan

  Kata kuncinya INDEPENDEN. Auditor yang ikut membangun
  sistemnya tidak bisa mengaudit sistem itu -- bukan
  karena ia tidak jujur, melainkan karena ia tidak bisa
  melihat andaian yang ia sendiri pakai saat membangun.

--- tiga jenis audit yang sering tertukar ---
  Keuangan
      menjawab : apakah laporan keuangannya wajar
      lingkup  : saldo, transaksi, penyajian
  Operasional
      menjawab : apakah kegiatannya efisien & efektif
      lingkup  : proses, pemakaian sumber daya
  Sistem Informasi
      menjawab : apakah SI-nya bisa dipercaya & aman
      lingkup  : pengendalian, data, akses, kelangsungan

  Audit SI sering jadi PENOPANG audit keuangan: kalau
  sistemnya tidak bisa dipercaya, angka yang keluar
  darinya juga tidak bisa dipercaya.

--- model risiko audit: AR = IR x CR x DR ---
  IR  Inherent Risk    risiko bawaan, sebelum ada kendali apa pun
  CR  Control Risk     risiko kendali internal gagal menangkapnya
  DR  Detection Risk   risiko AUDITOR sendiri tidak menemukannya
  AR  Audit Risk       risiko auditor memberi opini yang salah

  Yang bisa DIATUR auditor cuma DR -- lewat seberapa
  banyak pengujian yang ia lakukan. IR dan CR sudah ada
  di sana sebelum auditor datang.

--- berapa DR yang boleh, kalau AR ditargetkan 5%? ---
  keadaan                           IR    CR  DR boleh
  Kendali kuat, sistem sederhana  0.40  0.20     62.5%
      -> pengujian secukupnya
  Kendali kuat, sistem rumit      0.80  0.20     31.2%
      -> pengujian diperbanyak
  Kendali sedang                  0.80  0.50     12.5%
      -> pengujian jauh lebih banyak
  Kendali lemah                   0.80  0.90      6.9%
      -> nyaris periksa satu per satu
  Nyaris tanpa kendali            1.00  1.00      5.0%
      -> nyaris periksa satu per satu

  Dari baris pertama ke terakhir, DR yang boleh turun dari 62.5%
  jadi 5.0% -- sekitar 12 kali lebih ketat.

  Baca dari bawah ke atas. Makin lemah kendalinya, makin
  KECIL detection risk yang boleh ditanggung auditor --
  dan detection risk hanya bisa diperkecil dengan
  menguji LEBIH BANYAK.

  Itu sebabnya audit di tempat yang kendalinya berantakan
  jauh lebih mahal. Auditor tidak bisa lagi mengandalkan
  sistemnya, jadi ia harus memeriksa transaksinya sendiri.

--- ukuran sampel: keyakinan menentukan biayanya ---
    keyakinan  toleransi salah   n sampel
          90%              10%         24
          90%               5%         47
          95%              10%         30
          95%               5%         60
          99%              10%         47
          99%               5%         93

  Dua hal menaikkan jumlah sampel: ingin lebih YAKIN, dan
  toleransi salah yang lebih KETAT. Menaikkan keyakinan
  dari 90% ke 99% lebih dari dua kali lipat sampelnya.

--- satu penyimpangan pada sampel berarti apa? ---
  sampel 60 transaksi, populasi 12.000

   ditemukan salah  tingkat sampel  taksiran populasi
                 0           0.00%  sekitar 0 transaksi
                 1           1.67%  sekitar 200 transaksi
                 2           3.33%  sekitar 400 transaksi
                 3           5.00%  sekitar 600 transaksi

  SATU kesalahan dari 60 sampel bukan 'cuma satu'. Ia
  menaksir sekitar 200 transaksi bermasalah di populasi.

  Ini kekeliruan penafsiran yang paling sering terjadi:
  temuan pada sampel selalu harus DIPROYEKSIKAN ke
  populasinya, bukan dilaporkan apa adanya.

--- urutan kekuatan bukti ---
  ***** Diamati sendiri oleh auditor      paling kuat
  ****  Dari pihak luar, langsung         konfirmasi bank, vendor
  ***   Dari sistem, dengan kendali baik  log yang tak bisa diubah
  **    Dokumen internal                  bisa dibuat belakangan
  *     Keterangan lisan                  paling lemah, harus didukung

  Perhatikan baris ketiga: log sistem hanya kuat KALAU
  kendalinya baik. Log yang bisa disunting administrator
  turun setara dokumen internal -- dan auditor harus
  memeriksa dulu apakah log-nya bisa diubah.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Hitung DR yang boleh', waktu: 'O(1)', memori: 'satu pembagian per keadaan' },
      { operasi: 'Hitung ukuran sampel', waktu: 'O(1)', memori: 'satu logaritma, tidak bergantung populasi' },
      { operasi: 'Proyeksi temuan ke populasi', waktu: 'O(1)', memori: 'satu perkalian' },
      { operasi: 'Menguji sampel n baris', waktu: 'O(n)', memori: 'n dari rumus, bukan dari populasi' },
      { operasi: 'Menguji seluruh populasi (CAAT)', waktu: 'O(N)', memori: 'N seluruh baris, DR mendekati nol' }
    ],
    intuisi: `Seluruh hitungan di topik ini \`O(1)\` — logaritma dan perkalian, selesai seketika. Yang mahal bukan hitungannya, melainkan **pekerjaan yang dituntutnya**: memeriksa satu transaksi butuh membuka dokumen sumber, mencocokkan, dan mencatatnya, dan itu satuan waktunya menit sampai jam.

Karena itu selisih antara \`n = 24\` dan \`n = 93\` bukan selisih hitungan, melainkan selisih **berhari-hari kerja**. Rumus yang berbiaya nol menentukan anggaran yang berbiaya besar.

Dan perhatikan baris terakhir. Begitu pengujiannya bisa dijalankan dengan kode, \`O(N)\` atas seluruh populasi menjadi murah — dan seluruh urusan sampling menghilang bersama risikonya. Itulah yang membuat CAAT bukan sekadar mempercepat cara lama, melainkan menggantinya.`
  },

  proyek: [
    {
      nama: 'Rencana audit Indeks KAMI 5.0 untuk layanan E-Office (tugas kelompok)',
      isi: `Objek auditnya portal single sign-on yang pernah dibangun ulang semasa Kerja Praktik. Rencana kelompok langsung menangani masalah independensinya: anggota yang ikut membangun sistem itu hanya menjadi penghubung dengan instansi dan menilai aspek tata kelola di tingkat dinas, sedangkan butir yang menyangkut kode, konfigurasi, dan pengembangan dinilai anggota lain.

Rencana itu juga menegaskan peran auditor dalam Indeks KAMI. Indeks KAMI pada dasarnya penilaian mandiri, jadi instansi mengisi lembarnya lebih dulu. Tugas auditor adalah memeriksa apakah setiap jawaban **didukung bukti**, bukan mengisi ulang lembarnya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Melaporkan jumlah penyimpangan pada sampel apa adanya, tanpa memproyeksikannya ke populasi.',
      kenapa: 'Sampel adalah alat ukur, bukan daftar masalah. Satu penyimpangan dari 60 sampel pada populasi 12.000 menaksir sekitar 200 transaksi bermasalah, dan angka itulah yang menggambarkan keadaan sebenarnya. Laporan yang menyebut satu akan dibaca sebagai kasus kecil dan tidak ditindaklanjuti.',
      benar: 'Hitung tingkat penyimpangan pada sampel, kalikan dengan besar populasi, dan laporkan taksiran populasinya beserta jumlah pada sampelnya.'
    },
    {
      salah: 'Menganggap audit di tempat yang kendalinya lemah lebih murah karena masalahnya mudah ditemukan.',
      kenapa: 'Kendali yang lemah menaikkan CR, sehingga DR yang boleh ditanggung auditor menjadi jauh lebih kecil. Auditor tidak bisa lagi menyandarkan opininya pada sistem dan harus menelusuri sendiri ke dokumen sumber, sehingga sampelnya membengkak dan biayanya berlipat.',
      benar: 'Taksir IR dan CR lebih dulu, hitung DR yang boleh, dan susun anggaran pengujian dari angka itu.'
    },
    {
      salah: 'Menerima log sistem sebagai bukti kuat tanpa memeriksa siapa yang bisa mengubahnya.',
      kenapa: 'Log hanya kuat bila tidak bisa disunting. Log yang bisa diubah administrator turun setara dokumen internal, karena orang yang paling berkepentingan menghapus jejak adalah orang yang punya wewenang menyuntingnya.',
      benar: 'Periksa lebih dulu apakah log bisa diubah dan apakah perubahannya sendiri tercatat, baru tetapkan kekuatan buktinya.'
    },
    {
      salah: 'Menyusun kriteria audit setelah melihat datanya.',
      kenapa: 'Kriteria yang disusun sesudah melihat data akan tanpa sadar mengikuti bentuk datanya, sehingga hampir selalu terpenuhi. Audit yang tidak mungkin menghasilkan temuan bukan audit, melainkan pembenaran.',
      benar: 'Tulis kriteria dari standar, peraturan, atau kebijakan organisasi sebelum data dibuka, dan simpan versinya di kertas kerja.'
    },
    {
      salah: 'Memilih sampel dari transaksi yang tampak mencurigakan.',
      kenapa: 'Sampel yang dipilih karena tampak menarik tidak mewakili populasi, sehingga temuannya tidak bisa diproyeksikan. Hasilnya adalah daftar dugaan, bukan ukuran tingkat penyimpangan.',
      benar: 'Ambil sampel secara acak untuk pengujian yang akan diproyeksikan, dan pisahkan pengujian terarah sebagai prosedur tersendiri yang tidak diproyeksikan.'
    },
    {
      salah: 'Mengaudit sistem yang dibangun sendiri karena paling memahami cara kerjanya.',
      kenapa: 'Pemahaman itu justru masalahnya. Andaian yang dipakai saat membangun tidak terasa sebagai pilihan yang bisa salah, sehingga tidak pernah diuji. Independensi hilang bukan karena niat, melainkan karena keterbatasan sudut pandang.',
      benar: 'Serahkan pengujian kepada pihak yang tidak terlibat pembangunan, dan batasi peranmu pada menyediakan penjelasan serta bukti.'
    },
    {
      salah: 'Menambah sampel karena populasinya besar.',
      kenapa: 'Ukuran sampel pengujian atribut ditentukan oleh tingkat keyakinan dan toleransi salah, bukan oleh besarnya populasi. Populasi seribu dan seratus ribu membutuhkan jumlah sampel yang sama untuk keyakinan yang sama.',
      benar: 'Tentukan sampel dari keyakinan dan toleransi yang dipilih, lalu naikkan hanya bila keyakinan yang dituntut memang lebih tinggi.'
    }
  ],

  analogi: `Bayangkan kamu akan **membeli motor bekas**, dan kamu tidak paham mesin.

Naluri pertama: minta penjualnya menjelaskan kondisinya. Ia menjelaskan dengan panjang dan meyakinkan, dan semuanya baik.

Itu **keterangan lisan** — bukti paling lemah. Bukan karena ia pasti berbohong, melainkan karena tidak ada yang bisa memeriksanya.

Jadi kamu minta bukti servis. Ia menunjukkan buku catatan servis yang ia tulis sendiri.

Itu **dokumen internal**. Lebih baik, tetapi masih bisa dibuat kemarin.

Kamu minta nomor bengkel resminya, lalu menelepon sendiri. Bengkel menyebutkan kilometer terakhir dan pekerjaan yang dilakukan.

Itu **konfirmasi dari pihak luar** — kuat, karena tidak lewat tangan penjual.

Lalu kamu membawa motornya ke montir lain untuk dibuka. Itu **pengamatan langsung** — yang paling kuat, dan yang paling mahal.

Sekarang tiga hal yang bentuknya sama persis dengan audit.

**Independensi.** Kalau yang memeriksa mesin adalah montir langganan penjualnya, penilaiannya tidak berguna — bukan karena ia curang, tapi karena ia yang memasang bagian-bagiannya dan sudah terbiasa dengan pilihannya sendiri.

**Kriteria ditetapkan lebih dulu.** Kalau kamu belum menetapkan apa yang membuat motor ini layak — kilometer di bawah berapa, mesin tidak pernah dibongkar, surat lengkap — maka kamu akan menyesuaikan syaratmu dengan motor yang ada di depanmu. Dan setiap motor akan lolos.

**Kendali menentukan biaya pemeriksaan.** Motor dari pemilik yang menyimpan seluruh nota servis di satu berkas berurutan: kamu cukup membaca berkasnya, mencocokkan beberapa nota, selesai dalam satu jam.

Motor tanpa satu pun catatan: kamu harus membuka mesinnya.

Kondisi kedua motornya boleh sama. **Biaya memastikannya berbeda sepuluh kali** — dan itu seluruh isi \`AR = IR x CR x DR\` dalam satu kalimat.

Terakhir, soal sampel. Kamu tidak mungkin membuka seluruh bagian motor. Kamu memeriksa beberapa: kompresi, oli, rangka, kelistrikan.

Kalau dari sepuluh bagian yang kamu periksa ada satu yang bermasalah, kesimpulanmu bukan "ada satu masalah". Kesimpulanmu: **sekitar sepersepuluh motor ini bermasalah** — dan sisanya, yang belum kamu buka, kemungkinan menyimpan yang serupa.`,

  latihan: [
    'Untuk satu sistem yang kamu pakai sehari-hari, tulis lima kriteria audit yang bisa dinyatakan gagal, bukan yang berupa harapan.',
    'Taksir IR dan CR untuk satu proses di sistem itu, lalu hitung DR yang boleh bila AR ditargetkan lima persen.',
    'Ulangi hitungan itu untuk keadaan kendali kuat dan kendali lemah, lalu jelaskan berapa kali lipat pengujiannya harus bertambah.',
    'Hitung ukuran sampel untuk keyakinan sembilan puluh, sembilan puluh lima, dan sembilan puluh sembilan persen pada toleransi lima persen, lalu jelaskan kenapa kenaikannya tidak lurus.',
    'Jelaskan kenapa ukuran sampel pengujian atribut tidak bergantung pada besarnya populasi, dengan alasan bukan contoh.',
    'Ambil satu populasi nyata, tentukan sampelnya secara acak, dan catat cara pengambilannya sedetail mungkin agar bisa diulang orang lain.',
    'Untuk temuan nol, satu, dua, dan tiga penyimpangan dari enam puluh sampel, hitung taksiran populasinya pada populasi dua belas ribu.',
    'Susun lima bukti yang bisa kamu peroleh untuk satu kriteria, lalu urutkan dari yang paling kuat dan jelaskan alasan urutannya.',
    'Ambil satu log sistem yang bisa kamu akses, lalu tentukan siapa saja yang bisa mengubahnya dan apakah perubahannya tercatat.',
    'Tulis satu temuan lengkap dengan lima bagian kriteria, kondisi, sebab, akibat, dan saran, lalu periksa apakah bagian sebabnya benar-benar menjelaskan penyebabnya.'
  ],
  kunci: [
    {
      petunjuk: 'Untuk setiap kriteria, bayangkan bukti yang membuatmu harus menulis "tidak sesuai". Kalau tidak ada, itu harapan.',
      jawab: `**Contoh, aplikasi peminjaman ruang:**

| Kriteria | Kapan dinyatakan gagal? |
|---|---|
| Setiap peminjaman yang disetujui mencatat siapa yang menyetujui dan kapan | ada satu baris yang kolomnya kosong |
| Akun pengurus lama dinonaktifkan paling lambat 7 hari setelah pergantian | ada akun yang masih aktif di hari ke-8 |
| Cadangan dibuat setiap hari dan dipulihkan sebagai percobaan minimal sekali per 3 bulan | ada hari tanpa berkas, atau tidak ada catatan percobaan |
| Kata sandi disimpan sebagai hash bcrypt atau argon2 | isi kolomnya tidak diawali \`$2\` atau \`$argon2\` |
| Anggota biasa tidak bisa membuka data peminjam lain | halamannya terbuka saat dicoba dengan akun anggota |

**Bandingkan dengan harapan:** "sistemnya aman", "datanya terjaga". Tidak ada temuan yang bisa membantahnya.`
    },
    {
      petunjuk: 'DR = AR / (IR × CR).',
      jawab: `**Prosesnya:** mengubah nilai di sistem akademik.

- **IR = 0,8.** Ada yang diuntungkan kalau nilainya diubah, dan prosesnya melibatkan banyak orang.
- **CR = 0,5.** Ada hak akses per dosen, tetapi catatan perubahannya jarang diperiksa.

DR = 0,05 / (0,8 × 0,5) = 0,05 / 0,4 = **0,125**

Artinya auditor hanya boleh punya peluang 12,5% untuk melewatkan kesalahan yang ada, atau dengan kata lain ujinya harus bisa menemukan 87,5%-nya.

IR dan CR adalah **taksiran**, jadi tuliskan alasannya. Angka tanpa alasan tidak bisa diperiksa orang lain.`
    },
    {
      petunjuk: 'Ukuran sampelnya sebanding dengan −ln(DR). Bandingkan keduanya.',
      bahasa: 'python',
      kode: `from math import ceil, log
AR, IR, TOLERANSI = 0.05, 0.8, 0.05
for nama, cr in (("kendali kuat", 0.2), ("kendali lemah", 0.9)):
    dr = AR / (IR * cr)
    print(f"{nama:<14} CR {cr}: DR {dr:.3f}, sampel {ceil(-log(dr) / TOLERANSI)}")`,
      keluaran: `kendali kuat   CR 0.2: DR 0.312, sampel 24
kendali lemah  CR 0.9: DR 0.069, sampel 54`,
      catatan: `Dari kendali kuat ke kendali lemah, DR yang boleh turun dari 31% ke 7%, dan sampelnya menjadi sekitar **2,2 kali lipat**.

DR-nya turun 4,5 kali, tetapi sampelnya hanya naik 2,2 kali. Sebabnya, sampel bertambah menurut **logaritma** dari DR.

Penambahan sampel bukan satu-satunya akibat. Di tempat yang kendalinya lemah, jenis ujinya juga berubah: dari menguji kendalinya menjadi memeriksa transaksinya langsung.`
    },
    {
      petunjuk: 'n = −ln(1 − keyakinan) / toleransi, dibulatkan ke atas.',
      bahasa: 'python',
      kode: `from math import ceil, log
sebelum = None
for k in (0.90, 0.95, 0.99, 0.999):
    n = ceil(-log(1 - k) / 0.05)
    print(f"{100 * k:g}%  n = {n}" + (f"  (+{n - sebelum})" if sebelum else ""))
    sebelum = n`,
      keluaran: `90%  n = 47
95%  n = 60  (+13)
99%  n = 93  (+33)
99.9%  n = 139  (+46)`,
      catatan: `**Kenapa tidak lurus:** yang menentukan bukan keyakinannya, melainkan **sisa keraguannya**.

| Keyakinan | Sisa keraguan |
|---|---|
| 90% | 10% |
| 95% | 5% (setengahnya) |
| 99% | 1% (sepersepuluhnya) |

Dari 90% ke 99% terlihat seperti naik 9 angka, padahal keraguannya dipotong menjadi sepersepuluh. Setiap pemotongan sepersepuluh membutuhkan tambahan sampel yang **sama banyaknya**, sekitar 46. Karena itu keyakinan 100% tidak pernah tercapai lewat sampel.`
    },
    {
      petunjuk: 'Mencicipi sup: apakah sendoknya harus lebih besar kalau pancinya lebih besar?',
      jawab: `**Karena yang diukur adalah proporsi, dan setiap pengambilan membawa informasi yang sama.**

Kalau 5% transaksinya salah, peluang satu sampel acak mengenai yang salah adalah 5%, entah populasinya 10.000 atau 10 juta. Peluang 60 sampel semuanya meleset adalah 0,95 pangkat 60, dan ukuran populasinya **tidak muncul** di rumus itu.

Syaratnya sampelnya benar-benar **acak**. Kalau yang diambil 60 transaksi terbaru, tidak ada ukuran sampel yang bisa memperbaikinya.

**Pengecualiannya:** kalau populasinya kecil, misalnya 100 transaksi, mengambil 60 berarti sudah memeriksa lebih dari separuhnya. Di sini ada koreksi yang membuat sampelnya boleh lebih kecil.`
    },
    {
      petunjuk: 'Catat: populasinya apa, dari mana, berapa barisnya, benih acaknya, dan cara mengambilnya.',
      bahasa: 'python',
      kode: `import random
populasi = [f"PJM-{i:04d}" for i in range(1, 421)]       # 420 peminjaman, urut nomor
BENIH = 20261229
sampel = sorted(random.Random(BENIH).sample(populasi, 20))
print(len(populasi), "baris, benih", BENIH)
for i in range(0, 20, 5):
    print("  ".join(sampel[i:i + 5]))
print("diulang sama:", sampel == sorted(random.Random(BENIH).sample(populasi, 20)))`,
      keluaran: `420 baris, benih 20261229
PJM-0016  PJM-0028  PJM-0039  PJM-0063  PJM-0092
PJM-0096  PJM-0098  PJM-0116  PJM-0184  PJM-0243
PJM-0252  PJM-0269  PJM-0290  PJM-0294  PJM-0326
PJM-0339  PJM-0346  PJM-0349  PJM-0364  PJM-0410
diulang sama: True`,
      catatan: `**Catatan yang membuatnya bisa diulang:**

- **Populasi:** peminjaman berstatus "selesai", 1 Juli sampai 31 Desember 2026, 420 baris, diurutkan menurut nomor
- **Diambil:** 29 Desember 2026, dengan kueri yang disimpan di lampiran
- **Cara:** \`random.Random(20261229).sample\`, Python 3
- **Yang tidak ditemukan** tetap dicatat. Jangan diganti dengan sampel lain, karena dokumen yang hilang itu sendiri adalah temuan

Tanpa benih, orang lain hanya bisa percaya kepadamu. Dengan benih, mereka bisa memeriksanya.`
    },
    {
      petunjuk: 'Proyeksi = salah / 60 × 12.000. Untuk nol temuan, tanyakan juga batas atasnya.',
      bahasa: 'python',
      kode: `from math import comb
def batas_atas(salah, n=60, yakin=0.95):
    lo, hi = 0.0, 1.0
    for _ in range(60):
        p = (lo + hi) / 2
        lolos = sum(comb(n, i) * p ** i * (1 - p) ** (n - i) for i in range(salah + 1))
        lo, hi = (p, hi) if lolos > 1 - yakin else (lo, p)
    return p
for s in range(4):
    print(f"{s} salah: taksiran {s / 60 * 12000:4.0f} transaksi, paling banyak {batas_atas(s) * 12000:5.0f} (yakin 95%)")`,
      keluaran: `0 salah: taksiran    0 transaksi, paling banyak   584 (yakin 95%)
1 salah: taksiran  200 transaksi, paling banyak   920 (yakin 95%)
2 salah: taksiran  400 transaksi, paling banyak  1215 (yakin 95%)
3 salah: taksiran  600 transaksi, paling banyak  1490 (yakin 95%)`,
      catatan: `**Perhatikan baris pertama.** Nol temuan tidak berarti nol masalah. Yang bisa dikatakan: "dengan keyakinan 95%, transaksi yang salah tidak lebih dari sekitar 5%", yaitu hampir 600 transaksi.

Taksirannya juga hanya titik tengah. Satu kesalahan menaksir 200, tetapi kenyataannya bisa mencapai lebih dari 900.`
    },
    {
      petunjuk: 'Siapa yang membuatnya, siapa yang bisa mengubahnya, dan apakah kamu melihatnya sendiri?',
      jawab: `**Kriterianya:** cadangan dibuat setiap hari dan bisa dipulihkan. Dari yang paling kuat:

1. **Menyaksikan sendiri** satu cadangan dipulihkan ke komputer lain, lalu jumlah barisnya dicocokkan. Tidak ada perantara.
2. **Catatan dari penyedia penyimpanan** tentang berkas yang diterima setiap malam. Dari pihak luar.
3. **Log pencadangan** di peladen yang tidak bisa diubah pengelolanya.
4. **Lembar periksa** yang diisi petugas setiap pagi. Dokumen internal, dan bisa diisi sekaligus di akhir bulan.
5. **Pernyataan admin**: "tenang, setiap malam jalan kok."

Kalau log di nomor 3 bisa disunting orang yang bertugas mencadangkan, ia turun ke tingkat nomor 4.

Yang lemah tetap berguna sebagai **petunjuk**: pernyataan admin memberi tahu di mana harus mencari.`
    },
    {
      petunjuk: 'Lihat pemilik dan izinnya. Siapa yang punya hak tulis? Apa yang tercatat kalau berkasnya disunting?',
      bahasa: 'bash',
      kode: `mkdir -p uji-log && cd uji-log
printf '08:01 masuk rina\\n08:07 hapus-data budi\\n08:09 keluar budi\\n' > akses.log
sha256sum akses.log > akses.sha256
periksa() { sha256sum -c akses.sha256 >/dev/null 2>&1 && echo cocok || echo berubah; }
echo "sebelum: $(wc -l < akses.log) baris, $(periksa)"
sed -i '/hapus-data/d' akses.log
echo "sesudah: $(wc -l < akses.log) baris, $(periksa)"
cat akses.log`,
      keluaran: `sebelum: 3 baris, cocok
sesudah: 2 baris, berubah
08:01 masuk rina
08:09 keluar budi`,
      catatan: `Satu baris hilang tanpa meninggalkan jejak apa pun di berkasnya. Yang menunjukkan perubahannya hanya **sidik jari yang disimpan sebelumnya**.

**Pertanyaan untuk log milikmu:**

- akun apa saja yang punya hak tulis? Biasanya: akun aplikasinya sendiri, dan setiap orang yang bisa \`sudo\`
- apakah sidik jarinya disimpan di **tempat lain** yang tidak bisa dijangkau orang yang sama?
- apakah ada salinan yang dikirim ke mesin lain saat kejadiannya berlangsung?

Kalau jawabannya "bisa diubah dan tidak tercatat", tulis itu sebagai temuan, dan anggap lognya setara dokumen internal.`
    },
    {
      petunjuk: 'Uji bagian sebab dengan bertanya "kenapa?" sekali lagi.',
      jawab: `**Temuan: pengurus lama masih bisa menyetujui peminjaman**

| Bagian | Isi |
|---|---|
| Kriteria | akun pengurus dinonaktifkan paling lambat 7 hari setelah pergantian (aturan himpunan pasal akses) |
| Kondisi | 3 dari 11 akun pengurus lama masih aktif 74 hari setelah pergantian; satu di antaranya menyetujui 2 peminjaman |
| Sebab | daftar serah terima jabatan tidak memuat butir akun, dan pengelola aplikasi tidak diberi tahu saat pengurus berganti |
| Akibat | orang yang tidak lagi berwenang bisa menyetujui dan melihat nomor telepon peminjam |
| Saran | tambahkan butir "akun lama dinonaktifkan" yang ditandatangani di berita acara serah terima; akun pengurus kedaluwarsa otomatis setiap akhir masa jabatan |

**Memeriksa sebabnya:** kalau tertulis "karena akunnya belum dinonaktifkan", itu hanya mengulang kondisinya. "Pengurus lalai" juga bukan sebab, karena sarannya hanya bisa berupa "lebih teliti".

Sebab yang baik langsung menunjuk ke sesuatu yang bisa diubah.`
    }
  ]
});


TOPICS.push({
  id: 'audit-kendali',
  judul: 'Pengendalian Internal & Pengendalian Aplikasi',
  kategori: 'audit',
  tag: ['pengendalian internal', 'preventif detektif korektif', 'general control', 'application control', 'check digit', 'pemisahan tugas'],
  ringkas: 'Nomor yang beda satu angka lolos semua uji format — yang menangkapnya cuma check digit.',

  fungsi: `**Merancang dan menguji kendali yang benar-benar menahan sesuatu, bukan yang cuma tertulis di prosedur.**

Terpakai di:

- **Menulis validasi** di aplikasi yang kamu bangun — bab ini menjelaskan mana validasi yang dihitung sebagai kendali dan mana yang cuma kenyamanan
- **Audit aplikasi** — pemeriksaan boundary, input, process, output, dan database adalah kerangka yang dipakai di lapangan
- **Merancang peran dan hak akses** pada sistem multipengguna
- **Menjawab pertanyaan "kenapa harus serumit ini"** dari klien atau dosen, dengan hitungan biaya kendali dibanding kerugian yang diharapkan
- **Tugas akhir** yang membangun sistem informasi — bagian pengendalian hampir selalu ditanyakan di sidang

Yang paling langsung berguna bagi programmer: **validasi di peramban bukan kendali.** Ia bisa dilewati sepenuhnya oleh siapa pun yang mengirim permintaan langsung ke peladen. Auditor yang menerima "sudah divalidasi di form" sebagai bukti sedang menerima bukti yang salah — dan pengembang yang menyerahkannya sedang mengira sistemnya terlindungi.

Dan satu teknik yang jarang dipakai padahal murah: **check digit.** Salah ketik satu angka pada nomor kartu atau nomor rekening lolos setiap uji panjang dan uji format. Cuma check digit yang menangkapnya.`,
  feynman: {
    inti: `Kendali itu seperti **pengamanan sebuah toko**.

Ada yang **mencegah**: pintu terkunci dan rak kaca. Ada yang **mendeteksi**: CCTV dan hitung stok setiap malam. Ada yang **memperbaiki**: prosedur saat barang ternyata hilang. Toko yang hanya punya salah satu jenis akan bocor di jenis yang lain.

**Pemisahan tugas** berarti kasir tidak merangkap pencatat stok. Kalau satu orang memegang keduanya, ia bisa mengambil barang sekaligus menghapus jejaknya, dan tidak ada yang tahu.

Validasi di aplikasi juga kendali, tetapi hanya bila dijalankan di **peladen**. Validasi di peramban seperti tulisan "dilarang masuk" di pintu yang tidak terkunci: sopan, tetapi bisa dilewati siapa saja yang mau. Dan **check digit** itu seperti angka penjumlah di akhir nomor rekening: salah ketik satu angka langsung ketahuan.`,
    istilah: [
      { awam: 'pintu terkunci, rak kaca', teknis: 'kendali preventif' },
      { awam: 'CCTV, hitung stok malam hari', teknis: 'kendali detektif' },
      { awam: 'prosedur saat barang hilang', teknis: 'kendali korektif' },
      { awam: 'kasir tidak merangkap pencatat stok', teknis: 'segregation of duties (SoD)' },
      { awam: 'tulisan "dilarang masuk" tanpa kunci', teknis: 'validasi sisi klien saja' },
      { awam: 'penjaga di dalam toko', teknis: 'validasi sisi peladen' },
      { awam: 'angka penjumlah di akhir nomor', teknis: 'check digit' },
      { awam: 'tabel kendali dan risiko yang ditahannya', teknis: 'control matrix' }
    ],
    uji: [
      'Kenapa validasi di peramban tidak dihitung sebagai kendali?',
      'Kenapa pengembang sebaiknya tidak merangkap administrator produksi?',
      'Sebuah sistem hanya punya kendali detektif. Apa yang masih bisa salah?'
    ]
  },

  praktik: {
    tujuan: 'Kamu punya lapisan validasi di sisi peladen yang lengkap lima tingkat, satu check digit yang bekerja, dan satu skrip pendek yang mendeteksi pelanggaran pemisahan tugas dari daftar peran pengguna.',
    alat: ['Satu aplikasi yang kamu bangun atau bisa kamu akses kodenya', 'Python untuk skrip pengujian', 'Daftar peran pengguna dari sistem itu (boleh dibuat contohnya)'],
    langkah: [
      { judul: 'Petakan kendali yang ada ke tiga waktu',
        isi: `Ambil satu proses di aplikasimu, lalu daftar kendalinya dan tandai masing-masing: **preventif** (mencegah), **detektif** (menemukan yang lolos), atau **korektif** (memulihkan).

Hampir selalu hasilnya condong berat ke preventif. Itu sebabnya penting dilihat: sistem yang cuma punya preventif akan gagal **diam-diam** — tidak ada satu pun mekanisme yang memberi tahu bahwa ada yang lolos.` },
      { judul: 'Hitung kelayakan satu kendali dengan angka',
        isi: `Untuk satu kendali yang sedang kamu pertimbangkan, taksir tiga hal: biaya per tahun, peluang kejadian yang dicegahnya, dan kerugiannya bila terjadi.

Bandingkan biaya dengan \`peluang x kerugian\`. Ini tidak menghasilkan keputusan otomatis, tetapi ia memaksa taksiranmu jadi eksplisit — dan taksiran yang eksplisit bisa didebat, sedangkan perasaan tidak.` },
      { judul: 'Tulis validasi sisi peladen lengkap lima tingkat',
        isi: `Untuk satu formulir, tulis pemeriksaan berurutan: **kelengkapan**, **tipe dan format**, **jangkauan nilai**, **daftar sah**, lalu **check digit** bila ada nomor identitas.

Urutannya bukan sembarang: memeriksa jangkauan pada field yang kosong menghasilkan galat yang menyesatkan. Berhenti lebih dulu bila kelengkapan gagal.` },
      { judul: 'Pasang satu check digit dan coba jebol sendiri',
        isi: `Implementasikan algoritme Luhn untuk satu nomor identitas. Lalu uji: ubah satu angka mana pun, dan lihat ia tertolak.

Ini yang membuat pelajarannya masuk: ambil nomor yang sah, ganti angka terakhirnya, dan perhatikan bahwa panjangnya masih benar, semuanya masih angka, dan **setiap uji format tetap lolos**.` },
      { judul: 'Buktikan validasi peramban bisa dilewati',
        isi: `Kirim permintaan langsung ke endpoint aplikasimu dengan data yang seharusnya ditolak formulir — pakai \`curl\` atau alat serupa.

Kalau ia masuk, kamu baru saja membuktikan sendiri bahwa validasi di peramban bukan kendali. Lakukan ini sekali, dan kamu tidak akan pernah lupa lagi.` },
      { judul: 'Susun daftar pasangan peran yang terlarang',
        isi: `Tulis pasangan wewenang yang tidak boleh dipegang satu orang, beserta **alasan bahayanya**: membuat vendor dan menyetujui pembayaran, memasukkan transaksi dan merekonsiliasi, mengubah program dan menjalankannya di produksi.

Bagian yang sulit di sini bukan kodenya, melainkan daftarnya — dan menyusunnya butuh memahami prosesnya, bukan memahami sistemnya.` },
      { judul: 'Jalankan deteksinya dengan kode',
        isi: `Ambil daftar peran tiap pengguna sebagai himpunan, lalu untuk setiap pasangan terlarang periksa apakah ia **himpunan bagian** dari peran seseorang.

Beberapa baris kode, dan bisa dijalankan tiap bulan. Simpan hasilnya, karena yang menarik justru perubahannya antar periode.` },
      { judul: 'Periksa urutan pemeriksaanmu sendiri',
        isi: `Sebelum menyimpulkan bahwa application control-nya kuat, periksa dulu **general control**-nya: siapa yang bisa mengubah program, dan apakah perubahannya melewati persetujuan.

Kalau administrator bisa menyunting program sesukanya, seluruh application control yang kamu uji tadi bisa dimatikan tanpa jejak — dan pengujianmu jadi tidak bermakna.` }
    ],
    cek: [
      'Setiap validasi penting di aplikasimu ada di sisi peladen, bukan hanya di peramban',
      'Kamu sudah membuktikan sendiri bahwa validasi peramban bisa dilewati',
      'Nomor identitas di sistemmu punya check digit, dan kamu sudah mengujinya dengan salah ketik satu angka',
      'Kamu punya daftar pasangan peran terlarang dan skrip yang memeriksanya'
    ]
  },

  judulLogicSyntax: 'Bedah Kode — check digit dan deteksi pemisahan tugas',

  konsep: `Pengendalian internal adalah bagian audit SI yang paling langsung menyentuh pekerjaan programmer. Sebagian besar isinya adalah hal yang kamu tulis sendiri di kode — hanya dengan nama lain dan alasan yang lebih tegas.

**Tiga waktu kendali bekerja**

| Jenis | Kapan | Gunanya | Contoh |
|---|---|---|---|
| **Preventif** | sebelum | mencegah kejadiannya | validasi masukan, hak akses, pemisahan tugas |
| **Detektif** | sesudah | menemukan yang lolos | rekonsiliasi, log, uji duplikasi, alarm |
| **Korektif** | sesudah | memulihkan keadaan | pemulihan cadangan, jurnal koreksi, prosedur darurat |

Ketiganya dibutuhkan, dan alasannya bukan sekadar kelengkapan: **kendali preventif tidak pernah sempurna.**

Selalu ada yang lolos — lewat jalur yang tidak terpikirkan, lewat pengecualian yang diberikan sekali lalu jadi kebiasaan, lewat kesalahan yang bentuknya belum pernah ada. Kalau tidak ada yang menemukannya, sistemnya **gagal diam-diam**: tidak ada alarm, tidak ada keluhan, dan masalahnya baru muncul bertahun kemudian dalam bentuk yang tidak lagi bisa dilacak sebabnya.

Sistem yang cuma punya preventif adalah sistem yang tidak bisa membedakan "aman" dari "belum ketahuan".

**Kapan sebuah kendali layak dipasang**

Kendali punya harga: waktu, uang, dan gesekan bagi pemakainya. Kaidah dasarnya:

\`kendali layak bila biayanya < peluang x kerugian\`

Angka kanan itu **kerugian yang diharapkan**. Kendali seharga 8 juta setahun untuk mencegah kejadian berpeluang 5% dengan kerugian 60 juta punya kerugian harapan 3 juta — secara uang, tidak layak.

Tetapi hitungan ini **bukan pemutus**, dan ini penting. Ia penyaring. Beberapa kendali tetap dipasang meski gagal uji uang:

- karena **diwajibkan aturan** — audit log sering begitu
- karena tanpanya kejadian **tidak bisa direkonstruksi sama sekali**, dan nilai itu tidak masuk ke kolom kerugian
- karena menyangkut **uang tunai atau nyawa**, yang kerugiannya tidak berhenti pada angka

Yang dihasilkan hitungan ini: daftar kendali yang perlu **alasan lain di luar uang** untuk tetap dibenarkan. Kendali yang tidak punya alasan itu pun sebaiknya dilepas, karena kendali yang mahal dan tidak berguna melatih orang untuk melewati kendali.

**Dua lapis yang sering tertukar**

**General control** berlaku untuk seluruh lingkungan TI:

- manajemen akses dan kata sandi
- pengembangan dan perubahan program
- operasi pusat data dan pencadangan
- keamanan fisik dan jaringan

**Application control** melekat pada satu aplikasi, dan lazim dibagi lima:

| Lapis | Menjawab |
|---|---|
| **boundary** | siapa boleh masuk |
| **input** | apa yang boleh masuk |
| **process** | apakah hitungannya benar |
| **output** | siapa boleh melihat hasilnya |
| **database** | apakah datanya utuh |

Urutan pemeriksaannya **menentukan**: general control dulu.

Alasannya lurus. Kalau administrator bisa mengubah program sesukanya, maka application control seketat apa pun **tidak berarti** — karena ia bisa dimatikan tanpa jejak. Menguji validasi masukan dengan cermat di sistem yang programnya bisa diganti tanpa persetujuan adalah menguji pintu di rumah yang dindingnya bisa dibongkar.

**Pengendalian masukan: lima tingkat berurutan**

1. **kelengkapan** — field wajib terisi
2. **tipe dan format** — angka berisi angka, panjangnya benar
3. **jangkauan** — nilainya dalam batas yang mungkin
4. **daftar sah** — kodenya ada di daftar referensi
5. **check digit** — nomor identitasnya konsisten dengan dirinya sendiri

Empat yang pertama biasa dipakai. **Yang kelima hampir selalu dilupakan**, dan justru yang menangkap kesalahan paling berbahaya.

Bayangkan nomor anggota yang benar berakhiran 9, dan operator mengetik 8. Panjangnya masih 16. Semuanya masih angka. Kodenya masih dari daftar sah. **Setiap uji format lolos.**

Data itu masuk sebagai data yang tampak sah sepenuhnya, dan baru ketahuan berbulan kemudian saat dicocokkan dengan sumber lain — kalau memang pernah dicocokkan.

**Di mana validasi diletakkan**

| Tempat | Kelebihan | Catatan |
|---|---|---|
| Peramban (JavaScript) | cepat, ramah pengguna | **bisa dilewati sepenuhnya** |
| Peladen (aplikasi) | tidak bisa dilewati | wajib ada, **ini yang dihitung sebagai kendali** |
| Basis data (constraint) | penjaga terakhir | menangkap yang lolos dari aplikasi |

Validasi di peramban itu **kenyamanan**, bukan kendali. Siapa pun bisa mengirim permintaan langsung ke peladen tanpa membuka halamannya.

Ini bukan hal teoretis: satu perintah \`curl\` sudah cukup. Dan begitu kamu membuktikannya sendiri di aplikasimu, cara kamu menulis backend berubah permanen.

**Pemisahan tugas**

Kendali yang paling tua dan paling sering dilanggar. Bentuknya: **wewenang yang saling mengawasi tidak boleh dipegang satu orang.**

| Kombinasi terlarang | Bahayanya |
|---|---|
| membuat vendor **+** menyetujui pembayaran | bisa membuat vendor palsu lalu membayarnya |
| memasukkan transaksi **+** merekonsiliasi bank | bisa menyembunyikan selisih yang ia buat sendiri |
| mengubah program **+** menjalankan di produksi | bisa menyisipkan kode tanpa ada yang memeriksa |
| mengelola akses **+** memakai akses istimewa | bisa memberi diri sendiri hak apa pun |

Baris ketiga langsung menyentuh pekerjaan pengembang, dan sering ditolak dengan alasan yang terasa masuk akal: timnya kecil, semua orang mengerjakan semua hal, memisahkannya memperlambat.

Alasan itu nyata. Tetapi akibatnya juga nyata, dan pemisahannya tidak harus berupa orang kedua — ia bisa berupa **alat**: pipeline yang menolak menyebarkan kode tanpa satu persetujuan tercatat. Kendali yang dipindahkan dari prosedur ke alat tidak bergantung pada orang mengingatnya.

Dan pemisahan tugas adalah salah satu kendali yang **paling mudah diuji dengan kode**: ambil peran tiap pengguna sebagai himpunan, lalu cari yang memuat pasangan terlarang. Beberapa baris, bisa dijalankan tiap bulan.

Yang sulit bukan kodenya, melainkan **menyusun daftar pasangan terlarangnya** — dan itu butuh memahami proses bisnisnya, bukan memahami sistemnya.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: 'def cek_digit_luhn(nomor):\n    """Menangkap salah ketik SATU angka."""\n    digit = [int(c) for c in str(nomor) if c.isdigit()]\n    jumlah = 0\n    for i, d in enumerate(reversed(digit)):\n        if i % 2 == 1:          # posisi genap dari belakang\n            d *= 2\n            if d > 9:\n                d -= 9\n        jumlah += d\n    return jumlah % 10 == 0\n\n# 2001202600040049  -> True   (sah)\n# 2001202600040048  -> False  (beda SATU angka)\n#\n# Panjang sama. Semuanya angka. Lolos SETIAP uji format.',
      penjelasan: `Delapan baris yang menangkap jenis kesalahan yang tidak bisa ditangkap oleh pemeriksaan lain mana pun.

Mulai dari masalahnya. Operator mengetik nomor anggota 16 angka. Satu angka salah — bukan hilang, bukan tertukar tempat, cuma **salah**. Sekarang periksa: panjangnya masih 16, semuanya masih angka, dua digit pertamanya masih kode cabang yang sah.

Tidak ada satu pun uji format yang bisa menolaknya, karena secara format ia **memang sah**. Yang salah bukan bentuknya, melainkan isinya — dan bentuk tidak menyimpan informasi tentang isi.

Kecuali kalau sengaja dibuat menyimpannya. Itulah check digit.

**Cara kerjanya.** Angka terakhir bukan data; ia **hasil hitungan dari angka-angka sebelumnya**. Jadi nomornya membawa bukti tentang dirinya sendiri: kalau isinya berubah, hitungannya tidak lagi cocok.

Sekarang perhatikan dua hal dalam kodenya, karena keduanya disengaja dan keduanya penting.

**Pertama, penggandaan pada posisi bergantian.** Setiap angka pada posisi genap dari belakang dikalikan dua, dan bila hasilnya lebih dari 9 dikurangi 9.

Kenapa bergantian? Karena kalau seluruh angka diperlakukan sama, jumlahnya tidak berubah saat dua angka **bertukar tempat**. Salah ketik 12 menjadi 21 akan lolos. Dengan penggandaan bergantian, kedua angka itu masuk dengan bobot berbeda, sehingga tukar tempat mengubah jumlahnya.

Ini penting karena tukar tempat adalah salah satu kesalahan ketik manusia yang paling umum — orang yang mengetik cepat sangat sering menukar dua angka berurutan.

**Kedua, pengurangan 9 alih-alih penjumlahan digit.** Kalau \`d x 2 > 9\`, kodenya menulis \`d -= 9\`. Bandingkan: 8 x 2 = 16, dan 1 + 6 = 7, sedangkan 16 - 9 = 7. Sama. Dan itu berlaku untuk semua kasus, karena mengurangi 9 dari bilangan dua digit persis sama dengan menjumlahkan kedua digitnya. Cara kedua cuma lebih pendek.

**Kenapa modulo 10.** Kalau satu angka berubah, jumlahnya bergeser antara 1 sampai 9 — tidak pernah tepat 10 atau kelipatannya. Jadi \`jumlah % 10\` pasti berubah, dan pemeriksaannya pasti gagal.

Ini yang membuat jaminannya kuat: **setiap salah ketik satu angka pasti tertangkap.** Bukan kemungkinan besar — pasti.

Sekarang bagian yang lebih penting daripada algoritmenya: **kenapa ini jarang dipakai.**

Karena kesalahan yang dicegahnya **tidak pernah terlihat**. Kalau validasi format gagal, pengguna melihat pesan galat dan langsung tahu ada yang salah. Kalau check digit tidak ada, tidak terjadi apa-apa — datanya masuk, halamannya berhasil, semua orang senang.

Masalahnya muncul enam bulan kemudian, ketika data itu dicocokkan dengan sumber lain dan tidak ketemu. Pada titik itu, tidak ada yang tahu asal masalahnya, dan biaya memperbaikinya sudah puluhan kali biaya mencegahnya.

Inilah bentuk umum dari kendali detektif yang hilang: **biayanya tidak nol, ia cuma ditunda.**

Terakhir, di mana ini terpakai. Nomor kartu kredit memakai Luhn persis seperti ini. ISBN, IMEI, nomor rekening di banyak bank, kode barang di gudang besar — semuanya menaruh satu angka pengaman di ujung. Kalau kamu merancang sistem yang punya nomor identitas sendiri, **satu angka tambahan** memberimu jaminan yang tidak bisa dibeli dengan cara lain.

**NIK tidak termasuk.** Enam belas angkanya terdiri atas 6 angka kode wilayah, 6 angka tanggal lahir (tanggalnya ditambah 40 untuk perempuan), dan 4 angka nomor urut. Tidak ada angka pengamannya. Kalau NIK diperiksa dengan Luhn, sebagian besar NIK yang sah akan tertolak. Untuk NIK, periksa panjangnya, kode wilayahnya, dan kecocokannya dengan tanggal lahir.`
    },
    {
      bahasa: 'python',
      kode: "PERAN = {\n    'andi':  {'buat_vendor', 'input_transaksi'},\n    'citra': {'buat_vendor', 'setuju_bayar'},\n    'dedi':  {'ubah_program', 'deploy_produksi'},\n}\nTERLARANG = [\n    ({'buat_vendor', 'setuju_bayar'},     'vendor palsu lalu dibayar'),\n    ({'input_transaksi', 'rekonsiliasi'}, 'selisih bisa disembunyikan'),\n    ({'ubah_program', 'deploy_produksi'}, 'kode masuk tanpa diperiksa'),\n]\n\nfor orang, peran in PERAN.items():\n    for pasangan, bahaya in TERLARANG:\n        if pasangan <= peran:      # himpunan bagian\n            print(orang, sorted(pasangan), bahaya)\n\n# citra dan dedi terdeteksi; andi tidak.",
      penjelasan: `Lima baris logika untuk kendali yang usianya lebih tua daripada komputer.

Perhatikan operatornya lebih dulu: \`pasangan <= peran\`. Pada himpunan Python, \`<=\` bukan perbandingan ukuran — ia berarti **himpunan bagian**. Baris itu bertanya: apakah seluruh peran dalam pasangan terlarang ini ada pada orang tersebut?

Itu rumusan yang tepat untuk masalahnya, dan bentuknya bersih karena masalahnya memang masalah himpunan. Kalau ditulis dengan \`and\` berantai, kode yang sama akan panjang dan gampang salah saat pasangannya bertambah dari dua peran menjadi tiga.

Sekarang lihat kenapa **andi** tidak terdeteksi meski ia memegang dua peran. Ia punya \`buat_vendor\` dan \`input_transaksi\` — keduanya ada di daftar terlarang, tetapi **bukan sebagai pasangan**. Membuat vendor tidak berbahaya bila digabung dengan memasukkan transaksi; yang berbahaya adalah membuat vendor **digabung menyetujui pembayaran**.

Ini bukan detail kecil. Ini seluruh inti pemisahan tugas: yang dilarang bukan **banyaknya** wewenang, melainkan **kombinasi tertentu** yang membuat seseorang bisa menyelesaikan sebuah siklus tanpa disentuh orang lain.

Orang yang memegang lima peran yang tidak saling mengawasi tidak melanggar apa pun. Orang yang memegang dua peran yang tepat bisa mencuri tanpa jejak.

Sekarang bagian yang membuat topik ini sering disalahpahami. Kodenya lima baris, jadi terasa seperti masalah teknis kecil.

**Yang sulit bukan kodenya. Yang sulit menyusun daftar TERLARANG-nya.**

Untuk menulis satu baris di daftar itu, kamu harus tahu bagaimana uang atau data bergerak di organisasi tersebut, siapa yang memverifikasi apa, dan di titik mana sebuah transaksi berhenti bisa dibatalkan. Itu pengetahuan proses bisnis, bukan pengetahuan sistem — dan itu sebabnya audit SI tidak bisa dikerjakan oleh orang yang cuma paham teknologi.

Kalau daftarnya salah, kodenya akan jalan sempurna dan tidak menemukan apa pun.

Dua catatan praktis, keduanya sering menggagalkan pengujian ini di lapangan.

**Pertama, peran efektif bukan peran yang tercatat.** Seseorang bisa punya peran \`staf\` di sistem tetapi tahu kata sandi akun atasannya. Atau punya satu peran yang di dalamnya sudah mengandung dua wewenang terlarang sekaligus. Pengujian atas tabel peran tidak menangkap keduanya — jadi periksa juga **isi tiap peran**, bukan cuma siapa memegang peran apa.

**Kedua, yang menarik bukan hasil sekali jalan, melainkan perubahannya.** Jalankan tiap bulan dan simpan hasilnya. Pelanggaran yang **baru muncul** hampir selalu punya cerita: ada yang cuti lalu wewenangnya dititipkan, ada yang naik jabatan tetapi hak lamanya tidak dicabut.

Yang terakhir itu paling umum dan paling berbahaya: hak akses **menumpuk** sepanjang karier seseorang, karena memberi hak selalu ada yang meminta sedangkan mencabut hak tidak ada yang meminta.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Pengendalian internal & pengendalian aplikasi
# ============================================

# --------------------------------------------
# 1. Tiga waktu kendali bekerja
# --------------------------------------------
print("--- preventif, detektif, korektif ---")
WAKTU = [
    ("Preventif", "SEBELUM", "mencegah kejadiannya",
     "validasi masukan, hak akses, pemisahan tugas"),
    ("Detektif",  "SESUDAH", "menemukan yang lolos",
     "rekonsiliasi, log, uji duplikasi, alarm"),
    ("Korektif",  "SESUDAH", "memulihkan keadaan",
     "pemulihan cadangan, jurnal koreksi, prosedur darurat"),
]
for nama, kapan, guna, contoh in WAKTU:
    print("  " + nama.ljust(11) + kapan.ljust(9) + guna)
    print("      " + contoh)
print("")
print("  Ketiganya dibutuhkan, dan ini alasannya: kendali")
print("  preventif tidak pernah sempurna. Yang lolos harus ada")
print("  yang menemukan, dan yang ditemukan harus ada yang")
print("  memperbaiki. Sistem yang cuma punya preventif akan")
print("  gagal DIAM-DIAM.")

# --------------------------------------------
# 2. Biaya kendali vs biaya kegagalan
# --------------------------------------------
print("")
print("--- kapan kendali layak dipasang ---")
KASUS = [
    ("Validasi format NIK",        200_000,   0.30,  5_000_000),
    ("Persetujuan berjenjang",   15_000_000,  0.10, 400_000_000),
    ("Rekonsiliasi harian",      36_000_000,  0.25, 250_000_000),
    ("Pemisahan tugas kasir",     8_000_000,  0.05,  60_000_000),
    ("Audit log lengkap",        50_000_000,  0.02,  80_000_000),
]
print("  " + "kendali".ljust(24) + "biaya/thn".rjust(13)
      + "peluang".rjust(9) + "kerugian".rjust(14) + "  layak?")
for nama, biaya, peluang, rugi in KASUS:
    harapan_rugi = peluang * rugi
    layak = "YA" if harapan_rugi > biaya else "tidak"
    print("  " + nama.ljust(24) + f"{biaya:>13,}".replace(",", ".")
          + ("%.0f%%" % (peluang*100)).rjust(9)
          + f"{rugi:>14,}".replace(",", ".") + "  " + layak)
print("")
print("  Kaidahnya: kendali layak kalau biayanya lebih kecil")
print("  daripada kerugian yang diharapkan (peluang x dampak).")
print("")
print("  Dua baris terakhir tidak layak menurut hitungan uang.")
print("  Keduanya toh sering tetap dipasang, dan alasannya sah:")
print("  pemisahan tugas kasir menyangkut UANG TUNAI yang sulit")
print("  ditelusuri belakangan, dan audit log sering DIWAJIBKAN")
print("  aturan -- tanpanya kejadian tidak bisa direkonstruksi")
print("  sama sekali.")
print("")
print("  Jadi hitungan ini bukan pemutus, melainkan penyaring:")
print("  ia menunjukkan kendali mana yang perlu ALASAN LAIN di")
print("  luar uang untuk tetap dibenarkan.")

# --------------------------------------------
# 3. General control vs application control
# --------------------------------------------
print("")
print("--- dua lapis yang sering tertukar ---")
print("  GENERAL CONTROL — berlaku untuk SELURUH lingkungan TI")
for x in ["manajemen akses & kata sandi", "pengembangan & perubahan program",
          "operasi pusat data & cadangan", "keamanan fisik & jaringan"]:
    print("      - " + x)
print("")
print("  APPLICATION CONTROL — melekat pada SATU aplikasi")
for x in ["boundary: siapa boleh masuk",
          "input: apa yang boleh masuk",
          "process: apakah hitungannya benar",
          "output: siapa boleh melihat hasilnya",
          "database: apakah datanya utuh"]:
    print("      - " + x)
print("")
print("  Urutan pemeriksaannya PENTING: general control dulu.")
print("  Kalau administrator bisa mengubah program sesukanya,")
print("  maka application control seketat apa pun tidak berarti")
print("  -- karena ia bisa dimatikan tanpa jejak.")

# --------------------------------------------
# 4. Pengendalian masukan yang benar-benar jalan
# --------------------------------------------
print("")
print("--- uji pengendalian masukan ---")

def cek_digit_luhn(nomor):
    """Check digit gaya Luhn: menangkap salah ketik satu angka."""
    digit = [int(c) for c in str(nomor) if c.isdigit()]
    jumlah = 0
    for i, d in enumerate(reversed(digit)):
        if i % 2 == 1:
            d *= 2
            if d > 9:
                d -= 9
        jumlah += d
    return jumlah % 10 == 0

def validasi(baris):
    """Kembalikan daftar alasan penolakan; kosong berarti diterima."""
    salah = []
    # 1. kelengkapan
    for k in ("nomor", "nama", "jumlah", "kode_akun"):
        if not baris.get(k):
            salah.append("field " + k + " kosong")
    if salah:
        return salah
    # 2. tipe & format
    if not str(baris["nomor"]).isdigit() or len(str(baris["nomor"])) != 16:
        salah.append("nomor harus 16 angka")
    # 3. jangkauan
    if not (0 < baris["jumlah"] <= 100_000_000):
        salah.append("jumlah di luar batas 0-100 juta")
    # 4. daftar sah
    if baris["kode_akun"] not in ("5101", "5102", "5201"):
        salah.append("kode akun tidak terdaftar")
    # 5. check digit
    if str(baris["nomor"]).isdigit() and not cek_digit_luhn(baris["nomor"]):
        salah.append("check digit nomor tidak cocok")
    return salah

SAH = "2001202600040049"          # check digit-nya cocok
SALAH_KETIK = "2001202600040048"   # beda SATU angka di akhir
UJI = [
    {"nomor": SAH,         "nama": "Ani",  "jumlah": 2_500_000, "kode_akun": "5101"},
    {"nomor": SALAH_KETIK, "nama": "Ani",  "jumlah": 2_500_000, "kode_akun": "5101"},
    {"nomor": "20012026",  "nama": "Budi", "jumlah": 1_000_000, "kode_akun": "5102"},
    {"nomor": SAH,         "nama": "",     "jumlah": 1_000_000, "kode_akun": "5101"},
    {"nomor": SAH,         "nama": "Dewi", "jumlah": -50_000,   "kode_akun": "5101"},
    {"nomor": SAH,         "nama": "Eka",  "jumlah": 3_000_000, "kode_akun": "9999"},
]
print("  " + "nomor anggota".ljust(18) + "nama".ljust(10) + "jumlah".rjust(12)
      + "  hasil")
for b in UJI:
    salah = validasi(b)
    print("  " + str(b["nomor"]).ljust(18)
          + (b["nama"] or "(kosong)").ljust(10)
          + f"{b['jumlah']:>12,}".replace(",", ".")
          + "  " + ("DITERIMA" if not salah else "DITOLAK"))
    if salah:
        print("      alasan: " + salah[0])
print("")
print("  Bandingkan dua baris pertama. Nomornya beda SATU angka")
print("  terakhir, panjangnya sama, semuanya angka -- lolos")
print("  setiap uji format. Yang menangkapnya cuma CHECK DIGIT.")
print("")
print("  Tanpa itu, salah ketik satu angka masuk sebagai data")
print("  yang tampak sah sepenuhnya, dan baru ketahuan berbulan")
print("  kemudian saat datanya dicocokkan dengan sumber lain.")

# --------------------------------------------
# 5. Kenapa validasi harus di sisi PELADEN
# --------------------------------------------
print("")
print("--- di mana validasinya diletakkan ---")
TEMPAT = [
    ("Peramban (JavaScript)", "cepat, ramah",
     "BISA DILEWATI sepenuhnya"),
    ("Peladen (aplikasi)",    "tidak bisa dilewati",
     "wajib ada, ini yang dihitung sebagai kendali"),
    ("Basis data (constraint)","penjaga terakhir",
     "menangkap yang lolos dari aplikasi"),
]
for nama, plus, catat in TEMPAT:
    print("  " + nama.ljust(26) + plus)
    print("      " + catat)
print("")
print("  Validasi di peramban itu KENYAMANAN, bukan kendali.")
print("  Siapa pun bisa mengirim permintaan langsung ke peladen")
print("  tanpa membuka halamannya. Auditor yang menerima")
print("  'sudah divalidasi di form' sebagai bukti kendali")
print("  sedang menerima bukti yang salah.")

# --------------------------------------------
# 6. Pemisahan tugas
# --------------------------------------------
print("")
print("--- pemisahan tugas: kombinasi yang berbahaya ---")
LARANGAN = [
    ("Membuat vendor", "Menyetujui pembayaran",
     "bisa membuat vendor palsu lalu membayarnya"),
    ("Memasukkan transaksi", "Merekonsiliasi bank",
     "bisa menyembunyikan selisih yang ia buat sendiri"),
    ("Mengubah program", "Menjalankan di produksi",
     "bisa menyisipkan kode tanpa ada yang memeriksa"),
    ("Mengelola akses", "Memakai akses istimewa",
     "bisa memberi diri sendiri hak apa pun"),
]
for a, b, kenapa in LARANGAN:
    print("  " + a + "  +  " + b)
    print("      bahaya: " + kenapa)
print("")
print("  Ini yang bisa diuji dengan kode: ambil daftar peran")
print("  tiap pengguna, lalu cari yang memegang dua peran dari")
print("  satu baris terlarang.")

# --------------------------------------------
# 7. Uji pemisahan tugas pada data akses
# --------------------------------------------
print("")
print("--- deteksi pelanggaran pemisahan tugas ---")
PERAN = {
    "andi":  {"buat_vendor", "input_transaksi"},
    "budi":  {"setuju_bayar", "rekonsiliasi"},
    "citra": {"buat_vendor", "setuju_bayar"},
    "dedi":  {"ubah_program", "deploy_produksi"},
    "eka":   {"input_transaksi", "rekonsiliasi"},
    "fani":  {"kelola_akses"},
}
PASANGAN_TERLARANG = [
    ({"buat_vendor", "setuju_bayar"},        "vendor palsu lalu dibayar"),
    ({"input_transaksi", "rekonsiliasi"},    "selisih bisa disembunyikan"),
    ({"ubah_program", "deploy_produksi"},    "kode masuk tanpa diperiksa"),
]
temuan = []
for orang, peran in sorted(PERAN.items()):
    for terlarang, kenapa in PASANGAN_TERLARANG:
        if terlarang <= peran:
            temuan.append((orang, sorted(terlarang), kenapa))
print("  " + str(len(PERAN)) + " pengguna diperiksa terhadap "
      + str(len(PASANGAN_TERLARANG)) + " pasangan terlarang")
print("")
if temuan:
    for orang, pasangan, kenapa in temuan:
        print("  PELANGGARAN  " + orang)
        print("      peran   : " + " + ".join(pasangan))
        print("      bahaya  : " + kenapa)
else:
    print("  tidak ada pelanggaran")
print("")
print("  " + str(len(temuan)) + " pelanggaran dari " + str(len(PERAN))
      + " pengguna.")
print("")
print("  Uji ini beberapa baris kode dan bisa dijalankan tiap")
print("  bulan. Yang sulit BUKAN mendeteksinya, melainkan")
print("  menyusun daftar pasangan terlarangnya -- dan itu butuh")
print("  memahami prosesnya, bukan memahami kodenya.")` },
  output: `--- preventif, detektif, korektif ---
  Preventif  SEBELUM  mencegah kejadiannya
      validasi masukan, hak akses, pemisahan tugas
  Detektif   SESUDAH  menemukan yang lolos
      rekonsiliasi, log, uji duplikasi, alarm
  Korektif   SESUDAH  memulihkan keadaan
      pemulihan cadangan, jurnal koreksi, prosedur darurat

  Ketiganya dibutuhkan, dan ini alasannya: kendali
  preventif tidak pernah sempurna. Yang lolos harus ada
  yang menemukan, dan yang ditemukan harus ada yang
  memperbaiki. Sistem yang cuma punya preventif akan
  gagal DIAM-DIAM.

--- kapan kendali layak dipasang ---
  kendali                     biaya/thn  peluang      kerugian  layak?
  Validasi format NIK           200.000      30%     5.000.000  YA
  Persetujuan berjenjang     15.000.000      10%   400.000.000  YA
  Rekonsiliasi harian        36.000.000      25%   250.000.000  YA
  Pemisahan tugas kasir       8.000.000       5%    60.000.000  tidak
  Audit log lengkap          50.000.000       2%    80.000.000  tidak

  Kaidahnya: kendali layak kalau biayanya lebih kecil
  daripada kerugian yang diharapkan (peluang x dampak).

  Dua baris terakhir tidak layak menurut hitungan uang.
  Keduanya toh sering tetap dipasang, dan alasannya sah:
  pemisahan tugas kasir menyangkut UANG TUNAI yang sulit
  ditelusuri belakangan, dan audit log sering DIWAJIBKAN
  aturan -- tanpanya kejadian tidak bisa direkonstruksi
  sama sekali.

  Jadi hitungan ini bukan pemutus, melainkan penyaring:
  ia menunjukkan kendali mana yang perlu ALASAN LAIN di
  luar uang untuk tetap dibenarkan.

--- dua lapis yang sering tertukar ---
  GENERAL CONTROL — berlaku untuk SELURUH lingkungan TI
      - manajemen akses & kata sandi
      - pengembangan & perubahan program
      - operasi pusat data & cadangan
      - keamanan fisik & jaringan

  APPLICATION CONTROL — melekat pada SATU aplikasi
      - boundary: siapa boleh masuk
      - input: apa yang boleh masuk
      - process: apakah hitungannya benar
      - output: siapa boleh melihat hasilnya
      - database: apakah datanya utuh

  Urutan pemeriksaannya PENTING: general control dulu.
  Kalau administrator bisa mengubah program sesukanya,
  maka application control seketat apa pun tidak berarti
  -- karena ia bisa dimatikan tanpa jejak.

--- uji pengendalian masukan ---
  nomor anggota     nama            jumlah  hasil
  2001202600040049  Ani          2.500.000  DITERIMA
  2001202600040048  Ani          2.500.000  DITOLAK
      alasan: check digit nomor tidak cocok
  20012026          Budi         1.000.000  DITOLAK
      alasan: nomor harus 16 angka
  2001202600040049  (kosong)     1.000.000  DITOLAK
      alasan: field nama kosong
  2001202600040049  Dewi           -50.000  DITOLAK
      alasan: jumlah di luar batas 0-100 juta
  2001202600040049  Eka          3.000.000  DITOLAK
      alasan: kode akun tidak terdaftar

  Bandingkan dua baris pertama. Nomornya beda SATU angka
  terakhir, panjangnya sama, semuanya angka -- lolos
  setiap uji format. Yang menangkapnya cuma CHECK DIGIT.

  Tanpa itu, salah ketik satu angka masuk sebagai data
  yang tampak sah sepenuhnya, dan baru ketahuan berbulan
  kemudian saat datanya dicocokkan dengan sumber lain.

--- di mana validasinya diletakkan ---
  Peramban (JavaScript)     cepat, ramah
      BISA DILEWATI sepenuhnya
  Peladen (aplikasi)        tidak bisa dilewati
      wajib ada, ini yang dihitung sebagai kendali
  Basis data (constraint)   penjaga terakhir
      menangkap yang lolos dari aplikasi

  Validasi di peramban itu KENYAMANAN, bukan kendali.
  Siapa pun bisa mengirim permintaan langsung ke peladen
  tanpa membuka halamannya. Auditor yang menerima
  'sudah divalidasi di form' sebagai bukti kendali
  sedang menerima bukti yang salah.

--- pemisahan tugas: kombinasi yang berbahaya ---
  Membuat vendor  +  Menyetujui pembayaran
      bahaya: bisa membuat vendor palsu lalu membayarnya
  Memasukkan transaksi  +  Merekonsiliasi bank
      bahaya: bisa menyembunyikan selisih yang ia buat sendiri
  Mengubah program  +  Menjalankan di produksi
      bahaya: bisa menyisipkan kode tanpa ada yang memeriksa
  Mengelola akses  +  Memakai akses istimewa
      bahaya: bisa memberi diri sendiri hak apa pun

  Ini yang bisa diuji dengan kode: ambil daftar peran
  tiap pengguna, lalu cari yang memegang dua peran dari
  satu baris terlarang.

--- deteksi pelanggaran pemisahan tugas ---
  6 pengguna diperiksa terhadap 3 pasangan terlarang

  PELANGGARAN  citra
      peran   : buat_vendor + setuju_bayar
      bahaya  : vendor palsu lalu dibayar
  PELANGGARAN  dedi
      peran   : deploy_produksi + ubah_program
      bahaya  : kode masuk tanpa diperiksa
  PELANGGARAN  eka
      peran   : input_transaksi + rekonsiliasi
      bahaya  : selisih bisa disembunyikan

  3 pelanggaran dari 6 pengguna.

  Uji ini beberapa baris kode dan bisa dijalankan tiap
  bulan. Yang sulit BUKAN mendeteksinya, melainkan
  menyusun daftar pasangan terlarangnya -- dan itu butuh
  memahami prosesnya, bukan memahami kodenya.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Validasi satu baris masukan', waktu: 'O(p)', memori: 'p = panjang field yang diperiksa' },
      { operasi: 'Check digit Luhn', waktu: 'O(d)', memori: 'd = jumlah angka, praktis konstan' },
      { operasi: 'Uji kelayakan biaya kendali', waktu: 'O(1)', memori: 'satu perkalian per kendali' },
      { operasi: 'Deteksi pelanggaran pemisahan tugas', waktu: 'O(U x P)', memori: 'U pengguna, P pasangan terlarang' },
      { operasi: 'Uji seluruh masukan satu periode', waktu: 'O(N x p)', memori: 'N baris transaksi' }
    ],
    intuisi: `Semua kendali di topik ini **murah secara komputasi**, dan itu bagian dari argumennya. Check digit menambah selusin operasi per baris; deteksi pemisahan tugas atas 5.000 pengguna dan 20 pasangan terlarang adalah 100.000 pemeriksaan himpunan — selesai dalam hitungan detik.

Karena murahnya, alasan untuk tidak memasangnya hampir selalu bukan alasan teknis. Ia alasan kebiasaan: tidak terpikirkan, atau terpikirkan tetapi kesalahan yang dicegahnya tidak pernah terlihat sehingga terasa tidak perlu.

\`O(U x P)\` juga menjelaskan kenapa pengujian ini layak dijalankan **berulang**. Biaya per jalan hampir nol, jadi menjalankannya bulanan tidak berbeda dari menjalankannya sekali — sedangkan nilainya justru datang dari perbandingan antar periode.`
  },

  proyek: [
    {
      nama: 'Rebuild portal E-Office (Kerja Praktik, Laravel)',
      isi: `Beberapa kendali aplikasi sudah terpasang di kode: percobaan login dibatasi lima kali per menit, token CSRF divalidasi di setiap permintaan, setiap model memakai daftar atribut yang boleh diisi untuk mencegah mass assignment, query lewat Eloquent, dan aplikasi yang bukan hak pengguna diblokir di tingkat route. Semuanya preventif dan berjalan di peladen.

Yang dicatat audit sebagai langkah lanjutan adalah sisi **detektif**: belum ada pemberitahuan otomatis saat terjadi anomali, misalnya lonjakan kegagalan login.`
    },
    {
      nama: 'Pertanyaan audit Indeks KAMI (tugas kelompok)',
      isi: `Butir 2.5 Indeks KAMI menanyakan pemetaan peran, termasuk segregasi kewenangan. Kelompok mengubahnya menjadi permintaan bukti yang konkret: tunjukkan dokumen pembagian tugas, lalu periksa apakah ada peran yang masih dirangkap satu orang, **khususnya antara pengembang dan administrator produksi**. Itu bentuk pemisahan tugas yang paling sering terlewat di instansi kecil.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menghitung validasi di peramban sebagai kendali masukan.',
      kenapa: 'Validasi di sisi klien bisa dilewati sepenuhnya dengan mengirim permintaan langsung ke peladen tanpa membuka halamannya. Ia hanya memperbaiki pengalaman pemakai, sementara jalur yang dipakai penyerang tidak melewatinya sama sekali.',
      benar: 'Tempatkan seluruh pemeriksaan yang menentukan di sisi peladen, dan perlakukan validasi peramban murni sebagai kenyamanan.'
    },
    {
      salah: 'Memeriksa panjang dan format nomor identitas tanpa check digit.',
      kenapa: 'Salah ketik satu angka menghasilkan nomor yang panjangnya benar dan formatnya sah, sehingga lolos setiap uji format. Datanya masuk tanpa tanda apa pun dan baru ketahuan saat dicocokkan dengan sumber lain, ketika biaya memperbaikinya sudah berlipat.',
      benar: 'Tambahkan check digit pada setiap nomor identitas yang diketik manusia, dan uji dengan mengubah satu angka pada nomor yang sah.'
    },
    {
      salah: 'Menguji application control lebih dulu, lalu menyimpulkan aplikasinya terkendali.',
      kenapa: 'Application control bisa dimatikan tanpa jejak bila general control-nya lemah, misalnya bila administrator dapat mengubah program tanpa persetujuan. Kesimpulan atas lapis dalam menjadi tidak bermakna selama lapis luarnya belum diperiksa.',
      benar: 'Periksa general control lebih dulu, terutama pengendalian perubahan program dan hak istimewa, baru masuk ke application control.'
    },
    {
      salah: 'Membangun kendali preventif saja karena mencegah lebih baik daripada mengobati.',
      kenapa: 'Kendali preventif tidak pernah menutup seluruh jalur, sehingga selalu ada yang lolos. Tanpa kendali detektif, yang lolos tidak pernah diketahui dan sistemnya gagal secara diam-diam, sehingga masalahnya baru muncul ketika sebabnya sudah tidak bisa dilacak.',
      benar: 'Lengkapi setiap kendali preventif dengan satu kendali detektif yang memeriksa hasilnya secara berkala, misalnya rekonsiliasi atau uji duplikasi.'
    },
    {
      salah: 'Menolak hasil hitungan biaya kendali ketika ia menyimpulkan sebuah kendali tidak layak.',
      kenapa: 'Hitungan itu bukan pemutus melainkan penyaring. Beberapa kendali tetap wajib karena aturan atau karena tanpanya kejadian tidak bisa direkonstruksi, dan nilai itu memang tidak masuk ke kolom kerugian.',
      benar: 'Pakai hitungan untuk menandai kendali yang perlu alasan di luar uang, lalu tuliskan alasan itu secara eksplisit atau lepaskan kendalinya.'
    },
    {
      salah: 'Menilai pemisahan tugas dari banyaknya peran yang dipegang seseorang.',
      kenapa: 'Yang berbahaya bukan jumlah wewenang, melainkan kombinasi tertentu yang memungkinkan satu orang menyelesaikan sebuah siklus tanpa disentuh orang lain. Lima peran yang tidak saling mengawasi tidak melanggar apa pun, sementara dua peran yang tepat sudah cukup.',
      benar: 'Susun daftar pasangan wewenang yang terlarang beserta alasan bahayanya, lalu uji keanggotaannya sebagai himpunan bagian.'
    },
    {
      salah: 'Menguji pemisahan tugas hanya dari tabel pemberian peran.',
      kenapa: 'Satu peran bisa di dalamnya sudah mengandung dua wewenang terlarang sekaligus, dan wewenang efektif juga bisa datang dari kata sandi bersama atau akun yang dipinjam. Pengujian atas tabel peran melewatkan keduanya.',
      benar: 'Periksa juga isi tiap peran serta praktik pemakaian akun, dan jalankan pengujiannya berkala agar pelanggaran baru terlihat.'
    }
  ],

  analogi: `Bayangkan **kasir di sebuah kedai** yang baru buka.

Pemiliknya memasang satu aturan: setiap uang yang masuk dicatat di buku. Itu **kendali preventif** — mencegah uang hilang tanpa catatan.

Bulan pertama lancar. Bulan kedua, uang di kotak lebih sedikit daripada catatannya.

Sekarang pertanyaannya: **kapan itu mulai terjadi?**

Tidak ada yang tahu. Karena selama ini tidak pernah ada yang **menghitung ulang** kotak uang dan mencocokkannya dengan buku. Aturannya ada, tetapi tidak ada yang memeriksa apakah aturannya jalan.

Yang hilang **kendali detektif**. Dan perhatikan sifat kegagalannya: selama dua bulan, tidak ada satu pun tanda bahwa ada yang salah. Semua terlihat berjalan.

Pemiliknya lalu mulai mencocokkan tiap malam. Sekarang selisih ketahuan **dalam sehari**, bukan dalam dua bulan.

Sekarang bagian pemisahan tugas.

Kasirnya satu orang, dan ia yang menerima uang, mencatatnya di buku, **dan** menghitung ulang kotaknya tiap malam.

Kendali detektifnya ada. Tetapi ia dipegang oleh orang yang sama dengan yang membuat catatannya — jadi kalau ada selisih, dialah yang pertama tahu dan dialah yang menulis hasilnya.

Kendali detektif yang dipegang orang yang diawasinya **bukan kendali**. Ia formalitas.

Perbaikannya tidak harus menambah orang. Pemiliknya sendiri yang menghitung kotak, dua kali sepekan, pada waktu yang tidak diberitahukan. Cukup sekali itu untuk mengubah seluruh perhitungan bagi siapa pun yang berpikir mengambil.

Terakhir, soal check digit.

Kedai itu punya kartu pelanggan bernomor. Pelanggan menyebut nomornya, kasir mengetiknya, poin masuk.

Suatu hari seorang pelanggan mengeluh poinnya tidak bertambah. Ternyata kasir salah mengetik satu angka, dan poinnya masuk ke **kartu orang lain** — kartu yang nomornya sah, ada pemiliknya, dan tidak ada yang salah dengannya.

Kalau nomor kartunya punya satu angka pengaman di ujung, ketikan yang salah itu **langsung tertolak** di depan kasir, dan pelanggannya menyebutkan ulang nomornya. Selesai dalam tiga detik.

Tanpa itu, biayanya: poin yang salah masuk, pelanggan yang kecewa, dan pemilik yang harus mencari transaksi mana yang salah di antara ribuan.

Kendali yang paling murah selalu **yang bekerja saat datanya masuk.**`,

  latihan: [
    'Ambil satu proses di aplikasi yang kamu bangun, lalu daftar kendalinya dan tandai masing-masing sebagai preventif, detektif, atau korektif.',
    'Tunjukkan satu kendali detektif yang hilang di sistemmu, lalu jelaskan bentuk kegagalan diam-diam yang mungkin terjadi karenanya.',
    'Taksir biaya, peluang, dan kerugian untuk tiga kendali, lalu tentukan mana yang layak secara uang dan mana yang butuh alasan lain.',
    'Tulis validasi sisi peladen lengkap lima tingkat untuk satu formulir, dengan urutan pemeriksaan yang berhenti pada kegagalan kelengkapan.',
    'Implementasikan check digit Luhn, lalu uji dengan mengubah satu angka pada nomor sah dan dengan menukar dua angka berurutan.',
    'Jelaskan kenapa penggandaan pada posisi bergantian diperlukan, dengan menunjukkan kesalahan yang lolos bila seluruh angka diperlakukan sama.',
    'Kirim permintaan langsung ke endpoint aplikasimu dengan data yang seharusnya ditolak formulir, lalu catat apa yang terjadi.',
    'Susun daftar lima pasangan wewenang terlarang untuk satu organisasi nyata, masing-masing dengan alasan bahayanya.',
    'Tulis skrip yang mendeteksi pelanggaran pemisahan tugas dari daftar peran, lalu jalankan pada data peran yang kamu susun sendiri.',
    'Cari satu peran di sistem nyata yang di dalamnya sudah mengandung dua wewenang terlarang sekaligus, lalu usulkan pemecahannya.'
  ],
  kunci: [
    {
      petunjuk: 'Untuk setiap kendali, kapan ia bekerja: sebelum, sesudah, atau saat memulihkan?',
      jawab: `**Proses:** menerima pembayaran di aplikasi kasir.

| Kendali | Jenis |
|---|---|
| Jumlah tidak boleh nol atau negatif | preventif |
| Hanya akun kasir yang bisa menerima pembayaran | preventif |
| Potongan di atas 20% butuh persetujuan pemilik | preventif |
| Uang di laci dicocokkan dengan catatan setiap tutup kasir | **detektif** |
| Setiap pembatalan tercatat dengan nama dan alasan | **detektif** |
| Pembatalan membuat baris baru, bukan menghapus baris lama | korektif |
| Cadangan malam yang bisa dipulihkan | korektif |

Biasanya daftarmu penuh di bagian preventif dan kosong di dua lainnya. Itu yang dicari di soal berikutnya.`
    },
    {
      petunjuk: 'Kalau kendali preventifnya ditembus hari ini, siapa yang akan tahu, dan kapan?',
      jawab: `**Yang hilang:** tidak ada yang membandingkan **stok menurut catatan** dengan **barang di rak**.

**Kegagalan diam-diamnya:** ada kesalahan di kode yang tidak mengurangi stok saat dua kasir menjual barang yang sama bersamaan. Tidak ada pesan galat, penjualannya tercatat, dan uangnya cocok. Selisihnya bertambah satu atau dua barang per pekan.

Enam bulan kemudian pemilik memesan ulang berdasarkan stok di aplikasi, lalu heran kenapa barangnya sering habis. Saat itu tidak ada yang bisa memastikan apakah sebabnya kode, pencurian, atau salah catat, karena tidak ada titik waktu yang bisa ditunjuk.

**Kendali yang dipasang:** hitung 10 barang acak setiap pekan, dan catat selisihnya. Kalau selisihnya muncul, kamu tahu terjadinya **pekan ini**.`
    },
    {
      petunjuk: 'Bandingkan biaya per tahun dengan peluang × kerugian.',
      bahasa: 'python',
      kode: `KENDALI = [("hitung stok 10 barang per pekan", 1_300_000, 0.40, 9_000_000), ("persetujuan potongan harga", 600_000, 0.25, 12_000_000), ("catatan semua perubahan data", 2_000_000, 0.02, 15_000_000)]
rp = lambda x: "Rp" + f"{x:,.0f}".replace(",", ".")
for nama, biaya, p, rugi in KENDALI:
    print(f"{nama:<32}{rp(biaya):>12} vs {rp(p * rugi):>12}  {'layak' if biaya < p * rugi else 'butuh alasan lain'}")`,
      keluaran: `hitung stok 10 barang per pekan  Rp1.300.000 vs  Rp3.600.000  layak
persetujuan potongan harga         Rp600.000 vs  Rp3.000.000  layak
catatan semua perubahan data     Rp2.000.000 vs    Rp300.000  butuh alasan lain`,
      catatan: `Dua yang pertama layak menurut uang.

Yang ketiga tidak, dan alasannya bukan uang: tanpa catatan perubahan, kejadian apa pun **tidak bisa direkonstruksi**. Kerugian Rp15 juta itu juga hanya menghitung uangnya. Kalau datanya data pribadi, ada kewajiban menjelaskan kepada orang yang datanya diubah.

Cari juga cara yang lebih murah. Mencatat perubahan hanya di tabel harga dan pembayaran mungkin cukup dengan sepertiga biayanya.`
    },
    {
      petunjuk: 'Kelengkapan dulu. Kalau ada yang kosong, berhenti di sana, karena pemeriksaan berikutnya tidak punya bahan.',
      bahasa: 'python',
      kode: `AKUN = {"5101", "5102", "5201"}
def luhn(n):
    t = 0
    for i, c in enumerate(reversed(n)):
        d = int(c) * (2 if i % 2 else 1)
        t += d - 9 if d > 9 else d
    return t % 10 == 0
def periksa(f):
    kosong = [k for k in ("anggota", "jumlah", "akun") if not str(f.get(k, "")).strip()]
    if kosong:
        return ["1 kelengkapan: " + ", ".join(kosong)]
    salah = []
    if not (f["anggota"].isdigit() and len(f["anggota"]) == 8):
        salah.append("2 format: nomor anggota harus 8 angka")
    try:
        jumlah = int(f["jumlah"])
        if not 1_000 <= jumlah <= 50_000_000:
            salah.append("3 jangkauan: jumlah Rp1.000 sampai Rp50 juta")
    except ValueError:
        salah.append("2 format: jumlah harus angka")
    if f["akun"] not in AKUN:
        salah.append("4 daftar sah: akun tidak dikenal")
    if not salah and not luhn(f["anggota"]):
        salah.append("5 check digit: nomor anggota salah ketik")
    return salah
UJI = [{"anggota": "10023455", "jumlah": "250000", "akun": "5101"}, {"anggota": "10023456", "jumlah": "250000", "akun": "5101"}, {"anggota": "1002345", "jumlah": "dua ratus", "akun": "9999"},
       {"anggota": "10023455", "jumlah": "", "akun": "9999"}, {"anggota": "10023455", "jumlah": "-5", "akun": "5101"}]
for f in UJI:
    print(list(f.values()), "->", periksa(f) or "diterima")`,
      keluaran: `['10023455', '250000', '5101'] -> diterima
['10023456', '250000', '5101'] -> ['5 check digit: nomor anggota salah ketik']
['1002345', 'dua ratus', '9999'] -> ['2 format: nomor anggota harus 8 angka', '2 format: jumlah harus angka', '4 daftar sah: akun tidak dikenal']
['10023455', '', '9999'] -> ['1 kelengkapan: jumlah']
['10023455', '-5', '5101'] -> ['3 jangkauan: jumlah Rp1.000 sampai Rp50 juta']`,
      catatan: `**Dua keputusan dalam urutannya:**

- **Kelengkapan berhenti di tempat.** Kasus keempat hanya melaporkan jumlahnya kosong, bukan juga akun yang salah. Orangnya akan melihat itu di percobaan berikutnya.
- **Format, jangkauan, dan daftar sah dikumpulkan**, supaya orang tidak harus mengirim lima kali untuk menemukan lima kesalahan.

*Check digit* dihitung terakhir, karena hanya bermakna kalau formatnya benar.`
    },
    {
      petunjuk: 'Dari belakang, setiap angka kedua digandakan. Kalau hasilnya lebih dari 9, kurangi 9. Jumlahnya harus kelipatan 10.',
      bahasa: 'python',
      kode: `def luhn(n):
    t = 0
    for i, c in enumerate(reversed(n)):
        d = int(c) * (2 if i % 2 else 1)
        t += d - 9 if d > 9 else d
    return t % 10 == 0
SAH = next(n for n in (f"4096137{i}" for i in range(10)) if luhn(n))
print("sah:", SAH, luhn(SAH))
ubah = [SAH[:i] + d + SAH[i + 1:] for i in range(8) for d in "0123456789" if d != SAH[i]]
print(f"ubah satu angka : {sum(not luhn(n) for n in ubah)} dari {len(ubah)} tertangkap")
tukar = [SAH[:i] + SAH[i + 1] + SAH[i] + SAH[i + 2:] for i in range(7) if SAH[i] != SAH[i + 1]]
print(f"tukar dua angka : {sum(not luhn(n) for n in tukar)} dari {len(tukar)} tertangkap, lolos: {[n for n in tukar if luhn(n)]}")`,
      keluaran: `sah: 40961377 True
ubah satu angka : 72 dari 72 tertangkap
tukar dua angka : 5 dari 6 tertangkap, lolos: ['49061377']`,
      catatan: `Perubahan satu angka **selalu** tertangkap.

Pertukaran dua angka hampir selalu tertangkap, dengan satu pengecualian: **09 dan 90**. Angka 0 digandakan tetap 0, dan 9 digandakan menjadi 18 − 9 = 9. Keduanya menyumbang jumlah yang sama di posisi mana pun, sehingga pertukarannya tidak mengubah apa-apa.

Kalau kesalahan tukar harus tertangkap semuanya, pakai Verhoeff atau Damm.`
    },
    {
      petunjuk: 'Kalau semua angka bobotnya sama, berapa jumlah untuk 12 dan untuk 21?',
      bahasa: 'python',
      kode: `def tanpa_ganda(n):
    return sum(map(int, n)) % 10
def luhn(n):
    t = 0
    for i, c in enumerate(reversed(n)):
        d = int(c) * (2 if i % 2 else 1)
        t += d - 9 if d > 9 else d
    return t % 10
for n in ("79927398713", "79927398731", "97927398713"):
    print(f"{n}  tanpa penggandaan: sisa {tanpa_ganda(n)}   Luhn: sisa {luhn(n)}")`,
      keluaran: `79927398713  tanpa penggandaan: sisa 5   Luhn: sisa 0
79927398731  tanpa penggandaan: sisa 5   Luhn: sisa 2
97927398713  tanpa penggandaan: sisa 5   Luhn: sisa 8`,
      catatan: `Tanpa penggandaan, ketiga nomor punya sisa yang **sama**, karena penjumlahan tidak peduli urutan. Menukar angka tidak pernah ketahuan.

Dengan penggandaan bergantian, posisi ikut menentukan. Nomor pertama sah (sisa 0), dan dua lainnya ditolak.

Ini penting karena menukar dua angka yang bersebelahan adalah salah satu kesalahan ketik yang paling umum pada orang yang mengetik cepat.`
    },
    {
      petunjuk: 'Lewati halamannya. Kirim data langsung ke alamat yang dituju formulir, misalnya dengan curl.',
      jawab: 'Coba hanya pada aplikasimu sendiri di komputermu. Contoh ini memakai peladen kecil yang memeriksa di dua tempat berbeda:',
      bahasa: 'python',
      kode: `import json, threading, urllib.request, urllib.error
from http.server import BaseHTTPRequestHandler, HTTPServer
class Aplikasi(BaseHTTPRequestHandler):
    def do_POST(self):
        d = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        ditolak = self.path == "/dengan-kendali" and not (isinstance(d.get("jumlah"), int) and 0 < d["jumlah"] <= 100)
        isi = b"jumlah harus 1 sampai 100" if ditolak else f"tersimpan: {d['jumlah']}".encode()
        self.send_response(422 if ditolak else 201); self.send_header("Content-Length", str(len(isi))); self.end_headers(); self.wfile.write(isi)
    def log_message(self, *a): pass
srv = HTTPServer(("127.0.0.1", 0), Aplikasi)
threading.Thread(target=srv.serve_forever, daemon=True).start()
for jalur in ("/hanya-di-formulir", "/dengan-kendali"):
    r = urllib.request.Request(f"http://127.0.0.1:{srv.server_port}{jalur}", data=b'{"jumlah": -500}')
    try:
        j = urllib.request.urlopen(r); print(jalur, j.status, j.read().decode())
    except urllib.error.HTTPError as e:
        print(jalur, e.code, e.read().decode())
srv.shutdown()`,
      keluaran: `/hanya-di-formulir 201 tersimpan: -500
/dengan-kendali 422 jumlah harus 1 sampai 100`,
      catatan: `Di alamat pertama, formulirnya memakai \`min="1"\` dan JavaScript, tetapi keduanya tidak ikut berjalan karena halamannya **tidak pernah dibuka**. Data −500 tersimpan.

**Yang dicatat di percobaanmu:** data yang dikirim, kode statusnya, dan isi tabelnya setelah itu. Status 200 dengan pesan galat di halaman belum berarti datanya tidak masuk. Periksa tabelnya.`
    },
    {
      petunjuk: 'Cari dua wewenang yang kalau dipegang satu orang membuatnya bisa berbuat salah **sekaligus** menutupinya.',
      jawab: `**Contoh, koperasi mahasiswa:**

| Pasangan terlarang | Bahayanya |
|---|---|
| Mencatat penjualan + menghitung uang laci | kekurangan uangnya bisa ditutup dengan mengubah catatan |
| Memesan barang + menerima barang | bisa memesan 10, menerima 8, lalu mencatat 10 |
| Menambah anggota + menyetujui pinjaman | bisa membuat anggota palsu dan memberinya pinjaman |
| Membatalkan transaksi + memegang kasir | pembayaran tunai bisa dibatalkan setelah pelanggan pergi |
| Mengatur hak akses + memeriksa catatan akses | bisa memberi diri sendiri hak lalu menghapus jejaknya |

Kalau orangnya hanya dua, pemisahan penuh tidak mungkin. Penggantinya: pengawas atau pembina memeriksa catatan pembatalan sebulan sekali, dan catatannya tidak bisa dihapus dari aplikasi.`
    },
    {
      petunjuk: 'Peran sebagai himpunan. Pasangan terlarang dilanggar kalau ia himpunan bagian dari peran seseorang.',
      bahasa: 'python',
      kode: `TERLARANG = {frozenset({"catat_jual", "hitung_kas"}): "kekurangan kas bisa ditutup", frozenset({"pesan_barang", "terima_barang"}): "barang kurang tidak ketahuan",
             frozenset({"batal_transaksi", "catat_jual"}): "uang tunai bisa dibatalkan", frozenset({"atur_akses", "periksa_log"}): "jejak bisa dihapus"}
PERAN = {"kasir": {"catat_jual"}, "gudang": {"terima_barang"}, "pembelian": {"pesan_barang"}, "bendahara": {"hitung_kas", "batal_transaksi"}, "admin": {"atur_akses"}, "pengawas": {"periksa_log"}}
ORANG = {"Anggota 1": ["kasir"], "Anggota 2": ["gudang", "pembelian"], "Anggota 3": ["bendahara"], "Anggota 4": ["kasir", "bendahara"], "Anggota 5": ["admin"], "Anggota 6": ["pengawas"]}
for o, daftar in ORANG.items():
    hak = set().union(*(PERAN[p] for p in daftar))
    kena = [b for t, b in TERLARANG.items() if t <= hak]
    print(f"{o}  {' + '.join(daftar):<20} {'; '.join(kena) or 'aman'}")`,
      keluaran: `Anggota 1  kasir                aman
Anggota 2  gudang + pembelian   barang kurang tidak ketahuan
Anggota 3  bendahara            aman
Anggota 4  kasir + bendahara    kekurangan kas bisa ditutup; uang tunai bisa dibatalkan
Anggota 5  admin                aman
Anggota 6  pengawas             aman`,
      catatan: `**Yang diperiksa haknya, bukan nama perannya.** Peran kasir dan bendahara masing-masing aman, tetapi gabungannya melanggar dua pasangan sekaligus.

Jalankan setiap kali perannya berubah, bukan setahun sekali. Pelanggaran biasanya muncul karena seseorang "sementara" menggantikan temannya, dan hak sementaranya tidak pernah dicabut.`
    },
    {
      petunjuk: 'Jalankan pemeriksaan yang sama untuk setiap **peran**, sebelum diberikan kepada siapa pun.',
      jawab: `**Yang paling sering ditemukan: peran "admin".** Di banyak aplikasi, satu peran ini bisa membuat pengguna, mengubah data transaksi, dan menghapus catatan aktivitas. Siapa pun yang diberi peran itu langsung melanggar, walaupun hanya memegang satu peran.

**Pemecahannya:**

| Peran baru | Boleh | Tidak boleh |
|---|---|---|
| Pengelola pengguna | membuat akun, mengatur peran | melihat isi transaksi |
| Pengelola aplikasi | mengubah pengaturan | mengubah data transaksi |
| Pemeriksa | membaca semua catatan aktivitas | mengubah apa pun |

- **Tidak ada** yang bisa menghapus catatan aktivitas dari aplikasinya.
- Untuk keadaan darurat, sediakan satu akun khusus. Pemakaiannya otomatis memberi tahu dua orang.

Contoh lain di luar komputer: bendahara yang memegang uang, mencatatnya, sekaligus menyusun laporannya.`
    }
  ]
});


TOPICS.push({
  id: 'audit-tata-kelola',
  judul: 'Audit Tata Kelola TI & Tingkat Kematangan',
  kategori: 'audit',
  tag: ['tata kelola TI', 'COBIT', 'tingkat kematangan', 'kesenjangan', 'IT Balanced Scorecard', 'temuan audit'],
  ringkas: 'Dua proses sama-sama tertinggal 2,0 tingkat — tapi yang satu dua kali lebih penting.',

  fungsi: `**Menilai apakah keputusan TI diambil oleh yang berwenang dan diawasi hasilnya, lalu mengurutkan perbaikannya secara masuk akal.**

Terpakai di:

- **Tugas akhir bertema evaluasi tata kelola TI** — penilaian tingkat kematangan dengan kerangka COBIT adalah salah satu tema skripsi informatika yang paling sering diambil, dan bagian yang paling sering dikerjakan asal-asalan
- **Menyusun rekomendasi** yang bisa ditindaklanjuti, bukan yang berbunyi "harap ditingkatkan"
- **Menjawab pertanyaan sidang** tentang kenapa target kematangannya tidak semuanya 5
- **Kerja nyata** — hampir semua laporan audit SI memuat bagian tata kelola
- **Menulis temuan** dalam lima bagian yang dipakai di seluruh dunia audit

Yang paling sering keliru di skripsi: **mengurutkan prioritas perbaikan dari besarnya kesenjangan saja.** Dua proses yang sama-sama tertinggal 2,0 tingkat tidak sama pentingnya, dan mengurutkan tanpa bobot menaruh perhatian pada proses yang tertinggal jauh tetapi tidak kritis.

Dan yang kedua: **menargetkan semua proses di tingkat 5.** Biaya kematangan naik jauh lebih cepat daripada tingkatnya — naik dari 4 ke 5 lebih mahal daripada seluruh perjalanan dari 1 ke 4. Target yang diseragamkan adalah tanda bahwa penilaiannya belum dipikirkan.`,
  feynman: {
    inti: `Bedakan dulu **pemilik kapal** dan **nakhoda**. Pemilik menentukan tujuan pelayaran, batas risiko yang boleh diambil, lalu mengawasi apakah kapal sampai. Nakhoda menjalankan kapalnya sehari-hari. Yang pertama **tata kelola**, yang kedua **manajemen**. Audit tata kelola memeriksa apakah keputusan diambil oleh yang berwenang dan hasilnya benar-benar diawasi.

**Tingkat kematangan** itu seperti tingkatan sabuk bela diri: dari belum punya cara baku, lalu punya cara baku, konsisten, terukur, sampai terus membaik. Nilainya diberikan dari **bukti**, misalnya dokumen dan catatan pelaksanaan, bukan dari angket "menurutmu sudah bagus?".

Saat memilih mana yang diperbaiki dulu, jarak ke target saja tidak cukup. Dua proses yang sama-sama tertinggal dua tingkat belum tentu sama penting. Jarak itu dikali **bobot kepentingannya**.`,
    istilah: [
      { awam: 'pemilik kapal yang menentukan tujuan dan mengawasi', teknis: 'tata kelola TI (governance)' },
      { awam: 'nakhoda yang menjalankan', teknis: 'manajemen TI' },
      { awam: 'tingkatan sabuk', teknis: 'tingkat kematangan (maturity level)' },
      { awam: 'sabuk yang dituju', teknis: 'target level' },
      { awam: 'jarak ke sabuk yang dituju', teknis: 'gap' },
      { awam: 'jarak dikali seberapa penting', teknis: 'prioritas berbobot' },
      { awam: 'empat sudut pandang rapor', teknis: 'IT Balanced Scorecard' }
    ],
    uji: [
      'Kenapa memperbaiki proses dengan gap terbesar belum tentu keputusan terbaik?',
      'Kenapa tingkat kematangan harus dinilai dari bukti, bukan dari kuesioner persepsi?',
      'Nilai 3,9 dibaca level berapa? Kenapa aturan pembulatannya harus ditulis sebelum menilai?'
    ]
  },

  praktik: {
    tujuan: 'Kamu punya penilaian kematangan untuk satu organisasi nyata: daftar proses, nilai kini dan target yang beralasan, bobot kepentingan, urutan prioritas yang bisa dipertahankan, dan temuan yang ditulis dalam lima bagian.',
    alat: ['Satu organisasi yang bisa kamu wawancarai (kampus, koperasi, UMKM, unit kegiatan)', 'Spreadsheet untuk tabel penilaian', 'Daftar proses dari kerangka COBIT atau yang kamu susun sendiri'],
    langkah: [
      { judul: 'Pisahkan dulu tata kelola dari manajemen',
        isi: `Sebelum menilai apa pun, pastikan yang kamu nilai memang tata kelola: apakah keputusan TI diambil oleh yang berwenang, dengan pertimbangan tercatat, dan diawasi hasilnya.

Kalau yang kamu nilai ternyata "apakah proyeknya selesai tepat waktu", kamu sedang menilai manajemen. Keduanya sah dinilai, tetapi mencampurnya membuat kesimpulannya tidak bisa ditindaklanjuti oleh siapa pun — karena penanggung jawabnya berbeda.` },
      { judul: 'Pilih lima sampai sepuluh proses, jangan seluruh kerangka',
        isi: `COBIT punya puluhan proses. Menilai semuanya di satu skripsi menghasilkan penilaian yang dangkal di semuanya.

Pilih yang relevan bagi organisasinya, dan **tulis alasan pemilihannya**. Alasan itu bagian dari hasil kerjamu, bukan basa-basi metodologi.` },
      { judul: 'Nilai kematangan kini dari bukti, bukan dari kuesioner saja',
        isi: `Kuesioner mengukur **apa yang orang kira** tentang prosesnya. Untuk tingkat 3 ke atas, minta buktinya: mana dokumen prosedurnya, siapa yang dilatih, apa angka yang dipantau.

Batas paling menentukan antara **2 dan 3**: dari "kebiasaan yang sama" menjadi "aturan tertulis". Kalau prosedurnya tidak bisa ditunjukkan, nilainya tidak bisa 3 berapa pun jawaban kuesionernya.` },
      { judul: 'Tetapkan target per proses, dengan alasannya',
        isi: `Jangan seragamkan. Untuk tiap proses tanyakan: seberapa buruk akibatnya kalau proses ini gagal?

Proses yang jarang dipakai dan risikonya kecil cukup di tingkat 2. Menargetkan seluruhnya di 4 atau 5 membuat rencanamu mustahil dijalankan, dan itu terlihat jelas oleh penguji yang berpengalaman.` },
      { judul: 'Beri bobot kepentingan, lalu hitung prioritasnya',
        isi: `Beri tiap proses bobot 1 sampai 5 berdasarkan dampaknya bagi organisasi, lalu hitung \`prioritas = kesenjangan x bobot\`.

Urutkan dari yang terbesar. Sekarang bandingkan urutan ini dengan urutan berdasarkan kesenjangan saja — perbedaannya adalah nilai tambah dari langkah ini, dan ia layak ditulis di laporanmu.` },
      { judul: 'Uji urutanmu pada dua proses bergap sama',
        isi: `Cari dua proses yang kesenjangannya sama persis tetapi bobotnya berbeda. Tunjukkan bahwa keduanya berpisah jauh di urutan prioritas.

Ini contoh paling jelas untuk menjelaskan kenapa bobot diperlukan, dan ia datang dari datamu sendiri — bukan dari contoh buatan.` },
      { judul: 'Nilai juga dengan empat sudut IT Balanced Scorecard',
        isi: `Untuk organisasi yang kamu nilai, cari satu ukuran nyata di tiap sudut: kontribusi organisasi, orientasi pengguna, keunggulan operasional, orientasi masa depan.

Sudut yang paling sering kosong: **penyampaian nilai**. Organisasi bisa menunjukkan proyek selesai, tetapi tidak bisa menunjukkan manfaat yang dijanjikannya tercapai.` },
      { judul: 'Tulis tiap temuan dalam lima bagian',
        isi: `Kriteria, kondisi, sebab, akibat, saran.

Periksa bagian **sebab** dengan keras: apakah ia benar-benar menjelaskan kenapa, atau cuma mengulang kondisinya dengan kalimat lain? "Karena tidak ada persetujuan" bukan sebab — itu kondisi. Sebabnya mungkin "tidak ada alur persetujuan di alat penyebaran".

Dan usahakan saranmu memindahkan kendali dari **prosedur ke alat**. Prosedur bergantung pada orang mengingatnya.` }
    ],
    cek: [
      'Setiap nilai kematangan 3 ke atas yang kamu berikan didukung dokumen yang bisa ditunjukkan',
      'Target kematanganmu berbeda-beda antar proses, dan tiap target punya alasan tertulis',
      'Urutan prioritasmu memakai bobot, dan kamu bisa menunjukkan bedanya dengan urutan tanpa bobot',
      'Setiap temuanmu punya bagian sebab yang tidak sekadar mengulang kondisinya'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa kesenjangan saja menyesatkan',

  konsep: `Tata kelola TI adalah bagian audit yang paling sering ditulis dengan kalimat besar dan paling jarang menghasilkan sesuatu yang bisa dikerjakan. Topik ini mengambil arah sebaliknya: setiap gagasannya diturunkan sampai jadi angka yang bisa dihitung.

**Tata kelola bukan manajemen**

| Hal | Tata kelola | Manajemen |
|---|---|---|
| **Pertanyaan** | apakah kita melakukan hal yang **benar** | apakah kita melakukannya dengan **benar** |
| **Siapa** | dewan atau pimpinan puncak | manajer TI |
| **Keluaran** | arah, kewenangan, batas | rencana, jadwal, laporan |
| **Ukuran** | nilai bagi organisasi | biaya, waktu, mutu |

Bedanya bukan soal tingkatan jabatan. Bedanya soal **pertanyaan yang dijawab**.

Sebuah proyek bisa dijalankan dengan manajemen yang sempurna — tepat waktu, sesuai anggaran, mutunya baik — dan tetap menjadi kegagalan tata kelola, kalau ternyata proyek itu tidak pernah perlu dikerjakan.

Yang diaudit di sini: apakah keputusan TI diambil oleh yang berwenang, dengan pertimbangan yang tercatat, dan diawasi hasilnya. Bukan apakah proyeknya selesai tepat waktu.

**Lima area yang lazim diaudit**

| Area | Pertanyaannya |
|---|---|
| Penyelarasan strategis | TI mendukung tujuan organisasi? |
| **Penyampaian nilai** | investasi TI menghasilkan manfaat? |
| Manajemen sumber daya | orang, data, infrastruktur cukup? |
| Manajemen risiko | risiko TI dikenali dan ditangani? |
| Pengukuran kinerja | hasilnya diukur dan dilaporkan? |

Area kedua yang paling sering kosong, dan bentuk kekosongannya khas: organisasi bisa menunjukkan **proyek selesai**, tetapi tidak bisa menunjukkan **manfaat yang dijanjikannya tercapai**.

Sistem baru dipasang untuk memangkas waktu pengajuan dari sembilan hari jadi dua. Setahun kemudian, sistemnya jalan, semua orang memakainya, dan tidak ada satu pun yang pernah mengukur berapa hari waktu pengajuan sekarang.

Proyeknya berhasil. Manfaatnya tidak diketahui.

**Tingkat kematangan**

| Tingkat | Nama | Artinya |
|---|---|---|
| **0** | Tidak ada | prosesnya tidak dikenali sama sekali |
| **1** | Ad hoc | ada, tapi tergantung orangnya |
| **2** | Berulang | polanya sama, belum tertulis |
| **3** | Baku | tertulis, dilatihkan, dipatuhi |
| **4** | Terukur | diukur dengan angka, dipantau |
| **5** | Dioptimalkan | diperbaiki terus dari hasil ukurannya |

Batas yang paling menentukan **antara 2 dan 3**: dari "kebiasaan yang sama" menjadi "aturan tertulis".

Alasannya bukan formalitas. Di bawah tingkat 3, proses **hilang begitu orangnya pindah**. Semua pengetahuannya ada di kepala satu-dua orang, dan tidak ada satu pun cara memindahkannya selain menunggu penggantinya belajar dari awal — dengan hasil yang berbeda.

Dan batas antara 3 dan 4 juga punya sifat khas: prosedur yang tertulis tetapi **tidak diukur** tidak bisa diketahui apakah dipatuhi. Organisasi yang bangga punya prosedur lengkap sering ada di tingkat 3, dan tidak tahu bahwa separuh prosedurnya sudah lama tidak dijalankan.

**Kesenjangan dikali bobot**

Ini bagian yang paling sering dikerjakan setengah jalan.

Setelah menilai kondisi kini dan target, kesenjangannya dihitung: \`gap = target - kini\`. Lalu daftarnya diurutkan dari gap terbesar, dan itu menjadi urutan prioritas perbaikan.

Urutan itu **salah**, dan salahnya sistematis.

Kesenjangan cuma mengukur seberapa jauh tertinggal. Ia tidak mengukur **seberapa penting**. Proses manajemen kapasitas yang tertinggal 2,0 tingkat dan proses pencadangan yang juga tertinggal 2,0 tingkat berada di urutan yang sama — padahal kegagalan pencadangan bisa menghabiskan data organisasi, sementara kegagalan manajemen kapasitas menghasilkan sistem yang lambat.

Perbaikannya satu kolom: **bobot kepentingan**.

\`prioritas = gap x bobot\`

Dengan bobot 4 dan 2, dua proses bergap 2,0 tadi berpisah menjadi 8,0 dan 4,0 — dan urutannya sekarang menggambarkan apa yang sebenarnya perlu dikerjakan lebih dulu.

**Kenapa target 5 hampir selalu salah**

| Tingkat | Biaya relatif | Tambahan dari tingkat sebelumnya |
|---|---|---|
| 1 | 1 | — |
| 2 | 3 | +2 |
| 3 | 8 | +5 |
| 4 | 20 | +12 |
| 5 | 50 | +30 |

Biayanya naik jauh lebih cepat daripada tingkatnya. Perhatikan kolom terakhir: naik dari 4 ke 5 memakan **+30**, sementara seluruh perjalanan dari 1 ke 4 memakan +19.

Naik satu tingkat terakhir lebih mahal daripada seluruh perjalanan sebelumnya.

Karena itu targetnya ditetapkan **per proses**, sesuai seberapa kritis ia. Proses yang jarang dipakai dan risikonya kecil cukup di tingkat 2 — dan menuliskannya sebagai target adalah keputusan yang benar, bukan kompromi.

**IT Balanced Scorecard**

Empat sudut pandang, supaya penilaiannya tidak cuma satu sisi:

| Sudut | Yang dilihat | Contoh ukuran |
|---|---|---|
| Kontribusi organisasi | manfaat bisnis dari TI | penghematan, pendapatan baru |
| Orientasi pengguna | kepuasan pemakai | waktu tanggap keluhan |
| Keunggulan operasional | efisiensi penyelenggaraan | ketersediaan sistem, jumlah insiden |
| Orientasi masa depan | kesiapan ke depan | pelatihan, pembaruan teknologi |

Gunanya menghindari kesimpulan yang benar tetapi tidak lengkap. Departemen TI bisa sangat efisien secara operasional — sistemnya jarang mati, insidennya sedikit — dan sama sekali tidak menyumbang apa pun ke tujuan organisasi.

Tanpa keempat sudut ini, hal itu **tidak akan pernah terlihat di laporan**, karena laporan operasionalnya akan tampak sangat baik.

**Anatomi temuan audit**

| Bagian | Isinya | Contoh |
|---|---|---|
| **Kriteria** | apa yang seharusnya | setiap perubahan program disetujui tertulis |
| **Kondisi** | apa yang ditemukan | 12 dari 40 perubahan tanpa persetujuan |
| **Sebab** | kenapa terjadi | tidak ada alur persetujuan di alat penyebaran |
| **Akibat** | apa risikonya | kode bisa masuk produksi tanpa diperiksa |
| **Saran** | apa yang diusulkan | wajibkan persetujuan di alat, bukan di prosedur |

Yang paling sering dilewatkan bagian **sebab**. Tanpa itu, sarannya jatuh menjadi "harap lebih tertib" — dan temuan yang sama akan muncul lagi tahun depan, karena tidak ada satu pun yang berubah pada penyebabnya.

Perhatikan juga bentuk sarannya: ia memindahkan kendali dari **prosedur ke alat**. Prosedur bergantung pada orang mengingatnya dan memilih mematuhinya; alat menegakkannya sendiri, setiap kali, tanpa kecuali.

Saran yang berbentuk "buat kebijakan" hampir selalu lebih lemah daripada saran yang berbentuk "ubah alatnya supaya jalan yang salah tidak bisa ditempuh".`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# prioritas = gap x bobot,  bukan gap saja\n#\n#   proses                      kini  target  gap  bobot  prio\n#   Manajemen perubahan program  1.8    4.0   2.2     5   11.0\n#   Pengukuran kinerja TI        0.8    3.0   2.2     4    8.8\n#   Pencadangan & pemulihan      2.0    4.0   2.0     4    8.0\n#   Manajemen hak akses          2.4    4.0   1.6     5    8.0\n#   Manajemen insiden            1.2    3.0   1.8     3    5.4\n#   Manajemen kapasitas          1.0    3.0   2.0     2    4.0\n#   Manajemen vendor             2.6    3.0   0.4     3    1.2\n#\n# Pencadangan dan Kapasitas: gap SAMA (2.0), prioritas 8.0 vs 4.0.\n# Hak akses gap-nya kecil (1.6) tapi naik ke peringkat 4.',
      penjelasan: `Satu kolom tambahan yang mengubah seluruh urutan, dan menjelaskan kenapa banyak rekomendasi audit tidak pernah dikerjakan.

Mulai dari cara yang lazim dipakai. Nilai kematangan kini dan target dikumpulkan, kesenjangannya dihitung, lalu daftarnya diurutkan dari gap terbesar. Urutan itu masuk ke laporan sebagai urutan prioritas perbaikan.

Sekarang lihat apa yang sebenarnya diukur oleh gap: **seberapa jauh tertinggal.** Itu saja.

Tidak ada di dalamnya informasi tentang seberapa buruk akibatnya kalau proses itu gagal. Dan dua hal itu **tidak berhubungan sama sekali**.

Perhatikan **Pencadangan & pemulihan** dan **Manajemen kapasitas** pada tabel. Keduanya tertinggal 2,0 tingkat — sama persis. Diurutkan dari gap, keduanya sederajat, dan mana yang ditulis lebih dulu tinggal soal urutan abjad.

Tetapi akibat kegagalannya sama sekali tidak sederajat. Pencadangan yang gagal berarti **data organisasi hilang**. Kapasitas yang gagal berarti sistemnya lambat di jam sibuk.

Keduanya masalah. Yang satu bisa menghentikan organisasi; yang lain membuat orang mengeluh.

Dengan bobot 4 dan 2, prioritasnya menjadi 8,0 dan 4,0 — **dua kali lipat**, dan urutannya sekarang mencerminkan apa yang benar-benar perlu dikerjakan lebih dulu.

Sekarang perhatikan **Manajemen hak akses**, karena ia menunjukkan sisi sebaliknya.

Gap-nya cuma 1,6 — paling kecil kedua di tabel, jauh di bawah beberapa proses lain. Diurutkan dari gap, ia turun ke bawah dan hampir pasti tidak dikerjakan tahun ini.

Tetapi bobotnya 5, dan prioritasnya 8,0 — naik ke peringkat empat, sejajar dengan pencadangan.

Bacanya begini: proses ini **sudah cukup baik** (2,4 dari target 4,0), tetapi karena ia sangat penting, sisa kesenjangan yang tidak besar pun layak dikerjakan. Perbaikan kecil pada hal yang kritis mengalahkan perbaikan besar pada hal yang tidak.

Ini kebalikan dari naluri. Naluri menyuruh mengejar yang paling tertinggal, karena angkanya paling mencolok dan perbaikannya paling terasa besar.

Sekarang bagian yang jarang disebut: **kenapa urutan yang salah punya akibat nyata.**

Rekomendasi audit dikerjakan dengan sumber daya terbatas. Organisasi biasanya sanggup mengerjakan tiga sampai lima teratas dari daftarmu, dan sisanya menunggu tahun depan.

Jadi urutan bukan urusan estetika laporan. Urutan **menentukan mana yang benar-benar dikerjakan**. Daftar yang diurutkan dari gap saja akan menaruh manajemen kapasitas di atas manajemen hak akses — dan setahun kemudian sistemnya lebih cepat sementara akun mantan pegawai masih hidup.

Terakhir, soal bobotnya sendiri. Bobot itu **taksiran**, dan ia subjektif. Itu bukan kelemahan, asal dua syarat dipenuhi: bobotnya ditetapkan **sebelum** melihat hasil penilaian, dan **alasannya ditulis**.

Bobot yang ditetapkan sesudah melihat hasil akan menyesuaikan diri dengan kesimpulan yang sudah kamu inginkan. Dan bobot tanpa alasan tidak bisa didebat, sehingga tidak bisa diperbaiki oleh orang yang lebih tahu organisasinya daripada kamu.`
    },
    {
      bahasa: 'python',
      kode: "# BIAYA NAIK JAUH LEBIH CEPAT DARIPADA TINGKATNYA\n#\n#   tingkat  biaya relatif  tambahan\n#      1            1          -\n#      2            3         +2\n#      3            8         +5\n#      4           20        +12\n#      5           50        +30\n#\n# 4 -> 5 memakan +30\n# 1 -> 4 seluruhnya memakan +19\n#\n# TEMUAN YANG BISA DITINDAKLANJUTI:\n#   Kriteria : apa yang SEHARUSNYA\n#   Kondisi  : apa yang DITEMUKAN\n#   Sebab    : KENAPA terjadi        <- paling sering hilang\n#   Akibat   : APA risikonya\n#   Saran    : APA yang diusulkan",
      penjelasan: `Dua hal yang tampak tidak berhubungan, tetapi keduanya menjawab pertanyaan yang sama: **kenapa rekomendasi audit sering tidak menghasilkan perubahan?**

**Yang pertama: target yang mustahil.**

Lihat bentuk kenaikan biayanya. Dari 1 ke 2 butuh +2. Dari 4 ke 5 butuh +30 — lima belas kali lipat, untuk kenaikan tingkat yang sama besarnya di atas kertas.

Kenapa begitu? Karena isi tiap tingkat berbeda jenisnya, bukan berbeda kadarnya.

Naik ke tingkat 3 berarti **menuliskan** apa yang selama ini dikerjakan — melelahkan, tapi bahannya sudah ada di kepala orang. Naik ke tingkat 4 berarti **mengukur**: memasang instrumen, mengumpulkan angka, memantau. Itu pekerjaan baru yang berjalan terus, bukan pekerjaan sekali jadi.

Dan naik ke tingkat 5 berarti **memperbaiki proses secara sistematis dari hasil ukuran** — yang menuntut orang yang pekerjaannya memang itu, terus-menerus. Untuk sebagian besar proses di sebagian besar organisasi, tidak ada satu pun alasan mengeluarkan biaya sebesar itu.

Sekarang bayangkan laporan audit yang menargetkan seluruh proses di tingkat 5. Bagi yang membacanya dan tahu harganya, laporan itu **langsung kehilangan kredibilitasnya** — bukan karena targetnya terlalu tinggi, melainkan karena penulisnya jelas belum memikirkan biayanya.

Target yang beralasan justru terlihat lebih serius: proses kritis di 4, proses biasa di 3, proses yang jarang dipakai di 2. Dan tiap angka disertai kalimat kenapa.

**Yang kedua: temuan tanpa sebab.**

Lima bagian temuan itu terlihat seperti daftar formalitas laporan. Ia sebenarnya alat berpikir, dan satu bagiannya memikul hampir seluruh bebannya.

Perhatikan bedanya:

- **Kondisi**: 12 dari 40 perubahan program naik ke produksi tanpa persetujuan tertulis.
- **Sebab**: alat penyebarannya tidak punya alur persetujuan sama sekali, sehingga persetujuan hanya bisa dilakukan lewat pesan terpisah yang mudah dilupakan.

Tanpa bagian sebab, saran yang keluar akan berbunyi: *"agar seluruh perubahan program disetujui terlebih dahulu"*. Kalimat itu benar, tidak bisa dibantah, dan **tidak mengubah apa pun** — karena ia cuma mengulang kriteria yang sudah ada dan sudah dilanggar.

Dengan bagian sebab, sarannya jadi: *"tambahkan alur persetujuan wajib di alat penyebaran, sehingga penyebaran tanpa persetujuan tidak bisa dijalankan"*.

Perbedaan keduanya besar sekali, dan bentuknya khas: yang pertama meminta orang **lebih tertib**, yang kedua membuat ketidaktertiban **tidak mungkin**.

Inilah kaidah yang paling berguna dari seluruh topik ini: **pindahkan kendali dari prosedur ke alat.**

Prosedur bergantung pada orang mengingatnya, memahaminya, dan memilih mematuhinya — tiga syarat yang gagal secara berkala pada manusia mana pun, terutama saat sedang terburu-buru. Alat menegakkannya sendiri, setiap kali, termasuk pada pukul sebelas malam menjelang tenggat.

Dan ada cara cepat menguji kualitas bagian sebab yang kamu tulis: **tanyakan "kenapa" pada bagian sebabmu sendiri.** Kalau masih bisa dijawab dengan sesuatu yang lebih mendasar, kamu belum sampai ke sebabnya.

"Karena tidak ada persetujuan" — kenapa? "Karena alatnya tidak menyediakan" — kenapa? "Karena saat alat itu dipilih, persetujuan belum jadi kebijakan."

Berhenti di lapis mana pun boleh, asal kamu sadar sedang berhenti di lapis mana, dan saranmu ditujukan ke lapis itu.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Audit tata kelola TI: COBIT & tingkat kematangan
# ============================================

# --------------------------------------------
# 1. Tata kelola bukan manajemen
# --------------------------------------------
print("--- tata kelola vs manajemen TI ---")
BEDA = [
    ("Pertanyaan",  "apakah kita melakukan hal yang BENAR",
     "apakah kita melakukannya dengan BENAR"),
    ("Siapa",       "dewan / pimpinan puncak", "manajer TI"),
    ("Keluaran",    "arah, kewenangan, batas", "rencana, jadwal, laporan"),
    ("Ukuran",      "nilai bagi organisasi",   "biaya, waktu, mutu"),
]
for hal, tk, mj in BEDA:
    print("  " + hal)
    print("      tata kelola : " + tk)
    print("      manajemen   : " + mj)
print("")
print("  Yang diaudit di sini tata kelolanya: apakah keputusan")
print("  TI diambil oleh yang berwenang, dengan pertimbangan yang")
print("  tercatat, dan diawasi hasilnya. Bukan apakah proyeknya")
print("  selesai tepat waktu -- itu urusan manajemen.")

# --------------------------------------------
# 2. Lima area tata kelola yang lazim diaudit
# --------------------------------------------
print("")
print("--- lima area ---")
AREA = [
    ("Penyelarasan strategis", "TI mendukung tujuan organisasi?"),
    ("Penyampaian nilai",      "investasi TI menghasilkan manfaat?"),
    ("Manajemen sumber daya",  "orang, data, infrastruktur cukup?"),
    ("Manajemen risiko",       "risiko TI dikenali & ditangani?"),
    ("Pengukuran kinerja",     "hasilnya diukur & dilaporkan?"),
]
for a, b in AREA:
    print("  " + a.ljust(26) + b)
print("")
print("  Perhatikan area kedua. Ia yang paling sering kosong:")
print("  organisasi bisa menunjukkan proyek selesai, tapi tidak")
print("  bisa menunjukkan manfaat yang dijanjikannya tercapai.")

# --------------------------------------------
# 3. Tingkat kematangan
# --------------------------------------------
print("")
print("--- skala kematangan 0-5 ---")
TINGKAT = [
    (0, "Tidak ada",     "prosesnya tidak dikenali sama sekali"),
    (1, "Ad hoc",        "ada, tapi tergantung orangnya"),
    (2, "Berulang",      "polanya sama, belum tertulis"),
    (3, "Baku",          "tertulis, dilatihkan, dipatuhi"),
    (4, "Terukur",       "diukur dengan angka, dipantau"),
    (5, "Dioptimalkan",  "diperbaiki terus dari hasil ukurannya"),
]
for n, nama, arti in TINGKAT:
    print("  " + str(n) + "  " + nama.ljust(15) + arti)
print("")
print("  Batas yang paling menentukan antara 2 dan 3: dari")
print("  'kebiasaan yang sama' menjadi 'aturan tertulis'.")
print("  Di bawah 3, proses hilang begitu orangnya pindah.")

# --------------------------------------------
# 4. Menilai kematangan dan menghitung kesenjangan
# --------------------------------------------
print("")
print("--- penilaian: kondisi sekarang vs yang diharapkan ---")
# (proses, sekarang, harapan, bobot kepentingan)
PROSES = [
    ("Manajemen perubahan program",   1.8, 4.0, 5),
    ("Manajemen hak akses",           2.4, 4.0, 5),
    ("Pencadangan & pemulihan",       2.0, 4.0, 4),
    ("Manajemen insiden",             1.2, 3.0, 3),
    ("Manajemen kapasitas",           1.0, 3.0, 2),
    ("Manajemen vendor",              2.6, 3.0, 3),
    ("Pengukuran kinerja TI",         0.8, 3.0, 4),
]
print("  " + "proses".ljust(30) + "kini".rjust(6) + "target".rjust(8)
      + "gap".rjust(6) + "bobot".rjust(7) + "  prioritas")
baris = []
for nama, kini, target, bobot in PROSES:
    gap = target - kini
    skor = gap * bobot
    baris.append((skor, nama, kini, target, gap, bobot))
for skor, nama, kini, target, gap, bobot in sorted(baris, reverse=True):
    print("  " + nama.ljust(30) + ("%.1f" % kini).rjust(6)
          + ("%.1f" % target).rjust(8) + ("%.1f" % gap).rjust(6)
          + str(bobot).rjust(7) + ("%9.1f" % skor))
rata_kini = sum(p[1] for p in PROSES) / len(PROSES)
rata_target = sum(p[2] for p in PROSES) / len(PROSES)
print("")
print("  rata-rata kematangan sekarang : " + ("%.2f" % rata_kini))
print("  rata-rata yang diharapkan     : " + ("%.2f" % rata_target))
print("")
# bandingkan dua proses yang GAP-nya sama tapi peringkatnya jauh
sama_gap = {}
for nama, kini, target, bobot in PROSES:
    sama_gap.setdefault(round(target - kini, 1), []).append((nama, bobot))
# pilih pasangan bergap sama yang SELISIH BOBOTNYA paling besar,
# supaya perbandingannya benar-benar menunjukkan poinnya
calon = [(g, v) for g, v in sama_gap.items() if len(v) > 1]
gap_sama, dua = max(calon,
    key=lambda x: max(b for _, b in x[1]) / min(b for _, b in x[1]))
tinggi = max(dua, key=lambda x: x[1])
rendah = min(dua, key=lambda x: x[1])
print("  Perhatikan dua proses yang gap-nya SAMA PERSIS ("
      + ("%.1f" % gap_sama) + "):")
print("    " + tinggi[0] + "  bobot " + str(tinggi[1])
      + "  -> prioritas " + ("%.1f" % (gap_sama * tinggi[1])))
print("    " + rendah[0] + "  bobot " + str(rendah[1])
      + "  -> prioritas " + ("%.1f" % (gap_sama * rendah[1])))
print("")
print("  Keduanya sama-sama tertinggal " + ("%.1f" % gap_sama)
      + " tingkat, tetapi yang satu")
print("  " + ("%.1f" % (tinggi[1] / rendah[1])).rstrip('0').rstrip('.')
      + " kali lebih penting. Mengurutkan hanya dari gap akan")
print("  menaruh keduanya sederajat -- dan perhatian terserap ke")
print("  proses yang tertinggal jauh tapi tidak kritis.")

# --------------------------------------------
# 5. Kenapa target 5 hampir selalu salah
# --------------------------------------------
print("")
print("--- kenapa tidak semua proses ditargetkan 5 ---")
BIAYA = [(1, 1), (2, 3), (3, 8), (4, 20), (5, 50)]
print("  " + "tingkat".rjust(8) + "biaya relatif".rjust(15)
      + "  tambahan dari tingkat sebelumnya")
sebelum = None
for t, b in BIAYA:
    tambah = "-" if sebelum is None else ("+" + str(b - sebelum))
    print("  " + str(t).rjust(8) + str(b).rjust(15) + "  " + tambah)
    sebelum = b
print("")
print("  Biayanya naik jauh lebih cepat daripada tingkatnya.")
print("  Naik dari 4 ke 5 memakan biaya lebih besar daripada")
print("  seluruh perjalanan dari 1 ke 4.")
print("")
print("  Karena itu targetnya ditetapkan per proses, sesuai")
print("  seberapa kritis ia -- bukan diseragamkan. Proses yang")
print("  jarang dipakai dan risikonya kecil cukup di tingkat 2.")

# --------------------------------------------
# 6. IT Balanced Scorecard
# --------------------------------------------
print("")
print("--- IT Balanced Scorecard: empat sudut pandang ---")
BSC = [
    ("Kontribusi organisasi", "manfaat bisnis dari TI",
     "penghematan, pendapatan baru"),
    ("Orientasi pengguna",    "kepuasan pemakai",
     "waktu tanggap keluhan, kepuasan"),
    ("Keunggulan operasional","efisiensi penyelenggaraan",
     "ketersediaan sistem, insiden"),
    ("Orientasi masa depan",  "kesiapan ke depan",
     "pelatihan, pembaruan teknologi"),
]
for nama, apa, ukur in BSC:
    print("  " + nama.ljust(26) + apa)
    print("      contoh ukuran: " + ukur)
print("")
print("  Gunanya menghindari penilaian yang cuma satu sisi.")
print("  Departemen TI bisa sangat efisien secara operasional")
print("  dan sama sekali tidak menyumbang apa pun ke tujuan")
print("  organisasi -- dan tanpa keempat sudut ini, hal itu")
print("  tidak akan pernah terlihat di laporan.")

# --------------------------------------------
# 7. Temuan audit: bentuk yang bisa ditindaklanjuti
# --------------------------------------------
print("")
print("--- anatomi temuan audit yang baik ---")
BAGIAN = [
    ("Kriteria",  "apa yang SEHARUSNYA",
     "setiap perubahan program disetujui tertulis"),
    ("Kondisi",   "apa yang DITEMUKAN",
     "12 dari 40 perubahan tanpa persetujuan"),
    ("Sebab",     "KENAPA terjadi",
     "tidak ada alur persetujuan di alat penyebaran"),
    ("Akibat",    "APA risikonya",
     "kode bisa masuk produksi tanpa diperiksa"),
    ("Saran",     "APA yang diusulkan",
     "wajibkan persetujuan di alat, bukan di prosedur"),
]
for nama, arti, contoh in BAGIAN:
    print("  " + nama.ljust(11) + arti)
    print("      " + contoh)
print("")
print("  Yang paling sering dilewatkan bagian SEBAB. Tanpa itu,")
print("  sarannya jadi 'harap lebih tertib' -- dan temuan yang")
print("  sama akan muncul lagi tahun depan.")
print("")
print("  Perhatikan juga saran di contoh: memindahkan kendali")
print("  dari PROSEDUR ke ALAT. Prosedur bergantung pada orang")
print("  mengingatnya; alat menegakkannya sendiri.")` },
  output: `--- tata kelola vs manajemen TI ---
  Pertanyaan
      tata kelola : apakah kita melakukan hal yang BENAR
      manajemen   : apakah kita melakukannya dengan BENAR
  Siapa
      tata kelola : dewan / pimpinan puncak
      manajemen   : manajer TI
  Keluaran
      tata kelola : arah, kewenangan, batas
      manajemen   : rencana, jadwal, laporan
  Ukuran
      tata kelola : nilai bagi organisasi
      manajemen   : biaya, waktu, mutu

  Yang diaudit di sini tata kelolanya: apakah keputusan
  TI diambil oleh yang berwenang, dengan pertimbangan yang
  tercatat, dan diawasi hasilnya. Bukan apakah proyeknya
  selesai tepat waktu -- itu urusan manajemen.

--- lima area ---
  Penyelarasan strategis    TI mendukung tujuan organisasi?
  Penyampaian nilai         investasi TI menghasilkan manfaat?
  Manajemen sumber daya     orang, data, infrastruktur cukup?
  Manajemen risiko          risiko TI dikenali & ditangani?
  Pengukuran kinerja        hasilnya diukur & dilaporkan?

  Perhatikan area kedua. Ia yang paling sering kosong:
  organisasi bisa menunjukkan proyek selesai, tapi tidak
  bisa menunjukkan manfaat yang dijanjikannya tercapai.

--- skala kematangan 0-5 ---
  0  Tidak ada      prosesnya tidak dikenali sama sekali
  1  Ad hoc         ada, tapi tergantung orangnya
  2  Berulang       polanya sama, belum tertulis
  3  Baku           tertulis, dilatihkan, dipatuhi
  4  Terukur        diukur dengan angka, dipantau
  5  Dioptimalkan   diperbaiki terus dari hasil ukurannya

  Batas yang paling menentukan antara 2 dan 3: dari
  'kebiasaan yang sama' menjadi 'aturan tertulis'.
  Di bawah 3, proses hilang begitu orangnya pindah.

--- penilaian: kondisi sekarang vs yang diharapkan ---
  proses                          kini  target   gap  bobot  prioritas
  Manajemen perubahan program      1.8     4.0   2.2      5     11.0
  Pengukuran kinerja TI            0.8     3.0   2.2      4      8.8
  Pencadangan & pemulihan          2.0     4.0   2.0      4      8.0
  Manajemen hak akses              2.4     4.0   1.6      5      8.0
  Manajemen insiden                1.2     3.0   1.8      3      5.4
  Manajemen kapasitas              1.0     3.0   2.0      2      4.0
  Manajemen vendor                 2.6     3.0   0.4      3      1.2

  rata-rata kematangan sekarang : 1.69
  rata-rata yang diharapkan     : 3.43

  Perhatikan dua proses yang gap-nya SAMA PERSIS (2.0):
    Pencadangan & pemulihan  bobot 4  -> prioritas 8.0
    Manajemen kapasitas  bobot 2  -> prioritas 4.0

  Keduanya sama-sama tertinggal 2.0 tingkat, tetapi yang satu
  2 kali lebih penting. Mengurutkan hanya dari gap akan
  menaruh keduanya sederajat -- dan perhatian terserap ke
  proses yang tertinggal jauh tapi tidak kritis.

--- kenapa tidak semua proses ditargetkan 5 ---
   tingkat  biaya relatif  tambahan dari tingkat sebelumnya
         1              1  -
         2              3  +2
         3              8  +5
         4             20  +12
         5             50  +30

  Biayanya naik jauh lebih cepat daripada tingkatnya.
  Naik dari 4 ke 5 memakan biaya lebih besar daripada
  seluruh perjalanan dari 1 ke 4.

  Karena itu targetnya ditetapkan per proses, sesuai
  seberapa kritis ia -- bukan diseragamkan. Proses yang
  jarang dipakai dan risikonya kecil cukup di tingkat 2.

--- IT Balanced Scorecard: empat sudut pandang ---
  Kontribusi organisasi     manfaat bisnis dari TI
      contoh ukuran: penghematan, pendapatan baru
  Orientasi pengguna        kepuasan pemakai
      contoh ukuran: waktu tanggap keluhan, kepuasan
  Keunggulan operasional    efisiensi penyelenggaraan
      contoh ukuran: ketersediaan sistem, insiden
  Orientasi masa depan      kesiapan ke depan
      contoh ukuran: pelatihan, pembaruan teknologi

  Gunanya menghindari penilaian yang cuma satu sisi.
  Departemen TI bisa sangat efisien secara operasional
  dan sama sekali tidak menyumbang apa pun ke tujuan
  organisasi -- dan tanpa keempat sudut ini, hal itu
  tidak akan pernah terlihat di laporan.

--- anatomi temuan audit yang baik ---
  Kriteria   apa yang SEHARUSNYA
      setiap perubahan program disetujui tertulis
  Kondisi    apa yang DITEMUKAN
      12 dari 40 perubahan tanpa persetujuan
  Sebab      KENAPA terjadi
      tidak ada alur persetujuan di alat penyebaran
  Akibat     APA risikonya
      kode bisa masuk produksi tanpa diperiksa
  Saran      APA yang diusulkan
      wajibkan persetujuan di alat, bukan di prosedur

  Yang paling sering dilewatkan bagian SEBAB. Tanpa itu,
  sarannya jadi 'harap lebih tertib' -- dan temuan yang
  sama akan muncul lagi tahun depan.

  Perhatikan juga saran di contoh: memindahkan kendali
  dari PROSEDUR ke ALAT. Prosedur bergantung pada orang
  mengingatnya; alat menegakkannya sendiri.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Hitung kesenjangan tiap proses', waktu: 'O(n)', memori: 'n = jumlah proses dinilai' },
      { operasi: 'Hitung prioritas gap x bobot', waktu: 'O(n)', memori: 'satu perkalian per proses' },
      { operasi: 'Urutkan daftar prioritas', waktu: 'O(n log n)', memori: 'n biasanya di bawah lima puluh' },
      { operasi: 'Cari pasangan bergap sama', waktu: 'O(n)', memori: 'kelompokkan dengan tabel hash' },
      { operasi: 'Kumpulkan bukti tiap proses', waktu: 'O(n x b)', memori: 'b = bukti per proses, ini bagian mahalnya' }
    ],
    intuisi: `Seluruh hitungan di sini sepele: \`n\` jarang lebih dari lima puluh proses, jadi \`O(n log n)\` berarti selesai seketika bahkan di spreadsheet.

Yang mahal baris terakhir, dan biayanya bukan komputasi melainkan **wawancara dan penelusuran dokumen**. Satu proses butuh berjam-jam untuk dinilai dengan bukti yang layak.

Itu sebabnya memilih lima proses yang tepat jauh lebih baik daripada menilai tiga puluh proses secara dangkal — dan itu juga sebabnya bagian tersulit dari penilaian kematangan bukan menghitung, melainkan **memutuskan apa yang tidak dinilai**.`
  },

  proyek: [
    {
      nama: 'Analisis pelaksanaan audit pada sebuah tugas akhir (tugas kelompok)',
      isi: `Kelompok menilai sebuah tugas akhir audit keamanan SI terhadap tujuh langkah Performing the Audit, dan menemukan pembulatan tingkat kematangan yang tidak konsisten: 3,9 dibaca level 3 dan 4,42 dibaca level 4, keduanya dibulatkan ke bawah, tetapi 4,8 dibaca level 5, dibulatkan ke atas. Aturan pembulatan yang tidak ditulis di awal membuat dua penilai bisa sampai ke level yang berbeda dari angka yang sama.`
    },
    {
      nama: 'Rencana audit Indeks KAMI 5.0 (tugas kelompok)',
      isi: `Selain skor total, Indeks KAMI menampilkan tingkat kematangan per area, dari Tingkat I (kondisi awal) sampai Tingkat V (optimal), dengan tingkat antara seperti II+ dan III+. Rencana kelompok mencatat bahwa Tingkat III+ adalah batas minimum kesiapan untuk sertifikasi ISO/IEC 27001, sehingga jarak tiap area ke III+ bisa langsung dipakai sebagai daftar prioritas.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mengurutkan prioritas perbaikan dari besarnya kesenjangan saja.',
      kenapa: 'Kesenjangan hanya mengukur seberapa jauh tertinggal, bukan seberapa penting prosesnya. Dua proses dengan kesenjangan sama bisa berbeda jauh akibat kegagalannya, dan karena organisasi hanya sanggup mengerjakan beberapa teratas, urutan yang salah menentukan pekerjaan yang salah yang benar-benar dikerjakan.',
      benar: 'Beri bobot kepentingan pada tiap proses lalu urutkan dari hasil kali kesenjangan dengan bobot, dan tulis alasan tiap bobot.'
    },
    {
      salah: 'Menargetkan seluruh proses pada tingkat kematangan tertinggi.',
      kenapa: 'Biaya kematangan naik jauh lebih cepat daripada tingkatnya, sehingga kenaikan dari tingkat empat ke lima lebih mahal daripada seluruh perjalanan dari satu ke empat. Target yang diseragamkan menunjukkan biayanya belum dipertimbangkan, dan rencana yang mustahil dijalankan tidak akan dijalankan sama sekali.',
      benar: 'Tetapkan target per proses sesuai seberapa kritis ia, dan sertakan alasan singkat untuk tiap target.'
    },
    {
      salah: 'Menilai tingkat kematangan hanya dari jawaban kuesioner.',
      kenapa: 'Kuesioner mengukur persepsi responden tentang prosesnya, bukan keadaan prosesnya. Untuk tingkat tiga ke atas dibutuhkan bukti berupa dokumen prosedur, catatan pelatihan, dan angka yang dipantau, dan tanpa bukti itu nilainya tidak bisa dipertanggungjawabkan.',
      benar: 'Minta bukti untuk setiap nilai tiga ke atas, dan turunkan nilainya bila prosedurnya tidak bisa ditunjukkan.'
    },
    {
      salah: 'Menulis temuan tanpa bagian sebab.',
      kenapa: 'Tanpa sebab, saran yang keluar hanya mengulang kriteria yang sudah dilanggar dalam bentuk imbauan. Tidak ada yang berubah pada penyebabnya, sehingga temuan yang sama muncul lagi pada periode berikutnya.',
      benar: 'Tulis sebab yang menjelaskan kenapa kondisi itu bisa terjadi, lalu arahkan saran ke sebab tersebut, bukan ke kondisinya.'
    },
    {
      salah: 'Menyusun saran berbentuk kebijakan atau imbauan agar lebih tertib.',
      kenapa: 'Kendali yang bersandar pada prosedur bergantung pada orang mengingat, memahami, dan memilih mematuhinya, dan ketiganya gagal secara berkala terutama saat terburu-buru. Kendali yang ditanam di alat menegakkan dirinya sendiri setiap kali tanpa kecuali.',
      benar: 'Rumuskan saran sebagai perubahan pada alat atau alur kerja sehingga jalan yang salah tidak bisa ditempuh.'
    },
    {
      salah: 'Menyimpulkan tata kelola TI baik karena proyeknya selesai tepat waktu dan sesuai anggaran.',
      kenapa: 'Ketepatan waktu dan anggaran adalah ukuran manajemen, yang menjawab apakah pekerjaan dilakukan dengan benar. Tata kelola menjawab apakah pekerjaan itu yang benar untuk dikerjakan, sehingga proyek yang sempurna pelaksanaannya tetap bisa merupakan kegagalan tata kelola.',
      benar: 'Nilai apakah keputusan diambil oleh yang berwenang dengan pertimbangan tercatat, dan apakah manfaat yang dijanjikan diukur setelah proyek selesai.'
    },
    {
      salah: 'Menilai kinerja TI hanya dari ketersediaan sistem dan jumlah insiden.',
      kenapa: 'Ukuran itu semuanya berada pada satu sudut, yaitu keunggulan operasional. Departemen TI bisa sangat baik pada sudut tersebut dan sama sekali tidak menyumbang pada tujuan organisasi, dan tanpa sudut lain hal itu tidak akan pernah terlihat di laporan.',
      benar: 'Cari satu ukuran nyata pada tiap sudut IT Balanced Scorecard, terutama sudut kontribusi bagi organisasi.'
    }
  ],

  analogi: `Bayangkan **rumah sakit** yang sedang dinilai kesiapannya.

Penilai datang dan memeriksa banyak hal. Dua temuan yang keluar:

- **Ruang tunggu** kotor dan tidak nyaman. Kondisinya jauh di bawah standar — tertinggal sangat jauh.
- **Prosedur cuci tangan** dijalankan, tetapi tidak seragam. Sebagian perawat memakai cara yang benar, sebagian tidak. Tertinggal sedikit dari standar.

Kalau daftarnya diurutkan dari **seberapa jauh tertinggal**, ruang tunggu ada di atas.

Sekarang tanyakan: kalau rumah sakit ini cuma sanggup memperbaiki satu hal tahun ini, mana yang harus dikerjakan?

Ruang tunggu yang kotor membuat orang tidak nyaman. Cuci tangan yang tidak seragam **menularkan infeksi**.

Kesenjangannya kecil. Bobotnya besar. Dan hasil kalinya yang menentukan.

Sekarang soal target.

Ruang tunggu bisa dibuat sangat baik — pendingin, kursi empuk, layar informasi, petugas yang menyapa. Itu tingkat 5.

Tapi berapa harganya, dan berapa nyawa yang diselamatkannya?

Untuk ruang tunggu, **tingkat 2 sudah cukup**: bersih, kursinya cukup, ada penunjuk arah. Untuk sterilisasi alat bedah, tidak ada tingkat yang cukup selain yang tertinggi.

Rumah sakit yang menargetkan seluruh bagiannya di tingkat 5 tidak sedang bercita-cita tinggi. Ia sedang **belum memutuskan apa yang penting** — dan ketika anggarannya habis di tengah jalan, yang tersisa adalah ruang tunggu yang bagus dan ruang operasi yang belum selesai dibenahi.

Terakhir, soal temuan.

Penilai menulis: *"prosedur cuci tangan tidak dipatuhi seragam. Saran: agar seluruh petugas mematuhi prosedur cuci tangan."*

Setahun kemudian, temuan yang sama muncul lagi.

Karena tidak ada yang pernah bertanya **kenapa**. Dan kalau ditanya, jawabannya mungkin: wastafelnya cuma dua untuk satu lantai, letaknya di ujung koridor, dan sabunnya sering habis.

Petugasnya bukan tidak mau. **Alatnya yang membuat cara yang benar jadi mahal.**

Saran yang mengubah keadaan bukan "harap patuhi prosedur". Ia: **pasang dispenser di setiap pintu kamar.**

Sesudah itu, cara yang benar jadi lebih mudah daripada cara yang salah — dan kepatuhannya naik tanpa satu pun imbauan.`,

  latihan: [
    'Untuk satu organisasi nyata, tentukan tiga keputusan yang termasuk tata kelola dan tiga yang termasuk manajemen, lalu jelaskan pembedanya.',
    'Pilih tujuh proses TI untuk dinilai, dan tulis alasan pemilihan tiap prosesnya.',
    'Nilai kematangan kini tiap proses, dan untuk setiap nilai tiga ke atas sebutkan bukti yang mendukungnya.',
    'Tetapkan target per proses dengan alasan, lalu jelaskan kenapa tidak ada yang kamu targetkan di tingkat lima.',
    'Beri bobot kepentingan tiap proses, lalu susun dua daftar prioritas: berdasarkan kesenjangan saja dan berdasarkan kesenjangan dikali bobot.',
    'Tunjukkan satu pasangan proses yang kesenjangannya sama tetapi prioritasnya berbeda jauh, dan jelaskan akibat praktisnya.',
    'Jelaskan kenapa batas antara tingkat dua dan tiga paling menentukan, dengan alasan bukan definisi.',
    'Cari satu ukuran nyata untuk tiap sudut IT Balanced Scorecard pada organisasi yang kamu nilai, lalu tunjukkan sudut mana yang paling sulit diisi.',
    'Tulis tiga temuan lengkap lima bagian, lalu uji tiap bagian sebab dengan menanyakan kenapa sekali lagi.',
    'Ubah tiga saran berbentuk imbauan menjadi saran yang memindahkan kendali ke alat, dan bandingkan kemungkinan keberhasilannya.'
  ],
  kunci: [
    {
      petunjuk: 'Yang satu memutuskan **apa** dan **kenapa**. Yang satu lagi memutuskan **bagaimana** dan **kapan**.',
      jawab: `**Contoh, sebuah fakultas:**

| Tata kelola | Manajemen |
|---|---|
| Menetapkan bahwa data mahasiswa tidak boleh disimpan di layanan luar tanpa izin dekan | Memilih produk enkripsi untuk laptop staf |
| Memutuskan satu sistem akademik dipakai semua program studi | Menjadwalkan pemindahan data setiap program studi |
| Menetapkan siapa yang berwenang menyetujui anggaran TI di atas Rp50 juta | Menyusun anggaran perawatan tahun depan |

**Pembedanya bukan jabatannya**, melainkan pertanyaannya. Keputusan di kiri menjawab "apakah ini hal yang benar, dan siapa yang berhak memutuskan?". Keputusan di kanan menjawab "bagaimana menjalankannya dengan baik?".

Kepala TI yang memutuskan sendiri untuk mengganti sistem akademik mungkin mengambil keputusan yang bagus, tetapi tata kelolanya gagal: itu bukan wewenangnya.`
    },
    {
      petunjuk: 'Pilih menurut akibat kalau gagal, bukan menurut mudahnya dinilai.',
      jawab: `| Proses | Alasan dipilih |
|---|---|
| Hak akses | menyentuh data semua orang; paling sering bermasalah |
| Pencadangan dan pemulihan | kalau gagal, tidak ada yang bisa diperbaiki |
| Perubahan program | sumber sebagian besar gangguan |
| Penanganan gangguan | langsung dirasakan pengguna |
| Pengelolaan penyedia | sebagian data ada di tangan mereka |
| Pengukuran kinerja | tanpa ini, perbaikan yang lain tidak bisa dibuktikan |
| Kelangsungan layanan | pengisian rencana studi hanya terjadi dua kali setahun |

**Yang sengaja tidak dipilih:** pengelolaan inventaris komputer. Penting, tetapi kegagalannya jarang menghentikan layanan. Tulis juga yang tidak dipilih beserta alasannya, supaya pembaca tahu itu keputusan, bukan kelupaan.

Tujuh proses dengan bukti lebih berguna daripada 40 proses yang dinilai lewat kuesioner.`
    },
    {
      petunjuk: 'Tingkat 3 berarti tertulis, dilatihkan, dan dipatuhi. Bukti apa yang menunjukkan **ketiganya**?',
      jawab: `| Proses | Kini | Bukti |
|---|---|---|
| Hak akses | 2 | polanya sama, tetapi tidak ada prosedur tertulis |
| Pencadangan | 3 | dokumen prosedur bertanggal, daftar hadir pelatihan, log 30 hari berturut-turut |
| Perubahan program | 1 | setiap orang punya cara sendiri |
| Penanganan gangguan | 3 | prosedur, 45 tiket dengan kategori yang konsisten, notulen evaluasi bulanan |
| Pengelolaan penyedia | 2 | kontrak ada, evaluasinya tidak |
| Pengukuran kinerja | 1 | dihitung kalau diminta |
| Kelangsungan layanan | 1 | tidak ada rencana tertulis |

**Aturan yang menjaga nilainya jujur:** kalau buktinya hanya dokumen, nilainya **2**, bukan 3. Dokumen membuktikan bahwa aturannya ditulis. Yang membuktikan dipatuhi adalah jejak pelaksanaannya.

Kalau kamu ragu antara dua nilai, tulis yang lebih rendah dan sebutkan bukti apa yang kurang.`
    },
    {
      petunjuk: 'Apa akibatnya kalau proses ini hanya "cukup baik"?',
      jawab: `| Proses | Kini | Target | Alasan |
|---|---|---|---|
| Hak akses | 2 | 4 | harus bisa dibuktikan setiap saat, dengan angka |
| Pencadangan | 3 | 4 | keberhasilan pemulihannya harus diukur |
| Perubahan program | 1 | 3 | cukup baku dan dipatuhi |
| Penanganan gangguan | 3 | 3 | sudah memadai, dipertahankan |
| Pengelolaan penyedia | 2 | 3 | hanya tiga penyedia |
| Pengukuran kinerja | 1 | 3 | dasar untuk memperbaiki yang lain |
| Kelangsungan layanan | 1 | 3 | dipakai dua kali setahun |

**Kenapa tidak ada yang 5:** biaya dari 4 ke 5 lebih besar daripada seluruh biaya dari 1 ke 4, dan tambahan manfaatnya kecil untuk organisasi seukuran ini. Tingkat 5 berarti punya orang yang pekerjaannya terus-menerus memperbaiki proses itu.

Target yang sama dengan kondisi kini, seperti penanganan gangguan, adalah keputusan yang sah.`
    },
    {
      petunjuk: 'Urutkan dua kali, lalu lihat siapa yang berpindah tempat.',
      bahasa: 'python',
      kode: `P = {"hak akses": (2, 4, 5), "pencadangan": (3, 4, 5), "perubahan program": (1, 3, 4), "penanganan gangguan": (3, 3, 3), "penyedia": (2, 3, 2), "pengukuran kinerja": (1, 3, 2), "kelangsungan": (1, 3, 4)}
gap = {n: t - k for n, (k, t, _) in P.items()}
kali = {n: gap[n] * P[n][2] for n in P}
A = sorted(P, key=lambda n: -gap[n]); B = sorted(P, key=lambda n: -kali[n])
print("no  gap saja                   gap x bobot")
for i, (a, b) in enumerate(zip(A, B), 1):
    print(f"{i:>2}  {a:<21}{gap[a]:>3}   {b:<21}{kali[b]:>3}")`,
      keluaran: `no  gap saja                   gap x bobot
 1  hak akses              2   hak akses             10
 2  perubahan program      2   perubahan program      8
 3  pengukuran kinerja     2   kelangsungan           8
 4  kelangsungan           2   pencadangan            5
 5  pencadangan            1   pengukuran kinerja     4
 6  penyedia               1   penyedia               2
 7  penanganan gangguan    0   penanganan gangguan    0`,
      catatan: `**Yang paling berpindah:** pengukuran kinerja turun dari urutan 3 ke 5. Ia dilewati pencadangan, yang kesenjangannya hanya setengahnya.

Daftar kiri menjawab "mana yang paling tertinggal". Daftar kanan menjawab "mana yang paling perlu dikerjakan". Kalau tertulis hanya satu di laporan, tulis yang kanan, dan sertakan kolom bobotnya supaya bisa diperdebatkan.`
    },
    {
      petunjuk: 'Cari dua proses dengan gap yang sama di daftar no. 5.',
      jawab: `**Hak akses** dan **pengukuran kinerja** sama-sama tertinggal 2 tingkat.

| | Gap | Bobot | Prioritas |
|---|---|---|---|
| Hak akses | 2 | 5 | **10** |
| Pengukuran kinerja | 2 | 2 | **4** |

**Akibat praktisnya:** kalau hanya melihat gap, keduanya mendapat perhatian yang sama. Dengan satu orang dan satu semester, ada kemungkinan tim memilih pengukuran kinerja karena lebih mudah: tinggal membuat dasbor.

Selama semester itu, akun mantan pegawai tetap aktif. Kalau terjadi kebocoran, laporan menunjukkan bahwa organisasinya **tahu** tentang masalahnya dan mengerjakan yang lain lebih dulu.`
    },
    {
      petunjuk: 'Apa yang tersisa kalau orang yang mengerjakannya pindah besok?',
      jawab: `**Karena di situlah pengetahuannya berpindah dari orang ke organisasi.**

Di tingkat 2, prosesnya bisa berjalan baik sekali. Tetapi ia berjalan baik **karena orangnya**. Kalau orang itu pindah, tidak ada yang tertinggal selain kebiasaan yang setengah diingat orang lain. Tingkatnya bisa jatuh dari 2 ke 1 dalam sehari, tanpa ada keputusan apa pun.

Di tingkat 3, penggantinya bisa membaca, dilatih, dan menghasilkan kerja yang sama.

**Akibat lainnya:** semua tingkat di atasnya bergantung pada batas ini. Kamu tidak bisa mengukur kepatuhan (tingkat 4) terhadap aturan yang tidak pernah ditulis, dan tidak bisa memperbaiki (tingkat 5) hal yang tidak pernah diukur.

Batas-batas lainnya adalah peningkatan. Batas ini adalah **ketahanan**.`
    },
    {
      petunjuk: 'Untuk setiap sudut, cari angka yang sudah tercatat, bukan yang harus dibuat dulu.',
      jawab: `| Sudut | Ukuran | Sumbernya |
|---|---|---|
| Kontribusi organisasi | lama rata-rata dari pengajuan surat sampai terbit | cap waktu di sistem surat |
| Orientasi pengguna | jam rata-rata sampai tiket dijawab | sistem tiket |
| Keunggulan operasional | persentase waktu sistem hidup selama sebulan | alat pemantau |
| Orientasi masa depan | jumlah staf TI yang menguasai sistem inti | tidak tercatat, harus ditanyakan |

**Yang paling sulit biasanya kontribusi organisasi.** Tiga sudut lain mengukur pekerjaan bagian TI sendiri, jadi datanya ada di tangan mereka. Sudut pertama mengukur **perubahan di bagian lain**, dan keadaan sebelum sistemnya dipasang jarang dicatat.

Contohnya, tidak ada yang tahu berapa lama surat terbit **sebelum** ada sistem. Tanpa angka awal itu, manfaatnya tidak bisa dibuktikan. Saran yang berguna: catat angka awalnya **sebelum** proyek berikutnya dimulai.`
    },
    {
      petunjuk: 'Tulis kriteria, kondisi (dengan angka), sebab, akibat, saran. Lalu tanyakan "kenapa?" pada bagian sebab.',
      jawab: `| | Temuan 1 | Temuan 2 | Temuan 3 |
|---|---|---|---|
| **Kriteria** | perubahan program disetujui tertulis | kinerja dilaporkan tiap semester | penyedia dievaluasi tiap tahun |
| **Kondisi** | 9 dari 25 perubahan tanpa persetujuan | laporan terakhir 3 semester lalu | 0 dari 3 penyedia pernah dievaluasi |
| **Sebab** | alat pemasangannya tidak meminta persetujuan | datanya dikumpulkan dengan tangan dari 4 sistem | tidak ada pemilik kontrak yang ditunjuk |
| **Akibat** | kesalahan masuk tanpa ada yang memeriksa | pimpinan memutuskan anggaran tanpa data | penurunan layanan tidak bisa ditagih |
| **Saran** | alat menolak pemasangan tanpa persetujuan kedua | pengumpulan data dijadwalkan otomatis | tetapkan satu pemilik per kontrak |

**Uji sebabnya:**

- *Kenapa alatnya tidak meminta persetujuan?* Fiturnya ada, tetapi tidak dinyalakan. Sebabnya sudah cukup dalam, karena sarannya langsung bisa dikerjakan.
- *Kenapa dikumpulkan dengan tangan?* Karena keempat sistemnya tidak punya ekspor. Mungkin sarannya perlu ditambah.
- *Kenapa tidak ada pemilik kontrak?* Karena pengadaannya dilakukan bagian lain. Ini mengubah sarannya: bagian pengadaan harus dilibatkan.

Berhenti bertanya kalau jawabannya sudah menunjuk ke sesuatu yang bisa diubah.`
    },
    {
      petunjuk: 'Ganti "harap" dan "agar lebih" dengan sesuatu yang dilakukan alatnya.',
      jawab: `| Imbauan | Dipindahkan ke alat | Kemungkinan berhasil |
|---|---|---|
| "Harap setiap perubahan disetujui dulu" | repositori menolak penggabungan tanpa persetujuan satu orang lain | hampir pasti; jalan lain ditutup |
| "Agar kata sandi diganti berkala" | aplikasi menolak kata sandi yang ada di daftar bocor, dan masuk dua langkah diwajibkan | tinggi; orang tidak perlu mengingat |
| "Mohon menonaktifkan akun pegawai yang keluar" | tanggal akhir kontrak di data kepegawaian menonaktifkan akunnya otomatis | tinggi, selama datanya benar |

**Kenapa imbauan sering gagal:** ia bergantung pada orang yang sibuk untuk mengingat, setiap kali, selamanya. Biasanya berhasil dua bulan, lalu kembali seperti semula, dan temuannya muncul lagi tahun depan.

**Batasnya:** alat hanya menegakkan aturan yang bisa ditulis. Ia bisa memastikan **ada** persetujuan, tetapi tidak bisa memastikan orangnya benar-benar membaca. Alat juga harus punya jalan darurat yang tercatat, karena tanpa itu orang akan mencari cara melewatinya.`
    }
  ]
});


TOPICS.push({
  id: 'audit-caat',
  judul: 'Teknik Audit Berbantuan Komputer (CAAT)',
  kategori: 'audit',
  tag: ['CAAT', 'uji duplikasi', 'pemecahan transaksi', 'hukum Benford', 'analisis data', 'pemantauan berkelanjutan'],
  ringkas: 'Uji Benford menandai digit 4 kelebihan 10 poin persen — 632 transaksi mengendap tepat di bawah ambang.',

  fungsi: `**Memeriksa seluruh populasi transaksi dengan kode, bukan sampelnya dengan tangan.**

Terpakai di:

- **Audit nyata** — ini bagian audit SI yang paling banyak memakai keterampilan pemrograman, dan yang paling membedakan auditor berlatar informatika dari yang tidak
- **Analisis data transaksi** di luar konteks audit: mencari duplikat, pencilan, dan pola aneh di data apa pun
- **Tugas akhir** yang menganalisis data operasional suatu organisasi
- **Membangun pemantauan** yang berjalan sendiri tiap bulan, bukan pemeriksaan sekali jadi
- **Uji duplikasi dengan spreadsheet** — banyak silabus audit mengajarkannya lewat Excel; logikanya persis sama, cuma alatnya berbeda

Yang paling mengubah cara kerja: **begitu seluruh populasi bisa diperiksa, jenis temuannya berubah.** Sampel memberi taksiran; CAAT memberi **nomor transaksinya** — daftar baris yang bisa langsung ditelusuri.

Dan satu peringatan yang sama pentingnya: **hasil CAAT bukan kesimpulan.** Duplikat bisa saja pembayaran sah yang kebetulan sama, dan penyimpangan Benford bukan bukti kecurangan. Yang dihasilkan adalah daftar yang harus **ditanyakan**.`,
  feynman: {
    inti: `Bayangkan memeriksa **tumpukan 10.000 kuitansi**. Cara lama: ambil 60 lembar secara acak dan periksa dengan teliti. CAAT: masukkan semuanya ke komputer dan periksa **seluruhnya** dalam hitungan detik.

Pertanyaannya berubah. Bukan lagi "dari 60 lembar, berapa yang salah?", melainkan "kuitansi mana yang aneh?". Misalnya nomor yang muncul dua kali, atau banyak kuitansi bernilai tepat di bawah batas yang harus disetujui atasan.

**Uji Benford** memakai keanehan alam: pada banyak data keuangan, angka depan 1 muncul sekitar 30% dan angka 9 kurang dari 5%. Orang yang mengarang angka cenderung menyebarnya rata, sehingga polanya menyimpang. Penyimpangan bukan bukti kecurangan. Ia hanya menunjuk tempat yang layak diperiksa lebih dulu.

Dan pemeriksaan yang bisa diulang otomatis sebaiknya **dijadwalkan**, supaya keanehan tertangkap minggu ini, bukan saat audit tahun depan.`,
    istilah: [
      { awam: 'memeriksa seluruh tumpukan dengan komputer', teknis: 'CAAT, uji populasi penuh' },
      { awam: 'nomor yang muncul dua kali', teknis: 'uji duplikasi' },
      { awam: 'banyak nilai tepat di bawah batas persetujuan', teknis: 'uji ambang (threshold splitting)' },
      { awam: 'angka depan 1 lebih sering daripada 9', teknis: 'hukum Benford' },
      { awam: 'menunjuk tempat yang layak diperiksa', teknis: 'indikator, bukan bukti' },
      { awam: 'pemeriksaan yang berjalan sendiri setiap minggu', teknis: 'continuous auditing / monitoring' }
    ],
    uji: [
      'Kenapa memeriksa seluruh populasi tidak otomatis membuat sampling tidak berguna?',
      'Data apa yang tidak cocok diuji dengan Benford?',
      'Kenapa hasil uji Benford yang menyimpang belum boleh ditulis sebagai temuan kecurangan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu punya kumpulan skrip pendek yang menjalankan uji duplikasi, uji pemecahan di bawah ambang, dan uji Benford atas satu berkas data nyata, beserta pemahaman kapan tiap uji tidak berlaku.',
    alat: ['Satu berkas data transaksi (CSV atau Excel) — boleh data nyata yang kamu punya aksesnya, boleh data terbuka', 'Python dengan modul csv atau pandas', 'Spreadsheet untuk membandingkan hasilnya'],
    langkah: [
      { judul: 'Pahami dulu datanya sebelum mengujinya',
        isi: `Buka datanya, hitung jumlah barisnya, lihat rentang nilainya, dan cari tahu artinya tiap kolom.

Uji yang dijalankan pada kolom yang salah paham artinya menghasilkan temuan palsu yang meyakinkan — dan itu lebih berbahaya daripada tidak menguji sama sekali.` },
      { judul: 'Jalankan uji duplikasi dengan kunci yang ketat',
        isi: `Susun kunci gabungan dari beberapa kolom, misalnya vendor + nilai + tanggal, lalu kelompokkan.

Lalu perhatikan **jumlah kelompoknya**. Kalau ratusan, kuncimu terlalu longgar dan kamu sedang membanjiri dirimu sendiri dengan tabrakan kebetulan. Tambah kolom sampai daftarnya masuk akal untuk ditelusuri.` },
      { judul: 'Cari penumpukan di bawah ambang persetujuan',
        isi: `Cari tahu ambang persetujuan di organisasi itu, lalu hitung jumlah transaksi pada pita 95–100% ambang dan pada pita 100–105%.

Kalau nilainya wajar, kedua pita harus seimbang. **Penumpukan tepat di bawah** ambang adalah tanda klasik transaksi yang dipecah supaya tidak perlu persetujuan tingkat atas.` },
      { judul: 'Jalankan uji Benford, tapi periksa dulu kelayakannya',
        isi: `Sebelum menjalankan, pastikan datanya memenuhi syarat: **menyebar melintasi beberapa orde besaran** dan tumbuh alami.

Nomor urut, nilai berbatas sempit, dan harga yang ditetapkan **tidak berlaku**. Menjalankan Benford di luar syaratnya menghasilkan tuduhan palsu, dan itu kerusakan yang nyata bagi orang yang dituduh.` },
      { judul: 'Baca hasil Benford lewat digit yang menyimpang, bukan lewat kesan',
        isi: `Hitung selisih antara frekuensi nyata dan harapan untuk tiap digit, lalu cari yang **kelebihannya terbesar**.

Lalu telusuri: transaksi apa yang berdigit pertama itu? Kalau jawabannya mengelompok di satu rentang nilai atau satu vendor, kamu baru saja menemukan sesuatu yang layak ditanyakan.` },
      { judul: 'Ukur seberapa besar anomali yang bisa kamu deteksi',
        isi: `Ini langkah yang jarang dilakukan dan paling mendidik: sisipkan sendiri sejumlah baris anomali ke datamu, lalu jalankan ujinya.

Coba dengan 30 baris dari 5.000, lalu dengan 600. Yang pertama **tidak akan terlihat sama sekali**. Sekarang kamu tahu batas kemampuan ujimu — dan tahu bahwa hasil bersih bukan berarti tidak ada apa-apa.` },
      { judul: 'Tambahkan uji murah lainnya',
        isi: `Nilai bulat mencurigakan, transaksi di luar jam kerja, vendor tanpa NPWP atau beralamat sama dengan karyawan, nomor urut yang lompat, nilai negatif atau nol.

Masing-masing beberapa baris kode. Yang mahal bukan menulisnya, melainkan **memahami proses bisnisnya** cukup dalam untuk tahu uji mana yang berarti di sini.` },
      { judul: 'Jadikan pemantauan, bukan pemeriksaan sekali',
        isi: `Simpan skripmu, jalankan tiap bulan pada data terbaru, dan simpan hasilnya.

Keunggulan CAAT yang sesungguhnya bukan kecepatan sekali periksa, melainkan **biaya menjalankan ulang yang hampir nol**. Yang menarik justru perubahan antar periode.` }
    ],
    cek: [
      'Uji duplikasimu menghasilkan daftar yang jumlahnya masuk akal untuk ditelusuri satu per satu',
      'Kamu sudah memeriksa syarat kelayakan sebelum menjalankan uji Benford',
      'Kamu tahu berapa banyak anomali yang harus ada sebelum ujimu bisa mendeteksinya',
      'Setiap hasil ujimu kamu perlakukan sebagai daftar pertanyaan, bukan sebagai kesimpulan'
    ]
  },

  judulLogicSyntax: 'Bedah Kode — kunci uji duplikasi dan hukum Benford',

  konsep: `Sampling ada karena keterbatasan, bukan karena ia lebih baik. Auditor memeriksa 60 dari 120.000 transaksi karena memeriksa seluruhnya dengan tangan mustahil — bukan karena 60 sudah cukup menggambarkan.

Begitu pemeriksaannya bisa dijalankan dengan kode, keterbatasan itu hilang. Dan yang berubah bukan cuma kecepatannya:

| Hal | Sampel manual | CAAT |
|---|---|---|
| Cakupan | 60 dari 120.000 | 120.000 dari 120.000 |
| **Temuan** | taksiran | **daftar baris** yang bermasalah |
| Risiko | sampel bisa meleset | tidak ada risiko sampling |
| Tindak lanjut | perlu uji tambahan | langsung bisa ditelusuri |

Baris kedua yang paling penting. Sampel memberi **perkiraan** — "sekitar 200 transaksi bermasalah". CAAT memberi **nomornya** — transaksi 4471, 8802, 11934, dan seterusnya, yang besok pagi bisa ditanyakan ke orangnya.

Perubahan itu mengubah nasib laporannya. Taksiran memancing perdebatan tentang metodologi; daftar nomor memancing penjelasan.

**Uji duplikasi**

Uji paling sederhana dan paling sering berbuah: cari baris yang **kunci gabungannya sama persis**.

Kunci gabungan itu pilihan, dan pilihannya menentukan segalanya. Kunci vendor + nilai + tanggal terdengar ketat. Pada data 5.600 baris, ia bisa menghasilkan **184 kelompok** — jauh terlalu banyak untuk ditelusuri satu per satu.

Kenapa? Karena bila banyak transaksi berkumpul di sedikit nilai yang berdekatan, tabrakan menjadi sering **tanpa ada yang salah**. Kunci yang terlalu longgar membanjiri auditor dengan kelompok yang tidak berarti, dan banjir itu punya akibat khas: yang benar-benar mencurigakan tenggelam di antaranya.

Perbaikannya menambah kolom ke kuncinya — nomor faktur, misalnya — sampai daftarnya menyusut ke ukuran yang bisa ditelusuri.

Dan sekali lagi, dengan penekanan: **duplikat bukan bukti kecurangan.** Bisa saja dua pembayaran sah yang kebetulan sama nilainya di hari yang sama. Yang dihasilkan CAAT adalah **daftar yang harus ditanyakan**.

**Uji pemecahan transaksi**

Hampir setiap organisasi punya ambang persetujuan: pengeluaran di atas jumlah tertentu butuh tanda tangan tingkat lebih tinggi.

Ambang itu menciptakan **insentif**. Pengeluaran 60 juta butuh persetujuan direksi dan menunggu dua pekan; dua pengeluaran 30 juta tidak.

Ujinya sederhana: hitung jumlah transaksi pada pita tepat di **bawah** ambang dan pita tepat di **atas**-nya.

Kalau nilai transaksinya wajar, kedua pita itu harusnya seimbang — tidak ada alasan alami bagi nilai untuk menghindari satu angka tertentu. Penumpukan tepat di bawah ambang adalah tanda klasik bahwa transaksinya **dipecah**.

Ini salah satu uji yang paling kuat karena ia tidak menuntut asumsi apa pun tentang sebaran datanya. Ia cuma membandingkan dua pita yang bersebelahan.

**Hukum Benford**

Pada data keuangan yang tumbuh alami, digit pertama tidak tersebar merata. Angka 1 muncul jauh lebih sering daripada 9:

\`P(digit pertama = d) = log10(1 + 1/d)\`

| Digit | Harapan |
|---|---|
| 1 | 30,1% |
| 2 | 17,6% |
| 3 | 12,5% |
| 4 | 9,7% |
| 5 | 7,9% |
| 6 | 6,7% |
| 7 | 5,8% |
| 8 | 5,1% |
| 9 | 4,6% |

Kenapa begitu? Karena besaran yang tumbuh menghabiskan **lebih banyak waktu** di rentang yang berdigit awal kecil. Untuk naik dari 100 ke 200 dibutuhkan pertumbuhan 100%; untuk naik dari 900 ke 1000 cuma 11%. Jadi sebuah nilai yang tumbuh akan lebih lama berdigit awal 1 daripada berdigit awal 9.

Yang penting bukan menghafal tabelnya, melainkan tahu **kapan ia tidak berlaku**:

| Tidak berlaku pada | Contoh |
|---|---|
| Nomor yang diberi urut | NIM, nomor faktur berurutan |
| Nilai berbatas sempit | tinggi badan, nilai ujian 0–100 |
| Harga yang ditetapkan | tarif tetap Rp 25.000 |
| Data terlalu sedikit | di bawah beberapa ratus baris |

Memakai Benford di luar syaratnya menghasilkan **tuduhan palsu** — dan itu bukan kesalahan teknis yang netral, karena yang dituduh adalah orang.

**Batas kemampuan deteksi**

Ini bagian yang paling jarang diajarkan dan paling menentukan cara membaca hasil.

Uji Benford menangkap pola yang **meluas**, bukan kecurangan sesekali. Kalau dari 5.000 transaksi ada 30 yang disisipkan, penyimpangannya 0,6% — tenggelam sepenuhnya di dalam derau sebaran normalnya, dan tidak akan ditandai sama sekali.

Dengan 600 baris anomali, barulah ia terlihat: digit 4 melonjak **+10,1 poin persen** di atas harapannya, dan penelusuran menemukan 632 transaksi mengendap di rentang Rp 48–50 juta, tepat di bawah ambang 50 juta.

Akibat praktisnya: **hasil uji yang bersih bukan berarti tidak ada apa-apa.** Ia berarti tidak ada pola yang cukup besar untuk terlihat oleh uji ini. Kecurangan tunggal bernilai besar justru paling mungkin lolos dari Benford — dan itu ditangkap uji lain, seperti pengujian atas transaksi bernilai terbesar.

**Uji lain yang murah**

| Uji | Yang dicari |
|---|---|
| Nilai bulat mencurigakan | kelipatan satu juta persis |
| Transaksi di luar jam kerja | akhir pekan, tengah malam |
| Vendor tanpa NPWP | atau beralamat sama dengan karyawan |
| Nomor urut yang lompat | faktur hilang di tengah |
| Nilai negatif atau nol | pembatalan yang tidak dijelaskan |

Tiap uji cuma beberapa baris kode, dan bisa dijalankan ulang tiap bulan tanpa tambahan biaya.

Itulah keunggulan CAAT yang sesungguhnya, dan ia sering luput: bukan sekali periksa lebih cepat, melainkan **pemantauan yang berjalan terus**. Audit tahunan menemukan masalah sebelas bulan setelah terjadi; skrip yang jalan tiap bulan menemukannya dalam tiga puluh hari.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: "kunci = {}\nfor baris in DATA:\n    k = (baris['vendor'], baris['nilai'], baris['tgl'])\n    kunci.setdefault(k, []).append(baris['id'])\n\nganda = {k: v for k, v in kunci.items() if len(v) > 1}\n\n# 5.603 baris  ->  184 kelompok duplikat\n#   181 di antaranya vendor V077 (nilainya cuma 5 angka berbeda)\n#     3 tabrakan biasa\n#\n# Kunci terlalu longgar -> auditor kebanjiran.\n# Tambah kolom (nomor faktur) -> daftarnya menyusut.",
      penjelasan: `Lima baris untuk uji yang paling sering menemukan sesuatu, dan satu jebakan yang membuat hasilnya tidak terpakai.

Mulai dari bentuknya. \`setdefault\` mengumpulkan seluruh baris yang kunci gabungannya sama ke dalam satu daftar, sekali telusuri. Lalu kelompok yang isinya lebih dari satu adalah kandidat duplikat.

Satu lintasan atas seluruh data. Untuk 5.600 baris ia selesai seketika; untuk 5 juta baris ia masih selesai dalam hitungan detik. Tidak ada alasan teknis untuk tidak menjalankannya.

Sekarang bagian yang penting: **apa yang dijadikan kunci.**

Kunci di sini vendor + nilai + tanggal. Terdengar ketat — tiga kolom harus sama persis. Dan hasilnya **184 kelompok** dari 5.603 baris.

Auditor yang menerima daftar 184 kelompok tidak akan menelusurinya. Ia akan melihat sepuluh teratas, tidak menemukan apa-apa yang jelas, lalu menyimpulkan ujinya tidak berguna.

Jadi periksa dari mana 184 itu datang. Ternyata **181 di antaranya dari satu vendor** — V077, yang seluruh pembayarannya cuma berkisar di lima angka berbeda. Dengan cuma lima nilai yang mungkin dan rentang tanggal yang sempit, tabrakan menjadi hampir pasti terjadi berkali-kali **tanpa ada yang salah sama sekali**.

Yang tersisa cuma **3 kelompok** yang benar-benar tabrakan biasa.

Pelajarannya bukan "jangan pakai uji duplikasi". Pelajarannya: **kekuatan uji ini sepenuhnya ditentukan oleh ketatnya kunci**, dan ketatnya kunci harus disesuaikan dengan bentuk datanya — bukan ditetapkan sekali lalu dipakai di mana-mana.

Kalau nomor faktur ditambahkan ke kunci, dua pembayaran yang benar-benar sah untuk faktur berbeda tidak lagi bertabrakan, dan daftarnya menyusut drastis. Kalau tanggalnya diganti jadi bulan, kuncinya justru makin longgar dan banjirnya makin parah.

Sekarang jebakan kedua, yang bentuknya kebalikan.

Kunci yang **terlalu ketat** melewatkan duplikat sungguhan. Pembayaran ganda yang nyata sering tidak identik: tanggalnya beda sehari, nilainya beda seribu rupiah karena pembulatan, nama vendornya ditulis sedikit berbeda.

Jadi ada dua ragam ujinya, dan keduanya perlu:

- **kecocokan persis** — murah, hasilnya sedikit, bukti kuat
- **kecocokan mirip** — nilai dalam rentang toleransi, tanggal berdekatan, nama yang ejaannya berdekatan

Yang kedua jauh lebih mahal dan hasilnya lebih berisik, tetapi ia yang menangkap kasus yang benar-benar disembunyikan. Yang menyembunyikan dengan sengaja tidak akan meninggalkan dua baris yang identik.

Terakhir, dan ini berlaku untuk seluruh CAAT: kelompok yang muncul di daftar ini **bukan temuan**. Ia pertanyaan.

Ada banyak alasan sah dua pembayaran sama persis di hari yang sama ke vendor yang sama: dua faktur berbeda dengan nilai kebetulan sama, satu pembayaran yang dicatat di dua sistem, cicilan yang jumlahnya tetap. Auditor yang melompat dari daftar ini ke tuduhan sedang melakukan kesalahan yang jauh lebih besar daripada tidak menjalankan ujinya sama sekali.`
    },
    {
      bahasa: 'python',
      kode: 'import math\n\ndef benford_harapan(d):\n    return math.log10(1 + 1 / d)\n\n#  digit  harapan   nyata  selisih\n#      1    30.1%   26.6%    -3.5%\n#      2    17.6%   15.6%    -2.0%\n#      3    12.5%   11.5%    -1.0%\n#      4     9.7%   19.8%   +10.1%   <-- kelebihan terbesar\n#      5     7.9%    7.0%    -0.9%\n#\n# Telusuri digit 4: 632 transaksi di rentang Rp 48-50 juta,\n# tepat di bawah ambang persetujuan Rp 50 juta.\n#\n# 600 baris dari 5.600 -> TERLIHAT.\n#  30 baris dari 5.000 -> tidak terlihat sama sekali.',
      penjelasan: `Satu rumus dan satu peringatan yang lebih penting daripada rumusnya.

**Kenapa sebarannya begitu.**

Naluri mengatakan digit pertama harusnya merata: satu per sembilan untuk masing-masing, sekitar 11%. Kenyataannya angka 1 muncul 30% dan angka 9 cuma 4,6%.

Alasannya jadi jelas kalau dipikir dari sisi **pertumbuhan**. Bayangkan satu nilai yang tumbuh perlahan dari 100 ke 1000.

Untuk melewati rentang berdigit awal 1 — dari 100 ke 200 — ia harus tumbuh **100%**. Untuk melewati rentang berdigit awal 9 — dari 900 ke 1000 — ia cuma perlu tumbuh **11%**.

Jadi ia menghabiskan waktu jauh lebih lama sebagai bilangan berawalan 1. Dan kalau kamu memotret kumpulan besaran seperti itu pada satu waktu, lebih banyak yang sedang berawalan 1.

Itu bukan sifat angka. Itu sifat **pertumbuhan yang bersifat kelipatan** — dan karena itulah rumusnya berupa logaritma.

Konsekuensinya langsung: Benford berlaku pada besaran yang tumbuh secara kelipatan dan **menyebar melintasi beberapa orde besaran**. Di luar itu, tidak.

**Kenapa penyimpangan menandai sesuatu.**

Angka yang dibuat manusia tidak mengikuti pola ini, karena manusia memilih angka berdasarkan hal lain — batas persetujuan, angka yang terlihat wajar, kelipatan yang mudah diingat.

Pada tabel di atas, digit 4 melonjak **+10,1 poin persen**. Itu bukan derau; itu dua kali lipat dari yang seharusnya.

Dan yang membuat ini berguna: penelusurannya **menunjuk tempat**. Digit 4 pada nilai jutaan mengarah ke rentang 40-an juta, dan penelusuran menemukan **632 transaksi** mengendap di Rp 48–50 juta — tepat di bawah ambang persetujuan 50 juta.

Perhatikan bahwa Benford tidak menemukan kecurangan. Ia menemukan **kejanggalan bentuk**, dan bentuk itu mengarahkan ke uji berikutnya yang lebih tajam.

**Sekarang peringatannya, dan ini bagian terpenting.**

Uji ini punya **batas kepekaan**, dan batasnya jauh lebih tinggi daripada yang diperkirakan orang.

Dengan 600 baris anomali dari 5.600 — sekitar 11% populasi — lonjakannya jelas terlihat. Dengan 30 baris dari 5.000 — 0,6% — ia **tidak terlihat sama sekali**. Penyimpangannya lebih kecil daripada goyangan alami sebaran itu sendiri.

Artinya: Benford menangkap pola yang **meluas dan sistematis**. Ia dirancang untuk menemukan kebiasaan, bukan kejadian.

Dan ini punya akibat yang harus disadari betul: **kecurangan besar bernilai tunggal justru paling mungkin lolos.** Satu pembayaran fiktif satu miliar tidak menggeser sebaran digit apa pun.

Jadi hasil Benford yang bersih tidak boleh dilaporkan sebagai "tidak ditemukan indikasi kecurangan". Yang benar: "tidak ditemukan penyimpangan sebaran digit yang meluas" — dan untuk kejadian tunggal bernilai besar dipakai uji lain, misalnya pengujian atas seluruh transaksi di atas nilai tertentu.

**Dan peringatan terakhir, yang menyangkut orang.**

Penyimpangan Benford **bukan bukti kecurangan**. Banyak sebab sah bisa menghasilkannya: kebijakan harga baru, satu pelanggan besar yang mendominasi, perubahan mata uang, atau data yang memang tidak memenuhi syarat sejak awal.

Auditor yang membawa grafik Benford sebagai tuduhan sedang menyalahgunakan alat statistik terhadap orang yang tidak punya cara membantahnya. Yang benar: ia membawa grafik itu sebagai **pertanyaan**, lalu menelusuri sampai menemukan penjelasannya — dan sering kali penjelasannya memang ada dan wajar.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Teknik Audit Berbantuan Komputer (CAAT)
# ============================================
import math, random

# --------------------------------------------
# 1. Sampel vs seluruh populasi
# --------------------------------------------
print("--- kenapa auditor dulu memakai sampel ---")
print("  Memeriksa 120.000 transaksi dengan tangan mustahil,")
print("  jadi auditor memeriksa 60 dan memproyeksikannya.")
print("")
print("  Dengan komputer, seluruh populasi bisa diperiksa.")
print("  Itu mengubah sifat temuannya:")
print("")
BEDA = [
    ("Cakupan",    "60 dari 120.000", "120.000 dari 120.000"),
    ("Temuan",     "taksiran", "DAFTAR baris yang bermasalah"),
    ("Risiko",     "sampel bisa meleset", "tidak ada risiko sampling"),
    ("Tindak lanjut", "perlu uji tambahan", "langsung bisa ditelusuri"),
]
print("  " + "hal".ljust(16) + "sampel manual".ljust(22) + "CAAT")
for h, a, b in BEDA:
    print("  " + h.ljust(16) + a.ljust(22) + b)
print("")
print("  Perhatikan baris kedua: yang berubah bukan cuma")
print("  jumlahnya, melainkan JENIS temuannya. Sampel memberi")
print("  perkiraan; CAAT memberi nomor transaksinya.")

# --------------------------------------------
# 2. Data uji: pembayaran vendor
# --------------------------------------------
r = random.Random(42)
DATA = []
for i in range(1, 5001):
    # nilai wajar: menyebar melintasi beberapa orde besaran
    # rentang TEPAT empat dekade (10^4 sampai 10^8) supaya sebaran
    # dasarnya mengikuti Benford tanpa bias potongan rentang
    nilai = int(math.exp(r.uniform(math.log(10_000), math.log(100_000_000))))
    DATA.append({"id": i, "vendor": "V" + str(r.randint(1, 120)).zfill(3),
                 "nilai": int(nilai), "tgl": r.randint(1, 365)})

# sisipkan pola yang MEMANG dicari auditor
# a) pembayaran ganda
DATA.append(dict(DATA[100], id=5001))
DATA.append(dict(DATA[250], id=5002))
DATA.append(dict(DATA[900], id=5003))
# b) pemecahan tepat di bawah ambang persetujuan 50 juta
# jumlahnya dibuat cukup besar (600 dari ~5600) supaya benar-benar
# terlihat di uji Benford -- anomali 0,7% tidak akan terdeteksi
for i in range(5004, 5604):
    DATA.append({"id": i, "vendor": "V077",
                 "nilai": r.choice([49_500_000, 49_750_000, 49_900_000,
                                    48_800_000, 49_200_000]),
                 "tgl": r.randint(200, 260)})

print("")
print("--- data uji ---")
print("  " + str(len(DATA)) + " baris pembayaran vendor")
print("  ambang persetujuan direksi: Rp 50.000.000")

# --------------------------------------------
# 3. Uji duplikasi
# --------------------------------------------
print("")
print("--- uji 1: pembayaran ganda ---")
kunci = {}
for baris in DATA:
    k = (baris["vendor"], baris["nilai"], baris["tgl"])
    kunci.setdefault(k, []).append(baris["id"])
ganda = {k: v for k, v in kunci.items() if len(v) > 1}
print("  kunci uji : vendor + nilai + tanggal yang sama persis")
print("  ditemukan : " + str(len(ganda)) + " kelompok")
for k, ids in list(ganda.items())[:4]:
    print("    " + k[0] + "  Rp " + f"{k[1]:,}".replace(",", ".")
          + "  hari " + str(k[2]) + "  -> id " + str(ids))
g_v077 = sum(1 for k in ganda if k[0] == "V077")
print("")
print("  Dari " + str(len(ganda)) + " kelompok itu, " + str(g_v077)
      + " di antaranya vendor V077 --")
print("  vendor yang nilai pembayarannya cuma berkisar di beberapa")
print("  angka dekat ambang, sehingga tabrakan jadi sering. Sisanya")
print("  (" + str(len(ganda) - g_v077) + " kelompok) tabrakan biasa.")
print("")
print("  Ini pelajaran pertamanya: uji duplikasi yang kuncinya")
print("  terlalu longgar akan MEMBANJIRI auditor dengan kelompok")
print("  yang tidak berarti. Kunci di sini cuma tiga kolom; kalau")
print("  ditambah nomor faktur, daftarnya menyusut drastis.")
print("")
print("  Dan pelajaran kedua: ini BUKAN bukti kecurangan. Bisa saja")
print("  pembayaran sah yang kebetulan sama. Yang dihasilkan CAAT")
print("  adalah DAFTAR YANG HARUS DITANYAKAN, bukan kesimpulan.")

# --------------------------------------------
# 4. Uji pemecahan transaksi
# --------------------------------------------
print("")
print("--- uji 2: pemecahan di bawah ambang ---")
AMBANG = 50_000_000
pita = [(0.90, 1.00), (0.80, 0.90), (0.70, 0.80), (1.00, 1.10)]
print("  " + "pita terhadap ambang".ljust(26) + "jumlah".rjust(8))
for lo, hi in pita:
    n = sum(1 for b in DATA if AMBANG*lo <= b["nilai"] < AMBANG*hi)
    label = ("%.0f%%-%.0f%% ambang" % (lo*100, hi*100))
    print("  " + label.ljust(26) + str(n).rjust(8))
print("")
tepat_bawah = sum(1 for b in DATA if AMBANG*0.95 <= b["nilai"] < AMBANG)
tepat_atas  = sum(1 for b in DATA if AMBANG <= b["nilai"] < AMBANG*1.05)
print("  tepat di BAWAH ambang (95-100%) : " + str(tepat_bawah))
print("  tepat di ATAS ambang (100-105%) : " + str(tepat_atas))
print("")
print("  Kalau nilainya wajar, kedua pita itu harusnya seimbang.")
print("  Penumpukan tepat di bawah ambang adalah tanda klasik")
print("  bahwa transaksinya DIPECAH supaya tidak perlu")
print("  persetujuan tingkat atas.")

# --------------------------------------------
# 5. Hukum Benford
# --------------------------------------------
def benford_harapan(d):
    return math.log10(1 + 1 / d)

def digit_pertama(n):
    s = str(abs(int(n)))
    return int(s[0]) if s[0] != '0' else None

print("")
print("--- uji 3: hukum Benford pada digit pertama ---")
print("  Pada data keuangan yang tumbuh alami, angka 1 muncul")
print("  sebagai digit pertama jauh lebih sering daripada 9.")
print("")
hitung = {d: 0 for d in range(1, 10)}
for b in DATA:
    d = digit_pertama(b["nilai"])
    if d:
        hitung[d] += 1
total = sum(hitung.values())
print("  " + "digit".rjust(6) + "harapan".rjust(10) + "nyata".rjust(9)
      + "selisih".rjust(10) + "  grafik")
maks_selisih = 0
for d in range(1, 10):
    h = benford_harapan(d)
    n = hitung[d] / total
    selisih = n - h
    maks_selisih = max(maks_selisih, abs(selisih))
    print("  " + str(d).rjust(6) + ("%.1f%%" % (h*100)).rjust(10)
          + ("%.1f%%" % (n*100)).rjust(9)
          + ("%+.1f%%" % (selisih*100)).rjust(10)
          + "  " + "#" * int(n * 120))
# cari digit yang paling menyimpang, jangan diklaim
selisih_per_digit = {d: hitung[d]/total - benford_harapan(d) for d in range(1,10)}
puncak = max(selisih_per_digit, key=lambda d: selisih_per_digit[d])
# hitung tepat: hanya baris yang nilainya memang di rentang sisipan
n_sisip = sum(1 for b in DATA
              if 48_000_000 <= b["nilai"] < 50_000_000)
print("")
print("  Digit dengan kelebihan terbesar : " + str(puncak)
      + "  (" + ("%+.1f poin persen" % (selisih_per_digit[puncak]*100)) + ")")
print("")
print("  Dan di rentang Rp 48-50 juta ada " + str(n_sisip) + " transaksi,")
print("  semuanya berdigit pertama 4 -- itulah sumber lonjakannya.")
print("")
print("  Perhatikan: anomali harus cukup BESAR untuk terlihat.")
print("  Kalau cuma beberapa puluh transaksi dari lima ribu,")
print("  Benford tidak akan menandainya sama sekali. Uji ini")
print("  menangkap pola yang MELUAS, bukan kecurangan sesekali.")

# --------------------------------------------
# 6. Kenapa Benford bekerja, dan kapan TIDAK
# --------------------------------------------
print("")
print("--- kapan Benford TIDAK berlaku ---")
TIDAK = [
    ("Nomor yang diberi urut", "NIM, nomor faktur berurutan"),
    ("Nilai berbatas sempit",  "tinggi badan, nilai ujian 0-100"),
    ("Harga yang ditetapkan",  "tarif tetap Rp 25.000"),
    ("Data terlalu sedikit",   "di bawah beberapa ratus baris"),
]
for a, b in TIDAK:
    print("  " + a.ljust(26) + b)
print("")
print("  Benford berlaku untuk besaran yang MENYEBAR melintasi")
print("  beberapa orde besaran dan tumbuh secara alami. Memakainya")
print("  di luar itu menghasilkan tuduhan palsu.")
print("")
print("  Dan sebaliknya: penyimpangan Benford BUKAN bukti curang.")
print("  Ia cuma menandai bahwa datanya perlu ditanyakan.")

# --------------------------------------------
# 7. Uji lain yang murah dan sering menemukan
# --------------------------------------------
print("")
print("--- uji lain yang layak dijalankan ---")
UJI = [
    ("Nilai bulat mencurigakan", "kelipatan 1 juta persis"),
    ("Transaksi di luar jam kerja", "akhir pekan, tengah malam"),
    ("Vendor tanpa NPWP",        "atau alamat sama dengan karyawan"),
    ("Nomor urut yang lompat",   "faktur hilang di tengah"),
    ("Nilai negatif / nol",      "pembatalan yang tidak dijelaskan"),
]
bulat = sum(1 for b in DATA if b["nilai"] % 1_000_000 == 0)
# tgl di sini nomor hari dalam setahun, jadi ini cuma ILUSTRASI
# pengelompokan -- bukan akhir pekan sungguhan
pola_hari = sum(1 for b in DATA if b["tgl"] % 7 in (0, 6))
for a, b in UJI:
    print("  " + a.ljust(30) + b)
print("")
print("  Pada data uji ini:")
print("    nilai kelipatan 1 juta persis : " + str(bulat))
print("    transaksi pada dua dari tujuh nomor hari : " + str(pola_hari))
print("      (ilustrasi pengelompokan; data uji ini tidak")
print("       memuat hari sungguhan)")
print("")
print("  Tiap uji cuma beberapa baris kode, dan bisa dijalankan")
print("  ulang tiap bulan tanpa tambahan biaya. Itulah keunggulan")
print("  CAAT yang sesungguhnya: bukan sekali periksa, melainkan")
print("  pemantauan yang berjalan terus.")` },
  output: `--- kenapa auditor dulu memakai sampel ---
  Memeriksa 120.000 transaksi dengan tangan mustahil,
  jadi auditor memeriksa 60 dan memproyeksikannya.

  Dengan komputer, seluruh populasi bisa diperiksa.
  Itu mengubah sifat temuannya:

  hal             sampel manual         CAAT
  Cakupan         60 dari 120.000       120.000 dari 120.000
  Temuan          taksiran              DAFTAR baris yang bermasalah
  Risiko          sampel bisa meleset   tidak ada risiko sampling
  Tindak lanjut   perlu uji tambahan    langsung bisa ditelusuri

  Perhatikan baris kedua: yang berubah bukan cuma
  jumlahnya, melainkan JENIS temuannya. Sampel memberi
  perkiraan; CAAT memberi nomor transaksinya.

--- data uji ---
  5603 baris pembayaran vendor
  ambang persetujuan direksi: Rp 50.000.000

--- uji 1: pembayaran ganda ---
  kunci uji : vendor + nilai + tanggal yang sama persis
  ditemukan : 184 kelompok
    V066  Rp 42.631  hari 42  -> id [101, 5001]
    V056  Rp 6.748.924  hari 91  -> id [251, 5002]
    V049  Rp 39.524  hari 95  -> id [901, 5003]
    V077  Rp 48.800.000  hari 213  -> id [5005, 5030, 5119, 5440, 5500]

  Dari 184 kelompok itu, 181 di antaranya vendor V077 --
  vendor yang nilai pembayarannya cuma berkisar di beberapa
  angka dekat ambang, sehingga tabrakan jadi sering. Sisanya
  (3 kelompok) tabrakan biasa.

  Ini pelajaran pertamanya: uji duplikasi yang kuncinya
  terlalu longgar akan MEMBANJIRI auditor dengan kelompok
  yang tidak berarti. Kunci di sini cuma tiga kolom; kalau
  ditambah nomor faktur, daftarnya menyusut drastis.

  Dan pelajaran kedua: ini BUKAN bukti kecurangan. Bisa saja
  pembayaran sah yang kebetulan sama. Yang dihasilkan CAAT
  adalah DAFTAR YANG HARUS DITANYAKAN, bukan kesimpulan.

--- uji 2: pemecahan di bawah ambang ---
  pita terhadap ambang        jumlah
  90%-100% ambang                673
  80%-90% ambang                  60
  70%-80% ambang                  68
  100%-110% ambang                62

  tepat di BAWAH ambang (95-100%) : 637
  tepat di ATAS ambang (100-105%) : 29

  Kalau nilainya wajar, kedua pita itu harusnya seimbang.
  Penumpukan tepat di bawah ambang adalah tanda klasik
  bahwa transaksinya DIPECAH supaya tidak perlu
  persetujuan tingkat atas.

--- uji 3: hukum Benford pada digit pertama ---
  Pada data keuangan yang tumbuh alami, angka 1 muncul
  sebagai digit pertama jauh lebih sering daripada 9.

   digit   harapan    nyata   selisih  grafik
       1     30.1%    26.6%     -3.5%  ###############################
       2     17.6%    15.6%     -2.0%  ##################
       3     12.5%    11.5%     -1.0%  #############
       4      9.7%    19.8%    +10.1%  #######################
       5      7.9%     7.0%     -0.9%  ########
       6      6.7%     6.6%     -0.1%  #######
       7      5.8%     4.9%     -0.9%  #####
       8      5.1%     4.3%     -0.8%  #####
       9      4.6%     3.7%     -0.9%  ####

  Digit dengan kelebihan terbesar : 4  (+10.1 poin persen)

  Dan di rentang Rp 48-50 juta ada 632 transaksi,
  semuanya berdigit pertama 4 -- itulah sumber lonjakannya.

  Perhatikan: anomali harus cukup BESAR untuk terlihat.
  Kalau cuma beberapa puluh transaksi dari lima ribu,
  Benford tidak akan menandainya sama sekali. Uji ini
  menangkap pola yang MELUAS, bukan kecurangan sesekali.

--- kapan Benford TIDAK berlaku ---
  Nomor yang diberi urut    NIM, nomor faktur berurutan
  Nilai berbatas sempit     tinggi badan, nilai ujian 0-100
  Harga yang ditetapkan     tarif tetap Rp 25.000
  Data terlalu sedikit      di bawah beberapa ratus baris

  Benford berlaku untuk besaran yang MENYEBAR melintasi
  beberapa orde besaran dan tumbuh secara alami. Memakainya
  di luar itu menghasilkan tuduhan palsu.

  Dan sebaliknya: penyimpangan Benford BUKAN bukti curang.
  Ia cuma menandai bahwa datanya perlu ditanyakan.

--- uji lain yang layak dijalankan ---
  Nilai bulat mencurigakan      kelipatan 1 juta persis
  Transaksi di luar jam kerja   akhir pekan, tengah malam
  Vendor tanpa NPWP             atau alamat sama dengan karyawan
  Nomor urut yang lompat        faktur hilang di tengah
  Nilai negatif / nol           pembatalan yang tidak dijelaskan

  Pada data uji ini:
    nilai kelipatan 1 juta persis : 0
    transaksi pada dua dari tujuh nomor hari : 1595
      (ilustrasi pengelompokan; data uji ini tidak
       memuat hari sungguhan)

  Tiap uji cuma beberapa baris kode, dan bisa dijalankan
  ulang tiap bulan tanpa tambahan biaya. Itulah keunggulan
  CAAT yang sesungguhnya: bukan sekali periksa, melainkan
  pemantauan yang berjalan terus.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Uji duplikasi dengan kunci gabungan', waktu: 'O(N)', memori: 'O(N) untuk tabel hash kunci' },
      { operasi: 'Uji pita di bawah ambang', waktu: 'O(N)', memori: 'O(1), cukup pencacah' },
      { operasi: 'Uji Benford digit pertama', waktu: 'O(N)', memori: 'O(1), sembilan pencacah' },
      { operasi: 'Kecocokan mirip (fuzzy) antar baris', waktu: 'O(N^2)', memori: 'mahal, perlu pemblokiran dulu' },
      { operasi: 'Menjalankan ulang tiap bulan', waktu: 'O(N) per jalan', memori: 'biaya tambahan hampir nol' }
    ],
    intuisi: `Hampir seluruh uji CAAT \`O(N)\` — sekali telusuri data. Itu sebabnya memeriksa seluruh populasi menjadi masuk akal: untuk 120.000 baris, selisih antara memeriksa 60 dan memeriksa semuanya adalah selisih **milidetik**, bukan selisih berminggu.

Pengecualiannya kecocokan mirip. Membandingkan setiap baris dengan setiap baris lain \`O(N^2)\` — untuk 120.000 baris itu 14 miliar perbandingan, dan mulai terasa. Penyelesaiannya **pemblokiran**: bandingkan hanya dalam kelompok yang sudah sama vendornya atau sama bulannya, sehingga perbandingannya turun drastis.

Baris terakhir yang paling menentukan nilainya dalam praktik. Karena biaya menjalankan ulang hampir nol, uji yang sama bisa dijalankan bulanan tanpa tambahan biaya — dan itu mengubah audit dari pemeriksaan tahunan menjadi **pemantauan berkelanjutan**.`
  },

  proyek: [
    {
      nama: 'Rencana audit Indeks KAMI 5.0 (tugas kelompok)',
      isi: `Rencana itu memakai CAAT secara terbatas dan menuliskan batasnya: memeriksa konfigurasi dan sampel log bersama administrator, serta memeriksa header keamanan situs dari luar secara pasif. **Tidak** dilakukan pemindaian aktif maupun uji penetrasi. Batas seperti ini perlu ditulis di rencana, karena alat yang sama bisa menjadi audit atau menjadi serangan tergantung izinnya.`
    },
    {
      nama: 'Rebuild portal E-Office: langkah lanjutan',
      isi: `Aktivitas penting di portal sudah dicatat lewat model \`ActivityLog\`. Catatan seperti ini adalah populasi lengkap yang cocok untuk CAAT: mencari login gagal beruntun dari satu akun, perubahan hak akses di luar jam kerja, atau akun yang tidak pernah dipakai. Audit portal itu mencatat belum ada pemberitahuan otomatis atas anomali; menjadwalkan uji-uji tadi adalah langkah untuk menutupnya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memperlakukan hasil uji CAAT sebagai temuan kecurangan.',
      kenapa: 'Uji hanya menandai keanehan bentuk, dan banyak sebab sah bisa menghasilkan bentuk yang sama. Duplikat bisa berupa dua faktur berbeda yang nilainya kebetulan sama, dan penyimpangan sebaran digit bisa berasal dari satu pelanggan besar yang mendominasi.',
      benar: 'Perlakukan hasilnya sebagai daftar yang harus ditanyakan, telusuri tiap baris ke dokumen sumbernya, dan baru simpulkan setelah penjelasannya diperoleh.'
    },
    {
      salah: 'Menjalankan uji Benford pada data yang tidak memenuhi syaratnya.',
      kenapa: 'Hukum Benford hanya berlaku pada besaran yang menyebar melintasi beberapa orde besaran dan tumbuh secara kelipatan. Pada nomor urut, nilai berbatas sempit, atau harga yang ditetapkan, sebaran digitnya memang tidak mengikuti pola itu, sehingga penyimpangan yang terlihat adalah hal yang normal.',
      benar: 'Periksa rentang dan sifat datanya lebih dulu, dan lewati uji Benford bila datanya berupa nomor urut, nilai berbatas, atau harga tetap.'
    },
    {
      salah: 'Melaporkan hasil Benford yang bersih sebagai tidak ada indikasi kecurangan.',
      kenapa: 'Uji ini hanya peka terhadap pola yang meluas, dan anomali di bawah beberapa persen populasi tenggelam dalam goyangan sebaran normalnya. Kecurangan tunggal bernilai besar justru paling mungkin lolos karena tidak menggeser sebaran digit sama sekali.',
      benar: 'Laporkan bahwa tidak ditemukan penyimpangan sebaran digit yang meluas, dan tambahkan uji terpisah untuk transaksi bernilai terbesar.'
    },
    {
      salah: 'Memakai kunci uji duplikasi yang longgar lalu menyerahkan seluruh hasilnya.',
      kenapa: 'Kunci yang longgar menghasilkan ratusan kelompok tabrakan kebetulan, terutama bila banyak transaksi berkumpul di sedikit nilai yang berdekatan. Daftar sebanyak itu tidak akan ditelusuri, dan kelompok yang benar-benar mencurigakan tenggelam di antaranya.',
      benar: 'Tambah kolom pada kunci sampai jumlah kelompoknya masuk akal untuk ditelusuri, dan sebutkan kunci yang dipakai di kertas kerja.'
    },
    {
      salah: 'Hanya memakai kecocokan persis untuk mencari pembayaran ganda.',
      kenapa: 'Pembayaran ganda yang nyata sering tidak identik karena tanggalnya berbeda sehari, nilainya berbeda akibat pembulatan, atau nama vendornya ditulis sedikit berbeda. Pihak yang menyembunyikan dengan sengaja tidak akan meninggalkan dua baris yang sama persis.',
      benar: 'Tambahkan uji kecocokan mirip dengan toleransi nilai dan tanggal, dan batasi biayanya dengan pemblokiran per vendor atau per bulan.'
    },
    {
      salah: 'Menjalankan uji CAAT sekali setahun saat audit berlangsung.',
      kenapa: 'Biaya menjalankan ulang skrip hampir nol, sehingga pemeriksaan tahunan membuang hampir seluruh keunggulan pendekatan ini. Masalah yang terjadi di bulan pertama baru ditemukan sebelas bulan kemudian, ketika penelusurannya jauh lebih sulit.',
      benar: 'Jadwalkan skripnya berjalan bulanan, simpan hasil tiap periode, dan perhatikan perubahan antar periode.'
    },
    {
      salah: 'Menjalankan uji tanpa memahami arti kolom datanya lebih dulu.',
      kenapa: 'Uji yang dijalankan pada kolom yang disalahpahami menghasilkan temuan yang tampak meyakinkan tetapi tidak berarti apa-apa. Kesalahan jenis ini lebih berbahaya daripada tidak menguji, karena hasilnya berupa angka dan angka cenderung dipercaya.',
      benar: 'Telusuri arti tiap kolom, rentang nilainya, dan cara pengisiannya sebelum uji apa pun dijalankan.'
    }
  ],

  analogi: `Bayangkan kamu **pemilik toko** dengan sepuluh ribu nota sepanjang tahun.

Cara lama: ambil segenggam nota secara acak, periksa lima puluh, dan simpulkan sisanya kira-kira serupa. Kalau ada satu yang aneh, kamu tahu "sekitar dua persen nota bermasalah" — tapi kamu tidak tahu nota yang mana.

Sekarang seluruh nota ada di spreadsheet.

**Uji pertama: cari yang kembar.** Urutkan berdasarkan pemasok, nilai, dan tanggal, lalu lihat baris yang identik.

Kamu menemukan ratusan. Sebagian besar dari satu pemasok yang harganya memang cuma lima macam — kembar terus setiap minggu, dan tidak ada yang salah dengannya.

Pelajaran pertama: **saringan yang terlalu lebar menangkap terlalu banyak ikan, dan yang kamu cari tenggelam di antaranya.** Tambahkan nomor nota ke urutannya, dan daftarnya menyusut jadi belasan.

**Uji kedua: batas persetujuan.** Kamu punya aturan sendiri — pembelian di atas lima juta harus kamu setujui langsung.

Hitung berapa nota bernilai 4,7 sampai 5 juta, lalu berapa yang bernilai 5 sampai 5,3 juta.

Kalau semuanya wajar, jumlahnya kira-kira seimbang. Tidak ada alasan alami bagi harga barang untuk menghindari angka lima juta.

Kalau yang di bawah **jauh lebih banyak**, ada yang sedang memecah pembelian supaya tidak perlu bertanya kepadamu.

**Uji ketiga: bentuk angkanya.** Ini yang paling tidak intuitif.

Lihat angka pertama dari setiap nilai nota. Kamu mengira sebarannya merata — sama banyaknya yang mulai 1, 2, sampai 9.

Ternyata tidak. Yang mulai angka 1 jauh lebih banyak, dan makin besar digitnya makin sedikit. Itu **sifat alami** dari harga yang bermacam-macam.

Sekarang misalkan ada yang mengarang nota. Ia memilih angka yang "kelihatan wajar" — dan pilihannya menumpuk di sekitar batas persetujuan.

Kamu tidak akan melihatnya di nota mana pun satu per satu. Tapi kamu melihatnya di **bentuk keseluruhannya**: satu digit tiba-tiba jauh lebih sering daripada seharusnya.

Dan sekarang batasnya, yang harus kamu ingat.

Kalau yang dikarang cuma **tiga nota dari sepuluh ribu**, bentuk keseluruhannya tidak berubah sedikit pun. Uji ini tidak akan menemukannya — selamanya.

Uji bentuk menangkap **kebiasaan**, bukan **kejadian**. Untuk kejadian tunggal yang besar, cara lain: periksa saja sepuluh nota bernilai terbesar, satu per satu, dengan mata sendiri.

Dua alat yang berbeda untuk dua jenis masalah yang berbeda — dan memakai yang satu untuk pekerjaan yang lain adalah cara paling umum untuk merasa aman padahal tidak.`,

  latihan: [
    'Ambil satu berkas data transaksi nyata, lalu jelaskan arti tiap kolomnya dan rentang nilainya sebelum menjalankan uji apa pun.',
    'Jalankan uji duplikasi dengan kunci tiga kolom, lalu hitung jumlah kelompoknya dan tentukan apakah kuncinya terlalu longgar.',
    'Perketat kuncimu dengan satu kolom tambahan, lalu bandingkan jumlah kelompok sebelum dan sesudahnya.',
    'Tulis uji kecocokan mirip dengan toleransi nilai dan tanggal, lalu jelaskan kenapa biayanya jauh lebih besar.',
    'Cari ambang persetujuan pada satu organisasi nyata, lalu hitung jumlah transaksi pada pita tepat di bawah dan tepat di atasnya.',
    'Hitung sebaran digit pertama pada datamu, bandingkan dengan harapan Benford, dan cari digit yang kelebihannya terbesar.',
    'Telusuri digit yang menyimpang itu ke transaksinya, lalu tentukan apakah ia mengelompok di satu rentang nilai atau satu pihak.',
    'Sisipkan sendiri tiga puluh baris anomali ke datamu, jalankan uji Benford, lalu ulangi dengan enam ratus baris dan bandingkan hasilnya.',
    'Jelaskan kenapa hukum Benford tidak berlaku pada nomor urut, dengan alasan yang berangkat dari sifat pertumbuhan.',
    'Tulis tiga uji murah lain untuk datamu, lalu jelaskan pengetahuan proses bisnis apa yang dibutuhkan agar tiap uji bermakna.'
  ],
  kunci: [
    {
      petunjuk: 'Tulis arti kolom dan rentang wajarnya dulu. Setelah itu bandingkan dengan isi yang sebenarnya.',
      jawab: `**Contoh, data penjualan kasir satu bulan:**

| Kolom | Arti | Rentang wajar |
|---|---|---|
| \`no_nota\` | nomor urut per hari | 1 sampai sekitar 200, tidak melompat |
| \`waktu\` | saat dibayar, bukan saat dipesan | jam buka, 08.00 sampai 21.00 |
| \`kasir\` | kode yang masuk ke aplikasi | salah satu dari 4 kode |
| \`total\` | rupiah setelah potongan | Rp3.000 sampai sekitar Rp500.000 |
| \`potongan\` | rupiah | 0 sampai 20% dari total sebelum potongan |

**Kenapa ditulis sebelum menjalankan uji:** begitu kamu melihat data, kamu cenderung menyesuaikan "yang wajar" dengan yang ada. Kalau ada nota bernilai Rp4 juta, mudah sekali menganggapnya pesanan katering.

Tanyakan arti kolomnya kepada orang yang mengisinya. Kolom \`waktu\` ternyata waktu **dibayar** adalah hal yang tidak bisa ditebak dari datanya.`
    },
    {
      petunjuk: 'Kelompokkan menurut (pihak, nilai, tanggal), lalu hitung kelompok yang isinya lebih dari satu.',
      bahasa: 'python',
      kode: `import random
from collections import Counter
def data():
    r = random.Random(8)
    d = [(i, f"V{r.randint(1, 40):02}", r.randint(20, 900) * 1000, r.randint(1, 90), f"F{i:05}") for i in range(1, 3001)]
    d += [(3000 + i, "V07", r.choice([4_900_000, 4_950_000, 4_800_000]), r.randint(30, 50), f"F{3000 + i:05}") for i in range(1, 121)]
    d += [(3121, *d[99][1:4], d[99][4]), (3122, *d[499][1:4], d[499][4])]       # dibayar dua kali
    return d                                                                     # id, vendor, nilai, hari, faktur
D = data()
k = Counter((v, n, h) for _, v, n, h, _ in D)
ganda = {x: c for x, c in k.items() if c > 1}
print(len(D), "baris,", len(ganda), "kelompok kembar")
print("paling sering:", Counter(v for v, _, _ in ganda).most_common(3))`,
      keluaran: `3122 baris, 40 kelompok kembar
paling sering: [('V07', 36), ('V23', 2), ('V27', 1)]`,
      catatan: `**Terlalu longgar.** Hampir semuanya milik satu vendor yang nilainya memang hanya berkisar di tiga angka. Kelompok sebanyak ini tidak bisa ditanyakan satu per satu, dan dua pembayaran ganda yang sungguhan tenggelam di antaranya.

**Pegangan praktis:** kalau daftarnya lebih dari yang bisa kamu telusuri dalam sehari, kuncinya perlu diperketat.

Vendor yang mendominasi itu sendiri layak dicatat. Kenapa nilainya selalu sama?`
    },
    {
      petunjuk: 'Tambahkan nomor faktur ke kuncinya. Dua pembayaran untuk **faktur yang sama** jauh lebih sulit dijelaskan.',
      bahasa: 'python',
      kode: `import random
from collections import defaultdict
r = random.Random(8)
D = [(i, f"V{r.randint(1, 40):02}", r.randint(20, 900) * 1000, r.randint(1, 90), f"F{i:05}") for i in range(1, 3001)]
D += [(3000 + i, "V07", r.choice([4_900_000, 4_950_000, 4_800_000]), r.randint(30, 50), f"F{3000 + i:05}") for i in range(1, 121)]
D += [(3121, *D[99][1:5]), (3122, *D[499][1:5])]
def kembar(kunci):
    g = defaultdict(list)
    for b in D:
        g[kunci(b)].append(b[0])
    return {k: v for k, v in g.items() if len(v) > 1}
print("vendor + nilai + hari          :", len(kembar(lambda b: b[1:4])), "kelompok")
ketat = kembar(lambda b: b[1:5])
print("vendor + nilai + hari + faktur :", len(ketat), "kelompok")
for k, v in ketat.items():
    print("  ", k, "id", v)`,
      keluaran: `vendor + nilai + hari          : 40 kelompok
vendor + nilai + hari + faktur : 2 kelompok
   ('V27', 270000, 47, 'F00100') id [100, 3121]
   ('V23', 395000, 6, 'F00500') id [500, 3122]`,
      catatan: `Tinggal **dua kelompok**, dan keduanya memang pembayaran ganda.

**Harganya:** kunci yang ketat melewatkan pembayaran ganda yang fakturnya diketik berbeda, misalnya \`F00100\` dan \`F-00100\`. Karena itu jalankan keduanya: yang ketat ditelusuri semuanya, dan yang longgar dipakai untuk mencari pola. Kesalahan ketik ditangkap uji di soal berikutnya.`
    },
    {
      petunjuk: 'Setiap baris harus dibandingkan dengan baris lain, karena "mirip" tidak bisa dijadikan kunci.',
      bahasa: 'python',
      kode: `import random
r = random.Random(3)
D = [(i, f"V{r.randint(1, 30):02}", r.randint(100, 9000) * 1000, r.randint(1, 365)) for i in range(1, 2001)]
D.append((2001, D[41][1], D[41][2] + 2500, D[41][3] + 2))        # nilai dan tanggalnya sedikit berbeda
def mirip(a, b):
    return a[1] == b[1] and abs(a[2] - b[2]) <= 0.005 * a[2] and abs(a[3] - b[3]) <= 3
langkah = temu = 0
for i in range(len(D)):
    for j in range(i + 1, len(D)):
        langkah += 1
        temu += mirip(D[i], D[j])
print(f"semua pasangan      : {langkah:>9} perbandingan, {temu} pasangan mirip")
D.sort(key=lambda b: (b[1], b[2]))
langkah = temu2 = 0
for i in range(len(D)):
    for j in range(i + 1, len(D)):
        langkah += 1
        if D[j][1] != D[i][1] or D[j][2] > 1.005 * D[i][2]:
            break
        temu2 += mirip(D[i], D[j])
print(f"diurutkan lebih dulu: {langkah:>9} perbandingan, {temu2} pasangan mirip")`,
      keluaran: `semua pasangan      :   2001000 perbandingan, 12 pasangan mirip
diurutkan lebih dulu:      2326 perbandingan, 12 pasangan mirip`,
      catatan: `**Kenapa mahal:** kecocokan persis cukup dicari di kamus, satu langkah per baris. Kemiripan tidak punya kunci, sehingga setiap baris dibandingkan dengan semua baris lain: n(n − 1) / 2. Data dua kali lebih banyak berarti empat kali lebih lama.

**Jalan keluarnya:** urutkan menurut vendor dan nilai, lalu berhenti membandingkan begitu nilainya sudah terlalu jauh. Hasilnya sama, dengan pekerjaan yang jauh lebih sedikit.`
    },
    {
      petunjuk: 'Hitung transaksi di 95% sampai 100% ambang dan di 100% sampai 105%. Kalau wajar, jumlahnya kira-kira sama.',
      bahasa: 'python',
      kode: `import random
r = random.Random(11)
AMBANG = 10_000_000
D = [int(r.lognormvariate(14.8, 1.1)) for _ in range(4000)] + [r.randint(9_550_000, 9_990_000) for _ in range(70)]
def pita(a, b):
    return sum(a * AMBANG <= x < b * AMBANG for x in D)
for a in (0.85, 0.90, 0.95, 1.00, 1.05, 1.10):
    n = pita(a, a + 0.05)
    print(f"{100 * a:>4.0f}% - {100 * (a + 0.05):.0f}%  {n:>4}  {'#' * (n // 2)}{'  <- tepat di bawah ambang' if a == 0.95 else ''}")`,
      keluaran: `  85% - 90%    45  ######################
  90% - 95%    40  ####################
  95% - 100%   103  ###################################################  <- tepat di bawah ambang
 100% - 105%    27  #############
 105% - 110%    30  ###############
 110% - 115%    35  #################`,
      catatan: `Pita-pita lainnya saling berdekatan dan turun perlahan. Satu pita menonjol, tepat di bawah ambang.

**Mencari ambangnya:** biasanya ada di surat keputusan tentang pendelegasian wewenang, atau di peraturan pengadaan. Tanyakan juga apakah ambangnya pernah berubah. Kalau tahun lalu Rp5 juta dan sekarang Rp10 juta, ujinya harus dipisah menurut tahun.

Penumpukan bukan bukti pemecahan. Bisa saja ada barang yang memang harganya Rp9,9 juta. Langkah berikutnya: lihat apakah dalam satu pekan ada beberapa pembelian ke vendor yang sama.`
    },
    {
      petunjuk: 'Harapan = log10(1 + 1/d). Selisihnya dihitung dalam poin persen.',
      bahasa: 'python',
      kode: `import random
from collections import Counter
from math import log10
r = random.Random(11)
D = [int(10 ** r.uniform(4, 8)) for _ in range(4000)] + [r.choice([9_500_000, 9_750_000, 9_900_000]) for _ in range(300)]
c = Counter(int(str(x)[0]) for x in D)
beda = {}
for d in range(1, 10):
    ada, harap = 100 * c[d] / len(D), 100 * log10(1 + 1 / d)
    beda[d] = ada - harap
    print(f"{d}  ada {ada:5.1f}%  harapan {harap:5.1f}%  selisih {beda[d]:+5.1f}")
print("kelebihan terbesar: digit", max(beda, key=beda.get))`,
      keluaran: `1  ada  28.5%  harapan  30.1%  selisih  -1.6
2  ada  16.3%  harapan  17.6%  selisih  -1.3
3  ada  11.6%  harapan  12.5%  selisih  -0.9
4  ada   8.3%  harapan   9.7%  selisih  -1.4
5  ada   7.0%  harapan   7.9%  selisih  -1.0
6  ada   6.3%  harapan   6.7%  selisih  -0.4
7  ada   5.7%  harapan   5.8%  selisih  -0.1
8  ada   5.1%  harapan   5.1%  selisih  +0.0
9  ada  11.3%  harapan   4.6%  selisih  +6.7
kelebihan terbesar: digit 9`,
      catatan: `Digit 9 seharusnya paling jarang, tetapi di sini jauh di atas harapannya. Hampir semua digit lain **terdorong turun** sedikit, karena jumlahnya harus tetap 100%.

Karena itu yang dicari adalah **kelebihan** terbesar, bukan selisih terbesar ke arah mana pun. Kekurangan di digit lain biasanya hanya akibat.

Sebelum percaya hasilnya, periksa syaratnya: datanya melintasi beberapa orde besaran, tidak punya batas atas yang sempit, dan jumlahnya cukup banyak.`
    },
    {
      petunjuk: 'Saring baris yang digit pertamanya menyimpang, lalu kelompokkan menurut rentang nilai dan menurut pihak.',
      bahasa: 'python',
      kode: `import random
from collections import Counter
r = random.Random(11)
D = [(f"V{r.randint(1, 60):02}", int(10 ** r.uniform(4, 8))) for _ in range(4000)] + [("V23", r.choice([9_500_000, 9_750_000, 9_900_000])) for _ in range(300)]
S = [(v, n) for v, n in D if str(n)[0] == "9"]
print(len(S), "baris berdigit awal 9")
rentang = Counter(10 ** (len(str(n)) - 1) * 9 for _, n in S)
for a, j in sorted(rentang.items()):
    print(f"  mulai Rp{a:>11,}".replace(",", "."), f"{j:>4}")
print("menurut vendor:", Counter(v for v, _ in S).most_common(3))`,
      keluaran: `498 baris berdigit awal 9
  mulai Rp     90.000   46
  mulai Rp    900.000   53
  mulai Rp  9.000.000  341
  mulai Rp 90.000.000   58
menurut vendor: [('V23', 302), ('V49', 8), ('V42', 7)]`,
      catatan: `Kelebihannya **mengelompok** di satu rentang (Rp9 jutaan) dan di satu vendor (V23). Tiga rentang lainnya berisi jumlah yang wajar.

Kalau kelebihannya tersebar rata di semua rentang dan semua vendor, sebabnya kemungkinan bukan kecurangan, melainkan sifat datanya, misalnya banyak harga yang berakhiran 9.900.

Yang ditulis di laporan bukan "digit 9 terlalu banyak", melainkan "300 pembayaran ke satu vendor bernilai Rp9,5 juta sampai Rp9,9 juta, tepat di bawah ambang Rp10 juta".`
    },
    {
      petunjuk: 'Buat data yang bersih dulu, ukur penyimpangan alaminya, lalu sisipkan 30 dan 600 baris.',
      bahasa: 'python',
      kode: `import random
from collections import Counter
from math import log10
def selisih4(anomali):
    r = random.Random(42)
    D = [int(10 ** r.uniform(4, 8)) for _ in range(5000)] + [r.randint(48_000_000, 49_900_000) for _ in range(anomali)]
    c = Counter(str(x)[0] for x in D)
    return 100 * c["4"] / len(D) - 100 * log10(1 + 1 / 4)
wajar = max(abs(100 * sum(str(int(10 ** random.Random(s * 7919 + i).uniform(4, 8)))[0] == "4" for i in range(5000)) / 5000 - 100 * log10(1.25)) for s in range(20))
print(f"penyimpangan digit 4 pada 20 data bersih: paling besar {wajar:.1f} poin")
for n in (0, 30, 600):
    print(f"{n:>3} baris disisipkan ({100 * n / (5000 + n):4.1f}%): digit 4 {selisih4(n):+.1f} poin")`,
      keluaran: `penyimpangan digit 4 pada 20 data bersih: paling besar 0.9 poin
  0 baris disisipkan ( 0.0%): digit 4 +0.0 poin
 30 baris disisipkan ( 0.6%): digit 4 +0.6 poin
600 baris disisipkan (10.7%): digit 4 +9.7 poin`,
      catatan: `Dengan **30 baris**, penyimpangannya masih di dalam rentang yang juga muncul pada data bersih. Uji ini tidak bisa membedakannya. Dengan **600 baris**, penyimpangannya berkali-kali lipat di atas rentang itu.

**Kesimpulannya:** Benford menangkap pola yang meluas. Tiga puluh faktur palsu akan lolos, dan hasil "sesuai Benford" tidak boleh ditulis sebagai "tidak ada kecurangan". Untuk yang sedikit tetapi besar, periksa langsung transaksi dengan nilai terbesar.`
    },
    {
      petunjuk: 'Berapa lama nilai yang tumbuh 7% per tahun berada di angka 1-an, dan berapa lama di 9-an? Apakah nomor urut tumbuh seperti itu?',
      jawab: `Benford muncul pada besaran yang tumbuh **secara berlipat**. Dari 100 ke 200 harus tumbuh 100%, sedangkan dari 900 ke 1000 hanya 11%. Jadi nilainya lebih lama berada di angka awal 1.

Nomor urut tumbuh **satu demi satu**. Dari 100 ke 200 ada 100 nomor, dan dari 900 ke 1000 juga 100 nomor. Setiap angka awal mendapat jumlah yang sama.`,
      bahasa: 'python',
      kode: `from collections import Counter
awal = lambda xs: [round(100 * Counter(str(int(x))[0] for x in xs)[d] / len(xs)) for d in "123456789"]
print("nomor urut 1-999 :", awal(range(1, 1000)))
print("tumbuh 7%        :", awal([100 * 1.07 ** t for t in range(340)]))
print("nomor urut 1-1999:", awal(range(1, 2000)))`,
      keluaran: `nomor urut 1-999 : [11, 11, 11, 11, 11, 11, 11, 11, 11]
tumbuh 7%        : [30, 18, 12, 10, 8, 6, 6, 6, 6]
nomor urut 1-1999: [56, 6, 6, 6, 6, 6, 6, 6, 6]`,
      catatan: 'Baris ketiga adalah jebakan. Nomor urut yang berhenti di 1999 juga penuh angka 1, tetapi sebabnya hanya karena **titik berhentinya**, bukan karena ada pertumbuhan. Kalau berhenti di 9999, kelebihannya hilang.'
    },
    {
      petunjuk: 'Untuk setiap uji: apa yang dicari, dan pengetahuan apa yang membuat hasilnya punya arti?',
      jawab: `| Uji | Yang dicari | Yang harus kamu ketahui dulu |
|---|---|---|
| Pembatalan per kasir per 100 transaksi | kasir dengan pembatalan jauh di atas yang lain | siapa yang menjaga kasir cepat, karena salah tekan memang lebih sering di sana |
| Transaksi di luar jam buka | ada yang masuk setelah tutup | jam tutup sebenarnya, dan apakah pesanan katering dicatat malam hari |
| Nomor nota yang melompat | nota yang hilang atau dihapus | apakah aplikasi melewatkan nomor saat pembayaran gagal |

**Ketiganya murah**, masing-masing hanya beberapa baris kode. Yang mahal adalah pengetahuan di kolom terakhir.

Tanpa pengetahuan itu, kasir cepat akan dituduh dan katering dianggap mencurigakan. Habiskan satu jam bertanya kepada orang yang bekerja di sana **sebelum** menjalankan ujinya.`
    }
  ]
});


TOPICS.push({
  id: 'audit-kontinuitas',
  judul: 'Audit Kelangsungan Usaha & Pengendalian Akses',
  kategori: 'audit',
  tag: ['RTO', 'RPO', 'pencadangan', 'DRP', 'akses logik', 'akses fisik', 'akun yatim'],
  ringkas: 'Situs siaga panas memangkas nyaris seluruh kerugian berhenti — dan tetap kalah dari cadangan awan biasa.',

  fungsi: `**Menentukan seberapa cepat sistem harus pulih dan seberapa banyak data boleh hilang, dengan angka yang bisa dipertanggungjawabkan.**

Terpakai di:

- **Merancang strategi pencadangan** untuk sistem apa pun yang kamu bangun — termasuk proyek sendiri
- **Menjawab pertanyaan "berapa sering harus dicadangkan"** dengan hitungan, bukan dengan kebiasaan
- **Audit nyata** — pengendalian akses logik dan fisik adalah dua bagian yang hampir selalu diperiksa dan hampir selalu berbuah
- **Pengelolaan hak akses** di organisasi mana pun, termasuk organisasi mahasiswa
- **Tugas akhir** yang membahas manajemen risiko atau kesiapan sistem

Yang paling mengubah cara berpikir: **RTO yang paling cepat bukan yang terbaik.** Situs siaga panas memangkas kerugian berhenti hampir habis, tetapi biayanya sendiri melampaui penghematannya. RTO yang benar adalah titik di mana **total biayanya terkecil** — dan itu satu-satunya cara menetapkannya tanpa mengarang.

Dan temuan audit yang paling sering muncul di seluruh dunia: **cadangan yang berjalan setiap malam tetapi belum pernah sekali pun dipulihkan.** Laporannya hijau, pekerjaannya berhasil, dan tidak ada satu pun tanda bahwa berkasnya tidak bisa dipakai.`,
  feynman: {
    inti: `Bayangkan **buku catatan penting** yang kamu fotokopi setiap malam.

**RPO** menjawab: kalau bukunya hilang, berapa banyak catatan yang boleh ikut hilang? Bila fotokopi terakhir kemarin malam, yang hilang paling banyak catatan satu hari. Makin sering memfotokopi, makin kecil yang hilang.

**RTO** menjawab: berapa lama kamu boleh tidak bisa bekerja sampai buku penggantinya siap? Fotokopi yang disimpan di laci kantor cepat diambil; fotokopi di rumah nenek di kota lain lebih aman dari kebakaran, tetapi lebih lama diambil.

Cadangan yang belum pernah dicoba dipulihkan belum bisa disebut cadangan. Dan fotokopi yang disimpan di laci yang sama dengan bukunya ikut terbakar bersamanya.

Bagian kedua topik ini, **pengendalian akses**, seperti mencocokkan daftar pemegang kunci kantor dengan daftar pegawai yang masih bekerja.`,
    istilah: [
      { awam: 'catatan yang boleh hilang', teknis: 'RPO (recovery point objective)' },
      { awam: 'berapa lama boleh berhenti', teknis: 'RTO (recovery time objective)' },
      { awam: 'fotokopi setiap malam', teknis: 'jadwal pencadangan' },
      { awam: 'mencoba memakai fotokopinya', teknis: 'uji pemulihan (restore test)' },
      { awam: 'kantor cadangan yang siap dipakai', teknis: 'hot site, warm site, cold site' },
      { awam: 'rencana saat kantor tidak bisa dipakai', teknis: 'BCP dan DRP' },
      { awam: 'daftar pemegang kunci dicocokkan dengan daftar pegawai', teknis: 'user access review' }
    ],
    uji: [
      'Kenapa RTO dan RPO harus dihitung terpisah?',
      'Kenapa cadangan harus diuji dengan memulihkannya sungguhan?',
      'Seorang pegawai berhenti bekerja. Bukti apa saja yang kamu minta untuk memastikan aksesnya sudah dicabut tepat waktu?'
    ]
  },

  praktik: {
    tujuan: 'Kamu punya angka RTO dan RPO yang berasal dari hitungan untuk satu sistem nyata, satu uji pemulihan yang benar-benar dijalankan, dan satu pencocokan daftar akun terhadap daftar orang yang berhak.',
    alat: ['Satu sistem yang kamu kelola atau bisa kamu akses (proyek sendiri, sistem organisasi)', 'Daftar pengguna sistem itu', 'Daftar anggota atau pegawai aktif dari sumber lain', 'Spreadsheet untuk hitungan biaya'],
    langkah: [
      { judul: 'Pisahkan RTO dari RPO sebelum menghitung apa pun',
        isi: `**RTO** menjawab berapa lama sistem boleh mati. **RPO** menjawab berapa banyak data boleh hilang.

Keduanya berdiri sendiri, dan mencampurnya menghasilkan keputusan yang salah. Sistem bisa pulih dalam lima menit (RTO bagus) tetapi kehilangan data sehari penuh (RPO buruk) — kalau cadangannya cuma dibuat tiap malam.` },
      { judul: 'Ubah frekuensi cadangan menjadi jumlah data yang hilang',
        isi: `Taksir laju transaksi per jam pada sistemmu, lalu untuk tiap pilihan frekuensi cadangan hitung \`laju x jarak antar cadangan\`.

Yang dipakai **jarak penuh antar cadangan**, bukan rata-rata — karena RPO terburuk terjadi kalau kegagalan datang tepat sebelum cadangan berikutnya, dan itulah yang harus direncanakan.` },
      { judul: 'Taksir kerugian per jam berhenti',
        isi: `Angka ini yang membuat seluruh hitungan berikutnya mungkin. Untuk usaha: pendapatan per jam yang hilang. Untuk layanan publik: biaya penanganan manual dan keluhan.

Taksiran kasar sudah cukup berguna. Yang tidak berguna adalah tidak punya angkanya sama sekali — karena tanpa itu, setiap perdebatan tentang RTO berakhir pada siapa yang paling keras berbicara.` },
      { judul: 'Bandingkan total biaya beberapa strategi pemulihan',
        isi: `Untuk tiap strategi, hitung \`total = biaya strategi + (kerugian per jam x RTO)\`.

Urutkan dari total terkecil. Yang muncul di puncak hampir selalu **bukan** yang tercepat, dan itu hasil yang paling berguna dari seluruh langkah ini.` },
      { judul: 'Lakukan satu pemulihan sungguhan',
        isi: `Ambil cadangan terakhirmu, pulihkan ke tempat terpisah, dan **buka datanya**. Catat berapa lama waktunya.

Ini langkah yang paling sering dilewati dan paling menentukan. Sebelum kamu melakukannya sekali, kamu tidak punya cadangan — kamu punya berkas yang kamu **harap** merupakan cadangan.

Waktu yang kamu catat itu RTO nyatamu, dan biasanya jauh lebih besar dari yang diperkirakan.` },
      { judul: 'Periksa di mana cadangan dan kuncinya disimpan',
        isi: `Kalau cadangannya berada di rak yang sama dengan peladennya, satu kebakaran menghabiskan keduanya. Kalau cadangannya terenkripsi dan kuncinya cuma ada di peladen yang rusak, datanya ada dan tidak bisa dibuka.

Periksa keduanya secara terpisah. Yang kedua sering luput karena enkripsi terasa seperti tindakan yang selalu benar.` },
      { judul: 'Cocokkan daftar akun dengan daftar orang yang berhak',
        isi: `Ambil dua daftar: pengguna sistem, dan anggota atau pegawai aktif dari sumber lain.

Cari tiga hal: akun milik orang yang **sudah keluar**, akun yang **tidak ada pemiliknya** di daftar mana pun, dan akun aktif yang **lama tidak dipakai**.

Ini salah satu uji audit yang paling murah dan paling sering berbuah. Hampir tidak ada organisasi yang lolos bersih.` },
      { judul: 'Periksa akses fisiknya juga',
        isi: `Minta daftar pemegang kunci atau kartu akses ruang peladen, lalu cocokkan dengan siapa yang benar-benar membutuhkannya.

Daftar itu hampir selalu lebih panjang dari seharusnya, karena akses diberikan saat dibutuhkan dan tidak pernah dicabut saat tidak lagi dibutuhkan.` }
    ],
    cek: [
      'Angka RTO dan RPO-mu berasal dari hitungan biaya, bukan dari perasaan atau kebiasaan',
      'Kamu sudah pernah memulihkan cadanganmu sekali dan mencatat waktunya',
      'Cadanganmu berada di tempat yang berbeda dari sistemnya, dan kuncinya disimpan terpisah',
      'Kamu sudah mencocokkan daftar akun dengan daftar orang yang berhak, dan menindaklanjuti yang tidak cocok'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa pemulihan tercepat bukan yang terbaik',

  konsep: `Bagian audit ini menjawab satu pertanyaan yang setiap organisasi punya jawabannya dan hampir tidak ada yang punya alasannya: **seberapa siap kita kalau sistemnya mati?**

**RTO dan RPO: dua angka yang sering tertukar**

| Istilah | Menjawab | Ditentukan oleh |
|---|---|---|
| **RTO** — Recovery Time Objective | berapa lama sistem boleh **mati** | kecepatan pemulihan |
| **RPO** — Recovery Point Objective | berapa banyak data boleh **hilang** | seberapa sering dicadangkan |

Keduanya berdiri sendiri, dan itu bagian yang paling sering keliru.

Sebuah sistem bisa punya RTO sangat baik dan RPO sangat buruk sekaligus: peladen cadangan siap menyala dalam lima menit, tetapi datanya berasal dari cadangan tadi malam. Sistemnya hidup kembali dengan cepat — **kehilangan seluruh transaksi hari ini**.

Kebalikannya juga mungkin: replikasi berjalan tiap detik (RPO nyaris nol), tetapi tidak ada satu pun prosedur menyalakannya, sehingga butuh tiga hari untuk pulih.

**Frekuensi cadangan menentukan RPO**

| Frekuensi | RPO terburuk | Transaksi hilang (laju 500/jam) |
|---|---|---|
| tiap 5 menit | 5 menit | 41 |
| tiap jam | 1 jam | 500 |
| tiap 6 jam | 6 jam | 3.000 |
| tiap malam | 1 hari | 12.000 |
| tiap pekan | 7 hari | 84.000 |

Perhatikan kata **terburuk**. Yang dipakai bukan rata-rata setengah jarak, melainkan **jarak penuh antar cadangan** — karena kegagalan tidak memilih waktu, dan yang harus direncanakan adalah kemungkinan ia datang tepat sebelum cadangan berikutnya.

Dan perhatikan lompatan dari "tiap malam" ke "tiap pekan": tujuh kali jaraknya, tujuh kali datanya. Hubungannya lurus, jadi tidak ada titik ajaib — cuma pilihan biaya.

**Menentukan RTO yang layak**

Di sini letak gagasan paling berguna dari seluruh topik ini.

Setiap strategi pemulihan punya dua biaya: **biaya strategi itu sendiri**, dan **kerugian karena berhenti** selama pemulihannya. Yang kedua sebanding dengan RTO.

\`total = biaya strategi + (kerugian per jam x RTO)\`

Dengan kerugian berhenti Rp 25 juta per jam:

| Strategi | RTO | Biaya | Rugi berhenti | **Total** |
|---|---|---|---|---|
| Pulihkan dari pita cadangan | 48 jam | 5 jt | 1.200 jt | 1.205 jt |
| **Cadangan di awan, pulih manual** | **8 jam** | **60 jt** | **200 jt** | **260 jt** |
| Situs siaga dingin | 24 jam | 40 jt | 600 jt | 640 jt |
| Situs siaga hangat | 4 jam | 180 jt | 100 jt | 280 jt |
| Situs siaga panas | 0,5 jam | 600 jt | 12 jt | 612 jt |

Yang menang bukan yang tercepat.

Situs siaga panas memangkas kerugian berhenti dari 1.200 juta menjadi **12 juta** — nyaris habis. Dan tetap kalah, karena biayanya sendiri 600 juta.

Ini satu-satunya cara menetapkan RTO yang bisa dipertanggungjawabkan: bukan "secepat mungkin", melainkan **titik di mana total biayanya terkecil**.

Perhatikan juga bentuk kurvanya. Dari 48 jam ke 8 jam, totalnya turun tajam. Dari 8 jam ke 4 jam, totalnya justru **naik** sedikit. Ada titik balik, dan menemukannya adalah seluruh isi pekerjaan ini.

**Temuan yang paling sering ditemukan auditor**

| Temuan | Akibatnya |
|---|---|
| **Cadangan berjalan, tak pernah dipulihkan** | tidak ada yang tahu apakah bisa dipakai |
| Cadangan di rak yang sama dengan peladen | satu kebakaran menghabiskan keduanya |
| Kunci enkripsi cadangan ikut hilang | datanya ada, tidak bisa dibuka |
| Prosedur pemulihan cuma di kepala satu orang | orang itu cuti saat kejadian |
| DRP ditulis bertahun lalu, belum pernah diuji | separuh sistem di dalamnya sudah tidak ada |

Yang pertama paling berbahaya, dan justru **karena laporannya hijau**.

Pekerjaan cadangan berhasil setiap malam. Log-nya bersih. Ukuran berkasnya wajar. Tidak ada satu pun tanda bahwa berkas itu tidak bisa dipulihkan — sampai hari ketika ia dibutuhkan, dan itu hari yang paling buruk untuk menemukannya.

Karena itu pertanyaan auditor bukan *"apakah dicadangkan"*. Pertanyaannya: **"kapan terakhir kali dipulihkan, dan siapa yang menyaksikannya?"**

Dua pertanyaan itu tidak bisa dijawab dengan dokumen. Ia hanya bisa dijawab dengan kejadian.

**Pengendalian akses logik**

Uji yang paling murah di seluruh audit SI, dan hampir selalu berbuah. Bahannya dua daftar: **pengguna sistem** dan **pegawai aktif dari HR**.

Yang dicari:

- akun milik orang yang **sudah keluar** dan masih hidup
- **akun yatim** — ada di sistem, tidak ada pemiliknya di daftar mana pun
- akun aktif yang **lama tidak dipakai** — 90 hari, 200 hari, 400 hari
- yang di antara semua itu punya **hak istimewa**

Yang paling gawat kombinasi terakhir: **akun berhak istimewa yang tidak ada pemiliknya**. Kalau akun itu dipakai untuk sesuatu, tidak ada seorang pun yang bisa dimintai keterangan — dan jejak yang ditinggalkannya tidak menunjuk siapa pun.

Kenapa masalah ini ada di mana-mana? Karena bentuk permintaannya asimetris. **Memberi** hak akses selalu ada yang meminta, dengan alasan yang mendesak dan jelas. **Mencabut** hak akses tidak ada yang meminta — orang yang keluar tidak akan mengingatkan, dan atasannya sudah selesai memikirkannya.

Jadi hak akses **menumpuk** secara alami, sepanjang karier setiap orang, di setiap organisasi, kecuali ada yang memeriksanya secara berkala.

**Pengendalian akses fisik**

| Kendali | Yang dijaminnya |
|---|---|
| Pintu ruang peladen berkunci kartu | siapa yang masuk tercatat |
| Daftar tamu dan pendamping | tidak ada orang luar sendirian |
| Kamera menghadap rak | kejadian bisa ditelusuri |
| Kabel dan panel terkunci | tidak bisa dicabut diam-diam |
| Berkas cetak dikunci | data keluar bukan cuma lewat jaringan |

Bagian ini sering dianggap urusan satpam, bukan urusan TI. Padahal ia yang menentukan apakah seluruh kendali lainnya berarti.

Kendali logik seketat apa pun bisa dilewati oleh orang yang **berdiri di depan peladennya**. Mencabut cakram dan membawanya pulang tidak butuh satu pun kata sandi, tidak menyentuh satu pun kendali aplikasi, dan tidak meninggalkan satu pun baris log.

Uji yang lazim dan hampir selalu menemukan sesuatu: minta daftar pemegang kartu akses ruang peladen, lalu cocokkan dengan siapa yang benar-benar membutuhkannya. Daftar itu hampir selalu lebih panjang — dengan pola yang sama seperti hak akses logik, dan dengan sebab yang sama.`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# total = biaya strategi + (rugi per jam x RTO)\n# rugi berhenti Rp 25 juta / jam,  semua angka dalam JUTA\n#\n#   strategi                          RTO  biaya  rugi  total\n#   Pulihkan dari pita cadangan      48 j      5  1200   1205\n#   Situs siaga dingin               24 j     40   600    640\n#   Cadangan di awan, pulih manual    8 j     60   200    260  <-- menang\n#   Situs siaga hangat                4 j    180   100    280\n#   Situs siaga panas               0.5 j    600    12    612\n#\n# Dari 48 j ke 8 j: total TURUN tajam.\n# Dari  8 j ke 4 j: total NAIK sedikit. Ada titik balik.',
      penjelasan: `Satu tabel yang menyelesaikan perdebatan yang di banyak organisasi berlangsung bertahun-tahun tanpa kesimpulan.

Perdebatannya selalu berbentuk sama. Bagian TI mengusulkan situs siaga; keuangan menolak karena mahal; dan karena tidak ada satu pun angka yang disepakati, yang menang adalah yang lebih gigih. Biasanya keuangan, sampai terjadi kegagalan besar, sesudah itu biasanya TI — dan keduanya kali ini juga tanpa angka.

Yang memutus kebuntuan itu satu bilangan: **kerugian per jam berhenti**.

Angka itu mengubah RTO dari urusan selera menjadi urusan aritmetika. Sebelum ada angka itu, "secepat mungkin" dan "secukupnya saja" adalah dua pendapat yang sama-sama tidak bisa dibantah.

Sekarang baca tabelnya dari atas.

**Pita cadangan.** Biayanya nyaris tidak ada — 5 juta setahun. Tetapi RTO-nya 48 jam, dan 48 jam berhenti berbiaya **1.200 juta**. Totalnya 1.205 juta, yang terburuk di seluruh daftar.

Ini bentuk kesalahan yang paling umum di organisasi kecil: memilih yang paling murah, dan membayar dua ratus kali lipatnya di tempat yang tidak masuk anggaran mana pun.

**Situs siaga panas.** Kebalikannya. RTO setengah jam, kerugian berhenti cuma **12 juta** — nyaris habis dipangkas.

Dan totalnya 612 juta, lebih dari dua kali pemenangnya.

Perhatikan apa yang terjadi di sini, karena bentuknya penting: penghematan yang bisa diperoleh **ada batasnya**. Kerugian berhenti tidak bisa turun di bawah nol. Begitu ia sudah nyaris nol, uang tambahan berapa pun tidak lagi menghemat apa pun — dan setiap rupiah tambahan menjadi biaya bersih.

Ini bentuk umum dari **imbal hasil yang menurun**, dan ia berlaku di banyak keputusan teknis lain: menambah uji, menambah pemantauan, menambah lapisan keamanan. Semuanya punya titik di mana tambahan berikutnya lebih mahal daripada masalah yang dicegahnya.

**Pemenangnya: cadangan di awan dengan pemulihan manual.** RTO 8 jam, total 260 juta.

Bukan yang tercepat. Bukan yang termurah. Ia yang totalnya terkecil.

Sekarang bagian yang paling berguna dari tabel ini: **bentuk kurvanya**.

Dari 48 jam ke 8 jam, totalnya turun dari 1.205 menjadi 260 — turun tajam. Dari 8 jam ke 4 jam, totalnya naik dari 260 menjadi 280 — **naik**.

Ada titik balik, dan pemenangnya duduk tepat di situ. Yang dilakukan hitungan ini bukan mencari yang paling cepat atau paling murah; ia mencari **titik baliknya**.

Dua peringatan, keduanya penting supaya angka ini tidak dipakai keliru.

**Pertama, kerugian per jam sering tidak lurus.** Berhenti satu jam mungkin berbiaya 25 juta, tetapi berhenti tiga hari bisa berbiaya jauh lebih dari 72 x 25 juta — karena pelanggan pindah, kontrak batal, dan reputasi rusak dengan cara yang tidak kembali. Untuk RTO panjang, kerugiannya melengkung naik, dan itu memperkuat strategi yang lebih cepat.

**Kedua, ada kerugian yang tidak bisa diuangkan.** Rumah sakit yang sistemnya mati, layanan darurat yang tidak bisa diakses, data pasien yang hilang — pada kasus seperti itu hitungan ini dipakai untuk memilih **di antara strategi yang semuanya sudah memenuhi syarat minimum**, bukan untuk menentukan syarat minimumnya.

Untuk sebagian besar sistem, hitungan ini cukup. Dan untuk sebagian besar sistem, hitungan ini juga jauh lebih baik daripada apa yang dipakai sekarang — yaitu tidak ada.`
    },
    {
      bahasa: 'python',
      kode: '# Dua daftar dicocokkan: PENGGUNA SISTEM  x  PEGAWAI AKTIF (HR)\n#\n#   akun         status HR         login   temuan\n#   andi         aktif             2 h     wajar\n#   budi         keluar           95 h     akun masih hidup\n#   dedi         keluar           12 h     masih hidup + HAK ISTIMEWA\n#   fani         aktif           400 h     tidak dipakai 400 hari\n#   svc_backup   layanan           0 h     wajar (akun layanan)\n#   admin_lama   tidak ada di HR  500 h    AKUN YATIM + HAK ISTIMEWA\n#\n# 5 dari 8 akun bermasalah.\n#\n# Yang paling gawat baris terakhir: akun berhak istimewa\n# yang TIDAK ADA PEMILIKNYA. Kalau dipakai, tidak ada\n# seorang pun yang bisa dimintai keterangan.',
      penjelasan: `Uji termurah di seluruh audit sistem informasi, dan yang paling jarang gagal menemukan sesuatu.

Bahannya cuma dua daftar, dan keduanya sudah ada — tidak perlu alat, tidak perlu akses istimewa, tidak perlu memahami kode aplikasinya. Satu daftar pengguna dari sistem, satu daftar pegawai aktif dari HR, lalu dicocokkan.

Yang keluar dari pencocokan itu selalu mengejutkan orang yang mengelola sistemnya sendiri.

Mari baca temuannya satu per satu, karena masing-masing bentuknya berbeda.

**Akun orang yang sudah keluar.** Bentuk paling langsung. Orangnya sudah tidak bekerja di sana, akunnya masih bisa dipakai.

Perhatikan \`budi\`: keluar, terakhir login 95 hari lalu. Dan \`dedi\`: keluar, terakhir login **12 hari lalu** — artinya ia masih memakainya setelah keluar, atau seseorang memakainya.

Yang kedua jauh lebih gawat, dan bedanya cuma satu kolom.

**Akun yatim.** \`admin_lama\` tidak ada di daftar HR sama sekali — bukan pegawai aktif, bukan mantan pegawai. Tidak ada yang tahu milik siapa.

Bagaimana ini terjadi? Biasanya begini: akun dibuat untuk keperluan sementara oleh orang yang sekarang sudah pindah, tidak pernah didaftarkan ke siapa pun, dan tidak ada yang berani menghapusnya karena tidak ada yang tahu apa yang bergantung padanya.

Dan itu ketakutan yang beralasan — di banyak sistem, akun tanpa pemilik ternyata dipakai oleh satu tugas terjadwal yang tidak terdokumentasi.

**Akun aktif yang lama tidak dipakai.** \`fani\` masih pegawai aktif, tetapi 400 hari tidak login. Ini bukan pelanggaran, tetapi ia **permukaan serangan tanpa manfaat**: akun yang bisa dijebol dan tidak akan ada yang menyadarinya, karena pemiliknya toh tidak pernah masuk.

**Akun layanan.** \`svc_backup\` berstatus "layanan" dan login 0 hari — dan itu **wajar**. Akun ini dipakai program, bukan orang.

Baris ini disengaja ada di contoh, karena inilah yang paling sering salah dinilai: auditor pemula menandai seluruh akun yang tidak ada di daftar HR sebagai temuan, lalu daftarnya penuh dengan akun layanan yang memang seharusnya begitu.

Akun layanan tetap perlu diperiksa, tetapi dengan pertanyaan yang berbeda: siapa **penanggung jawabnya**, apa haknya, dan apakah kata sandinya pernah diganti.

Sekarang **kombinasi yang paling gawat**, dan ia bukan salah satu dari yang di atas.

Akun yatim **berhak istimewa**.

Pikirkan bentuk risikonya. Kalau akun itu dipakai untuk mengubah data, menghapus log, atau memberi hak kepada akun lain, jejaknya akan ada — dan jejak itu **tidak menunjuk siapa pun**. Tidak ada orang yang bisa dimintai keterangan, tidak ada yang bisa dikonfrontasi, tidak ada yang bisa dimintai penjelasan.

Akun tanpa pemilik meniadakan **akuntabilitas**, dan akuntabilitas adalah dasar yang di atasnya seluruh kendali lain berdiri. Log yang tidak menunjuk orang cuma catatan kejadian, bukan bukti.

Terakhir, kenapa masalah ini ada di **hampir setiap** organisasi, termasuk yang dikelola dengan baik.

Karena permintaannya asimetris. Memberi hak akses selalu ada yang meminta — dengan alasan yang mendesak, jelas, dan biasanya benar. Mencabut hak akses **tidak ada yang meminta**: orang yang keluar tidak akan mengingatkan, dan atasannya sudah selesai memikirkan urusan itu.

Jadi hak akses menumpuk secara alami. Bukan karena kelalaian seseorang, melainkan karena tidak ada satu pun kekuatan yang mendorong ke arah sebaliknya.

Yang memperbaikinya cuma satu hal: **pemeriksaan berkala yang dijadwalkan**, dijalankan meski tidak ada yang memintanya. Dan karena ujinya cuma pencocokan dua daftar, tidak ada alasan biaya untuk tidak melakukannya tiap bulan.`
    }
  ],

  kode: { python: String.raw`# ============================================
# Audit kelangsungan usaha & pengendalian akses
# ============================================

# --------------------------------------------
# 1. RTO dan RPO: dua angka yang sering tertukar
# --------------------------------------------
print("--- RTO vs RPO ---")
print("  RTO — Recovery Time Objective")
print("      berapa lama sistem boleh MATI")
print("      dijawab oleh: kecepatan pemulihan")
print("")
print("  RPO — Recovery Point Objective")
print("      berapa banyak data boleh HILANG")
print("      dijawab oleh: seberapa sering dicadangkan")
print("")
print("  Keduanya berdiri sendiri. Sistem bisa pulih dalam lima")
print("  menit (RTO bagus) tetapi kehilangan data sehari penuh")
print("  (RPO buruk) -- kalau cadangannya cuma dibuat tiap malam.")

# --------------------------------------------
# 2. Frekuensi cadangan menentukan RPO
# --------------------------------------------
print("")
print("--- cadangan tiap berapa lama? ---")
print("  " + "frekuensi".ljust(22) + "RPO terburuk".rjust(15)
      + "transaksi hilang".rjust(19))
LAJU = 500          # transaksi per jam
FREK = [("tiap 5 menit", 5/60), ("tiap jam", 1), ("tiap 6 jam", 6),
        ("tiap malam (24 jam)", 24), ("tiap pekan", 168)]
for nama, jam in FREK:
    hilang = int(LAJU * jam)
    if jam < 1:
        rpo = "%.0f menit" % (jam * 60)
    elif jam < 24:
        rpo = "%.0f jam" % jam
    else:
        rpo = "%.0f hari" % (jam / 24)
    print("  " + nama.ljust(22) + rpo.rjust(15)
          + f"{hilang:>19,}".replace(",", "."))
print("")
print("  Laju " + str(LAJU) + " transaksi/jam. RPO terburuk terjadi kalau")
print("  kegagalan datang tepat SEBELUM cadangan berikutnya --")
print("  jadi yang dipakai bukan rata-rata, melainkan jarak")
print("  penuh antar cadangan.")

# --------------------------------------------
# 3. Biaya pemulihan vs biaya berhenti
# --------------------------------------------
print("")
print("--- menentukan RTO yang layak ---")
RUGI_PER_JAM = 25_000_000
STRATEGI = [
    ("Pulihkan dari pita cadangan",  48,     5_000_000),
    ("Cadangan di awan, pulih manual", 8,   60_000_000),
    ("Situs siaga dingin",            24,   40_000_000),
    ("Situs siaga hangat",             4,  180_000_000),
    ("Situs siaga panas / aktif ganda", 0.5, 600_000_000),
]
print("  kerugian berhenti: Rp "
      + f"{RUGI_PER_JAM:,}".replace(",", ".") + " per jam")
print("")
def juta(n):
    return ("%.0f" % (int(n) / 1_000_000)).rjust(7)

print("  (semua angka dalam JUTA rupiah)")
print("")
print("  " + "strategi".ljust(30) + "RTO".rjust(7)
      + "biaya".rjust(8) + "rugi".rjust(8) + "total".rjust(9))
terbaik = None
for nama, rto, biaya in STRATEGI:
    rugi = int(RUGI_PER_JAM * rto)
    total = biaya + rugi
    if terbaik is None or total < terbaik[0]:
        terbaik = (total, nama, rto)
    rto_t = ("%.1f j" % rto) if rto < 1 else ("%.0f j" % rto)
    print("  " + nama.ljust(30) + rto_t.rjust(7)
          + juta(biaya).rjust(8) + juta(rugi).rjust(8)
          + juta(total).rjust(9))
print("")
print("  Termurah secara total: " + terbaik[1])
print("  RTO " + str(terbaik[2]) + " jam, total Rp "
      + f"{int(terbaik[0]):,}".replace(",", "."))
print("")
print("  Perhatikan bahwa yang PALING CEPAT bukan yang terbaik.")
print("  Situs siaga panas memangkas kerugian berhenti hampir")
print("  habis, tetapi biayanya sendiri melampaui penghematannya.")
print("")
print("  Ini satu-satunya cara menetapkan RTO yang bisa")
print("  dipertanggungjawabkan: bukan 'secepat mungkin',")
print("  melainkan titik di mana total biayanya terkecil.")

# --------------------------------------------
# 4. Cadangan yang tidak pernah diuji
# --------------------------------------------
print("")
print("--- yang paling sering ditemukan auditor ---")
TEMUAN = [
    ("Cadangan berjalan, tak pernah dipulihkan",
     "tidak ada yang tahu apakah bisa dipakai"),
    ("Cadangan di rak yang sama dengan peladen",
     "kebakaran menghabiskan keduanya"),
    ("Kunci enkripsi cadangan ikut hilang",
     "datanya ada, tidak bisa dibuka"),
    ("Prosedur pemulihan cuma di kepala satu orang",
     "orang itu cuti saat kejadian"),
    ("DRP ditulis 2019, belum pernah diuji",
     "separuh sistem di dalamnya sudah tidak ada"),
]
for a, b in TEMUAN:
    print("  " + a)
    print("      akibat: " + b)
print("")
print("  Yang pertama paling berbahaya justru karena laporannya")
print("  HIJAU. Pekerjaan cadangan berhasil tiap malam, dan tidak")
print("  ada satu pun tanda bahwa berkasnya tidak bisa dipulihkan.")
print("")
print("  Karena itu pertanyaan auditor bukan 'apakah dicadangkan',")
print("  melainkan 'kapan terakhir kali dipulihkan, dan siapa")
print("  yang menyaksikannya'.")

# --------------------------------------------
# 5. Uji hak akses: akun yang seharusnya sudah mati
# --------------------------------------------
print("")
print("--- uji pengendalian akses logik ---")
# (nama, status kepegawaian, hari sejak login terakhir, hak istimewa)
AKUN = [
    ("andi",   "aktif",   2,   False),
    ("budi",   "keluar",  95,  False),
    ("citra",  "aktif",   1,   True),
    ("dedi",   "keluar",  12,  True),
    ("eka",    "aktif",   210, False),
    ("fani",   "aktif",   400, True),
    ("svc_backup", "layanan", 0, True),
    ("admin_lama", "tidak ada di HR", 500, True),
]
print("  " + "akun".ljust(14) + "status HR".ljust(18)
      + "login terakhir".rjust(15))
jumlah_temuan = 0
for nama, status, hari, istimewa in AKUN:
    catat = []
    if status == "keluar":
        catat.append("SUDAH KELUAR, akun masih hidup")
    if status == "tidak ada di HR":
        catat.append("AKUN YATIM, tidak ada pemiliknya")
    if status == "aktif" and hari > 90:
        catat.append("tidak dipakai " + str(hari) + " hari")
    if istimewa and status in ("keluar", "tidak ada di HR"):
        catat.append("dan punya hak ISTIMEWA")
    if catat:
        jumlah_temuan += 1
    print("  " + nama.ljust(14) + status.ljust(18)
          + (str(hari) + " hari").rjust(15))
    if catat:
        for c in catat:
            print("      ! " + c)
    else:
        print("      wajar")
print("")
print("  " + str(jumlah_temuan) + " dari " + str(len(AKUN))
      + " akun bermasalah.")
print("")
print("  Uji ini butuh dua daftar: pengguna sistem dan pegawai")
print("  aktif dari HR. Mencocokkan keduanya adalah salah satu")
print("  uji audit yang paling murah dan paling sering berbuah.")
print("")
print("  Baris 'admin_lama' yang paling gawat: akun berhak")
print("  istimewa yang tidak ada pemiliknya. Kalau dipakai, tidak")
print("  ada seorang pun yang bisa dimintai keterangan.")

# --------------------------------------------
# 6. Akses fisik: sering dilupakan
# --------------------------------------------
print("")
print("--- pengendalian akses fisik ---")
FISIK = [
    ("Pintu ruang server berkunci kartu", "siapa yang masuk tercatat"),
    ("Daftar tamu & pendamping",          "tak ada orang luar sendirian"),
    ("Kamera menghadap rak",              "kejadian bisa ditelusuri"),
    ("Kabel & panel terkunci",            "tak bisa dicabut diam-diam"),
    ("Berkas cetak dikunci",           "data keluar bukan cuma via jaringan"),
]
for a, b in FISIK:
    print("  " + a.ljust(34) + b)
print("")
print("  Kendali logik seketat apa pun bisa dilewati oleh orang")
print("  yang berdiri di depan peladennya. Mencabut cakram dan")
print("  membawanya pulang tidak butuh satu pun kata sandi.")
print("")
print("  Uji yang lazim: minta daftar pemegang kartu akses ruang")
print("  server, lalu cocokkan dengan yang benar-benar butuh.")
print("  Daftar itu hampir selalu lebih panjang dari seharusnya.")` },
  output: `--- RTO vs RPO ---
  RTO — Recovery Time Objective
      berapa lama sistem boleh MATI
      dijawab oleh: kecepatan pemulihan

  RPO — Recovery Point Objective
      berapa banyak data boleh HILANG
      dijawab oleh: seberapa sering dicadangkan

  Keduanya berdiri sendiri. Sistem bisa pulih dalam lima
  menit (RTO bagus) tetapi kehilangan data sehari penuh
  (RPO buruk) -- kalau cadangannya cuma dibuat tiap malam.

--- cadangan tiap berapa lama? ---
  frekuensi                RPO terburuk   transaksi hilang
  tiap 5 menit                  5 menit                 41
  tiap jam                        1 jam                500
  tiap 6 jam                      6 jam              3.000
  tiap malam (24 jam)            1 hari             12.000
  tiap pekan                     7 hari             84.000

  Laju 500 transaksi/jam. RPO terburuk terjadi kalau
  kegagalan datang tepat SEBELUM cadangan berikutnya --
  jadi yang dipakai bukan rata-rata, melainkan jarak
  penuh antar cadangan.

--- menentukan RTO yang layak ---
  kerugian berhenti: Rp 25.000.000 per jam

  (semua angka dalam JUTA rupiah)

  strategi                          RTO   biaya    rugi    total
  Pulihkan dari pita cadangan      48 j       5    1200     1205
  Cadangan di awan, pulih manual    8 j      60     200      260
  Situs siaga dingin               24 j      40     600      640
  Situs siaga hangat                4 j     180     100      280
  Situs siaga panas / aktif ganda  0.5 j     600      12      612

  Termurah secara total: Cadangan di awan, pulih manual
  RTO 8 jam, total Rp 260.000.000

  Perhatikan bahwa yang PALING CEPAT bukan yang terbaik.
  Situs siaga panas memangkas kerugian berhenti hampir
  habis, tetapi biayanya sendiri melampaui penghematannya.

  Ini satu-satunya cara menetapkan RTO yang bisa
  dipertanggungjawabkan: bukan 'secepat mungkin',
  melainkan titik di mana total biayanya terkecil.

--- yang paling sering ditemukan auditor ---
  Cadangan berjalan, tak pernah dipulihkan
      akibat: tidak ada yang tahu apakah bisa dipakai
  Cadangan di rak yang sama dengan peladen
      akibat: kebakaran menghabiskan keduanya
  Kunci enkripsi cadangan ikut hilang
      akibat: datanya ada, tidak bisa dibuka
  Prosedur pemulihan cuma di kepala satu orang
      akibat: orang itu cuti saat kejadian
  DRP ditulis 2019, belum pernah diuji
      akibat: separuh sistem di dalamnya sudah tidak ada

  Yang pertama paling berbahaya justru karena laporannya
  HIJAU. Pekerjaan cadangan berhasil tiap malam, dan tidak
  ada satu pun tanda bahwa berkasnya tidak bisa dipulihkan.

  Karena itu pertanyaan auditor bukan 'apakah dicadangkan',
  melainkan 'kapan terakhir kali dipulihkan, dan siapa
  yang menyaksikannya'.

--- uji pengendalian akses logik ---
  akun          status HR          login terakhir
  andi          aktif                      2 hari
      wajar
  budi          keluar                    95 hari
      ! SUDAH KELUAR, akun masih hidup
  citra         aktif                      1 hari
      wajar
  dedi          keluar                    12 hari
      ! SUDAH KELUAR, akun masih hidup
      ! dan punya hak ISTIMEWA
  eka           aktif                    210 hari
      ! tidak dipakai 210 hari
  fani          aktif                    400 hari
      ! tidak dipakai 400 hari
  svc_backup    layanan                    0 hari
      wajar
  admin_lama    tidak ada di HR          500 hari
      ! AKUN YATIM, tidak ada pemiliknya
      ! dan punya hak ISTIMEWA

  5 dari 8 akun bermasalah.

  Uji ini butuh dua daftar: pengguna sistem dan pegawai
  aktif dari HR. Mencocokkan keduanya adalah salah satu
  uji audit yang paling murah dan paling sering berbuah.

  Baris 'admin_lama' yang paling gawat: akun berhak
  istimewa yang tidak ada pemiliknya. Kalau dipakai, tidak
  ada seorang pun yang bisa dimintai keterangan.

--- pengendalian akses fisik ---
  Pintu ruang server berkunci kartu siapa yang masuk tercatat
  Daftar tamu & pendamping          tak ada orang luar sendirian
  Kamera menghadap rak              kejadian bisa ditelusuri
  Kabel & panel terkunci            tak bisa dicabut diam-diam
  Berkas cetak dikunci              data keluar bukan cuma via jaringan

  Kendali logik seketat apa pun bisa dilewati oleh orang
  yang berdiri di depan peladennya. Mencabut cakram dan
  membawanya pulang tidak butuh satu pun kata sandi.

  Uji yang lazim: minta daftar pemegang kartu akses ruang
  server, lalu cocokkan dengan yang benar-benar butuh.
  Daftar itu hampir selalu lebih panjang dari seharusnya.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Hitung RPO tiap frekuensi cadangan', waktu: 'O(f)', memori: 'f = pilihan frekuensi, sangat kecil' },
      { operasi: 'Bandingkan total biaya strategi', waktu: 'O(s)', memori: 's = jumlah strategi dibandingkan' },
      { operasi: 'Cocokkan daftar akun dengan daftar HR', waktu: 'O(A + H)', memori: 'pakai tabel hash, bukan telusur ganda' },
      { operasi: 'Cari akun tidak aktif', waktu: 'O(A)', memori: 'sekali telusuri, butuh kolom login terakhir' },
      { operasi: 'Uji pemulihan cadangan sungguhan', waktu: 'jam sampai hari', memori: 'ini bagian mahalnya, dan tidak bisa dilewati' }
    ],
    intuisi: `Empat baris pertama semuanya murah. Pencocokan dua daftar akun sebaiknya memakai tabel hash sehingga \`O(A + H)\`, bukan membandingkan setiap akun dengan setiap pegawai yang akan menjadi \`O(A x H)\` — untuk 5.000 akun dan 5.000 pegawai, itu selisih antara sepuluh ribu dan dua puluh lima juta perbandingan.

Baris terakhir yang menentukan, dan biayanya bukan komputasi. **Uji pemulihan sungguhan** butuh jam sampai hari, butuh tempat terpisah, dan butuh orang yang menyaksikannya.

Dan justru karena mahal itulah ia hampir selalu dilewati — lalu diganti dengan memeriksa laporan pekerjaan cadangan, yang berbiaya nol dan tidak membuktikan apa pun. Ini bentuk pengalihan yang paling umum dalam kelangsungan usaha: **memeriksa hal yang murah, dan menyebutnya sebagai bukti untuk hal yang mahal.**`
  },

  proyek: [
    {
      nama: 'Rencana audit Indeks KAMI dan audit ISO portal E-Office',
      isi: `Portal itu adalah pintu masuk tunggal ke lebih dari seratus aplikasi, jadi bila portal berhenti, semua aplikasi di belakangnya ikut tidak terjangkau. Itu alasan kuat untuk RTO yang pendek. Tetapi dua dokumen auditnya mencatat hal yang sama: dokumen BCP dan DRP beserta laporan ujinya **belum diketahui keberadaannya**, karena tidak bisa diamati selama Kerja Praktik. Rencana Indeks KAMI menjadwalkan pemeriksaannya lewat permintaan dokumen dan observasi ruang server, bukan menganggapnya ada.`
    },
    {
      nama: 'Resume bukti audit (tugas kelompok)',
      isi: `Contoh penutup dari podcast yang diresume kelompok adalah audit pencabutan akses pegawai yang sudah berhenti: wawancara untuk memahami alur pemberitahuan, pemeriksaan prosedur dan catatan penghapusan akun, data sistem untuk melihat kapan akun dinonaktifkan, observasi apakah prosesnya manual atau otomatis, lalu **re-performance** pada beberapa kasus. Lima teknik untuk satu kendali akses, karena satu teknik saja terlalu mudah keliru.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menetapkan RTO secepat yang mampu dibeli.',
      kenapa: 'Kerugian karena berhenti tidak bisa turun di bawah nol, sehingga setelah RTO cukup pendek, uang tambahan tidak lagi menghemat apa pun dan seluruhnya menjadi biaya bersih. Strategi tercepat sering bertotal biaya beberapa kali lipat strategi yang lebih lambat.',
      benar: 'Hitung total biaya strategi ditambah kerugian berhenti untuk beberapa pilihan, lalu pilih titik dengan total terkecil.'
    },
    {
      salah: 'Menyimpulkan pencadangan berjalan baik karena laporan pekerjaan cadangannya selalu berhasil.',
      kenapa: 'Laporan itu hanya menunjukkan berkas berhasil dibuat, bukan berkas berhasil dipulihkan. Cadangan yang rusak, tidak lengkap, atau terenkripsi dengan kunci yang hilang tetap menghasilkan laporan hijau, dan kegagalannya baru diketahui pada hari yang paling buruk untuk mengetahuinya.',
      benar: 'Lakukan pemulihan sungguhan ke tempat terpisah secara berkala, catat waktunya, dan simpan catatan siapa yang menyaksikannya.'
    },
    {
      salah: 'Mencampur RTO dan RPO sebagai satu ukuran kesiapan.',
      kenapa: 'Keduanya ditentukan oleh hal yang berbeda: RTO oleh kecepatan pemulihan, RPO oleh frekuensi pencadangan. Sistem bisa pulih dalam lima menit namun kehilangan data sehari penuh, dan memperbaiki yang satu tidak memperbaiki yang lain.',
      benar: 'Tetapkan dua angka terpisah dengan alasan masing-masing, lalu rancang kecepatan pemulihan dan frekuensi pencadangan sebagai dua keputusan berbeda.'
    },
    {
      salah: 'Memakai jarak rata-rata antar cadangan untuk menaksir data yang hilang.',
      kenapa: 'Kegagalan tidak memilih waktu, sehingga yang harus direncanakan adalah kemungkinan ia datang tepat sebelum cadangan berikutnya. Memakai rata-rata menaksir kehilangan sekitar setengah dari yang mungkin terjadi.',
      benar: 'Hitung RPO dari jarak penuh antar cadangan, dan sebutkan angka itu sebagai kehilangan terburuk.'
    },
    {
      salah: 'Menyimpan cadangan di tempat yang sama dengan sistemnya, atau kuncinya di sistem yang sama.',
      kenapa: 'Satu kejadian fisik seperti kebakaran atau pencurian menghabiskan keduanya sekaligus, sehingga cadangannya tidak melindungi terhadap kelas kejadian yang justru paling merusak. Kunci enkripsi yang ikut hilang membuat datanya ada tetapi tidak bisa dibuka.',
      benar: 'Simpan setidaknya satu salinan di lokasi berbeda, dan simpan kunci enkripsinya terpisah dari sistem maupun dari cadangannya.'
    },
    {
      salah: 'Menandai setiap akun yang tidak ada di daftar pegawai sebagai temuan.',
      kenapa: 'Akun layanan yang dipakai program memang tidak akan ada di daftar pegawai, dan menandainya membuat daftar temuan penuh dengan hal yang seharusnya begitu. Temuan yang berisik akan diabaikan seluruhnya, termasuk bagian yang benar.',
      benar: 'Pisahkan akun layanan sebagai kelas tersendiri, lalu periksa dengan pertanyaan berbeda yaitu siapa penanggung jawabnya, apa haknya, dan kapan kata sandinya terakhir diganti.'
    },
    {
      salah: 'Mengandalkan pengendalian akses logik tanpa memeriksa akses fisik ke ruang peladen.',
      kenapa: 'Orang yang berdiri di depan peladen bisa mencabut cakram dan membawanya tanpa menyentuh satu pun kendali aplikasi, tanpa kata sandi, dan tanpa meninggalkan baris log. Seluruh kendali logik menjadi tidak relevan terhadap jalur itu.',
      benar: 'Minta daftar pemegang kartu atau kunci ruang peladen, cocokkan dengan yang benar-benar membutuhkannya, dan periksa juga penyimpanan berkas cetak.'
    }
  ],

  analogi: `Bayangkan kamu **menulis skripsi**, dan berkasnya cuma ada di laptop.

**RPO** adalah pertanyaan: kalau laptopnya rusak sekarang, berapa banyak tulisan yang hilang?

Kalau kamu terakhir menyalin ke flashdisk seminggu lalu, jawabannya **seminggu menulis**. Bukan rata-rata setengah pekan — seminggu penuh, karena kerusakan tidak memilih waktu dan bisa datang tepat sebelum kamu menyalin lagi.

**RTO** adalah pertanyaan yang berbeda: berapa lama sampai kamu bisa menulis lagi?

Dan perhatikan keduanya bisa sangat berbeda. Kalau ada laptop pinjaman di sebelahmu, RTO-mu sepuluh menit. Tapi RPO-mu tetap seminggu — laptop pinjaman tidak mengembalikan tulisan yang belum tersalin.

Sekarang soal biaya.

Kamu bisa menyalin **setiap kali menekan simpan**, otomatis ke awan. RPO-nya nyaris nol. Biayanya: langganan bulanan yang murah, dan sedikit waktu menyiapkannya.

Atau kamu bisa menyewa **laptop kedua** yang selalu tersinkron dan siap dipakai. RTO-nya dua menit.

Untuk skripsi, itu **jelas berlebihan**. Kerugianmu kalau berhenti menulis dua hari tidak sebanding harga laptop kedua. Yang masuk akal: sinkron otomatis, dan kalau laptopnya rusak kamu pinjam punya teman selama beberapa hari.

Untuk **toko daring** yang penghasilannya jutaan per jam, hitungannya berbalik: laptop kedua yang siap menyala jadi murah dibanding berhenti sehari.

Angka yang sama, dua kesimpulan berbeda, dan pembedanya cuma satu: **berapa kerugianmu per jam berhenti.**

Sekarang bagian yang paling penting, dan yang paling sering diabaikan.

Kamu menyalin ke flashdisk setiap malam selama enam bulan. Rutin, disiplin, tidak pernah lupa.

Suatu hari laptopmu rusak. Kamu buka flashdisk-nya, dan berkasnya **tidak bisa dibuka** — rusak entah sejak kapan.

Selama enam bulan, kamu punya rasa aman. Yang tidak kamu punya adalah **cadangan**, karena kamu tidak pernah sekali pun membukanya kembali.

Pertanyaan yang benar bukan *"apakah aku mencadangkan?"*

Pertanyaannya: **"kapan terakhir kali aku membuka cadanganku dan melihat isinya?"**

Terakhir, soal akses.

Kamu mengunci laptopmu dengan kata sandi yang panjang dan sidik jari. Kendali logiknya bagus.

Lalu laptopnya kamu tinggalkan di meja kafe saat ke toilet.

Kendali logik seketat apa pun tidak berlaku bagi orang yang **memegang barangnya**. Dan itu berlaku sama untuk ruang peladen: pintu yang tidak terkunci membatalkan seluruh kata sandi di dalamnya.`,

  latihan: [
    'Untuk satu sistem yang kamu kelola, tentukan RTO dan RPO yang kamu butuhkan, masing-masing dengan alasannya.',
    'Taksir laju transaksi sistem itu, lalu hitung jumlah data yang hilang untuk lima pilihan frekuensi pencadangan.',
    'Jelaskan kenapa RPO dihitung dari jarak penuh antar cadangan dan bukan dari rata-ratanya.',
    'Taksir kerugian per jam berhenti untuk satu organisasi nyata, lalu jelaskan komponen apa saja yang kamu masukkan.',
    'Bandingkan total biaya lima strategi pemulihan, lalu tunjukkan di mana titik baliknya dan kenapa strategi tercepat kalah.',
    'Ulangi hitungan itu dengan kerugian per jam sepuluh kali lebih besar, lalu tunjukkan strategi mana yang sekarang menang.',
    'Lakukan pemulihan sungguhan dari cadangan yang kamu punya, catat waktunya, dan bandingkan dengan RTO yang kamu duga sebelumnya.',
    'Periksa di mana cadanganmu disimpan dan di mana kunci enkripsinya, lalu tentukan kejadian apa yang bisa menghabiskan keduanya.',
    'Cocokkan daftar akun satu sistem dengan daftar orang yang berhak, lalu kelompokkan temuannya menjadi sudah keluar, yatim, dan lama tidak dipakai.',
    'Minta daftar pemegang kunci atau kartu akses ruang peladen di satu organisasi, lalu tentukan berapa yang benar-benar membutuhkannya.'
  ],
  kunci: [
    {
      petunjuk: 'RTO: berapa lama boleh mati? RPO: berapa banyak data boleh hilang? Tanyakan "apa yang terjadi pada jam ke-…?"',
      jawab: `**Contoh, aplikasi kasir sebuah warung:**

- **RTO 2 jam.** Tanpa aplikasi, kasir bisa mencatat di kertas. Setelah sekitar dua jam, antreannya terlalu panjang dan catatannya mulai salah.
- **RPO 15 menit.** Penjualan yang hilang tidak bisa diingat kembali. Lima belas menit berarti sekitar 10 nota, dan itu masih bisa dicocokkan dengan salinan nota.

**Bandingkan dengan situs profil himpunan:** RTO 3 hari dan RPO 1 pekan sudah cukup. Isinya jarang berubah, dan tidak ada yang rugi kalau mati semalam.

Kesalahan yang umum adalah menulis "secepat mungkin". Angka itu menentukan **biayanya**, jadi harus ada alasannya.`
    },
    {
      petunjuk: 'Jumlah hilang terburuk = laju × jarak antar cadangan.',
      bahasa: 'python',
      kode: `LAJU = 40       # nota per jam, jam sibuk
for nama, jam in (("15 menit", 0.25), ("1 jam", 1), ("6 jam", 6), ("tiap malam", 13), ("tiap pekan", 13 * 7)):
    print(f"{nama:<11}{LAJU * jam:>6.0f} nota")`,
      keluaran: `15 menit       10 nota
1 jam          40 nota
6 jam         240 nota
tiap malam    520 nota
tiap pekan   3640 nota`,
      catatan: `"Tiap malam" dihitung 13 jam, bukan 24, karena warungnya hanya buka dari pukul 08.00 sampai 21.00. Pakai jam yang benar-benar menghasilkan data.

Tanyakan juga apakah datanya bisa **dibuat ulang**. Kehilangan 520 nota yang ada salinan kertasnya hanya menghabiskan waktu. Kehilangan 520 nota tanpa salinan berarti laporan hari itu tidak pernah bisa dibetulkan.`
    },
    {
      petunjuk: 'Kapan paling buruk kegagalannya bisa terjadi?',
      jawab: `**Karena yang direncanakan adalah kejadian terburuk, dan kegagalan tidak memilih waktu yang nyaman.**

Kalau cadangannya setiap 6 jam, rata-rata data yang hilang memang 3 jam. Tetapi kegagalan bisa terjadi di menit ke-359, dan yang hilang hampir 6 jam penuh.

RPO adalah **janji**: "kita tidak akan kehilangan lebih dari X". Memakai rata-rata berarti janjinya dilanggar pada separuh kejadian.

**Tambahkan juga waktu mencadangkannya.** Kalau membuat cadangan butuh 40 menit, cadangan terakhir yang utuh bisa berumur 6 jam 40 menit. Dan kalau cadangan terakhirnya ternyata rusak, jaraknya menjadi dua kali lipat.`
    },
    {
      petunjuk: 'Pendapatan yang hilang hanya satu bagian. Apa lagi yang tetap berjalan, dan apa yang datang setelahnya?',
      bahasa: 'python',
      kode: `BAGIAN = {"penjualan yang hilang (60% dari Rp900 ribu)": 0.6 * 900_000 * 0.45,      # hanya labanya, 45%
          "gaji 5 orang yang menunggu": 5 * 15_000, "lembur memasukkan nota kertas": 40_000, "bahan yang terbuang": 25_000}
rp = lambda x: "Rp" + f"{x:,.0f}".replace(",", ".")
for n, b in BAGIAN.items():
    print(f"{n:<46}{rp(b):>10}")
print(f"{'per jam':<46}{rp(sum(BAGIAN.values())):>10}")`,
      keluaran: `penjualan yang hilang (60% dari Rp900 ribu)    Rp243.000
gaji 5 orang yang menunggu                      Rp75.000
lembur memasukkan nota kertas                   Rp40.000
bahan yang terbuang                             Rp25.000
per jam                                        Rp383.000`,
      catatan: `**Tiga hal yang sering keliru:**

- Yang hilang adalah **laba**, bukan omzet. Bahan yang tidak jadi dipakai masih bisa dijual besok.
- **Tidak semua penjualan hilang.** Sebagian pembeli tetap menunggu atau membayar tunai.
- Yang tidak masuk angka tetap harus **ditulis**: pelanggan yang tidak kembali, dan kepercayaan.

Kerugiannya juga tidak tetap per jam. Satu jam saat makan siang tidak sama dengan satu jam di pukul 15.00.`
    },
    {
      petunjuk: 'Total = biaya strategi + kerugian per jam × RTO.',
      bahasa: 'python',
      kode: `STRATEGI = [("pita cadangan", 48, 5), ("siaga dingin", 24, 40), ("awan, pulih manual", 8, 60), ("siaga hangat", 4, 180), ("siaga panas", 0.5, 600)]
RUGI = 25          # juta rupiah per jam
for nama, rto, biaya in STRATEGI:
    total = biaya + RUGI * rto
    print(f"{nama:<20}{rto:>5} jam  {biaya:>4} + {RUGI * rto:>6.1f} = {total:>7.1f} jt  {'#' * round(total / 30)}")`,
      keluaran: `pita cadangan          48 jam     5 + 1200.0 =  1205.0 jt  ########################################
siaga dingin           24 jam    40 +  600.0 =   640.0 jt  #####################
awan, pulih manual      8 jam    60 +  200.0 =   260.0 jt  #########
siaga hangat            4 jam   180 +  100.0 =   280.0 jt  #########
siaga panas           0.5 jam   600 +   12.5 =   612.5 jt  ####################`,
      catatan: `**Titik baliknya di 8 jam.** Sebelum itu, setiap percepatan menghemat lebih banyak daripada biayanya. Setelah itu terbalik: dari 8 jam ke 4 jam kerugiannya turun Rp100 juta, tetapi biayanya naik Rp120 juta.

**Strategi tercepat kalah** karena yang bisa dihemat ada batasnya. Kerugian dari 4 jam terakhir hanya Rp100 juta, jadi membayar tambahan Rp420 juta untuk menghilangkannya tidak masuk akal.`
    },
    {
      petunjuk: 'Ganti 25 menjadi 250, lalu cari total terkecilnya.',
      bahasa: 'python',
      kode: `STRATEGI = [("pita cadangan", 48, 5), ("siaga dingin", 24, 40), ("awan, pulih manual", 8, 60), ("siaga hangat", 4, 180), ("siaga panas", 0.5, 600)]
total = lambda s, rugi: s[2] + rugi * s[1]
for rugi in (25, 250):
    m = min(STRATEGI, key=lambda s: total(s, rugi))
    print(f"rugi Rp{rugi} jt/jam -> {m[0]}, total Rp{total(m, rugi):.0f} jt")
lama = None
for rugi in range(1, 400):
    m = min(STRATEGI, key=lambda s: total(s, rugi))[0]
    if m != lama:
        print(f"mulai Rp{rugi} jt/jam: {m}")
        lama = m`,
      keluaran: `rugi Rp25 jt/jam -> awan, pulih manual, total Rp260 jt
rugi Rp250 jt/jam -> siaga panas, total Rp725 jt
mulai Rp1 jt/jam: pita cadangan
mulai Rp2 jt/jam: awan, pulih manual
mulai Rp31 jt/jam: siaga hangat
mulai Rp121 jt/jam: siaga panas`,
      catatan: `Sekarang **siaga panas** yang menang: total Rp725 juta, dibandingkan Rp1.180 juta untuk siaga hangat.

Bagian bawahnya menunjukkan kapan jawabannya berganti. Siaga hangat menang di rentang tengah, dan siaga dingin tidak pernah menang di angka berapa pun: ia lebih murah Rp20 juta daripada awan, tetapi tiga kali lebih lama.

**Pelajarannya:** tidak ada strategi yang terbaik secara umum. Yang menentukan adalah kerugian per jammu.`
    },
    {
      petunjuk: 'Pulihkan ke tempat yang **berbeda**, jangan menimpa yang asli. Lalu hitung barisnya.',
      bahasa: 'bash',
      kode: `mkdir -p uji-pulih/asli && cd uji-pulih
for i in 1 2 3 4 5; do printf 'nota %s\\n' $(seq 1 $((i * 20))) > asli/hari-$i.txt; done
tar -czf cadangan.tgz asli
(cd asli && sha256sum *.txt) > daftar.sha256
mkdir pulih && tar -xzf cadangan.tgz -C pulih
echo "berkas: asli $(ls asli | wc -l), pulih $(ls pulih/asli | wc -l)"
echo "baris : asli $(cat asli/* | wc -l), pulih $(cat pulih/asli/* | wc -l)"
(cd pulih/asli && sha256sum --quiet -c ../../daftar.sha256) && echo "isi sama persis"`,
      keluaran: `berkas: asli 5, pulih 5
baris : asli 300, pulih 300
isi sama persis`,
      catatan: `**Yang dicatat di percobaanmu:** jam mulai, jam datanya bisa dipakai, dan setiap hal yang membuatmu berhenti.

Biasanya waktu yang sebenarnya **tiga sampai lima kali** dugaan awal. Penyebabnya jarang proses penyalinannya, melainkan mencari berkasnya, mengingat kata sandinya, memasang versi yang cocok, dan menyadari ada satu folder unggahan yang tidak ikut dicadangkan.

Kalau lebih lama dari RTO-nya, ada dua pilihan jujur: percepat pemulihannya, atau ubah RTO-nya.`
    },
    {
      petunjuk: 'Di mana cadangannya, di mana kuncinya, dan kejadian apa yang bisa mengenai keduanya sekaligus?',
      jawab: `| Yang diperiksa | Contoh jawaban | Yang bisa menghabiskan keduanya |
|---|---|---|
| Cadangan 1 | cakram kedua di laptop yang sama | laptop hilang, ransomware |
| Cadangan 2 | penyimpanan awan, akun pribadi | akunnya terkunci, ponsel untuk kode masuknya hilang |
| Kunci enkripsi | di pengelola kata sandi, di laptop itu juga | laptop hilang |

**Yang ditemukan:** kalau laptopnya hilang, cadangan di awan masih ada, tetapi **tidak bisa dibuka**, karena kuncinya ikut hilang.

**Perbaikannya:** cetak kunci pemulihannya di kertas dan simpan di rumah orang tua atau orang lain yang dipercaya. Simpan juga kode pemulihan akunnya.

Pegangannya aturan **3-2-1**: tiga salinan, dua jenis penyimpanan, satu di lokasi lain. Kuncinya tidak boleh berada di tempat yang sama dengan ketiga salinan itu.`
    },
    {
      petunjuk: 'Tiga kelompok: ada di daftar orang tetapi sudah keluar, tidak ada di daftar sama sekali, dan aktif tetapi tidak dipakai.',
      bahasa: 'python',
      kode: `from datetime import date
HARI = date(2026, 12, 29)
ORANG = {"rini": None, "tomo": date(2026, 6, 30), "wati": None, "joko": None}          # nilai = tanggal keluar
AKUN = [("rini", "staf", date(2026, 12, 28)), ("tomo", "admin", date(2026, 12, 2)), ("wati", "staf", date(2026, 4, 11)), ("magang2", "staf", date(2026, 1, 9)), ("joko", "admin", date(2026, 12, 27)), ("backup", "layanan", date(2026, 12, 29))]
LAYANAN = {"backup": "Unit TI"}
for nama, hak, masuk in AKUN:
    diam = (HARI - masuk).days
    if nama in LAYANAN:
        s = f"akun layanan, pemilik {LAYANAN[nama]}"
    elif nama not in ORANG:
        s = "YATIM"
    elif ORANG[nama]:
        s = "SUDAH KELUAR" + (f", masuk {(masuk - ORANG[nama]).days} hari setelah keluar" if masuk > ORANG[nama] else "")
    else:
        s = f"lama tidak dipakai, {diam} hari" if diam > 90 else "wajar"
    print(f"{nama:<8}{hak:<8} {s}" + ("  <- hak istimewa" if hak == "admin" and s != "wajar" else ""))`,
      keluaran: `rini    staf     wajar
tomo    admin    SUDAH KELUAR, masuk 155 hari setelah keluar  <- hak istimewa
wati    staf     lama tidak dipakai, 262 hari
magang2 staf     YATIM
joko    admin    wajar
backup  layanan  akun layanan, pemilik Unit TI`,
      catatan: `**Urutan menanganinya:** \`tomo\` dulu. Akunnya admin, orangnya sudah keluar, dan akunnya **masih dipakai** lima bulan kemudian. Itu bukan lagi soal kebersihan daftar, melainkan kejadian yang harus diselidiki. Simpan lognya sebelum akunnya dinonaktifkan.

Akun layanan harus punya pemilik yang tercatat. Tanpa itu, ia sama saja dengan akun yatim.`
    },
    {
      petunjuk: 'Untuk setiap pemegang kartu, tanyakan: kapan terakhir kali masuk, dan untuk apa?',
      jawab: `**Contoh hasil di satu kantor kecil:**

| Pemegang | Terakhir masuk | Butuh? |
|---|---|---|
| 2 staf TI | pekan ini | ya |
| Kepala bagian TI | 8 bulan lalu | tidak rutin; pinjam saat perlu |
| Petugas kebersihan | setiap hari | tidak sendirian; dampingi, dua kali sepekan |
| Teknisi pendingin ruangan | 3 bulan lalu | kartu tamu saat datang |
| Mantan staf TI | tidak ada catatan | **tidak**, dan kartunya belum dikembalikan |
| Satpam | tidak pernah | kunci darurat bersegel di pos |

Dari 7 kartu, yang benar-benar perlu memegangnya setiap hari hanya **2**.

**Cara memintanya:** jelaskan tujuannya ("latihan audit, tidak ada nama yang dicantumkan"), dan minta jumlah dan jabatannya saja kalau daftar namanya tidak boleh keluar. Kalau tidak ada yang bisa memberikan daftarnya, itu sendiri sudah menjadi temuan.`
    }
  ]
});

TOPICS.push({
  id: 'audit-laporan',
  judul: 'Laporan Audit: Temuan, Rapat Penutup & Tindak Lanjut',
  kategori: 'audit',
  tag: ['laporan audit', 'temuan', 'akar penyebab', 'rapat penutup', 'tindak lanjut', 'konklusi', 'BSSN 8/2024', 'IIA'],
  ringkas: 'Mengubah bukti menjadi laporan yang diterima auditee: temuan lengkap, prioritas yang masuk akal, konklusi yang beralasan, dan tindak lanjut yang bisa dilacak.',

  fungsi: `**Menyampaikan hasil audit sehingga dipahami, diterima, dan ditindaklanjuti.**

Terpakai di:

- **UAS Audit SI** — tugas akhirnya berupa laporan audit lengkap
- **Audit keamanan SPBE** — Peraturan BSSN 8/2024 mengatur cara menarik konklusinya
- **Audit internal di perusahaan** — mengikuti Standar Audit Internal Global IIA yang berlaku sejak 9 Januari 2025
- **Laporan pentest dan asesmen keamanan** — strukturnya hampir sama: temuan, risiko, rekomendasi, tenggat

Audit yang baik dengan laporan yang buruk **gagal di langkah terakhir**. Manajemen hanya membaca laporannya, tidak membaca kertas kerjamu.`,

  feynman: {
    inti: `Temuan audit itu seperti **diagnosis dokter** yang baik. Ia menyebut apa yang terlihat (**kondisi**), seperti apa seharusnya (**kriteria**), kenapa bisa begitu (**sebab**), apa akibatnya bila dibiarkan (**akibat**), dan apa yang harus dilakukan (**rekomendasi**). Diagnosis yang hanya berkata "kamu sakit" tidak bisa diobati.

Rekomendasi yang mengobati **gejala** membuat penyakitnya kambuh. Kalau akun bekas pegawai masih aktif, menghapus akun-akun itu hanya mengobati gejala; sebabnya mungkin tidak ada alur pemberitahuan dari bagian kepegawaian.

Sebelum laporan final, dokter membicarakan hasilnya dengan pasien (**rapat penutup**), supaya tidak ada fakta yang keliru dan pasien setuju dengan rencana pengobatannya. Lalu ada **kontrol ulang**: tindak lanjut dilacak sampai selesai.`,
    istilah: [
      { awam: 'apa yang terlihat', teknis: 'kondisi (condition)' },
      { awam: 'seperti apa seharusnya', teknis: 'kriteria (criteria)' },
      { awam: 'kenapa bisa begitu', teknis: 'sebab (cause), akar penyebab' },
      { awam: 'apa akibatnya', teknis: 'akibat (effect)' },
      { awam: 'resep dokter', teknis: 'rekomendasi' },
      { awam: 'membicarakan hasil dengan pasien', teknis: 'rapat penutup (exit meeting)' },
      { awam: 'jawaban pasien atas resepnya', teknis: 'tanggapan manajemen' },
      { awam: 'kontrol ulang', teknis: 'pemantauan tindak lanjut' }
    ],
    uji: [
      'Kenapa temuan tanpa unsur sebab hampir pasti menghasilkan rekomendasi yang lemah?',
      'Kenapa draf laporan dibagikan ke auditee sebelum laporan final?',
      'Kenapa setiap penilaian sebaiknya menyertakan rujukan ke buktinya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menulis temuan audit yang lengkap, memprioritaskannya, menarik konklusi menurut aturan yang berlaku, dan menyusun pelacakan tindak lanjutnya.',
    alat: ['Kertas kerja dan daftar bukti berkode', 'Templat laporan', 'Python 3 atau spreadsheet untuk register temuan'],
    langkah: [
      { judul: 'Tulis setiap temuan dengan lima unsur',
        isi: `**Kriteria** (seharusnya), **kondisi** (kenyataannya, dengan angka dan sampel), **sebab** (akar penyebab), **akibat** (risiko), dan **rekomendasi**.

Temuan muncul karena ada selisih antara kriteria dan kondisi. Kalau tidak ada selisih, itu bukan temuan.` },
      { judul: 'Cari akar penyebab, bukan gejalanya',
        isi: `Tanyakan "mengapa" berulang kali. "Cadangan gagal" itu gejala. "Kegagalan job tidak memicu peringatan dan tidak ada yang ditugasi memeriksa" itu akar penyebab.

Rekomendasi yang hanya menambal gejala, seperti "jalankan ulang cadangan", akan membuat temuan yang sama muncul lagi tahun depan.` },
      { judul: 'Beri prioritas dengan aturan yang tertulis',
        isi: `Nilai kemungkinan dan dampak, lalu kalikan. Tuliskan skalanya di bagian metodologi, supaya pembaca tahu kenapa satu temuan "tinggi" dan yang lain "rendah".` },
      { judul: 'Bagikan draf, lalu adakan rapat penutup',
        isi: `Draf dibagikan kepada pihak auditee yang terlibat. Bagian yang sensitif boleh dibagikan sebagian saja, sesuai tanggung jawab penerimanya.

Rapat penutup bertujuan memperoleh **penerimaan**, bukan menawar temuan. Kalau auditee tidak setuju, catat pernyataannya dan masukkan ke laporan akhir.` },
      { judul: 'Lengkapi tanggapan manajemen',
        isi: `Untuk setiap temuan, catat tanggapan manajemen, **penanggung jawab** (jabatan, bukan nama), dan **tenggat**. Yang memperbaiki adalah manajemen, bukan auditor.` },
      { judul: 'Lacak tindak lanjutnya',
        isi: `Buat register dengan status terbuka, dalam proses, dan selesai. Temuan baru boleh ditutup setelah ada **bukti penutupan**, misalnya laporan uji pemulihan, bukan sekadar pernyataan "sudah".` }
    ],
    cek: [
      'Setiap temuan punya kriteria, kondisi berangka, sebab, akibat, rekomendasi, penanggung jawab, dan tenggat',
      'Rekomendasi menyasar akar penyebab',
      'Ketidaksetujuan auditee tercatat di laporan akhir',
      'Nama orang diganti jabatan, dan instansi pada latihan memakai nama rekaan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — konklusi tiga lapis menurut Peraturan BSSN 8/2024',

  konsep: `
**Kerangka laporan audit**

1. Judul (memuat kata "independen" bila auditornya eksternal), nomor, dan tanggal
2. Pihak: auditee, pemberi tugas, tim auditor
3. Ringkasan eksekutif: kesimpulan, jumlah temuan per prioritas, tiga risiko utama
4. Tujuan, lingkup (objek, unit, lokasi, periode), kriteria, standar, metode, dan sampel
5. Keterbatasan lingkup dan penafian
6. Temuan rinci
7. Kesimpulan atau konklusi
8. Pembatasan penggunaan dan distribusi
9. Tanda tangan dan kontak
10. Lampiran: daftar bukti berkode dan narasumber (jabatan saja)

**Isi satu temuan rinci**

| Unsur | Pertanyaannya |
|---|---|
| Kriteria | apa yang seharusnya? |
| Kondisi | apa yang ditemukan, berapa, dari sampel apa? |
| Sebab | kenapa itu terjadi? |
| Akibat | risiko apa yang muncul? |
| Rekomendasi | apa yang menutup sebabnya? |
| Tanggapan | setuju atau tidak, siapa, kapan? |

Standar IIA menambahkan bahwa signifikansi temuan dinilai dari **kemungkinan dan dampak**, dan komunikasi akhir harus memuat **penanggung jawab dan tanggal target** setiap tindakan.

**Bukti audit menurut Peraturan BSSN 8/2024**

Bukti harus memenuhi dua aspek (Pasal 17):

- **Kecukupan** — ukuran kuantitas bukti
- **Ketepatan** — ukuran kualitas: relevan, valid, dan andal

Bukti bisa diperoleh lewat **inspeksi, observasi, permintaan keterangan, konfirmasi, dan/atau prosedur analitis** (Pasal 18).

**Tiga lapis evaluasi kontrol**

| Lapis | Pertanyaannya | Kesimpulannya |
|---|---|---|
| Desain | rancangannya sesuai kriteria? | memadai, perlu peningkatan, tidak memadai |
| Implementasi | dijalankan sesuai rancangan? | sesuai, tidak sesuai |
| Efektivitas | mencapai tujuannya? | efektif, perlu peningkatan, belum efektif |

Ketiganya menghasilkan **konklusi**: memadai, perlu peningkatan, atau tidak memadai (Pasal 19). Untuk audit internal, kombinasinya diatur Pasal 32.

Urutannya juga diatur. Kalau desain **tidak memadai**, auditor langsung mengevaluasi efektivitas untuk mengidentifikasi risiko (Pasal 29). Kalau implementasi **tidak sesuai** desain, cakupan uji petik diperluas, dan uji efektivitasnya dilakukan secara ekstensif (Pasal 30).
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# KONKLUSI AUDIT KEAMANAN SPBE INTERNAL (Pasal 32)
#
# MEMADAI jika:
#   D memadai,          I sesuai,  E efektif / perlu peningkatan
#   D perlu peningkatan, I sesuai, E efektif
#
# PERLU PENINGKATAN jika:
#   D memadai,          I sesuai,       E belum efektif
#   D memadai,          I tidak sesuai, E efektif
#   D perlu peningkatan, I sesuai,      E perlu peningkatan
#
# TIDAK MEMADAI: semua kombinasi lainnya
#
# D = desain, I = implementasi, E = efektivitas
`,
      penjelasan: `
Ada 3 × 2 × 3 = **18 kombinasi** hasil evaluasi. Di contoh kode, hanya **3 yang memadai** dan **3 yang perlu peningkatan**. Sisanya, **12 kombinasi**, berujung tidak memadai.

Dua pola yang perlu diperhatikan:

**Desain yang tidak memadai selalu berujung tidak memadai.** Tidak ada satu pun kombinasi dengan desain tidak memadai di dua daftar pertama. Kontrol yang rancangannya salah tidak bisa diselamatkan oleh pelaksanaan yang rajin.

**Satu kelemahan masih bisa ditoleransi, dua tidak.** Lihat area "Kebijakan & SOP" di contoh kode: desain perlu peningkatan **dan** implementasi tidak sesuai. Efektivitasnya efektif, tetapi konklusinya tetap **tidak memadai**. Bandingkan dengan "Cadangan & pemulihan": desain memadai, implementasi tidak sesuai, efektif. Hanya satu kelemahan, sehingga konklusinya perlu peningkatan.

Matriks ini milik audit keamanan SPBE internal. Untuk audit lain, misalnya audit internal perusahaan, kriteria opininya mengikuti metodologi yang ditetapkan kepala auditnya. Apa pun aturannya, tuliskan aturan itu di laporan supaya konklusinya bisa ditelusuri.
`
    }
  ],

  kode: {
    python: String.raw`# Dari temuan ke laporan audit -- Python murni.
# Semua data REKAAN: "Dinas X", jabatan, angka, dan tanggal.
from datetime import date

# ---------- 1. Register temuan ----------
WAJIB = ["kriteria", "kondisi", "sebab", "akibat",
         "rekomendasi", "pic", "tenggat"]

TEMUAN = [
    {"kode": "T-01", "judul": "Cadangan harian tidak lengkap",
     "kriteria": "Kebijakan cadangan: harian, uji pulih triwulanan",
     "kondisi": "3 dari 10 hari sampel Jul-Sep tanpa log berhasil",
     "sebab": "Kegagalan job tidak memicu peringatan",
     "akibat": "Data hilang melebihi RPO 24 jam saat insiden",
     "rekomendasi": "Aktifkan peringatan; tetapkan PIC uji pulih",
     "pic": "Kasi Infrastruktur", "tenggat": date(2026, 3, 31),
     "kemungkinan": 2, "dampak": 3,
     "status": "dalam proses"},
    {"kode": "T-02", "judul": "Akun pegawai mutasi masih aktif",
     "kriteria": "Akun dicabut paling lambat 1 hari kerja",
     "kondisi": "3 dari 15 SK mutasi: akun masih aktif > 30 hari",
     "sebab": "Bagian kepegawaian tidak memberi tahu admin",
     "akibat": "Akses tanpa hak ke data layanan",
     "rekomendasi": "Alur notifikasi mutasi otomatis ke admin",
     "pic": "Kasubbag Kepegawaian", "tenggat": date(2026, 2, 28),
     "kemungkinan": 3, "dampak": 3,
     "status": "terbuka"},
    {"kode": "T-03", "judul": "Kata sandi bawaan di perangkat",
     "kriteria": "Kata sandi bawaan diganti saat pemasangan",
     "kondisi": "Kata sandi router cabang masih bawaan",
     "sebab": "",
     "akibat": "Konfigurasi jaringan bisa diubah pihak lain",
     "rekomendasi": "Ganti kata sandi",
     "pic": "Kasi Infrastruktur", "tenggat": date(2026, 1, 31),
     "kemungkinan": 2, "dampak": 2,
     "status": "selesai"},
    {"kode": "T-04", "judul": "Log akses tidak ditinjau",
     "kriteria": "Log akses ditinjau mingguan",
     "kondisi": "Tidak ada bukti peninjauan dalam 12 minggu",
     "sebab": "Belum ada penanggung jawab peninjauan",
     "akibat": "Penyusupan terlambat diketahui",
     "rekomendasi": "Tetapkan peninjau dan jadwal; buat ceklis",
     "pic": "", "tenggat": None,
     "kemungkinan": 2, "dampak": 2,
     "status": "terbuka"},
    {"kode": "T-05", "judul": "Dokumen SOP belum disahkan",
     "kriteria": "SOP keamanan disahkan pimpinan",
     "kondisi": "2 dari 6 SOP masih berstatus draf",
     "sebab": "Proses pengesahan tidak dijadwalkan",
     "akibat": "Pegawai tidak punya acuan resmi",
     "rekomendasi": "Jadwalkan pengesahan dalam rapat pimpinan",
     "pic": "Sekretaris Dinas", "tenggat": date(2026, 4, 30),
     "kemungkinan": 1, "dampak": 2,
     "status": "terbuka"},
]


def cek_lengkap(t):
    kurang = [f for f in WAJIB if not t[f]]
    if t["kondisi"] and not any(c.isdigit() for c in t["kondisi"]):
        kurang.append("kondisi tanpa angka")
    return kurang


print("--- 1. kelengkapan temuan ---")
for t in TEMUAN:
    kurang = cek_lengkap(t)
    print("  " + t["kode"] + "  "
          + ("lengkap" if not kurang else "KURANG: " + ", ".join(kurang)))


# ---------- 2. Prioritas = kemungkinan x dampak ----------
def prioritas(t):
    skor = t["kemungkinan"] * t["dampak"]
    return skor, ("tinggi" if skor >= 6 else
                  "sedang" if skor >= 3 else "rendah")


print("")
print("--- 2. prioritas (skala 1-3 x 1-3) ---")
urut = sorted(TEMUAN, key=lambda t: -prioritas(t)[0])
for t in urut:
    skor, p = prioritas(t)
    print("  " + t["kode"] + "  " + str(t["kemungkinan"]) + " x "
          + str(t["dampak"]) + " = " + str(skor) + "  " + p.ljust(7)
          + t["judul"])

# ---------- 3. Konklusi audit keamanan SPBE internal ----------
# Peraturan BSSN 8/2024 Pasal 32
MEMADAI = {("memadai", "sesuai", "efektif"),
           ("memadai", "sesuai", "perlu peningkatan"),
           ("perlu peningkatan", "sesuai", "efektif")}
PERLU = {("memadai", "sesuai", "belum efektif"),
         ("memadai", "tidak sesuai", "efektif"),
         ("perlu peningkatan", "sesuai", "perlu peningkatan")}


def konklusi(desain, implementasi, efektivitas):
    k = (desain, implementasi, efektivitas)
    if k in MEMADAI:
        return "memadai"
    if k in PERLU:
        return "perlu peningkatan"
    return "tidak memadai"


AREA = [("Cadangan & pemulihan", "memadai", "tidak sesuai", "efektif"),
        ("Manajemen akun", "memadai", "sesuai", "belum efektif"),
        ("Pemantauan log", "perlu peningkatan", "sesuai",
         "perlu peningkatan"),
        ("Kebijakan & SOP", "perlu peningkatan", "tidak sesuai",
         "efektif")]
print("")
print("--- 3. konklusi per area (Pasal 32) ---")
print("  (D desain, I implementasi, E efektivitas)")
for nama, d, i, e in AREA:
    print("  " + nama.ljust(22) + konklusi(d, i, e))
    print("    D=" + d + "  I=" + i + "  E=" + e)

semua = [(d, i, e)
         for d in ("memadai", "perlu peningkatan", "tidak memadai")
         for i in ("sesuai", "tidak sesuai")
         for e in ("efektif", "perlu peningkatan", "belum efektif")]
hitung = {}
for k in semua:
    hasil = konklusi(*k)
    hitung[hasil] = hitung.get(hasil, 0) + 1
print("  dari " + str(len(semua)) + " kombinasi: "
      + ", ".join(k + " " + str(v) for k, v in hitung.items()))

# ---------- 4. Pelacakan tindak lanjut ----------
HARI_INI = date(2026, 3, 15)
print("")
print("--- 4. tindak lanjut per " + HARI_INI.isoformat() + " ---")
for t in TEMUAN:
    if t["status"] == "selesai":
        ket = "ditutup (perlu bukti penutupan)"
    elif t["tenggat"] is None:
        ket = "TANPA tenggat -> tidak bisa dilacak"
    elif t["tenggat"] < HARI_INI:
        ket = "LEWAT " + str((HARI_INI - t["tenggat"]).days) + " hari"
    else:
        ket = "sisa " + str((t["tenggat"] - HARI_INI).days) + " hari"
    print("  " + t["kode"] + "  " + t["status"].ljust(13) + ket)
selesai = sum(t["status"] == "selesai" for t in TEMUAN)
print("  tingkat penyelesaian: " + str(selesai) + "/" + str(len(TEMUAN))
      + " = " + format(selesai / len(TEMUAN), ".0%"))

# ---------- 5. Ringkasan eksekutif ----------
per_p = {"tinggi": 0, "sedang": 0, "rendah": 0}
for t in TEMUAN:
    per_p[prioritas(t)[1]] += 1
print("")
print("--- 5. ringkasan eksekutif ---")
print("  " + str(len(TEMUAN)) + " temuan: "
      + ", ".join(str(v) + " " + k for k, v in per_p.items()))
print("  risiko utama:")
for t in urut[:3]:
    print("    - " + t["judul"].lower() + " (" + t["kode"] + ")")`
  },

  output: `--- 1. kelengkapan temuan ---
  T-01  lengkap
  T-02  lengkap
  T-03  KURANG: sebab, kondisi tanpa angka
  T-04  KURANG: pic, tenggat
  T-05  lengkap

--- 2. prioritas (skala 1-3 x 1-3) ---
  T-02  3 x 3 = 9  tinggi Akun pegawai mutasi masih aktif
  T-01  2 x 3 = 6  tinggi Cadangan harian tidak lengkap
  T-03  2 x 2 = 4  sedang Kata sandi bawaan di perangkat
  T-04  2 x 2 = 4  sedang Log akses tidak ditinjau
  T-05  1 x 2 = 2  rendah Dokumen SOP belum disahkan

--- 3. konklusi per area (Pasal 32) ---
  (D desain, I implementasi, E efektivitas)
  Cadangan & pemulihan  perlu peningkatan
    D=memadai  I=tidak sesuai  E=efektif
  Manajemen akun        perlu peningkatan
    D=memadai  I=sesuai  E=belum efektif
  Pemantauan log        perlu peningkatan
    D=perlu peningkatan  I=sesuai  E=perlu peningkatan
  Kebijakan & SOP       tidak memadai
    D=perlu peningkatan  I=tidak sesuai  E=efektif
  dari 18 kombinasi: memadai 3, perlu peningkatan 3, tidak memadai 12

--- 4. tindak lanjut per 2026-03-15 ---
  T-01  dalam proses sisa 16 hari
  T-02  terbuka      LEWAT 15 hari
  T-03  selesai      ditutup (perlu bukti penutupan)
  T-04  terbuka      TANPA tenggat -> tidak bisa dilacak
  T-05  terbuka      sisa 46 hari
  tingkat penyelesaian: 1/5 = 20%

--- 5. ringkasan eksekutif ---
  5 temuan: 2 tinggi, 2 sedang, 1 rendah
  risiko utama:
    - akun pegawai mutasi masih aktif (T-02)
    - cadangan harian tidak lengkap (T-01)
    - kata sandi bawaan di perangkat (T-03)`,

  proyek: [
    {
      nama: 'Laporan audit ISO/IEC 27001:2022 atas rebuild portal E-Office',
      isi: `Ringkasan eksekutifnya dibuka dengan tabel ikhtisar: 8 sesuai, 8 perlu perbaikan atau observasi, 1 ketidaksesuaian minor, dan 0 mayor, ditambah temuan tata kelola yang sebagian belum ada dan sebagian tidak dapat diverifikasi. Tabel rekomendasinya menautkan setiap tindakan ke kontrol Annex A yang ditanganinya, misalnya autentikasi dua faktor ke A.8.5, sehingga auditee tahu persis kriteria mana yang sedang dipenuhi.`
    },
    {
      nama: 'Analisis pelaksanaan audit pada sebuah tugas akhir (tugas kelompok)',
      isi: `Setiap langkah dinilai dengan tiga status, yaitu sudah, sebagian, dan belum, dan setiap penilaian menyertakan **nomor halaman** laporan yang dinilai supaya bisa diperiksa ulang. Hasilnya 2 sudah, 2 sebagian, 3 belum, atau sekitar 43% dengan bobot sederhana. Kesimpulannya juga membaca pola, bukan hanya angka: ketiga langkah yang belum dilaksanakan semuanya menyangkut tim audit, yang wajar untuk tugas akhir perseorangan, sedangkan kelemahan sesungguhnya ada di pengendalian mutu dan peninjauan kontrol.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menulis kondisi tanpa angka, sampel, atau periode, misalnya "cadangan sering gagal".',
      kenapa: 'Manajemen tidak bisa menilai seberapa serius masalahnya, dan auditee mudah membantah. Di contoh kode, T-03 ditandai kurang karena kondisinya tidak berangka.',
      benar: 'Tulis "3 dari 10 hari sampel pada Juli–September tanpa log cadangan berhasil", lengkap dengan kode bukti.'
    },
    {
      salah: 'Rekomendasi hanya menambal gejala.',
      kenapa: '"Ganti kata sandi" menutup satu perangkat hari ini, tetapi perangkat berikutnya akan dipasang dengan kata sandi bawaan lagi. Sebabnya tidak pernah dicari, seperti T-03 yang kolom sebabnya kosong.',
      benar: 'Cari akar penyebab lebih dulu, lalu rekomendasikan perbaikan prosesnya, misalnya ceklis pemasangan perangkat yang wajib ditandatangani.'
    },
    {
      salah: 'Temuan tanpa penanggung jawab dan tenggat.',
      kenapa: 'Temuan seperti itu tidak bisa dilacak. Di contoh kode, T-04 tidak punya keduanya sehingga statusnya tidak bisa dinilai terlambat atau belum.',
      benar: 'Minta manajemen menetapkan penanggung jawab (jabatan) dan tanggal target untuk setiap temuan sebelum laporan final terbit.'
    },
    {
      salah: 'Memperlakukan rapat penutup sebagai ajang tawar-menawar temuan.',
      kenapa: 'Temuan didasarkan pada bukti. Mengubahnya karena tekanan auditee merusak independensi auditor. Tujuan rapat penutup adalah penerimaan dan klarifikasi fakta.',
      benar: 'Perbaiki temuan hanya bila ada bukti baru. Bila auditee tetap tidak setuju, catat pernyataannya di laporan akhir.'
    },
    {
      salah: 'Menutup temuan hanya karena auditee menyatakan "sudah diperbaiki".',
      kenapa: 'Pernyataan bukan bukti. Tanpa verifikasi, temuan yang sama bisa muncul lagi di audit berikutnya, dan auditor ikut bertanggung jawab.',
      benar: 'Tutup temuan setelah memeriksa bukti penutupan, misalnya hasil uji pemulihan atau daftar akun yang sudah dicabut.'
    },
    {
      salah: 'Menulis nama pegawai di temuan atau lampiran laporan.',
      kenapa: 'Temuan audit menilai kontrol, bukan orang. Nama pribadi membuat laporan terasa menyalahkan dan bisa melanggar pelindungan data pribadi bila laporan beredar.',
      benar: 'Gunakan jabatan, misalnya "Kasubbag Kepegawaian", dan daftar narasumber berupa jabatan saja.'
    }
  ],

  analogi: `Bayangkan laporan audit seperti **surat keterangan dari dokter setelah medical check-up**.

**Kriteria** adalah batas normal: tekanan darah di bawah 120/80. **Kondisi** adalah hasil ukurnya: 150/95, diukur tiga kali dalam dua minggu. **Sebab** adalah yang dicari dokter: pola makan tinggi garam dan kurang tidur. **Akibat** adalah risikonya: stroke dalam beberapa tahun. **Rekomendasi** adalah resep dan perubahan kebiasaan.

Dokter yang hanya menulis "tekanan darah tinggi, minum obat" menambal gejala. Dokter yang menulis "kurangi garam, tidur tujuh jam, kontrol tiap bulan" menyasar sebabnya.

**Rapat penutup** adalah saat dokter menjelaskan hasilnya. Pasien boleh bertanya dan mengoreksi fakta ("saya baru minum kopi sebelum diukur"), tetapi tidak bisa menawar angkanya.

**Tindak lanjut** adalah jadwal kontrol berikutnya. Dokter tidak percaya begitu saja saat pasien bilang "sudah sehat". Ia mengukur ulang.`,

  latihan: [
    'Sebutkan lima unsur temuan audit, lalu tulis satu temuan lengkap untuk kasus rekaan "akun admin dipakai bersama oleh tiga pegawai".',
    'Lengkapi temuan T-03 di contoh kode: cari akar penyebab yang masuk akal, lalu tulis ulang kondisi dan rekomendasinya.',
    'Jelaskan perbedaan kecukupan dan ketepatan bukti menurut Pasal 17 Peraturan BSSN 8/2024, dan beri contoh bukti yang cukup tetapi tidak tepat.',
    'Tentukan konklusi untuk kombinasi: desain memadai, implementasi tidak sesuai, efektivitas belum efektif. Jelaskan alasannya.',
    'Menurut Pasal 29, apa yang dilakukan auditor bila desain kontrol tidak memadai? Kenapa evaluasi implementasi tidak lagi relevan?',
    'Susun kerangka laporan audit sepuluh bagian untuk audit pengelolaan akun di "Dinas X" rekaan.',
    'Auditee menolak temuan T-02 dengan alasan "akunnya tidak pernah dipakai". Apa yang kamu lakukan di rapat penutup, dan apa yang ditulis di laporan akhir?',
    'Buat register tindak lanjut untuk lima temuan, dengan kolom kode, prioritas, penanggung jawab, tenggat, status, dan bukti penutupan.'
  ],
  kunci: [
    {
      petunjuk: 'Kriteria, kondisi, sebab, akibat, rekomendasi. Kondisi harus berisi angka.',
      jawab: `**Temuan: akun admin dipakai bersama**

| Unsur | Isi |
|---|---|
| **Kriteria** | setiap tindakan di sistem harus bisa ditelusuri ke satu orang (kebijakan akses butir 4) |
| **Kondisi** | 1 akun \`admin\` dipakai 3 pegawai; dalam 30 hari ada 212 tindakan yang tidak bisa dihubungkan dengan orangnya |
| **Sebab** | aplikasinya hanya menyediakan satu akun admin, dan permintaan penambahan akun ke penyedia belum pernah diajukan |
| **Akibat** | kalau data diubah atau dihapus, pelakunya tidak bisa ditentukan; kata sandinya juga tidak bisa diganti tanpa mengganggu yang lain |
| **Rekomendasi** | minta penyedia membuka akun per orang dalam 30 hari; sementara itu catat pemakaian akun \`admin\` di buku jaga, dan aktifkan masuk dua langkah |

Rekomendasinya punya dua bagian: yang menutup **sebabnya**, dan yang mengurangi risikonya selama menunggu.`
    },
    {
      petunjuk: 'Tambahkan angka di kondisi, lalu tanyakan kenapa kata sandinya tidak diganti saat pemasangan.',
      jawab: `| Unsur | Lama | Diperbaiki |
|---|---|---|
| **Kondisi** | Kata sandi router cabang masih bawaan | **4 dari 9** router cabang yang diperiksa pada 12 sampai 14 Januari masih memakai kata sandi bawaan pabrik |
| **Sebab** | (kosong) | daftar periksa pemasangan perangkat tidak memuat butir penggantian kata sandi, dan pemasangannya dikerjakan pihak ketiga tanpa serah terima |
| **Rekomendasi** | Ganti kata sandi | ganti kata sandi 4 router dalam 7 hari; tambahkan butir itu ke daftar periksa pemasangan; tolak serah terima yang butirnya belum dicentang |

**Yang berubah:** rekomendasi lama hanya memperbaiki 4 router itu. Router kesepuluh yang dipasang bulan depan akan bermasalah lagi. Rekomendasi baru menutup sumbernya.

Status T-03 di contoh kode sudah "selesai". Setelah sebabnya ditemukan, statusnya perlu dibuka lagi sampai daftar periksanya diubah.`
    },
    {
      petunjuk: 'Yang satu soal **jumlah**. Yang satu lagi soal **mutu**: relevan, valid, dan andal.',
      jawab: `- **Kecukupan:** ukuran **kuantitas** bukti. Apakah jumlahnya cukup untuk mendukung kesimpulan?
- **Ketepatan:** ukuran **kualitas** bukti. Apakah relevan dengan yang diuji, valid, dan bisa diandalkan?

**Cukup tetapi tidak tepat:** untuk menguji apakah cadangan **bisa dipulihkan**, auditee menyerahkan 365 tangkapan layar pesan "backup berhasil". Jumlahnya lebih dari cukup, setahun penuh. Tetapi tidak satu pun membuktikan pemulihannya berhasil.

**Sebaliknya, tepat tetapi tidak cukup:** auditor menyaksikan sendiri satu pemulihan, tetapi hanya untuk satu dari 14 basis data.

Menambah bukti yang tidak tepat tidak memperbaiki apa pun. Kalau ketepatannya kurang, yang harus diganti jenis buktinya.`
    },
    {
      petunjuk: 'Cari kombinasi (memadai, tidak sesuai, belum efektif) di tabel Pasal 32. Kalau tidak ada di dua kelompok pertama, jatuhnya ke mana?',
      jawab: '**Konklusinya: tidak memadai.**',
      bahasa: 'python',
      kode: `MEMADAI = {("memadai", "sesuai", "efektif"), ("memadai", "sesuai", "perlu peningkatan"), ("perlu peningkatan", "sesuai", "efektif")}
PERLU = {("memadai", "sesuai", "belum efektif"), ("memadai", "tidak sesuai", "efektif"), ("perlu peningkatan", "sesuai", "perlu peningkatan")}
def konklusi(*k):
    return "memadai" if k in MEMADAI else "perlu peningkatan" if k in PERLU else "tidak memadai"
for e in ("efektif", "perlu peningkatan", "belum efektif"):
    print(f"desain memadai, implementasi tidak sesuai, {e:<18} -> {konklusi('memadai', 'tidak sesuai', e)}")`,
      keluaran: `desain memadai, implementasi tidak sesuai, efektif            -> perlu peningkatan
desain memadai, implementasi tidak sesuai, perlu peningkatan  -> tidak memadai
desain memadai, implementasi tidak sesuai, belum efektif      -> tidak memadai`,
      catatan: `**Alasannya:** rancangannya memang baik, tetapi tidak dijalankan sesuai rancangan, **dan** tujuannya tidak tercapai. Yang bagus hanya dokumennya.

Bandingkan dengan baris pertama. Tidak dijalankan sesuai rancangan tetapi tujuannya tetap tercapai masih "perlu peningkatan", karena ada cara lain yang menahannya. Kalau hasilnya pun tidak tercapai, tidak ada lagi yang menahannya.`
    },
    {
      petunjuk: 'Kalau rancangannya saja salah, apa artinya "dijalankan sesuai rancangan"?',
      jawab: `**Menurut Pasal 29**, kalau desain kontrolnya tidak memadai, auditor **langsung mengevaluasi efektivitasnya** untuk mengidentifikasi risiko.

**Kenapa implementasinya dilewati:** evaluasi implementasi bertanya "apakah dijalankan sesuai rancangan?". Kalau rancangannya tidak memadai, jawaban "ya, sesuai" tidak berarti apa-apa. Rancangan yang salah dan dijalankan dengan patuh tetap menghasilkan kendali yang salah.

**Contoh:** kebijakannya berkata "log dihapus setiap 3 hari", padahal penyusupan biasanya baru ketahuan setelah berpekan-pekan. Memeriksa apakah lognya benar dihapus setiap 3 hari hanya membuang waktu.

Yang lebih berguna adalah melihat **akibatnya**: pernahkah ada kejadian yang tidak bisa ditelusuri karena lognya sudah hilang? Itulah evaluasi efektivitasnya, dan hasilnya menunjukkan besarnya risiko.`
    },
    {
      petunjuk: 'Ikuti sepuluh bagian di materi, lalu isi setiap bagian dengan satu baris yang khusus untuk audit ini.',
      jawab: `1. **Judul:** Laporan Audit Pengelolaan Akun Sistem Layanan, Dinas X, nomor LHA-07/2026, 20 Desember 2026
2. **Pihak:** auditee Dinas X; pemberi tugas kepala inspektorat; tim: ketua, dua anggota, pengendali mutu (jabatan saja)
3. **Ringkasan eksekutif:** konklusi "perlu peningkatan"; 5 temuan (2 tinggi, 2 sedang, 1 rendah); risiko utama akun pegawai mutasi masih aktif
4. **Tujuan, lingkup, kriteria:** pemberian, peninjauan, dan pencabutan akun; 3 aplikasi; Januari sampai Juni 2026; kebijakan akses Dinas X; sampel 15 SK mutasi dan seluruh 120 akun
5. **Keterbatasan:** log sebelum 1 Maret tidak tersedia
6. **Temuan rinci:** T-01 sampai T-05
7. **Konklusi** per area
8. **Pembatasan:** hanya untuk Dinas X dan inspektorat
9. **Tanda tangan** dan kontak
10. **Lampiran:** daftar bukti berkode, narasumber menurut jabatan

Bagian 3 dibaca semua orang, dan bagian 6 dibaca oleh yang harus memperbaiki. Tulis bagian 3 paling akhir, setelah yang lain selesai.`
    },
    {
      petunjuk: 'Apakah "tidak pernah dipakai" bisa dibuktikan? Dan kalau benar, apakah kriterianya tetap dilanggar?',
      jawab: `**Di rapat penutup:**

1. Dengarkan, dan catat alasannya apa adanya.
2. Minta **buktinya**: "Bisa kita lihat catatan masuknya sekarang?" Kalau lognya ada, periksa bersama saat itu juga.
3. Kembali ke **kriteria**: aturannya menyebut akun dicabut dalam 1 hari kerja. Aturan itu tidak bergantung pada dipakai atau tidaknya.
4. Kalau terbukti memang tidak pernah dipakai, **akibatnya** boleh diturunkan: dari "akses tanpa hak terjadi" menjadi "akses tanpa hak mungkin terjadi". Temuannya tetap ada.

**Di laporan akhir**, tulis keduanya berdampingan:

- *Tanggapan auditee:* tidak sependapat, dengan alasan ketiga akun tidak pernah dipakai.
- *Tanggapan auditor:* log menunjukkan tidak ada akses pada dua akun, dan 1 akses pada akun ketiga. Kriteria pencabutan 1 hari kerja tidak terpenuhi pada ketiganya. Temuan dipertahankan.

**Jangan** menghapus temuannya karena suasananya tidak enak, dan jangan menyembunyikan penolakannya. Pembaca laporan berhak melihat keduanya.`
    },
    {
      petunjuk: 'Bukti penutupan harus sesuatu yang bisa diperiksa orang lain, bukan pernyataan "sudah".',
      bahasa: 'python',
      kode: `from datetime import date
HARI = date(2026, 3, 15)
REG = [("T-01", "tinggi", "Kasi Infrastruktur", date(2026, 3, 31), "proses", ""), ("T-02", "tinggi", "Kasubbag Kepegawaian", date(2026, 2, 28), "terbuka", ""),
       ("T-03", "sedang", "Kasi Infrastruktur", date(2026, 1, 31), "selesai", "berita acara penggantian 4 router"), ("T-04", "sedang", "Kasi Aplikasi", date(2026, 4, 15), "terbuka", ""),
       ("T-05", "rendah", "Sekretaris", date(2026, 4, 30), "selesai", "")]
for kode, prio, pj, tenggat, status, bukti in REG:
    if status == "selesai":
        ket = f"ditutup, bukti: {bukti}" if bukti else "BELUM BOLEH DITUTUP: tidak ada bukti"
    else:
        sisa = (tenggat - HARI).days
        ket = f"sisa {sisa} hari" if sisa >= 0 else f"LEWAT {-sisa} hari"
    print(f"{kode}  {prio:<7}{pj:<21}{tenggat}  {status:<8} {ket}")`,
      keluaran: `T-01  tinggi Kasi Infrastruktur   2026-03-31  proses   sisa 16 hari
T-02  tinggi Kasubbag Kepegawaian 2026-02-28  terbuka  LEWAT 15 hari
T-03  sedang Kasi Infrastruktur   2026-01-31  selesai  ditutup, bukti: berita acara penggantian 4 router
T-04  sedang Kasi Aplikasi        2026-04-15  terbuka  sisa 31 hari
T-05  rendah Sekretaris           2026-04-30  selesai  BELUM BOLEH DITUTUP: tidak ada bukti`,
      catatan: `**Dua aturan yang dijaga register ini:**

- **Tanpa bukti tidak boleh ditutup.** T-05 dilaporkan selesai, tetapi tidak ada yang bisa diperiksa.
- **Yang lewat tenggat dan prioritasnya tinggi** naik ke pimpinan. T-02 sudah terlambat 15 hari.

Penanggung jawabnya jabatan, bukan nama. Orangnya bisa pindah, dan temuannya tetap harus ada yang mengurus.`
    }
  ]
});

TOPICS.push({
  id: 'audit-perencanaan',
  judul: 'Perencanaan Audit: Piagam, Rencana Tahunan & Program Kerja',
  kategori: 'audit',
  tag: ['perencanaan audit', 'piagam audit', 'surat tugas', 'semesta audit', 'berbasis risiko', 'program kerja', 'engagement plan'],
  ringkas: 'Auditor tidak bisa memeriksa semuanya. Perencanaan menentukan apa yang diperiksa lebih dulu, dan mencatat alasan untuk yang ditunda.',

  fungsi: `**Memilih apa yang diaudit, kapan, oleh siapa, dan dengan cara apa, dengan alasan yang bisa dipertanggungjawabkan.**

Terpakai di:

- **UTS Audit SI** — tugasnya berupa *Audit Engagement Plan*
- **Tugas membedah rencana audit tahunan** — horizon waktu, audit wajib dan berbasis risiko, cadangan jam
- **Audit keamanan SPBE** — Peraturan BSSN 8/2024 mengatur isi surat tugas dan perencanaan penugasan
- **Pekerjaan auditor internal** — rencana tahunan disetujui dewan dan diperbarui saat risiko berubah

Rencana yang memilih audit "yang mudah dulu" akan terlihat produktif, tetapi meninggalkan area paling berisiko tanpa pemeriksaan.`,

  feynman: {
    inti: `Bayangkan mengatur **jadwal servis armada bus** selama setahun dengan montir yang terbatas.

Ada servis yang **wajib** karena aturan, misalnya uji kendaraan berkala. Itu masuk jadwal lebih dulu. Sisanya diisi menurut **risiko**: bus yang paling tua dan paling sering dipakai diperiksa lebih dulu daripada bus cadangan yang jarang keluar.

Montir juga tidak dijadwalkan penuh 100%. Selalu ada bus yang mogok mendadak, jadi sebagian jam **dicadangkan**.

Bus yang tidak sempat diservis tahun ini tidak dilupakan begitu saja. Ia dicatat sebagai **ditunda, beserta alasannya**, supaya kalau ada yang bertanya kenapa bus itu belum diperiksa, jawabannya sudah tertulis.

Semua itu baru boleh dilakukan bila bengkel memang diberi wewenang oleh pemilik armada. Surat wewenang itu disebut **piagam audit**.`,
    istilah: [
      { awam: 'surat wewenang dari pemilik armada', teknis: 'piagam audit (audit charter)' },
      { awam: 'daftar semua bus yang bisa diservis', teknis: 'semesta audit (audit universe)' },
      { awam: 'servis wajib karena aturan', teknis: 'audit wajib (mandatory)' },
      { awam: 'bus tua yang sering dipakai didahulukan', teknis: 'perencanaan berbasis risiko' },
      { awam: 'jam montir untuk bus mogok mendadak', teknis: 'cadangan jam (reserve)' },
      { awam: 'jadwal setahun', teknis: 'rencana audit tahunan' },
      { awam: 'rincian pekerjaan untuk satu bus', teknis: 'program kerja / engagement plan' }
    ],
    uji: [
      'Kenapa audit wajib dimasukkan sebelum audit berbasis risiko?',
      'Kenapa rencana tahunan perlu cadangan jam?',
      'Kenapa audit yang ditunda harus dicatat beserta alasannya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun semesta audit, memberi skor risiko, menyusun rencana tahunan dalam batas kapasitas, lalu menulis rencana penugasan untuk satu audit.',
    alat: ['Daftar sistem dan proses organisasi', 'Spreadsheet atau Python 3', 'Templat rencana penugasan'],
    langkah: [
      { judul: 'Pastikan mandatnya',
        isi: `**Piagam audit** berlaku untuk fungsi audit secara keseluruhan: tujuan, wewenang, tanggung jawab, posisi, dan jalur pelaporan. Piagam disetujui dewan atau pimpinan tertinggi.

**Surat tugas** berlaku untuk satu penugasan. Tanpa salah satunya, auditor tidak punya dasar meminta akses.` },
      { judul: 'Susun semesta audit',
        isi: `Daftar semua sistem, proses, atau unit yang bisa diaudit, lengkap dengan pemiliknya, data yang diolah, dan tanggal audit terakhir.

Yang tidak masuk daftar tidak akan pernah dinilai risikonya.` },
      { judul: 'Beri skor risiko dengan bobot tertulis',
        isi: `Pilih faktor seperti dampak layanan, sensitivitas data, besarnya perubahan, dan lama sejak audit terakhir. Beri skor 1–5 dan bobot, lalu hitung skor tertimbang.

Tulis bobotnya di dokumen rencana. Bagian 4 contoh kode menunjukkan bahwa urutan bisa berubah total hanya karena bobotnya berubah.` },
      { judul: 'Masukkan audit wajib, lalu isi sisanya menurut risiko',
        isi: `Audit yang diwajibkan regulasi atau kontrak masuk lebih dulu. Sisa kapasitas diisi menurut skor risiko.

Sisihkan cadangan jam untuk permintaan mendadak, misalnya 20%. Rencana tanpa cadangan akan rusak oleh insiden pertama.` },
      { judul: 'Catat yang ditunda beserta alasannya',
        isi: `Area berisiko tinggi yang tidak masuk rencana harus dijelaskan alasannya kepada pimpinan, misalnya "kapasitas tidak cukup, diusulkan tahun depan atau memakai auditor eksternal".` },
      { judul: 'Tulis rencana penugasan untuk setiap audit',
        isi: `Isi minimalnya: **lingkup** (objek, organisasi, lokasi, periode), **analisis risiko**, **kriteria**, dan **rencana pengujian** (prosedur, waktu, personel, alat bantu). Program kerjanya merinci langkah uji, bukti yang dicari, kode kertas kerja, dan auditornya.` }
    ],
    cek: [
      'Setiap sistem di semesta audit punya skor risiko dan bobot yang tertulis',
      'Total jam yang direncanakan tidak melebihi kapasitas setelah cadangan',
      'Area berisiko tinggi yang ditunda punya alasan tertulis',
      'Lingkup setiap penugasan menyebut objek, organisasi, lokasi, dan periode'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari semesta audit ke jadwal kuartal',

  konsep: `
**Piagam dan surat tugas**

| | Piagam audit | Surat tugas |
|---|---|---|
| Berlaku untuk | fungsi audit secara keseluruhan | satu penugasan |
| Isi pokok | tujuan, wewenang, posisi, jalur lapor | auditor, peran, auditee, lingkup |
| Disetujui | dewan atau pimpinan tertinggi | pimpinan fungsi audit |
| Masa berlaku | sampai direvisi | selama penugasan |

Untuk audit keamanan SPBE oleh lembaga audit terakreditasi (LATIK), Peraturan BSSN 8/2024 Pasal 37 meminta surat tugas memuat paling sedikit **nama auditor, jabatannya dalam tim, instansi yang diaudit, dan lingkup audit**. Kompetensi tim boleh dipenuhi secara kolektif.

**Rencana tahunan berbasis risiko**

Standar Audit Internal Global IIA meminta rencana tahunan disusun dari **penilaian risiko yang terdokumentasi**, paling sedikit setahun sekali, dengan masukan dewan dan manajemen. Rencana harus dinamis, dan area berisiko tinggi yang tidak dimasukkan harus dijelaskan.

Untuk audit keamanan SPBE internal, Pasal 33 meminta rencana dituangkan dalam Peta Rencana SPBE dengan memperhatikan aplikasi dan infrastruktur yang dimiliki, risikonya, kategori sistem elektronik, tingkat vitalitas, dan audit yang sudah dilakukan sebelumnya.

**Perencanaan satu penugasan**

Pasal 38 Peraturan BSSN 8/2024 meminta perencanaan penugasan memuat paling sedikit:

- **Lingkup** — disepakati dengan klien: objek, organisasi, lokasi geografis, dan **periode**
- **Analisis risiko** — risiko yang relevan dengan lingkup itu
- **Kriteria** — pemetaan kontrol yang menjadi patokan
- **Rencana pengujian** — prosedur uji, alokasi waktu, personel, dan alat bantu

Kriteria ditetapkan **sebelum** turun ke lapangan, karena temuan adalah selisih antara kriteria dan kondisi.

**Kerangka Audit Engagement Plan**

1. Latar belakang dan dasar penugasan
2. Tujuan audit
3. Lingkup: objek, unit, lokasi, periode
4. Kriteria, misalnya Indeks KAMI atau ISO/IEC 27001:2022
5. Analisis risiko
6. Pendekatan dan teknik pengumpulan bukti
7. Program kerja: langkah uji, bukti, kode kertas kerja
8. Tim dan peran: ketua, anggota, pengendali mutu
9. Jadwal
10. Permintaan kepada auditee: dokumen, akses, ruang kerja, pendamping
11. Rencana komunikasi dan pelaporan
12. Pernyataan independensi dan penanganan konflik kepentingan
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# SKOR RISIKO TERTIMBANG
#
#   skor = 0,35 x dampak + 0,25 x data
#        + 0,25 x perubahan + 0,15 x lama
#
#   SIAKAD : 0,35x5 + 0,25x4 + 0,25x5 + 0,15x4 = 4,60
#   Situs  : 0,35x2 + 0,25x3 + 0,25x2 + 0,15x5 = 2,70
#
# URUTAN PENGISIAN KAPASITAS
#   1. audit wajib (regulasi, kontrak)
#   2. sisanya menurut skor, selama jam masih cukup
#   3. yang tidak muat -> DITUNDA + alasan tertulis
`,
      penjelasan: `
Skor tertimbang mengubah beberapa pertimbangan menjadi satu angka yang bisa diurutkan. Angkanya sendiri tidak punya arti mutlak. **Urutannya** yang dipakai.

Di contoh kode, Keuangan masuk lebih dulu walaupun skornya di bawah SIAKAD, karena ia **audit wajib**. Setelah empat audit masuk, kapasitas tersisa 70 jam, tidak cukup untuk Jaringan yang butuh 450 jam. Jaringan dan Situs web **ditunda**, dan rencana harus menuliskan alasannya.

Perhatikan bagian 4 keluaran. Saat bobot "lama sejak audit" dinaikkan dari 0,15 ke 0,40, Situs web melompat dari urutan terakhir ke urutan keempat, karena sudah lebih dari tiga tahun tidak diaudit. Tidak ada bobot yang "benar". Yang penting, bobotnya **ditulis dan disetujui** sebelum skor dihitung, bukan disetel setelah melihat hasilnya.

Jadwal di bagian 3 juga memperhatikan **masa sibuk auditee**: SIAKAD tidak dijadwalkan di kuartal pengisian KRS, dan Keuangan tidak di kuartal tutup buku. Audit yang mengganggu operasi akan dilawan, bukan dibantu.
`
    }
  ],

  kode: {
    python: String.raw`# Rencana audit tahunan berbasis risiko -- Python murni.
# Semesta audit sebuah universitas REKAAN.
from datetime import date

TAHUN_RENCANA = 2027
# faktor risiko diberi skor 1-5
BOBOT = {"dampak": 0.35, "data": 0.25, "perubahan": 0.25, "lama": 0.15}

SEMESTA = [
    # nama, dampak, data, perubahan, audit terakhir, jam, wajib, sibuk
    ("SIAKAD",        5, 4, 5, date(2024, 5, 1), 600, False, {1, 3}),
    ("Keuangan",      5, 3, 4, date(2025, 9, 1), 500, True,  {4}),
    ("E-learning",    3, 4, 3, None,             400, False, set()),
    ("Kepegawaian",   3, 4, 2, date(2025, 3, 1), 350, False, set()),
    ("Situs web",     2, 3, 2, date(2023, 8, 1), 300, False, set()),
    ("Jaringan",      4, 2, 3, date(2026, 2, 1), 450, False, {3}),
]


def skor_lama(terakhir):
    """Makin lama tidak diaudit, makin tinggi. Belum pernah = 5."""
    if terakhir is None:
        return 5
    tahun = TAHUN_RENCANA - terakhir.year
    return min(5, max(1, tahun + 1))


def skor(baris, bobot):
    nama, dampak, data, ubah, terakhir = baris[:5]
    nilai = {"dampak": dampak, "data": data, "perubahan": ubah,
             "lama": skor_lama(terakhir)}
    return round(sum(bobot[k] * nilai[k] for k in bobot), 2)


# ---------- 1. Skor risiko ----------
print("--- 1. semesta audit dan skor risiko ---")
print("  " + "sistem".ljust(12) + "D".rjust(3) + "Dt".rjust(4)
      + "P".rjust(3) + "L".rjust(3) + "skor".rjust(7) + "  wajib")
for b in sorted(SEMESTA, key=lambda b: -skor(b, BOBOT)):
    print("  " + b[0].ljust(12) + str(b[1]).rjust(3) + str(b[2]).rjust(4)
          + str(b[3]).rjust(3) + str(skor_lama(b[4])).rjust(3)
          + format(skor(b, BOBOT), ".2f").rjust(7)
          + ("  ya" if b[6] else ""))

# ---------- 2. Kapasitas dan pemilihan ----------
AUDITOR, JAM_PER_ORANG, CADANGAN = 2, 1200, 0.20
total = AUDITOR * JAM_PER_ORANG
tersedia = round(total * (1 - CADANGAN))
print("")
print("--- 2. kapasitas ---")
print("  " + str(AUDITOR) + " auditor x " + format(JAM_PER_ORANG, ",")
      + " jam = " + format(total, ",") + " jam")
print("  cadangan " + format(CADANGAN, ".0%") + " = "
      + format(total - tersedia, ",") + " jam, tersedia "
      + format(tersedia, ",") + " jam")

# audit wajib dulu, lalu berbasis skor
urutan = sorted(SEMESTA, key=lambda b: (not b[6], -skor(b, BOBOT)))
dipilih, ditunda, terpakai = [], [], 0
for b in urutan:
    if terpakai + b[5] <= tersedia:
        dipilih.append(b)
        terpakai += b[5]
    else:
        ditunda.append(b)
print("  dipilih : " + ", ".join(b[0] for b in dipilih))
print("  terpakai: " + format(terpakai, ",") + " jam, sisa "
      + format(tersedia - terpakai, ",") + " jam")
for b in ditunda:
    print("  DITUNDA : " + b[0] + " (skor " + format(skor(b, BOBOT), ".2f")
          + ", " + str(b[5]) + " jam) -> catat alasannya")

# ---------- 3. Jadwal per kuartal, hindari masa sibuk ----------
beban = {q: 0 for q in (1, 2, 3, 4)}
jadwal = {q: [] for q in (1, 2, 3, 4)}
for b in sorted(dipilih, key=lambda b: -b[5]):
    boleh = [q for q in beban if q not in b[7]]
    q = min(boleh, key=lambda q: (beban[q], q))
    beban[q] += b[5]
    jadwal[q].append(b[0])
print("")
print("--- 3. jadwal " + str(TAHUN_RENCANA) + " ---")
for q in (1, 2, 3, 4):
    print("  Q" + str(q) + "  " + str(beban[q]).rjust(4) + " jam  "
          + ", ".join(jadwal[q]))

# ---------- 4. Bobot menentukan urutan ----------
BOBOT_LAIN = {"dampak": 0.20, "data": 0.20, "perubahan": 0.20,
              "lama": 0.40}
print("")
print("--- 4. urutan bila bobot 'lama' dinaikkan ke 0,40 ---")
a = [b[0] for b in sorted(SEMESTA, key=lambda b: -skor(b, BOBOT))]
z = [b[0] for b in sorted(SEMESTA, key=lambda b: -skor(b, BOBOT_LAIN))]
for i, (x, y) in enumerate(zip(a, z), 1):
    print("  " + str(i) + ". " + x.ljust(14) + "-> " + y)`
  },

  output: `--- 1. semesta audit dan skor risiko ---
  sistem        D  Dt  P  L   skor  wajib
  SIAKAD        5   4  5  4   4.60
  Keuangan      5   3  4  3   3.95  ya
  E-learning    3   4  3  5   3.55
  Kepegawaian   3   4  2  3   3.00
  Jaringan      4   2  3  2   2.95
  Situs web     2   3  2  5   2.70

--- 2. kapasitas ---
  2 auditor x 1,200 jam = 2,400 jam
  cadangan 20% = 480 jam, tersedia 1,920 jam
  dipilih : Keuangan, SIAKAD, E-learning, Kepegawaian
  terpakai: 1,850 jam, sisa 70 jam
  DITUNDA : Jaringan (skor 2.95, 450 jam) -> catat alasannya
  DITUNDA : Situs web (skor 2.70, 300 jam) -> catat alasannya

--- 3. jadwal 2027 ---
  Q1   500 jam  Keuangan
  Q2   600 jam  SIAKAD
  Q3   400 jam  E-learning
  Q4   350 jam  Kepegawaian

--- 4. urutan bila bobot 'lama' dinaikkan ke 0,40 ---
  1. SIAKAD        -> SIAKAD
  2. Keuangan      -> E-learning
  3. E-learning    -> Keuangan
  4. Kepegawaian   -> Situs web
  5. Jaringan      -> Kepegawaian
  6. Situs web     -> Jaringan`,

  proyek: [
    {
      nama: 'Review rencana audit internal tahunan sebuah sistem universitas di AS (tugas kelompok)',
      isi: `Dokumen yang direview adalah rencana audit internal tahunan FY 2026 yang dipublikasikan, karena di negara bagian itu rencana semacam ini wajib terbuka. Isinya 10 penugasan bawaan tahun sebelumnya dan 12 penugasan baru, masing-masing ditandai apakah **audit wajib** atau hasil **penilaian risiko**. Dua puluh persen jam kerja dicadangkan untuk permintaan manajemen, dewan, dan investigasi.

Catatan kritis kelompok sama berharganya: kolom jangka panjang disediakan tetapi tidak satu pun penugasan baru diisi ke sana, lingkup dua audit TI baru akan ditentukan setelah penilaian risiko TI selesai, dan tidak ada jumlah jam per penugasan, sehingga sulit menilai apakah bebannya sepadan dengan jumlah auditornya.`
    },
    {
      nama: 'Rencana audit Indeks KAMI 5.0 (tugas kelompok)',
      isi: `Rencana penugasannya memuat semua unsur engagement plan dalam satu tabel: objek dan unit, ruang lingkup (portal beserta infrastruktur, data, dan personel pendukungnya), standar (Indeks KAMI 5.0 dengan ISO/IEC 27001:2022 sebagai pembanding), jenis audit kepatuhan, waktu lima minggu, dan hasil yang diharapkan.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyamakan piagam audit dengan surat tugas.',
      kenapa: 'Piagam memberi wewenang kepada fungsi audit secara umum dan disetujui pimpinan tertinggi. Surat tugas hanya berlaku untuk satu penugasan, dengan auditor dan lingkup tertentu.',
      benar: 'Rujuk piagam sebagai dasar fungsi audit, lalu terbitkan surat tugas untuk setiap penugasan.'
    },
    {
      salah: 'Memilih urutan audit dari yang paling mudah atau paling cepat selesai.',
      kenapa: 'Rencana seperti itu menghabiskan jam untuk area berisiko rendah, sementara area yang paling bisa merugikan organisasi tidak tersentuh.',
      benar: 'Urutkan dengan skor risiko yang bobotnya tertulis, setelah audit wajib dimasukkan.'
    },
    {
      salah: 'Mengisi seluruh kapasitas jam tanpa cadangan.',
      kenapa: 'Insiden, permintaan pimpinan, atau audit yang molor pasti terjadi. Tanpa cadangan, satu kejadian mendadak menggeser seluruh jadwal.',
      benar: 'Sisihkan sebagian jam, misalnya 20%, dan perbarui rencana bila risiko berubah.'
    },
    {
      salah: 'Diam-diam tidak memasukkan area berisiko tinggi ke rencana.',
      kenapa: 'Pimpinan menyangka area itu sudah diawasi. Standar IIA meminta area berisiko tinggi yang tidak dimasukkan dijelaskan alasannya.',
      benar: 'Cantumkan daftar audit yang ditunda beserta skor dan alasannya, seperti baris DITUNDA di contoh kode.'
    },
    {
      salah: 'Menulis lingkup tanpa periode.',
      kenapa: 'Tanpa periode, bukti dari tahun mana pun bisa dianggap relevan, dan auditee bisa membantah temuan dengan "itu kejadian lama".',
      benar: 'Tulis periodenya secara eksplisit, misalnya "transaksi 1 Januari–30 Juni 2026", dan sepakati dengan klien.'
    },
    {
      salah: 'Menentukan kriteria setelah melihat kondisi di lapangan.',
      kenapa: 'Kriteria yang dipilih belakangan mudah dicurigai dicocokkan dengan temuan yang sudah diinginkan, sehingga temuan kehilangan dasar.',
      benar: 'Tetapkan dan petakan kriteria di rencana penugasan, sebelum pengujian dimulai.'
    }
  ],

  analogi: `Bayangkan kamu **montir yang harus memeriksa armada 6 bus** dalam setahun, dengan waktu yang hanya cukup untuk 4 bus.

**Piagam** adalah kontrakmu dengan perusahaan: kamu boleh membuka kap mesin bus mana pun. **Surat tugas** adalah lembar kerja hari ini: bus nomor 3, periksa rem dan kemudi.

**Semesta audit** adalah daftar keenam bus. **Skor risiko** menimbang seberapa sering bus itu dipakai, berapa penumpangnya, apakah mesinnya baru diganti, dan kapan terakhir diperiksa.

**Audit wajib** adalah uji KIR: harus dilakukan, berapa pun skornya. **Cadangan jam** adalah waktu untuk bus yang tiba-tiba mogok di jalan.

Dua bus yang tidak sempat diperiksa harus dilaporkan ke kepala armada, lengkap dengan alasannya. Kalau tidak, kepala armada menyangka keenam bus aman, padahal dua di antaranya belum disentuh sama sekali.`,

  latihan: [
    'Jelaskan perbedaan piagam audit dan surat tugas dari sisi cakupan, isi, dan pihak yang menyetujui.',
    'Sebutkan empat isi minimal perencanaan penugasan menurut Pasal 38 Peraturan BSSN 8/2024.',
    'Hitung skor tertimbang Kepegawaian di contoh kode secara manual, lalu cocokkan dengan keluarannya.',
    'Ubah cadangan menjadi 10% di contoh kode. Audit mana yang kini masuk rencana? Apa risikonya?',
    'Kenapa Keuangan masuk rencana lebih dulu daripada SIAKAD padahal skornya lebih rendah?',
    'Tulis paragraf alasan penundaan audit Jaringan yang akan kamu sampaikan kepada pimpinan.',
    'Susun semesta audit enam sistem untuk organisasi rekaan, pilih bobotmu sendiri, dan buat jadwal kuartalnya.',
    'Tulis bagian lingkup dan kriteria Audit Engagement Plan untuk audit pengelolaan akun di "Dinas X" rekaan.'
  ],
  kunci: [
    {
      petunjuk: 'Yang satu mengatur fungsi audit selamanya. Yang satu lagi mengatur satu pekerjaan.',
      jawab: `| | Piagam audit | Surat tugas |
|---|---|---|
| **Cakupan** | seluruh fungsi audit di organisasi | satu penugasan |
| **Isi** | tujuan, wewenang mengakses dokumen dan orang, posisi, jalur lapor | siapa auditornya, perannya, siapa yang diaudit, lingkupnya |
| **Menyetujui** | dewan atau pimpinan tertinggi | pimpinan fungsi audit |
| **Berlaku** | sampai direvisi | sampai penugasan selesai |

**Kegunaannya saat ada masalah:** kalau auditee menolak menyerahkan data, surat tugas membuktikan bahwa **kamu** memang ditugaskan. Piagam membuktikan bahwa fungsi auditnya **berhak** meminta data itu. Surat tugas tanpa piagam tidak punya sandaran.`
    },
    {
      petunjuk: 'Empat hal: apa yang diperiksa, apa yang bisa salah, apa patokannya, bagaimana mengujinya.',
      jawab: `1. **Lingkup**, yang disepakati dengan klien: objek, organisasi, lokasi, dan **periode**.
2. **Analisis risiko** yang relevan dengan lingkup itu.
3. **Kriteria**: pemetaan kontrol yang menjadi patokan.
4. **Rencana pengujian**: prosedur uji, alokasi waktu, personel, dan alat bantu.

Urutannya masuk akal. Tanpa lingkup, risikonya tidak bisa dibatasi. Tanpa risiko, kriterianya menjadi daftar panjang yang tidak berprioritas. Dan tanpa kriteria, tidak ada yang bisa diuji.

**Periode** yang paling sering lupa ditulis. Tanpa periode, "15 SK mutasi" bisa berarti yang bulan ini atau yang sepanjang masa.`
    },
    {
      petunjuk: 'Skor = 0,35 × dampak + 0,25 × data + 0,25 × perubahan + 0,15 × lama.',
      jawab: `Kepegawaian: dampak 3, data 4, perubahan 2, terakhir diaudit Maret 2025.

Skor "lama": 2027 − 2025 + 1 = 3

- 0,35 × 3 = 1,05
- 0,25 × 4 = 1,00
- 0,25 × 2 = 0,50
- 0,15 × 3 = 0,45

Jumlahnya **3,00**, sama dengan keluaran programnya.

Bobot 0,35 untuk dampak berarti kenaikan satu angka di dampak menambah 0,35, lebih dari dua kali pengaruh kenaikan satu angka di "lama" (0,15).`
    },
    {
      petunjuk: 'Jam yang tersedia menjadi 2.400 × 0,9. Cukupkah sisanya untuk Jaringan (450) atau Situs web (300)?',
      bahasa: 'python',
      kode: `URUT = [("Keuangan", 500), ("SIAKAD", 600), ("E-learning", 400), ("Kepegawaian", 350), ("Jaringan", 450), ("Situs web", 300)]
for cadangan in (0.20, 0.10):
    sedia, pakai, masuk, tunda = round(2400 * (1 - cadangan)), 0, [], []
    for nama, jam in URUT:
        if pakai + jam <= sedia:
            pakai += jam; masuk.append(nama)
        else:
            tunda.append(nama)
    print(f"cadangan {cadangan:.0%}: tersedia {sedia}, masuk {', '.join(masuk)}; tunda {', '.join(tunda)}; sisa {sedia - pakai} jam")`,
      keluaran: `cadangan 20%: tersedia 1920, masuk Keuangan, SIAKAD, E-learning, Kepegawaian; tunda Jaringan, Situs web; sisa 70 jam
cadangan 10%: tersedia 2160, masuk Keuangan, SIAKAD, E-learning, Kepegawaian, Situs web; tunda Jaringan; sisa 10 jam`,
      catatan: `Yang masuk sekarang **Situs web**, bukan Jaringan. Jaringan skornya lebih tinggi, tetapi butuh 450 jam dan sisanya hanya 310.

**Dua risikonya:**

- **Cadangannya hampir tidak ada.** Kalau ada permintaan audit mendadak atau satu auditor sakit dua pekan, satu audit harus dibatalkan di tengah tahun.
- **Yang dipilih bukan yang paling berisiko.** Situs web masuk hanya karena muat. Kalau ada pilihan, lebih baik mencari 140 jam lagi untuk Jaringan, atau mempersempit lingkup Jaringan.`
    },
    {
      petunjuk: 'Lihat kolom "wajib" di tabelnya.',
      jawab: `**Karena audit Keuangan wajib.** Programnya mengurutkan audit yang wajib dulu, baru sisanya menurut skor. SIAKAD (4,60) skornya lebih tinggi daripada Keuangan (3,95), tetapi kewajiban tidak bersaing dengan skor.

**Alasannya:** audit wajib berasal dari peraturan atau keputusan pimpinan. Melewatkannya adalah pelanggaran, serendah apa pun risikonya.

**Akibatnya pada perencanaan:** audit wajib menghabiskan jam lebih dulu, dan hanya **sisanya** yang benar-benar bisa dialokasikan menurut risiko. Kalau yang wajib sudah memakan 80% jamnya, "rencana berbasis risiko" itu sebagian besar hanya namanya. Itu perlu disampaikan kepada pimpinan.`
    },
    {
      petunjuk: 'Tiga hal: berapa skornya, kenapa tidak masuk, dan apa yang dilakukan selama menunggu.',
      jawab: `"Audit Jaringan (skor risiko 2,95, urutan kelima dari enam) belum masuk rencana 2027. Kapasitas tim 1.920 jam sudah terpakai 1.850 jam untuk empat audit yang skornya lebih tinggi atau diwajibkan, sedangkan audit Jaringan membutuhkan 450 jam. Sistem ini terakhir diaudit pada Februari 2026.

Selama ditunda, risikonya tetap ada. Kami mengusulkan Unit TI mengirimkan daftar perubahan aturan firewall dan hasil pemindaian kerentanan setiap triwulan, dan kami akan meninjaunya. Audit dijadwalkan pada triwulan pertama 2028. Kalau ada gangguan jaringan besar atau perubahan rancangan jaringan, audit ini akan kami usulkan untuk dimajukan.

Pimpinan dapat memilih menambah 380 jam auditor supaya audit ini masuk ke rencana 2027."

**Yang membuatnya baik:** pimpinan bisa **memutuskan** sesuatu. Kalimat "karena keterbatasan sumber daya" saja tidak memberi pilihan apa pun.`
    },
    {
      petunjuk: 'Tentukan bobotmu dulu dan tulis alasannya, baru hitung skornya. Jangan mengubah bobot sampai urutannya sesuai keinginanmu.',
      bahasa: 'python',
      kode: `BOBOT = {"dampak": 0.40, "data": 0.30, "perubahan": 0.20, "lama": 0.10}       # klinik: data pasien paling peka
SISTEM = {"rekam medis": (5, 5, 3, 3, 400), "pendaftaran": (4, 4, 4, 5, 250), "kasir": (4, 3, 2, 2, 200), "apotek": (4, 3, 3, 4, 250), "situs web": (2, 1, 3, 5, 100), "absensi": (1, 3, 1, 5, 100)}
skor = {n: sum(b * v for b, v in zip(BOBOT.values(), s)) for n, s in SISTEM.items()}
SEDIA, pakai, q = 1000, 0, {1: [], 2: [], 3: [], 4: []}
beban = dict.fromkeys(q, 0)
for n in sorted(SISTEM, key=lambda n: -skor[n]):
    jam = SISTEM[n][4]
    if pakai + jam > SEDIA:
        print(f"{n:<12} {skor[n]:.2f}  {jam} jam  DITUNDA"); continue
    k = min(beban, key=lambda k: (beban[k], k))
    beban[k] += jam; pakai += jam; q[k].append(n)
    print(f"{n:<12} {skor[n]:.2f}  {jam} jam  triwulan {k}")
print("terpakai", pakai, "dari", SEDIA, "jam; beban", beban)`,
      keluaran: `rekam medis  4.40  400 jam  triwulan 1
pendaftaran  4.10  250 jam  triwulan 2
apotek       3.50  250 jam  triwulan 3
kasir        3.10  200 jam  DITUNDA
situs web    2.20  100 jam  triwulan 4
absensi      2.00  100 jam  DITUNDA
terpakai 1000 dari 1000 jam; beban {1: 400, 2: 250, 3: 250, 4: 100}`,
      catatan: `**Alasan bobotnya:** organisasinya klinik, jadi kepekaan data diberi bobot besar. Untuk toko daring, "perubahan" mungkin lebih penting karena aplikasinya diperbarui setiap pekan.

Jadwalnya masih kasar. Setelah jadi, periksa masa sibuk setiap bagian: mengaudit kasir di akhir tahun hampir pasti ditolak.`
    },
    {
      petunjuk: 'Lingkup menjawab apa, siapa, di mana, dan **kapan**. Kriteria menyebut nomor aturannya.',
      jawab: `**3. Lingkup**

- **Objek:** pemberian, peninjauan, dan pencabutan akun pada tiga aplikasi: layanan perizinan, kepegawaian, dan persuratan
- **Unit:** Subbagian Kepegawaian, Seksi Aplikasi, Seksi Infrastruktur
- **Lokasi:** kantor pusat Dinas X; kantor cabang diperiksa jarak jauh
- **Periode:** 1 Januari sampai 30 Juni 2026
- **Di luar lingkup:** akun surel, dan akun masyarakat di layanan perizinan

**4. Kriteria**

| Kode | Kriteria | Sumber |
|---|---|---|
| K1 | akun dibuat atas permintaan tertulis atasan | Kebijakan Akses Dinas X, butir 3 |
| K2 | hak akses ditinjau setiap 6 bulan | Kebijakan Akses butir 7; ISO/IEC 27001:2022 kontrol 5.18 |
| K3 | akun dicabut paling lambat 1 hari kerja setelah mutasi atau berhenti | Kebijakan Akses butir 9; kontrol 5.18 dan 6.5 |
| K4 | akun berhak istimewa dibatasi dan dicatat | kontrol 8.2 |

Bagian **di luar lingkup** melindungi kedua pihak. Kalau setelah audit selesai ternyata akun surelnya bermasalah, tidak ada yang bisa berkata auditornya lalai.`
    }
  ]
});

TOPICS.push({
  id: 'audit-bukti',
  judul: 'Bukti Audit & Kertas Kerja: Tracing, Vouching, Keandalan',
  kategori: 'audit',
  tag: ['bukti audit', 'kertas kerja', 'tracing', 'vouching', 'reperformance', 'kecukupan', 'ketepatan', 'korroborasi'],
  ringkas: 'Arah uji menentukan apa yang bisa ditemukan: menguji kelengkapan dari catatan yang diuji tidak akan pernah menemukan yang hilang.',

  fungsi: `**Mengumpulkan bukti yang cukup dan tepat, lalu mendokumentasikannya sehingga auditor lain bisa mengulang dan sampai ke kesimpulan yang sama.**

Terpakai di:

- **Tugas penilaian Indeks KAMI** — setiap jawaban butir didukung dokumen berkode
- **Tugas rangkuman bukti audit** — cukup dan tepat, teknik pengumpulan, tracing dan vouching
- **Setiap temuan di laporan audit** — kondisi dalam temuan hanya sekuat bukti di belakangnya
- **Pemeriksaan oleh pihak lain** — kertas kerja yang rapi melindungi auditor saat temuannya dibantah

Temuan tanpa bukti hanyalah **pendapat**. Bukti tanpa kertas kerja hanyalah **ingatan**.`,

  feynman: {
    inti: `Auditor bekerja seperti **detektif**. Pengakuan saksi (wawancara) berguna untuk memahami cerita, tetapi lemah bila berdiri sendiri: saksi bisa lupa, atau menceritakan versi idealnya. Catatan yang terbentuk saat kejadian, misalnya log sistem bercap waktu, lebih kuat. Yang paling kuat adalah detektif yang **mengulang sendiri** percobaannya.

Arah penelusuran menentukan apa yang bisa ditemukan. **Vouching** berjalan mundur dari catatan ke dokumen sumbernya: "pembayaran ini tercatat, mana bukti sahnya?". **Tracing** berjalan maju dari sumber ke catatan: "permintaan ini disetujui, apakah benar dijalankan?". Kalau kamu hanya memeriksa catatan yang ada, kamu tidak akan pernah menemukan yang tidak dicatat.

Semua bukti ditulis di **kertas kerja** sedemikian rupa sehingga detektif lain bisa mengulang langkahmu dan sampai ke kesimpulan yang sama.`,
    istilah: [
      { awam: 'pengakuan saksi', teknis: 'inquiry (wawancara)' },
      { awam: 'melihat langsung', teknis: 'observasi' },
      { awam: 'mengulang sendiri percobaannya', teknis: 're-performance' },
      { awam: 'dari catatan mundur ke dokumen sumber', teknis: 'vouching (uji keterjadian)' },
      { awam: 'dari sumber maju ke catatan', teknis: 'tracing (uji kelengkapan)' },
      { awam: 'beberapa saksi bercerita sama', teknis: 'korroborasi' },
      { awam: 'cukup banyak dan tepat sasaran', teknis: 'sufficient dan appropriate' },
      { awam: 'buku catatan detektif', teknis: 'kertas kerja audit' }
    ],
    uji: [
      'Kenapa menguji kelengkapan dari catatan yang ada tidak akan menemukan transaksi yang hilang?',
      'Kenapa keterangan lisan harus dikorroborasi?',
      'Kapan ketiadaan dokumen justru menjadi bukti?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih arah uji yang benar, menilai keandalan bukti, dan menulis kertas kerja yang bisa diulang.',
    alat: ['Daftar dokumen sumber (misalnya SK, formulir)', 'Ekspor data sistem', 'Templat kertas kerja', 'Python 3 atau spreadsheet'],
    langkah: [
      { judul: 'Tentukan pertanyaan ujinya lebih dulu',
        isi: `"Apakah **semua** kejadian sudah tercatat?" adalah pertanyaan **kelengkapan**. "Apakah **setiap** catatan memang terjadi dan sah?" adalah pertanyaan **keterjadian**.

Dua pertanyaan ini butuh arah uji yang berlawanan.` },
      { judul: 'Pilih arahnya: tracing atau vouching',
        isi: `**Tracing** berjalan dari dokumen sumber **maju** ke catatan, untuk menguji kelengkapan.

**Vouching** berjalan dari catatan **mundur** ke dokumen sumber, untuk menguji keterjadian dan keabsahan.

Sampel untuk uji kelengkapan harus diambil dari **luar** catatan yang diuji.` },
      { judul: 'Ambil bukti sendiri bila bisa',
        isi: `Data yang diambil auditor langsung dari sistem lebih andal daripada tangkapan layar kiriman auditee. Catat cara pengambilannya: query, waktu, dan akun yang dipakai.` },
      { judul: 'Korroborasi keterangan lisan',
        isi: `Keterangan lisan saja tidak cukup. Dukung dengan dokumen, observasi, atau data sistem. Kalau dokumen yang seharusnya ada ternyata tidak ada, **ketiadaan itu bisa menjadi temuan**.` },
      { judul: 'Beri kode setiap bukti',
        isi: `Gunakan pola kode yang konsisten, misalnya \`B-IV-4.1-01\` (bukti, bagian IV, butir 4.1, urutan 01), lalu rujuk kodenya di kertas kerja dan di temuan.` },
      { judul: 'Tulis kertas kerja yang bisa diulang',
        isi: `Setiap lembar memuat tujuan, sumber data dan periodenya, prosedur, hasil, kesimpulan, pembuat dan tanggalnya, serta peninjau dan tanggalnya.

Ujiannya sederhana: bisakah auditor lain mengulang pekerjaanmu hanya dari lembar itu?` }
    ],
    cek: [
      'Arah uji sesuai pertanyaannya: tracing untuk kelengkapan, vouching untuk keterjadian',
      'Keterangan lisan selalu didukung bukti lain',
      'Setiap bukti punya kode dan dirujuk di kertas kerja',
      'Setiap kertas kerja punya periode data, pembuat, dan peninjau beserta tanggalnya'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dua arah, dua pertanyaan',

  konsep: `
**Bukti menurut Peraturan BSSN 8/2024**

Bukti audit harus memenuhi dua aspek (Pasal 17):

- **Kecukupan** — ukuran **kuantitas**, dipengaruhi penilaian auditor atas risiko audit dan kualitas bukti
- **Ketepatan** — ukuran **kualitas**: relevan, valid, dan andal

Bukti dapat diperoleh melalui **inspeksi, observasi, permintaan keterangan, konfirmasi, dan/atau prosedur analitis**, dan bisa berbentuk dokumen elektronik maupun fisik (Pasal 18).

Menambah bukti yang mutunya sama-sama rendah tidak memperbaiki kualitasnya. Sepuluh tangkapan layar tanpa tanggal tetap tangkapan layar tanpa tanggal.

**Teknik pengumpulan bukti**

| Teknik | Contoh |
|---|---|
| Inspeksi | memeriksa dokumen kebijakan, log, konfigurasi |
| Observasi | melihat langsung proses pencadangan berjalan |
| Permintaan keterangan | wawancara admin dan pemilik proses |
| Konfirmasi | jawaban tertulis dari pihak ketiga atau unit lain |
| Prosedur analitis | membandingkan tren, rasio, atau anomali data |
| Reperformance | auditor menjalankan ulang kontrolnya sendiri |

Reperformance tidak ada dalam daftar Pasal 18, tetapi dikenal dalam praktik audit SI (misalnya bahan persiapan CISA) sebagai bukti yang kuat, karena auditor tidak bergantung pada hasil kerja auditee.

**Yang membuat bukti lebih andal**

- Diperoleh **langsung** oleh auditor
- Berasal dari sumber yang **independen** dari pihak yang diaudit
- **Tertulis**, bukan lisan
- **Bertanggal** dan bisa ditelusuri asalnya
- Berasal dari sistem yang kontrolnya efektif

**Tracing dan vouching**

| | Tracing | Vouching |
|---|---|---|
| Arah | sumber ke catatan | catatan ke sumber |
| Menguji | kelengkapan | keterjadian, keabsahan |
| Menangkap | yang tidak tercatat | yang tercatat tapi tidak sah |
| Sampel dari | dokumen sumber | catatan sistem |

**Kertas kerja**

Standar Audit Internal Global IIA meminta dokumentasi yang memungkinkan auditor lain yang kompeten **mengulang pekerjaan dan sampai ke kesimpulan yang sama**. Kertas kerja ditinjau, disetujui, dan disimpan sesuai kebijakan retensi.

Indeks yang rapi membantu, misalnya **KK-A** perencanaan, **KK-B** pemahaman kontrol, **KK-C** uji desain, **KK-D** uji implementasi dan efektivitas, **KK-E** temuan, dan **KK-F** komunikasi.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# DUA ARAH, DUA PERTANYAAN (dengan operasi himpunan)
#
# TRACING  -- kelengkapan: "sudahkah setiap mutasi
#             diikuti pencabutan akses?"
#   sk_mutasi & akun_aktif     -> yang BELUM dicabut
#
# VOUCHING -- keabsahan: "apakah setiap akun aktif
#             punya pemilik yang sah?"
#   akun_aktif - pegawai_aktif -> akun TANPA pemilik
#
# SALAH ARAH -- menguji kelengkapan dari log pencabutan:
#   mutasi yang TIDAK PERNAH dicabut juga tidak pernah
#   masuk log, jadi tidak mungkin terambil sebagai sampel
`,
      penjelasan: `
Kedua uji memakai data yang sama, tetapi menjawab pertanyaan yang berbeda.

**Tracing** mulai dari 15 SK mutasi dan mencari masing-masing di daftar akun aktif. Tiga SK ternyata akunnya masih aktif: pencabutan akses **tidak lengkap**.

**Vouching** mulai dari 120 akun aktif dan mencari pemiliknya di data pegawai. Lima akun tidak punya pegawai aktif. Tiga di antaranya dijelaskan oleh mutasi, sedangkan dua sisanya, \`tmp01\` dan \`vendor9\`, tidak punya dokumen apa pun: **akun yatim**. Tracing dari SK mutasi tidak akan pernah menemukan keduanya, karena keduanya tidak berasal dari mutasi.

Bagian 4 keluaran memperlihatkan kesalahan arah yang paling sering. Auditor ingin menguji kelengkapan pencabutan, tetapi mengambil sampel dari **log pencabutan**. Kedua belas baris log punya SK, jadi kesimpulannya "tidak ada masalah". Padahal tiga mutasi yang bermasalah **tidak pernah masuk log**, sehingga mustahil terambil.

Aturan praktisnya: **untuk mencari yang hilang, mulailah dari tempat yang tidak bisa kehilangan catatan itu.**
`
    }
  ],

  kode: {
    python: String.raw`# Bukti audit: arah uji, keandalan, dan kertas kerja -- Python murni.
# Data REKAAN: kode pegawai dan akun dibuat-buat.

# ---------- Data ----------
sk_mutasi = {"m%02d" % i for i in range(1, 16)}          # 15 SK mutasi
pegawai_aktif = {"p%03d" % i for i in range(1, 116)}     # 115 pegawai
akun_aktif = (pegawai_aktif
              | {"m03", "m08", "m11"}      # pindah, akun belum dicabut
              | {"tmp01", "vendor9"})      # tidak jelas pemiliknya

print("--- 1. populasi ---")
print("  SK mutasi (dokumen sumber) :", len(sk_mutasi))
print("  pegawai aktif (data SDM)   :", len(pegawai_aktif))
print("  akun aktif (catatan sistem):", len(akun_aktif))

# ---------- 2. Tracing: sumber -> catatan (kelengkapan) ----------
belum_dicabut = sorted(sk_mutasi & akun_aktif)
print("")
print("--- 2. TRACING: SK mutasi -> daftar akun ---")
print("  pertanyaan: apakah SETIAP mutasi sudah diikuti pencabutan?")
print("  akun yang seharusnya sudah dicabut:", ", ".join(belum_dicabut))

# ---------- 3. Vouching: catatan -> sumber (keabsahan) ----------
tanpa_pemilik = sorted(akun_aktif - pegawai_aktif)
yatim = [a for a in tanpa_pemilik if a not in sk_mutasi]
print("")
print("--- 3. VOUCHING: daftar akun -> data pegawai ---")
print("  pertanyaan: apakah SETIAP akun punya pemilik yang sah?")
print("  akun tanpa pegawai aktif :", ", ".join(tanpa_pemilik))
print("  dijelaskan oleh mutasi   :",
      ", ".join(a for a in tanpa_pemilik if a in sk_mutasi))
print("  akun yatim (tak ada SK)  :", ", ".join(yatim))

# ---------- 4. Arah sampel yang salah ----------
# Auditor menguji "apakah pencabutan akses lengkap" tetapi
# mengambil sampel dari LOG PENCABUTAN, bukan dari SK mutasi.
log_cabut = sorted(sk_mutasi - set(belum_dicabut))       # 12 baris
cocok = sum(1 for x in log_cabut if x in sk_mutasi)
print("")
print("--- 4. menguji kelengkapan dari arah yang salah ---")
print("  sampel diambil dari log pencabutan:", len(log_cabut), "baris")
print("  semuanya punya SK:", cocok, "dari", len(log_cabut),
      "-> 'tidak ada masalah'")
print("  padahal 3 mutasi TIDAK PERNAH masuk log, jadi tak terambil")


# ---------- 5. Keandalan bukti ----------
def andal(b):
    """Satu poin untuk setiap sifat yang menaikkan keandalan."""
    return sum([b["langsung"], b["independen"], b["tertulis"],
                b["bertanggal"]])


BUKTI = [
    {"nama": "keterangan lisan admin", "langsung": False,
     "independen": False, "tertulis": False, "bertanggal": False},
    {"nama": "tangkapan layar dari auditee", "langsung": False,
     "independen": False, "tertulis": True, "bertanggal": False},
    {"nama": "ekspor akun oleh admin", "langsung": False,
     "independen": False, "tertulis": True, "bertanggal": True},
    {"nama": "konfirmasi tertulis dari SDM", "langsung": False,
     "independen": True, "tertulis": True, "bertanggal": True},
    {"nama": "query auditor ke sistem", "langsung": True,
     "independen": True, "tertulis": True, "bertanggal": True},
]
print("")
print("--- 5. keandalan bukti (0-4) ---")
for b in sorted(BUKTI, key=andal, reverse=True):
    print("  " + str(andal(b)) + "  " + b["nama"])

# ---------- 6. Kertas kerja yang bisa diulang ----------
WAJIB = ["tujuan", "sumber", "periode", "prosedur", "hasil",
         "kesimpulan", "pembuat", "tgl_buat", "peninjau", "tgl_tinjau"]
KK = [
    {"kode": "KK-D-03", "tujuan": "Uji pencabutan akses pegawai mutasi",
     "sumber": "15 SK mutasi; ekspor akun aktif",
     "periode": "1 Jan - 30 Jun 2026",
     "prosedur": "Tracing setiap SK ke daftar akun aktif",
     "hasil": "3 akun belum dicabut",
     "kesimpulan": "Kontrol tidak efektif",
     "pembuat": "AN", "tgl_buat": "2 Jul 2026",
     "peninjau": "KT", "tgl_tinjau": "4 Jul 2026"},
    {"kode": "KK-D-04", "tujuan": "Uji keabsahan akun aktif",
     "sumber": "ekspor akun aktif", "periode": "",
     "prosedur": "Vouching setiap akun ke data SDM",
     "hasil": "2 akun yatim", "kesimpulan": "Usulkan temuan",
     "pembuat": "AN", "tgl_buat": "",
     "peninjau": "", "tgl_tinjau": ""},
]
print("")
print("--- 6. kelengkapan kertas kerja ---")
for k in KK:
    kurang = [f for f in WAJIB if not k[f]]
    print("  " + k["kode"] + "  "
          + ("lengkap" if not kurang else "KURANG: " + ", ".join(kurang)))`
  },

  output: `--- 1. populasi ---
  SK mutasi (dokumen sumber) : 15
  pegawai aktif (data SDM)   : 115
  akun aktif (catatan sistem): 120

--- 2. TRACING: SK mutasi -> daftar akun ---
  pertanyaan: apakah SETIAP mutasi sudah diikuti pencabutan?
  akun yang seharusnya sudah dicabut: m03, m08, m11

--- 3. VOUCHING: daftar akun -> data pegawai ---
  pertanyaan: apakah SETIAP akun punya pemilik yang sah?
  akun tanpa pegawai aktif : m03, m08, m11, tmp01, vendor9
  dijelaskan oleh mutasi   : m03, m08, m11
  akun yatim (tak ada SK)  : tmp01, vendor9

--- 4. menguji kelengkapan dari arah yang salah ---
  sampel diambil dari log pencabutan: 12 baris
  semuanya punya SK: 12 dari 12 -> 'tidak ada masalah'
  padahal 3 mutasi TIDAK PERNAH masuk log, jadi tak terambil

--- 5. keandalan bukti (0-4) ---
  4  query auditor ke sistem
  3  konfirmasi tertulis dari SDM
  2  ekspor akun oleh admin
  1  tangkapan layar dari auditee
  0  keterangan lisan admin

--- 6. kelengkapan kertas kerja ---
  KK-D-03  lengkap
  KK-D-04  KURANG: periode, tgl_buat, peninjau, tgl_tinjau`,

  proyek: [
    {
      nama: 'Rencana dan pertanyaan audit Indeks KAMI 5.0 (tugas kelompok)',
      isi: `Kelompok menetapkan aturan bukti sebelum turun lapangan: jawaban "Diterapkan Secara Menyeluruh" harus didukung **dua** hal, yaitu dokumen yang mengatur dan catatan yang menunjukkan aturan itu dijalankan. Bila hanya ada salah satunya, butir dicatat sebagai diterapkan sebagian.

Setiap pernyataan Indeks KAMI lalu diubah menjadi pertanyaan yang meminta bukti konkret dengan pola "mohon tunjukkan X, lalu kami periksa Y". Contohnya, untuk butir register risiko: tunjukkan dokumennya, lalu periksa apakah setiap risiko mencantumkan aset, ancaman, kemungkinan, dampak, dan pemiliknya.`
    },
    {
      nama: 'Analisis pelaksanaan audit pada sebuah tugas akhir (tugas kelompok)',
      isi: `Menghitung ulang angka di laporan yang dianalisis, sebuah bentuk re-performance, menemukan nilai ancaman satu aset ditulis 0,3 di satu tabel tetapi dipakai 0,2 di tabel perhitungan. Dengan 0,3 nilai risikonya 147, bukan 98. Kesalahan seperti ini tidak terlihat bila laporan hanya dibaca; ia baru terlihat bila angkanya dihitung ulang.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menguji kelengkapan dengan sampel yang diambil dari catatan yang sedang diuji.',
      kenapa: 'Yang tidak tercatat tidak mungkin terambil sebagai sampel. Di contoh kode, sampel dari log pencabutan menyimpulkan "tidak ada masalah" padahal tiga akun belum dicabut.',
      benar: 'Ambil sampel dari dokumen sumber, lalu telusuri maju ke catatan (tracing).'
    },
    {
      salah: 'Mengandalkan keterangan lisan tanpa bukti pendukung.',
      kenapa: 'Keterangan lisan dari pihak yang diaudit adalah bukti paling lemah: tidak tertulis, tidak independen, dan tidak bisa diulang auditor lain.',
      benar: 'Korroborasi dengan dokumen, observasi, atau data yang diambil sendiri dari sistem.'
    },
    {
      salah: 'Menyimpan tangkapan layar tanpa tanggal, alamat, atau identitas pengambil.',
      kenapa: 'Tangkapan layar seperti itu tidak bisa ditelusuri asalnya dan tidak bisa membuktikan bahwa kondisinya berlaku pada periode audit.',
      benar: 'Pastikan tanggal, jam, alamat atau nama host, dan akun yang dipakai terlihat atau dicatat di kertas kerja.'
    },
    {
      salah: 'Menerima data kiriman auditee begitu saja.',
      kenapa: 'Auditee bisa menyaring data, sengaja atau tidak. Ekspor yang sudah disunting tidak bisa dibedakan dari ekspor asli.',
      benar: 'Ambil data sendiri, atau minta ekspor dilakukan di depan auditor, lalu cocokkan jumlah barisnya dengan sumber lain.'
    },
    {
      salah: 'Tidak melaporkan dokumen yang seharusnya ada tetapi tidak tersedia.',
      kenapa: 'Ketiadaan bukti bisa berarti kontrolnya tidak pernah dijalankan. Diam tentang hal itu membuat pembaca laporan menyangka semuanya beres.',
      benar: 'Catat permintaan dokumen dan tanggapannya, lalu nilai apakah ketiadaan itu menjadi temuan.'
    },
    {
      salah: 'Kertas kerja tanpa periode data dan tanpa peninjau.',
      kenapa: 'Tanpa periode, hasilnya tidak bisa dikaitkan dengan lingkup audit. Tanpa peninjau, tidak ada kendali mutu atas pekerjaan auditor. Di contoh kode, KK-D-04 ditandai kurang karena keduanya.',
      benar: 'Lengkapi setiap lembar dengan periode, pembuat, peninjau, dan tanggal masing-masing sebelum dipakai sebagai dasar temuan.'
    }
  ],

  analogi: `Bayangkan memeriksa **absensi kelas**.

**Tracing** adalah berdiri di pintu kelas dan mencatat setiap mahasiswa yang masuk, lalu mencocokkannya dengan daftar hadir. Kalau ada yang masuk tetapi tidak tercatat, kamu menemukannya. Ini menguji **kelengkapan** daftar hadir.

**Vouching** adalah mengambil daftar hadir, lalu mencari setiap nama di dalam kelas. Kalau ada nama yang tercatat hadir tetapi orangnya tidak ada, itu **titip absen**. Ini menguji **keabsahan** daftar hadir.

Kesalahan arah adalah ingin tahu siapa yang tidak tercatat, tetapi hanya membaca daftar hadir. Mahasiswa yang lupa tanda tangan tidak akan pernah muncul di daftar itu, seberapa teliti pun kamu membacanya.

**Kertas kerja** adalah catatanmu tentang cara kamu memeriksa: jam berapa berdiri di pintu, kelas mana, siapa yang menemani. Tanpa itu, dosen tidak bisa memastikan pemeriksaanmu benar.`,

  latihan: [
    'Jelaskan perbedaan kecukupan dan ketepatan bukti menurut Pasal 17 Peraturan BSSN 8/2024.',
    'Sebutkan lima teknik memperoleh bukti menurut Pasal 18, lalu beri satu contoh untuk audit pengelolaan akun.',
    'Untuk pertanyaan "apakah semua pembelian sudah tercatat di sistem?", pilih tracing atau vouching, lalu jelaskan dari mana sampelnya diambil.',
    'Kenapa akun tmp01 dan vendor9 tidak bisa ditemukan dengan tracing dari SK mutasi?',
    'Urutkan lima bukti di bagian 5 contoh kode dari yang paling andal, lalu jelaskan kenapa konfirmasi tertulis lebih andal dari ekspor oleh admin.',
    'Lengkapi kertas kerja KK-D-04 di contoh kode dengan isian yang masuk akal.',
    'Tulis dua CSV kecil (SK mutasi dan ekspor akun), lalu ubah contoh kode supaya membaca keduanya.',
    'Auditee menyatakan "SOP cadangan ada, tapi sedang direvisi" dan tidak bisa menunjukkannya. Bagaimana kamu mencatatnya di kertas kerja?'
  ],
  kunci: [
    {
      petunjuk: 'Kecukupan: berapa banyak? Ketepatan: seberapa baik?',
      jawab: `**Kecukupan** adalah ukuran **kuantitas** bukti. Jumlah yang dibutuhkan dipengaruhi penilaian auditor atas risiko dan mutu buktinya: makin tinggi risikonya, makin banyak yang dibutuhkan.

**Ketepatan** adalah ukuran **kualitas**: relevan dengan yang diuji, valid, dan andal.

**Hubungannya satu arah.** Bukti yang sangat tepat bisa mengurangi jumlah yang dibutuhkan. Tetapi jumlah yang banyak **tidak bisa** menggantikan ketepatan: seratus tangkapan layar tanpa tanggal tetap tidak menunjukkan kapan kejadiannya.`
    },
    {
      petunjuk: 'Inspeksi, observasi, permintaan keterangan, konfirmasi, prosedur analitis.',
      jawab: `| Teknik | Contoh untuk audit pengelolaan akun |
|---|---|
| **Inspeksi** | memeriksa formulir permintaan akun dan daftar akun aktif |
| **Observasi** | melihat admin mencabut satu akun dari awal sampai akhir |
| **Permintaan keterangan** | bertanya kepada admin bagaimana ia tahu ada pegawai yang pindah |
| **Konfirmasi** | meminta bagian kepegawaian menyatakan tertulis daftar pegawai aktif |
| **Prosedur analitis** | membandingkan jumlah akun dengan jumlah pegawai: 120 akun untuk 115 pegawai |

Prosedur analitis paling murah dan sebaiknya dikerjakan **pertama**. Selisih 5 akun langsung menunjukkan ke mana auditor harus mencari.`
    },
    {
      petunjuk: 'Yang dicari adalah yang **tidak** tercatat. Kalau sampelnya diambil dari sistem, apakah yang tidak tercatat bisa terpilih?',
      jawab: `**Tracing**: dari dokumen sumber ke catatan. Yang diuji adalah **kelengkapan**.

**Sampelnya dari luar sistem:** faktur dari pemasok, surat jalan, atau catatan penerimaan barang di gudang. Setiap dokumen dicari pasangannya di sistem. Yang tidak ketemu berarti pembelian yang tidak tercatat.

**Kenapa bukan vouching:** vouching mulai dari catatan di sistem. Pembelian yang tidak tercatat **tidak ada** di sana, jadi tidak akan pernah terpilih sebagai sampel. Hasilnya akan selalu "semua cocok".

Sumber terbaik adalah yang dibuat pihak lain, misalnya rekapitulasi tagihan yang diminta langsung ke pemasok. Faktur yang disimpan bagian pembelian bisa saja sudah disaring.`
    },
    {
      petunjuk: 'Tracing mulai dari SK mutasi. Apakah tmp01 pernah punya SK mutasi?',
      jawab: `**Karena keduanya tidak punya dokumen sumber.** Tracing berangkat dari daftar SK mutasi dan bertanya "apakah akun orang ini sudah dicabut?". \`tmp01\` dan \`vendor9\` tidak pernah menjadi pegawai, sehingga tidak pernah punya SK. Tidak ada titik berangkat yang menuju ke sana.

Keduanya baru muncul lewat **vouching**, yang berangkat dari daftar akun dan bertanya "siapa pemiliknya?".

**Pelajarannya:** kedua arah menangkap masalah yang berbeda, dan tidak saling menggantikan.

- Tracing menemukan akun yang **seharusnya sudah hilang**.
- Vouching menemukan akun yang **seharusnya tidak pernah ada**.

Akun sementara seperti \`tmp01\` biasanya dibuat terburu-buru oleh seseorang yang berniat menghapusnya nanti.`
    },
    {
      petunjuk: 'Siapa yang membuatnya, dan apakah pembuatnya punya kepentingan pada hasilnya?',
      jawab: `Dari yang paling andal:

1. **Kueri yang dijalankan auditor sendiri** (4): langsung, independen, tertulis, bertanggal
2. **Konfirmasi tertulis dari SDM** (3)
3. **Ekspor akun oleh admin** (2)
4. **Tangkapan layar dari auditee** (1)
5. **Keterangan lisan admin** (0)

**Kenapa konfirmasi SDM lebih andal daripada ekspor admin:** sumbernya **independen** dari yang diperiksa. Yang diaudit adalah pekerjaan admin, dan admin yang mengekspor datanya bisa saja, sengaja atau tidak, membuang akun yang bermasalah. Bagian SDM tidak punya kepentingan pada hasilnya.

Ekspor admin bisa dinaikkan keandalannya dengan cara murah: **saksikan** admin menjalankannya, lalu catat jumlah barisnya saat itu juga.`
    },
    {
      petunjuk: 'Kode programnya menyebut empat isian yang kosong. Siapa yang meninjau, dan bolehkah orang yang sama dengan pembuatnya?',
      jawab: `| Isian | Isi |
|---|---|
| Kode | KK-D-04 |
| Tujuan | Uji keabsahan akun aktif |
| Sumber | ekspor akun aktif **tanggal 30 Juni 2026 pukul 14.10, 120 baris, disaksikan auditor** |
| **Periode** | keadaan per 30 Juni 2026 |
| Prosedur | Vouching setiap akun ke data SDM |
| Hasil | 2 akun yatim: tmp01, vendor9 |
| Kesimpulan | Usulkan temuan |
| Pembuat | AN |
| **Tanggal dibuat** | 3 Juli 2026 |
| **Peninjau** | KT |
| **Tanggal ditinjau** | 5 Juli 2026 |

- **Peninjaunya harus orang lain.** Kalau AN meninjau pekerjaannya sendiri, tinjauannya tidak ada gunanya.
- **Tanggal tinjau tidak boleh sebelum** tanggal dibuat. Terdengar jelas, tetapi ini kesalahan yang sering muncul saat kertas kerja dilengkapi belakangan.
- Kolom sumbernya dirinci supaya orang lain bisa memastikan mereka melihat data yang sama.`
    },
    {
      petunjuk: `Baca dengan \`csv.DictReader\`, ambil kolom kodenya, lalu jadikan himpunan.`,
      bahasa: 'python',
      kode: `import csv
from pathlib import Path
Path("sk.csv").write_text("kode,tanggal\\nm01,2026-02-03\\nm02,2026-03-11\\nm03,2026-05-20\\n", encoding="utf-8")
Path("akun.csv").write_text("kode,hak\\np001,staf\\np002,staf\\nM02 ,staf\\ntmp01,admin\\n", encoding="utf-8")
Path("pegawai.csv").write_text("kode\\np001\\np002\\n", encoding="utf-8")
def baca(nama):
    with open(nama, newline="", encoding="utf-8") as f:
        return {b["kode"].strip().lower() for b in csv.DictReader(f)}
sk, akun, pegawai = baca("sk.csv"), baca("akun.csv"), baca("pegawai.csv")
print(f"SK {len(sk)}, akun {len(akun)}, pegawai {len(pegawai)}")
print("tracing, belum dicabut :", sorted(sk & akun))
print("vouching, akun yatim   :", sorted(akun - pegawai - sk))`,
      keluaran: `SK 3, akun 4, pegawai 2
tracing, belum dicabut : ['m02']
vouching, akun yatim   : ['tmp01']`,
      catatan: `Isi \`akun.csv\` sengaja memuat \`M02 \` dengan huruf besar dan spasi. Tanpa \`strip().lower()\`, akun itu dianggap berbeda dari \`m02\`: tracing tidak menemukannya, dan vouching salah menyebutnya akun yatim.

**Cetak jumlah barisnya** sebelum membandingkan apa pun. Berkas yang terpotong menghasilkan "tidak ada masalah" yang sangat meyakinkan.`
    },
    {
      petunjuk: 'Tulis apa yang dikatakan, siapa (jabatannya), kapan, dan apa yang **tidak** kamu terima. Jangan menulis kesimpulan dulu.',
      jawab: `**Di kertas kerja:**

| Isian | Isi |
|---|---|
| Prosedur | meminta SOP pencadangan yang berlaku |
| Hasil | Kepala Seksi Infrastruktur menyatakan (lisan, 14 Juli 2026) bahwa SOP ada dan sedang direvisi. Dokumen **tidak diterima** sampai kertas kerja ini dibuat. |
| Tindak lanjut | permintaan tertulis dikirim 14 Juli, tenggat 18 Juli: versi yang berlaku sebelum revisi, dan draf revisinya |
| Kesimpulan sementara | keberadaan SOP **belum dapat dibuktikan** |

**Kalau sampai tenggat tidak ada:** temuannya ditulis "tidak ada SOP yang dapat ditunjukkan", bukan "tidak ada SOP". Yang pertama adalah fakta yang kamu saksikan, dan yang kedua adalah kesimpulan yang bisa dibantah.

**Pertanyaan yang berguna:** "Kalau hari ini ada pegawai baru, dokumen apa yang diberikan kepadanya?" SOP yang sedang direvisi tetap punya versi lama yang berlaku. Kalau versi lamanya pun tidak ada, revisinya kemungkinan adalah penulisan pertama.`
    }
  ]
});

TOPICS.push({
  id: 'audit-iso27001',
  judul: 'ISO/IEC 27001:2022 untuk Auditor',
  kategori: 'audit',
  tag: ['ISO 27001', 'ISO 27002', 'Annex A', 'SMKI', 'SoA', 'klausul', 'kontrol', 'sertifikasi'],
  ringkas: 'Membaca standar SMKI yang paling banyak dipakai: klausul 4–10, 93 kontrol Annex A, Statement of Applicability, dan cara mengubah satu kontrol menjadi tiga langkah uji.',

  fungsi: `**Memakai ISO/IEC 27001:2022 sebagai kriteria audit dengan nomor dan istilah yang benar.**

Terpakai di:

- **Tugas review audit berbasis ISO 27001** — banyak artikel jurnal mencampur nomor edisi 2013 dan 2022
- **Indeks KAMI 5.0** — versi terbarunya diselaraskan dengan SNI ISO/IEC 27001:2022
- **Keamanan Informasi** — SMKI adalah kerangka yang membungkus manajemen risiko, kebijakan, dan kontrol
- **Dunia kerja** — sertifikasi ISO 27001 sering disyaratkan klien dan regulator

Topik ini melengkapi **SMKI** di Keamanan Informasi, yang membahas proses manajemen risikonya. Di sini sudut pandangnya auditor: apa yang diperiksa, dan bagaimana mengujinya.`,

  feynman: {
    inti: `Bayangkan ISO/IEC 27001 sebagai aturan **mengelola dapur restoran**.

**Klausul 4 sampai 10** adalah cara mengelola dapurnya: siapa penanggung jawabnya, bagaimana risiko dinilai, bagaimana hasilnya diperiksa dan diperbaiki. Bagian ini **wajib semua**.

**Annex A** adalah daftar 93 kontrol, seperti daftar menu pengaman yang bisa dipilih. Restoran tidak wajib memakai semuanya, tetapi harus menulis menu mana yang dipakai, mana yang tidak, dan **kenapa**. Daftar itu disebut **Statement of Applicability**.

Nomor kontrol berubah antaredisi, seperti nomor meja yang diganti setelah renovasi. Laporan yang menyebut edisi 2013 tetapi memakai nomor edisi lama sedang menunjuk meja yang sudah tidak ada. Untuk audit, setiap kontrol diubah menjadi tiga pertanyaan: apakah ada aturannya, apakah dijalankan, dan apakah berhasil.`,
    istilah: [
      { awam: 'cara mengelola dapur, wajib semua', teknis: 'klausul 4–10' },
      { awam: 'daftar menu pengaman', teknis: 'Annex A, 93 kontrol' },
      { awam: 'empat kelompok menu', teknis: 'organisasi 37, orang 8, fisik 14, teknologi 34' },
      { awam: 'daftar menu yang dipakai beserta alasannya', teknis: 'Statement of Applicability (SoA)' },
      { awam: 'nomor meja setelah renovasi', teknis: 'penomoran edisi 2022 vs 2013' },
      { awam: 'ada aturannya, dijalankan, berhasil', teknis: 'uji desain, implementasi, efektivitas' }
    ],
    uji: [
      'Kenapa klausul wajib semua, sedangkan kontrol Annex A boleh dikecualikan?',
      'Apa yang harus ditulis di SoA untuk kontrol yang tidak dipakai?',
      'Kenapa salah nomor edisi bisa membuat temuan audit tidak bisa ditindaklanjuti?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membedakan klausul dan kontrol, memeriksa Statement of Applicability, mengenali nomor edisi lama, dan menyusun langkah uji untuk satu kontrol.',
    alat: ['Daftar kontrol Annex A 2022', 'Tabel korespondensi ISO/IEC 27002:2022', 'SoA organisasi yang diaudit', 'Python 3'],
    langkah: [
      { judul: 'Pastikan edisinya',
        isi: `Edisi yang berlaku adalah **2022**, ditambah Amandemen 1:2024 tentang pertimbangan perubahan iklim di klausul 4.1. Masa transisi sertifikat dari edisi 2013 berakhir **31 Oktober 2025**.

Audit atau review yang ditulis setelah itu seharusnya memakai penomoran 2022.` },
      { judul: 'Pisahkan klausul dan kontrol',
        isi: `**Klausul 4–10** adalah persyaratan sistem manajemen: konteks, kepemimpinan, perencanaan, dukungan, operasi, evaluasi kinerja, dan peningkatan. Semuanya **wajib** bagi organisasi yang mengejar sertifikasi.

**Annex A** berisi kontrol 5.1 sampai 8.34 yang **dipilih** lewat penanganan risiko.` },
      { judul: 'Periksa Statement of Applicability',
        isi: `SoA mencantumkan kontrol yang dibutuhkan, alasan memasukkannya, apakah sudah diterapkan, dan **alasan mengecualikan** kontrol Annex A yang tidak dipakai.

Waspadai dua pola: kontrol dikecualikan tanpa alasan, dan kontrol ditandai "diterapkan" tanpa bukti.` },
      { judul: 'Cocokkan nomor di dokumen lama',
        isi: `Nomor seperti \`A.12.3.1\` adalah nomor edisi 2013. Padanannya di 2022 dicari di **tabel korespondensi resmi** yang ada di ISO/IEC 27002:2022, bukan ditebak.` },
      { judul: 'Ubah setiap kontrol menjadi tiga uji',
        isi: `**Desain**: apakah kebijakan dan prosedurnya memadai? **Implementasi**: apakah dijalankan sesuai rancangan, dibuktikan dengan sampel? **Efektivitas**: apakah benar-benar mencapai tujuannya?

Pola tiga lapis ini sama dengan yang dipakai Peraturan BSSN 8/2024.` },
      { judul: 'Jadikan klausul dan kontrol sebagai kriteria temuan',
        isi: `Tulis kriteria temuan dengan menyebut kebijakan organisasi **dan** nomor klausul atau kontrol 2022 yang relevan, misalnya "kebijakan cadangan Dinas X; ISO/IEC 27001:2022 Annex A 8.13".` }
    ],
    cek: [
      'Semua rujukan memakai penomoran 2022',
      'Klausul 4–10 tidak dicampur dengan kontrol Annex A',
      'Setiap kontrol yang dikecualikan di SoA punya alasan',
      'Setiap kontrol yang diuji punya langkah uji desain, implementasi, dan efektivitas'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — klausul, kontrol, dan nomor yang tertukar',

  konsep: `
**ISO/IEC 27001 dan 27002**

- **ISO/IEC 27001** berisi **persyaratan** SMKI. Organisasi bisa **disertifikasi** terhadapnya.
- **ISO/IEC 27002** berisi **panduan** menerapkan setiap kontrol: tujuan, cara, dan pertimbangannya. Ia tidak bisa disertifikasi.

Daftar kontrol di Annex A 27001 sama dengan daftar di 27002, tetapi 27002 menjelaskannya jauh lebih rinci.

**Klausul 4–10**

| Klausul | Isi pokok |
|---|---|
| 4 Konteks | isu internal dan eksternal, pihak berkepentingan, ruang lingkup SMKI |
| 5 Kepemimpinan | komitmen pimpinan, kebijakan, peran dan wewenang |
| 6 Perencanaan | penilaian dan penanganan risiko, SoA, sasaran, perencanaan perubahan |
| 7 Dukungan | sumber daya, kompetensi, kesadaran, komunikasi, dokumentasi |
| 8 Operasi | menjalankan penilaian dan penanganan risiko |
| 9 Evaluasi kinerja | pemantauan, audit internal, tinjauan manajemen |
| 10 Peningkatan | ketidaksesuaian, tindakan korektif, perbaikan berkelanjutan |

Klausul **6.3 perencanaan perubahan** baru muncul di edisi 2022.

**Annex A edisi 2022**

93 kontrol dalam 4 tema: **Organisasi** 37, **Orang** 8, **Fisik** 14, dan **Teknologi** 34. Edisi 2013 punya 114 kontrol dalam 14 domain (A.5 sampai A.18). Edisi 2022 menggabungkan banyak kontrol lama dan menambah **11 kontrol baru**, misalnya intelijen ancaman (5.7), keamanan layanan cloud (5.23), dan pengodean yang aman (8.28).

ISO/IEC 27002:2022 juga memberi setiap kontrol **atribut**, antara lain jenis kontrol (preventif, detektif, korektif), properti keamanan (kerahasiaan, keutuhan, ketersediaan), dan konsep keamanan siber (identify, protect, detect, respond, recover) yang sejalan dengan fungsi NIST CSF.

**Statement of Applicability**

SoA dihasilkan dari klausul 6.1.3 penanganan risiko. Isinya: kontrol yang dibutuhkan, alasan memasukkannya, status penerapannya, dan alasan mengecualikan kontrol Annex A yang tidak dipakai. Annex A tidak otomatis wajib semuanya, tetapi pengecualian harus beralasan.

**Mengenali nomor edisi lama**

| Bentuk | Artinya |
|---|---|
| A.12.3.1 | kontrol edisi 2013 (tiga tingkat) |
| 8.13 | kontrol Annex A edisi 2022 (tema 5–8) |
| 9.2 | klausul persyaratan, bukan kontrol |
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# BEBERAPA PADANAN 2013 -> 2022 YANG SERING MUNCUL
# (cek ke tabel korespondensi resmi ISO/IEC 27002:2022)
#
#   A.9.2.1   pendaftaran pengguna      -> 5.16
#   A.9.2.6   pencabutan hak akses      -> 5.18
#   A.9.4.3   manajemen kata sandi      -> 5.17
#   A.12.3.1  cadangan informasi        -> 8.13
#   A.12.4.1  pencatatan kejadian (log) -> 8.15
#   A.12.6.1  kerentanan teknis         -> 8.8
#   A.18.2.1  tinjauan independen       -> 5.35
`,
      penjelasan: `
Bagian 3 keluaran memeriksa satu paragraf laporan yang mengaku memakai edisi 2022. Hasilnya memperlihatkan tiga jenis rujukan yang sering tercampur.

**Nomor 2013 berbentuk A.x.y.z.** A.12.3.1, A.9.2.6, dan A.12.6.1 adalah nomor edisi lama. Laporan yang mengaku memakai edisi 2022 tetapi memakai nomor ini kehilangan kredibilitas di mata penilai, walaupun isi pemeriksaannya benar.

**Kontrol 2022 berbentuk 5.x sampai 8.x.** Rujukan 8.15 sudah benar.

**Klausul berbentuk 4.x sampai 10.x.** Rujukan 9.2 adalah klausul audit internal, bagian dari persyaratan sistem manajemen. Ia bukan kontrol Annex A, sehingga tidak muncul di SoA.

Perhatikan juga baris A.11.1.4. Tabel padanan di contoh kode sengaja tidak memuat semua kontrol, dan program menjawab "cek tabel resmi" alih-alih menebak. Padanan 2013 ke 2022 tidak selalu satu lawan satu, karena banyak kontrol lama digabung. Itu sikap yang benar untuk auditor: **jangan mengarang nomor**.
`
    }
  ],

  kode: {
    python: String.raw`# ISO/IEC 27001:2022 dari kacamata auditor -- Python murni.
import re
import textwrap

# ---------- 1. Annex A: 93 kontrol dalam 4 tema ----------
TEMA = {5: ("Organisasi", 37), 6: ("Orang", 8),
        7: ("Fisik", 14), 8: ("Teknologi", 34)}
print("--- 1. Annex A ISO/IEC 27001:2022 ---")
for no, (nama, n) in TEMA.items():
    print("  " + str(no) + "  " + nama.ljust(11) + str(n).rjust(3)
          + " kontrol  (" + str(no) + ".1 - " + str(no) + "." + str(n) + ")")
print("     " + "total".ljust(11)
      + str(sum(n for _, n in TEMA.values())).rjust(3) + " kontrol")
print("     (edisi 2013: 114 kontrol dalam 14 domain, A.5 - A.18)")

# ---------- 2. Sebelas kontrol baru ----------
BARU = {"5.7": "Intelijen ancaman",
        "5.23": "Keamanan layanan cloud",
        "5.30": "Kesiapan TIK untuk kelangsungan usaha",
        "7.4": "Pemantauan keamanan fisik",
        "8.9": "Manajemen konfigurasi",
        "8.10": "Penghapusan informasi",
        "8.11": "Penyamaran data (data masking)",
        "8.12": "Pencegahan kebocoran data",
        "8.16": "Aktivitas pemantauan",
        "8.23": "Penyaringan web",
        "8.28": "Pengodean yang aman"}
print("")
print("--- 2. kontrol yang baru di edisi 2022 ---")
for k, v in BARU.items():
    print("  " + k.ljust(5) + v)

# ---------- 3. Nomor 2013 di audit yang mengaku 2022 ----------
# Padanan beberapa kontrol yang sering muncul. CEK ke tabel
# korespondensi resmi di ISO/IEC 27002:2022 sebelum dipakai.
PADANAN = {"A.9.2.1": "5.16", "A.9.2.6": "5.18", "A.9.4.3": "5.17",
           "A.12.3.1": "8.13", "A.12.4.1": "8.15", "A.12.6.1": "8.8",
           "A.18.2.1": "5.35"}

laporan_lama = ("Kontrol A.12.3.1 belum diterapkan, A.9.2.6 sebagian, "
                "dan A.12.6.1 belum ada. Klausul 9.2 sudah berjalan. "
                "Kontrol 8.15 sudah diterapkan, A.11.1.4 belum.")


def jenis(rujukan):
    if re.fullmatch(r"A\.\d+\.\d+\.\d+", rujukan):
        return "nomor 2013"
    if re.fullmatch(r"[5-8]\.\d+", rujukan):
        return "kontrol 2022"
    return "?"


print("")
print("--- 3. memeriksa rujukan di laporan yang mengaku 2022 ---")
for r in re.findall(r"A\.\d+\.\d+\.\d+|\b[4-9]\.\d+\b", laporan_lama):
    j = jenis(r)
    if j == "nomor 2013":
        baru = PADANAN.get(r, "cek tabel resmi")
        print("  " + r.ljust(9) + "nomor 2013 -> 2022: " + baru)
    elif j == "kontrol 2022":
        print("  " + r.ljust(9) + "kontrol Annex A 2022")
    else:
        print("  " + r.ljust(9) + "klausul (persyaratan SMKI), bukan kontrol")

# ---------- 4. Statement of Applicability ----------
SOA = [
    ("5.15", "Kendali akses", True, "diterapkan", "", "B-515-01"),
    ("5.18", "Hak akses", True, "sebagian", "", "B-518-01"),
    ("7.4", "Pemantauan fisik", False, "-", "", ""),
    ("8.11", "Penyamaran data", False, "-",
     "tidak ada data uji dari produksi", ""),
    ("8.28", "Pengodean aman", True, "diterapkan", "", ""),
]
print("")
print("--- 4. memeriksa SoA ---")
for kode, nama, berlaku, status, alasan, bukti in SOA:
    masalah = []
    if not berlaku and not alasan:
        masalah.append("dikecualikan TANPA alasan")
    if berlaku and status == "diterapkan" and not bukti:
        masalah.append("'diterapkan' TANPA bukti")
    ket = "; ".join(masalah) if masalah else "ok"
    print("  " + kode.ljust(5) + nama.ljust(18) + ket)

# ---------- 5. Satu kontrol, tiga uji ----------
UJI = {
    "8.13 Cadangan informasi": [
        ("desain", "ada kebijakan: cakupan, frekuensi, retensi,"
                   " lokasi terpisah, uji pulih"),
        ("implementasi", "sampel 10 hari log cadangan vs jadwal"),
        ("efektivitas", "saksikan uji pulih 1 basis data;"
                        " catat waktu vs RTO")],
    "5.18 Hak akses": [
        ("desain", "ada prosedur pemberian, tinjauan berkala,"
                   " dan pencabutan"),
        ("implementasi", "trace 15 SK mutasi ke daftar akun aktif"),
        ("efektivitas", "tinjauan hak akses terakhir menemukan"
                        " dan menutup akun berlebih?")],
}
print("")
print("--- 5. dari kontrol ke langkah uji ---")
for kontrol, langkah in UJI.items():
    print("  " + kontrol)
    for lapis, isi in langkah:
        baris = textwrap.wrap(isi, 48)
        print("    " + lapis.ljust(13) + baris[0])
        for b in baris[1:]:
            print("    " + " " * 13 + b)`
  },

  output: `--- 1. Annex A ISO/IEC 27001:2022 ---
  5  Organisasi  37 kontrol  (5.1 - 5.37)
  6  Orang        8 kontrol  (6.1 - 6.8)
  7  Fisik       14 kontrol  (7.1 - 7.14)
  8  Teknologi   34 kontrol  (8.1 - 8.34)
     total       93 kontrol
     (edisi 2013: 114 kontrol dalam 14 domain, A.5 - A.18)

--- 2. kontrol yang baru di edisi 2022 ---
  5.7  Intelijen ancaman
  5.23 Keamanan layanan cloud
  5.30 Kesiapan TIK untuk kelangsungan usaha
  7.4  Pemantauan keamanan fisik
  8.9  Manajemen konfigurasi
  8.10 Penghapusan informasi
  8.11 Penyamaran data (data masking)
  8.12 Pencegahan kebocoran data
  8.16 Aktivitas pemantauan
  8.23 Penyaringan web
  8.28 Pengodean yang aman

--- 3. memeriksa rujukan di laporan yang mengaku 2022 ---
  A.12.3.1 nomor 2013 -> 2022: 8.13
  A.9.2.6  nomor 2013 -> 2022: 5.18
  A.12.6.1 nomor 2013 -> 2022: 8.8
  9.2      klausul (persyaratan SMKI), bukan kontrol
  8.15     kontrol Annex A 2022
  A.11.1.4 nomor 2013 -> 2022: cek tabel resmi

--- 4. memeriksa SoA ---
  5.15 Kendali akses     ok
  5.18 Hak akses         ok
  7.4  Pemantauan fisik  dikecualikan TANPA alasan
  8.11 Penyamaran data   ok
  8.28 Pengodean aman    'diterapkan' TANPA bukti

--- 5. dari kontrol ke langkah uji ---
  8.13 Cadangan informasi
    desain       ada kebijakan: cakupan, frekuensi, retensi,
                 lokasi terpisah, uji pulih
    implementasi sampel 10 hari log cadangan vs jadwal
    efektivitas  saksikan uji pulih 1 basis data; catat waktu vs
                 RTO
  5.18 Hak akses
    desain       ada prosedur pemberian, tinjauan berkala, dan
                 pencabutan
    implementasi trace 15 SK mutasi ke daftar akun aktif
    efektivitas  tinjauan hak akses terakhir menemukan dan
                 menutup akun berlebih?`,

  proyek: [
    {
      nama: 'Review artikel audit berbasis SNI ISO/IEC 27001:2013 (tugas kelompok)',
      isi: `Artikel yang direview menyatakan memakai edisi 2013, tetapi penomoran klausulnya mengikuti edisi 2005: manajemen aset sebagai klausul 7 dan kepatuhan sebagai klausul 15, padahal di edisi 2013 keduanya berada di A.8 dan A.18. Artikel itu juga tidak mencantumkan skor tingkat kematangan, sehingga jarak menuju kondisi ideal tidak terukur. Ini persis kesalahan yang dicegah langkah "Cocokkan nomor di dokumen lama" di topik ini.`
    },
    {
      nama: 'Audit ISO/IEC 27001:2022 atas rebuild portal E-Office',
      isi: `Setiap temuan ditulis dengan nomor kontrol edisi 2022. Yang dinilai sesuai antara lain A.8.5 (autentikasi aman: hash kata sandi dan pembatasan percobaan login) serta A.5.15 dan A.8.3 (kontrol dan pembatasan akses: middleware peran dan blokir route). Yang menjadi catatan antara lain A.8.9 (manajemen konfigurasi: nilai bawaan \`.env.example\` belum aman untuk produksi) dan A.8.28 (secure coding: HTTPS dan HSTS belum dipaksa di tingkat aplikasi).`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai nomor kontrol edisi 2013 (A.5 sampai A.18) dalam audit yang mengaku memakai edisi 2022.',
      kenapa: 'Masa transisi berakhir 31 Oktober 2025. Nomor yang tercampur membuat pembaca ragu apakah pemeriksaannya benar-benar memakai kriteria terbaru.',
      benar: 'Pakai penomoran 2022, dan cari padanan kontrol lama di tabel korespondensi resmi ISO/IEC 27002:2022.'
    },
    {
      salah: 'Mencampur klausul 4–10 dengan kontrol Annex A.',
      kenapa: 'Klausul adalah persyaratan sistem manajemen yang wajib dipenuhi, sedangkan kontrol Annex A dipilih lewat penanganan risiko. Mencampurnya mengacaukan SoA dan kesimpulan audit.',
      benar: 'Nilai klausul sebagai kesesuaian sistem manajemen, dan kontrol sebagai penerapan pengamanan yang dipilih.'
    },
    {
      salah: 'Menganggap semua 93 kontrol wajib, atau sebaliknya menandai semuanya "berlaku" tanpa bukti penerapan.',
      kenapa: 'Kontrol dipilih berdasarkan risiko. Menandai semuanya berlaku tanpa membangun apa pun di baliknya adalah pola yang sering diperingatkan lembaga sertifikasi.',
      benar: 'Periksa bahwa setiap kontrol di SoA punya alasan dan bukti, dan setiap pengecualian punya alasan, seperti pemeriksaan di bagian 4 contoh kode.'
    },
    {
      salah: 'Menyamakan ISO/IEC 27001 dengan ISO/IEC 27002.',
      kenapa: '27001 berisi persyaratan yang bisa disertifikasi. 27002 berisi panduan penerapan kontrol dan tidak bisa disertifikasi.',
      benar: 'Rujuk 27001 sebagai kriteria audit, dan 27002 sebagai acuan cara menilai penerapan kontrolnya.'
    },
    {
      salah: 'Menguji kontrol hanya dengan memeriksa ada atau tidaknya dokumen kebijakan.',
      kenapa: 'Kebijakan yang bagus bisa tidak pernah dijalankan. Memeriksa dokumen hanya menjawab uji desain.',
      benar: 'Tambahkan uji implementasi dengan sampel dan uji efektivitas, misalnya menyaksikan uji pemulihan cadangan.'
    },
    {
      salah: 'Menebak padanan nomor 2013 ke 2022 dari judulnya.',
      kenapa: 'Banyak kontrol lama digabung menjadi satu kontrol baru, sehingga padanannya tidak selalu satu lawan satu.',
      benar: 'Gunakan tabel korespondensi resmi, dan tulis "perlu dicek" bila tabelnya belum tersedia.'
    }
  ],

  analogi: `Bayangkan **aturan uji kelayakan kendaraan**.

**Klausul 4–10** adalah aturan untuk **bengkel resmi** itu sendiri: harus punya kepala bengkel yang bertanggung jawab, mekanik yang terlatih, jadwal kalibrasi alat, catatan setiap pemeriksaan, dan evaluasi berkala. Semua bengkel resmi wajib memenuhinya.

**Annex A** adalah **daftar periksa kendaraan**: rem, lampu, emisi, sabuk pengaman, dan seterusnya. Tidak semua butir berlaku untuk semua kendaraan. Sepeda motor tidak perlu diperiksa sabuk pengamannya, tetapi bengkel harus mencatat **kenapa** butir itu dilewati. Itulah **SoA**.

**Nomor edisi 2013** seperti memakai formulir uji tahun lalu yang urutan butirnya berbeda. Isinya mungkin benar, tetapi petugas yang membaca akan bingung, dan formulirnya sudah tidak berlaku.

**Tiga uji** adalah perbedaan antara melihat buku manual rem (desain), melihat catatan servis rem (implementasi), dan benar-benar mengerem mendadak di jalan uji (efektivitas).`,

  latihan: [
    'Jelaskan perbedaan ISO/IEC 27001 dan ISO/IEC 27002.',
    'Sebutkan klausul 4 sampai 10 beserta isi pokoknya, lalu tunjukkan klausul mana yang memuat audit internal.',
    'Sebutkan empat tema Annex A 2022 beserta jumlah kontrolnya.',
    'Dari bagian 3 contoh kode, jelaskan kenapa 9.2 bukan kontrol Annex A.',
    'Dua baris SoA di contoh kode bermasalah. Jelaskan masalahnya dan apa yang kamu minta dari auditee.',
    'Susun uji desain, implementasi, dan efektivitas untuk kontrol 8.15 (pencatatan kejadian).',
    'Ambil satu artikel jurnal audit berbasis ISO 27001, lalu periksa apakah nomor kontrolnya sesuai edisi yang diklaim.',
    'Pilih tiga kontrol baru edisi 2022 dan jelaskan risiko apa yang ditangani masing-masing.'
  ],
  kunci: [
    {
      petunjuk: 'Yang satu berisi "harus". Yang satu lagi berisi "bagaimana". Mana yang bisa menghasilkan sertifikat?',
      jawab: `| | ISO/IEC 27001 | ISO/IEC 27002 |
|---|---|---|
| Isi | **persyaratan** sistem manajemen keamanan informasi | **panduan** menerapkan setiap kontrol |
| Bahasanya | "organisasi harus…" | "organisasi sebaiknya…" |
| Sertifikasi | bisa | tidak bisa |
| Dipakai untuk | menilai apakah sistemnya memenuhi syarat | memahami cara menerapkan kontrolnya |

Daftar kontrol di Annex A 27001 sama dengan daftar di 27002. Di 27001 setiap kontrol hanya satu kalimat, dan di 27002 dijelaskan berhalaman-halaman.

Kalimat "perusahaan kami bersertifikat ISO 27002" adalah tanda bahwa penulisnya belum memeriksanya.`
    },
    {
      petunjuk: 'Konteks, kepemimpinan, perencanaan, dukungan, operasi, evaluasi, peningkatan.',
      jawab: `| Klausul | Isi pokok |
|---|---|
| 4 Konteks | isu, pihak berkepentingan, ruang lingkup |
| 5 Kepemimpinan | komitmen, kebijakan, peran |
| 6 Perencanaan | penilaian dan penanganan risiko, SoA, sasaran |
| 7 Dukungan | sumber daya, kompetensi, kesadaran, dokumentasi |
| 8 Operasi | menjalankan penilaian dan penanganan risiko |
| 9 Evaluasi kinerja | pemantauan, **audit internal**, tinjauan manajemen |
| 10 Peningkatan | ketidaksesuaian dan tindakan korektif |

Audit internal ada di **klausul 9.2**.

Urutannya mengikuti pola rencanakan, kerjakan, periksa, perbaiki: 4 sampai 7 menyiapkan, 8 mengerjakan, 9 memeriksa, 10 memperbaiki. Klausul 1 sampai 3 berisi ruang lingkup, acuan, dan istilah, jadi tidak diaudit.`
    },
    {
      petunjuk: 'Nomor temanya 5, 6, 7, dan 8. Jumlahnya 93.',
      jawab: `| Tema | Jumlah | Contoh |
|---|---|---|
| 5 Organisasi | 37 | 5.15 kendali akses |
| 6 Orang | 8 | 6.3 kesadaran dan pelatihan |
| 7 Fisik | 14 | 7.4 pemantauan keamanan fisik |
| 8 Teknologi | 34 | 8.13 cadangan informasi |

37 + 8 + 14 + 34 = **93**.

Edisi 2013 punya 114 kontrol dalam 14 domain. Jumlahnya turun karena banyak kontrol lama digabung, bukan karena persyaratannya dikurangi. Ada 11 kontrol yang benar-benar baru.`
    },
    {
      petunjuk: 'Nomor kontrol Annex A 2022 dimulai dari 5, 6, 7, atau 8. Nomor klausul?',
      jawab: `**Karena tema Annex A edisi 2022 hanya 5 sampai 8.** Tidak ada tema 9, jadi 9.2 pasti bukan kontrol Annex A.

9.2 adalah **klausul persyaratan** di badan standarnya, yaitu audit internal.

**Akibatnya berbeda:** kontrol Annex A boleh dikecualikan kalau ada alasannya di SoA. Klausul 4 sampai 10 **tidak boleh** dikecualikan. Organisasi yang tidak melakukan audit internal tidak memenuhi standar, apa pun alasannya.

**Yang bisa membingungkan:** nomor 5 sampai 8 ada di **keduanya**. "8.2" bisa berarti klausul 8.2 (penilaian risiko) atau kontrol 8.2 (hak akses istimewa). Tulis "Annex A 8.2" atau "klausul 8.2" supaya jelas.`
    },
    {
      petunjuk: 'Baris mana yang dikecualikan tanpa alasan? Baris mana yang "diterapkan" tanpa bukti?',
      jawab: `| Baris | Masalahnya | Yang diminta |
|---|---|---|
| **7.4 Pemantauan fisik** | dikecualikan **tanpa alasan** | alasan tertulis yang terhubung ke penilaian risiko, misalnya "tidak ada ruang peladen sendiri, semua layanan di pusat data penyedia, lihat laporan SOC penyedia" |
| **8.28 Pengodean aman** | ditulis "diterapkan" **tanpa bukti** | pedoman pengodeannya, contoh catatan peninjauan kode dari tiga bulan terakhir, dan hasil alat pemindai |

**Kenapa keduanya serius:** SoA adalah dokumen yang dijadikan pegangan pihak lain. Pengecualian tanpa alasan bisa berarti kontrolnya **terlupa**, dan "diterapkan" tanpa bukti berarti tidak ada yang tahu apakah benar.

Kalau alasannya masuk akal dan buktinya ada, keduanya bisa langsung ditutup. Yang salah mungkin hanya dokumennya, bukan kontrolnya.`
    },
    {
      petunjuk: 'Desain: apakah aturannya cukup? Implementasi: apakah dijalankan? Efektivitas: kalau ada kejadian, apakah lognya menolong?',
      jawab: `**Kontrol 8.15, pencatatan kejadian:**

| Lapis | Uji | Bukti |
|---|---|---|
| **Desain** | ada aturan tentang kejadian apa yang dicatat (masuk, gagal masuk, perubahan hak, penghapusan data), berapa lama disimpan, dan siapa yang boleh membacanya | kebijakan pencatatan bertanggal |
| **Implementasi** | ambil 5 sistem; di setiap sistem, lakukan satu percobaan masuk yang gagal, lalu cari catatannya | waktu percobaan dan baris log yang cocok |
| | periksa siapa yang punya hak menghapus log | daftar izin berkas |
| **Efektivitas** | pilih satu gangguan enam bulan terakhir, lalu coba susun ulang kejadiannya **hanya dari log** | garis waktu yang bisa atau tidak bisa disusun |

Uji implementasinya sengaja **membuat** kejadian sendiri. Itu lebih kuat daripada melihat contoh log yang disodorkan auditee.

Uji efektivitas paling sering gagal karena jam di setiap sistem berbeda. Periksa sinkronisasi waktunya (kontrol 8.17).`
    },
    {
      petunjuk: 'Cari pola nomornya: "A.12.3.1" (tiga tingkat) milik edisi 2013, "8.13" (dua tingkat) milik edisi 2022.',
      jawab: `**Cara memeriksanya:**

1. Catat edisi yang **diklaim** di judul, abstrak, atau metodenya.
2. Kumpulkan semua nomor kontrol di tabel hasilnya.
3. Cocokkan dengan pola:

| Yang tertulis | Artinya |
|---|---|
| A.5 sampai A.18, tiga tingkat | edisi 2013 |
| 5.1 sampai 8.34, dua tingkat | edisi 2022 |
| "14 domain" atau "114 kontrol" | edisi 2013 |
| "4 tema" atau "93 kontrol" | edisi 2022 |

4. Periksa juga nomor yang tidak ada di edisi mana pun, misalnya "A.19.1".

**Yang sering ditemukan:** artikel yang terbit setelah 2022 mengaku memakai ISO 27001:2022, tetapi tabelnya berisi A.9.2.6. Kemungkinan templatnya disalin dari penelitian lama.

**Cara menulis temuannya dengan adil:** "Tabel 3 memakai penomoran edisi 2013, sedangkan bagian metode menyebut edisi 2022." Hasil penilaiannya belum tentu salah, tetapi pembaca tidak bisa memastikan kontrol mana yang dinilai.`
    },
    {
      petunjuk: 'Kontrol baru muncul karena ada kebiasaan yang tidak ada pada 2013. Kebiasaan apa?',
      jawab: `| Kontrol | Risiko yang ditangani |
|---|---|
| **5.23 Keamanan layanan awan** | data dipindah ke penyedia awan, dan tidak ada yang jelas bertanggung jawab atas pengaturannya; penyimpanan yang terbuka untuk umum adalah contoh terkenalnya |
| **8.28 Pengodean yang aman** | celah seperti *SQL injection* masuk sejak kodenya ditulis, dan baru ditemukan setelah dipakai |
| **8.12 Pencegahan kebocoran data** | pegawai mengirim data pelanggan ke surel pribadi, dengan sengaja atau tidak |

**Pilihan lain yang menarik:** 5.7 intelijen ancaman (serangan yang sudah dikenal orang lain tetapi belum kita ketahui) dan 8.10 penghapusan informasi (data lama yang tidak lagi dibutuhkan tetapi masih bisa bocor).

Sebelas kontrol itu bukan hal yang benar-benar baru di lapangan. Yang baru adalah **keharusan mempertimbangkannya** secara tertulis di SoA.`
    }
  ]
});

TOPICS.push({
  id: 'audit-cobit2019',
  judul: 'COBIT 2019: Objektif, Design Factor & Capability Level',
  kategori: 'audit',
  tag: ['COBIT 2019', 'ISACA', 'tata kelola TI', 'design factor', 'capability level', 'EDM', 'APO', 'DSS'],
  ringkas: 'Kerangka tata kelola TI dari ISACA: 40 objektif, 11 design factor untuk menyesuaikannya, dan cara menilai capability dari bukti, bukan dari kuesioner persepsi.',

  fungsi: `**Menilai dan merancang tata kelola TI sebuah organisasi dengan kerangka yang diakui luas.**

Terpakai di:

- **Tugas review COBIT 2019** — membedah artikel audit yang memakai design factor dan objektif tertentu
- **Skripsi audit tata kelola TI** — salah satu tema skripsi Sistem Informasi yang paling sering muncul
- **Audit SI** — COBIT melengkapi ISO 27001: ISO fokus pada keamanan informasi, COBIT pada tata kelola TI secara menyeluruh
- **Konsultan dan auditor TI** — ISACA juga menerbitkan sertifikasi CISA dan CGEIT

Topik ini melanjutkan **Audit Tata Kelola TI & Tingkat Kematangan**, yang membahas beda tata kelola dan manajemen serta skala kematangan umum. Di sini fokusnya COBIT 2019 secara khusus.`,

  feynman: {
    inti: `Bayangkan COBIT 2019 sebagai **buku 40 resep** untuk mengelola TI sebuah organisasi.

Tidak ada dapur yang memasak 40 resep sekaligus. **Design factor** adalah pertanyaan tentang dapurmu: seberapa besar, strateginya apa, risikonya apa, aturan apa yang mengikat. Jawabannya menentukan resep mana yang paling penting untukmu.

**Capability level** menilai seberapa matang satu resep dimasak, dari 0 sampai 5. Penilaiannya dari **masakan yang benar-benar dihidangkan**: ada catatan pelaksanaannya, ada hasilnya. Bukan dari angket "menurutmu masakannya enak?" yang diisi pengunjung.

Lalu bandingkan dengan target. Jarak antara keadaan sekarang dan target itulah bahan rekomendasi.`,
    istilah: [
      { awam: 'buku 40 resep', teknis: '40 objektif tata kelola dan manajemen' },
      { awam: 'bab resep untuk pimpinan', teknis: 'domain EDM (governance)' },
      { awam: 'bab resep untuk pelaksana', teknis: 'domain APO, BAI, DSS, MEA (management)' },
      { awam: 'pertanyaan tentang dapurmu', teknis: '11 design factor' },
      { awam: 'seberapa matang satu resep dimasak', teknis: 'capability level 0–5' },
      { awam: 'tidak, sebagian, sebagian besar, sepenuhnya', teknis: 'Not, Partially, Largely, Fully Achieved' },
      { awam: 'jarak ke target', teknis: 'analisis gap' }
    ],
    uji: [
      'Kenapa organisasi tidak perlu menilai seluruh 40 objektif?',
      'Kenapa capability level tidak boleh diukur dari kuesioner persepsi pengguna?',
      'Apa bedanya domain EDM dengan empat domain lainnya?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa memilih objektif COBIT 2019 yang relevan, menetapkan target capability, dan menilai capability dari bukti per aktivitas.',
    alat: ['COBIT 2019 Framework dan Design Guide', 'Toolkit design factor (spreadsheet ISACA)', 'Kertas kerja bukti', 'Python 3'],
    langkah: [
      { judul: 'Profilkan organisasi dengan design factor',
        isi: `Mulai dari empat design factor pertama: **strategi perusahaan, tujuan perusahaan, profil risiko, dan isu terkait TI**. Ketujuh faktor lainnya menyempurnakan hasilnya.

Hasilnya berupa skor kepentingan untuk setiap objektif.` },
      { judul: 'Pilih objektif dan tetapkan targetnya',
        isi: `Objektif dengan skor kepentingan tinggi menjadi prioritas. Skor itu diterjemahkan menjadi **target capability level**, misalnya skor 75 ke atas menjadi target level 4.

Tulis alasan pemilihan setiap objektif. Objektif yang dipilih tanpa dasar design factor sulit dipertahankan.` },
      { judul: 'Kumpulkan bukti per aktivitas',
        isi: `Setiap objektif punya praktik, dan setiap praktik punya aktivitas yang diberi level capability. Kumpulkan bukti untuk tiap aktivitas: dokumen, log, sampel, observasi.

Wawancara saja tidak cukup, sama seperti di audit lain.` },
      { judul: 'Beri rating per level',
        isi: `Untuk setiap level, hitung tingkat pemenuhan aktivitasnya, lalu beri rating **N, P, L, atau F**. Mulai dari level terendah.` },
      { judul: 'Bandingkan dengan target',
        isi: `Selisih antara capability saat ini dan target adalah **gap**. Gap itu menjadi dasar rekomendasi dan peta jalan perbaikan.` }
    ],
    cek: [
      'Objektif yang dipilih berasal dari design factor, dengan alasan tertulis',
      'Setiap objektif punya target capability level',
      'Rating diberikan per level dari bukti per aktivitas, bukan dari rata-rata kuesioner',
      'Gap dan rekomendasi ditulis untuk setiap objektif'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa 66% persepsi bukan capability level',

  konsep: `
**Lima domain, 40 objektif**

| Domain | Jenis | Objektif |
|---|---|---|
| EDM — Evaluate, Direct and Monitor | tata kelola | 5 |
| APO — Align, Plan and Organise | manajemen | 14 |
| BAI — Build, Acquire and Implement | manajemen | 11 |
| DSS — Deliver, Service and Support | manajemen | 6 |
| MEA — Monitor, Evaluate and Assess | manajemen | 4 |

COBIT 5 punya 37 proses. COBIT 2019 menambah tiga: **APO14** data terkelola, **BAI11** proyek terkelola, dan **MEA04** asurans terkelola.

**Goals cascade**

Kebutuhan pemangku kepentingan diturunkan menjadi **tujuan perusahaan**, lalu menjadi **tujuan keselarasan** (alignment goals), lalu menjadi **objektif tata kelola dan manajemen** yang perlu diprioritaskan.

**Tujuh komponen sistem tata kelola**

Proses; struktur organisasi; prinsip, kebijakan, dan kerangka; informasi; budaya, etika, dan perilaku; orang, keterampilan, dan kompetensi; serta layanan, infrastruktur, dan aplikasi. Tata kelola yang baik tidak berhenti di dokumen proses.

**Sebelas design factor**

- **Lingkup awal** — strategi perusahaan, tujuan perusahaan, profil risiko, isu terkait TI
- **Penyempurnaan** — lanskap ancaman, persyaratan kepatuhan, peran TI, model sourcing TI, metode implementasi TI, strategi adopsi teknologi, ukuran perusahaan

Organisasi dengan lanskap ancaman tinggi, misalnya, akan menaikkan prioritas objektif risiko dan keamanan seperti APO12 dan DSS05.

**Capability level dan rating**

COBIT 2019 memakai skala capability **0 sampai 5** berbasis CMMI, sedangkan COBIT 5 memakai skema ISO/IEC 15504. Pencapaian setiap level diberi rating:

| Rating | Pemenuhan |
|---|---|
| F — Fully | lebih dari 85% |
| L — Largely | lebih dari 50% sampai 85% |
| P — Partially | lebih dari 15% sampai 50% |
| N — Not | 0 sampai 15% |

Aturan rinci kapan sebuah level dianggap "tercapai", misalnya apakah L sudah cukup, ada di panduan asesmen COBIT. Tulis aturan yang kamu pakai di laporan, dan rujuk sumbernya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# DUA CARA "MENILAI" DSS05 -- hanya satu yang benar
#
# A. Kuesioner persepsi (10 staf, skala 1-5)
#    rata-rata 3,3 / 5 = 66%  -> "Largely"?
#
# B. Bukti per aktivitas, per level
#    level 2 : 100, 100, 75, 90  -> 91,2%  F
#    level 3 :  60,  75, 50, 70  -> 63,8%  L
#    level 4 :  10,   0          ->  5,0%  N
#
# Target dari skor kepentingan 80 -> level 4
`,
      penjelasan: `
Cara A sering ditemukan di artikel jurnal dan tugas: staf diminta menilai prosesnya di skala 1–5, lalu rata-ratanya diubah menjadi persen dan dicocokkan dengan rating. Hasilnya satu angka, 66%, yang dibaca sebagai "Largely".

Masalahnya, angka itu **tidak punya level**. Rating N, P, L, dan F dalam COBIT selalu menjawab pertanyaan "**seberapa terpenuhi aktivitas di level tertentu**", bukan "seberapa puas staf dengan prosesnya". Persepsi 66% tidak bisa ditempatkan di level 2, 3, atau 4.

Cara B menilai setiap aktivitas dari bukti, lalu merangkumnya per level. Hasilnya sebuah **profil**: level 2 terpenuhi penuh, level 3 sebagian besar, level 4 belum. Dengan target level 4, gap-nya jelas: aktivitas level 3 yang masih lemah perlu dibenahi, dan aktivitas level 4 belum dimulai.

Kuesioner tetap berguna, misalnya untuk mengetahui pandangan staf atau menyaring area yang perlu diperiksa lebih dalam. Tetapi ia **bukan** penilaian capability, dan laporan tidak boleh menyebutnya begitu.
`
    }
  ],

  kode: {
    python: String.raw`# COBIT 2019: objektif, target, dan penilaian capability -- Python murni.
# Organisasi dan semua angka penilaian REKAAN.

# ---------- 1. 40 objektif dalam 5 domain ----------
DOMAIN = [("EDM", "Evaluate, Direct and Monitor", 5, "tata kelola"),
          ("APO", "Align, Plan and Organise", 14, "manajemen"),
          ("BAI", "Build, Acquire and Implement", 11, "manajemen"),
          ("DSS", "Deliver, Service and Support", 6, "manajemen"),
          ("MEA", "Monitor, Evaluate and Assess", 4, "manajemen")]
print("--- 1. objektif COBIT 2019 ---")
for kode, nama, n, jenis in DOMAIN:
    print("  " + kode + "  " + nama.ljust(30) + str(n).rjust(3)
          + "  " + jenis)
print("  " + "total".ljust(35) + str(sum(d[2] for d in DOMAIN)).rjust(3)
      + "  (COBIT 5: 37 proses)")

# ---------- 2. Target capability dari skor kepentingan ----------
# Skor kepentingan 0-100 lazimnya keluar dari toolkit design factor.
# Di sini angkanya diberikan langsung (rekaan).
KEPENTINGAN = {"APO12 Risiko": 90, "DSS05 Layanan keamanan": 80,
               "BAI06 Perubahan TI": 55, "APO14 Data": 40,
               "MEA04 Asurans": 20}


def target(skor):
    if skor >= 75:
        return 4
    if skor >= 50:
        return 3
    if skor >= 25:
        return 2
    return 1


print("")
print("--- 2. target capability ---")
for obj, s in KEPENTINGAN.items():
    print("  " + obj.ljust(24) + str(s).rjust(4)
          + "  -> level " + str(target(s)))


# ---------- 3. Rating per level dari bukti per aktivitas ----------
def rating(persen):
    if persen > 85:
        return "F"
    if persen > 50:
        return "L"
    if persen > 15:
        return "P"
    return "N"


# persen pemenuhan tiap aktivitas, dinilai dari BUKTI (rekaan)
DSS05 = {2: [100, 100, 75, 90],
         3: [60, 75, 50, 70],
         4: [10, 0]}
print("")
print("--- 3. DSS05: rating per level ---")
for level, nilai in DSS05.items():
    rata = sum(nilai) / len(nilai)
    print("  level " + str(level) + "  aktivitas " + str(nilai).ljust(20)
          + "rata " + format(rata, "5.1f") + "%  " + rating(rata))
print("  F >85%, L >50-85%, P >15-50%, N 0-15%")
print("  target DSS05: level "
      + str(target(KEPENTINGAN["DSS05 Layanan keamanan"])))

# ---------- 4. Kuesioner persepsi BUKAN capability ----------
persepsi = [4, 3, 3, 4, 2, 3, 4, 3, 3, 4]     # skala 1-5 dari 10 staf
rata_persepsi = sum(persepsi) / len(persepsi)
print("")
print("--- 4. kuesioner persepsi vs penilaian berbasis bukti ---")
print("  rata-rata persepsi : " + format(rata_persepsi, ".1f") + " dari 5 = "
      + format(rata_persepsi / 5, ".0%"))
print("  dibaca keliru      : 'Largely' (" + rating(rata_persepsi / 5 * 100)
      + ")")
profil = ", ".join("level " + str(lv) + " " + rating(sum(v) / len(v))
                   for lv, v in DSS05.items())
print("  berbasis bukti     : " + profil)
print("  persepsi tidak bisa ditempatkan di level mana pun,")
print("  karena tidak dinilai per aktivitas dan per level.")`
  },

  output: `--- 1. objektif COBIT 2019 ---
  EDM  Evaluate, Direct and Monitor    5  tata kelola
  APO  Align, Plan and Organise       14  manajemen
  BAI  Build, Acquire and Implement   11  manajemen
  DSS  Deliver, Service and Support    6  manajemen
  MEA  Monitor, Evaluate and Assess    4  manajemen
  total                               40  (COBIT 5: 37 proses)

--- 2. target capability ---
  APO12 Risiko              90  -> level 4
  DSS05 Layanan keamanan    80  -> level 4
  BAI06 Perubahan TI        55  -> level 3
  APO14 Data                40  -> level 2
  MEA04 Asurans             20  -> level 1

--- 3. DSS05: rating per level ---
  level 2  aktivitas [100, 100, 75, 90]  rata  91.2%  F
  level 3  aktivitas [60, 75, 50, 70]    rata  63.8%  L
  level 4  aktivitas [10, 0]             rata   5.0%  N
  F >85%, L >50-85%, P >15-50%, N 0-15%
  target DSS05: level 4

--- 4. kuesioner persepsi vs penilaian berbasis bukti ---
  rata-rata persepsi : 3.3 dari 5 = 66%
  dibaca keliru      : 'Largely' (L)
  berbasis bukti     : level 2 F, level 3 L, level 4 N
  persepsi tidak bisa ditempatkan di level mana pun,
  karena tidak dinilai per aktivitas dan per level.`,

  proyek: [
    {
      nama: 'Review artikel audit SI akademik dengan COBIT 2019 (tugas kelompok)',
      isi: `Artikel 2023 yang direview hanya menguji 4 dari 40 objektif, yaitu EDM03, APO12, DSS05, dan DSS06, dengan design factor 1 sampai 4 dari sebelas. Rata-ratanya 60,28% (Largely Achieved), sedangkan targetnya Fully Achieved (85 sampai 100%).

Kelompok mencatat tiga hal. Laporan menyebut empat domain dan melewatkan BAI. Persentase tiap objektif tidak sejalan dengan skornya: APO12 skornya paling rendah (2,34), tetapi persentasenya bukan yang paling rendah. Dan capability level diukur lewat kuesioner persepsi yang ikut diisi mahasiswa, padahal COBIT menilai kapabilitas dari bukti pelaksanaan praktik proses.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyebut rata-rata kuesioner persepsi sebagai capability level.',
      kenapa: 'Capability dinilai per aktivitas dan per level dari bukti. Rata-rata persepsi tidak terikat level apa pun, seperti diperlihatkan bagian 4 contoh kode.',
      benar: 'Nilai aktivitas setiap level dari bukti, beri rating per level, dan sajikan hasilnya sebagai profil.'
    },
    {
      salah: 'Menulis "37 proses" atau memakai nama level COBIT 5 dalam asesmen COBIT 2019.',
      kenapa: 'COBIT 2019 punya 40 objektif dan memakai skala capability berbasis CMMI. Angka dan istilah COBIT 5 menandakan rujukan yang sudah usang.',
      benar: 'Pakai istilah dan angka COBIT 2019, dan sebut versinya secara eksplisit di metodologi.'
    },
    {
      salah: 'Memilih objektif tanpa dasar design factor.',
      kenapa: 'Tanpa design factor, pilihan objektif terlihat sembarang, dan pembaca tidak tahu kenapa objektif lain diabaikan.',
      benar: 'Turunkan pilihan dari profil design factor, dan tulis alasan memilih maupun tidak memilih objektif yang relevan.'
    },
    {
      salah: 'Hanya memakai empat design factor pertama tanpa menjelaskan alasannya.',
      kenapa: 'Tujuh design factor lainnya, seperti lanskap ancaman dan persyaratan kepatuhan, bisa mengubah prioritas secara signifikan.',
      benar: 'Pertimbangkan kesebelas faktor. Bila sebagian dilewati karena keterbatasan data, tulis keterbatasan itu.'
    },
    {
      salah: 'Menetapkan target capability level 5 untuk semua objektif.',
      kenapa: 'Level tinggi butuh biaya besar. Tidak semua objektif sama pentingnya bagi organisasi, dan target yang tidak realistis membuat peta jalan tidak bisa dijalankan.',
      benar: 'Turunkan target dari skor kepentingan, seperti bagian 2 contoh kode, sehingga objektif yang kurang penting cukup di level rendah.'
    }
  ],

  analogi: `Bayangkan **menilai kemampuan sebuah tim futsal**.

**Kuesioner persepsi** adalah bertanya ke para pemain: "Seberapa bagus tim kalian, dari 1 sampai 5?" Rata-ratanya 3,3. Angka itu bercerita tentang kepercayaan diri, tetapi tidak menjawab apa pun tentang kemampuan sebenarnya.

**Penilaian capability** adalah ujian berjenjang. Level 2: bisa mengoper dengan akurat? Diuji dengan 20 operan, 18 berhasil. Level 3: bisa menjalankan formasi yang disepakati? Diuji di pertandingan latihan. Level 4: bisa mengukur dan memperbaiki performa dari statistik pertandingan? Belum ada statistik sama sekali.

Hasilnya bukan satu angka, melainkan **profil**: dasar kuat, formasi cukup, analisis belum ada.

**Target** bergantung pada tujuan tim. Tim kampung cukup sampai level 3. Tim yang ingin ikut liga perlu level 4. Itulah peran **design factor**: menyesuaikan target dengan keadaan dan ambisi organisasi.`,

  latihan: [
    'Sebutkan lima domain COBIT 2019, jenisnya, dan jumlah objektif masing-masing.',
    'Sebutkan tiga objektif yang baru di COBIT 2019 dibandingkan COBIT 5.',
    'Bedakan empat design factor lingkup awal dan tujuh design factor penyempurnaan.',
    'Hitung rating level 3 DSS05 bila aktivitasnya bernilai 40, 50, 60, dan 50. Bandingkan dengan keluaran contoh kode.',
    'Jelaskan kenapa rata-rata kuesioner 66% tidak bisa disebut "capability level 3 Largely".',
    'Untuk kampus rekaan dengan lanskap ancaman tinggi dan banyak aplikasi buatan sendiri, objektif apa yang kamu prioritaskan? Jelaskan dari design factor.',
    'Tetapkan target capability untuk lima objektif dengan skor kepentingan 85, 70, 45, 30, dan 10.',
    'Ambil satu artikel audit COBIT 2019, lalu periksa apakah capability-nya dinilai dari bukti per aktivitas atau dari kuesioner.'
  ],
  kunci: [
    {
      petunjuk: 'Satu domain tata kelola, empat domain manajemen. Jumlahnya 40.',
      jawab: `| Domain | Kepanjangan | Jenis | Objektif |
|---|---|---|---|
| **EDM** | Evaluate, Direct and Monitor | tata kelola | 5 |
| **APO** | Align, Plan and Organise | manajemen | 14 |
| **BAI** | Build, Acquire and Implement | manajemen | 11 |
| **DSS** | Deliver, Service and Support | manajemen | 6 |
| **MEA** | Monitor, Evaluate and Assess | manajemen | 4 |

5 + 14 + 11 + 6 + 4 = **40**.

**Cara mengingatnya:** EDM memutuskan arahnya, APO merencanakan, BAI membangun, DSS menjalankan, dan MEA memeriksa.`
    },
    {
      petunjuk: 'COBIT 5 punya 37 proses. Yang ditambahkan menyangkut data, proyek, dan pemeriksaan.',
      jawab: `1. **APO14 Data terkelola:** data diperlakukan sebagai aset yang punya aturan sendiri.
2. **BAI11 Proyek terkelola:** dipisah dari pengelolaan program (BAI01), karena keduanya butuh cara yang berbeda.
3. **MEA04 Asurans terkelola:** memastikan pemeriksaan dan auditnya sendiri direncanakan dan dijalankan dengan baik.

37 + 3 = 40.

Kalau sebuah laporan mengaku memakai COBIT 2019 tetapi menyebut "37 proses" dan tidak memuat ketiga kode ini, kemungkinan besar isinya masih COBIT 5.`
    },
    {
      petunjuk: 'Empat yang pertama menentukan titik awal. Tujuh sisanya menggeser hasilnya.',
      jawab: `| Lingkup awal (4) | Penyempurnaan (7) |
|---|---|
| strategi perusahaan | lanskap ancaman |
| tujuan perusahaan | persyaratan kepatuhan |
| profil risiko | peran TI |
| isu terkait TI | model sumber TI |
| | metode implementasi TI |
| | strategi adopsi teknologi |
| | ukuran perusahaan |

**Bedanya dalam pemakaian:** empat yang pertama menjawab "organisasi ini mau ke mana dan apa masalahnya sekarang?", lalu menghasilkan daftar objektif prioritas yang pertama. Tujuh berikutnya menjawab "dalam keadaan seperti apa ia bekerja?", lalu menaikkan atau menurunkan prioritas itu.

Contohnya, dua kampus dengan strategi yang sama akan punya daftar awal yang mirip. Setelah lanskap ancamannya dimasukkan, kampus yang pernah diretas akan menaikkan DSS05 dan APO12.`
    },
    {
      petunjuk: 'Rata-ratakan keempat aktivitasnya, lalu cocokkan dengan batas ratingnya.',
      jawab: `(40 + 50 + 60 + 50) / 4 = **50%**

Batas P adalah lebih dari 15% **sampai** 50%, dan L **lebih dari** 50%. Jadi 50% tepat jatuh di **P (Partially)**.

**Dibandingkan contoh kode:** di sana aktivitasnya 60, 75, 50, 70 dengan rata-rata 63,8% dan rating L. Di sini turun satu tingkat menjadi P, sehingga level 3 belum bisa dianggap tercapai dengan aturan mana pun yang lazim.

Hasil tepat di batas seperti ini layak ditulis apa adanya: "50%, tepat di batas atas P". Satu aktivitas yang naik 5 angka akan mengubahnya menjadi L, jadi pembaca perlu tahu bahwa angkanya rapuh.`
    },
    {
      petunjuk: 'Apa yang diukur kuesioner? Apa yang dinilai capability level?',
      jawab: `**Karena keduanya mengukur hal yang berbeda.**

- **Tidak dinilai per aktivitas.** Rating L diberikan pada aktivitas-aktivitas di **satu** level tertentu. Kuesioner bertanya secara umum.
- **Tidak menunjukkan levelnya.** Dari mana angka 3 di "level 3" berasal? Tidak ada pertanyaan yang memisahkan level 2 dari level 3.
- **Persepsi bukan bukti.** Sepuluh orang yang merasa prosesnya baik tidak membuktikan prosesnya dijalankan.
- **Skala 1 sampai 5 bukan persentase pemenuhan.** Orang yang menjawab 1 untuk semuanya menghasilkan "20%", padahal artinya tidak ada sama sekali.

**Kuesionernya masih berguna** untuk menemukan bagian yang dirasakan bermasalah, atau untuk menunjukkan jurang antara persepsi dan kenyataan. Tulis sebagai "persepsi pengguna 3,3 dari 5", tanpa kata "capability level".`
    },
    {
      petunjuk: 'Dua faktor: ancaman tinggi, dan aplikasi buatan sendiri. Objektif apa yang langsung menyentuh keduanya?',
      jawab: `| Prioritas | Objektif | Faktor yang mendorongnya |
|---|---|---|
| 1 | **DSS05** layanan keamanan terkelola | lanskap ancaman tinggi |
| 2 | **APO12** risiko terkelola | lanskap ancaman, profil risiko |
| 3 | **BAI03** identifikasi dan pembuatan solusi | aplikasinya dibuat sendiri (model sumber TI) |
| 4 | **BAI06** perubahan TI | makin banyak aplikasi sendiri, makin banyak perubahan |
| 5 | **APO13** keamanan terkelola | lanskap ancaman, kepatuhan data pribadi mahasiswa |

**Yang justru turun:** APO10 (penyedia terkelola), karena sedikit yang dibeli dari luar.

**Hubungannya:** aplikasi buatan sendiri berarti tidak ada penyedia yang menambal celahnya. Kampus itu sendiri yang harus menemukan dan memperbaikinya. Karena itu BAI03 dan BAI06 naik bersama DSS05.`
    },
    {
      petunjuk: `Pakai fungsi \`target\` di contoh kode: 75 ke atas level 4, 50 ke atas level 3, 25 ke atas level 2, sisanya level 1.`,
      bahasa: 'python',
      kode: `def target(s):
    return 4 if s >= 75 else 3 if s >= 50 else 2 if s >= 25 else 1
for obj, s in {"DSS05 Keamanan": 85, "BAI06 Perubahan": 70, "APO14 Data": 45, "APO10 Penyedia": 30, "MEA04 Asurans": 10}.items():
    print(f"{obj:<17}{s:>3} -> level {target(s)}")`,
      keluaran: `DSS05 Keamanan    85 -> level 4
BAI06 Perubahan   70 -> level 3
APO14 Data        45 -> level 2
APO10 Penyedia    30 -> level 2
MEA04 Asurans     10 -> level 1`,
      catatan: `Nama objektifnya contoh; yang ditentukan soal hanya skornya.

**Tidak ada yang bertarget 5**, dan itu disengaja. Skor 85 berarti sangat penting, tetapi level 4 sudah berarti dijalankan dan **diukur**.

Batas 75, 50, dan 25 adalah aturan contoh. Kalau kamu memakainya di laporan, tulis aturannya. Skor 70 yang mendapat level 3 bisa dipertanyakan, dan jawabannya harus lebih baik dari "karena programnya begitu".`
    },
    {
      petunjuk: 'Buka bagian metodenya. Apakah ada tabel aktivitas dengan bukti, atau tabel responden dengan skala 1 sampai 5?',
      jawab: `**Yang dicari di artikelnya:**

| Tanda | Dinilai dari bukti | Dinilai dari kuesioner |
|---|---|---|
| Sumber data | dokumen, log, observasi, wawancara per aktivitas | 20 sampai 50 responden |
| Tabel hasil | aktivitas DSS05.01.1, 05.01.2, … dengan persentase | rata-rata skor per objektif |
| Hasil akhir | "level 2 F, level 3 L" | "3,27" atau "capability 65%" |
| Aturan naik level | disebutkan | tidak disebutkan |

**Tanda paling jelas adalah angka desimal.** Capability level 3,27 tidak ada di COBIT 2019. Levelnya bilangan bulat, dan pencapaian di setiap levelnya diberi rating.

**Cara menulis penilaianmu:** "Artikel ini menilai lima objektif dengan kuesioner kepada 30 responden, sehingga hasilnya menggambarkan persepsi. Klaim capability level-nya tidak didukung penilaian per aktivitas."

Sebutkan juga yang baik, misalnya pemilihan objektifnya memakai design factor. Tujuannya membaca dengan kritis, bukan mencari kesalahan.`
    }
  ]
});

TOPICS.push({
  id: 'audit-coso-itgc',
  judul: 'COSO, ITGC & Pengendalian Umum TI',
  kategori: 'audit',
  tag: [
    'COSO',
    'ITGC',
    'pengendalian umum',
    'manajemen perubahan',
    'akses logis',
    'ITIL'
  ],
  ringkas: 'Kerangka pengendalian yang dipakai seluruh perusahaan, dan empat kendali TI yang selalu diperiksa auditor.',
  fungsi: `**Menjelaskan kenapa auditor memeriksa ruang server sebelum memeriksa laporan keuangan.**

Angka di laporan berasal dari aplikasi. Kalau siapa pun bisa mengubah programnya tanpa jejak, perhitungan yang benar hari ini tidak menjamin apa pun untuk besok. **ITGC** memastikan tanah tempat aplikasi itu berdiri cukup kokoh. **COSO** adalah kerangka besarnya.

Terpakai di:

- **Audit laporan keuangan** — auditor TI menguji ITGC lebih dulu
- **Perusahaan terbuka** — COSO paling umum dipakai sebagai acuan pengendalian internal
- **Menyusun program audit** — tahu harus mulai dari mana`,
  feynman: {
    inti: `Kamu menitipkan uang ke warung, dan pemiliknya menunjukkan buku catatan yang rapi.

Sebelum percaya bukunya, kamu bertanya: siapa yang memegang kunci laci? Siapa yang boleh mencoret buku? Kalau bukunya hilang, ada salinannya? **Itulah ITGC.** Kalau jawabannya "siapa saja boleh", buku yang rapi pun tidak berarti.

**COSO** bertanya lebih luas: apakah pemiliknya jujur, tahu risikonya, punya aturan, menyampaikannya ke pegawai, dan sesekali memeriksa?`,
    istilah: [
      {
        awam: '"siapa yang boleh mencoret buku?"',
        teknis: 'pengendalian akses'
      },
      {
        awam: '"siapa yang boleh mengganti aturannya?"',
        teknis: 'manajemen perubahan'
      },
      {
        awam: '"ada salinannya?"',
        teknis: 'operasi dan cadangan'
      },
      {
        awam: 'suasana jujur di warung',
        teknis: 'lingkungan pengendalian'
      },
      {
        awam: 'memeriksa sesekali',
        teknis: 'pemantauan'
      }
    ],
    uji: [
      'Kenapa ITGC yang lemah membuat pengendalian aplikasi tidak bisa diandalkan?',
      'Apa lima komponen COSO?',
      'Kenapa pengembang tidak boleh memasang kodenya sendiri ke produksi?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menguji empat area ITGC dengan data sungguhan, dan menempatkan setiap temuan di komponen COSO.',
    alat: [
      'Daftar pengguna, daftar pegawai, dan daftar perubahan (boleh karangan)',
      'Python 3'
    ],
    langkah: [
      {
        judul: 'Tentukan aplikasi yang penting',
        isi: 'ITGC hanya diuji untuk sistem yang memengaruhi angka atau layanan penting.'
      },
      {
        judul: 'Uji akses',
        isi: 'Cocokkan akun aktif dengan daftar pegawai. Akun tanpa pemilik adalah temuan.'
      },
      {
        judul: 'Uji perubahan',
        isi: 'Untuk setiap perubahan di produksi, cari permintaan, uji, dan persetujuannya. Bandingkan juga pembuat dan pemasangnya.'
      },
      {
        judul: 'Uji operasi',
        isi: 'Minta catatan cadangan **dan bukti pemulihannya**. Cadangan yang tidak pernah dicoba belum terbukti ada.'
      },
      {
        judul: 'Petakan ke COSO',
        isi: 'Tulis komponen mana yang gagal. Sering kali bukan aktivitasnya, melainkan pemantauannya.'
      }
    ],
    cek: [
      'Setiap temuan punya bukti berupa baris data',
      'Kamu memeriksa dari sistem ke dokumen, bukan sebaliknya',
      'Dampak ke aplikasi disebutkan'
    ]
  },
  judulLogicSyntax: 'Bedah Konsep — kenapa begitu',
  konsep: `**COSO Internal Control (2013)**: lima komponen dan 17 prinsip

| Komponen | Pertanyaannya |
|---|---|
| Lingkungan pengendalian | apakah pimpinan memberi contoh? |
| Penilaian risiko | apa yang bisa salah? |
| Aktivitas pengendalian | apa yang mencegahnya? |
| Informasi dan komunikasi | apakah orang yang tepat tahu? |
| Pemantauan | apakah masih berjalan? |

Tujuannya tiga: operasi, pelaporan, dan kepatuhan. COSO juga punya kerangka terpisah untuk manajemen risiko perusahaan (ERM, 2017).

**ITGC: empat area yang lazim diperiksa**

| Area | Contoh uji |
|---|---|
| Akses ke program dan data | akun mantan pegawai, akun bersama, hak admin |
| Perubahan program | izin, uji, pemisahan pembuat dan pemasang |
| Pengembangan program | persetujuan tahap, uji penerimaan, pemindahan data |
| Operasi komputer | cadangan, pemulihan, pekerjaan terjadwal yang gagal |

**Hubungannya dengan pengendalian aplikasi**

Kendali aplikasi otomatis, misalnya "total harus sama dengan rincian", cukup diuji **sekali**, dengan syarat ITGC kuat. Alasannya, program yang tidak berubah akan bekerja sama besok. Kalau ITGC lemah, alasan itu runtuh, dan auditor harus menguji lebih banyak transaksi.

**Siapa memakai apa**

| Kerangka | Untuk |
|---|---|
| COSO | pengendalian internal seluruh organisasi |
| COBIT | tata kelola dan manajemen TI |
| ISO/IEC 27001 | manajemen keamanan informasi |
| ITIL | menjalankan layanan TI sehari-hari |

Keempatnya saling melengkapi. COSO meminta ada pengendalian, COBIT merincinya untuk TI, dan ITIL memberi cara menjalankannya.`,
  logicSyntax: [
    {
      bahasa: 'sql',
      kode: `SELECT a.akun, a.peran
FROM (SELECT 'rina' AS akun, 'kasir' AS peran UNION ALL SELECT 'budi', 'admin' UNION ALL SELECT 'gudang', 'staf') a
LEFT JOIN (SELECT 'rina' AS akun UNION ALL SELECT 'sari') p ON p.akun = a.akun
WHERE p.akun IS NULL;`,
      penjelasan: `Arah gabungannya menentukan apa yang ditemukan.

Dimulai dari **akun**, lalu dicari pegawainya. Yang tidak punya pasangan adalah akun yatim: \`budi\` yang sudah keluar, dan \`gudang\` yang dipakai bersama.

Kalau dibalik, dimulai dari pegawai, yang ditemukan hanyalah Sari yang belum punya akun. Itu ketidaknyamanan, bukan risiko. Auditor sering salah arah di sini, lalu menulis "tidak ada temuan".`
    }
  ],
  kode: {
    python: String.raw`from datetime import date

pegawai = {"rina": None, "sari": None, "budi": date(2026, 9, 30)}      # nilai = tanggal keluar
akun = [("rina", "kasir", date(2026, 11, 20)), ("budi", "admin", date(2026, 10, 14)),
        ("gudang", "staf", date(2026, 11, 21)), ("sari", "staf", date(2026, 5, 2))]
perubahan = [("P-01", "rilis pajak", "andi", "dewi", True, True),
             ("P-02", "ubah diskon", "andi", "andi", True, True),
             ("P-03", "perbaikan malam", "dewi", "andi", False, False)]
cadangan = [("harian", True, None), ("mingguan", True, date(2026, 3, 1))]
hari_ini = date(2026, 11, 30)
temuan = []

def catat(area, isi, coso):
    temuan.append((area, isi, coso))

for nama, peran, terakhir in akun:
    if nama not in pegawai:
        catat("Akses", "akun '%s' tidak punya pemilik" % nama, "Aktivitas pengendalian")
    elif pegawai[nama] and terakhir > pegawai[nama]:
        catat("Akses", "'%s' (%s) masuk %d hari setelah keluar" % (nama, peran, (terakhir - pegawai[nama]).days),
              "Aktivitas pengendalian")
    elif (hari_ini - terakhir).days > 90:
        catat("Akses", "'%s' tidak dipakai %d hari" % (nama, (hari_ini - terakhir).days), "Pemantauan")

for no, isi, pembuat, pemasang, disetujui, diuji in perubahan:
    if pembuat == pemasang:
        catat("Perubahan", "%s dibuat dan dipasang orang yang sama" % no, "Aktivitas pengendalian")
    if not (disetujui and diuji):
        catat("Perubahan", "%s tanpa persetujuan atau uji" % no, "Informasi dan komunikasi")

for nama, jalan, dicoba in cadangan:
    if dicoba is None:
        catat("Operasi", "cadangan %s belum pernah dipulihkan" % nama, "Pemantauan")

print("Temuan ITGC per", hari_ini)
for area, isi, coso in temuan:
    print("- %-9s %-46s [%s]" % (area, isi, coso))

serius = [t for t in temuan if t[0] == "Perubahan" or "setelah keluar" in t[1]]
sampel = 25 if serius else 1            # angka contoh, tiap kantor audit punya tabelnya
print("\nTemuan serius:", len(serius))
print("Kendali otomatis di aplikasi: uji", sampel, "transaksi", "(ITGC lemah)" if serius else "(ITGC kuat)")`
  },
  output: `Temuan ITGC per 2026-11-30
- Akses     'budi' (admin) masuk 14 hari setelah keluar    [Aktivitas pengendalian]
- Akses     akun 'gudang' tidak punya pemilik              [Aktivitas pengendalian]
- Akses     'sari' tidak dipakai 212 hari                  [Pemantauan]
- Perubahan P-02 dibuat dan dipasang orang yang sama       [Aktivitas pengendalian]
- Perubahan P-03 tanpa persetujuan atau uji                [Informasi dan komunikasi]
- Operasi   cadangan harian belum pernah dipulihkan        [Pemantauan]

Temuan serius: 3
Kendali otomatis di aplikasi: uji 25 transaksi (ITGC lemah)`,
  proyek: [
    {
      nama: 'Pertanyaan yang tepat dari Indeks KAMI (tugas kelompok Audit SI)',
      isi: 'Kelompokku mengubah butir pemetaan peran menjadi permintaan bukti: periksa apakah peran **pengembang dan administrator produksi** masih dirangkap satu orang. Itu persis uji ITGC area perubahan program, walaupun waktu itu kami menyebutnya pemisahan tugas. Contoh kode di halaman ini mengerjakannya dari data: kolom pembuat dan pemasang dibandingkan baris demi baris.'
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menguji kendali aplikasi tanpa memeriksa ITGC.',
      kenapa: 'Program yang lolos uji hari ini bisa diubah besok tanpa ada yang tahu.',
      benar: 'Uji ITGC dulu, lalu tentukan seberapa banyak kendali aplikasi harus diuji.'
    },
    {
      salah: 'Meminta daftar perubahan dari tim TI, lalu mengambil sampel dari sana.',
      kenapa: 'Perubahan yang tidak dicatat tidak akan pernah muncul di daftar itu.',
      benar: 'Mulai dari berkas yang berubah di produksi, lalu cari izinnya.'
    },
    {
      salah: 'Menerima "cadangan berhasil" sebagai bukti.',
      kenapa: 'Berkas cadangan bisa rusak atau kosong tanpa pesan galat.',
      benar: 'Minta bukti pemulihan terakhir beserta tanggal dan hasilnya.'
    }
  ],
  analogi: `Bayangkan memeriksa kebersihan makanan di sebuah restoran.

Kamu bisa mencicipi satu piring (**kendali aplikasi**). Tetapi lebih masuk akal memeriksa dapurnya dulu (**ITGC**): siapa yang boleh masuk, siapa yang boleh mengganti resep, apakah kulkasnya menyala semalam. Dapur yang baik membuat satu piring cukup mewakili. Dapur yang kacau membuatmu harus mencicipi semuanya.`,
  latihan: [
    'Buat program uji ITGC untuk aplikasi nilai mahasiswa, minimal dua uji per area.',
    'Kenapa akun bersama melemahkan semua kendali lain?',
    'Tim TI hanya berisi dua orang. Kendali pengganti apa untuk pemisahan pembuat dan pemasang?',
    'Petakan lima kontrol ISO/IEC 27001 yang kamu kenal ke empat area ITGC.'
  ],
  kunci: [
    {
      petunjuk: 'Empat area: akses, perubahan, pengembangan, operasi. Setiap uji menyebut sampel dan buktinya.',
      jawab: `| Area | Uji | Bukti |
|---|---|---|
| **Akses** | cocokkan semua akun yang bisa mengubah nilai dengan daftar dosen dan staf aktif | selisih dua daftar |
| | ambil 15 perubahan nilai, lalu periksa siapa yang mengubah dan apakah ia pengampunya | log perubahan |
| **Perubahan program** | ambil 10 perubahan terakhir, lalu periksa persetujuan, hasil uji, dan siapa yang memasang | tiket dan riwayat repositori |
| | bandingkan kode yang berjalan dengan kode di repositori | sidik jari berkasnya |
| **Pengembangan** | periksa berita acara uji penerimaan modul terbaru | dokumen bertanda tangan |
| | cocokkan jumlah dan rata-rata nilai sebelum dan sesudah pemindahan data | dua kueri |
| **Operasi** | saksikan satu cadangan dipulihkan, lalu hitung barisnya | catatan auditor |
| | periksa pekerjaan terjadwal yang gagal dalam 30 hari, dan apa tindakannya | log dan tiket |

Uji kedua di baris perubahan paling jarang dilakukan. Kalau kode yang berjalan berbeda dari repositorinya, ada orang yang mengubahnya langsung di peladen, dan semua persetujuan di atasnya tidak ada artinya.`
    },
    {
      petunjuk: 'Kendali lain bertanya "siapa yang melakukannya?". Apa jawabannya kalau akunnya dipakai lima orang?',
      jawab: `**Karena semua kendali lain mengandalkan jawaban atas "siapa".**

- **Catatan kejadian** menulis \`gudang menghapus 12 baris\`. Itu lima orang, jadi tidak seorang pun bisa dimintai penjelasan.
- **Pemisahan tugas** tidak bisa ditegakkan. Orang yang sama bisa memakai akun \`gudang\` untuk mencatat dan akun sendiri untuk menyetujui.
- **Pencabutan akses** tidak berjalan. Saat satu orang keluar, akunnya tidak bisa ditutup karena empat lainnya masih memakai. Kata sandinya seharusnya diganti, dan itu jarang terjadi.
- **Masuk dua langkah** tidak bisa dipasang, karena ponselnya siapa?
- **Peninjauan hak akses** kehilangan arti, karena tidak ada yang tahu siapa pemakainya.

Akun bersama juga membuat orang yang jujur tidak terlindungi. Kalau terjadi sesuatu, kelimanya sama-sama dicurigai.`
    },
    {
      petunjuk: 'Kalau mencegah tidak bisa, buat **ketahuan**. Siapa di luar tim yang bisa melihat?',
      jawab: `Dengan dua orang, A menulis dan B memasang masih bisa dilakukan. Masalahnya muncul saat salah satunya cuti.

**Kendali pengganti:**

1. **Persetujuan silang di repositori.** Setiap perubahan ditinjau orang satunya. Kalau ia sedang cuti, ditinjau setelahnya dan ditandai "darurat".
2. **Pemasangan lewat alat, bukan dengan tangan.** Kodenya hanya bisa sampai ke peladen lewat repositori, sehingga setiap pemasangan meninggalkan jejak.
3. **Pemberitahuan ke luar tim.** Setiap pemasangan otomatis mengirim surel ke atasan: siapa, kapan, dan apa yang berubah.
4. **Tinjauan berkala oleh orang di luar tim.** Sebulan sekali, atasan mengambil 3 perubahan secara acak dan meminta penjelasannya.

**Yang membuatnya sah** adalah tertulis: risikonya diakui, alasannya disebutkan, dan penggantinya ditentukan. Auditor bisa menerima tim yang kecil. Yang sulit diterima adalah tim kecil yang tidak menyadari risikonya.`
    },
    {
      petunjuk: 'Untuk setiap kontrol, tanyakan: ini soal siapa yang masuk, apa yang diubah, apa yang dibangun, atau bagaimana dijalankan?',
      jawab: `| Kontrol ISO/IEC 27001:2022 | Area ITGC |
|---|---|
| 5.18 Hak akses | akses ke program dan data |
| 8.2 Hak akses istimewa | akses ke program dan data |
| 8.32 Manajemen perubahan | perubahan program |
| 8.28 Pengodean yang aman | pengembangan program |
| 8.13 Cadangan informasi | operasi komputer |

**Yang terlihat dari pemetaannya:** satu bukti bisa dipakai untuk dua kebutuhan. Hasil pencocokan akun dengan daftar pegawai menjawab uji ITGC untuk audit keuangan, dan sekaligus menjawab kontrol 5.18.

**Yang tidak punya pasangan di ITGC:** kontrol fisik dan orang, misalnya 6.3 (kesadaran dan pelatihan). ITGC dirancang untuk memastikan laporan keuangannya bisa dipercaya, sedangkan ISO 27001 mencakup semua informasi. Karena itu lulus uji ITGC tidak berarti memenuhi ISO 27001.`
    }
  ]
});
