/* ============================================================
   mpi.js — materi Manajemen Proyek Informatika (Semester 5)

   Saat berkas ini ditulis, folder "Semester Lima/MPI" masih
   kosong. Sejak itu sudah ada 7 slide (MPI-1 s.d. MPI-7) dan
   dokumen proyek; isi di bawah BELUM dicocokkan ulang dengan
   bahan itu. Materi di bawah disusun dari
   pengetahuan umum manajemen proyek (kerangka PMBOK, CPM/PERT,
   Earned Value, Scrum) dan dipilih yang benar-benar bisa
   DIHITUNG serta terpakai di proyek perangkat lunak.

   Kalau nanti slide kuliahnya didapat, bandingkan urutan dan
   penekanannya — bagian yang tidak diajarkan bisa dilewati,
   dan yang belum ada di sini bisa ditambahkan.

   Tiga topik terakhir (PDM, anggaran & kurva S, sumber daya &
   leveling) ditambahkan 21 Des 2026 untuk tugas CPM, rencana
   manajemen proyek, dan presentasi SDM. Aturan relasi, float,
   dan leveling dicocokkan dengan GAO-16-89G (Schedule
   Assessment Guide, Des 2015). Proyek dan angka contoh REKAAN.

   Lalu kontrak, penutupan proyek, dan kerangka PMBOK. Tarif
   denda di topik kontrak adalah klausul rekaan; untuk pengadaan
   pemerintah rujuk Perpres 16/2018 beserta perubahannya (Perpres
   12/2021 dan 46/2025). Fakta edisi PMBOK hanya yang terverifikasi.

   Tidak diulang di sini karena sudah ada di tempat lain:
   WBS, Gantt, RACI, COCOMO, dan segitiga proyek dibahas di
   "Perencanaan Sumber Daya & Anggaran" (Sistem Informasi);
   SDLC di Rekayasa Perangkat Lunak; pengujian di UKPL.
   ============================================================ */

TOPICS.push({
  id: 'mpi-lingkup',
  judul: 'Inisiasi, Lingkup & Pemangku Kepentingan',
  kategori: 'mpi',
  tag: ['piagam proyek', 'lingkup', 'scope creep', 'pengendalian perubahan', 'pemangku kepentingan'],
  ringkas: 'Sepuluh permintaan yang semuanya masuk akal, dan proyeknya membengkak sepertiga.',

  fungsi: `**Menetapkan apa yang dikerjakan, dan menjaganya tidak melebar tanpa keputusan.**

Terpakai di:

- **Proposal** tugas akhir dan kerja praktik — batasan masalah adalah pernyataan lingkup
- **Menghadapi permintaan tambahan** dari dosen pembimbing atau klien
- **Tugas kelompok** — menetapkan siapa mengerjakan apa dan sampai mana
- **Kerja nyata** — hampir semua proyek dimulai dengan dokumen seperti ini

Yang paling menyelamatkan: **tulis apa yang TIDAK diserahkan.**

Tanpa itu, setiap permintaan baru terasa seperti sudah termasuk sejak awal, dan menolaknya terasa seperti ingkar janji.

Dan sebab pembengkakan yang paling sering: **tidak ada yang menyimpan catatan totalnya.** Sepuluh permintaan yang masing-masing di bawah seminggu bisa menambah sepertiga waktu proyek, tanpa satu pun keputusan yang terasa memperbesarnya.`,

  feynman: {
    inti: `Bayangkan memesan rumah ke pemborong. "Rumah dua lantai" belum cukup. Yang menyelamatkan kedua pihak adalah daftar yang ditulis sebelum fondasi dicor: berapa kamar, pakai keramik apa, dan yang paling sering dilupakan, **apa yang tidak termasuk**. Pagar? Taman? Kanopi?

Tanpa daftar itu, setiap "sekalian ya, Pak" terdengar kecil. Sepuluh permintaan kecil kemudian, rumahnya molor tiga bulan dan tidak ada yang merasa salah. Itulah **scope creep**: lingkup yang membengkak sedikit demi sedikit, tanpa pernah diputuskan.

Jadi inisiasi menjawab tiga hal: apa yang dikerjakan, apa yang **tidak**, dan bagaimana permintaan baru diputuskan. Yang ketiga ini bukan untuk menolak klien. Gunanya supaya setiap tambahan punya harga dan tanggal yang disepakati.`,
    istilah: [
      { awam: 'daftar apa yang dibangun', teknis: 'pernyataan lingkup (scope statement)' },
      { awam: 'daftar yang tidak termasuk', teknis: 'out of scope / batasan proyek' },
      { awam: '"sekalian ya" yang menumpuk', teknis: 'scope creep' },
      { awam: 'surat izin mulai membangun', teknis: 'piagam proyek (project charter)' },
      { awam: 'semua orang yang punya kepentingan', teknis: 'pemangku kepentingan (stakeholder)' },
      { awam: 'formulir permintaan tambahan', teknis: 'change request' },
      { awam: 'tambahan perjanjian', teknis: 'adendum' }
    ],
    uji: [
      'Kenapa daftar "di luar lingkup" sama pentingnya dengan daftar fitur?',
      'Apa bedanya permintaan perubahan yang disetujui dengan scope creep?',
      'Kenapa perubahan yang gratis pun tetap perlu dicatat?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya piagam proyek satu halaman, kriteria yang bisa gagal, dan cara mencatat perubahan supaya harganya terlihat.`,
    alat: [
      'Satu halaman kertas atau dokumen',
      'Spreadsheet untuk catatan perubahan',
      'Satu proyek nyata'
    ],
    langkah: [
      { judul: 'Tulis piagamnya dalam satu halaman',
        isi: `Enam pertanyaan: kenapa, apa, berhasil, siapa, kapan, berapa.

Satu halaman itu batas yang disengaja. Kalau tidak muat, biasanya karena lingkupnya belum diputuskan — bukan karena halamannya terlalu kecil.` },
      { judul: 'Tulis daftar "di luar lingkup" secara tegas',
        isi: `Ini bagian yang paling sering hilang dan paling banyak menolong.

Tulis lima hal yang **tidak** akan dikerjakan, meski orang mungkin mengharapkannya. Lalu sepakati bersama sponsor **sebelum** mulai.` },
      { judul: 'Uji tiap kriteria keberhasilan',
        isi: `Untuk tiap kriteria, tanyakan satu hal: **bisakah ini dinyatakan gagal?**

Kalau tidak, ia bukan kriteria — ia harapan. Ganti dengan yang punya angka dan tenggat.` },
      { judul: 'Buat catatan perubahan dengan kolom kumulatif',
        isi: `Tiga kolom: permintaan, tambahan hari, tambahan biaya. Dan yang paling penting: **kolom kumulatif**.

Tanpa kolom itu, permintaan kesepuluh dinilai seolah-olah yang pertama.` },
      { judul: 'Sediakan anggaran perubahan sejak awal',
        isi: `Alokasikan sekian hari untuk permintaan yang belum diketahui.

Ini mengubah percakapannya sepenuhnya: bukan lagi *"boleh atau tidak"*, melainkan **"dari sisa jatah kita, ini yang paling berharga?"**

Pertanyaan kedua bisa dijawab dengan baik; yang pertama selalu dijawab "boleh".` },
      { judul: 'Hitung biaya sesungguhnya satu fitur',
        isi: `Ambil satu fitur, lalu tambahkan pengujian, dokumentasi, pelatihan, dan pemeliharaan tahunan.

Bandingkan dengan estimasi awalmu yang cuma menghitung waktu menulis kode. Selisihnya biasanya beberapa kali lipat.` },
      { judul: 'Petakan pemangku kepentingan pada dua sumbu',
        isi: `Kuasa dan minat, masing-masing tiga tingkat.

Cari kotak **kuasa rendah, minat tinggi** — biasanya staf yang memakai sistemnya harian. Mereka tidak bisa membatalkan proyek, tetapi bisa diam-diam tidak memakainya.` },
      { judul: 'Tulis kriteria selesai tiap paket kerja',
        isi: `Untuk tiap paket, jawab: *"selesai"* berarti apa — kodenya jalan, sudah teruji, atau sudah dipakai pengguna?

Sepakati bersama pihak yang akan menerimanya. Perbedaan tafsir ini baru muncul saat serah terima, ketika memperbaikinya paling mahal.` }
    ],
    cek: [
      'Piagammu memuat daftar hal yang tidak diserahkan',
      'Setiap kriteria keberhasilanmu bisa dinyatakan gagal',
      'Catatan perubahanmu punya kolom kumulatif yang muncul di setiap laporan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa scope creep tidak pernah terasa',

  konsep: `
Proyek gagal jauh lebih sering karena **salah menetapkan apa yang dikerjakan** daripada karena salah mengerjakannya. Itu sebabnya tahap inisiasi, yang terasa administratif, justru yang paling menentukan.

**Piagam proyek**

Satu dokumen pendek yang menjawab enam hal sebelum pekerjaan dimulai:

| Pertanyaan | Isinya |
|---|---|
| **Kenapa** | masalah apa yang diselesaikan, bagi siapa |
| **Apa** | hasil yang diserahkan, **dan yang tidak** |
| **Berhasil** | ukuran yang bisa diperiksa |
| **Siapa** | sponsor, manajer proyek, wewenangnya |
| **Kapan** | tonggak utama, bukan jadwal rinci |
| **Berapa** | pagu anggaran dan asumsinya |

Yang paling sering hilang bagian **"dan yang tidak diserahkan"**. Tanpa itu, setiap permintaan baru terasa seperti sudah termasuk sejak awal — dan menolaknya terasa seperti ingkar janji.

**Kriteria keberhasilan harus bisa gagal**

Ujinya satu pertanyaan: **bisakah kriteria ini dinyatakan gagal?**

- *"Sistem berjalan dengan baik"* — tidak bisa gagal, jadi bukan kriteria
- *"Pengguna merasa puas"* — puas menurut siapa, diukur bagaimana
- *"Waktu proses pengajuan turun dari 9 hari jadi 2 hari"* — bisa diukur, bisa gagal
- *"80 persen pengajuan masuk lewat sistem dalam 3 bulan"* — bisa diukur, bisa gagal

Kriteria yang tidak bisa gagal bukan kriteria. Ia **harapan**.

**Lingkup: tiga dokumen yang saling terikat**

- **pernyataan lingkup** — apa yang termasuk dan tidak
- **WBS** — pemecahannya sampai jadi paket kerja
- **kamus WBS** — arti tiap paket, dan **kapan ia dianggap selesai**

Yang ketiga sering dilewatkan, dan justru itu yang mencegah perdebatan di akhir. *"Modul laporan selesai"* berarti apa — kodenya jalan, atau sudah teruji, atau sudah dipakai pengguna?

WBS dan alat perencanaannya dibahas terpisah di **Perencanaan Sumber Daya & Anggaran** pada mata kuliah Sistem Informasi.

**Scope creep**

Pelebaran lingkup yang terjadi **tanpa keputusan sadar**.

Yang membuatnya berbahaya: ia tidak pernah datang sebagai satu permintaan besar yang bisa ditolak. Ia datang sebagai sepuluh permintaan kecil, satu per satu, selama berbulan-bulan — dan setiap satunya **memang masuk akal**.

Sepuluh permintaan yang masing-masing di bawah seminggu bisa menambah sepertiga waktu proyek. Tidak ada satu pun titik di mana seseorang memutuskan memperbesar proyeknya.

**Biaya yang tidak diminta**

Estimasi biasanya menghitung waktu menulis kode. Yang ikut datang bersamanya tidak:

- **pengujian** — kasus uji baru, dan regresi untuk yang lama
- **dokumentasi** — manual pengguna, catatan teknis
- **pelatihan** — menjelaskan ke pengguna
- **pemeliharaan** — setiap tahun, selama sistem hidup

Fitur yang diperkirakan sepuluh juta bisa menghabiskan dua sampai empat kali itu selama masa pakainya. Estimasi yang hanya menghitung kode selalu terlalu murah, dan makin terlalu murah untuk sistem yang berumur panjang.

**Pengendalian perubahan**

Lima langkah:

- permintaan **ditulis**, bukan lisan
- **dampaknya dinilai**: waktu, biaya, risiko, fitur lain yang tergeser
- **diputuskan** oleh yang berwenang mengubah pagu
- kalau disetujui, **rencana dan pagu diperbarui**
- kalau ditolak, **alasannya dicatat**

Langkah keempat yang paling sering dilewatkan. Menyetujui perubahan tanpa memperbarui jadwal dan anggaran berarti tim diminta mengerjakan lebih banyak dalam waktu yang sama — dan yang dikorbankan **mutu**.

Prosedur ini **bukan** untuk menolak perubahan. Perubahan itu wajar dan sering perlu. Prosedurnya untuk memastikan **harganya terlihat sebelum disetujui**.

**Pemangku kepentingan: kuasa dikali minat**

Petakan tiap pihak pada dua sumbu, lalu tentukan strateginya:

| | Minat rendah | Minat tinggi |
|---|---|---|
| **Kuasa tinggi** | jaga tetap puas | **kelola erat, libatkan** |
| **Kuasa rendah** | pantau saja | beri informasi rutin |

Yang paling sering diabaikan kotak **kuasa rendah, minat tinggi** — staf yang memakai sistemnya setiap hari.

Mereka tidak bisa membatalkan proyek. Tetapi mereka bisa **diam-diam tidak memakainya**, dan itu bentuk kegagalan yang tidak muncul di laporan mana pun. Sistemnya diserahkan, ditandatangani, dan tidak dipakai.

**Perubahan paling murah di awal**

Biaya mengubah keputusan naik tajam seiring tahap. Karena itu waktu yang dihabiskan memperjelas kebutuhan di awal **bukan penundaan** — ia investasi dengan pengembalian terbesar di seluruh proyek.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# SCOPE CREEP: TIDAK ADA SATU PUN YANG TERASA BESAR\n#\n#   permintaan                        hari   kumulatif\n#   Tambah satu kolom di formulir      0.5         0.5\n#   Tambah kolom lagi (3 kolom)        1.5         2.0\n#   Ubah tata letak halaman utama      2.0         4.0\n#   Tambah satu jenis laporan          4.0         8.0\n#   Ekspor ke Excel                    2.0        10.0\n#   Kirim notifikasi WhatsApp          6.0        16.0\n#   Tambah peran pengguna baru         5.0        21.0\n#   Riwayat perubahan tiap data        7.0        28.0\n#   Dasbor grafik untuk pimpinan       8.0        36.0\n#   Login lewat akun Google            4.0        40.0\n#\n# 40 hari dari proyek 120 hari = tambahan 33%.\n#\n# Tidak ada satu pun keputusan yang terasa seperti\n# memperbesar proyek.',
      penjelasan: `
Kalau scope creep begitu merusak, kenapa ia terus terjadi — bahkan pada manajer proyek yang berpengalaman dan tahu istilahnya?

Karena setiap permintaannya, **satu per satu, memang masuk akal**.

Perhatikan baris pertama: menambah satu kolom di formulir, setengah hari. Bayangkan kamu manajer proyeknya, dan kepala bagian yang akan memakai sistem ini meminta itu.

Menolaknya akan terasa **konyol**. Setengah hari. Orang ini pengguna utamanya. Hubungan baik dengannya menentukan apakah sistemnya nanti dipakai. Dan permintaannya wajar — kolom itu memang dibutuhkan.

Jadi kamu setujui. Keputusan itu **benar**.

Dua pekan kemudian, permintaan berikutnya. Satu setengah hari. Argumen yang sama berlaku, jadi keputusan yang sama diambil. Juga benar.

Dan seterusnya, sepuluh kali, selama enam bulan.

Sekarang lihat kolom kumulatifnya. **Empat puluh hari.** Dari proyek 120 hari, itu tambahan sepertiga.

Perhatikan apa yang tidak pernah terjadi: **tidak ada satu titik pun di mana seseorang memutuskan memperbesar proyek ini sepertiga.** Setiap keputusannya kecil, masuk akal, dan diambil secara terpisah.

Inilah bentuk masalahnya, dan mengenalinya adalah setengah dari penyelesaiannya.

Sekarang kenapa naluri gagal di sini. Kita membandingkan tiap permintaan dengan **ukuran proyek** — setengah hari dibanding 120 hari, jelas tidak berarti. Yang seharusnya dibandingkan adalah tiap permintaan dengan **jumlah permintaan sebelumnya**, dan jumlah itu tidak ada di depan mata siapa pun.

Dari sini muncul penyelesaiannya, dan ia bukan "menolak perubahan".

**Pertama: buat jumlahnya terlihat.** Catat setiap perubahan yang disetujui beserta biayanya, dan tampilkan **totalnya** di setiap laporan. Begitu angka kumulatif ada di depan mata, permintaan kesebelas dinilai dengan konteks yang benar.

**Kedua: setiap persetujuan memperbarui pagu.** Kalau perubahan disetujui dan jadwalnya tidak diperbarui, kamu tidak menyetujui perubahan — kamu **memindahkan biayanya ke tim** dalam bentuk kerja lembur atau mutu yang menurun. Keduanya akan tampil nanti sebagai masalah lain yang penyebabnya tidak terlihat.

**Ketiga, dan yang paling ampuh: sediakan anggaran perubahan sejak awal.** Alokasikan sekian hari untuk permintaan yang belum diketahui. Sekarang percakapannya berubah sepenuhnya: bukan lagi *"boleh atau tidak"*, melainkan **"dari sisa anggaran perubahan kita, ini yang paling berharga?"**

Perhatikan bahwa cara ketiga mengubah pertanyaan dari **ya/tidak** menjadi **pengurutan**. Dan pengurutan adalah pertanyaan yang bisa dijawab pemangku kepentingan dengan baik, sementara ya/tidak selalu mereka jawab "ya".

Ada satu hal terakhir yang jarang disebut. Scope creep bukan **selalu** buruk.

Kalau kebutuhan yang muncul di tengah jalan memang lebih berharga daripada yang direncanakan, mengerjakannya adalah keputusan yang tepat. Yang buruk bukan perubahannya — melainkan perubahan yang **harganya tidak pernah dilihat** oleh orang yang memutuskannya.
`
    }
  ],

  kode: { python: String.raw`# ============================================
# Inisiasi, lingkup, dan pemangku kepentingan
# ============================================

# --------------------------------------------
# 1. Piagam proyek: enam pertanyaan
# --------------------------------------------
print("--- piagam proyek: yang harus terjawab sebelum mulai ---")
PIAGAM = [
    ("Kenapa",   "masalah apa yang diselesaikan, bagi siapa"),
    ("Apa",      "hasil yang diserahkan, dan yang TIDAK diserahkan"),
    ("Berhasil", "ukuran yang bisa diperiksa, bukan 'sistem berjalan baik'"),
    ("Siapa",    "sponsor, manajer proyek, dan wewenangnya"),
    ("Kapan",    "tonggak utama, bukan jadwal rinci"),
    ("Berapa",   "pagu anggaran dan asumsi di baliknya"),
]
for a, b in PIAGAM:
    print("  " + a.ljust(10) + b)
print("")
print("  Yang paling sering hilang: baris kedua bagian 'yang")
print("  TIDAK diserahkan'. Tanpa itu, setiap permintaan baru")
print("  terasa seperti sudah termasuk sejak awal.")

# --------------------------------------------
# 2. Kriteria berhasil harus bisa gagal
# --------------------------------------------
print("")
print("--- kriteria keberhasilan ---")
KRITERIA = [
    ("Sistem berjalan dengan baik",
     "tidak bisa diperiksa, tidak bisa gagal"),
    ("Pengguna merasa puas",
     "puas menurut siapa, diukur bagaimana"),
    ("Waktu proses pengajuan turun dari 9 hari jadi 2 hari",
     "bisa diukur, bisa gagal"),
    ("80% pengajuan masuk lewat sistem dalam 3 bulan",
     "bisa diukur, bisa gagal"),
]
for isi, nilai in KRITERIA:
    tanda = "BAIK " if nilai.startswith("bisa") else "buruk"
    print("  " + tanda + " " + isi)
    print("        " + nilai)
print("")
print("  Ujinya satu: bisakah kriteria ini DINYATAKAN GAGAL?")
print("  Kalau tidak, ia bukan kriteria -- ia harapan.")

# --------------------------------------------
# 3. Scope creep: kenapa 'kecil' menumpuk
# --------------------------------------------
print("")
print("--- 'tambah satu kolom saja' ---")
dasar_hari = 120
dasar_biaya = 300_000_000
PERMINTAAN = [
    ("Tambah satu kolom di formulir",     0.5,  1_000_000),
    ("Tambah kolom lagi (3 kolom)",       1.5,  3_000_000),
    ("Ubah tata letak halaman utama",     2.0,  5_000_000),
    ("Tambah satu jenis laporan",         4.0, 10_000_000),
    ("Ekspor ke Excel",                   2.0,  5_000_000),
    ("Kirim notifikasi WhatsApp",         6.0, 18_000_000),
    ("Tambah peran pengguna baru",        5.0, 14_000_000),
    ("Riwayat perubahan tiap data",       7.0, 20_000_000),
    ("Dasbor grafik untuk pimpinan",      8.0, 25_000_000),
    ("Login lewat akun Google",           4.0, 12_000_000),
]
print("  " + "permintaan".ljust(34) + "hari".rjust(6)
      + "biaya".rjust(14) + "  kumulatif hari")
kum_h, kum_b = 0.0, 0
for nama, h, b in PERMINTAAN:
    kum_h += h
    kum_b += b
    print("  " + nama.ljust(34) + ("%.1f" % h).rjust(6)
          + f"{b:>14,}".replace(",", ".")
          + ("%.1f" % kum_h).rjust(17))
print("")
print("  " + "TOTAL".ljust(34) + ("%.1f" % kum_h).rjust(6)
      + f"{kum_b:>14,}".replace(",", "."))
print("")
print("  Tidak ada satu pun permintaan di atas yang terasa")
print("  besar. Tetapi jumlahnya "
      + ("%.0f%%" % (kum_h / dasar_hari * 100)) + " tambahan waktu dan "
      + ("%.0f%%" % (kum_b / dasar_biaya * 100)))
print("  tambahan biaya -- tanpa satu pun keputusan yang")
print("  terasa seperti memperbesar proyek.")
print("")
print("  Inilah scope creep. Ia tidak pernah datang sebagai")
print("  satu permintaan besar yang bisa ditolak. Ia datang")
print("  sebagai sepuluh permintaan kecil yang semuanya")
print("  masuk akal, satu per satu, selama berbulan-bulan.")

# --------------------------------------------
# 4. Yang tak terlihat: biaya lanjutannya
# --------------------------------------------
print("")
print("--- setiap fitur punya biaya yang tidak diminta ---")
IKUTAN = [
    ("Kode",         1.0, "yang dihitung di estimasi"),
    ("Pengujian",    0.4, "kasus uji baru + regresi"),
    ("Dokumentasi",  0.2, "manual pengguna, catatan teknis"),
    ("Pelatihan",    0.2, "menjelaskan ke pengguna"),
    ("Pemeliharaan", 0.5, "per tahun, selama sistem hidup"),
]
print("  " + "komponen".ljust(16) + "pengali".rjust(9) + "  keterangan")
for nama, x, ket in IKUTAN:
    print("  " + nama.ljust(16) + ("%.1f" % x).rjust(9) + "  " + ket)
sekali = sum(x for n, x, _ in IKUTAN if n != "Pemeliharaan")
print("")
print("  Biaya sekali jadi   : " + ("%.1f" % sekali)
      + " kali estimasi kodenya")
print("  Ditambah pemeliharaan 0,5 kali SETIAP TAHUN")
print("")
fitur = 10_000_000
print("  Fitur yang diperkirakan Rp "
      + f"{fitur:,}".replace(",", ".") + " sesungguhnya:")
print("    tahun pertama  : Rp "
      + f"{int(fitur * (sekali + 0.5)):,}".replace(",", "."))
print("    lima tahun     : Rp "
      + f"{int(fitur * (sekali + 0.5 * 5)):,}".replace(",", "."))
print("")
print("  Angka pengali ini kasar dan berbeda tiap organisasi.")
print("  Yang nyata BENTUKNYA: estimasi yang cuma menghitung")
print("  waktu menulis kode selalu terlalu murah, dan makin")
print("  terlalu murah untuk sistem yang berumur panjang.")

# --------------------------------------------
# 5. Pengendalian perubahan
# --------------------------------------------
print("")
print("--- prosedur pengendalian perubahan ---")
LANGKAH = [
    "Permintaan ditulis, bukan lisan",
    "Dampaknya dinilai: waktu, biaya, risiko, fitur lain",
    "Diputuskan oleh yang berwenang mengubah pagu",
    "Kalau disetujui, rencana dan pagu DIPERBARUI",
    "Kalau ditolak, alasannya dicatat",
]
for i, l in enumerate(LANGKAH, 1):
    print("  " + str(i) + ". " + l)
print("")
print("  Langkah 4 yang paling sering dilewatkan. Menyetujui")
print("  perubahan tanpa memperbarui jadwal dan anggaran")
print("  berarti timnya diminta mengerjakan lebih banyak")
print("  dalam waktu yang sama -- dan yang dikorbankan MUTU.")
print("")
print("  Prosedur ini BUKAN untuk menolak perubahan.")
print("  Perubahan itu wajar dan sering perlu. Prosedurnya")
print("  untuk memastikan harganya terlihat sebelum disetujui.")

# --------------------------------------------
# 6. Pemangku kepentingan: kuasa x minat
# --------------------------------------------
print("")
print("--- petakan pemangku kepentingan ---")
# (nama, kuasa 1-3, minat 1-3)
ORANG = [
    ("Wakil Dekan (sponsor)",       3, 2),
    ("Kepala Bagian Akademik",      3, 3),
    ("Staf yang memakai harian",    1, 3),
    ("Bagian Keuangan",             2, 1),
    ("Bagian TIK (pemelihara)",     2, 3),
    ("Mahasiswa pengguna akhir",    1, 2),
    ("Auditor internal",            2, 1),
]
def strategi(kuasa, minat):
    if kuasa >= 2 and minat >= 2:  return "kelola erat, libatkan"
    if kuasa >= 2:                 return "jaga tetap puas"
    if minat >= 2:                 return "beri informasi rutin"
    return "pantau saja"
print("  " + "pemangku".ljust(28) + "kuasa".rjust(7)
      + "minat".rjust(7) + "  strategi")
for nama, k, m in sorted(ORANG, key=lambda o: -(o[1] * 3 + o[2])):
    print("  " + nama.ljust(28) + str(k).rjust(7) + str(m).rjust(7)
          + "  " + strategi(k, m))
print("")
print("  Perhatikan baris 'staf yang memakai harian': kuasanya")
print("  RENDAH tapi minatnya TINGGI. Mereka tidak bisa")
print("  membatalkan proyek, tetapi mereka bisa DIAM-DIAM")
print("  tidak memakai sistemnya -- dan itu bentuk kegagalan")
print("  yang tidak muncul di laporan mana pun.")
print("")
print("  Kesalahan lazim: seluruh perhatian diberikan ke yang")
print("  berkuasa, dan yang berminat tinggi tapi tak berkuasa")
print("  baru didengar setelah sistemnya jadi.")

# --------------------------------------------
# 7. Lingkup yang paling murah dikendalikan
# --------------------------------------------
print("")
print("--- kapan perubahan paling murah ---")
TAHAP = [
    ("Saat menyusun kebutuhan", 1),
    ("Saat merancang",          4),
    ("Saat konstruksi",        10),
    ("Saat pengujian",         25),
    ("Setelah dipakai",        60),
]
print("  " + "perubahan diminta".ljust(26) + "biaya relatif")
for nama, x in TAHAP:
    print("  " + nama.ljust(26) + ("%3d x" % x)
          + "  " + "#" * (x // 3 + 1))
print("")
print("  Angka ini perbandingan kasar, bukan hasil pengukuran")
print("  yang berlaku di semua tempat. Yang nyata ARAHNYA.")
print("")
print("  Karena itu waktu yang dihabiskan untuk memperjelas")
print("  kebutuhan di awal BUKAN penundaan -- ia investasi")
print("  dengan pengembalian terbesar di seluruh proyek.")` },
  output: `--- piagam proyek: yang harus terjawab sebelum mulai ---
  Kenapa    masalah apa yang diselesaikan, bagi siapa
  Apa       hasil yang diserahkan, dan yang TIDAK diserahkan
  Berhasil  ukuran yang bisa diperiksa, bukan 'sistem berjalan baik'
  Siapa     sponsor, manajer proyek, dan wewenangnya
  Kapan     tonggak utama, bukan jadwal rinci
  Berapa    pagu anggaran dan asumsi di baliknya

  Yang paling sering hilang: baris kedua bagian 'yang
  TIDAK diserahkan'. Tanpa itu, setiap permintaan baru
  terasa seperti sudah termasuk sejak awal.

--- kriteria keberhasilan ---
  buruk Sistem berjalan dengan baik
        tidak bisa diperiksa, tidak bisa gagal
  buruk Pengguna merasa puas
        puas menurut siapa, diukur bagaimana
  BAIK  Waktu proses pengajuan turun dari 9 hari jadi 2 hari
        bisa diukur, bisa gagal
  BAIK  80% pengajuan masuk lewat sistem dalam 3 bulan
        bisa diukur, bisa gagal

  Ujinya satu: bisakah kriteria ini DINYATAKAN GAGAL?
  Kalau tidak, ia bukan kriteria -- ia harapan.

--- 'tambah satu kolom saja' ---
  permintaan                          hari         biaya  kumulatif hari
  Tambah satu kolom di formulir        0.5     1.000.000              0.5
  Tambah kolom lagi (3 kolom)          1.5     3.000.000              2.0
  Ubah tata letak halaman utama        2.0     5.000.000              4.0
  Tambah satu jenis laporan            4.0    10.000.000              8.0
  Ekspor ke Excel                      2.0     5.000.000             10.0
  Kirim notifikasi WhatsApp            6.0    18.000.000             16.0
  Tambah peran pengguna baru           5.0    14.000.000             21.0
  Riwayat perubahan tiap data          7.0    20.000.000             28.0
  Dasbor grafik untuk pimpinan         8.0    25.000.000             36.0
  Login lewat akun Google              4.0    12.000.000             40.0

  TOTAL                               40.0   113.000.000

  Tidak ada satu pun permintaan di atas yang terasa
  besar. Tetapi jumlahnya 33% tambahan waktu dan 38%
  tambahan biaya -- tanpa satu pun keputusan yang
  terasa seperti memperbesar proyek.

  Inilah scope creep. Ia tidak pernah datang sebagai
  satu permintaan besar yang bisa ditolak. Ia datang
  sebagai sepuluh permintaan kecil yang semuanya
  masuk akal, satu per satu, selama berbulan-bulan.

--- setiap fitur punya biaya yang tidak diminta ---
  komponen          pengali  keterangan
  Kode                  1.0  yang dihitung di estimasi
  Pengujian             0.4  kasus uji baru + regresi
  Dokumentasi           0.2  manual pengguna, catatan teknis
  Pelatihan             0.2  menjelaskan ke pengguna
  Pemeliharaan          0.5  per tahun, selama sistem hidup

  Biaya sekali jadi   : 1.8 kali estimasi kodenya
  Ditambah pemeliharaan 0,5 kali SETIAP TAHUN

  Fitur yang diperkirakan Rp 10.000.000 sesungguhnya:
    tahun pertama  : Rp 23.000.000
    lima tahun     : Rp 43.000.000

  Angka pengali ini kasar dan berbeda tiap organisasi.
  Yang nyata BENTUKNYA: estimasi yang cuma menghitung
  waktu menulis kode selalu terlalu murah, dan makin
  terlalu murah untuk sistem yang berumur panjang.

--- prosedur pengendalian perubahan ---
  1. Permintaan ditulis, bukan lisan
  2. Dampaknya dinilai: waktu, biaya, risiko, fitur lain
  3. Diputuskan oleh yang berwenang mengubah pagu
  4. Kalau disetujui, rencana dan pagu DIPERBARUI
  5. Kalau ditolak, alasannya dicatat

  Langkah 4 yang paling sering dilewatkan. Menyetujui
  perubahan tanpa memperbarui jadwal dan anggaran
  berarti timnya diminta mengerjakan lebih banyak
  dalam waktu yang sama -- dan yang dikorbankan MUTU.

  Prosedur ini BUKAN untuk menolak perubahan.
  Perubahan itu wajar dan sering perlu. Prosedurnya
  untuk memastikan harganya terlihat sebelum disetujui.

--- petakan pemangku kepentingan ---
  pemangku                      kuasa  minat  strategi
  Kepala Bagian Akademik            3      3  kelola erat, libatkan
  Wakil Dekan (sponsor)             3      2  kelola erat, libatkan
  Bagian TIK (pemelihara)           2      3  kelola erat, libatkan
  Bagian Keuangan                   2      1  jaga tetap puas
  Auditor internal                  2      1  jaga tetap puas
  Staf yang memakai harian          1      3  beri informasi rutin
  Mahasiswa pengguna akhir          1      2  beri informasi rutin

  Perhatikan baris 'staf yang memakai harian': kuasanya
  RENDAH tapi minatnya TINGGI. Mereka tidak bisa
  membatalkan proyek, tetapi mereka bisa DIAM-DIAM
  tidak memakai sistemnya -- dan itu bentuk kegagalan
  yang tidak muncul di laporan mana pun.

  Kesalahan lazim: seluruh perhatian diberikan ke yang
  berkuasa, dan yang berminat tinggi tapi tak berkuasa
  baru didengar setelah sistemnya jadi.

--- kapan perubahan paling murah ---
  perubahan diminta         biaya relatif
  Saat menyusun kebutuhan     1 x  #
  Saat merancang              4 x  ##
  Saat konstruksi            10 x  ####
  Saat pengujian             25 x  #########
  Setelah dipakai            60 x  #####################

  Angka ini perbandingan kasar, bukan hasil pengukuran
  yang berlaku di semua tempat. Yang nyata ARAHNYA.

  Karena itu waktu yang dihabiskan untuk memperjelas
  kebutuhan di awal BUKAN penundaan -- ia investasi
  dengan pengembalian terbesar di seluruh proyek.`,

  proyek: [
    {
      nama: 'Sistem Informasi Laundry (proyek MPI kelompok)',
      isi: `Proyek ini membangun aplikasi web untuk sebuah usaha laundry yang berperan sebagai **klien studi kasus**. Aplikasi, riwayat Git, dan hasil ujinya nyata; kegiatan bersama klien dan biayanya simulasi. Lingkupnya 13 modul yang dibagi ke tiga versi rilis.

Daftar **di luar lingkup** ditulis eksplisit di proposal: payment gateway, pemulihan kata sandi lewat email, ekspor laporan ke Excel, aplikasi mobile native dan pelacakan kurir, lebih dari satu cabang, migrasi riwayat transaksi lama, dan pengadaan perangkat keras outlet. Risiko yang dinilai paling tinggi justru R-01, permintaan fitur baru setelah SRS disetujui, dengan respons **hindari**: SRS dibekukan dan setiap perubahan lewat formulir.

Aturan perubahannya bertingkat. Penyesuaian kecil, paling banyak setengah hari-orang, diputuskan PM. Perubahan di dalam modul diputuskan pemilik bersama direktur. Fungsi baru di luar 13 modul masuk versi lanjutan atau perjanjian baru, dan tambahan nilai di atas 10% wajib lewat adendum. Dua permintaan yang benar-benar muncul (CR-01 mengganti label menu, CR-02 cek status cucian tanpa akun) dinilai 0 hari kerja dan Rp 0, tetapi tetap tercatat dengan tanggal dan siapa yang menyetujuinya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menulis piagam proyek tanpa menyebut apa yang TIDAK diserahkan.',
      kenapa: 'Tanpa batas yang tertulis, setiap permintaan baru terasa seperti sudah termasuk sejak awal, dan menolaknya terasa seperti ingkar janji. Perdebatannya lalu berpindah dari apa yang disepakati ke siapa yang lebih berkuasa.',
      benar: 'Tulis daftar hal yang berada di luar lingkup secara tegas, dan sepakati bersama sponsor sebelum pekerjaan dimulai.'
    },
    {
      salah: 'Menetapkan kriteria keberhasilan berupa pernyataan yang tidak bisa dinyatakan gagal.',
      kenapa: 'Kriteria seperti sistem berjalan dengan baik tidak bisa diperiksa siapa pun, sehingga keberhasilan proyek jadi soal pendapat. Di akhir proyek, pihak yang berbeda bisa sama-sama benar dengan kesimpulan yang berlawanan.',
      benar: 'Tulis kriteria dengan angka dan tenggat, lalu uji dengan bertanya apakah kriteria ini bisa dinyatakan gagal.'
    },
    {
      salah: 'Menyetujui permintaan perubahan yang kecil tanpa mencatat jumlah kumulatifnya.',
      kenapa: 'Tiap permintaan dinilai dengan membandingkannya terhadap ukuran proyek, padahal yang menentukan adalah jumlahnya terhadap semua perubahan sebelumnya. Angka kumulatif tidak ada di depan mata siapa pun, sehingga permintaan kesepuluh dinilai seolah-olah yang pertama.',
      benar: 'Catat setiap perubahan yang disetujui beserta biayanya, dan tampilkan totalnya di setiap laporan status.'
    },
    {
      salah: 'Menyetujui perubahan lingkup tanpa memperbarui jadwal dan anggaran.',
      kenapa: 'Yang terjadi bukan penambahan lingkup melainkan pemindahan biayanya ke tim, dalam bentuk kerja lembur atau mutu yang menurun. Keduanya muncul kemudian sebagai masalah lain yang penyebabnya sudah tidak terlihat.',
      benar: 'Perlakukan pemutakhiran rencana sebagai bagian yang tidak bisa dilewati dari setiap persetujuan perubahan.'
    },
    {
      salah: 'Memusatkan seluruh perhatian pada pemangku kepentingan yang paling berkuasa.',
      kenapa: 'Pihak yang kuasanya rendah tetapi minatnya tinggi, misalnya staf yang memakai sistem setiap hari, tidak bisa membatalkan proyek tetapi bisa diam-diam tidak memakainya. Kegagalan seperti ini tidak muncul di laporan mana pun: sistemnya diserahkan, ditandatangani, dan tidak dipakai.',
      benar: 'Petakan seluruh pemangku kepentingan pada dua sumbu kuasa dan minat, lalu beri kotak kuasa rendah minat tinggi jalur komunikasi tetap.'
    },
    {
      salah: 'Mengestimasi fitur hanya dari waktu menulis kodenya.',
      kenapa: 'Pengujian, dokumentasi, pelatihan, dan pemeliharaan datang bersama setiap fitur tanpa pernah diminta secara terpisah. Untuk sistem yang berumur beberapa tahun, biaya pemeliharaannya bisa melampaui biaya pembuatannya.',
      benar: 'Kalikan estimasi kodenya dengan pengali yang mencakup pengujian dan dokumentasi, lalu tambahkan pemeliharaan tahunan sesuai umur pakai yang direncanakan.'
    },
    {
      salah: 'Membuat paket kerja tanpa menetapkan kapan ia dianggap selesai.',
      kenapa: 'Tanpa definisi selesai, pernyataan modul laporan sudah selesai bisa berarti kodenya jalan, sudah teruji, atau sudah dipakai pengguna. Perbedaannya baru muncul saat serah terima, ketika memperbaikinya paling mahal.',
      benar: 'Tulis kamus WBS yang menyebut kriteria selesai tiap paket kerja, dan sepakati bersama pihak yang akan menerimanya.'
    }
  ],

  analogi: `Bayangkan kamu **membangun rumah** dengan anggaran dan tenggat yang sudah disepakati.

Rumahnya sedang dibangun. Suatu hari pemiliknya datang: *"tambah satu saklar di kamar tengah, ya."*

Satu saklar. Dua puluh ribu rupiah, setengah hari. Menolaknya akan terasa **konyol**.

Kamu setujui. Keputusanmu benar.

Pekan berikutnya: *"colokan di ruang tamu tambah dua."* Wajar. Setuju.

Lalu: *"keran taman dipindah sedikit."* Lalu: *"lampu tamannya diganti yang lebih terang."* Lalu: *"rak dapur ditambah satu tingkat."*

Sepuluh permintaan, enam bulan, semuanya kecil.

Di akhir, rumahnya **selesai tiga bulan lebih lambat** dan biayanya lebih tiga puluh persen. Pemiliknya marah.

Dan yang membuatnya sulit: **pemiliknya tidak salah.** Ia tidak pernah meminta rumah yang lebih besar. Ia meminta sepuluh hal kecil, dan tiap satunya masuk akal.

Kamu juga tidak salah. Kamu menyetujui sepuluh hal kecil, dan tiap satunya masuk akal.

**Yang salah: tidak ada yang menyimpan catatan totalnya.**

Sekarang bayangkan ada papan di depan pintu, dan setiap perubahan yang disetujui ditulis di situ beserta tambahan hari dan biayanya, **termasuk totalnya**.

Permintaan kesebelas dinilai dengan angka itu di depan mata. Percakapannya berubah dari *"boleh nggak?"* menjadi *"dari sisa jatah perubahan kita, ini yang paling penting?"*

Papan itu tidak menolak apa pun. Ia cuma **membuat harganya terlihat**.`,

  latihan: [
    'Tulis piagam proyek satu halaman untuk satu proyek nyata, lengkap dengan bagian yang tidak diserahkan.',
    'Tulis empat kriteria keberhasilan, lalu uji tiap satunya dengan pertanyaan apakah ia bisa dinyatakan gagal.',
    'Susun daftar sepuluh permintaan perubahan kecil untuk satu proyek, lalu hitung jumlah kumulatifnya terhadap ukuran proyeknya.',
    'Jelaskan kenapa setiap permintaan yang masuk akal secara terpisah bisa menghasilkan pembengkakan yang tidak pernah diputuskan siapa pun.',
    'Hitung biaya sesungguhnya satu fitur selama lima tahun dengan menyertakan pengujian, dokumentasi, pelatihan, dan pemeliharaan.',
    'Sebutkan lima langkah prosedur pengendalian perubahan, dan jelaskan akibat melewatkan langkah keempat.',
    'Petakan tujuh pemangku kepentingan satu proyek pada sumbu kuasa dan minat, lalu tentukan strategi masing-masing.',
    'Jelaskan bentuk kegagalan yang datang dari pihak berkuasa rendah tetapi berminat tinggi, dan kenapa ia tidak muncul di laporan.',
    'Tulis kamus WBS untuk tiga paket kerja, termasuk kriteria kapan tiap paket dianggap selesai.',
    'Jelaskan kenapa waktu yang dihabiskan memperjelas kebutuhan di awal bukan penundaan.'
  ],
  kunci: [
    {
      petunjuk: 'Enam pertanyaan: kenapa, apa, berhasil, siapa, kapan, berapa. Bagian "tidak diserahkan" ditulis paling teliti.',
      jawab: `**Piagam: aplikasi peminjaman ruang himpunan** (contoh, ganti dengan proyekmu)

| Bagian | Isi |
|---|---|
| **Kenapa** | Dalam satu semester ada 9 peminjaman yang bentrok, karena jadwalnya dicatat di buku dan di grup chat |
| **Diserahkan** | aplikasi web untuk mengajukan, menyetujui, dan melihat jadwal 4 ruang; panduan 2 halaman; satu kali pelatihan |
| **Tidak diserahkan** | aplikasi ponsel, pembayaran, peminjaman alat, pemindahan data lama, perawatan setelah 30 hari |
| **Berhasil** | lihat jawaban no. 2 |
| **Siapa** | sponsor: ketua himpunan; manajer proyek: Mahasiswa 1, berwenang mengatur tugas dan menolak perubahan di bawah 1 hari |
| **Kapan** | rancangan disetujui pekan 2, uji pengguna pekan 7, serah terima pekan 9 |
| **Berapa** | Rp1,5 juta, dengan asumsi peladennya memakai paket gratis |

Baris "tidak diserahkan" memuat hal yang **paling mungkin diminta nanti**. Menulis "tidak membuat roket" tidak ada gunanya.`
    },
    {
      petunjuk: 'Untuk setiap kriteria, bayangkan rapat di akhir proyek. Apakah ada angka yang membuatmu harus berkata "gagal"?',
      jawab: `| Kriteria | Kapan dinyatakan gagal? |
|---|---|
| Tidak ada dua peminjaman yang disetujui di ruang dan jam yang sama selama 2 bulan pertama | ada satu saja yang bentrok |
| 80% peminjaman masuk lewat aplikasi pada bulan kedua | di bawah 80%, dihitung dari buku penjaga ruang |
| Pengajuan dijawab dalam 1 hari kerja untuk 9 dari 10 pengajuan | lebih dari 1 dari 10 terlambat |
| Pengurus baru bisa mengajukan tanpa bantuan dalam 3 menit | lebih dari 1 dari 5 orang yang dicoba gagal |

Keempatnya bisa gagal, dan sumber angkanya disebutkan. Bandingkan dengan "aplikasi mudah dipakai": tidak ada kejadian apa pun yang bisa membuktikannya salah.`
    },
    {
      petunjuk: 'Tulis hari dan biaya setiap permintaan, lalu jumlahkan berjalan. Bagi dengan ukuran proyek awalnya.',
      bahasa: 'python',
      kode: `PROYEK = 45     # hari kerja
MINTA = [("warna status dibedakan", 0.5), ("kolom nomor telepon", 0.5), ("unduh jadwal ke CSV", 1.5), ("pengingat sehari sebelumnya", 2),
         ("foto ruang", 1), ("riwayat perubahan", 2.5), ("ruang kelima", 0.5), ("peran bendahara", 2), ("cetak surat izin", 2.5), ("tampilan kalender", 3)]
jumlah = 0
for i, (nama, hari) in enumerate(MINTA, 1):
    jumlah += hari
    print(f"{i:>2} {nama:<29}{hari:>4} hari ({100 * hari / PROYEK:4.1f}%)   kumulatif {jumlah:>4} hari = {100 * jumlah / PROYEK:4.1f}%")
print("yang terbesar hanya", max(h for _, h in MINTA), "hari")`,
      keluaran: ` 1 warna status dibedakan        0.5 hari ( 1.1%)   kumulatif  0.5 hari =  1.1%
 2 kolom nomor telepon           0.5 hari ( 1.1%)   kumulatif  1.0 hari =  2.2%
 3 unduh jadwal ke CSV           1.5 hari ( 3.3%)   kumulatif  2.5 hari =  5.6%
 4 pengingat sehari sebelumnya     2 hari ( 4.4%)   kumulatif  4.5 hari = 10.0%
 5 foto ruang                      1 hari ( 2.2%)   kumulatif  5.5 hari = 12.2%
 6 riwayat perubahan             2.5 hari ( 5.6%)   kumulatif  8.0 hari = 17.8%
 7 ruang kelima                  0.5 hari ( 1.1%)   kumulatif  8.5 hari = 18.9%
 8 peran bendahara                 2 hari ( 4.4%)   kumulatif 10.5 hari = 23.3%
 9 cetak surat izin              2.5 hari ( 5.6%)   kumulatif 13.0 hari = 28.9%
10 tampilan kalender               3 hari ( 6.7%)   kumulatif 16.0 hari = 35.6%
yang terbesar hanya 3 hari`,
      catatan: `Permintaan terbesar hanya 3 hari, jadi tidak ada satu pun yang terasa pantas ditolak. Jumlahnya **lebih dari sepertiga** proyek.

Sengaja ditulis kolom kumulatifnya. Tanpa kolom itu, daftar ini terlihat tidak berbahaya.`
    },
    {
      petunjuk: 'Pertanyaan yang dijawab setiap kali adalah "apakah ini masuk akal?". Pertanyaan apa yang tidak pernah diajukan?',
      jawab: `Setiap permintaan dinilai **sendirian**, dan jawabannya memang "ya, cuma setengah hari". Tidak ada yang menanyakan "apakah kita mau proyeknya menjadi 36% lebih besar?".

- **Orangnya bisa berbeda-beda.** Permintaan pertama disetujui programmer, yang kedua ketua, yang ketiga lewat chat. Tidak ada yang melihat jumlahnya.
- **Pembandingnya salah.** Yang dibandingkan adalah permintaan ini dengan permintaan sebelumnya, bukan dengan rencana awal.
- **Menolak terasa kejam.** "Kemarin permintaan dia diterima, kok punya saya tidak?"

**Obatnya bukan menolak semuanya**, melainkan membuat jumlahnya terlihat: satu daftar, satu orang yang memutuskan, dan kolom kumulatif yang dibaca setiap kali.`
    },
    {
      petunjuk: 'Biaya sekali bayar ditambah biaya per tahun dikali lima.',
      bahasa: 'python',
      kode: `rp = lambda x: "Rp" + f"{x:,.0f}".replace(",", ".")
KODE = 10_000_000
SEKALI = {"menulis kode": KODE, "pengujian": 0.40 * KODE, "dokumentasi": 0.10 * KODE, "pelatihan": 0.15 * KODE}
PER_TAHUN = 0.20 * KODE          # perbaikan, penyesuaian, pertanyaan pengguna
for nama, b in SEKALI.items():
    print(f"{nama:<14}{rp(b):>13}")
jumlah = sum(SEKALI.values())
for tahun in range(6):
    total = jumlah + tahun * PER_TAHUN
    print(f"setelah {tahun} tahun {rp(total):>13} = {total / KODE:.2f} kali harga kodenya")`,
      keluaran: `menulis kode   Rp10.000.000
pengujian       Rp4.000.000
dokumentasi     Rp1.000.000
pelatihan       Rp1.500.000
setelah 0 tahun  Rp16.500.000 = 1.65 kali harga kodenya
setelah 1 tahun  Rp18.500.000 = 1.85 kali harga kodenya
setelah 2 tahun  Rp20.500.000 = 2.05 kali harga kodenya
setelah 3 tahun  Rp22.500.000 = 2.25 kali harga kodenya
setelah 4 tahun  Rp24.500.000 = 2.45 kali harga kodenya
setelah 5 tahun  Rp26.500.000 = 2.65 kali harga kodenya`,
      catatan: `Persentasenya **contoh**. Ganti dengan catatan proyekmu, lalu lihat apakah kesimpulannya masih sama.

Pada hitungan ini, setelah lima tahun fiturnya menghabiskan lebih dari dua setengah kali perkiraan awalnya, dan pemeliharaannya saja sudah sama dengan harga membuatnya.

**Akibatnya untuk keputusan:** fitur yang jarang dipakai bukan "gratis karena sudah jadi". Ia terus ditagih setiap tahun.`
    },
    {
      petunjuk: 'Tulis, nilai dampaknya, putuskan, perbarui, catat. Apa yang terjadi kalau disetujui tetapi rencananya tidak diubah?',
      jawab: `1. Permintaannya **ditulis**.
2. **Dampaknya dinilai**: waktu, biaya, risiko, dan fitur lain yang tergeser.
3. **Diputuskan** oleh yang berwenang.
4. Kalau disetujui, **jadwal dan anggaran diperbarui**.
5. Kalau ditolak, **alasannya dicatat**.

**Kalau langkah keempat dilewatkan:** pekerjaannya bertambah, tetapi tanggal dan uangnya tetap. Selisihnya harus diambil dari suatu tempat, dan biasanya dari mutu: ujinya dipotong, atau orangnya lembur.

Laporannya juga menjadi salah. Tim terlihat "terlambat 6 hari", padahal mereka mengerjakan 6 hari pekerjaan tambahan yang sudah disetujui. Yang disalahkan akhirnya timnya, bukan keputusannya.`
    },
    {
      petunjuk: 'Siapa yang bisa menghentikan proyeknya? Siapa yang hidupnya berubah karenanya?',
      jawab: `| Pihak | Kuasa | Minat | Strategi |
|---|---|---|---|
| Ketua himpunan (sponsor) | tinggi | tinggi | libatkan setiap keputusan penting |
| Dosen pembina | tinggi | rendah | jaga tetap puas, satu ringkasan per bulan |
| Bagian perlengkapan fakultas | tinggi | rendah | minta persetujuan aturannya di awal |
| Penjaga ruang | rendah | **tinggi** | ajak mencoba sejak rancangan |
| Pengurus divisi | rendah | tinggi | kabari rutin, ajak uji pengguna |
| Anggota biasa | rendah | rendah | satu pengumuman saat dipakai |
| Himpunan jurusan lain | rendah | rendah | pantau saja |

Letaknya bisa berubah. Dosen pembina yang minatnya rendah bisa mendadak sangat berminat setelah ada satu acara yang bentrok.`
    },
    {
      petunjuk: 'Mereka tidak bisa membatalkan proyeknya. Apa yang bisa mereka lakukan setiap hari?',
      jawab: `**Bentuknya: diam-diam tidak dipakai.** Penjaga ruang tetap mencatat di buku karena lebih cepat, lalu mengisi aplikasinya seminggu sekali, atau tidak sama sekali. Aplikasinya menunjukkan ruang kosong, padahal sedang dipakai. Setelah dua kali tertipu, orang lain pun berhenti percaya.

**Kenapa tidak muncul di laporan:**

- laporan proyek berhenti di serah terima, dan yang ini terjadi **setelahnya**
- semua butir di daftar serah terima memang selesai
- tidak ada yang mengeluh, sebab orang yang punya cara lain tidak perlu mengeluh
- yang membaca laporan bukan orang yang memakainya

**Cara membuatnya terlihat:** ukur pemakaiannya, bukan penyerahannya. Bandingkan jumlah peminjaman di aplikasi dengan jumlah di buku penjaga.`
    },
    {
      petunjuk: 'Untuk setiap paket: apa isinya, apa yang tidak termasuk, dan bukti apa yang menunjukkan ia selesai.',
      jawab: `| Paket | Isi | Tidak termasuk | Selesai apabila |
|---|---|---|---|
| **3.2 Pengajuan** | formulir, penyimpanan, daftar pengajuan sendiri | persetujuan, notifikasi | 8 kasus uji lulus; pengajuan muncul di akun pengurus; kodenya sudah ditinjau satu orang lain |
| **3.3 Cek bentrok** | menolak jadwal yang bertumpuk, menampilkan jadwal yang menghalangi | usulan jam lain | 6 kasus batas lulus, termasuk "selesai 12.00 lalu mulai 12.00"; dua pengajuan bersamaan hanya lolos satu |
| **5.2 Pelatihan** | satu sesi 60 menit, panduan 2 halaman | pelatihan ulang | penjaga ruang dan 3 pengurus berhasil mengajukan sendiri; panduannya sudah dikirim |

Perhatikan bahwa "selesai" selalu berupa sesuatu yang bisa **ditunjukkan**. "Kodenya sudah ditulis" tidak muncul di kolom itu.`
    },
    {
      petunjuk: 'Bandingkan biaya mengubah satu kalimat dengan biaya mengubah kode, data, dan kebiasaan orang.',
      jawab: `Karena biaya memperbaiki kekeliruan naik di setiap tahap berikutnya:

| Ketahuan saat | Yang harus diubah |
|---|---|
| wawancara | satu kalimat |
| perancangan | kalimat dan gambarnya |
| pembuatan | ditambah kode dan ujinya |
| setelah dipakai | ditambah data yang sudah masuk, panduan, dan kebiasaan pengguna |

Dua hari tambahan di awal **menggantikan** pekerjaan yang jauh lebih besar di belakang. Penundaan yang sebenarnya adalah membangun hal yang salah dengan cepat.

**Batasnya:** memperjelas ada titik cukupnya. Kalau tiga pertemuan terakhir tidak mengubah apa pun, mulailah membangun. Sebagian pertanyaan hanya bisa dijawab setelah orang melihat sesuatu yang bisa dicoba.`
    }
  ]
});


TOPICS.push({
  id: 'mpi-jadwal',
  judul: 'Jadwal, Jalur Kritis & PERT',
  kategori: 'mpi',
  tag: ['CPM', 'jalur kritis', 'float', 'crashing', 'PERT', 'estimasi tiga titik'],
  ringkas: 'Jadwal resmi 49 hari, dan peluang menepatinya cuma 11 persen.',

  fungsi: `**Mengetahui kegiatan mana yang menentukan tanggal selesai, dan mana yang tidak.**

Terpakai di:

- **Menyusun jadwal** tugas akhir atau proyek
- **Menjawab permintaan** percepatan tanpa menjanjikan yang mustahil
- **Menentukan urutan** pekerjaan tim
- **Bab metodologi** — jadwal penelitian hampir selalu diminta

Yang paling sering sia-sia: **mempercepat kegiatan yang float-nya besar.**

Kegiatan dengan kelonggaran 26 hari boleh terlambat tanpa akibat apa pun. Menekan timnya untuk mempercepat itu menghasilkan **nol hari**.

Dan kaidah yang menyelamatkan reputasi: **jangan menjumlahkan durasi paling mungkin.** Sebarannya melenceng ke kanan, sehingga jadwal yang disusun begitu punya peluang ditepati jauh di bawah separuh — pada contoh di topik ini, 11 persen.`,

  feynman: {
    inti: `Bayangkan memasak untuk acara keluarga. Nasi, rendang, dan sambal bisa dimasak bersamaan, tetapi rendang butuh empat jam, jadi rendanglah yang menentukan jam makan. Menyelesaikan sambal lebih cepat tidak membuat makan siangnya maju semenit pun.

Rangkaian pekerjaan terpanjang seperti rendang itu disebut **jalur kritis**. Telat sehari di jalur itu, acaranya telat sehari. Pekerjaan di luar jalur kritis punya **float**, waktu longgar yang boleh dipakai tanpa menggeser tanggal akhir.

**PERT** menambahkan kejujuran soal ketidakpastian: setiap durasi ditebak tiga kali (paling cepat, paling mungkin, paling lambat), lalu dihitung peluang jadwalnya tercapai. Jadwal yang hanya ditulis dari tebakan "paling mungkin" biasanya hanya punya peluang kecil untuk ditepati.`,
    istilah: [
      { awam: 'rangkaian yang menentukan jam makan', teknis: 'jalur kritis (critical path)' },
      { awam: 'waktu longgar', teknis: 'float / slack (TF = LF − EF)' },
      { awam: 'paling cepat bisa mulai dan selesai', teknis: 'ES dan EF (forward pass)' },
      { awam: 'paling lambat boleh mulai dan selesai', teknis: 'LS dan LF (backward pass)' },
      { awam: 'tiga tebakan durasi', teknis: 'PERT: optimistis, paling mungkin, pesimistis' },
      { awam: 'titik pemeriksaan penting', teknis: 'milestone' },
      { awam: 'jumlah orang yang terbatas', teknis: 'batasan sumber daya (resource constraint)' }
    ],
    uji: [
      'Kenapa mempercepat pekerjaan di luar jalur kritis tidak memajukan tanggal selesai?',
      'Kenapa float sebuah aktivitas bisa hilang begitu jumlah orangnya dibatasi?',
      'Kenapa jadwal yang disusun dari durasi "paling mungkin" sering meleset?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menghitung jalur kritis dengan tangan dan dengan kode, dan menjanjikan tanggal beserta peluangnya.`,
    alat: [
      'Kertas untuk menggambar jaringan',
      'Python 3',
      'Daftar kegiatan proyekmu sendiri'
    ],
    langkah: [
      { judul: 'Daftar kegiatan beserta pendahulunya',
        isi: `Untuk tiap kegiatan: durasinya, dan kegiatan mana yang **harus selesai lebih dulu**.

Kolom pendahulu inilah yang membuatnya jaringan, bukan daftar. Salah di sini membuat semua perhitungan setelahnya salah.` },
      { judul: 'Kerjakan lintasan maju dengan tangan sekali',
        isi: `- \`ES = EF terbesar dari para pendahulu\`
- \`EF = ES + durasi\`

Kerjakan urut dari kegiatan tanpa pendahulu. EF terbesar di akhir adalah durasi proyekmu.` },
      { judul: 'Kerjakan lintasan mundur',
        isi: `Mulai dari akhir, dengan LF kegiatan terakhir = durasi proyek.

- \`LF = LS terkecil dari para penerus\`
- \`LS = LF - durasi\`

Perhatikan **terkecil**, bukan terbesar. Ini yang paling sering tertukar.` },
      { judul: 'Hitung float dan temukan jalur kritisnya',
        isi: `- \`float = LS - ES\`

Kegiatan berfloat nol membentuk jalur kritis. Periksa: jumlah durasinya harus **sama** dengan durasi proyek. Kalau tidak, ada kekeliruan hitung.` },
      { judul: 'Buktikan float itu nyata',
        isi: `Untuk tiap kegiatan, percepat 3 hari lalu hitung ulang durasi proyeknya.

Kegiatan berfloat besar memberi **nol** penghematan. Melihatnya sendiri membuat kata "float" berhenti jadi istilah hafalan.` },
      { judul: 'Pangkas satu kegiatan kritis terus-menerus',
        isi: `Kurangi durasinya sedikit demi sedikit dan cetak jalur kritisnya tiap kali.

Pada satu titik, jalurnya **berpindah** dan pemangkasan selanjutnya tidak berguna. Ini kesalahan mahal yang lazim: tim terus dipaksa mempercepat kegiatan yang sudah berhenti jadi penentu.` },
      { judul: 'Lakukan crashing dengan aturan termurah',
        isi: `Untuk tiap kegiatan, tetapkan maksimal hari yang bisa dipangkas dan biaya per harinya.

Lalu pangkas satu hari sekaligus: selalu dari jalur kritis, selalu yang termurah, dan **hitung ulang jalur kritisnya setiap kali**.` },
      { judul: 'Buat estimasi tiga titik',
        isi: `Untuk tiap kegiatan kritis, minta tiga angka: optimis, paling mungkin, pesimis.

- \`te = (o + 4m + p) / 6\`
- \`ragam = ((p - o) / 6)^2\`

Jumlahkan \`te\` dan ragamnya sepanjang jalur kritis.` },
      { judul: 'Hitung peluang selesai pada beberapa tanggal',
        isi: `Dengan \`te\` dan simpangan bakunya, hitung peluang selesai pada lima tanggal berbeda.

Perhatikan peluang jadwal "resmi" yang disusun dari nilai paling mungkin. Angkanya biasanya jauh di bawah separuh.` },
      { judul: 'Cari kegiatan dengan ragam terbesar',
        isi: `Bukan yang paling panjang — yang **rentangnya paling lebar**.

Persempit rentangnya dengan purwarupa atau uji coba kecil lebih awal. Itu tidak memperpendek jadwalnya; ia membuat janjinya **bisa dipegang**.` }
    ],
    cek: [
      'Jumlah durasi jalur kritismu sama dengan durasi proyeknya',
      `Kamu sudah melihat sendiri jalur kritis berpindah saat satu kegiatan dipangkas cukup banyak`,
      'Janji tanggalmu disertai tingkat keyakinan, bukan angka tunggal'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa jadwal lebih sering terlambat daripada cepat',

  konsep: `
Sebuah proyek bukan daftar pekerjaan berurutan. Ia **jaringan**: sebagian kegiatan harus menunggu yang lain, sebagian bisa berjalan bersamaan. Bentuk jaringan itulah yang menentukan berapa lama proyeknya, bukan jumlah pekerjaannya.

**Critical Path Method**

Dari daftar kegiatan beserta durasi dan pendahulunya, empat angka dihitung untuk tiap kegiatan:

- **ES** — paling awal bisa mulai
- **EF** — paling awal bisa selesai
- **LS** — paling lambat boleh mulai
- **LF** — paling lambat boleh selesai

Dua lintasan:

- **maju** — dari awal, \`ES = EF terbesar dari para pendahulu\`, lalu \`EF = ES + durasi\`
- **mundur** — dari akhir, \`LF = LS terkecil dari para penerus\`, lalu \`LS = LF - durasi\`

**Float** = \`LS - ES\`. Ia berapa lama kegiatan itu boleh terlambat **tanpa memperlambat proyek**.

**Jalur kritis** adalah rangkaian kegiatan yang float-nya nol. Panjangnya sama dengan durasi proyek, dan setiap kegiatan di dalamnya, kalau terlambat sehari, **memperlambat proyek sehari**.

**Apa yang diberikan float**

Ini kegunaan CPM yang paling langsung dan paling sering dilewatkan.

Kegiatan yang float-nya besar boleh terlambat, boleh dipindah, boleh diberi orang yang lebih sedikit. Mempercepatnya **tidak memberi penghematan apa pun**.

Kalau pelatihan pengguna punya float 26 hari, memaksa timnya menyelesaikannya lebih cepat adalah tekanan yang **tidak menghasilkan apa-apa**.

**Crashing: memperpendek dengan biaya**

Kalau proyek harus lebih cepat, ada dua cara: **crashing** (menambah sumber daya) dan **fast tracking** (menjalankan kegiatan yang tadinya berurutan secara bersamaan — lebih murah, tetapi menambah risiko pengerjaan ulang).

Aturan crashing:

- pangkas hanya dari **jalur kritis**
- pilih yang **termurah per hari**
- setelah setiap pemangkasan, **hitung ulang jalur kritisnya**

Langkah ketiga yang paling sering dilanggar. Jalur kritis **berpindah**: setelah satu kegiatan dipangkas cukup banyak, jalur lain menjadi penentu, dan meneruskan pemangkasan di jalur lama **sia-sia sepenuhnya**.

**Estimasi tiga titik**

Durasi bukan satu angka. PERT memintanya tiga:

- **o** — optimis
- **m** — paling mungkin
- **p** — pesimis

\`te = (o + 4m + p) / 6\` dan \`ragam = ((p - o) / 6)^2\`

Durasi harapan jalur kritis adalah jumlah \`te\`-nya; ragamnya jumlah ragam. Simpangan bakunya akar dari itu.

**Kenapa proyek lebih sering terlambat**

Karena sebarannya **melenceng ke kanan**. Yang bisa membuat lebih cepat sedikit; yang bisa membuat terlambat banyak.

Kalau estimasi paling mungkin 15 hari, optimisnya mungkin 11 — hemat 4. Tetapi pesimisnya 25 — molor 10. Ketimpangan itu berlaku di hampir setiap kegiatan, dan **menumpuk** di sepanjang jalur kritis.

Akibatnya: jadwal yang disusun dari durasi **paling mungkin** punya peluang ditepati jauh di bawah lima puluh persen. Bukan karena timnya lambat, melainkan karena angka yang dipakai memang bukan angka yang setengah kemungkinannya tercapai.

**Menjanjikan tanggal dengan peluang yang disebut**

Dari \`te\` dan simpangan bakunya, peluang selesai pada tanggal apa pun bisa dihitung. Yang berguna dari ini: kamu bisa berjanji dengan **tingkat keyakinan yang dinyatakan**.

Bukan *"selesai 49 hari"*, melainkan *"85 persen kemungkinan selesai dalam 60 hari"*. Yang kedua bisa dipertanggungjawabkan; yang pertama tidak.

**Batasnya**

CPM mengandaikan durasi kegiatan **saling bebas**, dan itu sering tidak benar — kalau timnya kelelahan, semua kegiatan melambat bersamaan. PERT juga hanya melihat **satu** jalur kritis, padahal jalur lain yang hampir kritis bisa menjadi penentu kalau kebetulan melambat.

Untuk proyek yang jalurnya banyak dan berdekatan panjangnya, simulasi lebih tepat daripada rumus PERT.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# JADWAL "RESMI" 49 HARI, PELUANGNYA 11%\n#\n# Estimasi tiga titik di sepanjang jalur kritis:\n#\n#   id   opt  mungkin   pes   harapan   ragam\n#    A     7       10    19     11.00    4.00\n#    B     6        8    16      9.00    2.78\n#    D    11       15    25     16.00    5.44\n#    F     3        5    13      6.00    2.78\n#    G     5        8    17      9.00    4.00\n#    J     2        3     7      3.50    0.69\n#\n# Jumlah "paling mungkin" : 49 hari\n# Jumlah "harapan"        : 54.5 hari\n# Simpangan baku          : 4.44 hari\n#\n# P(selesai <= 49) = 11%\n# P(selesai <= 60) = 85%\n#\n# Sebarannya MELENCENG: optimis hemat sedikit,\n# pesimis molor banyak.',
      penjelasan: `
Kenapa proyek hampir selalu terlambat, dan hampir tidak pernah lebih cepat? Jawabannya bukan tentang kemampuan tim. Ia sudah ada di dalam **angka estimasinya sendiri**, sebelum satu hari pun dikerjakan.

Lihat kegiatan D: konstruksi modul inti. Optimis 11 hari, paling mungkin 15, pesimis 25.

Sekarang ukur **jaraknya dari nilai tengah**:

- ke sisi optimis: \`15 - 11 = 4\` hari
- ke sisi pesimis: \`25 - 15 = 10\` hari

Tidak setangkup. Sisi buruknya **dua setengah kali lebih jauh**.

Dan ketimpangan itu bukan kebetulan pada kegiatan ini — ia berlaku di hampir semua pekerjaan. Alasannya bisa dipikirkan sampai tuntas.

Ada **batas** seberapa cepat pekerjaan bisa selesai. Kode harus ditulis, diperiksa, dijalankan. Kalau semuanya berjalan sempurna, kamu hemat beberapa hari — dan itu **plafonnya**.

Tetapi **tidak ada batas** seberapa lambat. Satu orang sakit. Kebutuhannya ternyata dipahami berbeda. Pustaka yang dipakai punya bug. Integrasinya lebih sulit. Data lamanya kotor. Semuanya bisa terjadi, dan **bisa terjadi bersamaan**.

Peluang terbaik terbatas. Peluang terburuk tidak. Itulah bentuk sebaran yang **melenceng ke kanan**.

Sekarang lihat apa yang terjadi ketika ketimpangan ini menumpuk sepanjang jalur.

Jumlah durasi **paling mungkin** memberi **49 hari** — dan angka inilah yang biasanya masuk ke dokumen resmi, karena ia yang terasa paling wajar.

Tetapi jumlah durasi **harapan** memberi **54,5 hari**. Selisihnya 5,5 hari, dan selisih itu datang seluruhnya dari kelencengan tadi.

Sekarang hitung peluangnya. Dengan simpangan baku 4,44 hari, target 49 hari berada **1,24 simpangan baku di bawah** nilai harapan. Peluang mencapainya: **11 persen**.

Jadwal resmi yang disusun dengan niat baik, dari angka yang paling wajar, ternyata punya peluang sekitar satu dari sembilan untuk ditepati.

Dan perhatikan: **tidak ada yang berbuat salah** untuk menghasilkan angka itu. Tidak ada yang terlalu optimis, tidak ada yang malas. Yang terjadi cuma satu — nilai "paling mungkin" dijumlahkan seolah-olah ia nilai tengah, padahal ia bukan.

Dari sini muncul tiga hal yang bisa langsung dipakai.

**Pertama, jangan menjumlahkan nilai paling mungkin.** Hitung \`te\` untuk tiap kegiatan lebih dulu, baru dijumlahkan. Perbedaannya bukan tipis.

**Kedua, sebutkan tingkat keyakinan bersama tanggalnya.** Bukan *"selesai 49 hari"*, melainkan *"85 persen kemungkinan selesai dalam 60 hari"*. Yang pertama akan diingat sebagai janji dan dilanggar; yang kedua bisa dipertanggungjawabkan, dan menunjukkan kamu tahu apa yang kamu tidak tahu.

**Ketiga, dan yang paling sering terlewat: rentang pesimis-optimis yang LEBAR adalah informasi.** Ragamnya \`((p-o)/6)^2\`, jadi kegiatan yang rentangnya lebar menyumbang ketidakpastian paling banyak.

Lihat kolom ragam: D menyumbang 5,44 — paling besar. Kalau kamu ingin jadwalnya lebih bisa diandalkan, yang paling berhasil bukan mempercepat kegiatan **terpanjang**, melainkan **mengurangi ketidakpastian** kegiatan yang rentangnya paling lebar.

Caranya: purwarupa, uji coba kecil, atau riset teknis lebih awal. Semuanya tidak memperpendek jadwalnya — mereka **mempersempit rentangnya**, dan itu yang membuat janjinya bisa dipegang.

Satu peringatan terakhir. Perhitungan ini hanya melihat **satu** jalur kritis. Kalau ada jalur lain yang panjangnya berdekatan, ia bisa menjadi penentu kalau kebetulan melambat — dan itu membuat durasi nyatanya **lebih buruk** daripada yang dihitung PERT, bukan lebih baik. Untuk proyek dengan banyak jalur berdekatan, jalankan simulasi.
`
    }
  ],

  kode: { python: String.raw`# ============================================
# Jalur kritis (CPM) & estimasi tiga titik (PERT)
# ============================================
import math

# --------------------------------------------
# 1. Jaringan kegiatan satu proyek SI
# --------------------------------------------
# id: (nama, durasi hari, daftar pendahulu)
KEGIATAN = {
    "A": ("Analisis kebutuhan",     10, []),
    "B": ("Rancang basis data",      8, ["A"]),
    "C": ("Rancang antarmuka",       6, ["A"]),
    "D": ("Konstruksi modul inti",  15, ["B"]),
    "E": ("Konstruksi antarmuka",   12, ["C"]),
    "F": ("Integrasi",               5, ["D", "E"]),
    "G": ("Pengujian sistem",        8, ["F"]),
    "H": ("Pelatihan pengguna",      4, ["C"]),
    "I": ("Migrasi data",            6, ["B"]),
    "J": ("Penerapan",               3, ["G", "H", "I"]),
}

def penerus(keg):
    """Siapa yang menunggu kegiatan ini selesai."""
    hasil = {k: [] for k in keg}
    for k, (_, _, pre) in keg.items():
        for p in pre:
            hasil[p].append(k)
    return hasil

def urut_topologis(keg):
    sisa = {k: set(v[2]) for k, v in keg.items()}
    keluar = []
    while sisa:
        siap = sorted(k for k, p in sisa.items() if not p)
        if not siap:
            raise ValueError("ada lingkaran ketergantungan")
        for k in siap:
            keluar.append(k)
            del sisa[k]
        for p in sisa.values():
            p -= set(siap)
    return keluar

def cpm(keg):
    urut = urut_topologis(keg)
    nxt = penerus(keg)
    ES, EF = {}, {}
    for k in urut:                       # maju
        _, d, pre = keg[k]
        ES[k] = max((EF[p] for p in pre), default=0)
        EF[k] = ES[k] + d
    durasi = max(EF.values())
    LS, LF = {}, {}
    for k in reversed(urut):             # mundur
        _, d, _ = keg[k]
        LF[k] = min((LS[s] for s in nxt[k]), default=durasi)
        LS[k] = LF[k] - d
    float_ = {k: LS[k] - ES[k] for k in keg}
    return durasi, ES, EF, LS, LF, float_

durasi, ES, EF, LS, LF, FL = cpm(KEGIATAN)

print("--- jaringan kegiatan ---")
print("  " + "id".ljust(4) + "kegiatan".ljust(24) + "durasi".rjust(7)
      + "  pendahulu")
for k in sorted(KEGIATAN):
    nama, d, pre = KEGIATAN[k]
    print("  " + k.ljust(4) + nama.ljust(24) + str(d).rjust(7)
          + "  " + (", ".join(pre) if pre else "-"))

print("")
print("--- lintasan maju & mundur ---")
print("  " + "id".ljust(4) + "ES".rjust(5) + "EF".rjust(5)
      + "LS".rjust(6) + "LF".rjust(5) + "float".rjust(8) + "  status")
for k in sorted(KEGIATAN):
    kritis = "KRITIS" if FL[k] == 0 else ""
    print("  " + k.ljust(4) + str(ES[k]).rjust(5) + str(EF[k]).rjust(5)
          + str(LS[k]).rjust(6) + str(LF[k]).rjust(5)
          + str(FL[k]).rjust(8) + "  " + kritis)

jalur = [k for k in urut_topologis(KEGIATAN) if FL[k] == 0]
print("")
print("  durasi proyek : " + str(durasi) + " hari")
print("  jalur kritis  : " + " -> ".join(jalur))
print("  jumlah durasi : "
      + " + ".join(str(KEGIATAN[k][1]) for k in jalur)
      + " = " + str(sum(KEGIATAN[k][1] for k in jalur)))

# --------------------------------------------
# 2. Float memberi tahu apa yang boleh terlambat
# --------------------------------------------
print("")
print("--- apa arti float ---")
for k in sorted(KEGIATAN, key=lambda x: -FL[x])[:4]:
    nama = KEGIATAN[k][0]
    if FL[k] == 0:
        print("  " + k + " " + nama.ljust(24)
              + "terlambat 1 hari -> PROYEK ikut terlambat")
    else:
        print("  " + k + " " + nama.ljust(24)
              + "boleh terlambat " + str(FL[k]) + " hari tanpa akibat")

# --------------------------------------------
# 3. Mempercepat kegiatan yang salah = tidak berguna
# --------------------------------------------
print("")
print("--- percepat satu kegiatan 3 hari, apa akibatnya? ---")
print("  " + "id".ljust(4) + "kegiatan".ljust(24)
      + "durasi baru".rjust(13) + "hemat".rjust(8))
for k in sorted(KEGIATAN):
    coba = dict(KEGIATAN)
    nama, d, pre = coba[k]
    coba[k] = (nama, max(1, d - 3), pre)
    baru = cpm(coba)[0]
    print("  " + k.ljust(4) + nama.ljust(24)
          + str(baru).rjust(13) + str(durasi - baru).rjust(8))
print("")
print("  Kegiatan yang float-nya besar TIDAK memberi penghematan")
print("  apa pun. Mempercepat pelatihan pengguna 3 hari sama")
print("  sekali tidak memperpendek proyek -- ia sudah punya")
print("  banyak kelonggaran.")
print("")
print("  J cuma hemat 2 hari karena durasinya sendiri 3 hari --")
print("  ia tidak bisa dipangkas 3 hari penuh.")

# --------------------------------------------
# 3b. Hasil pemangkasan MENURUN, karena jalurnya berpindah
# --------------------------------------------
print("")
print("--- pangkas D terus-menerus, lihat hematnya berhenti ---")
print("  " + "durasi D".rjust(9) + "durasi proyek".rjust(15)
      + "hemat".rjust(8) + "  jalur kritis")
for baru_d in (15, 13, 11, 9, 7, 5):
    coba = dict(KEGIATAN)
    nama, _, pre = coba["D"]
    coba["D"] = (nama, baru_d, pre)
    dd, _, _, _, _, ff = cpm(coba)
    jl = [k for k in urut_topologis(coba) if ff[k] == 0]
    print("  " + str(baru_d).rjust(9) + str(dd).rjust(15)
          + str(durasi - dd).rjust(8) + "  " + "->".join(jl))
print("")
print("  Berhenti di 44 hari. Setelah D dipangkas 6 hari, jalur")
print("  kritisnya BERPINDAH dari A-B-D ke A-C-E, dan memangkas")
print("  D lebih lanjut tidak berguna sama sekali.")
print("")
print("  Ini kesalahan mahal yang lazim: tim terus dipaksa")
print("  mempercepat kegiatan yang sudah berhenti jadi penentu.")

# --------------------------------------------
# 4. Crashing: berapa biaya memperpendek proyek
# --------------------------------------------
print("")
print("--- crashing: memperpendek dengan biaya ---")
# id: (maksimal hari bisa dipangkas, biaya per hari)
CRASH = {
    "A": (2,  4_000_000), "B": (3,  2_500_000), "D": (5,  3_000_000),
    "F": (2,  6_000_000), "G": (3,  2_000_000), "J": (1,  8_000_000),
    "C": (2,  2_000_000), "E": (4,  2_200_000), "H": (2,  1_000_000),
    "I": (2,  1_500_000),
}
keg = dict(KEGIATAN)
total_biaya = 0
target = 42
print("  target: dari " + str(durasi) + " hari menjadi "
      + str(target) + " hari")
print("")
print("  " + "langkah".rjust(8) + "  dipangkas".ljust(13)
      + "durasi".rjust(8) + "biaya langkah".rjust(16)
      + "kumulatif".rjust(14))
langkah = 0
while True:
    d_now = cpm(keg)[0]
    if d_now <= target:
        break
    fl = cpm(keg)[5]
    # calon: kegiatan kritis yang masih bisa dipangkas
    calon = []
    for k in keg:
        if fl[k] != 0:
            continue
        maks, per_hari = CRASH[k]
        dipakai = KEGIATAN[k][1] - keg[k][1]
        if dipakai < maks:
            calon.append((per_hari, k))
    if not calon:
        print("  tidak ada lagi yang bisa dipangkas")
        break
    per_hari, k = min(calon)
    nama, d, pre = keg[k]
    keg[k] = (nama, d - 1, pre)
    total_biaya += per_hari
    langkah += 1
    print("  " + str(langkah).rjust(8) + "  " + (k + " " + nama[:9]).ljust(13)
          + str(cpm(keg)[0]).rjust(8)
          + f"{per_hari:>16,}".replace(",", ".")
          + f"{total_biaya:>14,}".replace(",", "."))

print("")
print("  Selalu pangkas dari JALUR KRITIS, dan selalu yang")
print("  TERMURAH per hari. Setelah tiap pemangkasan, hitung")
print("  ulang jalur kritisnya -- ia bisa berpindah, dan")
print("  meneruskan pemangkasan di jalur lama jadi sia-sia.")

# --------------------------------------------
# 5. PERT: durasi tidak pernah satu angka
# --------------------------------------------
print("")
print("--- estimasi tiga titik (PERT) ---")
# id: (optimis, paling mungkin, pesimis)
TIGA = {
    "A": (7, 10, 19), "B": (6,  8, 16), "D": (11, 15, 25),
    "F": (3,  5, 13), "G": (5,  8, 17), "J": (2,  3,  7),
}
print("  " + "id".ljust(4) + "opt".rjust(5) + "mungkin".rjust(9)
      + "pes".rjust(6) + "harapan".rjust(10) + "ragam".rjust(9))
total_te, total_var = 0.0, 0.0
for k in ("A", "B", "D", "F", "G", "J"):
    o, m, p = TIGA[k]
    te = (o + 4 * m + p) / 6
    var = ((p - o) / 6) ** 2
    total_te += te
    total_var += var
    print("  " + k.ljust(4) + str(o).rjust(5) + str(m).rjust(9)
          + str(p).rjust(6) + ("%.2f" % te).rjust(10)
          + ("%.2f" % var).rjust(9))
sd = math.sqrt(total_var)
print("")
print("  durasi harapan jalur kritis : " + ("%.2f" % total_te) + " hari")
print("  simpangan baku              : " + ("%.2f" % sd) + " hari")

def fkk(z):
    return 0.5 * (1 + math.erf(z / math.sqrt(2)))

print("")
print("--- peluang selesai pada tanggal tertentu ---")
print("  " + "target".rjust(8) + "z".rjust(8) + "peluang selesai".rjust(18))
for t in (49, 52, 55, 58, 61):
    z = (t - total_te) / sd
    print("  " + str(t).rjust(8) + ("%+.2f" % z).rjust(8)
          + ("%.1f%%" % (fkk(z) * 100)).rjust(18))
print("")
print("  Perhatikan baris pertama. Jadwal 'resmi' 49 hari yang")
print("  dihitung dari durasi paling mungkin cuma punya peluang")
print("  " + ("%.0f%%" % (fkk((49 - total_te) / sd) * 100))
      + " ditepati -- karena estimasi pesimisnya jauh lebih")
print("  jauh dari nilai tengah daripada estimasi optimisnya.")
print("")
print("  Itulah sebab proyek lebih sering terlambat daripada")
print("  lebih cepat. Bukan karena orangnya lambat, melainkan")
print("  karena bentuk sebarannya MELENCENG KE KANAN: yang bisa")
print("  membuat lebih cepat sedikit, yang bisa membuat")
print("  terlambat banyak.")
print("")
print("  Untuk berjanji dengan peluang 85%, sebutkan "
      + str(math.ceil(total_te + 1.036 * sd)) + " hari,")
print("  bukan " + str(durasi) + " hari.")` },
  output: `--- jaringan kegiatan ---
  id  kegiatan                 durasi  pendahulu
  A   Analisis kebutuhan           10  -
  B   Rancang basis data            8  A
  C   Rancang antarmuka             6  A
  D   Konstruksi modul inti        15  B
  E   Konstruksi antarmuka         12  C
  F   Integrasi                     5  D, E
  G   Pengujian sistem              8  F
  H   Pelatihan pengguna            4  C
  I   Migrasi data                  6  B
  J   Penerapan                     3  G, H, I

--- lintasan maju & mundur ---
  id     ES   EF    LS   LF   float  status
  A       0   10     0   10       0  KRITIS
  B      10   18    10   18       0  KRITIS
  C      10   16    15   21       5  
  D      18   33    18   33       0  KRITIS
  E      16   28    21   33       5  
  F      33   38    33   38       0  KRITIS
  G      38   46    38   46       0  KRITIS
  H      16   20    42   46      26  
  I      18   24    40   46      22  
  J      46   49    46   49       0  KRITIS

  durasi proyek : 49 hari
  jalur kritis  : A -> B -> D -> F -> G -> J
  jumlah durasi : 10 + 8 + 15 + 5 + 8 + 3 = 49

--- apa arti float ---
  H Pelatihan pengguna      boleh terlambat 26 hari tanpa akibat
  I Migrasi data            boleh terlambat 22 hari tanpa akibat
  C Rancang antarmuka       boleh terlambat 5 hari tanpa akibat
  E Konstruksi antarmuka    boleh terlambat 5 hari tanpa akibat

--- percepat satu kegiatan 3 hari, apa akibatnya? ---
  id  kegiatan                  durasi baru   hemat
  A   Analisis kebutuhan                 46       3
  B   Rancang basis data                 46       3
  C   Rancang antarmuka                  49       0
  D   Konstruksi modul inti              46       3
  E   Konstruksi antarmuka               49       0
  F   Integrasi                          46       3
  G   Pengujian sistem                   46       3
  H   Pelatihan pengguna                 49       0
  I   Migrasi data                       49       0
  J   Penerapan                          47       2

  Kegiatan yang float-nya besar TIDAK memberi penghematan
  apa pun. Mempercepat pelatihan pengguna 3 hari sama
  sekali tidak memperpendek proyek -- ia sudah punya
  banyak kelonggaran.

  J cuma hemat 2 hari karena durasinya sendiri 3 hari --
  ia tidak bisa dipangkas 3 hari penuh.

--- pangkas D terus-menerus, lihat hematnya berhenti ---
   durasi D  durasi proyek   hemat  jalur kritis
         15             49       0  A->B->D->F->G->J
         13             47       2  A->B->D->F->G->J
         11             45       4  A->B->D->F->G->J
          9             44       5  A->C->E->F->G->J
          7             44       5  A->C->E->F->G->J
          5             44       5  A->C->E->F->G->J

  Berhenti di 44 hari. Setelah D dipangkas 6 hari, jalur
  kritisnya BERPINDAH dari A-B-D ke A-C-E, dan memangkas
  D lebih lanjut tidak berguna sama sekali.

  Ini kesalahan mahal yang lazim: tim terus dipaksa
  mempercepat kegiatan yang sudah berhenti jadi penentu.

--- crashing: memperpendek dengan biaya ---
  target: dari 49 hari menjadi 42 hari

   langkah  dipangkas    durasi   biaya langkah     kumulatif
         1  G Pengujian        48       2.000.000     2.000.000
         2  G Pengujian        47       2.000.000     4.000.000
         3  G Pengujian        46       2.000.000     6.000.000
         4  B Rancang b        45       2.500.000     8.500.000
         5  B Rancang b        44       2.500.000    11.000.000
         6  B Rancang b        43       2.500.000    13.500.000
         7  D Konstruks        42       3.000.000    16.500.000

  Selalu pangkas dari JALUR KRITIS, dan selalu yang
  TERMURAH per hari. Setelah tiap pemangkasan, hitung
  ulang jalur kritisnya -- ia bisa berpindah, dan
  meneruskan pemangkasan di jalur lama jadi sia-sia.

--- estimasi tiga titik (PERT) ---
  id    opt  mungkin   pes   harapan    ragam
  A       7       10    19     11.00     4.00
  B       6        8    16      9.00     2.78
  D      11       15    25     16.00     5.44
  F       3        5    13      6.00     2.78
  G       5        8    17      9.00     4.00
  J       2        3     7      3.50     0.69

  durasi harapan jalur kritis : 54.50 hari
  simpangan baku              : 4.44 hari

--- peluang selesai pada tanggal tertentu ---
    target       z   peluang selesai
        49   -1.24             10.8%
        52   -0.56             28.7%
        55   +0.11             54.5%
        58   +0.79             78.5%
        61   +1.46             92.8%

  Perhatikan baris pertama. Jadwal 'resmi' 49 hari yang
  dihitung dari durasi paling mungkin cuma punya peluang
  11% ditepati -- karena estimasi pesimisnya jauh lebih
  jauh dari nilai tengah daripada estimasi optimisnya.

  Itulah sebab proyek lebih sering terlambat daripada
  lebih cepat. Bukan karena orangnya lambat, melainkan
  karena bentuk sebarannya MELENCENG KE KANAN: yang bisa
  membuat lebih cepat sedikit, yang bisa membuat
  terlambat banyak.

  Untuk berjanji dengan peluang 85%, sebutkan 60 hari,
  bukan 49 hari.`,

  kompleksitas: {
    tabel: [
      { operasi: 'Lintasan maju (ES/EF)', waktu: 'O(V + E)', memori: 'sekali telusuri urutan topologis' },
      { operasi: 'Lintasan mundur (LS/LF)', waktu: 'O(V + E)', memori: 'urutan topologis dibalik' },
      { operasi: 'Cari jalur kritis', waktu: 'O(V)', memori: 'pilih yang float-nya nol' },
      { operasi: 'Crashing sampai target', waktu: 'O(k(V + E))', memori: 'k = jumlah hari yang dipangkas' },
      { operasi: 'Simulasi Monte Carlo', waktu: 'O(n(V + E))', memori: 'n = jumlah putaran' }
    ],
    intuisi: `CPM murah sekali: dua kali telusuri jaringan, dan \`O(V + E)\` berarti proyek dengan ribuan kegiatan pun selesai seketika. Tidak ada alasan menghitungnya dengan tangan atau hanya sekali.

Yang mahal **crashing**, karena jalur kritisnya harus dihitung ulang setiap kali satu hari dipangkas. Tetapi \`k\` biasanya kecil — puluhan hari, bukan ribuan — jadi ia tetap murah dalam praktik.

Karena murahnya, hitung ulang jadwalnya **setiap kali ada durasi yang berubah**. Jadwal yang cuma dihitung sekali di awal proyek berhenti menggambarkan apa pun setelah pekan kedua.`
  },

  proyek: [
    {
      nama: 'Sistem Informasi Laundry (proyek MPI kelompok)',
      isi: `Jadwalnya 28 aktivitas dalam 6 fase. Tanggalnya dihitung Microsoft Project dari durasi dan pendahulu, dengan **hanya tanggal mulai proyek** yang diisi tangan, lalu diperiksa ulang dengan rumus di Excel.

CPM murni menghasilkan 72 hari kerja dan hanya satu aktivitas yang punya float: 4.3 (manajemen layanan dan laporan), longgar 10 hari kerja. Float itu habis begitu kapasitas pemrograman dimasukkan. Kapasitasnya setara satu programmer penuh, karena dua programmer masing-masing bekerja setengah waktu, sehingga 4.3 harus dikerjakan sebelum 4.4. Di jadwal akhir, **ke-28 aktivitas menjadi kritis**.

Realisasinya: 8 dari 8 milestone tepat tanggal, tetapi tidak karena semua aktivitas tepat waktu. Aktivitas 4.4 (jemput dan antar berbasis peta) selesai 4 hari kerja lebih lambat, dan keterlambatan itu tertutup karena 4.5 sampai 4.7 sudah dikerjakan lebih awal secara paralel. Pelajaran di laporan akhirnya: jadwal mengasumsikan modul dikerjakan berurutan, padahal tim memprogram bersamaan. Jadwal berikutnya disusun dengan pembagian modul per orang.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Mempercepat kegiatan yang float-nya besar demi mengejar jadwal.',
      kenapa: 'Kegiatan dengan float boleh terlambat tanpa memperlambat proyek, sehingga mempercepatnya tidak memberi penghematan apa pun. Tekanan yang diberikan ke tim yang mengerjakannya menghasilkan nol hari.',
      benar: 'Hitung float tiap kegiatan lebih dulu, lalu arahkan seluruh usaha percepatan hanya ke jalur kritis.'
    },
    {
      salah: 'Meneruskan pemangkasan satu kegiatan kritis tanpa menghitung ulang jalur kritisnya.',
      kenapa: 'Setelah dipangkas cukup banyak, jalur lain menjadi penentu dan kegiatan itu berhenti kritis. Pemangkasan selanjutnya tidak memperpendek proyek sama sekali, sementara biaya dan tekanannya tetap dibayar.',
      benar: 'Hitung ulang jalur kritis setelah setiap satu hari dipangkas, dan pindahkan pemangkasan ke jalur yang baru menjadi penentu.'
    },
    {
      salah: 'Menjumlahkan durasi paling mungkin untuk mendapat durasi proyek.',
      kenapa: 'Nilai paling mungkin bukan nilai tengah, karena sebaran durasi melenceng ke kanan: sisi optimis terbatas sementara sisi pesimis tidak. Jumlah nilai paling mungkin karenanya punya peluang ditepati jauh di bawah separuh.',
      benar: 'Hitung durasi harapan tiap kegiatan dengan rumus tiga titik lebih dulu, baru dijumlahkan.'
    },
    {
      salah: 'Menyebut tanggal selesai tanpa menyebut tingkat keyakinannya.',
      kenapa: 'Tanggal tunggal akan diingat sebagai janji, padahal ia hanya satu titik pada sebaran yang lebar. Ketika terlampaui, yang dipersoalkan kinerja tim, bukan cara jadwalnya disusun.',
      benar: 'Sebutkan tanggal beserta peluangnya, misalnya delapan puluh lima persen kemungkinan selesai dalam enam puluh hari.'
    },
    {
      salah: 'Mengurangi ketidakpastian jadwal dengan mempercepat kegiatan yang paling panjang.',
      kenapa: 'Ketidakpastian berasal dari lebarnya rentang optimis sampai pesimis, bukan dari panjang durasinya. Kegiatan panjang yang durasinya bisa diperkirakan dengan baik tidak menyumbang ketidakpastian, sementara kegiatan pendek yang rentangnya lebar menyumbang banyak.',
      benar: 'Cari kegiatan dengan ragam terbesar, lalu persempit rentangnya lewat purwarupa atau uji coba kecil lebih awal.'
    },
    {
      salah: 'Menghitung jadwal sekali di awal lalu memakainya sepanjang proyek.',
      kenapa: 'CPM hanya berbiaya dua kali telusuri jaringan sehingga sangat murah dihitung ulang. Jadwal yang tidak diperbarui berhenti menggambarkan keadaan setelah durasi pertama berubah, dan jalur kritisnya bisa sudah berpindah tanpa ada yang tahu.',
      benar: 'Hitung ulang seluruh jadwal setiap kali ada durasi yang berubah, dan periksa apakah jalur kritisnya berpindah.'
    },
    {
      salah: 'Mengandaikan PERT sudah mencakup seluruh risiko jadwal.',
      kenapa: 'Rumus PERT hanya menghitung satu jalur kritis dan mengandaikan durasi kegiatan saling bebas. Jalur lain yang panjangnya berdekatan bisa menjadi penentu bila kebetulan melambat, sehingga durasi nyatanya lebih buruk daripada yang dihitung, bukan lebih baik.',
      benar: 'Untuk proyek dengan banyak jalur yang panjangnya berdekatan, jalankan simulasi alih-alih memakai rumus PERT saja.'
    }
  ],

  analogi: `Bayangkan **memasak untuk acara**, dan kamu punya banyak tangan.

Nasi harus matang sebelum bisa dihidangkan. Ayam harus dibumbui sebelum digoreng. Tetapi sambal bisa dibuat kapan saja, dan es bisa diambil dari kulkas satu menit sebelum tamu datang.

Kalau seluruhnya butuh 90 menit, itu **bukan** karena semua pekerjaan dijumlahkan. Itu karena satu **rangkaian tertentu** — beli ayam, bumbui, diamkan, goreng, tiriskan — panjangnya 90 menit, dan tidak ada satu pun langkahnya bisa dilewati atau dijalankan bersamaan.

Itu jalur kritisnya.

Sekarang tamu meminta lebih cepat. Kamu punya sepuluh tangan tambahan.

Naluri pertama: suruh mereka **membuat sambal lebih cepat**. Tapi sambal punya kelonggaran satu jam — mempercepatnya tidak mengubah apa pun. Sepuluh orang mengaduk sambal, dan acara tetap mulai 90 menit lagi.

Yang berpengaruh cuma memperpendek **rangkaian ayamnya**. Beli di tempat yang lebih dekat. Beli yang sudah dipotong. Pakai dua wajan.

Dan di sini bagian yang sering terlewat: kalau kamu memangkas rangkaian ayam sampai jadi 50 menit, mungkin **nasinya** yang sekarang jadi penentu — ia butuh 55 menit dan tidak bisa dipercepat. Meneruskan mempercepat ayam sesudah itu **tidak ada gunanya**.

Terakhir, soal janji. Kalau ditanya kapan siap, jawaban *"90 menit"* diambil dari perkiraan yang paling wajar untuk tiap langkah.

Tapi pikirkan: paling cepat berapa? Mungkin 80 menit, kalau semuanya lancar. Paling lambat? Bisa **130 menit** — pasar tutup, gas habis, ayamnya keras.

Jadi "90 menit" bukan setengah kemungkinan. Ia sudah termasuk optimis.

Yang jujur: *"kira-kira 100 menit, dan hampir pasti sebelum 120."*`,

  latihan: [
    'Susun jaringan sepuluh kegiatan untuk satu proyek, lalu hitung ES, EF, LS, LF, dan float tiap kegiatan dengan tangan.',
    'Tentukan jalur kritisnya, lalu buktikan panjangnya sama dengan durasi proyek.',
    'Untuk tiap kegiatan, hitung penghematan bila ia dipercepat tiga hari, lalu jelaskan kenapa sebagian memberi nol.',
    'Pangkas satu kegiatan kritis terus-menerus, dan tunjukkan pada pemangkasan ke berapa jalur kritisnya berpindah.',
    'Lakukan crashing sampai target tertentu dengan aturan termurah per hari, dan hitung total biayanya.',
    'Jelaskan beda crashing dan fast tracking, beserta risiko masing-masing.',
    'Buat estimasi tiga titik untuk enam kegiatan, lalu hitung durasi harapan dan simpangan baku jalur kritisnya.',
    'Hitung peluang selesai pada lima tanggal berbeda, lalu tentukan tanggal untuk keyakinan delapan puluh lima persen.',
    'Jelaskan kenapa sebaran durasi melenceng ke kanan, dengan alasan bukan contoh.',
    'Cari kegiatan dengan ragam terbesar di jaringanmu, lalu usulkan satu cara mempersempit rentangnya.'
  ],
  kunci: [
    {
      petunjuk: 'Maju: ES = EF terbesar pendahulunya. Mundur: LF = LS terkecil penerusnya. Float = LS − ES.',
      bahasa: 'python',
      kode: `K = {"A": ("kebutuhan", 4, ""), "B": ("rancang data", 3, "A"), "C": ("rancang tampilan", 5, "A"), "D": ("masuk dan peran", 4, "B"),
     "E": ("pengajuan", 6, "BC"), "F": ("cek bentrok", 3, "D"), "G": ("rekap", 2, "E"), "H": ("uji", 4, "FE"), "I": ("panduan", 2, "C"), "J": ("serah terima", 1, "GHI")}
def cpm(k):
    es, lf = {}, {}
    for a, (_, d, p) in k.items():
        es[a] = max((es[x] + k[x][1] for x in p), default=0)
    akhir = max(es[a] + k[a][1] for a in k)
    for a in reversed(k):
        lf[a] = min((lf[b] - k[b][1] for b in k if a in k[b][2]), default=akhir)
    return es, lf, akhir
es, lf, akhir = cpm(K)
print("id kegiatan          d  ES  EF  LS  LF  float")
for a, (n, d, p) in K.items():
    f = lf[a] - d - es[a]
    print(f"{a}  {n:<17}{d:>2}{es[a]:>4}{es[a] + d:>4}{lf[a] - d:>4}{lf[a]:>4}{f:>5}  {'kritis' if f == 0 else ''}".rstrip())
print("durasi", akhir, "hari")`,
      keluaran: `id kegiatan          d  ES  EF  LS  LF  float
A  kebutuhan         4   0   4   0   4    0  kritis
B  rancang data      3   4   7   5   8    1
C  rancang tampilan  5   4   9   4   9    0  kritis
D  masuk dan peran   4   7  11   8  12    1
E  pengajuan         6   9  15   9  15    0  kritis
F  cek bentrok       3  11  14  12  15    1
G  rekap             2  15  17  17  19    2
H  uji               4  15  19  15  19    0  kritis
I  panduan           2   9  11  17  19    8
J  serah terima      1  19  20  19  20    0  kritis
durasi 20 hari`,
      catatan: `**Contoh dengan tangan, kegiatan H:** pendahulunya F (EF = 14) dan E (EF = 15). ES mengikuti yang **terbesar**, yaitu 15, dan EF-nya 15 + 4 = 19. Saat mundur, penerusnya hanya J dengan LS = 19, jadi LF = 19 dan LS = 15. Float-nya 0.

Kerjakan dengan tangan dulu, baru cocokkan dengan programnya.`
    },
    {
      petunjuk: 'Ikuti kegiatan yang float-nya nol dari awal sampai akhir, lalu jumlahkan durasinya.',
      jawab: `Dari jaringan no. 1, float nol ada di **A → C → E → H → J**.

4 + 5 + 6 + 4 + 1 = **20 hari**, sama dengan durasi proyeknya.

**Kenapa selalu sama:** durasi proyek adalah panjang jalur **terpanjang**. Jalur kritis adalah jalur terpanjang itu sendiri, dan karena tidak ada kelonggaran di dalamnya, setiap kegiatan mulai tepat saat pendahulunya selesai. Jadi jumlah durasinya persis sama dengan waktu dari awal sampai akhir.

**Periksa satu jalur lain** sebagai pembanding: A → B → D → F → H → J = 4 + 3 + 4 + 3 + 4 + 1 = 19. Lebih pendek satu hari, dan itulah float di jalur itu.`
    },
    {
      petunjuk: 'Kurangi durasinya 3 hari (tidak boleh di bawah 1), lalu hitung ulang seluruh jaringannya.',
      bahasa: 'python',
      kode: `K = {"A": (4, ""), "B": (3, "A"), "C": (5, "A"), "D": (4, "B"), "E": (6, "BC"), "F": (3, "D"), "G": (2, "E"), "H": (4, "FE"), "I": (2, "C"), "J": (1, "GHI")}
def durasi(k):
    ef = {}
    for a, (d, p) in k.items():
        ef[a] = d + max((ef[x] for x in p), default=0)
    return max(ef.values())
awal = durasi(K)
for a, (d, p) in K.items():
    baru = max(1, d - 3)
    print(f"{a}  {d} -> {baru}  proyek {durasi({**K, a: (baru, p)})} hari, hemat {awal - durasi({**K, a: (baru, p)})}")`,
      keluaran: `A  4 -> 1  proyek 17 hari, hemat 3
B  3 -> 1  proyek 20 hari, hemat 0
C  5 -> 2  proyek 19 hari, hemat 1
D  4 -> 1  proyek 20 hari, hemat 0
E  6 -> 3  proyek 19 hari, hemat 1
F  3 -> 1  proyek 20 hari, hemat 0
G  2 -> 1  proyek 20 hari, hemat 0
H  4 -> 1  proyek 18 hari, hemat 2
I  2 -> 1  proyek 20 hari, hemat 0
J  1 -> 1  proyek 20 hari, hemat 0`,
      catatan: `**Yang nol** adalah kegiatan di luar jalur kritis (B, D, F, G, I). Mempercepatnya hanya menambah float.

**J juga nol** walaupun kritis, karena durasinya sudah 1 hari dan tidak bisa dipangkas.

**C dan E hanya menghemat 1 hari**, walaupun dipangkas 3. Setelah turun sehari, jalur A-B-D-F-H-J yang panjangnya 19 hari menjadi penentunya.

**H menghemat 2 hari**, karena setelah itu rekap (G) yang selesai paling akhir. Hanya **A** yang menghemat penuh, sebab semua jalur melewatinya.`
    },
    {
      petunjuk: 'Kurangi E satu hari demi satu hari, dan cetak jalur kritisnya setiap kali.',
      bahasa: 'python',
      kode: `K = {"A": (4, ""), "B": (3, "A"), "C": (5, "A"), "D": (4, "B"), "E": (6, "BC"), "F": (3, "D"), "G": (2, "E"), "H": (4, "FE"), "I": (2, "C"), "J": (1, "GHI")}
def semua_jalur(k, a="J"):
    p = k[a][1]
    return [a] if not p else [j + a for x in p for j in semua_jalur(k, x)]
for e in range(6, 1, -1):
    k = {**K, "E": (e, "BC")}
    panjang = {j: sum(k[x][0] for x in j) for j in semua_jalur(k)}
    n = max(panjang.values())
    print(f"E = {e} hari: proyek {n} hari, jalur kritis {', '.join('-'.join(j) for j, p in panjang.items() if p == n)}")`,
      keluaran: `E = 6 hari: proyek 20 hari, jalur kritis A-C-E-H-J
E = 5 hari: proyek 19 hari, jalur kritis A-B-D-F-H-J, A-C-E-H-J
E = 4 hari: proyek 19 hari, jalur kritis A-B-D-F-H-J
E = 3 hari: proyek 19 hari, jalur kritis A-B-D-F-H-J
E = 2 hari: proyek 19 hari, jalur kritis A-B-D-F-H-J`,
      catatan: `**Berpindah pada pemangkasan pertama.** Saat E menjadi 5 hari, ada **dua** jalur kritis sekaligus. Mulai pemangkasan kedua, E tidak lagi kritis dan proyeknya berhenti di 19 hari.

Memangkas E dari 5 ke 2 hari menghabiskan uang untuk tiga hari yang tidak menghasilkan apa-apa. Itulah sebabnya jaringannya harus dihitung ulang setelah **setiap** pemangkasan.`
    },
    {
      petunjuk: 'Setiap langkah: cari pangkasan termurah yang benar-benar memendekkan proyek. Kalau ada dua jalur kritis, mungkin perlu dua kegiatan sekaligus.',
      bahasa: 'python',
      kode: `from itertools import combinations
K = {"A": (4, ""), "B": (3, "A"), "C": (5, "A"), "D": (4, "B"), "E": (6, "BC"), "F": (3, "D"), "G": (2, "E"), "H": (4, "FE"), "I": (2, "C"), "J": (1, "GHI")}
BIAYA = {"A": 900, "B": 500, "C": 400, "D": 450, "E": 600, "F": 700, "H": 800}      # ribu rupiah per hari
MIN = {"A": 3, "B": 2, "C": 3, "D": 2, "E": 4, "F": 2, "H": 3}
def durasi(k):
    ef = {}
    for a, (d, p) in k.items():
        ef[a] = d + max((ef[x] for x in p), default=0)
    return max(ef.values())
total, k = 0, dict(K)
print("mulai", durasi(k), "hari, target 16")
while durasi(k) > 16:
    bisa = [a for a in BIAYA if k[a][0] > MIN[a]]
    pilihan = []
    for n in (1, 2):
        for g in combinations(bisa, n):
            coba = {**k, **{a: (k[a][0] - 1, k[a][1]) for a in g}}
            if durasi(coba) < durasi(k):
                pilihan.append((sum(BIAYA[a] for a in g), g, coba))
    harga, g, k = min(pilihan, key=lambda x: x[0])
    total += harga
    print(f"pangkas {'+'.join(g):<4} Rp{harga} ribu -> {durasi(k)} hari, kumulatif Rp{total} ribu")`,
      keluaran: `mulai 20 hari, target 16
pangkas C    Rp400 ribu -> 19 hari, kumulatif Rp400 ribu
pangkas H    Rp800 ribu -> 18 hari, kumulatif Rp1200 ribu
pangkas C+D  Rp850 ribu -> 17 hari, kumulatif Rp2050 ribu
pangkas A    Rp900 ribu -> 16 hari, kumulatif Rp2950 ribu`,
      catatan: `Langkah pertama murah karena hanya satu jalur yang perlu dipendekkan. Setelah kedua jalur sama panjang, pilihannya: memangkas kegiatan **bersama** (H atau A), atau memangkas **satu di setiap jalur** (C dan D).

Biaya per harinya terus naik, dari Rp400 ribu menjadi Rp900 ribu. Ini pola yang umum: hari pertama yang dihemat selalu paling murah.`
    },
    {
      petunjuk: 'Yang satu menambah biaya. Yang satu lagi menambah risiko.',
      jawab: `| | Crashing | Fast tracking |
|---|---|---|
| Caranya | menambah orang, lembur, atau alat | menjalankan bersamaan kegiatan yang tadinya berurutan |
| Yang bertambah | **biaya** | **risiko pengerjaan ulang** |
| Contoh | menambah satu programmer di modul inti | mulai menulis kode sebelum rancangannya disetujui |
| Gagal kalau | pekerjaannya tidak bisa dibagi | bagian pertama ternyata berubah |

**Risiko crashing:** orang baru perlu diajari, sehingga hasilnya bisa lebih lambat dulu. Lembur yang lama juga menurunkan mutu.

**Risiko fast tracking:** kalau rancangannya berubah 30%, sebagian kode yang sudah ditulis dibuang.

**Pilih fast tracking** kalau bagian pertamanya sudah cukup pasti. **Pilih crashing** kalau ada uang dan pekerjaannya memang bisa dibagi. Keduanya hanya berguna di jalur kritis.`
    },
    {
      petunjuk: 'te = (o + 4m + p) / 6 dan ragam = ((p − o) / 6)². Simpangan baku = akar dari jumlah ragam, bukan jumlah simpangan baku.',
      bahasa: 'python',
      kode: `from math import sqrt
JALUR = {"A": (3, 4, 8), "C": (4, 5, 9), "E": (4, 6, 14), "H": (3, 4, 8), "J": (1, 1, 2), "K": (2, 3, 6)}
te_total = ragam_total = 0
for a, (o, m, p) in JALUR.items():
    te, ragam = (o + 4 * m + p) / 6, ((p - o) / 6) ** 2
    te_total += te
    ragam_total += ragam
    print(f"{a}  {o:>2} {m:>2} {p:>3}   te {te:5.2f}   ragam {ragam:5.2f}")
print("jumlah nilai paling mungkin:", sum(m for _, m, _ in JALUR.values()), "hari")
print(f"durasi harapan {te_total:.2f} hari, simpangan baku {sqrt(ragam_total):.2f} hari")
print(f"kalau simpangan bakunya dijumlahkan langsung: {sum((p - o) / 6 for o, _, p in JALUR.values()):.2f} (salah)")`,
      keluaran: `A   3  4   8   te  4.50   ragam  0.69
C   4  5   9   te  5.50   ragam  0.69
E   4  6  14   te  7.00   ragam  2.78
H   3  4   8   te  4.50   ragam  0.69
J   1  1   2   te  1.17   ragam  0.03
K   2  3   6   te  3.33   ragam  0.44
jumlah nilai paling mungkin: 23 hari
durasi harapan 26.00 hari, simpangan baku 2.31 hari
kalau simpangan bakunya dijumlahkan langsung: 5.00 (salah)`,
      catatan: `Kegiatan K ditambahkan supaya ada enam, misalnya "perbaikan setelah uji pengguna".

**Dua hal yang perlu diperhatikan:**

- Durasi harapannya **lebih besar** daripada jumlah nilai paling mungkin, karena setiap rentangnya lebih panjang ke arah pesimis.
- Yang dijumlahkan adalah **ragamnya**. Menjumlahkan simpangan baku berarti menganggap semuanya terlambat bersamaan.`
    },
    {
      petunjuk: 'z = (tanggal − harapan) / simpangan baku. Untuk 85%, cari z yang luas di kirinya 0,85.',
      bahasa: 'python',
      kode: `from math import ceil, sqrt
from statistics import NormalDist
JALUR = {"A": (3, 4, 8), "C": (4, 5, 9), "E": (4, 6, 14), "H": (3, 4, 8), "J": (1, 1, 2), "K": (2, 3, 6)}
rata = sum((o + 4 * m + p) / 6 for o, m, p in JALUR.values())
sd = sqrt(sum(((p - o) / 6) ** 2 for o, _, p in JALUR.values()))
N = NormalDist(rata, sd)
for hari in (23, 25, 26, 28, 30):
    print(f"{hari} hari: z = {(hari - rata) / sd:+.2f}, peluang {100 * N.cdf(hari):.1f}%")
p85 = N.inv_cdf(0.85)
print(f"85% yakin: {p85:.1f} hari, dibulatkan ke atas menjadi {ceil(p85)} hari")`,
      keluaran: `23 hari: z = -1.30, peluang 9.7%
25 hari: z = -0.43, peluang 33.3%
26 hari: z = +0.00, peluang 50.0%
28 hari: z = +0.87, peluang 80.7%
30 hari: z = +1.73, peluang 95.8%
85% yakin: 28.4 hari, dibulatkan ke atas menjadi 29 hari`,
      catatan: `Tanggal 23 hari, yaitu jumlah nilai paling mungkin, hanya punya peluang sekitar **10%**.

**Kalimat yang bisa kamu sampaikan:** "Kemungkinan besar selesai dalam 26 hari. Untuk janji yang 85% aman, pakai 29 hari."

Hitungannya hanya memakai satu jalur dan menganggap setiap kegiatan bebas satu sama lain. Peluang sebenarnya biasanya **lebih rendah**, karena jalur lain juga bisa terlambat.`
    },
    {
      petunjuk: 'Seberapa cepat paling cepatnya? Seberapa lama paling lamanya?',
      jawab: `**Karena ke kiri ada batas, ke kanan tidak ada.**

- **Ada waktu minimum yang tidak bisa dilewati.** Mengetik, menunggu persetujuan, dan menjalankan uji tetap butuh waktu. Pekerjaan 5 hari tidak bisa menjadi −1 hari, tetapi bisa menjadi 20 hari.
- **Yang membuat lambat bermacam-macam, yang membuat cepat sedikit.** Satu penghambat saja cukup untuk menunda. Untuk selesai lebih cepat, hampir semuanya harus lancar bersamaan.
- **Keterlambatan menular.** Satu kegiatan yang terlambat menunda yang menunggunya. Kegiatan yang selesai lebih cepat jarang diteruskan, karena orang berikutnya belum siap.
- **Waktu yang tersisa dipakai.** Orang yang selesai lebih awal sering memakainya untuk merapikan, bukan menyerahkannya.

Tiga alasan pertama berlaku walaupun semua orang bekerja dengan baik. Itu sebabnya keterlambatan bukan bukti timnya malas.`
    },
    {
      petunjuk: 'Ragam terbesar = rentang (p − o) terbesar. Apa yang belum diketahui di kegiatan itu?',
      jawab: `Di no. 7, yang terbesar adalah **E (pengajuan)**: rentangnya 4 sampai 14 hari dan ragamnya 2,78, sekitar separuh dari seluruh ragam jalurnya.

**Usul: buat purwarupa 1 hari** untuk bagian yang paling tidak pasti, yaitu aturan bentrok dan pengajuan berulang ("setiap Selasa selama satu semester"). Setelah itu, perkirakan ulang.

Kalau rentangnya menjadi 5, 6, 9, ragamnya turun dari 2,78 ke 0,44. Simpangan baku jalurnya turun dari 2,31 ke 1,73 hari, dan tanggal untuk keyakinan 85% maju dari 28,4 menjadi sekitar 27,1 hari.

**Kenapa yang ini dulu:** mempersempit kegiatan J tidak ada pengaruhnya, karena ragamnya hanya 0,03. Satu hari purwarupa di E membeli kepastian lebih banyak daripada tempat lain mana pun.

**Cara lain:** pecah kegiatannya. Biasanya hanya satu bagian kecil yang benar-benar tidak pasti.`
    }
  ]
});


TOPICS.push({
  id: 'mpi-risiko',
  judul: 'Manajemen Risiko Proyek',
  kategori: 'mpi',
  tag: ['daftar risiko', 'EMV', 'matriks peluang dampak', 'mitigasi', 'cadangan kontinjensi', 'Monte Carlo'],
  ringkas: 'Cadangan sebesar nilai harapan cuma cukup pada 57 persen kemungkinan.',

  fungsi: `**Menyiapkan diri untuk hal yang belum terjadi, dengan angka.**

Terpakai di:

- **Bab risiko** pada proposal proyek atau tugas akhir
- **Menentukan besar cadangan** waktu dan biaya
- **Memutuskan** apakah pencegahan sepadan dengan biayanya
- **Menjelaskan** ke sponsor kenapa cadangannya sebesar itu

Kesalahan yang paling sering: **cadangan sebesar nilai harapan.**

Sebaran biaya risiko melenceng ke kanan, sehingga cadangan sebesar EMV cuma cukup pada sekitar 57 persen kemungkinan — dua dari lima kali kamu harus meminta tambahan di tengah proyek.

Dan kaidah yang memisahkan penanganan: **risiko berpeluang tinggi diurus dengan proses; risiko berdampak besar diurus dengan pencegahan.** EMV meratakan keduanya jadi satu angka, dan itu menyembunyikan perbedaannya.`,

  feynman: {
    inti: `Risiko itu seperti **langit mendung sebelum berangkat**. Hujannya belum turun, jadi masih bisa memilih: membatalkan perjalanan (**hindari**), membawa payung (**kurangi**), naik taksi supaya urusan basah jadi urusan sopir (**alihkan**), atau menerima kemungkinan basah dan membawa baju ganti (**terima**).

Supaya tidak semua mendung diperlakukan sama, setiap risiko dinilai dari dua sisi: **seberapa mungkin** terjadi dan **seberapa parah** akibatnya. Risiko yang dua-duanya tinggi didahulukan.

Lalu ada **lampu peringatan**, seperti indikator bensin di dasbor. Kamu tidak menunggu mobil mogok untuk tahu bensinnya habis. Indikator risiko adalah angka yang dipantau rutin, dengan ambang yang memicu tindakan sebelum risikonya menjadi masalah.`,
    istilah: [
      { awam: 'langit mendung', teknis: 'risiko: kejadian tidak pasti yang berdampak' },
      { awam: 'hujan yang sudah turun', teknis: 'masalah (issue)' },
      { awam: 'seberapa mungkin dan seberapa parah', teknis: 'peluang × dampak, matriks risiko' },
      { awam: 'batalkan, bawa payung, naik taksi, terima basah', teknis: 'avoid, mitigate, transfer, accept' },
      { awam: 'lampu peringatan di dasbor', teknis: 'indikator risiko utama (KRI)' },
      { awam: 'seberapa besar risiko yang mau ditanggung', teknis: 'selera risiko (risk appetite)' },
      { awam: 'uang cadangan untuk risiko yang dikenal', teknis: 'cadangan kontingensi' }
    ],
    uji: [
      'Apa bedanya risiko dengan masalah?',
      'Beri contoh risiko yang paling tepat dialihkan, bukan dikurangi.',
      'Kenapa indikator risiko perlu ambang angka, bukan sekadar "dipantau"?'
    ]
  },

  praktik: {
    tujuan: `Kamu punya daftar risiko yang berpemilik, cadangan yang dihitung dari persentil, dan alasan yang bisa disebutkan.`,
    alat: [
      'Spreadsheet atau Python',
      'Proyek nyata untuk dianalisis'
    ],
    langkah: [
      { judul: 'Kumpulkan risiko dari orang, bukan dari kepalamu sendiri',
        isi: `Tanyakan ke tim dan ke orang yang pernah mengerjakan proyek serupa: **apa yang dulu tidak berjalan sesuai rencana?**

Pengalaman orang lain jauh lebih kaya daripada dugaan sendiri, dan gratis.` },
      { judul: 'Beri setiap risiko satu pemilik',
        isi: `Kolom ini yang paling sering hilang, dan tanpa itu tidak ada yang memantau.

Untuk tiap risiko, tetapkan **satu nama**, beserta tanda apa yang harus ia pantau dan kapan ia melaporkannya.` },
      { judul: 'Hitung EMV lalu urutkan',
        isi: `- \`EMV = peluang x dampak\`

Urutkan dari terbesar. Ini menentukan risiko mana yang layak mendapat perhatian lebih dulu.` },
      { judul: 'Buat juga matriksnya, dan bandingkan urutannya',
        isi: `Pita peluang dan pita dampak, masing-masing tiga tingkat.

Urutan matriks **tidak** akan sama dengan urutan EMV — dan itu memang gunanya. Risiko berpeluang 5 persen berdampak sangat besar butuh penanganan yang berbeda dari risiko berpeluang 70 persen berdampak sedang.` },
      { judul: 'Tentukan tanggapan untuk tiap risiko',
        isi: `Hindari, alihkan, kurangi, atau terima.

**Terima** itu sah — selama diputuskan sadar dan **dicatat** beserta cadangannya. Yang salah adalah menerima tanpa menyadarinya.` },
      { judul: 'Hitung apakah mitigasinya sepadan',
        isi: `Bandingkan **penurunan EMV** dengan **biaya mitigasinya**.

Lalu tinjau ulang yang tidak sepadan: apakah angka dampaknya sudah mencakup semuanya? Kehilangan satu-satunya orang yang paham modul inti tidak berdampak sebesar gajinya.` },
      { judul: 'Jalankan simulasi, jangan pakai EMV sebagai cadangan',
        isi: `Undi setiap risiko ribuan kali, jumlahkan yang terjadi tiap putaran, lalu urutkan hasilnya.

Bandingkan median, rata-rata, dan persentil 80. Rata-ratanya akan cocok dengan EMV — dan cadangan sebesar itu ternyata tidak cukup pada separuh kemungkinan.` },
      { judul: 'Ambil persentil, lalu sebutkan pilihannya',
        isi: `Tetapkan tingkat keyakinan yang kamu inginkan — 80 persen lazim dipakai — lalu ambil angka persentil itu.

Lalu **katakan terbuka**: *"cadangan kami sebesar X, cukup untuk 80 persen kemungkinan"*. Itu memindahkan keputusan tentang risiko ke pihak yang berwenang memutuskannya.` },
      { judul: 'Pisahkan dua jenis cadangan',
        isi: `**Kontinjensi** untuk risiko yang sudah dikenali, dipegang manajer proyek. **Manajemen** untuk yang belum terpikirkan, dipegang pimpinan.

Kalau digabung, yang terpakai lebih dulu adalah yang sudah diduga — dan tidak ada lagi yang tersisa untuk kejutan sebenarnya.` },
      { judul: 'Cari risiko yang bisa memicu risiko lain',
        isi: `Simulasinya mengandaikan risiko saling bebas, dan di proyek nyata itu sering tidak berlaku.

Telusuri rantainya: kebutuhan berubah → jadwal molor → tim kelelahan → orang keluar. Lalu potong rantainya di pangkal, atau naikkan cadangannya.` },
      { judul: 'Tinjau daftarnya secara berkala',
        isi: `Setiap tonggak atau setiap bulan, perbarui peluang dan dampaknya, tandai yang sudah lewat, dan tambahkan yang baru muncul.

Daftar yang tidak ditinjau berhenti menggambarkan keadaan setelah beberapa pekan.` }
    ],
    cek: [
      'Setiap risiko di daftarmu punya satu nama pemilik',
      'Cadanganmu diambil dari persentil simulasi, bukan dari nilai harapan',
      'Kamu tahu risiko mana yang bisa memicu risiko lain'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa nilai harapan bukan cadangan yang cukup',

  konsep: `
Risiko adalah **kejadian yang belum tentu terjadi, tetapi berakibat kalau terjadi**. Bedanya dengan masalah: masalah sudah terjadi, risiko belum.

Karena belum terjadi, ia mudah ditunda — dan itulah sebab manajemen risiko sering hanya menjadi lampiran dokumen yang tidak pernah dibuka lagi.

**Daftar risiko**

Tiap baris memuat: **kejadiannya**, **peluangnya**, **dampaknya**, **pemiliknya**, dan **tanggapan yang direncanakan**.

Kolom **pemilik** yang paling sering hilang, dan tanpa itu tidak ada yang memantau. Risiko tanpa pemilik adalah risiko yang baru diingat setelah terjadi.

**EMV: nilai harapan**

\`EMV = peluang x dampak\`

Ia **bukan** ramalan biaya yang akan keluar — tidak semua risiko akan terjadi. Gunanya dua: menentukan besar cadangan, dan **mengurutkan** risiko mana yang layak ditangani lebih dulu.

**Matriks peluang dikali dampak**

EMV meratakan dua hal berbeda menjadi satu angka, dan itu menyembunyikan sesuatu yang penting. Matriks **memisahkannya kembali**.

Dua risiko bisa punya EMV hampir sama dengan penanganan yang **berlawanan**:

- **peluang 70 persen, dampak 40 juta** → hampir pasti terjadi. Jangan dicegah; **siapkan mekanismenya**.
- **peluang 5 persen, dampak 400 juta** → hampir pasti tidak terjadi, tetapi bisa mematikan proyek. Yang dibutuhkan **pencegahan** dan **rencana darurat**, bukan cadangan uang.

Kaidahnya: **risiko berpeluang tinggi diurus dengan proses; risiko berdampak besar diurus dengan pencegahan.**

**Empat tanggapan**

| Tanggapan | Artinya | Contoh |
|---|---|---|
| **Hindari** | ubah rencana supaya risikonya hilang | batalkan integrasi otomatis, pakai impor manual |
| **Alihkan** | serahkan akibatnya ke pihak lain | asuransi, klausul denda di kontrak vendor |
| **Kurangi** | turunkan peluang atau dampaknya | purwarupa integrasi lebih awal |
| **Terima** | sadar menanggungnya, siapkan cadangan | sediakan dana dan waktu cadangan |

**Terima** adalah pilihan yang sah, bukan kelalaian — selama diputuskan sadar dan **dicatat**. Yang salah adalah menerima **tanpa menyadarinya**.

**Apakah mitigasinya sepadan**

Bandingkan **penurunan EMV** dengan **biaya mitigasinya**. Kalau biayanya lebih besar, hitungan uangnya tidak mendukung.

Tetapi hitungan uang bukan satu-satunya pertimbangan. Kalau satu orang adalah satu-satunya yang memahami modul inti, dampaknya bukan sebesar gajinya — dampaknya **proyek berhenti**. EMV menolong **mengurutkan**, bukan memutuskan sendiri.

**Risiko tidak datang sendirian**

Ini bagian yang paling sering salah dihitung.

Kalau ada tujuh risiko dan tiap satunya diundi sendiri, hasilnya bukan satu angka melainkan **sebaran**. Dan sebaran itu **melenceng**: mediannya lebih rendah daripada rata-ratanya, sementara ekornya panjang ke atas.

Akibatnya: **cadangan sebesar EMV total tidak cukup pada separuh kemungkinan.** Untuk aman pada delapan puluh persen kemungkinan, cadangannya harus jauh lebih besar.

Cara menghitungnya: simulasi. Undi setiap risiko ribuan kali, urutkan hasilnya, lalu ambil persentil yang kamu inginkan.

**Dua jenis cadangan**

- **kontinjensi** — untuk risiko yang **sudah dikenali**; dipegang manajer proyek; boleh dipakai tanpa izin baru
- **manajemen** — untuk risiko yang **belum terpikirkan**; dipegang pimpinan; butuh persetujuan

Memisahkan keduanya penting. Kalau seluruh cadangan dipegang manajer proyek, ia akan terpakai untuk hal yang sudah diduga, dan tidak ada lagi yang tersisa untuk **kejutan yang sebenarnya**.

**Risiko khas proyek TI**

kebutuhan tidak jelas di awal · pemangku kepentingan tidak sepakat · ketergantungan pada satu orang · integrasi dengan sistem lama · mutu data lama · penolakan pengguna

Perhatikan bahwa hanya **satu** dari enam yang benar-benar soal teknis. Sisanya soal orang, kesepakatan, dan data — dan di situlah proyek TI sesungguhnya gagal.

**Risiko positif juga ada**

Kerangka yang lengkap juga menangani **peluang**: kejadian yang kalau terjadi justru menguntungkan. Tanggapannya bercermin — **manfaatkan**, **bagikan**, **tingkatkan**, atau **terima**.

Contohnya: pustaka baru yang bisa memangkas separuh pekerjaan integrasi. Kalau tidak dicatat sebagai peluang, tidak ada yang bertugas memeriksanya.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# CADANGAN SEBESAR EMV TIDAK CUKUP\n#\n# Total EMV tujuh risiko : Rp 154.500.000\n#\n# Simulasi 20.000 putaran, tiap risiko diundi sendiri:\n#\n#   terbaik (P0)                    0\n#   P50 (median)          130.000.000\n#   P80                   215.000.000\n#   P90                   305.000.000\n#   P95                   400.000.000\n#   terburuk              795.000.000\n#   rata-rata (= EMV)     154.220.250\n#\n# Rata-ratanya cocok dengan EMV -- itu memang artinya.\n#\n# Tapi cadangan sebesar EMV cuma cukup pada 57%\n# kemungkinan. Untuk 80%, butuh Rp 215 juta.',
      penjelasan: `
EMV total sering diperlakukan sebagai jawaban atas pertanyaan *"berapa cadangan yang kita butuhkan?"*. Jawaban itu **salah**, dan simulasinya menunjukkan kenapa dengan gamblang.

Mulai dari apa yang sebenarnya dijanjikan EMV. Ia **rata-rata** dari seluruh kemungkinan. Perhatikan barisnya di tabel: rata-rata simulasi 154,2 juta, EMV total 154,5 juta. Cocok, dan memang harus cocok — itu definisinya.

Sekarang perhatikan **mediannya**: 130 juta. Ia **lebih rendah** daripada rata-ratanya.

Selisih itu tanda bahwa sebarannya **melenceng ke kanan**, dan kelencengan itu mengubah segalanya.

Kenapa melenceng? Karena batas bawahnya **nol** — tidak mungkin biaya risiko negatif, dan pada sebagian putaran memang tidak ada satu pun risiko yang terjadi. Tetapi batas atasnya adalah **jumlah seluruh dampak**, 795 juta, kalau ketujuhnya terjadi bersamaan.

Jadi sebarannya punya lantai yang keras dan langit-langit yang jauh. Hasilnya: banyak putaran berkumpul di bawah, sedikit putaran melesat tinggi, dan **beberapa nilai besar itu menarik rata-ratanya ke atas melewati mediannya**.

Sekarang akibat praktisnya, dan ini yang penting.

Kalau kamu menyiapkan cadangan sebesar EMV — 154,5 juta — berapa kali itu cukup?

Bukan separuh. **57 persen.** Artinya sekitar **dua dari lima kali**, cadanganmu habis dan kamu harus meminta tambahan.

Dan meminta tambahan di tengah proyek jauh lebih mahal daripada memintanya di awal — bukan dalam rupiah, melainkan dalam **kepercayaan**. Manajer yang datang meminta tambahan terlihat seperti salah merencanakan, meskipun ia sudah menghitung dengan benar.

Untuk aman pada 80 persen kemungkinan, cadangannya **215 juta**. Untuk 90 persen, **305 juta** — hampir dua kali EMV.

Dari sini muncul cara kerja yang benar, dan ia sederhana.

**Jangan memakai EMV sebagai cadangan. Pakai persentil.** Tentukan lebih dulu tingkat keyakinan yang kamu inginkan — 80 persen adalah pilihan yang lazim — lalu ambil angka persentil itu dari simulasinya.

Dan yang membuat ini bisa dipertanggungjawabkan: kamu bisa **menyebutkan pilihannya**. *"Cadangan kami 215 juta, cukup untuk 80 persen kemungkinan; pada 20 persen sisanya kami akan perlu tambahan."*

Pernyataan itu jujur, bisa diperiksa, dan memindahkan keputusan tentang seberapa besar risiko yang mau ditanggung ke pihak yang memang berwenang memutuskannya.

Ada satu hal yang membuat gambaran nyatanya **lebih buruk** dari simulasi ini, dan perlu disebut.

Simulasi di atas mengandaikan setiap risiko **saling bebas** — bahwa satu anggota tim keluar tidak berkaitan dengan data lama yang kotor. Di proyek nyata, andaian itu sering tidak berlaku.

Kebutuhan yang berubah membuat jadwal molor; jadwal yang molor membuat tim kelelahan; tim yang kelelahan membuat orang keluar; orang keluar membuat integrasi terhambat. **Risiko saling memicu.**

Ketika risiko berkaitan, ekor atasnya menjadi **lebih tebal** daripada yang dihitung dengan andaian saling bebas. Jadi persentil 80 hasil simulasi ini sebaiknya dibaca sebagai **batas bawah** dari cadangan yang sesungguhnya dibutuhkan, bukan angka pasti.

Cara sederhana menanganinya: setelah mendapat angka persentil, tanyakan **risiko mana yang bisa memicu risiko lain**, lalu naikkan cadangannya untuk itu — atau lebih baik lagi, potong rantai pemicunya di pangkal.
`
    }
  ],

  kode: { python: String.raw`# ============================================
# Manajemen risiko proyek
# ============================================
import random

# --------------------------------------------
# 1. Daftar risiko: peluang x dampak
# --------------------------------------------
# (nama, peluang, dampak rupiah, kategori)
RISIKO = [
    ("Kebutuhan berubah di tengah jalan", 0.70,  40_000_000, "lingkup"),
    ("Satu anggota tim keluar",           0.30,  60_000_000, "orang"),
    ("Integrasi dengan sistem lama gagal",0.40,  90_000_000, "teknis"),
    ("Data lama kotor, perlu dibersihkan",0.60,  25_000_000, "data"),
    ("Peladen produksi terlambat datang", 0.25,  30_000_000, "vendor"),
    ("Pengguna menolak memakai sistem",   0.20, 150_000_000, "organisasi"),
    ("Kebocoran data saat uji coba",      0.05, 400_000_000, "keamanan"),
]

def pita_peluang(p):
    if p >= 0.50:  return 3
    if p >= 0.20:  return 2
    return 1

def pita_dampak(d, anggaran):
    rasio = d / anggaran
    if rasio >= 0.30:  return 3
    if rasio >= 0.10:  return 2
    return 1

def tingkat(p, d, anggaran):
    """Matriks peluang x dampak, masing-masing tiga pita."""
    a, b = pita_peluang(p), pita_dampak(d, anggaran)
    if a + b >= 5:  return "TINGGI"
    if a + b >= 3:  return "sedang"
    return "rendah"

ANGGARAN = 300_000_000

print("--- daftar risiko (anggaran proyek Rp 300 juta) ---")
print("  " + "risiko".ljust(37) + "pel".rjust(6)
      + "dampak".rjust(14) + "EMV".rjust(14) + "  pita   tingkat")
total_emv = 0
for nama, p, d, _ in sorted(RISIKO, key=lambda r: -(r[1] * r[2])):
    emv = p * d
    total_emv += emv
    pita = str(pita_peluang(p)) + "x" + str(pita_dampak(d, ANGGARAN))
    print("  " + nama.ljust(37) + ("%.2f" % p).rjust(6)
          + f"{d:>14,}".replace(",", ".")
          + f"{int(emv):>14,}".replace(",", ".")
          + "  " + pita.ljust(6) + " " + tingkat(p, d, ANGGARAN))
print("  " + "-" * 78)
print("  " + "TOTAL EMV".ljust(37) + "".rjust(6) + "".rjust(14)
      + f"{int(total_emv):>14,}".replace(",", "."))
print("")
print("  Kolom pita: peluang x dampak, tiap sumbu tiga tingkat.")
print("  Perhatikan bahwa urutan matriks TIDAK sama dengan")
print("  urutan EMV. 'Kebocoran data' EMV-nya nomor empat tapi")
print("  matriksnya cuma sedang, karena peluangnya sangat kecil.")
print("  Keduanya memang menjawab pertanyaan berbeda: EMV")
print("  meratakan keduanya jadi satu angka, matriks")
print("  MEMISAHKANNYA supaya penanganannya bisa berbeda.")
print("")
print("  EMV = peluang x dampak. Ia BUKAN ramalan biaya yang")
print("  akan keluar -- tidak semua risiko akan terjadi.")
print("  Ia dasar untuk menentukan besar cadangan, dan untuk")
print("  MENGURUTKAN risiko mana yang layak ditangani lebih dulu.")
print("")
print("  Total EMV " + ("%.0f%%" % (total_emv / ANGGARAN * 100))
      + " dari anggaran. Proyek dengan cadangan")
print("  10% sedang bertaruh bahwa sebagian besar risikonya")
print("  tidak akan terjadi.")

# --------------------------------------------
# 2. Peluang tinggi vs dampak besar: mana lebih penting?
# --------------------------------------------
print("")
print("--- dua risiko dengan EMV mirip, penanganan berbeda ---")
BANDING = [
    ("Kebutuhan berubah",   0.70,  40_000_000),
    ("Kebocoran data",      0.05, 400_000_000),
]
for nama, p, d in BANDING:
    print("  " + nama.ljust(22) + "peluang " + ("%.0f%%" % (p * 100)).rjust(4)
          + "   dampak Rp " + f"{d:,}".replace(",", ".").rjust(12)
          + "   EMV Rp " + f"{int(p*d):,}".replace(",", "."))
print("")
print("  EMV-nya beda 40% saja, tapi penanganannya berlawanan:")
print("")
print("  Kebutuhan berubah HAMPIR PASTI terjadi. Jangan dicegah")
print("  -- SIAPKAN mekanismenya: prosedur pengendalian")
print("  perubahan dan cadangan waktu.")
print("")
print("  Kebocoran data hampir pasti TIDAK terjadi, tapi kalau")
print("  terjadi bisa mematikan proyeknya. Yang dibutuhkan")
print("  bukan cadangan uang -- melainkan pencegahan, dan")
print("  rencana kalau tetap terjadi.")
print("")
print("  Aturan praktisnya: risiko berpeluang tinggi diurus")
print("  dengan PROSES; risiko berdampak besar diurus dengan")
print("  PENCEGAHAN dan RENCANA DARURAT.")

# --------------------------------------------
# 3. Empat cara menanggapi risiko
# --------------------------------------------
print("")
print("--- empat tanggapan ---")
TANGGAP = [
    ("Hindari",  "ubah rencana supaya risikonya hilang",
     "batalkan integrasi otomatis, pakai impor manual"),
    ("Alihkan",  "serahkan akibatnya ke pihak lain",
     "asuransi, klausul denda di kontrak vendor"),
    ("Kurangi",  "turunkan peluang atau dampaknya",
     "purwarupa integrasi lebih awal, cadangkan data"),
    ("Terima",   "sadar menanggungnya, siapkan cadangan",
     "sediakan dana dan waktu cadangan"),
]
for nama, arti, contoh in TANGGAP:
    print("  " + nama.ljust(10) + arti)
    print("      contoh: " + contoh)
print("")
print("  'Terima' adalah pilihan yang SAH, bukan kelalaian --")
print("  selama diputuskan sadar dan dicatat. Yang salah")
print("  adalah menerima tanpa menyadarinya.")

# --------------------------------------------
# 4. Apakah biaya mitigasi sepadan?
# --------------------------------------------
print("")
print("--- apakah mitigasinya sepadan? ---")
MITIGASI = [
    ("Purwarupa integrasi 2 minggu di awal",
     "Integrasi dengan sistem lama gagal", 0.40, 0.10, 15_000_000),
    ("Bayar konsultan pembersih data",
     "Data lama kotor, perlu dibersihkan", 0.60, 0.20, 20_000_000),
    ("Uji penetrasi sebelum rilis",
     "Kebocoran data saat uji coba", 0.05, 0.01, 12_000_000),
    ("Rekrut satu orang cadangan",
     "Satu anggota tim keluar", 0.30, 0.15, 50_000_000),
]
peta = {r[0]: r[2] for r in RISIKO}
print("  " + "tindakan".ljust(38) + "EMV turun".rjust(14)
      + "biaya".rjust(14) + "  hasil")
for tindakan, risiko, p_lama, p_baru, biaya in MITIGASI:
    d = peta[risiko]
    turun = (p_lama - p_baru) * d
    bersih = turun - biaya
    print("  " + tindakan.ljust(38)
          + f"{int(turun):>14,}".replace(",", ".")
          + f"{biaya:>14,}".replace(",", ".")
          + ("  SEPADAN" if bersih > 0 else "  tidak sepadan"))
print("")
print("  Baris terakhir tidak sepadan menurut hitungan uang.")
print("  Tapi hitungan uang bukan satu-satunya pertimbangan:")
print("  kalau orang itu satu-satunya yang paham modul inti,")
print("  dampaknya bukan Rp 60 juta melainkan proyek berhenti.")
print("")
print("  EMV menolong MENGURUTKAN, bukan memutuskan sendiri.")

# --------------------------------------------
# 5. Risiko tidak datang sendirian
# --------------------------------------------
print("")
print("--- simulasi: berapa yang benar-benar keluar? ---")
r = random.Random(23)
PUTARAN = 20_000
hasil = []
for _ in range(PUTARAN):
    total = 0
    for nama, p, d, _ in RISIKO:
        if r.random() < p:
            total += d
    hasil.append(total)
hasil.sort()

def persentil(data, q):
    return data[min(int(len(data) * q / 100), len(data) - 1)]

print("  " + str(PUTARAN) + " putaran, tiap risiko diundi sendiri")
print("")
print("  " + "ukuran".ljust(24) + "biaya risiko".rjust(16))
for nama, q in (("terbaik (P0)", 0), ("P50 (median)", 50),
                ("P80", 80), ("P90", 90), ("P95", 95),
                ("terburuk", 100)):
    print("  " + nama.ljust(24)
          + f"{persentil(hasil, q):>16,}".replace(",", "."))
print("  " + "rata-rata (= EMV)".ljust(24)
      + f"{int(sum(hasil) / len(hasil)):>16,}".replace(",", "."))
print("")
print("  Rata-ratanya cocok dengan total EMV -- itu memang")
print("  artinya. Tapi lihat sebarannya: median lebih RENDAH")
print("  daripada rata-rata, sementara ekornya panjang ke atas.")
print("")
print("  Akibatnya: menganggarkan cadangan sebesar EMV berarti")
tercukupi = sum(1 for h in hasil if h <= total_emv) / len(hasil)
print("  cukup pada " + ("%.0f%%" % (tercukupi * 100))
      + " kemungkinan saja. Untuk aman pada")
print("  80% kemungkinan, cadangannya harus Rp "
      + f"{persentil(hasil, 80):,}".replace(",", ".") + ".")

# --------------------------------------------
# 6. Dua jenis cadangan
# --------------------------------------------
print("")
print("--- cadangan kontinjensi vs cadangan manajemen ---")
JENIS = [
    ("Kontinjensi", "risiko yang SUDAH dikenali",
     "dipegang manajer proyek", "boleh dipakai tanpa izin baru"),
    ("Manajemen",   "risiko yang BELUM terpikirkan",
     "dipegang pimpinan", "butuh persetujuan untuk dipakai"),
]
for nama, untuk, siapa, izin in JENIS:
    print("  " + nama)
    print("      untuk  : " + untuk)
    print("      pemegang: " + siapa)
    print("      aturan : " + izin)
print("")
print("  Memisahkan keduanya penting. Kalau semua cadangan")
print("  dipegang manajer proyek, ia akan terpakai untuk hal")
print("  yang sudah diduga, dan tidak ada lagi yang tersisa")
print("  untuk kejutan yang sebenarnya.")

# --------------------------------------------
# 7. Risiko khas proyek TI
# --------------------------------------------
print("")
print("--- risiko yang paling sering muncul di proyek TI ---")
KHAS = [
    ("Kebutuhan tidak jelas di awal", "paling sering, paling mahal"),
    ("Pemangku kepentingan tidak sepakat", "muncul saat serah terima"),
    ("Ketergantungan pada satu orang", "bus factor satu"),
    ("Integrasi dengan sistem lama", "selalu lebih sulit dari dugaan"),
    ("Mutu data lama", "hampir selalu lebih kotor dari yang dikira"),
    ("Penolakan pengguna", "teknis benar, tetap gagal"),
]
for a, b in KHAS:
    print("  " + a.ljust(38) + b)
print("")
print("  Perhatikan: hanya SATU dari enam yang benar-benar")
print("  soal teknis. Sisanya soal orang, kesepakatan, dan data.")
print("  Di situlah proyek TI sesungguhnya gagal.")` },
  output: `--- daftar risiko (anggaran proyek Rp 300 juta) ---
  risiko                                  pel        dampak           EMV  pita   tingkat
  Integrasi dengan sistem lama gagal     0.40    90.000.000    36.000.000  2x3    TINGGI
  Pengguna menolak memakai sistem        0.20   150.000.000    30.000.000  2x3    TINGGI
  Kebutuhan berubah di tengah jalan      0.70    40.000.000    28.000.000  3x2    TINGGI
  Kebocoran data saat uji coba           0.05   400.000.000    20.000.000  1x3    sedang
  Satu anggota tim keluar                0.30    60.000.000    18.000.000  2x2    sedang
  Data lama kotor, perlu dibersihkan     0.60    25.000.000    15.000.000  3x1    sedang
  Peladen produksi terlambat datang      0.25    30.000.000     7.500.000  2x2    sedang
  ------------------------------------------------------------------------------
  TOTAL EMV                                                   154.500.000

  Kolom pita: peluang x dampak, tiap sumbu tiga tingkat.
  Perhatikan bahwa urutan matriks TIDAK sama dengan
  urutan EMV. 'Kebocoran data' EMV-nya nomor empat tapi
  matriksnya cuma sedang, karena peluangnya sangat kecil.
  Keduanya memang menjawab pertanyaan berbeda: EMV
  meratakan keduanya jadi satu angka, matriks
  MEMISAHKANNYA supaya penanganannya bisa berbeda.

  EMV = peluang x dampak. Ia BUKAN ramalan biaya yang
  akan keluar -- tidak semua risiko akan terjadi.
  Ia dasar untuk menentukan besar cadangan, dan untuk
  MENGURUTKAN risiko mana yang layak ditangani lebih dulu.

  Total EMV 52% dari anggaran. Proyek dengan cadangan
  10% sedang bertaruh bahwa sebagian besar risikonya
  tidak akan terjadi.

--- dua risiko dengan EMV mirip, penanganan berbeda ---
  Kebutuhan berubah     peluang  70%   dampak Rp   40.000.000   EMV Rp 28.000.000
  Kebocoran data        peluang   5%   dampak Rp  400.000.000   EMV Rp 20.000.000

  EMV-nya beda 40% saja, tapi penanganannya berlawanan:

  Kebutuhan berubah HAMPIR PASTI terjadi. Jangan dicegah
  -- SIAPKAN mekanismenya: prosedur pengendalian
  perubahan dan cadangan waktu.

  Kebocoran data hampir pasti TIDAK terjadi, tapi kalau
  terjadi bisa mematikan proyeknya. Yang dibutuhkan
  bukan cadangan uang -- melainkan pencegahan, dan
  rencana kalau tetap terjadi.

  Aturan praktisnya: risiko berpeluang tinggi diurus
  dengan PROSES; risiko berdampak besar diurus dengan
  PENCEGAHAN dan RENCANA DARURAT.

--- empat tanggapan ---
  Hindari   ubah rencana supaya risikonya hilang
      contoh: batalkan integrasi otomatis, pakai impor manual
  Alihkan   serahkan akibatnya ke pihak lain
      contoh: asuransi, klausul denda di kontrak vendor
  Kurangi   turunkan peluang atau dampaknya
      contoh: purwarupa integrasi lebih awal, cadangkan data
  Terima    sadar menanggungnya, siapkan cadangan
      contoh: sediakan dana dan waktu cadangan

  'Terima' adalah pilihan yang SAH, bukan kelalaian --
  selama diputuskan sadar dan dicatat. Yang salah
  adalah menerima tanpa menyadarinya.

--- apakah mitigasinya sepadan? ---
  tindakan                                   EMV turun         biaya  hasil
  Purwarupa integrasi 2 minggu di awal      27.000.000    15.000.000  SEPADAN
  Bayar konsultan pembersih data            10.000.000    20.000.000  tidak sepadan
  Uji penetrasi sebelum rilis               16.000.000    12.000.000  SEPADAN
  Rekrut satu orang cadangan                 9.000.000    50.000.000  tidak sepadan

  Baris terakhir tidak sepadan menurut hitungan uang.
  Tapi hitungan uang bukan satu-satunya pertimbangan:
  kalau orang itu satu-satunya yang paham modul inti,
  dampaknya bukan Rp 60 juta melainkan proyek berhenti.

  EMV menolong MENGURUTKAN, bukan memutuskan sendiri.

--- simulasi: berapa yang benar-benar keluar? ---
  20000 putaran, tiap risiko diundi sendiri

  ukuran                      biaya risiko
  terbaik (P0)                           0
  P50 (median)                 130.000.000
  P80                          215.000.000
  P90                          305.000.000
  P95                          400.000.000
  terburuk                     795.000.000
  rata-rata (= EMV)            154.220.250

  Rata-ratanya cocok dengan total EMV -- itu memang
  artinya. Tapi lihat sebarannya: median lebih RENDAH
  daripada rata-rata, sementara ekornya panjang ke atas.

  Akibatnya: menganggarkan cadangan sebesar EMV berarti
  cukup pada 57% kemungkinan saja. Untuk aman pada
  80% kemungkinan, cadangannya harus Rp 215.000.000.

--- cadangan kontinjensi vs cadangan manajemen ---
  Kontinjensi
      untuk  : risiko yang SUDAH dikenali
      pemegang: dipegang manajer proyek
      aturan : boleh dipakai tanpa izin baru
  Manajemen
      untuk  : risiko yang BELUM terpikirkan
      pemegang: dipegang pimpinan
      aturan : butuh persetujuan untuk dipakai

  Memisahkan keduanya penting. Kalau semua cadangan
  dipegang manajer proyek, ia akan terpakai untuk hal
  yang sudah diduga, dan tidak ada lagi yang tersisa
  untuk kejutan yang sebenarnya.

--- risiko yang paling sering muncul di proyek TI ---
  Kebutuhan tidak jelas di awal         paling sering, paling mahal
  Pemangku kepentingan tidak sepakat    muncul saat serah terima
  Ketergantungan pada satu orang        bus factor satu
  Integrasi dengan sistem lama          selalu lebih sulit dari dugaan
  Mutu data lama                        hampir selalu lebih kotor dari yang dikira
  Penolakan pengguna                    teknis benar, tetap gagal

  Perhatikan: hanya SATU dari enam yang benar-benar
  soal teknis. Sisanya soal orang, kesepakatan, dan data.
  Di situlah proyek TI sesungguhnya gagal.`,

  proyek: [
    {
      nama: 'Sistem Informasi Laundry (proyek MPI kelompok)',
      isi: `Risiko dikelola dengan COBIT 2019 yang memisahkan dua tingkat. Di **EDM03**, direktur menetapkan selera risiko sekali di awal: proyek tidak menerima risiko yang bisa menggeser serah terima lebih dari 3 hari kerja, menambah biaya melebihi cadangan Rp 2.454.200, atau membuka data pribadi pelanggan. Di **APO12**, PM memperbarui profil risiko setiap Jumat. Karena direktur dan PM dirangkap satu orang di perusahaan kecil, pemisahannya dijaga lewat jenis keputusan.

Ada sembilan risiko awal, dan keempat jenis respons terpakai: permintaan fitur baru dihindari dengan membekukan SRS, kasir yang sulit beradaptasi dikurangi dengan pelatihan dan rilis bertahap, gangguan server dialihkan ke penyedia hosting dengan pencadangan harian, dan estimasi durasi yang meleset diterima dengan cadangan 10%. Dua risiko baru muncul di tengah jalan, dan keduanya diambil dari riwayat Git: kode yang bertabrakan antarcabang, dan 76,7% commit yang dibuat di luar jam kerja.

Dari lima indikator, satu terlewati: aktivitas kritis terlambat lebih dari 1 hari kerja (4.4 terlambat 4 hari kerja). Langkah lanjutan: analisis kuantitatif tidak dihitung per risiko, dan cadangannya ditetapkan rata 10%. Menghitung nilai harapan setiap risiko akan menunjukkan apakah 10% itu cukup.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menetapkan cadangan proyek sebesar total nilai harapan risikonya.',
      kenapa: 'Sebaran biaya risiko melenceng ke kanan karena batas bawahnya nol sementara batas atasnya jumlah seluruh dampak. Cadangan sebesar nilai harapan karenanya hanya cukup pada sekitar lima puluh tujuh persen kemungkinan, sehingga dua dari lima kali harus meminta tambahan di tengah proyek.',
      benar: 'Jalankan simulasi lalu ambil persentil sesuai tingkat keyakinan yang diinginkan, dan sebutkan tingkat keyakinannya secara terbuka.'
    },
    {
      salah: 'Mengurutkan risiko hanya dengan nilai harapan.',
      kenapa: 'Nilai harapan meratakan peluang dan dampak menjadi satu angka, sehingga risiko berpeluang tinggi berdampak sedang terlihat setara dengan risiko berpeluang sangat kecil berdampak sangat besar. Padahal penanganan keduanya berlawanan: yang pertama butuh proses, yang kedua butuh pencegahan.',
      benar: 'Pakai nilai harapan untuk mengurutkan, dan matriks peluang dikali dampak untuk menentukan bentuk penanganannya.'
    },
    {
      salah: 'Menulis daftar risiko tanpa menyebut pemilik tiap risiko.',
      kenapa: 'Risiko tanpa pemilik tidak dipantau siapa pun, sehingga baru diingat setelah terjadi. Dokumen risikonya lengkap dan tetap tidak berpengaruh apa pun pada jalannya proyek.',
      benar: 'Tetapkan satu nama untuk tiap risiko, beserta tanda apa yang harus ia pantau dan kapan ia melaporkannya.'
    },
    {
      salah: 'Menganggap menerima risiko sebagai bentuk kelalaian.',
      kenapa: 'Sebagian risiko tidak sepadan untuk dicegah, sehingga menerimanya sambil menyiapkan cadangan adalah keputusan yang benar. Yang salah adalah menerima tanpa menyadari, karena tidak ada cadangan yang disiapkan untuk sesuatu yang tidak pernah diakui.',
      benar: 'Catat keputusan menerima secara tertulis beserta cadangan yang disiapkan untuknya.'
    },
    {
      salah: 'Menolak mitigasi hanya karena biayanya melebihi penurunan nilai harapannya.',
      kenapa: 'Angka dampak dalam daftar risiko sering hanya mencakup biaya yang mudah dihitung. Kehilangan satu-satunya orang yang memahami modul inti tidak berdampak sebesar gajinya, melainkan menghentikan proyek, dan itu tidak tertangkap di kolom dampaknya.',
      benar: 'Pakai perbandingan biaya terhadap penurunan nilai harapan untuk mengurutkan, lalu tinjau ulang risiko yang dampaknya melebihi angka di kolom.'
    },
    {
      salah: 'Menggabungkan cadangan kontinjensi dan cadangan manajemen dalam satu pos.',
      kenapa: 'Cadangan yang dipegang manajer proyek akan terpakai untuk risiko yang sudah diduga, karena itulah yang muncul lebih dulu. Ketika kejutan yang sebenarnya datang, tidak ada lagi yang tersisa dan tidak ada jalur untuk memintanya.',
      benar: 'Pisahkan keduanya dengan pemegang dan aturan pemakaian yang berbeda, dan tetapkan siapa yang berwenang melepas cadangan manajemen.'
    },
    {
      salah: 'Menyusun daftar risiko di awal proyek lalu tidak meninjaunya lagi.',
      kenapa: 'Risiko berubah sepanjang proyek: sebagian lewat tanpa terjadi, sebagian peluangnya naik, dan yang baru muncul dari keputusan yang diambil di tengah jalan. Daftar yang tidak ditinjau berhenti menggambarkan keadaan setelah beberapa pekan.',
      benar: 'Tinjau daftar risiko pada setiap tonggak atau setiap bulan, lalu perbarui peluang, dampak, dan tanggapannya.'
    },
    {
      salah: 'Mengandaikan risiko saling bebas ketika menghitung cadangan.',
      kenapa: 'Di proyek nyata risiko saling memicu: kebutuhan yang berubah membuat jadwal molor, jadwal yang molor membuat tim kelelahan, dan tim yang kelelahan membuat orang keluar. Ekor atas sebarannya karenanya lebih tebal daripada yang dihitung dengan andaian saling bebas.',
      benar: 'Baca hasil simulasi sebagai batas bawah, lalu telusuri risiko mana yang bisa memicu risiko lain dan potong rantai pemicunya.'
    }
  ],

  analogi: `Bayangkan kamu **menyiapkan uang untuk perbaikan motor** selama setahun.

Kamu daftar kemungkinannya. Ban bocor, peluang tinggi, biaya kecil. Rantai putus, peluang sedang, biaya sedang. Mesin turun, peluang kecil, biaya besar.

Kamu hitung rata-ratanya, dapat **satu juta**, dan menyiapkan satu juta.

Setahun berjalan. Berapa kali satu juta itu cukup?

Kalau kamu jalani seribu tahun yang berbeda, rata-rata pengeluarannya **memang** satu juta. Itu benar.

Tetapi lihat bentuknya. Pada banyak tahun, kamu cuma tambal ban dua kali — **dua ratus ribu**, jauh di bawah satu juta. Pada beberapa tahun, mesinnya turun — **lima juta**, jauh di atas.

Rata-rata satu juta itu ditarik ke atas oleh sedikit tahun yang buruk. Tahun yang **biasa** justru menghabiskan lebih sedikit.

Akibatnya: satu juta cukup pada sebagian besar tahun — tetapi **tidak cukup** pada tahun-tahun yang justru paling kamu butuhkan uangnya.

Dan itulah masalahnya. Cadangan tidak disiapkan untuk tahun yang biasa; ia disiapkan untuk tahun yang buruk.

Kalau kamu ingin aman pada delapan dari sepuluh tahun, kamu tidak menyiapkan rata-rata. Kamu menyiapkan **jauh di atas rata-rata**.

Dan satu hal lagi yang membuatnya lebih buruk: kerusakan **saling memicu**. Rantai yang lama tidak diganti merusak gir. Gir yang rusak membebani mesin.

Jadi tahun buruk bukan cuma tahun yang kebetulan sial — ia tahun di mana **satu kelalaian menyeret yang lain**.`,

  latihan: [
    'Susun daftar risiko sepuluh baris untuk satu proyek, lengkap dengan peluang, dampak, pemilik, dan tanggapan.',
    'Hitung EMV tiap risiko dan totalnya, lalu bandingkan urutannya dengan urutan matriks peluang dikali dampak.',
    'Jelaskan kenapa dua risiko dengan EMV mirip bisa menuntut penanganan yang berlawanan.',
    'Berikan satu contoh nyata untuk tiap tanggapan risiko: hindari, alihkan, kurangi, dan terima.',
    'Hitung apakah tiga tindakan mitigasi sepadan, dengan membandingkan penurunan EMV terhadap biayanya.',
    'Berikan satu contoh mitigasi yang tidak sepadan menurut hitungan uang tetapi tetap layak dikerjakan, beserta alasannya.',
    'Jalankan simulasi ribuan putaran untuk daftar risikomu, lalu bandingkan median, rata-rata, dan persentil delapan puluh.',
    'Jelaskan kenapa cadangan sebesar EMV total tidak cukup pada separuh kemungkinan.',
    'Jelaskan beda cadangan kontinjensi dan cadangan manajemen, dan apa yang terjadi kalau keduanya digabung.',
    'Cari dua risiko di daftarmu yang bisa saling memicu, lalu usulkan cara memotong rantainya.'
  ],
  kunci: [
    {
      petunjuk: 'Tulis kejadiannya, bukan topiknya. "Integrasi" bukan risiko; "API penyedia berubah tanpa pemberitahuan" adalah risiko.',
      jawab: `| Risiko | Peluang | Dampak | Pemilik | Tanggapan |
|---|---|---|---|---|
| R1 API pihak ketiga berubah | 0,30 | Rp12 jt | Mahasiswa 2 | kurangi: bungkus di satu modul |
| R2 kebutuhan berubah | 0,70 | Rp6 jt | Ketua proyek | terima: cadangan 5 hari |
| R3 satu programmer berhalangan 2 pekan | 0,25 | Rp10 jt | Ketua proyek | kurangi: setiap modul dikenal 2 orang |
| R4 data lama kotor | 0,60 | Rp4 jt | Mahasiswa 3 | kurangi: periksa contoh datanya di pekan 1 |
| R5 peladen terlambat tersedia | 0,20 | Rp3 jt | Mahasiswa 2 | alihkan: tulis di perjanjian dengan penyedia |
| R6 pengguna menolak memakai | 0,20 | Rp20 jt | Ketua proyek | kurangi: libatkan sejak rancangan |
| R7 data pribadi bocor saat uji | 0,05 | Rp60 jt | Mahasiswa 3 | hindari: pakai data rekaan |
| R8 persetujuan rancangan molor | 0,40 | Rp3 jt | Ketua proyek | kurangi: tetapkan batas menjawab 3 hari |
| R9 laptop utama rusak | 0,10 | Rp5 jt | semua | kurangi: kode didorong setiap hari |
| R10 uji pengguna sepi peserta | 0,35 | Rp2 jt | Mahasiswa 4 | terima: siapkan 2 jadwal |

Angkanya contoh. Yang tidak boleh kosong adalah kolom **pemilik**, dan isinya satu orang. "Semua" di R9 sebenarnya contoh yang buruk: ganti dengan satu nama yang memeriksa setiap Jumat.`
    },
    {
      petunjuk: 'Kalikan peluang dengan dampak, lalu urutkan. Untuk matriks, ubah keduanya menjadi 1, 2, 3 dulu.',
      bahasa: 'python',
      kode: `R = {"R1 API berubah": (0.30, 12), "R2 kebutuhan berubah": (0.70, 6), "R3 programmer berhalangan": (0.25, 10), "R4 data lama kotor": (0.60, 4), "R5 peladen terlambat": (0.20, 3),
     "R6 pengguna menolak": (0.20, 20), "R7 data bocor": (0.05, 60), "R8 persetujuan molor": (0.40, 3), "R9 laptop rusak": (0.10, 5), "R10 uji sepi": (0.35, 2)}
pita_p = lambda p: 1 if p < 0.2 else 2 if p < 0.5 else 3
pita_d = lambda d: 1 if d < 5 else 2 if d < 15 else 3
emv = {n: p * d for n, (p, d) in R.items()}
urut_emv = sorted(R, key=lambda n: -emv[n])
print("risiko                      EMV    matriks")
for n in urut_emv:
    p, d = R[n]
    print(f"{n:<27}{emv[n]:5.2f}   {pita_p(p)} x {pita_d(d)} = {pita_p(p) * pita_d(d)}")
print(f"total EMV Rp{sum(emv.values()):.1f} juta")`,
      keluaran: `risiko                      EMV    matriks
R2 kebutuhan berubah        4.20   3 x 2 = 6
R6 pengguna menolak         4.00   2 x 3 = 6
R1 API berubah              3.60   2 x 2 = 4
R7 data bocor               3.00   1 x 3 = 3
R3 programmer berhalangan   2.50   2 x 2 = 4
R4 data lama kotor          2.40   3 x 1 = 3
R8 persetujuan molor        1.20   2 x 1 = 2
R10 uji sepi                0.70   2 x 1 = 2
R5 peladen terlambat        0.60   2 x 1 = 2
R9 laptop rusak             0.50   1 x 2 = 2
total EMV Rp22.7 juta`,
      catatan: `**Urutannya mirip, tetapi tidak sama.** R7 (data bocor) ada di urutan keempat menurut EMV, dan nilainya di matriks hanya 3, sama dengan R4. Padahal penanganannya sama sekali berbeda.

Matriks hanya memberi beberapa nilai, sehingga banyak yang seri. EMV memberi urutan yang jelas, tetapi menghapus keterangan apakah nilainya berasal dari peluang atau dari dampak. Pakai EMV untuk mengurutkan, dan matriks untuk memilih cara menanganinya.`
    },
    {
      petunjuk: 'Bandingkan "hampir pasti terjadi tetapi kecil" dengan "hampir tidak mungkin tetapi menghancurkan".',
      jawab: `Dari no. 1: **R4** (data lama kotor) EMV-nya Rp2,4 juta, dan **R7** (data bocor) Rp3 juta. Angkanya mirip.

- **R4: peluang 60%, dampak Rp4 juta.** Kemungkinan besar terjadi, dan proyeknya tetap hidup. Siapkan **prosesnya**: skrip pembersih, dua hari di jadwal, dan orang yang mengerjakannya.
- **R7: peluang 5%, dampak Rp60 juta.** Kemungkinan besar tidak terjadi. Tetapi menyediakan cadangan Rp3 juta tidak ada gunanya: kalau tidak terjadi, uangnya menganggur, dan kalau terjadi, uangnya tidak cukup. Yang dibutuhkan **pencegahan** (pakai data rekaan) dan rencana darurat.

**Sebabnya:** EMV adalah rata-rata dari banyak kali kejadian. Proyekmu hanya berjalan **satu kali**, jadi yang kamu alami bukan rata-ratanya, melainkan salah satu ujungnya.`
    },
    {
      petunjuk: 'Satu risiko yang sama bisa ditanggapi dengan empat cara. Coba dengan "pembayaran daring gagal".',
      jawab: `**Risikonya:** layanan pembayaran daring tidak siap saat aplikasi dirilis.

| Tanggapan | Yang dilakukan |
|---|---|
| **Hindari** | rilis pertama hanya menerima bayar tunai, sehingga layanannya tidak dibutuhkan |
| **Alihkan** | pakai penyedia yang menjamin ketersediaan di kontrak dan membayar ganti rugi |
| **Kurangi** | uji sambungannya di pekan pertama, bukan di pekan terakhir |
| **Terima** | catat di daftar risiko, siapkan dua hari cadangan dan pesan "bayar di tempat" |

Dua hal yang sering keliru:

- **Alihkan tidak menghilangkan akibatnya.** Penyedia membayar ganti rugi, tetapi pelangganmu tetap marah kepadamu.
- **Terima harus tercatat.** Kalau tidak ditulis, itu bukan menerima, melainkan lupa.`
    },
    {
      petunjuk: 'Penurunan EMV = EMV sebelum − EMV sesudah. Bandingkan dengan biaya tindakannya.',
      bahasa: 'python',
      kode: `TINDAKAN = [("R1 bungkus API di satu modul", (0.30, 12), (0.30, 4), 1.5),
            ("R3 setiap modul dikenal 2 orang", (0.25, 10), (0.25, 3), 1.0),
            ("R9 beli laptop cadangan", (0.10, 5), (0.10, 1), 6.0)]
for nama, (p0, d0), (p1, d1), biaya in TINDAKAN:
    turun = p0 * d0 - p1 * d1
    print(f"{nama:<33} EMV {p0 * d0:.2f} -> {p1 * d1:.2f}, turun {turun:.2f} jt, biaya {biaya:.1f} jt, {'sepadan' if turun > biaya else 'tidak sepadan'}")`,
      keluaran: `R1 bungkus API di satu modul      EMV 3.60 -> 1.20, turun 2.40 jt, biaya 1.5 jt, sepadan
R3 setiap modul dikenal 2 orang   EMV 2.50 -> 0.75, turun 1.75 jt, biaya 1.0 jt, sepadan
R9 beli laptop cadangan           EMV 0.50 -> 0.10, turun 0.40 jt, biaya 6.0 jt, tidak sepadan`,
      catatan: `Dua yang pertama menurunkan **dampaknya**, bukan peluangnya. API-nya tetap bisa berubah, tetapi yang harus diperbaiki hanya satu berkas.

Yang ketiga tidak sepadan. Dorong kode ke repositori setiap hari hampir tidak ada biayanya dan memberi perlindungan yang serupa. Sebelum menyimpulkan "tidak sepadan, jadi biarkan", cari dulu tindakan yang lebih murah.`
    },
    {
      petunjuk: 'Kapan kerugiannya tidak bisa diukur dengan uang, atau tidak bisa ditanggung walaupun hanya terjadi sekali?',
      jawab: `**Contoh: dua orang memeriksa skrip pemindahan data sebelum dijalankan di data asli.**

Peluang skripnya merusak data 2%, dan kerugiannya diperkirakan Rp30 juta, jadi EMV-nya Rp600 ribu. Biaya memeriksanya, termasuk latihan di salinan data, Rp2 juta. Menurut hitungan uang: tidak sepadan.

**Tetap layak dikerjakan karena:**

- **Kerugiannya tidak bisa dibatalkan.** Data yang hilang tanpa cadangan tidak bisa dibeli kembali.
- **Proyeknya hanya sekali.** EMV adalah rata-rata dari banyak proyek. Kamu tidak punya 50 proyek lain untuk menutup satu yang gagal.
- **Kepercayaan tidak masuk hitungan.** Angka Rp30 juta hanya memuat biaya perbaikannya.
- **Orang lain yang menanggung.** Kalau yang rusak data pasien atau nilai mahasiswa, menghitungnya dari kantong sendiri sudah keliru.`
    },
    {
      petunjuk: 'Undi setiap risiko: terjadi atau tidak. Jumlahkan dampaknya. Ulangi ribuan kali, lalu urutkan.',
      bahasa: 'python',
      kode: `import random
R = [(0.30, 12), (0.70, 6), (0.25, 10), (0.60, 4), (0.20, 3), (0.20, 20), (0.05, 60), (0.40, 3), (0.10, 5), (0.35, 2)]
random.seed(7)
hasil = sorted(sum(d for p, d in R if random.random() < p) for _ in range(20000))
ambil = lambda q: hasil[int(q * len(hasil))]
emv = sum(p * d for p, d in R)
print(f"total EMV      Rp{emv:.1f} jt")
print(f"rata-rata      Rp{sum(hasil) / len(hasil):.1f} jt")
print(f"median         Rp{ambil(0.5)} jt")
print(f"persentil 80   Rp{ambil(0.8)} jt")
print(f"terburuk       Rp{hasil[-1]} jt")
print(f"cadangan sebesar EMV cukup pada {100 * sum(h <= emv for h in hasil) / len(hasil):.0f}% putaran")`,
      keluaran: `total EMV      Rp22.7 jt
rata-rata      Rp22.9 jt
median         Rp19 jt
persentil 80   Rp32 jt
terburuk       Rp120 jt
cadangan sebesar EMV cukup pada 60% putaran`,
      catatan: `**Rata-ratanya sama dengan total EMV**, dan memang harus begitu. Ini cara yang bagus untuk memeriksa bahwa simulasinya benar.

**Mediannya lebih rendah** daripada rata-ratanya, karena beberapa putaran yang sangat mahal (R7 atau R6 terjadi) menarik rata-ratanya ke atas.

**Persentil 80 jauh di atas EMV.** Itu angka yang dipakai kalau kamu ingin cadangannya cukup pada 8 dari 10 kemungkinan.`
    },
    {
      petunjuk: 'EMV total adalah rata-rata. Berapa peluang hasil yang melebihi rata-ratanya?',
      jawab: `EMV total adalah **titik tengah berat** dari semua kemungkinan, bukan batas atasnya. Kira-kira separuh kemungkinan ada di bawahnya, dan separuh lagi di atasnya.

Pada simulasi no. 7, cadangan sebesar EMV cukup pada sekitar 6 dari 10 putaran. Persisnya tidak selalu 50%, karena sebarannya tidak simetris.

**Cara merasakannya:** satu risiko dengan peluang 40% dan dampak Rp10 juta punya EMV Rp4 juta. Yang benar-benar terjadi hanya dua kemungkinan: Rp0 atau Rp10 juta. Cadangan Rp4 juta tidak pernah pas untuk keduanya: berlebih pada 60% kemungkinan, dan kurang Rp6 juta pada 40% sisanya.

Kalau kamu ingin cadangan yang cukup dengan keyakinan tertentu, tanyakan **persentilnya**, bukan rata-ratanya.`
    },
    {
      petunjuk: 'Yang satu untuk hal yang sudah ada di daftar. Yang satu lagi untuk hal yang tidak terpikirkan.',
      jawab: `| | Kontinjensi | Manajemen |
|---|---|---|
| Untuk | risiko yang sudah dikenali | kejutan yang belum terpikirkan |
| Dipegang | manajer proyek | sponsor atau pimpinan |
| Memakainya | langsung, lalu dicatat | butuh persetujuan |
| Letaknya | di dalam baseline | di luar baseline |

**Kalau keduanya digabung** dan dipegang manajer proyek, uangnya akan terpakai untuk hal yang sudah diduga, sedikit demi sedikit. Saat kejutan yang sebenarnya datang, cadangannya sudah habis.

Sponsor juga kehilangan peringatan dini. Permintaan memakai cadangan manajemen adalah tanda bahwa ada sesuatu yang tidak dikenali di awal. Tanpa pemisahan, tanda itu tidak pernah muncul.`
    },
    {
      petunjuk: 'Kalau R8 terjadi, apakah peluang risiko lain ikut naik?',
      jawab: `**Rantai di daftar no. 1:** R8 (persetujuan rancangan molor) → R2 (kebutuhan berubah).

Makin lama persetujuannya menunggu, makin banyak orang yang membaca rancangannya dan mengusulkan hal baru. Tim yang tidak sabar juga mulai membangun dari rancangan yang belum disetujui, sehingga perubahannya menjadi mahal.

**Memotongnya:**

- **Tetapkan aturan diam:** kalau dalam 3 hari kerja tidak ada tanggapan, rancangannya dianggap disetujui. Tulis ini di piagam supaya disepakati sejak awal.
- **Setujui per bagian.** Rancangan data bisa disetujui duluan, sehingga timnya bekerja pada bagian yang sudah pasti.
- Usulan baru yang datang selama menunggu masuk ke **daftar perubahan**, bukan ke rancangannya.

**Kenapa ini penting untuk hitungan:** simulasi di no. 7 mengundi setiap risiko sendiri-sendiri. Kalau dua risiko saling memicu, hasil terburuknya lebih sering terjadi daripada yang ditunjukkan simulasinya.`
    }
  ]
});


TOPICS.push({
  id: 'mpi-evm',
  judul: 'Pengendalian Proyek & Earned Value',
  kategori: 'mpi',
  tag: ['earned value', 'PV EV AC', 'SPI', 'CPI', 'EAC', 'TCPI', 'laporan status'],
  ringkas: 'Empat puluh persen selesai, uang terpakai separuh — dan kekurangannya sudah bisa dihitung sekarang.',

  fungsi: `**Mengetahui, di tengah jalan, apakah rencananya masih berlaku.**

Terpakai di:

- **Laporan status** proyek atau kemajuan tugas akhir
- **Meramalkan** biaya dan tanggal akhir dari data separuh jalan
- **Membuktikan** bahwa target sudah mustahil, dengan angka
- **Kerja nyata** — EVM dipakai di hampir semua proyek berkontrak

Yang paling mengubah cara melapor: **"80 persen selesai" tidak bisa diperiksa siapa pun.**

Earned Value menggantinya dengan angka: nilai pekerjaan yang benar-benar selesai, diukur dengan **harga rencana** — sehingga kemajuan, biaya, dan jadwal bisa dibandingkan dalam satuan yang sama.

Dan temuan yang paling berguna: **CPI cenderung menetap** begitu seperlima pekerjaan berjalan. Janji *"nanti kami kejar"* hampir selalu tidak terbukti, dan itu bisa ditunjukkan dengan tabel, bukan diperdebatkan.`,

  feynman: {
    inti: `Bayangkan memborongkan pagar 100 meter seharga Rp 10 juta, dikerjakan sepuluh hari. Di hari ke-5 kamu bertanya, "Sudah sampai mana?"

Jawaban "lumayan, Pak" tidak bisa diperiksa. Earned value memaksa tiga angka. **Rencananya**, di hari ke-5 seharusnya 50 meter selesai, senilai Rp 5 juta (PV). **Kenyataannya**, baru 40 meter, jadi nilainya Rp 4 juta (EV). Dan **uang yang sudah keluar** ternyata Rp 5 juta (AC).

Dari situ dua pertanyaan terjawab tanpa debat. Jadwalnya: EV/PV = 0,8, jadi pekerjaannya baru 80% dari yang seharusnya. Biayanya: EV/AC = 0,8, jadi setiap rupiah baru menghasilkan 80 sen pekerjaan. Dan bila kinerja biaya itu berlanjut, total biayanya bisa ditebak sekarang: 10 juta dibagi 0,8 sama dengan Rp 12,5 juta.

Satu syarat: angka-angka itu hanya sejujur cara mengukurnya. AC yang dicatat sama dengan rencana, bukan dari pengeluaran sebenarnya, akan selalu memberi CPI sempurna.`,
    istilah: [
      { awam: 'nilai pekerjaan yang seharusnya sudah selesai', teknis: 'PV (planned value)' },
      { awam: 'nilai pekerjaan yang benar-benar selesai', teknis: 'EV (earned value)' },
      { awam: 'uang yang sudah keluar', teknis: 'AC (actual cost)' },
      { awam: 'seberapa cepat dibanding rencana', teknis: 'SPI = EV / PV' },
      { awam: 'seberapa hemat dibanding rencana', teknis: 'CPI = EV / AC' },
      { awam: 'tebakan total biaya akhir', teknis: 'EAC = BAC / CPI' },
      { awam: 'seluruh anggaran pekerjaan', teknis: 'BAC (budget at completion)' }
    ],
    uji: [
      'Kenapa "80 persen selesai" tanpa ukuran yang bisa diperiksa tidak berguna?',
      'Bagaimana SPI keseluruhan bisa 1,00 padahal ada aktivitas kritis yang terlambat?',
      'Kenapa CPI tidak bermakna bila AC dicatat sama dengan anggaran?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa melaporkan status proyek dengan angka yang tidak bisa dibantah, dan meramalkan biaya akhirnya dari data separuh jalan.`,
    alat: [
      'Spreadsheet',
      'Data anggaran dan kemajuan proyekmu sendiri'
    ],
    langkah: [
      { judul: 'Sepakati aturan pengukuran SEBELUM mulai',
        isi: `0/100, 50/50, atau persentase.

Memilihnya belakangan memungkinkan aturan yang hasilnya paling menyenangkan yang dipilih — dan angka yang bisa dipilih setelah melihat hasilnya berhenti menjadi ukuran.` },
      { judul: 'Pecah paket kerja sampai kecil',
        isi: `Aturan 0/100 adalah yang paling jujur, tetapi ia butuh paket yang **kecil**.

Kalau satu paket makan tiga bulan, grafiknya datar selama tiga bulan dan tidak memberi informasi apa pun. Pecah sampai paling lama satu atau dua periode pelaporan.` },
      { judul: 'Catat tiga angka tiap periode',
        isi: `- **PV** — nilai yang seharusnya selesai
- **EV** — nilai yang benar-benar selesai, dengan **harga rencana**
- **AC** — uang yang sudah keluar

Yang tengah itu kuncinya. Paket beranggaran 10 juta yang selesai bernilai EV 10 juta, entah biayanya 8 atau 25 juta.` },
      { judul: 'Hitung selisih dan indeksnya',
        isi: `- \`SV = EV - PV\` dan \`CV = EV - AC\`
- \`SPI = EV / PV\` dan \`CPI = EV / AC\`

Indeksnya lebih berguna karena tanpa satuan. Bacaan cepat: CPI 0,83 berarti tiap seribu rupiah menghasilkan 830 rupiah pekerjaan.` },
      { judul: 'Perhatikan pergerakan CPI antar periode',
        isi: `Cetak kolomnya berurutan. Kalau ia hampir tidak bergerak setelah beberapa periode, itu **bukan kebetulan** — ia mengukur sesuatu yang struktural.

Dan itu berarti janji akan dikejar di paruh kedua mengandaikan sesuatu yang belum pernah terjadi.` },
      { judul: 'Ramalkan dengan tiga cara, sebutkan andaiannya',
        isi: `- naif: \`EAC = BAC\`
- pakai CPI: \`EAC = BAC / CPI\`
- CPI dan SPI: \`EAC = AC + (BAC - EV) / (CPI x SPI)\`

Cara naif hampir selalu salah, dan paling sering dipakai — karena ia satu-satunya yang tidak menghasilkan kabar buruk.` },
      { judul: 'Hitung ETC dan VAC',
        isi: `- \`ETC = EAC - AC\` — sisa biaya yang dibutuhkan
- \`VAC = BAC - EAC\` — negatif berarti kekurangan

Nyatakan kekurangannya sebagai **persentase anggaran**. Angka itu yang akan dipahami sponsor.` },
      { judul: 'Hitung TCPI dan bandingkan dengan CPI',
        isi: `- \`TCPI = (BAC - EV) / (BAC - AC)\`

Kalau TCPI jauh di atas CPI yang sudah tercapai, targetnya bukan menantang — ia **mustahil**, dan sekarang kata itu punya angka di belakangnya.` },
      { judul: 'Ubah percakapannya',
        isi: `Dengan angka itu, pindahkan pembicaraan dari *"apakah tim cukup berusaha"* menjadi **"anggarannya kurang sekian persen, atau lingkupnya dipotong sekian"**.

Pertanyaan kedua bisa dijawab. Yang pertama cuma menghasilkan tekanan — dan tekanan pada tim ber-CPI rendah biasanya menurunkannya lebih lanjut.` },
      { judul: 'Jangan pakai SPI di tahap akhir',
        isi: `SPI **selalu** kembali ke 1,0 di akhir proyek, bahkan proyek yang terlambat berbulan-bulan — karena akhirnya \`EV = PV = BAC\`.

Untuk tahap akhir, bandingkan tanggal langsung.` }
    ],
    cek: [
      'Aturan pengukuran EV-mu ditetapkan sebelum satu paket kerja pun dimulai',
      'Kamu bisa menyebutkan kekurangan anggaran sebagai persentase, dari data separuh jalan',
      'Laporanmu memuat TCPI beserta perbandingannya dengan CPI yang sudah tercapai'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa CPI hampir tidak pernah membaik',

  konsep: `
Merencanakan proyek itu bagian yang mudah. Bagian yang sulit: **mengetahui, di tengah jalan, apakah rencananya masih berlaku.**

**Kenapa "80 persen selesai" tidak berarti apa-apa**

Laporan seperti itu punya tiga masalah: **tidak bisa diperiksa** siapa pun, **tidak menyebut biaya**, dan **tidak menyebut jadwal**.

Dan gejala yang paling dikenal: *"90 persen selesai"* yang bertahan berminggu-minggu.

Earned Value menghapus masalah ini dengan mengubah kemajuan menjadi **uang**, sehingga kemajuan, biaya, dan jadwal bisa dibandingkan dalam satuan yang sama.

**Tiga angka dasar**

- **PV** — *Planned Value*, nilai pekerjaan yang **seharusnya** selesai
- **EV** — *Earned Value*, nilai pekerjaan yang **benar-benar** selesai
- **AC** — *Actual Cost*, uang yang **sudah** dikeluarkan

Kuncinya: **EV diukur dengan harga rencana**, bukan harga sebenarnya. Paket kerja beranggaran sepuluh juta yang selesai seluruhnya bernilai EV sepuluh juta — entah biayanya delapan juta atau dua puluh lima juta.

Itulah yang membuat perbandingannya masuk akal.

**Dua selisih, dua indeks**

| Ukuran | Rumus | Artinya kalau negatif / di bawah satu |
|---|---|---|
| **SV** | \`EV - PV\` | terlambat |
| **CV** | \`EV - AC\` | kebablasan biaya |
| **SPI** | \`EV / PV\` | terlambat |
| **CPI** | \`EV / AC\` | kebablasan biaya |

Indeksnya lebih berguna karena **tanpa satuan** — bisa dibandingkan antar proyek dan antar waktu.

Bacaan cepatnya: **CPI 0,83 berarti tiap seribu rupiah yang dikeluarkan menghasilkan 830 rupiah pekerjaan.**

**Pola yang paling berguna diketahui**

Pada proyek nyata, **CPI cenderung menetap** begitu sekitar seperlima pekerjaan berjalan, dan jarang membaik dengan sendirinya.

Akibatnya penting: janji *"nanti kami kejar"* hampir selalu tidak terbukti. Kalau CPI 0,83 di bulan ketiga, ia masih sekitar 0,83 di bulan kesembilan.

**Ramalan biaya akhir**

- **naif** — \`EAC = BAC\`, mengandaikan sisanya sesuai anggaran
- **pakai CPI** — \`EAC = BAC / CPI\`, mengandaikan borosnya berlanjut
- **CPI dan SPI** — \`EAC = AC + (BAC - EV) / (CPI x SPI)\`, mengandaikan borosnya **dan** terlambatnya

Turunannya: **ETC** = \`EAC - AC\` (sisa biaya), dan **VAC** = \`BAC - EAC\` (selisih akhir; negatif berarti kekurangan).

Cara naif hampir selalu salah, dan ia yang paling sering dipakai — karena ia satu-satunya yang tidak menghasilkan kabar buruk.

**TCPI: apakah targetnya masih mungkin**

\`TCPI = (BAC - EV) / (BAC - AC)\`

Ia efisiensi yang harus dicapai pada **sisa** pekerjaan supaya anggarannya tetap terpenuhi.

Bandingkan dengan CPI yang **sudah** tercapai. Kalau TCPI jauh di atasnya, targetnya bukan menantang — ia **mustahil**. Yang harus diubah anggarannya atau lingkupnya, bukan tekanan ke timnya.

**Cara mengukur EV harus disepakati dulu**

| Aturan | Saat mulai | Saat selesai | Catatan |
|---|---|---|---|
| **0/100** | 0% | 100% | paling jujur, tapi kasar |
| **50/50** | 50% | 100% | kompromi yang lazim |
| **persen** | menurut laporan tim | | paling rawan |

Aturan **0/100** membuat paket yang belum selesai bernilai nol. Terasa kejam, dan justru itu gunanya: ia **menghapus** laporan "90 persen selesai".

Syaratnya paket kerjanya harus **kecil**. Kalau satu paket makan tiga bulan, aturan 0/100 membuat grafiknya datar terlalu lama untuk berguna.

**Batasnya**

SPI punya kelemahan yang harus diketahui: **ia kembali ke 1,0 di akhir proyek**, bahkan proyek yang sangat terlambat — karena pada akhirnya \`EV = PV = BAC\`. Untuk mengukur keterlambatan mendekati akhir, pakai jadwal langsung, bukan SPI.

Dan EVM mengukur **kemajuan terhadap rencana**, bukan **nilai bagi pengguna**. Proyek bisa punya CPI 1,0 sempurna sambil membangun hal yang tidak dibutuhkan siapa pun.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# CPI MENETAP, DAN ITU MERAMALKAN SEGALANYA\n#\n#   bln     SPI     CPI\n#     1   0.750   0.833\n#     2   0.780   0.848\n#     3   0.776   0.825\n#     4   0.783   0.833\n#     5   0.778   0.820\n#     6   0.800   0.828\n#\n# Enam bulan, CPI hampir tidak bergerak: 0.82-0.85.\n#\n# Dari bulan 6 (40% selesai, Rp 145 juta terpakai):\n#   EAC = BAC / CPI  = Rp 362.500.000\n#   VAC = BAC - EAC  = Rp -62.500.000  (kurang 21%)\n#   TCPI             = 1.161\n#\n# Sisanya harus dikerjakan dengan efisiensi 1.161,\n# padahal timnya belum pernah melewati 0.85.',
      penjelasan: `
Kolom CPI di tabel itu memuat temuan paling berguna dari seluruh Earned Value, dan ia mudah terlewat karena angkanya **tidak berubah**.

Perhatikan: 0,833 lalu 0,848 lalu 0,825 lalu 0,833 lalu 0,820 lalu 0,828. Enam bulan, dan ia bergoyang dalam rentang tiga persen.

Pola ini bukan kebetulan pada proyek ini. Ia **lazim diamati pada proyek nyata**: begitu sekitar seperlima pekerjaan berjalan, CPI menetap dan jarang membaik dengan sendirinya.

Kenapa? Karena CPI mengukur sesuatu yang **struktural**, bukan sesuatu yang berubah dari hari ke hari.

Kalau CPI 0,83, penyebabnya biasanya salah satu dari beberapa hal yang **tidak akan hilang sendiri**: estimasi awalnya terlalu murah, timnya kurang berpengalaman untuk pekerjaan ini, produktivitasnya tergerus rapat dan gangguan, atau perkakasnya menghambat.

Tidak satu pun dari itu berubah karena bulan berganti.

Sekarang lihat akibatnya pada satu percakapan yang terjadi di hampir setiap proyek.

Di bulan keenam, kabar buruknya sampai ke pimpinan: uang terpakai 145 juta dari 300 juta, tetapi pekerjaannya baru 40 persen. Tim berjanji: *"nanti kami kejar di paruh kedua."*

Janji itu terasa masuk akal. Timnya sudah lebih paham sistemnya sekarang, hambatan awal sudah lewat, dan semua orang bersungguh-sungguh.

Tetapi tabelnya sudah menjawab. CPI tidak membaik di bulan kedua, ketiga, keempat, kelima, atau keenam. Tidak ada alasan menduga ia membaik di bulan ketujuh — dan menduga sebaliknya berarti mengandaikan sesuatu yang **belum pernah terjadi** akan mulai terjadi.

Sekarang hitung apa artinya kalau CPI tetap 0,828.

Anggaran 300 juta dibagi 0,828 memberi **362,5 juta**. Kekurangannya 62,5 juta — **21 persen** dari anggaran.

Dan kalau keterlambatannya juga diperhitungkan, angkanya menjadi **416,9 juta**. Kekurangannya 39 persen.

Perhatikan **kapan** angka itu tersedia: bulan keenam dari dua belas. Masih ada separuh proyek untuk berbuat sesuatu.

Tanpa EVM, kabar yang sama datang di bulan kesebelas, ketika uangnya sudah hampir habis dan pilihannya tinggal dua — keduanya buruk.

Sekarang TCPI, yang mengubah percakapannya dari perdebatan menjadi hitungan.

Sisa pekerjaan bernilai 180 juta. Sisa uang 155 juta. Untuk tetap pas anggaran, sisanya harus dikerjakan dengan efisiensi \`180/155 = 1,161\`.

Bandingkan dengan yang sudah tercapai: **0,828**.

Timnya diminta bekerja **1,4 kali lebih efisien** daripada yang pernah mereka capai — bukan sesekali, melainkan **sepanjang sisa proyek**.

Itu bukan target yang menantang. Itu target yang **mustahil**, dan sekarang kata "mustahil" punya angka di belakangnya.

Dan di situlah nilai sesungguhnya dari perhitungan ini. Ia memindahkan percakapan dari *"apakah tim cukup berusaha"* menjadi *"anggarannya kurang 21 persen, atau lingkupnya harus dipotong sekian"*.

Pertanyaan kedua bisa dijawab. Yang pertama cuma menghasilkan tekanan, dan tekanan pada tim yang CPI-nya sudah 0,83 biasanya **menurunkannya lebih lanjut** — karena yang pertama dikorbankan pengujian dan peninjauan kode, dan keduanya kembali sebagai pengerjaan ulang.

Satu peringatan tentang SPI yang harus diketahui sebelum memakainya.

SPI **selalu kembali ke 1,0 di akhir proyek**, bahkan proyek yang terlambat berbulan-bulan. Sebabnya aritmetis: pada akhirnya seluruh pekerjaan selesai, jadi \`EV = PV = BAC\`, jadi \`SPI = 1\`.

Artinya SPI berguna di paruh awal dan **menyesatkan** menjelang akhir. Untuk mengukur keterlambatan di tahap akhir, bandingkan tanggal langsung — bukan indeksnya.
`
    }
  ],

  kode: { python: String.raw`# ============================================
# Earned Value: mengukur kemajuan dengan jujur
# ============================================

# --------------------------------------------
# 1. Kenapa "80% selesai" tidak berarti apa-apa
# --------------------------------------------
print("--- laporan yang biasa didengar ---")
LAPOR = [
    ("Modul login",      "95% selesai"),
    ("Modul transaksi",  "80% selesai"),
    ("Modul laporan",    "70% selesai"),
    ("Integrasi",        "hampir selesai"),
]
for a, b in LAPOR:
    print("  " + a.ljust(20) + b)
print("")
print("  Tiga masalah dengan laporan seperti ini:")
print("  - tidak bisa diperiksa siapa pun")
print("  - tidak menyebut apakah biayanya masih wajar")
print("  - tidak menyebut apakah jadwalnya masih tercapai")
print("")
print("  Dan yang paling sering terjadi: '90% selesai' bertahan")
print("  selama berminggu-minggu. Earned Value menghapus")
print("  masalah ini dengan mengubah kemajuan menjadi UANG.")

# --------------------------------------------
# 2. Tiga angka dasar
# --------------------------------------------
print("")
print("--- tiga angka, itu saja ---")
DASAR = [
    ("PV", "Planned Value",  "nilai pekerjaan yang SEHARUSNYA selesai"),
    ("EV", "Earned Value",   "nilai pekerjaan yang BENAR-BENAR selesai"),
    ("AC", "Actual Cost",    "uang yang SUDAH dikeluarkan"),
]
for k, n, arti in DASAR:
    print("  " + k.ljust(4) + n.ljust(16) + arti)
print("")
print("  Kuncinya: EV diukur dengan HARGA RENCANA, bukan harga")
print("  sebenarnya. Jadi kalau paket kerja beranggaran 10 juta")
print("  selesai seluruhnya, EV-nya 10 juta -- entah biayanya")
print("  8 juta atau 25 juta. Itu yang membuat perbandingannya")
print("  masuk akal.")

# --------------------------------------------
# 3. Satu proyek, dipantau enam bulan
# --------------------------------------------
BAC = 300_000_000        # Budget At Completion
# bulan: (PV kumulatif, persen pekerjaan benar-benar selesai, AC kumulatif)
JALAN = [
    (1,  20_000_000, 0.05,  18_000_000),
    (2,  50_000_000, 0.13,  46_000_000),
    (3,  85_000_000, 0.22,  80_000_000),
    (4, 115_000_000, 0.30, 108_000_000),
    (5, 135_000_000, 0.35, 128_000_000),
    (6, 150_000_000, 0.40, 145_000_000),
]

print("")
print("--- pemantauan bulanan (anggaran total Rp 300 juta) ---")
print("  " + "bln".rjust(4) + "PV".rjust(14) + "EV".rjust(14)
      + "AC".rjust(14) + "  SV".rjust(15) + "CV".rjust(15))
for bln, pv, persen, ac in JALAN:
    ev = BAC * persen
    sv = ev - pv
    cv = ev - ac
    print("  " + str(bln).rjust(4)
          + f"{pv:>14,}".replace(",", ".")
          + f"{int(ev):>14,}".replace(",", ".")
          + f"{ac:>14,}".replace(",", ".")
          + f"{int(sv):>15,}".replace(",", ".")
          + f"{int(cv):>15,}".replace(",", "."))
print("")
print("  SV = EV - PV  -> negatif berarti TERLAMBAT")
print("  CV = EV - AC  -> negatif berarti KEBABLASAN BIAYA")

# --------------------------------------------
# 4. Ubah jadi indeks supaya bisa dibandingkan
# --------------------------------------------
print("")
print("--- indeks: angka tanpa satuan, mudah dibaca ---")
print("  " + "bln".rjust(4) + "SPI".rjust(8) + "CPI".rjust(8)
      + "   arti")
for bln, pv, persen, ac in JALAN:
    ev = BAC * persen
    spi = ev / pv
    cpi = ev / ac
    if spi >= 1 and cpi >= 1:
        arti = "sehat"
    elif spi < 1 and cpi < 1:
        arti = "terlambat DAN kebablasan"
    elif spi < 1:
        arti = "terlambat, biaya masih wajar"
    else:
        arti = "cepat, tapi mahal"
    print("  " + str(bln).rjust(4) + ("%.3f" % spi).rjust(8)
          + ("%.3f" % cpi).rjust(8) + "   " + arti)
print("")
print("  SPI = EV / PV   1,0 = tepat jadwal")
print("  CPI = EV / AC   1,0 = tepat anggaran")
print("")
cpi_awal = (BAC * JALAN[1][2]) / JALAN[1][3]
cpi_akhir = (BAC * JALAN[-1][2]) / JALAN[-1][3]
print("  Bacaan cepat: CPI " + ("%.2f" % cpi_akhir)
      + " berarti tiap Rp 1.000 yang")
print("  dikeluarkan cuma menghasilkan Rp "
      + ("%.0f" % (cpi_akhir * 1000)) + " pekerjaan.")
print("")
print("  Perhatikan kolom CPI: dari bulan 2 (" + ("%.3f" % cpi_awal)
      + ") sampai bulan 6")
print("  (" + ("%.3f" % cpi_akhir) + ") ia hampir TIDAK BERGERAK.")
print("  Pola ini lazim diamati pada proyek nyata: begitu")
print("  seperlima pekerjaan berjalan, CPI cenderung menetap")
print("  dan jarang membaik dengan sendirinya.")
print("")
print("  Akibatnya penting: janji 'nanti kami kejar' hampir")
print("  selalu tidak terbukti. Kalau CPI 0,83 di bulan 3, ia")
print("  masih sekitar 0,83 di bulan 9.")

# --------------------------------------------
# 5. Ramalan: berapa biaya akhirnya nanti
# --------------------------------------------
bln, pv, persen, ac = JALAN[-1]
ev = BAC * persen
spi = ev / pv
cpi = ev / ac

print("")
print("--- ramalan dari bulan " + str(bln) + " ---")
print("  sudah selesai        : " + ("%.0f%%" % (persen * 100)))
print("  sudah dikeluarkan    : Rp " + f"{ac:,}".replace(",", "."))
print("  anggaran total       : Rp " + f"{BAC:,}".replace(",", "."))
print("")
eac_naif = BAC
eac_cpi = BAC / cpi
eac_gabung = ac + (BAC - ev) / (cpi * spi)
CARA = [
    ("Naif (masih cukup)",  eac_naif,   "andaikan sisanya sesuai anggaran"),
    ("Pakai CPI",           eac_cpi,    "andaikan borosnya berlanjut"),
    ("CPI dan SPI",         eac_gabung, "andaikan borosnya DAN terlambatnya"),
]
print("  " + "cara meramal".ljust(20) + "EAC".rjust(16))
for nama, v, catat in CARA:
    print("  " + nama.ljust(20) + f"{int(v):>16,}".replace(",", "."))
    print("      andaian: " + catat)

print("")
etc = eac_cpi - ac
vac = BAC - eac_cpi
print("  ETC (sisa biaya)  : Rp " + f"{int(etc):,}".replace(",", "."))
print("  VAC (selisih)     : Rp " + f"{int(vac):,}".replace(",", ".")
      + ("  KEKURANGAN" if vac < 0 else "  sisa"))
print("")
print("  Kekurangannya " + ("%.0f%%" % (abs(vac) / BAC * 100))
      + " dari anggaran, dan itu sudah bisa")
print("  dilihat di bulan " + str(bln) + " dari 12 -- bukan di akhir proyek.")
print("  Inilah gunanya EVM: kabar buruknya datang saat masih")
print("  ada waktu untuk berbuat sesuatu.")

# --------------------------------------------
# 6. TCPI: seberapa hemat sisanya harus dikerjakan
# --------------------------------------------
print("")
print("--- TCPI: apakah target masih mungkin? ---")
tcpi = (BAC - ev) / (BAC - ac)
print("  sisa pekerjaan  : Rp " + f"{int(BAC - ev):,}".replace(",", "."))
print("  sisa uang       : Rp " + f"{int(BAC - ac):,}".replace(",", "."))
print("  TCPI            : " + ("%.3f" % tcpi))
print("  CPI sejauh ini  : " + ("%.3f" % cpi))
print("")
if BAC - ac <= 0:
    print("  Sisa uangnya sudah NOL atau minus. Target anggaran")
    print("  mustahil dicapai, apa pun yang dilakukan.")
else:
    print("  Untuk tetap pas anggaran, sisanya harus dikerjakan")
    print("  dengan efisiensi " + ("%.3f" % tcpi) + " -- padahal sejauh ini")
    print("  timnya cuma mencapai " + ("%.3f" % cpi) + ".")
print("")
print("  Aturan praktis: kalau TCPI jauh di atas CPI yang")
print("  sudah tercapai, targetnya bukan menantang -- ia")
print("  MUSTAHIL. Yang harus diubah anggarannya atau")
print("  lingkupnya, bukan tekanan ke timnya.")

# --------------------------------------------
# 7. Kenapa cara mengukur EV harus disepakati dulu
# --------------------------------------------
print("")
print("--- tiga cara mengukur EV satu paket kerja ---")
ATURAN = [
    ("0/100",     0.0, 1.0,  "paling jujur, tapi kasar"),
    ("50/50",     0.5, 1.0,  "50% saat mulai, 50% saat selesai"),
    ("persen",    None, None, "menurut laporan tim -- paling rawan"),
]
print("  " + "aturan".ljust(10) + "saat mulai".rjust(12)
      + "saat selesai".rjust(14) + "  catatan")
for nama, mulai, selesai, catat in ATURAN:
    m = "-" if mulai is None else ("%.0f%%" % (mulai * 100))
    s = "-" if selesai is None else ("%.0f%%" % (selesai * 100))
    print("  " + nama.ljust(10) + m.rjust(12) + s.rjust(14)
          + "  " + catat)
print("")
print("  Aturan 0/100 membuat paket yang belum selesai bernilai")
print("  NOL. Terasa kejam, dan justru itu gunanya: ia menghapus")
print("  laporan '90% selesai' yang bertahan berminggu-minggu.")
print("")
print("  Syaratnya paket kerjanya harus KECIL -- kalau satu")
print("  paket makan tiga bulan, aturan 0/100 membuat grafiknya")
print("  datar terlalu lama untuk berguna.")` },
  output: `--- laporan yang biasa didengar ---
  Modul login         95% selesai
  Modul transaksi     80% selesai
  Modul laporan       70% selesai
  Integrasi           hampir selesai

  Tiga masalah dengan laporan seperti ini:
  - tidak bisa diperiksa siapa pun
  - tidak menyebut apakah biayanya masih wajar
  - tidak menyebut apakah jadwalnya masih tercapai

  Dan yang paling sering terjadi: '90% selesai' bertahan
  selama berminggu-minggu. Earned Value menghapus
  masalah ini dengan mengubah kemajuan menjadi UANG.

--- tiga angka, itu saja ---
  PV  Planned Value   nilai pekerjaan yang SEHARUSNYA selesai
  EV  Earned Value    nilai pekerjaan yang BENAR-BENAR selesai
  AC  Actual Cost     uang yang SUDAH dikeluarkan

  Kuncinya: EV diukur dengan HARGA RENCANA, bukan harga
  sebenarnya. Jadi kalau paket kerja beranggaran 10 juta
  selesai seluruhnya, EV-nya 10 juta -- entah biayanya
  8 juta atau 25 juta. Itu yang membuat perbandingannya
  masuk akal.

--- pemantauan bulanan (anggaran total Rp 300 juta) ---
   bln            PV            EV            AC             SV             CV
     1    20.000.000    15.000.000    18.000.000     -5.000.000     -3.000.000
     2    50.000.000    39.000.000    46.000.000    -11.000.000     -7.000.000
     3    85.000.000    66.000.000    80.000.000    -19.000.000    -14.000.000
     4   115.000.000    90.000.000   108.000.000    -25.000.000    -18.000.000
     5   135.000.000   105.000.000   128.000.000    -30.000.000    -23.000.000
     6   150.000.000   120.000.000   145.000.000    -30.000.000    -25.000.000

  SV = EV - PV  -> negatif berarti TERLAMBAT
  CV = EV - AC  -> negatif berarti KEBABLASAN BIAYA

--- indeks: angka tanpa satuan, mudah dibaca ---
   bln     SPI     CPI   arti
     1   0.750   0.833   terlambat DAN kebablasan
     2   0.780   0.848   terlambat DAN kebablasan
     3   0.776   0.825   terlambat DAN kebablasan
     4   0.783   0.833   terlambat DAN kebablasan
     5   0.778   0.820   terlambat DAN kebablasan
     6   0.800   0.828   terlambat DAN kebablasan

  SPI = EV / PV   1,0 = tepat jadwal
  CPI = EV / AC   1,0 = tepat anggaran

  Bacaan cepat: CPI 0.83 berarti tiap Rp 1.000 yang
  dikeluarkan cuma menghasilkan Rp 828 pekerjaan.

  Perhatikan kolom CPI: dari bulan 2 (0.848) sampai bulan 6
  (0.828) ia hampir TIDAK BERGERAK.
  Pola ini lazim diamati pada proyek nyata: begitu
  seperlima pekerjaan berjalan, CPI cenderung menetap
  dan jarang membaik dengan sendirinya.

  Akibatnya penting: janji 'nanti kami kejar' hampir
  selalu tidak terbukti. Kalau CPI 0,83 di bulan 3, ia
  masih sekitar 0,83 di bulan 9.

--- ramalan dari bulan 6 ---
  sudah selesai        : 40%
  sudah dikeluarkan    : Rp 145.000.000
  anggaran total       : Rp 300.000.000

  cara meramal                     EAC
  Naif (masih cukup)       300.000.000
      andaian: andaikan sisanya sesuai anggaran
  Pakai CPI                362.500.000
      andaian: andaikan borosnya berlanjut
  CPI dan SPI              416.875.000
      andaian: andaikan borosnya DAN terlambatnya

  ETC (sisa biaya)  : Rp 217.500.000
  VAC (selisih)     : Rp -62.500.000  KEKURANGAN

  Kekurangannya 21% dari anggaran, dan itu sudah bisa
  dilihat di bulan 6 dari 12 -- bukan di akhir proyek.
  Inilah gunanya EVM: kabar buruknya datang saat masih
  ada waktu untuk berbuat sesuatu.

--- TCPI: apakah target masih mungkin? ---
  sisa pekerjaan  : Rp 180.000.000
  sisa uang       : Rp 155.000.000
  TCPI            : 1.161
  CPI sejauh ini  : 0.828

  Untuk tetap pas anggaran, sisanya harus dikerjakan
  dengan efisiensi 1.161 -- padahal sejauh ini
  timnya cuma mencapai 0.828.

  Aturan praktis: kalau TCPI jauh di atas CPI yang
  sudah tercapai, targetnya bukan menantang -- ia
  MUSTAHIL. Yang harus diubah anggarannya atau
  lingkupnya, bukan tekanan ke timnya.

--- tiga cara mengukur EV satu paket kerja ---
  aturan      saat mulai  saat selesai  catatan
  0/100               0%          100%  paling jujur, tapi kasar
  50/50              50%          100%  50% saat mulai, 50% saat selesai
  persen               -             -  menurut laporan tim -- paling rawan

  Aturan 0/100 membuat paket yang belum selesai bernilai
  NOL. Terasa kejam, dan justru itu gunanya: ia menghapus
  laporan '90% selesai' yang bertahan berminggu-minggu.

  Syaratnya paket kerjanya harus KECIL -- kalau satu
  paket makan tiga bulan, aturan 0/100 membuat grafiknya
  datar terlalu lama untuk berguna.`,

  proyek: [
    {
      nama: 'Sistem Informasi Laundry (proyek MPI kelompok)',
      isi: `Persen selesai fase pengembangan tidak diambil dari perkiraan anggota tim, tetapi **dari riwayat Git**: commit fitur dan tampilan yang sudah masuk dibagi seluruh commit inti aktivitas itu. Contohnya aktivitas 4.4 pada 19 Juni: 4 dari 11 commit inti sudah masuk, jadi 36,4%, dan EV-nya Rp 750.000 × 4/11 = Rp 272.727. Di tanggal yang sama, seluruh proyek mencatat SPI 1,08 dan CPI 1,08.

Laporannya juga mencatat dua kejujuran. Pertama, SPI tidak pernah turun di bawah 1,00 walaupun 4.4 terlambat 4 hari kerja, karena aktivitas lain dikerjakan lebih awal dan EV total menutupinya. Karena itu kemajuan **per aktivitas** juga ditabelkan, dan keterlambatan aktivitas kritis lebih dari 1 hari kerja dijadikan indikator tersendiri.

Kedua, CPI tepat 1,00 adalah **akibat asumsi studi kasus**: biayanya simulasi, sehingga AC dicatat sama dengan anggaran. Angka yang nyata hanya persen selesai dari Git. Pelajaran yang ditulis: jam kerja aktual dicatat setiap hari supaya AC dan CPI menggambarkan upaya sebenarnya, karena 76,7% commit dibuat di luar jam kerja dan biaya upah yang dicatat tidak menangkapnya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Melaporkan kemajuan sebagai persentase menurut perasaan tim.',
      kenapa: 'Angka itu tidak bisa diperiksa siapa pun dan tidak menyebut biaya maupun jadwal, sehingga laporan sembilan puluh persen selesai bisa bertahan berminggu-minggu tanpa ada yang bisa membuktikannya salah.',
      benar: 'Ukur kemajuan sebagai nilai pekerjaan yang selesai menurut harga rencananya, dan sepakati aturan pengukurannya sebelum proyek berjalan.'
    },
    {
      salah: 'Meramalkan biaya akhir dengan mengandaikan sisa pekerjaan akan sesuai anggaran.',
      kenapa: 'CPI cenderung menetap begitu seperlima pekerjaan berjalan, sehingga mengandaikan efisiensi tiba-tiba membaik berarti mengandaikan sesuatu yang belum pernah terjadi akan mulai terjadi. Cara naif ini paling sering dipakai justru karena ia satu-satunya yang tidak menghasilkan kabar buruk.',
      benar: 'Ramalkan dengan membagi anggaran total dengan CPI yang sudah tercapai, dan sebutkan andaian di baliknya.'
    },
    {
      salah: 'Menanggapi CPI yang rendah dengan menambah tekanan ke tim.',
      kenapa: 'Penyebab CPI rendah biasanya struktural: estimasi yang terlalu murah, pengalaman yang kurang, atau perkakas yang menghambat. Tekanan tidak menyentuh satu pun dari itu, dan biasanya yang dikorbankan pengujian serta peninjauan kode, yang kembali sebagai pengerjaan ulang.',
      benar: 'Pakai TCPI untuk menunjukkan apakah targetnya masih mungkin, lalu bahas pengurangan lingkup atau penambahan anggaran.'
    },
    {
      salah: 'Memakai SPI untuk menilai keterlambatan di tahap akhir proyek.',
      kenapa: 'SPI selalu kembali ke satu di akhir proyek karena seluruh pekerjaan akhirnya selesai sehingga nilai yang diperoleh sama dengan nilai yang direncanakan. Proyek yang terlambat berbulan-bulan akan menunjukkan SPI satu, dan itu menyesatkan.',
      benar: 'Bandingkan tanggal penyelesaian langsung untuk tahap akhir, dan pakai SPI hanya di paruh awal proyek.'
    },
    {
      salah: 'Menetapkan aturan pengukuran EV setelah proyek berjalan.',
      kenapa: 'Aturan 0/100, 50/50, dan persentase memberi angka yang berbeda untuk pekerjaan yang sama, sehingga memilihnya belakangan memungkinkan aturan yang hasilnya paling menyenangkan yang dipilih. Angka yang bisa dipilih setelah melihat hasilnya berhenti menjadi ukuran.',
      benar: 'Sepakati aturan pengukurannya di dokumen perencanaan, sebelum satu paket kerja pun dimulai.'
    },
    {
      salah: 'Memakai aturan 0/100 untuk paket kerja yang berdurasi berbulan-bulan.',
      kenapa: 'Aturan itu membuat paket yang belum selesai bernilai nol, sehingga grafik kemajuannya datar sepanjang durasi paket tersebut. Untuk paket tiga bulan, tidak ada informasi apa pun selama tiga bulan.',
      benar: 'Pecah paket kerja sampai berdurasi paling lama satu atau dua periode pelaporan, lalu pakai aturan 0/100 di atasnya.'
    },
    {
      salah: 'Menyimpulkan proyek berjalan baik hanya dari CPI dan SPI yang bagus.',
      kenapa: 'EVM mengukur kemajuan terhadap rencana, bukan nilai bagi pengguna. Proyek bisa mencapai CPI satu dengan sempurna sambil membangun sesuatu yang tidak dibutuhkan siapa pun, dan angkanya tetap terlihat sehat sampai serah terima.',
      benar: 'Laporkan CPI dan SPI bersama bukti bahwa hasilnya sudah ditinjau pengguna, bukan sebagai satu-satunya ukuran keberhasilan.'
    }
  ],

  analogi: `Bayangkan kamu **menyewa tukang untuk memasang keramik** seratus meter persegi, dengan upah lima juta.

Sebulan berjalan. Kamu bertanya sudah sejauh mana.

*"Sekitar delapan puluh persen, Pak."*

Angka itu tidak bisa kamu periksa, tidak bisa dibantah, dan tidak memberi tahu apa pun tentang uangmu.

Sekarang cara yang lain. Kamu **ukur keramiknya**.

Terpasang **empat puluh meter**. Dengan upah lima juta untuk seratus meter, artinya pekerjaan yang **benar-benar selesai** bernilai **dua juta**.

Sementara itu, uang yang **sudah keluar** — bahan, upah harian, tambahan — **dua koma empat juta**.

Sekarang kamu punya angka yang tidak bisa diperdebatkan: kamu **membayar dua koma empat juta untuk dua juta pekerjaan**. Tiap seribu rupiah menghasilkan 830 rupiah keramik.

Dan pertanyaan berikutnya bisa dijawab dengan hitungan, bukan perasaan.

Sisa pekerjaan **enam puluh meter**, bernilai tiga juta. Sisa uangmu **dua koma enam juta**.

Untuk selesai tanpa nambah uang, sisanya harus dikerjakan **lebih hemat** daripada yang sudah berjalan — padahal sebulan ini tidak pernah begitu.

Jadi kamu tahu, **sekarang**, bahwa uangnya akan kurang sekitar empat ratus ribu. Bukan nanti saat keramik habis di meter kedelapan puluh.

Dan perhatikan apa yang berubah dari percakapannya. Bukan lagi *"tukangnya kurang rajin"*. Melainkan: **"uangnya kurang empat ratus ribu, atau kita pasang delapan puluh meter dulu."**

Yang kedua bisa diputuskan. Yang pertama cuma bikin tukangnya tersinggung dan kerjanya makin cepat asal-asalan.`,

  latihan: [
    'Jelaskan tiga masalah dari laporan kemajuan berbentuk persentase menurut perasaan tim.',
    'Untuk satu proyek, hitung PV, EV, dan AC pada enam periode, lalu hitung SV dan CV tiap periode.',
    'Hitung SPI dan CPI untuk keenam periode itu, dan jelaskan arti tiap kombinasi tanda.',
    'Jelaskan kenapa EV diukur dengan harga rencana, bukan harga sebenarnya.',
    'Perhatikan pergerakan CPI di datamu, lalu jelaskan apa artinya bagi janji akan dikejar di paruh kedua.',
    'Hitung EAC dengan tiga cara berbeda, lalu jelaskan andaian di balik masing-masing.',
    'Hitung ETC dan VAC, lalu nyatakan kekurangan atau kelebihannya sebagai persentase anggaran.',
    'Hitung TCPI, bandingkan dengan CPI yang sudah tercapai, dan simpulkan apakah targetnya masih mungkin.',
    'Bandingkan aturan 0/100, 50/50, dan persentase pada satu paket kerja yang sama, lalu jelaskan kenapa aturannya harus disepakati lebih dulu.',
    'Jelaskan kenapa SPI kembali ke satu di akhir proyek, dan apa yang harus dipakai sebagai gantinya.'
  ],
  kunci: [
    {
      petunjuk: 'Siapa yang bisa memeriksanya? Ada biayanya? Ada tanggalnya?',
      jawab: `1. **Tidak bisa diperiksa.** "80% selesai" menurut siapa? Dua orang yang melihat pekerjaan yang sama bisa menyebut 60% dan 90%, dan tidak ada yang bisa dibuktikan salah.
2. **Tidak menyebut biaya.** Pekerjaan yang 80% selesai dengan menghabiskan 150% anggarannya terdengar sama baiknya.
3. **Tidak menyebut jadwal.** Seharusnya hari ini sudah berapa persen?

Ada akibat lain yang lebih halus: angkanya cenderung **menempel di 90%**. Bagian yang mudah dikerjakan duluan, dan sisa 10% berisi semua yang sulit. Orang yang melaporkan 90% selama empat pekan biasanya tidak berbohong. Ia memang terus merasa hampir selesai.`
    },
    {
      petunjuk: 'Jumlahkan sampai periode itu, bukan per periode. SV = EV − PV dan CV = EV − AC.',
      bahasa: 'python',
      kode: `PV = [4, 10, 18, 27, 34, 40]      # juta, kumulatif
EV = [4, 9, 15, 22, 28, 34]
AC = [3.5, 9, 16, 25, 32.5, 40]
print("periode   PV    EV    AC     SV     CV")
for i, (p, e, a) in enumerate(zip(PV, EV, AC), 1):
    print(f"{i:>4}{p:>8}{e:>6}{a:>7}{e - p:>7}{e - a:>7}")`,
      keluaran: `periode   PV    EV    AC     SV     CV
   1       4     4    3.5      0    0.5
   2      10     9      9     -1      0
   3      18    15     16     -3     -1
   4      27    22     25     -5     -3
   5      34    28   32.5     -6   -4.5
   6      40    34     40     -6     -6`,
      catatan: `Anggaran totalnya Rp50 juta, dan proyeknya berlangsung delapan periode.

**Yang terbaca:** periode 1 lancar dan sedikit lebih hemat. Mulai periode 2 terlambat, dan mulai periode 3 juga boros.

Kedua selisihnya melebar hampir di setiap periode. Satu periode yang buruk bisa kebetulan, tetapi empat periode berturut-turut dengan arah yang sama adalah pola.`
    },
    {
      petunjuk: 'SPI = EV / PV dan CPI = EV / AC. Di bawah 1 berarti buruk untuk keduanya.',
      bahasa: 'python',
      kode: `PV = [4, 10, 18, 27, 34, 40]
EV = [4, 9, 15, 22, 28, 34]
AC = [3.5, 9, 16, 25, 32.5, 40]
def arti(spi, cpi):
    s = "tepat waktu" if abs(spi - 1) < 0.005 else "lebih cepat" if spi > 1 else "terlambat"
    c = "sesuai biaya" if abs(cpi - 1) < 0.005 else "hemat" if cpi > 1 else "boros"
    return f"{s}, {c}"
for i, (p, e, a) in enumerate(zip(PV, EV, AC), 1):
    print(f"periode {i}: SPI {e / p:.2f}  CPI {e / a:.2f}  {arti(e / p, e / a)}")`,
      keluaran: `periode 1: SPI 1.00  CPI 1.14  tepat waktu, hemat
periode 2: SPI 0.90  CPI 1.00  terlambat, sesuai biaya
periode 3: SPI 0.83  CPI 0.94  terlambat, boros
periode 4: SPI 0.81  CPI 0.88  terlambat, boros
periode 5: SPI 0.82  CPI 0.86  terlambat, boros
periode 6: SPI 0.85  CPI 0.85  terlambat, boros`,
      catatan: `**Empat kombinasinya:**

| SPI | CPI | Artinya |
|---|---|---|
| di atas 1 | di atas 1 | lebih cepat dan hemat; periksa apakah ada yang belum diuji |
| di atas 1 | di bawah 1 | cepat karena dibayar mahal, misalnya lembur |
| di bawah 1 | di atas 1 | lambat tetapi hemat; sering berarti orangnya kurang |
| di bawah 1 | di bawah 1 | lambat dan boros; penyebabnya harus dicari, bukan ditunggu |

Kombinasi ketiga sering keliru dibaca sebagai kabar baik. Hematnya terjadi karena pekerjaannya memang belum dikerjakan.`
    },
    {
      petunjuk: 'Kalau EV memakai biaya sebenarnya, apa hasil EV − AC?',
      jawab: `**Supaya ada yang bisa dibandingkan.** Kalau EV diukur dengan biaya sebenarnya, EV akan selalu sama dengan AC. CV selalu nol dan CPI selalu 1, seboros apa pun proyeknya.

**Contoh:** paket kerja beranggaran Rp10 juta selesai dengan biaya Rp25 juta.

- **EV dengan harga rencana** = Rp10 juta. CV = 10 − 25 = −15 juta. Terlihat.
- **EV dengan harga sebenarnya** = Rp25 juta. CV = 0. Tidak terlihat.

Dengan harga rencana, nilai pekerjaannya tetap, berapa pun biaya membuatnya. Mengeluarkan uang lebih banyak **tidak membuat pekerjaannya lebih bernilai**.

Harga rencana juga membuat EV bisa dibandingkan dengan PV, karena keduanya memakai harga yang sama.`
    },
    {
      petunjuk: 'Lihat CPI dari periode ke periode. Apakah pernah naik?',
      jawab: `Di no. 3, CPI-nya berjalan **1,14 → 1,00 → 0,94 → 0,88 → 0,86 → 0,85**. Tidak pernah naik.

**Artinya bagi janji "akan dikejar":** sisa pekerjaannya bernilai 50 − 34 = Rp16 juta, dan uang yang tersisa 50 − 40 = Rp10 juta. Supaya tepat, setiap rupiah harus menghasilkan Rp1,60 pekerjaan, padahal selama enam periode paling tinggi hanya Rp1,14, dan sekarang Rp0,85.

**Yang perlu ditanyakan** kepada orang yang berjanji: "Apa yang akan **berbeda** mulai pekan depan?" Kalau jawabannya "kami akan lebih giat", CPI-nya tidak akan berubah. Kalau jawabannya "bagian pembayaran dikeluarkan dari lingkup", itu masuk akal.

CPI awal juga jangan terlalu dipercaya. Periode 1 terlihat hemat, tetapi pekerjaannya baru 8% dari proyek.`
    },
    {
      petunjuk: 'Sesuai anggaran, borosnya berlanjut, atau borosnya dan terlambatnya berlanjut?',
      bahasa: 'python',
      kode: `BAC, PV, EV, AC = 50, 40, 34, 40
CPI, SPI = EV / AC, EV / PV
CARA = {"sisanya sesuai anggaran": AC + (BAC - EV), "borosnya berlanjut": BAC / CPI, "boros dan terlambat berlanjut": AC + (BAC - EV) / (CPI * SPI)}
for nama, eac in CARA.items():
    print(f"{nama:<31} EAC Rp{eac:.1f} jt")`,
      keluaran: `sisanya sesuai anggaran         EAC Rp56.0 jt
borosnya berlanjut              EAC Rp58.8 jt
boros dan terlambat berlanjut   EAC Rp62.1 jt`,
      catatan: `| Cara | Andaian | Pakai kalau |
|---|---|---|
| AC + (BAC − EV) | masalahnya sudah lewat dan tidak terulang | sebabnya kejadian tunggal, misalnya laptop rusak |
| BAC / CPI | sisa pekerjaannya seboros yang sudah berjalan | tidak ada yang berubah; ini pilihan awal yang wajar |
| AC + (BAC − EV) / (CPI × SPI) | borosnya berlanjut dan jadwalnya dikejar | tanggalnya tidak boleh mundur |

Di halaman materi ada cara keempat yang lebih buruk: EAC = BAC, yaitu mengabaikan semua yang sudah terjadi. Di sini hasilnya Rp50 juta, padahal Rp40 juta sudah terpakai dan sisa pekerjaannya bernilai Rp16 juta.`
    },
    {
      petunjuk: 'ETC = EAC − AC. VAC = BAC − EAC. Bagi VAC dengan BAC untuk persentasenya.',
      jawab: `Memakai EAC = BAC / CPI = Rp58,8 juta dari no. 6:

- **ETC** = 58,8 − 40 = **Rp18,8 juta** yang masih harus dikeluarkan
- **VAC** = 50 − 58,8 = **−Rp8,8 juta**
- persentase: −8,8 / 50 = **−17,6%**, artinya kekurangan 17,6% dari anggaran

**Cara menyampaikannya:** "Kalau tidak ada yang berubah, proyek ini butuh Rp8,8 juta lagi di luar anggaran. Uang yang tersisa Rp10 juta, sedangkan yang dibutuhkan Rp18,8 juta."

Kalimat kedua biasanya lebih mudah dipahami daripada persentasenya, karena menunjukkan **kapan uangnya habis**.`
    },
    {
      petunjuk: 'TCPI = (BAC − EV) / (BAC − AC). Bandingkan dengan CPI terakhir.',
      jawab: `TCPI = (50 − 34) / (50 − 40) = 16 / 10 = **1,60**

CPI yang sudah tercapai **0,85**. Supaya anggarannya terpenuhi, efisiensinya harus naik menjadi 1,60 / 0,85 = **1,9 kali** lipat mulai besok.

**Kesimpulannya: tidak mungkin.** Memaksa timnya hanya akan menghasilkan laporan yang indah dan pekerjaan yang tidak diuji.

**Yang harus diubah** adalah targetnya:

- **kurangi lingkup** sebesar sekitar Rp7,5 juta. Dengan CPI 0,85, sisa uang Rp10 juta hanya cukup untuk 8,5 juta pekerjaan, sedangkan sisanya 16 juta.
- **atau tambah anggaran** Rp8,8 juta

Kalau targetnya diganti menjadi EAC, TCPI-nya menjadi 16 / 18,8 = 0,85, sama dengan CPI sekarang. Itulah target yang masuk akal.`
    },
    {
      petunjuk: 'Ambil satu paket Rp10 juta selama 4 pekan, lalu hitung EV-nya setiap pekan dengan tiga aturan.',
      bahasa: 'python',
      kode: `NILAI, PERSEN = 10, [30, 70, 90, 100]
print("pekan  0/100  50/50  persen")
for i, p in enumerate(PERSEN, 1):
    print(f"{i:>4}{NILAI if p == 100 else 0:>8}{NILAI if p == 100 else NILAI / 2:>7}{NILAI * p / 100:>8}")`,
      keluaran: `pekan  0/100  50/50  persen
   1       0    5.0     3.0
   2       0    5.0     7.0
   3       0    5.0     9.0
   4      10     10    10.0`,
      catatan: `Pekerjaannya **sama persis**, tetapi di pekan ketiga EV-nya bisa Rp0, Rp5 juta, atau Rp9 juta. Dengan AC Rp8 juta, CPI-nya 0, 0,63, atau 1,13. Satu proyek yang sama bisa disebut gagal total atau hemat.

**Karena itu aturannya disepakati sebelum mulai.** Kalau dipilih setelah angkanya ada, orang akan memilih yang hasilnya paling enak dilihat.

**Pilihan yang aman:** 0/100 dengan paket kerja yang kecil, paling lama satu atau dua pekan. Angkanya sedikit terlambat, tetapi tidak bisa diperdebatkan.`
    },
    {
      petunjuk: 'Saat semua pekerjaan selesai, berapa EV? Berapa PV?',
      jawab: `Di akhir proyek semua pekerjaan selesai, jadi **EV = BAC**. PV juga berhenti di **BAC** pada tanggal rencana. SPI = BAC / BAC = **1,0**, walaupun proyeknya terlambat setahun.

**Contohnya** proyek 8 bulan yang selesai di bulan ke-14: PV berhenti naik di bulan 8, dan EV terus mengejar. SPI-nya merangkak dari 0,6 ke 1,0, padahal keterlambatannya justru bertambah setiap bulan.

SV dan SPI mengukur keterlambatan dalam **rupiah**, bukan dalam hari.

**Penggantinya:**

- **tanggal di jalur kritis**: berapa hari lagi pekerjaan yang tersisa?
- **earned schedule**: cari kapan seharusnya EV sebesar ini tercapai menurut rencana. Kalau EV sekarang seharusnya tercapai di akhir bulan 5, padahal ini akhir bulan 9, keterlambatannya 4 bulan.

Kira-kira sejak dua pertiga proyek berjalan, jangan lagi mengandalkan SPI sendirian.`
    }
  ]
});


TOPICS.push({
  id: 'mpi-agile',
  judul: 'Agile, Scrum & Kanban',
  kategori: 'mpi',
  tag: ['Scrum', 'sprint', 'velocity', 'burndown', 'Kanban', 'batas WIP', 'titik cerita'],
  ringkas: 'Mengerjakan empat puluh hal sekaligus tidak menyelesaikan lebih banyak — hanya membuat semuanya menunggu lebih lama.',

  fungsi: `**Bekerja ketika kebutuhannya belum bisa diketahui lengkap di awal.**

Terpakai di:

- **Tugas akhir** yang arahnya masih berubah sepanjang pengerjaan
- **Tugas kelompok** — sprint dua pekan jauh lebih mudah dijaga
- **Kerja nyata** — Scrum dan Kanban sudah jadi cara kerja yang lazim
- **Wawancara kerja** — hampir selalu ditanyakan

Yang paling langsung bisa dipakai hari ini: **batasi jumlah pekerjaan yang berjalan bersamaan.**

Laju penyelesaian ditentukan kemampuan tim, bukan jumlah yang dikerjakan. Mengerjakan empat puluh hal sekaligus tidak menyelesaikan lebih banyak — ia cuma membuat semuanya menunggu lebih lama, dan pekerjaan setengah jadi bernilai **nol**.

Dan aturan yang sering dilanggar: **velocity bukan ukuran kinerja tim.** Begitu dipakai menilai orang, angkanya naik tanpa pekerjaannya bertambah.`,

  feynman: {
    inti: `Membangun **jembatan** dan memasak **untuk teman** butuh cara kerja yang berbeda.

Jembatan harus dihitung lengkap sebelum dibangun. Kebutuhannya jelas (menyeberangkan truk sekian ton), dan mengubah desain di tengah jalan sangat mahal. Itulah cara kerja **berurutan** seperti Waterfall.

Memasak untuk teman lain lagi. Kamu tidak tahu persis selera mereka, jadi kamu menyajikan sedikit, melihat reaksinya, lalu menyesuaikan. Itulah inti **Agile**: hasil kecil yang bisa dipakai, umpan balik, lalu perbaikan, diulang dalam putaran pendek.

**Kanban** menambahkan satu aturan sederhana: batasi jumlah pekerjaan yang sedang berjalan. Juru masak yang memegang sepuluh panci sekaligus tidak memasak lebih cepat. Semua masakannya justru matang lebih lambat.

Di antara keduanya ada jalan tengah yang sering dipakai: rencana berurutan, tetapi **diserahkan bertahap** supaya pengguna bisa mulai memakai bagian intinya lebih awal.`,
    istilah: [
      { awam: 'hitung lengkap, baru bangun', teknis: 'Waterfall / metode berurutan' },
      { awam: 'sajikan sedikit, lihat reaksi, sesuaikan', teknis: 'Agile, iteratif dan inkremental' },
      { awam: 'putaran kerja pendek', teknis: 'sprint (Scrum)' },
      { awam: 'batas panci yang dipegang', teknis: 'WIP limit (Kanban)' },
      { awam: 'hidangan pertama yang sudah layak', teknis: 'MVP (minimum viable product)' },
      { awam: 'syarat hidangan boleh disajikan', teknis: 'definition of done / kriteria rilis' }
    ],
    uji: [
      'Dua hal apa yang paling menentukan pilihan antara Waterfall dan Agile?',
      'Kenapa membatasi pekerjaan yang sedang berjalan justru mempercepat penyelesaian?',
      'Apa gunanya rilis bertahap bila rencananya tetap berurutan?'
    ]
  },

  praktik: {
    tujuan: `Kamu bisa menjalankan satu sprint dengan benar, meramalkan sisa pekerjaan sebagai rentang, dan menerapkan batas WIP.`,
    alat: [
      'Papan kerja — Trello, GitHub Projects, atau kertas tempel',
      'Satu proyek nyata atau tugas kelompok'
    ],
    langkah: [
      { judul: 'Putuskan dulu apakah agile memang cocok',
        isi: `Dua pertanyaan: seberapa **pasti** kebutuhannya, dan seberapa **mahal** memperbaiki arah yang salah.

Kalau kebutuhannya sudah pasti dan kontraknya berlingkup tetap, kamu membayar harga agile tanpa mendapat apa pun.` },
      { judul: 'Estimasi dengan titik, bukan jam',
        isi: `Pakai deret 1, 2, 3, 5, 8, 13, 21.

Jaraknya melebar dengan sengaja: beda 1 dan 2 nyata, beda 20 dan 21 tidak bisa dibedakan siapa pun. Deret ini menolak ketelitian yang tidak kita punya.` },
      { judul: 'Jalankan satu sprint dengan panjang tetap',
        isi: `Dua pekan adalah pilihan yang lazim.

Aturan yang tidak boleh dilanggar: **jangan diperpanjang**. Panjang yang tetap itulah satu-satunya hal yang membuat velocity bisa dibandingkan.` },
      { judul: 'Catat velocity beberapa sprint',
        isi: `Titik yang **benar-benar selesai**, bukan yang dikerjakan.

Setelah tiga sampai lima sprint, kamu punya cukup data untuk meramal. Sebelum itu, angkanya belum berarti.` },
      { judul: 'Ramalkan sebagai rentang, bukan satu angka',
        isi: `Bagi sisa titik dengan velocity tertinggi, rata-rata, dan terendah.

Selisihnya biasanya beberapa sprint. Laporkan begini: *"antara 6 dan 11 sprint, paling mungkin 8"*.` },
      { judul: 'Gambar burndown dan baca di hari ketiga',
        isi: `Sisa titik terhadap hari, dengan garis ideal sebagai pembanding.

Gunanya bukan melapor ke atasan. Gunanya membuat ketertinggalan terlihat di **hari ketiga**, saat masih bisa dibicarakan.` },
      { judul: 'Kembalikan yang belum selesai ke backlog',
        isi: `Bukan diperpanjang sprintnya.

Terasa seperti kegagalan, dan justru itu gunanya: ia membuat kapasitas tim terlihat apa adanya, bukan disamarkan lewat lembur.` },
      { judul: 'Tetapkan batas WIP di papan kerjamu',
        isi: `Angka di atas tiap kolom. Mulai dari sekitar satu setengah kali jumlah orang di tahap itu.

Ketika kolom penuh, tidak ada yang boleh masuk — dan orang yang selesai harus **membantu mengosongkan kolom berikutnya**, bukan mulai yang baru.` },
      { judul: 'Buktikan hukum Little dengan datamu',
        isi: `- \`waktu tuntas = jumlah berjalan / laju selesai\`

Hitung untuk beberapa nilai WIP. Lajunya sama; yang berubah cuma berapa lama tiap butir menunggu.` },
      { judul: 'Perhatikan hambatan yang muncul di papan',
        isi: `Kalau satu kolom selalu penuh, itu bukan keluhan yang harus dipercayai — itu **fakta yang terpampang**.

Di situlah kamu perlu menambah orang atau mengubah caranya, dan sekarang kamu tahu di mana tanpa menebak.` },
      { judul: 'Jalankan Retrospective, jangan dilewati',
        isi: `Ia satu-satunya acara yang memperbaiki **prosesnya**; yang lain menjalankan proses yang sudah ada.

Hasilkan **satu** perbaikan yang dikerjakan sprint berikutnya. Satu yang dikerjakan lebih berguna daripada sepuluh yang dicatat.` }
    ],
    cek: [
      'Sprintmu berakhir tepat waktu, dengan sisanya dikembalikan ke backlog',
      'Ramalanmu dilaporkan sebagai rentang, bukan satu angka',
      'Papan kerjamu punya angka batas di setiap kolom, dan batas itu ditaati'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — kenapa membatasi pekerjaan mempercepatnya',

  konsep: `
Metodologi berurutan mengandaikan kebutuhan bisa diketahui lengkap di awal. Kalau andaian itu benar, ia cara yang efisien. Kalau salah, seluruh rencananya dibangun di atas pemahaman yang keliru — dan itu baru ketahuan di akhir.

Agile membeli **kemampuan berubah arah** dengan harga perencanaan jangka panjang yang lebih kabur.

**Yang menentukan pilihan**

Bukan mana yang lebih modern. Dua hal:

- **seberapa pasti** kebutuhannya
- **seberapa mahal** memperbaiki arah yang salah

| Keadaan | Cocok |
|---|---|
| Kebutuhan sudah pasti dan tertulis | berurutan |
| Kebutuhan masih diperdebatkan | agile |
| Kontrak harga tetap, lingkup tetap | berurutan |
| Pengguna bisa dilibatkan tiap pekan | agile |
| Pengguna hanya ada di awal dan akhir | berurutan |
| Salah arah mahal diperbaiki | berurutan |

Kalau kebutuhannya sudah pasti, kamu membayar harga agile **tanpa mendapat apa pun**.

**Titik cerita, bukan jam**

Masalah estimasi jam: ia **menyatukan dua hal berbeda** — seberapa besar pekerjaannya, dan seberapa cepat orangnya. Yang pertama sifat pekerjaan; yang kedua berbeda tiap orang dan tiap hari.

Titik cerita mengukur **besar saja**. Kecepatan diukur terpisah lewat velocity, dari data nyata.

Deret yang lazim: **1, 2, 3, 5, 8, 13, 21**. Jaraknya melebar, dan itu disengaja. Beda antara 1 dan 2 titik nyata; beda antara 20 dan 21 tidak bisa dibedakan siapa pun. Deret ini **menolak ketelitian yang sebenarnya tidak kita punya**.

**Velocity: satu angka tidak cukup**

Velocity adalah titik yang benar-benar selesai per sprint. Ia berguna untuk meramal — tetapi hanya kalau **sebarannya** ikut dilaporkan.

Delapan sprint dengan velocity 19 sampai 34 memberi ramalan yang **berbeda lima sprint** tergantung angka mana yang dipakai. Menyebut satu angka menyembunyikan seluruh ketidakpastian itu.

Cara melaporkan yang jujur: *"antara 6 dan 11 sprint, paling mungkin 8"*.

Dan aturan yang sering dilanggar: **velocity bukan ukuran kinerja tim.** Begitu ia dipakai menilai orang, angkanya akan naik tanpa pekerjaannya bertambah — karena estimasinya yang digelembungkan.

**Burndown**

Grafik sisa titik terhadap hari. Garis nyata di atas garis ideal berarti tertinggal.

Gunanya **bukan** melaporkan ke atasan. Gunanya membuat ketertinggalan terlihat **di hari ketiga**, saat masih bisa dibicarakan — bukan di hari kesembilan.

Dan kalau sprint berakhir dengan pekerjaan belum selesai, yang benar: **sisanya dikembalikan ke backlog**, bukan sprintnya diperpanjang. Panjang sprint yang tetap itulah yang membuat velocity bisa dibandingkan.

**Scrum ringkas**

- **Peran** — *Product Owner* memutuskan **apa** dan urutannya; *Scrum Master* menjaga prosesnya, bukan atasan; *Tim Pengembang* memutuskan **bagaimana** dan berapa
- **Artefak** — *Product Backlog*, *Sprint Backlog*, *Increment* yang **bisa dipakai**
- **Acara** — *Sprint Planning*, *Daily Scrum*, *Sprint Review*, *Retrospective*

Dua hal yang paling sering keliru dijalankan:

**Daily Scrum berubah menjadi laporan ke atasan.** Kalau isinya menjelaskan diri masing-masing, bukan mengurai hambatan bersama, acaranya sudah kehilangan gunanya.

**Retrospective dilewati karena tidak ada waktu.** Ia satu-satunya acara yang memperbaiki **prosesnya**, jadi melewatinya berarti mengulangi kesalahan yang sama sprint demi sprint.

**Kanban dan batas WIP**

Kanban tidak memakai sprint. Ia membatasi **berapa banyak pekerjaan yang boleh berjalan bersamaan** di tiap tahap.

Hukum Little menjelaskan kenapa itu bekerja:

\`waktu tuntas = jumlah berjalan / laju selesai\`

Kalau tim menyelesaikan lima butir per pekan, maka sepuluh butir berjalan berarti waktu tuntas dua pekan; empat puluh butir berjalan berarti **delapan pekan**.

**Laju penyelesaiannya sama.** Yang berubah cuma berapa banyak yang menunggu.

Mengerjakan empat puluh hal sekaligus tidak membuat tim menyelesaikan lebih banyak — ia cuma membuat setiap hal menunggu lebih lama. Dan karena berpindah-pindah pekerjaan punya biayanya sendiri, lajunya biasanya justru **menurun**.

**Biaya berpindah tugas**

Kehilangan naik **lebih cepat** daripada jumlah tugasnya. Sebabnya bukan cuma waktu berpindah: tiap perpindahan **menghapus konteks** yang sudah dibangun di kepala, dan membangunnya kembali butuh waktu yang tidak tercatat di mana pun.

**Menggabungkan dengan pengendalian klasik**

Agile dan EVM tidak bertentangan. Titik cerita bisa dijadikan satuan EV, dan velocity dijadikan laju penyelesaiannya. Yang berubah bukan cara mengukurnya, melainkan **seberapa jauh ke depan rencananya dirinci**.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: '# HUKUM LITTLE: BATAS WIP MEMPERCEPAT PENYELESAIAN\n#\n# waktu tuntas = jumlah berjalan / laju selesai\n#\n# Laju tim: 5 butir per pekan (SAMA di semua baris)\n#\n#   berjalan (WIP)   waktu tuntas\n#                5      1.0 pekan\n#               10      2.0 pekan\n#               20      4.0 pekan\n#               40      8.0 pekan\n#\n# Tidak ada yang bekerja lebih lambat.\n# Yang berubah cuma berapa banyak yang MENUNGGU.\n#\n# Dan karena berpindah tugas punya biayanya sendiri,\n# laju di baris bawah biasanya justru MENURUN.',
      penjelasan: `
Batas WIP terasa berlawanan dengan naluri. Kalau timmu mampu mengerjakan banyak hal, kenapa dilarang?

Jawabannya ada di hukum Little, dan ia bisa dilihat tanpa rumus apa pun.

Bayangkan sebuah kasir yang melayani **lima orang per pekan**. Itu lajunya, dan ia ditentukan oleh kecepatan kasirnya — bukan oleh panjang antreannya.

Sekarang, kalau ada **empat puluh orang** mengantre, berapa lama orang terakhir menunggu?

Delapan pekan. Bukan karena kasirnya melambat — ia tetap lima per pekan. Melainkan karena ada tiga puluh sembilan orang di depannya.

Sekarang perhatikan pertanyaan yang sesungguhnya penting: **apa yang didapat dari membiarkan empat puluh orang mengantre, dibanding sepuluh?**

Tidak ada. Kasirnya tetap menyelesaikan lima per pekan. Yang bertambah cuma **jumlah orang yang menunggu**, dan **berapa lama** masing-masing menunggu.

Di pekerjaan pengembangan, "mengantre" berarti pekerjaan yang **sudah dimulai tapi belum selesai**. Dan di situ ada tiga hal yang membuatnya lebih buruk daripada antrean kasir.

**Pertama, pekerjaan yang belum selesai tidak bernilai apa pun.** Sepuluh fitur yang masing-masing setengah jadi bernilai **nol** bagi pengguna. Lima fitur yang selesai bernilai lima fitur. Laju yang sama, nilai yang tersampaikan sangat berbeda.

**Kedua, pekerjaan yang menggantung membusuk.** Kode yang setengah jadi harus digabungkan dengan kode orang lain yang terus berubah. Makin lama menggantung, makin banyak konflik dan makin besar pengerjaan ulangnya. Ini biaya yang tidak ada di antrean kasir.

**Ketiga, dan yang paling merusak: laju itu tidak benar-benar tetap.**

Antrean kasir tidak membuat kasirnya melambat. Tetapi pekerjaan yang berjalan bersamaan **membuat timnya melambat** — karena orang yang sama mengerjakan beberapa hal, dan tiap perpindahan menghapus konteks yang sudah dibangun.

Perhatikan tabel biaya berpindah tugas: dari satu tugas ke lima tugas, waktu produktifnya turun dari 100 persen menjadi sekitar 25 persen. Kehilangan naik **lebih cepat** daripada jumlah tugasnya.

Jadi baris terbawah tabel Little sesungguhnya lebih buruk dari 8 pekan. Lajunya bukan tetap lima — ia **turun**, dan waktu tuntasnya melar lebih jauh lagi.

Sekarang cara memakainya, dan ia sederhana sampai terasa mengecewakan.

**Tetapkan angka batas untuk tiap tahap papan kerjamu.** Kolom "sedang dikerjakan" berbatas, katakan, dua per orang. Kolom "menunggu peninjauan" berbatas tiga.

Ketika sebuah kolom penuh, **tidak ada yang boleh masuk**. Dan di sinilah bagian yang mengubah cara kerja tim.

Kalau kolom peninjauan penuh dan kamu selesai mengerjakan sesuatu, kamu **tidak boleh mulai yang baru**. Yang harus kamu lakukan: **membantu mengosongkan kolom peninjauan.**

Perhatikan apa yang baru saja terjadi. Batas WIP mengubah dorongan alaminya dari *"mulai lebih banyak"* menjadi **"selesaikan yang ada"**. Dan ia melakukannya tanpa satu pun rapat atau teguran — cuma dengan satu angka di atas kolom.

Efek sampingnya yang paling berharga: **hambatan jadi terlihat.** Kalau kolom peninjauan selalu penuh, itu bukan keluhan yang harus dipercayai — itu **fakta yang terpampang di papan**. Dan kamu jadi tahu di mana harus menambah orang, bukan menebaknya.

Satu peringatan. Batas yang terlalu ketat membuat orang **menganggur** menunggu pekerjaan berikutnya. Tidak ada rumus untuk angka yang tepat; caranya mulai dari sekitar satu setengah kali jumlah orang di tahap itu, lalu sesuaikan dari apa yang terjadi.
`
    }
  ],

  kode: { python: String.raw`# ============================================
# Agile, Scrum, dan Kanban untuk proyek TI
# ============================================
import math, random

# --------------------------------------------
# 1. Kapan waterfall, kapan agile
# --------------------------------------------
print("--- yang menentukan pilihan metodologi ---")
PILIH = [
    ("Kebutuhan sudah pasti dan tertulis", "waterfall", "agile"),
    ("Kebutuhan masih diperdebatkan",      "agile",     "waterfall"),
    ("Kontrak harga tetap, lingkup tetap", "waterfall", "agile"),
    ("Pengguna bisa dilibatkan tiap pekan","agile",     "waterfall"),
    ("Pengguna cuma ada di awal & akhir",  "waterfall", "agile"),
    ("Salah arah mahal diperbaiki",        "waterfall", "agile"),
    ("Salah arah murah diperbaiki",        "agile",     "waterfall"),
]
print("  " + "keadaan".ljust(38) + "cocok".ljust(12) + "kurang cocok")
for keadaan, cocok, kurang in PILIH:
    print("  " + keadaan.ljust(38) + cocok.ljust(12) + kurang)
print("")
print("  Yang menentukan bukan mana yang lebih modern.")
print("  Yang menentukan: SEBERAPA PASTI kebutuhannya, dan")
print("  SEBERAPA MAHAL memperbaiki arah yang salah.")
print("")
print("  Agile membeli kemampuan berubah arah dengan harga")
print("  perencanaan jangka panjang yang lebih kabur. Kalau")
print("  kebutuhannya sudah pasti, kamu membayar tanpa")
print("  mendapat apa pun.")

# --------------------------------------------
# 2. Kenapa titik cerita, bukan jam
# --------------------------------------------
print("")
print("--- estimasi dalam jam vs titik cerita ---")
print("  Masalah estimasi jam: ia menyatukan dua hal yang")
print("  berbeda -- seberapa BESAR pekerjaannya, dan seberapa")
print("  CEPAT orangnya. Yang pertama sifat pekerjaan; yang")
print("  kedua berbeda tiap orang dan tiap hari.")
print("")
print("  Titik cerita mengukur BESAR saja. Kecepatan diukur")
print("  terpisah lewat velocity, dari data nyata.")
print("")
FIBO = [1, 2, 3, 5, 8, 13, 21]
print("  Deret yang lazim dipakai: " + ", ".join(map(str, FIBO)))
print("")
print("  " + "beda".rjust(8) + "  dari -> ke" + "     beda relatif".rjust(18))
for i in range(len(FIBO) - 1):
    a, b = FIBO[i], FIBO[i + 1]
    print("  " + str(b - a).rjust(8) + "  " + (str(a) + " -> " + str(b)).ljust(12)
          + ("%.0f%%" % ((b - a) / a * 100)).rjust(16))
print("")
print("  Jaraknya melebar, dan itu disengaja. Beda antara 1 dan")
print("  2 titik nyata; beda antara 20 dan 21 tidak bisa")
print("  dibedakan siapa pun. Deret ini menolak ketelitian")
print("  yang sebenarnya tidak kita punya.")

# --------------------------------------------
# 3. Velocity: satu angka tidak cukup
# --------------------------------------------
VELOCITY = [23, 31, 27, 19, 34, 28, 25, 30]
def rata(d): return sum(d) / len(d)
def sbaku(d):
    m = rata(d)
    return math.sqrt(sum((x - m) ** 2 for x in d) / (len(d) - 1))

print("")
print("--- velocity delapan sprint terakhir ---")
print("  " + " ".join(str(v).rjust(4) for v in VELOCITY))
print("")
print("  rata-rata      : " + ("%.1f" % rata(VELOCITY)) + " titik/sprint")
print("  terendah       : " + str(min(VELOCITY)))
print("  tertinggi      : " + str(max(VELOCITY)))
print("  simpangan baku : " + ("%.1f" % sbaku(VELOCITY)))

SISA = 200
print("")
print("--- ramalan: sisa " + str(SISA) + " titik, butuh berapa sprint? ---")
print("  " + "andaian velocity".ljust(26) + "sprint".rjust(8))
for nama, v in (("optimis (tertinggi)", max(VELOCITY)),
                ("rata-rata", rata(VELOCITY)),
                ("pesimis (terendah)", min(VELOCITY))):
    print("  " + nama.ljust(26) + str(math.ceil(SISA / v)).rjust(8))
print("")
print("  Selisih " + str(math.ceil(SISA / min(VELOCITY)) - math.ceil(SISA / max(VELOCITY)))
      + " sprint. Menyebut satu angka saja")
print("  menyembunyikan seluruh ketidakpastian ini.")
print("")
print("  Cara melaporkan yang jujur: 'antara "
      + str(math.ceil(SISA / max(VELOCITY))) + " dan "
      + str(math.ceil(SISA / min(VELOCITY))) + " sprint,")
print("  paling mungkin " + str(math.ceil(SISA / rata(VELOCITY))) + "'.")
print("")
print("  Dan satu aturan yang sering dilanggar: velocity BUKAN")
print("  ukuran kinerja tim. Begitu ia dipakai menilai orang,")
print("  angkanya akan naik tanpa pekerjaannya bertambah --")
print("  karena estimasinya yang digelembungkan.")

# --------------------------------------------
# 4. Burndown: kapan kelihatan tidak akan selesai
# --------------------------------------------
print("")
print("--- burndown satu sprint (2 pekan, 10 hari kerja) ---")
KOMITMEN = 30
NYATA = [30, 29, 27, 26, 24, 23, 20, 17, 13, 9, 6]
print("  " + "hari".rjust(5) + "ideal".rjust(8) + "nyata".rjust(8)
      + "  grafik")
for h in range(len(NYATA)):
    ideal = KOMITMEN * (1 - h / (len(NYATA) - 1))
    print("  " + str(h).rjust(5) + ("%.1f" % ideal).rjust(8)
          + str(NYATA[h]).rjust(8) + "  " + "#" * NYATA[h])
print("")
print("  Garis nyata di ATAS garis ideal berarti tertinggal.")
print("  Di hari 3 selisihnya sudah "
      + ("%.0f" % (NYATA[3] - KOMITMEN * (1 - 3 / 10))) + " titik --")
print("  dan itu sudah cukup untuk bertanya sekarang, bukan")
print("  di hari kesembilan.")
print("")
print("  Sprint ini berakhir dengan " + str(NYATA[-1])
      + " titik belum selesai.")
print("  Yang benar: sisanya dikembalikan ke backlog, BUKAN")
print("  sprintnya diperpanjang. Panjang sprint yang tetap")
print("  itulah yang membuat velocity bisa dibandingkan.")

# --------------------------------------------
# 5. Kanban: batas WIP dan hukum Little
# --------------------------------------------
print("")
print("--- kenapa membatasi pekerjaan yang berjalan ---")
print("  Hukum Little: waktu tuntas = jumlah berjalan / laju selesai")
print("")
laju = 5.0        # butir selesai per pekan
print("  laju penyelesaian tim: " + ("%.0f" % laju) + " butir/pekan")
print("")
print("  " + "berjalan (WIP)".rjust(15) + "waktu tuntas".rjust(15)
      + "  yang dirasakan pemesan")
for wip in (5, 10, 20, 40):
    w = wip / laju
    print("  " + str(wip).rjust(15) + ("%.1f pekan" % w).rjust(15)
          + "  " + ("cepat" if w <= 2 else
                    "lumayan" if w <= 4 else "lama sekali"))
print("")
print("  Laju penyelesaiannya SAMA di semua baris. Yang berubah")
print("  cuma berapa banyak yang dikerjakan bersamaan.")
print("")
print("  Mengerjakan 40 hal sekaligus tidak membuat tim lebih")
print("  produktif -- ia cuma membuat setiap hal menunggu lebih")
print("  lama. Dan karena berpindah-pindah pekerjaan punya")
print("  biayanya sendiri, lajunya biasanya justru MENURUN.")

# --------------------------------------------
# 6. Biaya berpindah tugas
# --------------------------------------------
print("")
print("--- biaya berpindah-pindah tugas ---")
print("  " + "tugas bersamaan".rjust(16) + "waktu produktif".rjust(18)
      + "hilang".rjust(9))
for n, produktif in ((1, 1.00), (2, 0.80), (3, 0.60), (4, 0.40), (5, 0.25)):
    print("  " + str(n).rjust(16) + ("%.0f%%" % (produktif * 100)).rjust(18)
          + ("%.0f%%" % ((1 - produktif) * 100)).rjust(9))
print("")
print("  Angka ini perkiraan yang lazim dikutip, bukan hasil")
print("  pengukuran di tim tertentu. Yang nyata bentuknya:")
print("  kehilangan naik LEBIH CEPAT daripada jumlah tugasnya.")
print("")
print("  Sebabnya bukan cuma waktu berpindah. Tiap perpindahan")
print("  menghapus konteks yang sudah dibangun di kepala, dan")
print("  membangunnya kembali butuh waktu yang tidak tercatat")
print("  di mana pun.")

# --------------------------------------------
# 7. Peran, artefak, dan acara Scrum
# --------------------------------------------
print("")
print("--- Scrum ringkas ---")
BAGIAN = [
    ("Peran", [
        ("Product Owner", "memutuskan APA dan urutannya"),
        ("Scrum Master",  "menjaga prosesnya, bukan atasan"),
        ("Tim Pengembang","memutuskan BAGAIMANA dan berapa"),
    ]),
    ("Artefak", [
        ("Product Backlog", "semua yang mungkin dikerjakan, terurut"),
        ("Sprint Backlog",  "yang dipilih untuk sprint ini"),
        ("Increment",       "hasil yang BISA DIPAKAI di akhir sprint"),
    ]),
    ("Acara", [
        ("Sprint Planning", "memilih dan merencanakan"),
        ("Daily Scrum",     "15 menit, menyelaraskan, bukan lapor ke atasan"),
        ("Sprint Review",   "menunjukkan hasil ke pemangku kepentingan"),
        ("Retrospective",   "memperbaiki cara kerjanya"),
    ]),
]
for judul, isi in BAGIAN:
    print("  " + judul)
    for a, b in isi:
        print("    " + a.ljust(18) + b)
print("")
print("  Dua hal yang paling sering keliru dijalankan:")
print("")
print("  Daily Scrum berubah menjadi laporan ke atasan. Kalau")
print("  isinya menjelaskan diri masing-masing, bukan mengurai")
print("  hambatan bersama, acaranya sudah kehilangan gunanya.")
print("")
print("  Retrospective dilewati karena 'tidak ada waktu'. Ia")
print("  satu-satunya acara yang memperbaiki PROSESNYA, jadi")
print("  melewatinya berarti mengulangi kesalahan yang sama")
print("  sprint demi sprint.")` },
  output: `--- yang menentukan pilihan metodologi ---
  keadaan                               cocok       kurang cocok
  Kebutuhan sudah pasti dan tertulis    waterfall   agile
  Kebutuhan masih diperdebatkan         agile       waterfall
  Kontrak harga tetap, lingkup tetap    waterfall   agile
  Pengguna bisa dilibatkan tiap pekan   agile       waterfall
  Pengguna cuma ada di awal & akhir     waterfall   agile
  Salah arah mahal diperbaiki           waterfall   agile
  Salah arah murah diperbaiki           agile       waterfall

  Yang menentukan bukan mana yang lebih modern.
  Yang menentukan: SEBERAPA PASTI kebutuhannya, dan
  SEBERAPA MAHAL memperbaiki arah yang salah.

  Agile membeli kemampuan berubah arah dengan harga
  perencanaan jangka panjang yang lebih kabur. Kalau
  kebutuhannya sudah pasti, kamu membayar tanpa
  mendapat apa pun.

--- estimasi dalam jam vs titik cerita ---
  Masalah estimasi jam: ia menyatukan dua hal yang
  berbeda -- seberapa BESAR pekerjaannya, dan seberapa
  CEPAT orangnya. Yang pertama sifat pekerjaan; yang
  kedua berbeda tiap orang dan tiap hari.

  Titik cerita mengukur BESAR saja. Kecepatan diukur
  terpisah lewat velocity, dari data nyata.

  Deret yang lazim dipakai: 1, 2, 3, 5, 8, 13, 21

      beda  dari -> ke      beda relatif
         1  1 -> 2                  100%
         1  2 -> 3                   50%
         2  3 -> 5                   67%
         3  5 -> 8                   60%
         5  8 -> 13                  62%
         8  13 -> 21                 62%

  Jaraknya melebar, dan itu disengaja. Beda antara 1 dan
  2 titik nyata; beda antara 20 dan 21 tidak bisa
  dibedakan siapa pun. Deret ini menolak ketelitian
  yang sebenarnya tidak kita punya.

--- velocity delapan sprint terakhir ---
    23   31   27   19   34   28   25   30

  rata-rata      : 27.1 titik/sprint
  terendah       : 19
  tertinggi      : 34
  simpangan baku : 4.8

--- ramalan: sisa 200 titik, butuh berapa sprint? ---
  andaian velocity            sprint
  optimis (tertinggi)              6
  rata-rata                        8
  pesimis (terendah)              11

  Selisih 5 sprint. Menyebut satu angka saja
  menyembunyikan seluruh ketidakpastian ini.

  Cara melaporkan yang jujur: 'antara 6 dan 11 sprint,
  paling mungkin 8'.

  Dan satu aturan yang sering dilanggar: velocity BUKAN
  ukuran kinerja tim. Begitu ia dipakai menilai orang,
  angkanya akan naik tanpa pekerjaannya bertambah --
  karena estimasinya yang digelembungkan.

--- burndown satu sprint (2 pekan, 10 hari kerja) ---
   hari   ideal   nyata  grafik
      0    30.0      30  ##############################
      1    27.0      29  #############################
      2    24.0      27  ###########################
      3    21.0      26  ##########################
      4    18.0      24  ########################
      5    15.0      23  #######################
      6    12.0      20  ####################
      7     9.0      17  #################
      8     6.0      13  #############
      9     3.0       9  #########
     10     0.0       6  ######

  Garis nyata di ATAS garis ideal berarti tertinggal.
  Di hari 3 selisihnya sudah 5 titik --
  dan itu sudah cukup untuk bertanya sekarang, bukan
  di hari kesembilan.

  Sprint ini berakhir dengan 6 titik belum selesai.
  Yang benar: sisanya dikembalikan ke backlog, BUKAN
  sprintnya diperpanjang. Panjang sprint yang tetap
  itulah yang membuat velocity bisa dibandingkan.

--- kenapa membatasi pekerjaan yang berjalan ---
  Hukum Little: waktu tuntas = jumlah berjalan / laju selesai

  laju penyelesaian tim: 5 butir/pekan

   berjalan (WIP)   waktu tuntas  yang dirasakan pemesan
                5      1.0 pekan  cepat
               10      2.0 pekan  cepat
               20      4.0 pekan  lumayan
               40      8.0 pekan  lama sekali

  Laju penyelesaiannya SAMA di semua baris. Yang berubah
  cuma berapa banyak yang dikerjakan bersamaan.

  Mengerjakan 40 hal sekaligus tidak membuat tim lebih
  produktif -- ia cuma membuat setiap hal menunggu lebih
  lama. Dan karena berpindah-pindah pekerjaan punya
  biayanya sendiri, lajunya biasanya justru MENURUN.

--- biaya berpindah-pindah tugas ---
   tugas bersamaan   waktu produktif   hilang
                 1              100%       0%
                 2               80%      20%
                 3               60%      40%
                 4               40%      60%
                 5               25%      75%

  Angka ini perkiraan yang lazim dikutip, bukan hasil
  pengukuran di tim tertentu. Yang nyata bentuknya:
  kehilangan naik LEBIH CEPAT daripada jumlah tugasnya.

  Sebabnya bukan cuma waktu berpindah. Tiap perpindahan
  menghapus konteks yang sudah dibangun di kepala, dan
  membangunnya kembali butuh waktu yang tidak tercatat
  di mana pun.

--- Scrum ringkas ---
  Peran
    Product Owner     memutuskan APA dan urutannya
    Scrum Master      menjaga prosesnya, bukan atasan
    Tim Pengembang    memutuskan BAGAIMANA dan berapa
  Artefak
    Product Backlog   semua yang mungkin dikerjakan, terurut
    Sprint Backlog    yang dipilih untuk sprint ini
    Increment         hasil yang BISA DIPAKAI di akhir sprint
  Acara
    Sprint Planning   memilih dan merencanakan
    Daily Scrum       15 menit, menyelaraskan, bukan lapor ke atasan
    Sprint Review     menunjukkan hasil ke pemangku kepentingan
    Retrospective     memperbaiki cara kerjanya

  Dua hal yang paling sering keliru dijalankan:

  Daily Scrum berubah menjadi laporan ke atasan. Kalau
  isinya menjelaskan diri masing-masing, bukan mengurai
  hambatan bersama, acaranya sudah kehilangan gunanya.

  Retrospective dilewati karena 'tidak ada waktu'. Ia
  satu-satunya acara yang memperbaiki PROSESNYA, jadi
  melewatinya berarti mengulangi kesalahan yang sama
  sprint demi sprint.`,

  proyek: [
    {
      nama: 'Sistem Informasi Laundry (proyek MPI kelompok)',
      isi: `Proyek ini **bukan** Scrum. Ia memakai Waterfall, karena lingkupnya bisa dikunci lewat SRS dan nilainya tetap di kontrak, tetapi dengan **rilis bertahap** yang meminjam ide Agile. V1 berisi delapan modul inti (pelanggan, layanan, transaksi, pelacakan status, pembayaran dan nota, laporan keuangan) untuk menggantikan nota tulis tangan, supaya kasir tidak harus mempelajari 13 modul sekaligus. V2 menambah konfigurasi sistem dan notifikasi WhatsApp, dan V3 menambah jemput-antar berbasis peta, portal pelanggan, serta poin loyalitas.

Setiap versi punya **gerbang dengan kriteria yang bisa diperiksa**, mirip definition of done. V2 baru diaktifkan bila selama seminggu semua transaksi V1 tercatat di sistem tanpa nota manual cadangan dan tidak ada cacat kritis atau mayor yang terbuka. V3 baru diaktifkan bila minimal 95% pesan WhatsApp terkirim selama V2 berjalan.

Umpan balik lebih awal juga terbukti berguna: demo V1 pada 19 Juni memunculkan CR-02, permintaan pemilik agar pelanggan bisa mengecek status cucian tanpa akun karena portal pelanggan baru aktif di V3. Pelajarannya ada dua: rilis bertahap dipakai lagi, tetapi perubahan pada paket rilis harus langsung dicatat di kode utama, karena di proyek ini paket V1 dan kode utama sempat berbeda.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memilih agile karena dianggap lebih modern daripada metode berurutan.',
      kenapa: 'Agile membeli kemampuan berubah arah dengan harga perencanaan jangka panjang yang lebih kabur. Kalau kebutuhannya sudah pasti dan kontraknya berlingkup tetap, harga itu dibayar tanpa mendapat manfaat apa pun.',
      benar: 'Pilih berdasarkan seberapa pasti kebutuhannya dan seberapa mahal memperbaiki arah yang salah.'
    },
    {
      salah: 'Memakai velocity sebagai ukuran kinerja tim.',
      kenapa: 'Titik cerita ditetapkan oleh tim itu sendiri, sehingga begitu angkanya dipakai menilai orang, estimasinya akan digelembungkan. Velocity naik tanpa pekerjaan yang selesai bertambah, dan ia berhenti berguna untuk meramal.',
      benar: 'Pakai velocity hanya untuk meramal kapasitas, dan nilai tim dari hasil yang dipakai pengguna.'
    },
    {
      salah: 'Meramalkan sisa pekerjaan dengan satu angka velocity rata-rata.',
      kenapa: 'Velocity berayun antar sprint, dan pada data delapan sprint selisih antara ramalan optimis dan pesimis bisa mencapai lima sprint. Satu angka menyembunyikan seluruh rentang itu dan akan diingat sebagai janji.',
      benar: 'Laporkan rentangnya, misalnya antara enam dan sebelas sprint dengan yang paling mungkin delapan.'
    },
    {
      salah: 'Memperpanjang sprint karena pekerjaannya belum selesai.',
      kenapa: 'Panjang sprint yang tetap adalah satu-satunya hal yang membuat velocity bisa dibandingkan antar sprint. Sekali diperpanjang, tidak ada lagi dasar untuk meramal kapasitas, dan tekanan untuk memperpanjang akan berulang.',
      benar: 'Akhiri sprint tepat waktu dan kembalikan pekerjaan yang belum selesai ke backlog.'
    },
    {
      salah: 'Menjalankan Daily Scrum sebagai laporan kemajuan ke atasan.',
      kenapa: 'Acara itu dirancang untuk menyelaraskan tim dan mengurai hambatan bersama. Ketika berubah menjadi laporan, tiap orang menjelaskan dirinya sendiri dan hambatan yang menyangkut dua orang tidak pernah terbahas.',
      benar: 'Fokuskan pada apa yang menghambat dan siapa yang butuh bantuan, dan pastikan Scrum Master bukan atasan yang menilai.'
    },
    {
      salah: 'Melewatkan Retrospective karena dianggap tidak menghasilkan apa-apa.',
      kenapa: 'Ia satu-satunya acara yang memperbaiki cara kerjanya, sedangkan acara lain menjalankan cara kerja yang sudah ada. Melewatinya berarti kesalahan yang sama terulang sprint demi sprint tanpa ada yang menghentikannya.',
      benar: 'Jalankan Retrospective setiap sprint dan hasilkan satu perbaikan yang dikerjakan pada sprint berikutnya.'
    },
    {
      salah: 'Membiarkan tim mengerjakan banyak hal sekaligus supaya tidak ada yang menganggur.',
      kenapa: 'Laju penyelesaian ditentukan kemampuan tim, bukan jumlah pekerjaan yang berjalan, sehingga menambah pekerjaan bersamaan hanya memperpanjang waktu tuntas tiap butirnya. Pekerjaan yang setengah jadi bernilai nol bagi pengguna, dan makin lama menggantung makin besar pengerjaan ulangnya.',
      benar: 'Tetapkan batas jumlah pekerjaan yang boleh berjalan di tiap tahap, dan arahkan orang yang selesai untuk membantu tahap yang penuh.'
    },
    {
      salah: 'Mengestimasi pekerjaan dalam jam agar lebih tepat.',
      kenapa: 'Estimasi jam menyatukan besar pekerjaan dengan kecepatan orang yang mengerjakannya, padahal yang kedua berbeda tiap orang dan tiap hari. Akibatnya estimasi harus diulang setiap kali penugasannya berubah, dan ketelitiannya semu.',
      benar: 'Estimasi besar pekerjaannya dengan titik cerita, lalu ukur kecepatan tim secara terpisah lewat velocity dari data nyata.'
    }
  ],

  analogi: `Bayangkan **satu tukang cukur** yang bisa melayani lima orang sehari.

Datang empat puluh orang. Semuanya dipersilakan masuk, duduk di kursi, dan handuknya dipasang.

Sekarang salon itu penuh empat puluh orang dengan handuk di leher, dan **tidak ada satu pun yang rambutnya selesai**.

Tukangnya tetap melayani lima orang sehari. Orang keempat puluh pulang **delapan hari** kemudian.

Sekarang bandingkan dengan cara lain: **hanya lima orang boleh masuk**, sisanya diberi nomor dan pulang dulu.

Tukangnya masih melayani lima orang sehari. Tapi sekarang lima orang **selesai hari ini** dan pulang dengan rambut rapi.

Laju yang sama. Hasil yang sama sekali berbeda.

Dan tiga hal yang membuat cara pertama lebih buruk lagi.

**Rambut setengah dipotong tidak berguna bagi siapa pun.** Empat puluh orang dengan potongan setengah jadi bernilai nol; lima orang selesai bernilai lima.

**Yang menunggu terlalu lama berubah pikiran.** Orang yang duduk delapan hari mungkin sudah ingin model lain — dan bagian yang sudah dipotong jadi salah.

**Dan tukangnya jadi melambat.** Karena ia berpindah dari kepala ke kepala, harus mengingat lagi model apa yang diminta masing-masing.

Batas WIP itu cuma **papan kecil di pintu**: *"maksimal lima orang di dalam."*

Papan itu tidak mempercepat tukangnya sedikit pun. Ia cuma memastikan orang **pulang membawa hasil**, bukan menunggu di dalam.`,

  latihan: [
    'Sebutkan dua hal yang menentukan pilihan antara metode berurutan dan agile, lalu terapkan pada satu proyek nyata.',
    'Jelaskan kenapa estimasi dalam jam menyatukan dua hal yang seharusnya dipisah.',
    'Hitung beda relatif antar angka pada deret 1, 2, 3, 5, 8, 13, 21, lalu jelaskan kenapa jaraknya melebar.',
    'Ambil delapan angka velocity, lalu hitung ramalan optimis, rata-rata, dan pesimis untuk sisa dua ratus titik.',
    'Tulis satu kalimat laporan ramalan yang jujur, yang menyertakan rentangnya.',
    'Jelaskan apa yang terjadi pada velocity kalau ia dipakai untuk menilai kinerja tim.',
    'Gambar burndown satu sprint, lalu tentukan hari ke berapa ketertinggalannya sudah cukup untuk dibicarakan.',
    'Hitung waktu tuntas dengan hukum Little untuk empat nilai WIP berbeda pada laju yang sama.',
    'Jelaskan tiga alasan kenapa pekerjaan yang berjalan bersamaan lebih merugikan daripada antrean di kasir.',
    'Tetapkan batas WIP untuk papan kerja timmu, lalu jelaskan apa yang harus dilakukan orang yang selesai ketika tahap berikutnya penuh.'
  ],
  kunci: [
    {
      petunjuk: 'Seberapa pasti kebutuhannya? Seberapa mahal memperbaiki arah yang salah?',
      jawab: `1. **Seberapa pasti kebutuhannya.**
2. **Seberapa mahal memperbaiki** kalau arahnya salah.

**Diterapkan pada aplikasi peminjaman ruang:** pengurusnya sendiri belum sepakat bagaimana persetujuannya berjalan, jadi kebutuhannya **belum pasti**. Mengubah halaman web hanya butuh beberapa jam, jadi salah arah **murah**. Keduanya menunjuk ke **agile**: buat pengajuan sederhana dalam dua pekan, lalu lihat bagaimana orang memakainya.

**Pembandingnya, pemindahan data nilai ke sistem baru:** kebutuhannya jelas (semua nilai harus pindah tanpa berubah), dan salah arahnya **mahal** (nilai mahasiswa rusak). Yang ini lebih cocok berurutan, dengan latihan dan pemeriksaan sebelum hari pemindahannya.

Satu proyek boleh memakai keduanya untuk bagian yang berbeda.`
    },
    {
      petunjuk: 'Tugas yang sama selesai 4 jam oleh Mahasiswa 2 dan 12 jam oleh Mahasiswa 3. Mana yang harus ditulis?',
      jawab: `Estimasi jam menyatukan **besarnya pekerjaan** dan **kecepatan orangnya**.

- **Besar** adalah sifat pekerjaannya. Ia tidak berubah siapa pun yang mengerjakan.
- **Kecepatan** berbeda antar orang, dan berbeda antar hari pada orang yang sama.

Kalau tertulis "12 jam", kamu tidak tahu apakah tugasnya besar atau orangnya baru. Begitu tugasnya dipindahkan ke orang lain, angkanya salah.

**Setelah dipisah:** tim sepakat tugasnya 5 titik, karena kira-kira dua kali tugas yang 3 titik. Kecepatannya diukur dari kenyataan, misalnya 24 titik per sprint. Ramalannya datang dari pembagian keduanya.

Ada keuntungan lain: menyebut "8 titik" tidak terdengar seperti janji "selesai Selasa".`
    },
    {
      petunjuk: '(angka berikutnya − angka ini) / angka ini.',
      bahasa: 'python',
      kode: `DERET = [1, 2, 3, 5, 8, 13, 21]
for a, b in zip(DERET, DERET[1:]):
    print(f"{a:>2} -> {b:<2}  selisih {b - a}, naik {100 * (b - a) / a:.0f}%")`,
      keluaran: ` 1 -> 2   selisih 1, naik 100%
 2 -> 3   selisih 1, naik 50%
 3 -> 5   selisih 2, naik 67%
 5 -> 8   selisih 3, naik 60%
 8 -> 13  selisih 5, naik 62%
13 -> 21  selisih 8, naik 62%`,
      catatan: `Setelah angka-angka awal, kenaikannya menetap di sekitar **60%**. Yang melebar adalah selisihnya, bukan perbandingannya.

**Kenapa dibuat begitu:** ketelitian orang menaksir juga relatif. Kamu bisa membedakan pekerjaan 1 hari dari 2 hari, tetapi tidak bisa membedakan 20 hari dari 21 hari. Deret ini hanya menyediakan pilihan yang perbedaannya benar-benar bisa dirasakan.

Akibat lainnya, perdebatan menjadi pendek. Tidak ada yang bisa berdebat antara 9 dan 10, karena pilihannya hanya 8 atau 13.`
    },
    {
      petunjuk: 'Bagi 200 dengan velocity tertinggi, rata-rata, dan terendah. Bulatkan ke atas.',
      bahasa: 'python',
      kode: `from math import ceil
V = [22, 26, 18, 30, 24, 21, 27, 24]
SISA = 200
for nama, v in (("optimis", max(V)), ("rata-rata", sum(V) / len(V)), ("pesimis", min(V))):
    print(f"{nama:<10} velocity {v:>4.1f}: {SISA / v:.2f} -> {ceil(SISA / v)} sprint")
urut = sorted(V)
print("tanpa yang tertinggi dan terendah:", ceil(SISA / urut[-2]), "sampai", ceil(SISA / urut[1]), "sprint")`,
      keluaran: `optimis    velocity 30.0: 6.67 -> 7 sprint
rata-rata  velocity 24.0: 8.33 -> 9 sprint
pesimis    velocity 18.0: 11.11 -> 12 sprint
tanpa yang tertinggi dan terendah: 8 sampai 10 sprint`,
      catatan: `Selisih antara optimis dan pesimis 5 sprint. Dengan sprint dua pekan, itu 10 pekan.

Memakai nilai paling ujung agak berlebihan, karena tidak mungkin semua sprint seburuk yang terburuk. Baris terakhir membuang satu nilai di setiap ujung, dan rentangnya lebih masuk akal untuk dijanjikan.

Dibulatkan ke atas, karena sprint yang baru terisi sepertiga tetap memakan satu sprint penuh.`
    },
    {
      petunjuk: 'Sebutkan rentangnya, dasarnya, dan syaratnya.',
      jawab: `"Dengan kecepatan delapan sprint terakhir, sisa 200 titik selesai dalam **8 sampai 10 sprint**, paling mungkin 9. Kalau mulai awal Januari, itu berarti antara akhir April dan akhir Mei, selama tidak ada pekerjaan baru yang masuk."

**Yang membuatnya jujur:**

- **rentang**, bukan satu angka
- **dasarnya** disebutkan, sehingga bisa diperiksa
- **syaratnya** disebutkan. Kalau ada tambahan 40 titik, ramalannya memang harus berubah
- diterjemahkan ke **tanggal**, karena pendengarnya tidak berpikir dalam sprint

**Bandingkan dengan:** "Tenang, April pasti selesai." Kalimat ini terdengar lebih meyakinkan, dan justru lebih sering salah.`
    },
    {
      petunjuk: 'Apa cara termudah menaikkan angkanya tanpa bekerja lebih banyak?',
      jawab: `**Angkanya akan naik, dan pekerjaannya tidak.** Tugas yang dulu 3 titik ditaksir 5 titik. Tidak ada yang merasa berbohong, karena titik memang tidak punya satuan yang pasti.

**Akibatnya:**

- **Ramalannya rusak.** Velocity naik 60%, tetapi sisa pekerjaannya juga membengkak 60%.
- **Data lama tidak bisa dibandingkan** dengan data baru.
- **Orang berhenti membantu.** Menolong teman tidak menambah titik milikmu.
- **Pekerjaan penting yang tidak bertitik ditinggalkan**, misalnya merapikan kode.
- **Membandingkan dua tim menjadi tidak masuk akal**, karena arti "5 titik" di setiap tim berbeda.

Ini contoh dari **hukum Goodhart**: ukuran yang dijadikan sasaran berhenti menjadi ukuran yang baik.

Kalau atasan butuh angka kinerja, tawarkan yang tidak bisa digelembungkan: jumlah kesalahan setelah rilis, atau lama dari permintaan sampai dipakai pengguna.`
    },
    {
      petunjuk: 'Bandingkan sisa nyata dengan garis ideal. Berapa hari kerja nilainya?',
      bahasa: 'python',
      kode: `TITIK, HARI = 30, 10
SISA = [30, 28, 27, 25, 24, 20, 16, 12, 9, 5, 2]
print("hari  ideal  nyata  tertinggal")
for h, s in enumerate(SISA):
    ideal = TITIK - TITIK / HARI * h
    beda = s - ideal
    print(f"{h:>3}{ideal:>8.0f}{s:>7}{beda:>7.0f} = {beda / (TITIK / HARI):.1f} hari  {'#' * s}")`,
      keluaran: `hari  ideal  nyata  tertinggal
  0      30     30      0 = 0.0 hari  ##############################
  1      27     28      1 = 0.3 hari  ############################
  2      24     27      3 = 1.0 hari  ###########################
  3      21     25      4 = 1.3 hari  #########################
  4      18     24      6 = 2.0 hari  ########################
  5      15     20      5 = 1.7 hari  ####################
  6      12     16      4 = 1.3 hari  ################
  7       9     12      3 = 1.0 hari  ############
  8       6      9      3 = 1.0 hari  #########
  9       3      5      2 = 0.7 hari  #####
 10       0      2      2 = 0.7 hari  ##`,
      catatan: `**Hari ketiga** sudah cukup. Sisanya 25 dan seharusnya 21, jadi tertinggal lebih dari satu hari kerja, dan penurunannya baru 5 titik dari 9 yang direncanakan.

Di hari ketiga masih ada tujuh hari untuk bertindak: memindahkan satu tugas ke backlog, atau dua orang mengerjakan hal yang sama.

Ketertinggalan terbesarnya ada di hari keempat, 6 titik atau dua hari kerja. Setelah itu timnya mengejar, dan tetap berakhir dengan 2 titik yang belum selesai. Dua titik itu **kembali ke backlog**. Sprintnya tidak diperpanjang.`
    },
    {
      petunjuk: 'Waktu tuntas = WIP / laju.',
      bahasa: 'python',
      kode: `LAJU = 4      # butir per pekan
for wip in (4, 8, 16, 32):
    print(f"{wip:>2} butir berjalan -> {wip / LAJU:.0f} pekan, {'#' * wip}")`,
      keluaran: ` 4 butir berjalan -> 1 pekan, ####
 8 butir berjalan -> 2 pekan, ########
16 butir berjalan -> 4 pekan, ################
32 butir berjalan -> 8 pekan, ################################`,
      catatan: `Lajunya sama di keempat baris. Tim yang mengerjakan 32 hal sekaligus menyelesaikan **sama banyaknya** setiap pekan dengan tim yang mengerjakan 4. Bedanya, setiap permintaan menunggu 8 pekan, bukan 1.

Bagi orang yang meminta, bedanya besar sekali. Permintaan yang selesai 8 pekan kemudian mungkin sudah tidak dibutuhkan lagi.

Hukum Little berlaku untuk **rata-rata jangka panjang** pada keadaan yang cukup stabil, yaitu yang masuk kira-kira sama banyak dengan yang keluar.`
    },
    {
      petunjuk: 'Di kasir, orang yang menunggu hanya berdiri. Apa yang terjadi pada pekerjaan yang menunggu?',
      jawab: `1. **Pekerjaannya sudah memakan biaya.** Orang di antrean kasir belum menghabiskan apa pun. Pekerjaan setengah jadi sudah menghabiskan waktu, dan belum memberi manfaat kepada siapa pun.
2. **Konteksnya hilang.** Kasir tidak perlu mengingat apa-apa dari pelanggan sebelumnya. Programmer yang kembali ke pekerjaan tiga pekan lalu harus membaca ulang kodenya sendiri.
3. **Pekerjaannya basi.** Kode yang tidak kunjung digabungkan makin jauh dari kode utamanya, dan penggabungannya makin sulit. Kebutuhannya juga bisa sudah berubah.

Ada yang keempat: kesalahan **ketahuan lebih lambat**. Kalau pola yang salah dipakai di 10 pekerjaan yang berjalan bersamaan, kesepuluhnya harus diperbaiki.`
    },
    {
      petunjuk: 'Mulai dari jumlah orang di setiap tahap, kurangi sedikit. Lalu jawab: kalau tahap Tinjau penuh, siapa yang meninjau?',
      jawab: `**Tim 4 orang:**

| Tahap | Batas | Alasannya |
|---|---|---|
| Dikerjakan | 3 | kurang dari jumlah orang, supaya ada yang selalu bebas membantu |
| Ditinjau | 2 | peninjauan yang menumpuk adalah hambatan paling umum |
| Diuji | 2 | |

**Kalau kamu selesai dan tahap berikutnya penuh, jangan mengambil pekerjaan baru.** Yang dilakukan, berurutan:

1. **bantu mengosongkan** tahap yang penuh: tinjau kode orang lain, atau jalankan ujinya
2. bantu orang yang sedang tersendat di tahapmu sendiri
3. kerjakan hal kecil yang tidak masuk papan, misalnya memperbaiki uji yang rapuh

**Batas yang terasa mengganggu itu sedang bekerja.** Ia menunjukkan di mana hambatannya. Kalau tahap Tinjau selalu penuh, masalahnya bukan batasnya, melainkan tidak ada yang meninjau.

Batasnya boleh diubah, tetapi di retrospective, bukan setiap kali terasa sempit.`
    }
  ]
});

TOPICS.push({
  id: 'mpi-pdm',
  judul: 'Diagram Jaringan PDM: FS, SS, FF, SF, Lag & Float',
  kategori: 'mpi',
  tag: ['PDM', 'precedence diagramming', 'finish-to-start', 'start-to-start', 'finish-to-finish', 'lag', 'lead', 'total float', 'free float'],
  ringkas: 'Penjadwalan dengan empat jenis ketergantungan dan jeda waktu, cara menghitung maju-mundur untuk masing-masing, dan arti float yang negatif.',

  fungsi: `**Menyusun jadwal yang lebih mendekati kenyataan daripada rantai "selesai dulu, baru mulai".**

Terpakai di:

- **Slide diagram jaringan MPI dan tugas CPM individu** — menghitung ES, EF, LS, LF, dan float
- **Rencana manajemen proyek kelompok** — jadwal dengan aktivitas yang saling tumpang tindih
- **Microsoft Project, ProjectLibre, dan GanttProject** — semuanya memakai PDM di balik layar
- **Mempercepat proyek** — mengganti FS dengan SS adalah inti teknik fast tracking

Topik ini melanjutkan **Jadwal, Jalur Kritis & PERT**, yang memakai relasi Finish-to-Start saja. Di sini keempat jenis relasi dan lag dihitung lengkap.`,

  feynman: {
    inti: `CPM hanya mengenal satu aturan: pekerjaan berikutnya mulai setelah pekerjaan sebelumnya selesai. Kehidupan nyata lebih luwes.

**Finish-to-Start (FS)**: nasi harus matang dulu sebelum disajikan. **Start-to-Start (SS)**: begitu tukang mulai mengecat dinding pertama, tukang lain sudah boleh mulai memasang lampu. **Finish-to-Finish (FF)**: notulen rapat selesai bersamaan dengan rapatnya, bukan dimulai setelah rapat bubar. **Start-to-Finish (SF)**: satpam shift pagi baru boleh pulang setelah shift siang mulai, dan inilah yang paling jarang dipakai.

**Lag** adalah jeda wajib: cat harus kering dua hari sebelum dinding dipasangi rak. Dan **float negatif** berarti sebuah pekerjaan sudah terlambat bahkan sebelum dimulai, karena tanggal akhirnya dipaksa lebih awal daripada yang bisa dicapai jaringannya.

Memilih jenis hubungan yang tepat sering memendekkan jadwal tanpa menambah orang, karena pekerjaan yang sebenarnya bisa tumpang-tindih tidak lagi dipaksa antre.`,
    istilah: [
      { awam: 'masak dulu, baru sajikan', teknis: 'Finish-to-Start (FS)' },
      { awam: 'mulai bersamaan', teknis: 'Start-to-Start (SS)' },
      { awam: 'selesai bersamaan', teknis: 'Finish-to-Finish (FF)' },
      { awam: 'jaga sampai pengganti datang', teknis: 'Start-to-Finish (SF)' },
      { awam: 'jeda menunggu cat kering', teknis: 'lag' },
      { awam: 'tumpang-tindih yang disengaja', teknis: 'lead (lag negatif)' },
      { awam: 'terlambat sebelum mulai', teknis: 'float negatif' }
    ],
    uji: [
      'Kenapa hubungan FF bisa memendekkan jadwal tanpa menambah orang?',
      'Kapan float sebuah aktivitas menjadi negatif?',
      'Beri contoh pekerjaan perangkat lunak yang cocok dengan hubungan SS beserta lag-nya.'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menggambar diagram PDM, menghitung jadwal dengan relasi FS, SS, FF, dan SF beserta lag, serta membaca total float dan free float, termasuk yang negatif.',
    alat: ['Daftar aktivitas dan durasinya', 'Kertas atau ProjectLibre/GanttProject', 'Python 3'],
    langkah: [
      { judul: 'Gambar aktivitas sebagai kotak',
        isi: `Di PDM, aktivitas digambar sebagai **kotak** (activity on node), dan panah menunjukkan ketergantungan. Setiap kotak memuat ES, EF, LS, LF, durasi, dan float.` },
      { judul: 'Pilih jenis relasi yang sebenarnya',
        isi: `Tanyakan untuk setiap pasangan: apa yang harus terjadi pada pendahulu sebelum penerus **mulai** atau **selesai**? Kebanyakan relasi tetap FS, tetapi beberapa aktivitas memang bisa tumpang tindih.` },
      { judul: 'Tambahkan lag bila ada jeda wajib',
        isi: `**Lag** adalah jeda logis antara dua aktivitas, misalnya "pengujian mulai 2 hari setelah implementasi mulai" (SS +2). Lag bukan tempat menyembunyikan cadangan waktu.` },
      { judul: 'Hitung maju',
        isi: `Untuk setiap aktivitas, hitung ES dari setiap pendahulunya sesuai jenis relasi, lalu ambil yang **terbesar**. EF = ES + durasi.` },
      { judul: 'Hitung mundur',
        isi: `Mulai dari tanggal selesai proyek (atau tenggat), hitung LF dari setiap penerus sesuai jenis relasi, lalu ambil yang **terkecil**. LS = LF − durasi.` },
      { judul: 'Baca float',
        isi: `**Total float** = LS − ES. **Free float** = berapa lama aktivitas bisa tertunda tanpa menggeser penerus langsungnya. Jalur kritis adalah jalur dengan total float **terkecil**, yang bisa nol atau negatif.` }
    ],
    cek: [
      'Setiap relasi punya jenis yang sesuai kenyataan, dan sebagian besar tetap FS',
      'Lag dipakai untuk jeda logis, bukan untuk cadangan waktu',
      'Hitung maju mengambil nilai terbesar, hitung mundur mengambil nilai terkecil',
      'Float negatif dilaporkan sebagai tanda jadwal tidak memenuhi tenggat'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — rumus untuk empat jenis relasi',

  konsep: `
**Empat jenis relasi**

| Relasi | Artinya | Contoh |
|---|---|---|
| FS | penerus mulai setelah pendahulu selesai | implementasi mulai setelah desain selesai |
| SS | penerus mulai setelah pendahulu mulai | desain antarmuka mulai 2 hari setelah analisis mulai |
| FF | penerus selesai setelah pendahulu selesai | pengujian selesai 1 hari setelah implementasi selesai |
| SF | penerus selesai setelah pendahulu mulai | hindari; hampir selalu bisa ditulis ulang sebagai FS |

Panduan penilaian jadwal GAO (GAO-16-89G, Desember 2015) memberi beberapa pegangan:

- sebagian besar relasi di jadwal rinci sebaiknya **FS**, karena paling mudah ditelusuri
- **SF** membalik arah logika dan penggunaannya tidak dianjurkan
- **lead** (lag negatif) umumnya tidak valid, karena mengandaikan kita tahu persis masa depan
- lag tidak boleh menggantikan pekerjaan, karena lag tidak memakai sumber daya dan tidak bisa dipantau kemajuannya
- lag sebagai penyangga risiko juga tidak dianjurkan, karena lag tetap ada walaupun cadangannya sudah habis terpakai

**Hitung maju (ES penerus)**

- FS: ES ≥ EF pendahulu + lag
- SS: ES ≥ ES pendahulu + lag
- FF: EF ≥ EF pendahulu + lag, jadi ES ≥ EF pendahulu + lag − durasi
- SF: EF ≥ ES pendahulu + lag, jadi ES ≥ ES pendahulu + lag − durasi

**Hitung mundur (LF pendahulu)**

- FS: LF ≤ LS penerus − lag
- SS: LS ≤ LS penerus − lag, jadi LF ≤ LS penerus − lag + durasi
- FF: LF ≤ LF penerus − lag
- SF: LS ≤ LF penerus − lag, jadi LF ≤ LF penerus − lag + durasi

**Total float dan free float**

- **Total float** — berapa lama aktivitas bisa tertunda tanpa menggeser tanggal selesai proyek
- **Free float** — berapa lama aktivitas bisa tertunda tanpa menggeser **penerus langsungnya**

Float dimiliki bersama oleh satu jalur. Kalau aktivitas pertama di jalur memakainya, aktivitas berikutnya kehilangan float itu. GAO menegaskan float **bukan** cadangan jadwal.

**Float negatif**

Kalau tenggat lebih awal daripada tanggal selesai hasil hitung maju, hitung mundur dimulai dari tenggat, dan total float menjadi **negatif**. Angka itu menunjukkan berapa hari yang harus dipulihkan supaya tenggat terpenuhi.

Perangkat lunak penjadwalan biasanya menandai semua aktivitas dengan total float **nol atau negatif** sebagai kritis. Saat ada float negatif, yang harus dipercepat adalah jalur dengan float **terkecil**.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# E punya DUA relasi dengan D: SS +2 dan FF +1
#
# dari SS +2 : ES_E >= ES_D + 2          = 5 + 2      = 7
# dari FF +1 : EF_E >= EF_D + 1          = 10 + 1     = 11
#              ES_E >= 11 - durasi E (4) = 7
# ES_E = max(7, 7) = 7,  EF_E = 11
#
# Pengujian mulai saat implementasi baru berjalan 2 hari,
# dan selesai sehari setelah implementasi selesai.
`,
      penjelasan: `
Bagian 1 keluaran menjadwalkan lima aktivitas dengan relasi FS saja: **16 hari**. Setiap aktivitas menunggu pendahulunya selesai total.

Bagian 2 memakai relasi yang lebih jujur terhadap cara kerja tim. Desain antarmuka bisa mulai setelah analisis berjalan 2 hari (SS +2). Implementasi bisa mulai sehari setelah desain basis data dimulai (SS +1). Pengujian mulai saat implementasi berjalan 2 hari, tetapi baru bisa selesai sehari setelah implementasi selesai (SS +2 dan FF +1). Hasilnya **11 hari**, lima hari lebih cepat, tanpa menambah orang atau memangkas pekerjaan.

Relasi FF +1 penting. Tanpanya, pengujian bisa "selesai" sebelum implementasi selesai, padahal fitur terakhir belum ada untuk diuji.

Desain antarmuka (B) punya total float dan free float **1 hari** di kedua versi. Ia bisa tertunda sehari tanpa menggeser implementasi.

Bagian 3 menghitung mundur dari tenggat **10 hari**, sehari lebih awal dari jadwal. Jalur A–C–D–E kini punya total float **−1**: ada satu hari yang harus dipulihkan di jalur itu. B punya total float 0, jadi perangkat lunak tetap menandainya kritis (tanda bintang). Tetapi mempercepat B tidak menolong sama sekali, karena B tidak berada di jalur dengan float terkecil. Free float tidak ditampilkan di bagian ini, karena free float dihitung dari tanggal awal saja dan tidak berubah oleh tenggat.
`
    }
  ],

  kode: {
    python: String.raw`# Precedence Diagramming Method (PDM): FS/SS/FF/SF, lag,
# total float, free float -- Python murni. Proyek REKAAN.

DURASI = {"A": 4, "B": 2, "C": 3, "D": 5, "E": 4}
NAMA = {"A": "analisis kebutuhan", "B": "desain antarmuka",
        "C": "desain basis data", "D": "implementasi", "E": "pengujian"}

SEMUA_FS = [("A", "B", "FS", 0), ("A", "C", "FS", 0), ("B", "D", "FS", 0),
            ("C", "D", "FS", 0), ("D", "E", "FS", 0)]
CAMPUR = [("A", "B", "SS", 2), ("A", "C", "FS", 0), ("B", "D", "FS", 0),
          ("C", "D", "SS", 1), ("D", "E", "SS", 2), ("D", "E", "FF", 1)]


def hitung(relasi, tenggat=None):
    urut = list(DURASI)                 # sudah berurutan topologis
    es = {}
    for a in urut:
        batas = [0]
        for p, s, jenis, lag in relasi:
            if s != a:
                continue
            ef_p, es_p = es[p] + DURASI[p], es[p]
            batas.append({"FS": ef_p + lag, "SS": es_p + lag,
                          "FF": ef_p + lag - DURASI[a],
                          "SF": es_p + lag - DURASI[a]}[jenis])
        es[a] = max(batas)
    ef = {a: es[a] + DURASI[a] for a in urut}
    selesai = max(ef.values()) if tenggat is None else tenggat
    lf = {}
    for a in reversed(urut):
        batas = [selesai]
        for p, s, jenis, lag in relasi:
            if p != a:
                continue
            ls_s = lf[s] - DURASI[s]
            batas.append({"FS": ls_s - lag, "SS": ls_s - lag + DURASI[a],
                          "FF": lf[s] - lag,
                          "SF": lf[s] - lag + DURASI[a]}[jenis])
        lf[a] = min(batas)
    ff = {}                             # free float: tanggal awal saja
    for a in urut:
        akhir = max(ef.values())
        sisa = [akhir - ef[a]] if not any(p == a for p, *_ in relasi) else []
        for p, s, jenis, lag in relasi:
            if p != a:
                continue
            ef_s = es[s] + DURASI[s]
            sisa.append({"FS": es[s] - lag - ef[a], "SS": es[s] - lag - es[a],
                         "FF": ef_s - lag - ef[a],
                         "SF": ef_s - lag - es[a]}[jenis])
        ff[a] = min(sisa)
    return es, ef, lf, ff, max(ef.values())


def cetak(judul, relasi, tenggat=None):
    es, ef, lf, ff, durasi = hitung(relasi, tenggat)
    print("--- " + judul + " ---")
    print("  akt  dur  ES  EF  LS  LF  TF" + ("  FF" if tenggat is None else ""))
    tf_min = min(lf[a] - DURASI[a] - es[a] for a in DURASI)
    for a in DURASI:
        ls = lf[a] - DURASI[a]
        tf = ls - es[a]
        print("  " + a + "    " + str(DURASI[a]).rjust(3) + "".join(
            str(x).rjust(4) for x in (es[a], ef[a], ls, lf[a], tf)
            + ((ff[a],) if tenggat is None else ()))
            + ("  kritis" if tf == tf_min else "  kritis*" if tf <= 0 else ""))
    print("  durasi proyek: " + str(durasi) + " hari"
          + ("" if tenggat is None else ", tenggat " + str(tenggat)))
    if any(0 >= lf[a] - DURASI[a] - es[a] > tf_min for a in DURASI):
        print("  * TF <= 0 tetap ditandai kritis, tetapi bukan jalur dengan")
        print("    float terkecil; mempercepatnya tidak memenuhi tenggat")
    return durasi


# ---------- 1. Semua relasi FS ----------
d1 = cetak("1. semua Finish-to-Start", SEMUA_FS)

# ---------- 2. Relasi campuran ----------
print("")
print("  relasi campuran:")
for p, s, j, lag in CAMPUR:
    print("    " + p + " -> " + s + "  " + j + (" +" + str(lag) if lag else ""))
print("")
d2 = cetak("2. SS dan FF dengan lag", CAMPUR)
print("  lebih cepat " + str(d1 - d2) + " hari dari versi semua-FS")

# ---------- 3. Tenggat lebih pendek: float negatif ----------
print("")
cetak("3. tenggat 10 hari (lebih pendek dari jadwal)", CAMPUR, tenggat=10)`
  },

  output: `--- 1. semua Finish-to-Start ---
  akt  dur  ES  EF  LS  LF  TF  FF
  A      4   0   4   0   4   0   0  kritis
  B      2   4   6   5   7   1   1
  C      3   4   7   4   7   0   0  kritis
  D      5   7  12   7  12   0   0  kritis
  E      4  12  16  12  16   0   0  kritis
  durasi proyek: 16 hari

  relasi campuran:
    A -> B  SS +2
    A -> C  FS
    B -> D  FS
    C -> D  SS +1
    D -> E  SS +2
    D -> E  FF +1

--- 2. SS dan FF dengan lag ---
  akt  dur  ES  EF  LS  LF  TF  FF
  A      4   0   4   0   4   0   0  kritis
  B      2   2   4   3   5   1   1
  C      3   4   7   4   7   0   0  kritis
  D      5   5  10   5  10   0   0  kritis
  E      4   7  11   7  11   0   0  kritis
  durasi proyek: 11 hari
  lebih cepat 5 hari dari versi semua-FS

--- 3. tenggat 10 hari (lebih pendek dari jadwal) ---
  akt  dur  ES  EF  LS  LF  TF
  A      4   0   4  -1   3  -1  kritis
  B      2   2   4   2   4   0  kritis*
  C      3   4   7   3   6  -1  kritis
  D      5   5  10   4   9  -1  kritis
  E      4   7  11   6  10  -1  kritis
  durasi proyek: 11 hari, tenggat 10
  * TF <= 0 tetap ditandai kritis, tetapi bukan jalur dengan
    float terkecil; mempercepatnya tidak memenuhi tenggat`,

  proyek: [
    {
      nama: 'Sistem Informasi Laundry (proyek MPI kelompok)',
      isi: `Proyek ini menghitung umur proyek tiga kali, dan ketiganya berbeda karena asumsinya berbeda:

| Hitungan | Asumsi | Umur proyek |
|---|---|---|
| CPM | semua hubungan FS | 72 hari kerja |
| PDM | laporan akhir FF terhadap masa garansi | 70 hari kerja |
| Jadwal pelaksanaan | PDM ditambah batasan programmer | 71 hari kerja |

Hubungan FF dipakai karena laporan akhir (2 hari kerja) memang disusun **selama** masa garansi 20 hari kerja, bukan setelahnya. Dengan FS, laporan baru mulai setelah garansi berakhir dan proyek bertambah dua hari tanpa alasan. Lalu batasan sumber daya menambah satu hari kembali, karena aktivitas 4.3 yang di CPM boleh berjalan bersamaan dengan 4.4 harus dikerjakan lebih dulu oleh programmer yang sama.

Angka 71 hari kerja inilah yang masuk ke proposal dan kontrak. Dokumennya menuliskan ketiga hitungan beserta asumsinya, sehingga pembaca bisa melihat dari mana selisih dua hari dan satu hari itu berasal.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyebut lag sebagai "delay" atau keterlambatan.',
      kenapa: 'Lag adalah jeda logis yang direncanakan, misalnya menunggu cat kering. Keterlambatan adalah penyimpangan dari rencana.',
      benar: 'Pakai istilah lag untuk jeda yang direncanakan di antara aktivitas, dan catat keterlambatan terpisah di laporan status.'
    },
    {
      salah: 'Memakai lag sebagai cadangan waktu tersembunyi.',
      kenapa: 'Lag yang diisi cadangan membuat jadwal tampak lebih panjang tanpa alasan yang terlihat, dan cadangan itu tidak bisa dikelola terpusat.',
      benar: 'Pakai lag hanya untuk jeda logis, dan kelola cadangan jadwal secara terpisah dan terbuka.'
    },
    {
      salah: 'Mempercepat sembarang aktivitas yang ditandai kritis saat jadwal tidak memenuhi tenggat.',
      kenapa: 'Saat ada float negatif, aktivitas dengan float nol juga ditandai kritis, padahal mempercepatnya tidak memperpendek jalur yang menentukan tanggal selesai.',
      benar: 'Percepat aktivitas di jalur dengan total float terkecil, seperti jalur A–C–D–E di bagian 3 contoh kode.'
    },
    {
      salah: 'Menyamakan total float dengan free float.',
      kenapa: 'Aktivitas bisa punya total float besar tetapi free float nol. Menundanya tidak menggeser proyek, tetapi langsung menggeser penerusnya dan memakan float mereka.',
      benar: 'Hitung keduanya, dan gunakan free float saat memutuskan aktivitas mana yang aman digeser.'
    },
    {
      salah: 'Mengganti semua relasi FS dengan SS supaya jadwal lebih pendek.',
      kenapa: 'Tumpang tindih yang tidak sesuai kenyataan membuat pekerjaan dimulai tanpa masukan yang cukup, sehingga banyak yang harus diulang.',
      benar: 'Pakai SS atau FF hanya bila pekerjaan memang bisa berjalan bersamaan, dan pertahankan FS sebagai relasi utama.'
    },
    {
      salah: 'Mengambil nilai terkecil saat hitung maju atau terbesar saat hitung mundur.',
      kenapa: 'Aktivitas baru bisa mulai setelah semua syaratnya terpenuhi (maksimum), dan harus selesai sebelum syarat paling ketat penerusnya (minimum).',
      benar: 'Hitung maju: ambil maksimum. Hitung mundur: ambil minimum.'
    }
  ],

  analogi: `Bayangkan **memasak untuk acara keluarga**.

**FS**: kue baru bisa dihias setelah selesai dipanggang.

**SS**: begitu mulai merebus air, kamu bisa mulai memotong sayur. Tidak perlu menunggu airnya mendidih.

**FF**: menata meja harus selesai setelah semua masakan selesai, karena piring terakhir baru bisa diletakkan saat lauk terakhir matang.

**Lag**: setelah adonan roti diuleni, tunggu 1 jam sampai mengembang. Itu jeda logis, bukan keterlambatan.

**Total float**: kerupuk bisa digoreng kapan saja sebelum tamu datang. **Free float**: tetapi kalau kerupuk digoreng terlalu lambat, kamu terlambat memulai sambal yang memakai wajan yang sama.

**Float negatif**: tamu datang jam 12, padahal hitunganmu baru selesai jam 1. Ada satu jam yang harus dipangkas entah di mana.`,

  latihan: [
    'Jelaskan empat jenis relasi PDM dengan satu contoh masing-masing dari proyek perangkat lunak.',
    'Tuliskan rumus ES penerus untuk relasi FF dengan lag, lalu jelaskan kenapa durasi penerus ikut dikurangkan.',
    'Hitung ulang bagian 2 contoh kode bila relasi C ke D diubah menjadi FS. Berapa durasi proyeknya?',
    'Hapus relasi FF +1 antara D dan E, lalu ubah durasi E menjadi 2 hari. Kapan E selesai dibandingkan D, dan kenapa hasil itu tidak masuk akal?',
    'Ubah tenggat menjadi 9 hari. Berapa total float jalur kritis sekarang?',
    'B ditandai kritis di bagian 3. Apakah mempercepat B membantu memenuhi tenggat 10 hari? Jelaskan.',
    'Jelaskan perbedaan total float dan free float dengan contoh dari tugas CPM-mu.',
    'Buat jadwal proyek kelompokmu di ProjectLibre dengan minimal satu relasi SS dan satu FF, lalu bandingkan hasilnya dengan contoh kode.'
  ],
  kunci: [
    {
      petunjuk: 'FS: selesai lalu mulai. SS: mulai bersama. FF: selesai bersama. SF: penerus baru boleh selesai setelah pendahulunya mulai.',
      jawab: `| Relasi | Contoh |
|---|---|
| **FS** | menulis kode baru dimulai setelah skema basis datanya disetujui |
| **SS +2** | menulis kasus uji dimulai 2 hari setelah pembuatan fiturnya dimulai, karena sudah ada bagian yang bisa diuji |
| **FF +1** | panduan pengguna selesai paling cepat 1 hari setelah tampilannya selesai, supaya gambarnya cocok |
| **SF** | sistem lama baru boleh dimatikan setelah sistem baru **mulai** dipakai |

SF jarang dipakai, dan orang sering keliru membaca arahnya. Contoh di atas bisa ditulis ulang sebagai FS: "sistem baru mulai dipakai" menjadi tonggak, lalu "matikan sistem lama" mengikutinya.`
    },
    {
      petunjuk: 'FF mengatur kapan penerus **selesai**, sedangkan yang dicari kapan ia **mulai**.',
      jawab: `**ES penerus ≥ EF pendahulu + lag − durasi penerus**

**Kenapa durasinya dikurangkan:** relasi FF berkata EF penerus ≥ EF pendahulu + lag. Itu syarat untuk **selesainya**. Karena EF = ES + durasi, maka ES = EF − durasi.

**Contoh di materi:** D selesai hari ke-10, FF +1, dan E berdurasi 4 hari. E harus selesai paling cepat hari ke-11, jadi mulainya paling cepat hari ke-11 − 4 = **7**.

Makin panjang durasi penerusnya, makin awal ia boleh mulai. Itu masuk akal: pekerjaan yang panjang harus dimulai lebih dulu supaya selesai di waktu yang sama.`
    },
    {
      petunjuk: `Ganti satu relasi di \`CAMPUR\`, lalu hitung maju lagi dari D.`,
      bahasa: 'python',
      kode: `DURASI = {"A": 4, "B": 2, "C": 3, "D": 5, "E": 4}
def maju(relasi):
    es = {}
    for a in DURASI:
        batas = [0]
        for p, s, j, lag in relasi:
            if s == a:
                ef_p = es[p] + DURASI[p]
                batas.append({"FS": ef_p + lag, "SS": es[p] + lag, "FF": ef_p + lag - DURASI[a]}[j])
        es[a] = max(batas)
    return es
CAMPUR = [("A", "B", "SS", 2), ("A", "C", "FS", 0), ("B", "D", "FS", 0), ("C", "D", "SS", 1), ("D", "E", "SS", 2), ("D", "E", "FF", 1)]
BARU = [("C", "D", "FS", 0) if r[:2] == ("C", "D") else r for r in CAMPUR]
for nama, r in (("C -> D SS +1", CAMPUR), ("C -> D FS", BARU)):
    es = maju(r)
    print(f"{nama:<13}", "  ".join(f"{a} {es[a]}-{es[a] + DURASI[a]}" for a in DURASI), f"  durasi {max(es[a] + DURASI[a] for a in DURASI)} hari")`,
      keluaran: `C -> D SS +1  A 0-4  B 2-4  C 4-7  D 5-10  E 7-11   durasi 11 hari
C -> D FS     A 0-4  B 2-4  C 4-7  D 7-12  E 9-13   durasi 13 hari`,
      catatan: `**13 hari**, naik 2 hari dari 11. Implementasi (D) sekarang harus menunggu desain basis datanya selesai di hari ke-7, bukan mulai di hari ke-5.

Dibandingkan versi semua-FS (16 hari), masih lebih cepat 3 hari, karena pengujiannya (E) tetap berjalan bersamaan dengan implementasi.`
    },
    {
      petunjuk: 'E mulai 2 hari setelah D mulai, dan durasinya hanya 2 hari. Berapa lama D?',
      jawab: `D berjalan dari hari ke-5 sampai ke-10. Hanya tersisa relasi SS +2, jadi E mulai di hari ke-7 dan selesai di hari ke-**9**.

**E selesai satu hari sebelum D.** E adalah pengujian dan D adalah implementasi. Artinya pengujiannya selesai **sebelum** kode yang diuji selesai ditulis. Kode yang ditulis di hari terakhir tidak pernah diuji.

**Sebabnya:** SS hanya mengikat **awal** kedua kegiatan. Setelah mulai, tidak ada yang mencegah penerusnya selesai duluan.

Karena itu SS sering dipasangkan dengan FF. SS berkata "jangan mulai terlalu cepat", dan FF berkata "jangan selesai sebelum yang kamu tunggu". Setiap kali menulis SS, tanyakan: bolehkah penerusnya selesai lebih dulu?`
    },
    {
      petunjuk: 'Total float = tenggat − tanggal selesai hasil hitung maju, untuk kegiatan di jalur kritis.',
      jawab: `9 − 11 = **−2**

Jalur A, C, D, E semuanya bernilai −2. Artinya ada **dua hari** yang harus dipulihkan dari jalur itu.

Untuk B, float-nya menjadi −1. Di tenggat 10 hari float B masih 0. Sekarang B ikut menghalangi: supaya D bisa mulai dua hari lebih awal, B pun harus selesai sehari lebih cepat.

**Yang bisa dilakukan:** mempercepat kegiatan di jalur itu, mengubah relasi, mengurangi lingkup, atau meminta tenggat baru. Mengecilkan durasi di lembar kerjanya sampai angkanya nol tidak termasuk.`
    },
    {
      petunjuk: 'Float B nol, sedangkan jalur yang lain −1. Kalau B dipercepat, apakah D bisa mulai lebih awal?',
      jawab: `**Tidak.** B selesai di hari ke-4, sedangkan D baru bisa mulai di hari ke-5 karena menunggu C (SS +1 dari hari ke-4). Mempercepat B hanya membuat ia menunggu lebih lama. Tanggal selesainya tetap 11.

B ditandai kritis hanya karena perangkat lunaknya memakai aturan "float **nol atau kurang**". Aturan itu berguna saat tenggatnya sama dengan tanggal selesai. Begitu tenggatnya lebih pendek, yang perlu dilihat adalah float yang **terkecil**: A, C, D, dan E dengan −1.

**Cara mengingatnya:** float −1 berarti "jalur ini terlambat satu hari". Float 0 berarti "jalur ini pas". Yang pas tidak perlu dipercepat.`
    },
    {
      petunjuk: 'Bandingkan apa yang tergeser: tanggal akhir proyek, atau tugas berikutnya?',
      jawab: `- **Total float:** berapa lama boleh terlambat tanpa menggeser **akhir proyek**.
- **Free float:** berapa lama boleh terlambat tanpa menggeser **tugas berikutnya**.

**Contoh dari jaringan di kunci no. 1 topik Jadwal:** B (rancang data) → D (masuk dan peran) → F (cek bentrok) → H (uji). Ketiganya punya total float 1.

- **B:** total float 1, free float **0**. Kalau B terlambat sehari, akhir proyeknya aman, tetapi D ikut mundur sehari.
- **F:** total float 1, free float **1**. Kalau F terlambat sehari, tidak ada yang terganggu, karena H memang menunggu E.

Float 1 hari itu **milik bersama**. Kalau B sudah memakainya, D dan F tidak punya kelonggaran lagi. Karena itu, sebelum memakai total float, beri tahu orang yang mengerjakan tugas sesudahnya. Memakai free float tidak perlu memberi tahu siapa pun.`
    },
    {
      petunjuk: 'Di ProjectLibre, isi kolom Predecessors dengan nomor tugas, jenis relasi, lalu lag-nya.',
      jawab: `**Langkahnya**, memakai jaringan di materi:

1. Buat 5 tugas dengan durasi 4, 2, 3, 5, dan 4 hari.
2. Isi kolom **Predecessors** dengan nomor baris:

| Tugas | Predecessors |
|---|---|
| 2 (B) | \`1SS+2 days\` |
| 3 (C) | \`1\` |
| 4 (D) | \`2;3SS+1 days\` |
| 5 (E) | \`4SS+2 days;4FF+1 day\` |

Pemisah antar pendahulu bisa berupa titik koma atau koma, tergantung pengaturan bahasa di komputermu. Relasinya juga bisa diatur dengan mengeklik dua kali garis panahnya di diagram.

**Yang perlu dicocokkan:** urutan harinya dan durasi 11 hari kerja. Tanggalnya akan terlihat berbeda karena dua hal:

- ProjectLibre melompati Sabtu dan Minggu
- contoh kode memulai dari hari **0**, sedangkan kalender memulai dari hari pertama

Sebagian perangkat lunak hanya mengizinkan **satu** relasi antara dua tugas yang sama. Kalau tugas E menolak dua relasi ke tugas 4, buat tonggak berdurasi 0 di antaranya, atau pilih relasi yang lebih menentukan. Tulis pilihanmu di catatan.`
    }
  ]
});

TOPICS.push({
  id: 'mpi-anggaran',
  judul: 'Anggaran Proyek: Cost Baseline, Kurva S & Arus Kas',
  kategori: 'mpi',
  tag: ['RAB', 'cost baseline', 'kurva S', 'cadangan kontinjensi', 'cadangan manajemen', 'termin', 'arus kas', 'anggaran proyek'],
  ringkas: 'Cara menyusun estimasi paket kerja menjadi cost baseline dan anggaran, menyebarnya per minggu menjadi kurva S, dan memeriksa apakah termin pembayaran cukup untuk membiayai proyek.',

  fungsi: `**Mengubah daftar estimasi biaya menjadi rencana pengeluaran yang bisa dipantau dan dibiayai.**

Terpakai di:

- **Rencana manajemen proyek dan sheet biaya di tugas MPI** — RAB, cost baseline, dan kurva S
- **Earned Value** — kurva S cost baseline adalah garis PV yang dipakai untuk menghitung SPI dan CPI
- **Proposal dan kontrak** — skema termin menentukan apakah pengembang perlu modal kerja
- **Usaha rintisan** — proyek bisa untung di atas kertas tetapi kehabisan kas di tengah jalan

Cara mengestimasi biaya (top-down, bottom-up, COCOMO) dibahas di **Perencanaan Sumber Daya & Anggaran** (Sistem Informasi). Cara menghitung besar cadangan dari risiko dibahas di **Manajemen Risiko Proyek**. Topik ini menyusun keduanya menjadi anggaran yang tersebar dalam waktu.`,

  feynman: {
    inti: `Bayangkan merencanakan **mudik naik motor**. Kamu menghitung dari bawah: bensin sekian liter, makan sekian kali, tol tidak ada. Jumlahnya adalah biaya perjalanan.

Lalu kamu menyisihkan uang untuk **ban bocor**. Ban bocor belum tentu terjadi, tetapi kamu tahu itu mungkin. Itulah **kontingensi**: cadangan untuk risiko yang sudah dikenal. Uang di dompet ibumu untuk hal yang sama sekali tidak terduga adalah **cadangan manajemen**, yang tidak kamu pegang.

Yang sering terlupa adalah **kapan uangnya keluar dan kapan masuk**. Bensin dibayar di jalan, sedangkan uang saku dari keluarga baru dikirim setelah kamu sampai. Kalau tidak ada yang menalangi selama perjalanan, kamu berhenti di tengah jalan walaupun anggarannya cukup. Kurva S dan rencana arus kas menjawab pertanyaan "cukup **kapan**", bukan hanya "cukup berapa".`,
    istilah: [
      { awam: 'hitung dari bensin dan makan', teknis: 'estimasi bottom-up per paket kerja' },
      { awam: 'uang untuk ban bocor', teknis: 'cadangan kontingensi (risiko yang dikenal)' },
      { awam: 'uang dompet ibu', teknis: 'cadangan manajemen (risiko tak dikenal)' },
      { awam: 'rencana biaya yang jadi patokan', teknis: 'cost baseline' },
      { awam: 'grafik pengeluaran kumulatif per minggu', teknis: 'kurva S' },
      { awam: 'uang masuk bertahap', teknis: 'termin pembayaran' },
      { awam: 'menalangi dulu', teknis: 'pembiayaan modal kerja (arus kas negatif)' }
    ],
    uji: [
      'Apa bedanya cadangan kontingensi dengan cadangan manajemen?',
      'Kenapa anggaran yang cukup secara total masih bisa membuat proyek berhenti?',
      'Kenapa kontingensi tidak boleh dipakai untuk fitur baru?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun cost baseline dan anggaran proyek, menggambar kurva S, membandingkan kurva mulai-awal dan mulai-akhir, dan memeriksa kebutuhan modal kerja dari skema termin.',
    alat: ['WBS dan estimasi biaya tiap paket kerja', 'Jadwal proyek (ES, durasi, float)', 'Daftar risiko beserta cadangannya', 'Spreadsheet atau Python 3'],
    langkah: [
      { judul: 'Jumlahkan estimasi paket kerja',
        isi: `Mulai dari estimasi biaya setiap paket kerja di WBS. Jumlahnya adalah estimasi biaya proyek **sebelum** cadangan.` },
      { judul: 'Tambahkan cadangan kontinjensi',
        isi: `Untuk setiap risiko yang **sudah dikenali**, tambahkan cadangannya. Estimasi ditambah kontinjensi menjadi **cost baseline**, angka yang dipakai untuk mengukur kinerja biaya.` },
      { judul: 'Tambahkan cadangan manajemen',
        isi: `Cadangan untuk hal yang belum terpikirkan ditambahkan **di luar** baseline. Baseline ditambah cadangan manajemen menjadi **anggaran proyek**. Besarnya adalah keputusan sponsor; tidak ada persentase baku yang berlaku untuk semua proyek.` },
      { judul: 'Sebar baseline menurut jadwal',
        isi: `Bagi biaya setiap paket kerja ke minggu-minggu pengerjaannya, lalu jumlahkan secara kumulatif. Grafik kumulatifnya berbentuk huruf S: landai di awal, curam di tengah, landai lagi di akhir.` },
      { judul: 'Bandingkan kurva mulai-awal dan mulai-akhir',
        isi: `Hitung kurva sekali dengan semua aktivitas mulai paling awal (ES) dan sekali dengan aktivitas ber-float mulai paling lambat (LS). Jarak kedua kurva menunjukkan seberapa lentur pengeluaran bisa digeser.` },
      { judul: 'Cocokkan dengan arus kas masuk',
        isi: `Bandingkan pengeluaran kumulatif dengan jadwal termin. Titik kas terendah adalah **modal kerja** yang harus disiapkan sebelum termin berikutnya cair.` }
    ],
    cek: [
      'Kontinjensi masuk baseline, cadangan manajemen tidak',
      'Kurva S dihitung dari jadwal, bukan dibagi rata per bulan',
      'Kebutuhan modal kerja diketahui sebelum kontrak ditandatangani',
      'Pemakaian cadangan manajemen tercatat dan disetujui sponsor'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — dari estimasi ke anggaran',

  konsep: `
**Susunan anggaran proyek**

| Lapisan | Isi | Dipegang |
|---|---|---|
| Estimasi paket kerja | biaya pekerjaan di WBS | tim proyek |
| + cadangan kontinjensi | risiko yang sudah dikenali | manajer proyek |
| = **cost baseline** | dasar pengukuran kinerja biaya | |
| + cadangan manajemen | hal yang belum terpikirkan | sponsor |
| = **anggaran proyek** | seluruh dana yang disetujui | |

Kontinjensi berada **di dalam** baseline, jadi pemakaiannya sudah direncanakan. Cadangan manajemen berada **di luar** baseline. Bila dipakai, baseline-nya naik, dan perubahan itu harus melalui persetujuan.

**Kurva S**

Pengeluaran proyek biasanya kecil di awal (analisis dan desain dikerjakan sedikit orang), besar di tengah (banyak orang membangun bersamaan), dan kecil lagi di akhir (pengujian dan serah terima). Akumulasinya membentuk huruf S.

Kurva S cost baseline adalah **Planned Value (PV)** di Earned Value. Tanpa kurva ini, tidak ada pembanding untuk menilai apakah proyek boros atau hemat.

**Mulai awal atau mulai akhir**

- **kurva ES** — semua aktivitas mulai sedini mungkin; pengeluaran lebih cepat, risiko jadwal lebih kecil
- **kurva LS** — aktivitas ber-float mulai selambat mungkin; pengeluaran tertunda, tetapi float sudah habis

Kedua kurva bertemu di awal dan di akhir proyek. Kurva rencana yang realistis biasanya berada di antara keduanya.

**Arus kas: untung belum tentu cukup**

Dari sisi pengembang, kontrak dibayar bertahap (termin). Kalau pengeluaran mendahului pembayaran, kas menjadi negatif dan harus ditutup modal sendiri atau pinjaman. Dua skema termin bisa menghasilkan laba yang sama tetapi kebutuhan modal kerja yang sangat berbeda.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# KAS PENGEMBANG MINGGU DEMI MINGGU (termin 30/40/30)
#
# minggu 0 : terima 30% x 150 jt          kas   45,00 jt
# minggu 1-6: keluar 74,50 jt (kumulatif)  kas  -29,50 jt  <- terendah
# akhir mg 6: terima 40% = 60 jt           kas   30,50 jt
# minggu 7-11: keluar 46,50 jt             kas  -16,00 jt
# saat BAST : terima 30% = 45 jt           kas   29,00 jt
#
# biaya keluar dulu, termin masuk di akhir minggu
`,
      penjelasan: `
Bagian 1 keluaran menyusun anggaran. Enam paket kerja berjumlah Rp112 juta. Dua risiko yang sudah dikenali menambah kontinjensi Rp9 juta, sehingga **cost baseline** menjadi Rp121 juta. Sponsor menetapkan cadangan manajemen Rp6 juta, sehingga **anggaran proyek** Rp127 juta.

Bagian 2 menyebar baseline per minggu. Kontinjensi ditempatkan di paket kerja yang risikonya terkait: R1 di backend, R2 di serah terima. Pengeluaran per minggu memuncak di minggu 5–6 (Rp23,25 juta), saat backend dan frontend dikerjakan bersamaan. Kolom **kum.LS** menggeser frontend dua minggu, memakai seluruh float-nya. Pengeluaran kumulatif di akhir minggu 6 turun dari Rp74,50 juta menjadi Rp50,50 juta, tetapi kedua kurva bertemu lagi di minggu 8.

Bagian 3 memperlihatkan inti persoalan arus kas. Dengan termin 30/40/30, kas pengembang paling rendah **−Rp29,5 juta** di minggu 6, tepat sebelum termin kedua cair. Dengan termin 10/30/60, kas terendah menjadi **−Rp61 juta** di minggu 11. Kas akhir kedua skema **sama**, Rp29 juta, yaitu nilai kontrak dikurangi baseline. Laba yang sama, tetapi skema kedua menuntut modal kerja dua kali lipat lebih.

Bagian 4 memisahkan pemakaian cadangan. Risiko R1 yang sudah dikenali memakai kontinjensi tanpa mengubah baseline. Aturan baru tentang enkripsi data tidak ada di daftar risiko, jadi memakai cadangan manajemen. Karena itu baseline naik dari Rp121 juta menjadi Rp125,5 juta, dan kenaikan itu harus disetujui sponsor.
`
    }
  ],

  kode: {
    python: String.raw`# Anggaran proyek: agregasi biaya, cadangan, kurva S, arus kas
# termin -- Python murni. Proyek aplikasi REKAAN; angka rekaan.

# kode, nama, minggu mulai (ES), durasi (minggu), biaya, total float
PAKET = [("WP1", "analisis", 0, 2, 12_000_000, 0),
         ("WP2", "desain", 2, 2, 16_000_000, 0),
         ("WP3", "backend", 4, 4, 40_000_000, 0),
         ("WP4", "frontend", 4, 2, 24_000_000, 2),
         ("WP5", "pengujian", 8, 2, 14_000_000, 0),
         ("WP6", "serah terima", 10, 1, 6_000_000, 0)]
# risiko yang SUDAH teridentifikasi -> cadangan kontinjensi
RISIKO = [("R1", "API pihak ketiga berubah", "WP3", 5_000_000),
          ("R2", "data lama kotor saat migrasi", "WP6", 4_000_000)]
CADANGAN_MANAJEMEN = 6_000_000           # keputusan sponsor
NILAI_KONTRAK = 150_000_000


def rp(x):
    tanda = "-" if x < 0 else ""
    return tanda + "Rp" + format(round(abs(x)), ",").replace(",", ".")


def jt(x):
    return format(x / 1e6, ".2f").replace(".", ",")


# ---------- 1. Agregasi biaya ----------
estimasi = sum(p[4] for p in PAKET)
kontinjensi = sum(r[3] for r in RISIKO)
baseline = estimasi + kontinjensi
anggaran = baseline + CADANGAN_MANAJEMEN
print("--- 1. dari paket kerja ke anggaran ---")
for label, nilai, catatan in (
        ("  estimasi " + str(len(PAKET)) + " paket kerja", estimasi, ""),
        ("  + cadangan kontinjensi", kontinjensi,
         "  (" + str(len(RISIKO)) + " risiko dikenal)"),
        ("  = cost baseline", baseline, ""),
        ("  + cadangan manajemen", CADANGAN_MANAJEMEN, "  (di luar baseline)"),
        ("  = anggaran proyek", anggaran, "")):
    print(label.ljust(26) + rp(nilai).rjust(14) + catatan)

# ---------- 2. Kurva S ----------
cad_paket = {}
for _, _, wp, nilai in RISIKO:
    cad_paket[wp] = cad_paket.get(wp, 0) + nilai
MINGGU = max(p[2] + p[3] for p in PAKET)


def sebar(geser_float):
    per = [0.0] * MINGGU
    for kode, _, es, dur, biaya, tf in PAKET:
        mulai = es + (tf if geser_float else 0)
        for m in range(mulai, mulai + dur):
            per[m] += (biaya + cad_paket.get(kode, 0)) / dur
    return per


awal, akhir = sebar(False), sebar(True)
print("")
print("--- 2. kurva S cost baseline (juta rupiah) ---")
print("  mg  per mg    kum.ES    kum.LS  kumulatif ES, # = 5 jt")
ka = kb = 0
for m in range(MINGGU):
    ka += awal[m]
    kb += akhir[m]
    print("  " + str(m + 1).rjust(2) + jt(awal[m]).rjust(8) + jt(ka).rjust(10)
          + jt(kb).rjust(10) + "  " + "#" * round(ka / 5e6))
print("  ES = semua paket mulai paling awal")
print("  LS = WP4 mulai paling lambat (memakai float 2 minggu)")

# ---------- 3. Arus kas dari sisi pengembang ----------
def arus_kas(skema):
    terima = {m: porsi * NILAI_KONTRAK for m, porsi in skema}
    kas = terima.get(0, 0)
    terendah = (0, kas)
    for m in range(1, MINGGU + 1):
        kas -= awal[m - 1]              # biaya minggu ini keluar dulu
        if kas < terendah[1]:
            terendah = (m, kas)
        kas += terima.get(m, 0)         # termin masuk di akhir minggu
    return terendah, kas


print("")
print("--- 3. arus kas pengembang, kontrak " + rp(NILAI_KONTRAK) + " ---")
print("  termin dibayar: tanda tangan, akhir minggu 6, saat BAST")
for nama, skema in (("30/40/30", [(0, .30), (6, .40), (11, .30)]),
                    ("10/30/60", [(0, .10), (6, .30), (11, .60)])):
    (m, terendah), akhir_kas = arus_kas(skema)
    print("  " + nama + ": kas terendah " + rp(terendah).rjust(13)
          + " (mg " + str(m).rjust(2) + "), akhir " + rp(akhir_kas))

# ---------- 4. Siapa memakai cadangan yang mana ----------
print("")
print("--- 4. pemakaian cadangan selama proyek ---")
sisa_k, sisa_m, bl = kontinjensi, CADANGAN_MANAJEMEN, baseline
KEJADIAN = [("R1 terjadi: API berubah", "R1", 5_000_000),
            ("aturan baru: wajib enkripsi data", None, 4_500_000)]
for teks, kode, nilai in KEJADIAN:
    if kode:
        sisa_k -= nilai
        print("  " + teks.ljust(34) + rp(nilai).rjust(12) + "  kontinjensi")
    else:
        sisa_m -= nilai
        bl += nilai
        print("  " + teks.ljust(34) + rp(nilai).rjust(12) + "  manajemen*")
print("  sisa kontinjensi " + rp(sisa_k) + ", sisa cadangan manajemen "
      + rp(sisa_m))
print("  * perlu persetujuan sponsor; baseline naik jadi " + rp(bl))`
  },

  output: `--- 1. dari paket kerja ke anggaran ---
  estimasi 6 paket kerja   Rp112.000.000
  + cadangan kontinjensi     Rp9.000.000  (2 risiko dikenal)
  = cost baseline          Rp121.000.000
  + cadangan manajemen       Rp6.000.000  (di luar baseline)
  = anggaran proyek        Rp127.000.000

--- 2. kurva S cost baseline (juta rupiah) ---
  mg  per mg    kum.ES    kum.LS  kumulatif ES, # = 5 jt
   1    6,00      6,00      6,00  #
   2    6,00     12,00     12,00  ##
   3    8,00     20,00     20,00  ####
   4    8,00     28,00     28,00  ######
   5   23,25     51,25     39,25  ##########
   6   23,25     74,50     50,50  ###############
   7   11,25     85,75     73,75  #################
   8   11,25     97,00     97,00  ###################
   9    7,00    104,00    104,00  #####################
  10    7,00    111,00    111,00  ######################
  11   10,00    121,00    121,00  ########################
  ES = semua paket mulai paling awal
  LS = WP4 mulai paling lambat (memakai float 2 minggu)

--- 3. arus kas pengembang, kontrak Rp150.000.000 ---
  termin dibayar: tanda tangan, akhir minggu 6, saat BAST
  30/40/30: kas terendah -Rp29.500.000 (mg  6), akhir Rp29.000.000
  10/30/60: kas terendah -Rp61.000.000 (mg 11), akhir Rp29.000.000

--- 4. pemakaian cadangan selama proyek ---
  R1 terjadi: API berubah            Rp5.000.000  kontinjensi
  aturan baru: wajib enkripsi data   Rp4.500.000  manajemen*
  sisa kontinjensi Rp4.000.000, sisa cadangan manajemen Rp1.500.000
  * perlu persetujuan sponsor; baseline naik jadi Rp125.500.000`,

  proyek: [
    {
      nama: 'Sistem Informasi Laundry (proyek MPI kelompok)',
      isi: `Angka biaya proyek ini simulasi, tetapi cara menyusunnya layak ditiru. Anggaran dihitung dari bawah: 83 hari-orang dikali tarif harian (Rp 300.000 untuk PM, Rp 250.000 untuk peran lain) menjadi Rp 21.750.000, ditambah infrastruktur tahun pertama Rp 1.892.000 dan operasional Rp 900.000. Biaya langsungnya Rp 24.542.000, ditambah kontingensi 10% dan PPN 11%, lalu Rp 29.965.782 dibulatkan menjadi nilai kontrak Rp 30.000.000.

Estimasi upaya pemrograman diuji silang dengan ukuran produk: 10.000 baris dibagi 500 baris per hari-orang memberi 20 hari-orang, sejalan dengan 19 hari-orang di WBS. Realisasi kodenya 10.393 baris, selisih 3,9%. Aturan kontingensinya juga tegas: hanya untuk dampak risiko di lampiran proposal, tidak untuk fitur baru, dan setiap pemakaian disetujui direktur. Sampai penutupan, kontingensi yang terpakai Rp 0.

Langkah lanjutan yang bisa dihitung dari angka rencananya sendiri adalah arus kas. Sampai serah terima 17 Juli, biaya yang terserap Rp 22.377.000, sedangkan uang yang sudah masuk baru termin I Rp 6.000.000. Selisih sekitar Rp 16,4 juta harus ditalangi perusahaan sampai termin II cair, dan angka itu layak ditulis di rencana anggaran.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memasukkan cadangan manajemen ke cost baseline.',
      kenapa: 'Baseline jadi lebih longgar daripada rencana kerja sebenarnya, sehingga kinerja biaya tampak baik padahal cadangan sedang termakan.',
      benar: 'Masukkan kontinjensi ke baseline, dan simpan cadangan manajemen di luar baseline sebagai bagian anggaran.'
    },
    {
      salah: 'Membagi anggaran rata per bulan.',
      kenapa: 'Pengeluaran proyek tidak rata. Kurva rata membuat proyek tampak boros di bulan sibuk dan hemat di bulan sepi, padahal keduanya sesuai rencana.',
      benar: 'Sebar biaya menurut jadwal paket kerja sehingga terbentuk kurva S.'
    },
    {
      salah: 'Memakai satu persentase cadangan untuk semua proyek.',
      kenapa: 'Besar kontinjensi bergantung pada risiko yang dikenali di proyek itu, dan cadangan manajemen bergantung pada kebijakan sponsor. Angka tetap mengabaikan keduanya.',
      benar: 'Hitung kontinjensi dari daftar risiko, dan minta sponsor menetapkan cadangan manajemen secara tertulis.'
    },
    {
      salah: 'Menilai kelayakan proyek dari laba saja.',
      kenapa: 'Proyek yang untung di akhir bisa kehabisan kas di tengah, seperti skema termin 10/30/60 di contoh kode yang butuh modal kerja Rp61 juta.',
      benar: 'Hitung arus kas per minggu atau per bulan, dan negosiasikan termin sebelum kontrak ditandatangani.'
    },
    {
      salah: 'Memakai cadangan manajemen tanpa mencatat perubahan baseline.',
      kenapa: 'Laporan kinerja tetap membandingkan dengan baseline lama, sehingga proyek tampak boros padahal pekerjaannya bertambah secara sah.',
      benar: 'Ajukan perubahan, minta persetujuan sponsor, lalu perbarui baseline beserta kurva S-nya.'
    }
  ],

  analogi: `Bayangkan **mengatur uang untuk acara pernikahan**.

**Estimasi paket kerja** adalah daftar biaya: gedung, katering, dekorasi, dokumentasi. **Kontinjensi** adalah uang tambahan untuk hal yang sudah diduga, misalnya tamu datang lebih banyak dari undangan. **Cost baseline** adalah total keduanya, yang dipegang panitia.

**Cadangan manajemen** adalah tabungan yang dipegang orang tua, untuk kejadian yang tidak terpikirkan sama sekali. Panitia harus minta izin untuk memakainya.

**Kurva S**: uang keluar sedikit saat memesan gedung, banyak menjelang hari H saat semua vendor minta pelunasan, lalu sedikit lagi setelah acara.

**Arus kas**: uang amplop baru datang di hari H, padahal vendor minta uang muka berbulan-bulan sebelumnya. Acaranya bisa "untung", tetapi keluarga tetap harus punya dana di awal.`,

  latihan: [
    'Jelaskan perbedaan cost baseline dan anggaran proyek, beserta letak kedua jenis cadangan.',
    'Kenapa kurva pengeluaran kumulatif proyek biasanya berbentuk huruf S?',
    'Ubah biaya WP3 menjadi Rp52 juta. Berapa baseline dan anggaran sekarang?',
    'Ubah termin menjadi 20/50/30. Berapa kas terendah, dan di minggu berapa?',
    'Hitung ulang bagian 2 bila WP4 hanya punya float 1 minggu. Di minggu berapa kurva ES dan LS paling berbeda?',
    'Bila aturan enkripsi ternyata butuh Rp7 juta, apa yang terjadi dengan cadangan manajemen? Langkah apa yang harus diambil?',
    'Susun cost baseline dan kurva S untuk proyek kelompokmu, lalu tandai minggu dengan pengeluaran terbesar.',
    'Hubungkan kurva S proyekmu dengan PV di topik Earned Value: berapa PV di minggu ke-6?'
  ],
  kunci: [
    {
      petunjuk: 'Baseline dipakai untuk mengukur kinerja. Anggaran adalah seluruh uang yang disetujui. Cadangan mana yang di luar baseline?',
      jawab: `**Cost baseline** = estimasi semua paket kerja + **cadangan kontinjensi**. Ini pembanding untuk menilai apakah proyeknya boros.

**Anggaran proyek** = cost baseline + **cadangan manajemen**. Ini batas uang yang disetujui sponsor.

| Cadangan | Letaknya | Untuk | Dipegang |
|---|---|---|---|
| Kontinjensi | di dalam baseline | risiko yang sudah dikenali | manajer proyek |
| Manajemen | di luar baseline | yang belum terpikirkan | sponsor |

**Kenapa cadangan manajemen tidak dimasukkan ke baseline:** kalau dimasukkan, PV-nya ikut membesar, dan proyek yang boros akan terlihat hemat.`
    },
    {
      petunjuk: 'Berapa orang yang bekerja di pekan pertama? Di tengah? Di pekan terakhir?',
      jawab: `Karena **jumlah orang yang bekerja** berubah sepanjang proyek:

- **awal:** satu atau dua orang mewawancarai dan merancang. Kurvanya landai.
- **tengah:** hampir semua orang membangun bersamaan. Kurvanya curam.
- **akhir:** tinggal menguji, memperbaiki, dan menyerahkan. Kurvanya landai lagi.

Kurva itu **kumulatif**, jadi ia tidak pernah turun. Yang berubah hanya kemiringannya. Bagian yang paling curam adalah pekan dengan pengeluaran terbesar.

Kalau kurva rencanamu berupa garis lurus, kemungkinan besar biayanya dibagi rata per bulan tanpa melihat jadwalnya. Kalau curamnya ada di akhir, periksa lagi: biasanya itu berarti pengujian dan integrasinya ditumpuk di belakang.`
    },
    {
      petunjuk: 'Hanya satu angka yang berubah. Cadangannya tetap.',
      jawab: `WP3 naik dari Rp40 juta menjadi Rp52 juta, jadi semuanya naik **Rp12 juta**:

| | Lama | Baru |
|---|---|---|
| Estimasi paket kerja | Rp112 jt | Rp124 jt |
| + kontinjensi | Rp9 jt | Rp9 jt |
| = **cost baseline** | Rp121 jt | **Rp133 jt** |
| + cadangan manajemen | Rp6 jt | Rp6 jt |
| = **anggaran proyek** | Rp127 jt | **Rp139 jt** |

Dengan kontrak Rp150 juta, sisa untuk laba dan kejutan lain turun dari Rp23 juta menjadi Rp11 juta.

Tanyakan juga apakah kontinjensinya masih cukup. Kalau WP3 naik karena pekerjaannya ternyata lebih rumit, risikonya mungkin juga ikut naik.`
    },
    {
      petunjuk: 'Hitung kasnya pekan demi pekan. Termin kedua masuk di akhir pekan 6.',
      bahasa: 'python',
      kode: `KONTRAK = 150
BIAYA = [6, 6, 8, 8, 23.25, 23.25, 11.25, 11.25, 7, 7, 10]     # juta per pekan, dari materi
def kas(termin):
    masuk = dict(zip((0, 6, 11), (t * KONTRAK / 100 for t in termin)))
    saldo = masuk[0]
    rendah = (saldo, 0)
    for m, b in enumerate(BIAYA, 1):
        saldo -= b
        rendah = min(rendah, (saldo, m))
        saldo += masuk.get(m, 0)
    return rendah, saldo
for t in ((30, 40, 30), (20, 50, 30), (10, 30, 60)):
    (r, m), akhir = kas(t)
    print("/".join(map(str, t)), f" terendah {r:6.1f} jt di minggu {m:>2}, akhir {akhir:.1f} jt")`,
      keluaran: `30/40/30  terendah  -29.5 jt di minggu  6, akhir 29.0 jt
20/50/30  terendah  -44.5 jt di minggu  6, akhir 29.0 jt
10/30/60  terendah  -61.0 jt di minggu 11, akhir 29.0 jt`,
      catatan: `Terendahnya **−Rp44,5 juta di minggu ke-6**, tepat sebelum termin kedua masuk.

Laba akhirnya sama di ketiga skema, Rp29 juta. Yang berbeda adalah uang yang harus kamu siapkan sendiri. Uang muka yang lebih kecil Rp15 juta langsung memperdalam kas terendahnya sebesar Rp15 juta.`
    },
    {
      petunjuk: 'Kalau float-nya 1, versi LS memulai WP4 satu minggu lebih lambat, bukan dua.',
      bahasa: 'python',
      kode: `PAKET = [(0, 2, 12, 0), (2, 2, 16, 0), (4, 4, 45, 0), (4, 2, 24, None), (8, 2, 14, 0), (10, 1, 10, 0)]   # mulai, lama, biaya + kontinjensi, float
def kumulatif(geser):
    per = [0] * 11
    for mulai, lama, biaya, f in PAKET:
        m0 = mulai + (geser if f is None else 0)
        for m in range(m0, m0 + lama):
            per[m] += biaya / lama
    return [sum(per[:i + 1]) for i in range(11)]
es = kumulatif(0)
for f in (2, 1):
    beda = [a - b for a, b in zip(es, kumulatif(f))]
    print(f"float {f}:", "  ".join(f"mg {i + 1} {b:.0f}" for i, b in enumerate(beda) if b), " juta")`,
      keluaran: `float 2: mg 5 12  mg 6 24  mg 7 12  juta
float 1: mg 5 12  mg 6 12  juta`,
      catatan: `Dengan float 1 minggu, selisihnya **Rp12 juta di minggu ke-5 dan ke-6**, lalu kembali nol di minggu ke-7.

Dengan float 2 minggu, selisihnya memuncak Rp24 juta di minggu ke-6, yaitu seluruh biaya WP4.

Makin kecil float-nya, makin berimpit kedua kurvanya. Kalau semua kegiatan kritis, kurva ES dan LS menjadi satu garis, dan tidak ada pilihan kapan uangnya dikeluarkan.`
    },
    {
      petunjuk: 'Cadangan manajemennya hanya Rp6 juta. Enkripsi tidak ada di daftar risiko, jadi bolehkah memakai kontinjensi?',
      jawab: `**Cadangan manajemennya tidak cukup:** 6 − 7 = **kurang Rp1 juta**. Setelah R1 terjadi, sisa kontinjensinya Rp4 juta, tetapi itu disediakan untuk risiko yang sudah dikenali (R2, data lama kotor), bukan untuk aturan baru.

**Langkahnya:**

1. **Laporkan ke sponsor sekarang**, bersama pilihannya. Jangan menutup kekurangannya diam-diam dari kontinjensi.
2. Ajukan **perubahan** secara tertulis: aturan baru, biaya Rp7 juta, dan akibatnya pada jadwal.
3. Pilihannya: sponsor menambah dana Rp1 juta, lingkup lain dikurangi senilai itu, atau enkripsinya dikerjakan bertahap (data pribadi dulu).
4. Setelah disetujui, **perbarui baseline** menjadi Rp128 juta, supaya kinerja biayanya diukur terhadap angka yang baru.
5. Sadari bahwa cadangan manajemennya sekarang **nol**. Kejutan berikutnya tidak punya penyangga.

Kalau kontraknya menyebut perubahan aturan sebagai tanggungan klien, tagihkan lewat adendum. Baca kontraknya dulu.`
    },
    {
      petunjuk: `Ganti isi \`PAKET\` dengan proyekmu, lalu cari pekan dengan pengeluaran terbesar.`,
      bahasa: 'python',
      kode: `PAKET = [("analisis", 1, 2, 2.0), ("rancangan", 3, 1, 1.5), ("masuk dan peran", 4, 2, 2.4), ("pengajuan", 4, 3, 4.5), ("cek bentrok", 6, 1, 1.2), ("uji", 7, 2, 2.0), ("serah terima", 9, 1, 0.8)]
PEKAN = 9                                    # nama, pekan mulai, lama, biaya (juta, termasuk kontinjensi)
per = [sum(b / l for _, m, l, b in PAKET if m <= p < m + l) for p in range(1, PEKAN + 1)]
kum = 0
for p, x in enumerate(per, 1):
    kum += x
    print(f"pekan {p}  {x:4.2f}  kumulatif {kum:5.2f}  {'#' * round(kum * 2)}{'  <- terbesar' if x == max(per) else ''}")`,
      keluaran: `pekan 1  1.00  kumulatif  1.00  ##
pekan 2  1.00  kumulatif  2.00  ####
pekan 3  1.50  kumulatif  3.50  #######
pekan 4  2.70  kumulatif  6.20  ############  <- terbesar
pekan 5  2.70  kumulatif  8.90  ##################  <- terbesar
pekan 6  2.70  kumulatif 11.60  #######################  <- terbesar
pekan 7  1.00  kumulatif 12.60  #########################
pekan 8  1.00  kumulatif 13.60  ###########################
pekan 9  0.80  kumulatif 14.40  #############################`,
      catatan: `**Yang perlu dilihat setelah jadi:**

- Pekan terbesarnya jatuh sebelum atau sesudah uang dari klien masuk?
- Apakah jumlah orang di pekan itu masuk akal? Pengeluaran besar biasanya berarti banyak orang bekerja bersamaan.
- Kalau biayamu kebanyakan tenaga sendiri yang tidak dibayar, pakai **orang-jam** sebagai satuannya. Kurvanya tetap berguna.`
    },
    {
      petunjuk: 'Kurva S cost baseline **adalah** PV. Baca nilai kumulatifnya di pekan ke-6.',
      jawab: `Dari proyek no. 7, PV di pekan ke-6 adalah kumulatifnya: **Rp11,60 juta** dari Rp14,40 juta, atau sekitar 81%.

**Cara memakainya:** di akhir pekan 6, hitung EV dan AC, lalu bandingkan.

- EV Rp9,9 juta karena pengajuan dan cek bentroknya belum selesai: SPI = 9,9 / 11,6 = **0,85**
- AC Rp11 juta: CPI = 9,9 / 11 = **0,90**

Tanpa kurva S, kalimat "sudah habis Rp11 juta" tidak bisa dinilai. Dengan PV, kamu tahu rencananya memang mengeluarkan Rp11,6 juta pada saat itu. Dan dengan EV, kamu tahu pekerjaannya tertinggal walaupun uangnya terlihat aman.

Satu syarat: baselinenya **tidak boleh diubah diam-diam** setiap kali terlambat. Kalau PV digeser mengikuti kenyataan, SPI akan selalu 1.`
    }
  ]
});

TOPICS.push({
  id: 'mpi-sdm',
  judul: 'Sumber Daya Proyek: Histogram, Leveling & Komunikasi',
  kategori: 'mpi',
  tag: ['histogram sumber daya', 'resource leveling', 'over-allocation', 'sumber daya kritis', 'RACI', 'saluran komunikasi', 'matriks komunikasi'],
  ringkas: 'Membaca beban kerja tim per hari dari jadwal, meratakannya dengan memakai float, mengenali kapan sumber daya menjadi kendala, dan menjaga pembagian peran serta jalur komunikasinya.',

  fungsi: `**Memastikan jadwal bisa dikerjakan oleh orang yang benar-benar tersedia.**

Terpakai di:

- **Presentasi SDM dan komunikasi di MPI** — histogram sumber daya, leveling, RACI, dan matriks komunikasi
- **Rencana manajemen proyek kelompok** — jadwal yang tidak memaksa satu orang mengerjakan tiga hal sekaligus
- **Microsoft Project dan ProjectLibre** — fitur resource leveling bekerja dengan prinsip yang sama
- **Mengatur tim saat ada yang sakit, cuti, atau keluar** di tengah proyek

Jadwal CPM dan float dibahas di **Jadwal, Jalur Kritis & PERT** dan **Diagram Jaringan PDM**. Aturan dasar RACI dibahas di **Perencanaan Sumber Daya & Anggaran** (Sistem Informasi). Topik ini menghubungkan jadwal dengan orang yang mengerjakannya.`,

  feynman: {
    inti: `Jadwal CPM hanya tahu urutan pekerjaan. Ia tidak tahu bahwa tukang listriknya cuma satu. Akibatnya jadwal bisa meminta tukang yang sama memasang lampu di tiga rumah pada hari yang sama.

**Histogram sumber daya** adalah grafik batang beban tiap orang per hari. Lonjakan di atas kapasitas langsung terlihat. **Leveling** menggeser pekerjaan yang punya waktu longgar ke hari yang sepi, seperti memindahkan cucian ke hari yang mesin cucinya kosong. Kalau waktu longgarnya habis, tanggal akhir proyeklah yang mundur.

Lalu soal **siapa mengerjakan apa**. Di dapur restoran, banyak orang boleh memasak, tetapi hanya satu kepala dapur yang mencicipi terakhir dan bertanggung jawab. Matriks RACI menuliskan itu untuk setiap pekerjaan.

Terakhir, jalur komunikasi bertambah jauh lebih cepat daripada jumlah orang. Lima orang punya 10 jalur, sedangkan delapan orang punya 28. Setiap jalur adalah kesempatan untuk salah paham.`,
    istilah: [
      { awam: 'grafik beban tiap orang per hari', teknis: 'histogram sumber daya' },
      { awam: 'menggeser ke hari yang sepi', teknis: 'resource leveling' },
      { awam: 'meratakan tanpa memundurkan tanggal akhir', teknis: 'resource smoothing' },
      { awam: 'siapa memasak, siapa kepala dapur', teknis: 'matriks RACI' },
      { awam: 'satuan kerja satu orang sehari', teknis: 'hari-orang (person-day)' },
      { awam: 'jumlah jalur bicara', teknis: 'saluran komunikasi = n(n − 1)/2' },
      { awam: 'hanya satu orang yang paham', teknis: 'single point of knowledge / bus factor' }
    ],
    uji: [
      'Kenapa jadwal CPM yang benar urutannya masih bisa mustahil dijalankan?',
      'Kenapa setiap pekerjaan di RACI hanya boleh punya satu A?',
      'Berapa saluran komunikasi pada tim 10 orang, dan apa artinya bagi rapat?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membuat histogram sumber daya dari jadwal, meratakan beban kerja dengan memakai free float, mengenali kapan proyek terpaksa mundur karena sumber daya, dan memeriksa RACI serta jumlah saluran komunikasi.',
    alat: ['Jadwal CPM (ES, durasi, TF, FF)', 'Kebutuhan orang per aktivitas', 'Kertas berpetak, ProjectLibre, atau Python 3'],
    langkah: [
      { judul: 'Catat kebutuhan sumber daya per aktivitas',
        isi: `Untuk setiap aktivitas, tulis berapa orang (atau peran tertentu) yang dibutuhkan setiap hari. Pakai peran, misalnya "programmer", bukan nama orang, supaya leveling lebih lentur.` },
      { judul: 'Gambar histogram dari jadwal CPM',
        isi: `Jumlahkan kebutuhan semua aktivitas yang berjalan di hari yang sama. Hari yang melewati kapasitas tim adalah **over-allocation**.` },
      { judul: 'Geser aktivitas yang punya free float',
        isi: `Tunda aktivitas yang free float-nya paling besar dan kebutuhan orangnya paling sedikit. Selama penundaan masih di dalam free float, penerus dan tanggal selesai tidak terganggu.` },
      { judul: 'Periksa tanggal selesai',
        isi: `Kalau leveling tetap memundurkan tanggal selesai, sumber daya adalah kendala yang tidak bisa dihindari. Pilihannya: tambah orang, pindahkan pekerjaan, kurangi lingkup, atau sepakati tanggal baru.` },
      { judul: 'Periksa RACI',
        isi: `Setiap hasil kerja harus punya tepat satu **A** (accountable) dan minimal satu **R** (responsible).` },
      { judul: 'Susun matriks komunikasi',
        isi: `Tulis informasi apa dikirim ke siapa, kapan, lewat apa, dan oleh siapa. Semakin besar tim, semakin banyak jalur yang harus diatur.` }
    ],
    cek: [
      'Tidak ada hari dengan beban melebihi kapasitas',
      'Aktivitas yang digeser masih di dalam free float-nya, atau kemunduran jadwal sudah disepakati',
      'Setiap hasil kerja punya tepat satu A dan minimal satu R',
      'Matriks komunikasi menyebut isi, penerima, waktu, saluran, dan pengirim'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — jadwal yang bisa dikerjakan',

  konsep: `
**Histogram sumber daya**

Jadwal CPM hanya memperhatikan urutan aktivitas, bukan jumlah orang. Akibatnya, beberapa aktivitas bisa dijadwalkan bersamaan walaupun timnya tidak cukup. Histogram memperlihatkan beban per hari, sehingga lonjakan dan lembah langsung terlihat.

Panduan penilaian jadwal GAO (GAO-16-89G) memberi contoh jadwal yang butuh 30 insinyur perangkat lunak di satu minggu, tidak ada di minggu berikutnya, lalu 25 di minggu sesudahnya. Lonjakan seperti itu boros dan mengganggu, karena orang terus didatangkan dan dilepas.

**Resource leveling**

Leveling menggeser jadwal aktivitas atau memindahkan pekerjaan supaya sesuai dengan ketersediaan sumber daya. Menurut GAO:

- aktivitas yang ditunda biasanya yang **free float-nya paling besar** dan **orangnya paling sedikit**
- leveling sebaiknya tidak memundurkan tanggal selesai
- kalau tetap mundur, sumber daya adalah kendala yang tidak terhindarkan, dan rencananya perlu pendekatan lain
- leveling memperlihatkan **sumber daya kritis**: sumber daya yang memundurkan proyek bila tidak tersedia

**RACI**

| Huruf | Peran | Jumlah per hasil kerja |
|---|---|---|
| R | Responsible: mengerjakan | minimal satu |
| A | Accountable: menyetujui dan menanggung hasil akhir | tepat satu |
| C | Consulted: dimintai pendapat sebelum keputusan | sesuai kebutuhan |
| I | Informed: diberi tahu setelah keputusan | sesuai kebutuhan |

**Saluran komunikasi**

Tim berisi n orang punya **n(n − 1)/2** pasangan yang mungkin berkomunikasi. Jumlah ini tumbuh jauh lebih cepat daripada jumlah orang, sehingga tim besar butuh matriks komunikasi dan pertemuan yang terstruktur.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# LEVELING: jadwalkan satu per satu, yang float-nya kecil dulu
#
# urutan: A (TF 0), B (TF 0), C (TF 2), D (TF 2), E
# C di hari 3-4  : B 2 orang + C 1 orang = 3   muat
# D di hari 3    : 3 + 1 = 4 > 3               geser
# D di hari 4    : masih 4 > 3                 geser
# D di hari 5-6  : B 2 orang + D 1 orang = 3   muat
# E mulai hari 7 : setelah B, C, D selesai     tanggal selesai tetap
`,
      penjelasan: `
Bagian 1 keluaran menghitung jadwal CPM. Halaman profil (C) dan laporan PDF (D) sama-sama punya total float dan free float **2 hari**.

Bagian 2 memperlihatkan masalahnya. Di hari 3 dan 4, API autentikasi (2 orang), halaman profil, dan laporan PDF berjalan bersamaan, sehingga butuh **4 programmer**, padahal tim hanya punya 3.

Bagian 3 meratakan beban. Laporan PDF digeser **2 hari**, tepat sebesar free float-nya. Beban maksimum turun menjadi 3, dan proyek tetap selesai di **hari ke-9**. Tidak ada orang tambahan, dan tidak ada tanggal yang dikorbankan.

Bagian 4 mengandaikan satu programmer cuti, sehingga kapasitas tinggal 2. API autentikasi saja sudah memakai 2 orang selama 4 hari, jadi C dan D harus menunggu sampai hari ke-7, tertunda 4 hari, melebihi free float-nya. Proyek mundur **2 hari** ke hari ke-11. Total kebutuhan proyek 20 orang-hari, dan dua hari pertama hanya bisa memakai 1 orang. Dengan 2 programmer, 11 hari adalah yang tercepat. Di sini programmer adalah **sumber daya kritis**.

Bagian 5 memeriksa RACI. Desain basis data tidak punya A, sehingga tidak ada yang berwenang menyetujuinya. Rilis ke produksi punya dua A, sehingga keduanya bisa saling menunggu. Laporan mingguan tidak punya A maupun R, sehingga kemungkinan besar tidak pernah dibuat.

Bagian 6 memperlihatkan kenapa tim yang membesar terasa lebih lambat. Dari 5 ke 8 orang, jumlah orang naik 60%, tetapi saluran komunikasinya naik dari 10 ke 28.
`
    }
  ],

  kode: {
    python: String.raw`# SDM proyek: histogram sumber daya, leveling, RACI, saluran
# komunikasi -- Python murni. Proyek REKAAN.

# kode: (nama, durasi hari, programmer per hari, pendahulu)
AKT = {"A": ("siapkan repositori & CI", 2, 1, []),
       "B": ("API autentikasi", 4, 2, ["A"]),
       "C": ("halaman profil", 2, 1, ["A"]),
       "D": ("laporan PDF", 2, 1, ["A"]),
       "E": ("integrasi", 3, 2, ["B", "C", "D"])}


def cpm():
    es = {}
    for a, (_, dur, _, pre) in AKT.items():      # urutan topologis
        es[a] = max([es[p] + AKT[p][1] for p in pre], default=0)
    akhir = max(es[a] + AKT[a][1] for a in AKT)
    lf = {}
    for a in reversed(list(AKT)):
        pen = [b for b in AKT if a in AKT[b][3]]
        lf[a] = min([lf[b] - AKT[b][1] for b in pen], default=akhir)
    ff = {}
    for a in AKT:
        pen = [b for b in AKT if a in AKT[b][3]]
        ff[a] = min([es[b] for b in pen], default=akhir) - es[a] - AKT[a][1]
    tf = {a: lf[a] - AKT[a][1] - es[a] for a in AKT}
    return es, tf, ff, akhir


def histogram(mulai):
    hari = max(mulai[a] + AKT[a][1] for a in AKT)
    beban = [0] * hari
    for a, m in mulai.items():
        for h in range(m, m + AKT[a][1]):
            beban[h] += AKT[a][2]
    return beban


def cetak(judul, mulai, kapasitas):
    beban = histogram(mulai)
    print("--- " + judul + " ---")
    for h, n in enumerate(beban):
        print("  hari " + str(h + 1).rjust(2) + "  " + ("#" * n).ljust(5)
              + str(n) + ("  <- lebih dari " + str(kapasitas)
                          if n > kapasitas else ""))
    print("  selesai hari ke-" + str(len(beban)))


def ratakan(kapasitas, es, tf, ff):
    # urutan: mulai paling awal, lalu float terkecil dulu dijadwalkan;
    # yang float/free float-nya besar mengalah (sesuai panduan GAO)
    urut = sorted(AKT, key=lambda a: (es[a], tf[a], -ff[a], AKT[a][2]))
    mulai, beban = {}, {}
    for a in urut:
        _, dur, orang, pre = AKT[a]
        m = max([mulai[p] + AKT[p][1] for p in pre], default=0)
        while any(beban.get(h, 0) + orang > kapasitas
                  for h in range(m, m + dur)):
            m += 1
        for h in range(m, m + dur):
            beban[h] = beban.get(h, 0) + orang
        mulai[a] = m
    return mulai


es, tf, ff, akhir = cpm()
print("--- 1. jadwal CPM ---")
print("  akt  dur  orang  ES  TF  FF")
for a, (nama, dur, orang, _) in AKT.items():
    print("  " + a + str(dur).rjust(7) + str(orang).rjust(6)
          + str(es[a]).rjust(5) + str(tf[a]).rjust(4) + str(ff[a]).rjust(4)
          + "  " + nama)
print("")
cetak("2. histogram programmer, jadwal CPM (kapasitas 3)", es, 3)


def geser(hasil):
    for a in AKT:
        if hasil[a] != es[a]:
            print("  " + a + " digeser " + str(hasil[a] - es[a])
                  + " hari (free float-nya " + str(ff[a]) + ")")


hasil = ratakan(3, es, tf, ff)
print("")
cetak("3. setelah leveling, kapasitas 3", hasil, 3)
geser(hasil)

hasil2 = ratakan(2, es, tf, ff)
print("")
cetak("4. satu programmer cuti, kapasitas 2", hasil2, 2)
geser(hasil2)
print("  mundur " + str(max(hasil2[a] + AKT[a][1] for a in AKT) - akhir)
      + " hari: float tidak cukup, sumber daya jadi kendala")

# ---------- 5. Pemeriksaan matriks RACI ----------
PERAN = ["PM", "Analis", "Prog", "Klien"]
RACI = {"SRS": "ARCI",
        "desain basis data": "IRRC",
        "rilis ke produksi": "ARRA",
        "laporan mingguan": "-II-"}
print("")
print("--- 5. pemeriksaan RACI (" + " ".join(PERAN) + ") ---")
for hasil_kerja, isi in RACI.items():
    masalah = []
    if isi.count("A") != 1:
        masalah.append(str(isi.count("A")) + " A (harus tepat 1)")
    if "R" not in isi:
        masalah.append("tidak ada R")
    print("  " + hasil_kerja.ljust(19) + " ".join(isi) + "  "
          + ("; ".join(masalah) if masalah else "ok"))

# ---------- 6. Saluran komunikasi ----------
print("")
print("--- 6. saluran komunikasi n(n-1)/2 ---")
for n in (3, 5, 8, 12):
    saluran = n * (n - 1) // 2
    print("  " + str(n).rjust(2) + " orang -> " + str(saluran).rjust(2)
          + " saluran")`
  },

  output: `--- 1. jadwal CPM ---
  akt  dur  orang  ES  TF  FF
  A      2     1    0   0   0  siapkan repositori & CI
  B      4     2    2   0   0  API autentikasi
  C      2     1    2   2   2  halaman profil
  D      2     1    2   2   2  laporan PDF
  E      3     2    6   0   0  integrasi

--- 2. histogram programmer, jadwal CPM (kapasitas 3) ---
  hari  1  #    1
  hari  2  #    1
  hari  3  #### 4  <- lebih dari 3
  hari  4  #### 4  <- lebih dari 3
  hari  5  ##   2
  hari  6  ##   2
  hari  7  ##   2
  hari  8  ##   2
  hari  9  ##   2
  selesai hari ke-9

--- 3. setelah leveling, kapasitas 3 ---
  hari  1  #    1
  hari  2  #    1
  hari  3  ###  3
  hari  4  ###  3
  hari  5  ###  3
  hari  6  ###  3
  hari  7  ##   2
  hari  8  ##   2
  hari  9  ##   2
  selesai hari ke-9
  D digeser 2 hari (free float-nya 2)

--- 4. satu programmer cuti, kapasitas 2 ---
  hari  1  #    1
  hari  2  #    1
  hari  3  ##   2
  hari  4  ##   2
  hari  5  ##   2
  hari  6  ##   2
  hari  7  ##   2
  hari  8  ##   2
  hari  9  ##   2
  hari 10  ##   2
  hari 11  ##   2
  selesai hari ke-11
  C digeser 4 hari (free float-nya 2)
  D digeser 4 hari (free float-nya 2)
  E digeser 2 hari (free float-nya 0)
  mundur 2 hari: float tidak cukup, sumber daya jadi kendala

--- 5. pemeriksaan RACI (PM Analis Prog Klien) ---
  SRS                A R C I  ok
  desain basis data  I R R C  0 A (harus tepat 1)
  rilis ke produksi  A R R A  2 A (harus tepat 1)
  laporan mingguan   - I I -  0 A (harus tepat 1); tidak ada R

--- 6. saluran komunikasi n(n-1)/2 ---
   3 orang ->  3 saluran
   5 orang -> 10 saluran
   8 orang -> 28 saluran
  12 orang -> 66 saluran`,

  proyek: [
    {
      nama: 'Sistem Informasi Laundry (proyek MPI kelompok)',
      isi: `Lima orang tetap sejak proposal: PM merangkap direktur, system analyst, desainer UI/UX, dan dua programmer. Upayanya 83 hari-orang. Batasan yang paling menentukan ternyata kapasitas pemrograman, yang setara satu programmer penuh karena dua programmer masing-masing bekerja setengah waktu. Batasan itulah yang memakan float aktivitas 4.3 dan memundurkan jadwal satu hari.

Matriks RACI memastikan setiap pekerjaan punya tepat satu penanggung jawab akhir, misalnya PM untuk pemrograman modul, sedangkan pemilik menjadi A untuk penerimaan UAT dan permintaan perubahan. Dengan tim lima orang ditambah pemilik dan dua kasir, ada 8 orang inti dan **28 saluran komunikasi** (8 × 7 / 2), alasan laporan dikirim terjadwal setiap Jumat.

Dua ukuran dari riwayat Git layak ditiru. Sebaran waktu commit menunjukkan 56 dari 73 commit (76,7%) dibuat di luar jam kerja, termasuk di hari libur nasional, sehingga kalender proyek tidak menggambarkan cara kerja tim; temuan ini dijadikan risiko baru. Lalu sebaran pengetahuan: 9 dari 10 kelompok modul pernah diubah oleh dua akun atau lebih. Satu-satunya yang hanya disentuh satu akun adalah laporan keuangan, dan pemahamannya ditandai perlu dibagikan sebelum garansi berakhir.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menyusun jadwal tanpa melihat jumlah orang.',
      kenapa: 'Jadwal CPM bisa menempatkan beberapa aktivitas bersamaan yang membutuhkan lebih banyak orang daripada yang tersedia, seperti hari 3–4 di contoh kode.',
      benar: 'Buat histogram sumber daya dari jadwal, lalu ratakan sebelum jadwal disepakati.'
    },
    {
      salah: 'Menggeser aktivitas kritis saat leveling.',
      kenapa: 'Aktivitas kritis tidak punya float, sehingga setiap penundaannya langsung memundurkan tanggal selesai.',
      benar: 'Geser dulu aktivitas dengan free float terbesar dan kebutuhan orang paling sedikit.'
    },
    {
      salah: 'Menulis nama orang di setiap aktivitas sejak awal.',
      kenapa: 'GAO mencatat bahwa nama perorangan mengurangi kelenturan leveling, dan jadwal harus diubah setiap kali ada yang cuti atau sakit.',
      benar: 'Rencanakan dengan peran (programmer, analis). Pakai nama hanya untuk ahli yang langka, yang ketidakhadirannya bisa langsung menunda aktivitas.'
    },
    {
      salah: 'Menganggap leveling selalu bisa mempertahankan tanggal selesai.',
      kenapa: 'Kalau float tidak cukup menampung penundaan, seperti saat kapasitas tinggal 2 di contoh kode, proyek pasti mundur.',
      benar: 'Laporkan kemunduran itu dan pilih jalan keluarnya bersama sponsor: tambah orang, kurangi lingkup, atau geser tenggat.'
    },
    {
      salah: 'Menambah orang sebanyak-banyaknya untuk mengejar jadwal.',
      kenapa: 'Setiap orang baru menambah saluran komunikasi dan butuh waktu untuk memahami proyek, sehingga tambahan orang tidak langsung menambah kecepatan.',
      benar: 'Tambah orang di pekerjaan yang bisa dipisah dengan jelas, dan atur jalur komunikasinya lewat matriks komunikasi.'
    }
  ],

  analogi: `Bayangkan **dapur warung dengan tiga kompor**.

Pesanan siang ini: sup yang harus dimasak lama di dua kompor, plus nasi goreng dan mi goreng yang masing-masing butuh satu kompor. Kalau semuanya dimulai bersamaan, butuh empat kompor. Itulah **over-allocation**.

Mi goreng bisa menunggu karena pelanggannya baru datang satu jam lagi. Itu **free float**. Menunda mi goreng sampai ada kompor kosong adalah **leveling**: semua pesanan tetap selesai tepat waktu.

Kalau satu kompor rusak, sup sendiri sudah memakai dua kompor yang tersisa, jadi nasi goreng dan mi goreng harus menunggu, dan pesanan terakhir terlambat. Di sini kompor adalah **sumber daya kritis**.

**RACI** menentukan siapa yang memasak (R), siapa yang mencicipi dan memutuskan masakan layak keluar (A, cukup satu orang), siapa yang ditanya soal pedasnya (C), dan siapa yang diberi tahu bahwa pesanan sudah siap (I).`,

  latihan: [
    'Jelaskan beda over-allocation dan sumber daya kritis.',
    'Kenapa aktivitas dengan free float terbesar yang digeser lebih dulu saat leveling?',
    'Ubah kebutuhan laporan PDF (D) menjadi 2 orang. Apa hasil leveling dengan kapasitas 3?',
    'Ubah durasi halaman profil (C) menjadi 4 hari. Apakah tanggal selesai masih bisa dipertahankan dengan kapasitas 3?',
    'Perbaiki matriks RACI di contoh kode sampai semua baris "ok".',
    'Berapa saluran komunikasi di tim 20 orang? Usulkan cara mengatur komunikasinya.',
    'Buat histogram sumber daya untuk proyek kelompokmu, lalu tandai hari-hari dengan beban berlebih.',
    'Susun matriks komunikasi proyekmu: informasi, penerima, waktu, saluran, dan pengirim.'
  ],
  kunci: [
    {
      petunjuk: 'Yang satu tentang jumlah di satu hari. Yang satu lagi tentang akibatnya pada tanggal selesai.',
      jawab: `- **Over-allocation:** kebutuhan pada suatu hari melebihi yang tersedia. Contoh di materi: hari ke-3 butuh 4 programmer, padahal hanya ada 3. Sering bisa diselesaikan dengan menggeser kegiatan yang punya float.
- **Sumber daya kritis:** sumber daya yang kalau tidak tersedia **memundurkan proyeknya**. Contoh: saat kapasitasnya turun menjadi 2 programmer, proyeknya mundur 2 hari.

**Hubungannya:** over-allocation adalah gejala. Ia menjadi masalah sumber daya kritis kalau setelah semua float dipakai pun bebannya masih berlebih.

Di tim mahasiswa, sumber daya kritisnya biasanya satu orang tertentu, misalnya satu-satunya yang bisa memasang ke peladen. Jumlah orangnya cukup, tetapi keahliannya tidak.`
    },
    {
      petunjuk: 'Siapa yang terganggu kalau ia digeser?',
      jawab: `**Karena menggesernya tidak mengganggu siapa pun.** Free float adalah kelonggaran sebelum tugas berikutnya. Selama pergeserannya masih di dalam free float, tidak ada tugas lain yang ikut mundur.

**Bandingkan:**

- Menggeser kegiatan ber-free float 0 langsung mendorong penerusnya, lalu penerus dari penerusnya, dan setiap pergeseran bisa membuat beban berlebih baru di hari lain.
- Menggeser kegiatan kritis langsung memundurkan tanggal selesai.

Kalau ada dua kegiatan dengan free float yang sama, geser yang **orangnya lebih sedikit**. Memindahkan jadwal satu orang lebih mudah daripada memindahkan jadwal tiga orang.`
    },
    {
      petunjuk: 'Dengan D butuh 2 orang, hitung beban hari ke-3 sampai ke-6: B memakai 2, lalu siapa yang muat?',
      bahasa: 'python',
      kode: `def ratakan(akt, kap):
    es, ef = {}, {}
    for a, (d, o, p) in akt.items():
        es[a] = max((ef[x] for x in p), default=0); ef[a] = es[a] + d
    akhir = max(ef.values())
    lf = {}
    for a in reversed(akt):
        lf[a] = min((lf[b] - akt[b][0] for b in akt if a in akt[b][2]), default=akhir)
    mulai, beban = {}, {}
    for a in sorted(akt, key=lambda a: (es[a], lf[a] - ef[a], akt[a][1])):
        d, o, p = akt[a]
        m = max((mulai[x] + akt[x][0] for x in p), default=0)
        while any(beban.get(h, 0) + o > kap for h in range(m, m + d)):
            m += 1
        mulai[a] = m
        for h in range(m, m + d):
            beban[h] = beban.get(h, 0) + o
    return {a: f"{mulai[a] + 1}-{mulai[a] + akt[a][0]}" for a in akt}, [beban[h] for h in range(max(beban) + 1)], akhir
LAMA = {"A": (2, 1, ""), "B": (4, 2, "A"), "C": (2, 1, "A"), "D": (2, 1, "A"), "E": (3, 2, "BCD")}
for nama, akt in (("D 1 orang", LAMA), ("D 2 orang", {**LAMA, "D": (2, 2, "A")})):
    jadwal, beban, cpm = ratakan(akt, 3)
    print(nama, jadwal, "beban", beban, f"selesai hari {len(beban)} (CPM {cpm})")`,
      keluaran: `D 1 orang {'A': '1-2', 'B': '3-6', 'C': '3-4', 'D': '5-6', 'E': '7-9'} beban [1, 1, 3, 3, 3, 3, 2, 2, 2] selesai hari 9 (CPM 9)
D 2 orang {'A': '1-2', 'B': '3-6', 'C': '3-4', 'D': '7-8', 'E': '9-11'} beban [1, 1, 3, 3, 2, 2, 2, 2, 2, 2, 2] selesai hari 11 (CPM 9)`,
      catatan: `**Mundur 2 hari, menjadi 11 hari.** B memakai 2 orang dari hari ke-3 sampai ke-6, jadi hanya tersisa 1 orang. D yang butuh 2 orang harus menunggu B selesai, lalu E menunggu D.

**Yang bisa dicoba sebelum menerima mundurnya:** pecah D menjadi pekerjaan 1 orang selama 4 hari. Jumlah pekerjaannya sama, dan ia muat di samping B, asal C juga bisa dititipkan di tempat lain.`
    },
    {
      petunjuk: 'C berjalan 4 hari dan butuh 1 orang. Di mana D bisa diletakkan?',
      jawab: '**Tidak bisa.** B (2 orang) dan C (1 orang) sama-sama berjalan di hari ke-3 sampai ke-6 dan menghabiskan ketiga programmernya. D baru bisa mulai di hari ke-7.',
      bahasa: 'python',
      kode: `KAP = 3
beban = {h: 1 for h in (1, 2)}                         # A
def pasang(nama, mulai, lama, orang):
    while any(beban.get(h, 0) + orang > KAP for h in range(mulai, mulai + lama)):
        mulai += 1
    for h in range(mulai, mulai + lama):
        beban[h] = beban.get(h, 0) + orang
    print(f"{nama}: hari {mulai}-{mulai + lama - 1}, {orang} orang")
    return mulai + lama
b = pasang("B", 3, 4, 2)
c = pasang("C", 3, 4, 1)
d = pasang("D", 3, 2, 1)
print("selesai hari", pasang("E", max(b, c, d), 3, 2) - 1, "- jadwal CPM hari 9")`,
      keluaran: `B: hari 3-6, 2 orang
C: hari 3-6, 1 orang
D: hari 7-8, 1 orang
E: hari 9-11, 2 orang
selesai hari 11 - jadwal CPM hari 9`,
      catatan: `Mundur menjadi hari ke-**11**.

Di hari ke-7 dan ke-8 hanya satu orang yang bekerja, sedangkan dua lainnya menunggu. Itu petunjuk untuk mencari jalan lain:

- bisakah E dimulai **sebelum** laporan PDF (D) selesai? Mungkin integrasinya hanya butuh B dan C.
- bisakah satu orang luar mengerjakan D selama 2 hari?`
    },
    {
      petunjuk: 'Setiap baris harus punya tepat satu A dan setidaknya satu R. Jangan hanya menambah huruf sampai lolos; tanyakan siapa orangnya.',
      bahasa: 'python',
      kode: `PERAN = ["PM", "Analis", "Prog", "Klien"]
RACI = {"SRS": "ARCI",
        "desain basis data": "ICRI",      # diganti, lihat catatan
        "rilis ke produksi": "ICRA",
        "laporan mingguan": "AIII"}
def periksa(isi):
    m = [] if isi.count("A") == 1 else [f"{isi.count('A')} A"]
    return "; ".join(m + ([] if "R" in isi else ["tidak ada R"])) or "ok"
for nama, isi in RACI.items():
    print(f"{nama:<19}{' '.join(isi)}  {periksa(isi)}")
print("--- diperbaiki ---")
RACI.update({"desain basis data": "IARC", "laporan mingguan": "AR-I"})
for nama, isi in RACI.items():
    print(f"{nama:<19}{' '.join(isi)}  {periksa(isi)}")`,
      keluaran: `SRS                A R C I  ok
desain basis data  I C R I  0 A
rilis ke produksi  I C R A  ok
laporan mingguan   A I I I  tidak ada R
--- diperbaiki ---
SRS                A R C I  ok
desain basis data  I A R C  ok
rilis ke produksi  I C R A  ok
laporan mingguan   A R - I  ok`,
      catatan: `**Alasan setiap baris:**

- **Desain basis data:** programmer mengerjakan, **analis** menyetujui karena ia yang memahami kebutuhannya. Dua R di awal dikurangi supaya jelas siapa yang mengerjakan.
- **Rilis ke produksi:** hanya **klien** yang menyetujui. Dua A berarti tidak jelas siapa yang bisa berkata "jangan dulu".
- **Laporan mingguan:** analis menulis, manajer proyek menanggung hasilnya, klien membaca.

Percobaan pertama di kode sengaja masih salah. Matriksnya mudah dibuat lolos dengan menambah huruf, tetapi hurufnya harus sesuai dengan orang yang benar-benar melakukannya.`
    },
    {
      petunjuk: 'n(n − 1) / 2 dengan n = 20.',
      jawab: `20 × 19 / 2 = **190 saluran**. Tim 5 orang hanya punya 10. Orangnya 4 kali lipat, salurannya 19 kali lipat.

**Usul pengaturannya:**

- **pecah menjadi 4 tim kecil** berisi 5 orang. Di dalam setiap tim ada 10 saluran, dan antar tim cukup lewat 4 perwakilan (6 saluran). Jumlahnya 4 × 10 + 6 = **46**.
- **tulis di tempat bersama.** Keputusan ditulis di catatan yang bisa dicari, bukan disampaikan satu per satu.
- **tetapkan satu orang yang memutuskan** untuk setiap hal, supaya 20 orang tidak perlu sepakat.
- **kurangi ketergantungannya**: kalau batas antar bagian programnya jelas, timnya tidak perlu sering bertanya.

Rapat 20 orang selama satu jam menghabiskan 20 orang-jam. Biasanya yang perlu bicara hanya 4.`
    },
    {
      petunjuk: 'Untuk setiap hari, jumlahkan orang dari semua kegiatan yang sedang berjalan.',
      bahasa: 'python',
      kode: `KEGIATAN = [("rancang data", 1, 3, 1), ("rancang tampilan", 1, 4, 1), ("masuk dan peran", 4, 4, 1), ("pengajuan", 5, 6, 2), ("cek bentrok", 8, 3, 1), ("panduan", 8, 2, 1), ("uji", 11, 4, 2)]
TERSEDIA = 3                               # nama, hari mulai, lama, orang per hari
akhir = max(m + l - 1 for _, m, l, _ in KEGIATAN)
for h in range(1, akhir + 1):
    jalan = [(n, o) for n, m, l, o in KEGIATAN if m <= h < m + l]
    beban = sum(o for _, o in jalan)
    print(f"hari {h:>2}  {'#' * beban:<5}{beban}" + (f"  LEBIH: {', '.join(n for n, _ in jalan)}" if beban > TERSEDIA else ""))`,
      keluaran: `hari  1  ##   2
hari  2  ##   2
hari  3  ##   2
hari  4  ##   2
hari  5  ###  3
hari  6  ###  3
hari  7  ###  3
hari  8  #### 4  LEBIH: pengajuan, cek bentrok, panduan
hari  9  #### 4  LEBIH: pengajuan, cek bentrok, panduan
hari 10  ###  3
hari 11  ##   2
hari 12  ##   2
hari 13  ##   2
hari 14  ##   2`,
      catatan: `**Cara memperbaiki contoh ini:** panduan (1 orang, 2 hari) digeser ke hari ke-11 dan ke-12, saat bebannya hanya 2. Setelah itu tidak ada hari yang melebihi 3, dan tanggal selesainya tetap.

**Yang perlu diperhatikan di proyekmu:** ganti juga \`TERSEDIA\` per hari. Hari dengan ujian atau kuliah penuh tidak sama dengan hari kosong. Beban yang terlihat aman bisa berlebih kalau dua orang sedang ujian.`
    },
    {
      petunjuk: 'Untuk setiap informasi: siapa yang membutuhkannya, kapan, lewat apa, dan siapa yang mengirimkannya?',
      jawab: `| Informasi | Penerima | Waktu | Saluran | Pengirim |
|---|---|---|---|---|
| Hambatan harian | tim | setiap hari kerja, sebelum 09.00 | utas di grup tim | setiap anggota |
| Status pekan ini | klien dan dosen | Jumat sore | surel, paling panjang setengah halaman | ketua proyek |
| Keputusan rancangan | tim | pada hari diputuskan | berkas catatan di repositori | yang memutuskan |
| Permintaan perubahan | klien dan ketua proyek | saat muncul | formulir perubahan | siapa saja |
| Gangguan di peladen | tim dan klien | dalam 30 menit | telepon, lalu ditulis di grup | yang menemukan |
| Demo hasil | klien dan pengguna | setiap dua pekan | tatap muka atau panggilan video | bergiliran |

**Dua hal yang membuatnya berguna:**

- **Pengirimnya satu orang.** Tanpa itu, setiap orang mengira orang lain sudah mengirimnya.
- **Yang mendesak punya saluran berbeda.** Kalau gangguan peladen dikirim di grup yang sama dengan stiker, ia akan terlewat.`
    }
  ]
});

TOPICS.push({
  id: 'mpi-kontrak',
  judul: 'Kontrak Proyek: Jenis, Pembagian Risiko, Denda & Perubahan',
  kategori: 'mpi',
  tag: ['kontrak', 'harga tetap', 'cost plus', 'time and material', 'FPIF', 'point of total assumption', 'denda keterlambatan', 'adendum', 'change request', 'pengadaan'],
  ringkas: 'Tiga keluarga kontrak dan siapa yang menanggung biaya yang membengkak di masing-masing, cara menghitung kontrak insentif, serta denda dan perubahan kontrak.',

  fungsi: `**Memilih bentuk kontrak yang membagi risiko secara wajar, dan memahami akibat setiap klausulnya sebelum tanda tangan.**

Terpakai di:

- **Tugas kontrak dan pengadaan di MPI** — jenis kontrak, termin, denda, dan permintaan perubahan
- **Proyek lepas (freelance) dan software house** — memilih harga borongan atau tarif per jam
- **Tender pengadaan** — membaca dokumen kontrak sebelum mengajukan penawaran
- **Mengelola scope creep** — setiap tambahan pekerjaan dicatat dan dihargai, bukan dikerjakan diam-diam

Topik ini melanjutkan **Inisiasi, Lingkup & Pemangku Kepentingan** (pengendalian perubahan) dan **Anggaran Proyek** (termin dan arus kas).`,

  feynman: {
    inti: `Bayangkan memesan **nasi kotak** untuk acara. Ada tiga cara membayar.

**Harga tetap**: Rp 25.000 per kotak, titik. Kalau harga cabai naik, katering yang rugi. Cara ini cocok bila menunya sudah pasti. **Biaya ditambah upah**: kamu membayar belanja bahan apa adanya ditambah upah memasak. Katering aman, kamu yang menanggung kalau bahan mahal. Ini cocok bila menunya belum jelas. **Waktu dan bahan**: kamu membayar juru masak per jam ditambah bahan, cocok untuk pekerjaan kecil yang sulit diperkirakan.

Jadi jenis kontrak sebenarnya menjawab satu pertanyaan: **siapa yang menanggung bila biayanya membengkak?**

Denda keterlambatan bekerja seperti potongan ongkos ojek yang telat, tetapi selalu diberi batas atas. Tanpa batas, denda bisa lebih besar daripada nilai pekerjaannya, dan penyedia lebih memilih kabur daripada menyelesaikan.`,
    istilah: [
      { awam: 'harga per kotak, titik', teknis: 'fixed price / lump sum (FFP)' },
      { awam: 'bayar belanja ditambah upah', teknis: 'cost plus (CPFF, CPIF)' },
      { awam: 'bayar per jam ditambah bahan', teknis: 'time and materials (T&M)' },
      { awam: 'potongan karena telat, ada batasnya', teknis: 'denda keterlambatan dengan plafon' },
      { awam: 'kejadian di luar kendali siapa pun', teknis: 'keadaan kahar (force majeure)' },
      { awam: 'tambahan perjanjian', teknis: 'adendum' },
      { awam: 'masa perbaikan gratis', teknis: 'masa garansi / pemeliharaan' }
    ],
    uji: [
      'Pada kontrak harga tetap, siapa yang menanggung bila estimasinya meleset?',
      'Kenapa denda keterlambatan perlu batas atas?',
      'Kenapa akun hosting dan domain sebaiknya didaftarkan atas nama klien?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa membedakan kontrak harga tetap, biaya plus fee, dan waktu & bahan, menghitung harga dan laba di kontrak FPIF termasuk titik asumsi totalnya, menghitung denda, dan mencatat permintaan perubahan.',
    alat: ['Dokumen kontrak atau rancangannya', 'Estimasi biaya proyek', 'Python 3 atau spreadsheet'],
    langkah: [
      { judul: 'Nilai seberapa jelas lingkupnya',
        isi: `Lingkup yang jelas dan stabil cocok untuk **harga tetap**. Lingkup yang masih kabur lebih cocok untuk **biaya plus fee** atau **waktu & bahan**, karena tidak ada pihak yang bisa memperkirakan biayanya dengan yakin.` },
      { judul: 'Tentukan siapa menanggung risiko biaya',
        isi: `Di harga tetap, penjual menanggung pembengkakan biaya. Di biaya plus fee, pembeli yang menanggung. Kontrak insentif membagi selisihnya dengan rasio yang disepakati.` },
      { judul: 'Hitung skenario sebelum tanda tangan',
        isi: `Hitung harga dan laba untuk biaya aktual yang lebih rendah, sama, dan lebih tinggi dari perkiraan. Klausul yang tampak adil di satu skenario bisa sangat merugikan di skenario lain.` },
      { judul: 'Periksa termin dan syarat serah terima',
        isi: `Pastikan setiap termin dikaitkan dengan hasil kerja yang bisa diperiksa, misalnya demo modul atau **berita acara serah terima (BAST)**, bukan sekadar tanggal.` },
      { judul: 'Baca klausul denda dan batasnya',
        isi: `Catat tarif denda, dasar perhitungannya (nilai kontrak atau nilai bagian yang terlambat), dan batas maksimumnya.` },
      { judul: 'Catat setiap perubahan',
        isi: `Setiap permintaan perubahan dicatat beserta dampak biaya dan waktunya, disetujui, lalu dituangkan dalam **adendum** kontrak.` }
    ],
    cek: [
      'Jenis kontrak sesuai dengan tingkat kejelasan lingkup',
      'Harga dan laba sudah dihitung untuk beberapa skenario biaya',
      'Setiap termin dikaitkan dengan hasil kerja yang bisa diperiksa',
      'Setiap perubahan punya catatan biaya, waktu, persetujuan, dan adendum'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — siapa menanggung biaya yang membengkak',

  konsep: `
**Tiga keluarga kontrak**

| Keluarga | Contoh | Risiko biaya ditanggung | Cocok untuk |
|---|---|---|---|
| Harga tetap | FFP, FPIF | penjual | lingkup jelas dan stabil |
| Biaya plus fee | CPFF, CPIF | pembeli | lingkup belum jelas, riset |
| Waktu & bahan (T&M) | tarif per jam dengan plafon | dibagi | pekerjaan kecil, tambahan tenaga |

Singkatan: **FFP** firm fixed price, **FPIF** fixed price incentive fee, **CPFF** cost plus fixed fee, **CPIF** cost plus incentive fee.

**Kontrak FPIF**

- **target biaya** dan **target fee** disepakati di awal; jumlahnya **target harga**
- selisih antara biaya aktual dan target biaya dibagi dengan rasio, misalnya 80/20 (pembeli/penjual)
- fee = target fee + bagian penjual × (target biaya − biaya aktual)
- harga = biaya aktual + fee, tetapi tidak boleh melebihi **plafon**

**Titik asumsi total (point of total assumption, PTA)**

PTA = target biaya + (plafon − target harga) ÷ bagian pembeli

Di atas PTA, harga sudah menyentuh plafon, sehingga setiap rupiah biaya tambahan sepenuhnya ditanggung penjual.

**Pengadaan pemerintah di Indonesia**

Untuk pengadaan barang/jasa pemerintah, jenis kontrak, uang muka, jaminan, denda, dan perubahan kontrak diatur **Perpres 16/2018** beserta perubahannya (Perpres 12/2021 dan Perpres 46/2025), ditambah peraturan LKPP. Baca teks resminya di JDIH LKPP. Tarif denda dan batas di contoh kode adalah **klausul rekaan**, bukan kutipan aturan.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# FPIF pada biaya aktual 105 juta
#
# selisih terhadap target biaya : 100 - 105      = -5
# bagian penjual (20%)          : 0,2 x -5       = -1
# fee                           : 10 + (-1)      =  9
# harga                         : 105 + 9        = 114  (< plafon 120)
#
# pembeli menanggung 4 juta dari pembengkakan 5 juta,
# penjual menanggung 1 juta lewat fee yang berkurang
`,
      penjelasan: `
Bagian 1 keluaran membandingkan tiga kontrak untuk biaya aktual yang sama. Dengan **harga tetap** Rp115 juta, laba penjual berayun dari Rp25 juta (biaya Rp90 juta) ke rugi Rp10 juta (biaya Rp125 juta), sedangkan pembeli selalu membayar sama. Dengan **CPFF**, laba penjual tetap Rp10 juta, dan pembeli yang menanggung seluruh pembengkakan. **T&M** berada di tengah, dan plafon Rp130 juta melindungi pembeli begitu biaya membengkak.

Bagian 2 menghitung kontrak **FPIF**. Saat biaya lebih rendah dari target (Rp90 juta), penjual mendapat fee lebih besar (Rp12 juta), dan pembeli tetap membayar lebih sedikit (Rp102 juta). Kedua pihak untung, dan itulah insentifnya. Saat biaya naik, fee menyusut. **PTA** jatuh di Rp112,5 juta. Pada titik itu harga menyentuh plafon Rp120 juta, dan di atasnya penjual menanggung seluruh tambahan biaya, sampai rugi Rp5 juta pada biaya Rp125 juta.

Bagian 3 menghitung denda dengan klausul rekaan 0,1% per hari, maksimal 5%. Terlambat 12 hari berarti denda Rp1,8 juta. Batas Rp7,5 juta tercapai di hari ke-50, dan setelah itu dendanya tidak bertambah. Batas itu melindungi penjual, tetapi pembeli biasanya punya jalan lain di kontrak bila keterlambatan berlanjut.

Bagian 4 mencatat tiga permintaan perubahan. Ganti warna tema hanya Rp600 ribu dan tampak sepele, tetapi ketiganya bersama berjumlah Rp13,2 juta, atau **8,8% nilai kontrak**, ditambah 5 hari. Kalau dikerjakan tanpa dicatat, angka itu hilang dari laba penjual atau dari jadwal.
`
    }
  ],

  kode: {
    python: String.raw`# Jenis kontrak, pembagian risiko biaya, FPIF dan titik asumsi
# total, denda, perubahan kontrak -- Python murni. Angka REKAAN.

JT = 1_000_000


def jt(x):
    return format(x / JT, ".1f").replace(".", ",")


# ---------- 1. Siapa menanggung biaya yang membengkak ----------
HARGA_TETAP = 115 * JT                  # FFP
FEE_TETAP = 10 * JT                     # CPFF
TARIF, BATAS_TM = 150_000, 130 * JT     # T&M per orang-jam, plafon


def ffp(biaya):
    return HARGA_TETAP


def cpff(biaya):
    return biaya + FEE_TETAP


def tm(biaya):
    jam = biaya / 120_000                # biaya internal per jam
    return min(jam * TARIF, BATAS_TM)


print("--- 1. pembeli bayar / laba penjual (juta Rp) ---")
SKENARIO = [90 * JT, 110 * JT, 125 * JT]
print("  " + "biaya aktual penjual".ljust(21)
      + "".join(jt(b).rjust(15) for b in SKENARIO))
for nama, f in (("harga tetap (FFP)", ffp), ("biaya + fee (CPFF)", cpff),
                ("waktu & bahan (T&M)", tm)):
    sel = ""
    for b in SKENARIO:
        bayar = f(b)
        sel += (jt(bayar) + " / " + jt(bayar - b)).rjust(15)
    print("  " + nama.ljust(21) + sel)

# ---------- 2. FPIF dan titik asumsi total ----------
TARGET_BIAYA, TARGET_FEE = 100 * JT, 10 * JT
PLAFON = 120 * JT
BAGI_PEMBELI, BAGI_PENJUAL = 0.8, 0.2
target_harga = TARGET_BIAYA + TARGET_FEE
pta = TARGET_BIAYA + (PLAFON - target_harga) / BAGI_PEMBELI


def fpif(biaya):
    fee = TARGET_FEE + BAGI_PENJUAL * (TARGET_BIAYA - biaya)
    return min(biaya + fee, PLAFON)


print("")
print("--- 2. FPIF (juta Rp) ---")
print("  target biaya " + jt(TARGET_BIAYA) + " + target fee " + jt(TARGET_FEE)
      + " = target harga " + jt(target_harga))
print("  plafon " + jt(PLAFON) + "; selisih biaya dibagi 80/20"
      + " (pembeli/penjual)")
print("  titik asumsi total (PTA) = " + jt(TARGET_BIAYA) + " + ("
      + jt(PLAFON) + " - " + jt(target_harga) + ") / 0,8 = " + jt(pta))
print("  biaya aktual   harga dibayar   laba penjual")
for b in (90 * JT, 100 * JT, 105 * JT, pta, 120 * JT, 125 * JT):
    harga = fpif(b)
    print("  " + jt(b).rjust(12) + jt(harga).rjust(16)
          + jt(harga - b).rjust(15) + ("   <- PTA" if b == pta else ""))

# ---------- 3. Denda keterlambatan (klausul kontrak rekaan) ----------
NILAI = 150 * JT
TARIF_DENDA, MAKS_DENDA = 0.001, 0.05   # per hari; batas total
print("")
print("--- 3. denda: 0,1% nilai kontrak per hari, maksimal 5% ---")
for hari in (12, 30, 50, 60):
    denda = min(TARIF_DENDA * NILAI * hari, MAKS_DENDA * NILAI)
    batas = "  (sudah di batas)" if denda == MAKS_DENDA * NILAI else ""
    print("  terlambat " + str(hari).rjust(2) + " hari -> "
          + jt(denda).rjust(4) + " jt" + batas)

# ---------- 4. Perubahan kontrak ----------
CR = [("CR-01", "ekspor laporan ke Excel", 24, 0),
      ("CR-02", "login dengan akun Google", 60, 5),
      ("CR-03", "ganti warna tema", 4, 0)]
print("")
print("--- 4. permintaan perubahan (Rp150.000 per orang-jam) ---")
total = 0
for kode, isi, jam, hari in CR:
    biaya = jam * TARIF
    total += biaya
    print("  " + kode + "  " + isi.ljust(26) + jt(biaya).rjust(5) + " jt  +"
          + str(hari) + " hari")
print("  total perubahan " + jt(total) + " jt = "
      + format(total / NILAI * 100, ".1f").replace(".", ",")
      + "% nilai kontrak")
print("  setiap perubahan lingkup, biaya, atau waktu dicatat di adendum")`
  },

  output: `--- 1. pembeli bayar / laba penjual (juta Rp) ---
  biaya aktual penjual            90,0          110,0          125,0
  harga tetap (FFP)       115,0 / 25,0    115,0 / 5,0  115,0 / -10,0
  biaya + fee (CPFF)      100,0 / 10,0   120,0 / 10,0   135,0 / 10,0
  waktu & bahan (T&M)     112,5 / 22,5   130,0 / 20,0    130,0 / 5,0

--- 2. FPIF (juta Rp) ---
  target biaya 100,0 + target fee 10,0 = target harga 110,0
  plafon 120,0; selisih biaya dibagi 80/20 (pembeli/penjual)
  titik asumsi total (PTA) = 100,0 + (120,0 - 110,0) / 0,8 = 112,5
  biaya aktual   harga dibayar   laba penjual
          90,0           102,0           12,0
         100,0           110,0           10,0
         105,0           114,0            9,0
         112,5           120,0            7,5   <- PTA
         120,0           120,0            0,0
         125,0           120,0           -5,0

--- 3. denda: 0,1% nilai kontrak per hari, maksimal 5% ---
  terlambat 12 hari ->  1,8 jt
  terlambat 30 hari ->  4,5 jt
  terlambat 50 hari ->  7,5 jt  (sudah di batas)
  terlambat 60 hari ->  7,5 jt  (sudah di batas)

--- 4. permintaan perubahan (Rp150.000 per orang-jam) ---
  CR-01  ekspor laporan ke Excel     3,6 jt  +0 hari
  CR-02  login dengan akun Google    9,0 jt  +5 hari
  CR-03  ganti warna tema            0,6 jt  +0 hari
  total perubahan 13,2 jt = 8,8% nilai kontrak
  setiap perubahan lingkup, biaya, atau waktu dicatat di adendum`,

  proyek: [
    {
      nama: 'Sistem Informasi Laundry (proyek MPI kelompok)',
      isi: `Kontraknya termasuk keluarga **harga tetap**: nilai pekerjaan Rp 30.000.000, sudah termasuk PPN dan layanan pihak ketiga untuk 12 bulan pertama, dibayar dalam tiga termin 20%, 60%, dan 20%. Termin terakhir baru cair setelah masa garansi berakhir, sehingga penyedia tetap punya alasan memperbaiki cacat.

Dendanya dibuat **dua arah dan berplafon**. Penyedia yang terlambat karena kelalaiannya didenda 0,1% dari nilai pekerjaan per hari kerja, paling banyak 5%, artinya Rp 30.000 per hari dan plafon Rp 1.500.000 yang tercapai setelah 50 hari kerja. Klien yang terlambat membayar didenda 0,1% dari termin per hari, juga paling banyak 5%. Keterlambatan karena keadaan kahar tidak didenda, dan jadwal diperpanjang bila klien sendiri terlambat memenuhi kewajibannya.

Beberapa pasal lain melindungi klien dari ketergantungan. Akun hosting, domain, dan API WhatsApp didaftarkan atas nama dan email klien, kode sumber diserahkan saat serah terima, dan hak memodifikasi berlaku setelah pelunasan. Garansinya empat minggu dengan tanggapan paling lambat 1 × 24 jam dan perbaikan paling lambat 3 hari kerja, dengan pengecualian yang jelas: kode yang diubah pihak lain, salah input pengguna, gangguan layanan pihak ketiga, dan kerusakan perangkat keras klien.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Memakai harga tetap untuk proyek yang lingkupnya belum jelas.',
      kenapa: 'Penjual akan menaikkan harga untuk menutup ketidakpastian, atau merugi ketika kebutuhan bertambah, seperti rugi Rp10 juta pada biaya Rp125 juta di contoh kode.',
      benar: 'Perjelas lingkup dulu, atau pakai kontrak biaya plus fee atau T&M dengan plafon sampai lingkupnya stabil.'
    },
    {
      salah: 'Menganggap kontrak biaya plus fee selalu menguntungkan penjual.',
      kenapa: 'Fee tetap tidak bertambah walaupun biaya membengkak, dan pembeli biasanya berhak memeriksa setiap biaya yang ditagihkan.',
      benar: 'Siapkan pencatatan biaya yang rapi dan bisa diaudit sejak awal proyek.'
    },
    {
      salah: 'Lupa bahwa kontrak FPIF punya plafon.',
      kenapa: 'Di atas titik asumsi total, setiap rupiah tambahan biaya sepenuhnya ditanggung penjual, sehingga laba bisa cepat berubah menjadi rugi.',
      benar: 'Hitung PTA sebelum tanda tangan, dan pantau biaya aktual terhadap titik itu selama proyek.'
    },
    {
      salah: 'Mengerjakan permintaan kecil tanpa mencatatnya.',
      kenapa: 'Permintaan kecil menumpuk. Di contoh kode, tiga permintaan berjumlah 8,8% nilai kontrak.',
      benar: 'Catat setiap permintaan, hitung dampak biaya dan waktunya, minta persetujuan, lalu tuangkan dalam adendum.'
    },
    {
      salah: 'Mengaitkan termin dengan tanggal saja.',
      kenapa: 'Termin bisa jatuh tempo padahal hasil kerjanya belum ada, atau sebaliknya pembayaran tertahan karena tidak ada ukuran yang disepakati.',
      benar: 'Kaitkan setiap termin dengan hasil kerja yang bisa diperiksa, misalnya demo modul atau BAST.'
    },
    {
      salah: 'Mengutip tarif denda dari ingatan atau contoh.',
      kenapa: 'Tarif dan batas denda berbeda antar kontrak, dan aturan pengadaan pemerintah sudah berubah beberapa kali.',
      benar: 'Ambil angkanya dari kontrak yang ditandatangani atau dari teks resmi peraturan yang berlaku.'
    }
  ],

  analogi: `Bayangkan **merenovasi kamar**.

**Harga tetap** seperti tukang borongan: "Rp15 juta beres." Kalau ternyata dindingnya keropos, itu urusan tukang. Karena itu tukang memasang harga yang cukup aman, atau menolak kalau kondisinya belum jelas.

**Biaya plus fee** seperti membayar semua bahan dan upah sesuai nota, ditambah imbalan tetap untuk mandor. Kalau dinding keropos, kamu yang membayar perbaikannya, tetapi kamu berhak melihat setiap nota.

**Waktu & bahan dengan plafon** seperti membayar tukang harian, dengan pesan "jangan sampai lewat Rp18 juta".

**Kontrak insentif** seperti perjanjian: kalau selesai di bawah anggaran, selisihnya dibagi, jadi tukang ikut senang berhemat. Tetapi ada batas harga yang tidak boleh dilewati.

**Adendum** adalah catatan setiap kali kamu berkata "sekalian tambah stopkontak, ya". Satu stopkontak tampak sepele, tetapi sepuluh permintaan kecil bisa menambah biaya dan waktu yang besar.`,

  latihan: [
    'Jelaskan perbedaan FFP, CPFF, dan T&M dari sisi siapa yang menanggung risiko biaya.',
    'Kenapa kontrak biaya plus fee cocok untuk proyek riset atau prototipe?',
    'Hitung harga dan laba FPIF di contoh kode untuk biaya aktual Rp95 juta.',
    'Ubah rasio bagi hasil menjadi 70/30. Berapa PTA sekarang?',
    'Ubah plafon T&M menjadi Rp120 juta. Bagaimana tabel bagian 1 berubah?',
    'Hitung denda untuk keterlambatan 45 hari dengan klausul di contoh kode.',
    'Tambahkan CR-04 "notifikasi WhatsApp", 40 orang-jam dan 3 hari. Berapa persen total perubahan sekarang?',
    'Cari dokumen kontrak proyek kelompokmu, lalu tandai jenis kontrak, syarat termin, denda, dan prosedur perubahannya.'
  ],
  kunci: [
    {
      petunjuk: 'Kalau biaya membuatnya membengkak dua kali lipat, siapa yang membayar kelebihannya?',
      jawab: `| Kontrak | Pembeli membayar | Kalau biaya membengkak |
|---|---|---|
| **FFP** | harga tetap | **penjual** yang menanggung |
| **CPFF** | biaya sebenarnya + fee tetap | **pembeli** yang menanggung |
| **T&M** | jam × tarif, biasanya dengan plafon | pembeli sampai plafon, setelah itu penjual |

**Akibatnya pada perilaku:**

- Di FFP, penjual berusaha hemat, dan setiap tambahan kecil diperdebatkan.
- Di CPFF, penjual tidak punya alasan kuat untuk berhemat, jadi pembeli harus rajin memeriksa catatannya.
- Di T&M, makin lama dikerjakan makin besar tagihannya. Plafonnya yang menjaga pembeli.

Tidak ada yang paling baik. Yang menanggung risiko seharusnya pihak yang **paling bisa mengendalikannya**.`
    },
    {
      petunjuk: 'Kalau belum ada yang tahu apa yang akan dibuat, berapa harga tetap yang akan diminta penjual?',
      jawab: `**Karena lingkupnya memang belum bisa dipastikan.**

Kalau dipaksa memakai harga tetap, ada dua kemungkinan, dan keduanya buruk:

- penjual menaikkan harganya untuk menutup ketidakpastian, sehingga pembeli membayar risiko yang belum tentu terjadi
- penjual menawar terlalu rendah, lalu mengurangi mutu atau berhenti di tengah jalan

Dengan biaya plus fee, pembeli membayar **pekerjaan yang benar-benar dilakukan**. Kalau purwarupanya menunjukkan idenya tidak berhasil di bulan kedua, proyeknya bisa dihentikan tanpa membayar sisanya.

**Syaratnya:** catatan biayanya boleh diperiksa, ada batas atas, dan ada titik keputusan "lanjut atau berhenti". Setelah purwarupanya jadi dan lingkupnya jelas, kontrak tahap berikutnya bisa memakai harga tetap.`
    },
    {
      petunjuk: 'fee = target fee + bagian penjual × (target biaya − biaya aktual). Harga = biaya + fee, paling tinggi sebesar plafon.',
      bahasa: 'python',
      kode: `def fpif(biaya, target=100, fee=10, plafon=120, penjual=0.2):
    f = fee + penjual * (target - biaya)
    harga = min(biaya + f, plafon)
    return harga, harga - biaya
for b in (95, 100, 105):
    harga, laba = fpif(b)
    print(f"biaya {b}: harga {harga:.1f}, laba {laba:.1f} juta")`,
      keluaran: `biaya 95: harga 106.0, laba 11.0 juta
biaya 100: harga 110.0, laba 10.0 juta
biaya 105: harga 114.0, laba 9.0 juta`,
      catatan: `Penjual menghemat Rp5 juta dari target. Pembeli menikmati 80% dari penghematan itu (membayar Rp4 juta lebih murah), dan penjual 20%-nya (labanya naik Rp1 juta).

Jadi **harga Rp106 juta, laba Rp11 juta**. Keduanya untung dari penghematan, dan itulah tujuan kontrak ini.`
    },
    {
      petunjuk: 'PTA = target biaya + (plafon − target harga) / bagian pembeli.',
      jawab: `100 + (120 − 110) / 0,7 = 100 + 14,29 = **Rp114,3 juta**

Naik dari Rp112,5 juta. **Sebabnya:** bagian pembeli mengecil dari 80% menjadi 70%, jadi harganya naik lebih lambat dan plafonnya baru tersentuh pada biaya yang lebih tinggi.

**Bagi penjual:** titik di mana ia menanggung semuanya sendirian menjadi lebih jauh. Tetapi sebelum titik itu, setiap kelebihan biaya memotong labanya 30%, bukan 20%.

Periksa di titik itu: fee = 10 + 0,3 × (100 − 114,29) = 5,71, dan harga = 114,29 + 5,71 = 120. Tepat di plafon.`
    },
    {
      petunjuk: 'T&M: tagihan = jam × tarif, tetapi berhenti di plafon. Hitung lagi ketiga kolomnya.',
      jawab: 'Di materi, tagihan T&M adalah 1,25 kali biaya: 90 menjadi 112,5, sedangkan 110 seharusnya 137,5 tetapi berhenti di plafon 130. Dengan plafon Rp120 juta:',
      bahasa: 'python',
      kode: `for biaya in (90, 110, 125):
    tagihan = 1.25 * biaya
    baris = [f"plafon {p}: {min(tagihan, p):.1f} / {min(tagihan, p) - biaya:.1f}" for p in (130, 120)]
    print(f"biaya {biaya}  " + "   ".join(baris))`,
      keluaran: `biaya 90  plafon 130: 112.5 / 22.5   plafon 120: 112.5 / 22.5
biaya 110  plafon 130: 130.0 / 20.0   plafon 120: 120.0 / 10.0
biaya 125  plafon 130: 130.0 / 5.0   plafon 120: 120.0 / -5.0`,
      catatan: `Pada biaya Rp125 juta, penjual **rugi Rp5 juta**. Sebelumnya ia masih untung Rp5 juta.

Baris T&M dengan plafon yang rendah mulai mirip harga tetap: setelah tagihannya menyentuh plafon di biaya Rp96 juta, semua risikonya pindah ke penjual. Kalau kamu di pihak penjual, plafonnya adalah angka yang paling perlu ditawar, bukan tarif per jamnya.`
    },
    {
      petunjuk: '0,1% dari nilai kontrak per hari. Periksa dulu apakah sudah menyentuh batas 5%.',
      jawab: `45 × 0,1% = 4,5%, masih di bawah batas 5%.

4,5% × Rp150 juta = **Rp6,75 juta**

Batasnya tercapai pada hari ke-50 (Rp7,5 juta). Setelah itu dendanya tidak bertambah, jadi ia tidak lagi mendorong siapa pun untuk cepat. Karena itu kontrak biasanya memberi hak kepada pembeli untuk **memutus** kontrak setelah batasnya tercapai.

Angka 0,1% dan 5% adalah klausul rekaan di materi. Untuk kontrak nyata, baca pasalnya sendiri.`
    },
    {
      petunjuk: 'Biaya = orang-jam × Rp150.000. Jumlahkan dengan tiga perubahan sebelumnya, lalu bagi dengan nilai kontraknya.',
      jawab: `CR-04 = 40 × Rp150.000 = **Rp6 juta**, +3 hari

- jumlah baru: 13,2 + 6 = **Rp19,2 juta**
- terhadap kontrak: 19,2 / 150 = **12,8%**
- tambahan waktu: 5 + 3 = **8 hari** (kalau dikerjakan berurutan)

**Yang perlu diperhatikan:** sudah lebih dari sepersepuluh nilai kontraknya, dan semuanya datang sebagai permintaan kecil. Sebagian kontrak menetapkan batas jumlah perubahan, dan di atasnya butuh persetujuan yang lebih tinggi. Cari batas itu sebelum menyetujui CR berikutnya.

Notifikasi lewat aplikasi pesan juga punya **biaya berulang** per pesan yang tidak ada di hitungan 40 orang-jam. Tanyakan siapa yang membayarnya.`
    },
    {
      petunjuk: 'Cari kata kunci: "jangka waktu", "cara pembayaran", "denda", "perubahan". Kalau tidak ada, itu temuan.',
      jawab: `**Daftar periksa** untuk dokumenmu:

| Yang dicari | Yang harus tertulis | Kalau tidak ada |
|---|---|---|
| Jenis kontrak | harga tetap, biaya plus fee, atau per jam | anggap harga tetap, lalu tuliskan |
| Lingkup | yang diserahkan **dan yang tidak** | setiap permintaan baru bisa dianggap termasuk |
| Termin | persentase, dan **syarat** setiap pembayaran | kapan uangnya cair akan diperdebatkan |
| Denda | tarif, batas, dan kejadian yang dikecualikan | penundaan karena klien pun bisa ditagih |
| Perubahan | siapa menyetujui, dalam berapa hari, dan hitungannya | tambahan pekerjaan menjadi gratis |
| Penerimaan | cara menguji, dan batas waktu klien menjawab | serah terimanya bisa menggantung |
| Hak cipta | kodenya milik siapa setelah lunas | pemakaian ulang kodenya bisa menjadi sengketa |

**Yang paling sering hilang di proyek mahasiswa:** batas waktu klien menjawab saat penerimaan. Tulis "kalau dalam 7 hari kerja tidak ada tanggapan tertulis, hasilnya dianggap diterima".

Kalau proyekmu tugas kuliah tanpa kontrak, buat satu halaman kesepakatan dengan isi yang sama. Untuk kontrak yang bernilai besar, minta orang hukum membacanya.`
    }
  ]
});

TOPICS.push({
  id: 'mpi-penutupan',
  judul: 'Penutupan Proyek: BAST, Kinerja Akhir & Lessons Learned',
  kategori: 'mpi',
  tag: ['penutupan proyek', 'BAST', 'serah terima', 'lessons learned', 'rasio estimasi', 'masa garansi', 'laporan akhir', 'closing'],
  ringkas: 'Langkah menutup proyek dengan benar: memeriksa kesiapan serah terima, mengukur kinerja akhir, menyimpan pelajaran yang bisa dipakai lagi, dan membedakan cacat garansi dari permintaan baru.',

  fungsi: `**Mengakhiri proyek secara resmi, dan mengubah pengalamannya menjadi data untuk proyek berikutnya.**

Terpakai di:

- **Laporan pelaksanaan dan dokumen master MPI** — bagian penutupan dan lessons learned
- **Serah terima aplikasi ke klien** — BAST, dokumentasi, dan pencabutan akses
- **Estimasi proyek berikutnya** — rasio aktual terhadap estimasi adalah data historis paling jujur yang dimiliki tim
- **Masa garansi** — memutuskan laporan mana yang diperbaiki gratis dan mana yang menjadi pekerjaan baru

UAT dan kriteria penerimaan dibahas di **UAT: Kriteria Penerimaan & Pengolahan Skor Kuesioner** pada mata kuliah UKPL. Topik ini mengurus apa yang terjadi sesudahnya.`,

  feynman: {
    inti: `Menutup proyek itu seperti **pindah dari kos**. Sebelum pergi, kamu mengembalikan kunci, mencatat meteran listrik, menunjukkan ke pemilik kerusakan apa yang sudah ada sejak awal, lalu menerima uang jaminan kembali. Kalau langsung pergi begitu saja, urusan kecil itu berubah menjadi sengketa berbulan-bulan.

Di proyek, "kunci" adalah kode sumber, akun, dan dokumentasi. "Uang jaminan" adalah termin terakhir. Dan "kerusakan sejak awal" adalah garis tegas antara **cacat** yang wajib diperbaiki gratis selama garansi dengan **permintaan baru** yang harus dibayar.

Bagian terakhir yang paling sering dilewati adalah **catatan pelajaran**. Bukan daftar keluhan, melainkan pasangan "yang terjadi" dan "yang akan dilakukan berbeda", supaya kesalahan yang sama tidak dibayar dua kali di proyek berikutnya.`,
    istilah: [
      { awam: 'menyerahkan kunci', teknis: 'serah terima kode, akun, dan dokumentasi' },
      { awam: 'tanda tangan pemilik kos', teknis: 'BAST (Berita Acara Serah Terima)' },
      { awam: 'uji coba oleh pemakai', teknis: 'UAT' },
      { awam: 'kerusakan yang ditanggung pemilik lama', teknis: 'cacat dalam masa garansi' },
      { awam: 'permintaan renovasi baru', teknis: 'permintaan perubahan / perjanjian baru' },
      { awam: 'catatan untuk penghuni berikutnya', teknis: 'lessons learned' },
      { awam: 'pekerjaan yang belum beres, ditulis jujur', teknis: 'open items / sisa pekerjaan' }
    ],
    uji: [
      'Kenapa termin terakhir sebaiknya cair setelah masa garansi, bukan saat serah terima?',
      'Bagaimana membedakan cacat garansi dari permintaan baru?',
      'Apa bedanya catatan pelajaran yang berguna dengan daftar keluhan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyusun daftar kesiapan penutupan, menghitung rasio estimasi dari data proyek, menulis register lessons learned yang bisa ditindaklanjuti, dan memilah laporan setelah serah terima.',
    alat: ['Kontrak dan kriteria penerimaan', 'Data estimasi dan aktual per paket kerja', 'Catatan rapat retrospektif', 'Python 3 atau spreadsheet'],
    langkah: [
      { judul: 'Periksa kesiapan penutupan',
        isi: `Bedakan butir **wajib** (UAT, cacat kritis, BAST, serah terima kode dan dokumentasi, pencabutan akses) dari butir administratif. Proyek belum bisa ditutup selama ada butir wajib yang tertunda.` },
      { judul: 'Cabut akses tim',
        isi: `Akun tim pengembang di server, basis data, dan layanan klien harus dicabut atau dialihkan. Akses yang tertinggal setelah proyek selesai adalah celah keamanan.` },
      { judul: 'Hitung kinerja akhir',
        isi: `Bandingkan estimasi dengan aktual untuk setiap paket kerja. Simpan rasionya sebagai data historis, terutama untuk jenis pekerjaan yang paling meleset.` },
      { judul: 'Tulis lessons learned',
        isi: `Catat yang berjalan baik dan yang perlu diperbaiki. Setiap butir "perbaiki" harus punya **aksi** konkret dan **pemilik**. Butir tanpa aksi hanyalah keluhan.` },
      { judul: 'Pilah laporan setelah serah terima',
        isi: `Cacat dalam masa garansi diperbaiki sesuai kontrak. Permintaan fitur baru menjadi permintaan perubahan. Cacat setelah garansi berakhir masuk kontrak pemeliharaan, bila ada.` },
      { judul: 'Arsipkan dan umumkan penutupan',
        isi: `Simpan dokumen proyek di tempat yang bisa ditemukan, lalu umumkan secara resmi bahwa proyek ditutup supaya tim dan sumber daya bisa dilepas.` }
    ],
    cek: [
      'Semua butir wajib penutupan selesai, termasuk pencabutan akses',
      'Rasio estimasi per jenis pekerjaan tersimpan',
      'Setiap butir "perbaiki" punya aksi dan pemilik',
      'Aturan garansi tertulis di kontrak dan dipakai untuk memilah laporan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — proyek belum selesai sampai ditutup',

  konsep: `
**Kenapa penutupan sering dilewatkan**

Begitu aplikasi berjalan, tim langsung pindah ke proyek berikutnya. Akibatnya BAST tertunda, termin terakhir tidak cair, akses tim tidak dicabut, dan pelajaran yang mahal dilupakan. Penutupan adalah tahap kerja tersendiri, bukan formalitas.

**Isi penutupan proyek**

- **penerimaan hasil** — UAT dan BAST
- **serah terima** — kode sumber, kredensial, dokumentasi, pelatihan
- **penutupan administratif** — kontrak vendor, pembayaran, pelepasan anggota tim
- **keamanan** — pencabutan akses tim ke sistem klien
- **pembelajaran** — laporan akhir dan lessons learned
- **arsip** — dokumen proyek disimpan dan bisa ditemukan

**Rasio estimasi sebagai data historis**

Rasio = aktual ÷ estimasi. Rasio di atas 1 berarti pekerjaan diremehkan. Rasio per jenis pekerjaan lebih berguna daripada rasio total, karena memperlihatkan **di mana** tim selalu meleset. Median lebih tahan terhadap satu paket kerja yang meleset jauh daripada rata-rata.

**Lessons learned yang berguna**

| Bentuk | Contoh | Berguna? |
|---|---|---|
| keluhan | komunikasi tim kurang | tidak, tidak ada yang bisa dilakukan |
| pelajaran | pengujian dimulai terlambat → uji otomatis sejak sprint 1, pemilik QA | ya |

**Garansi, perubahan, dan pemeliharaan**

| Laporan | Masa garansi | Setelah garansi |
|---|---|---|
| cacat (tidak sesuai spesifikasi) | diperbaiki sesuai kontrak | kontrak pemeliharaan |
| permintaan baru | permintaan perubahan | permintaan perubahan |
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# MEMAKAI RASIO HISTORIS PADA ESTIMASI BERIKUTNYA
#
# proyek lalu: pengujian 10 orang-hari -> aktual 15, rasio 1,50
# proyek baru: estimasi awal pengujian 12 orang-hari
#
#   estimasi terkoreksi = 12 x 1,50 = 18 orang-hari
#
# rasio dari satu proyek masih kasar; makin banyak proyek
# yang dicatat, makin bisa dipercaya
`,
      penjelasan: `
Bagian 1 keluaran memeriksa kesiapan penutupan. UAT sudah ditandatangani dengan catatan, tetapi tiga butir wajib masih tertunda: cacat kritis atau tinggi belum nol, BAST belum ditandatangani, dan akses tim ke server klien belum dicabut. Butir terakhir paling sering terlupa, padahal akun yang tertinggal setelah proyek selesai adalah pintu masuk yang tidak dipantau siapa pun.

Bagian 2 membandingkan estimasi dengan aktual. Proyek secara keseluruhan butuh 107 orang-hari dari estimasi 88, rasio **1,22**. Tetapi rasionya tidak merata. Desain justru sedikit lebih cepat (0,92), sedangkan **pengujian** meleset paling jauh (1,50) dan **backend** butuh 10 orang-hari lebih banyak (1,33). Median rasio **1,15**, lebih rendah dari rasio total karena dua paket besar yang meleset jauh menarik total ke atas.

Bagian 3 memeriksa register lessons learned. Dua dari empat butir "perbaiki" tidak punya aksi maupun pemilik. "Komunikasi tim kurang" tidak memberi tahu apa yang harus diubah di proyek berikutnya, jadi kemungkinan besar masalahnya terulang.

Bagian 4 memilah laporan setelah BAST dengan garansi 30 hari. Dua cacat di hari 5 dan 26 diperbaiki dalam garansi. Tambahan kolom NIK bukan cacat, melainkan **permintaan baru**, jadi diproses sebagai permintaan perubahan berbayar. Cacat di hari 41 sudah lewat garansi dan masuk kontrak pemeliharaan.
`
    }
  ],

  kode: {
    python: String.raw`# Penutupan proyek: kesiapan tutup, kinerja akhir, rasio estimasi,
# lessons learned, masa garansi -- Python murni. Proyek REKAAN.
import statistics


def koma(x):
    return format(x, ".2f").replace(".", ",")


# ---------- 1. Kesiapan penutupan ----------
DAFTAR = [("UAT ditandatangani, dengan catatan", True, True),
          ("cacat kritis/tinggi terbuka = 0", False, True),
          ("BAST ditandatangani", False, True),
          ("kode, kredensial, dokumentasi diserahkan", True, True),
          ("akses akun tim ke server klien dicabut", False, True),
          ("kontrak vendor (hosting uji) ditutup", True, False),
          ("lessons learned didokumentasikan", False, False),
          ("arsip proyek disimpan", True, False)]
print("--- 1. kesiapan penutupan ---")
for butir, selesai, wajib in DAFTAR:
    print(("  [" + ("x" if selesai else " ") + "] " + butir.ljust(42)
           + ("WAJIB" if wajib and not selesai else "")).rstrip())
penghambat = [b for b, s, w in DAFTAR if w and not s]
print("  belum bisa ditutup: " + str(len(penghambat)) + " butir wajib tertunda"
      if penghambat else "  siap ditutup")

# ---------- 2. Kinerja akhir & rasio estimasi ----------
# paket kerja: (estimasi orang-hari, aktual orang-hari)
PAKET = {"analisis": (10, 11), "desain": (12, 11), "backend": (30, 40),
         "frontend": (20, 24), "pengujian": (10, 15), "serah terima": (6, 6)}
print("")
print("--- 2. estimasi vs aktual (orang-hari) ---")
rasio = {}
for nama, (est, akt) in PAKET.items():
    rasio[nama] = akt / est
    print("  " + nama.ljust(13) + str(est).rjust(4) + str(akt).rjust(5)
          + "  rasio " + koma(rasio[nama]))
total_est = sum(e for e, _ in PAKET.values())
total_akt = sum(a for _, a in PAKET.values())
print("  " + "total".ljust(13) + str(total_est).rjust(4)
      + str(total_akt).rjust(5) + "  rasio "
      + koma(total_akt / total_est))
print("  median rasio " + koma(statistics.median(rasio.values()))
      + "; terbesar: " + max(rasio, key=rasio.get)
      + " (" + koma(max(rasio.values())) + ")")

# ---------- 3. Register lessons learned ----------
PELAJARAN = [("baik", "demo mingguan ke klien mencegah salah paham", "", ""),
             ("perbaiki", "pengujian dimulai terlambat",
              "uji otomatis sejak sprint 1", "QA"),
             ("perbaiki", "backend meleset jauh dari estimasi",
              "pakai rasio historis saat estimasi", "PM"),
             ("perbaiki", "komunikasi tim kurang", "", ""),
             ("perbaiki", "server uji sering mati", "", "")]
print("")
print("--- 3. register lessons learned ---")
for jenis, isi, aksi, pemilik in PELAJARAN:
    status = ""
    if jenis == "perbaiki":
        status = "-> " + aksi + " (" + pemilik + ")" if aksi else "TANPA AKSI"
    print("  " + jenis.ljust(9) + isi)
    if status:
        print("  " + " " * 9 + status)
kosong = sum(1 for j, _, a, _ in PELAJARAN if j == "perbaiki" and not a)
print("  " + str(kosong) + " dari "
      + str(sum(1 for p in PELAJARAN if p[0] == "perbaiki"))
      + " butir 'perbaiki' belum punya aksi dan pemilik")

# ---------- 4. Laporan setelah BAST, masa garansi 30 hari ----------
GARANSI = 30
LAPORAN = [(5, "cacat", "total laporan salah saat filter kosong"),
           (12, "permintaan", "tambah kolom NIK di formulir"),
           (26, "cacat", "ekspor PDF gagal untuk nama ber-apostrof"),
           (41, "cacat", "login gagal setelah ganti kata sandi")]
print("")
print("--- 4. laporan setelah BAST (garansi " + str(GARANSI) + " hari) ---")
for hari, jenis, isi in LAPORAN:
    if jenis == "permintaan":
        tindak = "permintaan baru -> CR berbayar"
    elif hari <= GARANSI:
        tindak = "cacat, dalam garansi -> perbaiki"
    else:
        tindak = "cacat, lewat garansi -> kontrak pemeliharaan"
    print("  hari " + str(hari).rjust(2) + "  " + isi)
    print("           " + tindak)`
  },

  output: `--- 1. kesiapan penutupan ---
  [x] UAT ditandatangani, dengan catatan
  [ ] cacat kritis/tinggi terbuka = 0           WAJIB
  [ ] BAST ditandatangani                       WAJIB
  [x] kode, kredensial, dokumentasi diserahkan
  [ ] akses akun tim ke server klien dicabut    WAJIB
  [x] kontrak vendor (hosting uji) ditutup
  [ ] lessons learned didokumentasikan
  [x] arsip proyek disimpan
  belum bisa ditutup: 3 butir wajib tertunda

--- 2. estimasi vs aktual (orang-hari) ---
  analisis       10   11  rasio 1,10
  desain         12   11  rasio 0,92
  backend        30   40  rasio 1,33
  frontend       20   24  rasio 1,20
  pengujian      10   15  rasio 1,50
  serah terima    6    6  rasio 1,00
  total          88  107  rasio 1,22
  median rasio 1,15; terbesar: pengujian (1,50)

--- 3. register lessons learned ---
  baik     demo mingguan ke klien mencegah salah paham
  perbaiki pengujian dimulai terlambat
           -> uji otomatis sejak sprint 1 (QA)
  perbaiki backend meleset jauh dari estimasi
           -> pakai rasio historis saat estimasi (PM)
  perbaiki komunikasi tim kurang
           TANPA AKSI
  perbaiki server uji sering mati
           TANPA AKSI
  2 dari 4 butir 'perbaiki' belum punya aksi dan pemilik

--- 4. laporan setelah BAST (garansi 30 hari) ---
  hari  5  total laporan salah saat filter kosong
           cacat, dalam garansi -> perbaiki
  hari 12  tambah kolom NIK di formulir
           permintaan baru -> CR berbayar
  hari 26  ekspor PDF gagal untuk nama ber-apostrof
           cacat, dalam garansi -> perbaiki
  hari 41  login gagal setelah ganti kata sandi
           cacat, lewat garansi -> kontrak pemeliharaan`,

  proyek: [
    {
      nama: 'Sistem Informasi Laundry (proyek MPI kelompok)',
      isi: `Serah terima ditandai BAST pada 17 Juli, penutupan proyek pada 14 Agustus setelah garansi empat minggu, dan termin III baru diterima sesudahnya. Sebelas hasil kerja (SRS, SDD, aplikasi terpasang, kode sumber, skema basis data, manual instalasi dan pengguna, laporan uji, materi pelatihan, BAST, laporan akhir) dicatat statusnya satu per satu. Delapan cacat dari uji sistem diperbaiki, dan uji ulangnya lulus 77 dari 77 kasus.

Catatan pelajarannya ditulis berpasangan, misalnya: hampir semua commit langsung ke cabang utama dan paket V1 sempat berbeda dengan kode utama, maka ke depan satu cabang per modul dan setiap rilis diberi penanda versi. Atau: 8 cacat baru ditemukan saat uji sistem, maka skrip uji black-box dijalankan setiap kali satu modul selesai, tidak menunggu akhir pengembangan.

Laporan penutupannya juga menulis **sisa pekerjaan** apa adanya: pengujian baru dilakukan di SQLite dan Chrome, belum di MySQL produksi, peramban lain, dan koneksi 4G; pengiriman WhatsApp belum diuji dengan token asli; dan perbaikan masih berada di cabang lokal. Usulan berikutnya, yaitu pembayaran QRIS, ekspor Excel, dan dukungan beberapa cabang, ditandai di luar lingkup sehingga harus lewat permintaan perubahan atau perjanjian baru, bukan garansi.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap proyek selesai begitu aplikasi berjalan.',
      kenapa: 'Tanpa BAST, termin terakhir tidak cair dan tanggung jawab atas sistem tidak jelas berpindah ke siapa.',
      benar: 'Selesaikan semua butir wajib penutupan, termasuk BAST, sebelum tim dilepas.'
    },
    {
      salah: 'Lupa mencabut akses tim setelah serah terima.',
      kenapa: 'Akun pengembang di server klien yang tidak lagi dipakai jarang dipantau, sehingga mudah disalahgunakan bila kata sandinya bocor.',
      benar: 'Masukkan pencabutan akses sebagai butir wajib, dan minta klien mengganti kredensial yang pernah dibagikan ke tim.'
    },
    {
      salah: 'Hanya mencatat rasio estimasi total.',
      kenapa: 'Rasio total 1,22 menyembunyikan bahwa pengujian meleset 50% dan desain justru lebih cepat. Koreksi rata 22% untuk semua pekerjaan tetap salah sasaran.',
      benar: 'Simpan rasio per jenis pekerjaan, dan pakai untuk mengoreksi estimasi jenis pekerjaan yang sama.'
    },
    {
      salah: 'Menulis lessons learned berupa keluhan umum.',
      kenapa: 'Butir seperti "komunikasi kurang" tidak bisa ditindaklanjuti, jadi tidak mengubah apa pun di proyek berikutnya.',
      benar: 'Tulis apa yang terjadi, aksi konkret untuk mencegahnya, dan siapa pemiliknya.'
    },
    {
      salah: 'Memperbaiki semua laporan setelah BAST secara gratis.',
      kenapa: 'Permintaan fitur baru ikut terbungkus sebagai "perbaikan", sehingga tim bekerja tanpa bayaran dan masa garansi tidak pernah benar-benar berakhir.',
      benar: 'Pilah setiap laporan: cacat dalam garansi, cacat setelah garansi, atau permintaan baru, sesuai aturan di kontrak.'
    }
  ],

  analogi: `Bayangkan **pindah dari rumah kontrakan**.

Barang sudah diangkut, tetapi kontraknya belum benar-benar selesai. Kamu masih harus menyerahkan kunci, memeriksa meteran listrik bersama pemilik, dan mendapat tanda terima. Itulah **BAST**. Duplikat kunci yang masih dipegang teman juga harus diminta kembali. Itulah **pencabutan akses**.

Setelah pindah, kamu mencatat hal yang perlu diingat: "lain kali periksa tekanan air sebelum tanda tangan". Itu **lessons learned**, karena ada aksi yang jelas. "Rumahnya kurang nyaman" hanya keluhan.

Kalau seminggu kemudian pemilik menemukan keran yang kamu rusakkan, itu tanggunganmu (**garansi**). Kalau pemilik minta kamu sekalian mengecat ulang pagar, itu permintaan baru, bukan kewajibanmu.`,

  latihan: [
    'Sebutkan lima butir wajib sebelum proyek perangkat lunak bisa ditutup.',
    'Kenapa pencabutan akses tim termasuk butir wajib, bukan administratif?',
    'Hitung estimasi terkoreksi untuk backend 36 orang-hari dengan rasio historis di contoh kode.',
    'Ubah aktual pengujian menjadi 10 orang-hari. Berapa median rasio dan rasio total sekarang?',
    'Tulis ulang butir "server uji sering mati" menjadi lessons learned yang punya aksi dan pemilik.',
    'Ubah masa garansi menjadi 45 hari. Bagaimana pemilahan laporan di bagian 4 berubah?',
    'Buat daftar kesiapan penutupan untuk proyek kelompokmu, lalu tandai yang belum selesai.',
    'Hitung rasio estimasi per paket kerja proyek kelompokmu dan tulis tiga lessons learned yang bisa ditindaklanjuti.'
  ],
  kunci: [
    {
      petunjuk: 'Butir mana yang kalau belum ada membuat klien belum bisa menerima hasilnya, atau belum bisa merawatnya sendiri?',
      jawab: `1. **UAT ditandatangani**: klien sudah mencoba dan menyatakan hasilnya sesuai.
2. **Tidak ada cacat kritis atau tinggi yang masih terbuka.**
3. **BAST ditandatangani**: bukti resmi bahwa hasilnya diterima. Termin terakhir biasanya bergantung pada ini.
4. **Kode, kredensial, dan dokumentasi diserahkan**: tanpa ini klien tidak bisa merawat sistemnya.
5. **Akses tim ke sistem klien dicabut.**

Arsip dan catatan pelajaran juga penting, tetapi proyeknya masih bisa ditutup tanpa itu. Kelima butir di atas tidak.`
    },
    {
      petunjuk: 'Setelah proyek selesai, siapa yang tahu ada akun yang masih aktif? Siapa yang memantaunya?',
      jawab: `**Karena akun yang tertinggal adalah pintu yang tidak dijaga siapa pun.**

- **Tidak ada yang memperhatikannya.** Anggota tim yang akunnya dicuri enam bulan kemudian tidak akan sadar, karena ia tidak pernah lagi masuk ke sana.
- **Tanggung jawabnya kabur.** Kalau datanya bocor, akunmu ada di daftar yang punya akses. Mencabutnya juga **melindungi dirimu sendiri**.
- **Orangnya bisa berganti pekerjaan**, sedangkan aksesnya tetap.

**Yang perlu dicabut bukan hanya akun:** kunci SSH, token API, akses ke repositori dan panel hosting, keanggotaan grup, dan kata sandi bersama yang harus **diganti**.

Urutannya penting. Pastikan klien bisa masuk dengan akunnya sendiri dulu, baru cabut akun tim. Setelah itu minta klien memeriksa daftarnya.`
    },
    {
      petunjuk: 'Estimasi terkoreksi = estimasi baru × rasio historis untuk jenis pekerjaan itu.',
      jawab: `Rasio backend = 40 / 30 = 1,33.

36 × 1,33 = **48 orang-hari**

**Pakai rasio backend, bukan rasio total.** Dengan rasio total (1,22) hasilnya 43,8, dan itu mengabaikan hal yang justru sudah kamu ketahui: timmu selalu meremehkan backend.

Satu proyek masih data yang sangat sedikit. Sebutkan sebagai "48, berdasarkan satu proyek sebelumnya", dan perbarui rasionya setiap kali satu proyek selesai.`
    },
    {
      petunjuk: 'Hitung ulang satu rasio, urutkan keenamnya, ambil tengahnya. Rasio total = jumlah aktual / jumlah estimasi.',
      bahasa: 'python',
      kode: `import statistics
DATA = {"analisis": (10, 11), "desain": (12, 11), "backend": (30, 40), "frontend": (20, 24), "pengujian": (10, 10), "serah terima": (6, 6)}
rasio = {n: a / e for n, (e, a) in DATA.items()}
print("terurut:", [round(r, 2) for r in sorted(rasio.values())])
e, a = (sum(x) for x in zip(*DATA.values()))
print(f"median {statistics.median(rasio.values()):.2f}, total {a}/{e} = {a / e:.2f}")`,
      keluaran: `terurut: [0.92, 1.0, 1.0, 1.1, 1.2, 1.33]
median 1.05, total 102/88 = 1.16`,
      catatan: `**Median turun dari 1,15 ke 1,05, dan rasio total dari 1,22 ke 1,16.**

Mediannya hanya bergantung pada dua nilai tengah (1,00 dan 1,10). Rasio totalnya masih tinggi karena backend adalah paket terbesar, dan 10 hari kelebihannya ikut dihitung penuh.

Keduanya menjawab pertanyaan berbeda. Median: "paket kerja yang **biasa** meleset berapa?" Total: "proyeknya secara keseluruhan meleset berapa?"`
    },
    {
      petunjuk: 'Pelajaran yang berguna punya: apa yang terjadi, kenapa, apa yang diubah, siapa, dan mulai kapan.',
      jawab: `**Sebelum:** "server uji sering mati"

**Sesudah:**

| Bagian | Isi |
|---|---|
| Yang terjadi | server uji mati 6 kali dalam 8 pekan, dan setiap kali tim menunggu sekitar 2 jam |
| Penyebab | memorinya habis karena catatan log tidak pernah dihapus |
| Aksi | pasang penghapus log otomatis (simpan 7 hari) dan peringatan saat ruangnya tinggal 20% |
| Pemilik | Mahasiswa 2 |
| Berlaku mulai | pekan pertama proyek berikutnya, masuk ke daftar periksa pemasangan server |

**Yang membuatnya berguna:** proyek berikutnya bisa langsung mengerjakannya tanpa bertanya. Kalimat "server harus lebih stabil" tidak bisa dikerjakan siapa pun.

Angka 6 kali dan 2 jam juga penting. Angka itu yang meyakinkan orang bahwa setengah hari memasang peringatan memang sepadan.`
    },
    {
      petunjuk: 'Hanya laporan di hari ke-41 yang bisa berubah. Kenapa yang di hari ke-12 tidak?',
      jawab: `| Hari | Laporan | Garansi 30 hari | Garansi 45 hari |
|---|---|---|---|
| 5 | total salah saat filter kosong | perbaiki | perbaiki |
| 12 | tambah kolom NIK | CR berbayar | **tetap** CR berbayar |
| 26 | ekspor PDF gagal | perbaiki | perbaiki |
| 41 | login gagal setelah ganti sandi | kontrak pemeliharaan | **perbaiki, dalam garansi** |

Laporan di hari ke-12 tidak terpengaruh, karena itu **permintaan baru**, bukan cacat. Garansi sepanjang apa pun tidak membuat fitur baru menjadi gratis.

Yang perlu dipertegas di kontrak bukan hanya lamanya, tetapi juga **siapa yang memutuskan** sebuah laporan itu cacat atau permintaan. Pegangannya: apakah perilaku yang diminta tertulis di spesifikasi yang disetujui?`
    },
    {
      petunjuk: 'Salin daftarnya, ubah statusnya, lalu cetak hanya yang belum selesai.',
      bahasa: 'python',
      kode: `DAFTAR = [("uji pengguna ditandatangani", True, True), ("tidak ada cacat berat terbuka", True, True), ("serah terima ditandatangani", False, True),
          ("kode dan panduan diserahkan", True, True), ("kata sandi awal diganti pemilik baru", False, True), ("akses tim dicabut", False, True),
          ("pelatihan pengguna", True, False), ("catatan pelajaran", False, False), ("arsip diberi nama dan tanggal", False, False)]
for wajib in (True, False):
    isi = [(n, s) for n, s, w in DAFTAR if w == wajib]
    print("WAJIB" if wajib else "tambahan", f"{sum(s for _, s in isi)} dari {len(isi)} selesai")
    for n, s in isi:
        if not s:
            print("  [ ]", n)`,
      keluaran: `WAJIB 3 dari 6 selesai
  [ ] serah terima ditandatangani
  [ ] kata sandi awal diganti pemilik baru
  [ ] akses tim dicabut
tambahan 1 dari 3 selesai
  [ ] catatan pelajaran
  [ ] arsip diberi nama dan tanggal`,
      catatan: `**Untuk tugas kuliah**, "klien" bisa berarti dosen atau organisasi yang memakainya. Butir yang tetap berlaku: kodenya bisa dijalankan orang lain dari README, kata sandi contoh sudah diganti, data percobaan sudah dihapus, dan tidak ada nama asli di data contoh.

Kerjakan daftarnya sebelum hari pengumpulan. "Akses dicabut" dan "kata sandi diganti" adalah dua butir yang paling sering terlupa, karena programnya tetap berjalan tanpa itu.`
    },
    {
      petunjuk: 'Rasio = aktual / estimasi. Tulis pelajaran dari paket dengan rasio terbesar.',
      bahasa: 'python',
      kode: `PAKET = {"analisis": (12, 14), "rancangan data": (6, 5), "tampilan": (16, 27), "logika peminjaman": (24, 30), "pengujian": (12, 9), "laporan": (10, 19)}   # orang-jam
for n, (e, a) in sorted(PAKET.items(), key=lambda x: -x[1][1] / x[1][0]):
    print(f"{n:<18}{e:>3} -> {a:<3} rasio {a / e:.2f}  selisih {a - e:+d} jam")`,
      keluaran: `laporan            10 -> 19  rasio 1.90  selisih +9 jam
tampilan           16 -> 27  rasio 1.69  selisih +11 jam
logika peminjaman  24 -> 30  rasio 1.25  selisih +6 jam
analisis           12 -> 14  rasio 1.17  selisih +2 jam
rancangan data      6 -> 5   rasio 0.83  selisih -1 jam
pengujian          12 -> 9   rasio 0.75  selisih -3 jam`,
      catatan: `**Tiga pelajaran dari contoh ini:**

1. **Laporan hampir dua kali lipat** (1,90), karena ditulis di tiga hari terakhir dan gambarnya harus diambil ulang. *Aksi:* setiap fitur yang selesai langsung ditulis satu paragraf dan satu gambar. Pemilik: Mahasiswa 3.
2. **Tampilan 1,69**, karena rancangannya berubah setelah kodenya jadi. *Aksi:* rancangan harus disetujui sebelum ditulis kodenya. Pemilik: ketua.
3. **Pengujian 0,75 bukan kabar baik.** Waktunya kurang dari rencana karena dipotong, bukan karena cepat. *Aksi:* pengujian mendapat jadwal sendiri yang tidak boleh dipakai. Pemilik: Mahasiswa 4.

Yang ketiga menunjukkan bahwa rasio di bawah 1 juga perlu ditanyakan sebabnya.`
    }
  ]
});

TOPICS.push({
  id: 'mpi-pmbok',
  judul: 'Kerangka PMBOK: Kelompok Proses, Area Pengetahuan & Edisi',
  kategori: 'mpi',
  tag: ['PMBOK', 'PMI', 'kelompok proses', 'area pengetahuan', 'prinsip', 'domain kinerja', 'edisi PMBOK', 'tailoring'],
  ringkas: 'Peta besar manajemen proyek versi PMI: lima kelompok proses dan sepuluh area pengetahuan, perubahan dari edisi ke edisi, dan cara memakainya untuk memeriksa kelengkapan dokumen proyek.',

  fungsi: `**Memberi kerangka untuk memeriksa apakah ada bagian manajemen proyek yang terlewat.**

Terpakai di:

- **Dokumen master dan rencana manajemen proyek MPI** — banyak templat tugas disusun menurut area pengetahuan PMBOK
- **Membaca referensi lain** — buku dan slide memakai edisi yang berbeda, sehingga istilahnya bisa berbeda
- **Sertifikasi** seperti CAPM dan PMP dari PMI
- **Audit proyek** — matriks area × kelompok proses cepat memperlihatkan bagian yang kosong

Topik-topik MPI lain mengisi area-area di kerangka ini: lingkup, jadwal, biaya, risiko, sumber daya, komunikasi, pengadaan, dan penutupan.`,

  feynman: {
    inti: `PMBOK bukan resep masakan. Ia lebih mirip **daftar periksa dapur restoran**: bahan sudah dipesan? Kulkas dicek suhunya? Ada yang bertanggung jawab mencuci piring? Daftar itu tidak memberi tahu cara memasak rendang. Ia memastikan tidak ada urusan penting yang terlupa.

Edisi lamanya menyusun daftar itu dalam dua sumbu. **Lima kelompok proses** adalah urutan waktu: memulai, merencanakan, melaksanakan, memantau, menutup. **Sepuluh area pengetahuan** adalah jenis urusan: lingkup, jadwal, biaya, mutu, sumber daya, komunikasi, risiko, pengadaan, pemangku kepentingan, dan integrasi yang mengikat semuanya.

Cara memakainya yang paling berguna: ambil dokumen proyekmu, cocokkan dengan setiap proses, lalu lihat **kotak mana yang kosong**. Kotak kosong bukan selalu kesalahan. Proyek kecil boleh melewati sebuah proses, asalkan keputusan itu ditulis beserta alasannya.

Edisi terbaru bergeser dari proses ke prinsip dan domain kinerja, tetapi daftar periksa lama tetap berguna untuk mencari lubang.`,
    istilah: [
      { awam: 'daftar periksa dapur', teknis: 'PMBOK Guide (PMI)' },
      { awam: 'urutan waktu urusan', teknis: 'lima kelompok proses' },
      { awam: 'jenis urusan', teknis: 'sepuluh area pengetahuan' },
      { awam: 'urusan yang mengikat semuanya', teknis: 'manajemen integrasi' },
      { awam: 'kotak yang sengaja dikosongkan', teknis: 'tailoring (penyesuaian proses)' },
      { awam: 'pergeseran ke prinsip', teknis: 'PMBOK edisi ke-7: prinsip dan domain kinerja' }
    ],
    uji: [
      'Kenapa PMBOK disebut kumpulan praktik, bukan metodologi?',
      'Bagaimana PMBOK dipakai untuk memeriksa kelengkapan dokumen proyek?',
      'Kapan melewati sebuah proses PMBOK bisa dibenarkan?'
    ]
  },

  praktik: {
    tujuan: 'Kamu bisa menyebutkan lima kelompok proses dan sepuluh area pengetahuan, menjelaskan perubahan utama antar edisi, dan memetakan dokumen proyekmu untuk menemukan celah.',
    alat: ['Daftar dokumen proyek', 'Edisi PMBOK yang dipakai mata kuliah atau templat', 'Python 3 atau spreadsheet'],
    langkah: [
      { judul: 'Tentukan edisi yang dipakai',
        isi: `Tulis edisi PMBOK yang menjadi acuan di sampul atau pendahuluan dokumen. Dokumen berlabel edisi 5 tetap sah, asal edisinya disebut jelas dan istilahnya konsisten.` },
      { judul: 'Daftar semua dokumen proyek',
        isi: `Kumpulkan piagam, rencana, jadwal, anggaran, daftar risiko, laporan, log, dan kontrak yang sudah dibuat.` },
      { judul: 'Petakan ke area dan kelompok proses',
        isi: `Untuk setiap dokumen, tentukan area pengetahuannya (misalnya biaya) dan kelompok prosesnya (misalnya perencanaan).` },
      { judul: 'Samakan istilah antar edisi',
        isi: `Kalau sumbermu bercampur, terjemahkan istilah lama ke istilah baru, misalnya "waktu" menjadi "jadwal" dan "SDM" menjadi "sumber daya".` },
      { judul: 'Cari sel yang kosong',
        isi: `Area tanpa dokumen perencanaan, atau kelompok proses tanpa dokumen sama sekali, layak diperiksa. Belum tentu salah, karena PMBOK menganjurkan **tailoring**: menyesuaikan proses dengan ukuran dan sifat proyek.` },
      { judul: 'Putuskan secara sadar',
        isi: `Untuk setiap celah, putuskan apakah perlu dokumen baru, cukup satu bagian di rencana manajemen proyek, atau memang tidak relevan. Tulis alasannya.` }
    ],
    cek: [
      'Edisi PMBOK yang dipakai tertulis jelas',
      'Setiap dokumen sudah dipetakan ke area dan kelompok proses',
      'Istilah dari edisi berbeda sudah diseragamkan',
      'Setiap celah punya keputusan dan alasan'
    ]
  },

  judulLogicSyntax: 'Bedah Konsep — satu kerangka, beberapa edisi',

  konsep: `
**PMBOK Guide**

*A Guide to the Project Management Body of Knowledge* diterbitkan oleh **Project Management Institute (PMI)**. Ia bukan metodologi yang harus diikuti langkah demi langkah, melainkan kumpulan praktik yang umum diakui baik.

**Lima kelompok proses**

| Kelompok | Pertanyaan utama |
|---|---|
| Inisiasi | proyek apa, kenapa, dan siapa yang berkepentingan? |
| Perencanaan | bagaimana cara mencapainya? |
| Eksekusi | kerjakan sesuai rencana |
| Pemantauan & pengendalian | apakah berjalan sesuai rencana, dan apa yang harus diubah? |
| Penutupan | sudahkah diterima, diserahkan, dan dipelajari? |

Kelompok proses **bukan fase proyek**. Proyek yang punya beberapa fase bisa menjalani kelima kelompok proses di setiap fasenya.

**Sepuluh area pengetahuan**

Integrasi, lingkup, jadwal, biaya, mutu, sumber daya, komunikasi, risiko, pengadaan, dan pemangku kepentingan.

**Perubahan antar edisi**

| Edisi | Tahun | Perubahan utama |
|---|---|---|
| 5 | 2013 | lima kelompok proses × sepuluh area |
| 6 | 2017 | "waktu" menjadi "jadwal", "SDM" menjadi "sumber daya"; praktik agile mulai masuk; 49 proses |
| 7 | 2021 | sepuluh area digantikan **12 prinsip**; struktur berubah besar |
| 8 | 2025 | **6 prinsip** dan **7 domain kinerja**; penekanan pada penciptaan nilai |

Karena edisi 7 dan 8 tidak lagi disusun menurut kelompok proses dan area, banyak buku, slide, dan templat tugas masih memakai struktur edisi 5 atau 6. Keduanya tetap berguna sebagai daftar periksa, asal edisinya disebut.
`,

  logicSyntax: [
    {
      bahasa: 'python',
      kode: String.raw`# MEMBACA MATRIKS AREA x KELOMPOK PROSES
#
#                 Ini  Ren  Eks  Pan  Tut
# pengadaan         .    .    1    .    .   kontrak ada, rencana tidak
# komunikasi        .    .    .    .    .   tidak ada sama sekali
# (semua area)                          0   penutupan belum disiapkan
#
# sel kosong = pertanyaan, bukan otomatis kesalahan
`,
      penjelasan: `
Bagian 1 keluaran menerjemahkan dua label lama. Jadwal CPM berlabel area "waktu" dan matriks RACI berlabel "SDM", istilah edisi 5. Di edisi 6, keduanya menjadi **jadwal** dan **sumber daya**. Kalau satu dokumen memakai dua edisi sekaligus, pembaca bisa mengira ada dua area berbeda.

Bagian 2 memetakan dua belas dokumen. Perencanaan paling ramai, dengan enam dokumen. Integrasi punya dokumen di tiga kelompok proses, wajar karena integrasi mengikat semua area.

Bagian 3 menemukan celah. Empat area tidak punya dokumen perencanaan: **mutu**, **komunikasi**, **pengadaan**, dan **pemangku kepentingan**. Pengadaan punya kontrak, tetapi tidak ada rencana yang menjelaskan apa yang dibeli dan bagaimana vendor dipilih. Pemangku kepentingan sudah didaftar, tetapi tidak ada rencana cara melibatkan mereka. Dan kelompok **penutupan** tidak punya dokumen sama sekali, padahal BAST, pencabutan akses, dan lessons learned semuanya perlu disiapkan.

Tidak semua celah harus diisi dokumen baru. Untuk proyek kelompok kecil, rencana mutu dan komunikasi bisa cukup sebagai satu bagian di rencana manajemen proyek. Yang penting celahnya diputuskan secara sadar, bukan terlewat.
`
    }
  ],

  kode: {
    python: String.raw`# Kerangka PMBOK: memetakan dokumen proyek ke area pengetahuan x
# kelompok proses, menerjemahkan label edisi 5 ke edisi 6, dan
# mencari celah -- Python murni. Dokumen proyek REKAAN.

KELOMPOK = ["Ini", "Ren", "Eks", "Pan", "Tut"]   # 5 kelompok proses
NAMA_KELOMPOK = ["inisiasi", "perencanaan", "eksekusi",
                 "pemantauan & pengendalian", "penutupan"]
AREA = ["integrasi", "lingkup", "jadwal", "biaya", "mutu", "sumber daya",
        "komunikasi", "risiko", "pengadaan", "pemangku kepentingan"]
GANTI_NAMA = {"waktu": "jadwal", "SDM": "sumber daya"}   # edisi 5 -> 6

# dokumen proyek kelompok, dilabeli dengan istilah PMBOK edisi 5
DOKUMEN = [("piagam proyek", "integrasi", "Ini"),
           ("daftar pemangku kepentingan", "pemangku kepentingan", "Ini"),
           ("rencana manajemen proyek", "integrasi", "Ren"),
           ("WBS dan kamus WBS", "lingkup", "Ren"),
           ("jadwal CPM dan Gantt", "waktu", "Ren"),
           ("RAB dan cost baseline", "biaya", "Ren"),
           ("matriks RACI", "SDM", "Ren"),
           ("daftar risiko", "risiko", "Ren"),
           ("kontrak vendor hosting", "pengadaan", "Eks"),
           ("laporan status mingguan", "integrasi", "Pan"),
           ("log perubahan", "integrasi", "Pan"),
           ("laporan earned value", "biaya", "Pan")]

# ---------- 1. Terjemahkan label edisi 5 ----------
print("--- 1. label edisi 5 yang berganti nama di edisi 6 ---")
peta = {}
for nama, area, kel in DOKUMEN:
    if area in GANTI_NAMA:
        print("  " + nama.ljust(22) + area.ljust(7) + "-> " + GANTI_NAMA[area])
        area = GANTI_NAMA[area]
    peta.setdefault(area, {}).setdefault(kel, []).append(nama)

# ---------- 2. Matriks area x kelompok proses ----------
print("")
print("--- 2. jumlah dokumen: area pengetahuan x kelompok proses ---")
print("  " + "area".ljust(22) + "".join(k.rjust(5) for k in KELOMPOK))
for a in AREA:
    sel = ""
    for k in KELOMPOK:
        n = len(peta.get(a, {}).get(k, []))
        sel += (str(n) if n else ".").rjust(5)
    print("  " + a.ljust(22) + sel)
print("  Ini=inisiasi Ren=perencanaan Eks=eksekusi")
print("  Pan=pemantauan & pengendalian Tut=penutupan")

# ---------- 3. Celah ----------
print("")
print("--- 3. celah ---")
tanpa_rencana = [a for a in AREA if not peta.get(a, {}).get("Ren")]
print("  area tanpa dokumen perencanaan (" + str(len(tanpa_rencana)) + "):")
print("    " + ", ".join(tanpa_rencana))
for k, nk in zip(KELOMPOK, NAMA_KELOMPOK):
    n = sum(len(peta.get(a, {}).get(k, [])) for a in AREA)
    print("  " + nk.ljust(27) + str(n).rjust(2) + " dokumen"
          + ("  <- kosong" if n == 0 else ""))`
  },

  output: `--- 1. label edisi 5 yang berganti nama di edisi 6 ---
  jadwal CPM dan Gantt  waktu  -> jadwal
  matriks RACI          SDM    -> sumber daya

--- 2. jumlah dokumen: area pengetahuan x kelompok proses ---
  area                    Ini  Ren  Eks  Pan  Tut
  integrasi                 1    1    .    2    .
  lingkup                   .    1    .    .    .
  jadwal                    .    1    .    .    .
  biaya                     .    1    .    1    .
  mutu                      .    .    .    .    .
  sumber daya               .    1    .    .    .
  komunikasi                .    .    .    .    .
  risiko                    .    1    .    .    .
  pengadaan                 .    .    1    .    .
  pemangku kepentingan      1    .    .    .    .
  Ini=inisiasi Ren=perencanaan Eks=eksekusi
  Pan=pemantauan & pengendalian Tut=penutupan

--- 3. celah ---
  area tanpa dokumen perencanaan (4):
    mutu, komunikasi, pengadaan, pemangku kepentingan
  inisiasi                    2 dokumen
  perencanaan                 6 dokumen
  eksekusi                    1 dokumen
  pemantauan & pengendalian   3 dokumen
  penutupan                   0 dokumen  <- kosong`,

  proyek: [
    {
      nama: 'Sistem Informasi Laundry (proyek MPI kelompok)',
      isi: `Dokumen master proyek ini (47 halaman) disusun per area pengetahuan PMBOK **edisi ke-5**, dan setiap bab dibuka dengan tabel tiga kolom: proses PMBOK, penerapannya di proyek, dan bukti beserta letaknya (misalnya "Proposal 4.2 hal. 9"). Bab jadwal, contohnya, menurunkan ketujuh proses dari merencanakan manajemen jadwal sampai mengendalikan jadwal, masing-masing dengan dokumen yang bisa dibuka.

Tabel itu juga membuat **kotak yang sengaja dikosongkan** terlihat jujur. Proses mengembangkan piagam proyek ditulis "tidak dibuat piagam terpisah", karena proposal dan perjanjian sudah memuat tujuan, penanggung jawab, nilai, dan persetujuan. Analisis risiko kuantitatif ditulis "tidak dihitung per risiko", dengan cadangan ditetapkan 10% dari biaya langsung.

Lampirannya memuat padanan istilah edisi ke-5 dan ke-6, karena beberapa proses berpindah area. Contohnya, estimasi sumber daya aktivitas di edisi ke-5 termasuk area waktu, sedangkan di edisi ke-6 pindah ke area sumber daya. Kerangka lain dipakai di bagian yang lebih tepat: COBIT 2019 untuk tata kelola risiko, dan Waterfall dengan rilis bertahap untuk siklus pengembangannya.`
    }
  ],

  kesalahanUmum: [
    {
      salah: 'Menganggap kelompok proses sama dengan fase proyek.',
      kenapa: 'Kelompok proses bisa berulang di setiap fase. Fase desain pun punya inisiasi, perencanaan, eksekusi, pemantauan, dan penutupannya sendiri.',
      benar: 'Pakai fase untuk membagi pekerjaan proyek, dan kelompok proses untuk jenis kegiatan manajemen di dalam setiap fase.'
    },
    {
      salah: 'Mencampur istilah dari beberapa edisi dalam satu dokumen.',
      kenapa: 'Pembaca bisa mengira "manajemen waktu" dan "manajemen jadwal" adalah dua hal berbeda, padahal itu area yang sama dengan nama lama dan baru.',
      benar: 'Pilih satu edisi, tulis di dokumen, dan seragamkan istilahnya.'
    },
    {
      salah: 'Menganggap PMBOK edisi lama sudah tidak boleh dipakai.',
      kenapa: 'Struktur kelompok proses dan area pengetahuan tetap berguna sebagai daftar periksa, dan banyak templat tugas masih memakainya.',
      benar: 'Pakai edisi yang diminta mata kuliah atau organisasi, sebutkan edisinya, dan ketahui perubahan utamanya di edisi yang lebih baru.'
    },
    {
      salah: 'Membuat dokumen untuk setiap sel matriks.',
      kenapa: 'Proyek kecil akan tenggelam dalam dokumen yang tidak pernah dibaca. PMBOK sendiri menganjurkan menyesuaikan proses dengan proyeknya.',
      benar: 'Periksa setiap sel kosong, lalu putuskan: dokumen tersendiri, bagian dari rencana manajemen proyek, atau tidak relevan.'
    },
    {
      salah: 'Mengutip jumlah proses atau nama domain tanpa menyebut edisi.',
      kenapa: 'Jumlah proses, prinsip, dan domain berbeda antar edisi, sehingga angka tanpa edisi bisa salah.',
      benar: 'Selalu tulis edisinya, misalnya "49 proses (PMBOK edisi 6)".'
    }
  ],

  analogi: `Bayangkan **daftar periksa persiapan pendakian gunung**.

**Area pengetahuan** seperti kategori perlengkapan: logistik, pakaian, navigasi, kesehatan, izin. **Kelompok proses** seperti tahap kegiatannya: merencanakan rute, berangkat, memantau cuaca dan kondisi tim selama mendaki, lalu turun dan melapor. Setiap kategori perlengkapan perlu dipikirkan di setiap tahap.

Kalau kategori "kesehatan" kosong di tahap perencanaan, itu pertanyaan penting, walaupun belum tentu kesalahan. Untuk jalan santai ke bukit dekat rumah, kotak P3K kecil mungkin cukup. Itulah **tailoring**.

**Edisi** seperti versi daftar periksa yang diperbarui organisasi pendaki. Versi baru mengganti nama beberapa kategori dan menambahkan prinsip umum. Versi lama masih bisa dipakai, asal semua anggota tim memakai versi yang sama.`,

  latihan: [
    'Sebutkan lima kelompok proses dan sepuluh area pengetahuan PMBOK.',
    'Jelaskan kenapa kelompok proses bukan fase proyek.',
    'Area apa saja yang berganti nama di edisi 6? Apa nama lamanya?',
    'Apa perubahan struktur terbesar dari edisi 6 ke edisi 7?',
    'Tambahkan dokumen "rencana komunikasi" dan "laporan akhir proyek" ke contoh kode. Celah apa yang tersisa?',
    'Untuk proyek kelompok tiga orang, celah mana di bagian 3 yang menurutmu cukup diisi satu bagian di rencana manajemen proyek? Jelaskan.',
    'Petakan dokumen proyek kelompokmu ke matriks area × kelompok proses.',
    'Periksa edisi PMBOK yang dipakai templat tugas MPI-mu, lalu cari istilah yang berbeda dengan edisi 6.'
  ],
  kunci: [
    {
      petunjuk: 'Lima kata kerja dari awal sampai akhir. Sepuluh area: satu yang menyatukan, lalu sembilan hal yang dikelola.',
      jawab: `**Lima kelompok proses:** inisiasi, perencanaan, eksekusi, pemantauan dan pengendalian, penutupan.

**Sepuluh area pengetahuan:** integrasi, lingkup, jadwal, biaya, mutu, sumber daya, komunikasi, risiko, pengadaan, dan pemangku kepentingan.

Dua sumbu ini membentuk tabel. Setiap proses di edisi 6 menempati satu sel, misalnya "mengidentifikasi risiko" ada di risiko × perencanaan.`
    },
    {
      petunjuk: 'Bisakah dua kelompok proses berjalan pada hari yang sama?',
      jawab: `**Fase** adalah potongan waktu yang berurutan: perancangan, lalu pembuatan, lalu pengujian. **Kelompok proses** adalah jenis pekerjaan manajemennya.

- **Berjalan bersamaan.** Pemantauan berlangsung sejak hari pertama sampai hari terakhir, bersamaan dengan perencanaan dan eksekusi.
- **Berulang.** Setiap fase bisa menjalani kelimanya: fase perancangan punya inisiasi, rencana, pelaksanaan, pemantauan, dan penutupannya sendiri. Di Scrum, satu sprint pun bisa dilihat seperti itu.
- **Bolak-balik.** Kalau pemantauan menemukan masalah, kamu kembali ke perencanaan.

Membacanya sebagai fase membuat orang berhenti merencanakan setelah "fase perencanaan" lewat. Itulah kesalahan yang ingin dihindari.`
    },
    {
      petunjuk: 'Dua area. Lihat juga kenapa namanya diganti.',
      jawab: `| Edisi 5 | Edisi 6 | Kenapa |
|---|---|---|
| Manajemen **waktu** | Manajemen **jadwal** | waktunya sendiri tidak bisa dikelola, yang dikelola adalah jadwalnya |
| Manajemen **sumber daya manusia** | Manajemen **sumber daya** | mencakup alat, bahan, dan tempat, bukan hanya orang |

Delapan area lainnya tetap. Kalau tugasmu memakai istilah "manajemen waktu proyek", kemungkinan besar templatnya mengikuti edisi 5 atau yang lebih lama.`
    },
    {
      petunjuk: 'Yang tadinya disusun menurut proses, sekarang disusun menurut apa?',
      jawab: `**Dari proses ke prinsip.** Edisi 6 disusun sebagai 49 proses di dalam 10 area × 5 kelompok. Edisi 7 menggantinya dengan **12 prinsip** dan **8 domain kinerja**.

Bedanya terasa saat dipakai:

- Edisi 6 menjawab "**langkah apa** yang harus dilakukan, dengan masukan dan keluaran apa?"
- Edisi 7 menjawab "**hal apa** yang harus dijaga supaya proyeknya memberi hasil?"

**Alasannya:** daftar proses yang rinci cocok untuk proyek berurutan, dan sulit diterapkan pada proyek agile. Prinsip berlaku untuk keduanya.

Proses di edisi 6 tidak menjadi salah. Banyak organisasi masih memakainya sebagai daftar periksa.`
    },
    {
      petunjuk: 'Tentukan dulu area dan kelompoknya: rencana komunikasi ada di komunikasi × perencanaan. Laporan akhir?',
      bahasa: 'python',
      kode: `AREA = ["integrasi", "lingkup", "jadwal", "biaya", "mutu", "sumber daya", "komunikasi", "risiko", "pengadaan", "pemangku kepentingan"]
DOKUMEN = {"piagam": ("integrasi", "Ini"), "daftar pemangku": ("pemangku kepentingan", "Ini"), "rencana manajemen proyek": ("integrasi", "Ren"), "WBS": ("lingkup", "Ren"),
           "jadwal": ("jadwal", "Ren"), "RAB": ("biaya", "Ren"), "RACI": ("sumber daya", "Ren"), "daftar risiko": ("risiko", "Ren"), "kontrak hosting": ("pengadaan", "Eks"),
           "laporan mingguan": ("integrasi", "Pan"), "log perubahan": ("integrasi", "Pan"), "earned value": ("biaya", "Pan")}
def celah(d):
    ada = set(d.values())
    print("  tanpa rencana:", ", ".join(a for a in AREA if (a, "Ren") not in ada))
    print("  kelompok kosong:", ", ".join(k for k in ("Ini", "Ren", "Eks", "Pan", "Tut") if k not in {x for _, x in ada}) or "tidak ada")
print("sebelum"); celah(DOKUMEN)
DOKUMEN.update({"rencana komunikasi": ("komunikasi", "Ren"), "laporan akhir proyek": ("integrasi", "Tut")})
print("sesudah"); celah(DOKUMEN)`,
      keluaran: `sebelum
  tanpa rencana: mutu, komunikasi, pengadaan, pemangku kepentingan
  kelompok kosong: Tut
sesudah
  tanpa rencana: mutu, pengadaan, pemangku kepentingan
  kelompok kosong: tidak ada`,
      catatan: `Tersisa **tiga area** tanpa dokumen perencanaan: mutu, pengadaan, dan pemangku kepentingan. Kelompok penutupannya sudah terisi.

Pemeriksaan ini hanya menghitung **ada atau tidak**. Laporan akhir yang isinya satu paragraf pun dianggap mengisi celahnya.`
    },
    {
      petunjuk: 'Untuk setiap celah, tanyakan: kalau tidak ditulis, apa yang salah? Lalu: berapa panjang tulisannya?',
      jawab: `**Ketiganya cukup satu bagian** di rencana manajemen proyek, tidak perlu dokumen sendiri:

| Celah | Isinya untuk tim tiga orang |
|---|---|
| **Mutu** | lima baris: setiap kode ditinjau satu orang lain, kasus uji wajib untuk logika utama, kapan dianggap selesai |
| **Komunikasi** | satu tabel kecil: grup untuk harian, repositori untuk keputusan, Jumat untuk laporan ke dosen |
| **Pemangku kepentingan** | tambahkan kolom "cara melibatkan" di daftar yang sudah ada |

**Pengadaan** hanya perlu satu kalimat kalau yang dibeli cuma domain dan hosting: siapa yang membayar, dan atas nama siapa akunnya.

**Kenapa tidak dokumen terpisah:** dokumen yang tidak pernah dibuka lagi hanya menambah pekerjaan. PMBOK sendiri menyebut penyesuaian dengan ukuran proyek (*tailoring*) sebagai bagian dari praktik yang baik.

**Yang tetap perlu dokumen sendiri** walaupun timnya kecil adalah WBS, jadwal, dan daftar risiko, karena ketiganya diperbarui terus.`
    },
    {
      petunjuk: 'Tulis semua dokumen yang sudah kamu punya, lalu tanyakan untuk masing-masing: mengelola apa, dan di kegiatan apa?',
      jawab: `**Contoh pemetaan** untuk proyek aplikasi peminjaman ruang:

| Area | Inisiasi | Perencanaan | Eksekusi | Pemantauan | Penutupan |
|---|---|---|---|---|---|
| Integrasi | proposal | rencana proyek | | catatan bimbingan | laporan akhir |
| Lingkup | | SRS, WBS | | daftar perubahan | |
| Jadwal | | Gantt | | Gantt yang diperbarui | |
| Biaya | | RAB satu halaman | | | |
| Mutu | | | peninjauan kode | hasil uji | |
| Sumber daya | | pembagian tugas | | | |
| Komunikasi | | | grup, notulen | | |
| Risiko | | daftar risiko | | | |
| Pengadaan | | | bukti beli domain | | |
| Pemangku | hasil wawancara | | | uji pengguna | berita acara |

**Yang terbaca:** daftar risikonya hanya dibuat sekali dan tidak pernah dipantau. Ini celah yang paling umum. Obatnya murah: tambahkan 5 menit "risiko apa yang berubah?" di setiap pertemuan.

Kalau satu dokumen cocok di dua sel, pilih tempat ia paling sering dipakai.`
    },
    {
      petunjuk: 'Buka daftar isi templatnya. Apakah ada "manajemen waktu"? Atau "prinsip" dan "domain kinerja"?',
      jawab: `**Cara mengenali edisinya dari istilahnya:**

| Yang tertulis | Edisi |
|---|---|
| manajemen waktu proyek, manajemen SDM proyek | 5 atau lebih lama |
| manajemen jadwal, manajemen sumber daya, 49 proses | 6 |
| 12 prinsip, 8 domain kinerja | 7 |
| 6 prinsip, 7 domain kinerja | 8 |

**Istilah lain yang sering berbeda dari edisi 6** di templat lama:

- "manajemen waktu" menjadi **manajemen jadwal**
- "SDM" menjadi **sumber daya**
- "control communications" menjadi **monitor communications**, dan "control risks" menjadi **monitor risks**

**Yang ditulis di laporan:** "Dokumen ini mengikuti struktur PMBOK Guide edisi ke-6 (PMI, 2017)." Satu kalimat itu sudah menghilangkan kebingungannya. Kalau templat dari dosenmu memakai edisi 5, ikuti templatnya, dan sebutkan edisinya.`
    }
  ]
});

TOPICS.push({
  id: 'mpi-manajemen-pengetahuan',
  judul: 'Manajemen Pengetahuan dalam Proyek',
  kategori: 'mpi',
  tag: [
    'manajemen pengetahuan',
    'knowledge management',
    'tacit',
    'explicit',
    'SECI',
    'lessons learned',
    'bus factor',
    'dokumentasi',
    'serah terima'
  ],
  ringkas: 'Menjaga supaya pengetahuan tim tidak ikut pergi bersama orangnya.',
  fungsi: `**Proyek jarang gagal karena tidak ada yang tahu jawabannya. Lebih sering karena yang tahu sedang tidak ada.**

Terpakai di:

- **Tugas kelompok** — satu orang sakit, pekerjaannya tetap bisa dilanjutkan
- **Serah terima proyek** — ke klien atau ke angkatan berikutnya
- **Orang baru di tim** — produktif dalam hitungan hari
- **PMBOK** — *manage project knowledge* adalah salah satu prosesnya di edisi keenam`,
  feynman: {
    inti: `Nenekmu membuat rendang yang tidak ada tandingannya. Kamu minta resepnya, dan ia menjawab: "Garamnya secukupnya, dimasak sampai pas."

Pengetahuan itu ada di tangan dan lidahnya. Kalau tidak dipindahkan, ia akan hilang.

Cara memindahkannya: **memasak bersama** nenek. Lalu kamu **menulis** takarannya. Lalu resep itu kamu **gabungkan** dengan resep keluarga lain. Dan setelah kamu memasaknya dua puluh kali, tanganmu sendiri sudah **hafal**.

Empat langkah itu punya nama, dan urutannya berputar terus.`,
    istilah: [
      {
        awam: 'yang ada di tangan nenek',
        teknis: 'pengetahuan tacit'
      },
      {
        awam: 'resep tertulis',
        teknis: 'pengetahuan eksplisit'
      },
      {
        awam: 'memasak bersama',
        teknis: 'sosialisasi'
      },
      {
        awam: 'menuliskan takarannya',
        teknis: 'eksternalisasi'
      },
      {
        awam: 'menggabungkan resep',
        teknis: 'kombinasi'
      },
      {
        awam: 'tangan menjadi hafal',
        teknis: 'internalisasi'
      }
    ],
    uji: [
      'Kenapa dokumen yang lengkap belum tentu memindahkan pengetahuan?',
      'Berapa orang yang boleh menghilang sebelum proyekmu berhenti?',
      'Kenapa catatan pelajaran sebaiknya ditulis di tengah proyek, bukan di akhir?'
    ]
  },
  praktik: {
    tujuan: 'Kamu bisa menemukan pengetahuan yang hanya dimiliki satu orang, lalu memindahkannya sebelum menjadi masalah.',
    alat: [
      'Daftar bagian proyek kelompokmu',
      'Papan tugas atau dokumen bersama'
    ],
    langkah: [
      {
        judul: 'Daftar pengetahuan pentingnya',
        isi: 'Cara memasang, alur data, kenapa memilih teknologi ini, akun siapa yang dipakai.'
      },
      {
        judul: 'Tulis siapa yang tahu',
        isi: 'Satu baris satu topik.'
      },
      {
        judul: 'Tandai yang hanya satu orang',
        isi: 'Itu risiko terbesar.'
      },
      {
        judul: 'Pindahkan',
        isi: 'Kerjakan berdua, lalu orang keduanya yang menulis dokumennya.'
      },
      {
        judul: 'Uji',
        isi: 'Minta orang ketiga mengikuti dokumen itu tanpa bantuan.'
      }
    ],
    cek: [
      'Tidak ada topik penting yang hanya dikuasai satu orang',
      'Orang ketiga berhasil tanpa bertanya'
    ]
  },
  judulLogicSyntax: 'Bedah Kode — kenapa begitu',
  konsep: `**Data, informasi, pengetahuan**

- **Data**: server mati pukul 02.14
- **Informasi**: server mati setiap Minggu dini hari
- **Pengetahuan**: itu jadwal pencadangan, dan solusinya menggeser jamnya

**Tacit dan eksplisit**

| | Tacit | Eksplisit |
|---|---|---|
| Letaknya | di kepala dan kebiasaan | di dokumen, kode, diagram |
| Contoh | firasat bahwa modul itu rawan | daftar cacat modul itu |
| Cara memindahkan | bekerja bersama, bercerita | dibaca, dicari |

**Model SECI** (Nonaka dan Takeuchi)

| Proses | Dari → ke | Dalam proyek TI |
|---|---|---|
| Sosialisasi | tacit → tacit | pair programming, ikut memantau |
| Eksternalisasi | tacit → eksplisit | menulis catatan keputusan |
| Kombinasi | eksplisit → eksplisit | menyatukan catatan menjadi panduan |
| Internalisasi | eksplisit → tacit | mengikuti panduan sampai terbiasa |

**Alat yang ringan**

- **Catatan keputusan (ADR)**: satu halaman berisi keadaan, pilihan yang diambil, alternatifnya, dan akibatnya
- **Runbook**: langkah menangani satu kejadian
- **Lessons learned**: apa yang terjadi, penyebabnya, dan apa yang diubah
- **README**: memasang proyek dari nol

**Bus factor** adalah jumlah paling sedikit orang yang kalau berhalangan membuat proyek berhenti. Nilai 1 adalah tanda bahaya.

**Kenapa sering gagal**

- menulis dianggap pekerjaan tambahan yang tidak dihargai
- dokumennya ada, tetapi tidak bisa ditemukan
- isinya sudah usang, lalu tidak ada yang percaya lagi
- orang takut menulis kesalahannya

Yang terakhir paling sulit. Tim hanya mau mencatat kegagalan kalau catatannya dipakai untuk **memperbaiki cara kerja**, bukan mencari siapa yang salah.`,
  logicSyntax: [
    {
      bahasa: 'python',
      kode: `TAHU = {"pasang server": {"A"}, "skema basis data": {"A", "B"}, "alur pembayaran": {"C"}, "tampilan": {"B", "C", "D"}}
for topik, orang in sorted(TAHU.items(), key=lambda x: len(x[1])):
    print(f"{topik:<18}{len(orang)} orang {'<- pindahkan sekarang' if len(orang) == 1 else ''}")`,
      penjelasan: `Tabel sesederhana ini sering mengejutkan tim yang merasa "semua sudah tahu semuanya".

Isi dengan jujur. Ukurannya bukan "pernah melihat", tetapi "bisa mengerjakannya sendiri malam ini".`
    },
    {
      bahasa: 'python',
      kode: `def cukup(adr):
    wajib = {"keadaan", "keputusan", "alternatif", "akibat"}
    return sorted(wajib - {k for k, v in adr.items() if v.strip()})

print("kurang:", cukup({"keputusan": "Pakai SQLite"}))
print("kurang:", cukup({"keadaan": "Satu pengguna, tanpa server", "keputusan": "Pakai SQLite",
                       "alternatif": "MySQL: perlu dipasang di tiap komputer", "akibat": "Harus pindah kalau penggunanya bertambah"}))`,
      penjelasan: '"Pakai SQLite" saja tidak berguna enam bulan kemudian. Orang bisa melihatnya di kode. Yang tidak terlihat di kode adalah **kenapa**, dan apa saja yang sudah dipertimbangkan.'
    }
  ],
  kode: {
    python: String.raw`from itertools import combinations

TAHU = {
    "pasang server": {"A"}, "skema basis data": {"A", "B"}, "alur pembayaran": {"C"},
    "tampilan": {"B", "C", "D"}, "laporan": {"A", "D"}, "uji otomatis": {"B"},
}
PENTING = {"pasang server": 5, "skema basis data": 5, "alur pembayaran": 5, "tampilan": 2, "laporan": 3, "uji otomatis": 3}
ORANG = sorted(set().union(*TAHU.values()))

def hilang(pergi): return [t for t, o in TAHU.items() if o <= set(pergi)]

def bus_factor(batas=5):
    for n in range(1, len(ORANG) + 1):
        for p in combinations(ORANG, n):
            if any(PENTING[t] >= batas for t in hilang(p)): return n, p
print("Kalau satu orang berhalangan")
for o in ORANG: print(f"  {o}: hilang {', '.join(hilang([o])) or 'tidak ada'}")
print("bus factor untuk topik penting:", bus_factor())

print("\nRencana pemindahan, yang paling penting lebih dulu")
beban = {o: 0 for o in ORANG}
for t in sorted((t for t in TAHU if len(TAHU[t]) == 1), key=lambda t: -PENTING[t]):
    murid = min((o for o in ORANG if o not in TAHU[t]), key=lambda o: (beban[o], o))
    guru = next(iter(TAHU[t]))
    beban[murid] += 1
    TAHU[t].add(murid)
    print(f"  {t}: {guru} mengajari {murid}, lalu {murid} menulis dokumennya")
print("bus factor sesudahnya:", bus_factor())`
  },
  output: `Kalau satu orang berhalangan
  A: hilang pasang server
  B: hilang uji otomatis
  C: hilang alur pembayaran
  D: hilang tidak ada
bus factor untuk topik penting: (1, ('A',))

Rencana pemindahan, yang paling penting lebih dulu
  pasang server: A mengajari B, lalu B menulis dokumennya
  alur pembayaran: C mengajari A, lalu A menulis dokumennya
  uji otomatis: B mengajari C, lalu C menulis dokumennya
bus factor sesudahnya: (2, ('A', 'B'))`,
  proyek: [
    {
      nama: 'Kenapa muridnya yang menulis (percobaan untuk catatan ini)',
      isi: `Tim rekaan di contoh kode punya empat orang. Bus factor-nya **1**: kalau A saja berhalangan, tidak ada yang bisa memasang server. Setelah tiga kali pemindahan, angkanya menjadi **2**.

Perhatikan rencananya: yang menulis dokumen adalah orang yang **baru belajar**. Orang yang sudah ahli melompati langkah yang baginya terlalu jelas, seperti nenek yang bilang "secukupnya". Orang baru justru mencatat hal-hal yang membuatnya bingung, dan itulah yang akan membingungkan pembaca berikutnya.`
    }
  ],
  kesalahanUmum: [
    {
      salah: 'Menulis semua dokumentasi di minggu terakhir.',
      kenapa: 'Alasan keputusannya sudah terlupa, dan orangnya sudah lelah.',
      benar: 'Tulis catatan keputusan pada hari keputusannya dibuat.'
    },
    {
      salah: 'Menganggap dokumen selesai begitu ditulis.',
      kenapa: 'Belum ada yang membuktikan bahwa dokumen itu bisa diikuti.',
      benar: 'Minta orang lain mencobanya dari nol.'
    },
    {
      salah: 'Menyimpan pengetahuan di grup obrolan.',
      kenapa: 'Tertimbun dalam beberapa hari dan tidak bisa dicari orang baru.',
      benar: 'Pindahkan jawabannya ke dokumen bersama, lalu kirim tautannya ke grup.'
    }
  ],
  analogi: `Peta harta karun.

Kalau hanya satu orang yang hafal jalannya, harta itu hilang bersama orangnya. Menggambar petanya sudah bagus. Tetapi peta yang tidak pernah dicoba orang lain mungkin melupakan satu belokan, dan pembuatnya tidak akan pernah sadar.`,
  latihan: [
    'Golongkan menjadi tacit atau eksplisit: diagram ERD, firasat bahwa kueri itu akan lambat, README, cara menenangkan klien yang marah.',
    'Buat tabel "siapa tahu apa" untuk satu tugas kelompokmu, lalu tentukan bus factor-nya.',
    'Tulis satu catatan keputusan untuk pilihan teknologi di tugasmu, lengkap dengan alternatifnya.',
    'Beri satu contoh dari kuliahmu untuk setiap proses SECI.',
    'Sebuah tim punya 200 halaman wiki, tetapi semua orang tetap bertanya di grup. Sebutkan tiga kemungkinan penyebab dan cara memeriksanya.'
  ],
  kunci: [
    {
      petunjuk: 'Bisakah orang lain mempelajarinya hanya dengan membaca?',
      jawab: `| Contoh | Jenis | Alasannya |
|---|---|---|
| Diagram ERD | eksplisit | sudah tergambar, bisa dibaca siapa saja |
| Firasat bahwa kueri itu akan lambat | **tacit** | datang dari pengalaman, orangnya pun sulit menjelaskan |
| README | eksplisit | tertulis langkah demi langkah |
| Cara menenangkan klien yang marah | **tacit** | nada dan waktunya tidak bisa ditulis lengkap |

Yang tacit bisa **sebagian** ditulis. Firasat tentang kueri tadi bisa menjadi: "hati-hati dengan \`LIKE '%kata%'\` di tabel yang barisnya jutaan". Yang tertulis itu berguna, tetapi tidak menggantikan pengalaman orangnya.

Karena itu dua cara dipakai bersama: tulis yang bisa ditulis, dan duduk berdampingan untuk sisanya.`
    },
    {
      petunjuk: 'Bus factor = jumlah paling sedikit orang yang kalau pergi membuat satu topik penting tidak dikuasai siapa pun.',
      bahasa: 'python',
      kode: `from itertools import combinations
TAHU = {"masuk dan peran": {"Mhs 1"}, "logika peminjaman": {"Mhs 1", "Mhs 2"}, "tampilan": {"Mhs 3"}, "pasang ke peladen": {"Mhs 1"}, "laporan": {"Mhs 2", "Mhs 3"}}
ORANG = sorted(set().union(*TAHU.values()))
print(f"{'topik':<19}" + "".join(o.center(7) for o in ORANG))
for t, o in TAHU.items():
    print(f"{t:<19}" + "".join(("x" if p in o else ".").center(7) for p in ORANG) + ("  <- satu orang" if len(o) == 1 else ""))
for n in range(1, len(ORANG) + 1):
    kena = [g for g in combinations(ORANG, n) if any(o <= set(g) for o in TAHU.values())]
    if kena:
        print("bus factor", n, "-", ", ".join("+".join(g) for g in kena))
        break`,
      keluaran: `topik               Mhs 1  Mhs 2  Mhs 3 
masuk dan peran       x      .      .     <- satu orang
logika peminjaman     x      x      .   
tampilan              .      .      x     <- satu orang
pasang ke peladen     x      .      .     <- satu orang
laporan               .      x      x   
bus factor 1 - Mhs 1, Mhs 3`,
      catatan: `Bus factor-nya **1**, dan ada dua orang yang bisa menyebabkannya. Mhs 1 lebih berbahaya karena dua topik hilang sekaligus.

**Yang dikerjakan lebih dulu:** memasang ke peladen. Itu yang paling mudah ditulis (satu halaman perintah) dan paling menyakitkan kalau tidak ada yang bisa, karena biasanya dibutuhkan di hari pengumpulan.`
    },
    {
      petunjuk: 'Empat bagian: keadaan, keputusan, alternatif, akibat. Bagian akibat juga memuat yang buruk.',
      jawab: `**Keputusan 3: memakai SQLite, bukan MySQL** (12 November)

**Keadaan.** Aplikasi dipakai satu himpunan, sekitar 40 pengguna, dan jarang lebih dari 5 orang bersamaan. Tidak ada yang bertugas merawat peladen basis data.

**Keputusan.** Memakai SQLite, dan semua akses data lewat satu modul.

**Alternatif:**

- *MySQL di peladen sendiri*: lebih kuat untuk banyak penulis, tetapi harus dipasang, dijaga, dan dicadangkan.
- *Layanan basis data daring*: tidak perlu dirawat, tetapi ada biaya bulanan dan data anggota keluar dari kampus.

**Akibat:**

- mencadangkan cukup menyalin satu berkas
- tulisan bersamaan akan antre; dengan 40 pengguna ini tidak terasa
- kalau kelak dipakai seluruh fakultas, keputusan ini harus ditinjau ulang

**Kenapa alternatifnya ditulis:** setahun lagi, orang baru akan bertanya "kenapa tidak MySQL?". Tanpa catatan ini mereka akan mengulang perdebatan yang sama, atau menggantinya tanpa tahu alasan awalnya.`
    },
    {
      petunjuk: 'Dari kepala ke kepala, dari kepala ke tulisan, dari tulisan ke tulisan, dari tulisan ke kepala.',
      jawab: `| Proses | Contoh dari kuliah |
|---|---|
| **Sosialisasi** (tacit → tacit) | duduk di sebelah asisten praktikum dan melihat caranya mencari sebab program galat |
| **Eksternalisasi** (tacit → eksplisit) | setelah berhasil memasang peladen, menulis langkahnya untuk teman sekelompok |
| **Kombinasi** (eksplisit → eksplisit) | menyatukan salindia, buku, dan catatan teman menjadi satu ringkasan ujian |
| **Internalisasi** (eksplisit → tacit) | mengerjakan 30 soal normalisasi sampai bisa melihat ketergantungannya tanpa menulis langkahnya |

Kebanyakan orang berhenti di **kombinasi**: ringkasannya rapi, tetapi tidak pernah dilatih. Yang membuat pengetahuannya menjadi milikmu adalah langkah terakhir.`
    },
    {
      petunjuk: 'Apakah mereka tidak bisa menemukannya, tidak percaya isinya, atau lebih cepat bertanya?',
      jawab: `| Kemungkinan | Cara memeriksanya |
|---|---|
| **Tidak bisa ditemukan.** Pencariannya buruk, atau judulnya memakai istilah yang tidak dipakai orang | ambil 10 pertanyaan terakhir di grup, lalu minta seseorang mencari jawabannya di wiki dalam 2 menit. Berapa yang ketemu? |
| **Tidak dipercaya.** Isinya pernah salah atau sudah usang | lihat tanggal pembaruan terakhir setiap halaman, dan ikuti satu panduan persis seperti yang tertulis. Apakah berhasil? |
| **Bertanya lebih cepat.** Selalu ada orang yang menjawab dalam semenit | hitung berapa pertanyaan yang jawabannya sudah ada di wiki, dan siapa yang selalu menjawab |

**Perbaikannya berbeda untuk setiap sebab.** Yang pertama: ganti judulnya dengan kalimat pertanyaan orang. Yang kedua: hapus halaman yang usang, karena 40 halaman yang benar lebih berguna daripada 200 yang meragukan. Yang ketiga: jawab dengan **tautan** ke halamannya, dan kalau halamannya belum ada, tulis dulu.

Jangan langsung menambah halaman. Kalau masalahnya pencarian atau kepercayaan, halaman baru justru memperburuknya.`
    }
  ]
});
